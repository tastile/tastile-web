"use client";

import { TasksMain } from "@/features/manage-tasks/Main";
import { TasksSidePanel } from "@/features/manage-tasks/SidePanel";
import { useSidePanel } from "@/shared/context/sidePanel";
import { useTrackVisit } from "@/shared/hooks/useTrackVisit";

const TASKS_SIDE_PANEL = <TasksSidePanel />;

export function TasksPageClient() {
  useTrackVisit("/dashboard/tasks");
  useSidePanel(TASKS_SIDE_PANEL);

  return (
    <div className="h-full overflow-y-auto">
      <TasksMain />
    </div>
  );
}
