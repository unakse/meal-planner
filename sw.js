const CACHE='meal-planner-v2.0.0';
const CORE=['./','./index.html','./styles.css','./app.js','./data/meals.js','./manifest.json','./assets/icon.svg','./assets/photos/hero-wide.webp','./assets/photos/home.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  event.respondWith(caches.match(event.request).then(cached=>{
    const network=fetch(event.request).then(response=>{if(response.ok&&new URL(event.request.url).origin===location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;});
    if(cached){network.catch(()=>{});return cached;}
    return network.catch(()=>event.request.mode==='navigate'?caches.match('./index.html'):caches.match('./assets/photos/home.webp'));
  }));
});
