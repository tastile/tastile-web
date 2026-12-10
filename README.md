# Tastile

Tastile turns declared work into inspectable time. Instead of treating a task list and a calendar as separate copies of intent, it keeps duration, deadlines, recurrence, fixed events, execution events, and future re-placement connected.

![Specification model showing one morning in three states: planned positions, observed reality intruding into a movable block, and the reseated block while fixed time and the deadline remain.](public/assets/product/product-overview.svg)

The diagram is a specification model using the public sample; it is not a production screenshot or measured telemetry.

## Main capabilities

- Declare tasks with duration, deadline or fixed-time constraints, priority, recurrence, and scheduling conditions.
- Generate one-time or repeated occurrences from a durable source definition.
- Place executable time blocks while protecting fixed time.
- Record execution as lifecycle events such as start, pause, resume, and finish where the client exposes those controls.
- Re-evaluate future auto-managed placements when planned and actual time diverge.

Client and API exposure are intentionally bounded. In particular, pause and resume are part of the v1 API contract but are not described as generally operable Web controls today. Availability, verification evidence, and distribution boundaries are documented instead of inferred from schema names.

## Public documentation and usage conditions

- Product documentation: `/docs`
- End-to-end sample: `/docs/sample`
- Implementation and availability matrix: `/docs/availability`
- API reference: `/docs/api` when the application service is running
- Visual asset source and review criteria: [`public/assets/product/README.md`](public/assets/product/README.md)

The public product documentation is static content served without requiring sign-in, Core API availability, or a database connection. The authenticated application, its routes, data model, invite or capacity policy, and existing client surfaces remain separate and are not reduced by the public documentation layer.

Tastile is not represented here as unrestricted general availability or as a currently purchasable product. Sign-up can be constrained by invitation or capacity policy; billing, distribution, and general-availability claims require separate verification.

## Development

Prerequisites: Bun 1.4.2 or newer. Secret values are managed through Infisical; do not create a local `.env` file.

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000). For production API smoke tests, use `bun run dev:prod` and read [`docs/dev-prod-api-switch.md`](docs/dev-prod-api-switch.md).

Fast validation:

```bash
bun run check
```

Release-level validation:

```bash
bun run check:release
```

Regenerate product visual assets:

```bash
bun run assets:generate
```

## Repository contract

Read [`AGENTS.md`](AGENTS.md) before changing architecture or domain code. This repository is the Web thin client: business rules belong to `tastile-core`, and client state changes follow the command/event/reducer path. Keep commits focused and do not introduce alternate state models that bypass that flow.
