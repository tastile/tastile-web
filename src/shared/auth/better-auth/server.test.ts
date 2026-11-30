import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

// Regression test for #134: the minimal release must skip the
// email-verification gate so new accounts land directly in the dashboard.
// Future BetterAuth upgrades that re-enable the gate, or that turn off
// autoSignIn, are caught here before they ship.
//
// We read server.ts as text and assert the canonical config fragments are
// present. We deliberately do NOT invoke `getAuth()` because it constructs
// a live BetterAuth instance (Hyperdrive pool + Postgres). If `createAuth`
// drifts away from the minimal-release contract, this test fails.

const HERE = dirname(fileURLToPath(import.meta.url));
const SERVER_TS = join(HERE, "server.ts");

function readServerSource(): string {
	return readFileSync(SERVER_TS, "utf8");
}

describe("better-auth minimal-release signup config (#134)", () => {
	const source = readServerSource();

	it("disables the email-verification gate at signup", () => {
		expect(source).toMatch(/emailAndPassword:\s*\{[^}]*requireEmailVerification:\s*false/m);
	});

	it("auto-signs in new accounts so the session is immediately usable", () => {
		expect(source).toMatch(/emailAndPassword:\s*\{[^}]*autoSignIn:\s*true/m);
	});

	it("does not send a verification email at signup", () => {
		expect(source).toMatch(/emailVerification:\s*\{[^}]*sendOnSignUp:\s*false/m);
	});

	it("keeps the password reset hook enabled", () => {
		expect(source).toMatch(/emailAndPassword:\s*\{[^}]*enabled:\s*true/m);
	});

	it("does not re-enable requireEmailVerification anywhere in createAuth", () => {
		// Catch a sneaky duplicate that overrides the minimal-release value.
		const matches = source.match(/requireEmailVerification:\s*true/g);
		expect(matches).toBeNull();
	});
});

// web#258: public deployments must be able to restrict self-service sign-up
// to approved email domains. The hook is env-gated so unset keeps the
// open behavior; acceptance envs set TASTILE_SIGNUP_ALLOWED_EMAIL_DOMAINS.
describe("better-auth signup domain allowlist (web#258)", () => {
	const source = readServerSource();

	it("gates /sign-up/email behind TASTILE_SIGNUP_ALLOWED_EMAIL_DOMAINS", () => {
		expect(source).toContain("TASTILE_SIGNUP_ALLOWED_EMAIL_DOMAINS");
		expect(source).toMatch(/ctx\.path !== "\/sign-up\/email"/);
		expect(source).toMatch(/APIError\("FORBIDDEN"/);
	});

	it("compares the email domain case-insensitively against the allowlist", () => {
		expect(source).toMatch(/toLowerCase\(\)/);
		expect(source).toMatch(/allowed\.includes\(domain\)/);
	});
});

// web#258 hardening: every BetterAuth user-creation path must pass the
// signup gate — not just /sign-up/email.  The databaseHooks.user.create
// chokepoint covers email/password, OAuth callbacks, and future providers;
// the DB trigger remains the atomic enforcer for invite consumption and
// the registration cap.
describe("better-auth signup gate wiring (web#258)", () => {
	const source = readServerSource();

	it("guards every user creation via databaseHooks.user.create.before", () => {
		expect(source).toMatch(/databaseHooks:\s*\{[\s\S]*?user:\s*\{[\s\S]*?create:\s*\{[\s\S]*?before:/);
		expect(source).toContain("assertSignupGateForUserCreate");
	});

	it("re-ensures the gate schema on signup-capable paths in the before-hook", () => {
		expect(source).toContain("ensureWebSignupGateSchema");
		expect(source).toMatch(/ctx\.path\.startsWith\("\/sign-up\/"\)/);
		expect(source).toMatch(/ctx\.path\.startsWith\("\/callback\/"\)/);
	});
});
