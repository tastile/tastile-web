import { chromium } from 'playwright-core';
import fs from 'node:fs';
const imageData=fs.readFileSync('docs/design/key-visual-2026-12/artwork/lifefield-art.png').toString('base64');
const src=`data:image/png;base64,${imageData}`;
const html=`<!doctype html><html><body style="margin:0;width:1440px;height:900px;overflow:hidden;background:#f7efe4;font-family:Inter,Arial,sans-serif">
<img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"/>
<div style="position:absolute;inset:0;background:linear-gradient(105deg,rgba(250,246,238,.95) 0%,rgba(250,246,238,.82) 28%,rgba(250,246,238,.22) 55%,rgba(250,246,238,0) 78%)"></div>
<div style="position:absolute;left:92px;top:96px;color:#172033">
<div style="font-size:15px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#2563eb;margin-bottom:44px">Tastile</div>
<h1 style="margin:0;font-size:88px;line-height:.94;letter-spacing:-.055em;font-weight:800">Life shifts.<br>Keep moving.</h1>
<p style="width:410px;margin:34px 0 0;font-size:24px;line-height:1.42;color:#435064;font-weight:500">Tastile keeps the next action coherent as real life changes.</p>
</div>
</body></html>`;
const browser=await chromium.launch({headless:true,executablePath:'/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome'});
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.setContent(html,{waitUntil:'load'});
await page.screenshot({path:'docs/design/key-visual-2026-12/candidates/concept-e-lifefield.png'});
await browser.close();
