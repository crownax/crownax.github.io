/* Italiano: presentation only. Ephemeral run records; never persist or change learning state. */
(function(w){
  "use strict";
  var runs=new WeakMap(), seen=new WeakSet();
  var NS="http://www.w3.org/2000/svg";
  function safe(f){try{f()}catch(e){/* Decoration must fail open. */}}
  function node(tag,cls,content){var el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el}
  function svg(tag,attrs){var el=document.createElementNS(NS,tag);Object.keys(attrs).forEach(function(k){el.setAttribute(k,attrs[k])});return el}
  function sticker(name,cls){var el=svg("svg",{"class":cls||"grv-icon",viewBox:name==="fire"?"0 0 30 36":"0 0 24 24","aria-hidden":"true","focusable":"false"});el.appendChild(svg("use",{href:"#ita-icon-"+name}));return el}
  function micio(){var el=svg("svg",{viewBox:"0 0 64 48","class":"grv-micio","aria-hidden":"true",focusable:"false"});
    // Identical to the application's existing Micio mascot, not reference art.
    el.appendChild(svg("path",{d:"M12 22 L10 5 25 14 Q32 11 39 14 L54 5 52 22 Q65 44 32 46 Q0 44 12 22Z",fill:"#B4C3AC",stroke:"#516D5C","stroke-width":"2"}));
    el.appendChild(svg("path",{d:"M19 28 Q24 22 29 28 M35 28 Q40 22 45 28 M28 35 Q32 39 36 35",fill:"none",stroke:"#293D34","stroke-width":"2","stroke-linecap":"round"}));return el}
  function integer(v){return Number.isSafeInteger(v)&&v>=0}
  function reduced(){return document.hidden||!w.matchMedia||w.matchMedia("(prefers-reduced-motion: reduce)").matches}
  function capture(run,before,after,oldBest,newBest,dayWasDone,week,micioOff){
    safe(function(){
      if(!run||typeof run!=="object"||run.retry||runs.has(run)||!integer(before)||!integer(after)||!integer(newBest)||!Array.isArray(week)||week.length!==7)return;
      if(dayWasDone || after<=before || after<1) return;
      var days=week.map(function(d){return {label:String(d.label),date:String(d.date),today:d.today===true,done:d.done===true}});
      if(days.filter(function(d){return d.today&&d.done}).length!==1)return;
      runs.set(run,{before:before,after:after,best:integer(oldBest)&&oldBest>0&&newBest>oldBest&&newBest===after,days:days,micioOff:!!micioOff});
    })
  }
  function count(el,from,to,format,animate){
    el.textContent=format(to);
    if(!animate||from===to||!w.requestAnimationFrame)return function(){};
    var frame=0,t0=null;function finish(){w.cancelAnimationFrame(frame);el.textContent=format(to)}
    function update(t){if(!el.isConnected||document.hidden){finish();return}if(t0===null)t0=t;var f=Math.min(1,(t-t0)/640);el.textContent=format(Math.round(from+(to-from)*(1-Math.pow(1-f,3))));if(f<1)frame=w.requestAnimationFrame(update);else finish()}
    frame=w.requestAnimationFrame(update);return finish
  }
  function plural(n){var a=n%10,b=n%100;return a===1&&b!==11?"день":a>=2&&a<=4&&(b<12||b>14)?"дня":"дней"}
  function streakPanel(info,animate,stops){
    var box=node("aside","grv-streak");box.setAttribute("aria-label","Серия: "+info.after+" "+plural(info.after)+". Сегодня выполнено.");
    var row=node("div","grv-streak-row"),flame=sticker("fire","grv-flame"),content=node("div","grv-streak-copy"),num=node("strong","grv-count"),subtitle=node("span","grv-streak-sub",info.after%30===0?"Отличная веха!":info.best?"Новый рекорд серии":"Серия продлена");num.setAttribute("aria-hidden","true");stops.push(count(num,info.before,info.after,function(v){return v+" "+plural(v)},animate));
    row.appendChild(flame);content.append(num,subtitle);row.appendChild(content);box.appendChild(row);
    var cal=node("div","grv-week");cal.setAttribute("role","list");
    info.days.forEach(function(d){
      var day=node("div","grv-day"+(d.done?" is-done":"")+(d.today?" is-today":""));day.setAttribute("role","listitem");day.setAttribute("aria-label",d.label+" "+d.date+": "+(d.done?"выполнено":"не отмечено")+(d.today?", сегодня":""));
      var label=node("span","",d.label),mark=node("span","grv-day-mark");mark.setAttribute("aria-hidden","true");if(d.done)mark.appendChild(sticker("check"));else mark.textContent="·";day.append(label,mark);cal.appendChild(day)
    });box.appendChild(cal);return box
  }
  function hero(perfect,micioOff,animate){
    var el=node("div","grv-hero");el.setAttribute("aria-hidden","true");
    if(!micioOff)el.appendChild(micio());else el.appendChild(sticker("check","grv-flame"));
    if(perfect)el.appendChild(sticker("star","grv-star"));
    if(animate){var pieces=node("div","grv-confetti");for(var i=0;i<8;i++){var p=node("i","grv-piece");p.style.setProperty("--x",((i%2?-1:1)*(17+i*7))+"px");p.style.setProperty("--y",(-12-i*5)+"px");p.style.setProperty("--turn",(i%2?70:-65)+"deg");p.style.setProperty("--tone",["#D5A675","#C77C71","#86A995","#F2D5AF"][i%4]);pieces.appendChild(p)}el.appendChild(pieces)}
    return el
  }
  function scoreRing(percent,pct,animate,stops){
    percent.setAttribute("aria-label",pct+" процентов");var ring=svg("svg",{class:"grv-ring",viewBox:"0 0 120 120","aria-hidden":"true",focusable:"false"});
    ring.appendChild(svg("circle",{cx:"60",cy:"60",r:"52",class:"grv-ring-track"}));
    var arc=svg("circle",{cx:"60",cy:"60",r:"52",class:"grv-ring-value",pathLength:"100"});
    arc.style.setProperty("--grv-offset",String(100-pct));ring.appendChild(arc);
    var text=node("span","grv-ring-text");text.setAttribute("aria-hidden","true");percent.replaceChildren(ring,text);stops.push(count(text,0,pct,function(v){return v+"%"},animate));
    if(pct===100){var star=sticker("star","grv-score-star");percent.appendChild(star)}
  }
  function decorate(root,run,opts){
    safe(function(){
      if(!root||!run||typeof run!=="object")return;
      var section=root.querySelector(".g-result, .g-sc-end");if(!section||section.dataset.grvReady)return;
      var fresh=!seen.has(run);seen.add(run);section.dataset.grvReady="1";
      var animate=fresh&&!reduced(),info=runs.get(run),stops=[],pct=null,percent=section.querySelector(".g-result-percent");
      if(percent){var m=String(percent.textContent).trim().match(/^(\d{1,3})%$/);if(m&&Number(m[1])<=100)pct=Number(m[1]);}
      section.classList.add("grv-result");if(animate)section.classList.add("grv-live");
      var title=section.querySelector("h1");if(title){title.after(hero(pct===100,opts&&opts.micioOff,animate&&(!run.retry&&pct!==0)));}
      if(percent&&pct!==null)scoreRing(percent,pct,animate,stops);
      if(info){var panel=streakPanel(info,animate,stops),anchor=percent||section.querySelector(".grv-hero");if(anchor)anchor.after(panel)}
      if(animate){
        var skip=node("button","grv-skip","Пропустить анимацию");skip.type="button";var end=function(){section.classList.remove("grv-live");stops.forEach(function(s){s()});skip.remove()};skip.addEventListener("click",end,{once:true});section.appendChild(skip);w.setTimeout(end,950)
      }
    })
  }
  w.gItalianoRewards=Object.freeze({capture:capture,decorate:decorate});
})(window);
