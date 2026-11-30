import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import {
	getSignupPolicy,
	issueSignupInvite,
	listSignupInvites,
	revokeSignupInvite,
	setSignupPolicy,
	MAX_INVITE_TTL_MS,
} from "@/shared/auth/signup-gate-store";

// Operator API for the registration gate (web#258, NF04-W07).
//
// Who can call it: holders of TASTILE_SIGNUP_ADMIN_SECRET (Infisical
// /tastile/web), presented as `Authorization: Bearer <secret>` or the
// `x-tastile-admin-secret` header.  The secret is compared in constant
// time; when unset the route fails closed with 403.  There is no
// session-cookie path — this is an operator/CLI surface, not a user API.
//
// What it does: read/set the signup policy, issue single-use invite
// tokens, revoke invites, and list invite state.  Every mutation writes
// a web_signup_admin_audit row inside the same transaction (actor =
// "admin-api").  The invite `token` is returned exactly once at issuance
// and is never persisted or logged — deliver it to the invitee out of
// band.
//
// Runbook (see docs/auth/signup-gate.md):
//   curl -X POST $ORIGIN/api/admin/signup-gate \
//     -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" \
//     -H "content-type: application/json" \
//     -d '{"action":"issue-invite","email":"user@example.com"}'

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ACTOR = "admin-api";
const DEFAULT_INVITE_TTL_SECONDS = 7 * 24 * 60 * 60;

const postSchema = z.discriminatedUnion("action", [
	z.object({ action: z.literal("set-policy") }).extend({
		inviteRequired: z.boolean(),
		maxUsers: z.number().int().min(0).max(1_000_000_000).nullable(),
	}),
	z.object({
		action: z.literal("issue-invite"),
		email: z
			.string()
			.min(3)
			.max(320)
			.refine((v) => v.includes("@"), { message: "invalid email" }),
		ttlSeconds: z
			.number()
			.int()
			.min(60)
			.max(MAX_INVITE_TTL_MS / 1000)
			.optional(),
	}),
	z.object({
		action: z.literal("revoke-invite"),
		inviteId: z.string().uuid(),
	}),
]);

function secretMatches(request: Request): boolean {
	const expected = process.env.TASTILE_SIGNUP_ADMIN_SECRET?.trim();
	if (!expected) return false;
	const header = request.headers.get("x-tastile-admin-secret")?.trim();
	const bearer = request.headers.get("authorization")?.trim();
	const provided =
		header ||
		(bearer?.toLowerCase().startsWith("bearer ")
			? bearer.slice("bearer ".length).trim()
			: null);
	if (!provided) return false;
	const a = Buffer.from(provided, "utf8");
	const b = Buffer.from(expected, "utf8");
	return a.length === b.length && timingSafeEqual(a, b);
}

function unauthorized() {
	return NextResponse.json({ error: "unauthorized" }, { status: 403 });
}

export async function GET(request: Request) {
	if (!secretMatches(request)) return unauthorized();
	try {
		const [policy, invites] = await Promise.all([
			getSignupPolicy(),
			listSignupInvites(),
		]);
		return NextResponse.json({ policy, invites }, {
			headers: { "cache-control": "no-store" },
		});
	} catch (err) {
		console.error("[signup-gate] admin GET failed", err);
		return NextResponse.json({ error: "signup gate unavailable" }, { status: 503 });
	}
}

export async function POST(request: Request) {
	if (!secretMatches(request)) return unauthorized();
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
	}
	const parsed = postSchema.safeParse(body);
	if (!parsed.success) {
		return NextResponse.json(
			{ error: "invalid request", issues: parsed.error.issues },
			{ status: 400 },
		);
	}
	const input = parsed.data;
	try {
		switch (input.action) {
			case "set-policy": {
				await setSignupPolicy(
					{
						inviteRequired: input.inviteRequired,
						maxUsers: input.maxUsers,
					},
					undefined,
					ACTOR,
				);
				const policy = await getSignupPolicy();
				return NextResponse.json({ policy });
			}
			case "issue-invite": {
				const ttlSeconds =
					input.ttlSeconds ?? DEFAULT_INVITE_TTL_SECONDS;
				const invite = await issueSignupInvite(
					input.email,
					new Date(Date.now() + ttlSeconds * 1000),
					undefined,
					ACTOR,
				);
				// `token` is returned exactly once here; it is not stored.
				return NextResponse.json({ invite }, { status: 201 });
			}
			case "revoke-invite": {
				const revoked = await revokeSignupInvite(input.inviteId, undefined, ACTOR);
				if (!revoked) {
					return NextResponse.json(
						{ error: "invite not found or already consumed/revoked" },
						{ status: 404 },
					);
				}
				return NextResponse.json({ revoked: true });
			}
		}
	} catch (err) {
		console.error("[signup-gate] admin POST failed", err);
		return NextResponse.json({ error: "signup gate unavailable" }, { status: 503 });
	}
}
