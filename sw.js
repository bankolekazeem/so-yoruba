const C='so-yoruba-1',F=['./', 'index.html', 'manifest.json', 'icon.png', 'andika-latin-400-normal.woff2', 'andika-latin-700-normal.woff2', 'andika-latin-ext-400-normal.woff2', 'andika-latin-ext-700-normal.woff2', 'andika-vietnamese-400-normal.woff2', 'andika-vietnamese-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// the other games share this web address, so only this game's own old copies are removed
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('so-yoruba-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// newest version when online; the saved copy when offline or when the network takes over 2.5 seconds
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const net=fetch(e.request).then(async r=>{if(r.ok){const k=r.clone();await (await caches.open(C)).put(e.request,k)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(e.request,{ignoreSearch:true});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(ok,2500,old))])})())});
