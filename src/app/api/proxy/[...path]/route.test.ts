import { NextRequest } from "next/server";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

const ensureDefaultApiTokenForUser = vi.fn();
const setApiTokenCookie = vi.fn();
const resolveAuthenticatedUserSub = vi.fn();
const originalFetch = globalThis.fetch;

vi.mock("@/shared/api/v1/core/path-map", () => ({
	injectTimelineTodayDefaults: vi.fn(),
	toV1Path: (path: string) => path,
}));

vi.mock("@/lib/upstream/cloudApiBase", () => ({
	getCloudApiBase: () => "http://core.test",
}));

vi.mock("@/shared/config/runtime-env", () => ({
	isE2EBypassEnabled: () => false,
}));

vi.mock("@/lib/account/apiTokenSession", () => ({
	ensureDefaultApiTokenForUser,
	setApiTokenCookie,
}));

vi.mock("@/shared/auth/authenticated-session", () => ({
	resolveAuthenticatedUserSub,
}));

function proxyRequest(cookieHeader: string, accept = "application/json") {
	const request = new NextRequest("http://localhost/api/proxy/v1/me", {
		headers: { cookie: cookieHeader, accept },
	});
	return import("./route").then(({ GET }) =>
		GET(request, { params: Promise.resolve({ path: ["v1", "me"] }) }),
	);
}

function jsonResponse(body: unknown, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" },
	});
}

// The route reuses one `Headers` instance across the original request and
// the renewal retry, so the authorization value must be captured when each
// fetch is invoked rather than inspected from the recorded call arguments.
function mockFetchSequence(...responses: Response[]) {
	const authorizationHeaders: (string | null)[] = [];
	const fetchMock = globalThis.fetch as unknown as ReturnType<typeof vi.fn>;
	fetchMock.mockImplementation(async (_url: unknown, init: RequestInit) => {
		authorizationHeaders.push((init.headers as Headers).get("authorization"));
		const next = responses.shift();
		if (!next) throw new Error("unexpected extra fetch");
		return next;
	});
	return { fetchMock, authorizationHeaders };
}

beforeEach(() => {
	ensureDefaultApiTokenForUser.mockReset();
	setApiTokenCookie.mockReset();
	resolveAuthenticatedUserSub.mockReset();
	globalThis.fetch = vi.fn() as unknown as typeof fetch;
});

afterAll(() => {
	globalThis.fetch = originalFetch;
});

describe("GET /api/proxy/[...path] session token expiry", () => {
	it("renews an expired session token and retries the upstream request once", async () => {
		const { fetchMock, authorizationHeaders } = mockFetchSequence(
			jsonResponse({ error: "unauthorized" }, 401),
			jsonResponse({ ok: true }, 200),
		);
		resolveAuthenticatedUserSub.mockResolvedValueOnce("user-sub-1");
		ensureDefaultApiTokenForUser.mockResolvedValueOnce("tst_fresh");

		const response = await proxyRequest(
			"tastile_api_token=tst_expired; tastile_uid=user-sub-1",
		);

		expect(response.status).toBe(200);
		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(authorizationHeaders).toEqual(["Bearer tst_expired", "Bearer tst_fresh"]);
		expect(setApiTokenCookie).toHaveBeenCalledWith("tst_fresh", expect.anything());
	});

	it("returns an explicit re-auth signal when the BetterAuth session is gone", async () => {
		const fetchMock = globalThis.fetch as unknown as ReturnType<typeof vi.fn>;
		fetchMock.mockResolvedValueOnce(jsonResponse({ error: "unauthorized" }, 401));
		resolveAuthenticatedUserSub.mockResolvedValueOnce(null);

		const response = await proxyRequest(
			"tastile_api_token=tst_expired; tastile_uid=user-sub-1",
		);

		expect(response.status).toBe(401);
		expect(ensureDefaultApiTokenForUser).not.toHaveBeenCalled();
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("redirects HTML navigations to /login?error=session_expired after expiry", async () => {
		const fetchMock = globalThis.fetch as unknown as ReturnType<typeof vi.fn>;
		fetchMock.mockResolvedValueOnce(jsonResponse({ error: "unauthorized" }, 401));
		resolveAuthenticatedUserSub.mockResolvedValueOnce(null);

		const response = await proxyRequest(
			"tastile_api_token=tst_expired; tastile_uid=user-sub-1",
			"text/html",
		);

		expect(response.status).toBe(307);
		expect(response.headers.get("location")).toBe(
			"http://localhost/login?error=session_expired",
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("returns 502 when session renewal cannot mint a token", async () => {
		const fetchMock = globalThis.fetch as unknown as ReturnType<typeof vi.fn>;
		fetchMock.mockResolvedValueOnce(jsonResponse({ error: "unauthorized" }, 401));
		resolveAuthenticatedUserSub.mockResolvedValueOnce("user-sub-1");
		ensureDefaultApiTokenForUser.mockResolvedValueOnce(null);

		const response = await proxyRequest(
			"tastile_api_token=tst_expired; tastile_uid=user-sub-1",
		);

		expect(response.status).toBe(502);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("passes a still-401 retry response through after a successful renewal", async () => {
		const fetchMock = globalThis.fetch as unknown as ReturnType<typeof vi.fn>;
		fetchMock
			.mockResolvedValueOnce(jsonResponse({ error: "unauthorized" }, 401))
			.mockResolvedValueOnce(jsonResponse({ error: "forbidden" }, 401));
		resolveAuthenticatedUserSub.mockResolvedValueOnce("user-sub-1");
		ensureDefaultApiTokenForUser.mockResolvedValueOnce("tst_fresh");

		const response = await proxyRequest(
			"tastile_api_token=tst_expired; tastile_uid=user-sub-1",
		);

		expect(response.status).toBe(401);
		expect(fetchMock).toHaveBeenCalledTimes(2);
		expect(setApiTokenCookie).toHaveBeenCalledWith("tst_fresh", expect.anything());
	});

	it("leaves in-TTL behavior unchanged: no renewal on a successful upstream", async () => {
		const { fetchMock, authorizationHeaders } = mockFetchSequence(
			jsonResponse({ ok: true }, 200),
		);

		const response = await proxyRequest(
			"tastile_api_token=tst_valid; tastile_uid=user-sub-1",
		);

		expect(response.status).toBe(200);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(authorizationHeaders).toEqual(["Bearer tst_valid"]);
		expect(resolveAuthenticatedUserSub).not.toHaveBeenCalled();
		expect(ensureDefaultApiTokenForUser).not.toHaveBeenCalled();
		expect(setApiTokenCookie).not.toHaveBeenCalled();
	});
});
