// guarda o aplicativo no aparelho para abrir sem internet
const V='atlas-983f1a9293',L=["./", "avaliar.json", "icone-180.png", "icone-192.png", "icone-512.png", "instrument-sans-latin-400-normal.woff2", "instrument-sans-latin-500-normal.woff2", "instrument-sans-latin-600-normal.woff2", "manifest.webmanifest", "mascara-512.png", "newsreader-latin-400-italic.woff2", "newsreader-latin-500-italic.woff2", "newsreader-latin-500-normal.woff2", "partidas.json", "problemas.json", "stockfish.js", "three.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('atlas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).catch(()=>caches.match('./')));
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
