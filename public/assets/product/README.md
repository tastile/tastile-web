# Product visual assets

This directory contains the canonical public visual assets for explaining Tastile.

## Primary representative language

The primary public image is a concrete use scene, not an abstract diagram:

- A person enters a task with a duration and deadline.
- Recurring and fixed commitments constrain the day.
- The task appears as a concrete calendar block.
- When an earlier activity runs long, the movable task shifts while fixed time remains in place.

`product-usecase.png` and `product-usecase-ja.png` are anonymous static composites based on current Web UI surfaces. They use the public sample; they are not production account screenshots, customer data, measured solver output, or telemetry. Their composition is intentionally explicit about that boundary inside the image.

The shared sample remains the factual anchor: the release-note draft requires 90 minutes and is due Friday at 17:00; design review runs 10:20–11:10; the draft is placed at 11:10–12:40; the customer call remains fixed at 13:00–14:00; review practice recurs Tuesday/Thursday at 07:00 for 30 minutes. A concrete representative image must keep those values consistent with `src/features/product-docs/model.ts` unless the canonical sample is changed there first.

## Auxiliary specification diagrams

The SVG time-block diagrams are auxiliary specification models. They may be used in detailed documentation after the concrete product meaning is already clear. They must not be the README representative image, the first-view hero, or the primary Open Graph image.

In those auxiliary models, horizontal position means proportional clock time, movable work keeps its duration while changing position, orange marks observed reality, dark marks fixed occupancy, green marks recurring output, dashed outlines mark planned or previous positions, and a red wall marks a deadline. Text remains allowed for object names, exact times, durations, deadlines, accessibility alternatives, and truthfulness boundaries.

## Media-specific compositions

| File family | Primary use | Question answered |
| --- | --- | --- |
| `product-usecase*` | README representative image and explanatory use scene | What does a person enter, and what schedule do they get? |
| `product-first-view*` | Rendered first-view evidence for desktop and mobile | Is the concrete use scene visible from the initial page rendering? |
| `product-usecase-og*.png` | Open Graph / social preview | Can the product be recognized as task and time management at feed size? |
| `constraints-declared*` | Constraint declarations | What facts must exist before work can be placed? |
| `constraints-to-placement*` | Placement | How do occupied time, fixed time, and deadline shape an executable gap? |
| `recurring-source*` | Recurrence | How does one source definition generate repeated occurrences? |
| `execution-lifecycle*` | Execution | What actually happened, including interruption, in proportional clock time? |
| `replanning-before-after*` | Replanning detail | What moves after a slip, and what stays protected? |

Files ending `-ja` carry localized Japanese visual labels. Files ending `-compact` are narrow-screen recompositions, not scaled-down desktop SVGs.

## Source and regeneration

The editable sources are:

- `src/features/marketing/ui/UseCaseVisual.tsx` for the concrete use-scene composition;
- `scripts/generate-product-assets.mts` for generated assets;
- `src/features/product-docs/model.ts` (`SHARED_SAMPLE`) for sample facts.

Regenerate all localized SVGs, compact variants, concrete representative PNGs, and Open Graph PNGs with:

```bash
bun run assets:generate
```

The command also rebuilds the static public site because the concrete representative PNGs are captured from the shipped composition. Regeneration requires the project Playwright dependency and a usable Chromium binary. Do not edit generated SVG or PNG output by hand.

Japanese SVGs embed `product-visual-jp-subset.woff2`, a subset of Noto Sans JP limited to the glyphs used by the generated diagrams. `NOTO-SANS-JP-OFL.txt` is the accompanying license.

## Truthfulness and usage conditions

Concrete composites must be labeled as anonymous fixtures or static composites. Auxiliary SVG diagrams must retain their specification-model boundary. Neither may be presented as proof of general availability, production operation, measured benchmark results, customer data, or evidence that every API operation is exposed in the current Web UI.

Implementation status, verification status, client exposure, and product availability remain separate facts documented in `/docs/availability`.

## Visual review criteria

Review the normal completed images, not hidden-text diagnostics:

1. Show the image without the repository name, specification, answer examples, or evaluation intent.
2. A first-time viewer should be able to say what kind of product it is, what the user enters, what the user gets, and how it differs from manually keeping a task list or calendar.
3. Record the viewer's free-form answers verbatim, including misreadings and remaining uncertainty.
4. Treat failure to identify task/schedule placement concretely as a design failure, even if the image is visually polished.
5. Hidden-text renders may be used only as a local diagnostic for shape quality; they are not product-comprehension acceptance evidence.
6. Verify the representative image at README width and the Open Graph crop at social/feed size before expanding the same system into additional diagrams.
7. English and Japanese variants must preserve the same sample values, causal relations, and truthfulness boundary.
