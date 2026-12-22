import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const base = path.join(root, 'docs/design/key-visual-2026-12/value-study');
const outDir = path.join(base, 'comparisons');
const executablePath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
fs.mkdirSync(outDir, { recursive: true });

const img = (rel) => `data:image/png;base64,${fs.readFileSync(path.join(base, rel)).toString('base64')}`;
const page = (title, items) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:1440px;height:900px;background:#101318;color:white;font-family:Inter,ui-sans-serif,system-ui,sans-serif;padding:34px}h1{margin:0 0 22px;font-size:25px;letter-spacing:-.03em}.grid{display:grid;grid-template-columns:repeat(${items.length},1fr);gap:18px}.tile{height:770px;border-radius:20px;overflow:hidden;background:#1c2230;box-shadow:0 18px 50px rgba(0,0,0,.28)}.tile img{width:100%;height:710px;object-fit:cover;object-position:top center;display:block}.tile b{display:block;height:60px;padding:18px 18px 0;font-size:14px;font-weight:760}
</style></head><body><h1>${title}</h1><div class="grid">${items.map(([label,src])=>`<div class="tile"><img src="${src}"><b>${label}</b></div>`).join('')}</div></body></html>`;

const sheets = [
  ['comparison-paid-promises.png', 'Paid scheduling products vs selected Tastile value candidate — equal tile scale', [
    ['Motion — AI task manager first view', img('references/motion-ai-task-manager.png')],
    ['SkedPal — AI calendar first view', img('references/skedpal-home.png')],
    ['Sunsama — daily planning first view', img('references/sunsama-daily-planning.png')],
    ['Tastile C — repair night gone', img('candidates/value-c-repair-night-gone.png')],
  ]],
  ['comparison-life-planners.png', 'Visual planner/focus references vs Tastile candidates — equal tile scale', [
    ['Structured — lifestyle first view', img('references/structured-home.png')],
    ['Tiimo — official focus reference', img('references/tiimo-focus-official.png')],
    ['Tastile A — material ribbon', img('candidates/value-a-material-ribbon.png')],
    ['Tastile B — interrupted evening', img('candidates/value-b-interrupted-evening.png')],
  ]],
  ['comparison-candidate-selection.png', 'Tastile value candidates — equal tile scale', [
    ['A — material ribbon', img('candidates/value-a-material-ribbon.png')],
    ['B — interrupted evening', img('candidates/value-b-interrupted-evening.png')],
    ['C — repair night gone', img('candidates/value-c-repair-night-gone.png')],
  ]],
];

const browser = await chromium.launch({ executablePath, headless: true });
for (const [name, title, items] of sheets) {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await p.setContent(page(title, items), { waitUntil: 'load' });
  await p.screenshot({ path: path.join(outDir, name) });
  await p.close();
  console.log(`rendered ${name}`);
}
await browser.close();
