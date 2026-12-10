import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { SHARED_SAMPLE } from "../src/features/product-docs/model";

const OUT_DIR = join(import.meta.dir, "..", "public", "assets", "product");
const JP_FONT_BASE64 = readFileSync(join(OUT_DIR, "product-visual-jp-subset.woff2")).toString("base64");
const FONT = "'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', 'Helvetica Neue', Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const DAY_START = minutes("07:00");
const DAY_END = minutes("17:00");

type Locale = "en" | "ja";

type TimeSpan = {
  start: string;
  end: string;
  cls: string;
  label?: string;
  outline?: boolean;
  hatch?: boolean;
};

const TEXT = {
  en: {
    specification: "SPECIFICATION MODEL",
    overviewTitle: "Declared facts + observed reality → executable time",
    overviewSubtitle: "One shared sample on one proportional time scale.",
    declare: "DECLARE",
    observe: "OBSERVE",
    execute: "EXECUTABLE",
    recurring: "repeat source · 30m",
    plannedReview: "planned review",
    movableBefore: "release note · 90m",
    fixedCall: "fixed call",
    actualReview: "actual 10:20–11:10 · pause 10:35–10:45",
    occupiedActual: "actual 10:20–11:10",
    shift: "+10m shift",
    movedBlock: "re-placed · still 90m",
    fixedStays: "fixed time stays fixed",
    deadline: "due 17:00",
    invariant: "What changes: the movable block. What does not: duration, fixed time, deadline, and the recorded past.",
    constraintsDeclaredTitle: "What must be true before work can be placed?",
    constraintsDeclaredSubtitle: "Duration, deadline, fixed time, and recurrence are placement input.",
    duration: "90 minutes — length is part of the work",
    fixedOccupied: "fixed time is occupied, not empty",
    recurrenceInput: "recurrence source · not occupied time",
    deadlineConstraint: "deadline is a boundary to evaluate",
    placementTitle: "How constraints become placement",
    placementSubtitle: "Occupied time shapes the open space; movable work keeps its full duration.",
    constraintsLane: "CONSTRAINTS",
    placementLane: "PLACEMENT",
    openTime: "open time shaped by constraints",
    recurringTitle: "How repetition stays one definition",
    recurringSubtitle: "One source generates repeated occurrences; they are not copied tasks.",
    sourceDefinition: "source definition",
    generatedOccurrences: "generated occurrences",
    weekCategorical: "week view · categorical days",
    executionTitle: "What actually happened?",
    executionSubtitle: "Planned time and execution facts share one proportional time scale.",
    plannedLane: "PLANNED",
    actualLane: "ACTUAL",
    started: "start",
    paused: "pause",
    resumed: "resume",
    finished: "finish",
    pauseInterval: "pause is real time inside the record",
    replanningTitle: "What may move after the slip?",
    replanningSubtitle: "Future movable placement shifts; fixed time and recorded facts stay protected.",
    before: "BEFORE",
    after: "AFTER",
    protected: "protected",
    ogTitle: "Tastile",
    ogClaim: "Declared work becomes executable time — even when reality slips.",
    compactDeclare: "declared",
    compactObserve: "observed",
    compactExecute: "executable",
    compactOverviewTitle: "Facts + reality → executable time",
    compactInvariant: "The movable block shifts; duration, fixed time, deadline, and the past remain.",
  },
  ja: {
    specification: "仕様モデル",
    overviewTitle: "宣言された事実と現実の変化から、実行可能な時間へ",
    overviewSubtitle: "同じサンプルを、同じ実時間比例で示す。",
    declare: "宣言",
    observe: "観測",
    execute: "実行可能",
    recurring: "繰り返し元定義 · 30分",
    plannedReview: "予定のレビュー",
    movableBefore: "リリースノート · 90分",
    fixedCall: "固定の通話",
    actualReview: "実績 10:20–11:10 · 中断 10:35–10:45",
    occupiedActual: "実績 10:20–11:10",
    shift: "+10分の移動",
    movedBlock: "再配置後も90分",
    fixedStays: "固定時間は動かない",
    deadline: "期限 17:00",
    invariant: "変わるのは可動ブロック。変わらないのは所要時間、固定時間、期限、記録された過去。",
    constraintsDeclaredTitle: "配置前に必要な事実は何か",
    constraintsDeclaredSubtitle: "所要時間、期限、固定時間、繰り返しは配置の入力。",
    duration: "90分という長さも仕事の一部",
    fixedOccupied: "固定時間は空きではなく占有",
    recurrenceInput: "繰り返し元。占有ではない",
    deadlineConstraint: "期限は評価する境界",
    placementTitle: "制約はどう配置へ変わるか",
    placementSubtitle: "占有時間が空きの形を作り、可動な仕事は長さを保つ。",
    constraintsLane: "制約",
    placementLane: "配置",
    openTime: "制約によって形作られた空き時間",
    recurringTitle: "繰り返しを一つの定義に保つには",
    recurringSubtitle: "一つの元定義が発生を生成する。複写されたタスクではない。",
    sourceDefinition: "元定義",
    generatedOccurrences: "生成された発生",
    weekCategorical: "週表示 · 日は等間隔のカテゴリ",
    executionTitle: "実際に何が起きたか",
    executionSubtitle: "予定と実行の事実を、同じ実時間比例で示す。",
    plannedLane: "予定",
    actualLane: "実績",
    started: "開始",
    paused: "中断",
    resumed: "再開",
    finished: "完了",
    pauseInterval: "中断は記録の中の実時間",
    replanningTitle: "ずれた後に何を動かせるか",
    replanningSubtitle: "将来の可動な配置は移り、固定時間と記録された事実は守られる。",
    before: "前",
    after: "後",
    protected: "保護",
    ogTitle: "Tastile",
    ogClaim: "宣言した仕事を、現実がずれても実行可能な時間へ。",
    compactDeclare: "宣言",
    compactObserve: "観測",
    compactExecute: "実行可能",
    compactOverviewTitle: "事実と現実から実行可能な時間へ",
    compactInvariant: "可動ブロックは移り、所要時間・固定時間・期限・過去は残る。",
  },
} as const;

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function minutes(value: string): number {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

function xFor(time: string, x: number, width: number, start = DAY_START, end = DAY_END): number {
  return x + ((minutes(time) - start) / (end - start)) * width;
}

function yFor(time: string, y: number, height: number, start = DAY_START, end = DAY_END): number {
  return y + ((minutes(time) - start) / (end - start)) * height;
}

function xSpan(start: string, end: string, x: number, width: number): { x: number; width: number } {
  const sx = xFor(start, x, width);
  return { x: sx, width: Math.max(4, xFor(end, x, width) - sx) };
}

function ySpan(start: string, end: string, y: number, height: number): { y: number; height: number } {
  const sy = yFor(start, y, height);
  return { y: sy, height: Math.max(5, yFor(end, y, height) - sy) };
}

function xSpanRange(start: string, end: string, x: number, width: number, rangeStart: string, rangeEnd: string): { x: number; width: number } {
  const startMinutes = minutes(rangeStart);
  const endMinutes = minutes(rangeEnd);
  const scale = width / (endMinutes - startMinutes);
  const sx = x + (minutes(start) - startMinutes) * scale;
  return { x: sx, width: Math.max(4, (minutes(end) - minutes(start)) * scale) };
}

function hGridRange(x: number, y: number, width: number, height: number, ticks: string[], rangeStart: string, rangeEnd: string): string {
  const parts: string[] = [];
  for (const tick of ticks) {
    const pos = xSpanRange(tick, tick, x, width, rangeStart, rangeEnd).x;
    parts.push(`<line class="grid" x1="${pos}" x2="${pos}" y1="${y}" y2="${y + height}" stroke-width="1.5"/>`);
    parts.push(`<text class="subtle mono" x="${pos}" y="${y - 12}" text-anchor="middle" font-size="17">${tick}</text>`);
    parts.push(`<text class="subtle mono" x="${pos}" y="${y + height + 27}" text-anchor="middle" font-size="17">${tick}</text>`);
  }
  return parts.join("");
}

function hBlockRange(span: TimeSpan, x: number, y: number, width: number, height: number, rangeStart: string, rangeEnd: string): string {
  const pos = xSpanRange(span.start, span.end, x, width, rangeStart, rangeEnd);
  if (span.outline) {
    return `<rect x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" rx="9" fill="${span.hatch ? "url(#hatch-primary)" : "none"}" stroke="${span.cls === "primary" ? "#5e6ad2" : "#6e7581"}" stroke-width="3" stroke-dasharray="${span.hatch ? "0" : "8 7"}"/>`;
  }
  if (span.hatch) {
    return `<rect class="warningSoft" x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`;
  }
  return `<rect class="${span.cls}" x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" rx="9"/>`;
}

function style(locale: Locale): string {
  const jpFontFace = locale === "ja" ? `@font-face{font-family:"Tastile Visual JP";src:url(data:font/woff2;base64,${JP_FONT_BASE64}) format("woff2");font-weight:100 900;font-style:normal}` : "";
  return `<style>${jpFontFace}
text{font-family:${locale === "ja" ? "'Tastile Visual JP', " + FONT : FONT}}.mono{font-family:${MONO}}
.bg{fill:#f7f8f8}.surface{fill:#ffffff}.surface2{fill:#eef1f4}.text{fill:#17181d}.muted{fill:#4f5562}.subtle{fill:#6e7581}.grid{stroke:#d8dde5}.lane{stroke:#e4e8ec}.primary{fill:#5e6ad2}.primarySoft{fill:#e7e9ff}.success{fill:#0f9f7a}.successSoft{fill:#d8f3ec}.warning{fill:#f59e0b}.warningSoft{fill:#fff1d1}text.warningText{fill:#b45309}.fixed{fill:#1f232c}text.onFixed{fill:#ffffff}.danger{stroke:#ef4444;fill:#ef4444}.none{fill:none}
@media (prefers-color-scheme: dark){
text:not([fill]){fill:#f7f8f8}.bg{fill:#08090a}.surface{fill:#111318}.surface2{fill:#20242d}.text{fill:#f7f8f8}.muted{fill:#d0d6e0}.subtle{fill:#8a8f98}.grid{stroke:#303642}.lane{stroke:#272c36}.primary{fill:#8c95ff}.primarySoft{fill:#272c54}.success{fill:#55c786}.successSoft{fill:#153b2e}.warning{fill:#f0a23c}.warningSoft{fill:#3d2d14}text.warningText{fill:#fbbf24}.fixed{fill:#d0d6e0}text.onFixed{fill:#111318}
}
</style>`;
}

function svgOpen(width: number, height: number, title: string, desc: string, locale: Locale): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc><metadata>Generated by scripts/generate-product-assets.mts from src/features/product-docs/model.ts. Specification model; not a production screenshot or measured telemetry.</metadata>${style(locale)}
<defs>
  <pattern id="hatch-primary" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#5e6ad2" stroke-width="2" opacity="0.36"/></pattern>
  <marker id="arrow-primary" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#5e6ad2"/></marker>
</defs>
<rect class="bg" width="${width}" height="${height}"/>`;
}

function specPill(x: number, y: number, text: string): string {
  const width = Math.max(170, text.length * 11 + 30);
  return `<g><rect class="surface2" x="${x}" y="${y}" width="${width}" height="34" rx="17"/><text class="subtle" x="${x + 15}" y="${y + 22}" font-size="15" font-weight="700" letter-spacing="1.2">${esc(text)}</text></g>`;
}

function titleBlock(locale: Locale, title: string, subtitle: string, width: number): string {
  const t = TEXT[locale];
  return `<text x="70" y="88" font-size="${locale === "ja" ? 30 : 31}" font-weight="750" letter-spacing="-0.6">${esc(title)}</text><text class="muted" x="70" y="122" font-size="19">${esc(subtitle)}</text>${specPill(width - 260, 56, t.specification)}`;
}

function hGrid(x: number, y: number, width: number, height: number): string {
  const parts: string[] = [];
  for (const tick of ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]) {
    const tx = xFor(tick, x, width);
    parts.push(`<line class="grid" x1="${tx}" x2="${tx}" y1="${y}" y2="${y + height}" stroke-width="1.5"/>`);
    parts.push(`<text class="subtle mono" x="${tx}" y="${y - 12}" text-anchor="middle" font-size="18">${tick}</text>`);
    parts.push(`<text class="subtle mono" x="${tx}" y="${y + height + 28}" text-anchor="middle" font-size="18">${tick}</text>`);
  }
  return parts.join("");
}

function hBlock(span: TimeSpan, x: number, y: number, width: number, height: number): string {
  const pos = xSpan(span.start, span.end, x, width);
  if (span.outline) {
    return `<rect x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" rx="9" fill="${span.hatch ? "url(#hatch-primary)" : "none"}" stroke="${span.cls === "primary" ? "#5e6ad2" : "#6e7581"}" stroke-width="3" stroke-dasharray="${span.hatch ? "0" : "8 7"}"/>`;
  }
  if (span.hatch && span.cls === "warning") {
    return `<rect class="warningSoft" x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`;
  }
  return `<rect class="${span.cls}" x="${pos.x}" y="${y}" width="${pos.width}" height="${height}" rx="9"/>`;
}

function vBlock(span: TimeSpan, x: number, y: number, width: number, height: number): string {
  const pos = ySpan(span.start, span.end, y, height);
  if (span.outline) {
    return `<rect x="${x}" y="${pos.y}" width="${width}" height="${pos.height}" rx="9" fill="${span.hatch ? "url(#hatch-primary)" : "none"}" stroke="${span.cls === "primary" ? "#5e6ad2" : "#6e7581"}" stroke-width="3" stroke-dasharray="${span.hatch ? "0" : "8 7"}"/>`;
  }
  return `<rect class="${span.cls}" x="${x}" y="${pos.y}" width="${width}" height="${pos.height}" rx="9"/>`;
}

function deadlineH(x: number, y: number, width: number, height: number, label: string): string {
  const tx = xFor("17:00", x, width);
  return `<line x1="${tx}" x2="${tx}" y1="${y}" y2="${y + height}" stroke="#ef4444" stroke-width="3" stroke-dasharray="8 8"/><text x="${tx - 10}" y="${y + height - 12}" text-anchor="end" font-size="17" fill="#ef4444">${esc(label)}</text>`;
}

function deadlineV(x: number, y: number, width: number, height: number, label: string): string {
  const ty = yFor("17:00", y, height);
  return `<line x1="${x}" x2="${x + width}" y1="${ty}" y2="${ty}" stroke="#ef4444" stroke-width="3" stroke-dasharray="8 8"/><text x="${x + width - 8}" y="${ty - 10}" text-anchor="end" font-size="16" fill="#ef4444">${esc(label)}</text>`;
}

function laneLabel(text: string, x: number, y: number): string {
  return `<text class="subtle" x="${x}" y="${y}" font-size="17" font-weight="700" letter-spacing="2.6">${esc(text)}</text>`;
}

function sampleBlocks(kind: "declared" | "observed" | "executable"): TimeSpan[] {
  if (kind === "declared") {
    return [
      { start: "07:00", end: "07:30", cls: "success" },
      { start: "10:00", end: "11:00", cls: "subtle", outline: true },
      { start: "11:00", end: "12:30", cls: "primary", outline: true, hatch: true },
      { start: "13:00", end: "14:00", cls: "fixed" },
    ];
  }
  if (kind === "observed") {
    return [
      { start: "10:20", end: "10:35", cls: "warning" },
      { start: "10:35", end: "10:45", cls: "warning", hatch: true },
      { start: "10:45", end: "11:10", cls: "warning" },
    ];
  }
  return [
    { start: "11:00", end: "12:30", cls: "primary", outline: true },
    { start: "11:10", end: "12:40", cls: "primary" },
    { start: "13:00", end: "14:00", cls: "fixed" },
  ];
}

function hSampleLane(kind: "declared" | "observed" | "executable", x: number, y: number, width: number): string {
  return sampleBlocks(kind)
    .map((span) => {
      if (kind === "observed" && span.hatch) {
        const pos = xSpan(span.start, span.end, x, width);
        return `<rect class="warningSoft" x="${pos.x}" y="${y}" width="${pos.width}" height="52" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`;
      }
      return hBlock(span, x, y, width, 52);
    })
    .join("");
}

function vSampleLane(kind: "declared" | "observed" | "executable", x: number, y: number, width: number, height: number): string {
  return sampleBlocks(kind)
    .map((span) => {
      if (kind === "observed" && span.hatch) {
        const pos = ySpan(span.start, span.end, y, height);
        return `<rect class="warningSoft" x="${x}" y="${pos.y}" width="${width}" height="${pos.height}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`;
      }
      return vBlock(span, x, y, width, height);
    })
    .join("");
}

function overviewDesktop(locale: Locale): string {
  const t = TEXT[locale];
  const width = 1600;
  const height = 900;
  const x = 250;
  const w = 1210;
  const lanes = [
    { label: t.declare, y: 205 },
    { label: t.observe, y: 420 },
    { label: t.execute, y: 635 },
  ];
  const parts = [svgOpen(width, height, t.overviewTitle, t.overviewSubtitle, locale), titleBlock(locale, t.overviewTitle, t.overviewSubtitle, width)];
  parts.push(`<rect class="surface" x="42" y="145" width="1516" height="665" rx="30"/>`);
  parts.push(hGrid(x, 190, w, 570));
  for (const lane of lanes) {
    parts.push(`<line class="lane" x1="70" x2="1530" y1="${lane.y + 82}" y2="${lane.y + 82}" stroke-width="1"/>`);
    parts.push(laneLabel(lane.label, 82, lane.y + 38));
  }
  parts.push(hSampleLane("declared", x, lanes[0].y, w));
  parts.push(hSampleLane("observed", x, lanes[1].y, w));
  parts.push(hSampleLane("executable", x, lanes[2].y, w));
  parts.push(deadlineH(x, 190, w, 570, t.deadline));

  const labels = [
    { x: xFor("07:00", x, w) + 55, y: lanes[0].y - 14, text: t.recurring, anchor: "start", color: "#0f9f7a" },
    { x: xFor("10:00", x, w), y: lanes[0].y - 14, text: t.plannedReview, anchor: "start", color: "#6e7581" },
    { x: xFor("11:00", x, w) + 10, y: lanes[0].y + 34, text: t.movableBefore, anchor: "start", color: "#5e6ad2" },
    { x: xFor("13:00", x, w), y: lanes[0].y - 14, text: t.fixedCall, anchor: "start", color: "#4f5562" },
    { x: xFor("10:20", x, w), y: lanes[1].y - 14, text: t.actualReview, anchor: "start", color: "#b45309" },
    { x: xFor("11:10", x, w) + 10, y: lanes[2].y + 34, text: t.movedBlock, anchor: "start", color: "#5e6ad2" },
    { x: xFor("13:00", x, w), y: lanes[2].y - 14, text: t.fixedStays, anchor: "start", color: "#4f5562" },
  ];
  for (const item of labels) {
    parts.push(`<text x="${item.x}" y="${item.y}" text-anchor="${item.anchor}" font-size="18" fill="${item.color}">${esc(item.text)}</text>`);
  }
  const shiftX = xFor("11:10", x, w);
  const beforeX = xFor("11:00", x, w);
  parts.push(`<line x1="${shiftX}" x2="${shiftX}" y1="${lanes[1].y + 52}" y2="${lanes[2].y}" stroke="#5e6ad2" stroke-width="2.5" stroke-dasharray="5 7" opacity="0.65"/>`);
  parts.push(`<line x1="${beforeX}" x2="${shiftX}" y1="${lanes[2].y - 15}" y2="${lanes[2].y - 15}" stroke="#5e6ad2" stroke-width="3"/><line x1="${beforeX}" x2="${beforeX}" y1="${lanes[2].y - 23}" y2="${lanes[2].y - 7}" stroke="#5e6ad2" stroke-width="3"/><line x1="${shiftX}" x2="${shiftX}" y1="${lanes[2].y - 23}" y2="${lanes[2].y - 7}" stroke="#5e6ad2" stroke-width="3"/>`);
  parts.push(`<text x="${shiftX + 14}" y="${lanes[2].y - 10}" font-size="18" fill="#5e6ad2">${esc(t.shift)}</text>`);
  parts.push(`<text class="muted" x="70" y="852" font-size="19">${esc(t.invariant)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function overviewCompact(locale: Locale): string {
  const t = TEXT[locale];
  const width = 600;
  const height = 980;
  const y = 190;
  const h = 650;
  const columns = [
    { label: t.compactDeclare, x: 92 },
    { label: t.compactObserve, x: 262 },
    { label: t.compactExecute, x: 432 },
  ];
  const parts = [svgOpen(width, height, t.overviewTitle, t.overviewSubtitle, locale)];
  parts.push(`<text x="42" y="72" font-size="24" font-weight="760">${esc(t.compactOverviewTitle)}</text>`);
  parts.push(`<text class="subtle" x="42" y="950" font-size="13" font-weight="700" letter-spacing="1.2">${esc(t.specification)}</text>`);
  parts.push(`<rect class="surface" x="24" y="105" width="552" height="820" rx="24"/>`);
  for (const tick of ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]) {
    const ty = yFor(tick, y, h);
    parts.push(`<line class="grid" x1="70" x2="552" y1="${ty}" y2="${ty}"/><text class="subtle mono" x="48" y="${ty + 5}" text-anchor="end" font-size="14">${tick}</text>`);
  }
  columns.forEach((column, index) => {
    parts.push(`<text class="subtle" x="${column.x}" y="160" font-size="15" font-weight="700" letter-spacing="1.5">${esc(column.label)}</text>`);
    parts.push(vSampleLane(index === 0 ? "declared" : index === 1 ? "observed" : "executable", column.x, y, 92, h));
  });
  parts.push(deadlineV(70, y, 482, h, t.deadline));
  const shiftY = yFor("11:10", y, h);
  const beforeY = yFor("11:00", y, h);
  parts.push(`<line x1="540" x2="540" y1="${beforeY}" y2="${shiftY}" stroke="#5e6ad2" stroke-width="2.5"/><line x1="534" x2="540" y1="${beforeY}" y2="${beforeY}" stroke="#5e6ad2" stroke-width="2.5"/><line x1="534" x2="540" y1="${shiftY}" y2="${shiftY}" stroke="#5e6ad2" stroke-width="2.5"/>`);
  const compactBlockLabels = [
    { x: 138, time: "07:45", text: locale === "ja" ? "繰り返し" : "recurring", fill: "#0f9f7a" },
    { x: 138, time: "10:30", text: locale === "ja" ? "予定" : "plan", fill: "#6e7581" },
    { x: 138, time: "11:42", text: locale === "ja" ? "ノート 90分" : "draft · 90m", fill: "#5e6ad2" },
    { x: 308, time: "10:28", text: locale === "ja" ? "実績" : "actual", fill: "#92400e" },
    { x: 478, time: "11:55", text: locale === "ja" ? "ノート 90分" : "draft · 90m", fill: "#ffffff" },
    { x: 478, time: "13:30", text: locale === "ja" ? "通話" : "call", fill: "#ffffff" },
  ];
  for (const item of compactBlockLabels) {
    parts.push(`<text x="${item.x}" y="${yFor(item.time, y, h)}" text-anchor="middle" font-size="13" font-weight="700" fill="${item.fill}">${esc(item.text)}</text>`);
  }
  parts.push(`<text x="548" y="${beforeY - 10}" text-anchor="middle" font-size="14" font-weight="700" fill="#5e6ad2">${esc(locale === "ja" ? "+10分" : "+10m")}</text>`);
  parts.push(`<text class="muted" x="42" y="900" font-size="16">${esc(t.compactInvariant)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function constraintsDeclaredCompact(locale: Locale): string {
  const t = TEXT[locale];
  const width = 600;
  const height = 940;
  const y = 190;
  const h = 610;
  const bx = 190;
  const bw = 118;
  const labelX = 340;
  const parts = [svgOpen(width, height, t.constraintsDeclaredTitle, t.constraintsDeclaredSubtitle, locale)];
  parts.push(`<text x="42" y="72" font-size="20" font-weight="760">${esc(t.constraintsDeclaredTitle)}</text>`);
  parts.push(`<rect class="surface" x="24" y="105" width="552" height="780" rx="24"/>`);
  for (const tick of ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]) {
    const ty = yFor(tick, y, h);
    parts.push(`<line class="grid" x1="72" x2="552" y1="${ty}" y2="${ty}"/><text class="subtle mono" x="48" y="${ty + 5}" text-anchor="end" font-size="14">${tick}</text>`);
  }
  const items = [
    { span: { start: "07:00", end: "07:30", cls: "success" }, label: locale === "ja" ? "繰り返し元" : "recurrence source", color: "#0f9f7a" },
    { span: { start: "11:00", end: "12:30", cls: "primary" }, label: locale === "ja" ? "90分" : "90 minutes", color: "#5e6ad2" },
    { span: { start: "13:00", end: "14:00", cls: "fixed" }, label: locale === "ja" ? "固定時間" : "fixed time", color: "#4f5562" },
  ];
  for (const item of items) {
    const pos = ySpan(item.span.start, item.span.end, y, h);
    parts.push(vBlock(item.span, bx, y, bw, h));
    const mid = pos.y + pos.height / 2;
    parts.push(`<line x1="${bx + bw + 8}" x2="${labelX - 12}" y1="${mid}" y2="${mid}" stroke="${item.color}" stroke-width="2" opacity="0.55"/>`);
    parts.push(`<text x="${labelX}" y="${mid + 5}" font-size="15" font-weight="700" fill="${item.color}">${esc(item.label)}</text>`);
  }
  parts.push(deadlineV(72, y, 480, h, t.deadline));
  parts.push(`<text class="muted" x="42" y="862" font-size="16">${esc(t.constraintsDeclaredSubtitle)}</text>`);
  parts.push(`<text class="subtle" x="42" y="906" font-size="13" font-weight="700" letter-spacing="1.2">${esc(t.specification)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function constraintsDeclared(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  if (compact) {
    return constraintsDeclaredCompact(locale);
  }
  const width = 1440;
  const height = 900;
  const x = 150;
  const w = 1160;
  const contextY = 232;
  const zoomY = 475;
  const parts = [svgOpen(width, height, t.constraintsDeclaredTitle, t.constraintsDeclaredSubtitle, locale), titleBlock(locale, t.constraintsDeclaredTitle, t.constraintsDeclaredSubtitle, width)];
  parts.push(`<rect class="surface" x="60" y="165" width="1320" height="620" rx="28"/>`);

  parts.push(hGrid(x, 205, w, 105));
  parts.push(hBlock({ start: "07:00", end: "07:30", cls: "success" }, x, contextY, w, 34));
  parts.push(hBlock({ start: "11:00", end: "12:30", cls: "primary" }, x, contextY, w, 34));
  parts.push(hBlock({ start: "13:00", end: "14:00", cls: "fixed" }, x, contextY, w, 34));
  parts.push(deadlineH(x, 205, w, 105, t.deadlineConstraint));
  parts.push(`<text x="${xFor("07:00", x, w) + 70}" y="${contextY + 24}" font-size="17" fill="#0f9f7a">${esc(t.recurrenceInput)}</text>`);

  parts.push(hGridRange(x, 405, w, 285, ["10:30", "11:00", "12:00", "13:00", "14:00"], "10:30", "14:00"));
  parts.push(hBlockRange({ start: "11:00", end: "12:30", cls: "primary" }, x, zoomY, w, 86, "10:30", "14:00"));
  parts.push(hBlockRange({ start: "13:00", end: "14:00", cls: "fixed" }, x, zoomY, w, 86, "10:30", "14:00"));
  const releaseX = xSpanRange("11:00", "12:30", x, w, "10:30", "14:00");
  const releaseMid = releaseX.x + releaseX.width / 2;
  parts.push(`<line x1="${releaseX.x}" x2="${releaseX.x + releaseX.width}" y1="${zoomY - 34}" y2="${zoomY - 34}" stroke="#5e6ad2" stroke-width="3"/><line x1="${releaseX.x}" x2="${releaseX.x}" y1="${zoomY - 43}" y2="${zoomY - 25}" stroke="#5e6ad2" stroke-width="3"/><line x1="${releaseX.x + releaseX.width}" x2="${releaseX.x + releaseX.width}" y1="${zoomY - 43}" y2="${zoomY - 25}" stroke="#5e6ad2" stroke-width="3"/>`);
  parts.push(`<text x="${releaseMid}" y="${zoomY - 48}" text-anchor="middle" font-size="20" font-weight="700" fill="#5e6ad2">${esc(t.duration)}</text>`);
  parts.push(`<text x="${xSpanRange("13:00", "14:00", x, w, "10:30", "14:00").x + 12}" y="${zoomY + 52}" font-size="19" class="onFixed">${esc(locale === "ja" ? "固定時間" : "fixed time")}</text>`);
  parts.push(`<text x="${xSpanRange("13:00", "14:00", x, w, "10:30", "14:00").x + 12}" y="${zoomY - 18}" font-size="18" class="muted">${esc(locale === "ja" ? "占有であり、空きではない" : "occupied, not empty")}</text>`);
  parts.push(`<path d="M ${xFor("11:30", x, w)} 272 C ${xFor("11:30", x, w)} 320, ${releaseMid} 350, ${releaseMid} 408" stroke="#5e6ad2" stroke-width="2.5" fill="none" stroke-dasharray="6 7"/>`);
  parts.push(`<text class="muted" x="90" y="748" font-size="19">${esc(t.constraintsDeclaredSubtitle)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function constraintsToPlacement(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  if (compact) {
    return simpleVerticalAsset(locale, t.placementTitle, t.placementSubtitle, [
      { label: t.constraintsLane, spans: [{ start: "10:20", end: "10:35", cls: "warning" }, { start: "10:35", end: "10:45", cls: "warning", hatch: true }, { start: "10:45", end: "11:10", cls: "warning" }, { start: "13:00", end: "14:00", cls: "fixed" }] },
      { label: t.placementLane, spans: [{ start: "11:00", end: "12:30", cls: "primary", outline: true }, { start: "11:10", end: "12:40", cls: "primary" }] },
    ], t.compactInvariant, true, true);
  }
  const width = 1440;
  const height = 900;
  const x = 190;
  const w = 1090;
  const y1 = 295;
  const y2 = 520;
  const parts = [svgOpen(width, height, t.placementTitle, t.placementSubtitle, locale), titleBlock(locale, t.placementTitle, t.placementSubtitle, width)];
  parts.push(`<rect class="surface" x="60" y="165" width="1320" height="620" rx="28"/>`);
  parts.push(hGrid(x, 250, w, 450));
  parts.push(laneLabel(t.constraintsLane, 82, y1 - 16));
  parts.push(laneLabel(t.placementLane, 82, y2 - 16));
  parts.push(hBlock({ start: "10:20", end: "10:35", cls: "warning" }, x, y1, w, 58));
  parts.push(hBlock({ start: "10:35", end: "10:45", cls: "warning", hatch: true }, x, y1, w, 58));
  parts.push(hBlock({ start: "10:45", end: "11:10", cls: "warning" }, x, y1, w, 58));
  parts.push(hBlock({ start: "13:00", end: "14:00", cls: "fixed" }, x, y1, w, 58));
  parts.push(hBlock({ start: "11:00", end: "12:30", cls: "primary", outline: true }, x, y2, w, 58));
  parts.push(hBlock({ start: "11:10", end: "12:40", cls: "primary" }, x, y2, w, 58));
  const actualX = xFor("10:20", x, w);
  const fixedX = xFor("13:00", x, w);
  const beforeX = xFor("11:00", x, w);
  const afterX = xFor("11:10", x, w);
  parts.push(`<text x="${actualX}" y="${y1 - 18}" font-size="17" class="warningText">${esc(t.occupiedActual)}</text>`);
  parts.push(`<text x="${fixedX}" y="${y1 - 18}" font-size="17" class="muted">${esc(t.fixedStays)}</text>`);
  parts.push(`<text x="${beforeX + 58}" y="${y2 - 18}" font-size="17" fill="#5e6ad2">${esc(t.movableBefore)}</text>`);
  parts.push(`<text x="${afterX + 14}" y="${y2 + 38}" font-size="17" font-weight="700" fill="#ffffff">${esc(t.movedBlock)}</text>`);
  parts.push(`<line x1="${afterX}" x2="${afterX}" y1="${y1 + 58}" y2="${y2}" stroke="#5e6ad2" stroke-width="2.5" stroke-dasharray="5 7" opacity="0.65"/>`);
  parts.push(`<line x1="${beforeX}" x2="${afterX}" y1="${y2 - 16}" y2="${y2 - 16}" stroke="#5e6ad2" stroke-width="3"/><line x1="${beforeX}" x2="${beforeX}" y1="${y2 - 24}" y2="${y2 - 8}" stroke="#5e6ad2" stroke-width="3"/><line x1="${afterX}" x2="${afterX}" y1="${y2 - 24}" y2="${y2 - 8}" stroke="#5e6ad2" stroke-width="3"/>`);
  parts.push(`<text x="${afterX + 14}" y="${y2 + 88}" font-size="18" fill="#5e6ad2">${esc(t.shift)}</text>`);
  parts.push(deadlineH(x, 250, w, 450, t.deadline));
  parts.push("</svg>");
  return parts.join("");
}

function recurringSource(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 860 : 900;
  const parts = [svgOpen(width, height, t.recurringTitle, t.recurringSubtitle, locale)];
  if (compact) {
    parts.push(`<text x="42" y="72" font-size="24" font-weight="760">${esc(t.recurringTitle)}</text>${specPill(410, 36, t.specification)}`);
    parts.push(`<rect class="surface" x="24" y="108" width="552" height="700" rx="24"/>`);
  } else {
    parts.push(titleBlock(locale, t.recurringTitle, t.recurringSubtitle, width));
    parts.push(`<rect class="surface" x="60" y="165" width="1320" height="620" rx="28"/>`);
  }
  const left = compact ? 55 : 110;
  const top = compact ? 180 : 240;
  const sourceW = compact ? 135 : 250;
  const dayW = compact ? 70 : 160;
  const dayGap = compact ? 8 : 24;
  const weekX = left + sourceW + (compact ? 25 : 80);
  parts.push(`<rect class="primarySoft" x="${left}" y="${top}" width="${sourceW}" height="${compact ? 210 : 250}" rx="18"/><rect class="primary" x="${left}" y="${top}" width="8" height="${compact ? 210 : 250}" rx="4"/><text x="${left + 24}" y="${top + 44}" font-size="${compact ? 17 : 23}" font-weight="730">${esc(t.sourceDefinition)}</text><text class="muted" x="${left + 24}" y="${top + 82}" font-size="${compact ? 14 : 18}">${esc(SHARED_SAMPLE.recurring.title)}</text><text class="muted mono" x="${left + 24}" y="${top + 116}" font-size="${compact ? 13 : 17}">${esc(SHARED_SAMPLE.recurring.cadence)}</text><text class="muted mono" x="${left + 24}" y="${top + 148}" font-size="${compact ? 13 : 17}">${SHARED_SAMPLE.recurring.durationMinutes}m</text>`);
  const days = locale === "ja" ? ["月", "火", "水", "木", "金"] : ["Mon", "Tue", "Wed", "Thu", "Fri"];
  days.forEach((day, index) => {
    const dx = weekX + index * (dayW + dayGap);
    const active = index === 1 || index === 3;
    parts.push(`<text class="${active ? "text" : "subtle"}" x="${dx + dayW / 2}" y="${top + 28}" text-anchor="middle" font-size="${compact ? 14 : 18}" font-weight="${active ? 700 : 500}">${esc(day)}</text>`);
    parts.push(`<rect class="${active ? "success" : "surface2"}" x="${dx}" y="${top + 58}" width="${dayW}" height="${compact ? 150 : 190}" rx="${compact ? 10 : 14}" opacity="${active ? 0.9 : 0.7}"/>`);
    if (active) {
      parts.push(`<text x="${dx + dayW / 2}" y="${top + (compact ? 122 : 138)}" text-anchor="middle" font-size="${compact ? 13 : 18}" font-weight="700" fill="#ffffff">07:00</text><text x="${dx + dayW / 2}" y="${top + (compact ? 148 : 168)}" text-anchor="middle" font-size="${compact ? 12 : 16}" fill="#ffffff">30m</text>`);
      const sx = left + sourceW;
      const sy = top + (compact ? 104 : 125);
      const tx2 = dx + dayW / 2;
      const ty2 = top + 58;
      parts.push(`<path d="M ${sx} ${sy} C ${sx + 45} ${sy}, ${tx2 - 45} ${ty2}, ${tx2} ${ty2}" stroke="#0f9f7a" stroke-width="2.5" fill="none" opacity="0.65"/>`);
    }
  });
  parts.push(`<text class="subtle" x="${weekX}" y="${top + (compact ? 260 : 300)}" font-size="${compact ? 13 : 17}">${esc(t.weekCategorical)}</text>`);
  parts.push(`<text class="muted" x="${left}" y="${height - 80}" font-size="${compact ? 15 : 19}">${esc(t.recurringSubtitle)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function executionLifecycle(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  if (compact) {
    return simpleVerticalAsset(locale, t.executionTitle, t.executionSubtitle, [
      { label: t.plannedLane, spans: [{ start: "10:00", end: "11:00", cls: "subtle", outline: true }] },
      { label: t.actualLane, spans: [{ start: "10:20", end: "10:35", cls: "warning" }, { start: "10:35", end: "10:45", cls: "warning", hatch: true }, { start: "10:45", end: "11:10", cls: "warning" }] },
    ], t.pauseInterval);
  }
  const width = 1440;
  const height = 900;
  const x = 190;
  const w = 1080;
  const y1 = 290;
  const y2 = 500;
  const parts = [svgOpen(width, height, t.executionTitle, t.executionSubtitle, locale), titleBlock(locale, t.executionTitle, t.executionSubtitle, width)];
  parts.push(`<rect class="surface" x="60" y="165" width="1320" height="620" rx="28"/>`);
  parts.push(`<text class="subtle" x="90" y="198" font-size="16" font-weight="700" letter-spacing="1.6">${esc(locale === "ja" ? "拡大 · 10:00–11:30" : "ZOOM · 10:00–11:30")}</text>`);
  parts.push(hGridRange(x, 235, w, 445, ["10:00", "10:15", "10:30", "10:45", "11:00", "11:15", "11:30"], "10:00", "11:30"));
  parts.push(laneLabel(t.plannedLane, 82, y1 + 35));
  parts.push(laneLabel(t.actualLane, 82, y2 + 35));
  parts.push(hBlockRange({ start: "10:00", end: "11:00", cls: "subtle", outline: true }, x, y1, w, 62, "10:00", "11:30"));
  parts.push(hBlockRange({ start: "10:20", end: "10:35", cls: "warning" }, x, y2, w, 62, "10:00", "11:30"));
  parts.push(hBlockRange({ start: "10:35", end: "10:45", cls: "warning", hatch: true }, x, y2, w, 62, "10:00", "11:30"));
  parts.push(hBlockRange({ start: "10:45", end: "11:10", cls: "warning" }, x, y2, w, 62, "10:00", "11:30"));

  const eventLabels: Array<[string, string, number, number, string]> = [
    [t.started, "10:20", 8, -34, "start"],
    [t.paused, "10:35", -8, 112, "end"],
    [t.resumed, "10:45", 8, -34, "start"],
    [t.finished, "11:10", -8, 112, "end"],
  ];
  for (const [label, time, dx, dy, anchor] of eventLabels) {
    const tx = xSpanRange(time, time, x, w, "10:00", "11:30").x;
    parts.push(`<line x1="${tx}" x2="${tx}" y1="${y2 - 20}" y2="${y2 + 82}" stroke="#b45309" stroke-width="2" stroke-dasharray="4 5"/><text x="${tx + dx}" y="${y2 + dy}" text-anchor="${anchor}" font-size="17" class="warningText">${esc(label)} ${time}</text>`);
  }
  const plannedEnd = xSpanRange("11:00", "11:00", x, w, "10:00", "11:30").x;
  const actualEnd = xSpanRange("11:10", "11:10", x, w, "10:00", "11:30").x;
  parts.push(`<line x1="${plannedEnd}" x2="${actualEnd}" y1="${y1 + 88}" y2="${y1 + 88}" stroke="#ef4444" stroke-width="3"/><text x="${(plannedEnd + actualEnd) / 2}" y="${y1 + 76}" text-anchor="middle" font-size="17" fill="#ef4444">+10m</text>`);
  parts.push(`<text class="muted" x="90" y="742" font-size="19">${esc(t.pauseInterval)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function replanning(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  if (compact) {
    return simpleVerticalAsset(locale, t.replanningTitle, t.replanningSubtitle, [
      { label: t.before, spans: [{ start: "10:00", end: "11:00", cls: "subtle", outline: true }, { start: "11:00", end: "12:30", cls: "primary", outline: true, hatch: true }, { start: "13:00", end: "14:00", cls: "fixed" }] },
      { label: t.after, spans: [{ start: "10:20", end: "10:35", cls: "warning" }, { start: "10:35", end: "10:45", cls: "warning", hatch: true }, { start: "10:45", end: "11:10", cls: "warning" }, { start: "11:10", end: "12:40", cls: "primary" }, { start: "13:00", end: "14:00", cls: "fixed" }] },
    ], t.protected);
  }
  const width = 1440;
  const height = 900;
  const x = 190;
  const w = 1080;
  const y1 = 295;
  const y2 = 525;
  const parts = [svgOpen(width, height, t.replanningTitle, t.replanningSubtitle, locale), titleBlock(locale, t.replanningTitle, t.replanningSubtitle, width)];
  parts.push(`<rect class="surface" x="60" y="165" width="1320" height="620" rx="28"/>`);
  parts.push(`<text class="subtle" x="90" y="215" font-size="16" font-weight="700" letter-spacing="1.6">${esc(locale === "ja" ? "拡大 · 10:00–14:00" : "ZOOM · 10:00–14:00")}</text>`);
  parts.push(hGridRange(x, 235, w, 455, ["10:00", "11:00", "12:00", "13:00", "14:00"], "10:00", "14:00"));
  parts.push(laneLabel(t.before, 82, y1 + 36));
  parts.push(laneLabel(t.after, 82, y2 + 36));
  parts.push(hBlockRange({ start: "10:00", end: "11:00", cls: "subtle", outline: true }, x, y1, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "11:00", end: "12:30", cls: "primary", outline: true, hatch: true }, x, y1, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "13:00", end: "14:00", cls: "fixed" }, x, y1, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "10:20", end: "10:35", cls: "warning" }, x, y2, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "10:35", end: "10:45", cls: "warning", hatch: true }, x, y2, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "10:45", end: "11:10", cls: "warning" }, x, y2, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "11:10", end: "12:40", cls: "primary" }, x, y2, w, 62, "10:00", "14:00"));
  parts.push(hBlockRange({ start: "13:00", end: "14:00", cls: "fixed" }, x, y2, w, 62, "10:00", "14:00"));
  const beforeRelease = xSpanRange("11:00", "12:30", x, w, "10:00", "14:00");
  const afterRelease = xSpanRange("11:10", "12:40", x, w, "10:00", "14:00");
  const fixedPos = xSpanRange("13:00", "14:00", x, w, "10:00", "14:00");
  parts.push(`<text x="${beforeRelease.x + 12}" y="${y1 + 39}" font-size="18" font-weight="700" fill="#5e6ad2">${esc(t.movableBefore)}</text>`);
  parts.push(`<text x="${afterRelease.x + 12}" y="${y2 + 39}" font-size="18" font-weight="700" fill="#ffffff">${esc(t.movedBlock)}</text>`);
  parts.push(`<text x="${fixedPos.x + 12}" y="${y1 - 14}" font-size="18" class="muted">${esc(t.fixedStays)}</text>`);
  const shiftX = xSpanRange("11:10", "11:10", x, w, "10:00", "14:00").x;
  parts.push(`<path d="M ${xSpanRange("11:00", "11:00", x, w, "10:00", "14:00").x} ${y1 + 78} C ${xSpanRange("11:00", "11:00", x, w, "10:00", "14:00").x} 430, ${shiftX} 450, ${shiftX} ${y2 - 12}" stroke="#5e6ad2" stroke-width="4" fill="none" marker-end="url(#arrow-primary)"/>`);
  parts.push(`<text x="${shiftX + 12}" y="455" font-size="19" fill="#5e6ad2">${esc(t.shift)}</text>`);
  parts.push(`<text class="muted" x="90" y="752" font-size="19">${esc(t.replanningSubtitle)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function simpleVerticalAsset(
  locale: Locale,
  title: string,
  subtitle: string,
  rows: Array<{ label: string; spans: TimeSpan[] }>,
  footer: string,
  showDeadline = false,
  showShift = false,
): string {
  const t = TEXT[locale];
  const width = 600;
  const height = 940;
  const y = 190;
  const h = 610;
  const parts = [svgOpen(width, height, title, subtitle, locale)];
  parts.push(`<text x="42" y="72" font-size="20" font-weight="760">${esc(title)}</text>`);
  parts.push(`<rect class="surface" x="24" y="105" width="552" height="780" rx="24"/>`);
  for (const tick of ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]) {
    const ty = yFor(tick, y, h);
    parts.push(`<line class="grid" x1="72" x2="552" y1="${ty}" y2="${ty}"/><text class="subtle mono" x="48" y="${ty + 5}" text-anchor="end" font-size="14">${tick}</text>`);
  }
  rows.forEach((row, index) => {
    const rx = rows.length === 2 ? 135 + index * 210 : 105 + index * 145;
    parts.push(`<text class="subtle" x="${rx}" y="160" font-size="14" font-weight="700" letter-spacing="1.2">${esc(row.label)}</text>`);
    parts.push(row.spans.map((span) => {
      if (span.hatch) {
        const pos = ySpan(span.start, span.end, y, h);
        return `<rect class="warningSoft" x="${rx}" y="${pos.y}" width="92" height="${pos.height}" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>`;
      }
      return vBlock(span, rx, y, 92, h);
    }).join(""));
  });
  if (showDeadline) {
    parts.push(deadlineV(72, y, 480, h, t.deadline));
  }
  if (showShift) {
    const beforeY = yFor("11:00", y, h);
    const shiftY = yFor("11:10", y, h);
    const mx = 450;
    parts.push(`<line x1="${mx}" x2="${mx}" y1="${beforeY}" y2="${shiftY}" stroke="#5e6ad2" stroke-width="2.5"/><line x1="${mx - 6}" x2="${mx}" y1="${beforeY}" y2="${beforeY}" stroke="#5e6ad2" stroke-width="2.5"/><line x1="${mx - 6}" x2="${mx}" y1="${shiftY}" y2="${shiftY}" stroke="#5e6ad2" stroke-width="2.5"/>`);
    parts.push(`<text x="${mx + 12}" y="${shiftY + 4}" font-size="14" font-weight="700" fill="#5e6ad2">${esc(locale === "ja" ? "+10分" : "+10m")}</text>`);
  }
  parts.push(`<text class="muted" x="42" y="862" font-size="16">${esc(footer)}</text>`);
  parts.push(`<text class="subtle" x="42" y="906" font-size="13" font-weight="700" letter-spacing="1.2">${esc(t.specification)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

function ogSvg(locale: Locale): string {
  const t = TEXT[locale];
  const width = 1200;
  const height = 630;
  const x = 170;
  const w = 920;
  const rangeStart = "10:00";
  const rangeEnd = "17:00";
  const parts = [svgOpen(width, height, t.ogTitle, t.ogClaim, locale)];
  parts.push(`<rect class="surface" width="1200" height="630"/>`);
  parts.push(`<text x="80" y="120" font-size="42" font-weight="800" letter-spacing="-1">${esc(t.ogTitle)}</text>`);
  parts.push(`<text class="muted" x="80" y="168" font-size="25">${esc(t.ogClaim)}</text>`);
  parts.push(hGridRange(x, 275, w, 230, ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"], rangeStart, rangeEnd));
  parts.push(`<text class="subtle" x="80" y="330" font-size="15" font-weight="700" letter-spacing="1.6">${esc(t.observe)}</text>`);
  parts.push(`<text class="subtle" x="80" y="460" font-size="15" font-weight="700" letter-spacing="1.6">${esc(t.execute)}</text>`);
  parts.push(hBlockRange({ start: "10:20", end: "10:35", cls: "warning" }, x, 300, w, 52, rangeStart, rangeEnd));
  parts.push(hBlockRange({ start: "10:35", end: "10:45", cls: "warning", hatch: true }, x, 300, w, 52, rangeStart, rangeEnd));
  parts.push(hBlockRange({ start: "10:45", end: "11:10", cls: "warning" }, x, 300, w, 52, rangeStart, rangeEnd));
  parts.push(hBlockRange({ start: "11:00", end: "12:30", cls: "primary", outline: true }, x, 430, w, 52, rangeStart, rangeEnd));
  parts.push(hBlockRange({ start: "11:10", end: "12:40", cls: "primary" }, x, 430, w, 52, rangeStart, rangeEnd));
  parts.push(hBlockRange({ start: "13:00", end: "14:00", cls: "fixed" }, x, 430, w, 52, rangeStart, rangeEnd));
  const shiftX = xSpanRange("11:10", "11:10", x, w, rangeStart, rangeEnd).x;
  const beforeX = xSpanRange("11:00", "11:00", x, w, rangeStart, rangeEnd).x;
  const movedPos = xSpanRange("11:10", "12:40", x, w, rangeStart, rangeEnd);
  const fixedPos = xSpanRange("13:00", "14:00", x, w, rangeStart, rangeEnd);
  parts.push(`<text x="${xSpanRange("10:20", "10:20", x, w, rangeStart, rangeEnd).x}" y="292" font-size="16" class="warningText">${esc(t.occupiedActual)}</text>`);
  parts.push(`<line x1="${shiftX}" x2="${shiftX}" y1="352" y2="430" stroke="#5e6ad2" stroke-width="2.5" stroke-dasharray="5 6" opacity="0.65"/>`);
  parts.push(`<line x1="${beforeX}" x2="${shiftX}" y1="414" y2="414" stroke="#5e6ad2" stroke-width="3"/><line x1="${beforeX}" x2="${beforeX}" y1="406" y2="422" stroke="#5e6ad2" stroke-width="3"/><line x1="${shiftX}" x2="${shiftX}" y1="406" y2="422" stroke="#5e6ad2" stroke-width="3"/>`);
  parts.push(`<text x="${shiftX + 14}" y="421" font-size="23" font-weight="800" fill="#5e6ad2">${esc(locale === "ja" ? "+10分" : "+10m")}</text>`);
  parts.push(`<text x="${movedPos.x + movedPos.width / 2}" y="464" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">${esc(locale === "ja" ? "90分" : "90m")}</text>`);
  parts.push(`<text x="${fixedPos.x + fixedPos.width / 2}" y="464" text-anchor="middle" font-size="19" font-weight="800" class="onFixed">${esc(locale === "ja" ? "固定" : "fixed")}</text>`);
  parts.push(deadlineH(x, 275, w, 230, t.deadline));
  parts.push(`<text class="subtle" x="80" y="580" font-size="18">${esc(t.specification)}</text>`);
  parts.push("</svg>");
  return parts.join("");
}

const generators: Array<{ base: string; desktop: (locale: Locale) => string; compact?: (locale: Locale) => string }> = [
  { base: "product-overview", desktop: overviewDesktop, compact: overviewCompact },
  { base: "constraints-declared", desktop: (locale) => constraintsDeclared(locale), compact: (locale) => constraintsDeclared(locale, true) },
  { base: "constraints-to-placement", desktop: (locale) => constraintsToPlacement(locale), compact: (locale) => constraintsToPlacement(locale, true) },
  { base: "recurring-source", desktop: (locale) => recurringSource(locale), compact: (locale) => recurringSource(locale, true) },
  { base: "execution-lifecycle", desktop: (locale) => executionLifecycle(locale), compact: (locale) => executionLifecycle(locale, true) },
  { base: "replanning-before-after", desktop: (locale) => replanning(locale), compact: (locale) => replanning(locale, true) },
];

mkdirSync(OUT_DIR, { recursive: true });
for (const item of generators) {
  const en = item.desktop("en");
  const ja = item.desktop("ja");
  writeFileSync(join(OUT_DIR, `${item.base}.svg`), `${en}\n`);
  writeFileSync(join(OUT_DIR, `${item.base}-ja.svg`), `${ja}\n`);
  console.log(`generated ${item.base}.svg and ${item.base}-ja.svg`);
  if (item.compact) {
    writeFileSync(join(OUT_DIR, `${item.base}-compact.svg`), `${item.compact("en")}\n`);
    writeFileSync(join(OUT_DIR, `${item.base}-compact-ja.svg`), `${item.compact("ja")}\n`);
    console.log(`generated ${item.base}-compact.svg and ${item.base}-compact-ja.svg`);
  }
}

const browser = await chromium.launch({ headless: true });
for (const locale of ["en", "ja"] as const) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html><head><style>body{margin:0}</style></head><body>${ogSvg(locale)}</body></html>`);
  const suffix = locale === "ja" ? "-ja" : "";
  await page.locator("svg").screenshot({ path: join(OUT_DIR, `product-overview-og${suffix}.png`) });
  await page.close();
}
await browser.close();
console.log("generated product-overview-og.png and product-overview-og-ja.png");
