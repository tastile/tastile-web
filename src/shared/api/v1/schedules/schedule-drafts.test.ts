import { afterEach, describe, expect, it, vi } from "vitest";
import {
  appendScheduleDraftOperation,
  createScheduleDraft,
  DraftOperationKind,
  DraftOperationState,
  DraftOrigin,
  getScheduleDraft,
  setBaseOperation,
  type ScheduleDefinitionDraftWire,
} from "./schedule-drafts";
import { ApiErrorKind } from "@/shared/model/v1/core/constants";

const client = {
  baseUrl: "https://core.example",
  getIdToken: vi.fn().mockResolvedValue("token"),
};

const draftId = "019f7655-35b5-7a98-9480-003855af3168";

const draft: ScheduleDefinitionDraftWire = {
  id: draftId,
  owner_id: "019f7655-35b5-7a98-9480-003855af3169",
  revision: 0,
  base: null,
  operations: [],
};

afterEach(() => vi.restoreAllMocks());

describe("createScheduleDraft", () => {
  it("POSTs to /v1/schedule-drafts with no body and bearer auth", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify(draft), { status: 200 }));

    const result = await createScheduleDraft(client);

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.id).toBe(draftId);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://core.example/v1/schedule-drafts");
    expect((init as RequestInit).method).toBe("POST");
    expect((init as RequestInit).body).toBeUndefined();
    expect((init as RequestInit).headers).toMatchObject({
      Authorization: "Bearer token",
    });
  });
});

describe("getScheduleDraft", () => {
  it("GETs the draft by id", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify(draft), { status: 200 }));

    const result = await getScheduleDraft(client, draftId);

    expect(result.ok).toBe(true);
    expect(fetchMock.mock.calls[0][0]).toBe(
      `https://core.example/v1/schedule-drafts/${draftId}`,
    );
    expect((fetchMock.mock.calls[0][1] as RequestInit).method).toBe("GET");
  });

  it("maps 404 to NOT_FOUND", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ kind: 4, message: "not found" }), { status: 404 }),
    );

    const result = await getScheduleDraft(client, draftId);

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.kind).toBe(ApiErrorKind.NOT_FOUND);
  });
});

describe("appendScheduleDraftOperation", () => {
  it("POSTs {expected_revision, operation} to the operations path", async () => {
    const operation = setBaseOperation(
      { title: "競プロ", description: null, color: null, icon: null },
      { origin: DraftOrigin.ASSISTED, explanation: "assistant proposal" },
    );
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify({ ...draft, revision: 1 }), { status: 200 }),
      );

    const result = await appendScheduleDraftOperation(client, draftId, 0, operation);

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.revision).toBe(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`https://core.example/v1/schedule-drafts/${draftId}/operations`);
    expect((init as RequestInit).method).toBe("POST");
    expect(JSON.parse((init as RequestInit).body as string)).toEqual({
      expected_revision: 0,
      operation: {
        id: operation.id,
        kind: DraftOperationKind.SET_BASE,
        origin: DraftOrigin.ASSISTED,
        state: DraftOperationState.PROPOSED,
        explanation: "assistant proposal",
        set_base: { title: "競プロ", description: null, color: null, icon: null },
      },
    });
  });

  it("surfaces 409 stale revision as STALE_REVISION", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ kind: 2, message: "stale", currentRevision: 3 }),
        { status: 409 },
      ),
    );

    const operation = setBaseOperation({ title: "x", description: null, color: null, icon: null });
    const result = await appendScheduleDraftOperation(client, draftId, 0, operation);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.kind).toBe(ApiErrorKind.STALE_REVISION);
      expect(result.error.currentRevision).toBe(3);
    }
  });
});

describe("setBaseOperation", () => {
  it("builds a PROPOSED SetBase operation with a uuidv7 id", () => {
    const op = setBaseOperation({ title: "t", description: null, color: null, icon: null });
    expect(op.kind).toBe(0);
    expect(op.state).toBe(DraftOperationState.PROPOSED);
    expect(op.origin).toBe(DraftOrigin.DIRECT);
    expect(op.set_base?.title).toBe("t");
    expect(op.id).toMatch(/^[0-9a-f-]{36}$/);
  });
});
