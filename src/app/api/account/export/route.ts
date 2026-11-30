import { coreUrl } from "@/lib/account/api-token-session";
import { resolveOwnerUpstreamCredentials } from "@/lib/account/owner-upstream";
import { type NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// `GET /v1/owners/{kind}/{id}/export` streams the owner's full dataset as
// NDJSON (GDPR Art.20 portability, web#82). This route is a thin transport:
// it attaches the owner credential server-side and forwards the upstream
// body untouched so the browser downloads a real file stream instead of
// buffering the export in memory.

function exportFilename(): string {
  return `tastile-export-${new Date().toISOString().slice(0, 10)}.ndjson`;
}

export async function GET(_request: NextRequest): Promise<Response> {
  const credentials = await resolveOwnerUpstreamCredentials();
  if (!credentials) {
    return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  }

  credentials.headers.set("accept", "application/x-ndjson");

  let upstream: Response;
  try {
    upstream = await fetch(`${coreUrl()}/v1/owners/0/${credentials.ownerId}/export`, {
      headers: credentials.headers,
      cache: "no-store",
    });
  } catch (error) {
    console.error("[account/export] upstream fetch failed:", error);
    return NextResponse.json({ error: "upstream_failure" }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const status = upstream.ok ? 502 : upstream.status;
    return NextResponse.json({ error: "export_failed" }, { status });
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "content-type":
        upstream.headers.get("content-type") ?? "application/x-ndjson",
      "content-disposition": `attachment; filename="${exportFilename()}"`,
      "cache-control": "no-store",
    },
  });
}
