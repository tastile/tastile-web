import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const designDir = path.join(root, 'docs/design/key-visual-2026-12');
const artDir = path.join(designDir, 'artwork');
const outDir = path.join(designDir, 'candidates');
const logoSvg = (color = 'currentColor') => `
<svg class="logo" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(512 512) scale(1.43) translate(-512 -512)"><g transform="translate(512.75 512.5) rotate(-45) scale(0.86) translate(-272 -272)"><path d="M48 0L304 0A48 48 0 0 1 352 48L352 304A48 48 0 0 1 304 352L48 352A48 48 0 0 1 0 304L0 48A48 48 0 0 1 48 0Z" fill="${color}"/><path d="M432 192L496 192A48 48 0 0 1 544 240L544 496A48 48 0 0 1 496 544L240 544A48 48 0 0 1 192 496L192 432A48 48 0 0 1 240 384L304 384A80 80 0 0 0 384 304L384 240A48 48 0 0 1 432 192Z" fill="#2563EB"/></g></g></svg>`;

const candidates = [
  {
    slug: 'concept-a-continuity',
    image: 'continuity-art.png',
    theme: 'dark',
    title: 'Life changes.<br>Execution continues.',
    sub: 'Tastile keeps the next action coherent when real life diverges.',
    layout: 'upper-left',
  },
  {
    slug: 'concept-b-instrument',
    image: 'instrument-art.png',
    theme: 'light',
    title: 'The next move,<br>resolved.',
    sub: 'One precise instrument for acting inside real life.',
    layout: 'left-center',
  },
  {
    slug: 'concept-c-structure',
    image: 'structure-art.png',
    theme: 'center-light',
    title: 'Everything life asks.<br>One workable structure.',
    sub: 'Requirements, constraints, and reality—held in motion.',
    layout: 'center',
  },
];

function html(c) {
  const imageData = fs.readFileSync(path.join(artDir, c.image)).toString('base64');
  const file = `data:image/png;base64,${imageData}`;
  const dark = c.theme === 'dark';
  const center = c.layout === 'center';
  const color = dark ? '#f7faff' : '#101522';
  const muted = dark ? 'rgba(220,232,255,.72)' : 'rgba(35,45,68,.66)';
  const pos = c.layout === 'upper-left'
    ? 'left:88px; top:104px; max-width:720px; text-align:left;'
    : c.layout === 'left-center'
      ? 'left:86px; top:50%; transform:translateY(-52%); max-width:590px; text-align:left;'
      : 'left:50%; top:50%; transform:translate(-50%,-50%); width:720px; text-align:center;';
  const shade = center ? 'text-shadow:0 1px 22px rgba(255,255,255,.92), 0 0 4px rgba(255,255,255,.95);' : dark ? 'text-shadow:0 2px 24px rgba(0,0,0,.55);' : '';
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    *{box-sizing:border-box} body{margin:0;width:1440px;height:900px;overflow:hidden;background:${dark?'#020713':'#f4f1ea'};font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:${color}}
    .art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.02) contrast(1.01)}
    .veil{position:absolute;inset:0;background:${dark?'linear-gradient(90deg,rgba(2,7,19,.78),rgba(2,7,19,.18) 48%,rgba(2,7,19,.08))':center?'linear-gradient(rgba(250,247,239,.08),rgba(250,247,239,.08))':'linear-gradient(90deg,rgba(250,247,239,.94),rgba(250,247,239,.68) 36%,rgba(250,247,239,.04) 67%)'}}
    .brand{position:absolute;top:38px;left:44px;display:flex;align-items:center;gap:12px;font-size:25px;font-weight:680;letter-spacing:-.03em;color:${color}}
    .logo{width:31px;height:31px;display:block}.brand .first{color:${dark?'#f7faff':'#101522'}}
    .copy{position:absolute;${pos}}
    h1{margin:0;font-size:${center?'64px':'76px'};line-height:.98;letter-spacing:-.055em;font-weight:690;${shade}}
    p{width:${center?'560px':'520px'};margin:${center?'28px auto 0':'28px 0 0'};font-size:23px;line-height:1.42;letter-spacing:-.018em;color:${muted};${shade}}
    .mark{position:absolute;right:44px;bottom:34px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:${dark?'rgba(225,238,255,.46)':'rgba(28,35,52,.42)'}}
  </style></head><body>
    <img class="art" src="${file}"><div class="veil"></div>
    <div class="brand" style="color:${dark?'#f7faff':'#101522'}">${logoSvg(dark?'#f7faff':'#101522')}<span class="first">tastile</span></div>
    <main class="copy"><h1>${c.title}</h1><p>${c.sub}</p></main>
    <div class="mark">execution-control system</div>
  </body></html>`;
}

const browser = await chromium.launch({ headless: true, executablePath: '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome' });
for (const c of candidates) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.screenshot({ path: path.join(outDir, `${c.slug}.png`) });
  fs.writeFileSync(path.join(outDir, `${c.slug}.html`), html(c));
  await page.close();
  console.log(c.slug);
}
await browser.close();
