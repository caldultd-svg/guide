// Stara wersja: usuwa się sama, żeby nie przeszkadzać przewodnikom w podfolderach.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('oriento-guide-')).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()))});
