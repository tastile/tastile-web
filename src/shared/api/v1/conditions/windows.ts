import type { Components } from "../openapi-generated";
import type { Result } from "../core/endpoints";
import { type ApiClient, getRead } from "../core/endpoints";

type Schemas = Components["schemas"];

/**
 * `GET /v1/windows` element shape (core#645, v1/14 §18-3). The endpoint is
 * a §15-4 complete-set read — a bare array, no paging surface — filtered
 * by `kind`. Contract v4.4.0 types the 200 body as `WindowReadSchema[]`
 * (core#657), so the read shape comes from the generated contract.
 */
export type WindowReadWire = Schemas["WindowReadSchema"];

/** WindowKind values eligible for `scope_window` (v1/02 §Source scope window). */
const SCOPE_WINDOW_KINDS = "1,2";

export function listScopeWindows(client: ApiClient): Promise<Result<WindowReadWire[]>> {
  return getRead<WindowReadWire[]>(client, `/v1/windows?kind=${SCOPE_WINDOW_KINDS}`);
}
