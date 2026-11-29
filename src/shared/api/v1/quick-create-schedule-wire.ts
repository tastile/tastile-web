import { uuidv7 } from "@/shared/model/v1/envelope";
import type { FrameRule } from "@/shared/model/v1/tile-types";
import type { QuickCreateState } from "@/shared/stores/quick-create-store";
import { tasksForSubmission } from "@/shared/stores/quick-create-store";
import { convertCondition, toWireSetPlanBody } from "./plan-wire";
import {
  type AnchorModeCode,
  type Condition,
  type PublishScheduleDefinitionPayload,
  type SourceWindowIncludeCode,
  type WindowRule,
} from "./schedule-definition";

export type QuickCreateScheduleState = Pick<
  QuickCreateState,
  "identity" | "plan" | "time" | "windows" | "source" | "recurring" | "advanced" | "meta"
>;

const DAY_MS = 86_400_000;
const DEFAULT_INTERVAL_MS = 30 * 60_000;

const MIN_MS = 60_000;
const HOUR_MS = 60 * MIN_MS;

const SPLIT_KIND_MAP: Record<number, number> = { 0: 0, 1: 1, 2: 2 } as const;

const INCLUDE_MAP: Record<string, SourceWindowIncludeCode> = {
  INCLUDED: 1,
  EXCLUDED: 0,
} as const;

const ANCHOR_MAP: Record<string, AnchorModeCode> = {
  FIXED: 0,
  FLOATING: 1,
} as const;

function intervalAuthoredMs(value: number, unit: "min" | "hour" | "day"): number {
  if (!Number.isFinite(value) || value <= 0) return DEFAULT_INTERVAL_MS;
  if (unit === "min") return value * MIN_MS;
  if (unit === "hour") return value * HOUR_MS;
  return value * DAY_MS;
}

function normalizeWeekdayMask(mask: number): number {
  // core v1/05: bit0=Mon ... bit6=Sun.  Accept and re-emit as-is,
  // but clamp to 7 bits so bit8+ noise never leaks into the wire.
  return mask & 0b1111111;
}

export function validInstant(value: string | null | undefined): string | null {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00`).toISOString();
  }
  return Number.isNaN(Date.parse(value)) ? null : new Date(value).toISOString();
}

export function datePart(value: string | null | undefined): string | null {
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return validInstant(value)?.slice(0, 10) ?? null;
}

/**
 * Materialization horizon shared by publish (`source_horizon`) and the
 * SourceTile update command (`horizon`).  `horizon` is a command input and
 * is never persisted, so every write recomputes it from the authored
 * schedule state (v1/14 §17).
 */
export function buildSourceHorizon(
  state: QuickCreateScheduleState,
  now = new Date(),
): { start: string; end: string } {
  const horizonStart = authoredInstant(state, "start") ?? now.toISOString();
  const authoredHorizonEnd =
    validInstant(state.recurring.endDate) ??
    validInstant(state.recurring.life.active.endDate) ??
    authoredInstant(state, "end");
  const horizonEnd =
    authoredHorizonEnd && Date.parse(authoredHorizonEnd) > Date.parse(horizonStart)
      ? authoredHorizonEnd
      : new Date(Date.parse(horizonStart) + 90 * DAY_MS).toISOString();
  return { start: horizonStart, end: horizonEnd };
}

function minuteOfDay(value: string | null): number | null {
  if (!value) return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  return hour <= 23 && minute <= 59 ? hour * 60 + minute : null;
}

function authoredInstant(
  state: QuickCreateScheduleState,
  boundary: "start" | "end",
): string | null {
  const raw = state.time.span[boundary];
  if (!raw) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return validInstant(raw);
  const time =
    state.time.timeOfDayMode === "range"
      ? boundary === "start"
        ? state.time.timeOfDayStart || "00:00"
        : state.time.timeOfDayEnd || "23:59"
      : boundary === "start"
        ? "00:00"
        : "23:59";
  const local = new Date(`${raw}T${time}:00`);
  return Number.isNaN(local.getTime()) ? null : local.toISOString();
}

// Resolved one-shot anchor: the `at` instant the OneTime generation pins
// against. Mirrors the `at = authoredInstant(state, "start") ??
// validInstant(life.active.startDate) ?? now` order in sourceGeneration,
// so the place-now window decision and the OneTime generation agree on
// which instant counts as "the anchor".
function onceAnchor(state: QuickCreateScheduleState, now: Date): string {
  return (
    authoredInstant(state, "start") ??
    validInstant(state.recurring.life.active.startDate) ??
    now.toISOString()
  );
}

function requiredDuration(state: QuickCreateScheduleState): number {
  const minimum = state.time.durationMinMax.minMs;
  if (minimum !== null && minimum > 0) return minimum;
  const requirement = state.plan.completion.timeRequirements.find(
    (item) => item.required.minMs !== null && item.required.minMs > 0,
  );
  if (requirement && requirement.required.minMs !== null) {
    return requirement.required.minMs;
  }
  // "Place now" UX path: empty span + once-repeat means the user has not
  // authored any duration. A long default (30 min) leaves no room for
  // materialization when adjacent SourceTile placements (e.g. the V1_015
  // 休憩 seed at every 30-min slot) already cover the surrounding slots.
  // The wire caps the effective duration at 5 min so any partial free gap
  // accepts the placement. The QuickCreate form still shows the user's
  // authored duration when present; the 5 min cap is purely a wire-level
  // accommodation for SourceTile OneTime's materialization contract.
  if (!state.time.span.start && state.recurring.repeatMode === "once") {
    return 5 * MIN_MS;
  }
  return 60_000;
}

// An empty All/Any completion root is rejected by the daemon
// (validate_conditions: empty composites are invalid). v1/13 composes
// completion by referencing time requirements and tasks, so a definition
// whose only criterion is its duration requirement completes when that
// requirement is Met — the same shape the daemon's own publish tests use
// for task-less definitions. Synthesize it here at the wire boundary
// (final UUIDv7 ids known) rather than in the store so in-memory
// authoring state stays untouched. Authored non-empty roots and
// task-derived roots pass through unchanged.
//
// Multi-requirement guard: the UI lets users author 0..N TimeRequirements
// and the same wire path is responsible for emitting a coherent root. An
// empty All/Any root that would otherwise be rewritten to reference
// `time_requirements[0]` would silently drop the 2nd..N requirements from
// the completion predicate, so we require a single TimeRequirement for
// the synthesis to fire. With 0 the empty root propagates and the daemon
// rejects it (caller-visible validation error); with 2+ we throw so the
// caller must author an explicit completion root that references every
// requirement it intends to gate on.
function withRequirementCompletion<T extends { root: unknown; time_requirements: Array<{ id: string }> }>(
  completion: T,
): T {
  const root = completion.root;
  if (typeof root === "object" && root !== null && !Array.isArray(root)) {
    const entries = Object.entries(root);
    const emptyComposite =
      entries.length === 1 &&
      (entries[0]?.[0] === "All" || entries[0]?.[0] === "Any") &&
      Array.isArray(entries[0]?.[1]) &&
      (entries[0]?.[1] as unknown[]).length === 0;
    if (emptyComposite) {
      const requirements = completion.time_requirements;
      if (requirements.length === 0) {
        throw new Error(
          "completion root is empty and no TimeRequirement is authored; add at least one time requirement or an explicit completion root",
        );
      }
      if (requirements.length > 1) {
        throw new Error(
          "completion root is empty but " +
            requirements.length +
            " TimeRequirements are authored; authoring an explicit completion root that references every requirement is required",
        );
      }
      return {
        ...completion,
        root: {
          Term: {
            Requirement: { time_requirement: requirements[0].id, state: "Met" },
          },
        },
      };
    }
  }
  return completion;
}

function sourceGeneration(state: QuickCreateScheduleState, now: Date) {
  const start = authoredInstant(state, "start") ?? validInstant(state.recurring.life.active.startDate);
  const end =
    validInstant(state.recurring.endDate) ?? validInstant(state.recurring.life.active.endDate);
  const common = {
    weekday_mask:
      state.recurring.repeatMode === "weekly"
        ? normalizeWeekdayMask(state.recurring.weekdayMask)
        : null,
    date_range_start: datePart(state.recurring.life.active.startDate),
    date_range_end: datePart(end),
    excluded_dates: state.source.excludedDates,
    offset_min: state.source.offsetMin,
  };

  // repeatMode="once" unconditionally maps to SourceGenerationKind::OneTime (0).
  // Per v1/02 + V1_025 storage constraint, kind=0 requires generation_at NOT NULL.
  // When the user has not authored a start time (default QuickCreate state — span
  // is empty), default to now so the worker materializes a placement immediately
  // and the new tile appears in /v1/timeline. The empty-span UX path is a "create
  // and place now" intent, not a demand-driven tile (kind=2 requires a Flow).
  if (state.recurring.repeatMode === "condition") {
    return { kind: 2 as const, ...common };
  }
  if (state.recurring.repeatMode === "once") {
    // Use the shared onceAnchor() so this `at` instant agrees with the
    // place-now window decision in sourceWindow(). A future
    // `life.active.startDate` therefore also keeps the tight duration-width
    // window instead of silently flipping to a 24h place-now window.
    const at = onceAnchor(state, now);
    // A one-time anchor in the past leaves a window the worker can never
    // fill (kind-0 qualifies only while generation_at + window overlaps
    // [now, now+32d]). The task form defaults span.start to today-midnight,
    // which is already past for most of the day, so clamp stale anchors to
    // now ("create and place now"). Future anchors pass through unchanged.
    const atClamped = Date.parse(at) < now.getTime() ? now.toISOString() : at;
    return { kind: 0 as const, at: atClamped, ...common };
  }
  if (state.recurring.repeatMode === "weekly") {
    return {
      kind: 1 as const,
      starts_at: start ?? now.toISOString(),
      // Weekly authoring honors the user-authored interval (per
      // C-recurring-source.md 変更手順 step 3: "Round-trip 30 min →
      // 1800000 ms"). The weekday_mask filter happens server-side in
      // SourceGenerationKind::Recurring expansion (v1/02).
      interval_ms: intervalAuthoredMs(
        state.recurring.intervalValue,
        state.recurring.intervalUnit,
      ),
      ends_at: end,
      ...common,
    };
  }
  if (state.recurring.repeatMode === "monthly") {
    // Core v1/02 owns monthly calendar semantics. Keep this separate from
    // Recurring so missing dates (for example the 31st in February) are
    // skipped by Core rather than clamped or approximated as daily.
    return {
      kind: 3 as const,
      starts_at: start ?? now.toISOString(),
      ends_at: end,
      monthly_rule: monthlyRuleWire(state),
      ...common,
    };
  }

  return {
    kind: 1 as const,
    starts_at: start ?? now.toISOString(),
    interval_ms:
      state.recurring.repeatMode === "interval"
        ? intervalAuthoredMs(state.recurring.intervalValue, state.recurring.intervalUnit)
        : DAY_MS,
    ends_at: end,
    ...common,
  };
}

const PLACE_NOW_WINDOW_MS = DAY_MS;

// "Place now" path predicate. Mirrors the 5-min cap trigger in
// requiredDuration(): duration_only + once + no usable future anchor. A
// stale (past) authored span — e.g. the task form's today-midnight
// default which is already past for most of the day — falls through to
// the same path because the user has not actually scheduled a future
// intent (the kind-0 window terminal-blocks whenever a seeded break
// overlaps [now, now+duration]). Future authored spans and future
// recurring.life.active.startDate anchors both keep the tight
// duration-width window so the scheduler honors the user's intent.
function isPlaceNow(state: QuickCreateScheduleState, now: Date): boolean {
  if (state.time.timeModel !== "duration_only") return false;
  if (state.recurring.repeatMode !== "once") return false;
  // If the authored span resolves to a future instant, the user has a
  // genuine scheduled intent — keep the tight window.
  if (state.time.span.start) {
    const spanMs = Date.parse(state.time.span.start);
    if (!Number.isNaN(spanMs) && spanMs >= now.getTime()) return false;
  }
  // Same for a future recurring.life.active.startDate: it counts as an
  // authored future anchor even when the span is empty. Only an absent,
  // unparsable, or past lifecycle start falls through.
  if (state.recurring.life.active.startDate) {
    const lifeMs = Date.parse(state.recurring.life.active.startDate);
    if (!Number.isNaN(lifeMs) && lifeMs >= now.getTime()) return false;
  }
  // No usable future anchor: place-now. The OneTime generation will clamp
  // `at` to now (see sourceGeneration()).
  return true;
}

function sourceWindow(state: QuickCreateScheduleState, duration: number, now: Date) {
  // "window_with_duration" treats the schedulable window as the placement
  // window, not the duration. The user picked e.g. "between 9-17, complete
  // a 30-min task" — the wire should report the window so the scheduler
  // looks for any free 30-min slot inside 9-17, instead of a 30-min slot
  // whose start is anchored at 9-17's width.
  if (state.time.timeModel === "window_with_duration") {
    const start = minuteOfDay(state.time.schedulableWindow.start);
    const end = minuteOfDay(state.time.schedulableWindow.end);
    if (start !== null && end !== null && end > start) {
      return {
        start_offset_ms: start * MIN_MS,
        end_offset_ms: end * MIN_MS,
      };
    }
  }
  // "Place now" (duration_only + once + no future anchor): the user
  // declared a duration but no window. Author a 24h window from now so the
  // scheduler takes the first free slot instead of demanding the whole
  // duration inside [now, now+duration] — a shape that terminal-blocks
  // (state=1, invisible in /v1/timeline) whenever seeded breaks overlap
  // the tight window.
  if (isPlaceNow(state, now)) {
    return { start_offset_ms: 0, end_offset_ms: PLACE_NOW_WINDOW_MS };
  }
  return { start_offset_ms: 0, end_offset_ms: duration };
}

function scheduleKindWire(state: QuickCreateScheduleState):
  | "duration_only"
  | "fixed_window"
  | "window_with_duration" {
  return state.time.timeModel;
}

function schedulableWindowWire(state: QuickCreateScheduleState):
  | { start: string; end: string }
  | null {
  if (state.time.timeModel !== "window_with_duration") return null;
  const { start, end } = state.time.schedulableWindow;
  if (!start || !end) return null;
  return { start, end };
}

function monthlyRuleWire(state: QuickCreateScheduleState):
  | null
  | { kind: 0; day_of_month: number }
  | { kind: 1; week_of_month: number; weekday: number } {
  if (state.recurring.repeatMode !== "monthly") return null;
  if (state.recurring.monthlyKind === "by_day") {
    const dayOfMonth = state.recurring.monthlyDayOfMonth;
    if (!Number.isInteger(dayOfMonth) || dayOfMonth === null || dayOfMonth < 1 || dayOfMonth > 31) {
      return null;
    }
    return { kind: 0, day_of_month: dayOfMonth };
  }
  if (state.recurring.monthlyKind === "by_weekday") {
    const week = state.recurring.monthlyWeekOfMonth;
    const weekday = state.recurring.monthlyWeekday;
    if (
      !Number.isInteger(week) || week === null || week < 1 || week > 5 ||
      !Number.isInteger(weekday) || weekday === null || weekday < 0 || weekday > 6
    ) {
      return null;
    }
    return {
      kind: 1,
      week_of_month: week,
      // UI values follow JavaScript's Sunday-first order; Core uses ISO
      // weekday numbers (Monday=1 through Sunday=7).
      weekday: weekday === 0 ? 7 : weekday,
    };
  }
  return null;
}

function windowRule(
  rule: QuickCreateScheduleState["windows"][number]["rules"][number],
  window: QuickCreateScheduleState["windows"][number],
): WindowRule {
  return {
    id: rule.id,
    weekday_mask: rule.weekdayMask,
    time_start_min: minuteOfDay(rule.timeStart),
    time_end_min: minuteOfDay(rule.timeEnd),
    holiday_kind: rule.holidayKind ?? 2,
    date_range: rule.dateRange
      ? { start: rule.dateRange.startDate, end: rule.dateRange.endDate }
      : null,
    offset_min: 0,
    label_placement: window.kind === 1 ? window.referenceId : null,
    parent_placement: window.kind === 2 ? window.referenceId : null,
    gap_left_condition_id: null,
    gap_right_condition_id: null,
    gap_size: null,
  };
}

function publishWindows(
  state: QuickCreateScheduleState,
): PublishScheduleDefinitionPayload["windows"] {
  return state.windows.flatMap((window, index) => {
    if (!window.bounds.start || !window.bounds.end) {
      throw new Error(`window ${index + 1} requires both bounds`);
    }
    const start = validInstant(window.bounds.start);
    const end = validInstant(window.bounds.end);
    if (!start || !end) {
      throw new Error(`window ${index + 1} bounds must be valid RFC3339 timestamps`);
    }
    if (Date.parse(start) >= Date.parse(end)) {
      throw new Error(`window ${index + 1} start must be before end`);
    }
    if ((window.kind === 1 || window.kind === 2) && !window.referenceId) {
      throw new Error(`window ${index + 1} requires a concrete placement reference`);
    }
    if (window.kind === 0 && window.referenceId) {
      throw new Error(`calendar window ${index + 1} cannot have a placement reference`);
    }
    if (window.kind === 3) {
      throw new Error(`gap window ${index + 1} requires authored anchor conditions`);
    }
    for (const rule of window.rules) {
      if (rule.timeStart && minuteOfDay(rule.timeStart) === null) {
        throw new Error(`window ${index + 1} has an invalid start time`);
      }
      if (rule.timeEnd && minuteOfDay(rule.timeEnd) === null) {
        throw new Error(`window ${index + 1} has an invalid end time`);
      }
      if (
        rule.dateRange &&
        (!rule.dateRange.startDate ||
          !rule.dateRange.endDate ||
          rule.dateRange.startDate > rule.dateRange.endDate)
      ) {
        throw new Error(`window ${index + 1} has an invalid date range`);
      }
    }
    return [
      {
        kind: window.kind as 0 | 1 | 2 | 3,
        bounds: { start, end },
        rules: window.rules.map((rule) => windowRule(rule, window)),
      },
    ];
  });
}

function minimumGapCondition(
  minimumGapMs: number,
): PublishScheduleDefinitionPayload["flows"][number]["candidates"][number]["when"] {
  const always = { All: [] };
  const anchor = { when: always, pick: { kind: 0, at: null } };
  const size = { min: Math.max(0, minimumGapMs), max: Number.MAX_SAFE_INTEGER };
  return {
    Term: {
      Gap: {
        scope: {
          kind: 2,
          parent: null,
          gap: { left: anchor, right: anchor, size },
        },
        left_anchor: anchor,
        right_anchor: anchor,
        size,
      },
    },
  };
}

function mapFrameRule(rule: FrameRule): PublishScheduleDefinitionPayload["frame_rules"][number] {
  const active = rule.active ? (convertCondition(rule.active) as Condition) : null;
  const gen = rule.generator;
  let generator: PublishScheduleDefinitionPayload["frame_rules"][number]["generator"];
  switch (gen.kind) {
    case "step":
      generator = { Step: { step: gen.value.step, origin: gen.value.origin, bounds: gen.value.bounds } };
      break;
    case "reference":
      generator = { Reference: { reference_id: gen.value.referenceId, align: gen.value.align } };
      break;
    case "calendar":
      generator = {
        Calendar: { unit: gen.value.unit, weekday_mask: gen.value.weekdayMask, holiday_kind: gen.value.holidayKind },
      };
      break;
    case "transform":
      generator = {
        Transform: { source_frame_id: gen.value.sourceFrameId, shift: gen.value.shift, scale: gen.value.scale },
      };
      break;
  }
  return { id: rule.id, active, rank: 0, generator };
}

/**
 * The five core `SourceScheduleDefinition` fields shared by the publish
 * payload's `source_schedule` and the SourceTile update command's
 * `schedule`. Daemon-ignored extras (`source_window_include`, `anchor_mode`,
 * `schedule_kind`, `schedulable_window`) are layered on by the publish
 * builder only — `PUT /v1/source-tiles/{id}` accepts exactly this shape.
 */
export function buildSourceScheduleDefinition(
  state: QuickCreateScheduleState,
  now = new Date(),
): {
  required_duration_ms: number;
  generation: ReturnType<typeof sourceGeneration>;
  window: { start_offset_ms: number; end_offset_ms: number };
  split_policy: {
    kind: 0 | 1 | 2;
    min_segment_ms: number | null;
    max_segment_ms: number | null;
    max_segments: number | null;
  };
  priority: number;
  /**
   * core#607 persisted references (v1/02 §Source scope window).  The
   * editor does not author them; they round-trip from hydrate so a
   * schedule rebuild never drops an existing scope/condition link.
   */
  scope_window: string | null;
  active_condition: string | null;
} {
  const duration = requiredDuration(state);
  return {
    required_duration_ms: duration,
    generation: sourceGeneration(state, now),
    window: sourceWindow(state, duration, now),
    split_policy: {
      kind: (SPLIT_KIND_MAP[state.source.splitPolicy.kind] ?? 0) as 0 | 1 | 2,
      min_segment_ms: state.source.splitPolicy.minSegmentMs,
      max_segment_ms: state.source.splitPolicy.maxSegmentMs,
      max_segments: state.source.splitPolicy.maxSegments,
    },
    priority: state.source.priority,
    scope_window: state.source.scopeWindowId ?? null,
    active_condition: state.source.activeConditionId ?? null,
  };
}

export function buildQuickCreateSchedulePayload(
  state: QuickCreateScheduleState,
  now = new Date(),
): PublishScheduleDefinitionPayload {
  for (const [index, relation] of state.source.relations.entries()) {
    if (!relation.referencedSourceTileId) {
      throw new Error(`relation ${index + 1} requires a referenced Source`);
    }
    if (relation.splitPolicy.requiredTotalDurationMs <= 0) {
      throw new Error(`relation ${index + 1} requires a positive total duration`);
    }
    if (
      relation.splitPolicy.kind === "split" &&
      ((relation.splitPolicy.minSegmentMs ?? 0) <= 0 ||
        (relation.splitPolicy.maxSegmentMs ?? 0) < (relation.splitPolicy.minSegmentMs ?? 0))
    ) {
      throw new Error(`relation ${index + 1} has an invalid split range`);
    }
  }
  for (const [index, flow] of state.source.flowSequences.entries()) {
    if (flow.observes.length === 0) {
      throw new Error(`flow ${index + 1} requires at least one observed event`);
    }
    if (flow.steps.length === 0 || flow.steps.some((step) => step.emitDurationMs <= 0)) {
      throw new Error(`flow ${index + 1} requires positive sequence steps`);
    }
  }
  if (state.identity.description && state.meta.memo.trim()) {
    throw new Error("description and memo cannot both be represented by atomic schedule publish");
  }
  // ChangeSet / advanced rules: not yet wired to create-path.
  // Silently ignore — edit-path handles these via separate commands.
  if (state.advanced.changeSets.length > 0 || state.advanced.rules.length > 0) {
    console.warn("[D2a] advanced change rules silently dropped in create path");
  }
  // Legacy rules / planning.flows: not wired to create-path.
  // Source flow sequences (state.source.flowSequences) are the canonical
  // create-path flows and are handled separately below.
  // frameRules ARE wired (D1a) and mapped into frame_rules below.
  if (state.recurring.rules.length > 0 || state.plan.planning.flows.length > 0) {
    console.warn("[D2a] legacy rules/planning flows silently dropped in create path");
  }
  const durationIsPreserved = state.plan.completion.timeRequirements.some(
    (requirement) =>
      requirement.required.minMs === state.time.durationMinMax.minMs &&
      requirement.required.maxMs === state.time.durationMinMax.maxMs,
  );
  if (
    (state.time.durationMinMax.minMs !== null || state.time.durationMinMax.maxMs !== null) &&
    !durationIsPreserved
  ) {
    throw new Error("duration range must be represented by a completion time requirement");
  }
  const submittedTasks = tasksForSubmission(state.plan.completion.tasks);
  const completionRoot =
    state.plan.completion.root.children.length === 0 && submittedTasks.length > 0
      ? {
          ...state.plan.completion.root,
          children: submittedTasks.map((task) => task.complete),
        }
      : state.plan.completion.root;
  // E1a: recurring.condition is an in-memory ConditionNode tree.  Core's
  // `active_condition` requires a *persisted* ConditionId owned by a
  // reachable aggregate, and no command persists a standalone condition —
  // so the tree still cannot be wired (core#607 follow-up).  Keep the
  // dev-visible warning and the store's conditionIgnored flag; the flag
  // is surfaced in the recurring panel so the drop is never silent.
  if (state.recurring.condition !== null) {
    console.warn("[web#277] recurring.condition has no persisted-condition wire; dropped");
  }
  // kind=2 (DemandDriven) generates occurrences only from Flow signals.
  // repeatMode="condition" without an authored flow would publish a source
  // that can never produce an occurrence — reject it explicitly instead of
  // silently creating a dead source (web#277).
  if (
    state.recurring.repeatMode === "condition" &&
    state.source.flowSequences.length === 0
  ) {
    throw new Error(
      "condition repeat mode requires at least one flow; demand-driven occurrences are generated from flow signals",
    );
  }
  const planRoot = completionRoot;
  const plan = toWireSetPlanBody({
    ...state.plan,
    completion: {
      ...state.plan.completion,
      root: planRoot,
      timeRequirements: state.plan.completion.timeRequirements.map((requirement, index) =>
        index === 0
          ? {
              ...requirement,
              preferred:
                state.source.preferredDurationMinMax.minMs === null &&
                state.source.preferredDurationMinMax.maxMs === null
                  ? null
                  : state.source.preferredDurationMinMax,
            }
          : requirement,
      ),
      tasks: submittedTasks,
    },
  });
  const duration = requiredDuration(state);
  const completion = withRequirementCompletion(
    plan.completion as { root: unknown; time_requirements: Array<{ id: string }> },
  );
  const { start: horizonStart, end: horizonEnd } = buildSourceHorizon(state, now);
  const referenceTargets = plan.references.flatMap((value, index) => {
    const wireReference = value as { id: string; target?: number };
    const storeReference = state.plan.references[index];
    if (
      wireReference.target !== 0 ||
      storeReference?.target.kind !== 0 ||
      !storeReference.target.referenceId
    ) {
      return [];
    }
    return [
      {
        source_reference_id: wireReference.id,
        target: { Plan: storeReference.target.referenceId },
      },
    ];
  });
  const sourceClientLocalId = uuidv7();

  return {
    source_client_local_id: sourceClientLocalId,
    source_schedule: {
      ...buildSourceScheduleDefinition(state, now),
      source_window_include: INCLUDE_MAP[state.source.include] ?? 1,
      anchor_mode: ANCHOR_MAP[state.source.anchorMode] ?? 0,
      schedule_kind: scheduleKindWire(state),
      schedulable_window: schedulableWindowWire(state),
    },
    source_horizon: { start: horizonStart, end: horizonEnd },
    tile: {
      title: state.identity.title.trim(),
      description: state.identity.description ?? (state.meta.memo.trim() || null),
      color: state.identity.visual.color || null,
      icon: state.identity.visual.icon || null,
      external_id: state.identity.externalId,
    },
    plan: {
      role: plan.role,
      references: plan.references as PublishScheduleDefinitionPayload["plan"]["references"],
      completion: completion as PublishScheduleDefinitionPayload["plan"]["completion"],
      planning: {
        placement_rules: plan.planning.placement_rules,
        nesting_rules: plan.planning.nesting_rules,
      },
      metrics: plan.metrics,
      decisions: plan.decisions,
    },
    reference_targets: referenceTargets,
    windows: publishWindows(state),
    frame_rules: state.recurring.frameRules.map(mapFrameRule),
    recurrence: null,
    flows: state.source.flowSequences.map((flow) => {
      const firstDuration = flow.steps[0]?.emitDurationMs ?? duration;
      const gapCondition = minimumGapCondition(flow.minimumGapMs);
      const candidateCondition = flow.candidateWhen
        ? ({
            All: [
              convertCondition(flow.candidateWhen),
              gapCondition,
            ] as PublishScheduleDefinitionPayload["flows"][number]["candidates"][number]["when"][],
          } as PublishScheduleDefinitionPayload["flows"][number]["candidates"][number]["when"])
        : gapCondition;
      return {
        observes: flow.observes,
        when: flow.when
          ? (convertCondition(
              flow.when,
            ) as PublishScheduleDefinitionPayload["flows"][number]["when"])
          : null,
        candidates: [
          {
            when: candidateCondition,
            rank: flow.rank,
            outputs: [
              {
                ProposeNewPlanPlacementSequence: {
                  proposal: {
                    span: {
                      start: horizonStart,
                      end: new Date(Date.parse(horizonStart) + firstDuration).toISOString(),
                    },
                  },
                  sequence_steps: flow.steps.map((step) => ({
                    wait_before_ms: step.waitBeforeMs,
                    emit_duration_ms: step.emitDurationMs,
                  })),
                },
              },
            ],
          },
        ],
      };
    }),
    relations: state.source.relations.map((relation) => {
      const referenced = {
        kind: "existing" as const,
        source_tile_id: relation.referencedSourceTileId,
      };
      // Core `SourceRelationDurationExpression` is internally tagged and has
      // only `fixed` / `reference_span`. The UI's "subject" duration means
      // "follow the subject Source's span", expressed as a ReferenceSpan
      // pointing back at the local subject ref.
      const duration_expression =
        relation.durationKind === "fixed"
          ? {
              kind: "fixed" as const,
              duration_ms: relation.fixedDurationMs ?? duration,
            }
          : {
              kind: "reference_span" as const,
              referenced_source_ref:
                relation.durationKind === "reference"
                  ? referenced
                  : {
                      kind: "local" as const,
                      client_local_id: sourceClientLocalId,
                    },
            };
      const split_policy =
        relation.splitPolicy.kind === "split"
          ? {
              Split: {
                required_total_duration_ms: relation.splitPolicy.requiredTotalDurationMs,
                min_segment_ms: relation.splitPolicy.minSegmentMs ?? duration,
                max_segment_ms: relation.splitPolicy.maxSegmentMs ?? duration,
              },
            }
          : {
              Unsplit: {
                required_total_duration_ms: relation.splitPolicy.requiredTotalDurationMs,
              },
            };
      return {
        client_local_id: relation.id,
        subject_source_ref: {
          kind: "local" as const,
          client_local_id: sourceClientLocalId,
        },
        referenced_source_ref: referenced,
        kind: relation.kind,
        point: relation.point,
        offset_ms: relation.offsetMs,
        ordering: relation.ordering,
        duration_expression,
        split_policy,
        correlation_scope: relation.correlationScope,
        lifecycle_filter: relation.lifecycleFilter,
        eligible_through_revision: relation.eligibleThroughRevision,
        summary_priority: relation.summaryPriority,
      };
    }),
  };
}
