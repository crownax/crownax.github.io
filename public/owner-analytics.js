/* Creator dashboard + optional aggregate telemetry. Personal learning stats stay separate. */
(function(){
  "use strict";
  var tg=window.Telegram&&window.Telegram.WebApp;
  var uid=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user&&tg.initDataUnsafe.user.id;
  if(!tg||!tg.initData||!Number.isSafeInteger(uid)||uid<=0)return;
  var key="italiano-aggregate-consent-v1:"+uid, observed=0, access=null, accessPending=null;
  var sequence=Promise.resolve(), revision=0, busy=false, note="", pendingOpen=false;
  function consent(){try{return localStorage.getItem(key)==="yes"}catch(e){return false}}
  function setConsent(value){try{localStorage.setItem(key,value?"yes":"no");return true}catch(e){return false}}
  function api(path,body){
    var headers={"X-Telegram-Init-Data":tg.initData};
    if(body)headers["Content-Type"]="application/json";
    var ac=typeof AbortController==="function"?new AbortController():null;
    var timer=ac?setTimeout(function(){ac.abort()},8000):0;
    return fetch("/api/analytics/"+path,{method:body?"POST":"GET",headers:headers,body:body?JSON.stringify(body):undefined,cache:"no-store",credentials:"same-origin",signal:ac?ac.signal:undefined})
      .then(function(r){if(!r.ok)throw Error();return r.json()}).finally(function(){if(timer)clearTimeout(timer)});
  }
  function queueEvent(type){
    var v=revision;
    var next=sequence.then(function(){
      if(type!=="erase"&&(!consent()||v!==revision))return false;
      return api("event",{event:type}).then(function(){return true});
    });
    sequence=next.catch(function(){});
    return next;
  }
  function recordOpen(force){
    if(!consent()||document.hidden||pendingOpen)return;
    var now=Date.now();
    if(!force&&observed&&now-observed<1800000&&now>=observed)return;
    pendingOpen=true;var v=revision;
    queueEvent("open").then(function(sent){if(sent&&revision===v)observed=now}).catch(function(){}).finally(function(){pendingOpen=false});
  }
  function erased(){
    if(!setConsent(false)){note="Настройку не удалось сохранить.";paint();return}
    revision++;observed=0;busy=true;note="Отключаю сбор…";paint();
    queueEvent("erase").then(function(){
      note="Сбор на этом устройстве выключен. Прежние данные удалены.";
      try{localStorage.removeItem(key+":pendingErase")}catch(e){}
    }).catch(function(){
      note="Сбор на этом устройстве выключен. Удаление пока не подтверждено; попробуй ещё раз.";
      try{localStorage.setItem(key+":pendingErase","1")}catch(e){}
    }).finally(function(){busy=false;paint()});
  }
  function enabled(){
    if(!setConsent(true)){note="Настройку не удалось сохранить.";paint();return}
    try{localStorage.removeItem(key+":pendingErase")}catch(e){}
    revision++;observed=0;note="Спасибо! Сбор включён.";paint();recordOpen(true);
  }
  var previousComplete=window.gComplete;
  if(typeof previousComplete==="function")window.gComplete=function(){
    var result=previousComplete.apply(this,arguments);
    if(consent()){recordOpen(false);queueEvent("complete").catch(function(){})}
    return result;
  };
  document.addEventListener("visibilitychange",function(){recordOpen(false)});
  window.addEventListener("pageshow",function(){recordOpen(false)});
  if(typeof tg.onEvent==="function")try{tg.onEvent("activated",function(){recordOpen(false)})}catch(e){}
  recordOpen(true);
  function node(tag,text){var n=document.createElement(tag);if(typeof text==="string")n.textContent=text;return n}
  function btn(label,action){
    var n=node("button",label);n.type="button";n.className="item";n.style.minHeight="44px";n.addEventListener("click",action);return n;
  }
  function box(title){
    var s=node("section");s.className="glass";s.style.cssText="padding:16px;margin:12px 0;overflow-wrap:anywhere";
    s.appendChild(node("h2",title));return s;
  }
  function nested(parent,text){var p=node("p",text);p.className="mut";parent.appendChild(p);return p}
  function validCount(value){return Number.isSafeInteger(value)&&value>=0?value:0}
  function getAccess(){
    if(!accessPending)accessPending=api("access").then(function(data){access=data;loadRepair();paint()}).catch(function(){accessPending=null});
  }
  // One fixed recovery for the verified owner. Keep its CloudStorage key separate:
  // do not rewrite lesson snapshots, grant XP, or invent training records.
  var repairKey="series-repair-20261220", repairUntil=Date.parse("2026-12-21T21:00:00Z");
  var repair=null, repairBusy=false, repairNote="";
  function acceptedRepair(raw){
    try{var r=JSON.parse(raw);return r&&r.repair==="series-20261220"&&r.days===6&&
      r.anchor==="2026-12-20"?r:null}
    catch(e){return null}
  }
  var originalStreak=window.gStreak;
  if(typeof originalStreak==="function")window.gStreak=function(){
    var natural=originalStreak.apply(this,arguments);
    if(!repair||!access||access.owner!==true)return natural;
    var a=window.D&&window.D.activityV2||{}, i=a[window.gDate()]?0:-1, added=0;
    while(added<10000){var day=window.gDate(i);if(day===repair.anchor)return Math.max(natural,repair.days+added);
      if(day<repair.anchor||!a[day])return natural;added++;i--;}
    return natural;
  };
  function loadRepair(){
    if(!access||access.owner!==true||!access.enabled||!tg.CloudStorage||typeof tg.CloudStorage.getItem!=="function")return;
    try{tg.CloudStorage.getItem(repairKey,function(err,raw){
      var stored=!err&&acceptedRepair(raw);
      if(!stored)return;
      repair=stored;
      if(window.view==="home")window.render();
    })}catch(e){}
  }
  function streakRepairCard(){
    var x=box("Восстановление личной серии");
    nested(x,"Одноразовое исправление серии за 20 декабря. Уроки, баллы и общая статистика не меняются.");
    var code=node("input");code.type="password";code.autocomplete="off";code.autocapitalize="off";
    code.spellcheck=false;code.maxLength=36;code.placeholder="Код восстановления";code.setAttribute("aria-label","Код восстановления");
    x.appendChild(code);
    var status=nested(x,repairNote);status.setAttribute("role","status");
    var action=btn("Восстановить серию",function(){
      if(repairBusy||!access.owner||!tg.CloudStorage||Date.now()>repairUntil)return;
      var entered=code.value.trim();
      if(!/^[A-Za-z0-9_-]{36}$/.test(entered)){status.textContent="Проверь код восстановления.";return;}
      repairBusy=true;action.disabled=true;
      var ac=new AbortController(),timer=setTimeout(function(){ac.abort()},8000);
      fetch("/api/analytics/repair-series-20261220",{
        method:"POST",headers:{"X-Telegram-Init-Data":tg.initData,"X-Italiano-Repair-Code":entered},
        cache:"no-store",credentials:"same-origin",signal:ac.signal
      }).then(function(res){if(!res.ok)throw Error();return res.json()}).then(function(data){
        if(data.repair!=="series-20261220"||data.days!==6||data.through!=="2026-12-20")throw Error();
        return new Promise(function(resolve,reject){
          var cs=tg.CloudStorage,deadline=setTimeout(function(){reject(Error())},8000);
          var done=function(ok){clearTimeout(deadline);if(ok)resolve();else reject(Error());};
          cs.getItem(repairKey,function(err,raw){
            if(err){done(false);return;}
            var stored=acceptedRepair(raw);
            if(stored){repair=stored;done(true);return;}
            var val=JSON.stringify({repair:data.repair,days:data.days,anchor:data.through});
            cs.setItem(repairKey,val,function(err,ok){
              if(err||!ok){done(false);return;}
              cs.getItem(repairKey,function(err,check){
                var verified=!err&&acceptedRepair(check);
                if(!verified){done(false);return;}
                repair=verified;done(true);
              });
            });
          });
        });
      }).then(function(){
        code.value="";repairNote="Серия восстановлена и сохранена в Telegram.";status.textContent=repairNote;
      }).catch(function(){
        repairNote="Серию не удалось восстановить. Проверь код и повтори.";status.textContent=repairNote;
      }).finally(function(){clearTimeout(timer);repairBusy=false;action.disabled=false;});
    });
    action.disabled=repairBusy;x.appendChild(action);return x;
  }
  function paint(){
    if(window.view!=="profile")return;
    if(!access){getAccess();return}
    if(!access.enabled)return;
    var app=document.getElementById("app");if(!app)return;
    var old=document.getElementById("g-owner-analytics-profile");if(old)old.remove();
    var s=node("div");s.id="g-owner-analytics-profile";
    if(access.owner){s.appendChild(btn("Аналитика приложения",function(){window.go("ownerAnalytics")}));
      if(tg.CloudStorage&&Date.now()<=repairUntil)s.appendChild(streakRepairCard());}
    else {
      var card=box("Статистика приложения");
      nested(card,"По желанию можно делиться с создателем общей статистикой: открытия и завершённые тренировки. Создатель видит только итоги, без имён, ответов и слов. Разрешение действует на этом устройстве. Личная статистика работает отдельно.");
      var pendingErase=false;try{pendingErase=localStorage.getItem(key+":pendingErase")==="1"}catch(e){}
      if(note)nested(card,note).setAttribute("role","status");
      var button=consent()?btn("Отключить и удалить мой вклад",erased):btn("Разрешить общую статистику",enabled);
      button.disabled=busy;card.appendChild(button);
      if(!consent()&&pendingErase){var retry=btn("Повторить удаление",erased);retry.disabled=busy;card.appendChild(retry)}
      s.appendChild(card);
    }
    app.appendChild(s);
  }

  var ownerDays=7, loadNumber=0;
  function owner(){
    var app=document.getElementById("app");if(!app)return;
    app.replaceChildren();
    app.appendChild(btn("← В профиль",function(){window.go("profile")}));
    var s=box("Аналитика приложения");app.appendChild(s);
    var info=nested(s,"Только для создателя. Учитываются пользователи, которые разрешили сбор; твоя активность не входит в итог. Дни считаются по UTC.");
    var toggles=node("div");toggles.className="seg";toggles.setAttribute("aria-label","Период аналитики");
    [7,30].forEach(function(days){
      var b=btn(days===7?"7 дней":"30 дней",function(){ownerDays=days;owner()});
      b.className=days===ownerDays?"on":"";b.setAttribute("aria-pressed",String(days===ownerDays));toggles.appendChild(b);
    });s.appendChild(toggles);
    var status=nested(s,"Загружаю статистику…");status.setAttribute("role","status");
    var generation=++loadNumber, requested=ownerDays;
    api("summary?days="+requested).then(function(data){
      if(window.view!=="ownerAnalytics"||loadNumber!==generation)return;
      var m=data.metrics||{}, visitors=validCount(m.visitors), engaged=validCount(m.engagedVisitors);
      status.textContent=visitors||validCount(m.completed)?"Период: "+data.from+" · "+data.to:"За этот период данных пока нет. История до включения сбора не восстанавливается.";
      var list=node("dl");
      [
        ["Посетители",visitors],["Открытия",validCount(m.sessions)],
        ["Завершили тренировку",validCount(m.finishers)],["Тренировок всего",validCount(m.completed)],
        ["Вернулись в другой день",validCount(m.returning)],
        ["Посетители, завершившие тренировку",visitors?Math.round(100*engaged/visitors)+"%":"—"]
      ].forEach(function(r){
        var group=node("div");group.className="row";group.style.cssText="justify-content:space-between;gap:12px;flex-wrap:wrap;margin:8px 0";
        var value=node("dd",String(r[1]));value.style.cssText="margin:0;font-weight:700";
        group.append(node("dt",r[0]),value);list.appendChild(group);
      });s.appendChild(list);
      nested(s,"Повторные открытия в пределах 30 минут считаются одним. Данные не старше 35 дней.");
    }).catch(function(){
      if(window.view==="ownerAnalytics"&&loadNumber===generation)status.textContent="Статистика недоступна. Вернись в профиль и открой раздел ещё раз.";
    });
  }
  var before=window.render;
  if(typeof before==="function")window.render=function(){
    if(window.view==="ownerAnalytics"&&access&&access.owner){owner();return}
    var result=before.apply(this,arguments);paint();return result;
  };
  if(tg.CloudStorage)getAccess();
  paint();
})();
