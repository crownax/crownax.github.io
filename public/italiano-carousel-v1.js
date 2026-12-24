/* Italiano — original scene browse interaction. Presentation only. */
(function () {
  'use strict';
  var memory=new WeakMap(), serial=0;
  function make(tag,cl,txt){
    var el=document.createElement(tag); if(cl)el.className=cl;
    if(txt!==undefined)el.textContent=txt; return el;
  }
  function button(cl,txt,label){
    var el=make('button',cl,txt);el.type='button';
    if(label)el.setAttribute('aria-label',label);return el;
  }
  function independentVisual(source){
    var clone=source.cloneNode(true), map=new Map(), prefix='carousel-art-'+(++serial)+'-';
    clone.querySelectorAll('[id]').forEach(function(n){map.set(n.id,prefix+n.id);n.id=map.get(n.id);});
    clone.querySelectorAll('*').forEach(function(n){
      Array.from(n.attributes).forEach(function(a){
        var v=a.value.replace(/url\(#([^\)]+)\)/g,function(all,id){return map.has(id)?'url(#'+map.get(id)+')':all;});
        if(v.charAt(0)==='#'&&map.has(v.slice(1)))v='#'+map.get(v.slice(1));
        if(v!==a.value)n.setAttribute(a.name,v);
      });
    });
    clone.setAttribute('aria-hidden','true');
    return clone;
  }
  function mount(app,picker){
    var list=app.querySelector('.g-sc-picker-list');
    if(!list||list.previousElementSibling&&list.previousElementSibling.classList.contains('icv-scene'))return;
    var cards=Array.from(list.querySelectorAll('button.g-sc-pick-card[data-gsc]'));
    if(cards.length<2||!cards.every(function(c){return !!c.querySelector('.iv-thumb');}))return;
    var data=memory.get(picker);
    if(!data){data={key:cards[0].dataset.gsc,restore:false};memory.set(picker,data);}
    var index=cards.findIndex(function(c){return c.dataset.gsc===data.key;});
    if(index<0)index=0;
    var root=make('section','glass icv-scene');
    root.setAttribute('role','region');root.setAttribute('aria-label','Предпросмотр ситуаций');
    root.appendChild(make('div','icv-kicker','ВЫБЕРИ ИСТОРИЮ'));
    var stage=make('div','icv-stage');stage.tabIndex=0;
    stage.setAttribute('role','group');stage.setAttribute('aria-label','Листай истории влево и вправо');
    var imageBox=make('div','icv-art');stage.appendChild(imageBox);root.appendChild(stage);
    var head=make('div','icv-scene-head');
    var prev=button('icv-arrow','‹','Предыдущая история'),next=button('icv-arrow','›','Следующая история');
    var words=make('div','icv-copy');words.setAttribute('aria-live','polite');words.setAttribute('aria-atomic','true');
    head.append(prev,words,next);root.appendChild(head);
    var dots=make('div','icv-dots');dots.setAttribute('role','group');dots.setAttribute('aria-label','Номера ситуаций');
    root.appendChild(dots);
    var choose=button('icv-pick','');root.appendChild(choose);
    var hint=make('small','icv-hint','Листай карточку или выбери любую ситуацию в списке ниже.');
    root.appendChild(hint);
    list.before(root);
    var dotButtons=cards.map(function(c,i){
      var b=button('icv-dot','', 'История '+(i+1)+': '+c.querySelector('strong').textContent);
      var d=make('span','');d.setAttribute('aria-hidden','true');b.appendChild(d);
      b.addEventListener('click',function(){change(i);});dots.appendChild(b);return b;
    });
    function paint(dir,animate){
      var card=cards[index],title=card.querySelector('.g-sc-pick-name strong').textContent,sub=card.querySelector('.g-sc-pick-name small').textContent;
      var picked=card.getAttribute('aria-pressed')==='true';
      root.style.setProperty('--icv-from',(dir<0?-14:14)+'px');
      imageBox.replaceChildren(independentVisual(card.querySelector('.iv-thumb')));
      imageBox.classList.remove('icv-enter');
      words.replaceChildren(make('strong','',title),make('span','icv-description',sub));
      words.classList.remove('icv-enter');
      if(animate){void imageBox.offsetWidth;imageBox.classList.add('icv-enter');words.classList.add('icv-enter');}
      choose.textContent=picked?'✓ Снять выбор':'＋ Выбрать ситуацию';
      choose.setAttribute('aria-pressed',String(picked));
      choose.setAttribute('aria-label',(picked?'Снять выбор: ':'Выбрать: ')+title);
      prev.disabled=index===0;next.disabled=index===cards.length-1;
      dotButtons.forEach(function(b,i){if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
      data.key=card.dataset.gsc;
    }
    function change(nextIndex){
      var target=Math.max(0,Math.min(cards.length-1,nextIndex));
      if(target===index)return false;
      var dir=target>index?1:-1;index=target;paint(dir,true);return true;
    }
    prev.addEventListener('click',function(){if(change(index-1)&&prev.disabled)next.focus({preventScroll:true});});
    next.addEventListener('click',function(){if(change(index+1)&&next.disabled)prev.focus({preventScroll:true});});
    choose.addEventListener('click',function(){
      data.restore=true;
      try{cards[index].click();if(root.isConnected){var status=app.querySelector('.g-sc-count');if(status)hint.textContent=status.textContent;}}
      finally{data.restore=false;}
    });
    root.addEventListener('keydown',function(e){
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();var wasDot=dotButtons.indexOf(document.activeElement)>=0;
        if(change(index+(e.key==='ArrowRight'?1:-1))){
          if(wasDot)dotButtons[index].focus({preventScroll:true});
          else if(document.activeElement===prev&&prev.disabled)next.focus({preventScroll:true});
          else if(document.activeElement===next&&next.disabled)prev.focus({preventScroll:true});
        }
      }
    });
    var press=null;
    stage.addEventListener('pointerdown',function(e){
      if(e.isPrimary===false||e.button!==0||press)return;
      press={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null};
      try{stage.setPointerCapture(e.pointerId);}catch(ignore){}
    });
    stage.addEventListener('pointermove',function(e){
      if(!press||press.id!==e.pointerId)return;
      var dx=e.clientX-press.x,dy=e.clientY-press.y;
      if(!press.axis&&Math.hypot(dx,dy)>9)press.axis=Math.abs(dx)>Math.abs(dy)*1.25?'x':'y';
      if(press.axis==='x'){
        imageBox.style.setProperty('--icv-drag',Math.max(-18,Math.min(18,dx*.14))+'px');
        imageBox.classList.add('icv-drag');
      }
    });
    function clear(e,commit){
      if(!press||press.id!==e.pointerId)return;
      var dx=e.clientX-press.x,dy=e.clientY-press.y,was=press;press=null;
      imageBox.classList.remove('icv-drag');imageBox.style.removeProperty('--icv-drag');
      if(commit&&was.axis==='x'&&Math.abs(dx)>=46&&Math.abs(dx)>Math.abs(dy)*1.25)change(index+(dx<0?1:-1));
    }
    stage.addEventListener('pointerup',function(e){clear(e,true);});
    stage.addEventListener('pointercancel',function(e){clear(e,false);});
    stage.addEventListener('lostpointercapture',function(e){clear(e,false);});
    stage.addEventListener('dragstart',function(e){e.preventDefault();});
    paint(1,false);
    if(data.restore)choose.focus({preventScroll:true});
  }
  // Existing routes, choices, and canonical handlers remain in charge.
  window.ItalianoCarouselV1={mount:function(app,picker){
    try{mount(app,picker);}catch(error){
      // Fail open: keep the original picker usable, including all its native controls.
      var enhancement=app.querySelector('.icv-scene');if(enhancement)enhancement.remove();
      console.warn('Italiano scene preview unavailable:',error);
    }
  }};
})();
