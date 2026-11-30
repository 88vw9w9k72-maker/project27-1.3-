const CACHE='project27-cache-v5';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
const net=()=>fetch(r).then(res=>{if(res&&res.status===200){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res});
if(r.mode==='navigate'){e.respondWith(net().catch(()=>caches.match('./index.html')));return}
e.respondWith(caches.match(r).then(c=>c||net().catch(()=>caches.match('./index.html'))))});
