import { describe, expect, it } from "vitest";
import * as fc from "fast-check";
import type { ConditionNode, FactTerm, FeedbackTerm, MetricTerm, Term } from "@/shared/model/v1/condition";
import { convertCondition, convertTerm, parseCondition, parseTerm } from "./plan-wire";

const hexChar = fc.constantFrom(..."0123456789abcdef".split(""));

function uuidv7Like(): string {
  const h = fc.sample(fc.string({ unit: hexChar, minLength: 32, maxLength: 32 }), 1)[0];
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-7${h.slice(13, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`;
}

const uuidv7Arb = fc.constant(null).map(() => uuidv7Like());

// Only the four Term variants the store model can serialize faithfully
// round-trip through the wire (web#275): calendar / relation /
// requirement / task. The other six core variants are rejected by
// convertTerm — see the rejection tests below.
function termArb(): fc.Arbitrary<Term> {
  const hhmm = fc
    .tuple(fc.integer({ min: 0, max: 23 }), fc.integer({ min: 0, max: 59 }))
    .map(([h, m]) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  return fc.oneof(
    fc.record({
      kind: fc.constant("calendar" as const),
      value: fc.record({
        weekdayMask: fc.integer({ min: 0, max: 127 }),
        timeStart: fc.option(hhmm, { nil: null }),
        timeEnd: fc.option(hhmm, { nil: null }),
        holidayKind: fc.constantFrom(0, 1, 2),
        dateRange: fc.option(
          fc.record({ startDate: fc.constant("2026-01-01"), endDate: fc.constant("2026-12-31") }),
          { nil: null },
        ),
        offsetMin: fc.integer({ min: -720, max: 720 }),
      }),
    }),
    fc.record({
      kind: fc.constant("relation" as const),
      value: fc.record({
        referenceId: uuidv7Arb,
        relation: fc.constantFrom(0, 1, 2, 3, 4),
        windowKind: fc.constantFrom(0, 1, 2, 3),
      }),
    }),
    fc.record({
      kind: fc.constant("task" as const),
      value: fc.record({
        taskId: uuidv7Arb,
        state: fc.constantFrom(0, 1, 2, 3),
      }),
    }),
    fc.record({
      kind: fc.constant("requirement" as const),
      value: fc.record({
        requirementId: uuidv7Arb,
        state: fc.constantFrom(0, 1, 2),
      }),
    }),
  );
}

function conditionNodeArb(maxDepth: number): fc.Arbitrary<ConditionNode> {
  if (maxDepth <= 0) {
    return fc.record({
      kind: fc.constant(3),
      children: fc.constant([] as ConditionNode[]),
      term: termArb(),
    });
  }
  return fc.oneof(
    fc.record({
      kind: fc.constant(3),
      children: fc.constant([] as ConditionNode[]),
      term: termArb(),
    }),
    fc.record({
      kind: fc.constant(0),
      children: fc.array(conditionNodeArb(maxDepth - 1), { minLength: 1, maxLength: 3 }).map((c) => [...c]),
      term: fc.constant(null),
    }),
    fc.record({
      kind: fc.constant(1),
      children: fc.array(conditionNodeArb(maxDepth - 1), { minLength: 1, maxLength: 3 }).map((c) => [...c]),
      term: fc.constant(null),
    }),
    fc.record({
      kind: fc.constant(2),
      children: fc.tuple(conditionNodeArb(maxDepth - 1)).map((c) => [...c]),
      term: fc.constant(null),
    }),
  );
}

describe("Condition AST ser/de round-trip", () => {
  it("parseCondition(convertCondition(ast)) deep-equals ast for 100 random ASTs", () => {
    fc.assert(
      fc.property(conditionNodeArb(3), (ast) => {
        const wire = convertCondition(ast);
        const back = parseCondition(wire);
        expect(structuredClone(back)).toEqual(structuredClone(ast));
      }),
      { numRuns: 100, endOnFailure: true },
    );
  });

  it("parseTerm(convertTerm(term)) deep-equals term for 100 random terms", () => {
    fc.assert(
      fc.property(termArb(), (term) => {
        const wire = convertTerm(term);
        const back = parseTerm(wire);
        expect(structuredClone(back)).toEqual(structuredClone(term));
      }),
      { numRuns: 100, endOnFailure: true },
    );
  });

  it("covers all 4 operators", () => {
    for (const kind of [0, 1, 2, 3]) {
      const ast: ConditionNode =
        kind === 3
          ? {
              kind: 3,
              children: [],
              term: {
                kind: "calendar",
                value: {
                  weekdayMask: 0,
                  timeStart: null,
                  timeEnd: null,
                  holidayKind: 2,
                  dateRange: null,
                  offsetMin: 0,
                },
              },
            }
          : {
              kind: kind as 0 | 1 | 2,
              children: [
                {
                  kind: 3,
                  children: [],
                  term: {
                    kind: "task",
                    value: {
                      taskId: "01900000-0000-7000-8000-000000000001",
                      state: 0,
                    },
                  },
                },
              ],
              term: null,
            };
      const wire = convertCondition(ast);
      const back = parseCondition(wire);
      expect(structuredClone(back)).toEqual(structuredClone(ast));
    }
  });

  it("covers all wire-representable store-side term kinds in round-trip", () => {
    const termKinds = ["calendar", "relation", "task", "requirement"];
    for (const kind of termKinds) {
      const term = makeTermForKind(kind);
      const wire = convertTerm(term);
      const back = parseTerm(wire);
      expect(back.kind).toBe(term.kind);
    }
  });

  it("rejects store term kinds that have no faithful wire mapping (web#275)", () => {
    const unsupported = ["moment", "gap", "fact", "metric", "feedback", "life"] as const;
    for (const kind of unsupported) {
      expect(() => convertTerm(makeTermForKind(kind))).toThrowError(/cannot be serialized/);
      // The inverse direction rejects the same variants on the wire.
      expect(() => parseTerm({ [kind[0].toUpperCase() + kind.slice(1)]: {} })).toThrowError(
        /cannot be parsed/,
      );
    }
  });

  it("hand-picked fixture: ALL with two TERM children", () => {
    const ast: ConditionNode = {
      kind: 0,
      children: [
        {
          kind: 3,
          children: [],
          term: { kind: "task", value: { taskId: "01900000-0000-7000-8000-000000000001", state: 2 } },
        },
        {
          kind: 3,
          children: [],
          term: { kind: "requirement", value: { requirementId: "01900000-0000-7000-8000-000000000002", state: 0 } },
        },
      ],
      term: null,
    };
    const wire = convertCondition(ast);
    const back = parseCondition(wire);
    expect(structuredClone(back)).toEqual(structuredClone(ast));
  });

  it("hand-picked fixture: NOT wrapping TERM", () => {
    const ast: ConditionNode = {
      kind: 2,
      children: [
        {
          kind: 3,
          children: [],
          term: { kind: "calendar", value: { weekdayMask: 0b1111111, timeStart: null, timeEnd: null, holidayKind: 2, dateRange: null, offsetMin: 0 } },
        },
      ],
      term: null,
    };
    const wire = convertCondition(ast);
    const back = parseCondition(wire);
    expect(structuredClone(back)).toEqual(structuredClone(ast));
  });

  it("hand-picked fixture: nested ANY > ALL > TERM", () => {
    const ast: ConditionNode = {
      kind: 1,
      children: [
        {
          kind: 0,
          children: [
            {
              kind: 3,
              children: [],
              term: { kind: "requirement", value: { requirementId: "01900000-0000-7000-8000-000000000003", state: 1 } },
            },
          ],
          term: null,
        },
      ],
      term: null,
    };
    const wire = convertCondition(ast);
    const back = parseCondition(wire);
    expect(structuredClone(back)).toEqual(structuredClone(ast));
  });

  it("reference condition: relation term with target pointer round-trips", () => {
    const TARGET_TILE_ID = "01900000-0000-7000-8000-000000000099";
    const ast: ConditionNode = {
      kind: 3,
      children: [],
      term: {
        kind: "relation",
        value: {
          referenceId: TARGET_TILE_ID,
          relation: 0,
          windowKind: 0,
        },
      },
    };
    const wire = convertCondition(ast);
    const back = parseCondition(wire);
    expect(structuredClone(back)).toEqual(structuredClone(ast));
    // Wire shape must be externally tagged: {"Term": {"Relation": {...}}}
    // relation is numeric (0=Root), window_kind is string ("Root")
    expect(wire).toEqual({
      Term: {
        Relation: {
          reference_id: TARGET_TILE_ID,
          relation: 0,
          window_kind: "Root",
        },
      },
    });
  });

  it("reference condition scope: condition evaluates target tile state, not source", () => {
    const SOURCE_TILE_ID = "01900000-0000-7000-8000-000000000010";
    const TARGET_TILE_ID = "01900000-0000-7000-8000-000000000020";
    // A relation term pointing at TARGET, nested inside an ALL combinator.
    // The scope contract: the condition evaluates the target's state,
    // independent of the source tile being edited.
    const ast: ConditionNode = {
      kind: 0,
      children: [
        {
          kind: 3,
          children: [],
          term: {
            kind: "relation",
            value: {
              referenceId: TARGET_TILE_ID,
              relation: 0,
              windowKind: 0,
            },
          },
        },
        {
          kind: 3,
          children: [],
          term: {
            kind: "requirement",
            value: {
              requirementId: TARGET_TILE_ID,
              state: 0,
            },
          },
        },
      ],
      term: null,
    };
    const wire = convertCondition(ast);
    const back = parseCondition(wire);
    expect(structuredClone(back)).toEqual(structuredClone(ast));
    // Verify the target pointer is preserved through round-trip
    const relationTerm = (back.children[0] as ConditionNode).term;
    expect(relationTerm).not.toBeNull();
    if (relationTerm?.kind === "relation") {
      expect(relationTerm.value.referenceId).toBe(TARGET_TILE_ID);
    }
    // Verify source tile ID is NOT embedded in the condition
    const wireStr = JSON.stringify(wire);
    expect(wireStr).not.toContain(SOURCE_TILE_ID);
  });

  it("reference condition: completion root and recurring condition attach points are distinct", () => {
    // completion.root: attaches to Plan.completion.root
    const completionRoot: ConditionNode = {
      kind: 0,
      children: [
        {
          kind: 3,
          children: [],
          term: {
            kind: "relation",
            value: { referenceId: "target-tile-1", relation: 0, windowKind: 0 },
          },
        },
      ],
      term: null,
    };
    // recurring.condition: attaches to FrameRule.active (Phase 4, currently dropped)
    const recurringCondition: ConditionNode = {
      kind: 1,
      children: [
        {
          kind: 3,
          children: [],
          term: {
            kind: "relation",
            value: { referenceId: "target-tile-2", relation: 1, windowKind: 2 },
          },
        },
      ],
      term: null,
    };
    // Both serialize independently with the same externally-tagged shape
    // relation is numeric, window_kind is string
    const wireCompletion = convertCondition(completionRoot);
    const wireRecurring = convertCondition(recurringCondition);
    expect(wireCompletion).toEqual({
      All: [{ Term: { Relation: { reference_id: "target-tile-1", relation: 0, window_kind: "Root" } } }],
    });
    expect(wireRecurring).toEqual({
      Any: [{ Term: { Relation: { reference_id: "target-tile-2", relation: 1, window_kind: "ParentSpan" } } }],
    });
    // Structurally distinct (different combinator op)
    expect(Object.keys(wireCompletion as object)[0]).toBe("All");
    expect(Object.keys(wireRecurring as object)[0]).toBe("Any");
  });
});

function makeTermForKind(kind: string): Term {
  switch (kind) {
    case "calendar":
      return { kind: "calendar", value: { weekdayMask: 0, timeStart: null, timeEnd: null, holidayKind: 2, dateRange: null, offsetMin: 0 } };
    case "moment":
      return { kind: "moment", value: { referenceId: null, point: null, offsetMs: 0 } };
    case "relation":
      return { kind: "relation", value: { referenceId: "01900000-0000-7000-8000-000000000001", relation: 0, windowKind: 0 } };
    case "task":
      return { kind: "task", value: { taskId: "01900000-0000-7000-8000-000000000001", state: 0 } };
    case "requirement":
      return { kind: "requirement", value: { requirementId: "01900000-0000-7000-8000-000000000001", state: 0 } };
    case "gap":
      return { kind: "gap", value: { scope: 0, leftAnchor: { referenceId: null, point: null }, rightAnchor: { referenceId: null, point: null }, size: { minMs: null, maxMs: null } } };
    case "fact":
      return { kind: "fact", value: { factId: "01900000-0000-7000-8000-000000000001", op: 0, value: null } };
    case "metric":
      return { kind: "metric", value: { metricId: "01900000-0000-7000-8000-000000000001", op: 0, value: null } };
    case "feedback":
      return { kind: "feedback", value: { feedbackTxnId: "01900000-0000-7000-8000-000000000001", op: 0, value: null } };
    case "life":
      return { kind: "life", value: { target: "01900000-0000-7000-8000-000000000001", state: 0 } };
    default:
      return { kind: "calendar", value: { weekdayMask: 0, timeStart: null, timeEnd: null, holidayKind: 2, dateRange: null, offsetMin: 0 } };
  }
}
