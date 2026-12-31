const C='so-yoruba-1',F=['./', 'index.html', 'manifest.json', 'icon.png', 'andika-latin-400-normal.woff2', 'andika-latin-700-normal.woff2', 'andika-latin-ext-400-normal.woff2', 'andika-latin-ext-700-normal.woff2', 'andika-vietnamese-400-normal.woff2', 'andika-vietnamese-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// newest version when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method=='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
