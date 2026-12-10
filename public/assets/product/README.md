# Product visual assets

This directory contains the canonical public visual language for explaining Tastile.

## Adopted visual language

Tastile is not explained as a list of feature cards. Its public visuals use spatial phenomena before prose:

- Horizontal position means proportional clock time when a continuous time axis is shown. Intervals keep the stated scale.
- The same movable object keeps the same width, silhouette, and end caps when it changes position. Its earlier position remains as a faint dashed footprint, so movement is visible as displacement rather than replacement.
- Filled color carries material role: blue is placed movable work, orange is observed reality, dark is fixed occupancy, and green is recurring output. Dashed outlines are planned, previous, or not-yet-materialized positions. A pale dashed break inside the orange trace is a pause.
- Fixed time is an anchored mass. The anchor is part of the object, so immovability does not depend on a legend.
- A deadline is a hard red wall crossing the time field.
- Recurrence is a one-to-many spatial branch: one dashed source produces repeated green occurrences. Categorical weekday grids are not continuous elapsed-time axes.
- A change is caused spatially where possible: the observed trace intrudes into the movable block's former footprint, and the block reseats after that intrusion.
- Every asset is a specification model. It is not a production screenshot, measured solver output, customer data, or telemetry.

Text is still used for object names, exact times, exact durations, accessibility alternatives, and the specification-model boundary. It is not the carrier of the primary relationship. Visible labels are grouped in the generated SVGs under `g.verbal`; diagnostic renders can hide that group without changing the spatial model.

The shared sample remains the causal anchor: the release-note draft keeps 90 minutes while moving from 11:00–12:30 to 11:10–12:40; the customer call remains fixed at 13:00–14:00; the design review actually ran 10:20–11:10 with a 10:35–10:45 pause; review practice recurs Tuesday/Thursday at 07:00 for 30 minutes.

## Candidate comparison and adoption rationale

Three materially different nonverbal candidates were produced as real renders before the final language was selected:

| Candidate | Representation principle | First-encounter result | Use in the final system |
| --- | --- | --- | --- |
| A — Layered causality | Three aligned planes separate intended, observed, and resolved states | Fixed objects and displacement were visible, but the planes could be misread as unrelated lanes | Not adopted as the main grammar |
| B — Physical constraint field | One shared channel makes occupancy, intrusion, fixed mass, and deadline spatially collide | Strongest key-visual appeal; causality was visible at the contact point but direction could be ambiguous in a still frame | Adopted for the social/hero key visual and motion-capable web composition |
| C — Sequential material transformation | Repeated frames preserve object positions while the same object changes state across time | Strongest immediate comprehension of what changed, what remained fixed, and what caused the change; weaker as a single key visual | Adopted for the README overview and explanatory replanning diagrams |

The adopted system is therefore not one mechanically repeated timeline. Explanatory diagrams use sequential comparison when state transformation is the question. Recognition-oriented media use the physical constraint field. Feature diagrams use the same object grammar but answer their own question.

## Media-specific compositions

- `product-overview.svg` is the README/desktop explanatory composition: full-day context plus three zoomed transformation frames.
- `product-overview-compact.svg` stacks the same transformation frames for narrow screens.
- `product-overview-og.png` is a separately composed 1200×630 social preview using the physical constraint field, not a shrink of the README image.
- Feature diagrams are independent answers to feature-specific questions rather than cropped copies of the overview.
- Files ending `-ja.svg` carry localized Japanese visual labels. Japanese public pages must use these rather than unconditional English diagrams.
- Files ending `-compact.svg` / `-compact-ja.svg` are narrow-screen recompositions, not scaled-down desktop SVGs.

## Assets

| File family | Primary use | Question answered |
| --- | --- | --- |
| `product-overview*` | README representative image, public introduction hero | How does one morning change shape when reality diverges? |
| `constraints-declared*` | Constraint declarations | What facts must exist before work can be placed? |
| `constraints-to-placement*` | Placement | How do occupied time, fixed time, and deadline shape an executable gap? |
| `recurring-source*` | Recurrence | How does one source definition generate repeated occurrences? |
| `execution-lifecycle*` | Execution | What actually happened, including interruption, in proportional clock time? |
| `replanning-before-after*` | Replanning | What moves after a slip, and what stays protected? |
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

1. With `g.verbal` hidden, a first-time viewer can identify repeated identity, movement or transformation, fixed obstacles or boundaries, and the visible cause of change.
2. If the hidden-text diagnostic does not communicate an essential relationship, change the spatial structure rather than rescuing it with a caption.
3. Time is proportional inside the stated scale; categorical views are spatially separated from continuous time.
4. The completed version preserves exact object names, times, durations, recurrence cadence, pause interval, deadline, and specification-model honesty.
5. English and Japanese variants preserve the same sample, numbers, causal relations, and specification-model boundary.
6. Light and dark presentation preserve the semantic distinction between planned, observed, movable, fixed, recurring, and deadline elements.
7. Diagram text is limited to names, numbers, precise boundaries, and accessibility support; explanatory paragraphs belong in surrounding documentation.
