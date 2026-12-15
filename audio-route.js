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
  const key = /^\/api\/audio\/([a-f0-9]{12})-(\d{1,5})\.mp3$/.exec(url.pathname);
  const clip = key && key[1] === audioVersion && audioClips[Number(key[2])];
  if (!clip) return new Response(null, {status: 404});
  const [pack, offset, length] = clip;
  const etag='"'+key[1]+"-"+key[2]+'"';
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
  const asset = await env.ASSETS.fetch("https://assets.local/audio/" + audioVersion + "-" + pack + ".bin");
  if (!asset.ok) return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
  const bytes = await asset.arrayBuffer();
  if (bytes.byteLength < offset + length) return new Response(null,{status:503,headers:{"Cache-Control":"no-store"}});
  return new Response(bytes.slice(offset + start, offset + end + 1), {status: range ? 206 : 200, headers});
}
