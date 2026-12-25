"use client";

import { ScheduleMain } from "@/features/manage-schedule/ui/shell/ScheduleMain";
import { ScheduleSidePanel } from "@/features/manage-schedule/ui/shell/ScheduleSidePanel";
import { useSidePanel } from "@/shared/context/sidePanel";
import { useTrackVisit } from "@/shared/hooks/useTrackVisit";

const SCHEDULE_SIDE_PANEL = <ScheduleSidePanel />;

export function SchedulePageClient() {
  useTrackVisit("/dashboard/schedule");
  useSidePanel(SCHEDULE_SIDE_PANEL);

  return (
    <div className="h-full overflow-y-auto">
      <ScheduleMain />
    </div>
  );
}
