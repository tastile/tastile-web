/** @vitest-environment jsdom */

import "@testing-library/jest-dom/vitest";
import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import type { SourceTileEditContext } from "@/shared/api/v1/source-tile-edit";
import { useLocaleStore } from "@/shared/stores/locale-store";
import { useQuickCreateStore } from "@/shared/stores/quick-create-store";
import { renderWithMantine } from "@/test/render-with-mantine";
import { ScheduleDivergenceNotice } from "./ScheduleDivergenceNotice";

const FUTURE = "2999-12-04T09:00:00Z";

function sourceEditWith(
  overrides: Partial<SourceTileEditContext>,
): SourceTileEditContext {
  return {
    sourceTileId: "src-1",
    revision: 1,
    definition: {} as SourceTileEditContext["definition"],
    schedule: {} as SourceTileEditContext["schedule"],
    scheduleSnapshot: null,
    occurrences: [],
    placements: [],
    ...overrides,
  };
}

function occurrence(overrides: Record<string, unknown> = {}) {
  return {
    blocked: null,
    nominal_at: FUTURE,
    required_duration_ms: 3_600_000,
    revision: 1,
    sequence_no: 1,
    source_tile_id: "src-1",
    state: 0,
    window_end: "2999-12-04T10:00:00Z",
    window_start: "2999-12-04T08:00:00Z",
    ...overrides,
  } as SourceTileEditContext["occurrences"][number];
}

function placement(overrides: Record<string, unknown> = {}) {
  return {
    closed: false,
    closed_at: null,
    end: "2999-12-04T10:00:00Z",
    placement_id: "pl-1",
    revision: 1,
    source_tile_id: "src-1",
    split_count: 1,
    split_group_id: "grp-1",
    split_index: 0,
    start: FUTURE,
    ...overrides,
  } as SourceTileEditContext["placements"][number];
}

describe("ScheduleDivergenceNotice", () => {
  beforeEach(() => {
    useLocaleStore.setState({ locale: "en" });
    useQuickCreateStore.setState({ sourceEdit: null });
  });

  it("renders nothing without sourceEdit (create mode)", () => {
    renderWithMantine(<ScheduleDivergenceNotice />);
    expect(screen.queryByTestId("schedule-divergence-notice")).toBeNull();
  });

  it("renders nothing when occurrences match placements", () => {
    useQuickCreateStore.setState({
      sourceEdit: sourceEditWith({
        occurrences: [occurrence()],
        placements: [placement()],
      }),
    });
    renderWithMantine(<ScheduleDivergenceNotice />);
    expect(screen.queryByTestId("schedule-divergence-notice")).toBeNull();
  });

  it("shows the shift notice when the first occurrence moved", () => {
    useQuickCreateStore.setState({
      sourceEdit: sourceEditWith({
        occurrences: [occurrence()],
        placements: [placement({ start: "2999-12-04T11:30:00Z" })],
      }),
    });
    renderWithMantine(<ScheduleDivergenceNotice />);
    const notice = screen.getByTestId("schedule-divergence-notice");
    expect(notice).toHaveTextContent("Planned vs. actual placement");
    expect(notice).toHaveTextContent(/instead of the planned/);
  });

  it("shows the blocked count with reason labels", () => {
    useQuickCreateStore.setState({
      sourceEdit: sourceEditWith({
        occurrences: [
          occurrence({
            blocked: {
              available_duration_ms: 0,
              blocked_at: "2026-12-03T01:00:00Z",
              conflicting_source_tile_id: null,
              reason: 2,
              required_duration_ms: 3_600_000,
            },
          }),
        ],
      }),
    });
    renderWithMantine(<ScheduleDivergenceNotice />);
    const notice = screen.getByTestId("schedule-divergence-notice");
    expect(notice).toHaveTextContent("1 upcoming occurrences could not be placed");
    expect(notice).toHaveTextContent("priority conflict");
  });
});
