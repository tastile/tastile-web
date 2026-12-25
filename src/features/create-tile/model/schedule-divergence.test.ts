import { describe, expect, it } from "vitest";

import type {
  PlacementTileRead,
  SourceOccurrenceRead,
} from "@/shared/api/v1/tiles/sources";
import {
  computeScheduleDivergence,
  DIVERGENCE_THRESHOLD_MS,
} from "./schedule-divergence";

const NOW = new Date("2026-12-03T00:00:00Z").getTime();

function occurrence(
  overrides: Partial<SourceOccurrenceRead> & { occurrence_id: string },
): SourceOccurrenceRead {
  return {
    blocked: null,
    nominal_at: "2026-12-04T09:00:00Z",
    required_duration_ms: 3_600_000,
    revision: 1,
    sequence_no: 1,
    source_tile_id: "src-1",
    state: 0,
    window_end: "2026-12-04T10:00:00Z",
    window_start: "2026-12-04T08:00:00Z",
    ...overrides,
  };
}

function placement(
  overrides: Partial<PlacementTileRead> & { occurrence_id: string },
): PlacementTileRead {
  return {
    closed: false,
    closed_at: null,
    end: "2026-12-04T10:00:00Z",
    placement_id: `pl-${overrides.occurrence_id}`,
    revision: 1,
    source_tile_id: "src-1",
    split_count: 1,
    split_group_id: "grp-1",
    split_index: 0,
    start: "2026-12-04T09:00:00Z",
    ...overrides,
  };
}

describe("computeScheduleDivergence", () => {
  it("returns null when upcoming occurrences match their placements", () => {
    expect(
      computeScheduleDivergence(
        [occurrence({ occurrence_id: "o1" })],
        [placement({ occurrence_id: "o1" })],
        NOW,
      ),
    ).toBeNull();
  });

  it("returns null when there are no upcoming occurrences", () => {
    expect(
      computeScheduleDivergence(
        [
          occurrence({
            occurrence_id: "o1",
            nominal_at: "2026-12-01T09:00:00Z",
          }),
        ],
        [],
        NOW,
      ),
    ).toBeNull();
  });

  it("reports the first upcoming occurrence shifted beyond the threshold", () => {
    const shiftedStart = new Date(
      new Date("2026-12-04T09:00:00Z").getTime() + DIVERGENCE_THRESHOLD_MS + 1,
    ).toISOString();
    const out = computeScheduleDivergence(
      [occurrence({ occurrence_id: "o1" })],
      [placement({ occurrence_id: "o1", start: shiftedStart })],
      NOW,
    );
    expect(out?.shift).toEqual({
      nominalAt: "2026-12-04T09:00:00Z",
      actualStart: shiftedStart,
      deltaMs: DIVERGENCE_THRESHOLD_MS + 1,
    });
    expect(out?.blockedCount).toBe(0);
  });

  it("ignores shifts within the threshold and closed placements", () => {
    const smallShift = new Date(
      new Date("2026-12-04T09:00:00Z").getTime() + 30_000,
    ).toISOString();
    expect(
      computeScheduleDivergence(
        [occurrence({ occurrence_id: "o1" })],
        [
          placement({ occurrence_id: "o1", start: smallShift }),
          placement({
            occurrence_id: "o2",
            start: "2026-12-05T09:00:00Z",
            closed: true,
          }),
        ],
        NOW,
      ),
    ).toBeNull();
  });

  it("uses the earliest open segment start for split placements", () => {
    const later = "2026-12-04T11:00:00Z";
    const earlier = "2026-12-04T09:30:00Z";
    const out = computeScheduleDivergence(
      [occurrence({ occurrence_id: "o1" })],
      [
        placement({ occurrence_id: "o1", start: later, split_index: 1 }),
        placement({ occurrence_id: "o1", start: earlier, split_index: 0 }),
      ],
      NOW,
    );
    // earliest open start (09:30) vs nominal (09:00) = +30min > threshold
    expect(out?.shift?.actualStart).toBe("2026-12-04T09:30:00.000Z");
    expect(out?.shift?.deltaMs).toBe(30 * 60_000);
  });

  it("counts upcoming blocked occurrences with their distinct reasons", () => {
    const blocked = {
      available_duration_ms: 0,
      blocked_at: "2026-12-03T01:00:00Z",
      conflicting_source_tile_id: null,
      reason: 2,
      required_duration_ms: 3_600_000,
    };
    const out = computeScheduleDivergence(
      [
        occurrence({ occurrence_id: "o1", blocked, sequence_no: 1 }),
        occurrence({
          occurrence_id: "o2",
          blocked: { ...blocked, reason: 0 },
          sequence_no: 2,
        }),
        occurrence({
          occurrence_id: "o3",
          nominal_at: "2026-12-01T09:00:00Z",
          blocked,
          sequence_no: 3,
        }),
      ],
      [],
      NOW,
    );
    expect(out?.blockedCount).toBe(2);
    expect(out?.blockedReasons.sort()).toEqual([0, 2]);
    expect(out?.shift).toBeNull();
  });

  it("skips blocked occurrences when picking the shifted placement", () => {
    const blocked = {
      available_duration_ms: 0,
      blocked_at: "2026-12-03T01:00:00Z",
      conflicting_source_tile_id: null,
      reason: 0,
      required_duration_ms: 3_600_000,
    };
    const out = computeScheduleDivergence(
      [
        occurrence({
          occurrence_id: "o1",
          nominal_at: "2026-12-04T08:00:00Z",
          blocked,
          sequence_no: 1,
        }),
        occurrence({ occurrence_id: "o2", sequence_no: 2 }),
      ],
      [placement({ occurrence_id: "o2" })],
      NOW,
    );
    expect(out?.shift).toBeNull();
    expect(out?.blockedCount).toBe(1);
  });
});
