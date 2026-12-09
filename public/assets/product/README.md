# Product visual assets

This directory contains the canonical public product diagrams for Tastile.

## Assets

| File | Use | Meaning |
| --- | --- | --- |
| `product-overview.svg` | README representative image, external product introductions | Declared constraints become placement, execution, and replanning through one shared sample |
| `constraints-to-placement.svg` | Task/constraint and placement explanations | Deadline work, fixed events, recurrence, priority, and duration produce inspectable time blocks |
| `execution-lifecycle.svg` | Execution explanations | Start, pause, resume, and finish are lifecycle events; client exposure is narrower than the API contract |
| `replanning-before-after.svg` | Reflow/replanning explanations | A slipped execution moves an auto-managed future placement while fixed time remains protected |
| `product-overview-og.png` | Social / Open Graph preview | Raster rendering of `product-overview.svg` at 1200×675 |

## Source and regeneration

The editable source is `scripts/generate-product-assets.mts`. The shared factual sample comes from `src/features/product-docs/model.ts` (`SHARED_SAMPLE`). Regenerate all SVGs and the Open Graph PNG with:

```bash
bun run assets:generate
```

Do not edit the SVG output by hand. Update the shared sample or the generator, regenerate, and review the rendered result.

## Truthfulness and usage conditions

These are specification-model diagrams. They are not production screenshots, captured customer data, measured solver output, or proof that every shown operation is available in the current Web UI. Use them in the README, public product documentation, and external explanations only with that distinction preserved.

The diagrams use the same sample:

- Release note draft — 90 minutes, due Friday at 17:00, planned 11:00–12:30 and re-placed to 11:10–12:40.
- Customer call — fixed at 13:00–14:00.
- Review practice — recurring Tuesday/Thursday at 07:00 for 30 minutes.
- Design review — planned 10:00–11:00; started 10:20, paused 10:35–10:45, finished 11:10.

## Visual review criteria

Review rendered final candidates, not only the SVG source:

1. Meaning is readable at GitHub README width (about 880 CSS pixels wide).
2. Text and bars do not overlap; footnotes stay inside their panels.
3. Light and dark color schemes preserve contrast and semantic color differences.
4. Before/After times, tasks, constraints, and outcomes match `SHARED_SAMPLE`.
5. The specification-model label is visible enough to prevent mistaking the diagrams for screenshots or telemetry.
