/** @vitest-environment jsdom */
import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { V1ActiveTileSnapshot } from "@/shared/api/v1/active-tile";
import { useLocaleStore } from "@/shared/stores/locale-store";
import { renderWithMantine } from "@/test/render-with-mantine";

const { activeTile } = vi.hoisted(() => ({
  activeTile: { current: null as V1ActiveTileSnapshot | null },
}));

vi.mock("@/shared/hooks/use-v1-active-tile", () => ({
  useV1ActiveTile: () => ({ snapshot: activeTile.current, loading: false, error: null }),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard/timeline",
}));

import { FloatingHeader } from "./FloatingHeader";

const base: V1ActiveTileSnapshot = {
  tile_id: "0190f4d2-5c8b-7e9a-b1d2-3f4a5b6c7d8e",
  placement_id: "0190f4d2-5c8b-7e9a-b1d2-3f4a5b6c7d8f",
  execution_id: "0190f4d2-5c8b-7e9a-b1d2-3f4a5b6c7d90",
  title: "Plan the launch",
  span_start: "2026-07-23T09:00:00.000Z",
  span_end: "2099-07-23T10:00:00.000Z",
  execution_state: 0,
};

beforeEach(() => {
  useLocaleStore.setState({ locale: "en" });
});

afterEach(() => {
  activeTile.current = null;
  useLocaleStore.setState({ locale: "ja" });
});

function renderHeader() {
  return renderWithMantine(
    <FloatingHeader
      userName="Test User"
      onOpenSearch={() => {}}
      onOpenNotifications={() => {}}
    />,
  );
}

describe("FloatingHeader status", () => {
  it("shows EXECUTING for an ACTIVE snapshot with an execution", () => {
    activeTile.current = base;
    renderHeader();
    expect(screen.getByText("EXECUTING")).toBeTruthy();
  });

  it("does not show EXECUTING for an ACTIVE snapshot without an execution", () => {
    activeTile.current = { ...base, execution_id: null };
    renderHeader();
    expect(screen.queryByText("EXECUTING")).toBeNull();
    expect(screen.getByText("IDLE")).toBeTruthy();
    // The countdown display is still driven by ACTIVE state + span_end.
    expect(screen.getByText(/left/)).toBeTruthy();
  });
});
