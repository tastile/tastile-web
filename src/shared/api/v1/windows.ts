import type { Result } from "./endpoints";
import { type ApiClient, getRead } from "./endpoints";

/**
 * Window catalog wire shape for `GET /v1/windows` (core#645, v1/14
 * §18-3; contract v4.3.0). The endpoint is a §15-4 complete-set read —
 * a bare array, no paging surface — filtered by `kind`. The generated
 * contract registers the route but its 200 body is `unknown`
 * (`serde_json::Value` in `openapi.rs`; typed read schema tracked in
 * core#657), so the read shape stays hand-declared here; fields mirror
 * `read_window` per element so a picker can render rule targets
 * without a second fetch per window.
 */
interface WindowRuleWire {
  position_no: number;
  weekday_mask: number | null;
  time_start_min: number | null;
  time_end_min: number | null;
  holiday_kind: number;
  date_range_start: string | null;
  date_range_end: string | null;
  offset_min: number;
  label_placement: string | null;
  parent_placement: string | null;
  gap_left_condition_id: string | null;
  gap_right_condition_id: string | null;
  gap_size_min_ms: number | null;
  gap_size_max_ms: number | null;
}

export interface WindowReadWire {
  id: string;
  owner_id: string;
  kind: number;
  bounds_start: string | null;
  bounds_end: string | null;
  created_at: string;
  rules: WindowRuleWire[];
}

/** WindowKind values eligible for `scope_window` (v1/02 §Source scope window). */
const SCOPE_WINDOW_KINDS = "1,2";

export function listScopeWindows(client: ApiClient): Promise<Result<WindowReadWire[]>> {
  return getRead<WindowReadWire[]>(client, `/v1/windows?kind=${SCOPE_WINDOW_KINDS}`);
}
