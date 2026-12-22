import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.join(root, 'out');
fs.mkdirSync(outDir, { recursive: true });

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
  const { size = 18, weight = 500, fill = INK, anchor = 'start', opacity = 1 } = o;
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" opacity="${opacity}">${esc(value)}</text>`;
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img"><defs>${defs()}</defs><rect width="${width}" height="${height}" fill="transparent"/>${body}</svg>`;
}
function connect(x1, y1, x2, y2, color, label) {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 - 10;
  return pathEl(`M ${x1} ${y1} C ${x1 + 110} ${y1}, ${x2 - 110} ${y2}, ${x2} ${y2}`, color, { sw: 10, opacity: 0.11 })
    + pathEl(`M ${x1} ${y1} C ${x1 + 110} ${y1}, ${x2 - 110} ${y2}, ${x2} ${y2}`, color, { sw: 2.1, dash: '5 6', opacity: 0.62, marker: true })
    + (label ? txt(midX, midY, label, { size: 13, weight: 800, fill: color, anchor: 'middle' }) : '');
}
function hbracket(x1, x2, y, labelText, color = BLUE_DARK) {
  return line(x1, y, x2, y, color, { sw: 2.5 })
    + line(x1, y, x1, y + 7, color, { sw: 2.5 })
    + line(x2, y, x2, y + 7, color, { sw: 2.5 })
    + txt((x1 + x2) / 2, y - 7, labelText, { size: 14, weight: 900, fill: color, anchor: 'middle' });
}

function inputCard(x, y, w, h, color, title, bodyLines) {
  let out = rect(x, y, w, h, PANEL, { rx: 18, stroke: color, sw: 2.5 });
  out += txt(x + 18, y + 31, title, { size: 17, weight: 900, fill: color });
  bodyLines.forEach((lineText, i) => {
    out += txt(x + 18, y + 59 + i * 23, lineText, { size: 13.2, weight: 650, fill: INK });
  });
  return out;
}

function conceptSvg() {
  const W = 1360;
  const H = 880;
  const scale = 1.05;
  let s = '';

  s += txt(42, 48, '入力は「予定」ではなく、要求と条件', { size: 25, weight: 900 });
  s += txt(640, 48, '出力は、配置・保護・置けない理由を含む時間構造', { size: 23, weight: 900 });
  s += txt(42, 76, '合成fixture。配置は許容される解の一例で、実測solver出力ではない。', { size: 14, weight: 650, fill: MUTED });

  // Central Core band.
  s += rect(450, 96, 124, 734, '#eef2ff', { rx: 28, stroke: '#c7d0f3', sw: 2, opacity: 0.8 });
  s += txt(512, 137, 'Core', { size: 23, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += txt(512, 220, '発生', { size: 16, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += line(489, 238, 535, 238, BLUE_DARK, { sw: 2.5, marker: true });
  s += txt(512, 358, '配置', { size: 16, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += line(489, 376, 535, 376, BLUE_DARK, { sw: 2.5, marker: true });
  s += txt(512, 606, '置けない', { size: 15, weight: 900, fill: RED, anchor: 'middle' });
  s += txt(512, 628, '理由を返す', { size: 15, weight: 900, fill: RED, anchor: 'middle' });
  s += line(489, 650, 535, 650, RED, { sw: 2.5, marker: true });

  // Report declaration.
  const ix = 42;
  const reportY = 106;
  s += inputCard(ix, reportY, 366, 190, BLUE_DARK, '宣言A レポート', [
    '合計240分必要',
    '1回45〜90分に分割できる',
    '期限 Fri 23:59 / 優先度 高',
    '使える時間 平日19:00–22:00',
  ]);
  const rbY = reportY + 148;
  const rbW = 240 * scale;
  s += rect(ix + 18, rbY, rbW, 28, BLUE_LIGHT, { rx: 9, stroke: BLUE, sw: 2, opacity: 0.55 });
  for (const boundary of [60, 150]) {
    const xx = ix + 18 + boundary * scale;
    s += line(xx, rbY + 3, xx, rbY + 25, BLUE, { sw: 1.8, opacity: 0.7 });
  }
  s += txt(ix + 18 + rbW / 2, rbY + 20, '240', { size: 15, weight: 900, fill: BLUE_DARK, anchor: 'middle' });

  // Language declaration.
  const langY = 322;
  s += inputCard(ix, langY, 366, 160, MINT, '宣言B 語学学習', [
    '30分 / 火曜・木曜',
    '07:10開始の反復',
    '継続したい固定時刻の例',
  ]);
  const lbarY = langY + 122;
  s += rect(ix + 18, lbarY, 30 * scale, 22, MINT_LIGHT, { rx: 7, stroke: MINT, sw: 2, opacity: 0.8 });
  s += rect(ix + 86, lbarY, 30 * scale, 22, MINT_LIGHT, { rx: 7, stroke: MINT, sw: 2, opacity: 0.8 });
  s += txt(ix + 140, lbarY + 17, '30 ×2', { size: 14, weight: 900, fill: MINT });

  // Bank declaration.
  const bankY = 506;
  s += inputCard(ix, bankY, 366, 156, AMBER, '宣言C 銀行・行政', [
    '45分必要',
    '期限 Sat 12:00 / 優先度 低',
    '候補は土曜09:00–12:00',
  ]);
  const bbY = bankY + 120;
  s += rect(ix + 18, bbY, 45 * scale, 22, AMBER_LIGHT, { rx: 7, stroke: AMBER, sw: 2 });
  s += txt(ix + 86, bbY + 17, '45', { size: 14, weight: 900, fill: AMBER });

  // Fixed facts.
  const fixedY = 682;
  s += inputCard(ix, fixedY, 366, 124, GRAY, '固定・保護', [
    '勤務 平日09:00–17:00',
    '通勤 / 睡眠 / 既に決まった所用',
    '自動配置で埋める対象にしない',
  ]);
  s += rect(ix + 18, fixedY + 94, 180, 18, 'url(#hatchGray)', { rx: 6, stroke: GRAY, sw: 1.5 });

  // Evening output panels.
  const eveningY = 140;
  const panelW = 180 * scale;
  const gap = 28;
  const outX = [640, 640 + panelW + gap, 640 + (panelW + gap) * 2];
  const labels = ['Wed', 'Thu', 'Fri'];
  s += txt(640, 100, '平日19:00–22:00だけがレポートに使える', { size: 15, weight: 800, fill: MUTED });
  for (let i = 0; i < 3; i++) {
    const x = outX[i];
    s += txt(x, eveningY - 12, labels[i], { size: 17, weight: 900, fill: MUTED });
    s += rect(x, eveningY, panelW, 132, PANEL, { rx: 16, stroke: LINE, sw: 2 });
    s += txt(x, eveningY + 17, '19:00', { size: 11, fill: MUTED });
    s += txt(x + panelW, eveningY + 17, '22:00', { size: 11, fill: MUTED, anchor: 'end' });
    for (const hh of [20, 21]) {
      const xx = x + (hh - 19) * 60 * scale;
      s += line(xx, eveningY + 25, xx, eveningY + 125, LINE, { sw: 1, opacity: 0.75 });
    }
  }
  const placements = [
    { day: 0, minutes: 60, label: '60' },
    { day: 1, minutes: 90, label: '90' },
    { day: 2, minutes: 90, label: '90' },
  ];
  for (const p of placements) {
    const x = outX[p.day];
    const y = eveningY + 62;
    const w = p.minutes * scale;
    s += rect(x, y, w, 48, BLUE, { rx: 11 });
    s += txt(x + w / 2, y + 31, p.label, { size: 17, weight: 900, fill: 'white', anchor: 'middle' });
    const sx = ix + 18 + (p.day === 0 ? 30 : p.day === 1 ? 105 : 195) * scale;
    s += connect(sx, rbY + 28, x + 4, y + 24, BLUE, p.day === 0 ? '総量を分割' : '');
  }
  const endX = outX[2] + panelW;
  s += line(endX + 8, eveningY + 24, endX + 20, eveningY + 66, MUTED, { sw: 2.5 });
  s += line(endX + 20, eveningY + 24, endX + 32, eveningY + 66, MUTED, { sw: 2.5 });
  s += line(endX + 54, eveningY + 8, endX + 54, eveningY + 124, BLUE_DARK, { sw: 3.5 });
  s += txt(endX + 46, eveningY + 30, 'Fri 23:59', { size: 13, weight: 900, fill: BLUE_DARK, anchor: 'end' });
  s += txt(640, eveningY + 166, '分割後も同じ色は同じ要求を指す。時間枠の外には置かない。', { size: 14, weight: 700, fill: MUTED });
  s += txt(640, eveningY + 188, '60/90/90は唯一解ではなく、条件を満たす配置例。最適化理由や実測出力ではない。', { size: 13.2, weight: 750, fill: BLUE_DARK });
  s += txt(640, eveningY + 208, '優先度は同じ時間資源の競合順だけを決める。reportとbankは直接競合しない。', { size: 13.2, weight: 750, fill: MUTED });

  // Morning language outputs.
  const langOutY = 428;
  const morningW = 75 * scale;
  const morningX = [640, 914];
  s += txt(640, langOutY - 48, '反復は同じ規則から複数回発生する', { size: 15, weight: 800, fill: MUTED });
  for (let i = 0; i < 2; i++) {
    const x = morningX[i];
    s += txt(x, langOutY - 14, i === 0 ? 'Tue' : 'Thu', { size: 17, weight: 900, fill: MUTED });
    s += rect(x, langOutY, morningW, 112, PANEL, { rx: 15, stroke: LINE, sw: 2 });
    s += txt(x, langOutY + 17, '07:00', { size: 11, fill: MUTED });
    s += txt(x + morningW, langOutY + 17, '07:45', { size: 11, fill: MUTED, anchor: 'end' });
    const slotX = x + 10 * scale;
    const yy = langOutY + 52;
    s += rect(slotX, yy, 30 * scale, 42, MINT, { rx: 9 });
    s += txt(slotX + 18, yy + 27, '30', { size: 14, weight: 900, fill: 'white', anchor: 'middle' });
    s += line(slotX, yy - 10, slotX, yy - 2, MINT, { sw: 2 });
    s += txt(slotX + 15, yy - 14, '07:10', { size: 11, weight: 900, fill: MINT, anchor: 'middle' });
    const sx = ix + (i === 0 ? 40 : 106);
    s += connect(sx, lbarY + 24, slotX + 3, yy + 21, MINT, i === 0 ? '反復が発生' : '');
  }

  // Saturday bank comparison.
  const satY = 642;
  const satX = 640;
  const satW = 180 * scale;
  s += txt(satX, satY - 50, '土曜09:00–12:00では固定所用が先に150分を占有する', { size: 15, weight: 800, fill: MUTED });
  s += txt(satX, satY - 16, 'Sat', { size: 17, weight: 900, fill: MUTED });
  s += rect(satX, satY, satW, 94, PANEL, { rx: 16, stroke: LINE, sw: 2 });
  s += txt(satX, satY + 17, '09:00', { size: 11, fill: MUTED });
  s += txt(satX + satW, satY + 17, '12:00', { size: 11, fill: MUTED, anchor: 'end' });
  const errandW = 150 * scale;
  const gapW = 30 * scale;
  s += rect(satX, satY + 30, errandW, 48, 'url(#hatchGray)', { rx: 8, stroke: GRAY, sw: 1.8 });
  s += txt(satX + errandW / 2, satY + 60, 'fixed 150', { size: 14, weight: 900, fill: MUTED, anchor: 'middle' });
  s += rect(satX + errandW, satY + 30, gapW, 48, 'white', { stroke: LINE, sw: 1.5 });
  s += txt(satX + errandW + gapW / 2, satY + 60, '30', { size: 13, weight: 900, fill: INK, anchor: 'middle' });

  const cmpY = satY + 128;
  const reqX = satX + errandW;
  const bankW = 45 * scale;
  s += rect(reqX, cmpY, bankW, 34, 'white', { rx: 9, stroke: AMBER, sw: 3 });
  s += rect(reqX + gapW, cmpY, bankW - gapW, 34, 'url(#hatchRed)');
  s += line(reqX + gapW, cmpY, reqX + gapW, cmpY + 34, RED, { sw: 2 });
  s += rect(reqX, cmpY, bankW, 34, 'transparent', { rx: 9, stroke: AMBER, sw: 3 });
  s += txt(reqX + bankW + 12, cmpY + 23, '不足15', { size: 14, weight: 900, fill: RED });
  s += txt(reqX + bankW / 2, cmpY - 12, '必要45 に対し 残30', { size: 13, weight: 900, fill: AMBER, anchor: 'middle' });
  s += line(reqX, cmpY - 6, reqX, satY + 96, LINE, { sw: 1.4, dash: '4 5' });
  const bankStartX = ix + 18 + 45 * scale;
  const bankStartY = bbY + 12;
  const bankEndX = reqX + bankW / 2;
  const bankEndY = cmpY + 34;
  const bankRoute = `M ${bankStartX} ${bankStartY} C 310 ${bankStartY}, 445 650, 550 690 C 650 760, 760 820, ${bankEndX} ${bankEndY}`;
  s += pathEl(bankRoute, AMBER, { sw: 10, opacity: 0.11 })
    + pathEl(bankRoute, AMBER, { sw: 2.1, dash: '5 6', opacity: 0.62, marker: true })
    + txt(430, 632, '置けない理由', { size: 13, weight: 800, fill: AMBER, anchor: 'middle' });
  s += txt(satX, cmpY + 64, 'bank/admin は配置済みに見せない。延期・固定予定の変更・条件変更は利用者の判断に残る。', { size: 14, weight: 700, fill: MUTED });

  return svgWrap(W, H, s);
}

function executionSvg() {
  const W = 1340;
  const H = 720;
  const scale = 5;
  const x0 = 340;
  const panelW = 180 * scale;
  let s = '';

  s += txt(42, 48, '90分の予定が70分しか実行できなかったとき', { size: 25, weight: 900 });
  s += txt(42, 76, 'Coreは事実と完了評価を返す。不足の扱いは推測で決めない。', { size: 15, weight: 700, fill: MUTED });

  // Input declaration.
  s += rect(42, 112, 246, 184, PANEL, { rx: 18, stroke: BLUE, sw: 2.5 });
  s += txt(60, 145, '宣言D', { size: 16, weight: 900, fill: BLUE_DARK });
  s += txt(60, 174, '資料作成 90分', { size: 15, weight: 850 });
  s += txt(60, 202, '1回45〜90分', { size: 13.5, weight: 650 });
  s += txt(60, 230, 'Thu 19:00–22:00', { size: 13.5, weight: 650 });
  s += txt(60, 258, '完了条件 90分', { size: 13.5, weight: 650 });

  // Time frame.
  const axisY = 130;
  s += txt(x0, axisY, 'Thu 19:00', { size: 13, weight: 700, fill: MUTED });
  s += txt(x0 + panelW, axisY, '22:00', { size: 13, weight: 700, fill: MUTED, anchor: 'end' });
  for (const hh of [20, 21]) {
    const xx = x0 + (hh - 19) * 60 * scale;
    s += line(xx, 148, xx, 398, LINE, { sw: 1.2, opacity: 0.75 });
    s += txt(xx, axisY, `${hh}:00`, { size: 12, weight: 700, fill: MUTED, anchor: 'middle' });
  }
  s += line(x0, 148, x0 + panelW, 148, LINE, { sw: 1.5 });

  // Plan lane.
  const py = 180;
  s += txt(x0, py - 10, 'plan — 配置された90分', { size: 14, weight: 900, fill: MUTED });
  s += rect(x0, py, 90 * scale, 54, BLUE_LIGHT, { rx: 12, stroke: BLUE, sw: 2.2, opacity: 0.65 });
  s += txt(x0 + 45 * scale, py + 35, '19:00–20:30 / 90', { size: 16, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  s += connect(288, 204, x0 - 5, py + 27, BLUE, '配置');

  // Fact lane.
  const fy = 292;
  s += txt(x0, fy - 10, 'fact — 観測された実行。終了後は動かさない', { size: 14, weight: 900, fill: MUTED });
  s += rect(x0, fy, 90 * scale, 54, BLUE_LIGHT, { rx: 12, stroke: BLUE, sw: 1.8, opacity: 0.1 });
  const segs = [
    { start: 12, minutes: 23, label: '23' },
    { start: 45, minutes: 47, label: '47' },
  ];
  for (const seg of segs) {
    s += rect(x0 + seg.start * scale, fy, seg.minutes * scale, 54, BLUE_DARK, { rx: 8 });
    s += txt(x0 + (seg.start + seg.minutes / 2) * scale, fy + 34, seg.label, { size: 15, weight: 900, fill: 'white', anchor: 'middle' });
  }
  s += rect(x0 + 35 * scale, fy + 5, 10 * scale, 44, 'url(#hatchGray)', { rx: 5, stroke: GRAY, sw: 1.5 });
  s += rect(x0 + 35 * scale + 24, fy + 20, 58, 18, 'white', { rx: 5, opacity: 0.82 });
  s += txt(x0 + 35 * scale + 30, fy + 34, 'pause 10', { size: 12.5, weight: 850, fill: INK });
  s += txt(x0 + 12 * scale, fy - 34, '19:12 start', { size: 12.5, weight: 800, fill: MUTED });
  s += txt(x0 + 92 * scale, fy - 34, '20:32 finish', { size: 12.5, weight: 800, fill: MUTED, anchor: 'end' });

  // Simple lock mark, not an emoji.
  const lockX = x0 + 92 * scale + 36;
  const lockY = fy + 14;
  s += rect(lockX, lockY + 14, 28, 24, PANEL, { rx: 6, stroke: GRAY, sw: 2 });
  s += pathEl(`M ${lockX + 6} ${lockY + 15} v-6 a8 8 0 0 1 16 0 v6`, GRAY, { sw: 2.5 });
  s += txt(lockX + 44, lockY + 32, '終了済み配置と履歴は変更不可', { size: 13.2, weight: 800, fill: MUTED });

  // Completion evaluation: quantity lane, outside time frame.
  const ey = 474;
  s += txt(x0, ey - 38, '評価 — 実働時間（ACTIVE_SEGMENT）を、時刻とは別の量として数える', { size: 14, weight: 900, fill: MUTED });
  s += hbracket(x0, x0 + 90 * scale, ey - 8, 'required 90');
  s += rect(x0, ey + 10, 70 * scale, 38, BLUE_DARK, { rx: 8 });
  s += rect(x0 + 70 * scale, ey + 10, 20 * scale, 38, 'url(#hatchBlue)', { stroke: BLUE, sw: 2 });
  s += line(x0 + 70 * scale, ey + 7, x0 + 70 * scale, ey + 51, BLUE_DARK, { sw: 2 });
  s += txt(x0 + 35 * scale, ey + 35, 'active 70', { size: 15, weight: 900, fill: 'white', anchor: 'middle' });
  s += txt(x0 + 80 * scale, ey + 35, 'unmet 20', { size: 14, weight: 900, fill: BLUE_DARK, anchor: 'middle' });
  for (const seg of segs) {
    const sx = x0 + (seg.start + seg.minutes / 2) * scale;
    const tx = x0 + (seg.start === 12 ? 18 : 52) * scale;
    s += pathEl(`M ${sx} ${fy + 58} C ${sx} ${fy + 100}, ${tx} ${ey - 24}, ${tx} ${ey + 8}`, BLUE, { sw: 2, dash: '4 5', opacity: 0.48 });
  }

  // Decision boundary.
  const boxY = 586;
  s += rect(x0, boxY, 430, 100, '#f2fbf7', { rx: 18, stroke: MINT, sw: 2 });
  s += txt(x0 + 20, boxY + 32, 'Coreが返すもの', { size: 16, weight: 900, fill: MINT });
  s += txt(x0 + 20, boxY + 58, '予定90と実行70の差、pauseを含む履歴、', { size: 13.5, weight: 750 });
  s += txt(x0 + 20, boxY + 82, '未完了という派生評価、read-onlyの配置', { size: 13.5, weight: 750 });

  const dx = x0 + 470;
  s += rect(dx, boxY, 470, 100, '#fff4f6', { rx: 18, stroke: RED, sw: 2 });
  s += txt(dx + 20, boxY + 32, 'Coreが決めないこと', { size: 16, weight: 900, fill: RED });
  s += txt(dx + 20, boxY + 58, 'なぜ70分で終えたか、20分をどう扱うか', { size: 13.5, weight: 750 });
  s += txt(dx + 20, boxY + 82, '続ける / 繰り越す / 条件を変えるかは利用者', { size: 13.5, weight: 750 });
  s += pathEl(`M ${x0 + 90 * scale} ${ey + 29} C ${x0 + 90 * scale + 80} ${ey + 64}, ${dx - 24} ${boxY - 28}, ${dx - 4} ${boxY + 28}`, RED, { sw: 2.5, dash: '6 5', marker: true });

  return svgWrap(W, H, s);
}

function html() {
  const concept = conceptSvg();
  const execution = executionSvg();
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tastile backend concept explanation units</title>
<style>
  :root { color-scheme: light; --ink:${INK}; --muted:${MUTED}; --paper:${PAPER}; --panel:${PANEL}; --line:${LINE}; --blue:${BLUE_DARK}; --red:${RED}; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font-family: ${FONT}; line-height: 1.65; }
  main { max-width: 1280px; margin: 0 auto; padding: 48px 32px 72px; }
  header { margin-bottom: 34px; }
  h1 { font-size: 34px; line-height: 1.25; margin: 0 0 12px; letter-spacing: -0.02em; }
  h2 { font-size: 27px; line-height: 1.3; margin: 0 0 10px; letter-spacing: -0.01em; }
  h3 { font-size: 18px; margin: 24px 0 8px; }
  p { margin: 0 0 14px; }
  .lede { font-size: 18px; max-width: 880px; }
  .unit { background: rgba(255,253,248,.78); border: 1px solid var(--line); border-radius: 28px; padding: 32px; margin: 34px 0; box-shadow: 0 16px 48px rgba(23,32,51,.06); }
  .question { border-left: 4px solid var(--blue); padding: 4px 0 4px 16px; font-weight: 750; font-size: 18px; margin: 18px 0 20px; }
  .visual { overflow-x: auto; border-radius: 20px; background: rgba(255,255,255,.56); border: 1px solid rgba(216,211,199,.75); padding: 12px; }
  .visual svg { display: block; width: 100%; min-width: 1080px; height: auto; }
  .meaning { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 20px; }
  .meaning section { background: white; border: 1px solid var(--line); border-radius: 18px; padding: 15px 16px; }
  .meaning strong { display: block; font-size: 14px; color: var(--blue); margin-bottom: 5px; }
  .meaning p { font-size: 14px; margin: 0; }
  .note { font-size: 13.5px; color: var(--muted); margin-top: 18px; }
  .warning { border: 1px solid #ecc4cc; background: #fff7f8; border-radius: 18px; padding: 14px 16px; margin-top: 18px; font-size: 14.5px; }
  .warning strong { color: var(--red); }
  @media (max-width: 760px) { main { padding: 28px 16px 48px; } .unit { padding: 20px; } .meaning { grid-template-columns: 1fr; } h1 { font-size: 27px; } }
</style>
</head>
<body>
<main>
  <header>
    <h1>Tastileのコンセプトと実行調整を、閲覧単位で説明する</h1>
    <p class="lede">このページは公開説明の研究用レンダーである。画像単体ではなく、見出し、具体的な問い、視覚説明、局所注釈、結果の意味を一つの閲覧単位として確認する。例は合成fixtureであり、実顧客データやsolver実測ではない。</p>
  </header>

  <article class="unit" id="concept-unit">
    <h2>1. Tastileは予定を直接登録する場所ではなく、生活要求を宣言する場所である</h2>
    <p class="question">問い: 金曜までに4時間のレポート、火木朝の語学、土曜午前の用事がある。勤務・通勤・睡眠は動かせない。利用者は何を入れ、Tastileは何を返すか。</p>
    <div class="visual">${concept}</div>
    <div class="meaning">
      <section><strong>入れるもの</strong><p>最終的な時刻ではなく、必要量、期限、反復、使える時間帯、優先度、動かせない予定を宣言する。図の左側は宣言であり、入力時点のカレンダーではない。</p></section>
      <section><strong>Coreがするもの</strong><p>宣言から発生を作り、条件を満たす配置を解決する。優先度は同じ時間資源を争う候補の処理順だけを決める。利用者が変更・固定した配置は自動再配置から保護される。reportの60/90/90は一意な最適解ではなく、条件を満たす配置例である。</p></section>
      <section><strong>返るもの</strong><p>配置済みの活動だけではない。保護された時間、置けない理由、利用者が判断すべき競合も返る。bank/adminは30分だけ実配置された形に見せていない。</p></section>
    </div>
    <p class="note">この統合例は docs/product-public-model.md から派生した合成fixtureである。Wed60/Thu90/Fri90は制約を満たす配置例であり、唯一の正解や実測出力として扱わない。</p>
  </article>

  <article class="unit" id="execution-unit">
    <h2>2. 実行の事実は上書きせず、不足の扱いは判断へ返す</h2>
    <p class="question">問い: 90分の予定を70分しか実行できなかった。Tastileは事実をどう残し、何を自動で決めないか。</p>
    <div class="visual">${execution}</div>
    <div class="meaning">
      <section><strong>事実が残る</strong><p>開始・中断・再開・終了はclient操作や観測イベントとしてCoreへ送られ、事実として保持される。終了済みの配置と実行履歴は read-only で、後の説明のために動かさない。</p></section>
      <section><strong>評価は導出する</strong><p>ACTIVE_SEGMENT の合計は23+47=70分。完了条件が90分なら20分未満足という派生評価になる。量の評価と時刻上の事実は別の lane に置く。</p></section>
      <section><strong>意図は推測しない</strong><p>70分で終えた理由が「完了した」「疲れた」「後で続ける」のどれかをCoreは知らない。不足20分の扱いは利用者の判断へ返す。仕様上、その判断は新しい宣言や変更としてCoreへ戻り、未来の未確定部分だけが再評価される。</p></section>
    </div>
    <div class="warning"><strong>旧v2からの修正:</strong> 木曜20:32以降に空きがあるのに20分を自動で金曜へ足す図は、Core仕様上の根拠を示せないため採用しない。金曜60+50の連続表示と10分gapの不一致も含め、今回の能力説明では自動繰越しを主張しない。</div>
    <p class="note">この例はCore仕様の実行ライフサイクル、開始時の意味固定、完了評価、履歴の不変性に対応する。合成時刻は実測ではない。詳細な用語と検証証跡は evidence map へ分離する。</p>
  </article>
</main>
</body>
</html>`;
}

const htmlPath = path.join(outDir, 'explanation-units.html');
fs.writeFileSync(htmlPath, html());

const chromiumPath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
const browser = await chromium.launch({
  ...(fs.existsSync(chromiumPath) ? { executablePath: chromiumPath } : {}),
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
await page.goto(`file://${htmlPath}`);
await page.screenshot({ path: path.join(outDir, 'explanation-units-full.png'), fullPage: true, timeout: 60000 });
for (const [id, name] of [['#concept-unit', 'explanation-unit-concept.png'], ['#execution-unit', 'explanation-unit-execution.png']]) {
  await page.locator(id).screenshot({ path: path.join(outDir, name), timeout: 60000 });
}
await page.close();
await browser.close();
console.log(`rendered explanation units to ${outDir}`);
