import { Pool } from "pg";

// Single-transaction migration for the registration gate (Issue web#258,
// root#141 NF04-W07).  Tables + one trigger function + a conditional
// trigger on BetterAuth's `user` table, all inside one transaction.
//
// Enforcement is a BEFORE INSERT trigger on `"user"`: invite consumption
// and the registration cap check run inside the same transaction as the
// user row insert, so a failed signup rolls the invite consumption and
// the slot check back with it — no leaked invites or slots.  Because the
// gate lives in the database, every BetterAuth signup entry point
// (email/password, social callbacks, future providers) is covered without
// per-endpoint hook logic.
//
// Fail-closed contract (web#258 review, 2026-11-28/29):
// - A missing `web_signup_policy` row REJECTS the insert.  The V1 seed
//   default (`invite_required = false`) and the old `RETURN NEW` on a
//   missing row were fail-open; V2 seeds `invite_required = true` and
//   flips any still-open singleton row once, so only an explicit
//   `setSignupPolicy` / admin-API change can reopen registration.
// - The trigger is only installed when `to_regclass('user')` resolves —
//   BetterAuth creates its schema on first handler use, so
//   `ensureWebSignupGateSchema` is re-run lazily from the auth hooks on
//   user-creation paths until the table exists.  An ensure failure
//   propagates and fails the signup closed.
//
// Identity binding: `web_signup_invite.token_hash` stores the SHA-256 of
// a single-use secret token returned once at issuance.  The
// email/password sign-up path must present that token
// (`x-tastile-signup-token` header or `inviteToken` body field); the
// `databaseHooks.user.create.before` guard in
// src/shared/auth/better-auth/server.ts validates it before the insert.
// OAuth sign-ups carry no token but their email is verified by the
// provider, which satisfies the "verified identity OR single-use secret"
// requirement; the trigger still consumes the email-bound invite
// atomically for those paths.
//
// Bootstrap is lazy: once the migration version row exists and the
// trigger state matches the `user` table, ensure short-circuits to a
// couple of SELECTs instead of re-running all DDL on every call.  DDL
// statements are idempotent so concurrent ensures and the
// first-`user`-table-creation race stay safe: the worst case is a
// redundant `CREATE OR REPLACE`, never a partial schema.
//
// The runtime migration assumes the BetterAuth role has CREATE on the
// current schema and owns the `user` table (same assumption as
// web-cli-grants; verified per plan A.6 there).

const MIGRATION_VERSION = "V2__web_signup_gate";

let cachedPool: Pool | null = null;

function authDatabase(): Pool {
	if (!cachedPool) {
		const connectionString = process.env.TASTILE_AUTH_DATABASE_URL?.trim();
		if (!connectionString) {
			throw new Error(
				"[signup-gate] TASTILE_AUTH_DATABASE_URL is required for the signup gate migration",
			);
		}
		cachedPool = new Pool({ connectionString, max: 2 });
	}
	return cachedPool;
}

const POLICY_DDL = `
CREATE TABLE IF NOT EXISTS web_signup_policy (
  id             SMALLINT PRIMARY KEY CHECK (id = 1),
  invite_required BOOLEAN NOT NULL DEFAULT true,
  max_users      BIGINT,
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT web_signup_policy_max_users_nonneg
    CHECK (max_users IS NULL OR max_users >= 0)
)`;

// Closed-by-default seed: fresh installs start invite-gated with no cap
// until an operator sets an explicit policy.
const POLICY_SEED_DDL = `
INSERT INTO web_signup_policy (id, invite_required, max_users)
VALUES (1, true, NULL)
ON CONFLICT (id) DO NOTHING`;

// One-time fail-closed correction for databases that already applied V1:
// the V1 seed wrote invite_required = false, which was the unsafe default
// rather than an explicit operator decision.  Runs exactly once — it is
// gated on the migration version row, so later explicit policy changes
// (including reopening for isolated development) are never clobbered.
const POLICY_CLOSE_ONCE_DDL = `
UPDATE web_signup_policy
   SET invite_required = true,
       updated_at = now()
 WHERE id = 1
   AND invite_required = false`;

const INVITE_DDL = `
CREATE TABLE IF NOT EXISTS web_signup_invite (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT NOT NULL,
  token_hash TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  used_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;

// V1 databases need the token column added; ADD COLUMN IF NOT EXISTS is
// idempotent and cheap enough to keep inside the lazy ensure.
const INVITE_TOKEN_COLUMN_DDL = `
ALTER TABLE web_signup_invite
  ADD COLUMN IF NOT EXISTS token_hash TEXT`;

// At most one live invite per email; historical used/revoked rows do not
// block re-issue.
const INVITE_ACTIVE_EMAIL_INDEX_DDL = `
CREATE UNIQUE INDEX IF NOT EXISTS web_signup_invite_active_email_idx
  ON web_signup_invite (lower(email))
  WHERE used_at IS NULL AND revoked_at IS NULL`;

const INVITE_TOKEN_INDEX_DDL = `
CREATE UNIQUE INDEX IF NOT EXISTS web_signup_invite_token_hash_idx
  ON web_signup_invite (token_hash)
  WHERE token_hash IS NOT NULL`;

// Operator audit trail for policy changes and invite lifecycle events.
// Written inside the same transaction as the mutation it records.
const AUDIT_DDL = `
CREATE TABLE IF NOT EXISTS web_signup_admin_audit (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action     TEXT NOT NULL,
  actor      TEXT NOT NULL,
  detail     JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;

const GATE_FUNCTION_DDL = `
CREATE OR REPLACE FUNCTION web_signup_gate() RETURNS trigger AS $fn$
DECLARE
  pol        web_signup_policy%ROWTYPE;
  user_count BIGINT;
BEGIN
  SELECT * INTO pol FROM web_signup_policy WHERE id = 1;
  IF NOT FOUND THEN
    -- Fail closed: an unconfigured gate must never wave a NEW user row
    -- through.  Existing-user login is unaffected (this fires on INSERT
    -- only); recovery is to run ensureWebSignupGateSchema or set the
    -- policy explicitly.
    RAISE EXCEPTION 'signup gate policy is not configured'
      USING ERRCODE = 'P0001';
  END IF;
  IF pol.invite_required THEN
    UPDATE web_signup_invite
       SET used_at = now()
     WHERE lower(email) = lower(NEW.email)
       AND used_at IS NULL
       AND revoked_at IS NULL
       AND expires_at > now();
    IF NOT FOUND THEN
      RAISE EXCEPTION 'signup requires a valid invite for this email address'
        USING ERRCODE = 'P0001';
    END IF;
  END IF;
  IF pol.max_users IS NOT NULL THEN
    -- Serialize concurrent signups so the cap check is exact: without the
    -- advisory lock two inserts could both observe count = cap - 1.
    PERFORM pg_advisory_xact_lock(7272001);
    SELECT count(*) INTO user_count FROM "user";
    IF user_count >= pol.max_users THEN
      RAISE EXCEPTION 'registration limit reached'
        USING ERRCODE = 'P0001';
    END IF;
  END IF;
  RETURN NEW;
END;
$fn$ LANGUAGE plpgsql`;

// CREATE OR REPLACE TRIGGER requires PostgreSQL 14+ (CI/local run 16).
// The DO block skips installation while BetterAuth's `user` table does
// not exist yet; re-running ensure installs it once the table appears.
const TRIGGER_INSTALL_DDL = `
DO $do$
BEGIN
  IF to_regclass('user') IS NOT NULL THEN
    EXECUTE 'CREATE OR REPLACE TRIGGER web_signup_gate_trg
               BEFORE INSERT ON "user"
               FOR EACH ROW EXECUTE FUNCTION web_signup_gate()';
  END IF;
END
$do$`;

const MIGRATION_VERSION_DDL = `
CREATE TABLE IF NOT EXISTS web_signup_gate_migration (
  version    TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;

interface GateStateRow {
	policy_present: boolean;
	invite_present: boolean;
	user_present: boolean;
	trigger_present: boolean;
}

// Cheap readiness probe used on the hot path: once the migration version
// is recorded, ensure only needs to confirm the gate tables and the
// trigger still exist.  Returns true when no DDL work is required.
async function gateIsReady(client: {
	query: (sql: string) => Promise<{ rows: GateStateRow[] }>;
}): Promise<boolean> {
	const result = await client.query(`
		SELECT
		  to_regclass('web_signup_policy') IS NOT NULL AS policy_present,
		  to_regclass('web_signup_invite') IS NOT NULL AS invite_present,
		  to_regclass('user') IS NOT NULL AS user_present,
		  EXISTS (
		    SELECT 1
		      FROM pg_trigger t
		     WHERE t.tgrelid = to_regclass('user')
		       AND t.tgname = 'web_signup_gate_trg'
		       AND NOT t.tgisinternal
		  ) AS trigger_present`);
	const row = result.rows[0];
	if (!row) return false;
	if (!row.policy_present || !row.invite_present) return false;
	// Ready when the trigger is installed, or when there is no `user`
	// table yet for it to attach to (the lazy path re-checks later).
	return row.trigger_present || !row.user_present;
}

export async function ensureWebSignupGateSchema(pool?: Pool): Promise<void> {
	const target = pool ?? authDatabase();
	const client = await target.connect();
	try {
		await client.query("BEGIN");
		await client.query(MIGRATION_VERSION_DDL);
		const applied = await client.query(
			"SELECT 1 FROM web_signup_gate_migration WHERE version = $1",
			[MIGRATION_VERSION],
		);
		const firstApply = (applied.rowCount ?? 0) === 0;
		if (!firstApply && (await gateIsReady(client))) {
			await client.query("COMMIT");
			return;
		}
		await client.query(POLICY_DDL);
		await client.query(POLICY_SEED_DDL);
		await client.query(INVITE_DDL);
		await client.query(INVITE_TOKEN_COLUMN_DDL);
		await client.query(INVITE_ACTIVE_EMAIL_INDEX_DDL);
		await client.query(INVITE_TOKEN_INDEX_DDL);
		await client.query(AUDIT_DDL);
		await client.query(GATE_FUNCTION_DDL);
		await client.query(TRIGGER_INSTALL_DDL);
		if (firstApply) {
			// One-time fail-closed correction; see POLICY_CLOSE_ONCE_DDL.
			await client.query(POLICY_CLOSE_ONCE_DDL);
			await client.query(
				"INSERT INTO web_signup_gate_migration (version) VALUES ($1) ON CONFLICT (version) DO NOTHING",
				[MIGRATION_VERSION],
			);
		}
		await client.query("COMMIT");
	} catch (err) {
		await client.query("ROLLBACK").catch(() => undefined);
		throw err;
	} finally {
		client.release();
	}
}
