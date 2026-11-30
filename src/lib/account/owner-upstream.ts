import { getAccountOwnerId, getAccountUserSub } from "@/shared/auth/account-session";
import { isE2EBypassEnabled } from "@/shared/config/runtime-env";

// Server-side credentials for owner-scoped core endpoints
// (`/v1/owners/{kind}/{id}` and `/v1/owners/{kind}/{id}/export`, web#82).
//
// Two transports mirror `src/app/api/proxy/[...path]/route.ts`:
//   - E2E bypass: the local daemon trusts `x-owner-id` / `x-actor-id`.
//   - Production: the web→core bridge headers authenticate as
//     `CredentialKind::Bridge`, which core treats as owner-equivalent —
//     including the `OwnerAdmin` gate on export/delete (tastile-core
//     `handlers/common.rs::require`).

export interface OwnerUpstreamCredentials {
  /** v1 owner id (UUIDv5 of the BetterAuth user id). */
  ownerId: string;
  /** Headers to attach to the upstream fetch. */
  headers: Headers;
}

/**
 * Resolves the caller's owner id plus the upstream auth headers, or
 * `null` when the request has no authenticated session.
 */
export async function resolveOwnerUpstreamCredentials(): Promise<OwnerUpstreamCredentials | null> {
  const ownerId = await getAccountOwnerId();
  if (!ownerId) return null;

  if (isE2EBypassEnabled()) {
    const headers = new Headers();
    headers.set("x-owner-id", ownerId);
    headers.set("x-actor-id", ownerId);
    return { ownerId, headers };
  }

  const userSub = await getAccountUserSub();
  const bridgeSecret = process.env.TASTILE_WEB_BRIDGE_SECRET;
  if (!userSub || !bridgeSecret) return null;

  const headers = new Headers();
  headers.set("x-tastile-web-bridge-secret", bridgeSecret);
  headers.set("x-tastile-web-session-user", userSub);
  return { ownerId, headers };
}
