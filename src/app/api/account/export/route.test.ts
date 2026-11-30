import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockResolveCredentials = vi.fn();
vi.mock("@/lib/account/owner-upstream", () => ({
  resolveOwnerUpstreamCredentials: (...args: unknown[]) =>
    mockResolveCredentials(...args),
}));

vi.mock("@/lib/account/api-token-session", () => ({
  coreUrl: () => "https://core.tastile.test",
}));

import { GET } from "./route";

const OWNER_ID = "00000000-0000-4000-8000-0000000000aa";

function credentials() {
  const headers = new Headers();
  headers.set("x-tastile-web-bridge-secret", "secret");
  return { ownerId: OWNER_ID, headers };
}

function mockUpstream(status: number, body: string | null, contentType = "application/json") {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(body, { status, headers: { "content-type": contentType } }),
  );
}

beforeEach(() => {
  mockResolveCredentials.mockReset();
  mockResolveCredentials.mockResolvedValue(credentials());
  vi.restoreAllMocks();
});

describe("GET /api/account/export", () => {
  it("returns 401 when unauthenticated", async () => {
    mockResolveCredentials.mockResolvedValue(null);
    const res = await GET(new NextRequest("http://localhost/api/account/export"));
    expect(res.status).toBe(401);
  });

  it("streams the upstream NDJSON body with a download filename", async () => {
    const ndjson = '{"table":"v1_tile","row":{}}\n';
    const fetchMock = mockUpstream(200, ndjson, "application/x-ndjson");

    const res = await GET(new NextRequest("http://localhost/api/account/export"));

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/x-ndjson");
    expect(res.headers.get("content-disposition")).toMatch(
      /^attachment; filename="tastile-export-\d{4}-\d{2}-\d{2}\.ndjson"$/,
    );
    expect(await res.text()).toBe(ndjson);

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://core.tastile.test/v1/owners/0/${OWNER_ID}/export`);
    expect((init.headers as Headers).get("x-tastile-web-bridge-secret")).toBe("secret");
  });

  it("forwards upstream failure status", async () => {
    mockUpstream(404, null);
    const res = await GET(new NextRequest("http://localhost/api/account/export"));
    expect(res.status).toBe(404);
  });

  it("returns 502 when the upstream fetch throws", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));
    const res = await GET(new NextRequest("http://localhost/api/account/export"));
    expect(res.status).toBe(502);
  });
});
