/* Private, aggregate analytics, v1. Requests already passed Worker Telegram authentication. */
const dayMs=86400000, keepDays=35, gapMs=30*60000;
const cacheHeaders={"Cache-Control":"no-store, private","X-Content-Type-Options":"nosniff"};
const answer=(data,status=200)=>Response.json(data,{status,headers:cacheHeaders});
const iso=t=>new Date(t).toISOString().slice(0,10);
const ownerId=e=>typeof e.ANALYTICS_OWNER_TELEGRAM_ID==="string"&&/^[1-9][0-9]{0,15}$/.test(e.ANALYTICS_OWNER_TELEGRAM_ID)?e.ANALYTICS_OWNER_TELEGRAM_ID:null;
const base="/api/analytics/";
export function isAnalyticsPath(path){return path.startsWith(base)}
async function actorFor(userId,token){
  const enc=new TextEncoder(), key=await crypto.subtle.importKey("raw",enc.encode(token),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const hash=await crypto.subtle.sign("HMAC",key,enc.encode("italiano:private-aggregate:v1:"+userId));
  return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
async function smallEvent(req){
  if((req.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return null;
  if(!req.body||Number(req.headers.get("Content-Length"))>80)return null;
  const read=req.body.getReader(), out=new TextDecoder("utf-8",{fatal:true});let n=0,s="";
  try{
    while(true){const {done,value}=await read.read();if(done)break;n+=value.length;if(n>80){await read.cancel();return null}s+=out.decode(value,{stream:true})}
    const data=JSON.parse(s+out.decode());
    if(!data||Array.isArray(data)||typeof data!=="object"||Object.keys(data).length!==1)return null;
    return data.event==="open"||data.event==="complete"||data.event==="erase"?data.event:null;
  }catch{return null}
}
const prune="DELETE FROM italiano_analytics_day WHERE day<?";
export async function pruneAnalytics(env){
  if(env.DB)await env.DB.prepare(prune).bind(iso(Date.now()-(keepDays-1)*dayMs)).run();
}
const openSql=`INSERT INTO italiano_analytics_day(actor,day,sessions,completed,last_session)
 SELECT ?,?,1,0,? WHERE NOT EXISTS(SELECT 1 FROM italiano_analytics_day WHERE actor=? AND day>=? AND last_session>?)
 ON CONFLICT(actor,day) DO UPDATE SET sessions=italiano_analytics_day.sessions+1,last_session=excluded.last_session`;
const completeSql=`INSERT INTO italiano_analytics_day(actor,day,sessions,completed,last_session) VALUES(?,?,0,1,0)
 ON CONFLICT(actor,day) DO UPDATE SET completed=MIN(italiano_analytics_day.completed+1,250)`;
const statsSql=`WITH per_actor AS (
  SELECT actor,SUM(sessions) sessions,SUM(completed) completed,
    SUM(CASE WHEN sessions>0 THEN 1 ELSE 0 END) days_open
  FROM italiano_analytics_day WHERE day BETWEEN ? AND ? GROUP BY actor
)
SELECT COALESCE(SUM(days_open>0),0) visitors,COALESCE(SUM(sessions),0) sessions,
  COALESCE(SUM(completed>0),0) finishers,COALESCE(SUM(completed),0) completed,
  COALESCE(SUM(days_open>1),0) returning_visitors,
  COALESCE(SUM(days_open>0 AND completed>0),0) engaged_visitors FROM per_actor`;
export async function analyticsApi(req,env,url,u){
  const owner=ownerId(env), path=url.pathname.slice(base.length), allowed=!!owner&&u.id===owner;
  if(path==="repair-series-20261220"){
    if(!allowed)return answer({error:"Нет доступа"},403);
    if(req.method!=="POST")return answer({error:"Метод не поддерживается"},405);
    if(Date.now()>Date.parse("2026-12-21T21:00:00Z"))return answer({error:"Код истёк"},410);
    const raw=req.headers.get("X-Italiano-Repair-Code")||"";
    if(!/^[A-Za-z0-9_-]{36}$/.test(raw))return answer({error:"Неверный код"},403);
    const got=new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(raw)));
    const ref="615de19f3432aa118e30e4e92c75059aec61e10e55efeb5dedf06e9c599f906d";let diff=0;
    for(let i=0;i<32;i++)diff|=got[i]^parseInt(ref.slice(i*2,i*2+2),16);
    if(diff)return answer({error:"Неверный код"},403);
    return answer({repair:"series-20261220",days:6,through:"2026-12-20"});
  }
  if(path==="access"&&req.method==="GET")return answer({enabled:!!owner,owner:allowed});
  if(path==="summary"&&req.method==="GET"){
    if(!allowed)return answer({error:"Нет доступа"},403);
    const raw=url.searchParams.get("days")||"7";
    if(raw!=="7"&&raw!=="30")return answer({error:"Некорректный период"},400);
    const days=Number(raw), now=Date.now(), from=iso(now-(days-1)*dayMs), to=iso(now);
    const [,stats]=await env.DB.batch([
      env.DB.prepare(prune).bind(iso(now-(keepDays-1)*dayMs)),
      env.DB.prepare(statsSql).bind(from,to)
    ]);
    const metrics=stats.results?.[0]||{};
    return answer({days,from,to,timezone:"UTC",metrics:{
      visitors:Number(metrics.visitors)||0,sessions:Number(metrics.sessions)||0,
      finishers:Number(metrics.finishers)||0,completed:Number(metrics.completed)||0,
      returning:Number(metrics.returning_visitors)||0,engagedVisitors:Number(metrics.engaged_visitors)||0
    }});
  }
  if(path==="event"&&req.method==="POST"){
    if(!owner)return answer({enabled:false},503);
    const event=await smallEvent(req);if(!event)return answer({error:"Неверное событие"},400);
    if(allowed)return answer({ok:true});
    const actor=await actorFor(u.id,env.BOT_TOKEN), db=env.DB;
    if(event==="erase"){await db.prepare("DELETE FROM italiano_analytics_day WHERE actor=?").bind(actor).run();return answer({ok:true})}
    const now=Date.now(), today=iso(now);
    const change=event==="open"?db.prepare(openSql).bind(actor,today,now,actor,iso(now-gapMs),now-gapMs):db.prepare(completeSql).bind(actor,today);
    await db.batch([db.prepare(prune).bind(iso(now-(keepDays-1)*dayMs)),change]);
    return answer({ok:true});
  }
  if(["access","summary","event"].includes(path))return answer({error:"Метод не поддерживается"},405);
  return answer({error:"Не найдено"},404);
}
