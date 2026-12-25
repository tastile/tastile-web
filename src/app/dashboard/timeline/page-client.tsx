"use client";

import { ScheduleTimeline } from "@/features/manage-schedule/ui/shell/ScheduleTimeline";
import { useTrackVisit } from "@/shared/hooks/useTrackVisit";

export function TimelinePageClient() {
  useTrackVisit("/dashboard/timeline");
  return <ScheduleTimeline initialView="day" />;
}
