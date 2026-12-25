import {
  injectTimelineTodayDefaults,
  toV1Path as toV1PathAbsolute,
} from "@/shared/api/v1/core/path-map";
import {
  ensureDefaultApiTokenForUser,
  setApiTokenCookie,
} from "@/lib/account/apiTokenSession";
import { resolveAuthenticatedUserSub } from "@/shared/auth/authenticated-session";
import { getCloudApiBase as getConfiguredCloudApiBase } from "@/lib/upstream/cloudApiBase";
import { COOKIE_API_TOKEN, COOKIE_USER_SUB } from "@/shared/auth/cookies";
import { isE2EBypassEnabled } from "@/shared/config/runtime-env";
import { type NextRequest, NextResponse } from "next/server";

export { injectTimelineTodayDefaults };

// The proxy receives path segments without a leading slash; the shared map is
// slash-prefixed because that is the shape the endpoint table uses.
export function toV1Path(path: string): string {
  return toV1PathAbsolute(`/${path}`).slice(1);
}

function getCloudApiBase(): string {
  if (isE2EBypassEnabled()) {
    return process.env.TASTILE_RUST_API_URL?.trim() || "http://localhost:31400";
  }
  return getConfiguredCloudApiBase({ assert: true });
}

function getIsE2EBypass(): boolean {
  return isE2EBypassEnabled();
}

const DEV_ACTOR_SUBJECT_ID = "00000000-0000-0000-0000-000000000001";

const PASS_THROUGH_REQUEST_HEADERS = [
  "idempotency-key",
  "idempotency-key-set",
  "x-request-id",
  "x-requested-with",
  "x-forwarded-for",
] as const;

async function proxyRequest(request: NextRequest, pathSegments: string[]): Promise<NextResponse> {
  const path = pathSegments.join("/");
  const upstreamPath = toV1Path(path);
  const targetUrl = `${getCloudApiBase()}/${upstreamPath}`;
  const url = new URL(targetUrl);
  const params = new URLSearchParams(request.nextUrl.search);
  if (upstreamPath === "v1/timeline/today") {
    injectTimelineTodayDefaults(params);
  }
  url.search = params.toString();

  const headers = new Headers();

  if (getIsE2EBypass()) {
    headers.set("x-owner-id", DEV_ACTOR_SUBJECT_ID);
    headers.set("x-actor-id", DEV_ACTOR_SUBJECT_ID);
  } else {
    const apiToken = request.cookies.get(COOKIE_API_TOKEN)?.value;
    const userSub = request.cookies.get(COOKIE_USER_SUB)?.value;
    if (!apiToken && !userSub) {
      return reAuthResponse(request, "no authenticated session for proxy");
    }
    if (apiToken) {
      headers.set("authorization", `Bearer ${apiToken}`);
    }
    if (userSub) {
      const bridgeSecret = process.env.TASTILE_WEB_BRIDGE_SECRET;
      if (!bridgeSecret) {
        console.warn("[proxy] TASTILE_WEB_BRIDGE_SECRET is unset; cannot forward bridge headers");
      } else {
        headers.set("x-tastile-web-bridge-secret", bridgeSecret);
        headers.set("x-tastile-web-session-user", userSub);
      }
    }
  }

  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("content-type", contentType);
  }

  for (const name of PASS_THROUGH_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const init: RequestInit = {
    method: request.method,
    headers,
  };

  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  try {
    let upstreamResponse = await fetch(url.toString(), init);
    let renewedToken: string | null = null;

    // The session api-token carries a core-side `expires_at` (~30 days) while
    // its cookie lives ~365 days, so an expired token used to surface as a
    // silent upstream 401. On 401, verify the BetterAuth session and mint a
    // fresh token once, then retry; when renewal is impossible, return an
    // explicit re-auth signal instead of the bare upstream 401.
    if (upstreamResponse.status === 401 && !getIsE2EBypass()) {
      const renewal = await renewSessionToken(request, headers);
      if (renewal.response) return renewal.response;
      if (renewal.token) {
        renewedToken = renewal.token;
        await upstreamResponse.body?.cancel();
        upstreamResponse = await fetch(url.toString(), init);
      }
    }

    if (!upstreamResponse.ok) {
      console.warn(
        `[proxy] upstream ${request.method} ${url.pathname} returned ${upstreamResponse.status}`,
      );
    }
    const responseHeaders = new Headers();
    for (const [name, value] of upstreamResponse.headers) {
      if (isSafeResponseHeader(name)) responseHeaders.set(name, value);
    }
    const response = new NextResponse(upstreamResponse.body, {
      status: upstreamResponse.status,
      headers: responseHeaders,
    });
    if (renewedToken) setApiTokenCookie(renewedToken, response);
    return response;
  } catch (error) {
    console.error(`[proxy] fetch failed for ${path} → ${url.toString()}:`, error);
    return NextResponse.json({ error: "Proxy request failed", path }, { status: 502 });
  }
}

function reAuthResponse(request: NextRequest, error: string): NextResponse {
  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("text/html")) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("error", "session_expired");
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.json({ error }, { status: 401 });
}

// Mints a replacement session api-token after an upstream 401. The
// BetterAuth session is re-verified here — the `tastile_uid` cookie alone is
// not proof of identity — before the bridge mints a new core token. Returns
// either the fresh token (with `authorization` already updated on `headers`)
// or a ready-made re-auth / failure response.
async function renewSessionToken(
  request: NextRequest,
  headers: Headers,
): Promise<{ token: string | null; response: NextResponse | null }> {
  const sessionUserSub = await resolveAuthenticatedUserSub({
    requestHeaders: request.headers,
  });
  if (!sessionUserSub) {
    return {
      token: null,
      response: reAuthResponse(request, "session expired; sign in again"),
    };
  }
  const token = await ensureDefaultApiTokenForUser(sessionUserSub);
  if (!token) {
    return {
      token: null,
      response: NextResponse.json({ error: "session renewal failed" }, { status: 502 }),
    };
  }
  headers.set("authorization", `Bearer ${token}`);
  return { token, response: null };
}

function isSafeResponseHeader(name: string): boolean {
  return !new Set([
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "te",
    "trailer",
    "transfer-encoding",
    "upgrade",
    "set-cookie",
  ]).has(name.toLowerCase());
}
// This GET handler intentionally performs an upstream fetch: it is the server-side
// Core API proxy, not a React render path or a local state mutation.
// react-doctor-disable-next-line react-doctor/nextjs-no-side-effect-in-get-handler
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return proxyRequest(request, path);
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return proxyRequest(request, path);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return proxyRequest(request, path);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return proxyRequest(request, path);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  return proxyRequest(request, path);
}
