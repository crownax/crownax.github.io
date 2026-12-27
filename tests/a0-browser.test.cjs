'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
let chromium;try{({chromium}=require('playwright'))}catch{}
const binary=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||chromium?.executablePath();const available=Boolean(chromium&&binary&&fs.existsSync(binary));
const base=path.resolve(__dirname,'../public');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.bin':'application/octet-stream'};
const source=(p)=>fs.readFileSync(path.resolve(__dirname,'..',p),'utf8');
const clips={};for(const [v,file] of [['abc2712ef001','steps-audio.js'],['20261227fea1','voice-audio.js']]){const data=source(file);clips[v]=JSON.parse(data.slice(data.indexOf('['),data.lastIndexOf(']')+1))}
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://127.0.0.1');const m=u.pathname.match(/^\/api\/audio\/([a-z0-9]+)-(\d+)\.mp3$/);if(m&&clips[m[1]]){const c=clips[m[1]][+m[2]];if(!c){res.writeHead(404);res.end();return}const [pack,offset,length]=c;const b=fs.readFileSync(path.join(base,'audio',m[1]+'-'+pack+'.bin')).subarray(offset,offset+length);res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':b.length});res.end(b);return;}if(u.pathname.startsWith('/api/')){res.writeHead(401);res.end('{}');return;}const f=path.join(base,u.pathname==='/'?'index.html':decodeURIComponent(u.pathname.slice(1)));if(!f.startsWith(base+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return;}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);});
async function serve(){await new Promise(r=>server.listen(0,'127.0.0.1',r));return 'http://127.0.0.1:'+server.address().port}
async function getVisible(page,sel){await page.locator(sel).waitFor({state:'visible',timeout:8000});return page.locator(sel)}
async function clickTile(page,label){const loc=page.locator('.g-sc-bank [data-gsc^="add:"]').filter({hasText:new RegExp('^'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i')});assert.equal(await loc.count(),1,label);await loc.click();}
async function launch(){const url=await serve(),browser=await chromium.launch({executablePath:binary,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});await context.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());const page=await context.newPage();return {url,browser,context,page};}

test('native browser A0 guest run: actual gate, correct/wrong feedback, next micro-lexeme, all 126 routes, saved fixture untouched',{timeout:120000,skip:!available&&'Playwright Chromium binary unavailable'},async(t)=>{
 t.after(()=>new Promise(r=>server.close(r)));
 const {url,browser,page}=await launch();const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 t.after(async()=>{await browser.close()});
 await page.goto(url);await getVisible(page,'#g-nav');
 // Synthetic old learner progress, not the user's real state. Load through real localStorage.
 await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('ital-course-3m-v1'));d.xp=123;d.streak=8;d.bestStreakV2=9;d.activityV2={'2026-12-25':2,'2026-12-26':1};d.completed[9101]=2;d.introDone={9101:true};d.lessons.find(l=>l.id===9101).words.find(w=>w.it==='io').ru='МОЯ ЗАМЕТКА';d.lessons.push({id:990099,m:2,name:'Личный урок (фикстура)',rule:'Сохранять',words:[{it:'intentional',ru:'личное',lv:7,due:123}],sents:[]});localStorage.setItem('ital-course-3m-v1',JSON.stringify(d));});
 await page.reload();await getVisible(page,'#g-nav');
 const before=await page.evaluate(()=>({state:JSON.stringify(D),local:localStorage.getItem('ital-course-3m-v1')}));
 // Actual lesson route through UI, from an existing learner with completed cards.
 await page.getByRole('button',{name:'Уроки',exact:true}).click();await page.getByRole('button',{name:/01 · Личные местоимения/}).click();
 await getVisible(page,'[data-gpath="choose"]');await page.locator('[data-gpath="choose"]').click();
 await getVisible(page,'button[data-gsc="pick:0"]');await page.locator('button[data-gsc="pick:0"]').click();await page.locator('button[data-gsc="start"]').click();
 await getVisible(page,'.g-a0-preview');assert.match(await page.locator('.g-a0-preview').innerText(),/Сначала разберём ответ/);assert.match(await page.locator('.g-a0-preview').innerText(),/Говорю о себе/);assert.equal(await page.locator('[data-gsc="check"]').count(),0);
 const gated=await page.evaluate(()=>({ready:gLessonSceneRun.a0Turn.ready,pending:gLessonSceneRun.a0Turn.pending.map(x=>x.id),hasArtwork:!!document.querySelector('.g-sc-art')}));assert.equal(gated.ready,false);assert.ok(gated.pending.includes('pron.io'));assert.equal(gated.hasArtwork,true);
 assert.equal(await page.evaluate(()=>{gLessonSceneRun.draft='Io!';gSceneVerdict();return gLessonSceneRun.checked}),null);
 await page.locator('[data-gsc="a0Begin"]').click();await getVisible(page,'.g-sc-bank');assert.equal(await page.locator('.g-a0-preview').count(),0);
 const distractor=await page.evaluate(()=>gLessonSceneRun.bank.find(x=>x.kind==='distractor').w);assert.ok(distractor);
 await clickTile(page,distractor);await page.locator('[data-gsc="check"]').click();await getVisible(page,'.g-sc-verdict.is-wrong');await page.locator('[data-gsc="remove"]').click();await clickTile(page,'Io');await page.locator('[data-gsc="check"]').click();await getVisible(page,'.g-sc-verdict.is-correct');
 await page.locator('[data-gsc="follow"]').click();await getVisible(page,'.g-a0-preview');assert.match(await page.locator('.g-a0-preview').innerText(),/Con \+ имя отвечает на вопрос «с кем\?»/);assert.match(await page.locator('.g-a0-preview').innerText(),/С Анной/);
 await page.locator('[data-gsc="a0Begin"]').click();await clickTile(page,'Con');await clickTile(page,'Anna');await page.locator('[data-gsc="check"]').click();await getVisible(page,'.g-sc-verdict.is-correct');
 const actual=await page.evaluate(()=>({correct:gLessonSceneRun.checked,turn:gLessonSceneRun.turn,assisted:gLessonSceneRun.assisted,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth}));assert.deepEqual(actual,{correct:'ok',turn:1,assisted:true,overflow:false});
 // Exercise the real render/route hooks for every A0 scene and turn. This uses
 // an isolated synthetic D and deliberately records no graded result.
 const sweep=await page.evaluate(()=>{const ids=[9101,9102,9103,9104,9105,1,9106],fail=[];let count=0;for(const id of ids){for(let slot=0;slot<6;slot++){gScenePick(id,null,null);gSceneStart(id,null,[slot],false);const r=gLessonSceneRun;if(!r?.a0Enabled||!r.a0Turn){fail.push(id+'/'+slot);continue;}for(let i=0;i<r.dialogue.length;i++){r.turn=i;gSceneInstallBank(r);gSceneResetTurn(r);gScenePaint(false);count++;if(!r.a0Turn||r.a0Turn.answer!==r.dialogue[i].answer)fail.push(id+'/'+slot+'/'+i);}}}gSceneClose();return {count,fail};});assert.equal(sweep.count,126);assert.deepEqual(sweep.fail,[]);
 const after=await page.evaluate(()=>({state:JSON.stringify(D),local:localStorage.getItem('ital-course-3m-v1')}));assert.deepEqual(after,before);assert.equal(pageErrors.length,0,pageErrors.join('\n'));
});
