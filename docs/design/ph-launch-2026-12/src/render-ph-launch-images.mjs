import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';

const root = path.resolve('docs/design/ph-launch-2026-12');
const outDir = path.join(root, 'final');
fs.mkdirSync(outDir, { recursive: true });
const img = (name) => `data:image/png;base64,${fs.readFileSync(path.join(root, 'materials', name)).toString('base64')}`;

const css = `
  *{box-sizing:border-box} body{margin:0;font-family:Inter,'Noto Sans CJK JP','Noto Sans JP',Arial,sans-serif;background:#111}
  .canvas{position:relative;overflow:hidden}
  .window{background:#f7f8fb;border-radius:22px;overflow:hidden;box-shadow:0 44px 110px rgba(3,10,32,.34),0 8px 22px rgba(3,10,32,.22);border:1px solid rgba(255,255,255,.52)}
  .window img{display:block;width:100%;height:100%;object-fit:cover;object-position:top left}
  .phone{position:absolute;background:#0b0d12;border-radius:58px;padding:14px;box-shadow:0 54px 100px rgba(0,0,0,.45),inset 0 0 0 2px rgba(255,255,255,.13)}
  .phone .screen{width:100%;height:100%;overflow:hidden;border-radius:44px;background:#f7f7f9}
  .phone .screen img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
  .phone:before{content:none;display:none}
  .brand{position:absolute;color:white;font-weight:650;letter-spacing:-.02em;display:flex;align-items:center;gap:14px}
  .brand-mark{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#7c66ff,#42d5ba);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
  .caption{position:absolute;color:rgba(255,255,255,.86);font-size:24px;line-height:1.35;letter-spacing:-.01em}
  .gallery-title{position:absolute;left:78px;top:46px;font-size:34px;line-height:1.12;font-weight:680;letter-spacing:-.025em;color:#171a22;z-index:4;max-width:980px}
  .gallery-sub{position:absolute;left:80px;top:94px;font-size:18px;line-height:1.4;color:#596070;z-index:4;max-width:760px}
  .tag{display:inline-block;border-radius:999px;padding:8px 14px;background:rgba(255,255,255,.88);border:1px solid rgba(25,32,48,.08);box-shadow:0 8px 24px rgba(18,27,50,.10);font-size:18px;font-weight:620;color:#252b38}
  .note{position:absolute;z-index:5;font-size:18px;line-height:1.35;color:#343b4a;background:rgba(255,255,255,.90);border:1px solid rgba(29,35,50,.08);border-radius:14px;padding:10px 14px;box-shadow:0 10px 28px rgba(20,28,48,.12)}
  .panel{background:#f7f8fb;border-radius:18px;overflow:hidden;box-shadow:0 28px 70px rgba(23,31,55,.18);border:1px solid rgba(255,255,255,.72)}
  .panel img{display:block;width:100%;height:100%;object-fit:cover;object-position:top left}
`;

function mainPage(){
 return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
 .canvas{width:2200px;height:1400px;background:
   radial-gradient(circle at 78% 8%,rgba(101,220,190,.55),transparent 34%),
   radial-gradient(circle at 8% 82%,rgba(125,102,255,.46),transparent 38%),
   linear-gradient(128deg,#111b3f 0%,#253f92 47%,#1d796f 100%)}
 .arc{position:absolute;border:1px solid rgba(255,255,255,.16);border-radius:50%;filter:blur(.2px)}
 .desktop{position:absolute;left:76px;top:150px;width:1900px;height:1120px}
 .desktop img{object-position:top left}
 .phone{left:1660px;top:340px;width:390px;height:670px}
 .prompt-card{position:absolute;left:880px;top:830px;width:560px;height:194px;border-radius:24px;overflow:hidden;box-shadow:0 26px 70px rgba(3,10,32,.34);border:1px solid rgba(255,255,255,.62);background:#f7f8fb}
 .prompt-card img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}
 .phone .screen img{object-position:top center}
 .brand{left:98px;top:74px;font-size:38px}
 .caption{left:104px;top:126px;font-size:20px;color:rgba(255,255,255,.70)}
 .proof{position:absolute;right:92px;top:42px;color:rgba(255,255,255,.58);font-size:15px;letter-spacing:.01em;z-index:5}.execbar-main{position:absolute;left:350px;top:1085px;width:1500px;height:145px;z-index:6;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 20px 54px rgba(2,8,28,.30);border:1px solid rgba(255,255,255,.72)}.execbar-main img{width:100%;height:100%;object-fit:contain;object-position:center left;display:block}
 </style></head><body><div class="canvas">
  <div class="arc" style="width:1160px;height:1160px;right:-340px;top:-500px"></div>
  <div class="arc" style="width:860px;height:860px;right:-160px;top:-320px"></div>
  <div class="arc" style="width:760px;height:760px;left:-420px;bottom:-460px"></div>
  <div class="brand"><span class="brand-mark"></span><span>Tastile</span></div>
  <div class="caption">Start, pause, finish — without losing the week.</div>
  <div class="proof">actual client surfaces · synthetic life fixture</div>
  <div class="window desktop"><img src="${img('tastile-week-evening-hero-crop.png')}"></div>
  <div class="prompt-card"><img src="${img('tastile-prompt-card-crop.png')}"></div>
  <div class="execbar-main"><img src="${img('tastile-execution-bar-compact.png')}"></div>
  <div class="phone"><div class="screen"><img src="${img('tastile-tasks-mobile.png')}"></div></div>
 </div></body></html>`;
}

function galleryOne(){
 return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
 .canvas{width:1920px;height:1080px;background:linear-gradient(132deg,#eef3ff 0%,#f7f4ff 54%,#e7f7f1 100%)}
 .week{position:absolute;right:72px;top:210px;width:1220px;height:579px}
 .rec{position:absolute;left:78px;top:218px;width:535px;height:640px}
 .pill1{position:absolute;left:92px;top:184px;z-index:5}.pill2{position:absolute;right:98px;top:896px;z-index:5}
 .line{position:absolute;left:625px;top:405px;width:240px;height:2px;background:#2f3748;opacity:.42}.line:after{content:'';position:absolute;right:-2px;top:-5px;border-left:12px solid #2f3748;border-top:6px solid transparent;border-bottom:6px solid transparent}
 </style></head><body><div class="canvas">
  <div class="gallery-title">Your requirements become a week.</div>
  <div class="gallery-sub">Time windows, duration, protected routines, and fixed obligations meet in one structure.</div>
  <div class="tag pill1">repeat + duration + window</div>
  <div class="tag pill2">placed around work, commute, and errands</div>
  <div class="panel week"><img src="${img('tastile-week-language-crop.png')}"></div>
  <div class="panel rec"><img src="${img('tastile-recurring-authoring-crop.png')}"></div>
  <div class="line"></div>
 </div></body></html>`;
}

function galleryTwo(){
 return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
 .canvas{width:1920px;height:1080px;background:linear-gradient(132deg,#f7f8fb 0%,#edf2ff 58%,#e8f7f1 100%)}
 .week{position:absolute;left:70px;top:190px;width:1238px;height:774px}
 .mobile{left:1398px;top:188px;width:390px;height:720px;padding:12px;border-radius:48px}.mobile:before{width:96px;height:23px;top:23px}.mobile .screen{border-radius:36px}.mobile .screen img{height:680px}
 .now{left:104px;top:890px}.execbar{position:absolute;left:400px;top:735px;width:950px;height:82px;z-index:6;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 18px 48px rgba(20,28,48,.20);border:1px solid rgba(255,255,255,.7)}.execbar img{width:100%;height:100%;object-fit:contain;object-position:center left;display:block}.prompt-inline{position:absolute;left:850px;top:825px;width:480px;height:166px;z-index:7;border-radius:20px;overflow:hidden;background:#f7f8fb;box-shadow:0 24px 62px rgba(23,31,55,.24);border:1px solid rgba(255,255,255,.78)}.prompt-inline img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
 </style></head><body><div class="canvas">
  <div class="gallery-title">Execution stays attached to the day.</div>
  <div class="gallery-sub">The active work, remaining time, pause, and finish stay attached to the same day.</div>
  <div class="panel week"><img src="${img('tastile-week-evening.png')}"></div>
  <div class="phone mobile"><div class="screen"><img src="${img('tastile-tasks-mobile-list.png')}"></div></div>
  <div class="execbar"><img src="${img('tastile-execution-bar-compact.png')}"></div>
  <div class="prompt-inline"><img src="${img('tastile-prompt-card-crop.png')}"></div>
 </div></body></html>`;
}

function galleryThree(){
 return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
 .canvas{width:1920px;height:1080px;background:linear-gradient(132deg,#f4f6fb 0%,#f0edff 48%,#e9f7f3 100%)}
 .week{position:absolute;left:70px;top:176px;width:1100px;height:688px;filter:saturate(.96)}
 .v2{position:absolute;right:60px;top:70px;width:620px;height:969px}
 .v2 img{object-position:top left}
 .adopted{position:absolute;left:600px;top:475px;width:540px;height:545px;z-index:6;border-radius:20px;overflow:hidden;background:#f7f8fb;box-shadow:0 28px 70px rgba(23,31,55,.24);border:1px solid rgba(255,255,255,.78)}
 .adopted img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}
 .choice{right:116px;top:876px;width:560px}
 .adopted-label{position:absolute;left:606px;top:438px;z-index:7;font-size:17px;font-weight:650;color:#252b38;background:rgba(255,255,255,.92);border:1px solid rgba(29,35,50,.08);border-radius:999px;padding:8px 13px;box-shadow:0 8px 24px rgba(18,27,50,.10)}
 .arrow{position:absolute;left:1108px;top:330px;width:118px;height:2px;background:#2f3748;opacity:.38}.arrow:after{content:'';position:absolute;right:-2px;top:-5px;border-left:12px solid #2f3748;border-top:6px solid transparent;border-bottom:6px solid transparent}
 </style></head><body><div class="canvas">
  <div class="gallery-title">Adjustment is proposed. The decision stays with you.</div>
  <div class="gallery-sub">Candidate placements are concrete enough to inspect, adopt, or discard.</div>
  <div class="panel week"><img src="${img('tastile-week-morning.png')}"></div>
  <div class="panel v2"><img src="${img('tastile-v2-full-crop.png')}"></div>
  <div class="adopted-label">after adopt: 07:10–07:40</div>
  <div class="adopted"><img src="${img('tastile-v2-adopted-crop.png')}"></div>
 </div></body></html>`;
}

const pages=[
 ['representative-main.png',mainPage(),2200,1400],
 ['gallery-01-time-structure.png',galleryOne(),1920,1080],
 ['gallery-02-execution-facts.png',galleryTwo(),1920,1080],
 ['gallery-03-adjustment-decision.png',galleryThree(),1920,1080],
];
const browser=await chromium.launch({executablePath:'/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true});
for(const [name,html,width,height] of pages){
 const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
 await page.setContent(html,{waitUntil:'load'});
 await page.waitForTimeout(350);
 await page.screenshot({path:path.join(outDir,name),fullPage:false});
 await page.close();
 console.log(name,width,height);
}
await browser.close();
