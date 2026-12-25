"use client";

import { ProjectsMain } from "@/features/manage-projects/Main";
import { ProjectsSidePanel } from "@/features/manage-projects/SidePanel";
import { useSidePanel } from "@/shared/context/sidePanel";
import { useTrackVisit } from "@/shared/hooks/useTrackVisit";

const PROJECTS_SIDE_PANEL = <ProjectsSidePanel />;

export function ProjectsPageClient() {
  useTrackVisit("/dashboard/projects");
  useSidePanel(PROJECTS_SIDE_PANEL);

  return (
    <div className="h-full overflow-y-auto">
      <ProjectsMain />
    </div>
  );
}
