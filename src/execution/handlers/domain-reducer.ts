// ============================================================================
// Domain Layer: Reducer
// ============================================================================
//
// Single function that converts Event -> AppState.
// Entry point for dependency inversion: all reducer logic is dispatched
// from here.
// ============================================================================

import type { Event } from "../event";
import type { AppState } from "../state";

/**
 * Reducer: Event → AppState
 *
 * Mutates `state` in place and returns it.  This matches the handler/test
 * convention where `state` is shared across multiple `reduce()` calls.
 */
const reduce = (state: AppState, event: Event): AppState => {
  switch (event.type) {
    // ==================== Tile Events ====================

    case "tile_created": {
      const { tile } = event;
      state.tiles.set(tile.core.id, tile);
      return state;
    }

    case "tile_started": {
      const { tile_id: tileId, started_at: startedAt } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        tile.core.startedAt = startedAt;
      }
      return state;
    }

    case "tile_completed": {
      const { tile_id: tileId, completed_at: completedAt } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        tile.core.completedAt = completedAt;
      }
      if (state.execution.activeTileId === tileId) {
        state.execution.activeTileId = null;
        state.execution.phaseKind = "idle";
        state.execution.phaseStartedAt = null;
        state.execution.phaseEndsAt = null;
      }
      return state;
    }

    case "tile_interrupted": {
      const { tile_id: tileId, interrupted_at: interruptedAt, source, reason } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        tile.annotation.interruptedAt = interruptedAt;
        tile.annotation.interruptSource = source;
        tile.annotation.interruptReason = reason;
      }
      return state;
    }

    case "tile_deferred": {
      const { tile_id: tileId, deferred_at: deferredAt, next_start_at: nextStartAt } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        tile.core.deferredAt = deferredAt;
        tile.core.nextStartAt = nextStartAt;
      }
      return state;
    }

    case "tile_deleted": {
      const { tile_id: tileId } = event;
      state.tiles.delete(tileId);
      return state;
    }

    // ==================== Segment Events ====================

    case "segment_started": {
      const { segment_id: segmentId, tile_id: tileId, mode, started_at: startedAt, expected_end_at: expectedEndAt } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        tile.work.segments.push({
          id: segmentId,
          mode,
          startAt: startedAt,
          expectedEndAt: expectedEndAt ?? null,
          endAt: null,
          sourceTileId: tileId,
        });
      }
      if (mode === "work") {
        state.execution.phaseKind = "work";
        state.execution.phaseStartedAt = startedAt;
        state.execution.phaseEndsAt = expectedEndAt ?? null;
      }
      state.execution.activeTileId = tileId;
      return state;
    }

    case "segment_ended": {
      const { segment_id: segmentId, tile_id: tileId, ended_at: endedAt } = event;
      const tile = state.tiles.get(tileId);
      if (tile) {
        const seg = tile.work.segments.find((s) => s.id === segmentId);
        if (seg) {
          seg.endAt = endedAt;
        }
      }
      return state;
    }

    // ==================== Execution Events ====================

    case "break_started": {
      const { linked_tile_id: linkedTileId, started_at: startedAt, ends_at: endsAt } = event;
      state.execution.activeTileId = linkedTileId || state.execution.activeTileId;
      state.execution.pendingPrompt = null;
      state.execution.phaseKind = "break";
      state.execution.phaseStartedAt = startedAt;
      state.execution.phaseEndsAt = endsAt ?? null;
      return state;
    }

    case "break_ended": {
      state.execution.activeTileId = null;
      state.execution.pendingPrompt = null;
      state.execution.phaseKind = "idle";
      state.execution.phaseStartedAt = null;
      state.execution.phaseEndsAt = null;
      return state;
    }

    case "prompt_scheduled": {
      const {
        prompt_id: promptId,
        tile_id: tileId,
        scheduled_at: scheduledAt,
        kind,
        severity,
        suggested_minutes: suggestedMinutes,
        reasons,
        actions,
        reason,
      } = event;
      state.execution.activeTileId = null;
      state.execution.pendingPrompt = {
        promptId: promptId,
        tileId: tileId,
        scheduledAt: scheduledAt,
        kind,
        severity,
        suggestedMinutes: suggestedMinutes,
        reasons,
        actions,
        reason,
      };
      return state;
    }

    case "prompt_cleared": {
      state.execution.pendingPrompt = null;
      return state;
    }

    // ==================== Default ====================

    default:
      return state;
  }
};

/**
 * Event → AppState
 */
export function eventReducer(state: AppState, event: Event): AppState {
  return reduce(state, event);
}

// TODO: Implement domainReducer when needed
