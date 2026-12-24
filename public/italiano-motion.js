/* Pure presentation. All methods fail open: never gate learning or change state. */
(function(w){
  "use strict";
  var verdicts=new WeakMap(),results=new WeakSet(),progresses=new WeakMap();
  function object(x){return x!==null&&(typeof x==="object"||typeof x==="function");}
  function safe(f){try{f();}catch(e){/* Decorative only. */}}
  function reduced(){return typeof w.matchMedia!=="function"||w.matchMedia("(prefers-reduced-motion: reduce)").matches;}
  function mark(node,cls){if(node)node.classList.add(cls);}
  function verdict(root,run,key,ok){safe(function(){
    if(!root||!object(run)||typeof ok!=="boolean")return;
    var box=root.querySelector(".g-verdict-dock, .g-sc-verdict");if(!box)return;
    var keys=verdicts.get(run);if(!keys){keys=new Set();verdicts.set(run,keys);}
    if(keys.has(key))return;keys.add(key);
    mark(box,ok?"gm-verdict-ok":"gm-verdict-neutral");
  });}
  function progress(root,run){safe(function(){
    if(!root||!object(run))return;
    var bar=root.querySelector(".bar i");if(!bar)return;
    var raw=String(bar.style.width||"");
    if(!/^\d+(?:\.\d+)?%$/.test(raw))return;
    var pct=Math.min(100,Math.max(0,parseFloat(raw))),old=progresses.get(run);
    progresses.set(run,{bar:bar,pct:pct});
    // A rebuild replaces the bar; animate from the prior committed percentage.
    // In-place updates already have the original CSS transition.
    if(!old||old.bar===bar||pct<=old.pct||reduced()||typeof bar.animate!=="function")return;
    if(document.hidden)return;
    bar.animate([{width:old.pct+"%"},{width:pct+"%"}],{duration:270,easing:"cubic-bezier(.2,.75,.3,1)"});
  });}
  function recap(root,run){safe(function(){
    if(!root||!object(run))return;
    var section=root.querySelector(".g-result, .g-sc-end");if(!section)return;
    var percent=section.querySelector(".g-result-percent"),match=percent&&String(percent.textContent).trim().match(/^(\d{1,3})%$/);
    if(match){var n=Math.min(100,Math.max(0,Number(match[1])));
      percent.style.setProperty("--gm-score",String(n));mark(section,"gm-result-ready");
      if(n===100)mark(section,"gm-result-perfect");
    }
    if(results.has(run))return;
    results.add(run);mark(section,"gm-result-fresh");
  });}
  function micio(node){safe(function(){mark(node,"gm-micio-pop");});}
  w.gItalianoMotion=Object.freeze({verdict:verdict,progress:progress,recap:recap,micio:micio});
})(window);
