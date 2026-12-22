import type { FeatureId, ProductDocsLocale } from "./model";

export type FeatureCopy = {
  navTitle: string;
  question: string;
  title: string;
  summary: string;
  sampleCue: string;
  declared: string[];
  systemDoes: string[];
  humanChooses: string[];
  protectedItems: string[];
  operationsTitle: string;
  operations: string[];
  limitsTitle: string;
  limits: string[];
  webStatus: string;
  apiStatus: string;
  verification: string;
  imageAlt: string;
};

export type ProductDocsCopy = {
  metadata: { title: string; description: string };
  nav: { docs: string; sample: string; availability: string; apiReference: string };
  index: {
    eyebrow: string;
    title: string;
    lead: string;
    sampleTitle: string;
    sampleFacts: Array<{ label: string; value: string }>;
    causalityTitle: string;
    causality: string[];
    rolesTitle: string;
    roles: Array<{ label: string; title: string; body: string }>;
    featureIndexTitle: string;
    featureIndexLead: string;
    groups: Array<{ title: string; question: string }>;
    sampleCta: string;
    availabilityCta: string;
    apiCta: string;
    evidenceNote: string;
  };
  sample: {
    title: string;
    lead: string;
    factsTitle: string;
    facts: Array<{ label: string; value: string }>;
    momentsTitle: string;
    moments: Array<{ time: string; title: string; body: string }>;
    invariantTitle: string;
    invariants: string[];
    timeLegend: { planned: string; actual: string; movable: string; fixed: string; deadline: string };
    boundaryTitle: string;
    boundary: string;
    imageAlt: string;
    diagramCaption: string;
  };
  availability: {
    title: string;
    lead: string;
    matrixTitle: string;
    columns: { feature: string; meaning: string; web: string; api: string; evidence: string };
    publicTitle: string;
    publicItems: string[];
    maintenanceTitle: string;
    maintenanceBody: string;
    maintenanceLink: string;
  };
  common: {
    webClient: string;
    apiClient: string;
    evidence: string;
    backToDocs: string;
    specificationModel: string;
    verifiedPath: string;
    boundary: string;
    readFeature: string;
    declareLabel: string;
    systemLabel: string;
    humanLabel: string;
    protectedLabel: string;
    sampleEpisode: string;
  };
  features: Record<FeatureId, FeatureCopy>;
};

function feature(value: FeatureCopy): FeatureCopy {
  return value;
}

export const productDocsCopy: Record<ProductDocsLocale, ProductDocsCopy> = {
  en: {
    metadata: {
      title: "Tastile product documentation",
      description: "How life requirements, time structure, execution, and continuing adjustment connect in Tastile.",
    },
    nav: { docs: "Docs", sample: "Life scenario", availability: "Availability", apiReference: "API reference" },
    index: {
      eyebrow: "Product documentation",
      title: "Execution control for a life that does not stay on schedule",
      lead:
        "Tastile receives intentions, constraints, and observed execution, then resolves them into executable time structure. It is not a task list or a calendar replacement: the calendar is only one view of the resolved structure.",
      sampleTitle: "One public synthetic week",
      sampleFacts: [
        { label: "Course report", value: "4h total · 45–90m sessions · due Friday 23:59 · high priority" },
        { label: "Bank and city errands", value: "45m · due Saturday 12:00 · low priority" },
        { label: "Language review", value: "Tue / Thu 07:10 · 30m recurring" },
        { label: "Protected life structure", value: "weekday work, commute, evening windows, and sleep are explicit constraints" },
      ],
      causalityTitle: "The chain Tastile preserves",
      causality: [
        "Requirements are declared with their completion and priority, not reduced to a task title.",
        "Time windows and fixed commitments decide where executable placements can exist; empty space is not automatically filled.",
        "Thursday's report session starts late, pauses, resumes, and finishes as observed execution rather than overwriting the plan.",
        "Remaining placements are adjusted inside future windows. If the errands no longer fit, Tastile exposes the capacity conflict instead of pretending everything fits.",
      ],
      rolesTitle: "Who decides what",
      roles: [
        { label: "You declare", title: "Intentions, requirements, and constraints", body: "What must happen, how much time it needs, when it is due, what is fixed, and what time is protected." },
        { label: "Tastile resolves", title: "Executable time structure", body: "Occurrences, placements, current effective time, remaining capacity, and blocked reasons are derived from the same model." },
        { label: "You execute", title: "Observed reality", body: "Start, pause, resume, finish, and the actual duration become facts rather than silent edits to the plan." },
        { label: "You choose exceptions", title: "Trade-offs and replacement", body: "When capacity is insufficient or priorities conflict, the person decides what to defer, shorten, or replace." },
      ],
      featureIndexTitle: "Read by product question",
      featureIndexLead:
        "The pages follow the life scenario rather than API shape. Contract and verification material is reference evidence, not the product story itself.",
      groups: [
        { title: "Represent life", question: "How do requirements and constraints enter the system?" },
        { title: "Execute and adjust", question: "How do reality and future placement stay connected?" },
        { title: "Connect clients", question: "How can clients use the same authoritative model?" },
      ],
      sampleCta: "Follow the synthetic week",
      availabilityCta: "Check implementation and availability",
      apiCta: "Open the API reference",
      evidenceNote:
        "Implementation status, client connection, verification evidence, and service availability are separate facts. Public docs do not turn an API contract into a promise of general availability.",
    },
    sample: {
      title: "A synthetic week with requirements, execution, and a capacity conflict",
      lead:
        "This fixture is intentionally ordinary: work, commute, sleep, a deadline-driven report, a routine, and one errand. It is not an account screenshot or measured production output.",
      factsTitle: "Declared facts",
      facts: [
        { label: "Course report", value: "4h total · 45–90m per session · due Friday 23:59 · high priority" },
        { label: "Bank and city errands", value: "45m · due Saturday 12:00 · low priority" },
        { label: "Language review", value: "Tue / Thu 07:10 · 30 minutes" },
        { label: "Evening window", value: "weekdays 19:00–22:00 available for flexible work" },
        { label: "Work and commute", value: "weekdays 09:00–17:00 and 08:10–08:50 fixed" },
        { label: "Sleep", value: "23:30–07:00 protected rather than treated as spare capacity" },
      ],
      momentsTitle: "What happens",
      moments: [
        { time: "Thu 19:00", title: "A report session is planned", body: "A 75-minute executable placement exists inside the evening window. It is shaped by the report's remaining time, deadline, priority, and fixed commitments." },
        { time: "Thu 19:12", title: "Reality starts late", body: "The execution starts twelve minutes later than planned. The original placement is not rewritten to hide the difference." },
        { time: "Thu 19:35", title: "The execution pauses", body: "Pause and resume are recorded as part of the observed execution. Planned time, elapsed time, and active time can differ." },
        { time: "Thu 20:32", title: "The session finishes", body: "The observed execution consumed 80 minutes elapsed and 65 minutes active. Remaining report work still needs future placement." },
        { time: "Fri–Sat", title: "The future is adjusted", body: "Remaining report sessions move inside available evening windows. The fixed workday, commute, and sleep remain protected." },
        { time: "Sat 12:00", title: "A limit becomes visible", body: "The low-priority errands do not fit before their deadline. Tastile surfaces the capacity conflict; the person decides whether to defer the errands or change the report plan." },
      ],
      invariantTitle: "What must remain true",
      invariants: [
        "Sleep, fixed work, commute, and recorded execution are not silently consumed as free space.",
        "A placement is not proof that the work happened; execution is a separate observed record.",
        "The system can resolve placement candidates, but it does not decide every human trade-off.",
        "When capacity is insufficient, the conflict remains visible instead of being hidden by a denser calendar.",
      ],
      timeLegend: { planned: "planned", actual: "observed", movable: "movable", fixed: "fixed", deadline: "deadline" },
      boundaryTitle: "Fixture boundary",
      boundary:
        "This is a synthetic public fixture grounded in the v1 contract and current client evidence. It is not production telemetry, customer data, a promise of general availability, or proof that every planning primitive is editable in every client.",
      imageAlt: "Multi-day synthetic life structure showing protected time, executable report sessions, observed execution, and an unresolved capacity decision.",
      diagramCaption:
        "Protected time, flexible windows, planned placements, observed execution, and unresolved capacity are distinct. Empty space is meaningful and is not filled for visual density.",
    },
    availability: {
      title: "Implementation, client, and availability boundaries",
      lead:
        "A capability can exist in the domain contract, be connected in one client, be verified in a test path, and still not be generally available. These are separate facts.",
      matrixTitle: "Feature evidence matrix",
      columns: { feature: "Feature", meaning: "Meaning", web: "Web client", api: "API contract", evidence: "Evidence" },
      publicTitle: "What is public here",
      publicItems: [
        "Product docs, the life scenario, and availability pages are static public content and do not require a Core API or database connection.",
        "The API reference describes contracts exposed by public repositories; it does not prove service availability or signup eligibility.",
        "The scenario is synthetic. It does not use customer data, production telemetry, or private operational records.",
        "Native execution support such as current/next presentation, prompts, tray or direct action is relevant product context, but client availability is evaluated per client.",
      ],
      maintenanceTitle: "Maintenance rule",
      maintenanceBody:
        "Update these pages when the domain contract, client connection, verification evidence, or public availability changes. Do not infer availability from implementation alone.",
      maintenanceLink: "Read the maintenance guide",
    },
    common: {
      webClient: "Web client",
      apiClient: "API contract",
      evidence: "Evidence",
      backToDocs: "Back to docs",
      specificationModel: "Specification model",
      verifiedPath: "Verified path",
      boundary: "Boundary",
      readFeature: "Read",
      declareLabel: "Declared by the person",
      systemLabel: "Resolved by Tastile",
      humanLabel: "Chosen by the person",
      protectedLabel: "Protected facts",
      sampleEpisode: "In the life scenario",
    },
    features: {
      "task-constraints": feature({
        navTitle: "Requirements and constraints",
        question: "What must be true before time can be solved?",
        title: "A requirement is more than a task title.",
        summary:
          "Tastile treats duration, completion shape, deadline, priority, recurrence, windows, and fixed commitments as inputs to time resolution.",
        sampleCue:
          "The report needs four total hours in 45–90 minute sessions before Friday 23:59. The errands need only 45 minutes but have a lower priority and a Saturday deadline.",
        declared: ["Work that must happen and its completion shape", "Deadline, priority, duration, recurrence, and usable windows", "Fixed commitments such as work, commute, and sleep"],
        systemDoes: ["Keeps requirements connected to placement and execution", "Uses constraints when resolving candidate time", "Preserves unmet or conflicting requirements instead of hiding them"],
        humanChooses: ["What matters enough to declare", "Priority and acceptable trade-offs", "Whether a requirement should be shortened, deferred, or removed"],
        protectedItems: ["Fixed commitments", "Protected sleep or rest windows", "The difference between required and preferred time"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Create tile and source-tile definitions", "Attach plan information and quick-create scheduling input", "Inspect generated or projected placements through read models"],
        limitsTitle: "Current limits",
        limits: ["Not every v1 condition or completion primitive is exposed as a general Web editing flow.", "A declared requirement is not a guarantee that capacity exists."],
        webStatus: "Quick-create and scheduling wire paths are present; advanced constraint editing is narrower than the full domain model.",
        apiStatus: "Tile, source-tile, and plan command contracts are published in OpenAPI.",
        verification: "Public evidence includes the OpenAPI contract, Web quick-create wiring, and task-definition round-trip coverage.",
        imageAlt: "Declared report requirements and life constraints shaping executable time.",
      }),
      "recurring-generation": feature({
        navTitle: "Recurring life",
        question: "How can a routine recur without copying it by hand?",
        title: "A recurring source generates occurrences in context.",
        summary:
          "Repetition is not manual duplication. A recurring definition is evaluated over frames so individual occurrences can fit the surrounding life structure.",
        sampleCue:
          "Language review recurs on Tuesday and Thursday at 07:10 for 30 minutes. It must coexist with sleep, commute, and the fixed workday rather than overwrite them.",
        declared: ["Cadence and active period", "Duration and completion expectation", "Windows or label periods in which the routine belongs"],
        systemDoes: ["Evaluates recurring definitions over time frames", "Materializes individual occurrences without manual copying", "Keeps generated occurrences connected to their source"],
        humanChooses: ["Whether the routine remains meaningful", "Pause, end, or change decisions", "How to handle a conflicting or obsolete occurrence"],
        protectedItems: ["The identity of the recurring source", "Existing placements and execution history", "Protected time around the recurrence"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Create recurring source definitions", "Inspect recurring instances", "Generate occurrences within contract boundaries"],
        limitsTitle: "Current limits",
        limits: ["Recurring generation does not mean every future occurrence is final.", "The public scenario does not claim arbitrary calendar import as a source of truth."],
        webStatus: "Recurring-related API wiring and coverage exist; advanced frame/rule editing is not presented as a complete Web UI capability.",
        apiStatus: "Source-tile and recurring instance contracts are published.",
        verification: "Evidence includes recurring generation coverage and weekday-condition coverage.",
        imageAlt: "A recurring language-review source producing repeated occurrences inside protected mornings.",
      }),
      "time-placement": feature({
        navTitle: "Time structure",
        question: "How do requirements become executable time without filling life?",
        title: "Placement is resolution, not calendar decoration.",
        summary:
          "Tastile resolves where executable work can exist inside windows and around protected time. Empty space can mean rest, freedom, or unused capacity.",
        sampleCue:
          "Report sessions fit inside weekday evening windows. Sleep, commute, and work remain structural boundaries rather than gaps to consume.",
        declared: ["Required duration and completion shape", "Usable windows and fixed commitments", "Priority and deadline"],
        systemDoes: ["Creates or projects placements from occurrences", "Keeps movable placements distinct from fixed or protected time", "Exposes capacity limits when no valid placement exists"],
        humanChooses: ["Whether empty time should remain empty", "Which requirement wins when capacity is insufficient", "Manual placement or detachment where the client exposes it"],
        protectedItems: ["Fixed work, commute, and sleep", "Already recorded execution", "Meaning of empty space"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Read timeline and placements", "Create or inspect schedule drafts", "Compare projected placement with live placement state"],
        limitsTitle: "Current limits",
        limits: ["A beautiful dense calendar is not the product goal.", "Placement output is not claimed as globally optimal or as a substitute for human priority decisions."],
        webStatus: "Timeline display and schedule-draft client paths exist; the public fixture is a synthetic composite rather than a production screenshot.",
        apiStatus: "Placement, timeline, and schedule-draft contracts are published.",
        verification: "Evidence includes timeline display coverage and the schedule-draft client implementation.",
        imageAlt: "Report placements fitting inside evening capacity while work, commute, and sleep remain protected.",
      }),
      "execution-lifecycle": feature({
        navTitle: "Execution reality",
        question: "How does Tastile know what actually happened?",
        title: "Execution is an observed record, not an edited plan.",
        summary:
          "Start, pause, resume, and finish are facts. They let planned time, elapsed time, and active time diverge without erasing either plan or reality.",
        sampleCue:
          "The Thursday report session was planned for 19:00–20:15, started at 19:12, paused at 19:35, resumed at 19:45, and finished at 20:32.",
        declared: ["The placement or executable work being acted on", "Start, pause, resume, and finish operations", "Observed time when the client records it"],
        systemDoes: ["Creates execution from placement", "Preserves observed segments", "Separates elapsed time from active work time"],
        humanChooses: ["When to start, pause, resume, or finish", "Whether an exception is meaningful", "What to do after an interruption"],
        protectedItems: ["The original plan", "Observed execution segments", "The distinction between active time and elapsed time"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Start execution from a tile or placement path", "Pause, resume, and finish through lifecycle commands", "Read active execution state where exposed"],
        limitsTitle: "Current limits",
        limits: ["Pause and resume are contract capabilities, but the current Web UI exposure is narrower than the API.", "The fixture does not claim production telemetry or automatic life-data capture."],
        webStatus: "The lifecycle contract is represented in test paths; Web UI availability is narrower than the full API and is called out rather than implied.",
        apiStatus: "Start, pause, resume, and finish lifecycle commands are published.",
        verification: "Evidence includes execution lifecycle coverage and explicit Web boundary coverage.",
        imageAlt: "A report execution with late start, pause, resume, finish, elapsed time, and active time.",
      }),
      replanning: feature({
        navTitle: "Continuing adjustment",
        question: "What moves when reality changes — and what decision remains human?",
        title: "Adjustment is continuous, bounded, and explicit.",
        summary:
          "Tastile can re-resolve future movable placements while protecting fixed time and recorded execution. When capacity is insufficient, the remaining trade-off is surfaced to the person.",
        sampleCue:
          "After the Thursday session overruns and pauses, remaining report sessions move within evening windows. The errands still do not fit before Saturday noon, so a person must choose what changes.",
        declared: ["Changed reality and new constraints", "Which commitments are fixed or protected", "Priority and deadline for unresolved work"],
        systemDoes: ["Previews or applies reflow for movable future placements", "Protects fixed, detached, finished, or execution-started placements", "Represents blocked or unplaced work with reasons"],
        humanChooses: ["Defer, shorten, replace, or accept a conflict", "Whether manual adjustment should detach from automation", "Which priority interpretation should win"],
        protectedItems: ["Recorded execution", "Fixed commitments and protected time", "Manual overrides and detached placements"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Preview source-tile reflow", "Apply source-tile reflow", "Inspect priority and blocked-placement behavior"],
        limitsTitle: "Current limits",
        limits: ["Reflow is not a promise that everything can fit.", "Automatic adjustment must not silently rewrite protected facts or make every prioritization decision."],
        webStatus: "Reflow client wiring and preview paths exist; the exact UI availability is bounded in the availability matrix.",
        apiStatus: "Reflow and dry-run preview contracts are published.",
        verification: "Evidence includes placement-priority coverage and the Web reflow client implementation.",
        imageAlt: "Future report placements moving inside windows while fixed life structure remains protected and errands surface a capacity conflict.",
      }),
      "api-clients": feature({
        navTitle: "Clients and sync",
        question: "How do multiple clients share one authoritative execution model?",
        title: "Clients are thin views over Core-owned resolution.",
        summary:
          "Web, native clients, and API consumers should not reimplement Effective resolution or invent local truth. They read authoritative models, send commands, and reconcile sync state.",
        sampleCue:
          "The same report session can be visible as a timeline placement, active execution, remaining work, and a future adjustment depending on the client surface.",
        declared: ["Authenticated commands and idempotency keys", "Client-specific presentation and notification needs", "Observed execution operations"],
        systemDoes: ["Owns domain resolution in Core", "Returns read models and command results", "Notifies clients of aggregate changes for refresh"],
        humanChooses: ["Which client to use", "When to execute or respond", "How to resolve conflicts surfaced by the system"],
        protectedItems: ["Server-side authority over invariants", "Idempotent command semantics", "Distinction between implementation and service availability"],
        operationsTitle: "Publicly grounded operations",
        operations: ["Read OpenAPI contracts", "Use generated API types", "Consume sync or read-model endpoints where available"],
        limitsTitle: "Current limits",
        limits: ["Published API shape does not prove public service availability.", "Client feature parity is not claimed across Web, desktop, Android, or CLI."],
        webStatus: "Generated types and proxy/read paths exist in the Web repository.",
        apiStatus: "The canonical OpenAPI snapshot is public; runtime availability is a separate operational fact.",
        verification: "Evidence includes generated types, read API coverage, and the public OpenAPI contract.",
        imageAlt: "Multiple client surfaces connected to one Core-owned execution-control model.",
      }),
    },
  },
  ja: {
    metadata: {
      title: "Tastile プロダクトドキュメント",
      description: "生活上の要求、時間構造、実行、継続的な調整がTastileでどうつながるか。",
    },
    nav: { docs: "Docs", sample: "生活シナリオ", availability: "提供状況", apiReference: "APIリファレンス" },
    index: {
      eyebrow: "プロダクトドキュメント",
      title: "予定どおりにいかない生活のための実行制御",
      lead:
        "Tastileは意図・制約・実績を受け取り、実行可能な時間構造へ解決します。タスク一覧やカレンダーの代替ではなく、カレンダーは解決された時間構造の一つの表示です。",
      sampleTitle: "公開用の合成な一週間",
      sampleFacts: [
        { label: "レポート制作", value: "合計4時間 · 1回45〜90分 · 金曜23:59まで · 優先度高" },
        { label: "銀行・行政の用事", value: "45分 · 土曜12:00まで · 優先度低" },
        { label: "語学学習", value: "火曜・木曜07:10 · 30分の繰り返し" },
        { label: "保護される生活構造", value: "平日の勤務・通勤・夜の利用可能時間・睡眠を明示的な制約として扱う" },
      ],
      causalityTitle: "Tastileが保つ因果",
      causality: [
        "要求はタスク名へ縮小せず、完了条件と優先度を持ったものとして宣言します。",
        "利用可能な時間帯と固定予定が、実行可能な配置をどこへ置けるかを決めます。空白を自動で埋めません。",
        "木曜のレポート時間は遅れて始まり、中断・再開・完了が実績として記録されます。予定を上書きして現実を隠しません。",
        "残りの配置は未来の利用可能時間へ調整されます。用事が収まらない場合は、収まったふりをせず容量不足として示します。",
      ],
      rolesTitle: "誰が何を決めるか",
      roles: [
        { label: "人が宣言", title: "意図・要求・制約", body: "何が必要か、どのくらい時間が必要か、期限、固定予定、保護したい時間を宣言します。" },
        { label: "Tastileが解決", title: "実行可能な時間構造", body: "発生、配置、現在有効な時間、残り容量、置けない理由を同じモデルから導きます。" },
        { label: "人が実行", title: "観測された現実", body: "開始・中断・再開・完了と実際の時間が、予定を消し替えるのではなく事実として残ります。" },
        { label: "人が例外を選択", title: "トレードオフと置き換え", body: "容量が足りない時、何を延期・短縮・置き換えるかは人が決めます。" },
      ],
      featureIndexTitle: "APIではなく製品の問いから読む",
      featureIndexLead:
        "各ページはAPI shapeではなく生活シナリオに沿って読めます。契約と検証資料は根拠であり、製品説明の順序そのものではありません。",
      groups: [
        { title: "生活を表現する", question: "要求と制約はどう入るのか" },
        { title: "実行し調整する", question: "現実と未来の配置はどうつながるのか" },
        { title: "クライアントを接続する", question: "複数のクライアントは同じ正本をどう使うのか" },
      ],
      sampleCta: "合成な一週間を追う",
      availabilityCta: "実装状況と提供条件を見る",
      apiCta: "APIリファレンスを開く",
      evidenceNote:
        "実装状況、クライアント接続、検証根拠、サービス提供状態は別の事実です。公開ドキュメントはAPI契約を一般提供の約束として扱いません。",
    },
    sample: {
      title: "要求・実行・容量不足を含む合成な一週間",
      lead:
        "このfixtureは、勤務・通勤・睡眠・期限のあるレポート・習慣・一つの用事を含む日常的な例です。実アカウントの画面や本番計測ではありません。",
      factsTitle: "宣言された事実",
      facts: [
        { label: "レポート制作", value: "合計4時間 · 1回45〜90分 · 金曜23:59まで · 優先度高" },
        { label: "銀行・行政の用事", value: "45分 · 土曜12:00まで · 優先度低" },
        { label: "語学学習", value: "火曜・木曜07:10 · 30分" },
        { label: "夜の利用可能時間", value: "平日19:00–22:00を柔軟な作業に使える" },
        { label: "勤務と通勤", value: "平日09:00–17:00と08:10–08:50は固定" },
        { label: "睡眠", value: "23:30–07:00は余剰容量ではなく保護対象" },
      ],
      momentsTitle: "何が起きるか",
      moments: [
        { time: "木曜 19:00", title: "レポート時間が配置される", body: "75分の実行可能な配置が夜の利用可能時間にあります。残り時間、期限、優先度、固定予定から形作られています。" },
        { time: "木曜 19:12", title: "現実は遅れて始まる", body: "実行は予定より12分遅れて始まります。元の予定を書き換えて差を隠しません。" },
        { time: "木曜 19:35", title: "実行が中断される", body: "中断と再開は観測された実行の一部です。予定時間、経過時間、実際に活動した時間は違ってよい。" },
        { time: "木曜 20:32", title: "実行が完了する", body: "経過80分、活動65分が記録されました。レポートの残りは今後の配置を必要とします。" },
        { time: "金〜土", title: "未来が調整される", body: "残りのレポート時間は利用可能な夜の範囲で調整されます。勤務・通勤・睡眠は保護されたままです。" },
        { time: "土曜 12:00", title: "限界が見える", body: "優先度の低い用事は期限までに収まりません。Tastileは容量不足を示し、用事を延期するかレポート計画を変えるかを人へ返します。" },
      ],
      invariantTitle: "保たれるべきこと",
      invariants: [
        "睡眠、固定勤務、通勤、記録済み実行を空き時間として黙って消費しません。",
        "配置があることと実行されたことは別の事実です。",
        "Tastileは配置候補を解決できますが、人のすべてのトレードオフを決めません。",
        "容量が足りない時は、カレンダーを密に見せるのではなく競合を明示します。",
      ],
      timeLegend: { planned: "予定", actual: "実績", movable: "可動", fixed: "固定", deadline: "期限" },
      boundaryTitle: "fixtureの境界",
      boundary:
        "これはv1契約と現在のクライアント証拠に基づく公開用の合成fixtureです。本番テレメトリ、顧客データ、一般提供の約束、すべてのplanning primitiveが全クライアントで編集可能という主張ではありません。",
      imageAlt: "保護された時間、実行可能なレポート配置、観測された実行、未解決の容量判断を示す複数日の合成生活構造。",
      diagramCaption:
        "保護時間・柔軟な窓・予定・実績・未解決の容量を区別します。空白には意味があり、密度のために埋めません。",
    },
    availability: {
      title: "実装・クライアント・提供状態の境界",
      lead:
        "ドメイン契約に存在すること、あるクライアントへ接続されていること、テスト経路で検証されていること、一般提供されていることは別の事実です。",
      matrixTitle: "機能ごとの根拠マトリクス",
      columns: { feature: "機能", meaning: "意味", web: "Web client", api: "API contract", evidence: "根拠" },
      publicTitle: "ここで公開しているもの",
      publicItems: [
        "製品ドキュメント、生活シナリオ、提供状況ページは静的公開コンテンツで、Core APIやデータベース接続を必要としません。",
        "APIリファレンスは公開リポジトリの契約を示しますが、サービス稼働や登録可否を証明しません。",
        "シナリオは合成です。顧客データ、本番テレメトリ、非公開運用記録を使っていません。",
        "現在/次の提示、通知、トレイ、直接操作などのネイティブ実行支援は製品文脈として重要ですが、提供可否はクライアントごとに区別します。",
      ],
      maintenanceTitle: "維持ルール",
      maintenanceBody:
        "ドメイン契約、クライアント接続、検証根拠、公開提供状態が変わったら更新します。実装だけから提供可否を推論しません。",
      maintenanceLink: "維持ガイドを読む",
    },
    common: {
      webClient: "Web client",
      apiClient: "API contract",
      evidence: "根拠",
      backToDocs: "Docsへ戻る",
      specificationModel: "仕様モデル",
      verifiedPath: "検証済み経路",
      boundary: "境界",
      readFeature: "読む",
      declareLabel: "人が宣言する",
      systemLabel: "Tastileが解決する",
      humanLabel: "人が選ぶ",
      protectedLabel: "保護される事実",
      sampleEpisode: "生活シナリオでは",
    },
    features: {
      "task-constraints": feature({
        navTitle: "要求と制約",
        question: "時間を解決する前に何が必要か",
        title: "要求はタスク名だけではありません。",
        summary: "Tastileは所要時間、完了の形、期限、優先度、繰り返し、利用可能時間、固定予定を時間解決の入力として扱います。",
        sampleCue: "レポートは金曜23:59までに合計4時間必要で、45〜90分に分割できます。用事は45分だけですが優先度が低く、土曜が期限です。",
        declared: ["必要な活動と完了の形", "期限・優先度・所要時間・繰り返し・利用可能時間", "勤務・通勤・睡眠など固定または保護される時間"],
        systemDoes: ["要求を配置と実行へ接続する", "制約を使って候補時間を解決する", "未充足や競合を隠さず保持する"],
        humanChooses: ["何を宣言するほど重要か", "優先度と許容できるトレードオフ", "短縮・延期・削除するか"],
        protectedItems: ["固定された約束", "睡眠や休息の保護", "必須時間と望ましい時間の違い"],
        operationsTitle: "公開根拠のある操作",
        operations: ["tile / source-tile を作成する", "plan情報とquick-create scheduling inputを扱う", "read modelで生成・投影された配置を見る"],
        limitsTitle: "現在の限界",
        limits: ["v1のすべてのcondition / completion primitiveが一般的なWeb編集UIにあるわけではありません。", "要求を宣言しても容量が必ずあるとは限りません。"],
        webStatus: "quick-createとscheduling wireの経路はありますが、高度な制約編集はドメイン全体より狭い状態です。",
        apiStatus: "tile、source-tile、plan command契約はOpenAPIで公開されています。",
        verification: "OpenAPI契約、Web quick-create wiring、task-definition round-trip coverageが公開根拠です。",
        imageAlt: "レポート要求と生活制約が実行可能な時間を形作る様子。",
      }),
      "recurring-generation": feature({
        navTitle: "繰り返す生活",
        question: "習慣を手で複写せずに繰り返すには",
        title: "繰り返し元から、文脈に合う発生が生まれます。",
        summary: "繰り返しは手動複写ではありません。元の定義が時間枠で評価され、個別の発生が周囲の生活構造に合わせて配置されます。",
        sampleCue: "語学学習は火曜・木曜07:10に30分発生します。睡眠・通勤・勤務を上書きせず共存する必要があります。",
        declared: ["周期と有効期間", "所要時間と完了の期待", "習慣が属する時間窓や期間ラベル"],
        systemDoes: ["繰り返し定義を時間枠で評価する", "個別発生を手動複写なしで具体化する", "発生を元定義へ接続する"],
        humanChooses: ["習慣が今も意味を持つか", "停止・終了・変更の判断", "競合した発生をどう扱うか"],
        protectedItems: ["繰り返し元の同一性", "既存の配置と実行履歴", "習慣の周囲にある保護時間"],
        operationsTitle: "公開根拠のある操作",
        operations: ["recurring source定義を作成する", "recurring instancesを参照する", "契約範囲内で発生を生成する"],
        limitsTitle: "現在の限界",
        limits: ["繰り返し生成は未来のすべての発生が確定という意味ではありません。", "外部カレンダー取り込みを正本とする主張はしません。"],
        webStatus: "recurring関連のAPI wiringとcoverageはありますが、高度なframe/rule編集を完全なWeb UI能力としては示しません。",
        apiStatus: "source-tileとrecurring instance契約が公開されています。",
        verification: "recurring generation coverageとweekday-condition coverageが根拠です。",
        imageAlt: "保護された朝の中で語学学習の繰り返しが発生する様子。",
      }),
      "time-placement": feature({
        navTitle: "時間構造",
        question: "生活を埋め尽くさずに要求を時間へ置くには",
        title: "配置はカレンダー装飾ではなく解決結果です。",
        summary: "Tastileは利用可能時間と保護時間の関係から、実行可能な仕事をどこへ置けるかを解決します。空白は休息・自由・未使用容量を意味しえます。",
        sampleCue: "レポートは平日夜の利用可能時間に入ります。睡眠・通勤・勤務は埋めるべき隙間ではなく構造上の境界です。",
        declared: ["必要な時間と完了の形", "利用可能時間と固定予定", "優先度と期限"],
        systemDoes: ["発生から配置を作成または投影する", "可動な配置と固定・保護時間を区別する", "有効な配置がない場合は容量限界を示す"],
        humanChooses: ["空白を空白のまま残すか", "容量不足時にどの要求を優先するか", "クライアントが許す範囲での手動配置やdetach"],
        protectedItems: ["勤務・通勤・睡眠", "記録済みの実行", "空白時間の意味"],
        operationsTitle: "公開根拠のある操作",
        operations: ["timelineとplacementsを読む", "schedule draftを作成・確認する", "投影と現在の配置状態を比較する"],
        limitsTitle: "現在の限界",
        limits: ["密で美しいカレンダーが製品目標ではありません。", "配置結果を全局最適や人の優先判断の代替として主張しません。"],
        webStatus: "timeline表示とschedule-draft client経路があります。公開fixtureは本番画面ではなく合成compositeです。",
        apiStatus: "placement、timeline、schedule-draft契約が公開されています。",
        verification: "timeline表示coverageとschedule-draft client実装が根拠です。",
        imageAlt: "勤務・通勤・睡眠を保ちながら夜の容量へレポートが配置される様子。",
      }),
      "execution-lifecycle": feature({
        navTitle: "実行の現実",
        question: "実際に何が起きたかをどう知るか",
        title: "実行は予定の編集ではなく観測記録です。",
        summary: "開始・中断・再開・完了は事実です。予定時間、経過時間、活動時間がずれても、予定と現実のどちらも消えません。",
        sampleCue: "木曜のレポートは19:00–20:15の予定で、19:12開始、19:35中断、19:45再開、20:32完了でした。",
        declared: ["実行対象の配置または作業", "開始・中断・再開・完了の操作", "クライアントが記録する観測時刻"],
        systemDoes: ["placementからexecutionを作る", "観測された区間を保存する", "経過時間と活動時間を分ける"],
        humanChooses: ["いつ開始・中断・再開・完了するか", "例外に意味があるか", "中断後に何をするか"],
        protectedItems: ["元の予定", "観測された実行区間", "活動時間と経過時間の区別"],
        operationsTitle: "公開根拠のある操作",
        operations: ["tileまたはplacement経路から実行を開始する", "pause / resume / finish commandを使う", "公開された範囲でactive execution状態を読む"],
        limitsTitle: "現在の限界",
        limits: ["pause / resumeは契約上の能力ですが、現在のWeb UI露出はAPIより狭いです。", "fixtureは本番テレメトリや生活データ自動取り込みを主張しません。"],
        webStatus: "lifecycle契約はテスト経路で確認されていますが、Web UIで一般に操作できる範囲は限定して示します。",
        apiStatus: "start、pause、resume、finishのlifecycle commandが公開されています。",
        verification: "execution lifecycle coverageとWeb境界のcoverageが根拠です。",
        imageAlt: "遅れた開始、中断、再開、完了、経過時間、活動時間を持つレポート実行。",
      }),
      replanning: feature({
        navTitle: "継続的な調整",
        question: "現実が変わった時に何が動き、何を人が決めるのか",
        title: "調整は継続的ですが、境界と理由を持ちます。",
        summary: "Tastileは未来の可動な配置を再解決できます。固定時間や記録済み実行を守り、容量が足りなければ残る判断を人へ返します。",
        sampleCue: "木曜の実行が延びた後、残りのレポートは夜の窓内で動きます。用事は土曜正午までに収まらないので、人が何を変えるか選びます。",
        declared: ["変化した現実と新しい制約", "固定または保護される約束", "未解決の仕事の優先度と期限"],
        systemDoes: ["未来の可動配置をpreviewまたはreflowする", "固定・detach・完了・実行開始済みを保護する", "blocked / unplacedの理由を表現する"],
        humanChooses: ["延期・短縮・置き換え・競合受容のどれにするか", "自動調整から外すか", "どの優先解釈を選ぶか"],
        protectedItems: ["記録済み実行", "固定予定と保護時間", "手動overrideとdetachされた配置"],
        operationsTitle: "公開根拠のある操作",
        operations: ["source-tile reflowをpreviewする", "source-tile reflowを適用する", "priorityやblocked placementの挙動を確認する"],
        limitsTitle: "現在の限界",
        limits: ["reflowはすべてが収まる約束ではありません。", "自動調整が保護された事実を黙って書き換えたり、すべての優先判断を代替したりしません。"],
        webStatus: "reflow client wiringとpreview経路はありますが、UI提供範囲は提供状況で限定します。",
        apiStatus: "reflowとdry-run preview契約が公開されています。",
        verification: "placement-priority coverageとWeb reflow client実装が根拠です。",
        imageAlt: "生活構造を保ちながら未来のレポート配置が調整され、用事の容量競合が示される様子。",
      }),
      "api-clients": feature({
        navTitle: "クライアントと同期",
        question: "複数クライアントが一つの実行モデルをどう共有するか",
        title: "クライアントはCoreが解決した正本への薄い入口です。",
        summary: "Web、ネイティブクライアント、API consumerはEffectiveを再実装せず、権威あるread modelを読み、commandを送り、同期状態を整合させます。",
        sampleCue: "同じレポート実行は、クライアント面に応じてtimeline placement、active execution、残り作業、未来調整として見えます。",
        declared: ["認証済みcommandとidempotency key", "クライアントごとの表示・通知需要", "観測された実行操作"],
        systemDoes: ["Coreがdomain resolutionを所有する", "read modelとcommand結果を返す", "aggregate変更を通知してclient刷新を促す"],
        humanChooses: ["どのクライアントを使うか", "いつ実行・応答するか", "表面化された競合をどう解くか"],
        protectedItems: ["不変条件に対するserver-side authority", "冪等なcommand semantics", "実装とサービス提供状態の区別"],
        operationsTitle: "公開根拠のある操作",
        operations: ["OpenAPI契約を読む", "生成済みAPI typesを使う", "利用可能なsync / read-model endpointを使う"],
        limitsTitle: "現在の限界",
        limits: ["公開API shapeは公開サービス稼働の証明ではありません。", "Web、desktop、Android、CLI間の機能 parity は主張しません。"],
        webStatus: "生成typesとproxy/read pathがWebリポジトリにあります。",
        apiStatus: "canonical OpenAPI snapshotは公開されています。稼働状態は別の運用事实です。",
        verification: "生成types、read API coverage、公開OpenAPI契約が根拠です。",
        imageAlt: "一つのCore execution-control modelへ接続する複数のクライアント面。",
      }),
    },
  },
};

export function getProductDocsCopy(locale: ProductDocsLocale): ProductDocsCopy {
  return productDocsCopy[locale];
}
