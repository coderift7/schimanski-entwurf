const C='entwurf-schimanski-entwurf-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first (4 s), saved copy as fallback
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
 const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r});
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.open(C).then(c=>c.match('./')).then(r=>r||net)))});
