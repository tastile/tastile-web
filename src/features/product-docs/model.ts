export type ProductDocsLocale = "en" | "ja";

export type FeatureId =
  | "task-constraints"
  | "recurring-generation"
  | "time-placement"
  | "execution-lifecycle"
  | "replanning"
  | "api-clients";

type EvidenceKind = "contract" | "client" | "e2e" | "boundary";

type FeatureEvidence = {
  kind: EvidenceKind;
  label: string;
  href: string;
};

export type FeatureDefinition = {
  id: FeatureId;
  order: number;
  apiSurfaces: string[];
  evidence: FeatureEvidence[];
};

const repo = (path: string) => `https://github.com/tastile/tastile-web/blob/v1.1.0/${path}`;
const openapi = (anchor?: string) =>
  `https://github.com/tastile/tastile-openapi/blob/main/openapi.yaml${anchor ? `#${anchor}` : ""}`;

export const FEATURES: FeatureDefinition[] = [
  {
    id: "task-constraints",
    order: 1,
    apiSurfaces: ["POST /v1/tiles", "POST /v1/sources", "POST /v1/tiles/{id}/plan"],
    evidence: [
      { kind: "contract", label: "OpenAPI: tile and source-tile commands", href: openapi() },
      { kind: "client", label: "Web quick-create schedule wire", href: repo("src/shared/api/v1/schedules/quickCreateScheduleWire.ts") },
      { kind: "e2e", label: "Task definition round-trip", href: repo("tests/e2e/persistence/taskDefinitionRoundtrip.spec.ts") },
    ],
  },
  {
    id: "recurring-generation",
    order: 2,
    apiSurfaces: ["POST /v1/sources", "GET /v1/recurring/{id}/instances"],
    evidence: [
      { kind: "contract", label: "OpenAPI: recurring source generation", href: openapi() },
      { kind: "e2e", label: "Weekly recurring placement coverage", href: repo("tests/e2e/scheduling/recurringWeeklyToPlacement.spec.ts") },
      { kind: "e2e", label: "Weekday condition coverage", href: repo("tests/e2e/at/at020WeekdayCondition.spec.ts") },
    ],
  },
  {
    id: "time-placement",
    order: 3,
    apiSurfaces: ["GET /v1/placements", "GET /v1/timeline", "POST /v1/schedule-drafts"],
    evidence: [
      { kind: "contract", label: "OpenAPI: placements and schedule drafts", href: openapi() },
      { kind: "client", label: "Schedule draft API client", href: repo("src/shared/api/v1/schedules/schedule-drafts.ts") },
      { kind: "e2e", label: "Timeline display coverage", href: repo("tests/e2e/creation/quickTileTimelineDisplay.spec.ts") },
    ],
  },
  {
    id: "execution-lifecycle",
    order: 4,
    apiSurfaces: ["POST /v1/tiles/{id}/start", "POST /v1/executions/{id}/pause", "POST /v1/executions/{id}/resume", "POST /v1/executions/{id}/finish"],
    evidence: [
      { kind: "contract", label: "OpenAPI: execution lifecycle", href: openapi() },
      { kind: "e2e", label: "Execution coverage", href: repo("tests/e2e/at/at030Execution.spec.ts") },
      { kind: "boundary", label: "Known web UI boundary for pause/resume", href: repo("tests/e2e/usecase/lifecycle/usecase22AbnormalPauseResumeFinish.spec.ts") },
    ],
  },
  {
    id: "replanning",
    order: 5,
    apiSurfaces: ["POST /v1/sources/{id}/reflow", "POST /v1/sources/{id}/reflow/preview"],
    evidence: [
      { kind: "contract", label: "OpenAPI: reflow and dry-run preview", href: openapi() },
      { kind: "client", label: "Web reflow client", href: repo("src/shared/api/v1/tiles/sources.ts") },
      { kind: "e2e", label: "Placement priority coverage", href: repo("tests/e2e/at/at011PlacementPriority.spec.ts") },
    ],
  },
  {
    id: "api-clients",
    order: 6,
    apiSurfaces: ["GET /docs/api", "GET /api/openapi", "GET /v1/sync", "GET /v1/sync/stream"],
    evidence: [
      { kind: "contract", label: "OpenAPI contract", href: openapi() },
      { kind: "client", label: "Generated API types", href: repo("src/shared/api/v1/openapi-generated.d.ts") },
      { kind: "e2e", label: "Read API coverage", href: repo("tests/e2e/at/at060ReadApi.spec.ts") },
    ],
  },
];

export const FEATURE_BY_ID = Object.fromEntries(FEATURES.map((feature) => [feature.id, feature])) as Record<
  FeatureId,
  FeatureDefinition
>;

export const LIFE_SCENARIO = {
  horizon: "Wednesday–Saturday",
  report: {
    title: "Course report",
    total: "4h total",
    session: "45–90m per session",
    due: "Fri 23:59",
    priority: "high",
  },
  errands: {
    title: "Bank and city errands",
    duration: "45m",
    due: "Sat 12:00",
    priority: "low",
  },
  practice: {
    title: "Language review",
    cadence: "Tue / Thu 07:10",
    duration: "30m",
  },
  constraints: {
    evenings: "weekdays 19:00–22:00",
    commute: "weekdays 08:10–08:50",
    work: "weekdays 09:00–17:00",
    sleep: "23:30–07:00 protected",
  },
  execution: {
    planned: "Thu 19:00–20:30",
    started: "19:12",
    paused: "19:35",
    resumed: "19:45",
    finished: "20:32",
    elapsed: "80m elapsed",
    active: "70m active",
  },
  adjustment: {
    resolved: "the remaining report requirement is re-evaluated inside evening windows",
    blocked: "errands exceed capacity before Sat 12:00",
    humanChoice: "defer errands or change the report plan",
  },
} as const;

