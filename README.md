# Tastile Web

Tastile is an execution-control system for life requirements. It is not a calendar replacement, a task list, or an automatic time-blocking cosmetic layer: people declare what life requires, Tastile Core resolves those requirements into time structure, execution facts remain distinct from plans, and unresolved trade-offs return to the person as explicit decisions.

This repository contains the browser client, public documentation surface, and marketing site. Domain meaning and resolution authority belong to `tastile-core`; this client must not reimplement Core resolution logic.

![Tastile public concept visual](public/assets/product/tastile-explanation-readme.svg)

## What Tastile does

- **Represents life as requirements, not only events.** A requirement can carry total time, session bounds, recurrence, fixed constraints, priority, evaluation period, and a deadline.
- **Resolves time structure in Core.** Occurrences and placements are derived from declared requirements, available windows, fixed commitments, and protected time. Clients consume the result through the API rather than recomputing it independently.
- **Keeps plans and facts separate.** Start, pause, resume, finish, elapsed time, and active time are execution facts. They do not silently rewrite the original placement.
- **Returns judgment to the person.** When capacity is insufficient or priorities conflict, Tastile makes the conflict visible instead of pretending that every commitment fits. The person decides what to continue, defer, shorten, or replace.

The visual above is a specification-shaped product-system composition, not production telemetry, customer data, measured solver output, or proof of general availability. The page/section-to-visual coverage map is maintained in [`docs/design/capability-visual-coverage-2026-12/index.md`](./docs/design/capability-visual-coverage-2026-12/index.md).

## Public documentation map

The public site separates product understanding from contract details:

- Home introduces the concept and the boundary between system resolution and human judgment.
- Product documentation explains the synthetic life scenario, requirement declaration, generation, placement, execution, adjustment, backend structure, implementation evidence, and availability boundaries.
- The API reference remains the technical contract surface rather than the product story.
- The web application, authentication, registration restrictions, billing, legal pages, and download flow are separate product surfaces and are not replaced by this documentation.

Static public documentation must remain readable without authentication, a running Core backend, or additional paid infrastructure.

## Repository role

`tastile-web` is a thin browser client and public web surface for the Tastile system. It provides browser/PWA access, documentation, billing and dashboard surfaces, download routing, and API-mediated interaction with `tastile-core`.

Architectural invariants:

- Core owns domain vocabulary, resolution, and effective state.
- Clients issue commands and consume read models; they do not maintain a competing solver or derive Effective state locally.
- Public explanation must distinguish specification, Core implementation, verified paths, client exposure, and current service availability.
- Public fixtures and diagrams must not masquerade as measured production behavior.

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Better Auth and the `tastile-core` API
- Vitest and Playwright
- Tailwind CSS v4 and Mantine v9

## Project layout

```text
src/
  app/          Next.js routes and API handlers
  features/     Product, marketing, documentation, and application features
  lib/          Client integration, validation, and local infrastructure
  shared/       Shared API, i18n, UI, and configuration primitives
scripts/        Repository automation
e2e/            Playwright coverage
docs/           Product, design, development, and decision documentation
public/         Static public assets and contracts
```

## Prerequisites

- Node.js 24.0.0 or newer
- Bun 1.4.2 or newer

## Environment

Secret values are stored only in the self-hosted Infisical project configured in `.infisical.json`. Sign in once with `infisical login`; `bun dev`, `bun run dev:staging`, and `bun run dev:prod` fetch the selected environment's `/tastile/web` secrets at startup. If Infisical authentication or retrieval fails, the command exits without starting Next.js.

Do not create a local `.env` file. `.env.example` contains only the blank key schema. To recover a local environment file for a tool that requires one, run `../scripts/restore-infisical-env.ps1 -Repository web -Environment <development|staging|production>` from this directory, then remove the generated file when finished.

Desktop download and versioning are resolved from the public installer manifest by default. `TASTILE_DESKTOP_MANIFEST_URL` optionally overrides the manifest URL; `NEXT_PUBLIC_TASTILE_DESKTOP_VERSION` and `TASTILE_DESKTOP_VERSION` remain only for compatibility.

## Installation and development

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

To smoke-test the dev server against the public production API without a separate deployment, run `bun run dev:prod`. See [`docs/dev-prod-api-switch.md`](./docs/dev-prod-api-switch.md) for variables, authentication caveats, and troubleshooting.

## Quality gates

Fast local validation:

```bash
bun run check
```

Release-level validation:

```bash
bun run check:release
```

Browser coverage runs separately:

```bash
bun run test:e2e
```

The repository quality gate includes lint, type checking, unit tests, and production build verification. UI changes also require actual rendered-browser verification before completion is claimed.

## Contribution expectations

- Read `AGENTS.md` before changing domain, architecture, or delivery-sensitive code.
- Keep changes focused and do not bypass the command/event/read-model boundary.
- Do not introduce alternate state models that reimplement Core resolution in the browser.
- Keep `/dashboard` as the main authenticated web surface unless there is a clear product reason otherwise.
- Run `bun run check` before opening or updating a PR.

## Deployment

Cloud deployment is currently stopped; the project runs local-first per the root HARNESS decision. The formal-release target is a self-hosted Ubuntu VM + Docker Compose stack behind Caddy + Cloudflare Tunnel, not AWS. See `AGENTS.md` and the root ADRs for the canonical platform decision.

When cloud deployment resumes, the minimum pre-deploy checklist is:

```bash
bun run check:release
bun run test:e2e
```
