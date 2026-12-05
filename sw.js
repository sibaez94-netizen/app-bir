// Service worker: guarda la app y las preguntas para usarlas sin conexión.
// Al subir una versión nueva, cambia VERSION (lo hace el script de empaquetado).
const VERSION='bir-202612051850';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'data/bioqclin.json', 'data/bioquim.json', 'data/celular.json', 'data/embrio.json', 'data/estad.json', 'data/fisio.json', 'data/genetica.json', 'data/histo.json', 'data/index.json', 'data/inmuno.json', 'data/micro.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return; // Gemini y demás: siempre por red
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>null);
    return hit||(await net)||c.match('index.html');
  }));
});
