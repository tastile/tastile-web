# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Canonical Contract

**Read [`AGENTS.md`](./AGENTS.md) first.** It is the canonical contract for this repository (v1 domain routing, sync model, prohibitions, implementation status, env vars, current constraints). Do not duplicate its content here — this file is only a Claude Code adapter.

The workspace-level contract that binds this child repository to `tastile-core`, `tastile-desktop`, `tastile-android`, and `tastile-brands` lives in `../AGENTS.md` and `../docs/HARNESS.md`.

## Claude Code Configuration Layout

- Claude Code settings/hooks: `.claude/settings.json` / `.claude/hooks/` (both intentionally
  absent — see [ADR-0005](https://github.com/tastile/tastile-root/blob/main/docs/adr/0005-skills-and-mcp-extensions.md) for the rationale)
- Agent Skills (canonical): `.agents/skills/` — aude-skills v0.20.1 の 25 skill、`writing-discipline`、
  外部 Skill の `modern-web-guidance` / `design-discipline` / `design-intent`、project-local の
  `i18n-literal-guard` / `verify-tastile-change`。能力ごとの担当と使う場面は `AGENTS.md` の担当表が正本。
- Claude Code Skills (thin adapters): `.claude/skills/` (mirrors canonical, NOT a
  duplicate)。aude-skills / 外部 Skill は `.agents/skills/` への symlink で、`.claude/skills/` に実体を持つのは
  project-local の `i18n-literal-guard` のみ（`.agents/skills/i18n-literal-guard/` とは別内容の adapter）。

The Skill adapter pattern is a thin wrapper under `.claude/skills/` that delegates to
`.agents/skills/`. Do not author new Skills in `.claude/skills/` without a corresponding
canonical entry in `.agents/skills/`. 旧 per-commit reviewer loop は廃止済み (root ADR-0012)。
durable checkpoint は root ADR-0008 を維持し、commit / merge 前は
`../.agents/skills/verify-tastile-change/SKILL.md` による binding verification を行う。

## Commands, Architecture, Quality Gate, Subagent Rules

Architecture / Commands / Quality Gate / Subagent Rules are the canonical contract of
[`AGENTS.md`](./AGENTS.md). This adapter does NOT duplicate those sections — read
AGENTS.md for the canonical contract.

The Claude Code-specific notes that DO live here (and not in AGENTS.md):

- Mantine v9 (`@mantine/core`, `@mantine/dates`, `@mantine/form`, `@mantine/hooks`) with
  Tailwind CSS v4 is the preferred UI primitive set.
- React Compiler is enabled in `next.config.ts`. Avoid manual memoization (`useMemo`,
  `useCallback`) unless required by an external library that breaks under the compiler;
  the relevant react-doctor rule is disabled in `doctor.config.ts` to reflect that.
- **No business logic in client** (mirrors AGENTS.md invariant, repeated here for the
  Claude-only session where AGENTS.md may not have been re-read after wake-up).

## Key Cross-References

The v1 domain spec lives in `../tastile-core/v1/` (Tile / Plan / Placement / Execution, invariants, read-model endpoints, API contracts), and the generated OpenAPI types are at `src/shared/api/v1/openapi-generated.d.ts` (regenerate via `bun run generate-types`). The design system source of truth is `docs/DESIGN-SYSTEM.md`, the Linear-derived visual baseline is `docs/awesome-design-md/design-md/linear.app/DESIGN.md` (per `docs/decisions.md`), and the architectural decisions log is `docs/decisions.md`. For the BFF→core auth contract in E2E, see root ADR-0016 and `../.agents/skills/verify-tastile-change/SKILL.md` for binding verification (Better Auth session / cookies, server-only secrets, Stripe, proxy). E2E stack prerequisites: `scripts/browser-tests/up-stack.sh` requires the `tastile-v1-api:latest` wslc image to already exist; build it from a local `tastile-core` checkout (`crates-v1` release build) or use CI `ubuntu-latest` — the workspace must not be a build dependency, so this repository stays buildable from a standalone clone (root ADR-0019).

## Next.js 16 Caveat

Next.js 16 has breaking changes — conventions, APIs, and file structure may differ from training data. Before writing route/handler code, read the relevant guide under `node_modules/next/dist/docs/`. Treat the agent-rules block automatically prepended at the end of `AGENTS.md` by `next dev` as canonical; do not strip it from committed work.

## Environment

Secret values are stored only in the self-hosted Infisical project. Run `infisical login` once, then use `bun dev`, `bun run dev:staging`, or `bun run dev:prod`; each command retrieves `/tastile/web` secrets for that environment and fails closed if retrieval fails. Do not create a local `.env` file. `.env.example` lists blank variable names only. For recovery tools that require a file, run `../scripts/restore-infisical-env.ps1 -Repository web -Environment <development|staging|production>` from this repository and remove the generated file after use.

Key variable groups:

The variable groups are Stripe billing (`STRIPE_*`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_APP_URL`), desktop download/version (`TASTILE_DESKTOP_MANIFEST_URL`, `NEXT_PUBLIC_TASTILE_DESKTOP_VERSION`, `TASTILE_DESKTOP_VERSION`), Better Auth (`BETTER_AUTH_*`, `BETTER_AUTH_SECRET`, `TASTILE_AUTH_DATABASE_URL`, `TASTILE_WEB_BRIDGE_SECRET` (→ JWT, root ADR-0016)), the `tastile-core` API (`CLOUD_API_BASE`, `NEXT_PUBLIC_DAEMON_BASE_URL`, `TASTILE_RUST_API_URL`, `TASTILE_USE_RUST_CORE`), and analytics + hosts (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_APEX_HOST`, `NEXT_PUBLIC_APP_HOST`).

`.env.local` and other dotenv files are not used as fallback. The Vitest config keeps `envDir: false` and its explicit empty test override; retrieve required test values through Infisical.

## Containerization

`Containerfile` (not `Dockerfile`) is the canonical image definition. Multi-stage: `oven/bun:1.3.14` build → `node:20-bookworm-slim` run, producing a Next standalone bundle (`output: "standalone"` in `next.config.ts`).

## Quality Gate (project-local invariants)

These are non-negotiable for any change that touches this repository:

1. `bun run check` passes with zero errors and zero unjustified warnings.
2. Knip reports no unused dependencies, exports, or files in the changed scope (broad ignores are forbidden).
3. Biome and ESLint both pass; do not silence rules project-wide to pass.
4. Vitest unit/component tests cover changed behavior; do not mark complete on a single happy-path test.
5. E2E changes (auth, billing, proxy, event behavior) require focused Playwright coverage and must respect `E2E_BYPASS_AUTH=0` unless the test is explicitly the bypass path.
6. UI changes must be verified in an actual rendered browser (Playwright or equivalent) before claiming completion — type-check and unit tests are not sufficient.
7. The release path (`bun run check:release`) is the only sanctioned signal for "ship-ready". `bun run check` is the iteration floor.

## Subagent / Parallelization Rules

See [`AGENTS.md`](./AGENTS.md) "Repository invariants" and the workspace canonical
[ADR-0007](https://github.com/tastile/tastile-root/blob/main/docs/adr/0007-release-branch-and-ticket-workflow.md) + ADR-0008.
Claude Code-specific addition: commit / merge 前は root `../.agents/skills/verify-tastile-change/SKILL.md` を使う。旧 per-commit reviewer loop は廃止済み (root ADR-0012)。
