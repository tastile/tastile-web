import { chromium } from 'playwright-core';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const baseDir = path.join(root, 'docs/design/key-visual-2026-12/reference-study');
const refDir = path.join(baseDir, 'references');
const candidateDir = path.join(baseDir, 'directions');
const comparisonDir = path.join(baseDir, 'comparisons');
const executablePath = '/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome';

for (const dir of [refDir, candidateDir, comparisonDir]) fs.mkdirSync(dir, { recursive: true });

const dataUrl = (file) => {
  const ext = path.extname(file).slice(1).replace('jpg', 'jpeg');
  return `data:image/${ext};base64,${fs.readFileSync(file).toString('base64')}`;
};

const normalize = async (source, output) => {
  await sharp(path.join(refDir, source))
    .resize(1440, 900, { fit: 'cover', position: 'center' })
    .png()
    .toFile(path.join(refDir, output));
};

const frame = (body, css, width = 1440, height = 900) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden}body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#111827}button{font:inherit;border:0}
${css}
</style></head><body>${body}</body></html>`;

const logo = `<span class="logoMark"><span class="logoBlack"></span><span class="logoBlue"></span></span>`;

const shared = `
.logoMark{position:relative;display:inline-block;width:34px;height:34px;border-radius:9px;background:#fff;box-shadow:inset 0 0 0 1px rgba(15,23,42,.08)}
.logoBlack{position:absolute;left:7px;top:9px;width:13px;height:13px;border-radius:4px;background:#101318;transform:rotate(45deg)}
.logoBlue{position:absolute;left:17px;top:10px;width:12px;height:12px;border-radius:4px;background:#2868f0;transform:rotate(45deg) skew(-8deg,-8deg)}
.spec{position:absolute;right:28px;bottom:20px;font-size:11px;letter-spacing:.04em;color:rgba(15,23,42,.45)}
.darkSpec{color:rgba(255,255,255,.38)}
.brandLine{position:absolute;left:32px;top:28px;display:flex;align-items:center;gap:10px;font-weight:680;font-size:15px;letter-spacing:.01em}
`;

const tiimoStudy = () => {
  const body = `
  <div class="tiimoScene">
    <div class="aura auraA"></div><div class="aura auraB"></div>
    <div class="device side leftStudy"><div class="screen lightScreen">
      <div class="screenTop"><span>life requirements</span><span>Thu</span></div>
      <h3>What must fit</h3>
      <div class="req primaryReq"><span class="reqIcon doc"></span><div><b>Course report</b><small>due Fri 23:59 · high</small></div></div>
      <div class="req"><span class="reqIcon repeat"></span><div><b>Language review</b><small>Tue / Thu 07:10 · 30m</small></div></div>
      <div class="req"><span class="reqIcon lock"></span><div><b>Sleep</b><small>23:30–07:00 protected</small></div></div>
      <div class="capacityBlock"><span>weekday capacity</span><b>19:00–22:00</b><i style="width:72%"></i></div>
      <div class="miniStack"><span></span><span></span><span></span></div>
    </div></div>
    <div class="device side rightStudy"><div class="screen lightScreen">
      <div class="screenTop"><span>time structure</span><span>19:52</span></div>
      <h3>Thursday evening</h3>
      <div class="vTrack"><span class="vTime">19:00</span><div class="vBlock work">fixed work<br><small>ends 17:00</small></div></div>
      <div class="vTrack activeTrack"><span class="vTime">19:05</span><div class="vBlock active">course report<br><small>started late · active 37m</small></div></div>
      <div class="vTrack"><span class="vTime">19:35</span><div class="vPause">pause · 10m preserved</div></div>
      <div class="vTrack"><span class="vTime">Fri</span><div class="vBlock future">remaining report<br><small>19:00 placement</small></div></div>
      <div class="decisionPin">human choice<br><small>errands exceed Sat capacity</small></div>
    </div></div>
    <div class="device centerStudy"><div class="screen darkScreen">
      <div class="statusRow"><span class="liveDot"></span><span>executing</span><span class="clock">19:52</span></div>
      <div class="nowKicker">NOW</div>
      <h1>Course report</h1>
      <p class="sub">planned until 20:30</p>
      <div class="anchorSession">
        <div class="anchorScale"><span>19:00</span><span>20:30</span></div>
        <div class="anchorTrack"><i class="anchorPlan"></i><i class="anchorFact fOne"></i><i class="anchorPause"></i><i class="anchorFact fTwo"></i><i class="anchorRemain"></i><span class="anchorNow"></span></div>
        <div class="anchorLabels"><span>started late</span><span>pause preserved</span><b>38m remains</b></div>
      </div>
      <div class="actionRow"><button class="pauseBtn">Pause</button><button class="finishBtn">Finish</button></div>
      <div class="factRow"><span>started 19:05</span><span>pause 10m</span><span>active 37m</span></div>
      <div class="nextPanel"><small>future placement preserved</small><b>Fri 19:00 · remaining report</b></div>
      <div class="choicePanel"><span></span><b>capacity conflict needs your choice</b></div>
    </div></div>
    <div class="brandLine darkBrand">${logo}<span>Tastile</span></div>
    <div class="spec darkSpec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .tiimoScene{position:relative;width:1440px;height:900px;background:radial-gradient(circle at 50% 42%,#24283c 0,#111421 46%,#070910 100%);overflow:hidden}
  .aura{position:absolute;border-radius:50%;filter:blur(45px);opacity:.34}.auraA{width:480px;height:480px;background:#2868f0;left:470px;top:120px}.auraB{width:360px;height:360px;background:#7558dc;right:150px;bottom:30px;opacity:.2}
  .device{position:absolute;border-radius:52px;padding:10px;background:linear-gradient(145deg,#383c48,#080a10 48%,#252936);box-shadow:0 38px 90px rgba(0,0,0,.58),inset 0 1px 1px rgba(255,255,255,.22)}
  .screen{width:100%;height:100%;border-radius:43px;overflow:hidden;position:relative}
  .centerStudy{width:440px;height:770px;left:500px;top:58px;z-index:4}
  .side{width:390px;height:700px;z-index:2;opacity:.96}.leftStudy{left:105px;top:98px;transform:rotate(-5deg)}.rightStudy{left:950px;top:112px;transform:rotate(5deg)}
  .lightScreen{background:#f6f7f5;color:#172036;padding:28px 24px}
  .screenTop{display:flex;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#7b8392}
  .lightScreen h3{font-size:29px;line-height:1.05;margin:28px 0 22px;letter-spacing:-.04em;color:#111827}
  .req{display:flex;gap:13px;align-items:center;padding:13px 0;border-bottom:1px solid #e4e7ea}.req b{display:block;font-size:15px}.req small{display:block;margin-top:4px;font-size:11px;color:#737b89}.primaryReq b{color:#235fe0}
  .reqIcon{width:34px;height:34px;border-radius:12px;background:#e8edfb;position:relative;flex:none}.reqIcon.doc:after{content:"";position:absolute;left:10px;top:7px;width:12px;height:17px;border-radius:2px;background:#2868f0}.reqIcon.repeat:after{content:"";position:absolute;inset:9px;border:3px solid #2868f0;border-left-color:transparent;border-radius:50%}.reqIcon.lock:after{content:"";position:absolute;left:9px;top:14px;width:16px;height:12px;border-radius:3px;background:#687386}.reqIcon.lock:before{content:"";position:absolute;left:12px;top:7px;width:10px;height:10px;border:3px solid #687386;border-bottom:0;border-radius:8px 8px 0 0}
  .capacityBlock{margin-top:24px;padding:16px;border-radius:18px;background:#fff;box-shadow:0 8px 24px rgba(15,23,42,.07)}.capacityBlock span{font-size:11px;color:#7a8493}.capacityBlock b{display:block;margin-top:6px;font-size:20px}.capacityBlock i{display:block;height:8px;border-radius:99px;background:#2868f0;margin-top:12px}
  .miniStack{margin-top:22px}.miniStack span{display:block;height:12px;border-radius:99px;background:#e3e6eb;margin:12px 0}.miniStack span:nth-child(2){width:74%}.miniStack span:nth-child(3){width:56%}
  .vTrack{display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:start;margin:13px 0}.vTime{font-size:11px;font-weight:700;color:#7b8392;padding-top:9px}.vBlock{border-radius:14px;padding:11px 13px;font-size:13px;font-weight:760;line-height:1.15}.vBlock small{font-size:10px;font-weight:500;color:inherit;opacity:.72}.vBlock.work{background:#e3e6eb;color:#4b5563}.vBlock.active{background:#2868f0;color:white;box-shadow:0 8px 18px rgba(40,104,240,.24)}.vBlock.future{background:#fff;border:2px solid #2868f0;color:#235fe0}.activeTrack{position:relative}.activeTrack:before{content:"";position:absolute;left:53px;top:-12px;bottom:-12px;width:3px;border-radius:3px;background:#2868f0;opacity:.2}.vPause{margin-left:56px;width:calc(100% - 56px);padding:8px 13px;border-radius:12px;background:#fee2e2;color:#b91c1c;font-size:11px;font-weight:700}
  .decisionPin{margin-top:20px;margin-left:56px;padding:13px;border-radius:16px;background:#fff7cc;border:1px solid #f0c735;color:#614700;font-size:13px;font-weight:800}.decisionPin small{display:block;margin-top:4px;font-size:10px;font-weight:500}
  .darkScreen{background:linear-gradient(180deg,#0d111b,#06080d);color:white;padding:22px 28px}
  .statusRow{display:flex;align-items:center;gap:8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#aab3c5}.statusRow .clock{margin-left:auto;color:#fff}.liveDot{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 14px #4ade80}
  .nowKicker{margin-top:52px;text-align:center;font-size:11px;font-weight:800;letter-spacing:.28em;color:#7ea2ff}.darkScreen h1{margin:8px 0 0;text-align:center;font-size:37px;letter-spacing:-.045em}.darkScreen .sub{text-align:center;margin:8px 0 0;color:#98a2b8;font-size:14px}
  .anchorSession{margin:38px 0 28px;padding:20px 16px 14px;border-radius:24px;background:#101827;border:1px solid #24304a;box-shadow:inset 0 1px 0 rgba(255,255,255,.04)}.anchorScale{display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#76839a;margin-bottom:10px}.anchorTrack{position:relative;height:96px;border-radius:18px;background:#1a2233;overflow:hidden}.anchorPlan{position:absolute;left:0;right:0;top:0;height:20px;background:#2c3851}.anchorTrack i{position:absolute;top:38px;height:34px;border-radius:9px}.anchorFact{background:#75a7ff;box-shadow:0 0 16px rgba(117,167,255,.24)}.fOne{left:5.5%;width:33.3%}.anchorPause{left:38.8%;width:11.1%;background:#f87171}.fTwo{left:49.9%;width:7.8%}.anchorRemain{left:57.7%;width:42.3%;background:rgba(117,167,255,.18);border:1px solid rgba(117,167,255,.45)}.anchorNow{position:absolute;left:57.7%;top:0;width:3px;height:96px;background:#fff;box-shadow:0 0 12px rgba(255,255,255,.75)}.anchorLabels{display:flex;justify-content:space-between;margin-top:10px;font-size:10px;color:#8b96aa}.anchorLabels b{color:#9db9ff;font-size:11px}
  .actionRow{display:flex;gap:12px}.pauseBtn,.finishBtn{flex:1;height:48px;border-radius:16px;font-weight:780}.pauseBtn{background:#f8fafc;color:#0f172a}.finishBtn{background:#1c2434;color:#dbe4f3;border:1px solid #33405a}
  .factRow{display:flex;justify-content:space-between;margin-top:15px;font-size:10px;color:#8b96aa}.nextPanel{margin-top:22px;border-radius:18px;padding:15px;background:#101827;border:1px solid #24304a}.nextPanel small{display:block;color:#7f8ca3;font-size:10px;text-transform:uppercase;letter-spacing:.08em}.nextPanel b{display:block;margin-top:5px;font-size:14px;color:#dbeafe}.choicePanel{margin-top:12px;border-radius:16px;padding:12px 14px;background:rgba(250,204,21,.09);border:1px solid rgba(250,204,21,.32);display:flex;gap:10px;align-items:center}.choicePanel span{width:10px;height:10px;border-radius:50%;background:#facc15;box-shadow:0 0 12px #facc15}.choicePanel b{font-size:11px;color:#fde68a}
  .darkBrand{color:white}.darkBrand .logoMark{box-shadow:none}
  `;
  return frame(body, css);
};

const thingsStudy = () => {
  const body = `
  <div class="thingsScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <div class="surfacePlane">
      <div class="windowBar"><span></span><span></span><span></span><b>Thursday · execution structure</b></div>
      <div class="appBody">
        <aside>
          <div class="sideBrand">${logo}<b>Tastile</b></div>
          <nav><a class="on"><i></i>Now</a><a><i></i>Timeline</a><a><i></i>Review</a><a><i></i>Requirements</a></nav>
          <div class="quietBox"><small>protected</small><b>Sleep 23:30–07:00</b></div>
        </aside>
        <main>
          <div class="mainTop"><div><small>current action</small><h1>Course report</h1></div><div class="timePill">19:52</div></div>
          <section class="nowStrip"><div class="factGlyph"><i class="gFact one"></i><i class="gPause"></i><i class="gFact two"></i><span></span></div><div><b>Pause keeps the fact, not a rewritten plan</b><p>started 19:05 · paused 19:35–19:45 · active 37m</p></div><button>Pause</button></section>
          <section class="timelinePanel">
            <div class="panelHead"><b>continuous time</b><span>execution and future placement stay connected</span></div>
            <div class="timeAxis"><span>19:00</span><span>20:00</span><span>21:00</span><span>Fri 19:00</span></div>
            <div class="track fixed"><label>fixed</label><i style="left:2%;width:18%"></i><i style="left:78%;width:15%"></i></div>
            <div class="track plan"><label>plan</label><b class="activeBlock" style="left:4%;width:31%">course report</b><b class="futureBlock" style="left:73%;width:22%">remaining report</b></div>
            <div class="track fact"><label>fact</label><b class="factBlock" style="left:6%;width:15%">active</b><b class="pauseBlock" style="left:22%;width:5%">pause</b><b class="factBlock" style="left:28%;width:12%">active</b></div>
            <div class="decisionNode"><span></span><b>errands do not fit before Sat 12:00</b><small>defer / reduce / re-scope</small></div>
          </section>
          <section class="lowerGrid"><div><small>next</small><b>Finish current session</b></div><div><small>constraint</small><b>Evening capacity ends 22:00</b></div></section>
        </main>
      </div>
    </div>
    <div class="spec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .thingsScene{position:relative;width:1440px;height:900px;background:linear-gradient(180deg,#f7f8f7,#ecefed);overflow:hidden}
  .surfacePlane{position:absolute;left:155px;top:118px;width:1370px;height:760px;border-radius:28px;background:white;box-shadow:0 42px 100px rgba(40,48,60,.18),0 8px 26px rgba(40,48,60,.08);transform:rotate(-7deg);overflow:hidden;border:1px solid rgba(15,23,42,.06)}
  .windowBar{height:54px;background:#fbfcfc;border-bottom:1px solid #e5e8ea;display:flex;align-items:center;padding:0 22px;gap:8px}.windowBar span{width:12px;height:12px;border-radius:50%;background:#d4d9dd}.windowBar b{margin-left:18px;font-size:12px;color:#6b7280;letter-spacing:.02em}
  .appBody{display:grid;grid-template-columns:270px 1fr;height:706px}aside{border-right:1px solid #e6e9ec;padding:28px 22px;background:#f9fafb}.sideBrand{display:flex;align-items:center;gap:10px;font-size:16px}nav{margin-top:40px}nav a{display:flex;align-items:center;gap:12px;height:44px;border-radius:12px;color:#5f6875;font-size:14px;font-weight:650;padding:0 12px;margin-bottom:5px}nav a i{width:10px;height:10px;border-radius:3px;background:#aeb7c2}nav a.on{background:#eaf1ff;color:#1f5eea}nav a.on i{background:#2868f0}.quietBox{margin-top:280px;padding:15px;border-radius:16px;background:white;border:1px solid #e6e9ec}.quietBox small{display:block;font-size:10px;color:#7c8795;text-transform:uppercase}.quietBox b{display:block;margin-top:5px;font-size:12px;color:#374151}
  main{padding:36px 48px;background:white}.mainTop{display:flex;align-items:flex-start;justify-content:space-between}.mainTop small{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#8a94a3}.mainTop h1{font-size:48px;line-height:1;margin:8px 0 0;letter-spacing:-.055em;color:#111827}.timePill{margin-top:8px;padding:10px 14px;border-radius:999px;background:#111827;color:white;font-weight:750;font-size:14px}
  .nowStrip{margin-top:26px;display:grid;grid-template-columns:76px 1fr auto;align-items:center;gap:18px;padding:16px 18px;border-radius:22px;background:#f4f8ff;border:1px solid #d9e6ff}.factGlyph{position:relative;width:76px;height:66px;border-radius:16px;background:#e8f0ff;overflow:hidden}.factGlyph i{position:absolute;top:18px;height:28px;border-radius:7px}.gFact{background:#172554}.gFact.one{left:7px;width:26px}.gPause{left:35px;width:10px;background:#f87171}.gFact.two{left:47px;width:9px}.factGlyph span{position:absolute;left:44px;top:6px;width:3px;height:54px;background:#2868f0;box-shadow:0 0 8px rgba(40,104,240,.45)}.nowStrip b{font-size:17px;color:#111827}.nowStrip p{margin:5px 0 0;font-size:12px;color:#667085}.nowStrip button{background:#111827;color:white;border-radius:14px;padding:12px 20px;font-weight:760}
  .timelinePanel{margin-top:28px;border:1px solid #e4e7eb;border-radius:26px;padding:24px 26px;height:330px;background:#fbfcfd}.panelHead{display:flex;align-items:baseline;gap:14px}.panelHead b{font-size:18px}.panelHead span{font-size:12px;color:#778191}.timeAxis{display:grid;grid-template-columns:repeat(4,1fr);margin-top:20px;font-size:10px;color:#9aa3af}.timeAxis span:nth-child(2){text-align:center}.timeAxis span:nth-child(3){text-align:center}.timeAxis span:nth-child(4){text-align:right}
  .track{position:relative;height:58px;margin-top:8px;display:flex;align-items:center}.track label{position:absolute;left:0;top:-4px;font-size:9px;text-transform:uppercase;color:#9aa3af;letter-spacing:.1em}.track:before{content:"";position:absolute;left:48px;right:0;top:50%;height:1px;background:#e4e7eb}.track i,.track b{position:absolute;height:34px;border-radius:10px}.track i{background:#e5e7eb;top:12px}.track b{font-size:11px;line-height:1;display:flex;align-items:center;padding:0 12px;white-space:nowrap}.activeBlock{background:#2868f0;color:white;box-shadow:0 8px 20px rgba(40,104,240,.22)}.futureBlock{border:2px solid #2868f0;background:white;color:#245fd0}.factBlock{background:#172554;color:white}.pauseBlock{background:#fecaca;color:#991b1b;padding:0 6px!important}
  .decisionNode{position:absolute;right:40px;bottom:24px;width:245px;border-radius:16px;background:#fff8d6;border:1px solid #f2d34c;padding:13px 14px 13px 38px}.decisionNode span{position:absolute;left:14px;top:16px;width:12px;height:12px;border-radius:50%;background:#eab308}.decisionNode b{display:block;font-size:11px;color:#503f00}.decisionNode small{display:block;margin-top:4px;font-size:10px;color:#807044}
  .lowerGrid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:22px}.lowerGrid div{border-radius:18px;background:#f7f8fa;padding:17px}.lowerGrid small{display:block;font-size:10px;text-transform:uppercase;color:#8b94a3}.lowerGrid b{display:block;margin-top:5px;font-size:14px;color:#1f2937}
  `;
  return frame(body, css);
};

const fcpStudy = () => {
  const body = `
  <div class="fcpScene">
    <div class="brandLine darkBrand">${logo}<span>Tastile</span></div>
    <div class="titleBlock"><small>local time-structure study</small><h1>Connected execution</h1></div>
    <div class="timelineObject">
      <div class="scaleRow"><span>Thu 19:00</span><span>20:00</span><span>21:00</span><span>22:00</span></div>
      <div class="mainLine"></div>
      <div class="clip planned" style="left:100px;width:500px"><b>planned report session</b><small>19:00–20:30 · 90m on this scale</small></div>
      <div class="clip future" style="left:710px;width:320px"><b>remaining report</b><small>Fri 19:00 · moved, still linked</small></div>
      <div class="connector cFuture"></div>
      <div class="clip capacity" style="left:100px;width:1000px"><b>evening capacity</b><small>fixed boundary · 19:00–22:00</small></div>
      <div class="clip decision" style="left:890px;width:260px"><b>human choice</b><small>errands exceed Sat capacity</small></div>
      <div class="connector cDecision"></div>
      <div class="factTrackLabel">observed execution</div>
      <div class="factTrack">
        <i class="fact" style="left:28px;width:167px"></i>
        <i class="pause" style="left:195px;width:56px"></i>
        <i class="fact" style="left:251px;width:39px"></i>
        <span class="nowPin" style="left:290px"></span>
      </div>
      <div class="factLabels"><span style="left:28px">19:05 start</span><span style="left:184px">pause 19:35–19:45</span><span style="left:282px">now 19:52</span></div>
    </div>
    <div class="caption">Linear time, connected work, protected facts. No video-editing interface.</div>
    <div class="spec darkSpec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .fcpScene{position:relative;width:1440px;height:900px;background:#101217;color:white;overflow:hidden}
  .titleBlock{position:absolute;left:72px;top:72px}.titleBlock small{text-transform:uppercase;letter-spacing:.14em;font-size:11px;color:#8b95a8}.titleBlock h1{margin:8px 0 0;font-size:28px;line-height:1.05;letter-spacing:-.04em;max-width:850px;color:#f8fafc}
  .timelineObject{position:absolute;left:80px;top:170px;width:1280px;height:610px;border-radius:34px;background:#171a21;border:1px solid #282d38;box-shadow:0 40px 100px rgba(0,0,0,.38)}
  .scaleRow{position:absolute;left:72px;right:72px;top:34px;display:grid;grid-template-columns:repeat(4,1fr);font-size:11px;color:#7d8798}.scaleRow span:nth-child(2){text-align:center}.scaleRow span:nth-child(3){text-align:center}.scaleRow span:nth-child(4){text-align:right}
  .mainLine{position:absolute;left:100px;width:1000px;top:226px;height:8px;border-radius:99px;background:#303846}
  .clip{position:absolute;border-radius:14px;padding:12px 14px;box-shadow:0 12px 24px rgba(0,0,0,.22)}.clip b{display:block;font-size:14px;line-height:1.1}.clip small{display:block;margin-top:5px;font-size:10px;opacity:.72}.planned{top:178px;height:76px;background:#2868f0;color:white}.future{top:70px;height:76px;background:#101f46;color:#bcd3ff;border:2px solid #3f7cff}.capacity{top:292px;height:58px;background:#343b48;color:#d5dbe5}.decision{top:70px;height:76px;background:#f6c945;color:#3d2d00}.connector{position:absolute;width:4px;background:#789fff;border-radius:3px}.cFuture{left:612px;top:143px;height:104px;transform:rotate(-42deg);transform-origin:top}.cDecision{left:1008px;top:146px;height:143px;background:#f6c945}
  .factTrackLabel{position:absolute;left:100px;top:405px;font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:#7f899b}.factTrack{position:absolute;left:100px;width:1000px;top:435px;height:64px;border-radius:14px;background:#222834}.fact{position:absolute;top:12px;height:40px;border-radius:10px;background:#93c5fd}.pause{position:absolute;top:12px;height:40px;border-radius:10px;background:#f87171}.nowPin{position:absolute;top:-14px;width:4px;height:92px;background:white;box-shadow:0 0 16px rgba(255,255,255,.9)}.factLabels{position:absolute;left:100px;top:515px;width:1000px;height:30px;font-size:11px;color:#9aa5b7}.factLabels span{position:absolute}
  .caption{position:absolute;left:110px;bottom:54px;font-size:16px;color:#b7c0cf}.darkBrand{color:white}.darkBrand .logoMark{box-shadow:none}
  `;
  return frame(body, css);
};

const fcpDirectionRevised = () => {
  const body = `
  <div class="fcpScene revisedScene">
    <div class="brandLine darkBrand">${logo}<span>Tastile</span></div>
    <div class="titleBlock"><small>Final Cut Pro line · connected time structure</small><h1>Execution, relocation, choice</h1></div>
    <div class="timelineObject revisedObject">
      <div class="dayBand bandThu"><b>Thu evening</b><span>19:00–22:00 · compressed day scale</span></div>
      <div class="dayBand bandFri"><b>Fri evening</b><span>19:00 placement</span></div>
      <div class="dayBand bandSat"><b>Sat morning</b><span>capacity ends 12:00</span></div>
      <div class="daySplit splitFri"></div><div class="daySplit splitSat"></div>

      <section class="nowContext"><span class="liveNow"></span><div><small>NOW · 19:52</small><b>Course report</b><em>started 19:05 · paused 10m · active 37m</em></div><button>Pause</button><button class="finishSmall">Finish</button></section>

      <div class="laneLabel" style="top:128px;left:72px">future connected placement</div>
      <div class="clip future revisedFuture"><em>FRI</em><b>remaining report</b><small>Fri 19:00 · moved, still linked</small></div>
      <div class="clip decision revisedDecision"><em>SAT</em><b>human choice</b><small>bank errands exceed Sat 12:00 capacity</small><div class="choiceRows"><span>defer errands → protect Sat morning capacity</span><span>keep Sat morning → cut one errand stop</span></div></div>

      <div class="laneLabel" style="top:218px;left:72px">planned session</div>
      <div class="clip planned revisedPlanned"><em>THU</em><b>planned report session</b><small>19:00–20:30</small></div>
      <div class="remainingSource"></div><div class="overflowTag">15m projected overflow</div>

      <div class="laneLabel" style="top:334px;left:72px">fixed / protected capacity</div>
      <div class="clip capacity capThu"><b>evening capacity</b><small>fixed boundary · ends 20:30</small></div>
      <div class="clip capacity capSleep"><b>sleep protected</b><small>23:30–07:00</small></div>
      <div class="clip capacity capSat"><b>Sat capacity</b><small>ends 12:00</small></div>

      <div class="factTrackLabel revisedFactLabel">observed execution</div>
      <div class="factTrack revisedFactTrack">
        <i class="fact" style="left:14px;width:83px"></i>
        <i class="pause" style="left:97px;width:28px"></i>
        <i class="fact" style="left:125px;width:19px"></i>
      </div>
      <div class="factLabels revisedFactLabels"><span style="left:14px">19:05 start</span><span style="left:90px">pause 19:35–19:45</span><span style="left:200px">now 19:52</span></div>
      <span class="globalNow"></span>

      <svg class="structureLinks" viewBox="0 0 1280 610" aria-hidden="true"><defs><marker id="linkArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#7aa7ff"/></marker><marker id="choiceArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#f6c945"/></marker></defs><path d="M 329 222 C 430 150 610 132 700 144" fill="none" stroke="#7aa7ff" stroke-width="5" stroke-linecap="round" marker-end="url(#linkArrow)"/><path d="M 1100 190 C 1100 240 1100 285 1100 334" fill="none" stroke="#f6c945" stroke-width="4" stroke-linecap="round" marker-end="url(#choiceArrow)"/></svg>
    </div>
    <div class="caption">Compressed across Thu–Sat. Facts stop at now; fixed capacity and future placement remain connected.</div>
    <div class="spec darkSpec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .fcpScene{position:relative;width:1440px;height:900px;background:#101217;color:white;overflow:hidden}.titleBlock{position:absolute;left:72px;top:62px}.titleBlock small{text-transform:uppercase;letter-spacing:.14em;font-size:11px;color:#8b95a8}.titleBlock h1{margin:7px 0 0;line-height:1.05;letter-spacing:-.04em;color:#f8fafc}.timelineObject{position:absolute;left:80px;width:1280px;border-radius:34px;background:#171a21;border:1px solid #282d38;box-shadow:0 40px 100px rgba(0,0,0,.38)}
  .clip{position:absolute;border-radius:14px;padding:12px 14px;box-shadow:0 12px 24px rgba(0,0,0,.22)}.clip b{display:block;font-size:14px;line-height:1.1}.clip small{display:block;margin-top:5px;font-size:10px;opacity:.72}.planned{background:#2868f0;color:white}.future{background:#101f46;color:#bcd3ff;border:2px solid #3f7cff}.capacity{background:#343b48;color:#d5dbe5}.decision{background:#f6c945;color:#3d2d00}.factTrackLabel{position:absolute;left:100px;font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:#7f899b}.factTrack{position:absolute;left:100px;width:1000px;border-radius:14px;background:#222834}.fact{position:absolute;border-radius:10px;background:#93c5fd}.pause{position:absolute;border-radius:10px;background:#f87171}.factLabels{position:absolute;left:100px;width:1000px;height:30px;font-size:11px;color:#9aa5b7}.factLabels span{position:absolute}.caption{position:absolute;left:110px;color:#b7c0cf}.darkBrand{color:white}.darkBrand .logoMark{box-shadow:none}
  .revisedScene{background:#0f1117}.revisedScene .titleBlock h1{font-size:30px}.revisedObject{top:150px;height:650px;overflow:hidden;background:#171b23;border-color:#2a303c}
  .dayBand{position:absolute;top:18px;height:34px;color:#c6cedb}.dayBand b{display:block;font-size:12px}.dayBand span{display:block;margin-top:2px;font-size:9px;color:#7f8999}.bandThu{left:72px}.bandFri{left:650px}.bandSat{left:1010px}.daySplit{position:absolute;top:16px;bottom:34px;width:1px;background:#343b49}.splitFri{left:640px}.splitSat{left:1000px}
  .nowContext{position:absolute;left:72px;top:62px;width:560px;height:72px;border-radius:18px;background:#f8fafc;color:#101827;display:flex;align-items:center;gap:13px;padding:12px 14px;box-shadow:0 18px 45px rgba(0,0,0,.24);z-index:4}.liveNow{width:10px;height:10px;border-radius:50%;background:#22c55e;box-shadow:0 0 12px #22c55e;flex:none}.nowContext div{flex:1;min-width:0}.nowContext small{display:block;font-size:9px;font-weight:800;letter-spacing:.12em;color:#2868f0}.nowContext b{display:block;margin-top:2px;font-size:22px;line-height:1;letter-spacing:-.04em}.nowContext em{display:block;margin-top:4px;font-style:normal;font-size:10px;color:#687386}.nowContext button{height:38px;padding:0 15px;border-radius:12px;background:#111827;color:white;font-size:12px;font-weight:760}.nowContext .finishSmall{background:#e5e9f0;color:#263241}
  .laneLabel{position:absolute;font-size:9px;text-transform:uppercase;letter-spacing:.12em;color:#7f899b;z-index:2}
  .revisedFuture{left:700px;top:140px;width:280px;height:76px;z-index:3}.revisedDecision{left:1000px;top:58px;width:245px;height:142px;z-index:4}.revisedDecision .choiceRows{margin-top:8px;display:grid;gap:5px}.revisedDecision .choiceRows span{display:block;border-radius:8px;background:rgba(255,255,255,.32);padding:5px 7px;font-size:9px;line-height:1.15;color:#4a3800}.revisedPlanned{left:100px;top:222px;width:250px;height:76px;z-index:3}.clip em{display:inline-block;margin-bottom:5px;padding:2px 6px;border-radius:99px;background:rgba(255,255,255,.22);font-size:8px;font-style:normal;font-weight:850;letter-spacing:.1em}.revisedDecision em{background:rgba(255,255,255,.38)}
  .remainingSource{position:absolute;left:308px;top:222px;width:42px;height:76px;border-radius:0 14px 14px 0;background:rgba(255,255,255,.22);border-left:2px solid rgba(255,255,255,.72);z-index:4}.overflowTag{position:absolute;left:245px;top:196px;padding:5px 8px;border-radius:9px;background:#dbeafe;color:#173f8f;font-size:9px;font-weight:800;z-index:5;box-shadow:0 8px 18px rgba(0,0,0,.22)}
  .capThu{left:100px;top:350px;width:250px;height:54px}.capSleep{left:650px;top:350px;width:300px;height:54px}.capSat{left:1010px;top:350px;width:190px;height:54px}.clip.capacity{padding-top:9px}.clip.capacity b{font-size:12px}.clip.capacity small{font-size:9px;margin-top:3px}
  .revisedFactLabel{top:445px}.revisedFactTrack{top:475px;height:58px}.revisedFactTrack .fact,.revisedFactTrack .pause{top:10px;height:38px}.revisedFactLabels{top:542px}
  .globalNow{position:absolute;left:244px;top:128px;width:3px;height:420px;background:white;box-shadow:0 0 14px rgba(255,255,255,.85);z-index:5}
  .structureLinks{position:absolute;inset:0;z-index:2;pointer-events:none}
  .revisedScene .caption{bottom:34px;font-size:14px;color:#aab4c4}
  `;
  return frame(body, css);
};

const executionWindow = () => {
  const body = `
  <div class="windowScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <div class="timeField">
      <div class="ribbonPast"><span>observed execution</span></div><div class="ribbonPause"></div><div class="ribbonFuture"><span>open capacity</span></div><div class="ribbonFutureShift"><span>adjusted future</span></div>
      <div class="constraint c1">fixed work</div><div class="constraint c2">fixed constraints</div><div class="constraint c3">sleep protected</div>
      <div class="futureClip clipOne"><b>remaining report</b><small>Fri 19:00</small></div>
      <div class="futureClip clipTwo"><b>language review</b><small>Thu 07:10 · repeats</small></div>
      <div class="choiceOrb"><span></span><b>human choice</b><div class="microConflict"><i></i><em></em></div><small>defer errands<br>or change report</small></div>
    </div>
    <svg class="moveConnector" viewBox="0 0 1440 900" aria-hidden="true"><defs><marker id="arrowHead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2868f0"/></marker></defs><path d="M 920 433 C 950 433 958 352 1000 352" fill="none" stroke="#2868f0" stroke-width="5" stroke-linecap="round" marker-end="url(#arrowHead)"/></svg>
    <section class="nowCard">
      <div class="cardTop"><span class="live"></span><span>NOW</span><b>19:52</b></div>
      <h1>Course report</h1>
      <p>planned until 20:30</p>
      <div class="sessionMap">
        <div class="mapScale"><span>19:00</span><span>20:30</span></div>
        <div class="mapTrack"><i class="planBar"></i><i class="actual a1"></i><i class="pauseGap"></i><i class="actual a2"></i><span class="nowLine"></span></div>
        <div class="mapLabels"><span>started 19:05</span><span>paused 10m</span><b>38m left</b></div>
      </div>
      <div class="actions"><button>Pause</button><button>Finish</button></div>
      <div class="facts"><span>started 19:05</span><span>pause 10m</span><span>active 37m</span></div>
    </section>
    <div class="tagline">The plan moves. The facts stay intact.</div>
    <div class="spec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .windowScene{position:relative;width:1440px;height:900px;background:radial-gradient(circle at 52% 45%,#ffffff 0,#f2f4f6 58%,#e6eaee 100%);overflow:hidden}
  .timeField{position:absolute;left:0;right:0;top:320px;height:230px;transform:rotate(-2deg)}
  .ribbonPast{position:absolute;left:-50px;top:78px;width:590px;height:94px;border-radius:34px;background:linear-gradient(90deg,#182235,#24477e 70%,#2868f0);box-shadow:0 30px 60px rgba(23,42,84,.22)}
  .ribbonPast span,.ribbonFuture span,.ribbonFutureShift span{position:absolute;left:34px;top:35px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.76)}
  .ribbonPast span{left:112px}
  .ribbonPause{position:absolute;left:504px;top:82px;width:72px;height:86px;border-radius:28px;background:#f87171;box-shadow:0 22px 46px rgba(220,38,38,.2)}
  .ribbonFuture{position:absolute;left:735px;top:78px;width:760px;height:94px;border-radius:34px;background:linear-gradient(90deg,#dce7f8,#c7d9f4);box-shadow:0 28px 55px rgba(77,101,132,.16)}
  .ribbonFuture span{color:#6c7b91}
  .ribbonFutureShift{position:absolute;left:950px;top:24px;width:420px;height:58px;border-radius:24px;background:#2868f0;box-shadow:0 24px 50px rgba(40,104,240,.28)}
  .ribbonFutureShift span{top:21px;left:270px}
  .constraint{position:absolute;height:20px;border-radius:99px;background:#cbd3dd;color:#5f6b7c;font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;line-height:20px;padding-left:12px}.c1{left:80px;top:45px;width:220px}.c2{left:870px;top:158px;width:260px}.c3{left:1180px;top:42px;width:180px}
  .futureClip{position:absolute;border-radius:18px;padding:13px 18px;background:white;border:1px solid #dbe2ea;box-shadow:0 14px 30px rgba(15,23,42,.1)}.futureClip b{display:block;font-size:15px;color:#111827}.futureClip small{display:block;margin-top:4px;font-size:11px;color:#687386}.clipOne{left:1000px;top:-8px;color:white;background:#1e56d6;border-color:#1e56d6}.clipOne small{color:#c9dbff}.clipTwo{left:1130px;top:108px}.choiceOrb{position:absolute;left:1120px;top:-100px;width:220px;padding:15px 16px 15px 46px;border-radius:22px;background:#fff5c2;border:1px solid #ecd058;box-shadow:0 18px 35px rgba(133,102,0,.14)}.choiceOrb span{position:absolute;left:17px;top:20px;width:14px;height:14px;border-radius:50%;background:#eab308}.choiceOrb b{display:block;color:#503f00}.choiceOrb small{display:block;margin-top:6px;color:#806f2c;font-size:11px;line-height:1.25}.microConflict{position:relative;height:20px;margin-top:9px;border-radius:8px;background:rgba(255,255,255,.58);overflow:hidden}.microConflict i{position:absolute;left:8px;top:6px;width:142px;height:8px;border-radius:99px;background:#eab308}.microConflict em{position:absolute;left:112px;top:2px;width:3px;height:16px;border-radius:2px;background:#dc2626}.choiceOrb:after{content:"";position:absolute;left:34px;bottom:-48px;width:3px;height:48px;border-radius:3px;background:#e6c34a}
  .moveConnector{position:absolute;inset:0;z-index:3;pointer-events:none}
  .nowCard{position:absolute;left:520px;top:215px;width:400px;height:445px;border-radius:36px;background:rgba(255,255,255,.92);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.9);box-shadow:0 42px 100px rgba(28,45,75,.24),0 3px 12px rgba(28,45,75,.08);padding:24px 30px;z-index:4}
  .cardTop{display:flex;align-items:center;gap:9px;font-size:11px;letter-spacing:.15em;font-weight:800;color:#2868f0}.cardTop b{margin-left:auto;color:#111827;letter-spacing:0}.live{width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 12px #22c55e}
  .nowCard h1{font-size:36px;line-height:1;margin:20px 0 0;letter-spacing:-.055em;color:#111827}.nowCard p{margin:7px 0 0;color:#667085}
  .sessionMap{margin:34px 0 28px;padding:20px 4px 4px}.mapScale{display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#8b94a3;margin-bottom:9px}.mapTrack{position:relative;height:66px;border-radius:18px;background:#eef2f7;overflow:hidden}.planBar{position:absolute;left:0;right:0;top:0;height:18px;background:#c8d8f4}.actual{position:absolute;top:28px;height:26px;border-radius:8px;background:#172554}.a1{left:5.5%;width:33.3%}.pauseGap{position:absolute;left:38.8%;top:28px;width:11.1%;height:26px;border-radius:8px;background:#f87171}.a2{left:49.9%;width:7.8%}.nowLine{position:absolute;left:57.7%;top:0;width:3px;height:66px;background:#2868f0;box-shadow:0 0 12px rgba(40,104,240,.45)}.mapLabels{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:10px;color:#737d8d}.mapLabels b{font-size:12px;color:#2868f0}
  .actions{display:flex;gap:12px}.actions button{flex:1;height:44px;border-radius:15px;font-weight:780}.actions button:first-child{background:#111827;color:white}.actions button:last-child{background:#eef2f6;color:#263241}
  .facts{display:flex;justify-content:space-between;margin-top:18px;font-size:10px;color:#7b8492}
  .tagline{position:absolute;left:70px;bottom:76px;font-size:28px;font-weight:700;letter-spacing:-.035em;color:#172033}
  `;
  return frame(body, css);
};

const productCrop = () => {
  const body = `
  <div class="cropScene">
    <div class="brandLine">${logo}<span>Tastile</span></div>
    <div class="floatingUi">
      <div class="uiChrome"><span></span><span></span><span></span><b>Tastile · Thursday</b></div>
      <div class="uiGrid">
        <aside><div class="sideLogo">${logo}</div><a class="sel">Now</a><a>Timeline</a><a>Review</a><div class="sideCard"><small>protected</small><b>Sleep 23:30–07:00</b></div></aside>
        <main>
          <header><div><small>current action</small><h1>Course report</h1></div><button>Pause</button></header>
          <div class="progressLine"><i style="width:58%"></i><span>38m left in this session</span></div>
          <section class="weekStrip">
            <div class="day mute"><b>Wed</b><i class="fixed"></i><i class="report small"></i></div>
            <div class="day active"><b>Thu</b><i class="fixed"></i><i class="report now"></i><i class="pauseTick"></i></div>
            <div class="day"><b>Fri</b><i class="fixed"></i><i class="report future"></i><em>deadline</em></div>
            <div class="day warn"><b>Sat</b><i class="errand"></i><em>capacity conflict</em></div>
          </section>
          <section class="decisionCard"><span></span><div><b>Your decision is still yours</b><p>defer errands, reduce scope, or change the report plan</p></div><button>Review options</button></section>
        </main>
      </div>
    </div>
    <div class="mobileEcho"><div><span></span><b>Course report</b><small>38m left</small></div><i></i></div>
    <div class="spec">specification model · synthetic data</div>
  </div>`;
  const css = `${shared}
  .cropScene{position:relative;width:1440px;height:900px;background:#f5f6f4;overflow:hidden}
  .floatingUi{position:absolute;left:215px;top:96px;width:1360px;height:720px;border-radius:30px;background:white;transform:rotate(-6deg);box-shadow:0 44px 110px rgba(48,57,68,.18),0 10px 30px rgba(48,57,68,.08);overflow:hidden;border:1px solid rgba(15,23,42,.06)}
  .uiChrome{height:52px;border-bottom:1px solid #e5e8eb;display:flex;align-items:center;padding:0 22px;gap:8px}.uiChrome span{width:12px;height:12px;border-radius:50%;background:#d5dadf}.uiChrome b{margin-left:16px;font-size:12px;color:#667085}.uiGrid{display:grid;grid-template-columns:245px 1fr;height:668px}aside{background:#f8fafc;border-right:1px solid #e5e9ed;padding:25px}.sideLogo{margin-bottom:36px}aside a{display:block;height:42px;line-height:42px;border-radius:12px;color:#657183;font-size:14px;font-weight:680;padding:0 13px;margin-bottom:5px}aside a.sel{background:#e9f1ff;color:#1f5fc8}.sideCard{margin-top:320px;padding:14px;border-radius:15px;background:white;border:1px solid #e3e7ec}.sideCard small{display:block;text-transform:uppercase;font-size:9px;color:#8791a0}.sideCard b{display:block;margin-top:4px;font-size:12px}
  main{padding:42px 54px}header{display:flex;align-items:start;justify-content:space-between}header small{font-size:11px;text-transform:uppercase;letter-spacing:.13em;color:#8993a2}header h1{font-size:54px;line-height:.98;margin:10px 0 0;letter-spacing:-.06em;color:#111827}header button{background:#111827;color:white;border-radius:15px;padding:14px 23px;font-weight:750}.progressLine{position:relative;height:48px;margin-top:34px;border-radius:16px;background:#eef2f7;overflow:hidden}.progressLine i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#2868f0,#6ea1ff);border-radius:16px}.progressLine span{position:absolute;left:18px;top:15px;color:white;font-size:13px;font-weight:760;text-shadow:0 1px 5px rgba(0,0,0,.22)}
  .weekStrip{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:34px}.day{position:relative;height:240px;border-radius:22px;background:#f7f8fa;border:1px solid #e5e8ec;padding:17px}.day.active{border-color:#91b6ff;background:#f4f8ff}.day.warn{background:#fffbea;border-color:#f0d068}.day b{font-size:15px;color:#111827}.day i{position:absolute;left:17px;right:17px;border-radius:12px}.day .fixed{top:56px;height:55px;background:#dfe4ea}.day .report{top:124px;height:58px;background:#2868f0}.day .report.small{height:42px;background:#9dbdff}.day .report.now{box-shadow:0 12px 24px rgba(40,104,240,.25)}.day .report.future{background:white;border:2px solid #2868f0}.pauseTick{left:auto!important;right:28px!important;top:124px;width:9px;height:58px;background:#f87171;border-radius:8px}.errand{top:78px;height:44px;background:#f2c94c}.day em{position:absolute;left:17px;right:17px;bottom:18px;font-style:normal;font-size:11px;color:#7b6830;font-weight:700}
  .decisionCard{margin-top:28px;position:relative;display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;border-radius:22px;background:#111827;color:white;padding:19px 22px}.decisionCard>span{width:13px;height:13px;border-radius:50%;background:#facc15}.decisionCard b{font-size:16px}.decisionCard p{margin:5px 0 0;color:#aeb8c8;font-size:12px}.decisionCard button{background:white;color:#111827;border-radius:13px;padding:11px 15px;font-weight:760}
  .mobileEcho{position:absolute;right:58px;bottom:72px;width:230px;height:145px;border-radius:32px;background:#111827;color:white;box-shadow:0 30px 70px rgba(15,23,42,.25);padding:26px;transform:rotate(4deg)}.mobileEcho div span{display:block;font-size:10px;color:#8da4c8;text-transform:uppercase;letter-spacing:.12em}.mobileEcho b{display:block;margin-top:12px;font-size:20px}.mobileEcho small{display:block;margin-top:5px;color:#aeb8c8}.mobileEcho i{position:absolute;right:24px;top:28px;width:64px;height:64px;border-radius:50%;border:8px solid #263752;border-top-color:#4f86ff;border-right-color:#4f86ff;transform:rotate(35deg)}
  `;
  return frame(body, css);
};

const compare = (title, rows, outputWidth = 1440, outputHeight = 650) => {
  const cells = rows.map(([label, img]) => `<figure><figcaption>${label}</figcaption><div><img src="${dataUrl(img)}"></div></figure>`).join('');
  const count = rows.length;
  const gap = 24;
  const pad = 40;
  const cellW = Math.floor((outputWidth - pad * 2 - gap * (count - 1)) / count);
  const cellH = Math.round(cellW * 0.625);
  const body = `<div class="sheet"><h1>${title}</h1><section>${cells}</section><p>All compared artifacts are normalized to the same 1440×900 canvas before display.</p></div>`;
  const css = `body{background:#fff}.sheet{padding:40px}h1{font-size:20px;line-height:24px;font-weight:500;margin:0 0 24px;color:#000}section{display:flex;gap:${gap}px}figure{margin:0}figcaption{font-size:14px;line-height:20px;color:#000;margin-bottom:12px}figure div{width:${cellW}px;height:${cellH}px;border:1px solid rgba(0,0,0,.12);overflow:hidden;background:#fff}img{width:100%;height:100%;object-fit:cover;display:block}.sheet p{margin:20px 0 0;font-size:14px;line-height:20px;color:#666}`;
  return { html: frame(body, css, outputWidth, outputHeight), height: outputHeight };
};

const artifacts = [
  ['direction-tiimo-execution-anchor.png', tiimoStudy],
  ['direction-things-execution-object.png', thingsStudy],
  ['direction-fcp-connected-structure.png', fcpDirectionRevised],
];

const renderHtml = async (browser, out, html, height = 900) => {
  const page = await browser.newPage({ viewport: { width: 1440, height }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: out });
  await page.close();
};

const normalized = {
  tiimo: path.join(refDir, 'normalized-tiimo.png'),
  things: path.join(refDir, 'normalized-things.png'),
  fcp: path.join(refDir, 'normalized-fcp.png'),
  structured: path.join(refDir, 'normalized-structured.png'),
};

await normalize('tiimo-focus-official.png', 'normalized-tiimo.png');
await normalize('things-meet-official.jpg', 'normalized-things.png');
await normalize('fcp-connected-clips-official.png', 'normalized-fcp.png');
await normalize('structured-home-timeline.png', 'normalized-structured.png');

const browser = await chromium.launch({ headless: true, executablePath });
for (const [name, make] of artifacts) {
  await renderHtml(browser, path.join(candidateDir, name), make());
  console.log('rendered', name);
}

const comparisonSpecs = [
  ['compare-direction-tiimo.png', 'Tiimo reference vs Tastile execution-anchor direction', [
    ['Tiimo: layered execution composition', normalized.tiimo],
    ['Tastile direction: current action anchors structure', path.join(candidateDir, 'direction-tiimo-execution-anchor.png')],
  ]],
  ['compare-direction-things.png', 'Things reference vs Tastile execution-object direction', [
    ['Things: cropped software advertisement', normalized.things],
    ['Tastile direction: cropped execution workspace', path.join(candidateDir, 'direction-things-execution-object.png')],
  ]],
  ['compare-direction-fcp.png', 'Final Cut Pro reference vs Tastile connected-structure direction', [
    ['Final Cut Pro: connected clips', normalized.fcp],
    ['Tastile direction: connected execution facts', path.join(candidateDir, 'direction-fcp-connected-structure.png')],
  ]],
  ['compare-directions.png', 'Three direct-reference directions at one scale', [
    ['Tiimo line: execution anchor', path.join(candidateDir, 'direction-tiimo-execution-anchor.png')],
    ['Things line: execution object', path.join(candidateDir, 'direction-things-execution-object.png')],
    ['Final Cut Pro line: connected structure', path.join(candidateDir, 'direction-fcp-connected-structure.png')],
  ]],
  ['compare-directions-structured.png', 'Structured baseline vs three directions', [
    ['Structured: beautiful day timeline', normalized.structured],
    ['Tiimo line', path.join(candidateDir, 'direction-tiimo-execution-anchor.png')],
    ['Things line', path.join(candidateDir, 'direction-things-execution-object.png')],
    ['Final Cut Pro line', path.join(candidateDir, 'direction-fcp-connected-structure.png')],
  ]],
];

for (const [name, title, rows] of comparisonSpecs) {
  const height = rows.length >= 3 ? 520 : 650;
  const c = compare(title, rows, 1440, height);
  await renderHtml(browser, path.join(comparisonDir, name), c.html, height);
  console.log('rendered', name);
}

await browser.close();
