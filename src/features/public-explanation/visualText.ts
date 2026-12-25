export type PublicExplanationLocale = "en" | "ja";

export const conceptVisualCopy: Record<
  PublicExplanationLocale,
  {
    aria: string;
    requirements: string;
    core: string;
    output: string;
    report: string;
    reportDetail: string;
    reportCompact: string;
    language: string;
    languageDetail: string;
    languageCompact: string;
    bank: string;
    bankDetail: string;
    bankCompact: string;
    protectedTime: string;
    protectedDetail: string;
    protectedCompact: string;
    generate: string;
    place: string;
    explain: string;
    weekdayWindow: string;
    wed: string;
    thu: string;
    fri: string;
    tue: string;
    recurringNote: string;
    saturday: string;
    fixed: string;
    free: string;
    requirement: string;
    missing: string;
    admissible: string;
    judgment: string;
  }
> = {
  en: {
    aria: "Life requirements are resolved by Core into time structure, including a visible capacity conflict.",
    requirements: "Life requirements",
    core: "Core",
    output: "Resolved time structure",
    report: "Report",
    reportDetail: "240m total · 45–90m · due Fri",
    reportCompact: "240m · due Fri",
    language: "Language review",
    languageDetail: "30m · Tue / Thu 07:10",
    languageCompact: "Tue / Thu 07:10",
    bank: "Bank / admin",
    bankDetail: "45m · before Sat 12:00",
    bankCompact: "45m · Sat 12:00",
    protectedTime: "Protected time",
    protectedDetail: "work · commute · sleep",
    protectedCompact: "work · commute · sleep",
    generate: "generate",
    place: "place",
    explain: "explain conflict",
    weekdayWindow: "weekday evening window · 19:00–22:00",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    tue: "Tue",
    recurringNote: "same source, repeated occurrences",
    saturday: "Sat 09:00–12:00",
    fixed: "fixed 150",
    free: "30 open",
    requirement: "need 45",
    missing: "missing 15",
    admissible: "One admissible placement example — not a measured solver result.",
    judgment: "the conflict remains visible for a human decision",
  },
  ja: {
    aria: "生活上の要求がCoreによって時間構造へ解決され、容量不足も明示される関係図。",
    requirements: "生活上の要求",
    core: "Core",
    output: "解決された時間構造",
    report: "レポート",
    reportDetail: "合計240分・1回45〜90分・金曜期限",
    reportCompact: "計240分・金曜期限",
    language: "語学レビュー",
    languageDetail: "30分・火/木 07:10",
    languageCompact: "火 / 木 07:10",
    bank: "銀行・行政の用事",
    bankDetail: "45分・土曜12:00まで",
    bankCompact: "45分・土曜12時",
    protectedTime: "保護される時間",
    protectedDetail: "勤務・通勤・睡眠",
    protectedCompact: "勤務・通勤・睡眠",
    generate: "発生",
    place: "配置",
    explain: "競合を説明",
    weekdayWindow: "平日夜の利用可能時間 · 19:00–22:00",
    wed: "水",
    thu: "木",
    fri: "金",
    tue: "火",
    recurringNote: "同じ宣言から繰り返し発生",
    saturday: "土 09:00–12:00",
    fixed: "固定 150",
    free: "空き 30",
    requirement: "必要 45",
    missing: "15分不足",
    admissible: "条件を満たす配置例の一つ。実測された解決結果ではありません。",
    judgment: "収まらない事実を隠さず、人の判断へ返します",
  },
};

export const executionVisualCopy: Record<
  PublicExplanationLocale,
  {
    aria: string;
    planned: string;
    observed: string;
    future: string;
    active: string;
    pause: string;
    unmet: string;
    elapsed: string;
    plannedNote: string;
    observedNote: string;
    futureNote: string;
    decision: string;
    decisionCompact: string;
    futureNoteCompact: string;
    synthetic: string;
  }
> = {
  en: {
    aria: "A planned ninety minute execution is compared with observed active time, pause, unmet requirement, and a possible future recomposition.",
    planned: "planned 90",
    observed: "observed execution",
    future: "possible future composition",
    active: "active",
    pause: "pause",
    unmet: "unmet 20",
    elapsed: "80m elapsed · 70m active",
    plannedNote: "The original placement\nremains readable as a plan.",
    observedNote: "Start, pause, resume,\nand finish are facts.\nThey do not rewrite the plan.",
    futureNote: "A future 60 + 10 + 50 composition is one specification-shaped example, not automatic carryover.",
    decision: "continue · defer · change conditions",
    decisionCompact: "human decision",
    futureNoteCompact: "Specification-shaped example — not automatic carryover.",
    synthetic: "synthetic fixture",
  },
  ja: {
    aria: "90分の計画に対して、実測された活動時間・中断・未充足・将来の再構成例を比較する図。",
    planned: "計画 90",
    observed: "実行の事実",
    future: "将来の再構成例",
    active: "活動",
    pause: "中断",
    unmet: "未充足 20",
    elapsed: "経過80分・活動70分",
    plannedNote: "元の配置は計画として\n確認できます。",
    observedNote: "開始・中断・再開・完了は\n事実として残ります。\n計画を黙って書き換えません。",
    futureNote: "60 + 10 + 50 の将来構成は仕様例の一つであり、自動繰越しの証明ではありません。",
    decision: "続ける・延期する・条件を変える",
    decisionCompact: "人の判断",
    futureNoteCompact: "仕様例の一つであり、自動繰越しではありません。",
    synthetic: "合成した公開例",
  },
};

export const capabilityVisualCopy = {
  en: {
    requirements: {
      aria: "Different constraints compose one declarable life requirement instead of becoming separate calendar events.",
      inputs: "declared constraints",
      total: "total 240m",
      segment: "45–90m segments",
      window: "weekday evenings",
      deadline: "due Fri 23:59",
      priority: "high priority",
      fixed: "protected commitments",
      activity: "course report",
      composed: "one declarable requirement",
      output: "a constrained time need",
      note: "Constraints compose the object Core resolves; they are not separate calendar events.",
      shortNote: "Constraints compose one requirement.",
    },
    recurring: {
      aria: "One recurring declaration expands into dated occurrences inside a period, and occurrences remain distinct from placements.",
      source: "one declaration",
      rule: "Tue / Thu 07:10 · 30m",
      tue: "Tue",
      thu: "Thu",
      period: "during the school term",
      generated: "generated occurrences",
      placements: "placements",
      skipped: "outside the period",
      occurrence: "occurrence",
      placed: "placed",
      note: "Generation answers when something occurs. Placement decides where it may use time.",
      shortNote: "Occurrence and placement are different.",
    },
    placement: {
      aria: "Several requirements and one fixed commitment compete for the same evening capacity, leaving one requirement visibly unplaced.",
      resource: "one evening capacity",
      fixed: "fixed call 19:30–20:00",
      open: "open",
      open90: "90m open",
      meal: "meal prep 60 · high",
      laundry: "laundry 45 · high",
      clean: "deep clean 105 · low",
      output: "arrangement example",
      unplaced: "deep clean 105 not placed",
      reason: "the openings are separated",
      fragments: "90m + 15m fragments",
      continuous: "needs continuous 105m",
      note: "One specification-shaped arrangement — not a unique or measured solver result.",
      shortNote: "Specification-shaped example — not measured output.",
      reasonCompact: "90m + 15m fragments",
    },
    execution: {
      aria: "Observed execution facts are separated from the completion rule that derives active time and unmet requirement.",
      plan: "planned 90",
      facts: "observed facts",
      pause: "pause",
      active23: "active 23",
      active47: "active 47",
      rule: "completion rule",
      required: "required 90 active",
      counted: "counted 23 + 47 = 70",
      unmet: "unmet 20",
      derived: "derived result",
      note: "Facts stay facts; completion is derived from the rule frozen at execution start.",
      shortNote: "Facts and derived results stay distinct.",
    },
    replanning: {
      aria: "A change affects only future placements while protected execution history remains unchanged and unresolved capacity returns to a person.",
      before: "before the change",
      after: "after re-evaluation",
      change: "new fixed commitment",
      protected: "finished facts stay read-only",
      finished: "finished",
      futureBlock: "future",
      newBlock: "new",
      future: "only future candidates change",
      conflict: "capacity conflict",
      decision: "defer · shrink · change conditions",
      note: "The example does not claim automatic carryover; it shows the boundary of re-evaluation.",
      shortNote: "Not automatic carryover.",
    },
    backend: {
      aria: "Core transforms declarations, facts, and changes into authoritative effective state and read models consumed by interchangeable clients.",
      declarations: "declarations",
      facts: "execution facts",
      changes: "changes",
      materialize: "materialize",
      resolve: "resolve",
      derive: "derive",
      effective: "effective state",
      readModel: "read models",
      sync: "reads · sync · API",
      commandInput: "client commands · declare / execute / change",
      clients: "web · native · API consumers",
      effectiveDetail: "authoritative current state",
      readModelDetail: "projected for reading",
      note: "Clients consume Core-derived truth instead of recomputing Effective locally.",
      shortNote: "Clients do not recompute Effective.",
    },
    overview: {
      aria: "A continuous product-system landscape connecting declaration, generation, resolution, execution, adjustment, backend, and human judgment.",
      declare: "declare",
      declareDetail: "requirements + constraints",
      generate: "generate",
      generateDetail: "one source → occurrences",
      resolve: "resolve",
      resolveDetail: "placed and unplaced",
      execute: "execute",
      executeDetail: "observed facts",
      adjust: "adjust",
      adjustDetail: "future candidates only",
      backend: "Core keeps one authoritative state",
      human: "human judgment",
      note: "A compact system view; each capability page expands one part.",
    },
  },
  ja: {
    requirements: {
      aria: "異なる制約が一つの宣言可能な生活要求へ合成され、個別のカレンダー予定へ分かれない関係図。",
      inputs: "宣言される制約",
      total: "合計240分",
      segment: "1回45〜90分",
      window: "平日夜の時間帯",
      deadline: "金曜23:59まで",
      priority: "高い優先度",
      fixed: "保護される予定",
      activity: "レポート",
      composed: "一つの宣言可能な要求",
      output: "条件付きの時間要求",
      note: "制約は別々の予定ではなく、Coreが解決する一つの要求を構成します。",
      shortNote: "制約は一つの要求へ合成されます。",
    },
    recurring: {
      aria: "一つの反復宣言が期間内の日付を持つ発生へ展開され、発生と配置が別であることを示す図。",
      source: "一つの宣言",
      rule: "火 / 木 07:10 · 30分",
      tue: "火",
      thu: "木",
      period: "学期の期間内",
      generated: "生成された発生",
      placements: "配置",
      skipped: "期間外",
      occurrence: "発生",
      placed: "配置済み",
      note: "生成はいつ発生するかを決め、配置はどの時間資源を使うかを決めます。",
      shortNote: "発生と配置は別の仕事です。",
    },
    placement: {
      aria: "複数の要求と固定予定が同じ夜の容量を使い、一つの要求が置けない理由まで示す図。",
      resource: "一つの夜の容量",
      fixed: "固定の通話 19:30–20:00",
      open: "空き",
      open90: "90分の空き",
      meal: "夕食準備 60分 · 高",
      laundry: "洗濯 45分 · 高",
      clean: "大掃除 105分 · 低",
      output: "配置例",
      unplaced: "大掃除105分は未配置",
      reason: "90+15は連続していない",
      fragments: "90分 + 15分の断片",
      continuous: "連続105分が必要",
      note: "仕様に沿った配置例の一つであり、唯一解や実測された解決結果ではありません。",
      shortNote: "仕様例であり、実測結果ではありません。",
      reasonCompact: "90分 + 15分の断片",
    },
    execution: {
      aria: "実行の事実と、実働量・未充足を導く完了評価ルールの分離を示す図。",
      plan: "計画 90",
      facts: "観測された事実",
      pause: "中断",
      active23: "活動 23",
      active47: "活動 47",
      rule: "完了評価ルール",
      required: "必要な活動 90",
      counted: "計上 23 + 47 = 70",
      unmet: "未充足 20",
      derived: "導出された結果",
      note: "事実は事実のまま残し、完了評価は実行開始時に固定されたルールから導きます。",
      shortNote: "事実と導出結果は分かれます。",
    },
    replanning: {
      aria: "変更が未来の配置だけへ作用し、終了した実行履歴を保ったまま、容量不足を人の判断へ返す図。",
      before: "変更前",
      after: "再評価後",
      change: "新しい固定予定",
      protected: "終了した事実は読み取り専用",
      finished: "終了済み",
      futureBlock: "未来",
      newBlock: "新規",
      future: "未来の候補だけが変わる",
      conflict: "容量競合",
      decision: "延期する・短くする・条件を変える",
      note: "自動繰越しを主張する図ではなく、再評価の境界を示す例です。",
      shortNote: "自動繰越しではありません。",
    },
    backend: {
      aria: "Coreが宣言・事実・変更から権威あるEffectiveとread modelを導き、交換可能なクライアントへ供給する図。",
      declarations: "宣言",
      facts: "実行の事実",
      changes: "変更",
      materialize: "発生を生成",
      resolve: "配置を解決",
      derive: "状態を導出",
      effective: "Effective state",
      readModel: "read models",
      sync: "read · sync · API",
      commandInput: "client command · 宣言 / 実行 / 変更",
      clients: "web · native · API利用側",
      effectiveDetail: "権威ある現在状態",
      readModelDetail: "読み取り用に投影",
      note: "クライアントはEffectiveを再計算せず、Coreが導いた正本を使います。",
      shortNote: "クライアントはEffectiveを再計算しません。",
    },
    overview: {
      aria: "宣言・生成・解決・実行・調整・Backend・人の判断を一連の製品構造として結ぶ概要図。",
      declare: "宣言",
      declareDetail: "要求と条件",
      generate: "生成",
      generateDetail: "一つの宣言から発生",
      resolve: "解決",
      resolveDetail: "配置と未配置",
      execute: "実行",
      executeDetail: "観測された事実",
      adjust: "調整",
      adjustDetail: "未来の候補だけ",
      backend: "Coreが一つの正本を保持",
      human: "人の判断",
      note: "全体を縮約した図です。各能力ページが一部を拡張します。",
    },
  },
} as const;
