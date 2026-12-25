/**
 * `/v1/schedule-drafts*` client — server-owned, unpublished schedule
 * composition drafts (core `domain::schedule_draft`, contract v4.5.0).
 *
 * These endpoints are NOT `CommandRequest` envelope commands: create takes
 * no body, append takes `{expected_revision, operation}` directly, and the
 * 200 body is the draft read model itself. They never publish — accepted
 * operations are later materialized through `PublishScheduleDefinition`.
 *
 * The first core slice supports only the `SetBase` operation kind; the
 * numeric registries below mirror `domain::schedule_draft` (kind 0 =
 * SetBase, origin 0 = Direct / 1 = Assisted, state 0..3 =
 * Proposed/Accepted/Rejected/Blocked).
 */

import type { Components } from "../openapi-generated";
import type { ApiClient, Result } from "../core/endpoints";
import { getRead, sendJson } from "../core/endpoints";
import { uuidv7 } from "@/shared/model/v1/core/envelope";

type Schemas = Components["schemas"];

export type ScheduleDefinitionDraftWire = Schemas["ScheduleDefinitionDraftSchema"];
export type DraftOperationWire = Schemas["DraftOperationSchema"];
export type SetBaseDraftWire = Schemas["SetBaseDraftSchema"];
type AppendDraftOperationRequestWire = Schemas["AppendDraftOperationRequestSchema"];

export const DraftOperationKind = {
  SET_BASE: 0,
} as const;

export const DraftOrigin = {
  DIRECT: 0,
  ASSISTED: 1,
} as const;
export type DraftOriginCode = (typeof DraftOrigin)[keyof typeof DraftOrigin];

export const DraftOperationState = {
  PROPOSED: 0,
  ACCEPTED: 1,
  REJECTED: 2,
  BLOCKED: 3,
} as const;

export function createScheduleDraft(
  client: ApiClient,
): Promise<Result<ScheduleDefinitionDraftWire>> {
  return sendJson<Record<string, never>, ScheduleDefinitionDraftWire>(
    client,
    "POST",
    "/v1/schedule-drafts",
  );
}

export function getScheduleDraft(
  client: ApiClient,
  draftId: string,
): Promise<Result<ScheduleDefinitionDraftWire>> {
  return getRead<ScheduleDefinitionDraftWire>(
    client,
    `/v1/schedule-drafts/${encodeURIComponent(draftId)}`,
  );
}

export function appendScheduleDraftOperation(
  client: ApiClient,
  draftId: string,
  expectedRevision: number,
  operation: DraftOperationWire,
): Promise<Result<ScheduleDefinitionDraftWire>> {
  const body: AppendDraftOperationRequestWire = {
    expected_revision: expectedRevision,
    operation,
  };
  return sendJson<AppendDraftOperationRequestWire, ScheduleDefinitionDraftWire>(
    client,
    "POST",
    `/v1/schedule-drafts/${encodeURIComponent(draftId)}/operations`,
    body,
  );
}

/**
 * Build a `SetBase` draft operation. `state` starts at PROPOSED so the
 * operation stays reviewable; callers flip it via a follow-up append only
 * if the core contract grows an explicit state-transition endpoint.
 */
export function setBaseOperation(
  base: SetBaseDraftWire,
  options?: { origin?: DraftOriginCode; explanation?: string | null },
): DraftOperationWire {
  return {
    id: uuidv7(),
    kind: DraftOperationKind.SET_BASE,
    origin: options?.origin ?? DraftOrigin.DIRECT,
    state: DraftOperationState.PROPOSED,
    explanation: options?.explanation ?? null,
    set_base: base,
  };
}
