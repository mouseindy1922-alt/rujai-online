// เก็บหน้าเกมไว้ เปิดโหมดเครื่องเดียวได้แม้ไม่มีเน็ต
const C='rujai-10',F=['/','/style.css','/q1.js','/q2.js','/q3.js','/q4.js','/app.js','/online.js','/icon-192.png','/house.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;
  const k=e.request.mode=='navigate'?'/':e.request;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(k,x))}return r}).catch(()=>caches.match(k)));
});
