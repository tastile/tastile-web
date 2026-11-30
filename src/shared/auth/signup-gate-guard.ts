import { APIError } from "better-auth/api";
import { Pool } from "pg";

import { ensureWebSignupGateSchema } from "@/lib/migrations/web-signup-gate";
import {
	getSignupPolicy,
	validateSignupInviteToken,
} from "./signup-gate-store";

// Signup-gate guard for BetterAuth user creation (web#258 review,
// 2026-11-28/29).  Wired as `databaseHooks.user.create.before` in
// src/shared/auth/better-auth/server.ts so it runs for EVERY user
// creation path — email/password, OAuth callbacks, and any future
// provider — not just the minimal-table INSERT the DB tests exercise.
//
// Rules:
// - The gate schema is re-ensured on every user creation; an ensure
//   failure propagates and fails the signup closed.
// - Only self-service `/sign-up/*` paths are token-checked here.  OAuth
//   callbacks (`/callback/*`) create users with provider-verified email
//   addresses, which satisfies the "verified identity OR single-use
//   secret" binding; the DB trigger still consumes the email-bound
//   invite and enforces the cap atomically for those paths.
// - When `invite_required` is set, `/sign-up/*` must present the invite
//   secret token (`inviteToken` body field or `x-tastile-signup-token`
//   header) matching the sign-up email.  Missing policy row ⇒
//   `getSignupPolicy` reports inviteRequired=true ⇒ token required ⇒
//   and the trigger denies the INSERT anyway.  No fail-open branch.

const INVITE_TOKEN_HEADER = "x-tastile-signup-token";

export interface SignupCreateRequestContext {
	path?: string | null;
	body?: unknown;
	headers?: Headers | null;
}

export function extractInviteToken(
	ctx: SignupCreateRequestContext,
): string | null {
	const fromBody =
		typeof ctx.body === "object" && ctx.body !== null
			? (ctx.body as Record<string, unknown>).inviteToken
			: undefined;
	if (typeof fromBody === "string" && fromBody.trim().length > 0) {
		return fromBody.trim();
	}
	const fromHeader = ctx.headers?.get(INVITE_TOKEN_HEADER)?.trim();
	return fromHeader && fromHeader.length > 0 ? fromHeader : null;
}

function isSelfServiceSignupPath(path: string | null | undefined): boolean {
	return typeof path === "string" && path.startsWith("/sign-up/");
}

export async function assertSignupGateForUserCreate(args: {
	path?: string | null;
	userEmail?: string | null;
	inviteToken?: string | null;
	pool?: Pool;
}): Promise<void> {
	const pool = args.pool;
	// Re-ensure on every user creation so a missing trigger can never
	// silently pass a NEW row.  Throws ⇒ signup fails closed.
	await ensureWebSignupGateSchema(pool);
	if (!isSelfServiceSignupPath(args.path)) {
		// OAuth callback / internal provisioning paths: the email is
		// provider-verified or operator-controlled; the trigger remains
		// the atomic enforcer for invite consumption and the cap.
		return;
	}
	const policy = await getSignupPolicy(pool);
	if (!policy.inviteRequired) {
		return;
	}
	const email = typeof args.userEmail === "string" ? args.userEmail : "";
	const inviteId =
		typeof args.inviteToken === "string" && args.inviteToken.length > 0 && email
			? await validateSignupInviteToken(args.inviteToken, email, pool)
			: null;
	if (!inviteId) {
		throw new APIError("FORBIDDEN", {
			message: "A valid signup invite token is required for this email address.",
		});
	}
}
