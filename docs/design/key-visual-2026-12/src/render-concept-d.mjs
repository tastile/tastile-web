import { chromium } from 'playwright-core';
import path from 'node:path';

function arc(cx, cy, r, a0, a1) {
  const p = (a) => {
    const rad = (a - 90) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  const [x0,y0]=p(a0), [x1,y1]=p(a1);
  const large = a1-a0 > 180 ? 1 : 0;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
}
const outer = [
  [-28,18,'#344156',7], [42,96,'#344156',7], [126,150,'#344156',7], [205,258,'#344156',7], [300,330,'#344156',7]
].map(([a,b,c,w])=>`<path d="${arc(0,0,286,a,b)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".75"/>`).join('');
const reqs = [
  [-8,54,'#2563EB',18], [78,116,'#22c55e',12], [161,198,'#f59e0b',12], [244,315,'#2563EB',18]
].map(([a,b,c,w])=>`<path d="${arc(0,0,220,a,b)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".92"/>`).join('');
const progress = `
<path d="${arc(0,0,142,-8,80)}" stroke="#f97316" stroke-width="24" fill="none" stroke-linecap="round"/>
<path d="${arc(0,0,142,88,96)}" stroke="#f97316" stroke-width="24" fill="none" stroke-linecap="round" opacity=".24"/>
<path d="${arc(0,0,142,104,188)}" stroke="#f97316" stroke-width="24" fill="none" stroke-linecap="round"/>`;
const ticks = Array.from({length:36},(_,i)=>{
  const a=i*10; const rad=(a-90)*Math.PI/180; const r1=315,r2=i%3===0?304:309;
  const x1=r1*Math.cos(rad), y1=r1*Math.sin(rad), x2=r2*Math.cos(rad), y2=r2*Math.sin(rad);
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(220,230,245,.18)" stroke-width="2"/>`;
}).join('');
const svg = `<svg viewBox="-360 -360 720 720" class="dial">
  <circle r="332" fill="rgba(255,255,255,.025)" stroke="rgba(130,160,210,.13)"/>
  ${ticks}${outer}${reqs}${progress}
  <line x1="0" y1="0" x2="0" y2="-330" stroke="rgba(248,250,252,.36)" stroke-width="2"/>
  <circle cy="-330" r="9" fill="#f8fafc"/><circle r="8" fill="#f8fafc"/>
  <text x="-42" y="-28" text-anchor="middle" class="now">NOW</text>
  <text x="-42" y="12" text-anchor="middle" class="task">Course report</text>
  <text x="-42" y="46" text-anchor="middle" class="meta">70m active · paused once</text>
  <path d="M 190 -150 C 275 -210 300 -270 323 -326" stroke="#60a5fa" stroke-width="3" fill="none" stroke-dasharray="7 8"/>
  <rect x="198" y="-272" width="128" height="44" rx="22" fill="#172554" stroke="#2563EB"/>
  <text x="262" y="-244" text-anchor="middle" class="branch">Fri evening</text>
</svg>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1440px;height:900px;overflow:hidden;background:radial-gradient(circle at 72% 50%,#0b1935 0,#030814 52%,#01040c 100%);font-family:Inter,ui-sans-serif,system-ui;color:#f7faff}
.brand{position:absolute;top:38px;left:44px;font-size:25px;font-weight:680;letter-spacing:-.03em}.brand:before{content:'◆';color:#2563eb;margin-right:10px;font-size:20px}
.copy{position:absolute;left:90px;top:150px;width:520px}h1{font-size:78px;line-height:.98;letter-spacing:-.055em;margin:0;font-weight:690}p{font-size:23px;line-height:1.42;letter-spacing:-.018em;color:rgba(219,232,255,.70);margin-top:28px}.dial{position:absolute;right:52px;top:44px;width:812px;height:812px;filter:drop-shadow(0 30px 80px rgba(37,99,235,.18))}.now{font:700 15px Inter;letter-spacing:.28em;fill:#93c5fd}.task{font:650 24px Inter;fill:#f8fafc}.meta{font:500 15px Inter;fill:#93a4bf}.branch{font:600 14px Inter;fill:#bfdbfe}.mark{position:absolute;right:44px;bottom:34px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:rgba(225,238,255,.42)}
</style></head><body><div class="brand">tastile</div><main class="copy"><h1>Act now.<br>Adjust forward.</h1><p>Execution stays visible as reality moves, while the future is resolved around it.</p></main>${svg}<div class="mark">execution-control system</div></body></html>`;
const browser = await chromium.launch({headless:true, executablePath:'/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome'});
const page = await browser.newPage({viewport:{width:1440,height:900}});
await page.setContent(html);
await page.screenshot({path:path.join(process.cwd(),'docs/design/key-visual-2026-12/candidates/concept-d-execution-compass.png')});
await browser.close();
console.log('concept-d-execution-compass');
