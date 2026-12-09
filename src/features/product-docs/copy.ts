import type { FeatureId, ProductDocsLocale } from "./model";

export type FeatureCopy = {
  navTitle: string;
  title: string;
  summary: string;
  inputTitle: string;
  inputs: string[];
  resultTitle: string;
  result: string;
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
    differenceTitle: string;
    difference: string;
    flowTitle: string;
    flowSteps: string[];
    featureIndexTitle: string;
    sampleCta: string;
    availabilityCta: string;
    apiCta: string;
    evidenceNote: string;
  };
  sample: {
    title: string;
    lead: string;
    inputTitle: string;
    inputs: string[];
    interpretationTitle: string;
    interpretation: string[];
    resultTitle: string;
    result: string[];
    boundaryTitle: string;
    boundary: string;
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
  };
  features: Record<FeatureId, FeatureCopy>;
};

export const productDocsCopy: Record<ProductDocsLocale, ProductDocsCopy> = {
  en: {
    metadata: {
      title: "Tastile product documentation",
      description: "What Tastile accepts, schedules, executes, and re-places — with current client and availability boundaries.",
    },
    nav: {
      docs: "Docs",
      sample: "Sample",
      availability: "Availability",
      apiReference: "API reference",
    },
    index: {
      eyebrow: "Product documentation",
      title: "Declare work once. Let time placement stay inspectable.",
      lead:
        "Tastile is not just a ToDo list or a calendar. It stores work as executable scheduling input, materializes placements, tracks execution, and can re-place future occurrences when reality diverges.",
      differenceTitle: "How it differs",
      difference:
        "A ToDo list records intent. A calendar records fixed time. Tastile connects the two: duration, recurrence, constraints, priority, execution state, and reflow history remain linked instead of being copied by hand.",
      flowTitle: "The supported mental model",
      flowSteps: [
        "Declare the task and time constraints.",
        "Generate occurrences for one-time or recurring sources.",
        "Place executable time blocks on the timeline.",
        "Start, pause, resume, or finish execution where the client exposes it.",
        "Preview or apply reflow when planned and actual time diverge.",
      ],
      featureIndexTitle: "Public feature pages",
      sampleCta: "Read the end-to-end sample",
      availabilityCta: "Check implementation and availability",
      apiCta: "Open the API reference",
      evidenceNote:
        "Each page separates the meaning of the API contract from the current Web client surface. A feature is not described as operable merely because the schema contains it.",
    },
    sample: {
      title: "One concrete scheduling sample",
      lead:
        "This sample is a specification model used consistently across the public diagrams. It is not presented as a captured production account or as a measured execution result.",
      inputTitle: "Input",
      inputs: [
        "Release note draft: 90 minutes, due Friday at 17:00.",
        "Customer call: fixed at 13:00–14:00.",
        "Review practice: recurring on Tuesday and Thursday at 07:00 for 30 minutes.",
        "Design review: planned for 10:00–11:00, but actually ran 10:20–11:10.",
      ],
      interpretationTitle: "What Tastile keeps linked",
      interpretation: [
        "The deadline task remains connected to its required duration and placement candidates.",
        "The fixed event occupies time that flexible work cannot silently reuse.",
        "The recurring source generates repeated occurrences without duplicating the task definition.",
        "The slipped execution becomes evidence for re-evaluating future placements rather than overwriting history.",
      ],
      resultTitle: "Expected behavior in the model",
      result: [
        "Before the slip, the deadline work can occupy open morning time around the fixed call.",
        "After the slip, future auto-managed placements can be re-evaluated through reflow.",
        "Detached, executing, or manually overridden placements are protected rather than rewritten silently.",
      ],
      boundaryTitle: "Verification boundary",
      boundary:
        "The diagram explains the contract-level behavior. Web UI coverage currently proves narrower paths such as creation, display, start, and selected recurring flows; advanced condition editing and pause/resume are not presented as generally operable Web UI.",
      diagramCaption: "Specification model: one sample across input, placement, execution, and reflow.",
    },
    availability: {
      title: "Implementation and availability",
      lead:
        "Implementation status, client connection, verification evidence, and product availability are separate facts. This page is the public boundary for what can be claimed today.",
      matrixTitle: "Feature status matrix",
      columns: {
        feature: "Feature",
        meaning: "Meaning",
        web: "Web client",
        api: "API / client",
        evidence: "Evidence",
      },
      publicTitle: "Current public provision boundary",
      publicItems: [
        "These product documents are public static content and do not require sign-in, Core API availability, or a database connection.",
        "The authenticated Web application remains a separate surface. Its routes and data are not removed or replaced by the public site.",
        "Sign-up can be constrained by invitation or capacity policy. These docs do not claim unrestricted general availability.",
        "The downloadable native clients are shown only through their current distribution channels; unavailable stores are marked as unavailable rather than linked as live downloads.",
        "Paid checkout is not promised by these documents. Existing billing and legal pages remain available for the surfaces that already use them.",
      ],
      maintenanceTitle: "Maintenance responsibility",
      maintenanceBody:
        "The product-docs owner must update these pages whenever the OpenAPI contract, Web client wiring, distribution channel, sign-up policy, or verification boundary changes. Unverified paths stay marked as boundaries instead of being promoted by documentation alone.",
      maintenanceLink: "Read the maintenance policy",
    },
    common: {
      webClient: "Web client",
      apiClient: "API / client",
      evidence: "Evidence",
      backToDocs: "Back to product docs",
      specificationModel: "Specification model",
      verifiedPath: "Verified path",
      boundary: "Boundary",
      readFeature: "Read feature",
    },
    features: {
      "task-constraints": {
        navTitle: "Tasks and constraints",
        title: "Declare tasks with time constraints",
        summary:
          "A task can carry more than a title: duration, temporal boundaries, priority, splitting rules, and scheduling conditions become input to placement.",
        inputTitle: "Concrete input",
        inputs: [
          "Title and optional description, color, icon, and external identity.",
          "Required duration such as 90 minutes.",
          "Temporal values such as release, due, fixed start, or fixed end where the contract supports them.",
          "Split policy, priority, occurrence window, and active conditions for source-based scheduling.",
        ],
        resultTitle: "Result",
        result:
          "The system stores a schedulable definition rather than a plain checklist row. Later occurrence generation, placement, execution, and reflow can refer to the same source instead of re-entering intent.",
        operationsTitle: "Operations and examples",
        operations: [
          "Web quick create can submit basic task and recurring input.",
          "API clients can create tiles or source tiles through command endpoints.",
          "The sample deadline task is “Release note draft”, 90 minutes, due Friday at 17:00.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Not every control visible in an editing experiment is wired to submission.",
          "Advanced condition trees, scope windows, and some split behavior remain API-level or partially verified rather than general Web UI operations.",
        ],
        webStatus: "Basic creation and selected detail editing are implemented; advanced constraint authoring is uneven.",
        apiStatus: "Tile, plan, and source-tile command contracts are public in OpenAPI and typed in the Web client.",
        verification: "Public evidence includes round-trip tests, wire-shape unit tests, and OpenAPI. Schema presence alone is not treated as proof of UI availability.",
        imageAlt: "Diagram of task inputs becoming a schedulable source definition.",
      },
      "recurring-generation": {
        navTitle: "Recurring generation",
        title: "Generate repeated occurrences from one source",
        summary:
          "A recurring source describes the repeating rule once. Tastile materializes occurrences and placements from that source instead of copying the task by hand.",
        inputTitle: "Concrete input",
        inputs: [
          "Cadence such as weekly Tuesday / Thursday at 07:00.",
          "Duration such as 30 minutes.",
          "Start horizon, end horizon, weekday mask, interval, excluded dates, or active conditions where supported.",
          "A split policy when a long requirement may be divided.",
        ],
        resultTitle: "Result",
        result:
          "Occurrences keep their relationship to the source. Updating the source can re-evaluate future occurrences while preserving historical placement identity.",
        operationsTitle: "Operations and examples",
        operations: [
          "Web quick create covers basic weekly recurring creation.",
          "API clients create and read recurring source tiles and generated instances.",
          "The sample recurring source is “Review practice”, Tuesday / Thursday 07:00, 30 minutes.",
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
        title: "Turn constraints into inspectable time blocks",
        summary:
          "Placement connects abstract work to concrete time. Tastile keeps placements readable on a timeline instead of hiding the result inside a black-box recommendation.",
        inputTitle: "Concrete input",
        inputs: [
          "Required duration and priority.",
          "Fixed events that already occupy time.",
          "Generated occurrences from recurring or one-time sources.",
          "Schedule draft operations when a client composes or evaluates placement before publication.",
        ],
        resultTitle: "Result",
        result:
          "A placement appears as an executable time block. The timeline can show what is planned while preserving the link back to its source.",
        operationsTitle: "Operations and examples",
        operations: [
          "The Web dashboard can display created tiles on the timeline.",
          "API clients can read placements and timeline state.",
          "In the sample, the deadline work uses open morning time around the fixed 13:00 customer call.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Placement visibility does not mean every solver or draft operation is exposed as a polished Web control.",
          "The exact placement is conditional on current data; documentation examples are models, not guaranteed solver output.",
        ],
        webStatus: "Timeline display and selected schedule composition surfaces are implemented.",
        apiStatus: "Placement, timeline, and schedule-draft contracts are typed and publicly documented.",
        verification: "Public evidence includes timeline display coverage plus typed schedule-draft client tests.",
        imageAlt: "Diagram of constraints becoming placed time blocks on a day timeline.",
      },
      "execution-lifecycle": {
        navTitle: "Execution",
        title: "Start, interrupt, resume, and finish work",
        summary:
          "Execution is a lifecycle rather than a checkbox. Events record what happened, while current state is derived instead of stored as a fragile flag.",
        inputTitle: "Concrete input",
        inputs: [
          "A placed tile ready to start.",
          "A start command with client-observed time.",
          "Pause, resume, or finish commands where the client exposes them.",
          "Completion or interruption evidence used by later reads.",
        ],
        resultTitle: "Result",
        result:
          "The execution record can be read back with its basis, lifecycle transitions, and relationship to the placement that started it.",
        operationsTitle: "Operations and examples",
        operations: [
          "The Web UI exposes a supported start path for placed work.",
          "The API exposes pause, resume, finish, execution read, and execution-basis read endpoints.",
          "Completion of a tile is a separate lifecycle operation from simply editing the schedule.",
        ],
        limitsTitle: "Limits",
        limits: [
          "Pause and resume are API capabilities, but the current Web execution panel does not expose the full out-of-order state machine.",
          "Public docs therefore do not present pause/resume as generally operable Web UI even though the contract exists.",
        ],
        webStatus: "Start and selected execution display paths are implemented; full pause/resume UI is a known boundary.",
        apiStatus: "Start, pause, resume, finish, execution read, and basis read are part of the public v1 contract.",
        verification: "Execution coverage exists, and the pause/resume known-gap spec explicitly records the current UI boundary.",
        imageAlt: "State diagram of execution moving through start, pause, resume, and finish.",
      },
      replanning: {
        navTitle: "Replanning",
        title: "Re-place future work when reality diverges",
        summary:
          "When a plan slips, Tastile can re-evaluate affected future placements through reflow while protecting execution, detached, or manually overridden rows.",
        inputTitle: "Concrete input",
        inputs: [
          "A source tile whose future occurrences need re-evaluation.",
          "A target window for reflow.",
          "The expected source revision for optimistic concurrency.",
          "Optional dry-run preview before applying the change.",
        ],
        resultTitle: "Result",
        result:
          "Affected auto-managed future placements can close and be replaced. Historical or protected placements are not silently rewritten.",
        operationsTitle: "Operations and examples",
        operations: [
          "API clients can preview reflow without writing, then apply it against the current revision.",
          "The Web client contains typed reflow helpers, including one revision retry for stale previews.",
          "In the sample, a 20-minute late start and 10-minute overrun are the reason to re-evaluate later placements.",
        ],
        limitsTitle: "Limits",
        limits: [
          "A documented reflow helper is not the same as a complete end-user control surface.",
          "Manual overrides and detached placements intentionally limit what automation may change.",
        ],
        webStatus: "Typed client support exists; broad user-facing reflow control remains narrower than the API capability.",
        apiStatus: "Apply and faithful dry-run reflow endpoints are public and revision-checked.",
        verification: "Public client tests cover endpoint shape, dry-run behavior, and stale-revision retry boundaries.",
        imageAlt: "Before and after diagram of a slipped execution causing future placements to move.",
      },
      "api-clients": {
        navTitle: "API and clients",
        title: "Use the same contract from Web, CLI, and API clients",
        summary:
          "The Web app is a thin client over the v1 API. Public OpenAPI, generated types, sync reads, and the API reference keep integration inspectable.",
        inputTitle: "Concrete input",
        inputs: [
          "Authenticated v1 API requests with the required read or write scope.",
          "Command envelopes with idempotency keys and client-observed time.",
          "Read endpoints for sync snapshots, streams, tiles, placements, and executions.",
          "Generated OpenAPI types for client implementation.",
        ],
        resultTitle: "Result",
        result:
          "Clients can implement the same domain behavior without bypassing the command/event contract or connecting directly to the database.",
        operationsTitle: "Operations and examples",
        operations: [
          "The API reference remains available at /docs/api in the application deployment.",
          "The static product docs explain usage; they do not replace the machine-oriented API reference.",
          "The Web repository contains generated types and narrow client helpers for scheduling, execution, sync, and reflow.",
        ],
        limitsTitle: "Limits",
        limits: [
          "The interactive API reference depends on the application API route and is not part of the static offline docs.",
          "API access requires authentication and scope; these docs do not publish credentials or private endpoints.",
        ],
        webStatus: "The Web app consumes the v1 contract and keeps generated types in the repository.",
        apiStatus: "OpenAPI is the public machine-readable contract; access still depends on the deployed authentication policy.",
        verification: "Generated types, read API tests, and the public OpenAPI repository form the evidence chain.",
        imageAlt: "Diagram of Web, CLI, and API clients sharing the v1 contract.",
      },
    },
  },
  ja: {
    metadata: {
      title: "Tastile プロダクトドキュメント",
      description: "Tastile が受け取る入力、時間配置、実行、再配置と、現在のクライアント・提供境界を説明します。",
    },
    nav: {
      docs: "ドキュメント",
      sample: "サンプル",
      availability: "提供状況",
      apiReference: "APIリファレンス",
    },
    index: {
      eyebrow: "プロダクトドキュメント",
      title: "やることを一度宣言し、時間配置を確認できる状態で保つ。",
      lead:
        "Tastileは単なるToDoリストでもカレンダーでもありません。実行可能なスケジュール入力として作業を保存し、配置を生成し、実行を追跡し、現実とのズレに対して未来の配置を見直せます。",
      differenceTitle: "何が違うのか",
      difference:
        "ToDoリストは意図を記録し、カレンダーは固定された時間を記録します。Tastileは両者をつなぎ、所要時間、繰り返し、条件、優先度、実行状態、再配置の履歴を手作業で写し直すのではなく、関連づけたまま保持します。",
      flowTitle: "理解しておくべき流れ",
      flowSteps: [
        "タスクと時間制約を宣言する。",
        "単発または繰り返しのソースから各回の予定を生成する。",
        "実行可能な時間ブロックをタイムラインへ配置する。",
        "クライアントが対応する範囲で開始・中断・再開・完了する。",
        "予定と実績がずれたら、再配置をプレビューまたは適用する。",
      ],
      featureIndexTitle: "公開機能ページ",
      sampleCta: "一連の流れでサンプルを読む",
      availabilityCta: "実装状況と提供条件を確認する",
      apiCta: "APIリファレンスを開く",
      evidenceNote:
        "各ページではAPI契約の意味と現在のWebクライアントの提供範囲を分けています。スキーマに存在するだけでは、操作可能な機能として扱いません。",
    },
    sample: {
      title: "再現可能なスケジュール例",
      lead:
        "この例は公開図版で共通に使う仕様モデルです。実アカウントの記録や、実測した実行結果として提示するものではありません。",
      inputTitle: "入力",
      inputs: [
        "リリースノート作成: 90分、金曜17時まで。",
        "顧客との打ち合わせ: 13時から14時まで固定。",
        "レビュー練習: 火曜と木曜の7時から30分間、繰り返し。",
        "デザインレビュー: 10時から11時の予定が、実際には10時20分から11時10分までかかった。",
      ],
      interpretationTitle: "Tastileが関連づけるもの",
      interpretation: [
        "締切のある作業は、必要時間と配置候補へつながったまま保持されます。",
        "固定された予定が使う時間を、柔軟な作業が黙って再利用しません。",
        "繰り返しソースはタスク定義を複製せずに、繰り返しの各回を生成します。",
        "ずれた実行は履歴を上書きするのではなく、未来の配置を見直す根拠になります。",
      ],
      resultTitle: "モデル上で期待される挙動",
      result: [
        "ずれる前なら、締切のある作業は固定された打ち合わせの前後にある空き時間を使えます。",
        "ずれた後は、自動管理されている未来の配置をreflowで再評価できます。",
        "切り離された配置、実行中の配置、手動で上書きされた配置は黙って書き換えません。",
      ],
      boundaryTitle: "検証上の境界",
      boundary:
        "図は契約レベルの挙動を説明するものです。Web UIで確認済みの範囲は、作成、表示、開始、一部の繰り返しフローなどに限られます。高度な条件編集や中断・再開は、一般的に操作可能なWeb UIとしては表示しません。",
      diagramCaption: "仕様モデル: 入力、配置、実行、再配置をまたぐ共通サンプル。",
    },
    availability: {
      title: "実装状況と提供条件",
      lead:
        "実装されていること、クライアントへ接続されていること、検証済みであること、実際に提供されていることは別の事実です。このページが公開主張の境界です。",
      matrixTitle: "機能ステータス表",
      columns: {
        feature: "機能",
        meaning: "意味",
        web: "Webクライアント",
        api: "API / クライアント",
        evidence: "根拠",
      },
      publicTitle: "現在の公開・提供境界",
      publicItems: [
        "このプロダクトドキュメントは公開静的コンテンツであり、サインイン、Core API、データベース接続なしで閲覧できます。",
        "認証付きWebアプリケーションは別の提供面として維持します。公開サイトへ置き換えても、既存ルートやデータを削除しません。",
        "サインアップは招待または人数上限のポリシーで制限される場合があります。このドキュメントは無制限の一般提供を宣言しません。",
        "ネイティブクライアントは現在の配布チャネルが有効なものだけを案内し、利用できないストアを提供済みとしてリンクしません。",
        "有料 checkout をこのドキュメントで約束しません。既存の課金ページと法務ページは、現在利用している surface のために維持します。",
      ],
      maintenanceTitle: "維持責務",
      maintenanceBody:
        "OpenAPI契約、Webクライアント配線、配布チャネル、サインアップポリシー、検証境界が変わったら、プロダクトドキュメントの担当者がこのページ群を更新します。未検証の経路は境界として残し、説明文だけで提供済みへ昇格させません。",
      maintenanceLink: "維持ポリシーを読む",
    },
    common: {
      webClient: "Webクライアント",
      apiClient: "API / クライアント",
      evidence: "根拠",
      backToDocs: "プロダクトドキュメントへ戻る",
      specificationModel: "仕様モデル",
      verifiedPath: "検証済み経路",
      boundary: "境界",
      readFeature: "機能を読む",
    },
    features: {
      "task-constraints": {
        navTitle: "タスクと時間制約",
        title: "タスクを時間制約つきで宣言する",
        summary:
          "タスクはタイトルだけではありません。所要時間、時間上の境界、優先度、分割ルール、スケジュール条件を配置への入力として持てます。",
        inputTitle: "具体的な入力",
        inputs: [
          "タイトル、任意の説明、色、アイコン、外部識別子。",
          "90分などの必要時間。",
          "契約が対応する範囲での release、due、固定開始、固定終了。",
          "ソースベースのスケジュールでは、分割ポリシー、優先度、発生範囲、有効条件。",
        ],
        resultTitle: "結果",
        result:
          "チェックリストの一行ではなく、スケジュール可能な定義として保存されます。後続の発生回生成、配置、実行、再配置は、意図を入力し直すのではなく同じソースを参照できます。",
        operationsTitle: "操作と例",
        operations: [
          "Webのクイック作成は、基本的なタスクと繰り返し入力を送信できます。",
          "APIクライアントはコマンドエンドポイントからtileまたはsource tileを作成できます。",
          "サンプルでは「リリースノート作成」を90分、金曜17時までとして宣言します。",
        ],
        limitsTitle: "限界",
        limits: [
          "編集実験に見えるすべての操作が、送信処理へ配線されているとは限りません。",
          "高度な条件ツリー、スコープウィンドウ、一部の分割挙動はAPIレベルまたは部分的な検証にとどまり、一般のWeb UI操作としては扱いません。",
        ],
        webStatus: "基本的な作成と一部の詳細編集は実装済みです。高度な制約編集は機能差があります。",
        apiStatus: "tile、plan、source-tileのコマンド契約はOpenAPIで公開され、Webクライアントでも型付けされています。",
        verification: "公開されているround-tripテスト、wire-shapeの単体テスト、OpenAPIが根拠です。スキーマの存在だけをUI提供の証拠にはしません。",
        imageAlt: "タスク入力がスケジュール可能なソース定義になる図。",
      },
      "recurring-generation": {
        navTitle: "繰り返し生成",
        title: "一つのソースから繰り返しの発生回を生成する",
        summary:
          "繰り返しソースには繰り返しルールを一度だけ書きます。Tastileはタスクを手で複写するのではなく、そのソースから発生回と配置を生成します。",
        inputTitle: "具体的な入力",
        inputs: [
          "火曜と木曜の7時などの繰り返し周期。",
          "30分などの所要時間。",
          "対応する範囲での開始境界、終了境界、曜日マスク、間隔、除外日、有効条件。",
          "長い必要時間を分けてよい場合の分割ポリシー。",
        ],
        resultTitle: "結果",
        result:
          "繰り返しの各回はソースとの関係を保ちます。ソースを更新すれば未来の各回を見直せる一方、過去の配置の同一性は保持されます。",
        operationsTitle: "操作と例",
        operations: [
          "Webのクイック作成は、基本的な週次の繰り返し作成を扱えます。",
          "APIクライアントは繰り返しソースの作成・参照と生成インスタンスの取得ができます。",
          "サンプルでは「レビュー練習」を火曜と木曜の7時から30分とします。",
        ],
        limitsTitle: "限界",
        limits: [
          "高度な繰り返し期間や日より細かい周期は、すべてWeb UIへ公開されているわけではありません。",
          "契約またはclient-wireレベルだけで確認できる挙動を、完成した利用者向け編集画面と混同しないでください。",
        ],
        webStatus: "基本的な週次作成は実装・検証済みです。高度な繰り返し編集は範囲が狭い状態です。",
        apiStatus: "source-tileの作成、詳細読取、更新、cancel、recurring instance readは公開契約です。",
        verification: "週次繰り返しと曜日条件には公開Playwright coverageがあります。複数の高度ケースはknown-gap specがUI不足を記録しています。",
        imageAlt: "一つの繰り返しソースから複数の発生回が生成される図。",
      },
      "time-placement": {
        navTitle: "時間配置",
        title: "制約を確認可能な時間ブロックへ変える",
        summary:
          "配置は抽象的な作業と具体的な時間を結びます。Tastileは結果をブラックボックスの推薦へ隠さず、タイムラインで読める配置として保持します。",
        inputTitle: "具体的な入力",
        inputs: [
          "必要時間と優先度。",
          "すでに時間を占有している固定予定。",
          "繰り返しまたは単発ソースから生成された発生回。",
          "公開前に配置を組み立て・評価するためのschedule draft操作。",
        ],
        resultTitle: "結果",
        result:
          "配置は実行可能な時間ブロックとして現れます。タイムラインで予定を読みながら、元になったソースへのリンクを保てます。",
        operationsTitle: "操作と例",
        operations: [
          "Webダッシュボードは作成したタイルをタイムラインへ表示できます。",
          "APIクライアントは配置とタイムライン状態を読み取れます。",
          "サンプルでは、締切のある作業が13時の固定された打ち合わせを避けて午前の空き時間を使います。",
        ],
        limitsTitle: "限界",
        limits: [
          "配置を表示できることと、すべてのsolverやdraft操作が完成したWeb操作としてあることは別です。",
          "実際の配置は現在データに依存します。ドキュメントの例はモデルであり、solverの出力を保証するものではありません。",
        ],
        webStatus: "タイムライン表示と一部のスケジュール編成機能は実装済みです。",
        apiStatus: "placement、timeline、schedule-draftの契約は型付けされ公開されています。",
        verification: "タイムライン表示coverageと型付きschedule-draft client testが公開根拠です。",
        imageAlt: "制約が一日のタイムライン上の時間ブロックになる図。",
      },
      "execution-lifecycle": {
        navTitle: "実行",
        title: "作業を開始・中断・再開・完了する",
        summary:
          "実行はチェックボックスではなくライフサイクルです。起きたことはイベントとして記録し、現在状態は壊れやすいフラグではなく導出します。",
        inputTitle: "具体的な入力",
        inputs: [
          "開始できる配置済みタイル。",
          "クライアントが観測した時刻を含む開始コマンド。",
          "クライアントが対応する範囲での中断、再開、完了コマンド。",
          "後の読取で使う完了または中断の証拠。",
        ],
        resultTitle: "結果",
        result:
          "実行レコードは、開始時の根拠、状態遷移、開始元の配置との関係と一緒に読み戻せます。",
        operationsTitle: "操作と例",
        operations: [
          "Web UIは配置済みの作業に対して、検証済みの開始経路を持ちます。",
          "APIは中断、再開、完了、実行読取、実行根拠読取を公開しています。",
          "タイルの完了は、スケジュールを編集することとは別のライフサイクル操作です。",
        ],
        limitsTitle: "限界",
        limits: [
          "中断と再開はAPIでは提供されていますが、現在のWeb実行パネルは完全な順序外れの状態遷移を公開していません。",
          "そのため公開ドキュメントでは、契約があっても中断・再開を一般的に操作可能なWeb UIとして表示しません。",
        ],
        webStatus: "開始と一部の実行表示は実装済みです。完全な中断・再開UIは既知の境界です。",
        apiStatus: "start、pause、resume、finish、execution read、basis readは公開v1契約です。",
        verification: "実行coverageがあり、中断・再開のknown-gap specが現在のUI境界を明示しています。",
        imageAlt: "実行が開始、中断、再開、完了へ遷移する状態図。",
      },
      replanning: {
        navTitle: "再配置",
        title: "現実がずれたら未来の作業を配置し直す",
        summary:
          "予定がずれたとき、Tastileはreflowで影響を受ける未来の配置を再評価できます。実行中、切り離し済み、手動上書きされた行は保護されます。",
        inputTitle: "具体的な入力",
        inputs: [
          "未来の発生回を再評価するsource tile。",
          "再配置の対象期間。",
          "楽観的排他のためのsource revision。",
          "適用前に確認する任意のdry-run preview。",
        ],
        resultTitle: "結果",
        result:
          "影響を受ける自動管理の未来配置を閉じ、代わりの配置を作れます。履歴や保護対象の配置を黙って書き換えません。",
        operationsTitle: "操作と例",
        operations: [
          "APIクライアントは書き込みなしでreflowをpreviewし、その後current revisionで適用できます。",
          "Webクライアントには、stale previewを一度だけ最新revisionで再試行する型付きhelperがあります。",
          "サンプルでは、20分遅れて始まり10分超過した実行が、後続配置を見直す理由になります。",
        ],
        limitsTitle: "限界",
        limits: [
          "reflow helperが存在することと、完成した利用者向け操作画面があることは別です。",
          "手動上書きや切り離された配置は、自動化が変更できる範囲を意図的に制限します。",
        ],
        webStatus: "型付きクライアント実装はありますが、広い利用者向けreflow操作はAPIが提供する範囲より狭い状態です。",
        apiStatus: "apply用とfaithful dry-run用のreflow endpointは公開され、revisionチェックがあります。",
        verification: "公開client testがendpoint shape、dry-run、stale-revision retryの境界を確認しています。",
        imageAlt: "ずれた実行を理由に未来の配置が移動するBefore/After図。",
      },
      "api-clients": {
        navTitle: "APIとクライアント",
        title: "Web、CLI、APIクライアントで同じ契約を使う",
        summary:
          "Webアプリはv1 APIのthin clientです。公開OpenAPI、生成型、sync read、APIリファレンスによって、連携を確認可能に保ちます。",
        inputTitle: "具体的な入力",
        inputs: [
          "必要なreadまたはwrite scopeを持つ認証済みv1 APIリクエスト。",
          "idempotency keyとクライアント観測時刻を含むコマンド envelope。",
          "sync snapshot、stream、tile、placement、executionのread endpoint。",
          "クライアント実装のためのOpenAPI生成型。",
        ],
        resultTitle: "結果",
        result:
          "クライアントはcommand/event契約を迂回せず、データベースへ直接接続せずに、同じドメイン挙動を実装できます。",
        operationsTitle: "操作と例",
        operations: [
          "APIリファレンスはアプリケーションデプロイ内の /docs/api に残ります。",
          "静的プロダクトドキュメントは利用者向けの説明であり、機械向けAPIリファレンスを置き換えません。",
          "Webリポジトリには、スケジュール、実行、sync、reflowの生成型と限定的なclient helperがあります。",
        ],
        limitsTitle: "限界",
        limits: [
          "interactive API referenceはアプリケーションのAPI routeへ依存するため、静的オフラインドキュメントには含めません。",
          "API accessには認証とscopeが必要です。認証情報や非公開endpointは公開しません。",
        ],
        webStatus: "Webアプリはv1契約を利用し、生成型をリポジトリへ保持しています。",
        apiStatus: "OpenAPIは公開された機械可読契約です。実際のアクセスはデプロイされた認証ポリシーに従います。",
        verification: "生成型、read API test、公開OpenAPIリポジトリが証拠チェーンです。",
        imageAlt: "Web、CLI、APIクライアントがv1契約を共有する図。",
      },
    },
  },
};

export function getProductDocsCopy(locale: string): ProductDocsCopy {
  return locale === "ja" ? productDocsCopy.ja : productDocsCopy.en;
}
