import { beforeEach, describe, expect, it, vi } from "vitest";

const ensureMock = vi.fn();
const getPolicyMock = vi.fn();
const validateTokenMock = vi.fn();

vi.mock("@/lib/migrations/web-signup-gate", () => ({
	ensureWebSignupGateSchema: ensureMock,
}));

vi.mock("./signup-gate-store", () => ({
	getSignupPolicy: getPolicyMock,
	validateSignupInviteToken: validateTokenMock,
}));

const {
	assertSignupGateForUserCreate,
	extractInviteToken,
} = await import("./signup-gate-guard");

const fakePool = {} as never;

describe("extractInviteToken", () => {
	it("reads inviteToken from the body first", () => {
		expect(
			extractInviteToken({ body: { inviteToken: "tok-body" } }),
		).toBe("tok-body");
	});

	it("falls back to the x-tastile-signup-token header", () => {
		const headers = new Headers({ "x-tastile-signup-token": "tok-header" });
		expect(extractInviteToken({ headers })).toBe("tok-header");
	});

	it("prefers body over header and trims whitespace", () => {
		const headers = new Headers({ "x-tastile-signup-token": "tok-header" });
		expect(
			extractInviteToken({ body: { inviteToken: "  tok-body  " }, headers }),
		).toBe("tok-body");
	});

	it("returns null when absent or blank", () => {
		expect(extractInviteToken({ body: {} })).toBeNull();
		expect(extractInviteToken({ body: { inviteToken: "   " } })).toBeNull();
		expect(extractInviteToken({})).toBeNull();
	});
});

describe("assertSignupGateForUserCreate", () => {
	beforeEach(() => {
		ensureMock.mockReset().mockResolvedValue(undefined);
		getPolicyMock.mockReset();
		validateTokenMock.mockReset();
	});

	it("re-ensures the schema for every user creation and fails closed on error", async () => {
		ensureMock.mockRejectedValue(new Error("db down"));
		await expect(
			assertSignupGateForUserCreate({
				path: "/callback/google",
				pool: fakePool,
			}),
		).rejects.toThrow("db down");
	});

	it("skips the token check for non-self-service paths (OAuth callbacks rely on provider-verified email + trigger)", async () => {
		await assertSignupGateForUserCreate({
			path: "/callback/google",
			userEmail: "user@example.com",
			pool: fakePool,
		});
		expect(getPolicyMock).not.toHaveBeenCalled();
		expect(validateTokenMock).not.toHaveBeenCalled();
	});

	it("allows /sign-up/* without a token when the policy is open", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: false,
			maxUsers: null,
			configured: true,
		});
		await assertSignupGateForUserCreate({
			path: "/sign-up/email",
			userEmail: "user@example.com",
			pool: fakePool,
		});
		expect(validateTokenMock).not.toHaveBeenCalled();
	});

	it("requires a valid invite token for /sign-up/* when invite_required", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: true,
		});
		validateTokenMock.mockResolvedValue("invite-id-1");
		await assertSignupGateForUserCreate({
			path: "/sign-up/email",
			userEmail: "user@example.com",
			inviteToken: "secret-token",
			pool: fakePool,
		});
		expect(validateTokenMock).toHaveBeenCalledWith(
			"secret-token",
			"user@example.com",
			fakePool,
		);
	});

	it("denies /sign-up/* without a token when invite_required", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: true,
		});
		await expect(
			assertSignupGateForUserCreate({
				path: "/sign-up/email",
				userEmail: "user@example.com",
				pool: fakePool,
			}),
		).rejects.toThrow(/invite token is required/i);
		expect(validateTokenMock).not.toHaveBeenCalled();
	});

	it("denies /sign-up/* with an invalid or mismatched token", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: true,
		});
		validateTokenMock.mockResolvedValue(null);
		await expect(
			assertSignupGateForUserCreate({
				path: "/sign-up/email",
				userEmail: "user@example.com",
				inviteToken: "wrong-token",
				pool: fakePool,
			}),
		).rejects.toThrow(/invite token is required/i);
	});

	it("treats a missing policy row as invite-required (fail closed)", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: false,
		});
		await expect(
			assertSignupGateForUserCreate({
				path: "/sign-up/email",
				userEmail: "user@example.com",
				pool: fakePool,
			}),
		).rejects.toThrow(/invite token is required/i);
	});

	it("applies the token requirement to any /sign-up/* path, not just email", async () => {
		getPolicyMock.mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: true,
		});
		await expect(
			assertSignupGateForUserCreate({
				path: "/sign-up/phone-number",
				userEmail: "user@example.com",
				pool: fakePool,
			}),
		).rejects.toThrow(/invite token is required/i);
	});
});
