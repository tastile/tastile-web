import type {
  PlacementTileRead,
  SourceOccurrenceRead,
} from "@/shared/api/v1/tiles/sources";

/**
 * Authored-vs-materialized divergence for a recurring SourceTile
 * (web#219 item A). The hydrate-time `GET /v1/sources/{id}` read
 * carries every occurrence's `nominal_at` (the time the v1 schedule
 * intends) next to the placements the placement algorithm actually
 * produced, plus `blocked` records for occurrences that could not be
 * placed at all. This module is display-layer only — it never feeds
 * back into schedule computation.
 */

/** Minimum |placement.start - nominal_at| that counts as divergence. */
export const DIVERGENCE_THRESHOLD_MS = 60_000;

interface ScheduleShift {
  /** Earliest upcoming placed occurrence's authored time (ISO). */
  nominalAt: string;
  /** That occurrence's actual placement start (ISO). */
  actualStart: string;
  /** Signed delta actual - nominal in milliseconds. */
  deltaMs: number;
}

export interface ScheduleDivergence {
  /** First upcoming placed occurrence shifted beyond the threshold. */
  shift: ScheduleShift | null;
  /** Upcoming occurrences that currently have a blocked record. */
  blockedCount: number;
  /** Distinct blocked reasons (numeric SourceBlockedReason codes). */
  blockedReasons: number[];
}

function ms(iso: string): number {
  return new Date(iso).getTime();
}

/**
 * Summarize divergence for occurrences whose nominal time is still in the
 * future. Returns null when there is nothing to explain: no upcoming
 * placed occurrence shifted beyond the threshold and no upcoming blocked
 * occurrence.
 */
export function computeScheduleDivergence(
  occurrences: SourceOccurrenceRead[],
  placements: PlacementTileRead[],
  nowMs: number,
): ScheduleDivergence | null {
  const upcoming = occurrences
    .filter((o) => ms(o.nominal_at) >= nowMs)
    .sort((a, b) => a.sequence_no - b.sequence_no);

  const blockedUpcoming = upcoming.filter((o) => o.blocked !== null && o.blocked !== undefined);
  const blockedReasons = [
    ...new Set(blockedUpcoming.map((o) => o.blocked?.reason ?? -1)),
  ].filter((r) => r >= 0);

  // Earliest open placement start per occurrence (split segments share
  // the occurrence_id; the first segment start is the materialized time).
  const openStartByOccurrence = new Map<string, number>();
  for (const p of placements) {
    if (p.closed) continue;
    const start = ms(p.start);
    const prev = openStartByOccurrence.get(p.occurrence_id);
    if (prev === undefined || start < prev) {
      openStartByOccurrence.set(p.occurrence_id, start);
    }
  }

  let shift: ScheduleShift | null = null;
  for (const o of upcoming) {
    if (o.blocked !== null && o.blocked !== undefined) continue;
    const actualStart = openStartByOccurrence.get(o.occurrence_id);
    if (actualStart === undefined) continue;
    const deltaMs = actualStart - ms(o.nominal_at);
    if (Math.abs(deltaMs) > DIVERGENCE_THRESHOLD_MS) {
      shift = {
        nominalAt: o.nominal_at,
        actualStart: new Date(actualStart).toISOString(),
        deltaMs,
      };
      break;
    }
  }

  if (shift === null && blockedUpcoming.length === 0) return null;
  return { shift, blockedCount: blockedUpcoming.length, blockedReasons };
}
