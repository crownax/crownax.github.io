/* Numeric answer surface: no course state or grading writes. */
(() => {
  "use strict";
  const numbers = new Map([
    ["zero",0],["uno",1],["due",2],["tre",3],["quattro",4],
    ["cinque",5],["sei",6],["sette",7],["otto",8],["nove",9],
    ["dieci",10],["undici",11],["dodici",12],["tredici",13],
    ["quattordici",14],["quindici",15],["sedici",16],["diciassette",17],
    ["diciotto",18],["diciannove",19],["venti",20],["ventuno",21],["ventotto",28],
    ["trenta",30],["quaranta",40],["cinquanta",50],["sessanta",60],["cento",100]
  ]);
  const allowed = new Set(numbers.values());
  const selection = new WeakMap();
  const live = new WeakMap();
  const numeric = s => typeof s === "string" && /^(0|[1-9][0-9]{0,2})$/.test(s) && allowed.has(Number(s));
  function options(run) {
    const q = run && run.q && run.q[run.i];
    if (!q || run.t !== "quiz" || run.hard || q.side !== "it" || q.w.isSent ||
        !numbers.has(q.w.it) || !numeric(q.w.ru) || numbers.get(q.w.it) !== Number(q.w.ru) ||
        !Array.isArray(run.opts) || run.opts.length < 2 || run.opts.length > 4 ||
        !run.opts.every(numeric) || !run.opts.includes(q.w.ru) ||
        new Set(run.opts).size !== run.opts.length) return null;
    return run.opts.map((v,i)=>({value:Number(v),index:i})).sort((a,b)=>a.value-b.value);
  }
  function model(run) {
    const rows = options(run);
    if (!rows) return null;
    const question = run.q[run.i];
    const fingerprint = run.opts.join(",");
    let state = selection.get(run);
    if (!state || state.question !== question || state.position !== run.i || state.fingerprint !== fingerprint) {
      state = {question,position:run.i,fingerprint,index:0,chosen:false};
      selection.set(run,state);
    }
    const result = run.res !== null;
    if (result) {
      const current = rows.findIndex(d=>String(d.value)===run.pick);
      if (current < 0) return null;
      state.index=current; state.chosen=true;
    }
    return {rows,state,result};
  }
  const position = (i,n) => (i/(n-1)*100).toFixed(4)+"%";
  function markup(run) {
    const m=model(run);
    if (!m) return null;
    const {rows,state,result}=m;
    const value=rows[state.index].value;
    const status=result ? (run.res ? " nr-correct" : " nr-incorrect") : "";
    const ticks=rows.map((d,i)=>'<span class="nr-tick" data-nr-tick="'+i+'" style="--nr-position:'+position(i,rows.length)+'">'+d.value+'</span>').join("");
    return '<section class="nr-number'+status+'" aria-label="Выберите число" data-nr-root="'+run.i+'">'+
      '<div class="nr-heading"><span class="nr-kicker">I NUMERI · ЧИСЛА</span><span class="nr-index">'+rows.length+' варианта</span></div>'+
      '<div class="nr-dial-border" style="--nr-turn:'+(state.index*18)+'deg"><div class="nr-dial-surface"><div class="nr-display"><span class="nr-digits" aria-hidden="true">'+(state.chosen?value:"—")+'</span></div><div class="nr-caption" aria-live="polite">'+(result?(run.res?"Верно!":"Выбрано"):state.chosen?"Выбрано":"Выбери число")+'</div></div></div>'+
      '<div class="nr-controls"><button type="button" class="nr-step" data-nr-step="-1" aria-label="Предыдущий вариант" '+(result?"disabled":"")+'>−</button>'+
      '<div class="nr-scale" role="slider" tabindex="'+(result?"-1":"0")+'" aria-label="Числовая шкала" aria-valuemin="'+rows[0].value+'" aria-valuemax="'+rows[rows.length-1].value+'" aria-valuenow="'+value+'" aria-valuetext="'+(state.chosen?value:"Не выбрано")+'" aria-disabled="'+result+'" style="--nr-fill:'+position(state.index,rows.length)+'">'+
      '<div class="nr-track"><div class="nr-track-fill"></div><div class="nr-thumb"></div>'+ticks+'</div></div>'+
      '<button type="button" class="nr-step" data-nr-step="1" aria-label="Следующий вариант" '+(result?"disabled":"")+'>+</button></div>'+
      '<p class="nr-hint">'+(result?(run.res?"Ottimo!":"Правильный ответ: "+run.q[run.i].w.ru):"Проведи по шкале или используй + и −")+'</p>'+
      (result?"":'<button type="button" class="p nr-check" data-nr-check data-haptic="verdict" '+(state.chosen?"":"disabled")+'>Проверить</button>')+
      '</section>';
  }
  function current(root) {
    if (!root || !root.isConnected || typeof P==="undefined" || typeof view==="undefined" || view!=="game" ||
      !P || root.dataset.nrRoot!==String(P.i) || P.res!==null) return null;
    const m=model(P);
    return m && !m.result ? m:null;
  }
  function refresh(root,m,motion=true) {
    const {rows,state}=m, value=rows[state.index].value;
    const digit=root.querySelector(".nr-digits"), scale=root.querySelector(".nr-scale");
    const text=state.chosen?String(value):"—";
    if(digit.textContent!==text){
      digit.textContent=text;
      if(motion){digit.classList.remove("nr-roll"); void digit.offsetWidth; digit.classList.add("nr-roll");}
    }
    root.querySelector(".nr-caption").textContent=state.chosen?"Выбрано":"Выбери число";
    scale.style.setProperty("--nr-fill",position(state.index,rows.length));
    root.querySelector(".nr-dial-border").style.setProperty("--nr-turn",state.index*18+"deg");
    scale.setAttribute("aria-valuenow",value);
    scale.setAttribute("aria-valuetext",state.chosen?String(value):"Не выбрано");
    root.querySelector(".nr-check").disabled=!state.chosen;
  }
  function choose(root,m,i) {
    m.state.index=Math.max(0,Math.min(m.rows.length-1,i));
    m.state.chosen=true;
    refresh(root,m);
  }
  function fromPointer(scale,m,x) {
    const b=scale.querySelector(".nr-track").getBoundingClientRect();
    return Math.round((x-b.left)/(b.width||1)*(m.rows.length-1));
  }
  document.addEventListener("pointerdown",e=>{
    const scale=e.target.closest?.(".nr-scale,.nr-dial-border"),root=scale?.closest(".nr-number"),m=current(root);
    if(!m || !e.isPrimary || e.button!==0) return;
    live.set(scale,{id:e.pointerId,index:m.state.index,chosen:m.state.chosen,x:e.clientX});
    try{scale.setPointerCapture(e.pointerId)}catch(_){}
    if(scale.classList.contains("nr-scale"))choose(root,m,fromPointer(scale,m,e.clientX));
  });
  document.addEventListener("pointermove",e=>{
    const scale=e.target.closest?.(".nr-scale,.nr-dial-border"),root=scale?.closest(".nr-number"),m=current(root),drag=scale&&live.get(scale);
    if(!m || drag?.id!==e.pointerId) return;
    if(scale.classList.contains("nr-scale"))choose(root,m,fromPointer(scale,m,e.clientX));
    else if(Math.abs(e.clientX-drag.x)>=8)choose(root,m,drag.index+Math.round((e.clientX-drag.x)/30));
  });
  document.addEventListener("pointerup",e=>{
    const scale=e.target.closest?.(".nr-scale,.nr-dial-border"),root=scale?.closest(".nr-number"),m=current(root),drag=scale&&live.get(scale);
    if(!m || drag?.id!==e.pointerId) return;
    if(scale.classList.contains("nr-scale"))choose(root,m,fromPointer(scale,m,e.clientX));
    else if(Math.abs(e.clientX-drag.x)>=8)choose(root,m,drag.index+Math.round((e.clientX-drag.x)/30));
    live.delete(scale);
  });
  function cancel(e) {
    const scale=e.target.closest?.(".nr-scale,.nr-dial-border"),root=scale?.closest(".nr-number"),m=current(root),drag=scale&&live.get(scale);
    if(!m || drag?.id!==e.pointerId) return;
    live.delete(scale);m.state.index=drag.index;m.state.chosen=drag.chosen;refresh(root,m,false);
  }
  document.addEventListener("pointercancel",cancel);
  document.addEventListener("lostpointercapture",cancel);
  document.addEventListener("keydown",e=>{
    const scale=e.target.closest?.(".nr-scale"),root=scale?.closest(".nr-number"),m=current(root);
    if(!m)return;
    const {index}=m.state;
    const next={ArrowLeft:index-1,ArrowDown:index-1,ArrowRight:index+1,ArrowUp:index+1,Home:0,End:m.rows.length-1,Enter:index," ":index}[e.key];
    if(next===undefined)return; e.preventDefault();choose(root,m,next);
  });
  document.addEventListener("click",e=>{
    const button=e.target.closest?.("[data-nr-step],[data-nr-check]"),root=button?.closest(".nr-number"),m=current(root);
    if(!m || button.disabled)return;
    if(button.hasAttribute("data-nr-step")){
      choose(root,m,m.state.chosen?m.state.index+Number(button.dataset.nrStep):m.state.index);
    }else if(m.state.chosen){
      // Original app grades original option by original index, exactly once.
      ansOpt(m.rows[m.state.index].index,e.detail===0);
    }
  });
  window.ItalianoNumberRuler=Object.freeze({markup:run=>{try{return markup(run)}catch(_){return null}},options});
})();
