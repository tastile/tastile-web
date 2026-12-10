import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SHARED_SAMPLE } from "../src/features/product-docs/model";
import { UseCaseVisual } from "../src/features/marketing/ui/UseCaseVisual";

const OUT_DIR = join(import.meta.dir, "..", "public", "assets", "product");
const JP_FONT_BASE64 = readFileSync(join(OUT_DIR, "product-visual-jp-subset.woff2")).toString("base64");
const FONT = "'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', 'Helvetica Neue', Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
type Locale = "en" | "ja";
type Phase = "before" | "during" | "after";
type Rect = { x: number; width: number };

const SAMPLE = {
  reviewBefore: { start: SHARED_SAMPLE.disruption.planned.split("–")[0], end: SHARED_SAMPLE.disruption.planned.split("–")[1] },
  movableBefore: { start: SHARED_SAMPLE.deadlineTask.before.split("–")[0], end: SHARED_SAMPLE.deadlineTask.before.split("–")[1] },
  actualA: { start: SHARED_SAMPLE.disruption.started, end: SHARED_SAMPLE.disruption.paused },
  pause: { start: SHARED_SAMPLE.disruption.paused, end: SHARED_SAMPLE.disruption.resumed },
  actualB: { start: SHARED_SAMPLE.disruption.resumed, end: SHARED_SAMPLE.disruption.finished },
  movableAfter: { start: SHARED_SAMPLE.deadlineTask.after.split("–")[0], end: SHARED_SAMPLE.deadlineTask.after.split("–")[1] },
  fixed: { start: SHARED_SAMPLE.fixedEvent.start, end: SHARED_SAMPLE.fixedEvent.end },
  deadline: "17:00",
} as const;

const TEXT = {
  en: {
    specification: "SPECIFICATION MODEL",
    overviewTitle: "One morning changes shape",
    overviewSubtitle: "A public specification model: reality intrudes, movable work shifts, fixed facts remain.",
    release: "Release note draft · 90m",
    review: "Design review",
    fixed: "Customer call · fixed 13:00–14:00",
    actual: "actual 10:20–11:10",
    deadline: "due 17:00",
    duration: "duration is length",
    recurrenceInput: "one recurrence source",
    constraintsDeclaredTitle: "What must be true before work can be placed?",
    constraintsDeclaredSubtitle: "Duration, deadline, fixed time, and recurrence are placement input.",
    placementTitle: "Constraints shape the open channel",
    placementSubtitle: "Fixed occupancy and the deadline remain hard edges; movable work keeps its length.",
    recurringTitle: "One source, repeated occurrences",
    recurringSubtitle: "The green source branches into generated occurrences instead of copied tasks.",
    executionTitle: "The record diverges without disappearing",
    executionSubtitle: "The hollow plan remains visible behind the interrupted observed trace.",
    replanningTitle: "Only the movable future changes position",
    replanningSubtitle: "The recorded past, fixed time, duration, and deadline remain intact.",
    ogTitle: "Tastile",
    ogClaim: "Executable time, even when reality slips.",
    week: "Tue / Thu 07:00 · 30m",
    zoom: "10:00–11:30",
  },
  ja: {
    specification: "仕様モデル",
    overviewTitle: "ある午前の形が変わる",
    overviewSubtitle: "公開仕様モデル。現実が食い込み、可動な仕事は移り、固定された事実は残る。",
    release: "リリースノート · 90分",
    review: "予定のレビュー",
    fixed: "固定の通話 · 13:00–14:00",
    actual: "実績 10:20–11:10",
    deadline: "期限 17:00",
    duration: "所要時間は長さ",
    recurrenceInput: "一つの繰り返し元",
    constraintsDeclaredTitle: "配置前に必要な事実は何か",
    constraintsDeclaredSubtitle: "所要時間、期限、固定時間、繰り返しは配置の入力。",
    placementTitle: "制約が空きの形を作る",
    placementSubtitle: "占有と期限は硬い境界のまま、可動な仕事は長さを保つ。",
    recurringTitle: "一つの元定義から繰り返しが発生する",
    recurringSubtitle: "複写ではなく、元定義から発生が枝分かれする。",
    executionTitle: "記録は消えずにずれる",
    executionSubtitle: "中空の予定の後ろに、中断を含む観測された軌跡が残る。",
    replanningTitle: "動くのは未来の可動な配置だけ",
    replanningSubtitle: "記録された過去、固定時間、所要時間、期限は残る。",
    ogTitle: "Tastile",
    ogClaim: "現実がずれても、実行可能な時間へ。",
    week: "火 / 木 07:00 · 30分",
    zoom: "10:00–11:30",
  },
} as const;

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function minutes(value: string): number {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

function scaleX(time: string, x: number, width: number, start = "07:00", end = "17:00"): number {
  return x + ((minutes(time) - minutes(start)) / (minutes(end) - minutes(start))) * width;
}

function spanX(start: string, end: string, x: number, width: number, rangeStart = "07:00", rangeEnd = "17:00"): Rect {
  const sx = scaleX(start, x, width, rangeStart, rangeEnd);
  return { x: sx, width: Math.max(4, scaleX(end, x, width, rangeStart, rangeEnd) - sx) };
}

function line(x1: number, y1: number, x2: number, y2: number, attrs: string): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
}

function rect(x: number, y: number, width: number, height: number, rx: number, attrs: string): string {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" ${attrs}/>`;
}

function verbal(content: string): string {
  return `<g class="verbal">${content}</g>`;
}

function text(x: number, y: number, value: string, attrs = ""): string {
  return `<text x="${x}" y="${y}" ${attrs}>${esc(value)}</text>`;
}

function style(locale: Locale): string {
  const jpFontFace = locale === "ja" ? `@font-face{font-family:"Tastile Visual JP";src:url(data:font/woff2;base64,${JP_FONT_BASE64}) format("woff2");font-weight:100 900;font-style:normal}` : "";
  return `<style>${jpFontFace}
text{font-family:${locale === "ja" ? "'Tastile Visual JP', " + FONT : FONT}}.mono{font-family:${MONO}}
.bg{fill:#f4f5f7}.surface{fill:#ffffff}.surface2{fill:#e8ebef}.grid{stroke:#d8dde5}.muted{fill:#4f5562}.subtle{fill:#6e7581}.primary{fill:#5e6ad2}.success{fill:#0b7f66}.warning{fill:#f59e0b}.fixedShape{fill:#1f232c}.fixedHole{fill:#f4f5f7}.danger{stroke:#ef4444;fill:#ef4444}.ghostHalo{stroke:#ffffff}text.warningText{fill:#b45309}text.dangerText{fill:#dc2626}text.onFixed{fill:#fff}
@media (prefers-color-scheme: dark){
text:not([fill]){fill:#f7f8f8}.bg{fill:#08090a}.surface{fill:#111318}.surface2{fill:#20242d}.grid{stroke:#303642}.muted{fill:#d0d6e0}.subtle{fill:#8a8f98}.primary{fill:#8c95ff}.success{fill:#55c786}.warning{fill:#f0a23c}.fixedShape{fill:#d0d6e0}.fixedHole{fill:#111318}.ghostHalo{stroke:#111318}text.warningText{fill:#fbbf24}text.dangerText{fill:#f87171}text.onFixed{fill:#111318}
}
</style>`;
}

function svgOpen(width: number, height: number, title: string, desc: string, locale: Locale): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(desc)}</desc><metadata>Generated by scripts/generate-product-assets.mts from src/features/product-docs/model.ts. Specification model; not a production screenshot or measured telemetry.</metadata>${style(locale)}
<defs>
<pattern id="hatch-blue" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#eef0ff"/><line x1="0" y1="0" x2="0" y2="9" stroke="#5e6ad2" stroke-width="1.8" opacity=".48"/></pattern>
<pattern id="hatch-orange" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="9" height="9" fill="#f59e0b"/><line x1="0" y1="0" x2="0" y2="9" stroke="#b45309" stroke-width="1.4" opacity=".32"/></pattern>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#151725" flood-opacity=".13"/></filter>
<filter id="lift" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#151725" flood-opacity=".18"/></filter>
</defs><rect class="bg" width="${width}" height="${height}"/>`;
}

function titleBlock(locale: Locale, title: string, subtitle: string, width: number, compact = false): string {
  const t = TEXT[locale];
  const fontSize = compact ? 22 : 30;
  const titleText = text(compact ? 42 : 70, compact ? 64 : 82, title, `font-size="${fontSize}" font-weight="760" letter-spacing="-0.5"`);
  const sub = compact ? "" : text(70, 116, subtitle, 'class="muted" font-size="18"');
  const pill = compact ? "" : `<g><rect class="surface2" x="${width - 286}" y="48" width="220" height="32" rx="16"/>${text(width - 266, 69, t.specification, 'class="subtle" font-size="13" font-weight="700" letter-spacing="1.2"')}</g>`;
  return verbal(titleText + sub + pill);
}

function grid(x: number, y: number, width: number, height: number, ticks: string[], rangeStart = "07:00", rangeEnd = "17:00", labels = true): string {
  const parts: string[] = [];
  const words: string[] = [];
  for (const tick of ticks) {
    const tx = scaleX(tick, x, width, rangeStart, rangeEnd);
    parts.push(line(tx, y, tx, y + height, 'class="grid" stroke-width="1.3" opacity=".72"'));
    if (labels) {
      const atEnd = tick === rangeEnd;
      words.push(text(tx - (atEnd ? 8 : 0), y - 12, tick, `class="subtle mono" text-anchor="${atEnd ? "end" : "middle"}" font-size="15"`));
    }
  }
  return parts.join("") + verbal(words.join(""));
}

function anchored(pos: Rect, y: number, height: number): string {
  const cx = pos.x + pos.width / 2;
  return `<g>${rect(pos.x, y, pos.width, height, 10, 'class="fixedShape" filter="url(#lift)"')}<path class="fixedShape" d="M ${cx - 17} ${y + height} L ${cx} ${y + height + 24} L ${cx + 17} ${y + height} Z"/><circle class="fixedHole" cx="${cx}" cy="${y + height + 8}" r="4" opacity=".78"/></g>`;
}

function deadlineWall(tx: number, y1: number, y2: number): string {
  return `<g>${line(tx, y1, tx, y2, 'stroke="#ef4444" stroke-width="7" stroke-linecap="round"')}${line(tx - 10, y1 + 8, tx - 10, y2 - 8, 'stroke="#ef4444" stroke-width="2" stroke-dasharray="7 8" opacity=".58"')}</g>`;
}

function planned(pos: Rect, y: number, height: number, color = "#6e7581"): string {
  return rect(pos.x, y, pos.width, height, 10, `fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="9 8" opacity=".86"`);
}

function movableGhost(pos: Rect, y: number, height: number, opacity = 0.5): string {
  return rect(pos.x, y, pos.width, height, 10, `fill="url(#hatch-blue)" stroke="#5e6ad2" stroke-width="3" stroke-dasharray="8 7" opacity="${opacity}"`);
}

function movableGhostOutline(pos: Rect, y: number, height: number, opacity = 0.72): string {
  const halo = rect(pos.x, y, pos.width, height, 10, `class="ghostHalo" fill="none" stroke-width="7" stroke-dasharray="8 7" opacity="${Math.min(0.95, opacity + 0.16)}"`);
  const outline = rect(pos.x, y, pos.width, height, 10, `fill="none" stroke="#4f5ed7" stroke-width="3.5" stroke-dasharray="8 7" opacity="${opacity}"`);
  return halo + outline;
}

function arrowHeadRight(x: number, y: number, color: string): string {
  return `<path d="M ${x - 10} ${y - 7} L ${x} ${y} L ${x - 10} ${y + 7}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".72"/>`;
}

function arrowHeadUp(x: number, y: number, color: string): string {
  return `<path d="M ${x - 7} ${y + 10} L ${x} ${y} L ${x + 7} ${y + 10}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".72"/>`;
}

function movableSolid(pos: Rect, y: number, height: number): string {
  const cap1 = line(pos.x + 9, y + 10, pos.x + 9, y + height - 10, 'stroke="#fff" stroke-width="4" opacity=".82"');
  const cap2 = line(pos.x + pos.width - 9, y + 10, pos.x + pos.width - 9, y + height - 10, 'stroke="#fff" stroke-width="4" opacity=".82"');
  return `<g>${rect(pos.x, y, pos.width, height, 10, 'class="primary" filter="url(#lift)"')}${cap1}${cap2}</g>`;
}

function observed(posA: Rect, posPause: Rect, posB: Rect, y: number, height: number): string {
  return `<g>${rect(posA.x, y, posA.width, height, 8, 'fill="url(#hatch-orange)"')}${rect(posPause.x, y + 5, posPause.width, height - 10, 2, 'fill="#fbf5e8" stroke="#d97706" stroke-width="2" stroke-dasharray="3 4"')}${rect(posB.x, y, posB.width, height, 8, 'fill="url(#hatch-orange)"')}</g>`;
}

function motionEchoes(before: Rect, after: Rect, y: number, height: number): string {
  const delta = after.x - before.x;
  return [0.25, 0.5, 0.75].map((ratio, index) => rect(before.x + delta * ratio, y + 8, before.width, height - 16, 9, `fill="#5e6ad2" opacity="${0.12 + index * 0.07}"`)).join("");
}

function pressureAt(tx: number, y: number, height: number): string {
  const base = y + height + 11;
  return `<g fill="none" stroke="#d97706" stroke-linecap="round"><path d="M ${tx - 15} ${base} Q ${tx} ${base + 11} ${tx + 15} ${base}" stroke-width="4" opacity=".56"/><path d="M ${tx - 29} ${base + 10} Q ${tx} ${base + 27} ${tx + 29} ${base + 10}" stroke-width="3" opacity=".3"/></g>`;
}

function sequenceConnector(x: number, y: number, vertical = false): string {
  if (vertical) {
    return `<path d="M ${x} ${y} L ${x} ${y + 12} M ${x - 6} ${y + 6} L ${x} ${y + 13} L ${x + 6} ${y + 6}" fill="none" stroke="#5e6ad2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".48"/>`;
  }
  return `<path d="M ${x} ${y} L ${x + 12} ${y} M ${x + 6} ${y - 6} L ${x + 13} ${y} L ${x + 6} ${y + 6}" fill="none" stroke="#5e6ad2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".48"/>`;
}

function miniContext(x: number, y: number, width: number, phase: Phase, labelSize = 10): string {
  const plannedPos = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, x, width);
  const before = spanX(SAMPLE.movableBefore.start, SAMPLE.movableBefore.end, x, width);
  const after = spanX(SAMPLE.movableAfter.start, SAMPLE.movableAfter.end, x, width);
  const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, x, width);
  const parts = [rect(x, y, width, 16, 8, 'class="surface2" opacity=".72"')];
  parts.push(rect(plannedPos.x, y + 4, plannedPos.width, 8, 4, 'fill="none" stroke="#6e7581" stroke-width="1.8" stroke-dasharray="4 4" opacity=".78"'));
  if (phase === "before") {
    parts.push(rect(before.x, y + 4, before.width, 8, 4, 'fill="#5e6ad2" opacity=".42"'));
  } else {
    const a = spanX(SAMPLE.actualA.start, SAMPLE.actualA.end, x, width);
    const pause = spanX(SAMPLE.pause.start, SAMPLE.pause.end, x, width);
    const b = spanX(SAMPLE.actualB.start, SAMPLE.actualB.end, x, width);
    parts.push(rect(a.x, y + 4, a.width, 8, 3, 'fill="#f59e0b" opacity=".72"'));
    parts.push(rect(pause.x, y + 4, pause.width, 8, 2, 'fill="#fbf5e8" stroke="#d97706" stroke-width="1"'));
    parts.push(rect(b.x, y + 4, b.width, 8, 3, 'fill="#f59e0b" opacity=".72"'));
    parts.push(rect(after.x, y + 4, after.width, 8, 4, 'fill="#5e6ad2" opacity=".72"'));
  }
  parts.push(rect(fixed.x, y + 4, fixed.width, 8, 4, 'class="fixedShape"'));
  const deadlineX = scaleX(SAMPLE.deadline, x, width);
  parts.push(line(deadlineX, y - 4, deadlineX, y + 20, 'stroke="#ef4444" stroke-width="4" stroke-linecap="round"'));
  parts.push(verbal(text(deadlineX - 4, y - 7, SAMPLE.deadline, `text-anchor="end" font-size="${labelSize}" class="dangerText" font-weight="700"`)));
  return parts.join("");
}

function endMeasure(pos: Rect, y: number): string {
  return `${line(pos.x, y, pos.x, y + 13, 'stroke="#5e6ad2" stroke-width="4"')}${line(pos.x + pos.width, y, pos.x + pos.width, y + 13, 'stroke="#5e6ad2" stroke-width="4"')}`;
}

function sequencePanel(x: number, y: number, width: number, height: number, phase: Phase, rangeStart = "09:30", rangeEnd = "15:00", showContext = false): string {
  const ix = x + 28;
  const iw = width - 56;
  const laneY = y + Math.round(height * 0.5);
  const blockH = 62;
  const parts = [rect(x, y, width, height, 28, 'class="surface" filter="url(#soft)"')];
  parts.push(grid(ix, y + 92, iw, height - 174, ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00"], rangeStart, rangeEnd, false));
  if (showContext) {
    parts.push(miniContext(ix + iw * 0.12, y + 18, iw * 0.76, phase, 15));
  }
  const review = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, ix, iw, rangeStart, rangeEnd);
  const before = spanX(SAMPLE.movableBefore.start, SAMPLE.movableBefore.end, ix, iw, rangeStart, rangeEnd);
  const a = spanX(SAMPLE.actualA.start, SAMPLE.actualA.end, ix, iw, rangeStart, rangeEnd);
  const pause = spanX(SAMPLE.pause.start, SAMPLE.pause.end, ix, iw, rangeStart, rangeEnd);
  const b = spanX(SAMPLE.actualB.start, SAMPLE.actualB.end, ix, iw, rangeStart, rangeEnd);
  const after = spanX(SAMPLE.movableAfter.start, SAMPLE.movableAfter.end, ix, iw, rangeStart, rangeEnd);
  const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, ix, iw, rangeStart, rangeEnd);
  if (phase === "before") {
    parts.push(planned(review, laneY, blockH));
    parts.push(movableGhost(before, laneY, blockH, 0.92));
  } else if (phase === "during") {
    parts.push(planned(review, laneY, blockH, "#6e7581"));
    parts.push(movableGhost(before, laneY, blockH, 0.5));
    parts.push(observed(a, pause, b, laneY, blockH));
    parts.push(movableGhostOutline(before, laneY, blockH, 0.76));
    parts.push(pressureAt(b.x + b.width, laneY, blockH));
  } else {
    parts.push(movableGhost(before, laneY, blockH, 0.34));
    parts.push(`<g opacity=".58">${observed(a, pause, b, laneY, blockH)}</g>`);
    parts.push(motionEchoes(before, after, laneY, blockH));
    parts.push(movableSolid(after, laneY, blockH));
    parts.push(movableGhostOutline(before, laneY, blockH, 0.72));
    parts.push(pressureAt(b.x + b.width, laneY, blockH));
  }
  parts.push(anchored(fixed, laneY, blockH));
  return parts.join("");
}

function contextStrip(locale: Locale, x: number, y: number, width: number): string {
  const parts = [rect(x - 18, y - 44, width + 36, 112, 22, 'class="surface" opacity=".72"')];
  parts.push(grid(x, y - 10, width, 58, ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"], "07:00", "17:00", false));
  const review = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, x, width);
  const before = spanX(SAMPLE.movableBefore.start, SAMPLE.movableBefore.end, x, width);
  const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, x, width);
  parts.push(planned(review, y, 30, "#6e7581"));
  parts.push(movableGhost(before, y, 30, 0.65));
  parts.push(anchored(fixed, y, 30));
  parts.push(deadlineWall(scaleX(SAMPLE.deadline, x, width), y - 34, y + 52));
  parts.push(verbal(text(scaleX(SAMPLE.deadline, x, width) - 12, y + 76, TEXT[locale].deadline, 'text-anchor="end" font-size="15" class="dangerText"')));
  return parts.join("");
}

function overviewDesktop(locale: Locale): string {
  const t = TEXT[locale];
  const width = 1440;
  const height = 900;
  const parts = [svgOpen(width, height, t.overviewTitle, t.overviewSubtitle, locale), titleBlock(locale, t.overviewTitle, t.overviewSubtitle, width)];
  parts.push(contextStrip(locale, 92, 184, 1256));
  const panelY = 304;
  const panelW = 424;
  const gap = 20;
  parts.push(sequencePanel(70, panelY, panelW, 470, "before"));
  parts.push(sequencePanel(70 + panelW + gap, panelY, panelW, 470, "during"));
  parts.push(sequencePanel(70 + (panelW + gap) * 2, panelY, panelW, 470, "after"));
  parts.push(sequenceConnector(70 + panelW + 3, panelY + 235));
  parts.push(sequenceConnector(70 + (panelW + gap) + panelW + 3, panelY + 235));
  const labels = [
    text(112, 805, `${t.review} 10:00–11:00`, 'font-size="15" fill="#6e7581"'),
    text(536, 805, `${t.actual} · ${t.review}`, 'font-size="15" class="warningText"'),
    text(982, 805, `${t.release} · 11:10–12:40`, 'font-size="15" class="primary"'),
    text(1110, 838, t.fixed, 'font-size="14" class="muted"'),
  ];
  parts.push(verbal(labels.join("")));
  parts.push("</svg>");
  return parts.join("");
}

function overviewCompact(locale: Locale): string {
  const t = TEXT[locale];
  const width = 600;
  const height = 1120;
  const parts = [svgOpen(width, height, t.overviewTitle, t.overviewSubtitle, locale), titleBlock(locale, t.overviewTitle, t.overviewSubtitle, width, true)];
  const panelW = 528;
  const panelH = 285;
  parts.push(sequencePanel(36, 112, panelW, panelH, "before", "09:30", "15:00", true));
  parts.push(sequencePanel(36, 418, panelW, panelH, "during"));
  parts.push(sequencePanel(36, 724, panelW, panelH, "after"));
  parts.push(sequenceConnector(300, 399, true));
  parts.push(sequenceConnector(300, 705, true));
  parts.push(verbal(text(44, 1056, t.specification, 'class="subtle" font-size="13" font-weight="700" letter-spacing="1.2"')));
  parts.push("</svg>");
  return parts.join("");
}

function constraintsDeclared(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 980 : 900;
  const x = compact ? 58 : 110;
  const w = compact ? 484 : 1210;
  const title = t.constraintsDeclaredTitle;
  const subtitle = t.constraintsDeclaredSubtitle;
  const parts = [svgOpen(width, height, title, subtitle, locale), titleBlock(locale, title, subtitle, width, compact)];
  const surfaceY = compact ? 112 : 168;
  const surfaceH = compact ? 770 : 620;
  parts.push(rect(compact ? 24 : 70, surfaceY, width - (compact ? 48 : 140), surfaceH, compact ? 24 : 30, 'class="surface" filter="url(#soft)"'));
  const gy = compact ? 185 : 248;
  const gh = compact ? 560 : 390;
  parts.push(grid(x, gy, w, gh, ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"]));
  // Duration as physical length, with end caps.
  const movable = spanX("11:00", "12:30", x, w);
  parts.push(movableGhost(movable, gy + (compact ? 36 : 28), compact ? 54 : 62, 0.92));
  parts.push(endMeasure(movable, gy + (compact ? 102 : 104)));
  // Fixed occupancy as an anchored mass in the same time field.
  const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, x, w);
  parts.push(anchored(fixed, gy + (compact ? 205 : 174), compact ? 52 : 60));
  // Recurrence is categorical repetition, so it is isolated from the continuous time axis.
  const sy = gy + (compact ? 365 : 290);
  const insetX = x + 18;
  const insetY = sy - 22;
  const sourceX = insetX + 22;
  const copyX = insetX + (compact ? 240 : 330);
  const copyYs = [sy + 2, sy + 48, sy + 94];
  parts.push(rect(insetX, insetY, compact ? 390 : 520, 150, 18, 'class="surface2"'));
  parts.push(rect(sourceX, sy + 42, 54, 54, 10, 'fill="none" stroke="#0b7f66" stroke-width="4" stroke-dasharray="8 7"'));
  copyYs.forEach((cy) => {
    parts.push(`<path d="M ${sourceX + 54} ${sy + 69} C ${sourceX + 96} ${sy + 69}, ${copyX - 54} ${cy + 16}, ${copyX - 5} ${cy + 16}" fill="none" stroke="#0b7f66" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8" opacity=".75"/>`);
    parts.push(arrowHeadRight(copyX - 3, cy + 16, "#0b7f66"));
    parts.push(rect(copyX, cy, 54, 32, 9, 'class="success" opacity=".9"'));
  });
  // Deadline is a hard vertical wall crossing the field.
  const dx = scaleX("17:00", x, w);
  parts.push(deadlineWall(dx, gy - 22, gy + gh + 8));
  parts.push(verbal([
    text(movable.x + 8, gy + (compact ? 28 : 18), t.release, 'font-size="16" class="primary"'),
    text(compact ? fixed.x + fixed.width : fixed.x + 10, gy + (compact ? 194 : 164), t.fixed, `${compact ? 'text-anchor="end" ' : ''}font-size="15" class="muted"`),
    text(insetX + 22, insetY + 24, t.week, 'font-size="15" class="success"'),
    text(dx - 12, gy + gh + 34, t.deadline, 'text-anchor="end" font-size="16" class="dangerText"'),
  ].join("")));
  parts.push("</svg>");
  return parts.join("");
}

function constraintsToPlacement(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 980 : 900;
  const parts = [svgOpen(width, height, t.placementTitle, t.placementSubtitle, locale), titleBlock(locale, t.placementTitle, t.placementSubtitle, width, compact)];
  const panelY = compact ? 132 : 190;
  const panelH = compact ? 330 : 480;
  const rangeStart = "09:30";
  const rangeEnd = "17:00";
  function placementPanel(px: number, py: number, pw: number, placed: boolean): string {
    const ix = px + 34;
    const iw = pw - 68;
    const laneY = py + Math.round(ph * 0.46);
    const blockH = compact ? 54 : 70;
    const out = [rect(px, py, pw, ph, 28, 'class="surface" filter="url(#soft)"')];
    out.push(grid(ix, py + 70, iw, ph - 134, ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"], rangeStart, rangeEnd, false));
    // A shallow top and bottom edge make the open channel spatial rather than textual.
    out.push(rect(ix, laneY - 20, iw, 8, 4, 'class="surface2"'));
    out.push(rect(ix, laneY + blockH + 12, iw, 12, 6, 'class="surface2"'));
    const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, ix, iw, rangeStart, rangeEnd);
    const review = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, ix, iw, rangeStart, rangeEnd);
    const movable = spanX("11:00", "12:30", ix, iw, rangeStart, rangeEnd);
    out.push(rect(review.x, laneY, review.width, blockH, 10, 'fill="#6e7581" opacity=".34"'));
    if (placed) {
      out.push(movableSolid(movable, laneY, blockH));
    } else {
      out.push(movableGhost(movable, laneY - (compact ? 62 : 86), blockH, 0.5));
      out.push(`<path d="M ${movable.x + movable.width / 2} ${laneY - (compact ? 8 : 14)} C ${movable.x + movable.width / 2 - 18} ${laneY + 18}, ${movable.x + movable.width / 2 + 18} ${laneY + 32}, ${movable.x + movable.width / 2} ${laneY + 46}" fill="none" stroke="#5e6ad2" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10" opacity=".52"/>`);
    }
    out.push(anchored(fixed, laneY, blockH));
    out.push(deadlineWall(scaleX("17:00", ix, iw, rangeStart, rangeEnd), py + 82, py + ph - 48));
    return out.join("");
  }
  const ph = panelH;
  if (compact) {
    parts.push(placementPanel(36, panelY, 528, false));
    parts.push(placementPanel(36, 500, 528, true));
    parts.push(sequenceConnector(300, 470, true));
  } else {
    parts.push(placementPanel(100, panelY, 580, false));
    parts.push(placementPanel(760, panelY, 580, true));
    parts.push(sequenceConnector(714, panelY + 240));
  }
  parts.push(verbal(text(width / 2, height - 48, t.placementSubtitle, `text-anchor="middle" font-size="${compact ? 14 : 17}" class="muted"`)));
  parts.push("</svg>");
  return parts.join("");
}

function recurringSource(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 980 : 900;
  const parts = [svgOpen(width, height, t.recurringTitle, t.recurringSubtitle, locale), titleBlock(locale, t.recurringTitle, t.recurringSubtitle, width, compact)];
  const sx = compact ? 66 : 120;
  const sy = compact ? 220 : 235;
  const sw = compact ? 468 : 1200;
  const sh = compact ? 560 : 440;
  parts.push(rect(compact ? 28 : 70, compact ? 130 : 170, width - (compact ? 56 : 140), compact ? 720 : 590, 28, 'class="surface" filter="url(#soft)"'));
  // Categorical week columns. Spacing is identity/order, not elapsed time.
  const colW = sw / 7;
  for (let i = 0; i < 7; i += 1) {
    const cx = sx + i * colW;
    parts.push(line(cx, sy, cx, sy + sh, 'class="grid" stroke-width="1.5" opacity=".65"'));
    if (i === 1 || i === 3) {
      parts.push(rect(cx + 10, sy + 85, colW - 20, 54, 10, 'class="success" filter="url(#lift)"'));
      parts.push(rect(cx + 10, sy + 205, colW - 20, 54, 10, 'class="success" opacity=".9"'));
      parts.push(rect(cx + 10, sy + 325, colW - 20, 54, 10, 'class="success" opacity=".9"'));
    }
  }
  parts.push(line(sx + sw, sy, sx + sw, sy + sh, 'class="grid" stroke-width="1.5" opacity=".65"'));
  const sourceX = sx - (compact ? 4 : 18);
  const sourceY = sy + sh + (compact ? 72 : 72);
  const targetX = sx + colW * 2;
  parts.push(rect(sourceX, sourceY, compact ? 96 : 128, 54, 12, 'fill="none" stroke="#0b7f66" stroke-width="4" stroke-dasharray="9 8"'));
  for (const col of [1, 3]) {
    const cx = sx + col * colW + colW / 2;
    const trunkX = cx - colW / 2 + 4;
    const copyLeft = cx - colW / 2 + 10;
    parts.push(`<path d="M ${sourceX + (compact ? 96 : 128)} ${sourceY + 27} C ${targetX} ${sourceY + 40}, ${trunkX} ${sy + sh + 34}, ${trunkX} ${sy + 385}" fill="none" stroke="#0b7f66" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="2 10" opacity=".75"/>`);
    parts.push(arrowHeadUp(trunkX, sy + 385, "#0b7f66"));
    parts.push(line(trunkX, sy + 112, trunkX, sy + 352, 'stroke="#0b7f66" stroke-width="2.5" stroke-dasharray="2 8" opacity=".7"'));
    for (const copyCenterY of [sy + 112, sy + 232, sy + 352]) {
      parts.push(line(trunkX, copyCenterY, copyLeft - 3, copyCenterY, 'stroke="#0b7f66" stroke-width="2.5" stroke-dasharray="2 6" opacity=".75"'));
      parts.push(arrowHeadRight(copyLeft - 2, copyCenterY, "#0b7f66"));
    }
  }
  parts.push(verbal([
    text(sourceX, sourceY - 18, t.recurrenceInput, 'font-size="16" class="success" font-weight="700"'),
    text(sx + colW * 2, sy - 24, t.week, `text-anchor="middle" font-size="${compact ? 14 : 17}" class="success"`),
  ].join("")));
  parts.push("</svg>");
  return parts.join("");
}

function executionLifecycle(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 980 : 900;
  const parts = [svgOpen(width, height, t.executionTitle, t.executionSubtitle, locale), titleBlock(locale, t.executionTitle, t.executionSubtitle, width, compact)];
  const x = compact ? 58 : 150;
  const w = compact ? 484 : 1140;
  const rangeStart = "10:00";
  const rangeEnd = "11:30";
  const y = compact ? 260 : 315;
  const laneH = compact ? 70 : 88;
  parts.push(rect(compact ? 28 : 80, compact ? 150 : 190, width - (compact ? 56 : 160), compact ? 590 : 520, 28, 'class="surface" filter="url(#soft)"'));
  parts.push(grid(x, y - 70, w, 330, ["10:00", "10:15", "10:30", "10:45", "11:00", "11:15", "11:30"], rangeStart, rangeEnd));
  const plannedPos = spanX("10:00", "11:00", x, w, rangeStart, rangeEnd);
  const a = spanX(SAMPLE.actualA.start, SAMPLE.actualA.end, x, w, rangeStart, rangeEnd);
  const pause = spanX(SAMPLE.pause.start, SAMPLE.pause.end, x, w, rangeStart, rangeEnd);
  const b = spanX(SAMPLE.actualB.start, SAMPLE.actualB.end, x, w, rangeStart, rangeEnd);
  parts.push(planned(plannedPos, y, laneH));
  parts.push(observed(a, pause, b, y, laneH));
  // Deviation is a measurable displacement, not a caption.
  const pEnd = scaleX("11:00", x, w, rangeStart, rangeEnd);
  const aEnd = scaleX("11:10", x, w, rangeStart, rangeEnd);
  parts.push(line(pEnd, y + laneH + 42, aEnd, y + laneH + 42, 'stroke="#ef4444" stroke-width="4"'));
  parts.push(line(pEnd, y + laneH + 32, pEnd, y + laneH + 52, 'stroke="#ef4444" stroke-width="4"'));
  parts.push(line(aEnd, y + laneH + 32, aEnd, y + laneH + 52, 'stroke="#ef4444" stroke-width="4"'));
  // Boundary ticks make start/pause/resume/finish visible without a legend.
  for (const time of [SHARED_SAMPLE.disruption.started, SHARED_SAMPLE.disruption.paused, SHARED_SAMPLE.disruption.resumed, SHARED_SAMPLE.disruption.finished]) {
    const tx = scaleX(time, x, w, rangeStart, rangeEnd);
    parts.push(line(tx, y - 22, tx, y + laneH + 22, 'stroke="#b45309" stroke-width="2.5" stroke-dasharray="4 5" opacity=".72"'));
  }
  parts.push(verbal(text(x, y - 104, t.zoom, 'class="subtle mono" font-size="16"')));
  parts.push("</svg>");
  return parts.join("");
}

function replanning(locale: Locale, compact = false): string {
  const t = TEXT[locale];
  const width = compact ? 600 : 1440;
  const height = compact ? 980 : 900;
  const parts = [svgOpen(width, height, t.replanningTitle, t.replanningSubtitle, locale), titleBlock(locale, t.replanningTitle, t.replanningSubtitle, width, compact)];
  function replanPanel(px: number, py: number, pw: number, phase: "before" | "after"): string {
    const ph = compact ? 330 : 480;
    const ix = px + 34;
    const iw = pw - 68;
    const laneY = py + Math.round(ph * 0.46);
    const blockH = compact ? 54 : 68;
    const rangeStart = "10:00";
    const rangeEnd = "14:00";
    const out = [rect(px, py, pw, ph, 28, 'class="surface" filter="url(#soft)"')];
    out.push(grid(ix, py + 68, iw, ph - 132, ["10:00", "11:00", "12:00", "13:00", "14:00"], rangeStart, rangeEnd));
    out.push(miniContext(ix + iw * 0.12, py + 18, iw * 0.76, phase));
    const review = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, ix, iw, rangeStart, rangeEnd);
    const before = spanX(SAMPLE.movableBefore.start, SAMPLE.movableBefore.end, ix, iw, rangeStart, rangeEnd);
    const after = spanX(SAMPLE.movableAfter.start, SAMPLE.movableAfter.end, ix, iw, rangeStart, rangeEnd);
    const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, ix, iw, rangeStart, rangeEnd);
    const a = spanX(SAMPLE.actualA.start, SAMPLE.actualA.end, ix, iw, rangeStart, rangeEnd);
    const pause = spanX(SAMPLE.pause.start, SAMPLE.pause.end, ix, iw, rangeStart, rangeEnd);
    const b = spanX(SAMPLE.actualB.start, SAMPLE.actualB.end, ix, iw, rangeStart, rangeEnd);
    if (phase === "before") {
      out.push(planned(review, laneY, blockH));
      out.push(movableGhost(before, laneY, blockH, 0.92));
    } else {
      out.push(planned(review, laneY, blockH, "#6e7581"));
      out.push(movableGhost(before, laneY, blockH, 0.3));
      out.push(observed(a, pause, b, laneY, blockH));
      out.push(movableGhostOutline(before, laneY, blockH, 0.74));
      out.push(pressureAt(b.x + b.width, laneY, blockH));
      out.push(motionEchoes(before, after, laneY, blockH));
      out.push(movableSolid(after, laneY, blockH));
      out.push(movableGhostOutline(before, laneY, blockH, 0.7));
    }
    out.push(anchored(fixed, laneY, blockH));
    return out.join("");
  }
  if (compact) {
    parts.push(replanPanel(36, 132, 528, "before"));
    parts.push(replanPanel(36, 500, 528, "after"));
    parts.push(sequenceConnector(300, 470, true));
  } else {
    parts.push(replanPanel(100, 190, 580, "before"));
    parts.push(replanPanel(760, 190, 580, "after"));
    parts.push(sequenceConnector(714, 430));
  }
  parts.push(verbal(text(width / 2, height - 48, t.replanningSubtitle, `text-anchor="middle" font-size="${compact ? 14 : 17}" class="muted"`)));
  parts.push("</svg>");
  return parts.join("");
}

function ogSvg(locale: Locale): string {
  const t = TEXT[locale];
  const width = 1200;
  const height = 630;
  const x = 78;
  const w = 1044;
  const parts = [svgOpen(width, height, t.ogTitle, t.ogClaim, locale)];
  parts.push(rect(0, 0, width, height, 0, 'class="surface"'));
  parts.push(verbal(text(72, 104, t.ogTitle, 'font-size="48" font-weight="800" letter-spacing="-1"') + text(72, 148, t.ogClaim, 'class="muted" font-size="24"')));
  const y = 285;
  const h = 84;
  parts.push(grid(x, 218, w, 236, ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"], "07:00", "17:00", false));
  parts.push(rect(x, y + h + 32, w, 18, 9, 'class="surface2"'));
  const before = spanX(SAMPLE.movableBefore.start, SAMPLE.movableBefore.end, x, w);
  const after = spanX(SAMPLE.movableAfter.start, SAMPLE.movableAfter.end, x, w);
  const review = spanX(SAMPLE.reviewBefore.start, SAMPLE.reviewBefore.end, x, w);
  const a = spanX(SAMPLE.actualA.start, SAMPLE.actualA.end, x, w);
  const pause = spanX(SAMPLE.pause.start, SAMPLE.pause.end, x, w);
  const b = spanX(SAMPLE.actualB.start, SAMPLE.actualB.end, x, w);
  const fixed = spanX(SAMPLE.fixed.start, SAMPLE.fixed.end, x, w);
  parts.push(planned(review, y, h, "#6e7581"));
  parts.push(movableGhost(before, y, h, 0.32));
  parts.push(observed(a, pause, b, y, h));
  parts.push(movableGhostOutline(before, y, h, 0.78));
  parts.push(pressureAt(b.x + b.width, y, h));
  parts.push(motionEchoes(before, after, y, h));
  parts.push(movableSolid(after, y, h));
  parts.push(movableGhostOutline(before, y, h, 0.68));
  parts.push(anchored(fixed, y, h));
  parts.push(deadlineWall(scaleX("17:00", x, w), 218, 472));
  parts.push(verbal(text(scaleX("17:00", x, w) - 16, 500, t.deadline, 'text-anchor="end" font-size="17" class="dangerText"') + text(72, 586, t.specification, 'class="subtle" font-size="14" font-weight="700" letter-spacing="1.4"')));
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
  writeFileSync(join(OUT_DIR, `${item.base}.svg`), `${item.desktop("en")}\n`);
  writeFileSync(join(OUT_DIR, `${item.base}-ja.svg`), `${item.desktop("ja")}\n`);
  console.log(`generated ${item.base}.svg and ${item.base}-ja.svg`);
  if (item.compact) {
    writeFileSync(join(OUT_DIR, `${item.base}-compact.svg`), `${item.compact("en")}\n`);
    writeFileSync(join(OUT_DIR, `${item.base}-compact-ja.svg`), `${item.compact("ja")}\n`);
    console.log(`generated ${item.base}-compact.svg and ${item.base}-compact-ja.svg`);
  }
}

writeFileSync(join(OUT_DIR, "product-overview-og.svg"), `${ogSvg("en")}\n`);
writeFileSync(join(OUT_DIR, "product-overview-og-ja.svg"), `${ogSvg("ja")}\n`);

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


// Concrete use-case captures. The abstract specification diagrams above remain
// auxiliary material; these raster assets are the public representative image
// and social/OG rendering. They are captured from the static public page so the
// committed image matches the shipped composition instead of a divergent mock.
const siteBuild = Bun.spawnSync({
  cmd: ["bun", "scripts/build-site.mts"],
  stdout: "inherit",
  stderr: "inherit",
});
if (siteBuild.exitCode !== 0) {
  throw new Error(`site build failed with exit code ${siteBuild.exitCode}`);
}

const DIST_DIR = join(import.meta.dir, "..", "site", "dist");
const useCaseMarkup = {
  en: renderToStaticMarkup(createElement(UseCaseVisual, { lang: "en" })),
  ja: renderToStaticMarkup(createElement(UseCaseVisual, { lang: "ja" })),
} as const;
function useCasePreviewHtml(locale: Locale): string {
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/site.css"></head><body class="font-sans antialiased" style="margin:0;background:var(--background)"><div style="width:min(1152px,100%);margin:0 auto">${useCaseMarkup[locale]}</div></body></html>`;
}
const staticServer = Bun.serve({
  port: 0,
  fetch(request) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/usecase-preview/en" || pathname === "/usecase-preview/ja") {
      const locale = pathname.endsWith("/ja") ? "ja" : "en";
      return new Response(useCasePreviewHtml(locale), { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (pathname.endsWith("/")) pathname += "index.html";
    else if (!pathname.includes(".")) pathname += "/index.html";
    const filePath = join(DIST_DIR, pathname);
    if (!existsSync(filePath)) return new Response("not found", { status: 404 });
    return new Response(Bun.file(filePath));
  },
});

const captureBrowser = await chromium.launch({ headless: true });
try {
  for (const locale of ["en", "ja"] as const) {
    const suffix = locale === "ja" ? "-ja" : "";
    const page = await captureBrowser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(`http://127.0.0.1:${staticServer.port}${locale === "ja" ? "/ja/" : "/"}`, { waitUntil: "networkidle" });
    await page.screenshot({ path: join(OUT_DIR, `product-first-view${suffix}.png`) });
    await page.goto(`http://127.0.0.1:${staticServer.port}/usecase-preview/${locale}`, { waitUntil: "networkidle" });
    await page.locator("figure").first().screenshot({ path: join(OUT_DIR, `product-usecase${suffix}.png`) });
    await page.close();

    const mobilePage = await captureBrowser.newPage({ viewport: { width: 390, height: 844 } });
    await mobilePage.goto(`http://127.0.0.1:${staticServer.port}${locale === "ja" ? "/ja/" : "/"}`, { waitUntil: "networkidle" });
    await mobilePage.screenshot({ path: join(OUT_DIR, `product-first-view-mobile${suffix}.png`) });
    await mobilePage.goto(`http://127.0.0.1:${staticServer.port}/usecase-preview/${locale}`, { waitUntil: "networkidle" });
    await mobilePage.locator("figure").first().screenshot({ path: join(OUT_DIR, `product-usecase-mobile${suffix}.png`) });
    await mobilePage.close();

    const source = readFileSync(join(OUT_DIR, `product-usecase${suffix}.png`)).toString("base64");
    const ogPage = await captureBrowser.newPage({ viewport: { width: 1200, height: 675 } });
    await ogPage.setContent(`<!doctype html><html><body style="margin:0;background:#f7f8f8;position:relative;overflow:hidden"><img alt="" src="data:image/png;base64,${source}" style="position:absolute;left:24px;top:42px;width:1152px;height:auto;display:block" /></body></html>`);
    await ogPage.waitForTimeout(100);
    await ogPage.screenshot({ path: join(OUT_DIR, `product-usecase-og${suffix}.png`) });
    await ogPage.close();
  }
} finally {
  await captureBrowser.close();
  staticServer.stop(true);
}
console.log("generated first-view, product-usecase PNGs, and product-usecase-og PNGs");
