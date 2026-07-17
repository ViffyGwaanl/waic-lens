const CACHE='waic-lens-v2.0.2-pixel';
const FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com','cdn.jsdelivr.net'];
const ASSETS=['./','./index.html','./styles.css','./app.js','./data/exhibitors.js','./data/halls.js','./data/forums.js','./data/official-forums.js','./data/WAIC2026_论坛日程表（175场）.xlsx','./manifest.webmanifest','./assets/icon.svg','./assets/qr/wechat-gwaanl.png','./assets/qr/mp-suwin.jpg','./assets/qr/group-waic-lens.png','./assets/floorplans/expo-h1.webp','./assets/floorplans/expo-h2.webp','./assets/floorplans/expo-h3.webp','./assets/floorplans/westbund-x1.webp','./assets/floorplans/zhangjiang-z1.webp','./assets/floorplans/zhangjiang-z2.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const url=new URL(event.request.url);
    if(response.ok&&(url.origin===location.origin||FONT_HOSTS.includes(url.hostname))){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(async()=>{
    if(event.request.mode==='navigate') return (await caches.match('./index.html'))||new Response('WAIC Lens 当前离线',{status:503});
    return new Response('',{status:503});
  })));
});
