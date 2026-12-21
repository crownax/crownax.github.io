/* Presentation only; no persistence, fetch, events that change lesson state, or lesson mutations. */
(function(w){
"use strict";
var tones={home:"sand",street:"sky",cafe:"rose",shop:"ochre",station:"ink",school:"sage",office:"plum",park:"leaf",clinic:"mint",travel:"terra"};
var venueLabels={home:"Дома",street:"На улице",cafe:"В кафе",shop:"В магазине",station:"На вокзале",school:"На занятии",office:"На работе",park:"На прогулке",clinic:"В клинике",travel:"В поездке",market:"На рынке",checkout:"У кассы",pool:"В бассейне",kitchen:"На кухне","bus-stop":"На остановке",gym:"В спортзале",bedroom:"В спальне",track:"На беговой дорожке",cinema:"В кино","pharmacy-front":"У аптеки","bank-front":"Возле банка",crossing:"На переходе",airport:"В аэропорту",entry:"В прихожей",zoo:"В зоопарке",hotel:"В гостинице",museum:"В музее",fitting:"У примерочной",stage:"На сцене",bank:"В банке",pharmacy:"В аптеке","post-front":"На почте","rail-platform":"На платформе",bakery:"В пекарне",court:"На спортплощадке",library:"В библиотеке",aisle:"У полок",apartment:"В квартире","site-office":"На стройплощадке",post:"На почте"};
var steps={establish:"Вступление",dialogue:"Разговор",follow:"Продолжение",repair:"Уточнение",result:"Финал сцены"};
var owns=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};
var safe=function(x){return String(x==null?"":x).replace(/[&<>"']/g,function(t){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[t];});};
function meta(scene,art){
 var setting=scene&&owns(tones,scene.setting)?scene.setting:"home";
 var match=typeof art==="string"&&art.match(/data-scene-venue="([a-z-]+)"/);
 var venue=match&&owns(venueLabels,match[1])?match[1]:setting;
 return {setting:setting,venue:venue,voice:tones[setting],label:venueLabels[venue]};
}
var exact={"9101/0":{title:"Кто начинает?",setting:"school",stages:{establish:"chi-comincia.webp","dialogue:0":"chi-comincia.webp"}}};
var ambiance={cafe:"cafe.webp",pharmacy:"clinic.webp",clinic:"health.webp",home:"home.webp",street:"street.webp",office:"work.webp",park:"park.webp",travel:"travel.webp",shop:"shop.webp",airport:"airport.webp",school:"school.webp",bank:"bank.webp",gym:"gym.webp",library:"library.webp",hotel:"hotel.webp",museum:"museum.webp",pool:"pool.webp","bus-stop":"bus.webp",station:"rail.webp","rail-platform":"rail.webp",market:"grocer.webp",checkout:"checkout.webp"};
function contextual(m){
 return m&&owns(ambiance,m.venue)?ambiance[m.venue]:"";
}
function atmosphere(asset,kind){
 return asset?'<img class="iv-atmosphere iv-atmosphere-'+kind+'" alt="" src="/scene-art/'+asset+'" decoding="async" loading="eager" data-iv-decor>':"";
}
function image(scene,id,slot,shot,turn){
 var key=id+"/"+slot,e=owns(exact,key)&&exact[key];
 if(!e||!scene||scene.title!==e.title||scene.setting!==e.setting)return "";
 return (owns(e.stages,shot+":"+turn)&&e.stages[shot+":"+turn])||(owns(e.stages,shot)&&e.stages[shot])||"";
}
function stage(scene,id,slot,shot,turn,svg){
 if(!svg)return "";
 if(!owns(steps,shot))shot="establish";
 var m=meta(scene,svg),future=image(scene,id,slot,shot,turn);
 return '<figure class="iv-stage" data-iv-tone="'+m.voice+'" data-iv-venue="'+m.venue+'" data-iv-shot="'+shot+'"><div class="iv-frame"><div class="iv-vector">'+svg+'</div>'+
  (future?'<img src="/scene-art/'+future+'" loading="eager" decoding="async" alt="" data-iv-art>':'')+
  '</div><figcaption aria-hidden="true"><span><i></i>'+m.label+'</span>'+(!future&&shot==="establish"?atmosphere(contextual(m),"scene"):"")+'<span>'+steps[shot]+'</span></figcaption></figure>';
}
function native(scene,id,slot){
 return typeof w.gSceneIllustration==="function"?w.gSceneIllustration(scene,id,slot,"establish"):"";
}
function thumbnail(scene,id,slot){
 var svg=native(scene,id,slot);
 if(!svg)return "";
 var m=meta(scene,svg);
 return '<span class="iv-thumb" aria-hidden="true" data-iv-tone="'+m.voice+'" data-iv-venue="'+m.venue+'">'+svg+'</span>';
}
function course(lesson,plans){
 if(!lesson||!plans||!plans.length)return "";
 var focus=plans.slice(0,3).map(function(r){var scene=r.plan.model,svg=native(scene,lesson.id,r.i),m=meta(scene,svg);return {svg:svg,m:m};});
 var words=lesson.words&&lesson.words.length||0;
 var first=focus.find(function(f){return contextual(f.m);});
 var decor=first?atmosphere(contextual(first.m),"lesson"):"";
 return '<section class="iv-course-hero" data-iv-tone="'+focus[0].m.voice+'" aria-labelledby="g-lesson-title"><div class="iv-hero-copy"><span class="iv-kicker">УРОК</span><h1 id="g-lesson-title" tabindex="-1">'+safe(lesson.name)+'</h1><p><span>Слова: '+words+'</span><span>Ситуации: '+plans.length+'</span></p></div>'+decor+'<div class="iv-course-scenes" aria-hidden="true">'+focus.map(function(f){return '<div data-iv-tone="'+f.m.voice+'" data-iv-venue="'+f.m.venue+'">'+f.svg+'<span>'+f.m.label+'</span></div>';}).join("")+'</div></section>';
}
function applyView(el,view,type){
 var pages={lesson:1,course:1,study:1,intro:1,game:1,scenePicker:1,sceneStudio:1};
 if(!el)return;
 if(owns(pages,view))el.dataset.ivView=view;
 else delete el.dataset.ivView;
 if(view==="game")el.dataset.ivExercise=type==="dict"?"dict":type==="quiz"?"quiz":"general";
 else delete el.dataset.ivExercise;
}
function decode(e){
 var i=e.target;
 if(!i||!i.matches)return;
 if(i.matches("img[data-iv-decor]")){
   if(e.type==="load"&&i.naturalWidth)i.classList.add("iv-decor-ready");
   else i.remove();
   return;
 }
 if(!i.matches(".iv-frame > img[data-iv-art]"))return;
 if(e.type==="load"&&i.naturalWidth)i.parentElement.classList.add("iv-loaded");
 else {i.parentElement.classList.remove("iv-loaded");i.remove();}
}
if(w.document){w.document.addEventListener("load",decode,true);w.document.addEventListener("error",decode,true);}
w.gItalianoVisual={course:course,thumbnail:thumbnail,stage:stage,meta:meta,image:image,applyView:applyView};
})(typeof window==="undefined"?globalThis:window);
