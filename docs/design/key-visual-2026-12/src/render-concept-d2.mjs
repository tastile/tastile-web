import { chromium } from 'playwright-core';
import path from 'node:path';

function point(t) {
  const a = (-90 + t * 360) * Math.PI / 180;
  const r = 55 + 65 * t;
  return [r * Math.cos(a), r * Math.sin(a)];
}
function spiralPath(t0=0,t1=3,steps=220) {
  const pts=[];
  for (let i=0;i<=steps;i++) pts.push(point(t0+(t1-t0)*i/steps));
  return `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} ` + pts.slice(1).map(p=>`L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
}
function labelAt(t,dx,dy,text,cls,anchor='middle') {
  const [x,y]=point(t);
  return `<text x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" text-anchor="${anchor}" class="${cls}">${text}</text>`;
}
function nodeAt(t,r,fill,stroke='none',opacity=1) {
  const [x,y]=point(t);
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" opacity="${opacity}"/>`;
}
function pillAt(t,dx,dy,w,h,fill,stroke,text,cls,opacity=1) {
  const [x,y]=point(t);
  return `<g opacity="${opacity}"><rect x="${(x+dx-w/2).toFixed(1)}" y="${(y+dy-h/2).toFixed(1)}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="${stroke}"/><text x="${(x+dx).toFixed(1)}" y="${(y+dy+4).toFixed(1)}" text-anchor="middle" class="${cls}">${text}</text></g>`;
}
const base=spiralPath(0,3);
const active1=spiralPath(0,0.56,80);
const active2=spiralPath(0.68,1.02,45);
const reroute=spiralPath(1.33,1.93,80);
const future=spiralPath(1.02,2.86,180);
const [ox,oy]=point(1.32);
const [nx,ny]=point(1.95);
const [fx,fy]=point(2.88);
const svg=`<svg viewBox="-390 -350 780 700" class="spiral">
<defs>
  <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#60a5fa"/></marker>
</defs>
<circle r="312" fill="rgba(255,255,255,.018)" stroke="rgba(147,197,253,.10)"/>
<path d="${base}" stroke="rgba(148,163,184,.22)" stroke-width="3" fill="none"/>
<path d="${future}" stroke="#2563eb" stroke-width="4" fill="none" opacity=".42"/>
<path d="${reroute}" stroke="#60a5fa" stroke-width="9" fill="none" opacity=".92" filter="url(#glow)" marker-end="url(#arrow)"/>
<path d="${active1}" stroke="#f97316" stroke-width="17" fill="none" stroke-linecap="round" filter="url(#glow)"/>
<path d="${active2}" stroke="#f97316" stroke-width="17" fill="none" stroke-linecap="round" opacity=".72"/>
${nodeAt(.60,8,'#f8fafc','none',.95)}
<g transform="translate(${point(.63)[0]},${point(.63)[1]})"><line x1="-8" y1="-8" x2="8" y2="8" stroke="#f8fafc" stroke-width="3"/><line x1="8" y1="-8" x2="-8" y2="8" stroke="#f8fafc" stroke-width="3"/></g>
${labelAt(.58,42,-18,'paused','pauseLabel','start')}
${pillAt(1.33,-8,-38,106,34,'rgba(15,23,42,.72)','rgba(148,163,184,.55)','Thu 20:00','oldLabel',.82)}
<line x1="${ox-24}" y1="${oy-18}" x2="${ox+24}" y2="${oy+18}" stroke="rgba(248,113,113,.72)" stroke-width="3"/>
${pillAt(1.95,10,-44,116,38,'rgba(30,64,175,.95)','#93c5fd','Fri 19:00','newLabel')}
${pillAt(1.62,-36,32,86,34,'rgba(51,65,85,.76)','rgba(148,163,184,.24)','dinner','constraint')}
${pillAt(2.38,20,38,82,34,'rgba(51,65,85,.76)','rgba(148,163,184,.24)','sleep','constraint')}
<circle cx="${fx}" cy="${fy}" r="9" fill="#f59e0b"/>
<path d="M ${fx+8} ${fy-3} C ${fx+64} ${fy-44} ${fx+98} ${fy-62} ${fx+132} ${fy-66}" stroke="rgba(245,158,11,.65)" stroke-width="2" fill="none"/>
<path d="M ${fx+9} ${fy+4} C ${fx+64} ${fy+42} ${fx+98} ${fy+60} ${fx+132} ${fy+64}" stroke="rgba(245,158,11,.65)" stroke-width="2" fill="none"/>
<g opacity=".94"><rect x="${fx+118}" y="${fy-88}" width="132" height="34" rx="17" fill="rgba(30,41,59,.78)" stroke="rgba(245,158,11,.44)"/><text x="${fx+184}" y="${fy-66}" text-anchor="middle" class="choice">move errand</text><rect x="${fx+118}" y="${fy+48}" width="132" height="34" rx="17" fill="rgba(30,41,59,.78)" stroke="rgba(245,158,11,.44)"/><text x="${fx+184}" y="${fy+70}" text-anchor="middle" class="choice">trim report</text></g>
${labelAt(2.83,42,-4,'Sat errand does not fit','conflict','start')}
<circle cx="0" cy="0" r="82" fill="rgba(2,6,23,.82)" stroke="rgba(249,115,22,.42)"/>
<text x="0" y="-26" text-anchor="middle" class="now">NOW</text>
<text x="0" y="9" text-anchor="middle" class="task">Course report</text>
<text x="0" y="42" text-anchor="middle" class="meta">42m active · one pause</text>
</svg>`;
const html=`<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1440px;height:900px;overflow:hidden;background:radial-gradient(circle at 71% 47%,#102040 0,#071226 48%,#030712 100%);font-family:Inter,ui-sans-serif,system-ui;color:#f8fafc}
.brand{position:absolute;top:42px;left:48px;font-size:25px;font-weight:700;letter-spacing:-.03em}.brand:before{content:'◆';color:#f97316;margin-right:10px;font-size:19px}.copy{position:absolute;left:90px;top:158px;width:480px}h1{font-size:80px;line-height:.97;letter-spacing:-.058em;margin:0;font-weight:720}p{font-size:23px;line-height:1.42;letter-spacing:-.018em;color:rgba(226,232,240,.70);margin-top:30px}.spiral{position:absolute;right:-10px;top:78px;width:830px;height:746px;filter:drop-shadow(0 30px 80px rgba(37,99,235,.18))}.now{font:760 15px Inter;letter-spacing:.28em;fill:#fdba74}.task{font:700 23px Inter;fill:#f8fafc}.meta{font:530 15px Inter;fill:#cbd5e1}.pauseLabel{font:600 12px Inter;fill:#fecaca;letter-spacing:.04em}.oldLabel{font:650 14px Inter;fill:#94a3b8}.newLabel{font:750 15px Inter;fill:#eff6ff}.constraint{font:620 13px Inter;fill:#cbd5e1}.choice{font:650 13px Inter;fill:#fde68a}.conflict{font:650 13px Inter;fill:#fbbf24}.mark{position:absolute;right:46px;bottom:34px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:rgba(225,238,255,.42)}
</style></head><body><div class="brand">tastile</div><main class="copy"><h1>Now stays clear.<br>Next keeps working.</h1><p>Observed execution reshapes what comes next—without hiding the choices still yours.</p></main>${svg}<div class="mark">execution-control system</div></body></html>`;
const browser=await chromium.launch({headless:true,executablePath:'/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome'});
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.setContent(html);
await page.screenshot({path:path.join(process.cwd(),'docs/design/key-visual-2026-12/candidates/concept-d2-execution-spiral.png')});
await browser.close();
console.log('concept-d2-execution-spiral');
