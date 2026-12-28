const C='ludova-b2c7ddc79e',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ludova-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||caches.match('./'))))});
