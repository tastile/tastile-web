"use client";

import { ScheduleTimeline } from "@/features/manage-schedule/ui/shell/ScheduleTimeline";
import { useTrackVisit } from "@/shared/hooks/useTrackVisit";

type Props = {
  view: "day" | "week" | "month" | "year" | "agenda";
};

export function ViewPageClient({ view }: Props) {
  useTrackVisit(`/dashboard/timeline/${view}`);
  return <ScheduleTimeline initialView={view} />;
}
