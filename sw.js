const C='pawpaw-v2';
const V='https://www.gstatic.com/firebasejs/10.12.2/';
const FILES=['./','index.html','manifest.json','icon.png?v=2',V+'firebase-app-compat.js',V+'firebase-auth-compat.js',V+'firebase-firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.startsWith(V)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
