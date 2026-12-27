/* Practice is a projection. Never rewrite a learner's lessons, media keys or SRS. */
const ItalianoSteps = (function(){
  "use strict";
  const extra={
    9101:[["Io o tu?","Я или ты?"],["Io e te.","Я и ты."],["Lui o lei?","Он или она?"],["Noi o voi?","Мы или вы?"]],
    9102:[["Sì, per favore.","Да, пожалуйста."],["Scusa, grazie!","Извини, спасибо!"]],
    9103:[["Ciao, grazie!","Привет, спасибо!"],["Grazie, arrivederci!","Спасибо, до свидания!"]],
    9104:[["Uno, due, tre.","Один, два, три."],["Due, per favore.","Два, пожалуйста."],["Tre o quattro?","Три или четыре?"]],
    9105:[["Undici o dodici?","Одиннадцать или двенадцать?"],["Venti, grazie.","Двадцать, спасибо."]],
    1:[["Pizza o gelato?","Пицца или мороженое?"],["Spaghetti o gnocchi?","Спагетти или ньокки?"],["Pizza, per favore.","Пиццу, пожалуйста."]],
    9106:[["Lui è qui.","Он здесь."],["Loro sono qui.","Они здесь."]],
    3:[["Mi chiamo Anna.","Меня зовут Анна."],["Piacere, sono Marco.","Приятно познакомиться, я Марко."]],
    2:[["Buonasera, come sta?","Добрый вечер, как вы?"],["Bene, e tu?","Хорошо, а ты?"]],
    4:[["Quanto costa?","Сколько стоит?"],["Costa due euro.","Стоит два евро."]],
    9204:[["Io ho una penna.","У меня есть ручка."],["Voi avete un libro?","У вас есть книга?"]],
    9201:[["Un libro nuovo.","Новая книга."],["Una penna nuova.","Новая ручка."]],
    9202:[["Parli italiano?","Ты говоришь по-итальянски?"],["Non parlo russo.","Я не говорю по-русски."]],
    9203:[["Oggi studio.","Сегодня я учусь."],["Studiamo a casa.","Мы занимаемся дома."]]
  };
  const notes={
    9101:"O значит «или». В паре io e te («я и ты») после e употребляют te.",
    9102:"Grazie — «спасибо». Per favore добавляют к просьбе, prego говорят в ответ на благодарность.",
    9103:"Ciao подходит для друзей. Buongiorno — дневное приветствие, arrivederci — прощание.",
    9104:"После числа можно опустить предмет, если собеседник его видит. Due, per favore — «Два, пожалуйста».",
    9105:"В примерах на сложение e значит «плюс». Сравни dodici (12) и venti (20).",
    1:"Сравни мягкое ge в gelato и твёрдое ghe в spaghetti. В gnocchi сочетание gn звучит как мягкое «нь».",
    9106:"Qui — «здесь». В sono qui подлежащее можно опустить. Sono подходит и для io, и для loro. Вопрос передаёт интонация.",
    3:"Mi chiamo — «меня зовут». Для знакомства можно сказать и просто sono + имя.",
    2:"Come stai? — вопрос на «ты», Come sta? — на «Вы». Bene значит «хорошо».",
    4:"Quanto costa? — «Сколько стоит?» После суммы euro не меняется. Questo — «это».",
    9204:"Ho, hai, ha, abbiamo, avete, hanno — формы avere. Un и una ставят перед одним предметом. Libro → libri во множественном числе.",
    9201:"Род определяет итальянское слово. Un libro nuovo, но una penna nuova. Прилагательное меняет окончание.",
    9202:"Parlo — «я говорю», parli — «ты говоришь». Для отрицания поставь non перед глаголом.",
    9203:"Studio — «я учусь», studiamo — «мы учимся». Oggi — «сегодня», a casa — «дома».",
    9501:"Per + город указывает направление. Da quale binario? — «С какого пути?» Dal — сочетание da и il. Alle вводит время отправления.",
    9001:"В palla задержи звук l. В papà ударение на последнем слоге. Ho sete целиком значит «я хочу пить».",
    9002:"Chi в chiesa звучит как «ки», sce в scelgo — как «ше». Scelgo значит «я выбираю».",
    9003:"Uno ставят перед z. Перед гласной una сокращается до un’ в словах женского рода.",
    9004:"Во множественном числе меняется и признак. Borsa rossa → borse rosse.",
    9005:"Non ставят перед глаголом. Ascolto — «я слушаю», non ascolto — «я не слушаю».",
    9006:"С несколькими предметами используй sono. Aperte согласуется с finestre. Di + город показывает происхождение.",
    9007:"Avere fretta значит «спешить». Hai fretta? — «Ты спешишь?»",
    5:"Che giorno è? — вопрос о дне. Che ore sono? — вопрос о времени.",
    6:"С одним близким родственником обычно говорят mio fratello без артикля. С amica нужен артикль — la mia amica.",
    7:"Vorrei — готовая вежливая просьба «мне бы». Можно также назвать предмет и добавить per favore.",
    9205:"Fare меняет основу. Faccio colazione — «я завтракаю», facciamo una domanda — «мы задаём вопрос».",
    9206:"Сравни capisco («я понимаю») и capisci («ты понимаешь»). Перед capisco для отрицания поставь non.",
    9207:"Sapere перед глаголом значит «уметь». Меняется только первый глагол — so leggere, sai leggere.",
    9208:"Mi piace ставим перед одним предметом или действием. Для нескольких предметов нужна форма mi piacciono.",
    9209:"Предлог сливается с артиклем. A + il → al, a + la → alla, in + il → nel.",
    9210:"Devo, devi, dobbiamo показывают, кому надо что-то сделать. Второй глагол оставь в начальной форме.",
    9211:"В просьбе к другу скажи parla, leggi или aspetta. Per favore делает просьбу вежливее.",
    9212:"Mi относится к io, ci — к noi. Сравни mi preparo и ci prepariamo.",
    9213:"C’è — «есть» для одного предмета. Ci sono подходит для нескольких предметов.",
    9:"В вопросе cosa prendi? глагол prendi показывает обращение на «ты». Da bere — «из напитков».",
    10:"Posso — «я могу», devo — «мне нужно». В non lo so слово lo значит «это».",
    11:"Sempre значит «всегда». Для «никогда» поставь non перед глаголом, а mai после.",
    12:"Preferisco il tè al caffè — сравнение двух напитков. Первым идёт то, что нравится больше.",
    13:"Posso pagare? — «Можно заплатить?» Con la carta значит «картой».",
    14:"В ресторане можно начать просьбу с названия предмета. Per due — «на двоих».",
    8:"Sul = su + il («на»), nella = in + la («в»). Артикль зависит от существительного."
  };
  const split=s=>gSentenceTokens(s).map(gSentenceKey);
  function known(l){
    const words=new Set();
    for(const lesson of D.lessons){
      for(const w of lesson.words||[]){
        if(lesson===l || Number(w.lv)>0)split(w.it).forEach(t=>words.add(t));
      }
      if(lesson===l)break;
    }
    return words;
  }
  function gaps(s,v){return [...new Set(split(s).filter(k=>!v.has(k)))];}
  function phrases(l){
    const v=known(l),seen=new Set(),out=[];
    const prior=id=>!!(D.completed||{})[id]&&D.lessons.some(x=>x.id===id);
    function include(x){
      if(!x||!x.it||!x.ru||seen.has(gAudioKey(x.it)))return;
      seen.add(gAudioKey(x.it));out.push(x);
    }
    for(const [it,ru] of extra[l.id]||[])include({it,ru});
    for(const x of l.sents||[]){
      if(!x||!x.it)continue;
      const k=gAudioKey(x.it);
      // Old examples remain available in the reference list and editor.
      if(l.id===9104&&/^(due gelati|costa cinque|sono sette)/.test(k))continue;
      if(l.id===9105&&/^(costa diciassette|sono diciotto)/.test(k))continue;
      if(l.id===1&&/^(la pizza è|mangio gelato|la mia famiglia)/.test(k))continue;
      if(l.id===3&&(/^(sono di russia|abito a helsinki)/.test(k)||(/^parlo un/.test(k)&&!prior(9202))))continue;
      if(l.id===4&&/\banni\b/.test(k)&&!prior(9204))continue;
      if(l.id===9106&&k==="siete qui anche voi?"&&!prior(9106))continue;
      include(x);
    }
    if(l.id===4&&prior(9104))include({it:"Costa cinque euro.",ru:"Это стоит пять евро."});
    if(l.id===9204&&prior(4)){
      include({it:"Ho venti anni.",ru:"Мне двадцать лет."});
      include({it:"Quanti anni hai?",ru:"Сколько тебе лет?"});
    }
    if(l.id===7&&prior(1))include({it:"Due gelati, per favore.",ru:"Два мороженых, пожалуйста."});
    const cost=x=>gaps(x.it,v).length*4+split(x.it).length;
    return out.sort((a,b)=>cost(a)-cost(b));
  }
  // Persist only successful assemblies, scoped to this Telegram account.
  const key=(id,x)=>JSON.stringify([id,x.it,x.ru]);
  let account,done;
  function history(){
    const scope=gInsightsStorageKey();
    if(!done||account!==scope){
      account=scope;done=new Set();
      try{
        const saved=scope&&JSON.parse(localStorage.getItem("it-steps-v1:"+scope));
        if(Array.isArray(saved))done=new Set(saved.filter(x=>typeof x==="string").slice(-500));
      }catch(e){}
    }
    return done;
  }
  function passed(id,x){return history().has(key(id,x));}
  function reviewed(x){return D.lessons.some(l=>passed(l.id,x));}
  function mark(id,x){
    const h=history(),k=key(id,x);h.delete(k);h.add(k);
    if(h.size>500)h.delete(h.values().next().value);
    try{if(account)localStorage.setItem("it-steps-v1:"+account,JSON.stringify([...h]));}catch(e){}
  }
  function note(l,x){
    if(/\banni\b/i.test(x.it))return "Возраст выражают через avere. Ho … anni — «мне … лет», hai — «тебе», ha — «ему или ей». Quanti anni hai? — «Сколько тебе лет?»";
    if(/due gelati/i.test(x.it))return "Одна порция — un gelato, две — due gelati. После числа артикль не нужен.";
    return notes[l.id]||"Послушай фразу целиком. Повтори вслух и обрати внимание на порядок слов.";
  }
  function glossary(l,x,missing){
    const study=window.gItalianoSceneStudy;
    if(!study||!missing.size)return "";
    const rows=[],used=new Set();
    const gloss={o:"или",e:"и",te:"тебя, тебе или ты в сочетании io e te",qui:"здесь",anche:"тоже",questo:"это",anni:"годы, лет",bene:"хорошо",libri:"книги",un:"неопределённый артикль",una:"неопределённый артикль"};
    study.tokenize(x.it).filter(t=>t.word).forEach(({text},i)=>{
      const k=gSentenceKey(text);
      if(!missing.has(k)||used.has(k))return;
      used.add(k);
      const entry=study.lookup(x.it,i,l.words,l.id===9501,window.ITALIANO_SCENE_GLOSS_V1);
      const ru=Object.hasOwn(gloss,k)?gloss[k]:["word","context","supplement"].includes(entry.kind)?entry.gloss:null;
      if(ru)rows.push('<div><b lang="it">'+esc(text)+'</b> — '+esc(ru)+'</div>');
    });
    return rows.length?'<div class="it-gloss">'+rows.join("")+'</div>':"";
  }
  function preview(c){
    const l=L();
    if(!l||l.id!==P.lessonId||P.retry||P.t!=="sent"||P.res!==null||c.started||passed(l.id,c.w))return false;
    const missing=new Set(gaps(c.w.it,known(l)));
    const line=c.w.it.split(/(\s+)/).map(t=>missing.has(split(t)[0])?'<mark>'+esc(t)+'</mark>':esc(t)).join("");
    app.innerHTML='<button class="l" onclick="go(\'lesson\')">← К уроку</button><section class="glass it-preview">'+
      '<div class="g-course-path-kicker">РАЗБОР · '+(P.i+1)+' / '+P.n+'</div><h1 lang="it">'+line+'</h1><p>'+esc(c.w.ru)+'</p>'+
      '<div class="row"><button onclick="ItalianoSteps.listen(false)">▷ Слушать</button><button onclick="ItalianoSteps.listen(true)">Медленнее</button></div>'+
      (missing.size?'<small class="mut">Выделены слова и формы для разбора</small>':'')+
      glossary(l,c.w,missing)+
      '<div class="glass-sm">'+esc(note(l,c.w))+'</div><button class="p" onclick="ItalianoSteps.begin()">Собрать по памяти</button></section>';
    return true;
  }
  function listen(slow){gPlayCoursePhrase(P.q[P.i].w.it,slow,true);}
  function begin(){gAudioStop();P.q[P.i].started=true;render();}
  function rank(id,plans){
    const l=D.lessons.find(x=>x.id===id);
    if(!l||plans.length<2)return plans;
    const v=known(l);
    return plans.map(row=>{
      const turns=row.plan.dialogue;
      const score=turns.reduce((n,t)=>n+gaps(t.answer,v).length*8+split(t.answer).length*2+gaps(t.cue,v).length,0);
      return {row,score};
    }).sort((a,b)=>a.score-b.score).map(x=>x.row);
  }
  function support(r){
    const t=gSceneTurn(r),l=L();
    if(!l||r.stage!==1||!t)return;
    const v=known(l);
    if(gaps(t.cue,v).length&&t.cueRu)r.cueTranslated=true;
    r.example=gaps(t.answer,v).length>0||split(t.answer).length>4;
    if(r.bank.length&&r.mode==="free")r.mode="tiles";
    if(r.example||r.cueTranslated){r.assisted=true;r.cardIndependent=false;}
  }
  return {phrases,mark,passed,reviewed,preview,begin,listen,rank,support,known,gaps};
})();
