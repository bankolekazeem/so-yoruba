// This game shares its web address with Sọ Yorùbá, so it only ever touches caches that start with its own name.
const N='maths-science-',C=N+'5',F=['./','index.html','engine.js','draw.js','words.js','world.js','play1.js','play2.js','play3.js','play4.js','play5.js','play6.js','main.js','voice-us.js','voice-gb.js','manifest.json','icon.png',...['latin','latin-ext','vietnamese'].flatMap(s=>[400,700].map(w=>`../andika-${s}-${w}-normal.woff2`))];
const url=f=>new URL(f,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(N)&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// another game's update can clear this cache, so the page asks for missing files to be saved again each time it opens
self.addEventListener('message',e=>{if(e.data=='fill')e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>await c.match(url(f))||c.add(url(f)).catch(()=>{})))))});
// newest version when online; the saved copy when offline or when the network takes over 2.5 seconds
self.addEventListener('fetch',e=>{const u=e.request.url.split(/[?#]/)[0];if(e.request.method!='GET'||!u.startsWith(self.registration.scope)&&!F.some(f=>url(f)==u))return;
 const net=fetch(e.request).then(async r=>{if(r.ok){const k=r.clone();await (await caches.open(C)).put(e.request,k)}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await (await caches.open(C)).match(e.request,{ignoreSearch:true});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(ok,2500,old))])})())});
