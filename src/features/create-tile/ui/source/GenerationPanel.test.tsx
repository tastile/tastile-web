/** @vitest-environment jsdom */
import { fireEvent, screen } from "@testing-library/react";
import { renderWithMantine as render } from "@/renderWithMantine";
import { ConditionKind } from "@/shared/model/v1/core/constants";
import type { ConditionNode } from "@/shared/model/v1/condition/terms";
import { describe, expect, it, vi } from "vitest";

import { SourceGenerationPanel } from "./GenerationPanel";
import { defaultTerm } from "../fields/default-term";

describe("SourceGenerationPanel", () => {
  // The panel is prop-driven and store-agnostic (does not import
  // useQuickCreateStore), so there is no module-level state to reset
  // between tests. Each render constructs fresh mocks via vi.fn().

  it("renders the recurrence authoring surface without crashing", () => {
    const setField = vi.fn();
    const { container } = render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "once", weekdayMask: 0, endDate: "", intervalValue: 30, intervalUnit: "min", condition: null }}
        setField={setField}
        locale="en"
        t={(key) => key}
      />,
    );
    expect(container.querySelector('[data-testid="recurring-mode-tabs"]')).not.toBeNull();
  });

  it("toggles weekday chips by flipping the corresponding bit in recurring.weekdayMask", () => {
    const setField = vi.fn();
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "weekly", weekdayMask: 0, endDate: "", intervalValue: 30, intervalUnit: "min", condition: null }}
        setField={setField}
        locale="en"
        t={(key) => key}
      />,
    );

    // Sunday is bit 0 → click should XOR (0 ^ 1) = 1
    fireEvent.click(screen.getByTestId("recurring-weekday-0"));
    expect(setField).toHaveBeenCalledWith("recurring.weekdayMask", 1);

    // Wednesday is bit 3 → click should XOR (0 ^ 8) = 8
    fireEvent.click(screen.getByTestId("recurring-weekday-3"));
    expect(setField).toHaveBeenCalledWith("recurring.weekdayMask", 8);
  });

  it("hides the weekday row when repeatMode is not weekly", () => {
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "daily", weekdayMask: 0, endDate: "", intervalValue: 30, intervalUnit: "min", condition: null }}
        setField={vi.fn()}
        locale="en"
        t={(key) => key}
      />,
    );
    expect(screen.queryByTestId("recurring-weekday-row")).toBeNull();
  });

  it("switches repeatMode and promotes identity.kind to RECURRING when leaving 'once'", () => {
    const setField = vi.fn();
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "once", weekdayMask: 0, endDate: "", intervalValue: 30, intervalUnit: "min", condition: null }}
        setField={setField}
        locale="en"
        t={(key) => key}
      />,
    );

    const tabs = screen.getByTestId("recurring-mode-tabs");
    // The SegmentedControl renders inputs — fire a change on the "daily" value.
    const dailyInput = tabs.querySelector('input[value="daily"]') as HTMLInputElement | null;
    expect(dailyInput).not.toBeNull();
    fireEvent.click(dailyInput!);

    expect(setField).toHaveBeenCalledWith("recurring.repeatMode", "daily");
    expect(setField).toHaveBeenCalledWith("identity.kind", 0);
  });
});

// ---------------------------------------------------------------------------
// web#274 — recurring.condition is authored into `active_condition`
// (v1/14 §18-1 inline AST). The affordance is interactive: add seeds a
// TERM/calendar node, remove clears both the authored tree and any
// persisted activeConditionId so the gate is actually removed, and a
// persisted-only link offers an explicit clear.
// ---------------------------------------------------------------------------

const conditionNode: ConditionNode = {
  kind: ConditionKind.TERM,
  // Smallest legal TERM payload — defaultTerm("calendar") is what the
  // add-condition button seeds.
  children: [],
  term: defaultTerm("calendar"),
};

const conditionBaseProps = {
  weekdayMask: 0,
  endDate: "",
  intervalValue: 30,
  intervalUnit: "min" as const,
};

function renderConditionPanel(
  recurring: {
    repeatMode: "once" | "daily" | "weekly" | "interval" | "condition";
    weekdayMask: number;
    endDate: string;
    intervalValue: number;
    intervalUnit: "min" | "hour" | "day";
    condition: ConditionNode | null;
  },
  // The panel types setField as `(path: string, value: unknown) => void`;
  // a loose `Mock` signature prevents TypeScript from narrowing it to a
  // matching function shape. `ReturnType<typeof vi.fn>` widens to
  // `Mock<...>` which doesn't satisfy the contextual signature, so we
  // accept the precise function shape and let vitest infer the mock impl.
  setField: (path: string, value: unknown) => void,
) {
  return render(
    <SourceGenerationPanel
      recurring={recurring}
      setField={setField}
      locale="en"
      t={(key) =>
        // Mirror the en→ja mapping used in the bundle for the keys this
        // test asserts on. After ADR-0003 the panel renders button labels
        // via t() instead of inline literals, so the mock has to return the
        // translated string for the assertion to find it by accessible
        // name.
        key === "quickCreate.panel.sourceGeneration.removeCondition"
          ? "条件を外す"
          : key
      }
    />,
  );
}

describe("SourceGenerationPanel — recurring.condition authoring (web#274)", () => {
  it("does not render the affordance unless repeatMode === 'condition'", () => {
    renderConditionPanel(
      { repeatMode: "once", condition: null, ...conditionBaseProps },
      vi.fn(),
    );
    expect(screen.queryByTestId("recurring-condition-affordance")).toBeNull();

    renderConditionPanel(
      { repeatMode: "weekly", condition: null, ...conditionBaseProps },
      vi.fn(),
    );
    expect(screen.queryByTestId("recurring-condition-affordance")).toBeNull();
  });

  it("seeds a TERM/calendar ConditionNode when adding a condition", () => {
    const setField = vi.fn();
    renderConditionPanel(
      { repeatMode: "condition", condition: null, ...conditionBaseProps },
      setField,
    );

    fireEvent.click(screen.getByTestId("recurring-condition-affordance"));

    expect(setField).toHaveBeenCalledWith("recurring.condition", {
      kind: ConditionKind.TERM,
      children: [],
      term: defaultTerm("calendar"),
    });
  });

  it("renders an interactive ConditionEditor and clears both condition sources on remove", () => {
    const setField = vi.fn();
    renderConditionPanel(
      { repeatMode: "condition", condition: conditionNode, ...conditionBaseProps },
      setField,
    );

    const affordance = screen.getByTestId("recurring-condition-affordance");
    expect(affordance.getAttribute("aria-disabled")).toBeNull();
    expect(affordance.getAttribute("data-condition-disabled")).toBeNull();

    const removeButton = screen.getByRole("button", { name: "条件を外す" });
    expect((removeButton as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(removeButton);

    expect(setField).toHaveBeenCalledWith("recurring.condition", null);
    // The persisted id must be cleared too — otherwise the next schedule
    // rebuild would resurrect the gate from activeConditionId.
    expect(setField).toHaveBeenCalledWith("source.activeConditionId", null);
  });

  it("offers an explicit clear for a persisted-only activeConditionId", () => {
    const setField = vi.fn();
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "condition", condition: null, ...conditionBaseProps }}
        setField={setField}
        locale="en"
        activeConditionId="019f7655-35b5-7a98-9480-003855af3500"
        t={(key) =>
          key === "quickCreate.panel.sourceGeneration.removeCondition" ? "条件を外す" : key
        }
      />,
    );

    const removeButton = screen.getByRole("button", { name: "条件を外す" });
    fireEvent.click(removeButton);

    expect(setField).toHaveBeenCalledWith("source.activeConditionId", null);
    expect(
      setField.mock.calls.filter(([path]) => path === "recurring.condition"),
    ).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// web#274 / core#645 — scope_window picker fed by GET /v1/windows. When the
// catalog is provided the panel authors `source.scopeWindowId` through a
// Select; when it is unavailable the persisted id keeps the read-only
// display.
// ---------------------------------------------------------------------------

const scopeWindowOptions = [
  {
    id: "019f7655-35b5-7a98-9480-0000000000a1",
    kind: 1,
    boundsStart: "2026-04-01T00:00:00Z",
    boundsEnd: "2026-09-30T00:00:00Z",
  },
  {
    id: "019f7655-35b5-7a98-9480-0000000000a2",
    kind: 2,
    boundsStart: null,
    boundsEnd: null,
  },
];

describe("SourceGenerationPanel — scope window picker (web#274)", () => {
  it("renders the picker even without a persisted id and authors scopeWindowId", async () => {
    const setField = vi.fn();
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "weekly", condition: null, ...conditionBaseProps }}
        setField={setField}
        locale="en"
        t={(key) => key}
        scopeWindows={scopeWindowOptions}
      />,
    );

    fireEvent.click(screen.getByTestId("scope-window-picker"));
    const option = await screen.findByText(/scopeWindowKindParent/);
    fireEvent.click(option);

    expect(setField).toHaveBeenCalledWith(
      "source.scopeWindowId",
      scopeWindowOptions[1].id,
    );
  });

  it("keeps the read-only display when the catalog is unavailable", () => {
    render(
      <SourceGenerationPanel
        recurring={{ repeatMode: "weekly", condition: null, ...conditionBaseProps }}
        setField={vi.fn()}
        locale="en"
        t={(key) => key}
        scopeWindowId={scopeWindowOptions[0].id}
      />,
    );

    expect(screen.queryByTestId("scope-window-picker")).toBeNull();
    expect(
      screen.getByText("quickCreate.panel.sourceGeneration.scopeWindowLinked"),
    ).not.toBeNull();
  });
});
