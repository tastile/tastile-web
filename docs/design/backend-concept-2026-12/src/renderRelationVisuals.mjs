import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.join(root, 'out');
fs.mkdirSync(outDir, { recursive: true });

function outPathFor(name) {
  const group = name.startsWith('execution') || name.startsWith('adjustment') || name.startsWith('declaration') ? 'execution'
    : name.startsWith('explanation') || name.startsWith('resolution') ? 'explanation' : 'concepts';
  const dir = path.join(outDir, group);
  fs.mkdirSync(dir, { recursive: true });
  return path.join(dir, name);
}


const INK = '#172033';
const MUTED = '#687184';
const PAPER = '#f7f4ed';
const PANEL = '#fffdf8';
const LINE = '#d8d3c7';
const BLUE = '#3867d6';
const BLUE_DARK = '#254a9f';
const BLUE_LIGHT = '#c7d6ff';
const MINT = '#1e9e77';
const MINT_LIGHT = '#c9eee1';
const AMBER = '#c98712';
const AMBER_LIGHT = '#f4e5bf';
const RED = '#c93d55';
const RED_LIGHT = '#f6d4da';
const GRAY = '#8e97a3';
const GRAY_LIGHT = '#e5e7eb';
const FONT = "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function txt(x, y, value, o = {}) {
  const { size = 20, weight = 500, fill = INK, anchor = 'start', opacity = 1, spacing } = o;
  const attrs = [`x="${x}"`, `y="${y}"`, `font-family="${FONT}"`, `font-size="${size}"`, `font-weight="${weight}"`, `fill="${fill}"`, `text-anchor="${anchor}"`, `opacity="${opacity}"`];
  if (spacing !== null && spacing !== undefined) attrs.push(`letter-spacing="${spacing}"`);
  return `<text ${attrs.join(' ')}>${esc(value)}</text>`;
}
function rect(x, y, w, h, fill, o = {}) {
  const { rx = 0, stroke = 'none', sw = 1, opacity = 1, dash } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
function line(x1, y1, x2, y2, stroke = INK, o = {}) {
  const { sw = 2, dash, opacity = 1, marker = false } = o;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ''}${marker ? ' marker-end="url(#arrow)"' : ''}/>`;
}
function pathEl(d, stroke = INK, o = {}) {
  const { sw = 2, fill = 'none', dash, opacity = 1, marker = false } = o;
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ''}${marker ? ' marker-end="url(#arrow)"' : ''}/>`;
}
function circle(cx, cy, r, fill, o = {}) {
  const { stroke = 'none', sw = 1, opacity = 1 } = o;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
}
function defs() {
  return `
  <pattern id="hatchBlue" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="8" height="8" fill="${BLUE_LIGHT}"/>
    <line x1="0" y1="0" x2="0" y2="8" stroke="${BLUE}" stroke-width="2" opacity="0.65"/>
  </pattern>
  <pattern id="hatchRed" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="8" height="8" fill="${RED_LIGHT}"/>
    <line x1="0" y1="0" x2="0" y2="8" stroke="${RED}" stroke-width="2" opacity="0.7"/>
  </pattern>
  <pattern id="hatchGray" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="8" height="8" fill="${GRAY_LIGHT}"/>
    <line x1="0" y1="0" x2="0" y2="8" stroke="${GRAY}" stroke-width="1.5" opacity="0.55"/>
  </pattern>
  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M 0 0 L 10 5 L 0 10 z" fill="${INK}"/>
  </marker>`;
}
function svgWrap(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs()}</defs><rect width="${width}" height="${height}" fill="${PAPER}"/>${body}</svg>`;
}
function legendSwatch(x, y, fill, label, o = {}) {
  return rect(x, y - 15, 34, 18, fill, { rx: 5, stroke: o.stroke ?? 'none', sw: o.sw ?? 1, dash: o.dash, opacity: o.opacity ?? 1 }) + txt(x + 44, y, label, { size: 16, weight: 700, fill: MUTED });
}
function tickMarks(x, y, width, minutes, scale, color = 'rgba(255,255,255,.55)') {
  let s = '';
  for (let m = 30; m < minutes; m += 30) {
    const xx = x + m * scale;
    s += line(xx, y + 5, xx, y + 34, color, { sw: 1.5, opacity: 0.8 });
  }
  return s;
}

function conceptVisual(diagnostic = false) {
  const W = 1920, H = 1080;
  const scale = 1.5; // px per minute, shared by source quantities and placed durations
  const demandX = 110;
  const fieldX = 680;
  const gap = 20;
  const eveningW = 180 * scale;
  const ex = [fieldX, fieldX + eveningW + gap, fieldX + (eveningW + gap) * 2, fieldX + (eveningW + gap) * 3];
  let s = '';

  if (!diagnostic) {
    s += txt(90, 68, 'Tastile', { size: 27, weight: 800 });
    s += circle(252, 53, 7, BLUE) + circle(270, 53, 7, MINT) + circle(288, 53, 7, AMBER) + txt(308, 62, 'identity', { size: 16, weight: 700, fill: MUTED });
    s += legendSwatch(430, 62, GRAY_LIGHT, 'declared', { stroke: MUTED, sw: 3, opacity: 0.35 });
    s += legendSwatch(590, 62, MUTED, 'placed');
    s += legendSwatch(720, 62, GRAY_LIGHT, 'fixed', { stroke: GRAY, sw: 2 });
    s += legendSwatch(850, 62, 'url(#hatchRed)', 'shortage', { stroke: RED, sw: 2 });
  }

  // Connect declared quantities to materialized placements without turning the declaration into a schedule.
  function connect(x1, y1, x2, y2, color) {
    return pathEl(`M ${x1} ${y1} C ${x1 + 135} ${y1}, ${x2 - 135} ${y2}, ${x2} ${y2}`, color, { sw: 13, opacity: 0.13 })
      + pathEl(`M ${x1} ${y1} C ${x1 + 135} ${y1}, ${x2 - 135} ${y2}, ${x2} ${y2}`, color, { sw: 2.5, dash: '5 6', opacity: 0.55 });
  }

  // Report: a 240-minute requirement becomes several proportional placements inside evening windows.
  const days = ['Tue', 'Wed', 'Thu', 'Fri'];
  const ey = 190;
  s += txt(90, 152, 'report', { size: 19, weight: 850, fill: BLUE_DARK });
  for (let i = 0; i < 4; i++) {
    const x = ex[i];
    s += txt(x, ey - 22, days[i], { size: 17, weight: 800, fill: MUTED });
    s += rect(x, ey, eveningW, 176, PANEL, { rx: 18, stroke: LINE, sw: 2 });
    s += txt(x, ey - 4, '19:00', { size: 12, fill: MUTED });
    s += txt(x + eveningW, ey - 4, '22:00', { size: 12, fill: MUTED, anchor: 'end' });
    for (const hh of [20, 21]) {
      const xx = x + (hh - 19) * 60 * scale;
      s += line(xx, ey + 5, xx, ey + 171, LINE, { sw: 1, opacity: 0.75 });
    }
  }

  const reportY = 212;
  const reportW = 240 * scale;
  s += rect(demandX, reportY, reportW, 58, BLUE_LIGHT, { rx: 16, stroke: BLUE, sw: 4, opacity: 0.42 });
  s += txt(demandX, reportY - 14, '240', { size: 23, weight: 900, fill: BLUE_DARK });
  s += txt(demandX + reportW, reportY - 14, '45–90', { size: 15, weight: 800, fill: BLUE_DARK, anchor: 'end' });
  for (const boundary of [60, 150]) {
    const xx = demandX + boundary * scale;
    s += line(xx, reportY + 5, xx, reportY + 53, BLUE, { sw: 2, opacity: 0.65 });
  }

  const placements = [
    { day: 1, minutes: 60, sourceStart: 0 },
    { day: 2, minutes: 90, sourceStart: 60 },
    { day: 3, minutes: 90, sourceStart: 150 },
  ];
  for (const p of placements) {
    const x = ex[p.day];
    const w = p.minutes * scale;
    const y = ey + 98;
    s += rect(x, y, w, 62, BLUE, { rx: 13 });
    s += tickMarks(x, y, w, p.minutes, scale);
    s += txt(x + w / 2, y + 40, String(p.minutes), { size: 20, weight: 850, fill: 'white', anchor: 'middle' });
    const sx = demandX + (p.sourceStart + p.minutes / 2) * scale;
    s += connect(sx, reportY + 58, x + 5, y + 31, BLUE);
  }
  // The deadline is outside the displayed work window; the broken axis keeps that discontinuity visible.
  const endX = ex[3] + eveningW;
  s += line(endX + 8, ey + 24, endX + 22, ey + 66, MUTED, { sw: 3, opacity: 0.85 });
  s += line(endX + 20, ey + 24, endX + 34, ey + 66, MUTED, { sw: 3, opacity: 0.85 });
  s += line(endX + 52, ey + 6, endX + 52, ey + 170, BLUE_DARK, { sw: 4 });
  s += txt(endX + 44, ey + 28, 'Fri 23:59', { size: 15, weight: 800, fill: BLUE_DARK, anchor: 'end' });

  // Language: a repeated 30-minute declaration generates two identical concrete occurrences.
  const ly = 486;
  s += txt(90, ly - 18, 'language', { size: 19, weight: 850, fill: MINT });
  const lbarW = 30 * scale;
  const l1x = demandX;
  const l2x = demandX + 90;
  s += rect(l1x, ly, lbarW, 40, MINT_LIGHT, { rx: 12, stroke: MINT, sw: 3, opacity: 0.6 });
  s += rect(l2x, ly, lbarW, 40, MINT_LIGHT, { rx: 12, stroke: MINT, sw: 3, opacity: 0.6 });
  s += pathEl(`M ${l1x + lbarW + 8} ${ly + 20} C ${l1x + lbarW + 28} ${ly - 8}, ${l2x - 28} ${ly - 8}, ${l2x - 8} ${ly + 20}`, MINT, { sw: 2.5, dash: '4 5', opacity: 0.8 });
  s += txt(demandX + 155, ly + 28, '30 ×2', { size: 21, weight: 900, fill: MINT });

  const morningW = 45 * scale;
  const morningCenters = [fieldX + 100, fieldX + 500];
  const morningLabels = ['Tue', 'Thu'];
  for (let i = 0; i < 2; i++) {
    const x = morningCenters[i];
    s += txt(x, ly - 58, morningLabels[i], { size: 17, weight: 800, fill: MUTED });
    s += rect(x, ly - 12, morningW, 142, PANEL, { rx: 15, stroke: LINE, sw: 2 });
    s += txt(x, ly - 30, '07:00', { size: 12, fill: MUTED });
    const slotX = x + 10 * scale;
    const outY = ly + 64;
    s += rect(slotX, outY, lbarW, 48, MINT, { rx: 10 });
    s += txt(slotX + lbarW / 2, outY + 31, '30', { size: 15, weight: 850, fill: 'white', anchor: 'middle' });
    const sourceX = (i === 0 ? l1x : l2x) + lbarW / 2;
    s += line(slotX, outY - 13, slotX, outY - 3, MINT, { sw: 2.5 });
    s += txt(slotX + lbarW / 2, outY - 17, '07:10', { size: 11, weight: 800, fill: MINT, anchor: 'middle' });
    s += connect(sourceX, ly + 42, slotX + 4, outY + 24, MINT);
  }

  // Bank: the 45-minute requirement is compared with the only 30-minute opening left by fixed facts.
  const by = 742;
  s += txt(90, by - 18, 'bank', { size: 19, weight: 850, fill: AMBER });
  const bankW = 45 * scale;
  s += rect(demandX, by, bankW, 42, AMBER_LIGHT, { rx: 12, stroke: AMBER, sw: 3, opacity: 0.85 });
  s += txt(demandX + 100, by + 30, '45', { size: 22, weight: 900, fill: AMBER });

  const satX = fieldX;
  const satY = by - 30;
  const satW = 180 * scale;
  s += txt(satX, satY - 36, 'Sat', { size: 17, weight: 800, fill: MUTED });
  s += txt(satX, satY - 12, '09:00', { size: 12, fill: MUTED });
  s += txt(satX + satW, satY - 12, '12:00', { size: 12, fill: MUTED, anchor: 'end' });
  s += rect(satX, satY, satW, 90, PANEL, { rx: 16, stroke: LINE, sw: 2 });
  const errandW = 150 * scale;
  const gapW = 30 * scale;
  s += rect(satX, satY + 15, errandW, 60, 'url(#hatchGray)', { rx: 10, stroke: GRAY, sw: 2 });
  s += txt(satX + errandW / 2, satY + 52, 'fixed', { size: 16, weight: 800, fill: MUTED, anchor: 'middle' });
  s += rect(satX + errandW, satY + 15, gapW, 60, 'white', { stroke: LINE, sw: 1.5 });
  s += txt(satX + errandW + gapW / 2, satY + 52, '30', { size: 14, weight: 850, fill: INK, anchor: 'middle' });

  const cmpY = satY + 126;
  const reqX = satX + errandW;
  s += rect(reqX, cmpY, bankW, 34, 'white', { rx: 10, stroke: AMBER, sw: 3, opacity: 1 });
  s += rect(reqX + gapW, cmpY, bankW - gapW, 34, 'url(#hatchRed)', { stroke: RED, sw: 2 });
  s += line(reqX + gapW, cmpY, reqX + gapW, cmpY + 34, RED, { sw: 2 });
  s += txt(reqX + bankW + 12, cmpY + 24, '15', { size: 16, weight: 900, fill: RED });
  s += line(reqX, cmpY - 8, reqX, satY + 91, LINE, { sw: 1.5, dash: '4 5' });
  s += connect(demandX + bankW, by + 21, reqX + 5, cmpY + 17, AMBER);

  if (!diagnostic) {
    const rx = 1640, ry = 70;
    s += rect(rx, ry - 18, 30 * scale, 12, INK, { rx: 4, opacity: 0.85 });
    s += txt(rx + 30 * scale + 10, ry - 5, '30 min', { size: 14, weight: 700, fill: MUTED });
  }

  return svgWrap(W, H, s);
}

function executionVisual(diagnostic = false) {
  const W = 1920, H = 1080;
  const scale = 4; // px per minute, shared across both day panels and all durations
  const panelW = 180 * scale;
  const thuX = 170;
  const friX = 1010;
  let s = '';

  if (!diagnostic) {
    s += txt(90, 66, 'Tastile', { size: 27, weight: 800 });
    s += legendSwatch(250, 60, BLUE_DARK, 'fact');
    s += legendSwatch(360, 60, BLUE_LIGHT, 'plan', { stroke: BLUE, sw: 2, opacity: 0.65 });
    s += legendSwatch(490, 60, 'url(#hatchBlue)', 'carried', { stroke: BLUE, sw: 2 });
    s += legendSwatch(640, 60, 'url(#hatchGray)', 'pause', { stroke: GRAY, sw: 2 });
  }

  function dayPanel(x, label) {
    let out = txt(x, 132, label, { size: 19, weight: 800, fill: MUTED });
    out += txt(x, 158, '19:00', { size: 14, fill: MUTED });
    out += txt(x + panelW, 158, '22:00', { size: 14, fill: MUTED, anchor: 'end' });
    for (const yy of [196, 438, 720]) {
      out += rect(x, yy, panelW, 96, PANEL, { rx: 16, stroke: LINE, sw: 2 });
      for (const hh of [20, 21]) {
        const xx = x + (hh - 19) * 60 * scale;
        out += line(xx, yy + 4, xx, yy + 92, LINE, { sw: 1, opacity: 0.75 });
      }
    }
    return out;
  }
  s += dayPanel(thuX, 'Thu');
  s += dayPanel(friX, 'Fri');

  const rows = [
    { y: 196, label: 'plan' },
    { y: 438, label: 'fact' },
    { y: 720, label: 'future' },
  ];
  for (const r of rows) s += txt(90, r.y + 58, r.label, { size: 18, weight: 800, fill: MUTED });

  function hbracket(x1, x2, y, labelText, color = BLUE_DARK) {
    return line(x1, y, x2, y, color, { sw: 2.5 })
      + line(x1, y, x1, y + 7, color, { sw: 2.5 })
      + line(x2, y, x2, y + 7, color, { sw: 2.5 })
      + txt((x1 + x2) / 2, y - 7, labelText, { size: 14, weight: 900, fill: color, anchor: 'middle' });
  }

  // Initial plan: two identical 90-minute placements.
  for (const x of [thuX, friX]) {
    s += rect(x, rows[0].y + 20, 90 * scale, 56, BLUE_LIGHT, { rx: 13, stroke: BLUE, sw: 2.5, opacity: 0.65 });
    s += txt(x + 45 * scale, rows[0].y + 56, '90', { size: 21, weight: 850, fill: BLUE_DARK, anchor: 'middle' });
  }

  // Observed Thursday execution: the light plan footprint remains behind immutable facts.
  const fy = rows[1].y + 20;
  s += rect(thuX, fy, 90 * scale, 56, BLUE_LIGHT, { rx: 13, stroke: BLUE, sw: 2, opacity: 0.12 });
  const segs = [
    { start: 12, minutes: 23, label: '23' },
    { start: 45, minutes: 47, label: '47' },
  ];
  for (const seg of segs) {
    s += rect(thuX + seg.start * scale, fy, seg.minutes * scale, 56, BLUE_DARK, { rx: 8 });
    s += txt(thuX + (seg.start + seg.minutes / 2) * scale, fy + 35, seg.label, { size: 15, weight: 850, fill: 'white', anchor: 'middle' });
  }
  s += rect(thuX + 35 * scale, fy + 5, 10 * scale, 46, 'url(#hatchGray)', { rx: 5, stroke: GRAY, sw: 1.5 });
  s += txt(thuX + 12 * scale, fy - 8, '19:12', { size: 13, weight: 700, fill: MUTED });
  s += txt(thuX + 92 * scale, fy - 8, '20:32', { size: 13, weight: 700, fill: MUTED, anchor: 'end' });

  // Quantity lane: non-contiguous active facts are aggregated as amount, separate from time position.
  const qx = thuX + 140;
  const qy = fy + 106;
  s += txt(90, qy + 24, 'quantity', { size: 17, weight: 800, fill: MUTED });
  s += hbracket(qx, qx + 90 * scale, qy - 14, '90');
  s += rect(qx, qy, 70 * scale, 34, BLUE_DARK, { rx: 9 });
  s += rect(qx + 70 * scale, qy, 20 * scale, 34, 'url(#hatchBlue)', { rx: 0, stroke: BLUE, sw: 2.5 });
  s += line(qx + 70 * scale, qy - 3, qx + 70 * scale, qy + 37, BLUE_DARK, { sw: 2 });
  s += txt(qx + 35 * scale, qy + 24, '70', { size: 16, weight: 900, fill: 'white', anchor: 'middle' });
  s += txt(qx + 80 * scale, qy + 24, '20', { size: 15, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  for (const seg of segs) {
    const sx = thuX + (seg.start + seg.minutes / 2) * scale;
    const tx = qx + (seg.start === 12 ? 18 : 52) * scale;
    s += pathEl(`M ${sx} ${fy + 60} C ${sx} ${fy + 82}, ${tx} ${qy - 26}, ${tx} ${qy - 2}`, BLUE, { sw: 2, dash: '4 5', opacity: 0.5 });
  }

  // Future Friday: the original 90 remains visible; 30 of it joins carried 20 inside the second 50.
  const py = rows[2].y + 20;
  s += rect(friX, py, 90 * scale, 56, BLUE, { rx: 13 });
  s += rect(friX + 90 * scale, py, 20 * scale, 56, 'url(#hatchBlue)', { rx: 0, stroke: BLUE, sw: 2.5 });
  s += line(friX + 60 * scale, py - 5, friX + 60 * scale, py + 61, 'white', { sw: 5, opacity: 0.95 });
  s += line(friX + 90 * scale, py - 5, friX + 90 * scale, py + 61, BLUE_DARK, { sw: 2, opacity: 0.75 });
  s += txt(friX + 30 * scale, py + 37, '60', { size: 21, weight: 900, fill: 'white', anchor: 'middle' });
  s += txt(friX + 75 * scale, py + 37, '30', { size: 18, weight: 900, fill: 'white', anchor: 'middle' });
  s += txt(friX + 100 * scale, py + 37, '+20', { size: 15, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += txt(friX + 45 * scale, py - 10, '90', { size: 14, weight: 850, fill: BLUE_DARK, anchor: 'middle' });
  s += hbracket(friX + 60 * scale, friX + 110 * scale, py - 30, '50');
  s += txt(friX + 55 * scale, py + 94, '110', { size: 17, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += line(friX, py + 74, friX + 110 * scale, py + 74, BLUE_DARK, { sw: 3 });
  s += line(friX, py + 74, friX, py + 82, BLUE_DARK, { sw: 3 });
  s += line(friX + 110 * scale, py + 74, friX + 110 * scale, py + 82, BLUE_DARK, { sw: 3 });

  // Continuity path: only the unexecuted quantity crosses into future composition.
  s += pathEl(`M ${qx + 90 * scale} ${qy + 17} C ${qx + 90 * scale + 190} ${qy + 62}, ${friX + 72 * scale} 660, ${friX + 100 * scale} ${py - 10}`, BLUE, { sw: 4, dash: '8 7', opacity: 0.55, marker: true });

  // Friday plan footprint in fact row stays empty: no observed fact is moved or overwritten.
  s += rect(friX, fy, 90 * scale, 56, BLUE_LIGHT, { rx: 13, stroke: BLUE, sw: 2, opacity: 0.1 });

  if (!diagnostic) {
    const rx = 1640, ry = 70;
    s += rect(rx, ry - 18, 30 * scale, 12, INK, { rx: 4, opacity: 0.85 });
    s += txt(rx + 30 * scale + 10, ry - 5, '30 min', { size: 14, weight: 700, fill: MUTED });
  }

  return svgWrap(W, H, s);
}

const outputs = [
  ['conceptOverviewV2.svg', conceptVisual(false)],
  ['conceptOverviewV2Diagnostic.svg', conceptVisual(true)],
  ['adjustmentV2.svg', executionVisual(false)],
  ['adjustmentV2Diagnostic.svg', executionVisual(true)],
];
for (const [name, svg] of outputs) fs.writeFileSync(outPathFor(name), svg);

const chromiumPath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch({
  ...(chromiumPath && fs.existsSync(chromiumPath) ? { executablePath: chromiumPath } : {}),
  headless: true,
});
for (const [name] of outputs) {
  const svgPath = outPathFor(name);
  const webpPath = svgPath.replace(/\.svg$/, '.webp');
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.goto(`file://${svgPath}`);
  await page.screenshot({ path: webpPath, timeout: 60000 });
  await page.close();
}
await browser.close();
console.log(`rendered ${outputs.length * 2} files to ${outDir}`);
