# Product visual assets

This directory contains the canonical public visual language for explaining Tastile.

## Adopted visual language

Tastile is not explained as a list of feature cards. Its public diagrams use one shared spatial language:

- Horizontal position means actual clock time when a time axis is shown. Intervals are proportional inside the stated scale.
- Vertical position means clock time only in compact mobile compositions. Columns in those compositions are categorical roles: declared, observed, executable.
- Solid filled blocks are committed or observed time. Dashed outlines are planned or previous placement. Hatching marks pre-change movable work. A pause is shown as a recessed, dashed-interval gap inside the observed execution block. A red dashed boundary is a deadline.
- A change is shown by movement of the same block across time, with alignment or measurement marks for the actual time difference, while length, fixed time, deadline, and recorded facts remain visibly intact.
- Weekday recurrence diagrams use categorical columns rather than a continuous time axis because weekday order, not elapsed duration, is the relevant relation.
- Every asset is a specification model. It is not a production screenshot, measured solver output, customer data, or telemetry.

The shared sample remains the causal anchor: the release-note draft keeps 90 minutes while moving from 11:00–12:30 to 11:10–12:40; the customer call remains fixed at 13:00–14:00; the design review actually ran 10:20–11:10 with a 10:35–10:45 pause; review practice recurs Tuesday/Thursday at 07:00 for 30 minutes.

## Candidate comparison and adoption rationale

Three implementation candidates were produced as real renders before the final language was selected:

| Candidate | Representation principle | Result |
| --- | --- | --- |
| A — Time-structure transformation | Direct proportional timeline: the movable block changes position while invariants remain spatially unchanged | Strongest causal reading; adopted as the base language |
| B — Constraint field | Constraints and negative space dominate, with placement emerging from occupied/available regions | Useful for explaining inputs, but weaker at showing what changes after execution |
| C — Control surface | Product-like controls and explicit human/system role separation dominate | Useful role separation, but too close to UI furniture and weaker as an external explanation |

The final assets adopt A as the primary representation. B informs the constraint-specific diagrams through occupied time, deadline boundaries, and open-space interpretation. C informs only the explicit distinction between what is declared, what is observed, and what becomes executable; the final assets do not imitate application chrome.

## Media-specific compositions

The same visual language is preserved, but assets are not mechanically reused across media:

- `product-overview.svg` is the README/desktop explanatory composition.
- `product-overview-compact.svg` reflows the same roles into a vertical clock-time composition for narrow screens.
- `product-overview-og.png` is a separately composed 1200×630 social preview, not a shrink of the README image.
- Feature diagrams are independent answers to feature-specific questions rather than cropped copies of the overview.
- Files ending `-ja.svg` carry localized Japanese visual labels. Japanese public pages must use these rather than unconditional English diagrams.
- Files ending `-compact.svg` / `-compact-ja.svg` are narrow-screen recompositions, not scaled-down desktop SVGs.

## Assets

| File family | Primary use | Question answered |
| --- | --- | --- |
| `product-overview*` | README representative image, public introduction hero | How do declared facts and observed reality become executable time? |
| `constraints-declared*` | Constraint declarations | What facts must exist before work can be placed? |
| `constraints-to-placement*` | Placement | How do constraints shape placement while preserving duration? |
| `recurring-source*` | Recurrence | How does one source definition generate repeated occurrences? |
| `execution-lifecycle*` | Execution | What actually happened, in proportional clock time? |
| `replanning-before-after*` | Replanning | What may move after a slip, and what stays protected? |
| `product-overview-og*.png` | Open Graph / social preview | Can the product premise be recognized at feed size? |

## Source and regeneration

The editable source is `scripts/generate-product-assets.mts`. The factual sample comes from `src/features/product-docs/model.ts` (`SHARED_SAMPLE`). Regenerate all localized SVGs, compact variants, and Open Graph PNGs with:

```bash
bun run assets:generate
```

Do not edit generated SVG or PNG output by hand. Update the shared sample or generator, regenerate, and inspect rendered raster output.

Japanese SVGs embed `product-visual-jp-subset.woff2`, a subset of Noto Sans JP limited to the glyphs used by the generated diagrams. The subset keeps localized diagrams readable when the viewer's system does not provide a Japanese font; `NOTO-SANS-JP-OFL.txt` is the accompanying license. Open Graph PNGs are rasterized through the browser engine so the embedded font is preserved. Regenerating assets therefore requires the project Playwright dependency and a usable Chromium binary.

## Truthfulness and usage conditions

These diagrams may be used in the README, public product documentation, and external explanations only while preserving the specification-model label. They must not be presented as proof of general availability, production screenshots, measured benchmark results, or evidence that every API operation is exposed in the current Web UI.

Implementation status, verification status, client exposure, and product availability remain separate facts documented in `/docs/availability`.

## Visual review criteria

Review rendered final candidates, not only SVG source:

1. A first-time reader can identify what changes and what remains invariant without a prior specification briefing.
2. Time is proportional inside the stated scale; categorical views are explicitly categorical.
3. Text and blocks do not overlap at README width, mobile width, and social-preview size.
4. English and Japanese variants preserve the same sample, numbers, causal relations, and specification-model boundary.
5. Light and dark presentation preserve the semantic distinction between planned, observed, movable, fixed, and deadline elements.
6. Diagram text is limited to labels needed to read the visual model; paragraphs belong in surrounding prose.
