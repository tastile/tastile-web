"use client";

import { useMemo } from "react";

import { useTranslation } from "@/shared/i18n/use-translation";
import { formatDuration, formatFriendlyDateTime } from "@/shared/lib/tile-formatters";
import { useLocaleStore } from "@/shared/stores/locale-store";
import { useQuickCreateStore } from "@/shared/stores/quickCreateStore";
import { Info } from "lucide-react";
import { computeScheduleDivergence } from "../../model/schedule-divergence";

/**
 * Recurring edit view notice comparing the authored occurrence times
 * (`nominal_at`) with the placements Core actually materialized, plus
 * upcoming blocked occurrences (web#219 item A). Advisory only — the
 * schedule definition stays the source of truth; this explains why the
 * calendar may differ from what the repeat rule suggests.
 */
export function ScheduleDivergenceNotice() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const sourceEdit = useQuickCreateStore((s) => s.sourceEdit);

  const divergence = useMemo(() => {
    if (!sourceEdit) return null;
    return computeScheduleDivergence(
      sourceEdit.occurrences,
      sourceEdit.placements,
      Date.now(),
    );
  }, [sourceEdit]);

  if (!divergence) return null;

  const shift = divergence.shift;
  const deltaMinutes = shift
    ? Math.round(Math.abs(shift.deltaMs) / 60_000)
    : 0;
  const reasonLabels = divergence.blockedReasons.map((reason) => {
    if (reason === 0) return t("quickCreate.scheduleDivergenceReasonCapacity");
    if (reason === 1) return t("quickCreate.scheduleDivergenceReasonLimit");
    if (reason === 2) return t("quickCreate.scheduleDivergenceReasonPriority");
    return t("quickCreate.scheduleDivergenceReasonOther");
  });

  return (
    <div
      className="rounded-md border border-border bg-surface-1 p-2"
      data-testid="schedule-divergence-notice"
    >
      <p className="flex items-center gap-1 text-caption font-medium text-foreground">
        <Info className="size-3.5" aria-hidden />
        {t("quickCreate.scheduleDivergenceTitle")}
      </p>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {shift ? (
          <li className="text-caption text-foreground-muted">
            {t("quickCreate.scheduleDivergenceShift", {
              nominal: formatFriendlyDateTime(new Date(shift.nominalAt), locale),
              actual: formatFriendlyDateTime(new Date(shift.actualStart), locale),
              delta: formatDuration(deltaMinutes, locale),
            })}
          </li>
        ) : null}
        {divergence.blockedCount > 0 ? (
          <li className="text-caption text-foreground-muted">
            {t("quickCreate.scheduleDivergenceBlocked", {
              count: divergence.blockedCount,
            })}
            {reasonLabels.length > 0 ? ` (${reasonLabels.join(", ")})` : ""}
          </li>
        ) : null}
      </ul>
    </div>
  );
}
