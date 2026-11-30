// @vitest-environment node

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Pool } from "pg";

import { ensureWebSignupGateSchema } from "./web-signup-gate";
import {
	getSignupPolicy,
	issueSignupInvite,
	listSignupInvites,
	revokeSignupInvite,
	setSignupPolicy,
	validateSignupInviteToken,
} from "@/shared/auth/signup-gate-store";

// Real-Postgres test for the web#258 registration gate.  Runs only when
// TASTILE_AUTH_DATABASE_URL points at a scratch database — CI provides a
// `postgres:16` service; locally use a dedicated test database, never the
// shared auth store.
//
// A minimal `"user"` table stands in for BetterAuth's schema so the
// trigger behaviour can be exercised without booting BetterAuth.  The
// invite-token check itself lives in the app-layer guard
// (signup-gate-guard.ts, unit-tested separately); here we verify the
// store/DB contract it relies on: token issuance/validation, single-use
// consumption, fail-closed policy, cap atomicity, and the audit trail.

const DB_URL = process.env.TASTILE_AUTH_DATABASE_URL;
const describeIfDb = DB_URL ? describe : describe.skip;

const USER_DDL = `
CREATE TABLE IF NOT EXISTS "user" (
  id         TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
)`;

async function insertUser(pool: Pool, id: string, email: string): Promise<void> {
	await pool.query('INSERT INTO "user" (id, email) VALUES ($1, $2)', [id, email]);
}

const OPEN_POLICY = { inviteRequired: false, maxUsers: null };

describeIfDb("web-signup-gate (real Postgres)", () => {
	let pool: Pool;

	beforeAll(async () => {
		if (!DB_URL) return;
		pool = new Pool({ connectionString: DB_URL });
		await pool.query(USER_DDL);
		await ensureWebSignupGateSchema(pool);
		await pool.query('TRUNCATE "user"');
		await pool.query("TRUNCATE web_signup_invite");
		await pool.query("TRUNCATE web_signup_admin_audit");
		// Explicit open policy — the isolated-test configuration equivalent
		// of an operator decision.  Individual tests tighten it again.
		await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
	});

	afterAll(async () => {
		if (pool) await pool.end().catch(() => undefined);
	});

	it("open policy allows signup without an invite", async () => {
		await insertUser(pool, "u-open-1", "open@example.com");
		const count = await pool.query<{ n: string }>('SELECT count(*) AS n FROM "user"');
		expect(Number(count.rows[0].n)).toBe(1);
	});

	it("fails closed when the policy row is missing", async () => {
		await pool.query("DELETE FROM web_signup_policy WHERE id = 1");
		try {
			const policy = await getSignupPolicy(pool);
			expect(policy.configured).toBe(false);
			expect(policy.inviteRequired).toBe(true);
			await expect(
				insertUser(pool, "u-nopol", "nopol@example.com"),
			).rejects.toThrow(/signup gate policy is not configured/);
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("invite_required rejects signup without an invite and accepts an invited email once", async () => {
		await setSignupPolicy({ inviteRequired: true, maxUsers: null }, pool);
		try {
			await expect(insertUser(pool, "u-noinv", "noinv@example.com")).rejects.toThrow(
				/signup requires a valid invite/,
			);

			const invite = await issueSignupInvite(
				"Invited@Example.com",
				new Date(Date.now() + 60 * 60 * 1000),
				pool,
			);
			await insertUser(pool, "u-inv", "invited@example.com");

			// The invite is single-use: a second account for the same email
			// needs a new invite.
			await expect(insertUser(pool, "u-inv2", "invited@example.com")).rejects.toThrow(
				/signup requires a valid invite/,
			);
			expect(invite.token).toBeTruthy();
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("invite token validates only for the bound email and dies on use", async () => {
		const invite = await issueSignupInvite(
			"token-bound@example.com",
			new Date(Date.now() + 60 * 60 * 1000),
			pool,
		);
		expect(typeof invite.token).toBe("string");
		expect(invite.token.length).toBeGreaterThan(20);

		// Correct email + token → invite id.
		const inviteId = await validateSignupInviteToken(
			invite.token,
			"Token-Bound@Example.com",
			pool,
		);
		expect(inviteId).toBe(invite.id);

		// Wrong email, wrong token, empty token → all denied.
		expect(
			await validateSignupInviteToken(invite.token, "other@example.com", pool),
		).toBeNull();
		expect(
			await validateSignupInviteToken("not-the-token", "token-bound@example.com", pool),
		).toBeNull();
		expect(
			await validateSignupInviteToken("", "token-bound@example.com", pool),
		).toBeNull();

		// Validation does not consume: the invite still works for signup.
		await setSignupPolicy({ inviteRequired: true, maxUsers: null }, pool);
		try {
			await insertUser(pool, "u-tok", "token-bound@example.com");
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}

		// After consumption the token no longer validates (single-use).
		expect(
			await validateSignupInviteToken(invite.token, "token-bound@example.com", pool),
		).toBeNull();
	});

	it("concurrent signups on one invite consume it exactly once", async () => {
		await issueSignupInvite(
			"race@example.com",
			new Date(Date.now() + 60 * 60 * 1000),
			pool,
		);
		await setSignupPolicy({ inviteRequired: true, maxUsers: null }, pool);
		try {
			const results = await Promise.allSettled([
				insertUser(pool, "u-race-1", "race@example.com"),
				insertUser(pool, "u-race-2", "race@example.com"),
			]);
			const succeeded = results.filter((r) => r.status === "fulfilled").length;
			expect(succeeded).toBe(1);
			expect(results.some((r) => r.status === "rejected")).toBe(true);
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("rejects expired and revoked invites", async () => {
		// The store refuses past expiry, so seed an expired row directly.
		await pool.query(
			`INSERT INTO web_signup_invite (email, token_hash, expires_at)
			 VALUES ('expired@example.com', 'deadbeef', now() - interval '1 second')`,
		);
		await setSignupPolicy({ inviteRequired: true, maxUsers: null }, pool);
		try {
			await expect(insertUser(pool, "u-exp", "expired@example.com")).rejects.toThrow(
				/signup requires a valid invite/,
			);

			const invite = await issueSignupInvite(
				"revoked@example.com",
				new Date(Date.now() + 60 * 60 * 1000),
				pool,
			);
			expect(await revokeSignupInvite(invite.id, pool, "integration-test")).toBe(true);
			await expect(insertUser(pool, "u-rev", "revoked@example.com")).rejects.toThrow(
				/signup requires a valid invite/,
			);
			// Revocation also kills the token credential.
			expect(
				await validateSignupInviteToken(invite.token, "revoked@example.com", pool),
			).toBeNull();
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("invite consumption rolls back with the user insert", async () => {
		await issueSignupInvite(
			"rollback@example.com",
			new Date(Date.now() + 60 * 60 * 1000),
			pool,
		);
		await setSignupPolicy({ inviteRequired: true, maxUsers: null }, pool);
		try {
			const client = await pool.connect();
			try {
				await client.query("BEGIN");
				await client.query('INSERT INTO "user" (id, email) VALUES ($1, $2)', [
					"u-rb",
					"rollback@example.com",
				]);
				await client.query("ROLLBACK");
			} finally {
				client.release();
			}
			const user = await pool.query('SELECT 1 FROM "user" WHERE id = $1', ["u-rb"]);
			expect(user.rowCount).toBe(0);
			const invite = await pool.query<{ used_at: Date | null }>(
				"SELECT used_at FROM web_signup_invite WHERE lower(email) = $1",
				["rollback@example.com"],
			);
			expect(invite.rows[0].used_at).toBeNull();
			// And the same invite still works for a real signup.
			await insertUser(pool, "u-rb2", "rollback@example.com");
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("max_users caps registration atomically under concurrency", async () => {
		const before = await pool.query<{ n: string }>('SELECT count(*) AS n FROM "user"');
		const cap = Number(before.rows[0].n) + 3;
		await setSignupPolicy({ inviteRequired: false, maxUsers: cap }, pool);
		try {
			const results = await Promise.allSettled(
				Array.from({ length: 8 }, (_, i) =>
					insertUser(pool, `u-cap-${i}`, `cap${i}@example.com`),
				),
			);
			const succeeded = results.filter((r) => r.status === "fulfilled").length;
			const after = await pool.query<{ n: string }>('SELECT count(*) AS n FROM "user"');
			expect(Number(after.rows[0].n)).toBe(cap);
			expect(succeeded).toBe(cap - Number(before.rows[0].n));
			expect(results.some((r) => r.status === "rejected")).toBe(true);
		} finally {
			await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
		}
	});

	it("rejects out-of-bounds cap values at the store layer", async () => {
		await expect(
			setSignupPolicy({ inviteRequired: false, maxUsers: -1 }, pool),
		).rejects.toThrow(/maxUsers/);
		await expect(
			setSignupPolicy({ inviteRequired: false, maxUsers: 1.5 }, pool),
		).rejects.toThrow(/maxUsers/);
	});

	it("records admin audit rows for policy and invite mutations", async () => {
		const invite = await issueSignupInvite(
			"audit@example.com",
			new Date(Date.now() + 60 * 60 * 1000),
			pool,
			"integration-test",
		);
		await revokeSignupInvite(invite.id, pool, "integration-test");
		const audit = await pool.query<{ action: string; actor: string }>(
			`SELECT action, actor FROM web_signup_admin_audit
			  WHERE actor = 'integration-test'
			  ORDER BY created_at`,
		);
		const actions = audit.rows.map((r) => r.action);
		expect(actions).toContain("invite.issue");
		expect(actions).toContain("invite.revoke");
		expect(actions).toContain("policy.set");
	});

	it("listSignupInvites never exposes token material", async () => {
		const invites = await listSignupInvites(pool);
		expect(invites.length).toBeGreaterThan(0);
		for (const invite of invites) {
			expect(Object.keys(invite)).not.toContain("token");
			expect(Object.keys(invite)).not.toContain("tokenHash");
		}
	});

	it("policy helpers round-trip", async () => {
		await setSignupPolicy({ inviteRequired: true, maxUsers: 42 }, pool);
		const policy = await getSignupPolicy(pool);
		expect(policy.inviteRequired).toBe(true);
		expect(policy.maxUsers).toBe(42);
		expect(policy.configured).toBe(true);
		await setSignupPolicy(OPEN_POLICY, pool, "integration-test");
	});
});
