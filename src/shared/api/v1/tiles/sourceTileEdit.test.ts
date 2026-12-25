import { describe, expect, it } from "vitest";
import { buildDefaultQuickCreateState } from "@/shared/stores/quickCreateStore";
import { buildSourceScheduleDefinition } from "../schedules/quickCreateScheduleWire";
import {
  buildSourceTileUpdatePayload,
  scheduleInputSnapshot,
  scheduleToStorePatch,
  type SourceScheduleReadWire,
  type SourceTileEditContext,
} from "./sourceTileEdit";

const baseSchedule: SourceScheduleReadWire = {
  required_duration_ms: 1_800_000,
  generation: {
    kind: 1,
    at: null,
    starts_at: "2026-07-01T00:00:00.000Z",
    interval_ms: 86_400_000,
    ends_at: "2026-12-31T00:00:00.000Z",
    weekday_mask: null,
    date_range_start: "2026-07-01",
    date_range_end: "2026-12-31",
    excluded_dates: ["2026-07-16"],
    offset_min: 540,
  },
  window: { start_offset_ms: 0, end_offset_ms: 1_800_000 },
  split_policy: { kind: 0, min_segment_ms: null, max_segment_ms: null, max_segments: null },
  priority: 3,
};

function stateWithPatch(schedule: SourceScheduleReadWire) {
  const state = buildDefaultQuickCreateState();
  const patch = scheduleToStorePatch(schedule);
  return {
    ...state,
    recurring: { ...state.recurring, ...patch.recurring, life: { ...state.recurring.life, ...patch.recurring.life } },
    time: { ...state.time, ...patch.time },
    source: { ...state.source, ...patch.source },
  };
}

describe("scheduleToStorePatch", () => {
  it("maps a daily recurring generation back to store slices", () => {
    const patch = scheduleToStorePatch(baseSchedule);
    expect(patch.recurring.repeatMode).toBe("daily");
    expect(patch.recurring.intervalValue).toBe(1);
    expect(patch.recurring.intervalUnit).toBe("day");
    expect(patch.recurring.weekdayMask).toBe(0);
    expect(patch.recurring.endDate).toBe("2026-12-31T00:00:00.000Z");
    expect(patch.source.excludedDates).toEqual(["2026-07-16"]);
    expect(patch.source.offsetMin).toBe(540);
    expect(patch.source.priority).toBe(3);
    expect(patch.time.timeModel).toBe("duration_only");
    expect(patch.time.durationMinMax).toEqual({ minMs: 1_800_000, maxMs: 1_800_000 });
  });

  it("maps weekly mask and monthly rules", () => {
    const weekly = scheduleToStorePatch({
      ...baseSchedule,
      generation: { ...baseSchedule.generation, weekday_mask: 0b0000110, interval_ms: 604_800_000 },
    });
    expect(weekly.recurring.repeatMode).toBe("weekly");
    expect(weekly.recurring.weekdayMask).toBe(0b0000110);

    const monthly = scheduleToStorePatch({
      ...baseSchedule,
      generation: {
        ...baseSchedule.generation,
        kind: 3,
        interval_ms: null,
        monthly_rule: { kind: 1, week_of_month: 2, weekday: 1 },
      },
    });
    expect(monthly.recurring.repeatMode).toBe("monthly");
    expect(monthly.recurring.monthlyKind).toBe("by_weekday");
    expect(monthly.recurring.monthlyWeekOfMonth).toBe(2);
    expect(monthly.recurring.monthlyWeekday).toBe(1); // ISO Mon=1 -> store Sunday-first 1
  });

  it("maps one-time generation.at into the authored span", () => {
    const patch = scheduleToStorePatch({
      ...baseSchedule,
      generation: {
        ...baseSchedule.generation,
        kind: 0,
        at: "2026-08-01T09:00:00.000Z",
        starts_at: null,
        interval_ms: null,
        ends_at: null,
      },
    });
    expect(patch.recurring.repeatMode).toBe("once");
    expect(patch.time.span).toBeDefined();
    expect(patch.time.span?.start).toBe("2026-08-01T09:00:00.000Z");
    expect(patch.time.span?.end).toBe("2026-08-01T09:30:00.000Z");
  });

  it("detects an authored schedulable window from minute-of-day offsets", () => {
    const patch = scheduleToStorePatch({
      ...baseSchedule,
      window: { start_offset_ms: 9 * 3_600_000, end_offset_ms: 17 * 3_600_000 },
    });
    expect(patch.time.timeModel).toBe("window_with_duration");
    expect(patch.time.schedulableWindow).toEqual({ start: "09:00", end: "17:00" });
  });
});

describe("schedule round-trip", () => {
  it("reproduces the server schedule for unedited store state", () => {
    const rebuilt = buildSourceScheduleDefinition(stateWithPatch(baseSchedule), new Date("2026-07-20T00:00:00Z"));
    expect(rebuilt.required_duration_ms).toBe(baseSchedule.required_duration_ms);
    expect(rebuilt.priority).toBe(baseSchedule.priority);
    expect(rebuilt.generation).toMatchObject({
      kind: 1,
      starts_at: "2026-07-01T00:00:00.000Z",
      interval_ms: 86_400_000,
      ends_at: "2026-12-31T00:00:00.000Z",
      excluded_dates: ["2026-07-16"],
      offset_min: 540,
    });
    expect(rebuilt.window).toEqual(baseSchedule.window);
    expect(rebuilt.split_policy).toMatchObject({ kind: 0 });
  });
});

describe("buildSourceTileUpdatePayload", () => {
  const sourceTileId = "019f7655-35b5-7a98-9480-003855af3100";
  const peerSourceId = "019f7655-35b5-7a98-9480-003855af3200";

  const editDefinition: import("../openapi-generated").Components["schemas"]["SourceTileDefinitionSchema"] = {
    source_client_local_id: null,
    tile: {
      title: "Breakfast",
      description: "server description",
      color: "#123456",
      icon: "coffee",
      external_id: null,
    },
    plan: {
      role: 0,
      references: [],
      completion: { root: { All: [] }, tasks: [], time_requirements: [] },
      planning: { placement_rules: [], nesting_rules: [] },
      metrics: [],
      decisions: [],
    },
    flows: [
      {
        observes: ["PlacementCreated"],
        when: null,
        candidates: [],
      },
    ],
    relations: [
      {
        client_local_id: "019f7655-35b5-7a98-9480-003855af3300",
        subject_source_ref: { kind: "existing", source_tile_id: sourceTileId },
        referenced_source_ref: { kind: "existing", source_tile_id: peerSourceId },
        kind: 0,
        point: 0,
        offset_ms: 0,
        ordering: { primary: 0, point: 0, direction: 0 },
        duration_expression: { kind: "fixed", duration_ms: 1_800_000 },
        split_policy: { Unsplit: { required_total_duration_ms: 1_800_000 } },
        correlation_scope: 0,
        lifecycle_filter: 0,
        eligible_through_revision: 3,
        summary_priority: 0,
      },
    ],
  };

  // `scheduleSnapshot` stays null on the shared fixture: default state
  // embeds fresh uuidv7 ids per build, so each test snapshots the exact
  // state instance it submits (mirroring the store, which snapshots the
  // post-hydrate slices once and reuses them for the session).
  const edit: SourceTileEditContext = {
    sourceTileId,
    revision: 7,
    definition: editDefinition,
    schedule: baseSchedule,
    scheduleSnapshot: null,
    occurrences: [],
    placements: [],
  };

  it("carries plan/flows verbatim and rewrites relation subjects to the local source", () => {
    const state = stateWithPatch(baseSchedule);
    // Mirrors loadFromRecurringTile hydration of definition.tile identity.
    state.identity.title = "Renamed breakfast";
    state.identity.description = "server description";
    const payload = buildSourceTileUpdatePayload({
      state,
      edit,
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.plan).toBe(editDefinition.plan);
    expect(payload.flows).toBe(editDefinition.flows);
    expect(payload.tile.title).toBe("Renamed breakfast");
    expect(payload.tile.description).toBe("server description");

    expect(payload.source_client_local_id).toEqual(expect.any(String));
    const localId = payload.source_client_local_id;
    expect(payload.relations).toHaveLength(1);
    expect(payload.relations?.[0].subject_source_ref).toEqual({
      kind: "local",
      client_local_id: localId,
    });
    expect(payload.relations?.[0].referenced_source_ref).toEqual({
      kind: "existing",
      source_tile_id: peerSourceId,
    });
    expect(payload.relations?.[0].client_local_id).toBe(
      editDefinition.relations[0].client_local_id,
    );
  });

  it("omits the local id and emits an empty relations array when none exist", () => {
    const state = stateWithPatch(baseSchedule);
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: { ...edit, definition: { ...editDefinition, relations: [] } },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.source_client_local_id).toBeNull();
    expect(payload.relations).toEqual([]);
  });

  it("reuses the persisted schedule verbatim when schedule inputs are untouched", () => {
    const state = stateWithPatch(baseSchedule);
    state.identity.title = "Renamed breakfast";
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: { ...edit, scheduleSnapshot: scheduleInputSnapshot(state) },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule).toBe(baseSchedule);
  });

  it("rebuilds schedule and horizon when a schedule input changed", () => {
    const state = stateWithPatch(baseSchedule);
    state.source.priority = 9;
    const payload = buildSourceTileUpdatePayload({
      state,
      edit,
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule).not.toBe(baseSchedule);
    expect(payload.schedule.required_duration_ms).toBe(baseSchedule.required_duration_ms);
    expect(payload.schedule.priority).toBe(9);
    expect(payload.schedule.generation).toMatchObject({ kind: 1, interval_ms: 86_400_000 });
    expect(payload.horizon.start).toBeTruthy();
    expect(payload.horizon.end > payload.horizon.start).toBe(true);
  });

  it("rebuilds schedule when no hydrate snapshot was captured", () => {
    const state = stateWithPatch(baseSchedule);
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: { ...edit, scheduleSnapshot: null },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule).not.toBe(baseSchedule);
    expect(payload.schedule.priority).toBe(baseSchedule.priority);
  });

  // web#277 / core#607: scope_window + active_condition are persisted
  // references the editor does not author.  They must hydrate into the
  // store and survive both the verbatim and rebuilt update paths.
  const scopedSchedule: SourceScheduleReadWire = {
    ...baseSchedule,
    scope_window: "019f7655-35b5-7a98-9480-003855af3400",
    active_condition: "019f7655-35b5-7a98-9480-003855af3500",
  };

  it("hydrates scope_window/active_condition into the source slice", () => {
    const patch = scheduleToStorePatch(scopedSchedule);
    expect(patch.source?.scopeWindowId).toBe(scopedSchedule.scope_window);
    expect(patch.source?.activeConditionId).toBe(scopedSchedule.active_condition);
  });

  it("re-emits scope_window/active_condition on a rebuilt schedule", () => {
    const state = stateWithPatch(scopedSchedule);
    state.source.priority = 9;
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: { ...edit, schedule: scopedSchedule },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    // `payload.schedule` is typed by the pre-regen generated schema, which
    // lacks the core#607 fields until the openapi chain lands; match by
    // value instead of property access.
    expect(payload.schedule).toMatchObject({
      scope_window: scopedSchedule.scope_window,
      active_condition: scopedSchedule.active_condition,
      priority: 9,
    });
  });

  it("keeps scope_window/active_condition on the verbatim path", () => {
    const state = stateWithPatch(scopedSchedule);
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: {
        ...edit,
        schedule: scopedSchedule,
        scheduleSnapshot: scheduleInputSnapshot(state),
      },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule).toBe(scopedSchedule);
    expect(payload.schedule).toMatchObject({
      scope_window: scopedSchedule.scope_window,
      active_condition: scopedSchedule.active_condition,
    });
  });

  // web#274 / core#646: recurring.condition serializes to an inline
  // active_condition AST on the update wire too (v1/14 §18-1) — authored
  // input is persisted, never dropped silently.
  it("emits recurring.condition as an inline active_condition AST", () => {
    const state = stateWithPatch(baseSchedule);
    state.recurring = {
      ...state.recurring,
      condition: { kind: 0, children: [], term: null },
    };
    const payload = buildSourceTileUpdatePayload({
      state,
      edit,
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule.active_condition).toEqual({ All: [] });
  });

  it("clears a persisted activeConditionId when the source slice drops it", () => {
    const state = stateWithPatch(scopedSchedule);
    state.source = { ...state.source, activeConditionId: null };
    const payload = buildSourceTileUpdatePayload({
      state,
      edit: { ...edit, schedule: scopedSchedule },
      now: new Date("2026-07-20T00:00:00Z"),
    });

    expect(payload.schedule.active_condition).toBeNull();
  });

  it("rejects condition repeat mode when the carried definition has no flows", () => {
    const state = stateWithPatch(baseSchedule);
    state.recurring = { ...state.recurring, repeatMode: "condition" };
    const flowlessEdit: SourceTileEditContext = {
      ...edit,
      definition: { ...editDefinition, flows: [] },
    };
    expect(() =>
      buildSourceTileUpdatePayload({
        state,
        edit: flowlessEdit,
        now: new Date("2026-07-20T00:00:00Z"),
      }),
    ).toThrow(/condition repeat mode requires at least one flow/);
  });

  it("emits generation kind=2 for condition repeat mode when flows exist", () => {
    const state = stateWithPatch(baseSchedule);
    state.recurring = { ...state.recurring, repeatMode: "condition" };
    const payload = buildSourceTileUpdatePayload({
      state,
      edit,
      now: new Date("2026-07-20T00:00:00Z"),
    });
    expect(payload.schedule).toMatchObject({
      generation: { kind: 2 },
    });
    expect(payload.flows).toBe(editDefinition.flows);
  });
});
