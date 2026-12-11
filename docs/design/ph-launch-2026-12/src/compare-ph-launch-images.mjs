import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve('docs/design/ph-launch-2026-12');
const outDir = path.resolve('.tmp/ph-launch-comparisons');
fs.mkdirSync(outDir, { recursive: true });

const references = [
  ['ph01-griply.png', 'https://ph-files.imgix.net/44a9658e-a764-400b-b9bc-eade48f8b50b.png', 2200, 1400, 'representative-main.png', 2200, 1400],
  ['ph02-amie.png', 'https://ph-files.imgix.net/7e2eab47-741d-4f56-8900-d51ed28fcce5.png', 2540, 1520, 'gallery-01-time-structure.png', 1920, 1080],
  ['ph03-cron.png', 'https://ph-files.imgix.net/40345375-b937-4dbe-b968-a08caab8c946.png', 3240, 2160, 'gallery-02-execution-facts.png', 1920, 1080],
  ['ph04-screen-studio.jpeg', 'https://ph-files.imgix.net/6f59504b-ec57-4243-b12d-2628dd0f85e7.jpeg', 1920, 1080, 'gallery-03-adjustment-decision.png', 1920, 1080],
];

for (const [file, url] of references) {
  const target = path.join(outDir, file);
  if (!fs.existsSync(target)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`failed to fetch ${url}: HTTP ${res.status}`);
    fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()));
  }
}

for (const [, , , , finalName] of references) {
  fs.copyFileSync(path.join(root, 'final', finalName), path.join(outDir, finalName));
}

const sections = references.map(([refFile, refUrl, refW, refH, finalName, finalW, finalH], index) => {
  const scale = 0.5;
  const img = (file, width, height) => `<img src="${file}" width="${Math.round(width * scale)}" height="${Math.round(height * scale)}" alt="${file}">`;
  return `<section>
    <h2>PH0${index + 1} / ${finalName}</h2>
    <p>Both images are rendered at 50% of their native pixel dimensions. Widths differ when the source dimensions differ; magnification is identical.</p>
    <div class="row">
      <figure>${img(refFile, refW, refH)}<figcaption>reference ${refW}×${refH}<br><a href="${refUrl}">${refUrl}</a></figcaption></figure>
      <figure>${img(finalName, finalW, finalH)}<figcaption>Tastile ${finalW}×${finalH}</figcaption></figure>
    </div>
  </section>`;
}).join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Tastile PH launch comparison</title><style>
body{margin:0;padding:32px;background:#dfe4ee;color:#172033;font-family:Inter,Arial,sans-serif}section{margin:0 0 56px}h2{font-size:22px;margin:0 0 8px}p{font-size:14px;color:#4b5365}.row{display:flex;gap:28px;align-items:flex-start}figure{margin:0}img{display:block;background:white;box-shadow:0 12px 36px rgba(20,30,55,.18)}figcaption{max-width:720px;margin-top:8px;font-size:12px;line-height:1.4;color:#4b5365;overflow-wrap:anywhere}
</style></head><body><h1>Same-scale comparison — temporary local review artifact</h1><p>Reference files are temporary research copies in .tmp and must not be committed.</p>${sections}</body></html>`;
fs.writeFileSync(path.join(outDir, 'index.html'), html);
const browser = await chromium.launch({ executablePath: '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: 1 });
await page.goto(`file://${path.join(outDir, 'index.html')}`);
await page.screenshot({ path: path.join(outDir, 'top.png'), fullPage: false });
await browser.close();
console.log(path.join(outDir, 'index.html'));
