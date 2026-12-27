import {serveItalianAudio} from "./audio-route.js";
import {analyticsApi,isAnalyticsPath,pruneAnalytics} from "./owner-analytics.js";

const enc=new TextEncoder();
async function hmac(key,msg){const k=await crypto.subtle.importKey("raw",key,{name:"HMAC",hash:"SHA-256"},false,["sign"]);return new Uint8Array(await crypto.subtle.sign("HMAC",k,enc.encode(msg)))}
async function auth(req,token){const raw=req.headers.get("X-Telegram-Init-Data")||"";const p=new URLSearchParams(raw);const hash=p.get("hash");if(!hash||!/^[a-f0-9]{64}$/i.test(hash))return null;p.delete("hash");const time=Number(p.get("auth_date"));if(!Number.isFinite(time)||Math.abs(Date.now()/1000-time)>86400)return null;const data=[...p.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([k,v])=>k+"="+v).join("\n");const got=await hmac(await hmac(enc.encode("WebAppData"),token),data);let diff=0;for(let i=0;i<32;i++)diff|=got[i]^parseInt(hash.slice(i*2,i*2+2),16);if(diff)return null;try{const u=JSON.parse(p.get("user"));if(!Number.isSafeInteger(u.id)||u.id<=0)return null;return {id:String(u.id),name:String(u.first_name||"Amico").slice(0,80)}}catch{return null}}
const avatarKeys={base:2,skin:6,face:3,hair:9,hairColor:6,eyes:3,eyeColor:5,brows:3,mouth:3,beard:4,moustache:3,clothes:5,clothColor:7,hat:5,glasses:3,earrings:3,chain:3,tattoo:3};
function cleanAvatar(a){const out={};for(const [k,n] of Object.entries(avatarKeys)){const v=a?.[k];out[k]=Number.isInteger(v)&&v>=0&&v<n?v:0}return out}
const json=(obj,status=200)=>Response.json(obj,{status,headers:{"Cache-Control":"no-store"}});
const presetPrefix="builtin:";
const presetIdOk=id=>typeof id==="string"&&/^[a-z0-9][a-z0-9-]{0,47}$/.test(id);
const presetImageOk=image=>typeof image==="string"&&image.length<=100000&&/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(image);
const settingMissing=error=>/no such table:\s*(?:main\.)?avatar_preset_settings\b/i.test(String(error));
const anyTelegramPreset="EXISTS (SELECT 1 FROM avatar_preset_settings WHERE name='all-telegram-users' AND enabled=1)";
const grantedPreset="EXISTS (SELECT 1 FROM avatar_preset_access a WHERE a.preset_id=p.id AND a.user_id=?)";
const privatePresetPrefix="private-";
const privateTablesMissing=error=>/no such table:\s*(?:main\.)?avatar_private_preset(?:s|_access)\b/i.test(String(error));
async function privatePresetForAccount(db,account,id){
  try{
    return await db.prepare("SELECT p.image FROM avatar_private_presets p JOIN avatar_private_preset_access a ON p.id=a.preset_id WHERE a.user_id=? AND p.id=?").bind(account,id).first();
  }catch(error){if(!privateTablesMissing(error))throw error;return null;}
}
async function privatePresetListForAccount(db,account){
  try{
    const rows=await db.prepare("SELECT p.id,p.character,p.outfit FROM avatar_private_presets p JOIN avatar_private_preset_access a ON p.id=a.preset_id WHERE a.user_id=? ORDER BY p.sort_order,p.id LIMIT 24").bind(account).all();
    return rows.results;
  }catch(error){if(!privateTablesMissing(error))throw error;return [];}
}
async function presetForAccount(db,account,id){
  if(id.startsWith(privatePresetPrefix))return privatePresetForAccount(db,account,id);
  try{
    return await db.prepare("SELECT p.image FROM avatar_presets p WHERE p.id=? AND ("+anyTelegramPreset+" OR "+grantedPreset+")").bind(id,account).first();
  }catch(error){
    if(!settingMissing(error))throw error;
    return db.prepare("SELECT p.image FROM avatar_presets p WHERE p.id=? AND "+grantedPreset).bind(id,account).first();
  }
}
async function presetListForAccount(db,account){
  const first="SELECT p.id,p.character,p.outfit FROM avatar_presets p WHERE ";
  const last=" ORDER BY p.sort_order,p.id LIMIT 24";
  try{
    return await db.prepare(first+"("+anyTelegramPreset+" OR "+grantedPreset+")"+last).bind(account).all();
  }catch(error){
    if(!settingMissing(error))throw error;
    return db.prepare(first+grantedPreset+last).bind(account).all();
  }
}
async function stickerForAccount(db,account){
  const row=await db.prepare("SELECT image FROM stickers WHERE user_id=?").bind(account).first();
  const marker=row?.image||null;
  if(!marker?.startsWith(presetPrefix))return {image:marker,presetId:null};
  const id=marker.slice(presetPrefix.length);
  if(!presetIdOk(id))return {image:null,presetId:null};
  // The chosen image stays visible only while its owner retains their private grant.
  const asset=await presetForAccount(db,account,id);
  return presetImageOk(asset?.image)?{image:asset.image,presetId:id}:{image:null,presetId:null};
}
const codeOk=value=>typeof value==="string"&&/^[a-f0-9]{32}$/.test(value);
async function redeemAvatarCode(req,db,account){
  if(req.method!=="POST")return json({error:"Метод не поддерживается"},405);
  let body;
  try{
    if(Number(req.headers.get("content-length")||0)>256)return json({error:"Запрос слишком длинный"},413);
    const raw=await req.text();if(raw.length>256)return json({error:"Запрос слишком длинный"},413);
    body=JSON.parse(raw);
  }catch{return json({error:"Неверный запрос"},400)}
  const code=typeof body?.code==="string"?body.code.trim().toLowerCase():null;
  if(!codeOk(code))return json({error:"Проверь код: нужно 32 символа"},400);
  const bytes=new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(code)));
  const hash=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
  const nonce=crypto.randomUUID();
  const statements=[
    db.prepare("UPDATE avatar_preset_codes SET redeemed_by=?,claim_nonce=? WHERE code_hash=? AND expires_at>? AND redeemed_by IS NULL AND EXISTS (SELECT 1 FROM avatar_preset_code_items ci JOIN avatar_presets p ON p.id=ci.preset_id WHERE ci.code_hash=avatar_preset_codes.code_hash) RETURNING code_hash").bind(account,nonce,hash,Date.now()),
    db.prepare("INSERT OR IGNORE INTO avatar_preset_access(user_id,preset_id) SELECT ?,i.preset_id FROM avatar_preset_code_items i JOIN avatar_preset_codes c ON c.code_hash=i.code_hash JOIN avatar_presets p ON p.id=i.preset_id WHERE i.code_hash=? AND c.redeemed_by=? AND c.claim_nonce=?").bind(account,hash,account,nonce)
  ];
  try{
    const results=await db.batch(statements);
    if(results[0].results?.length!==1)return json({error:"Код недействителен, уже использован или истёк"},404);
    return json({ok:true});
  }catch(error){
    if(/no such table:\s*(?:main\.)?avatar_preset_(?:codes|code_items|access)\b/i.test(String(error)))return json({error:"Активация пока недоступна"},503);
    throw error;
  }
}
async function avatarPresetApi(req,url,db,account){
  if(url.pathname==="/api/avatar-preset-image"){
    if(req.method!=="GET")return json({error:"Метод не поддерживается"},405);
    const id=url.searchParams.get("id");
    if(!presetIdOk(id))return json({error:"Образ не найден"},404);
    const asset=await presetForAccount(db,account,id);
    return presetImageOk(asset?.image)?json({image:asset.image}):json({error:"Образ не найден"},404);
  }
  if(req.method==="GET"){
    const [personal,standard]=await Promise.all([privatePresetListForAccount(db,account),presetListForAccount(db,account)]);
    return json({presets:[...personal,...standard.results.filter(p=>!p.id.startsWith(privatePresetPrefix))],accountId:account});
  }
  if(req.method!=="POST")return json({error:"Метод не поддерживается"},405);
  let body;
  try{const length=Number(req.headers.get("content-length")||0);if(length>256)return json({error:"Запрос слишком длинный"},413);
    const raw=await req.text();if(raw.length>256)return json({error:"Запрос слишком длинный"},413);body=JSON.parse(raw);
  }catch{return json({error:"Неверный запрос"},400)}
  const id=body?.id;
  if(!presetIdOk(id))return json({error:"Образ не найден"},404);
  const asset=await presetForAccount(db,account,id);
  if(!presetImageOk(asset?.image))return json({error:"Образ не найден"},404);
  await db.prepare("CREATE TABLE IF NOT EXISTS stickers(user_id TEXT PRIMARY KEY,image TEXT NOT NULL)").run();
  await db.prepare("INSERT INTO stickers(user_id,image) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET image=excluded.image").bind(account,presetPrefix+id).run();
  return json({image:asset.image,presetId:id});
}
function activityDay(req,now=Date.now()){
  const offset=Number(req.headers.get("X-Local-Offset"));
  const minutes=Number.isInteger(offset)&&offset>=-720&&offset<=840?offset:0;
  return new Date(now+minutes*60000).toISOString().slice(0,10);
}

// Each support voucher has a fixed date. Only its digest is published. Bind it atomically
// to the authenticated claimant and permit safe retries by the same account.
async function practiceDays(db,user){
  const rows=await db.prepare("SELECT day FROM activity WHERE user_id=? AND exercises>0 ORDER BY day DESC LIMIT 367").bind(user).all();
  return rows.results.map(row=>row.day);
}
async function restorePracticeDay(db,user,code){
  const value=String(code||"").replace(/[\s-]/g,"").toLowerCase();
  if(!/^[a-f0-9]{24}$/.test(value))return json({error:"Проверь код восстановления"},400);
  const bytes=await crypto.subtle.digest("SHA-256",enc.encode(value));
  const digest=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,"0")).join("");
  const day={
    "3283d400abcf0a91a2d5263b054c396023b7b26b191c68ff2873d542c7e0aed5":"2026-12-25",
    "c4313380020f2cbe92cbf9f590b69eabf7a746ec69365b35261e1f0a43d940cc":"2026-12-26"
  }[digest];
  if(!day)return json({error:"Код не подходит"},403);
  await db.prepare("CREATE TABLE IF NOT EXISTS practice_restores(voucher TEXT PRIMARY KEY,user_id TEXT NOT NULL,day TEXT NOT NULL)").run();
  const results=await db.batch([
    db.prepare("INSERT OR IGNORE INTO practice_restores(voucher,user_id,day) VALUES(?,?,?)").bind(digest,user,day),
    db.prepare("INSERT INTO activity(user_id,day,exercises,words) SELECT user_id,day,1,0 FROM practice_restores WHERE voucher=? AND user_id=? ON CONFLICT(user_id,day) DO UPDATE SET exercises=MAX(exercises,1) RETURNING day").bind(digest,user)
  ]);
  if(!results[1].results?.length)return json({error:"Код уже привязан к другому аккаунту"},409);
  return json({day,accountId:user,days:await practiceDays(db,user)});
}
function friendStreak(activeDays,today){
  let history;
  try{history=new Set(JSON.parse(activeDays||"[]"))}catch{return 0}
  const when=Date.parse(today+"T00:00:00Z");
  const period=86400000;
  let index=history.has(today)?0:1,count=0;
  while(index<=366&&history.has(new Date(when-index*period).toISOString().slice(0,10))){count++;index++}
  return count;
}
export default {async scheduled(_event,env){await pruneAnalytics(env)},async fetch(req,env){const url=new URL(req.url);if(url.pathname.startsWith("/api/audio/"))return serveItalianAudio(req,env,url);if(!url.pathname.startsWith("/api/"))return env.ASSETS.fetch(req);if(!env.DB||!env.BOT_TOKEN)return json({error:"Сервер друзей ещё не настроен"},503);const u=await auth(req,env.BOT_TOKEN);if(!u)return json({error:"Открой приложение через Telegram"},401);const db=env.DB;try{
if(isAnalyticsPath(url.pathname))return await analyticsApi(req,env,url,u);
if(url.pathname==="/api/avatar-preset-redeem")return await redeemAvatarCode(req,db,u.id);
if(url.pathname==="/api/avatar-presets"||url.pathname==="/api/avatar-preset-image"){
  try{return await avatarPresetApi(req,url,db,u.id)}catch(error){
    if(!/no such table:\s*(?:main\.)?avatar_preset(?:s|_access)\b/i.test(String(error)))throw error;
    if(req.method!=="GET")return json({error:"Гардероб пока не подключён"},503);
    return url.pathname==="/api/avatar-presets"?json({presets:[],accountId:u.id}):json({error:"Образ не найден"},404);
  }
}
await db.prepare("INSERT INTO users(id,name) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name").bind(u.id,u.name).run();
if(url.pathname==="/api/avatar"||url.pathname==="/api/friends"||url.pathname==="/api/sticker"){
await db.prepare("CREATE TABLE IF NOT EXISTS avatars(user_id TEXT PRIMARY KEY,appearance TEXT NOT NULL)").run();
await db.prepare("CREATE TABLE IF NOT EXISTS stickers(user_id TEXT PRIMARY KEY,image TEXT NOT NULL)").run();
}
if(url.pathname==="/api/sticker"){if(req.method==="GET"){return json(await stickerForAccount(db,u.id))}if(req.method==="POST"){if(Number(req.headers.get("content-length"))>230000)return json({error:"Слишком большое изображение"},413);const raw=await req.text();if(raw.length>230000)return json({error:"Слишком большое изображение"},413);const b=JSON.parse(raw);if(b.image===null){await db.prepare("DELETE FROM stickers WHERE user_id=?").bind(u.id).run();return json({ok:true})}if(typeof b.image!=="string"||b.image.length>220000||!/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(b.image))return json({error:"Неверный формат стикера"},400);await db.prepare("INSERT INTO stickers(user_id,image) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET image=excluded.image").bind(u.id,b.image).run();return json({ok:true})}return json({error:"Метод не поддерживается"},405)}
if(url.pathname==="/api/avatar"){if(req.method==="GET"){const a=await db.prepare("SELECT appearance FROM avatars WHERE user_id=?").bind(u.id).first();return json({avatar:a?cleanAvatar(JSON.parse(a.appearance)):null})}if(req.method==="POST"){const a=cleanAvatar(await req.json());await db.prepare("INSERT INTO avatars(user_id,appearance) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET appearance=excluded.appearance").bind(u.id,JSON.stringify(a)).run();return json({avatar:a})}return json({error:"Метод не поддерживается"},405)}
if(req.method==="GET"&&url.pathname==="/api/friends"){const day=activityDay(req);const cutoff=new Date(Date.parse(day+"T00:00:00Z")-366*86400000).toISOString().slice(0,10);const q=await db.prepare("SELECT u.id,u.name,COALESCE(a.exercises,0) exercises,COALESCE(a.words,0) words,v.appearance,CASE WHEN st.user_id IS NULL THEN 0 ELSE 1 END has_sticker,(SELECT json_group_array(hist.day) FROM activity hist WHERE hist.user_id=u.id AND hist.exercises>0 AND hist.day>=? AND hist.day<=?) active_days FROM users u LEFT JOIN stickers st ON st.user_id=u.id LEFT JOIN avatars v ON v.user_id=u.id LEFT JOIN activity a ON a.user_id=u.id AND a.day=? WHERE u.id=? OR u.id IN (SELECT CASE WHEN a_id=? THEN b_id ELSE a_id END FROM friends WHERE a_id=? OR b_id=?) ORDER BY words DESC,exercises DESC,u.name").bind(cutoff,day,day,u.id,u.id,u.id,u.id).all();return json({me:u.id,day,people:q.results.map(({appearance,active_days,...p})=>({...p,streak:friendStreak(active_days,day),avatar:appearance?cleanAvatar(JSON.parse(appearance)):null})),goal:20})}
if(req.method==="GET"&&url.pathname==="/api/sticker-image"){const target=url.searchParams.get("id")||"";const pair=[u.id,target].sort();if(target!==u.id&&!await db.prepare("SELECT 1 FROM friends WHERE a_id=? AND b_id=?").bind(...pair).first())return json({error:"Нет доступа"},403);const sticker=await stickerForAccount(db,target);return json({image:sticker.image})}
if(req.method!=="POST")return json({error:"Метод не поддерживается"},405);
if(url.pathname==="/api/invite"){const bytes=crypto.getRandomValues(new Uint8Array(12));const code=Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");await db.prepare("INSERT INTO invites(code,owner,expires) VALUES(?,?,?)").bind(code,u.id,Date.now()+86400000).run();return json({code})}
const b=await req.json();
if(url.pathname==="/api/restore-day")return await restorePracticeDay(db,u.id,b.code);
if(url.pathname==="/api/accept"){const code=String(b.code||"").trim().toLowerCase();if(!/^[a-f0-9]{24}$/.test(code))return json({error:"Неверный код"},400);const claim=await db.prepare("UPDATE invites SET used_by=? WHERE code=? AND owner<>? AND expires>? AND used_by IS NULL RETURNING owner").bind(u.id,code,u.id,Date.now()).first();if(!claim)return json({error:"Код уже использован или истёк"},400);const pair=[u.id,claim.owner].sort();await db.prepare("INSERT OR IGNORE INTO friends(a_id,b_id) VALUES(?,?)").bind(...pair).run();return json({ok:true})}
if(url.pathname==="/api/remove"){const other=String(b.id||"");const pair=[u.id,other].sort();await db.prepare("DELETE FROM friends WHERE a_id=? AND b_id=?").bind(...pair).run();return json({ok:true})}
if(url.pathname==="/api/activity"){const day=activityDay(req);const clamp=(v,max)=>Math.max(0,Math.min(max,Math.floor(Number(v)||0)));await db.prepare("INSERT INTO activity(user_id,day,exercises,words) VALUES(?,?,?,?) ON CONFLICT(user_id,day) DO UPDATE SET exercises=MAX(exercises,excluded.exercises),words=MAX(words,excluded.words)").bind(u.id,day,clamp(b.exercises,100),clamp(b.words,10000)).run();return json({ok:true,accountId:u.id,days:await practiceDays(db,u.id)})}
return json({error:"Не найдено"},404)
}catch(e){return json({error:"Ошибка сервера друзей. Проверь настройки базы данных."},500)}}};
