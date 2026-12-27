'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8'),html=read('public/index.html');
const ids=[3,2,4,9204,9201,9202,9203,9501];
function fixture(){return {lessons:ids.map(id=>({id,name:'Урок '+id,words:id===9101?[{it:'io',ru:'Пользовательская правка',lv:9,due:123},{it:'tu',ru:'ты',lv:1,due:456}]:[],sents:[]})).concat([{id:999,words:[{it:'io',ru:'Моя заметка',lv:6,due:123}],sents:[]}]),xp:345,completed:{9101:2},streak:8,activityV2:{'2026-12-25':2,'2026-12-26':1},introduced:{},bestStreakV2:9,avatar:{mark:'fake'}};}
function runtime(){
 const c=vm.createContext({console,window:{scrollTo(){}},D:fixture()});
 for(const n of ['italiano-scenes-2da9514abb.js','italiano-dialogue-v4-b2447a63f2.js','italiano-dialogue-v4-561331e118.js','italiano-dialogue-v4-6df8961022.js','italiano-dialogue-v4-ccdf5f237a.js','italiano-a0-prereqs.js','italiano-a1-prereqs.js'])vm.runInContext(read('public/'+n),c,{filename:n});
 vm.runInContext(`var cur=9101,view='sceneStudio',gSceneAutoTimer=0,gLessonSceneRun=null,gScenePicker=null,S=null,tg=null;
 var app={innerHTML:'',listeners:{},querySelector(){return null},addEventListener(n,fn){this.listeners[n]=fn}};
 var calls={legacyGate:0,play:[],haptic:[],stop:0};function shuffle(a){return a.slice()} function L(){return D.lessons.find(l=>l.id===cur)}
 function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
 function gAudioKey(t){return String(t).normalize('NFC').replace(/[’‘]/g,"'").trim().replace(/\\s+/gu,' ').toLowerCase()}
 function gAudioUrl(t){return t?'/local-test.mp3':null} function gAudioWarm(){} function gAudioStop(){calls.stop++}
 function gSceneNarrationStop(){} function gSceneNarrationPlay(){return false}function gSceneNarrationReady(){return false}
 function gSceneItLesson(){return null}function gSceneItInfo(){return null}var gSceneItRoles={soundCue:'cue',soundEnd:'closingIt',soundNext:'nextIt'};
 function gSceneReplay(t){calls.play.push(t)}function gPlayCoursePhrase(t){calls.play.push(t)}function clearTimeout(){}function setTimeout(){}function gCancelAutoAdvance(){}
 function gSceneIllustration(s,id,slot){return '<img data-test-art="'+id+'/'+slot+'">'}function gCoursePathSceneWords(){return ''}function beforeIntroRenderNavHide(){}
 function gAnswerHaptic(ok){calls.haptic.push(ok)}function gVerdictTone(ok,cb){if(cb)cb()}
 var ItalianoSteps={support(){}};window.gSceneVocabularyGate=function(){calls.legacyGate++;return false};
 function gSceneDragCancelPress(){}function render(){}function go(v){view=v}function gScenePickAgain(){view='scenePicker'}
 function click(a){app.listeners.click({target:{closest(){return {disabled:false,dataset:{gsc:a}}}},isTrusted:true})}
 function open(id,slot,stage=1,prepared=new Set()){cur=id;view='sceneStudio';gScenePicker={used:new Set(),independent:0};gLessonSceneRun={id,cards:[gBuiltinLessonScenes[id][slot]],indices:[slot],index:0,stage,independent:0,entries:[],a0Prepared:prepared};gSceneOpenCard(false);return gLessonSceneRun}
 `,c);
 vm.runInContext(html.slice(html.indexOf('function gSceneClean('),html.indexOf('function gSceneReplay('))+html.slice(html.indexOf('var gSceneReviewedAlternatives='),html.indexOf('function gScenePlace('))+html.slice(html.indexOf('function gSceneOpenCard('),html.indexOf('app.addEventListener("input",function(e){if(view==="sceneStudio"')),c,{filename:'real-application-functions.js'});
 const start=html.indexOf('app.addEventListener("click",function(e){\n  var b=e.target.closest&&e.target.closest("button[data-gsc]")'),end=html.indexOf('\n});',start)+4;assert.ok(start>0&&end>start);vm.runInContext(html.slice(start,end),c,{filename:'real-application-click-handler.js'});
 return {c,run:s=>vm.runInContext(s,c)};
}

test('all 48 A1 scenes, 144 native render entrypoints keep artwork and gate unknown material without changes to profile',()=>{
 const {run}=runtime(),before=run('JSON.stringify(D)');const result=JSON.parse(run(`JSON.stringify((()=>{let count=0,fail=[];for(const id of ${JSON.stringify(ids)})for(let slot=0;slot<6;slot++){const r=open(id,slot);if(!r.a0Enabled||!r.a0Turn){fail.push(id+'/'+slot);continue;}for(let i=0;i<r.dialogue.length;i++){r.turn=i;gSceneInstallBank(r);gSceneResetTurn(r);gScenePaint(false);count++;if(!r.a0Turn||r.a0Turn.answer!==r.dialogue[i].answer||!app.innerHTML.includes('data-test-art="'+id+'/'+slot+'"')||(!r.a0Turn.ready&&!r.cueTranslated))fail.push(id+'/'+slot+'/'+i);}}return {count,fail}})())`));assert.deepEqual(result,{count:144,fail:[]});assert.equal(run('calls.legacyGate'),0);assert.equal(run('JSON.stringify(D)'),before);
});
test('unknown A1 stage 2 full guided scene without progress mutation, grammar precedes grade',()=>{
 const {run}=runtime(),before=run('JSON.stringify(D)');run('open(3,0,2)');assert.match(run('app.innerHTML'),/Сначала разберём ответ/);assert.match(run('app.innerHTML'),/Sono с первым лицом/);assert.doesNotMatch(run('app.innerHTML'),/data-gsc="check"/);run('gLessonSceneRun.draft="Sono Luca.";gSceneVerdict()');assert.equal(run('gLessonSceneRun.checked'),null);
 for(let t=0;t<3;t++){if(run('!gLessonSceneRun.a0Turn.ready')){run('click("a0Begin")');assert.equal(run('gLessonSceneRun.assisted'),true);}run('if(gLessonSceneRun.mode==="free"){gLessonSceneRun.draft=gSceneTurn(gLessonSceneRun).answer;}else {for(const w of gSceneTokens(gSceneTurn(gLessonSceneRun).answer)){let i=gLessonSceneRun.bank.findIndex((b,j)=>gSceneClean(b.w)===gSceneClean(w)&&!gLessonSceneRun.picked.includes(j));click("add:"+i);}}click("check")');assert.equal(run('gLessonSceneRun.checked'),'ok');run(t<2?'click("follow")':'click("next")');}
 assert.match(run('app.innerHTML'),/С опорой · 3 ответа/);assert.equal(run('JSON.stringify(D)'),before);
});
test('previously explained A1 grammar and concepts allow complete unassisted stage 3 scene, optional cue translation',()=>{
 const {run}=runtime(),before=run('JSON.stringify(D)');run('var taught=new Set();for(let i=0;i<3;i++){const plan=gScenePlan(3,0,gBuiltinLessonScenes[3][0]),q=window.ItalianoA1.prepare({id:3,slot:0,index:i,turn:plan.dialogue[i],state:D,prepared:taught});taught=window.ItalianoA1.acknowledge(q,taught).prepared;}open(3,0,3,taught)');
 for(let t=0;t<3;t++){assert.equal(run('gLessonSceneRun.a0Turn.ready'),true);assert.equal(run('gLessonSceneRun.mode'),'free');assert.equal(run('gLessonSceneRun.cueTranslated'),false);assert.equal(run('gLessonSceneRun.assisted'),false);run('gLessonSceneRun.draft=gSceneTurn(gLessonSceneRun).answer;click("check")');assert.equal(run('gLessonSceneRun.checked'),'ok');run(t<2?'click("follow")':'click("next")');}
 assert.match(run('app.innerHTML'),/Самостоятельно · 3 ответа/);assert.equal(run('gLessonSceneRun.independent'),3);assert.equal(run('JSON.stringify(D)'),before);
});
