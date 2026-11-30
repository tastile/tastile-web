import { coreUrl } from "@/lib/account/api-token-session";
import { resolveOwnerUpstreamCredentials } from "@/lib/account/owner-upstream";
import { type NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// `DELETE /v1/owners/{kind}/{id}` soft-tombstones the owner (web#82).
// Core is idempotent: a second call returns the original `deleted_at` /
// `retention_until`, so a retried request is safe. The response body is
// forwarded verbatim; the client signs out afterwards via /auth/logout.

export async function DELETE(_request: NextRequest): Promise<Response> {
  const credentials = await resolveOwnerUpstreamCredentials();
  if (!credentials) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${coreUrl()}/v1/owners/0/${credentials.ownerId}`, {
      method: "DELETE",
      headers: credentials.headers,
      cache: "no-store",
    });
  } catch (error) {
    console.error("[account/delete] upstream fetch failed:", error);
    return NextResponse.json({ error: "upstream_failure" }, { status: 502 });
  }

  const body = await upstream.text();
  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "content-type": upstream.headers.get("content-type") ?? "application/json",
      "cache-control": "no-store",
    },
  });
}
