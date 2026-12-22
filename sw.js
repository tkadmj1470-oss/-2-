const CACHE='twin2-pwa-v07';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('twin2-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return; e.respondWith(fetch(e.request).then(async r=>{if(r.ok&&e.request.mode==='navigate'){try{const c=await caches.open(CACHE);await c.put('./index.html',r.clone())}catch{}}return r}).catch(async()=>{const c=await caches.open(CACHE);return (e.request.mode==='navigate'?await c.match('./index.html'):await c.match(e.request))||Response.error()}));});

