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
  metadata: {
    title: string;
    description: string;
  };
  nav: {
    docs: string;
    sample: string;
    availability: string;
    apiReference: string;
  };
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
    timeLegend: {
      planned: string;
      actual: string;
      movable: string;
      fixed: string;
      deadline: string;
    };
    boundaryTitle: string;
    boundary: string;
    imageAlt: string;
    diagramCaption: string;
  };
  availability: {
    title: string;
    lead: string;
    matrixTitle: string;
    columns: {
      feature: string;
      meaning: string;
      web: string;
      api: string;
      evidence: string;
    };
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

export const productDocsCopy: Record<ProductDocsLocale, ProductDocsCopy> = {
  en: {
    metadata: {
      title: "Tastile product documentation",
      description: "How declared work, real execution, and future time placement stay connected — with current client and availability boundaries.",
    },
    nav: {
      docs: "Docs",
      sample: "Sample",
      availability: "Availability",
      apiReference: "API reference",
    },
    index: {
      eyebrow: "Product documentation",
      title: "When the morning slips, what moves — and what is protected?",
      lead:
        "Tastile keeps declared work, fixed time, execution records, and future placement connected. Instead of copying tasks into a calendar by hand, it shows which time blocks can move and which must not.",
      sampleTitle: "One Friday morning, four facts",
      sampleFacts: [
        { label: "Release note draft", value: "90 minutes · due Friday 17:00" },
        { label: "Customer call", value: "fixed · 13:00–14:00" },
        { label: "Review practice", value: "Tue / Thu 07:00 · 30 minutes" },
        { label: "Design review", value: "planned 10:00–11:00 · actual 10:20–11:10" },
      ],
      causalityTitle: "The causal chain Tastile preserves",
      causality: [
        "At 10:20, the design review starts late. The planned 10:00–11:00 shape no longer matches reality.",
        "The execution record keeps start, pause, resume, and finish instead of overwriting the plan.",
        "The release note draft can move as one 90-minute block from 11:00–12:30 to 11:10–12:40.",
        "The customer call remains fixed at 13:00–14:00, and the 17:00 deadline remains visible.",
      ],
      rolesTitle: "Who decides what",
      roles: [
        {
          label: "You declare",
          title: "Meaning and constraints",
          body: "Duration, deadline, recurrence, priority, fixed time, and the work that must happen.",
        },
        {
          label: "Tastile arranges",
          title: "Executable time structure",
          body: "Occurrences and movable placements are materialized in time without hiding fixed constraints.",
        },
        {
          label: "You act",
          title: "Execution and exceptions",
          body: "Where the client exposes it, you start, finish, inspect previews, or make manual placement decisions.",
        },
        {
          label: "Tastile protects",
          title: "Facts that must not be rewritten",
          body: "Fixed commitments, recorded execution, active or detached placements, and manual overrides are not silently erased.",
        },
      ],
      featureIndexTitle: "Read by question, not by API surface",
      featureIndexLead:
        "Each page uses the same sample to answer one question. API contracts and verification evidence are reference material, not the order in which the product should be understood.",
      groups: [
        { title: "Shape time", question: "How do declared constraints become placements?" },
        { title: "Live with reality", question: "What happens when execution diverges from the plan?" },
        { title: "Connect and verify", question: "How can clients inspect the same contract?" },
      ],
      sampleCta: "Follow the sample hour by hour",
      availabilityCta: "Check implementation and availability",
      apiCta: "Open the API reference",
      evidenceNote:
        "Implementation status, verification evidence, client connection, and product availability are deliberately separated.",
    },
    sample: {
      title: "One slip, one protected day",
      lead:
        "This specification model follows one concrete day. It is not a production screenshot or measured telemetry; it exists so the same causal example can explain constraints, placement, execution, and reflow without changing numbers halfway through.",
      factsTitle: "Declared facts",
      facts: [
        { label: "Release note draft", value: "90 minutes · due Friday 17:00 · initially placed 11:00–12:30" },
        { label: "Customer call", value: "fixed · 13:00–14:00" },
        { label: "Review practice", value: "recurring source · Tue / Thu 07:00 · 30 minutes" },
        { label: "Design review", value: "planned 10:00–11:00 · actual 10:20–11:10" },
      ],
      momentsTitle: "What happens in order",
      moments: [
        {
          time: "07:00",
          title: "A repeated obligation appears",
          body: "Review practice occurs for 30 minutes. The occurrence belongs to one recurring source rather than being a copied task.",
        },
        {
          time: "10:00",
          title: "The plan expects the design review",
          body: "The day reserves 10:00–11:00. The release note draft is expected to use the following open time, 11:00–12:30.",
        },
        {
          time: "10:20",
          title: "Reality starts late",
          body: "The design review actually starts at 10:20. The original plan remains visible as a plan instead of being overwritten.",
        },
        {
          time: "10:35–10:45",
          title: "The interruption is part of the record",
          body: "The execution pauses for ten minutes and resumes. This is evidence about what happened, not noise to hide.",
        },
        {
          time: "11:10",
          title: "Future movable work shifts",
          body: "The release note draft moves as a whole 90-minute block to 11:10–12:40. Its duration and deadline remain unchanged.",
        },
        {
          time: "13:00",
          title: "Fixed time stays fixed",
          body: "The customer call still occupies 13:00–14:00. Reflow does not treat it as flexible empty space.",
        },
        {
          time: "17:00",
          title: "The deadline remains inspectable",
          body: "The shifted 90-minute block can still be evaluated against the Friday 17:00 deadline.",
        },
      ],
      invariantTitle: "What the example must not distort",
      invariants: [
        "The release note draft is always 90 minutes; it is moved, not shrunk.",
        "The customer call is fixed in both the planned and re-placed day.",
        "The pause is a real interval inside the execution record, not a decorative state label.",
        "The example explains specification-level behavior; it does not claim that every client exposes every operation.",
      ],
      timeLegend: {
        planned: "planned",
        actual: "actual",
        movable: "movable",
        fixed: "fixed",
        deadline: "deadline",
      },
      boundaryTitle: "Verification boundary",
      boundary:
        "The model explains contract-level behavior. Web UI coverage currently proves narrower paths such as creation, display, start, and selected recurring flows; advanced condition editing and pause/resume are not presented as generally operable Web UI.",
      imageAlt: "Proportional time diagram of the shared sample across declaration, execution, and reflow.",
      diagramCaption: "Specification model: one shared sample with true time proportions.",
    },
    availability: {
      title: "Implementation and availability",
      lead:
        "Implementation status, client connection, verification evidence, and product availability are separate facts. This page keeps those distinctions visible rather than treating an API schema as proof that a user-facing service is generally available.",
      matrixTitle: "Feature evidence matrix",
      columns: {
        feature: "Feature",
        meaning: "Meaning",
        web: "Web client",
        api: "API contract",
        evidence: "Evidence",
      },
      publicTitle: "What is public here",
      publicItems: [
        "The public docs, sample, and availability pages are static documentation and do not require a Core API or database connection.",
        "The API reference describes contracts exposed by the repository; it does not by itself prove service availability or signup eligibility.",
        "Authenticated app routes and valid distribution links are preserved, but unpublished or conditional channels are not presented as generally available.",
        "Operational status, signup limits, billing, and production usage conditions must be checked separately before making availability claims.",
      ],
      maintenanceTitle: "Maintenance rule",
      maintenanceBody:
        "Update these pages when the public contract, verified Web behavior, distribution route, or availability boundary changes. Evidence links should point to stable public sources rather than private issues or local-only files.",
      maintenanceLink: "Read the maintenance procedure",
    },
    common: {
      webClient: "Web client",
      apiClient: "API contract",
      evidence: "Evidence",
      backToDocs: "Back to docs",
      specificationModel: "Specification model",
      verifiedPath: "Verified path",
      boundary: "Boundary",
      readFeature: "Read the answer",
      declareLabel: "You declare",
      systemLabel: "Tastile does",
      humanLabel: "You choose",
      protectedLabel: "Protected",
      sampleEpisode: "In the shared sample",
    },
    features: {
      "task-constraints": {
        navTitle: "Task constraints",
        question: "What must be true before work can be placed?",
        title: "A task becomes schedulable when its time facts are explicit",
        summary:
          "Tastile treats duration, deadline, priority, recurrence, and fixed-time relationships as scheduling input, not as notes attached to a task title.",
        sampleCue:
          "The release note draft is not merely a title. It carries a 90-minute requirement and a Friday 17:00 deadline, so a placement can be evaluated instead of guessed.",
        declared: [
          "A concrete duration, such as 90 minutes.",
          "A deadline or time boundary, such as Friday 17:00.",
          "Priority, recurrence, fixed commitments, and split policy where supported.",
        ],
        systemDoes: [
          "Keeps those facts attached to the work while placements are generated or re-evaluated.",
          "Uses fixed time as occupied time rather than as a movable suggestion.",
        ],
        humanChooses: [
          "Which constraints describe the work honestly.",
          "Whether a placement or override is acceptable when the client exposes that decision.",
        ],
        protectedItems: [
          "The meaning of the original requirement must survive later reflow.",
          "A deadline is a constraint to evaluate, not a cosmetic label.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "Web quick create covers basic task creation and schedule wiring.",
          "API clients can create tiles and source tiles with richer contract fields.",
          "The shared deadline example is the release note draft.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Advanced condition editing is not uniformly exposed in the Web UI.",
          "A field in the API schema is not automatically proof that the same editing surface exists in every client.",
        ],
        webStatus: "Basic creation and scheduling paths are implemented and covered; advanced constraint editing is narrower.",
        apiStatus: "Tile and source-tile commands expose the public contract for constraint-bearing work.",
        verification: "Public Playwright coverage includes task-definition round trips and schedule wiring; known gaps remain explicit.",
        imageAlt: "Diagram of declared constraints becoming concrete time blocks.",
      },
      "recurring-generation": {
        navTitle: "Recurring generation",
        question: "How can repetition stay one definition instead of many copies?",
        title: "A recurring source generates occurrences without duplicating intent",
        summary:
          "Tastile keeps the repeating rule as one source and materializes individual occurrences from it, preserving the relationship between the source and its future instances.",
        sampleCue:
          "Review practice is Tuesday / Thursday at 07:00 for 30 minutes. Each occurrence can appear in the day while the rule remains one definition.",
        declared: [
          "Cadence, duration, horizon, weekday mask, exclusions, or active conditions where supported.",
          "A split policy when a longer requirement may be divided.",
        ],
        systemDoes: [
          "Generates occurrences from the recurring source.",
          "Keeps occurrences linked back to their source so future re-evaluation does not rewrite history by copying.",
        ],
        humanChooses: [
          "Whether the repetition describes a real ongoing commitment.",
          "How far advanced recurrence rules should be edited in the current client surface.",
        ],
        protectedItems: [
          "Historical occurrence identity is not the same thing as the future rule.",
          "Generated occurrences must not be presented as manually copied tasks.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "Web quick create covers basic weekly recurring creation.",
          "API clients create and read recurring source tiles and generated instances.",
          "The shared recurring source is Review practice.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Advanced recurrence horizons and sub-daily cadence are not all exposed in the Web UI.",
          "Some behavior is covered only at contract or client-wire level and must not be read as a complete user-facing editing surface.",
        ],
        webStatus: "Basic weekly recurring creation is implemented and covered; advanced recurrence editing is narrower.",
        apiStatus: "Source-tile creation, detail reads, update, cancel, and recurring instance reads are public contract surfaces.",
        verification: "Weekly recurring and weekday-condition paths have public Playwright coverage; known-gap specs record missing UI for several advanced cases.",
        imageAlt: "Diagram of one recurring source generating repeated occurrences.",
      },
      "time-placement": {
        navTitle: "Time placement",
        question: "Where can the work fit without hiding the reasoning?",
        title: "Placement turns constraints into inspectable time blocks",
        summary:
          "Placement connects abstract work to concrete time. Tastile keeps the result visible on a timeline instead of hiding it inside a black-box recommendation.",
        sampleCue:
          "Before the slip, the release note draft can occupy 11:00–12:30. After the design review finishes at 11:10, the same 90-minute block is expected at 11:10–12:40.",
        declared: [
          "Required duration, priority, constraints, and existing fixed commitments.",
          "A scheduling horizon or draft context where the client exposes one.",
        ],
        systemDoes: [
          "Materializes placements and timeline blocks from executable scheduling input.",
          "Keeps planned placement distinct from the execution record.",
        ],
        humanChooses: [
          "Whether to accept, inspect, or manually adjust a placement where that operation exists.",
          "Which draft or preview should be applied rather than treating every generated result as final.",
        ],
        protectedItems: [
          "Fixed events are occupied time, not flexible space.",
          "The length of a movable block must not be distorted merely to make a diagram fit.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "Timeline display is covered publicly.",
          "Schedule draft APIs are exposed at the contract/client level.",
          "The shared movable block is the release note draft.",
        ],
        limitsTitle: "Limits",
        limits: [
          "The public explanation must distinguish generated drafts, applied placements, and execution records.",
          "Not every placement operation exposed by the API is equally available in the Web UI.",
        ],
        webStatus: "Timeline display and selected schedule wiring are implemented; richer placement operations vary by surface.",
        apiStatus: "Placements, timeline reads, and schedule drafts are public contract surfaces.",
        verification: "Timeline display and related quick-create paths have public Playwright coverage.",
        imageAlt: "Diagram of movable and fixed time blocks on a proportional timeline.",
      },
      "execution-lifecycle": {
        navTitle: "Execution lifecycle",
        question: "What actually happened when the plan met reality?",
        title: "Execution records preserve the difference between plan and fact",
        summary:
          "Start, pause, resume, and finish are facts about execution. Tastile uses them to keep the recorded past distinct from the original plan.",
        sampleCue:
          "The design review was planned for 10:00–11:00, but actually ran 10:20–11:10 with a pause from 10:35 to 10:45.",
        declared: [
          "The planned block and the work being executed.",
          "Client-specific execution actions when the user chooses them.",
        ],
        systemDoes: [
          "Records lifecycle events as facts rather than overwriting the plan.",
          "Makes the difference between planned and actual time available for later re-evaluation.",
        ],
        humanChooses: [
          "When to start or finish where those actions are exposed.",
          "How to handle interruptions in clients that expose pause or resume.",
        ],
        protectedItems: [
          "The original plan and the actual execution are separate facts.",
          "A pause interval is time inside the record, not a decorative badge.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "Start and finish paths are covered in Web-facing flows.",
          "Pause and resume exist in the API lifecycle but have narrower Web UI coverage.",
          "The shared execution example is the design review slip.",
        ],
        limitsTitle: "Limits",
        limits: [
          "The existence of pause/resume in the contract must not be presented as proof of complete Web UI operability.",
          "A state diagram that ignores time proportions cannot explain the temporal meaning of the sample.",
        ],
        webStatus: "Selected execution paths are implemented and covered; pause/resume remain a known narrower boundary.",
        apiStatus: "Start, pause, resume, and finish commands are public contract surfaces.",
        verification: "Execution coverage is public, and known-gap specs identify the pause/resume Web UI boundary.",
        imageAlt: "Proportional execution timeline with planned time, actual time, and pause interval distinguished.",
      },
      replanning: {
        navTitle: "Replanning",
        question: "What may move after the slip — and what must stay protected?",
        title: "Reflow re-evaluates future movable placements without rewriting the past",
        summary:
          "When reality diverges, Tastile can preview or apply reflow for future auto-managed placements while preserving fixed time, recorded execution, and protected placement decisions.",
        sampleCue:
          "After the design review finishes at 11:10, the release note draft moves from 11:00–12:30 to 11:10–12:40. The customer call remains fixed at 13:00–14:00.",
        declared: [
          "The source or placements that are eligible for re-evaluation.",
          "The user decision to preview or apply a reflow where that operation exists.",
        ],
        systemDoes: [
          "Re-evaluates future auto-managed placements against current constraints and recorded reality.",
          "Keeps protected placements outside the silent rewrite set.",
        ],
        humanChooses: [
          "Whether to inspect a preview before applying changes.",
          "Whether manual overrides should remain authoritative where the client supports them.",
        ],
        protectedItems: [
          "Fixed commitments, active execution, detached placements, and manual overrides are not silently rewritten.",
          "Reflow changes future placement, not the historical execution record.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "Reflow and dry-run preview are public API surfaces.",
          "The Web client includes a reflow client surface, but operability must be checked separately from contract existence.",
          "The shared reflow example moves only the movable release note block.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Reflow is not a promise that every future conflict disappears; it is a bounded re-evaluation mechanism.",
          "Preview and apply are different operations and must not be collapsed in the explanation.",
        ],
        webStatus: "Reflow client code exists and related placement behavior is covered; exact user-facing operation boundaries remain explicit.",
        apiStatus: "Reflow and dry-run preview are public contract surfaces.",
        verification: "Placement priority coverage and public client code provide evidence for the bounded behavior.",
        imageAlt: "Before-and-after proportional timeline showing movable work shifting while fixed time remains unchanged.",
      },
      "api-clients": {
        navTitle: "API and clients",
        question: "How can another client inspect the same contract without guessing?",
        title: "The API exposes the scheduling model as a public contract",
        summary:
          "Tastile's API and generated types let clients inspect the same command and read model surfaces. The contract is evidence of capability, not automatic proof of service availability.",
        sampleCue:
          "The same release note, fixed call, recurring source, execution record, and reflow example can be traced through public contract and client-code evidence.",
        declared: [
          "A client integration purpose and the contract surfaces it needs.",
          "Environment-specific connection and authentication details outside the static public docs.",
        ],
        systemDoes: [
          "Publishes OpenAPI contract surfaces and generated types in the repository.",
          "Separates command surfaces, read models, sync reads, and client implementation evidence.",
        ],
        humanChooses: [
          "Which client surface is appropriate for the desired operation.",
          "Whether the current service and signup conditions actually permit use.",
        ],
        protectedItems: [
          "API schema existence is not service availability.",
          "Client connection, verification, and product availability remain separate facts.",
        ],
        operationsTitle: "Current operations and examples",
        operations: [
          "OpenAPI documentation and generated types are public repository artifacts.",
          "Read and sync endpoints are visible as contract surfaces.",
          "The docs link evidence directly to public source files and public E2E coverage.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Static documentation cannot prove current production uptime or account eligibility.",
          "Generated types are implementation evidence, not permission to use a hosted service.",
        ],
        webStatus: "The Web repository contains generated types and client implementations for the public contract surfaces.",
        apiStatus: "OpenAPI, sync, and read-model routes are public contract surfaces.",
        verification: "Public generated types and read API coverage are linked as repository evidence.",
        imageAlt: "Contract and client evidence map for the public API.",
      },
    },
  },
  ja: {
    metadata: {
      title: "Tastile プロダクトドキュメント",
      description: "宣言した仕事、実行の事実、将来の時間配置がどのようにつながるかを、現在のクライアント境界と提供条件と分けて説明します。",
    },
    nav: {
      docs: "ドキュメント",
      sample: "サンプル",
      availability: "提供状況",
      apiReference: "APIリファレンス",
    },
    index: {
      eyebrow: "プロダクトドキュメント",
      title: "予定がずれたとき、何を動かし、何を守るか？",
      lead:
        "Tastileは、宣言した仕事、固定された時間、実行の記録、将来の配置を一つのモデルにつなげます。タスクを手でカレンダーへ写し直すのではなく、動かせる時間ブロックと動かしてはいけない時間を区別して示します。",
      sampleTitle: "ある金曜の朝にある4つの事実",
      sampleFacts: [
        { label: "リリースノート草案", value: "90分 · 金曜17:00まで" },
        { label: "顧客との通話", value: "固定 · 13:00–14:00" },
        { label: "レビュー練習", value: "火曜・木曜 07:00 · 30分" },
        { label: "デザインレビュー", value: "予定 10:00–11:00 · 実績 10:20–11:10" },
      ],
      causalityTitle: "Tastileが保持する因果の連鎖",
      causality: [
        "10:20にデザインレビューが遅れて始まり、10:00–11:00という予定の形は現実と合わなくなります。",
        "実行記録は、予定を上書きするのではなく、開始・中断・再開・完了を事実として保持します。",
        "リリースノート草案は90分の長さを保ったまま、11:00–12:30から11:10–12:40へ移れます。",
        "顧客との通話は13:00–14:00に固定されたままで、17:00の期限も見え続けます。",
      ],
      rolesTitle: "誰が何を決めるのか",
      roles: [
        {
          label: "人が宣言する",
          title: "意味と制約",
          body: "所要時間、期限、繰り返し、優先度、固定時間、実行すべき仕事を定義します。",
        },
        {
          label: "Tastileが組み立てる",
          title: "実行可能な時間構造",
          body: "発生と可動な配置を時間上に具体化し、固定制約を隠しません。",
        },
        {
          label: "人が実行し選ぶ",
          title: "実行と例外",
          body: "クライアントが提供する範囲で、開始・完了・プレビュー確認・手動配置を選びます。",
        },
        {
          label: "Tastileが守る",
          title: "書き換えてはいけない事実",
          body: "固定予定、実行記録、実行中または切り離された配置、手動変更を黙って消しません。",
        },
      ],
      featureIndexTitle: "APIの順ではなく、問いの順で読む",
      featureIndexLead:
        "各ページは同じサンプルを使って一つの問いに答えます。API契約と検証根拠は参照情報であり、プロダクトを理解する順序そのものではありません。",
      groups: [
        { title: "時間を形づくる", question: "宣言した制約はどう配置へ変わるのか？" },
        { title: "現実と共に調整する", question: "実行が予定からずれた時に何が起きるのか？" },
        { title: "接続し検証する", question: "クライアントは同じ契約をどう確かめられるのか？" },
      ],
      sampleCta: "サンプルを時間順に読む",
      availabilityCta: "実装状況と提供条件を見る",
      apiCta: "APIリファレンスを開く",
      evidenceNote: "実装状況、検証根拠、クライアント接続、製品としての提供可否は、意図的に分けて示します。",
    },
    sample: {
      title: "一つの遅れと、守られる一日",
      lead:
        "この仕様モデルは、一つの具体的な日を追います。実アカウントの画面や計測結果ではありません。制約・配置・実行・再配置を、途中で数値の変わらない同じ因果例で説明するためのモデルです。",
      factsTitle: "宣言された事実",
      facts: [
        { label: "リリースノート草案", value: "90分 · 金曜17:00まで · 初期配置 11:00–12:30" },
        { label: "顧客との通話", value: "固定 · 13:00–14:00" },
        { label: "レビュー練習", value: "繰り返し元定義 · 火曜・木曜 07:00 · 30分" },
        { label: "デザインレビュー", value: "予定 10:00–11:00 · 実績 10:20–11:10" },
      ],
      momentsTitle: "起きることの順序",
      moments: [
        {
          time: "07:00",
          title: "繰り返しの用事が現れる",
          body: "レビュー練習が30分発生します。この発生は、複写されたタスクではなく一つの繰り返し元定義に属します。",
        },
        {
          time: "10:00",
          title: "予定ではデザインレビューが始まる",
          body: "10:00–11:00が予約されています。リリースノート草案は、その後の空き時間11:00–12:30に置かれる予定です。",
        },
        {
          time: "10:20",
          title: "現実は遅れて始まる",
          body: "デザインレビューは実際には10:20に始まります。元の予定は上書きされず、予定として残ります。",
        },
        {
          time: "10:35–10:45",
          title: "中断も記録の一部になる",
          body: "実行は10分中断され、再開されます。これは隠すべきノイズではなく、何が起きたかを示す証拠です。",
        },
        {
          time: "11:10",
          title: "将来の可動な仕事が移る",
          body: "リリースノート草案は90分の長さを保ったまま11:10–12:40へ移ります。所要時間と期限は変わりません。",
        },
        {
          time: "13:00",
          title: "固定時間は動かない",
          body: "顧客との通話は13:00–14:00のままです。再配置は固定時間を空き時間として扱いません。",
        },
        {
          time: "17:00",
          title: "期限との関係を検査できる",
          body: "移動後の90分ブロックが、金曜17:00の期限に間に合うかを確認できます。",
        },
      ],
      invariantTitle: "この例が歪めてはいけないこと",
      invariants: [
        "リリースノート草案は常に90分です。縮めるのではなく、移動します。",
        "顧客との通話は、予定でも再配置後でも固定です。",
        "中断は装飾的な状態ラベルではなく、実行記録の中の実時間です。",
        "この例は仕様上の振る舞いを説明するもので、すべてのクライアントがすべての操作を提供すると主張しません。",
      ],
      timeLegend: {
        planned: "予定",
        actual: "実績",
        movable: "可動",
        fixed: "固定",
        deadline: "期限",
      },
      boundaryTitle: "検証上の境界",
      boundary:
        "このモデルは契約レベルの振る舞いを説明します。現在のWeb UIの検証範囲は、作成・表示・開始・一部の繰り返し作成など、より狭い経路です。高度な条件編集や中断・再開を、一般的に操作可能なWeb UIとしては示しません。",
      imageAlt: "宣言・実行・再配置にまたがる共通サンプルを、実時間比例で示した図。",
      diagramCaption: "仕様モデル：実時間比例で描かれた共通サンプル。",
    },
    availability: {
      title: "実装状況と提供条件",
      lead:
        "実装状況、クライアント接続、検証根拠、製品としての提供可否は別の事実です。APIスキーマがあることだけを根拠に、ユーザー向けサービスが一般提供されているとは扱いません。",
      matrixTitle: "機能ごとの根拠マトリクス",
      columns: {
        feature: "機能",
        meaning: "意味",
        web: "Webクライアント",
        api: "API契約",
        evidence: "根拠",
      },
      publicTitle: "ここで公開していること",
      publicItems: [
        "公開ドキュメント、サンプル、提供条件ページは静的な説明であり、Core APIやデータベース接続を必要としません。",
        "APIリファレンスはリポジトリ上の契約を示しますが、それだけではサービス稼働や登録可否を証明しません。",
        "認証付きアプリのルートと有効な配布リンクは維持しますが、未公開または条件付きの経路を一般提供済みとは表示しません。",
        "稼働状況、登録上限、課金、本番利用条件は、提供可否を述べる前に別途確認する必要があります。",
      ],
      maintenanceTitle: "保守ルール",
      maintenanceBody:
        "公開契約、検証済みのWeb動作、配布経路、提供境界が変わった時にこのページを更新します。根拠リンクは私有Issueやローカルファイルではなく、安定した公開ソースを指します。",
      maintenanceLink: "保守手順を読む",
    },
    common: {
      webClient: "Webクライアント",
      apiClient: "API契約",
      evidence: "根拠",
      backToDocs: "ドキュメントへ戻る",
      specificationModel: "仕様モデル",
      verifiedPath: "検証済み経路",
      boundary: "境界",
      readFeature: "答えを読む",
      declareLabel: "人が宣言する",
      systemLabel: "Tastileが行う",
      humanLabel: "人が選ぶ",
      protectedLabel: "守られるもの",
      sampleEpisode: "共通サンプルでは",
    },
    features: {
      "task-constraints": {
        navTitle: "タスク制約",
        question: "仕事を時間へ置く前に、何が決まっている必要があるか？",
        title: "時間の事実が明示された時、タスクは配置可能になる",
        summary:
          "Tastileは、所要時間、期限、優先度、繰り返し、固定時間との関係を、タスク名に添えたメモではなく配置の入力として扱います。",
        sampleCue:
          "リリースノート草案はタイトルだけではありません。90分必要で金曜17:00が期限なので、配置を推測ではなく評価できます。",
        declared: [
          "90分などの具体的な所要時間。",
          "金曜17:00などの期限または時間境界。",
          "対応する範囲での優先度、繰り返し、固定予定、分割方針。",
        ],
        systemDoes: [
          "配置を生成または再評価する間も、それらの事実を仕事に結び付けたまま保持します。",
          "固定時間を可動な提案ではなく占有時間として扱います。",
        ],
        humanChooses: [
          "どの制約が仕事の意味を正直に表すかを決めます。",
          "クライアントが選択を提供する場合、配置や手動変更を受け入れるかを決めます。",
        ],
        protectedItems: [
          "後の再配置でも、元の要求の意味が失われないこと。",
          "期限は装飾ではなく、配置を評価する制約であること。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "Webのquick createは基本的なタスク作成とスケジュール連携をカバーします。",
          "APIクライアントは、より豊富な契約フィールドを持つtileとsource tileを作成できます。",
          "共通サンプルの期限付き作業はリリースノート草案です。",
        ],
        limitsTitle: "限界",
        limits: [
          "高度な条件編集はWeb UIで一様には提供されていません。",
          "APIスキーマにフィールドがあっても、同じ編集面がすべてのクライアントにあることにはなりません。",
        ],
        webStatus: "基本的な作成とスケジュール連携は実装・検証済みです。高度な制約編集は範囲が狭いままです。",
        apiStatus: "tileとsource tileのコマンドが、制約を持つ仕事の公開契約を示します。",
        verification: "公開Playwrightカバレッジにはタスク定義の往復とスケジュール連携が含まれ、既知の不足は明示されています。",
        imageAlt: "宣言された制約が具体的な時間ブロックへ変わる図。",
      },
      "recurring-generation": {
        navTitle: "繰り返し生成",
        question: "繰り返しを複写ではなく一つの定義のまま保てるか？",
        title: "繰り返し元定義は、意図を複写せずに発生を生成する",
        summary:
          "Tastileは繰り返しルールを一つの元定義として保持し、個別の発生をそこから生成します。元定義と将来の発生の関係を保ちます。",
        sampleCue:
          "レビュー練習は火曜・木曜の07:00に30分です。個々の発生は日の中に現れても、ルールは一つの定義のままです。",
        declared: [
          "対応する範囲での周期、所要時間、期間、曜日条件、除外日、有効条件。",
          "長い要求を分割できる場合の分割方針。",
        ],
        systemDoes: [
          "繰り返し元定義から発生を生成します。",
          "発生を元定義へ結び付け、将来の再評価が履歴を複写で書き換えないようにします。",
        ],
        humanChooses: [
          "その繰り返しが実際の継続的な約束を表すかを決めます。",
          "現在のクライアント面で高度な繰り返しルールをどこまで編集するかを選びます。",
        ],
        protectedItems: [
          "過去の発生の同一性と将来のルールは同じものではありません。",
          "生成された発生を手で複写したタスクのように見せません。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "Webのquick createは基本的な週次繰り返し作成をカバーします。",
          "APIクライアントは繰り返しsource tileと生成されたinstanceを作成・参照できます。",
          "共通サンプルの繰り返し元定義はレビュー練習です。",
        ],
        limitsTitle: "限界",
        limits: [
          "高度な繰り返し期間や日内の細かい周期は、すべてWeb UIに公開されているわけではありません。",
          "契約またはクライアント配線レベルだけの挙動を、完全なユーザー向け編集面として読んではいけません。",
        ],
        webStatus: "基本的な週次繰り返し作成は実装・検証済みです。高度な繰り返し編集は範囲が狭いままです。",
        apiStatus: "source tileの作成・詳細読取・更新・取消と、繰り返しinstanceの読取が公開契約です。",
        verification: "週次繰り返しと曜日条件の経路には公開Playwrightカバレッジがあり、既知の不足はknown-gap specに記録されています。",
        imageAlt: "一つの繰り返し元定義から複数の発生が生成される図。",
      },
      "time-placement": {
        navTitle: "時間配置",
        question: "根拠を隠さずに、仕事はどこへ置けるか？",
        title: "配置は制約を検査できる時間ブロックへ変える",
        summary:
          "配置は抽象的な仕事を具体的な時間へ結び付けます。Tastileは結果をブラックボックスの推薦に隠さず、タイムライン上で読める形に保ちます。",
        sampleCue:
          "遅れる前なら、リリースノート草案は11:00–12:30に置けます。デザインレビューが11:10に終わった後は、同じ90分ブロックが11:10–12:40に期待されます。",
        declared: [
          "必要な所要時間、優先度、制約、既存の固定予定。",
          "クライアントが提供する場合のスケジュール期間またはdraftの文脈。",
        ],
        systemDoes: [
          "実行可能な配置入力から、placementとtimeline blockを具体化します。",
          "計画された配置と実行記録を別の事実として保ちます。",
        ],
        humanChooses: [
          "操作が存在する場面で、配置を受け入れるか、検査するか、手動で調整するかを選びます。",
          "生成された結果をすべて確定扱いせず、どのdraftやpreviewを適用するかを選びます。",
        ],
        protectedItems: [
          "固定イベントは空き時間ではなく占有時間です。",
          "図を収めるために可動ブロックの長さを歪めません。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "タイムライン表示は公開カバレッジがあります。",
          "schedule draft APIは契約・クライアントレベルで公開されています。",
          "共通サンプルの可動ブロックはリリースノート草案です。",
        ],
        limitsTitle: "限界",
        limits: [
          "生成draft、適用済みplacement、実行記録は区別して説明する必要があります。",
          "APIが公開するすべての配置操作が、同じ粒度でWeb UIにあるわけではありません。",
        ],
        webStatus: "タイムライン表示と一部のスケジュール連携は実装済みです。より豊富な配置操作は面ごとに異なります。",
        apiStatus: "placement、timeline読取、schedule draftが公開契約です。",
        verification: "タイムライン表示と関連するquick create経路には公開Playwrightカバレッジがあります。",
        imageAlt: "実時間比例のタイムライン上で可動時間と固定時間が区別された図。",
      },
      "execution-lifecycle": {
        navTitle: "実行ライフサイクル",
        question: "予定が現実に直面した時、実際に何が起きたか？",
        title: "実行記録は予定と事実の違いを保持する",
        summary:
          "開始・中断・再開・完了は実行についての事実です。Tastileは元の予定を上書きせず、記録された過去を区別して保持します。",
        sampleCue:
          "デザインレビューは10:00–11:00の予定でしたが、実際には10:20–11:10に実行され、10:35から10:45まで中断しました。",
        declared: [
          "計画されたブロックと、実行しようとしている仕事。",
          "ユーザーが選んだ時の、クライアント固有の実行操作。",
        ],
        systemDoes: [
          "ライフサイクルイベントを予定の上書きではなく事実として記録します。",
          "計画時刻と実績時刻の差を、後の再評価に使える形にします。",
        ],
        humanChooses: [
          "操作が公開されている場面で、いつ開始・完了するかを選びます。",
          "中断や再開を提供するクライアントでは、中断への対処を選びます。",
        ],
        protectedItems: [
          "元の予定と実際の実行は別の事実です。",
          "中断時間は装飾的なバッジではなく、記録の中の実時間です。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "開始と完了の経路はWeb向けフローでカバーされています。",
          "中断と再開はAPIライフサイクルにありますが、Web UIのカバレッジは狭いままです。",
          "共通サンプルの実行例はデザインレビューの遅れです。",
        ],
        limitsTitle: "限界",
        limits: [
          "中断・再開が契約にあることを、完全なWeb UI操作性の証拠として示してはいけません。",
          "時間比例を無視した状態図では、サンプルの時間的な意味を説明できません。",
        ],
        webStatus: "一部の実行経路は実装・検証済みです。中断・再開は既知の狭い境界です。",
        apiStatus: "開始、中断、再開、完了のコマンドが公開契約です。",
        verification: "実行カバレッジは公開され、known-gap specが中断・再開のWeb UI境界を示します。",
        imageAlt: "予定・実績・中断時間を区別した実時間比例の実行タイムライン。",
      },
      replanning: {
        navTitle: "再配置",
        question: "ずれた後に何を動かし、何を守るか？",
        title: "再配置は過去を書き換えず、将来の可動な配置だけを見直す",
        summary:
          "現実がずれた時、Tastileは将来の自動管理配置をpreviewまたはapplyできます。固定時間、実行記録、保護された配置判断は黙って書き換えません。",
        sampleCue:
          "デザインレビューが11:10に終わった後、リリースノート草案は11:00–12:30から11:10–12:40へ移ります。顧客との通話は13:00–14:00に固定されたままです。",
        declared: [
          "再評価の対象にできるsourceまたはplacement。",
          "操作が存在する場面での、previewまたはapplyの判断。",
        ],
        systemDoes: [
          "現在の制約と記録された現実に照らして、将来の自動管理配置を再評価します。",
          "保護された配置を黙って書き換える対象から外します。",
        ],
        humanChooses: [
          "変更を適用する前にpreviewを確認するかを選びます。",
          "クライアントが対応する場合、手動変更を権威ある判断として残すかを選びます。",
        ],
        protectedItems: [
          "固定予定、実行中の作業、切り離された配置、手動変更は黙って書き換えません。",
          "再配置が変えるのは将来の配置であり、過去の実行記録ではありません。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "reflowとdry-run previewは公開APIです。",
          "Webクライアントにはreflow clientがありますが、操作性は契約の存在とは別に確認します。",
          "共通サンプルでは可動なリリースノートだけが移ります。",
        ],
        limitsTitle: "限界",
        limits: [
          "再配置は将来の衝突がすべて消える約束ではなく、境界のある再評価です。",
          "previewとapplyは別の操作であり、説明で一つに混ぜません。",
        ],
        webStatus: "reflow client codeと関連する配置挙動の根拠があります。ユーザー向け操作境界は個別に明示します。",
        apiStatus: "reflowとdry-run previewが公開契約です。",
        verification: "placement priority coverageと公開クライアントコードが、境界ある挙動の根拠です。",
        imageAlt: "固定時間を保ったまま可動な仕事だけが移る、実時間比例の前後比較。",
      },
      "api-clients": {
        navTitle: "APIとクライアント",
        question: "別のクライアントは推測なしに同じ契約を確かめられるか？",
        title: "APIはスケジューリングモデルを公開契約として示す",
        summary:
          "TastileのAPIと生成型は、同じコマンドとread modelをクライアントが検査できるようにします。ただし契約の存在は、サービス提供可否の証明ではありません。",
        sampleCue:
          "同じリリースノート、固定通話、繰り返し元定義、実行記録、再配置例を、公開契約とクライアントコードの根拠からたどれます。",
        declared: [
          "クライアント統合の目的と、必要な契約面。",
          "静的な公開ドキュメントの外にある、環境ごとの接続・認証条件。",
        ],
        systemDoes: [
          "OpenAPI契約と生成型をリポジトリで公開します。",
          "コマンド面、read model、sync read、クライアント実装の根拠を分けます。",
        ],
        humanChooses: [
          "目的の操作にどのクライアント面が適切かを選びます。",
          "現在のサービスと登録条件が実際に利用を許すかを確認します。",
        ],
        protectedItems: [
          "APIスキーマの存在はサービス提供可否ではありません。",
          "クライアント接続、検証、製品提供可否は別の事実のままです。",
        ],
        operationsTitle: "現在の操作と例",
        operations: [
          "OpenAPIドキュメントと生成型は公開リポジトリの成果物です。",
          "read endpointとsync endpointは契約面として確認できます。",
          "ドキュメントは公開ソースファイルと公開E2Eカバレッジへ直接リンクします。",
        ],
        limitsTitle: "限界",
        limits: [
          "静的ドキュメントは現在の本番稼働やアカウント利用可否を証明できません。",
          "生成型は実装根拠であって、ホストされたサービスを使う権限ではありません。",
        ],
        webStatus: "Webリポジトリには公開契約面に対応する生成型とクライアント実装があります。",
        apiStatus: "OpenAPI、sync、read modelのルートが公開契約です。",
        verification: "公開された生成型とread APIカバレッジがリポジトリ上の根拠としてリンクされています。",
        imageAlt: "公開APIの契約とクライアント根拠の対応図。",
      },
    },
  },
};

export function getProductDocsCopy(locale: ProductDocsLocale): ProductDocsCopy {
  return locale === "ja" ? productDocsCopy.ja : productDocsCopy.en;
}
