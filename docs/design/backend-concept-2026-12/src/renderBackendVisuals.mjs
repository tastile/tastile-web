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
const MINT = '#1e9e77';
const MINT_LIGHT = '#c9eee1';
const ORANGE = '#e87722';
const ORANGE_LIGHT = '#ffe0c7';
const VIOLET = '#7157c8';
const VIOLET_LIGHT = '#e6defc';
const RED = '#c93d55';
const RED_LIGHT = '#f6d4da';
const GRAY = '#9aa3af';
const GRAY_LIGHT = '#e5e7eb';
const AMBER = '#ba7d18';
const AMBER_LIGHT = '#f4e5bf';
const FONT = "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO = "'SFMono-Regular', Consolas, 'Liberation Mono', monospace";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function txt(x, y, value, o = {}) {
  const {
    size = 22,
    weight = 400,
    fill = INK,
    anchor = 'start',
    opacity = 1,
    family = FONT,
    spacing,
    rotate,
    italic = false,
  } = o;
  const attrs = [
    `x="${x}"`,
    `y="${y}"`,
    `font-family="${family}"`,
    `font-size="${size}"`,
    `font-weight="${weight}"`,
    `fill="${fill}"`,
    `text-anchor="${anchor}"`,
    `opacity="${opacity}"`,
  ];
  if (spacing !== null && spacing !== undefined) attrs.push(`letter-spacing="${spacing}"`);
  if (rotate !== null && rotate !== undefined) attrs.push(`transform="rotate(${rotate} ${x} ${y})"`);
  if (italic) attrs.push('font-style="italic"');
  return `<text ${attrs.join(' ')}>${esc(value)}</text>`;
}

function mtxt(x, y, lines, o = {}) {
  const lineHeight = o.lineHeight ?? Math.round((o.size ?? 22) * 1.35);
  return lines
    .map((line, i) => txt(x, y + i * lineHeight, line, o))
    .join('');
}

function rect(x, y, w, h, fill, o = {}) {
  const { rx = 0, stroke = 'none', sw = 1, opacity = 1, dash } = o;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dashAttr}/>`;
}

function line(x1, y1, x2, y2, stroke = INK, o = {}) {
  const { sw = 2, dash, opacity = 1, marker = false } = o;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  const markerAttr = marker ? ' marker-end="url(#arrow)"' : '';
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dashAttr}${markerAttr}/>`;
}

function pathEl(d, stroke = INK, o = {}) {
  const { sw = 2, fill = 'none', dash, opacity = 1, marker = false } = o;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  const markerAttr = marker ? ' marker-end="url(#arrow)"' : '';
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dashAttr}${markerAttr}/>`;
}

function circle(cx, cy, r, fill, o = {}) {
  const { stroke = 'none', sw = 1, opacity = 1, dash } = o;
  const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"${dashAttr}/>`;
}

function poly(points, fill, o = {}) {
  const { stroke = 'none', sw = 1, opacity = 1 } = o;
  const p = points.map(([x, y]) => `${x},${y}`).join(' ');
  return `<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`;
}

function hatchDefs() {
  return `
  <pattern id="hatchRed" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width="8" height="8" fill="${RED_LIGHT}"/>
    <line x1="0" y1="0" x2="0" y2="8" stroke="${RED}" stroke-width="2" opacity="0.55"/>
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${hatchDefs()}</defs><rect width="${width}" height="${height}" fill="${PAPER}"/>${body}</svg>`;
}

function label(x, y, value, color = MUTED) {
  return txt(x, y, value, { size: 16, weight: 700, fill: color, spacing: 1.5 });
}

function card(x, y, w, h, title, lines, accent = BLUE) {
  return [
    rect(x, y, w, h, PANEL, { rx: 18, stroke: LINE, sw: 1.5 }),
    rect(x, y, 8, h, accent, { rx: 4 }),
    txt(x + 24, y + 36, title, { size: 22, weight: 750 }),
    mtxt(x + 24, y + 70, lines, { size: 17, fill: MUTED, lineHeight: 27 }),
  ].join('');
}

function timeX(x0, x1, startHour, endHour, hour, minute = 0) {
  const t = hour + minute / 60;
  return x0 + ((t - startHour) / (endHour - startHour)) * (x1 - x0);
}

function hourGrid(x0, x1, y0, y1, startHour, endHour, every = 4) {
  let s = '';
  for (let h = startHour; h <= endHour; h += every) {
    const x = timeX(x0, x1, startHour, endHour, h);
    s += line(x, y0, x, y1, LINE, { sw: 1, opacity: 0.8 });
    s += txt(x, y1 + 26, `${String(h).padStart(2, '0')}:00`, { size: 14, fill: MUTED, anchor: 'middle' });
  }
  return s;
}

function bar(x, y, w, h, fill, labelText, o = {}) {
  const textColor = o.textColor ?? '#fff';
  const stroke = o.stroke ?? 'none';
  const dash = o.dash;
  const rx = o.rx ?? 8;
  const opacity = o.opacity ?? 1;
  const labelSize = o.labelSize ?? 15;
  const labelWeight = o.labelWeight ?? 700;
  const labelInside = o.labelInside ?? w > 74;
  let s = rect(x, y, w, h, fill, { rx, stroke, sw: o.sw ?? 1.5, dash, opacity });
  if (labelText) {
    if (labelInside) s += txt(x + 9, y + h / 2 + 5, labelText, { size: labelSize, weight: labelWeight, fill: textColor });
    else s += txt(x + w + 8, y + h / 2 + 5, labelText, { size: labelSize, weight: labelWeight, fill: o.outsideColor ?? INK });
  }
  return s;
}

function conceptOverview() {
  const W = 2200;
  const H = 1400;
  let s = '';
  s += label(70, 58, 'TASTILE / EXECUTION-CONTROL MODEL');
  s += txt(70, 104, 'Declarations become executable time — facts and judgment remain visible', { size: 40, weight: 800 });
  s += txt(70, 139, 'Specification example from docs/product-public-model.md; not a customer record or solver benchmark', { size: 20, fill: MUTED });

  s += label(70, 205, 'DECLARED INPUT');
  const inputs = [
    ['Report production', ['240 min total · 45–90 min segments', 'deadline Fri 23:59 · high priority'], ORANGE],
    ['Language review', ['30 min · Tue / Thu 07:10', 'recurring practice'], BLUE],
    ['Bank / administration', ['45 min · before Sat 12:00', 'low priority'], VIOLET],
    ['Protected time', ['weekday work 09:00–17:00', 'commute 08:10–08:50 · sleep protected'], GRAY],
  ];
  inputs.forEach(([title, lines, color], i) => {
    const y = 238 + i * 158;
    s += card(70, y, 390, 128, title, lines, color);
  });
  s += pathEl('M 470 560 C 500 560 500 560 530 560', INK, { sw: 3, marker: true });
  s += txt(500, 595, 'resolve', { size: 17, weight: 700, fill: MUTED, anchor: 'middle' });

  s += label(540, 205, 'RESOLVED TIME STRUCTURE / SAME HOUR SCALE IN EACH DAY');
  const legendY = 224;
  [
    ['protected', GRAY_LIGHT, GRAY],
    ['available window', MINT_LIGHT, MINT],
    ['generated placement', ORANGE, ORANGE],
    ['explicit unplaced', 'url(#hatchRed)', RED],
  ].forEach(([name, fill, stroke], i) => {
    const x = 540 + i * 230;
    s += rect(x, legendY - 13, 18, 12, fill, { rx: 3, stroke, sw: 1 });
    s += txt(x + 24, legendY - 2, name, { size: 13, weight: 700, fill: MUTED });
  });
  const panelX = [540, 955, 1370, 1785];
  const days = ['WED', 'THU', 'FRI', 'SAT'];
  const px0 = 48;
  const px1 = 342;
  const startH = 7;
  const endH = 23;
  const top = 250;
  const lanes = [
    ['protected', 310, 38],
    ['window', 382, 38],
    ['placement', 454, 52],
  ];
  panelX.forEach((x, idx) => {
    s += rect(x, top, 365, 318, PANEL, { rx: 20, stroke: LINE, sw: 1.5 });
    s += txt(x + 24, top + 38, days[idx], { size: 22, weight: 800 });
    s += hourGrid(x + px0, x + px1, top + 64, top + 272, startH, endH, 4);
    const tx = (h, m = 0) => timeX(x + px0, x + px1, startH, endH, h, m);
    const span = (h1, m1, h2, m2) => [tx(h1, m1), tx(h2, m2) - tx(h1, m1)];
    let xw;
    xw = span(8, 10, 8, 50);
    s += bar(xw[0], lanes[0][1], xw[1], lanes[0][2], GRAY_LIGHT, '', { stroke: GRAY, rx: 6 });
    xw = span(9, 0, 17, 0);
    s += bar(xw[0], lanes[0][1], xw[1], lanes[0][2], GRAY_LIGHT, idx === 3 ? 'fixed errand 09:00–11:30' : 'work 09–17', { stroke: GRAY, textColor: INK, rx: 6, labelSize: 13 });
    if (idx < 3) {
      xw = span(19, 0, 22, 0);
      s += bar(xw[0], lanes[1][1], xw[1], lanes[1][2], MINT_LIGHT, '19–22', { stroke: MINT, textColor: MINT, rx: 6, labelSize: 12, labelInside: true });
    }
    if (idx === 1) {
      xw = span(7, 10, 7, 40);
      s += bar(xw[0], lanes[2][1], xw[1], lanes[2][2], ORANGE, 'language 30', { labelSize: 12 });
    }
    if (idx === 0) {
      xw = span(19, 0, 20, 0);
      s += bar(xw[0], lanes[2][1], xw[1], lanes[2][2], ORANGE, 'report 60', { labelSize: 13 });
    }
    if (idx === 1) {
      xw = span(19, 0, 20, 30);
      s += bar(xw[0], lanes[2][1], xw[1], lanes[2][2], ORANGE, 'report 90', { labelSize: 13 });
    }
    if (idx === 2) {
      xw = span(19, 0, 20, 30);
      s += bar(xw[0], lanes[2][1], xw[1], lanes[2][2], ORANGE, 'report 90', { labelSize: 13 });
    }
    if (idx === 3) {
      xw = span(11, 30, 12, 0);
      s += bar(xw[0], lanes[2][1], xw[1], lanes[2][2], 'url(#hatchRed)', 'unplaced', { stroke: RED, dash: '6 5', textColor: RED, rx: 6, labelSize: 12 });
      s += txt(x + 52, lanes[2][1] + 75, '45 required / 30 available', { size: 15, weight: 700, fill: RED });
    }
  });

  const y0 = 650;
  s += label(540, y0, 'WHAT THE STRUCTURE ACCOUNTS FOR');
  s += rect(540, y0 + 30, 1610, 170, PANEL, { rx: 22, stroke: LINE, sw: 1.5 });
  s += txt(575, y0 + 73, 'report requirement', { size: 17, weight: 750, fill: MUTED });
  const bx = 575;
  const by = y0 + 92;
  const unit = 2.1;
  s += bar(bx, by, 60 * unit, 46, ORANGE, 'Wed 60', { labelSize: 15 });
  s += bar(bx + 60 * unit + 7, by, 90 * unit, 46, ORANGE, 'Thu 90', { labelSize: 15 });
  s += bar(bx + 150 * unit + 14, by, 90 * unit, 46, ORANGE, 'Fri 90', { labelSize: 15 });
  s += txt(bx + 240 * unit + 32, by + 31, '= 240 min required', { size: 21, weight: 800 });
  s += txt(1530, y0 + 76, 'meaning of blank space', { size: 17, weight: 750, fill: MUTED });
  s += mtxt(1530, y0 + 108, ['sleep / rest / free capacity stay blank', 'blank is not filled with invented work'], { size: 20, lineHeight: 31 });

  const y1 = 920;
  s += label(540, y1, 'THE PRODUCT DIFFERENCE IS THE FEEDBACK LOOP');
  const loopY = y1 + 55;
  const loopNodes = [
    ['declare', VIOLET_LIGHT, VIOLET],
    ['generate occurrences', MINT_LIGHT, MINT],
    ['resolve placements', BLUE, BLUE_DARK],
    ['record execution facts', ORANGE_LIGHT, ORANGE],
    ['re-evaluate future', RED_LIGHT, RED],
  ];
  loopNodes.forEach(([name, fill, stroke], i) => {
    const x = 560 + i * 315;
    s += rect(x, loopY, 245, 86, fill, { rx: 43, stroke, sw: 2 });
    s += txt(x + 122, loopY + 52, name, { size: 19, weight: 800, fill: fill === BLUE ? '#fff' : stroke, anchor: 'middle' });
    if (i < loopNodes.length - 1) s += line(x + 246, loopY + 43, x + 309, loopY + 43, INK, { sw: 2.5, marker: true });
  });
  s += pathEl(`M 1785 ${loopY + 86} C 1785 ${loopY + 150} 680 ${loopY + 150} 680 ${loopY + 88}`, MUTED, { sw: 2, dash: '7 7', marker: true });
  s += txt(1230, loopY + 174, 'new facts and changed conditions feed the next declaration / resolution cycle', { size: 18, fill: MUTED, anchor: 'middle' });

  s += rect(70, 1230, 2080, 106, '#f0ede4', { rx: 18, stroke: LINE, sw: 1 });
  s += mtxt(100, 1268, [
    'Reading rule: interval length means duration; color means information type; a hollow hatched interval is explicit non-placement.',
    'This is not a screen mockup. It is a semantic view of declarations, resolved placements, protected time, and a remaining user decision.',
  ], { size: 21, fill: INK, lineHeight: 34 });
  return svgWrap(W, H, s);
}

function primitive(x, y, w, title, code, effect, color) {
  return [
    rect(x, y, w, 102, PANEL, { rx: 16, stroke: LINE, sw: 1.4 }),
    rect(x, y, 7, 102, color, { rx: 3 }),
    txt(x + 22, y + 30, title, { size: 18, weight: 800, fill: color }),
    txt(x + 22, y + 58, code, { size: 16, family: MONO, fill: INK }),
    txt(x + 22, y + 84, effect, { size: 15, fill: MUTED }),
  ].join('');
}

function declarationGeneration() {
  const W = 1920;
  const H = 1080;
  let s = '';
  s += label(70, 58, 'DECLARATION → GENERATION');
  s += txt(70, 102, 'One source declaration generates occurrence instances and concrete placements', { size: 39, weight: 800 });
  s += txt(70, 137, 'Main example is a specification-shaped model. The bottom strip is a verified Core API input/output excerpt.', { size: 19, fill: MUTED });

  s += label(70, 202, 'COMPOSABLE INPUT PRIMITIVES');
  s += primitive(70, 230, 505, 'generation', 'kind: 1  ·  weekday_mask: Tue|Thu', 'create occurrences repeatedly', VIOLET);
  s += primitive(70, 346, 505, 'window', '+10 min .. +70 min from nominal time', 'where a placement may exist', MINT);
  s += primitive(70, 462, 505, 'duration', 'required_duration_ms: 1800000', '30 minutes must be allocated', ORANGE);
  s += primitive(70, 578, 505, 'split policy', 'kind: 0  ·  unsplit', 'one occurrence becomes one segment', BLUE);
  s += primitive(70, 694, 505, 'horizon + priority', 'evaluation range · numeric priority', 'bounds materialization and contention', RED);

  const cx = 710;
  s += rect(cx, 245, 250, 500, '#f0ede4', { rx: 30, stroke: LINE, sw: 1.5 });
  s += txt(cx + 125, 292, 'SourceTile', { size: 24, weight: 850, anchor: 'middle' });
  s += txt(cx + 125, 323, 'definition + horizon', { size: 17, fill: MUTED, anchor: 'middle' });
  s += circle(cx + 125, 410, 48, VIOLET_LIGHT, { stroke: VIOLET, sw: 2 });
  s += txt(cx + 125, 417, 'declare', { size: 17, weight: 800, fill: VIOLET, anchor: 'middle' });
  s += line(cx + 125, 462, cx + 125, 520, INK, { sw: 2.5, marker: true });
  s += circle(cx + 125, 572, 48, MINT_LIGHT, { stroke: MINT, sw: 2 });
  s += txt(cx + 125, 579, 'materialize', { size: 16, weight: 800, fill: MINT, anchor: 'middle' });
  s += line(cx + 125, 624, cx + 125, 682, INK, { sw: 2.5, marker: true });
  s += circle(cx + 125, 734, 48, BLUE, { stroke: BLUE_DARK, sw: 2 });
  s += txt(cx + 125, 741, 'place', { size: 17, weight: 800, fill: '#fff', anchor: 'middle' });
  s += line(575, 495, 706, 495, INK, { sw: 2.5, marker: true });

  s += label(1035, 202, 'GENERATED OBJECTS / SPECIFICATION EXAMPLE');
  s += rect(1035, 230, 815, 500, PANEL, { rx: 22, stroke: LINE, sw: 1.5 });
  const gx0 = 1115;
  const gx1 = 1795;
  [[6.5, '06:30'], [7.5, '07:30'], [8.5, '08:30']].forEach(([h, lab]) => {
    const x = timeX(gx0, gx1, 6.5, 8.5, h);
    s += line(x, 285, x, 560, LINE, { sw: 1, opacity: 0.8 });
    s += txt(x, 586, lab, { size: 14, fill: MUTED, anchor: 'middle' });
  });
  const xfor = (h, m = 0) => timeX(gx0, gx1, 6.5, 8.5, h, m);
  const drawOccurrence = (day, y) => {
    const a = xfor(7, 10);
    const b = xfor(7, 40);
    s += txt(1058, y + 30, day, { size: 17, weight: 800, fill: MUTED });
    s += line(xfor(7, 10), y + 18, xfor(8, 10), y + 18, MINT, { sw: 9, opacity: 0.28 });
    s += txt(xfor(8, 10) - 5, y - 2, 'remaining window', { size: 11, weight: 700, fill: MINT, anchor: 'end' });
    s += circle(xfor(7, 0), y + 18, 12, PANEL, { stroke: MINT, sw: 3 });
    s += txt(xfor(7, 0), y - 6, 'occurrence', { size: 13, weight: 700, fill: MINT, anchor: 'middle' });
    s += bar(a, y, b - a, 36, BLUE, 'placement 30 min', { labelSize: 14 });
  };
  drawOccurrence('Tue', 365);
  drawOccurrence('Thu', 505);
  s += txt(1058, 650, 'same SourceTile', { size: 17, weight: 800, fill: MUTED });
  s += txt(1115, 678, 'occurrences are generated instances; placements are concrete spans.', { size: 19 });

  s += rect(70, 842, 1780, 182, '#f0ede4', { rx: 20, stroke: LINE, sw: 1 });
  s += label(100, 881, 'INDEPENDENT VERIFIED EXAMPLE / T06 EXPLICIT WINDOW');
  s += txt(100, 904, 'not the recurring example above', { size: 14, weight: 700, fill: RED });
  s += txt(100, 930, 'input excerpt', { size: 16, weight: 800, fill: MUTED });
  s += mtxt(100, 950, [
    'required_duration_ms: 1800000',
    'generation.kind: 0 · at: 2026-11-13T12:15:00Z',
    'window: 0..1800000 ms · split_policy.kind: 0',
  ], { size: 17, family: MONO, lineHeight: 24 });
  s += line(790, 890, 790, 1000, LINE, { sw: 1.5 });
  s += txt(830, 930, 'read-back output excerpt', { size: 16, weight: 800, fill: MUTED });
  s += mtxt(830, 950, [
    'occurrence.window_start/end: 12:15:00Z / 12:45:00Z',
    'placement.start/end:             12:15:00Z / 12:45:00Z',
    'split_index: 0 · split_count: 1 · closed: false',
  ], { size: 17, family: MONO, lineHeight: 24 });
  s += txt(1485, 882, 'evidence', { size: 15, weight: 800, fill: MUTED });
  s += txt(1485, 910, 'core T06 e2e', { size: 15, fill: MUTED });
  return svgWrap(W, H, s);
}

function resolutionPlacement() {
  const W = 1920;
  const H = 1080;
  let s = '';
  s += label(70, 58, 'RESOLUTION → PLACEMENT / EXPLICIT FAILURE');
  s += txt(70, 102, 'Placement is capacity arithmetic and invariant resolution — never silent omission', { size: 38, weight: 800 });
  s += txt(70, 137, 'Interval lengths use one shared minute scale. Numeric failure vocabulary is exact v1 vocabulary.', { size: 19, fill: MUTED });

  s += rect(70, 185, 1780, 440, PANEL, { rx: 24, stroke: LINE, sw: 1.5 });
  s += label(105, 230, 'SATURDAY CAPACITY CASE / SPECIFICATION EXAMPLE');
  const x0 = 430;
  const x1 = 1740;
  const yTop = 270;
  const yBottom = 520;
  s += hourGrid(x0, x1, yTop, yBottom, 9, 12, 1);
  const tx = (h, m = 0) => timeX(x0, x1, 9, 12, h, m);
  const rows = [
    ['existing fixed commitment', 302],
    ['requested errand', 395],
    ['remaining capacity', 488],
  ];
  rows.forEach(([name, y]) => s += txt(105, y + 24, name, { size: 16, weight: 800, fill: MUTED }));
  let a = tx(9), b = tx(11, 30);
  s += bar(a, rows[0][1], b - a, 38, GRAY_LIGHT, 'fixed commitment 09:00–11:30 · 150 min', { stroke: GRAY, textColor: INK, labelSize: 16 });
  a = tx(9); b = tx(12);
  s += bar(a, rows[1][1], b - a, 38, VIOLET_LIGHT, 'candidate window 09:00–12:00 · needs 45 min', { stroke: VIOLET, textColor: VIOLET, labelSize: 16 });
  a = tx(11, 30); b = tx(12);
  s += bar(a, rows[2][1], b - a, 38, 'url(#hatchRed)', '30 free', { stroke: RED, dash: '7 5', textColor: RED, labelSize: 15 });
  s += line(tx(11, 30), yTop - 8, tx(11, 30), yBottom + 10, RED, { sw: 2, dash: '5 5' });
  s += txt(tx(11, 30), yTop - 16, 'only 30 min remains after the fixed commitment', { size: 17, weight: 800, fill: RED, anchor: 'end' });

  const mathY = 665;
  s += label(70, mathY, 'CAPACITY ARITHMETIC');
  s += rect(70, mathY + 28, 760, 128, PANEL, { rx: 20, stroke: LINE, sw: 1.4 });
  s += txt(105, mathY + 78, '180 window  −  150 fixed  =  30 available', { size: 24, weight: 800 });
  s += txt(105, mathY + 116, '45 min required does not fit; the occurrence is not silently dropped.', { size: 20, fill: RED });

  s += label(890, mathY, 'EXACT UNPLACED OUTPUT SHAPE');
  s += rect(890, mathY + 28, 530, 128, '#202536', { rx: 20 });
  s += mtxt(925, mathY + 67, [
    'blocked.reason: 0',
    'required_duration_ms: 2700000',
    'available_duration_ms: 1800000',
    'conflicting_source_tile_id: null',
  ], { size: 17, family: MONO, fill: '#f6f2e8', lineHeight: 25 });
  s += txt(890, mathY + 184, 'specification-shaped values; null means no same-priority peer caused this failure', { size: 14, fill: MUTED });

  s += label(1480, mathY, 'NUMERIC REASON REGISTRY');
  s += rect(1480, mathY + 28, 370, 128, PANEL, { rx: 20, stroke: LINE, sw: 1.4 });
  s += mtxt(1510, mathY + 67, [
    '0  INSUFFICIENT_CAPACITY',
    '1  LIMIT_CONFLICT',
    '2  PRIORITY_TIE_CONFLICT',
  ], { size: 18, family: MONO, lineHeight: 31 });
  s += txt(1510, mathY + 150, 'AT-151/152 expose this in read + command response', { size: 14, fill: MUTED });

  s += label(70, 900, 'EFFECTIVE RESOLUTION PIPELINE / v1-07');
  const nodes = [
    ['base definition', VIOLET_LIGHT, VIOLET],
    ['valid ChangeSets', MINT_LIGHT, MINT],
    ['layer / rank / key merge', BLUE, BLUE_DARK],
    ['invariant validation', AMBER_LIGHT, AMBER],
    ['EffectivePlacement', ORANGE_LIGHT, ORANGE],
  ];
  nodes.forEach(([name, fill, stroke], i) => {
    const x = 70 + i * 350;
    s += rect(x, 935, 285, 72, fill, { rx: 36, stroke, sw: 2 });
    s += txt(x + 142, 979, name, { size: 18, weight: 800, fill: fill === BLUE ? '#fff' : stroke, anchor: 'middle' });
    if (i < nodes.length - 1) s += line(x + 286, 971, x + 343, 971, INK, { sw: 2.2, marker: true });
  });
  s += txt(70, 1040, 'Range intersection can become empty or Span invalid; both become violations instead of silent correction.', { size: 19, fill: MUTED });
  return svgWrap(W, H, s);
}

function executionAdjustment() {
  const W = 1920;
  const H = 1080;
  let s = '';
  s += label(70, 58, 'EXECUTION FACTS → CONTINUOUS ADJUSTMENT');
  s += txt(70, 102, 'Reality is recorded beside the plan; movable future work is re-composed', { size: 39, weight: 800 });
  s += txt(70, 137, 'Specification example from the public model. Bottom strip separates verified lifecycle evidence.', { size: 19, fill: MUTED });

  s += rect(70, 180, 1780, 560, PANEL, { rx: 24, stroke: LINE, sw: 1.5 });
  const panels = [
    ['THU / observed drift', 105],
    ['FRI / re-composed future', 980],
  ];
  const xw = 760;
  const sx = 19;
  const ex = 21.25;
  panels.forEach(([title, x]) => {
    s += txt(x, 225, title, { size: 20, weight: 850 });
    s += hourGrid(x + 95, x + xw, 260, 640, sx, ex, 1);
  });
  const lanes = [
    ['plan', 310],
    ['facts', 420],
    ['future', 530],
  ];
  lanes.forEach(([name, y]) => {
    s += txt(105, y + 24, name, { size: 15, weight: 800, fill: MUTED });
    s += txt(980, y + 24, name, { size: 15, weight: 800, fill: MUTED });
  });
  const tx1 = (h, m = 0) => timeX(200, 865, sx, ex, h, m);
  const tx2 = (h, m = 0) => timeX(1075, 1740, sx, ex, h, m);
  const span1 = (h1, m1, h2, m2) => [tx1(h1, m1), tx1(h2, m2) - tx1(h1, m1)];
  const span2 = (h1, m1, h2, m2) => [tx2(h1, m1), tx2(h2, m2) - tx2(h1, m1)];
  let z;
  z = span1(19, 0, 20, 30);
  s += bar(z[0], lanes[0][1], z[1], 42, PANEL, 'planned 90', { stroke: BLUE, sw: 2.5, dash: '8 5', textColor: BLUE, labelSize: 16 });
  z = span1(19, 12, 19, 35);
  s += bar(z[0], lanes[1][1], z[1], 42, ORANGE, '23 min', { labelSize: 14 });
  z = span1(19, 35, 19, 45);
  s += bar(z[0], lanes[1][1], z[1], 42, 'url(#hatchGray)', '', { stroke: GRAY, rx: 5 });
  z = span1(19, 45, 20, 32);
  s += bar(z[0], lanes[1][1], z[1], 42, ORANGE, '47 min', { labelSize: 14 });
  s += txt(tx1(19, 35), lanes[1][1] + 67, 'pause 19:35–19:45', { size: 14, weight: 700, fill: MUTED });
  s += txt(tx1(20, 32) + 10, lanes[1][1] + 26, 'finish 20:32', { size: 14, weight: 800, fill: ORANGE });

  z = span2(19, 0, 20, 30);
  s += bar(z[0], lanes[0][1], z[1], 42, PANEL, 'original 90', { stroke: BLUE, sw: 2.5, dash: '8 5', textColor: BLUE, labelSize: 16 });
  z = span2(19, 0, 20, 0);
  s += bar(z[0], lanes[2][1], z[1], 42, BLUE, '60 min', { labelSize: 15 });
  z = span2(20, 10, 21, 0);
  s += bar(z[0], lanes[2][1], z[1], 42, BLUE, '50 min', { labelSize: 15 });
  s += txt(tx2(20, 0) + 8, lanes[2][1] + 67, '10 min gap', { size: 14, fill: MUTED });
  s += txt(1075, lanes[1][1] + 26, 'no execution yet', { size: 15, fill: MUTED, italic: true });

  s += rect(130, 770, 720, 130, '#f0ede4', { rx: 20, stroke: LINE, sw: 1 });
  s += label(160, 810, 'ARITHMETIC PRESERVED');
  s += txt(160, 844, '90 planned − 70 active = 20 remaining', { size: 23, weight: 800 });
  s += txt(160, 875, '20 carried + 90 original = 110 future → 60 + 50', { size: 21, weight: 800, fill: BLUE_DARK });
  s += txt(160, 902, 'each future segment stays within the 45–90 min constraint', { size: 16, fill: MUTED });
  s += rect(900, 770, 820, 130, '#f0ede4', { rx: 20, stroke: LINE, sw: 1 });
  s += label(930, 810, 'BOUNDARY OF AUTOMATION');
  s += txt(930, 852, 'system re-evaluates movable future placements', { size: 21, weight: 750, fill: MINT });
  s += txt(930, 885, 'user still chooses defer / shorten / replace when capacity cannot satisfy all requirements', { size: 18, fill: RED });

  s += rect(70, 935, 1780, 100, PANEL, { rx: 18, stroke: LINE, sw: 1.2 });
  s += label(100, 973, 'VERIFIED LIFECYCLE EVIDENCE / T08 CORE HEAD · state=2 · finish_kind=0');
  const steps = ['start', 'pause', 'resume · same id', 'finish (normal)', 'reload persisted'];
  steps.forEach((st, i) => {
    const x = 105 + i * 330;
    s += circle(x, 1005, 8, MINT);
    s += txt(x + 18, 1011, st, { size: 17, weight: i === 3 ? 800 : 600, fill: i === 3 ? MINT : INK });
    if (i < steps.length - 1) s += line(x + 170, 1005, x + 300, 1005, MINT, { sw: 2, marker: true });
  });
  return svgWrap(W, H, s);
}

function backendStructure() {
  const W = 1920;
  const H = 1080;
  let s = '';
  s += label(70, 58, 'BACKEND STRUCTURE / RESPONSIBILITY BOUNDARIES');
  s += txt(70, 102, 'Clients declare and read; Core resolves and owns facts', { size: 39, weight: 800 });
  s += txt(70, 137, 'Grounded in crates-v1 api / domain / storage / worker and v1-14 endpoint contracts. Private operations are not shown.', { size: 19, fill: MUTED });

  const _yMid = 500;
  s += rect(70, 275, 250, 440, '#eef3ef', { rx: 28, stroke: MINT, sw: 1.8 });
  s += txt(195, 320, 'clients', { size: 24, weight: 850, anchor: 'middle', fill: MINT });
  ['Web', 'Android', 'Desktop', 'CLI'].forEach((c, i) => {
    s += rect(105, 355 + i * 75, 180, 50, PANEL, { rx: 25, stroke: MINT, sw: 1.5 });
    s += txt(195, 387 + i * 75, c, { size: 19, weight: 750, anchor: 'middle' });
  });
  s += txt(195, 685, 'replaceable usage surfaces', { size: 15, fill: MUTED, anchor: 'middle' });

  s += rect(370, 235, 315, 530, '#eaf0ff', { rx: 28, stroke: BLUE, sw: 1.8 });
  s += txt(527, 278, 'api crate', { size: 24, weight: 850, anchor: 'middle', fill: BLUE_DARK });
  const apiItems = [
    'POST /v1/sources',
    'POST /v1/schedule-definitions',
    'reflow + reflow/preview',
    'execution start/pause/resume/finish',
    'GET read models + timeline',
    'GET /v1/sync',
  ];
  apiItems.forEach((a, i) => {
    s += rect(400, 310 + i * 62, 255, 42, PANEL, { rx: 10, stroke: BLUE, sw: 1 });
    s += txt(527, 337 + i * 62, a, { size: 13, weight: 700, anchor: 'middle', fill: INK });
  });
  s += txt(527, 720, 'transport + validation + scope', { size: 15, fill: MUTED, anchor: 'middle' });

  const cx = 960;
  s += poly([[cx,230],[1160,330],[1160,640],[cx,740],[760,640],[760,330]], '#eee7ff', { stroke: VIOLET, sw: 3 });
  s += txt(cx, 320, 'domain crate', { size: 27, weight: 900, anchor: 'middle', fill: VIOLET });
  const domainNodes = [
    ['source_schedule', 835, 390],
    ['materialization', 1035, 390],
    ['resolver', 835, 515],
    ['execution_runtime', 1035, 515],
    ['flow / decision', 960, 625],
  ];
  domainNodes.forEach(([name,x,y]) => {
    s += rect(x-90,y-28,180,56,PANEL,{rx:28,stroke:VIOLET,sw:1.5});
    s += txt(x,y+6,name,{size:16,weight:800,anchor:'middle',fill:VIOLET});
  });
  s += txt(cx, 710, 'only Core derives Effective', { size: 18, weight: 800, fill: RED, anchor: 'middle' });

  s += rect(1245, 235, 360, 530, '#fff4d6', { rx: 28, stroke: AMBER, sw: 1.8 });
  s += txt(1425, 278, 'storage + PostgreSQL', { size: 23, weight: 850, anchor: 'middle', fill: AMBER });
  const tables = [
    'v1_source_tile',
    'v1_source_occurrence',
    'v1_placement',
    'v1_execution',
    'v1_execution_segment',
    'v1_change_set',
    'domain events / outbox',
  ];
  tables.forEach((t, i) => {
    s += rect(1280, 310 + i * 52, 290, 34, PANEL, { rx: 7, stroke: AMBER, sw: 1 });
    s += txt(1425, 333 + i * 52, t, { size: 14, weight: 700, family: MONO, anchor: 'middle' });
  });
  s += txt(1425, 720, 'canonical facts, not screen state', { size: 15, fill: MUTED, anchor: 'middle' });

  s += line(320, 435, 370, 435, INK, { sw: 3, marker: true });
  s += txt(345, 420, 'commands', { size: 14, weight: 800, fill: MUTED, anchor: 'middle' });
  s += line(370, 600, 320, 600, INK, { sw: 3, marker: true });
  s += txt(345, 625, 'reads / sync', { size: 14, weight: 800, fill: MUTED, anchor: 'middle' });
  s += line(685, 430, 760, 430, INK, { sw: 3, marker: true });
  s += txt(722, 414, 'validated command', { size: 13, weight: 800, fill: MUTED, anchor: 'middle' });
  s += line(1160, 430, 1245, 430, INK, { sw: 3, marker: true });
  s += txt(1203, 414, 'facts', { size: 13, weight: 800, fill: MUTED, anchor: 'middle' });
  s += line(1245, 590, 1160, 590, INK, { sw: 3, marker: true });
  s += txt(1203, 620, 'canonical rows', { size: 13, weight: 800, fill: MUTED, anchor: 'middle' });
  s += line(760, 610, 685, 610, INK, { sw: 3, marker: true });
  s += txt(722, 642, 'read projection', { size: 13, weight: 800, fill: MUTED, anchor: 'middle' });

  s += rect(620, 805, 900, 185, '#f5e6eb', { rx: 24, stroke: RED, sw: 1.5 });
  s += txt(1070, 848, 'worker crate / bounded asynchronous passes', { size: 24, weight: 850, anchor: 'middle', fill: RED });
  const ticks = ['flow_pass', 'prompt_tick', 'decision_tick', 'execution_tick', 'delivery_tick'];
  ticks.forEach((t, i) => {
    const x = 690 + i * 165;
    s += rect(x, 885, 140, 48, PANEL, { rx: 24, stroke: RED, sw: 1.4 });
    s += txt(x + 70, 916, t, { size: 15, weight: 800, family: MONO, fill: RED, anchor: 'middle' });
    if (i < ticks.length - 1) s += line(x + 141, 909, x + 162, 909, INK, { sw: 1.8, marker: true });
  });
  s += pathEl('M 1425 765 C 1425 805 1390 810 1350 815', AMBER, { sw: 2.5, marker: true });
  s += txt(1408, 795, 'outbox / due work', { size: 14, weight: 800, fill: AMBER, anchor: 'end' });
  s += pathEl('M 700 805 C 700 770 685 770 685 765', RED, { sw: 2.5, dash: '7 6', marker: true });
  s += txt(735, 792, 'prompts / notifications', { size: 14, weight: 800, fill: RED });


  s += rect(70, 805, 500, 185, '#202536', { rx: 22 });
  s += line(500, 805, 500, 765, INK, { sw: 2.5, dash: '6 5' });
  s += txt(512, 788, 'same command path', { size: 13, weight: 800, fill: MUTED });
  s += label(105, 845, 'COMMAND ENVELOPE / EXACT SHAPE');
  s += mtxt(105, 875, [
    'expectedRevision · idempotencyKey',
    'occurredAt · payload',
    '→ result: APPLIED / ALREADY_APPLIED / ACCEPTED',
    'errors carry numeric kind + violations[]',
  ], { size: 16, family: MONO, fill: '#f6f2e8', lineHeight: 26 });
  return svgWrap(W, H, s);
}

const visuals = {
  'concept-overview.svg': conceptOverview(),
  'declaration-generation.svg': declarationGeneration(),
  'resolution-placement.svg': resolutionPlacement(),
  'adjustment.svg': executionAdjustment(),
  'backend-structure.svg': backendStructure(),
};

for (const [name, svg] of Object.entries(visuals)) {
  fs.writeFileSync(outPathFor(name), svg);
}

const chromiumPath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch({
  ...(chromiumPath && fs.existsSync(chromiumPath) ? { executablePath: chromiumPath } : {}),
  headless: true,
});
for (const name of Object.keys(visuals)) {
  const svgPath = outPathFor(name);
  const svg = fs.readFileSync(svgPath, 'utf8');
  const width = Number(svg.match(/width="(\d+)"/)[1]);
  const height = Number(svg.match(/height="(\d+)"/)[1]);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`file://${svgPath}`);
  await page.screenshot({ path: outPathFor(name.replace(/\.svg$/, '.webp')) });
  await page.close();
}
await browser.close();
console.log(`rendered ${Object.keys(visuals).length} backend visual SVG/PNG pairs`);
