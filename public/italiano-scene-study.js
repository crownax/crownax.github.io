/* Separate, optional study assistance. No grade, progress or profile writes. */
(function(root,factory){
  var api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.gItalianoSceneStudy=api;
})(typeof window==='object'?window:null,function(){
'use strict';
var key=function(s){return String(s||'').normalize('NFC').replace(/[’‘ʼ]/g,"'").trim().replace(/\s+/gu,' ').toLocaleLowerCase('it');};
function tokenize(s){
  var a=[],p=0;
  for(var m of String(s||'').matchAll(/[\p{L}\p{M}]+(?:['’‘ʼ][\p{L}\p{M}]+)*|[0-9]+/gu)){
    if(m.index>p)a.push({text:s.slice(p,m.index),word:false});
    a.push({text:m[0],word:true});p=m.index+m[0].length;
  }
  if(p<String(s||'').length)a.push({text:s.slice(p),word:false});
  return a;
}
function words(s){return tokenize(s).filter(function(x){return x.word;}).map(function(x){return key(x.text);});}
function unique(rows){
  var seen=new Set();return (rows||[]).filter(function(r){
    if(!r||!r.it||!r.ru)return false;
    var k=key(r.it)+'|'+String(r.ru).trim();
    if(seen.has(k))return false;seen.add(k);return true;
  });
}
// Context review: exact ticket-window scene 9501/0. These meanings do not apply
// globally (especially le, del, parte, per, l'ora and andata).
var train={
 le:'Вам (вежливо: косвенное местоимение Lei)',serve:'нужно / требуется (servire)',
 anche:'также, тоже',il:'определённый артикль мужского рода, ед. ч.; отдельно не переводится',
 ritorno:'обратная поездка; здесь: обратный билет',solo:'только',andata:'поездка в одну сторону',
 o:'или',e:'и',sapere:'узнать, знать',"l'ora":'время; l’ — определённый артикль перед ora',
 di:'предлог; здесь связывает время с отправлением',partenza:'отправление',alle:'в (о времени); a + le',
 nove:'девять',dieci:'десять',ha:'у Вас есть (вежливая форма avere); ha bisogno — Вам нужно',
 bisogno:'необходимость, потребность; avere bisogno di — нуждаться в',del:'di + il; после bisogno: в чём нуждается человек',
 binario:'путь на станции',dal:'с, от; da + il',due:'два; здесь номер пути',
 ecco:'вот, держите',biglietto:'билет',per:'до, в направлении (назначение поездки)',parma:'Парма, город',
 treno:'поезд',parte:'отправляется, уходит',a:'в (при указании времени)',che:'какой; a che ora — во сколько',
 ora:'час, время',sì:'да',da:'с (место отправления)',quale:'какой, который',grazie:'спасибо',
};
var trainLines=new Set([
 'solo andata o andata e ritorno?','le serve anche il ritorno?',
 "le serve sapere anche l'ora di partenza?",
 'alle nove e dieci. ha bisogno anche del binario?',
 'dal binario due. ecco il biglietto per parma.',
 'solo andata, grazie.','sì, a che ora parte il treno?',
 'da quale binario parte il treno per parma?'
].map(key));
var ambiguous=new Set(['le','la','lo','li','gli','ci','ne','che','si','se','mi','ti','vi','e','a','di','da','per','del','della','delle','dello','dei','degli','al','alla','alle','dal','nel']);
var compiledGloss=new WeakMap();
function contextualGloss(line,index,extra){
  if(!extra||!Array.isArray(extra.contexts))return null;
  var cache=compiledGloss.get(extra);
  if(!cache){
    cache=extra.contexts.map(function(v){return {tokens:words(v[0]),gloss:v[1]};}).filter(function(r){return r.tokens.length&&r.gloss;}).sort(function(a,b){return b.tokens.length-a.tokens.length;});
    compiledGloss.set(extra,cache);
  }
  for(var r of cache)for(var j=0;j+r.tokens.length<=line.length;j++){
    if(index>=j&&index<j+r.tokens.length&&r.tokens.every(function(w,k){return line[j+k]===w;})&&Object.prototype.hasOwnProperty.call(r.gloss,String(index-j)))return r.gloss[String(index-j)];
  }
  return null;
}
function lookup(sentence,index,rows,isTrain,extra){
  var line=words(sentence),term=line[index];
  if(!term)return {kind:'missing',gloss:'Для этого слова ещё нет отдельного объяснения.',phrases:[]};
  var direct=[],phrases=[];
  unique(rows).forEach(function(r){
    var w=words(r.it);if(!w.length)return;
    for(var i=0;i+w.length<=line.length;i++){
      if(index<i||index>=i+w.length||!w.every(function(x,j){return x===line[i+j];}))continue;
      if(w.length===1){if(!direct.includes(r.ru))direct.push(r.ru);}
      else phrases.push(r);
      break;
    }
  });
  phrases.sort(function(a,b){return words(a.it).length-words(b.it).length;});
  if(isTrain&&trainLines.has(key(sentence))&&Object.prototype.hasOwnProperty.call(train,term))
    return {kind:'context',gloss:train[term],phrases:phrases};
  var reviewed=contextualGloss(line,index,extra);
  if(reviewed)return {kind:'context',gloss:reviewed,phrases:phrases};
  var supplemental=extra&&extra.terms&&Object.prototype.hasOwnProperty.call(extra.terms,term)?extra.terms[term]:null;
  if(direct.length===1&&!ambiguous.has(term))return {kind:'word',gloss:direct[0],phrases:phrases};
  if(direct.length>1||direct.length===1&&ambiguous.has(term))
    return {kind:'ambiguous',gloss:'Значение зависит от контекста: '+(supplemental||direct.join(' / ')),phrases:phrases};
  if(supplemental)return {kind:'supplement',gloss:supplemental,phrases:phrases};
  if(phrases.length)return {kind:'phrase',gloss:'Отдельное значение пока не разобрано. Посмотри значение выражения:',phrases:phrases};
  return {kind:'missing',gloss:'Для этого слова ещё нет отдельного объяснения.',phrases:[]};
}
function audioStatus(t,url){try{return /^\/(?:api\/)?audio\/[a-zA-Z0-9_./-]+\.mp3$/.test(String(url(t)||''));}catch(e){return false;}}
function install(){
  if(window.gItalianoSceneStudyInstalled)return;
  window.gItalianoSceneStudyInstalled=true;
  // Existing published recordings always win. An additional pack can only
  // register exact keys and static same-origin files; it cannot change the
  // scoring, existing voice choice or request a new speech service.
  var priorAudioUrl=gAudioUrl;
  gAudioUrl=function(term){
    var existing=priorAudioUrl(term);
    var pack=window.ITALIANO_SCENE_STUDY_AUDIO,k=key(term),url=pack&&Object.prototype.hasOwnProperty.call(pack,k)&&pack[k];
    var valid=typeof url==='string'&&/^\/audio\/scene-study-v1\/[a-zA-Z0-9_-]+\.mp3$/.test(url);
    // Reviewed ragno replacement: dictionary IPA /ˈraɲɲo/, recorded course voice.
    // Restrict override to this exact verified asset; every other old clip still wins.
    if(k==='ragno'&&valid&&url==='/audio/scene-study-v1/sara-7c4b70e5e155c55c2ea0-ipa.mp3')return url;
    return existing||(valid?url:null);
  };
  var sceneCache=new WeakMap(),lessonCache=new Map();
  function safeDecorate(fn){try{fn();}catch(e){/* Optional helper must not disable the lesson. */}}
  function rowsOf(r){
    try{
      var cached=sceneCache.get(r);
      if(cached&&cached.model===r.model&&cached.index===r.index)return cached.rows;
      var v=window.gScenePreparedVocabulary(r.model,r.dialogue,r.id),rows=unique(v.fresh.concat(v.review));
      sceneCache.set(r,{model:r.model,index:r.index,rows:rows});return rows;
    }catch(e){return [];}
  }
  function el(tag,cl,txt){var e=document.createElement(tag);if(cl)e.className=cl;if(txt!==undefined)e.textContent=txt;return e;}
  function btn(cl,txt,fn){var b=el('button',cl,txt);b.type='button';b.addEventListener('click',fn);return b;}
  // Reuse only an exact already-published slice from this very scene/actor.
  // Never substitute a different role or a device voice for missing audio.
  function sceneSlice(t){
    if(view!=="sceneStudio"||!gLessonSceneRun||typeof gSceneItInfo!=="function")return null;
    var r=gLessonSceneRun,roles=["cue","repairIt","nextIt","closingIt","turn1","turn2"];
    for(var i=0;i<roles.length;i++){
      var m=gSceneItInfo(r,roles[i],t);if(m)return {run:r,record:m};
    }
    return null;
  }
  function available(t){return audioStatus(t,gAudioUrl)||!!sceneSlice(t);}
  function stopNarration(){
    var r=gLessonSceneRun;
    if(r&&r.narrationPlaying){
      gSceneNarrationStop();r.narrationPlaying=false;r.introLocked=false;
      var controls=app.querySelector('.g-sc-narration');
      if(controls){
        controls.querySelectorAll('span[role=status]').forEach(function(n){n.remove();});
        var old=controls.querySelector('[data-gsc=skipIntro]');
        if(old){old.dataset.gsc='intro';old.dataset.action='scene-narration-toggle';old.textContent='▷ Вступление на русском';}
      }
    }
  }
  function play(t,status){
    stopNarration();gAudioStop();
    if(audioStatus(t,gAudioUrl)){if(status)status.textContent="";gPlayCoursePhrase(t,false,true);return true;}
    var slice=sceneSlice(t);
    if(slice&&gSceneItPlay(slice.run,slice.record,t,true)){if(status)status.textContent="";return true;}
    if(status)status.textContent="Записи этого слова пока нет.";return false;
  }
  function playTile(t){
    if(available(t))return play(t);
    // For an optional scaffold of several words, never pretend a single
    // word recording is a recording of the whole chunk.
    var parts=tokenize(t).filter(function(x){return x.word;}).map(function(x){return x.text;});
    if(parts.length>1&&parts.every(function(part){return audioStatus(part,gAudioUrl);})){
      stopNarration();gAudioStop();gItalianPlay(parts[0],false,true,parts.slice(1),true);return true;
    }
    return play(t);
  }
  function audioButton(t){
    var b=btn('g-sv-audio','▷',function(){play(t);});
    b.setAttribute('aria-label','Послушать: '+t);b.title=available(t)?'Послушать':'Запись пока недоступна';
    if(!available(t)){b.disabled=true;b.textContent='—';b.setAttribute('aria-label','Запись пока недоступна: '+t);}
    return b;
  }
  function decorateLists(){
    app.querySelectorAll('.g-sv-list li').forEach(function(li){
      if(li.querySelector('.g-sv-audio'))return;
      var term=li.querySelector('b[lang=it]');if(!term)return;
      var t=term.textContent,wrap=el('span','g-sv-term');
      term.before(wrap);wrap.append(term,audioButton(t));
    });
    app.querySelectorAll('.g-sv-list').forEach(function(list){
      if(!list.querySelector('.g-sv-audio:disabled')||list.dataset.gsvAudioNote)return;
      list.dataset.gsvAudioNote='1';
      list.after(el('small','mut g-sv-record-note','Произношение: ▷ — запись готова, — — ещё нет.'));
    });
  }
  function wordPanel(sentence,r){
    var panel=el('div','g-sv-popover');panel.hidden=true;panel.setAttribute('role','status');panel.setAttribute('aria-live','polite');
    var buttons=[],wordIndex=0,fragment=document.createDocumentFragment(),rows=rowsOf(r);
    var isTrain=r.id===9501&&r.indices&&r.indices[r.index]===0;
    tokenize(sentence).forEach(function(t){
      if(!t.word){fragment.appendChild(document.createTextNode(t.text));return;}
      var i=wordIndex++,b=btn('g-sv-word',t.text,function(){
        app.querySelectorAll('.g-sv-popover').forEach(function(x){x.hidden=true;});
        app.querySelectorAll('.g-sv-word').forEach(function(x){x.setAttribute('aria-pressed','false');});
        b.setAttribute('aria-pressed','true');
        var result=lookup(sentence,i,rows,isTrain,window.ITALIANO_SCENE_GLOSS_V1);panel.replaceChildren();
        var title=el('b',null,t.text);title.lang='it';
        var heading=el('div','g-sv-pop-title');heading.append(title,audioButton(t.text));
        var close=btn('g-sv-dismiss','Закрыть',function(){panel.hidden=true;buttons.forEach(function(x){x.setAttribute('aria-pressed','false');});b.focus();});heading.append(close);
        panel.append(heading,el('div',null,(result.kind==='word'?'Значение из словаря курса: ':result.kind==='supplement'?'Словарная подсказка (учитывай фразу): ':'')+result.gloss));
        // Tapping a word is lexical help, not a shortcut to the full cue translation.
        // Keep useful shorter expressions; the existing "Показать перевод" remains explicit.
        var sentenceLength=words(sentence).length;
        result.phrases.filter(function(p){return words(p.it).length<sentenceLength;}).slice(0,3).forEach(function(p){var row=el('p','g-sv-expression');var it=el('b',null,p.it);it.lang='it';row.append(it,document.createTextNode(' — '+p.ru));panel.append(row);});
        var status=el('small','mut');panel.append(status);panel.hidden=false;play(t.text,status);
        // Same assistance semantics as an existing translation or scene-word hint.
        if(r.checked===null){r.assisted=true;r.cardIndependent=false;}
      });
      b.lang='it';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',t.text+': перевод и произношение');
      buttons.push(b);fragment.appendChild(b);
    });
    return {fragment:fragment,panel:panel};
  }
  function decorateScene(){
    if(view!=='sceneStudio'||!gLessonSceneRun)return;
    var r=gLessonSceneRun;
    app.querySelectorAll('.g-sc-bubble p[lang="it"] b,.g-sc-resolution p[lang="it"] b,.g-sc-verdict b[lang="it"],.g-sc-context p span[lang="it"]').forEach(function(node){
      if(node.dataset.gsvWords)return;
      var text=node.textContent;if(!text.trim())return;
      node.dataset.gsvWords='1';var p=wordPanel(text,r);node.replaceChildren(p.fragment);
      // The tooltip is block-level outside a paragraph, not a nested <p>.
      var parent=node.closest('p')||node;parent.after(p.panel);
    });
    decorateLists();
    var gate=app.querySelector('.g-sc-picker [data-gsv="begin"]');
    if(gate&&!app.querySelector('[data-gsv-studydeck]')){
      var deck=makeDeck(rowsOf(r).filter(function(row){return row.it&&row.ru;}),'Карточки этой сцены');
      if(deck)gate.before(deck);
    }
    var bank=app.querySelector('.g-sc-bank');
    if(bank&&r.mode==='tiles'&&!app.querySelector('[data-gsv-bank-status]')){
      var note=el('small','mut g-sv-bank-status','Нажми слово: прозвучит запись курса, если она уже готова.');
      note.dataset.gsvBankStatus='1';note.setAttribute('aria-live','polite');bank.after(note);
    }
  }
  function makeDeck(rows,title){
    rows=unique(rows);if(!rows.length)return null;
    var box=el('section','glass-sm g-sv-studydeck');box.dataset.gsvStudydeck='1';
    var head=el('h3',null,title);box.append(head);
    var desc=el('p','mut',rows.length+' слов и выражений · дополнительная практика, без изменения прогресса');box.append(desc);
    var open=btn('g-sc-help','Открыть карточки',function(){opened=!opened;if(!opened)gAudioStop();mount();});box.append(open);
    var holder=el('div','g-sv-deck-body');box.append(holder);
    var i=0,flipped=false,opened=false;
    function mount(){
      holder.hidden=!opened;open.setAttribute('aria-expanded',String(opened));open.textContent=opened?'Закрыть карточки':'Открыть карточки';
      holder.replaceChildren();if(!opened)return;
      var card=el('div','g-sv-deck-card'),w=rows[i],term=el('b',null,w.it);term.lang='it';
      card.append(el('small','mut','Карточка '+(i+1)+' / '+rows.length),term,audioButton(w.it));
      if(flipped)card.append(el('p',null,w.ru));
      var flip=btn('g-sc-help',flipped?'Скрыть перевод':'Показать перевод',function(){flipped=!flipped;mount();holder.querySelector('[data-gsv-flip]').focus();});flip.dataset.gsvFlip='1';card.append(flip);holder.append(card);
      var nav=el('div','g-sv-deck-nav'),prev=btn('g-sc-help','← Назад',function(){change(-1);}),next=btn('g-sc-help','Дальше →',function(){change(1);});
      prev.disabled=i===0;next.disabled=i===rows.length-1;nav.append(prev,next);holder.append(nav);
    }
    function change(step){gAudioStop();i=Math.max(0,Math.min(rows.length-1,i+step));flipped=false;mount();holder.querySelector('[data-gsv-flip]').focus();}
    mount();return box;
  }
  function decorateLesson(){
    if(view!=='lesson')return;
    var lesson=L(),host=app.querySelector('.g-lesson-study');
    if(!lesson||!host||host.querySelector('[data-gsv-studydeck]'))return;
    var all=gSceneBook(lesson.id);if(!Array.isArray(all))return;
    var rows=lessonCache.get(lesson.id);
    if(!rows){rows=[];
    all.forEach(function(sc,i){
      var p=gScenePlan(lesson.id,i,sc);
      if(!p.full)return;
      var v=window.gScenePreparedVocabulary(p.model,p.dialogue,lesson.id);
      if(!v.missing.length)rows.push.apply(rows,v.fresh);
    });
    rows=unique(rows);lessonCache.set(lesson.id,rows);}
    var deck=makeDeck(rows,'Карточки слов сцен');
    if(deck)host.append(deck);
  }
  var priorPaint=gScenePaint;
  gScenePaint=function(){var answer=priorPaint.apply(this,arguments);safeDecorate(decorateScene);return answer;};
  var priorVocabulary=window.gSceneVocabularyPaint;
  if(typeof priorVocabulary==='function')window.gSceneVocabularyPaint=function(){var value=priorVocabulary.apply(this,arguments);if(value)safeDecorate(decorateScene);return value;};
  var priorRender=render;
  render=function(){var value=priorRender.apply(this,arguments);safeDecorate(decorateLesson);safeDecorate(decorateLists);return value;};
  app.addEventListener('toggle',function(){queueMicrotask(function(){safeDecorate(decorateLists);});},true);
  // Capture before the existing click handler mutates the selected tile and
  // re-renders. No preventDefault/stopPropagation: drag and answer logic stay intact.
  app.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-gsc^="add:"]');
    if(!b||b.disabled||view!=='sceneStudio')return;
    var r=gLessonSceneRun,n=Number(b.dataset.gsc.slice(4));
    if(!r||r.checked!==null||r.introLocked||r.mode!=='tiles'||!Number.isInteger(n)||!r.bank[n]||r.picked.includes(n))return;
    var term=r.bank[n].w,ok=playTile(term);
    if(!ok)queueMicrotask(function(){if(gLessonSceneRun===r&&view==='sceneStudio'){var s=app.querySelector('[data-gsv-bank-status]');if(s)s.textContent='Записи «'+term+'» пока нет.';}});
  },true);
}
return {key:key,tokenize:tokenize,unique:unique,lookup:lookup,audioStatus:audioStatus,install:install};
});
