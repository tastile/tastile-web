# Tastile

Tastile is an execution-control system for everyday life. You declare intentions, requirements, time constraints, and what actually happened; Tastile resolves them into executable time structure, keeps current execution visible, and adjusts future placements when reality diverges.

It is not a task-list or calendar replacement. A calendar is only one view of the resolved time structure. Tastile's product boundary is the connection between life requirements, protected time, observed execution, remaining capacity, and the trade-offs a person still has to choose.

![Synthetic life fixture: a course report requiring four total hours is resolved across weekday evening windows while work, commute, language practice, and sleep remain protected. A Thursday execution starts late, pauses, resumes, and finishes; remaining report work moves inside future windows, while low-priority errands surface a capacity conflict before Saturday noon.](public/assets/product/product-usecase.png)

The image is a synthetic public fixture grounded in the v1 contract and current client evidence. It is not a production account screenshot, customer data, measured solver output, or a promise that every planning primitive is editable in every client.

## Main capabilities

- Declare life requirements with duration, completion shape, deadline, priority, recurrence, time windows, and fixed commitments.
- Generate occurrences from recurring sources without manually copying future instances.
- Resolve executable placements inside usable capacity while protecting work, commute, sleep, and other fixed structure.
- Record execution as observed facts — start, pause, resume, finish — instead of overwriting the plan.
- Adjust future movable placements when reality changes, and expose blocked or insufficient capacity instead of pretending everything fits.
- Keep the human/system boundary explicit: Tastile resolves structure; people choose priority trade-offs, deferral, shortening, and replacement.

Client and API exposure are intentionally bounded. In particular, pause and resume are part of the v1 API contract but are not described as generally operable Web controls today. Availability, verification evidence, and distribution boundaries are documented instead of inferred from schema names.

## Public documentation and usage conditions

- Product documentation: `/docs`
- Public synthetic life scenario: `/docs/sample`
- Implementation and availability matrix: `/docs/availability`
- API reference: `/docs/api` when the application service is running
- Product model and scenario source: [`docs/product-public-model.md`](docs/product-public-model.md)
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
