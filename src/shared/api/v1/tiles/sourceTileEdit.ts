import { RecurringState } from "@/shared/model/v1/core/constants";
import { uuidv7 } from "@/shared/model/v1/core/envelope";
import type {
  RecurringSlice,
  SourceAuthoringSlice,
  TimeSlice,
} from "@/shared/stores/quickCreateStore";
import {
  buildSourceHorizon,
  buildSourceScheduleDefinition,
  type QuickCreateScheduleState,
} from "../schedules/quickCreateScheduleWire";
import type { Components } from "../openapi-generated";
import type { PlacementTileRead, SourceOccurrenceRead } from "./sources";

type Schemas = Components["schemas"];

/**
 * Write-shaped schedule on `SourceTileRead.schedule`
 * (`SourceScheduleDefinitionSchema`).  `scope_window` / `active_condition`
 * (core#607) are generated contract members as of OpenAPI v4.1.0.
 */
export type SourceScheduleReadWire = Schemas["SourceScheduleDefinitionSchema"];
type SourceRelationReadPayload = Schemas["SourceRelationDefinitionPayloadSchema"];
type SourceRelationEndpointRefWire = Schemas["SourceRelationEndpointRefSchema"];

/** Server-assigned context captured by `loadFromRecurringTile` for update. */
export interface SourceTileEditContext {
  sourceTileId: string;
  /** `SourceTileRead.revision` — sent back as `expected_revision` (v1/14 §1). */
  revision: number;
  /** `SourceTileDetailRead.definition` — plan/flows/relations carried verbatim. */
  definition: Schemas["SourceTileDefinitionSchema"];
  /**
   * `SourceTileRead.schedule` persisted at hydrate time.  When the
   * schedule-authoring store slices are untouched at submit, this value
   * is sent back verbatim so a no-op save cannot silently rewrite fields
   * the store round-trip cannot express (e.g. a past kind-0 `at` anchor
   * that `buildSourceScheduleDefinition` would clamp to `now`).
   */
  schedule: SourceScheduleReadWire;
  /**
   * Canonical snapshot of the schedule-authoring store slices taken right
   * after hydrate.  `null` disables verbatim reuse (always rebuild).
   */
  scheduleSnapshot: string | null;
  /**
   * Occurrence rows from the hydrate-time `GET /v1/sources/{id}` read
   * (`nominal_at` = authored occurrence time).  Retained so the edit view
   * can compare intended vs. materialized placement (web#219 item A).
   */
  occurrences: SourceOccurrenceRead[];
  /** Placement rows from the same detail read, joined by `occurrence_id`. */
  placements: PlacementTileRead[];
}

const DAY_MS = 86_400_000;
const MIN_MS = 60_000;
const HOUR_MS = 60 * MIN_MS;

/** Store slices the recurring editor owns and the schedule wire can express. */
export interface SourceScheduleStorePatch {
  recurring: Partial<RecurringSlice>;
  time: Partial<TimeSlice>;
  source: Partial<SourceAuthoringSlice>;
}

function intervalMsToAuthored(
  ms: number | null | undefined,
): { value: number; unit: "min" | "hour" | "day" } {
  const value = ms !== null && ms !== undefined && Number.isFinite(ms) && ms > 0 ? ms : DAY_MS;
  if (value % DAY_MS === 0) return { value: value / DAY_MS, unit: "day" };
  if (value % HOUR_MS === 0) return { value: value / HOUR_MS, unit: "hour" };
  return { value: Math.max(1, Math.round(value / MIN_MS)), unit: "min" };
}

function offsetToHHMM(offsetMs: number): string | null {
  if (!Number.isFinite(offsetMs) || offsetMs < 0 || offsetMs >= DAY_MS || offsetMs % MIN_MS !== 0) {
    return null;
  }
  const total = offsetMs / MIN_MS;
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function isoDate(value: string | null | undefined): string {
  if (!value) return "";
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? "" : new Date(ms).toISOString();
}

function repeatModeFor(generation: SourceScheduleReadWire["generation"]): RecurringSlice["repeatMode"] {
  switch (generation.kind) {
    case 0:
      return "once";
    case 2:
      return "condition";
    case 3:
      return "monthly";
    case 1:
    default:
      if (generation.weekday_mask) return "weekly";
      if (generation.interval_ms === DAY_MS) return "daily";
      return "interval";
  }
}

/**
 * Reverse of `buildSourceScheduleDefinition`: maps a persisted
 * `SourceScheduleDefinition` back onto the QuickCreate store slices the
 * recurring editor owns. Fields the schedule cannot express (relations,
 * flow sequences, plan internals) are intentionally untouched — callers
 * carry those from the server definition verbatim.
 *
 * Ambiguity note: `{start_offset_ms: 0, end_offset_ms: required_duration_ms}`
 * is emitted for every non-window time model, so it hydrates as
 * `duration_only`. A server window that ends exactly at the required
 * duration cannot be distinguished from an authored `window_with_duration`
 * ending at the same offset; `duration_only` is the conservative choice
 * because it reproduces the identical wire window on resubmit.
 */
export function scheduleToStorePatch(schedule: SourceScheduleReadWire): SourceScheduleStorePatch {
  const { generation } = schedule;
  const required = schedule.required_duration_ms;
  const recurring: Partial<RecurringSlice> = {
    repeatMode: repeatModeFor(generation),
    weekdayMask: generation.weekday_mask ?? 0,
    endDate: isoDate(generation.ends_at),
    life: {
      active: {
        startDate: isoDate(generation.starts_at ?? generation.date_range_start),
        endDate: isoDate(generation.ends_at ?? generation.date_range_end),
      },
      state: RecurringState.ACTIVE,
      changed: { at: "", actor: { id: "self", kind: 0, ownerId: null } },
    },
    monthlyKind: null,
    monthlyDayOfMonth: null,
    monthlyWeekOfMonth: null,
    monthlyWeekday: null,
  };

  const interval = intervalMsToAuthored(generation.interval_ms);
  recurring.intervalValue = interval.value;
  recurring.intervalUnit = interval.unit;

  const monthly = generation.monthly_rule ?? null;
  if (monthly) {
    if (monthly.kind === 0 && monthly.day_of_month !== null && monthly.day_of_month !== undefined) {
      recurring.monthlyKind = "by_day";
      recurring.monthlyDayOfMonth = monthly.day_of_month;
    } else if (monthly.kind === 1 && monthly.week_of_month !== null && monthly.week_of_month !== undefined && monthly.weekday !== null && monthly.weekday !== undefined) {
      recurring.monthlyKind = "by_weekday";
      recurring.monthlyWeekOfMonth = monthly.week_of_month;
      // Forward maps store Sunday-first 0-6 to ISO 1-7 with only
      // Sunday special-cased (0 -> 7); reverse is the exact inverse.
      recurring.monthlyWeekday = monthly.weekday === 7 ? 0 : monthly.weekday;
    }
  }

  const time: Partial<TimeSlice> = {
    durationMinMax: { minMs: required, maxMs: required },
    span: { start: "", end: "" },
  };
  if (generation.kind === 0 && generation.at) {
    const atMs = Date.parse(generation.at);
    if (!Number.isNaN(atMs)) {
      time.span = {
        start: generation.at,
        end: new Date(atMs + required).toISOString(),
      };
    }
  }

  const { start_offset_ms: winStart, end_offset_ms: winEnd } = schedule.window;
  const windowStartHHMM = offsetToHHMM(winStart);
  const windowEndHHMM = offsetToHHMM(winEnd);
  const hasAuthoredWindow =
    windowStartHHMM !== null &&
    windowEndHHMM !== null &&
    winStart > 0 &&
    !(winStart === 0 && winEnd === required) &&
    winEnd !== DAY_MS;
  if (hasAuthoredWindow && windowStartHHMM && windowEndHHMM) {
    time.timeModel = "window_with_duration";
    time.schedulableWindow = { start: windowStartHHMM, end: windowEndHHMM };
  } else {
    time.timeModel = "duration_only";
    time.schedulableWindow = { start: "", end: "" };
  }

  const source: Partial<SourceAuthoringSlice> = {
    excludedDates: [...(generation.excluded_dates ?? [])],
    offsetMin: generation.offset_min ?? -new Date().getTimezoneOffset(),
    splitPolicy: {
      kind: (schedule.split_policy.kind === 2 ? 2 : schedule.split_policy.kind === 1 ? 1 : 0) as
        | 0
        | 1
        | 2,
      minSegmentMs: schedule.split_policy.min_segment_ms ?? null,
      maxSegmentMs: schedule.split_policy.max_segment_ms ?? null,
      maxSegments: schedule.split_policy.max_segments ?? null,
    },
    priority: schedule.priority,
    // core#607 scope references hydrate into the source slice so a
    // schedule rebuild re-emits them verbatim (web#277).
    scopeWindowId: schedule.scope_window ?? null,
    // Reads emit only the persisted ConditionId (v1/14 §18-3); the write
    // union also admits an inline AST, which never appears on read-back.
    activeConditionId:
      typeof schedule.active_condition === "string" ? schedule.active_condition : null,
  };

  return { recurring, time, source };
}

function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value ?? null) ?? "null";
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalJson(item ?? null)).join(",")}]`;
  }
  const record = value as Record<string, unknown>;
  const entries = Object.keys(record)
    .sort()
    .flatMap((key) => {
      const item = record[key];
      return item === undefined
        ? []
        : [`${JSON.stringify(key)}:${canonicalJson(item)}`];
    });
  return `{${entries.join(",")}}`;
}

type ScheduleSnapshotInput = Pick<
  QuickCreateScheduleState,
  "time" | "recurring" | "source" | "plan"
>;

/**
 * Canonical snapshot of every store input `buildSourceScheduleDefinition`
 * reads: the time / recurring / source slices plus the plan completion
 * time requirements that `requiredDuration` falls back to.  Object keys
 * are sorted so equivalent store states compare equal regardless of the
 * key order the producing `set` happened to use.
 */
export function scheduleInputSnapshot(state: ScheduleSnapshotInput): string {
  return canonicalJson({
    time: state.time,
    recurring: state.recurring,
    source: state.source,
    timeRequirements: state.plan.completion.timeRequirements,
  });
}

function localizeEndpointRef(
  ref: SourceRelationEndpointRefWire,
  sourceClientLocalId: string,
): SourceRelationEndpointRefWire {
  // The only operation-local source in a single-source update is this
  // SourceTile itself, so any `local` ref can only mean that source.
  return ref.kind === "local"
    ? { kind: "local", client_local_id: sourceClientLocalId }
    : ref;
}

/**
 * Read-back relations always emit `subject_source_ref` as `Existing`
 * pointing at the source itself (relation_repo.rs).  `insert_authored_definitions`
 * rejects an `Existing` subject — the subject must be the operation-local
 * source — so a PUT payload rewrites it to `Local` bound to the fresh
 * `source_client_local_id`.  Peer refs stay `Existing`; stray `local`
 * refs are rebound to the same operation-local id.
 */
function relationsForUpdatePayload(
  relations: SourceRelationReadPayload[],
  sourceClientLocalId: string | null,
): SourceRelationReadPayload[] {
  if (relations.length === 0) return [];
  const localId = sourceClientLocalId;
  if (!localId) {
    throw new Error("source_client_local_id is required when authoring relations");
  }
  return relations.map((relation) => ({
    ...relation,
    subject_source_ref: { kind: "local", client_local_id: localId },
    referenced_source_ref: localizeEndpointRef(relation.referenced_source_ref, localId),
    duration_expression:
      relation.duration_expression.kind === "reference_span"
        ? {
            kind: "reference_span",
            referenced_source_ref: localizeEndpointRef(
              relation.duration_expression.referenced_source_ref,
              localId,
            ),
          }
        : relation.duration_expression,
  }));
}

/**
 * `PUT /v1/sources/{id}` payload (v1/14 §17).  `plan` / `flows` /
 * `relations` are carried verbatim from the detail read because the
 * recurring editor does not author them — the update is merge-or-replace
 * at the definition level, so unedited members must round-trip unchanged.
 * Only `tile` identity and `schedule` / `horizon` reflect store edits.
 */
export function buildSourceTileUpdatePayload(options: {
  state: QuickCreateScheduleState;
  edit: SourceTileEditContext;
  now?: Date;
}): Schemas["UpdateSourceTilePayloadSchema"] {
  const { state, edit } = options;
  const now = options.now ?? new Date();
  const relations = edit.definition.relations;
  // web#274 / core#646: `recurring.condition` serializes to an inline
  // `active_condition` AST inside `buildSourceScheduleDefinition` (v1/14
  // §18-1), so authored conditions persist on this path too. Term kinds
  // the store cannot serialize throw inside `convertCondition` — an
  // explicit error, never a silent drop.
  const sourceClientLocalId = relations.length > 0 ? uuidv7() : null;
  // When the schedule-authoring slices are untouched since hydrate, reuse
  // the persisted schedule verbatim: the store round-trip is not a perfect
  // inverse (past kind-0 anchors clamp to `now`, unrepresentable members
  // drop), so rebuilding an unedited schedule could silently rewrite it.
  const scheduleReused =
    edit.scheduleSnapshot !== null &&
    scheduleInputSnapshot(state) === edit.scheduleSnapshot;
  // web#277 guard, update-path mirror: repeatMode "condition" emits
  // generation kind=2 (DemandDriven), which only produces occurrences
  // from Flow signals. Flows are carried verbatim from the persisted
  // definition on this path, so an empty list means a rebuilt kind=2
  // schedule could never generate — reject it instead of publishing a
  // dead source. The verbatim path is exempt: it re-emits the persisted
  // schedule unchanged and cannot newly create the dead state.
  if (
    !scheduleReused &&
    state.recurring.repeatMode === "condition" &&
    edit.definition.flows.length === 0
  ) {
    throw new Error(
      "condition repeat mode requires at least one flow; demand-driven occurrences are generated from flow signals",
    );
  }
  // The rebuilt schedule's `active_condition` may carry the hand-written
  // `Condition` AST from `convertCondition`; the generated
  // `ConditionSchema` is a different (structurally precise) recursive
  // type, so the boundary cast mirrors the `as Condition` casts the wire
  // builders already use for frame rules / flow conditions.
  const schedule = scheduleReused
    ? edit.schedule
    : (buildSourceScheduleDefinition(state, now) as unknown as SourceScheduleReadWire);
  return {
    source_client_local_id: sourceClientLocalId,
    tile: {
      title: state.identity.title.trim(),
      description: state.identity.description ?? (state.meta.memo.trim() || null),
      color: state.identity.visual.color || null,
      icon: state.identity.visual.icon || null,
      external_id: state.identity.externalId,
    },
    plan: edit.definition.plan,
    flows: edit.definition.flows,
    relations: relationsForUpdatePayload(relations, sourceClientLocalId),
    schedule,
    horizon: buildSourceHorizon(state, now),
  };
}
