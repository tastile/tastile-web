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
const VIOLET = '#7357c8';
const VIOLET_LIGHT = '#ded7fa';
const RED = '#c93d55';
const GRAY = '#8e97a3';
const GRAY_LIGHT = '#e5e7eb';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const txt = (x, y, value, o = {}) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${o.size ?? 18}" font-weight="${o.weight ?? 500}" fill="${o.fill ?? INK}" text-anchor="${o.anchor ?? 'start'}" opacity="${o.opacity ?? 1}" letter-spacing="${o.ls ?? 0}">${esc(value)}</text>`;
const rect = (x, y, w, h, fill, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 0}" fill="${fill}" stroke="${o.stroke ?? 'none'}" stroke-width="${o.sw ?? 1}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const line = (x1, y1, x2, y2, stroke = INK, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${o.sw ?? 2}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.marker ? ' marker-end="url(#arrow)"' : ''}/>`;
const pathEl = (d, stroke = INK, o = {}) => `<path d="${d}" fill="${o.fill ?? 'none'}" stroke="${stroke}" stroke-width="${o.sw ?? 2}" opacity="${o.opacity ?? 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.marker ? ' marker-end="url(#arrow)"' : ''}/>`;
const svgWrap = (width, height, body, extraDefs = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><pattern id="hatchGray" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${GRAY_LIGHT}"/><line x1="0" y1="0" x2="0" y2="8" stroke="${GRAY}" stroke-width="1.5" opacity="0.55"/></pattern><pattern id="hatchBlue" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${BLUE_LIGHT}"/><line x1="0" y1="0" x2="0" y2="8" stroke="${BLUE}" stroke-width="2" opacity="0.65"/></pattern><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="${INK}"/></marker>${extraDefs}</defs>${body}</svg>`;

function declareGlyph(x, y, scale = 1, dark = false) {
  const panel = dark ? '#1b2338' : PANEL;
  let s = rect(x, y, 176 * scale, 122 * scale, panel, { rx: 24 * scale, stroke: BLUE, sw: 2.2 * scale });
  s += txt(x + 88 * scale, y + 36 * scale, 'declare', { size: 17 * scale, weight: 900, fill: dark ? '#aab6ff' : BLUE_DARK, anchor: 'middle' });
  s += rect(x + 34 * scale, y + 55 * scale, 94 * scale, 16 * scale, BLUE, { rx: 7 * scale });
  s += rect(x + 48 * scale, y + 82 * scale, 64 * scale, 14 * scale, AMBER, { rx: 7 * scale });
  return s;
}

function generateGlyph(x, y, scale = 1, dark = false) {
  const panel = dark ? '#1b2338' : PANEL;
  let s = rect(x, y, 158 * scale, 112 * scale, panel, { rx: 24 * scale, stroke: MINT, sw: 2.2 * scale });
  s += txt(x + 79 * scale, y + 34 * scale, 'generate', { size: 17 * scale, weight: 900, fill: MINT, anchor: 'middle' });
  s += pathEl(`M ${x + 79 * scale} ${y + 52 * scale} L ${x + 45 * scale} ${y + 88 * scale} M ${x + 79 * scale} ${y + 52 * scale} L ${x + 79 * scale} ${y + 92 * scale} M ${x + 79 * scale} ${y + 52 * scale} L ${x + 113 * scale} ${y + 88 * scale}`, MINT, { sw: 2.4 * scale });
  return s;
}

function resolveGlyph(x, y, scale = 1, dark = false) {
  const panel = dark ? '#1b2338' : PANEL;
  let s = rect(x, y, 220 * scale, 124 * scale, panel, { rx: 24 * scale, stroke: BLUE, sw: 2.2 * scale });
  s += txt(x + 110 * scale, y + 34 * scale, 'resolve', { size: 17 * scale, weight: 900, fill: dark ? '#aab6ff' : BLUE_DARK, anchor: 'middle' });
  s += rect(x + 32 * scale, y + 58 * scale, 88 * scale, 24 * scale, BLUE, { rx: 8 * scale });
  s += rect(x + 128 * scale, y + 58 * scale, 52 * scale, 24 * scale, MINT, { rx: 8 * scale });
  s += rect(x + 32 * scale, y + 94 * scale, 148 * scale, 12 * scale, 'url(#hatchGray)', { rx: 6 * scale });
  return s;
}

function executeGlyph(x, y, scale = 1, dark = false) {
  const panel = dark ? '#1b2338' : PANEL;
  let s = rect(x, y, 170 * scale, 112 * scale, panel, { rx: 24 * scale, stroke: VIOLET, sw: 2.2 * scale });
  s += txt(x + 85 * scale, y + 34 * scale, 'execute', { size: 17 * scale, weight: 900, fill: VIOLET, anchor: 'middle' });
  s += rect(x + 36 * scale, y + 58 * scale, 42 * scale, 22 * scale, VIOLET, { rx: 7 * scale });
  s += rect(x + 82 * scale, y + 58 * scale, 18 * scale, 22 * scale, AMBER_LIGHT, { rx: 5 * scale, stroke: AMBER, sw: 1.5 * scale });
  s += rect(x + 104 * scale, y + 58 * scale, 42 * scale, 22 * scale, VIOLET, { rx: 7 * scale });
  return s;
}

function adjustGlyph(x, y, scale = 1, dark = false) {
  const panel = dark ? '#1b2338' : PANEL;
  let s = rect(x, y, 180 * scale, 124 * scale, panel, { rx: 24 * scale, stroke: AMBER, sw: 2.2 * scale });
  s += txt(x + 90 * scale, y + 36 * scale, 'adjust', { size: 17 * scale, weight: 900, fill: AMBER, anchor: 'middle' });
  s += pathEl(`M ${x + 43 * scale} ${y + 78 * scale} C ${x + 68 * scale} ${y + 50 * scale}, ${x + 112 * scale} ${y + 50 * scale}, ${x + 137 * scale} ${y + 78 * scale} C ${x + 112 * scale} ${y + 106 * scale}, ${x + 68 * scale} ${y + 106 * scale}, ${x + 43 * scale} ${y + 78 * scale}`, AMBER, { sw: 2.6 * scale, marker: true });
  return s;
}

function coreRail(x, y, w, scale = 1, dark = false) {
  const fill = dark ? '#202a44' : '#e9edfb';
  const stroke = dark ? '#53659d' : '#c8d1f1';
  let s = rect(x, y, w, 82 * scale, fill, { rx: 32 * scale, stroke, sw: 2 * scale });
  s += txt(x + w / 2, y + 50 * scale, 'Core keeps one authoritative state', { size: 20 * scale, weight: 900, fill: dark ? '#dfe5ff' : BLUE_DARK, anchor: 'middle' });
  return s;
}

function readmeVisual() {
  const W = 1600;
  const H = 900;
  let s = rect(0, 0, W, H, PAPER);
  s += txt(70, 76, 'TASTILE', { size: 15, weight: 900, fill: BLUE_DARK, ls: '3.4' });
  s += txt(70, 138, 'Execution control for a life that does not stay on schedule', { size: 39, weight: 850, fill: INK, ls: '-1.1' });
  s += txt(70, 178, 'Declaration, generation, resolution, execution, adjustment, and backend truth form one continuous system.', { size: 18, weight: 650, fill: MUTED });

  s += pathEl('M 170 350 C 330 240, 460 240, 620 340 S 940 462, 1108 354 S 1340 250, 1450 330', INK, { sw: 22, opacity: 0.055 });
  s += pathEl('M 170 350 C 330 240, 460 240, 620 340 S 940 462, 1108 354 S 1340 250, 1450 330', INK, { sw: 2.5, dash: '8 9', opacity: 0.5, marker: true });
  s += declareGlyph(72, 280, 1.08);
  s += generateGlyph(312, 184, 1.04);
  s += resolveGlyph(536, 278, 1.04);
  s += executeGlyph(824, 338, 1.04);
  s += adjustGlyph(1060, 216, 1.06);
  s += rect(1300, 286, 168, 92, PANEL, { rx: 24, stroke: RED, sw: 2.2 });
  s += txt(1384, 326, 'human judgment', { size: 17, weight: 900, fill: RED, anchor: 'middle' });
  s += txt(1384, 354, 'when capacity fails', { size: 13.5, weight: 700, fill: MUTED, anchor: 'middle' });

  [180, 390, 650, 910, 1150].forEach((x) => { s += line(x, 460, x, 570, LINE, { sw: 2, dash: '5 7', opacity: 0.8 }); });
  s += coreRail(150, 570, 1020, 1.0);
  s += txt(150, 700, 'CLIENTS CONSUME DERIVED TRUTH', { size: 13, weight: 900, fill: MUTED, ls: '2.2' });
  s += rect(150, 722, 250, 58, PANEL, { rx: 20, stroke: LINE, sw: 1.8 });
  s += txt(275, 758, 'web', { size: 17, weight: 800, fill: MUTED, anchor: 'middle' });
  s += rect(424, 722, 250, 58, PANEL, { rx: 20, stroke: LINE, sw: 1.8 });
  s += txt(549, 758, 'native', { size: 17, weight: 800, fill: MUTED, anchor: 'middle' });
  s += rect(698, 722, 250, 58, PANEL, { rx: 20, stroke: LINE, sw: 1.8 });
  s += txt(823, 758, 'API consumers', { size: 17, weight: 800, fill: MUTED, anchor: 'middle' });
  s += txt(1040, 748, 'Facts remain facts. Conflicts remain visible.', { size: 17, weight: 800, fill: RED });
  s += txt(1040, 782, 'Visual examples are specification-shaped, not production telemetry.', { size: 14, weight: 650, fill: MUTED });
  return svgWrap(W, H, s);
}

function ogVisual() {
  const W = 1200;
  const H = 630;
  const dark = '#101525';
  let s = rect(0, 0, W, H, dark);
  s += rect(0, 0, W, H, 'url(#ogGlow)');
  s += txt(72, 96, 'TASTILE', { size: 17, weight: 900, fill: '#9aa7ff', ls: '4' });
  s += txt(72, 184, 'Declare life.', { size: 62, weight: 850, fill: '#f7f4ed', ls: '-1.8' });
  s += txt(72, 252, 'Resolve time.', { size: 62, weight: 850, fill: '#f7f4ed', ls: '-1.8' });
  s += txt(72, 316, 'Execution control for requirements,', { size: 22, weight: 650, fill: '#c8cede' });
  s += txt(72, 350, 'time structure, facts, and judgment.', { size: 22, weight: 650, fill: '#c8cede' });

  s += pathEl('M 650 248 C 728 190, 790 190, 864 244 S 1012 314, 1088 254', '#dce2ff', { sw: 18, opacity: 0.06 });
  s += pathEl('M 650 248 C 728 190, 790 190, 864 244 S 1012 314, 1088 254', '#dce2ff', { sw: 2.2, dash: '7 8', opacity: 0.55, marker: true });
  s += declareGlyph(612, 182, 0.72, true);
  s += generateGlyph(760, 116, 0.72, true);
  s += resolveGlyph(860, 190, 0.76, true);
  s += executeGlyph(760, 300, 0.72, true);
  s += adjustGlyph(940, 282, 0.72, true);
  s += coreRail(612, 450, 500, 0.82, true);
  s += txt(72, 548, 'Facts remain facts · conflicts return to human judgment', { size: 16, weight: 700, fill: '#8f99b5' });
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
