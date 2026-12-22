import { chromium } from 'playwright';
import fs from 'node:fs';

const outDir = '.tmp/ui-captures';
fs.mkdirSync(outDir, { recursive: true });

function iso(d){ return d.toISOString(); }
function at(date, h, m=0){ const d=new Date(date); d.setUTCHours(h,m,0,0); return d; }
function monday(){ const d=new Date(); d.setUTCHours(0,0,0,0); const day=(d.getUTCDay()+6)%7; d.setUTCDate(d.getUTCDate()-day); return d; }
const mon=monday();
function day(offset){ const d=new Date(mon); d.setUTCDate(d.getUTCDate()+offset); return d; }
function ev(id,title,dow,h,m,dur,color,icon=null,extra={}){ const s=at(day(dow),h,m); const e=new Date(s.getTime()+dur*60000); return {id,title,start:iso(s),end:iso(e),color,icon,...extra}; }
function base(){return {description:null,location:null,allDay:false,recurrence:{frequency:'none'},attendees:[],project:null,tags:[],memo:null,source:null,tileId:null,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};}
const raw=[
 ev('sleep-mon','Sleep',0,23,30,450,'gray','moon'),
 ev('sleep-tue','Sleep',1,23,30,450,'gray','moon'),
 ev('sleep-wed','Sleep',2,23,30,450,'gray','moon'),
 ev('sleep-thu','Sleep',3,23,30,450,'gray','moon'),
 ev('sleep-fri','Sleep',4,23,30,450,'gray','moon'),
 ev('commute-mon','Commute',0,8,10,40,'cyan','train'),
 ev('commute-tue','Commute',1,8,10,40,'cyan','train'),
 ev('commute-wed','Commute',2,8,10,40,'cyan','train'),
 ev('commute-thu','Commute',3,8,10,40,'cyan','train'),
 ev('commute-fri','Commute',4,8,10,40,'cyan','train'),
 ev('work-mon-am','Work',0,9,0,180,'blue','briefcase'),
 ev('lunch-mon','Lunch',0,12,0,45,'green','utensils'),
 ev('work-mon-pm','Work',0,12,45,255,'blue','briefcase'),
 ev('work-tue-am','Work',1,9,0,180,'blue','briefcase'),
 ev('lunch-tue','Lunch',1,12,0,45,'green','utensils'),
 ev('work-tue-pm','Work',1,12,45,255,'blue','briefcase'),
 ev('work-wed-am','Work',2,9,0,180,'blue','briefcase'),
 ev('lunch-wed','Lunch',2,12,0,45,'green','utensils'),
 ev('work-wed-pm','Work',2,12,45,255,'blue','briefcase'),
 ev('work-thu-am','Work',3,9,0,180,'blue','briefcase'),
 ev('lunch-thu','Lunch',3,12,0,45,'green','utensils'),
 ev('work-thu-pm','Work',3,12,45,255,'blue','briefcase'),
 ev('work-fri-am','Work',4,9,0,180,'blue','briefcase'),
 ev('lunch-fri','Lunch',4,12,0,45,'green','utensils'),
 ev('work-fri-pm','Work',4,12,45,255,'blue','briefcase'),
 ev('lang-sun','Language review',6,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-mon','Language review',0,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-tue','Language review',1,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-wed','Language review',2,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-thu','Language review',3,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-fri','Language review',4,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('lang-sat','Language review',5,7,10,30,'purple','languages',{source:{kind:1,detail:'recurring'}}),
 ev('report-wed','Report',2,19,0,60,'orange','file-text'),
 ev('report-thu','Report',3,19,0,90,'orange','file-text'),
 ev('report-fri-a','Report',4,19,0,60,'orange','file-text'),
 ev('report-fri-b','Report',4,20,10,50,'orange','file-text'),
 ev('groceries','Groceries',4,18,0,45,'green','shopping-basket'),
 ev('bank','Bank errand',5,11,45,45,'yellow','landmark'),
 ev('family','Family call',6,20,0,40,'pink','phone'),
];
const captureNow=new Date();
const reportStart=new Date(captureNow.getTime()-10*60000);
const reportEnd=new Date(captureNow.getTime()+50*60000);
const currentReport=raw.find(e=>e.id==='report-fri-a');
if(currentReport){ currentReport.start=iso(reportStart); currentReport.end=iso(reportEnd); }
const occurrences=raw.map(e=>({...base(),...e}));

const browser=await chromium.launch({executablePath:'/home/ubuntu/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true});
const page=await browser.newPage({viewport:{width:1600,height:1000},deviceScaleFactor:2});
await page.route('**/api/events/occurrences**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({occurrences})}));
const now=new Date();
const in30=new Date(now.getTime()+30*60000);
const activeTile={
 tile_id:'11111111-1111-4111-8111-111111111111',
 placement_id:'22222222-2222-4222-8222-222222222222',
 execution_id:'33333333-3333-4333-8333-333333333333',
 title:'Report',
 span_start:now.toISOString(),
 span_end:in30.toISOString(),
 execution_state:0,
};
function tile(id,title,lifecycle,target,activeStart,dueAt,labels=[],recurrence=null){return {
 id,plan_id:'44444444-4444-4444-8444-444444444444',title,lifecycle,
 next_action:null,done_definition:null,worked_minutes:0,break_minutes:0,labels,
 objective_mode:recurrence?1:0,target_work_min:target,target_rest_min:null,done_rule:0,resume_note:null,
 projected_next_start_at:activeStart,
 temporal:{release_at:null,due_at:dueAt,fixed_start:null,fixed_end:null,active_start:activeStart,active_end:null},
 recurrence,source:null
}}
const tiles={items:[
 tile('11111111-1111-4111-8111-111111111111','Report',1,240,now.toISOString(),new Date(now.getTime()+2*86400000).toISOString(),['project:Release']),
 tile('55555555-5555-4555-8555-555555555551','Language review',0,30,new Date(now.getTime()+3600000).toISOString(),null,['project:Health'],{step_min:2880,window_start_min:430,window_end_min:470,expression:'weekday:Tue,Thu'}),
 tile('55555555-5555-4555-8555-555555555552','Bank errand',0,45,new Date(now.getTime()+86400000).toISOString(),new Date(now.getTime()+2*86400000).toISOString(),['project:Home']),
 tile('55555555-5555-4555-8555-555555555553','Weekly reset',0,25,new Date(now.getTime()+2*86400000).toISOString(),null,['project:Home'],{step_min:10080,window_start_min:1140,window_end_min:1260,expression:null}),
 tile('55555555-5555-4555-8555-555555555554','Strength training',0,35,new Date(now.getTime()+3*3600000).toISOString(),null,['project:Health'],{step_min:2880,window_start_min:1080,window_end_min:1260,expression:'weekday:Mon,Wed,Fri'}),
 tile('55555555-5555-4555-8555-555555555555','Certification practice',0,60,new Date(now.getTime()+28*3600000).toISOString(),new Date(now.getTime()+4*86400000).toISOString(),['project:Learning']),
 tile('55555555-5555-4555-8555-555555555556','Gift for mother',0,20,new Date(now.getTime()+2*86400000).toISOString(),new Date(now.getTime()+3*86400000).toISOString(),['project:Family']),
 tile('55555555-5555-4555-8555-555555555557','Read chapter 4',0,30,new Date(now.getTime()+5*3600000).toISOString(),null,['project:Learning']),
],count:8,next_cursor:null};
await page.route('**/api/proxy/**',route=>route.fulfill({status:200,contentType:'application/json',body:'[]'}));
await page.route('**/api/proxy/read/tiles**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(tiles)}));
await page.route('**/api/proxy/read/active-tile**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(activeTile)}));
await page.route('**/api/proxy/read/execution**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(activeTile)}));
await page.route('**/api/proxy/read/execution-view**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(activeTile)}));
await page.route('**/api/proxy/v1/source-tiles/**',route=>route.fulfill({status:404,contentType:'application/json',body:JSON.stringify({kind:4,message:'not found',currentRevision:null,violations:[]})}));
await page.route('**/api/proxy/read/tile/55555555-5555-4555-8555-555555555551**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({
 id:'55555555-5555-4555-8555-555555555551',kind:0,title:'Language review',description:'30 minutes in the morning learning window',color:'#a855f7',icon:'languages',external_id:null,plan_id:'44444444-4444-4444-8444-444444444444'
})}));
await page.route('**/api/proxy/v1/prompts/pending**',route=>{
 const missedStart=new Date(captureNow); missedStart.setUTCHours(7,10,0,0);
 const missedEnd=new Date(missedStart.getTime()+30*60000);
 route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({items:[{id:'66666666-6666-4666-8666-666666666666',kind:1,subject:{kind:1,id:'placement-missed-language'},note:null,created_at:new Date(captureNow.getTime()-30*60000).toISOString(),expires_at:null}],count:1,next_cursor:null})});
});
await page.route('**/api/proxy/v1/placements/placement-missed-language**',route=>{
 const missedStart=new Date(captureNow); missedStart.setUTCHours(7,10,0,0);
 const missedEnd=new Date(missedStart.getTime()+30*60000);
 route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id:'placement-missed-language',tile_id:'55555555-5555-4555-8555-555555555551',span_start:missedStart.toISOString(),span_end:missedEnd.toISOString(),source_tile_id:'source-language-review'})});
});
await page.route('**/api/proxy/v1/tiles/55555555-5555-4555-8555-555555555551**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id:'55555555-5555-4555-8555-555555555551',title:'Language review'})}));
await page.route('**/api/proxy/v1/source-tiles/source-language-review**',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({source:{schedule:{generation:{kind:1}}}})}));
await page.route('**/api/v2/scheduler/evaluate**',route=>{
 const rows=[]; const base=new Date(); base.setUTCHours(7,0,0,0); base.setUTCDate(base.getUTCDate()+1);
 const offsets=[10,20,10,30,20,10,20,10,30,20,10,20,10,30];
 while(rows.length<14){ const minute=offsets[rows.length]; const st=new Date(base); st.setUTCMinutes(minute); const en=new Date(st.getTime()+30*60000); rows.push([st.getTime(),en.getTime()]); base.setUTCDate(base.getUTCDate()+1); }
 route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({engine:'v2',ok:true,count:rows.length,status:'ok',occurrences:rows,diagnostics:{}})});
});
await page.addInitScript(()=>localStorage.setItem('tastile-locale',JSON.stringify({state:{locale:'en'},version:0})));
for (const [name,url] of [
 ['week','http://127.0.0.1:3000/dashboard/timeline/week'],
 ['day','http://127.0.0.1:3000/dashboard/timeline/day'],
 ['tasks','http://127.0.0.1:3000/dashboard/tasks'],
]) {
 await page.goto(url,{waitUntil:'networkidle',timeout:60000});
 await page.waitForTimeout(1800);
 await page.evaluate(()=>{
   for(const el of document.querySelectorAll('*')){
     const text=(el.textContent||'').trim();
     if(text.includes('development') && text.includes('not production')) el.style.display='none';
   }
 });
 await page.screenshot({path:`${outDir}/${name}.png`,fullPage:false});
 if(name==='week'){ await page.locator('.mantine-ScrollArea-viewport').first().evaluate(el=>{el.scrollTop=330}); await page.waitForTimeout(400); await page.screenshot({path:`${outDir}/week-morning.png`,fullPage:false}); await page.locator('.mantine-ScrollArea-viewport').first().evaluate(el=>{el.scrollTop=850}); await page.waitForTimeout(400); await page.screenshot({path:`${outDir}/week-evening.png`,fullPage:false}); }
 console.log(name, await page.locator('body').innerText().then(t=>t.slice(0,400)));
}

await page.setViewportSize({width:500,height:900});
await page.goto('http://127.0.0.1:3000/dashboard/tasks',{waitUntil:'networkidle',timeout:60000});
await page.waitForTimeout(1000);
await page.screenshot({path:`${outDir}/tasks-mobile.png`,fullPage:false});
await page.setViewportSize({width:1600,height:1000});

await page.setViewportSize({width:1200,height:900});
await page.goto('http://127.0.0.1:3000/dashboard/timeline/week',{waitUntil:'networkidle',timeout:60000});
await page.waitForTimeout(1200);
await page.locator('.mantine-ScrollArea-viewport').first().evaluate(el=>{el.scrollTop=850});
await page.waitForTimeout(400);
await page.screenshot({path:`${outDir}/week-execution-compact.png`,fullPage:false});
await page.setViewportSize({width:1600,height:1000});

// Recurring authoring surface and advisory v2 evaluation. These are the same
// production client components, driven with intercepted fixture responses.
await page.goto('http://127.0.0.1:3000/dashboard/tasks',{waitUntil:'networkidle',timeout:60000});
await page.waitForTimeout(1200);
await page.locator('[data-testid="sidebar-new-tile"]').click();
await page.locator('[data-testid="quick-create-panel"]').waitFor({timeout:10000});
await page.locator('[data-testid="workflow-batch-recurring"]').click();
await page.locator('[data-testid="recurring-title"]').fill('Language review');
await page.locator('[data-testid="recurring-mode-tabs"] input[value="daily"]').evaluate(el=>el.click());
await page.locator('[data-testid="recurring-time-model"] input[value="window_with_duration"]').evaluate(el=>el.click());
await page.locator('[data-testid="recurring-schedulable-window-start"]').fill('07:00');
await page.locator('[data-testid="recurring-schedulable-window-end"]').fill('08:00');
await page.keyboard.press('Escape');
await page.waitForTimeout(700);
await page.screenshot({path:`${outDir}/quickcreate-recurring.png`,fullPage:false});
await page.locator('[data-testid="v2-eval-optin"]').evaluate(el=>el.click());
await page.locator('[data-testid="v2-eval-run"]').click({timeout:10000});
await page.locator('[data-testid="v2-eval-result"]').waitFor({timeout:10000});
await page.waitForTimeout(500);
await page.screenshot({path:`${outDir}/quickcreate-v2-result.png`,fullPage:false});
await page.locator('[data-testid="v2-eval-adopt"]').click({timeout:10000});
await page.locator('[data-testid="v2-eval-adopt-notes"]').waitFor({timeout:10000});
await page.waitForTimeout(300);
await page.screenshot({path:`${outDir}/quickcreate-v2-adopt-confirm.png`,fullPage:false});
await page.locator('[data-testid="v2-eval-adopt-confirm"]').click({timeout:10000});
await page.locator('[data-testid="v2-eval-adopted"]').waitFor({timeout:10000});
await page.waitForTimeout(500);
await page.screenshot({path:`${outDir}/quickcreate-v2-adopted.png`,fullPage:false});
await page.locator('[data-testid="quick-create-recurring-close"]').click();
await browser.close();
