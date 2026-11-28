const CACHE='mon-carnet-v1';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mon-carnet-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==='navigate';
 e.respondWith(fetch(page?new Request(r.url,{cache:'no-cache'}):r).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(page?'./':r,c)))}return res}).catch(async()=>(await caches.match(page?'./':r))||Response.error()))});
