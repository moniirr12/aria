// Made by build.js. A new version is fetched in the background and used the next time aria opens
const V='aria-053dec2da13b',FILES=["./","fonts.css","manifest.webmanifest","icon-192.png","icon-512.png","icon-mask.png","fonts/fa-solid.woff2","fonts/inter-latin-ext.woff2","fonts/inter-latin.woff2","fonts/noto-music.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('aria-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method=='GET'&&new URL(e.request.url).origin==location.origin)e.respondWith(caches.match(e.request.mode=='navigate'?'./':e.request).then(r=>r||fetch(e.request)))});
