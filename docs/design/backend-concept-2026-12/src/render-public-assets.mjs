import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../..');
const publicDir = path.join(repoRoot, 'public/assets/product');
fs.mkdirSync(publicDir, { recursive: true });

const FONT = "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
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
const GRAY = '#8e97a3';
const GRAY_LIGHT = '#e5e7eb';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const txt = (x, y, value, o = {}) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${o.size ?? 18}" font-weight="${o.weight ?? 500}" fill="${o.fill ?? INK}" text-anchor="${o.anchor ?? 'start'}" opacity="${o.opacity ?? 1}" letter-spacing="${o.ls ?? 0}">${esc(value)}</text>`;
const rect = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 0}" fill="${fill}" stroke="${o.stroke ?? 'none'}" stroke-width="${o.sw ?? 1}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const line = (x1, y1, x2, y2, stroke = INK, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${o.sw ?? 2}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.marker ? ' marker-end="url(#arrow)"' : ''}/>`;
const pathEl = (d, stroke = INK, o = {}) => `<path d="${d}" fill="${o.fill ?? 'none'}" stroke="${stroke}" stroke-width="${o.sw ?? 2}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.marker ? ' marker-end="url(#arrow)"' : ''}/>`;
const svgWrap = (width, height, body, extraDefs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><pattern id="hatchGray" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${GRAY_LIGHT}"/><line x1="0" y1="0" x2="0" y2="8" stroke="${GRAY}" stroke-width="1.5" opacity="0.55"/></pattern><pattern id="hatchBlue" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${BLUE_LIGHT}"/><line x1="0" y1="0" x2="0" y2="8" stroke="${BLUE}" stroke-width="2" opacity="0.65"/></pattern><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${INK}"/></marker>${extraDefs}</defs>${body}</svg>`;

function connect(x1, y1, x2, y2, color) {
  return pathEl(`M ${x1} ${y1} C ${x1 + 100} ${y1}, ${x2 - 100} ${y2}, ${x2} ${y2}`, color, { sw: 9, opacity: 0.12 })
    + pathEl(`M ${x1} ${y1} C ${x1 + 100} ${y1}, ${x2 - 100} ${y2}, ${x2} ${y2}`, color, { sw: 2.1, dash: '5 6', opacity: 0.66, marker: true });
}

function declaration(x, y, color, light, title, amount, detail, barWidth) {
  let s = rect(x, y, 320, 116, PANEL, { rx: 20, stroke: color, sw: 2.4 });
  s += txt(x + 20, y + 34, title, { size: 17, weight: 850, fill: color });
  s += txt(x + 20, y + 61, detail, { size: 13.5, weight: 650, fill: MUTED });
  s += rect(x + 20, y + 76, barWidth, 20, light, { rx: 7, stroke: color, sw: 1.7, opacity: 0.8 });
  s += txt(x + 28 + barWidth, y + 92, amount, { size: 13, weight: 850, fill: color });
  return s;
}

function readmeVisual() {
  const W = 1600;
  const H = 900;
  let s = rect(0, 0, W, H, PAPER);
  s += txt(70, 82, 'LIFE REQUIREMENTS', { size: 15, weight: 900, fill: MUTED, ls: '2.8' });
  s += txt(640, 82, 'CORE RESOLUTION', { size: 15, weight: 900, fill: BLUE_DARK, ls: '2.8', anchor: 'middle' });
  s += txt(1000, 82, 'TIME STRUCTURE + JUDGMENT', { size: 15, weight: 900, fill: MUTED, ls: '2.8' });

  s += declaration(70, 128, BLUE_DARK, BLUE_LIGHT, 'Report', '240 min total', '45–90 min · due Fri 23:59', 252);
  s += declaration(70, 270, MINT, MINT_LIGHT, 'Language review', '30 min × Tue/Thu', 'recurring at 07:10', 42);
  s += declaration(70, 412, AMBER, AMBER_LIGHT, 'Bank / admin', '45 min required', 'before Sat 12:00', 63);
  s += declaration(70, 554, GRAY, 'url(#hatchGray)', 'Protected time', 'work · commute · sleep', 'fixed or already decided', 190);

  s += rect(585, 128, 110, 542, '#e9edfb', { rx: 32, stroke: '#c8d1f1', sw: 2 });
  s += txt(640, 196, 'Core', { size: 26, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += txt(640, 294, 'generate', { size: 15, weight: 850, fill: BLUE_DARK, anchor: 'middle' });
  s += line(618, 315, 662, 315, BLUE_DARK, { sw: 2.4, marker: true });
  s += txt(640, 424, 'place', { size: 15, weight: 850, fill: BLUE_DARK, anchor: 'middle' });
  s += line(618, 445, 662, 445, BLUE_DARK, { sw: 2.4, marker: true });
  s += txt(640, 578, 'explain', { size: 15, weight: 850, fill: RED, anchor: 'middle' });
  s += txt(640, 600, 'conflict', { size: 15, weight: 850, fill: RED, anchor: 'middle' });

  const x0 = 930;
  const scale = 1.1;
  const laneW = 180 * scale;
  const gap = 30;
  const xs = [x0, x0 + laneW + gap, x0 + (laneW + gap) * 2];
  const labels = ['Wed', 'Thu', 'Fri'];
  s += txt(x0, 128, 'Weekday evening window · 19:00–22:00', { size: 15, weight: 800, fill: MUTED });
  for (let i = 0; i < 3; i++) {
    const x = xs[i];
    s += txt(x, 164, labels[i], { size: 16, weight: 900, fill: MUTED });
    s += rect(x, 180, laneW, 128, PANEL, { rx: 18, stroke: LINE, sw: 2 });
    s += txt(x, 201, '19:00', { size: 11, fill: MUTED });
    s += txt(x + laneW, 201, '22:00', { size: 11, fill: MUTED, anchor: 'end' });
    s += line(x + 60 * scale, 211, x + 60 * scale, 295, LINE, { sw: 1 });
    s += line(x + 120 * scale, 211, x + 120 * scale, 295, LINE, { sw: 1 });
  }
  const mins = [60, 90, 90];
  for (let i = 0; i < 3; i++) {
    const w = mins[i] * scale;
    s += rect(xs[i], 235, w, 48, BLUE, { rx: 12 });
    s += txt(xs[i] + w / 2, 266, `${mins[i]}m`, { size: 15, weight: 900, fill: 'white', anchor: 'middle' });
    s += connect(390, 200 + i * 16, xs[i], 259, BLUE);
  }
  s += txt(x0, 340, 'One admissible placement example — not a measured solver result.', { size: 13.5, weight: 750, fill: BLUE_DARK });

  const mx = [x0, x0 + 260];
  for (let i = 0; i < 2; i++) {
    const x = mx[i];
    s += txt(x, 404, i === 0 ? 'Tue' : 'Thu', { size: 15, weight: 900, fill: MUTED });
    s += rect(x, 420, 92, 104, PANEL, { rx: 16, stroke: LINE, sw: 2 });
    s += rect(x + 17, 466, 34, 38, MINT, { rx: 8 });
    s += txt(x + 34, 490, '30', { size: 13, weight: 900, fill: 'white', anchor: 'middle' });
    s += txt(x + 34, 454, '07:10', { size: 10.5, weight: 800, fill: MINT, anchor: 'middle' });
    s += connect(390, 342 + i * 8, x + 17, 485, MINT);
  }

  const sx = x0;
  const sy = 586;
  const swidth = 198;
  s += txt(sx, sy - 42, 'Sat 09:00–12:00', { size: 15, weight: 900, fill: MUTED });
  s += rect(sx, sy, swidth, 88, PANEL, { rx: 16, stroke: LINE, sw: 2 });
  s += rect(sx, sy + 24, 150 * scale, 42, 'url(#hatchGray)', { rx: 8, stroke: GRAY, sw: 1.5 });
  s += txt(sx + 82, sy + 51, 'fixed 150', { size: 13, weight: 850, fill: MUTED, anchor: 'middle' });
  s += rect(sx + 165, sy + 24, 30 * scale, 42, 'white', { stroke: LINE, sw: 1.4 });
  s += txt(sx + 181, sy + 51, '30', { size: 12, weight: 850, anchor: 'middle' });
  s += rect(sx + 165, sy + 96, 45 * scale, 30, 'white', { rx: 8, stroke: AMBER, sw: 2.6 });
  s += rect(sx + 165 + 30 * scale, sy + 96, 15 * scale, 30, '#f6d4da');
  s += txt(sx + 226, sy + 117, 'missing 15', { size: 13, weight: 900, fill: RED });
  s += connect(390, 484, sx + 166, sy + 110, AMBER);

  const ey = 762;
  s += txt(70, ey - 24, 'EXECUTION FACTS STAY FACTS', { size: 14, weight: 900, fill: MUTED, ls: '2.2' });
  s += rect(70, ey, 420, 48, BLUE_LIGHT, { rx: 12, opacity: 0.52, stroke: BLUE, sw: 1.7 });
  s += txt(280, ey + 31, 'planned 90', { size: 14, weight: 800, fill: BLUE_DARK, anchor: 'middle' });
  s += rect(530, ey, 94, 48, BLUE_DARK, { rx: 12 });
  s += rect(624, ey, 41, 48, 'url(#hatchGray)', { rx: 4 });
  s += rect(665, ey, 191, 48, BLUE_DARK, { rx: 12 });
  s += txt(577, ey + 31, 'active 23', { size: 12.5, weight: 850, fill: 'white', anchor: 'middle' });
  s += rect(628, ey + 14, 33, 20, 'white', { rx: 5, opacity: 0.88 });
  s += txt(644.5, ey + 29, 'pause', { size: 10.5, weight: 850, fill: INK, anchor: 'middle' });
  s += txt(760, ey + 31, 'active 47', { size: 12.5, weight: 850, fill: 'white', anchor: 'middle' });
  s += rect(896, ey, 100, 48, 'url(#hatchBlue)', { rx: 12, stroke: BLUE, sw: 1.6 });
  s += txt(946, ey + 31, 'unmet 20', { size: 13, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += pathEl('M 996 786 C 1080 786, 1110 786, 1180 786', RED, { sw: 2.4, dash: '6 5', marker: true });
  s += txt(1200, ey + 31, 'the person decides what happens next', { size: 15, weight: 800, fill: RED });
  return svgWrap(W, H, s);
}

function ogVisual() {
  const W = 1200;
  const H = 630;
  const dark = '#101525';
  const panel = '#1b2338';
  let s = rect(0, 0, W, H, dark);
  s += rect(0, 0, W, H, 'url(#ogGlow)');
  s += txt(72, 96, 'TASTILE', { size: 17, weight: 900, fill: '#9aa7ff', ls: '4' });
  s += txt(72, 190, 'Declare life.', { size: 64, weight: 850, fill: '#f7f4ed', ls: '-1.8' });
  s += txt(72, 264, 'Resolve time.', { size: 64, weight: 850, fill: '#f7f4ed', ls: '-1.8' });
  s += txt(72, 326, 'Execution control for life requirements,', { size: 22, weight: 600, fill: '#c8cede' });
  s += txt(72, 360, 'time structure, facts, and judgment.', { size: 22, weight: 600, fill: '#c8cede' });
  s += rect(72, 444, 250, 54, '#f7f4ed', { rx: 27 });
  s += txt(197, 479, 'Life framework', { size: 18, weight: 850, fill: dark, anchor: 'middle' });
  s += txt(72, 558, 'Core-resolved time structure · execution facts stay facts', { size: 16, weight: 650, fill: '#8f99b5' });

  const bx = 690;
  s += rect(bx, 82, 410, 440, panel, { rx: 34, stroke: '#33405f', sw: 2 });
  s += txt(bx + 36, 132, 'requirements', { size: 13, weight: 850, fill: '#8f99b5', ls: '2' });
  s += rect(bx + 36, 156, 130, 30, BLUE, { rx: 10 });
  s += txt(bx + 101, 177, '240m', { size: 14, weight: 850, fill: 'white', anchor: 'middle' });
  s += rect(bx + 178, 156, 72, 30, MINT, { rx: 10 });
  s += txt(bx + 214, 177, '30×2', { size: 13, weight: 850, fill: 'white', anchor: 'middle' });
  s += rect(bx + 262, 156, 74, 30, AMBER, { rx: 10 });
  s += txt(bx + 299, 177, '45m', { size: 13, weight: 850, fill: 'white', anchor: 'middle' });
  s += line(bx + 200, 198, bx + 200, 238, '#9aa7ff', { sw: 2.4, dash: '5 6', marker: true });
  s += txt(bx + 200, 266, 'Core', { size: 22, weight: 900, fill: '#e5e9ff', anchor: 'middle' });
  s += line(bx + 200, 286, bx + 200, 326, '#9aa7ff', { sw: 2.4, dash: '5 6', marker: true });
  s += rect(bx + 42, 348, 316, 12, '#323c58', { rx: 6 });
  s += rect(bx + 42, 348, 92, 12, BLUE, { rx: 6 });
  s += rect(bx + 146, 348, 120, 12, BLUE, { rx: 6 });
  s += rect(bx + 42, 386, 316, 12, '#323c58', { rx: 6 });
  s += rect(bx + 42, 386, 44, 12, MINT, { rx: 6 });
  s += rect(bx + 196, 386, 44, 12, MINT, { rx: 6 });
  s += rect(bx + 42, 424, 316, 12, '#323c58', { rx: 6 });
  s += rect(bx + 42, 424, 206, 12, 'url(#hatchGray)', { rx: 6 });
  s += rect(bx + 248, 424, 42, 12, '#f7f4ed', { rx: 6 });
  s += rect(bx + 290, 424, 22, 12, RED, { rx: 6 });
  s += txt(bx + 36, 486, 'facts remain · judgment returns', { size: 15, weight: 750, fill: '#c8cede' });
  const defs = '<radialGradient id="ogGlow" cx="78%" cy="22%" r="72%"><stop offset="0%" stop-color="#5e6ad2" stop-opacity="0.38"/><stop offset="58%" stop-color="#101525" stop-opacity="0"/></radialGradient>';
  return svgWrap(W, H, s, defs);
}

const assets = [
  ['tastile-explanation-readme.svg', 'tastile-explanation-readme.png', readmeVisual(), 1600, 900],
  ['tastile-og.svg', 'tastile-og.png', ogVisual(), 1200, 630],
];
const chromiumPath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
const browser = await chromium.launch({ ...(fs.existsSync(chromiumPath) ? { executablePath: chromiumPath } : {}), headless: true });
for (const [svgName, pngName, svg, width, height] of assets) {
  fs.writeFileSync(path.join(publicDir, svgName), svg);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await page.screenshot({ path: path.join(publicDir, pngName), timeout: 60000 });
  await page.close();
}
await browser.close();
console.log(`rendered public assets to ${publicDir}`);
