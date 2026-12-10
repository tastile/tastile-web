# Product visual assets

This directory contains the canonical public visual assets for explaining Tastile.

## Primary representative language

The primary public image is an execution-control scene, not a task-list screenshot, ordinary calendar, or abstract diagram:

- Life requirements are declared with duration, completion shape, deadline, priority, recurrence, and constraints.
- Protected structure such as work, commute, evening windows, and sleep shapes where executable placements can exist.
- Current execution is visible as observed reality, including interruption and the difference between planned, elapsed, and active time.
- Future movable work is adjusted inside available windows.
- When capacity is insufficient, the remaining human trade-off is visible instead of being hidden by a denser calendar.

`product-usecase.png` and `product-usecase-ja.png` are synthetic public fixtures grounded in the v1 contract and current client evidence. They are not production account screenshots, customer data, measured solver output, telemetry, or proof that every planning primitive is editable in every client. Their composition is intentionally explicit about that boundary inside the image.

The canonical public scenario is `LIFE_SCENARIO` in `src/features/product-docs/model.ts` and the narrative source is `docs/product-public-model.md`. A representative image must keep those facts consistent unless the canonical scenario is changed there first.

## Media-specific compositions

| File family | Primary use | Question answered |
| --- | --- | --- |
| `product-usecase*` | README representative image and explanatory execution-control scene | How do life requirements, time structure, execution, and adjustment connect? |
| `product-first-view*` | Rendered first-view evidence for desktop and mobile | Is the execution-control meaning visible from the initial page rendering? |
| `product-usecase-og*.png` | Open Graph / social preview | Can the product be recognized as execution control rather than a generic calendar at feed size? |

Files ending `-ja` carry localized Japanese visual labels. Files ending `-mobile` are narrow-screen captures rather than scaled-down desktop images.

## Source and regeneration

The editable sources are:

- `src/features/marketing/ui/UseCaseVisual.tsx` for the execution-control scene composition;
- `scripts/generate-product-assets.mts` for generated assets;
- `src/features/product-docs/model.ts` (`LIFE_SCENARIO`) for scenario facts;
- `docs/product-public-model.md` for product understanding, claim/evidence mapping, and the public synthetic life scenario.

Regenerate all localized representative PNGs and Open Graph PNGs with:

```bash
bun run assets:generate
```

The command also rebuilds the static public site because the representative PNGs are captured from the shipped composition. Regeneration requires the project Playwright dependency and a usable Chromium binary. Do not edit generated SVG or PNG output by hand.

## Truthfulness and usage conditions

Synthetic composites must be labeled as synthetic fixtures or static composites. They may not be presented as proof of general availability, production operation, measured benchmark results, customer data, or evidence that every API operation is exposed in the current Web UI.

Implementation status, verification status, client exposure, and product availability remain separate facts documented in `/docs/availability`.

## Visual review criteria

Review the normal completed images, not hidden-text diagnostics:

1. Show the image without the repository name, specification, answer examples, or evaluation intent.
2. A first-time viewer should be able to say what kind of product it is, what life requirements or constraints enter it, what executable structure or current execution they get back, and how it differs from manually keeping a task list, calendar, or simple automatic time-blocking tool.
3. Record the viewer's free-form answers verbatim, including misreadings and remaining uncertainty.
4. Treat answers that reduce the product to a daily planner, to-do list converted into a calendar, or ordinary calendar as failure evidence, even if the image is visually polished.
5. Hidden-text renders may be used only as a local diagnostic for shape quality; they are not product-comprehension acceptance evidence.
6. Verify the representative image at README width and the Open Graph crop at social/feed size.
7. English and Japanese variants must preserve the same scenario values, causal relations, and truthfulness boundary.
