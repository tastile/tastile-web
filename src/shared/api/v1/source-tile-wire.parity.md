# SourceTile wire parity matrix

Status: in progress. This document is the required comparison gate before
changing `source-tiles.ts` / `schedule-definition.ts` wire types. Audit
baseline: `tastile-core` `release-2-1-0` @ `717de7da` (domain serde structs in
`crates-v1/domain/src/`).

| Core domain / OpenAPI | Required JSON wire shape | TypeScript wire type | Status |
| --- | --- | --- | --- |
| `CreateSourceTilePayload` (command.rs:273) | `source_client_local_id?, tile, plan, flows, relations?, schedule, horizon` | `SourceTileCreatePayload` | verified — optional `source_client_local_id` / `relations` added |
| `UpdateSourceTileBody` (api handlers/source_tiles.rs:52) | same body as create; `source_tile_id` is path-derived, never in payload | `SourceTileUpdatePayload` | verified |
| `SourceGeneration` (source_schedule.rs:24) | numeric `kind` 0–3; nullable `at, starts_at, interval_ms, ends_at, weekday_mask, date_range_start, date_range_end`; optional `excluded_dates`, `offset_min`, `monthly_rule` | `SourceGenerationWire` | verified — `kind` widened to `0\|1\|2\|3`, `offset_min` / `monthly_rule` added |
| `MonthlyRule` (source_schedule.rs:58) | `kind` 0=by_day / 1=by_weekday + `day_of_month` / `week_of_month`+`weekday` | `SourceMonthlyRuleWire` | verified |
| `SourceWindow` (source_schedule.rs:154) | `start_offset_ms, end_offset_ms` | `SourceScheduleWire.window` | verified |
| `SplitPolicy` (source_schedule.rs) | numeric `kind`; nullable `min_segment_ms, max_segment_ms, max_segments` | `SourceScheduleWire.split_policy` | verified |
| `SchedulePlanDefinition` (command.rs:525) | `role, references, completion, planning, metrics, decisions` | `SourceTilePlanWire` | verified top-level |
| `ReferenceDef` (aggregate.rs:137) | `id, target: TargetSelector, pick, when` | `SourceReferenceWire` | verified — `TargetSelector` is a `numeric_enum!` (0–3), wire value is a number |
| `Completion` / `TimeRequirement` / `TaskDefinition` (completion.rs) | `root, time_requirements, tasks` / `id, observation, required, preferred` / `id, content, show, complete, order` | `SourceCompletionWire` etc. | verified top-level |
| `Planning` / `PlacementRule` / `NestingRule` (nesting.rs) | `placement_rules, nesting_rules` / `id, when, rank, effect` / `id, direction, when, rank, target, scope` | `SourcePlacementRuleWire`, `SourceNestingRuleWire` | verified fields |
| `Condition` / `Term` (condition.rs:14,55) | externally tagged `All, Any, Not, Term`; `Calendar, Moment, Relation, Gap, Requirement, Task, Fact, Metric, Feedback, Life` | `SourceConditionWire`, `SourceTermWire` | verified — all 10 `SourceTermWire` variants field-audited against `condition.rs` structs (Moment tuple `Reference`, Gap `Scope`/`AnchorSelector`, Fact/Metric `comparison`, Feedback `state: i16`, Life `LifeTarget`/`LifeState`). Store-side `convertTerm` (`plan-wire.ts`) emits exact serde payloads only for `Calendar`/`Relation`/`Requirement`/`Task` and explicitly rejects the other six (store model lacks required fields); `parseTerm` mirrors this |
| `CalendarTerm.offset_min` (condition.rs) | optional local offset, `Option<i16>` | `SourceCalendarTermWire.offset_min` | verified |
| `CalendarTerm.time_start/time_end` / `date_range` | `TimeOfDay {hour,minute,second,nanos}` / `DateRange {start,end}` | `SourceCalendarTermWire`, `convertTerm` `timeOfDayWire`/`dateRangeWire` | verified — store `"HH:MM"`→`TimeOfDay`, `{startDate,endDate}`→`{start,end}`; malformed values throw |
| `MetricDef` / `ScalarExpression` (aggregate.rs:122, metric.rs) | `id, output, expression, limit` | `SourceMetricWire`, `SourceScalarExpressionWire` | verified — all 5 `ScalarExpression` variants field-audited (`Literal(i64)`, `Read(ReadTarget)` incl. `Fact` tuple, `AggregateExpr`, `OperateExpr{op,operands[]}`, `ChooseExpr{branches,default}`). Store-side `plan.metrics` rejected at wire boundary (store Metric model cannot produce this shape); `api/v1/metric.ts::serializeMetric` is dead code with a divergent shape — not on any production path |
| `DecisionDef` / `CandidateEffect` / `InteractionTree` (aggregate.rs:130, decision.rs) | `id, observe, when, candidates, reuse, dialog` | `SourceDecisionWire`, `SourceCandidateEffectWire`, `SourceInteractionNodeWire` | verified — `observe` numeric, candidate `when` non-null Condition, `reuse[].when` Condition, `FeedbackSelector`/`RequestKind` tagged shapes, `InteractionInput.feedback_mapping` optional. `serializeDecision` fixed: `observe` now emits the numeric registry value (was `{scope}` object), `reuse[].when` now goes through `convertCondition` (was raw store node). Opaque passthrough fields (`dialog`, effect `proposal`/`change`/`request`) documented in `decision.ts`; QuickCreate never authors them |
| `ChangeRule` / `ChangeValue` / `TargetRef` (aggregate.rs:298+) | `change_layer, id, target, kind, key, value, source, source_ref, rank` | `SourceChangeRuleWire` | verified — `change_layer` added (serde default `Placement`) |
| `FlowDefinition` / `ScheduleFlowSignal` (command.rs:430,561) | `observes, when, candidates`; signals are plain string variants | `SourceFlowDefinitionWire` | verified — `ScheduleFlowSignal` serializes as `"PlacementCreated"` etc. |
| `ScheduleFlowOutputDefinition` (command.rs:589) | externally tagged `ProposeNewPlanPlacement` / `ProposeNewPlanPlacementSequence` / `ProposeChangeWithCompanions` | `SourceFlowDefinitionWire` outputs, `PublishScheduleDefinitionPayload.flows` outputs | verified — third variant and `sequence_steps[].target_plan_id` added to both files |
| `SourceRelationDefinitionPayload` (command.rs:665) | `client_local_id, subject/referenced_source_ref (kind-tagged), kind, point, offset_ms, ordering, duration_expression (kind-tagged), split_policy, correlation_scope, lifecycle_filter, eligible_through_revision, summary_priority` | `SourceRelationDefinitionWire`, `PublishScheduleDefinitionPayload.relations` | verified — `duration_expression` fixed to `{kind:"fixed"|"reference_span"}`; phantom `"SubjectSpan"` variant removed |
| Source read (`SourceTileRead`, detail) | `source, relations, occurrences, placements` pages | openapi-generated `components["schemas"]` | verified — strict decoder decision: NOT added. Core domain serde has no `deny_unknown_fields` (tolerant of unknown fields, strict on missing/mistyped required fields), so a web-side unknown-field rejection would diverge from server behavior; generated types remain the read contract |

## Date-specific timetable design (not yet publicly exposed in Web)

A normal timetable Source and a date-specific special Source are separate
SourceTiles. The client must not expand recurrence locally or mutate a normal
Source into a special day.

### Exact Core serde input

`domain/src/source_schedule.rs::SourceGeneration` accepts these fields:

```json
{
  "kind": 1,
  "at": null,
  "starts_at": "2026-07-01T00:00:00Z",
  "interval_ms": 604800000,
  "ends_at": null,
  "weekday_mask": 1,
  "date_range_start": "2026-06-10",
  "date_range_end": "2026-08-10",
  "excluded_dates": ["2026-07-16"],
  "offset_min": 540
}
```

All absolute instants are UTC. `weekday_mask` is the Core generation filter;
`date_range_start` is inclusive and `date_range_end` is exclusive in the
current Core filter. A monthly Source uses `"kind": 3` with `monthly_rule`
(`{"kind":0,"day_of_month":N}` or `{"kind":1,"week_of_month":N,"weekday":N}`)
and must omit `monthly_rule` for every other kind. A date-specific exceptional
slot uses a distinct Source with `kind: 0`, its UTC `at`, and the same explicit
null fields for the recurring-only members. Its horizon is supplied as
`{ "start", "end" }` UTC.

To exclude the exceptional date from the normal Source, send its ISO civil
date in `excluded_dates` on that normal Source and reflow it through the
authenticated Source API. The exclusion is persisted server-side as typed
rows; browser filtering is not equivalent.

### API/OpenAPI and acceptance gap

`api/src/openapi.rs::SourceGenerationSchema` documents the calendar filter
fields and optional `excluded_dates` (default `[]`). Web create/update are
available: the publish path (`publishScheduleDefinition` /
`buildQuickCreateSchedulePayload`) and the SourceTile update path
(`buildSourceTileUpdatePayload` → `PUT /v1/source-tiles/{id}`) both landed
with the #276–#278 consumers; `source_schedule` emits only the core
`SourceScheduleDefinition` serde fields (web#288 removed the
`source_window_include` / `anchor_mode` / `schedule_kind` /
`schedulable_window` extras the daemon silently ignored).

A future authenticated public-API fixture must prove:

1. normal Source produces only its UTC/offset-filtered weekday occurrences;
2. special Source produces exactly its exceptional occurrence;
3. the normal Source excludes that date through a server-owned canonical
   representation, not browser filtering;
4. read/reflow preserve Source → Occurrence → Placement identities and history.

## `scope_window` / `active_condition` (core#607, OpenAPI v4.1.0)

`SourceScheduleDefinitionSchema.scope_window` / `.active_condition` are
`uuid | null` references to **already-persisted** aggregates: `scope_window`
names a persisted `LABEL_SPAN` / `PARENT_SPAN` window owned by the source
owner; `active_condition` names a persisted `v1_condition` root reachable
from the owner's plan / flow / window rule / planning rule
(`storage/source_tile_repo.rs::validate_schedule_scope`).

Web status (web#274 audit update, OpenAPI v4.2.0 + core `release-2-1-0`):

- Read → edit → write round-trip is wired: `scheduleToStorePatch`
  hydrates both ids into `source.scopeWindowId` / `source.activeConditionId`
  and `buildSourceScheduleDefinition` re-emits them on rebuild; the
  verbatim-schedule path preserves them untouched.
- **`active_condition` authoring is wired (web#274 slice).** OpenAPI
  v4.2.0 widened the write union to `ConditionId | inline Condition AST`
  (v1/14 §18-1 `ActiveConditionRef`); core resolves an inline AST to a
  plan-owned condition before validation (`resolve_schedule_active_condition`,
  core#617) and core#646 makes the gate effective for DemandDriven
  (kind=2) occurrences as well. `recurring.condition` therefore
  serializes via `convertCondition` on both the publish and update paths,
  takes precedence over the hydrated `activeConditionId`, and an
  explicit clear (`source.activeConditionId = null`) emits `null`.
  `SourceGenerationPanel` enables the ConditionEditor affordance; term
  kinds the store cannot serialize still throw inside `convertTerm`
  (web#275) — an explicit submit error, never a silent drop.
- **`scope_window` authoring is wired (web#274 slice).** core#645 adds
  `GET /v1/windows?kind=1,2` (contract v4.3.0, PR tastile-core#647) and
  contract v4.4.0 (core#657) types the 200 body as `WindowReadSchema[]`,
  so `src/shared/api/v1/windows.ts` reads through the generated types
  (`WindowReadWire = components["schemas"]["WindowReadSchema"]`).
  `QuickCreate` fetches the catalog lazily on first open of the
  recurring panel and `SourceGenerationPanel` renders a `Select` that
  authors `source.scopeWindowId` (clear emits `null`). Until the core
  endpoint is deployed the fetch fails and the panel keeps the
  read-only display for a persisted id — no submit path is affected.
- `repeatMode === "condition"` without flows is still rejected on both
  paths so a dead DemandDriven source cannot be published (web#277).
