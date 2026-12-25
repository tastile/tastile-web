// @vitest-environment jsdom
import { renderWithMantine as render } from "@/renderWithMantine";
import { ConditionKind } from "@/shared/model/v1/core/constants";
import type { CompletionSubPanelProps } from "./CompletionSubPanel";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CompletionSubPanel } from "./CompletionSubPanel";

vi.mock("@/features/create-tile/ui/condition/Panel", () => ({
  ConditionPanel: () => <div data-testid="condition-panel" />,
}));

vi.mock("@/features/create-tile/ui/taskDetails/DefinitionEditor", () => ({
  TaskDefinitionEditor: () => <div data-testid="task-definition-editor" />,
}));

const t = (k: string) => k;

type TimeReq = CompletionSubPanelProps["plan"]["completion"]["timeRequirements"][number];

function makeProps(overrides?: { timeRequirements?: TimeReq[] }) {
  const timeRequirements = overrides?.timeRequirements ?? [
    {
      id: "tr_1",
      required: { minMs: 30 * 60_000, maxMs: 90 * 60_000 },
      observation: { scope: 0 },
    } as TimeReq,
  ];
  return {
    activePanel: "completion" as const,
    setActivePanel: vi.fn(),
    isDesktop: true,
    t,
    plan: {
      completion: {
        root: { kind: ConditionKind.ALL, children: [], term: null },
        tasks: [],
        timeRequirements,
      },
    },
    setField: vi.fn(),
    tilePickerData: [],
    taskPickerData: [],
    requirementPickerData: [],
    time: { durationMinMax: { minMs: 30 * 60_000, maxMs: 90 * 60_000 } },
  };
}

describe("CompletionSubPanel — time requirements", () => {
  it("renders time requirement section", () => {
    render(<CompletionSubPanel {...makeProps()} />);
    expect(screen.getByTestId("completion-time-requirement-section")).toBeTruthy();
    expect(screen.getByTestId("completion-time-line-0")).toBeTruthy();
  });

  it("renders min/max inputs with labels", () => {
    render(<CompletionSubPanel {...makeProps()} />);
    const minInput = screen.getByLabelText("quickCreate.minMinutesLabel");
    const maxInput = screen.getByLabelText("quickCreate.maxMinutesLabel");
    expect(minInput).toBeTruthy();
    expect(maxInput).toBeTruthy();
  });

  it("remove button removes a time requirement", async () => {
    const user = userEvent.setup();
    const props = makeProps();
    render(<CompletionSubPanel {...props} />);
    const removeBtn = screen.getByLabelText("quickCreate.removeItem");
    expect(removeBtn).toBeTruthy();
    await user.click(removeBtn);
    expect(props.setField).toHaveBeenCalledWith(
      "plan.completion.timeRequirements",
      [],
    );
  });

  it("shows error when min > max", () => {
    render(
      <CompletionSubPanel
        {...makeProps({
          timeRequirements: [
            {
              id: "tr_bad",
              required: { minMs: 90 * 60_000, maxMs: 30 * 60_000 },
              observation: { scope: 0 },
            },
          ],
        })}
      />,
    );
    const row = screen.getByTestId("completion-time-line-0");
    expect(row.className).toContain("ring-danger");
  });

  it("no error when min <= max", () => {
    render(<CompletionSubPanel {...makeProps()} />);
    const row = screen.getByTestId("completion-time-line-0");
    expect(row.className).not.toContain("ring-danger");
  });

  it("add time requirement button exists", () => {
    render(<CompletionSubPanel {...makeProps()} />);
    expect(screen.getByTestId("add-time-requirement-button")).toBeTruthy();
  });
});
