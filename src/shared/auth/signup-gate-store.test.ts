import { createHash } from "node:crypto";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Mock `pg` so the store's lazy `new Pool(...)` yields a fake whose
// connect()/query() calls are recorded per test.
const connectMock = vi.fn();
const poolQueryMock = vi.fn();
const queryMock = vi.fn();
const releaseMock = vi.fn();

vi.mock("pg", () => {
	class FakePool {
		public connect = connectMock;
		public query = poolQueryMock;
		public end = vi.fn();
		constructor(_config: unknown) {}
	}
	return { Pool: FakePool };
});

const ORIGINAL_ENV = process.env;

function mockClient() {
	connectMock.mockResolvedValue({ query: queryMock, release: releaseMock });
}

function sha256Hex(value: string): string {
	return createHash("sha256").update(value, "utf8").digest("hex");
}

describe("signup-gate-store", () => {
	beforeEach(() => {
		process.env = {
			...ORIGINAL_ENV,
			TASTILE_AUTH_DATABASE_URL: "postgres://test:test@localhost/db",
		};
		connectMock.mockReset();
		poolQueryMock.mockReset();
		queryMock.mockReset();
		releaseMock.mockReset();
	});

	afterEach(() => {
		process.env = ORIGINAL_ENV;
	});

	describe("setSignupPolicy", () => {
		it("rejects out-of-bounds cap values before touching the database", async () => {
			const { setSignupPolicy } = await import("./signup-gate-store");
			await expect(
				setSignupPolicy({ inviteRequired: false, maxUsers: -1 }),
			).rejects.toThrow(/maxUsers/);
			await expect(
				setSignupPolicy({ inviteRequired: false, maxUsers: 1.5 }),
			).rejects.toThrow(/maxUsers/);
			await expect(
				setSignupPolicy({ inviteRequired: false, maxUsers: Number.NaN }),
			).rejects.toThrow(/maxUsers/);
			expect(connectMock).not.toHaveBeenCalled();
		});

		it("upserts the policy and writes an audit row in one transaction", async () => {
			const { setSignupPolicy } = await import("./signup-gate-store");
			mockClient();
			queryMock.mockResolvedValue({ rows: [], rowCount: 0 });

			await setSignupPolicy(
				{ inviteRequired: true, maxUsers: 10 },
				undefined,
				"test-actor",
			);

			const calls = queryMock.mock.calls.map((c) => c[0]);
			expect(calls[0]).toBe("BEGIN");
			expect(calls.at(-1)).toBe("COMMIT");
			expect(queryMock).toHaveBeenCalledWith(
				expect.stringContaining("INSERT INTO web_signup_policy"),
				[true, 10],
			);
			expect(queryMock).toHaveBeenCalledWith(
				expect.stringContaining("INSERT INTO web_signup_admin_audit"),
				["policy.set", "test-actor", expect.any(String)],
			);
		});
	});

	describe("getSignupPolicy", () => {
		it("reports configured=false and invite-required when the row is absent", async () => {
			const { getSignupPolicy } = await import("./signup-gate-store");
			mockClient();
			// ensureWebSignupGateSchema consumes connect(); the policy SELECT
			// goes through pool.query.
			queryMock.mockResolvedValue({ rows: [], rowCount: 0 });
			poolQueryMock.mockResolvedValue({ rows: [], rowCount: 0 });

			const policy = await getSignupPolicy();
			expect(policy).toEqual({
				inviteRequired: true,
				maxUsers: null,
				configured: false,
			});
		});
	});

	describe("issueSignupInvite", () => {
		it("rejects invalid email and expiry before touching the database", async () => {
			const { issueSignupInvite } = await import("./signup-gate-store");
			await expect(issueSignupInvite("not-an-email")).rejects.toThrow(/email/);
			await expect(
				issueSignupInvite("a@b.co", new Date(Date.now() - 1000)),
			).rejects.toThrow(/expiresAt/);
			expect(connectMock).not.toHaveBeenCalled();
		});

		it("stores only the token hash and returns the raw token once", async () => {
			const { issueSignupInvite } = await import("./signup-gate-store");
			mockClient();
			queryMock.mockImplementation(async (sql: string) => {
				if (sql.includes("RETURNING id")) {
					return { rows: [{ id: "invite-1" }], rowCount: 1 };
				}
				return { rows: [], rowCount: 0 };
			});

			const expiresAt = new Date(Date.now() + 3600_000);
			const invite = await issueSignupInvite("User@Example.com", expiresAt);

			expect(invite.id).toBe("invite-1");
			expect(invite.email).toBe("user@example.com");
			expect(invite.token).toMatch(/^[A-Za-z0-9_-]{40,}$/);

			const insertCall = queryMock.mock.calls.find((c) =>
				String(c[0]).includes("INSERT INTO web_signup_invite"),
			);
			expect(insertCall).toBeDefined();
			const params = insertCall?.[1] as unknown[];
			expect(params[0]).toBe("user@example.com");
			// token_hash param is the SHA-256 of the returned token — the raw
			// token itself must never reach the database.
			expect(params[1]).toBe(sha256Hex(invite.token));
			expect(params[1]).not.toBe(invite.token);
			expect(params[2]).toBe(expiresAt.toISOString());

			// Audit row written in the same transaction.
			expect(queryMock).toHaveBeenCalledWith(
				expect.stringContaining("INSERT INTO web_signup_admin_audit"),
				["invite.issue", "store", expect.any(String)],
			);
		});
	});

	describe("validateSignupInviteToken", () => {
		it("returns null for malformed input without touching the database", async () => {
			const { validateSignupInviteToken } = await import("./signup-gate-store");
			expect(await validateSignupInviteToken("", "a@b.co")).toBeNull();
			expect(await validateSignupInviteToken("x".repeat(300), "a@b.co")).toBeNull();
			expect(await validateSignupInviteToken("tok", "")).toBeNull();
			expect(connectMock).not.toHaveBeenCalled();
			expect(poolQueryMock).not.toHaveBeenCalled();
		});

		it("queries by token hash + normalized email and returns the invite id", async () => {
			const { validateSignupInviteToken } = await import("./signup-gate-store");
			mockClient();
			queryMock.mockResolvedValue({ rows: [], rowCount: 0 });
			poolQueryMock
				// First call: ensure's applied-version SELECT is inside
				// connect() — pool.query only sees post-ensure reads, but the
				// mock is shared; route by SQL content.
				.mockImplementation(async (sql: string) => {
					if (sql.includes("FROM web_signup_invite")) {
						return { rows: [{ id: "invite-9" }], rowCount: 1 };
					}
					return { rows: [], rowCount: 0 };
				});

			const id = await validateSignupInviteToken("sekret", "User@Example.com");
			expect(id).toBe("invite-9");
			const selectCall = poolQueryMock.mock.calls.find((c) =>
				String(c[0]).includes("FROM web_signup_invite"),
			);
			expect(selectCall?.[1]?.[0]).toBe(sha256Hex("sekret"));
			expect(selectCall?.[1]?.[1]).toBe("user@example.com");
		});
	});
});
