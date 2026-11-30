import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Top-level mock: the migration lazy-evaluates `new Pool({ connectionString })`
// from `pg`, so we replace the constructor with a fake.  `connectMock`,
// `queryMock`, `releaseMock`, `endMock` are exposed via vi.mocked() so each
// test can reset + configure the call records.
const connectMock = vi.fn();
const queryMock = vi.fn();
const releaseMock = vi.fn();
const endMock = vi.fn();

vi.mock("pg", () => {
	class FakePool {
		public connect = connectMock;
		public end = endMock;
		constructor(_config: unknown) {}
	}
	return { Pool: FakePool };
});

const ORIGINAL_ENV = process.env;

function mockClient() {
	connectMock.mockResolvedValue({ query: queryMock, release: releaseMock });
}

describe("ensureWebSignupGateSchema", () => {
	beforeEach(() => {
		process.env = {
			...ORIGINAL_ENV,
			TASTILE_AUTH_DATABASE_URL: "postgres://test:test@localhost/db",
		};
		connectMock.mockReset();
		queryMock.mockReset();
		releaseMock.mockReset();
		endMock.mockReset();
	});

	afterEach(() => {
		process.env = ORIGINAL_ENV;
	});

	it("runs policy, invite, audit, function, trigger and version DDL inside a single transaction on first apply", async () => {
		const { ensureWebSignupGateSchema } = await import("./web-signup-gate");
		mockClient();
		queryMock.mockResolvedValue({ rows: [], rowCount: 0 });

		await ensureWebSignupGateSchema();

		expect(connectMock).toHaveBeenCalledOnce();
		const calls = queryMock.mock.calls.map((c) => c[0]);
		expect(calls[0]).toBe("BEGIN");
		expect(calls.at(-1)).toBe("COMMIT");
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("CREATE TABLE IF NOT EXISTS web_signup_policy"),
		);
		// Fail-closed seed: fresh installs start invite-gated.
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("VALUES (1, true, NULL)"),
		);
		// One-time fail-closed correction for V1 databases.
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("SET invite_required = true"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("CREATE TABLE IF NOT EXISTS web_signup_invite"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("ADD COLUMN IF NOT EXISTS token_hash"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("web_signup_invite_active_email_idx"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("web_signup_invite_token_hash_idx"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("CREATE TABLE IF NOT EXISTS web_signup_admin_audit"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("CREATE OR REPLACE FUNCTION web_signup_gate()"),
		);
		// Fail-closed trigger: missing policy row raises instead of RETURN NEW.
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("signup gate policy is not configured"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("web_signup_gate_trg"),
		);
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("INSERT INTO web_signup_gate_migration"),
			["V2__web_signup_gate"],
		);
		expect(releaseMock).toHaveBeenCalledOnce();
	});

	it("short-circuits to a readiness probe when the migration is applied and the gate is ready", async () => {
		const { ensureWebSignupGateSchema } = await import("./web-signup-gate");
		mockClient();
		queryMock.mockImplementation(async (sql: string) => {
			if (sql.includes("web_signup_gate_migration WHERE version")) {
				return { rows: [{ "?column?": 1 }], rowCount: 1 };
			}
			if (sql.includes("to_regclass('web_signup_policy')")) {
				return {
					rows: [
						{
							policy_present: true,
							invite_present: true,
							user_present: true,
							trigger_present: true,
						},
					],
					rowCount: 1,
				};
			}
			return { rows: [], rowCount: 0 };
		});

		await ensureWebSignupGateSchema();

		const calls = queryMock.mock.calls.map((c) => c[0]);
		expect(calls).toEqual([
			"BEGIN",
			expect.any(String),
			expect.any(String),
			expect.any(String),
			"COMMIT",
		]);
		// No DDL on the hot path.
		expect(
			queryMock.mock.calls.some((c) =>
				String(c[0]).includes("CREATE TABLE IF NOT EXISTS web_signup_policy"),
			),
		).toBe(false);
		expect(releaseMock).toHaveBeenCalledOnce();
	});

	it("re-runs DDL when applied but the trigger is missing while the user table exists", async () => {
		const { ensureWebSignupGateSchema } = await import("./web-signup-gate");
		mockClient();
		queryMock.mockImplementation(async (sql: string) => {
			if (sql.includes("web_signup_gate_migration WHERE version")) {
				return { rows: [{ "?column?": 1 }], rowCount: 1 };
			}
			if (sql.includes("to_regclass('web_signup_policy')")) {
				return {
					rows: [
						{
							policy_present: true,
							invite_present: true,
							user_present: true,
							trigger_present: false,
						},
					],
					rowCount: 1,
				};
			}
			return { rows: [], rowCount: 0 };
		});

		await ensureWebSignupGateSchema();

		// Trigger install retried; the one-time policy flip is NOT re-run
		// because the version row already exists.
		expect(queryMock).toHaveBeenCalledWith(
			expect.stringContaining("web_signup_gate_trg"),
		);
		expect(
			queryMock.mock.calls.some((c) =>
				String(c[0]).includes("SET invite_required = true"),
			),
		).toBe(false);
		expect(
			queryMock.mock.calls.some((c) =>
				String(c[0]).includes("INSERT INTO web_signup_gate_migration"),
			),
		).toBe(false);
	});

	it("rolls back and releases the client on failure", async () => {
		const { ensureWebSignupGateSchema } = await import("./web-signup-gate");
		mockClient();
		queryMock.mockImplementation(async (sql: string) => {
			if (sql === "ROLLBACK") return { rows: [] };
			throw new Error("ddl failed");
		});

		await expect(ensureWebSignupGateSchema()).rejects.toThrow("ddl failed");
		expect(releaseMock).toHaveBeenCalledOnce();
		expect(queryMock.mock.calls.some((c) => c[0] === "ROLLBACK")).toBe(true);
	});
});
