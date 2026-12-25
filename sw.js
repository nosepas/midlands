// Guarda tot el joc a l'iPad. En canviar qualsevol fitxer, cal pujar aquest número.
const V="midlands-42";
const FILES=["./","index.html","joc.js","idiomes.js","three.module.min.js","three.core.min.js","bevan.woff2","zilla500.woff2","zilla700.woff2","rotulador.woff2","manifest.webmanifest","icona-180.png","icona-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("midlands-")&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
