import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const getPolicyMock = vi.fn();
const setPolicyMock = vi.fn();
const issueInviteMock = vi.fn();
const revokeInviteMock = vi.fn();
const listInvitesMock = vi.fn();

vi.mock("@/shared/auth/signup-gate-store", () => ({
	getSignupPolicy: getPolicyMock,
	setSignupPolicy: setPolicyMock,
	issueSignupInvite: issueInviteMock,
	revokeSignupInvite: revokeInviteMock,
	listSignupInvites: listInvitesMock,
	MAX_INVITE_TTL_MS: 30 * 24 * 60 * 60 * 1000,
}));

const { GET, POST } = await import("./route");

const SECRET = "test-admin-secret-value";
const ORIGINAL_ENV = process.env;

function req(
	method: "GET" | "POST",
	body?: unknown,
	headers: Record<string, string> = {},
): Request {
	return new Request("https://tastile.test/api/admin/signup-gate", {
		method,
		headers: { "content-type": "application/json", ...headers },
		body: body === undefined ? undefined : JSON.stringify(body),
	});
}

function authed(headers: Record<string, string> = {}) {
	return { authorization: `Bearer ${SECRET}`, ...headers };
}

describe("/api/admin/signup-gate", () => {
	beforeEach(() => {
		process.env = { ...ORIGINAL_ENV, TASTILE_SIGNUP_ADMIN_SECRET: SECRET };
		getPolicyMock.mockReset().mockResolvedValue({
			inviteRequired: true,
			maxUsers: null,
			configured: true,
		});
		setPolicyMock.mockReset().mockResolvedValue(undefined);
		issueInviteMock.mockReset();
		revokeInviteMock.mockReset();
		listInvitesMock.mockReset().mockResolvedValue([]);
	});

	afterEach(() => {
		process.env = ORIGINAL_ENV;
	});

	it("fails closed with 403 when the admin secret is not configured", async () => {
		delete process.env.TASTILE_SIGNUP_ADMIN_SECRET;
		const res = await GET(req("GET", undefined, authed()));
		expect(res.status).toBe(403);
		const resPost = await POST(
			req("POST", { action: "set-policy", inviteRequired: false, maxUsers: null }, authed()),
		);
		expect(resPost.status).toBe(403);
	});

	it("rejects missing and wrong credentials", async () => {
		expect((await GET(req("GET"))).status).toBe(403);
		expect(
			(await GET(req("GET", undefined, { authorization: "Bearer wrong" }))).status,
		).toBe(403);
		expect(
			(await GET(req("GET", undefined, { "x-tastile-admin-secret": "wrong" }))).status,
		).toBe(403);
	});

	it("accepts the x-tastile-admin-secret header as an alternative", async () => {
		const res = await GET(
			req("GET", undefined, { "x-tastile-admin-secret": SECRET }),
		);
		expect(res.status).toBe(200);
	});

	it("GET returns policy and invite list without token material", async () => {
		listInvitesMock.mockResolvedValue([
			{ id: "i1", email: "a@b.co", expiresAt: new Date(), revokedAt: null, usedAt: null, createdAt: new Date() },
		]);
		const res = await GET(req("GET", undefined, authed()));
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(body.policy.inviteRequired).toBe(true);
		expect(body.invites).toHaveLength(1);
		expect(JSON.stringify(body)).not.toContain("token_hash");
	});

	it("POST set-policy validates bounds and delegates to the store", async () => {
		const bad = await POST(
			req("POST", { action: "set-policy", inviteRequired: false, maxUsers: -5 }, authed()),
		);
		expect(bad.status).toBe(400);
		expect(setPolicyMock).not.toHaveBeenCalled();

		const ok = await POST(
			req(
				"POST",
				{ action: "set-policy", inviteRequired: false, maxUsers: 25 },
				authed(),
			),
		);
		expect(ok.status).toBe(200);
		expect(setPolicyMock).toHaveBeenCalledWith(
			{ inviteRequired: false, maxUsers: 25 },
			undefined,
			"admin-api",
		);
	});

	it("POST issue-invite returns the one-time token and default TTL", async () => {
		issueInviteMock.mockResolvedValue({
			id: "inv-1",
			email: "new@example.com",
			token: "raw-token",
			expiresAt: new Date(),
		});
		const res = await POST(
			req("POST", { action: "issue-invite", email: "new@example.com" }, authed()),
		);
		expect(res.status).toBe(201);
		const body = await res.json();
		expect(body.invite.token).toBe("raw-token");
		const [, expiresAt, , actor] = issueInviteMock.mock.calls[0];
		expect(expiresAt.getTime()).toBeGreaterThan(Date.now());
		expect(actor).toBe("admin-api");
	});

	it("POST issue-invite rejects invalid email and excessive TTL", async () => {
		const badEmail = await POST(
			req("POST", { action: "issue-invite", email: "nope" }, authed()),
		);
		expect(badEmail.status).toBe(400);

		const hugeTtl = await POST(
			req(
				"POST",
				{ action: "issue-invite", email: "a@b.co", ttlSeconds: 999999999 },
				authed(),
			),
		);
		expect(hugeTtl.status).toBe(400);
	});

	it("POST revoke-invite maps missing invites to 404", async () => {
		revokeInviteMock.mockResolvedValue(false);
		const res = await POST(
			req(
				"POST",
				{ action: "revoke-invite", inviteId: "123e4567-e89b-42d3-a456-426614174000" },
				authed(),
			),
		);
		expect(res.status).toBe(404);
	});

	it("rejects malformed bodies and unknown actions", async () => {
		expect((await POST(req("POST", { action: "nope" }, authed()))).status).toBe(400);
		expect((await POST(req("POST", "not json", authed()))).status).toBe(400);
	});
});
