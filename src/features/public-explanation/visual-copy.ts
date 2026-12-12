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
