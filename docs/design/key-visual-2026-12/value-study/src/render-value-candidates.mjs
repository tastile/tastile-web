import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'docs/design/key-visual-2026-12/value-study/candidates');
const executablePath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';
fs.mkdirSync(outDir, { recursive: true });

const frame = (body, css) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1440px;height:900px;overflow:hidden}body{font-family:"Noto Sans CJK JP","Noto Sans JP","Hiragino Sans",Inter,ui-sans-serif,system-ui,sans-serif;color:#111827}button{font:inherit;border:0}
${css}
</style></head><body>${body}</body></html>`;

const logo = `<span class="logoMark"><span class="logoBlack"></span><span class="logoBlue"></span></span>`;
const shared = `
.logoMark{position:relative;display:inline-block;width:34px;height:34px;border-radius:9px;background:#fff;box-shadow:inset 0 0 0 1px rgba(15,23,42,.08)}
.logoBlack{position:absolute;left:7px;top:9px;width:13px;height:13px;border-radius:4px;background:#101318;transform:rotate(45deg)}
.logoBlue{position:absolute;left:17px;top:10px;width:12px;height:12px;border-radius:4px;background:#2868f0;transform:rotate(45deg) skew(-8deg,-8deg)}
.brandLine{position:absolute;left:34px;top:28px;display:flex;align-items:center;gap:10px;font-weight:760;font-size:15px;letter-spacing:.01em;z-index:20}
.spec{position:absolute;right:30px;bottom:20px;font-size:10px;letter-spacing:.045em;color:rgba(15,23,42,.46);z-index:20}
.kicker{font-size:11px;font-weight:820;letter-spacing:.18em;text-transform:uppercase;color:#2868f0}
.jpHead{font-weight:850;letter-spacing:-.065em;line-height:1.04;margin:0;color:#0b1020}
.jpSub{font-size:18px;line-height:1.65;color:#4b5563;margin:0}
`;

const candidateC = () => {
  const body = `
  <div class="contrastScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <header>
      <div class="kicker">value hypothesis · execution control</div>
      <h1 class="jpHead">No more nights<br>spent fixing<br>the plan.</h1>
      <p class="jpSub">Keep the facts. Let the future adjust.</p>
    </header>
    <main class="stage">
      <section class="repairSide">
        <div class="repairClock">22:47</div>
        <div class="repairNote">fixing the plan<br>again</div>
        <div class="paper p1"><b>木曜</b><i>19:00 report</i><s>19:00 report</s><em>× moved</em></div>
        <div class="paper p2"><b>金曜</b><i>study 07:10</i><s>report?</s><em>drag again</em></div>
        <div class="paper p3"><b>土曜</b><i>bank 45m</i><s>does not fit</s><em>?</em></div>
        <div class="cursorHand"></div>
        <div class="redline r1"></div><div class="redline r2"></div>
      </section>
      <section class="honestSide">
        <div class="quietLabel">Thursday’s slip stays factual</div>
        <div class="timeRail">
          <div class="dayTag thu">THU</div><div class="dayTag fri">FRI</div><div class="dayTag sat">SAT</div>
          <div class="fixed work">fixed work</div>
          <div class="fixed sleep">sleep protected</div>
          <div class="fact f1"><small>23m active</small></div>
          <div class="pauseFact"><small>10m</small></div>
          <div class="fact f2"><small>47m active</small></div>
          <div class="nowCard"><small>NOW · 20:32</small><b>Course report</b><span>started 19:12 · pause 10m · active 70m</span></div>
          <div class="future futureStudy"><small>recurring</small><b>study 07:10</b></div>
          <div class="future futureReport"><small>future adjusts</small><b>remaining report · 50m</b><div class="planDelta"><i class="was"></i><i class="added"></i></div><span class="deltaText">was 30m · Fri 19:00–19:50</span></div>
          <div class="choice"><small>human choice</small><b>bank errand does not fit Sat noon</b></div>
          <div class="inputStrip"><small>entered once</small><span>report due Fri · study Tue/Thu · bank by Sat noon · sleep protected</span></div>
          <div class="opsStrip"><small>during life</small><span>start / pause / resume / finish — no plan repair</span></div>
        </div>
      </section>
      <div class="splitGlow"></div>
    </main>
    <footer>
      <span>Same life requirements: report due Fri · language review Tue/Thu · bank errand by Sat noon · sleep protected</span>
      <b>What disappears is the nightly repair work.</b>
    </footer>
    <div class="spec">synthetic life fixture · target execution-control model</div>
  </div>`;
  const css = `${shared}
  .contrastScene{position:relative;width:1440px;height:900px;background:linear-gradient(100deg,#11131a 0,#171a22 36%,#f4f1e9 36%,#f7f5ef 100%);overflow:hidden}
  header{position:absolute;left:70px;top:86px;width:430px;z-index:5}.contrastScene .jpHead{font-size:54px;color:#f8fafc}.contrastScene .jpSub{margin-top:18px;color:#aeb7c4}
  .stage{position:absolute;left:0;right:0;top:250px;height:545px}
  .repairSide{position:absolute;left:0;top:0;width:515px;height:545px;background:linear-gradient(180deg,#14161d,#0d0f14);overflow:hidden;color:#dbe1ea}
  .repairClock{position:absolute;left:36px;top:30px;font-size:14px;font-weight:800;letter-spacing:.08em;color:#94a3b8}.repairNote{position:absolute;left:36px;top:66px;font-size:29px;line-height:1.22;font-weight:800;letter-spacing:-.04em;color:#f8fafc}
  .paper{position:absolute;width:230px;height:150px;border-radius:18px;background:#e8e1d3;color:#20242e;padding:18px;box-shadow:0 25px 55px rgba(0,0,0,.38)}.paper b{display:block;font-size:13px;letter-spacing:.08em;color:#64748b}.paper i,.paper s,.paper em{display:block;margin-top:13px;font-size:14px}.paper s{color:#94a3b8}.paper em{color:#dc2626;font-weight:800}.p1{left:42px;top:190px;transform:rotate(-7deg)}.p2{left:150px;top:272px;transform:rotate(5deg);background:#d8d0c1}.p3{left:54px;top:350px;transform:rotate(-2deg);opacity:.9}
  .cursorHand{position:absolute;left:318px;top:330px;width:76px;height:76px;border-radius:50%;border:3px solid rgba(255,255,255,.8);box-shadow:0 0 0 10px rgba(255,255,255,.06)}.cursorHand:after{content:"";position:absolute;left:32px;top:32px;width:42px;height:3px;background:white;transform:rotate(45deg);transform-origin:left center}.redline{position:absolute;height:3px;background:#ef4444;box-shadow:0 0 12px rgba(239,68,68,.5)}.r1{left:67px;top:253px;width:145px;transform:rotate(-8deg)}.r2{left:178px;top:341px;width:130px;transform:rotate(6deg)}
  .honestSide{position:absolute;left:515px;right:0;top:0;height:545px;background:radial-gradient(circle at 67% 44%,#ffffff 0,#f8f4ea 43%,#eee8da 100%)}
  .quietLabel{position:absolute;left:60px;top:31px;font-size:13px;font-weight:820;color:#5b6472}.timeRail{position:absolute;left:60px;top:90px;width:790px;height:430px;border-radius:32px;background:rgba(255,255,255,.54);box-shadow:inset 0 0 0 1px rgba(70,60,38,.08)}
  .timeRail:before{content:"";position:absolute;left:45px;right:45px;top:166px;height:10px;border-radius:999px;background:#d7d1c4}.dayTag{position:absolute;top:34px;font-size:10px;font-weight:850;letter-spacing:.13em;color:#8a8171}.thu{left:50px}.fri{left:300px}.sat{left:570px}
  .fixed{position:absolute;top:78px;height:54px;border-radius:16px;background:#7c8492;color:white;font-size:10px;font-weight:800;padding:8px 12px;opacity:.8}.work{left:54px;width:184px}.sleep{left:554px;width:160px;background:#565f6f}
  .fact{position:absolute;top:150px;height:42px;border-radius:12px;background:#245fd6;box-shadow:0 10px 24px rgba(36,95,214,.25);color:white;padding:8px 10px;font-size:9px;font-weight:700}.f1{left:54px;width:69px;border-radius:12px 4px 4px 12px}.f2{left:153px;width:141px;border-radius:4px 12px 12px 4px}.pauseFact{position:absolute;top:150px;left:123px;width:30px;height:42px;background:#c94b4b;color:white;font-size:8px;font-weight:800;padding:8px 3px;text-align:center}
  .nowCard{position:absolute;left:88px;top:218px;width:260px;border-radius:22px;background:#0f172a;color:white;padding:18px 20px;box-shadow:0 22px 50px rgba(15,23,42,.24)}.nowCard small{font-size:10px;letter-spacing:.1em;color:#93c5fd}.nowCard b{display:block;margin-top:6px;font-size:23px;letter-spacing:-.04em}.nowCard span{display:block;margin-top:8px;font-size:10px;color:#b8c3d6}
  .future{position:absolute;top:224px;border-radius:18px;background:rgba(40,104,240,.13);border:2px solid rgba(40,104,240,.55);color:#1d4ed8;padding:12px 14px;backdrop-filter:blur(3px)}.future small,.choice small{display:block;font-size:9px;font-weight:850;letter-spacing:.07em;text-transform:uppercase;opacity:.72}.future b,.choice b{display:block;margin-top:5px;font-size:13px}.futureStudy{left:348px;width:128px;top:254px}.futureReport{left:440px;width:170px}.planDelta{display:flex;height:8px;border-radius:99px;overflow:hidden;margin-top:10px;background:#dbeafe}.planDelta .was{width:60%;background:#2563eb}.planDelta .added{width:40%;background:#93c5fd}.deltaText{display:block;margin-top:5px;font-size:9px;color:#3b5aa8}.choice{position:absolute;left:610px;top:235px;width:165px;border-radius:18px;background:#fff5c7;border:2px solid #d9a400;color:#6b4e00;padding:12px 14px}
  .inputStrip,.opsStrip{position:absolute;left:52px;right:52px;display:flex;gap:12px;align-items:center;border-top:1px solid #ddd5c6;padding-top:9px;font-size:10px;color:#6f7683}.inputStrip{top:356px}.opsStrip{top:392px;padding-top:0;border-top:0}.inputStrip small,.opsStrip small{width:82px;flex:none;font-size:9px;font-weight:850;letter-spacing:.08em;text-transform:uppercase;color:#2868f0}.inputStrip span,.opsStrip span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .splitGlow{position:absolute;left:500px;top:0;width:30px;height:545px;background:linear-gradient(90deg,rgba(0,0,0,.28),rgba(255,255,255,0))}
  footer{position:absolute;left:585px;right:70px;bottom:52px;display:flex;justify-content:space-between;gap:30px;align-items:flex-end;color:#6b7280;font-size:11px}footer b{font-size:16px;color:#111827;white-space:nowrap}
  `;
  return frame(body, css);
};

const candidateB = () => {
  const body = `
  <div class="filmScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <header>
      <div class="kicker">one interrupted evening</div>
      <h1 class="jpHead">When the day slips,<br>the plan stays honest.</h1>
      <p class="jpSub">The facts stay. The future adjusts.</p>
    </header>
    <div class="timePath"></div>
    <section class="panel p1"><small>THU 19:12</small><h2>It started late</h2><div class="miniClock c1"></div><div class="block blue late">started late</div><p>12 min late is not erased</p></section>
    <section class="panel p2"><small>THU 19:35</small><h2>Life interrupted</h2><div class="pauseBurst"></div><div class="block blue splitA"></div><div class="block red splitB">pause · fact</div><p>the interruption stays visible</p></section>
    <section class="panel p3"><small>THU 20:32</small><h2>The facts remain</h2><div class="factBar"><i></i><em></em><i></i></div><div class="ledger">started / paused / resumed / finished</div><p>70 active minutes, exactly as observed</p></section>
    <section class="panel p4"><small>FRI 19:00</small><h2>The future adjusts</h2><div class="futureCard">remaining report</div><div class="protect">sleep protected</div><p>the next action is still trustworthy</p></section>
    <div class="choiceSlip"><small>choice stays human</small><b>The errand that will not fit by Saturday noon stays visible.</b></div>
    <div class="spec">synthetic life fixture · target execution-control model</div>
  </div>`;
  const css = `${shared}
  .filmScene{position:relative;width:1440px;height:900px;background:radial-gradient(circle at 68% 38%,#1b2540 0,#090d18 48%,#04060b 100%);color:white;overflow:hidden}
  .filmScene .brandLine{color:white}.filmScene .brandLine .logoMark{box-shadow:none}.filmScene .spec{color:rgba(255,255,255,.4)}
  header{position:absolute;left:72px;top:74px;z-index:3}.filmScene .jpHead{font-size:58px;color:white}.filmScene .jpSub{color:#a8b3c8;margin-top:16px}
  .timePath{position:absolute;left:105px;top:568px;width:1210px;height:5px;border-radius:99px;background:linear-gradient(90deg,#547cff 0,#547cff 54%,rgba(84,124,255,.32) 55%,rgba(84,124,255,.1) 100%);box-shadow:0 0 20px rgba(84,124,255,.35)}
  .panel{position:absolute;top:348px;width:280px;height:390px;border-radius:30px;background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.035));border:1px solid rgba(255,255,255,.13);box-shadow:0 30px 70px rgba(0,0,0,.34);padding:24px;overflow:hidden}.panel small{font-size:10px;font-weight:850;letter-spacing:.12em;color:#7ea2ff}.panel h2{font-size:26px;letter-spacing:-.05em;margin:9px 0 20px}.panel p{position:absolute;left:24px;right:24px;bottom:23px;margin:0;color:#96a3ba;font-size:11px;line-height:1.5}.p1{left:90px}.p2{left:405px}.p3{left:720px}.p4{left:1035px;background:linear-gradient(180deg,rgba(84,124,255,.22),rgba(255,255,255,.06));border-color:rgba(112,147,255,.42)}
  .miniClock{width:130px;height:130px;border-radius:50%;border:9px solid #283149;margin:32px auto 25px;position:relative}.miniClock:before{content:"";position:absolute;left:50%;top:50%;width:4px;height:45px;background:#547cff;transform-origin:top center;transform:rotate(35deg);border-radius:4px}.miniClock:after{content:"";position:absolute;left:50%;top:50%;width:3px;height:34px;background:#dce7ff;transform-origin:top center;transform:rotate(112deg);border-radius:4px}.block{position:absolute;left:46px;bottom:74px;height:28px;border-radius:10px;color:white;font-size:10px;font-weight:800;padding:7px 10px}.blue{background:#3c6fe8}.late{width:136px}.splitA{width:83px}.splitB{left:134px;width:72px;background:#c84d4d}.red{background:#c84d4d}.pauseBurst{position:absolute;right:31px;top:95px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle,#ef4444 0 8px,rgba(239,68,68,.18) 9px 50%,transparent 51%);opacity:.9}.factBar{position:relative;margin:50px auto 32px;width:200px;height:72px}.factBar i,.factBar em{position:absolute;top:0;height:72px;display:block}.factBar i{background:#547cff}.factBar i:first-child{left:0;width:78px;border-radius:16px 4px 4px 16px}.factBar i:last-child{left:140px;width:60px;border-radius:4px 16px 16px 4px}.factBar em{left:78px;width:62px;background:#c84d4d}.ledger{position:absolute;top:190px;left:42px;right:42px;padding:12px;border-radius:14px;background:rgba(255,255,255,.07);font-size:10px;text-align:center;color:#cbd5e1}.futureCard{margin:50px auto 22px;width:188px;padding:20px;border-radius:22px;background:rgba(84,124,255,.2);border:2px solid rgba(118,155,255,.75);font-weight:850;text-align:center;box-shadow:0 0 34px rgba(84,124,255,.28)}.protect{margin:auto;width:148px;padding:10px;border-radius:99px;background:#5d6878;font-size:10px;text-align:center;color:#e5e7eb}.choiceSlip{position:absolute;right:73px;top:116px;width:260px;padding:17px 18px;border-radius:20px;background:#fff4bd;color:#5e4700;transform:rotate(2deg);box-shadow:0 20px 45px rgba(0,0,0,.3)}.choiceSlip small{display:block;font-size:9px;font-weight:850;letter-spacing:.09em;text-transform:uppercase;opacity:.7}.choiceSlip b{display:block;margin-top:6px;font-size:14px;line-height:1.45}
  `;
  return frame(body, css);
};

const candidateA = () => {
  const body = `
  <div class="materialScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <header>
      <div class="kicker">fact stays solid · future stays fluid</div>
      <h1 class="jpHead">The facts stay.<br>The future adjusts.</h1>
      <p class="jpSub">Not a night spent repairing the plan — a morning you can trust.</p>
    </header>
    <div class="galleryFloor"></div>
    <div class="ribbonShadow"></div>
    <div class="ribbon">
      <div class="factSegment a"><span>19:12<br>start</span></div>
      <div class="factSegment pause"><span>19:35<br>pause</span></div>
      <div class="factSegment b"><span>20:32<br>finish</span></div>
      <div class="nowHinge"><small>NOW</small></div>
      <div class="futureSegment report"><span>remaining<br>report</span></div>
      <div class="futureSegment study"><span>study<br>07:10</span></div>
      <div class="futureSegment errand"><span>bank<br>choice</span></div>
    </div>
    <div class="anchor work"><span>fixed work</span></div>
    <div class="anchor sleep"><span>sleep protected</span></div>
    <aside><b>Thursday’s interruption is not erased.</b><span>And Friday morning does not begin with manual repair.</span></aside>
    <div class="spec">synthetic life fixture · target execution-control model</div>
  </div>`;
  const css = `${shared}
  .materialScene{position:relative;width:1440px;height:900px;background:linear-gradient(180deg,#fbfaf6,#e9e5d9);overflow:hidden}
  header{position:absolute;left:78px;top:86px;width:580px;z-index:5}.materialScene .jpHead{font-size:57px}.materialScene .jpSub{margin-top:17px}
  .galleryFloor{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(180deg,rgba(142,126,96,0),rgba(142,126,96,.22))}.ribbonShadow{position:absolute;left:190px;top:620px;width:1010px;height:95px;border-radius:50%;background:rgba(63,52,35,.18);filter:blur(28px)}
  .ribbon{position:absolute;left:110px;top:360px;width:1210px;height:250px}.ribbon:before{content:"";position:absolute;left:40px;right:55px;top:110px;height:72px;border-radius:999px;background:linear-gradient(90deg,#333b47 0,#333b47 34%,#4a5568 36%,rgba(53,108,223,.28) 42%,rgba(53,108,223,.14) 100%);box-shadow:inset 0 12px 18px rgba(255,255,255,.16),inset 0 -14px 18px rgba(0,0,0,.18),0 24px 40px rgba(49,44,34,.16)}
  .factSegment{position:absolute;top:72px;height:148px;border-radius:28px;color:#f8fafc;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;font-weight:820;line-height:1.45;background:linear-gradient(145deg,#1f2937,#475569 54%,#111827);box-shadow:0 28px 44px rgba(31,41,55,.32),inset 0 2px 3px rgba(255,255,255,.16)}.factSegment.a{left:70px;width:250px}.factSegment.pause{left:310px;width:110px;background:linear-gradient(145deg,#7f1d1d,#c84d4d 55%,#581c1c)}.factSegment.b{left:410px;width:230px}.nowHinge{position:absolute;left:630px;top:48px;width:42px;height:196px;border-radius:24px;background:linear-gradient(180deg,#fff,#93c5fd 30%,#2563eb 72%,#1e40af);box-shadow:0 0 45px rgba(37,99,235,.58),0 28px 35px rgba(30,64,175,.28)}.nowHinge small{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);font-size:10px;font-weight:900;letter-spacing:.18em;color:white}
  .futureSegment{position:absolute;top:84px;height:126px;border-radius:28px;color:#123b8f;display:flex;align-items:center;justify-content:center;text-align:center;font-size:14px;font-weight:850;line-height:1.4;background:linear-gradient(145deg,rgba(255,255,255,.72),rgba(108,155,255,.23));border:2px solid rgba(37,99,235,.42);box-shadow:inset 0 1px 4px rgba(255,255,255,.9),0 22px 36px rgba(37,99,235,.16);backdrop-filter:blur(6px)}.futureSegment.report{left:704px;width:236px}.futureSegment.study{left:930px;width:142px;top:96px;height:104px}.futureSegment.errand{left:1065px;width:118px;top:99px;height:98px;background:linear-gradient(145deg,rgba(255,251,222,.86),rgba(250,204,21,.25));border-color:rgba(202,138,4,.55);color:#6b4e00}
  .anchor{position:absolute;color:white;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;font-size:11px;font-weight:850;letter-spacing:.08em;text-transform:uppercase;background:linear-gradient(145deg,#6b7280,#374151);box-shadow:0 25px 44px rgba(55,65,81,.26),inset 0 2px 3px rgba(255,255,255,.15)}.anchor.work{left:330px;top:296px;width:156px;height:64px;border-radius:18px}.anchor.sleep{left:890px;top:275px;width:196px;height:82px;border-radius:20px}
  aside{position:absolute;right:75px;top:118px;width:300px;padding:24px;border-radius:24px;background:rgba(255,255,255,.56);box-shadow:inset 0 0 0 1px rgba(70,60,38,.08)}aside b{display:block;font-size:24px;letter-spacing:-.05em;line-height:1.25}aside span{display:block;margin-top:12px;font-size:13px;line-height:1.65;color:#59606d}
  `;
  return frame(body, css);
};

const candidates = [
  ['value-a-material-ribbon.png', candidateA()],
  ['value-b-interrupted-evening.png', candidateB()],
  ['value-c-repair-night-gone.png', candidateC()],
];

const browser = await chromium.launch({ executablePath, headless: true });
for (const [name, html] of candidates) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: path.join(outDir, name) });
  await page.close();
  console.log(`rendered ${name}`);
}
await browser.close();
