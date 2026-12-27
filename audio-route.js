import {voiceClips} from "./voice-audio.js";
import {stepsClips} from "./steps-audio.js";
import { audioVersion, audioClips } from "./audio-catalog.js";

function rangePart(header, size) {
  const match = /^bytes=(\d{0,12})-(\d{0,12})$/.exec(header);
  if (!match || (!match[1] && !match[2])) return null;
  let start, end;
  if (!match[1]) {
    const suffix = Number(match[2]);
    if (suffix === 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  }
  return start <= end && start < size ? [start, end] : null;
}

export async function serveItalianAudio(req, env, url) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return new Response(null, {status: 405, headers: {Allow: "GET, HEAD"}});
  }
  const train=/^\/api\/audio\/a1-treno-v1\/(0[1-9]|1[0-4])\.mp3$/.exec(url.pathname);
  let assetPath, offset, length, etag, clipBytes;
  if(train){
    assetPath="/audio/a1-treno-v1/"+train[1]+".mp3";
    const source=await env.ASSETS.fetch("https://assets.local"+assetPath);
    if(!source.ok)return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
    clipBytes=await source.arrayBuffer();
    if(!clipBytes.byteLength||clipBytes.byteLength>131072)return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
    offset=0;
    length=clipBytes.byteLength;
    etag='"a1-treno-v1-'+train[1]+'"';
  } else {
    const key = /^\/api\/audio\/([a-f0-9]{12})-(\d{1,5})\.mp3$/.exec(url.pathname);
    const catalog = key && (key[1] === audioVersion ? audioClips : key[1] === "abc2712ef001" ? stepsClips : key[1] === "20261227fea1" ? voiceClips : null);
    const clip = catalog && catalog[Number(key[2])];
    if (!clip) return new Response(null, {status: 404});
    const [pack, clipOffset, clipLength] = clip;
    offset=clipOffset;
    length=clipLength;
    assetPath="/audio/"+key[1]+"-"+pack+".bin";
    etag='"'+key[1]+"-"+key[2]+'"';
  }
  const headers = new Headers({
    "Content-Type": "audio/mpeg",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    "ETag": etag,
    "X-Content-Type-Options": "nosniff"
  });
  const requestedRange = req.headers.get("Range");
  const ifRange=req.headers.get("If-Range");
  let range;
  if (requestedRange && (!ifRange || ifRange===etag)) {
    range = rangePart(requestedRange, length);
    if (!range) return new Response(null, {status:416,headers:{"Content-Range":"bytes */"+length,"Accept-Ranges":"bytes"}});
    headers.set("Content-Range", "bytes " + range[0] + "-" + range[1] + "/" + length);
  } else if (req.headers.get("If-None-Match") === etag) {
    return new Response(null, {status:304,headers});
  }
  const [start, end] = range || [0, length-1];
  headers.set("Content-Length", String(end - start + 1));
  if (req.method === "HEAD") return new Response(null,{status:range?206:200,headers});
  let bytes=clipBytes;
  if(!bytes){
    const asset=await env.ASSETS.fetch("https://assets.local"+assetPath);
    if(!asset.ok)return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
    bytes=await asset.arrayBuffer();
  }
  if (bytes.byteLength < offset + length) return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
  return new Response(bytes.slice(offset + start, offset + end + 1), {status: range ? 206 : 200, headers});
}
