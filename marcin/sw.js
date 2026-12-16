const V='oriento-marcin-v1';
const CORE=['./','index.html','manifest.json','../icon-192.png','../icon-512.png','../apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('oriento-marcin-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  // pogoda: najpierw sieć, potem kopia
  if(u.hostname==='api.open-meteo.com'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));return}
  // strona: najpierw sieć (świeża wersja), bez sieci – kopia
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/'))){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  // zdjęcia, czcionki, reszta: kopia, w tle odświeżenie
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(u.hostname.includes('wixstatic')?'oriento-img-v1':V).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||net}));
});
