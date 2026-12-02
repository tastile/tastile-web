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

import { DELETE } from "./route";

const OWNER_ID = "00000000-0000-4000-8000-0000000000aa";

function credentials() {
  const headers = new Headers();
  headers.set("x-tastile-web-session-user", "user-sub-1");
  return { ownerId: OWNER_ID, headers };
}

function mockUpstream(status: number, body: string | null) {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(body, {
      status,
      headers: { "content-type": "application/json" },
    }),
  );
}

beforeEach(() => {
  mockResolveCredentials.mockReset();
  mockResolveCredentials.mockResolvedValue(credentials());
  vi.restoreAllMocks();
});

describe("DELETE /api/account/delete", () => {
  it("returns 401 when unauthenticated", async () => {
    mockResolveCredentials.mockResolvedValue(null);
    const res = await DELETE(
      new NextRequest("http://localhost/api/account/delete", { method: "DELETE" }),
    );
    expect(res.status).toBe(401);
  });

  it("forwards the upstream tombstone response", async () => {
    const upstreamBody = JSON.stringify({
      deleted_at: "2026-03-04T00:00:00Z",
      retention_until: "2026-04-03T00:00:00Z",
      kept: ["v1_outbox_event", "v1_domain_event"],
    });
    const fetchMock = mockUpstream(200, upstreamBody);

    const res = await DELETE(
      new NextRequest("http://localhost/api/account/delete", { method: "DELETE" }),
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(JSON.parse(upstreamBody));

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://core.tastile.test/v1/owners/0/${OWNER_ID}`);
    expect(init.method).toBe("DELETE");
    expect((init.headers as Headers).get("x-tastile-web-session-user")).toBe(
      "user-sub-1",
    );
  });

  it("forwards upstream error status and body", async () => {
    mockUpstream(404, JSON.stringify({ error: "owner not found" }));
    const res = await DELETE(
      new NextRequest("http://localhost/api/account/delete", { method: "DELETE" }),
    );
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("owner not found");
  });

  it("returns 502 when the upstream fetch throws", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));
    const res = await DELETE(
      new NextRequest("http://localhost/api/account/delete", { method: "DELETE" }),
    );
    expect(res.status).toBe(502);
  });
});
