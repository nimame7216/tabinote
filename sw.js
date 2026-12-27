// ネット優先。つながらないときは前回の画面を表示(保存データには触れない)
const C='tabinote-v2';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(C).then(x=>x.put(r,c)))}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())))});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','apple-touch-icon.png','icon-192.png','icon-512.png','favicon.png'])).then(()=>self.skipWaiting())));
