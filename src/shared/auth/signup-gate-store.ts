import { createHash, randomBytes } from "node:crypto";

import { Pool } from "pg";

import { ensureWebSignupGateSchema } from "@/lib/migrations/web-signup-gate";

// Admin-facing store for the registration gate (Issue web#258).  The gate
// itself is enforced by the `web_signup_gate()` trigger installed by
// `ensureWebSignupGateSchema`; these helpers manage policy rows, invite
// issuance/validation, and the operator audit trail.  Invite issuance is
// deliberately a server-side store operation — the only caller is the
// secret-guarded /api/admin/signup-gate route, so invites cannot be
// self-issued.
//
// Invite identity binding (web#258 review): every invite carries a
// single-use secret token.  Only the SHA-256 hash is stored; the raw
// token is returned once at issuance and must be presented at sign-up
// (email/password path) or the invitee must arrive through a
// provider-verified identity (OAuth path).  Consuming the invite stays
// atomic with the user INSERT inside the trigger.

export interface SignupPolicy {
	inviteRequired: boolean;
	maxUsers: number | null;
	/** False when the policy singleton row is absent (gate fails closed).
	 *  Optional on input — `setSignupPolicy` ignores it. */
	configured?: boolean;
}

export interface IssuedSignupInvite {
	id: string;
	email: string;
	/** Raw single-use token — returned exactly once, never persisted. */
	token: string;
	expiresAt: Date;
}

export interface SignupInviteRecord {
	id: string;
	email: string;
	expiresAt: Date;
	revokedAt: Date | null;
	usedAt: Date | null;
	createdAt: Date;
}

const DEFAULT_INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MAX_INVITE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

let cachedPool: Pool | null = null;

function authDatabase(): Pool {
	if (!cachedPool) {
		const connectionString = process.env.TASTILE_AUTH_DATABASE_URL?.trim();
		if (!connectionString) {
			throw new Error(
				"[signup-gate] TASTILE_AUTH_DATABASE_URL is required for the signup gate store",
			);
		}
		cachedPool = new Pool({ connectionString, max: 2 });
	}
	return cachedPool;
}

function hashInviteToken(token: string): string {
	return createHash("sha256").update(token, "utf8").digest("hex");
}

function generateInviteToken(): string {
	return randomBytes(32).toString("base64url");
}

function normalizeEmail(email: string): string {
	return email.trim().toLowerCase();
}

function assertPolicyBounds(policy: SignupPolicy): void {
	if (policy.maxUsers !== null) {
		if (
			!Number.isSafeInteger(policy.maxUsers) ||
			policy.maxUsers < 0 ||
			policy.maxUsers > 1_000_000_000
		) {
			throw new Error(
				"[signup-gate] maxUsers must be null or an integer between 0 and 1000000000",
			);
		}
	}
}

interface Queryable {
	query: <T = unknown>(
		text: string,
		values?: unknown[],
	) => Promise<{ rows: T[]; rowCount: number | null }>;
}

async function recordAudit(
	client: Queryable,
	entry: { action: string; actor: string; detail?: Record<string, unknown> },
): Promise<void> {
	await client.query(
		`INSERT INTO web_signup_admin_audit (action, actor, detail)
		 VALUES ($1, $2, $3::jsonb)`,
		[entry.action, entry.actor, JSON.stringify(entry.detail ?? {})],
	);
}

export async function getSignupPolicy(pool?: Pool): Promise<SignupPolicy> {
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const result = await target.query<{
		invite_required: boolean;
		max_users: string | number | null;
	}>("SELECT invite_required, max_users FROM web_signup_policy WHERE id = 1");
	const row = result.rows[0];
	if (!row) {
		// Fail-closed view: an absent policy row denies NEW registrations in
		// the trigger, so report the gate as invite-required.
		return { inviteRequired: true, maxUsers: null, configured: false };
	}
	return {
		inviteRequired: row.invite_required,
		maxUsers: row.max_users === null ? null : Number(row.max_users),
		configured: true,
	};
}

export async function setSignupPolicy(
	policy: SignupPolicy,
	pool?: Pool,
	actor = "store",
): Promise<void> {
	assertPolicyBounds(policy);
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const client = await target.connect();
	try {
		await client.query("BEGIN");
		await client.query(
			`INSERT INTO web_signup_policy (id, invite_required, max_users, updated_at)
			 VALUES (1, $1, $2, now())
			 ON CONFLICT (id) DO UPDATE SET
			   invite_required = EXCLUDED.invite_required,
			   max_users = EXCLUDED.max_users,
			   updated_at = now()`,
			[policy.inviteRequired, policy.maxUsers],
		);
		await recordAudit(client, {
			action: "policy.set",
			actor,
			detail: {
				invite_required: policy.inviteRequired,
				max_users: policy.maxUsers,
			},
		});
		await client.query("COMMIT");
	} catch (err) {
		await client.query("ROLLBACK").catch(() => undefined);
		throw err;
	} finally {
		client.release();
	}
}

function assertInviteEmail(email: string): string {
	const normalized = normalizeEmail(email);
	if (!normalized || !normalized.includes("@") || normalized.length > 320) {
		throw new Error("[signup-gate] invite email is invalid");
	}
	return normalized;
}

function assertInviteExpiry(expiresAt: Date): void {
	const now = Date.now();
	if (!(expiresAt instanceof Date) || Number.isNaN(expiresAt.getTime())) {
		throw new Error("[signup-gate] invite expiresAt must be a valid Date");
	}
	if (expiresAt.getTime() <= now) {
		throw new Error("[signup-gate] invite expiresAt must be in the future");
	}
	if (expiresAt.getTime() - now > MAX_INVITE_TTL_MS) {
		throw new Error(
			`[signup-gate] invite expiresAt exceeds the maximum TTL of ${MAX_INVITE_TTL_MS}ms`,
		);
	}
}

// Issue a single-use invite for `email`.  Any still-live invite for the
// same address is revoked first so the partial unique index on active
// invites holds; used and already-revoked rows are kept as history.  The
// returned `token` is the only copy of the secret — store it nowhere.
export async function issueSignupInvite(
	email: string,
	expiresAt: Date = new Date(Date.now() + DEFAULT_INVITE_TTL_MS),
	pool?: Pool,
	actor = "store",
): Promise<IssuedSignupInvite> {
	const normalized = assertInviteEmail(email);
	assertInviteExpiry(expiresAt);
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const token = generateInviteToken();
	const tokenHash = hashInviteToken(token);
	const client = await target.connect();
	try {
		await client.query("BEGIN");
		await client.query(
			`UPDATE web_signup_invite
			    SET revoked_at = now()
			  WHERE lower(email) = $1
			    AND used_at IS NULL
			    AND revoked_at IS NULL`,
			[normalized],
		);
		const inserted = await client.query<{ id: string }>(
			`INSERT INTO web_signup_invite (email, token_hash, expires_at)
			 VALUES ($1, $2, $3)
			 RETURNING id`,
			[normalized, tokenHash, expiresAt.toISOString()],
		);
		await recordAudit(client, {
			action: "invite.issue",
			actor,
			detail: { invite_id: inserted.rows[0].id, email: normalized },
		});
		await client.query("COMMIT");
		return { id: inserted.rows[0].id, email: normalized, token, expiresAt };
	} catch (err) {
		await client.query("ROLLBACK").catch(() => undefined);
		throw err;
	} finally {
		client.release();
	}
}

// Validate a presented invite token against the sign-up email WITHOUT
// consuming anything.  Consumption stays atomic inside the trigger at
// user-INSERT time, so a failed sign-up never burns the invite.  Returns
// the invite id on success, null otherwise.  Callers must treat null as
// "deny" — there is no fail-open branch.
export async function validateSignupInviteToken(
	token: string,
	email: string,
	pool?: Pool,
): Promise<string | null> {
	if (typeof token !== "string" || token.length === 0 || token.length > 256) {
		return null;
	}
	const normalized = normalizeEmail(email);
	if (!normalized) return null;
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const result = await target.query<{ id: string }>(
		`SELECT id
		   FROM web_signup_invite
		  WHERE token_hash = $1
		    AND lower(email) = $2
		    AND used_at IS NULL
		    AND revoked_at IS NULL
		    AND expires_at > now()`,
		[hashInviteToken(token), normalized],
	);
	return result.rows[0]?.id ?? null;
}

export async function revokeSignupInvite(
	inviteId: string,
	pool?: Pool,
	actor = "store",
): Promise<boolean> {
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const client = await target.connect();
	try {
		await client.query("BEGIN");
		const result = await client.query(
			`UPDATE web_signup_invite
			    SET revoked_at = now()
			  WHERE id = $1 AND used_at IS NULL AND revoked_at IS NULL`,
			[inviteId],
		);
		const revoked = (result.rowCount ?? 0) > 0;
		if (revoked) {
			await recordAudit(client, {
				action: "invite.revoke",
				actor,
				detail: { invite_id: inviteId },
			});
		}
		await client.query("COMMIT");
		return revoked;
	} catch (err) {
		await client.query("ROLLBACK").catch(() => undefined);
		throw err;
	} finally {
		client.release();
	}
}

// Operator-facing invite listing.  token_hash is intentionally excluded —
// the raw token is unrecoverable after issuance by design.
export async function listSignupInvites(
	pool?: Pool,
	limit = 100,
): Promise<SignupInviteRecord[]> {
	const target = pool ?? authDatabase();
	await ensureWebSignupGateSchema(target);
	const bounded = Math.min(Math.max(Math.trunc(limit), 1), 500);
	const result = await target.query<{
		id: string;
		email: string;
		expires_at: Date;
		revoked_at: Date | null;
		used_at: Date | null;
		created_at: Date;
	}>(
		`SELECT id, email, expires_at, revoked_at, used_at, created_at
		   FROM web_signup_invite
		  ORDER BY created_at DESC
		  LIMIT $1`,
		[bounded],
	);
	return result.rows.map((row) => ({
		id: row.id,
		email: row.email,
		expiresAt: row.expires_at,
		revokedAt: row.revoked_at,
		usedAt: row.used_at,
		createdAt: row.created_at,
	}));
}
