const key='planner27-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.add('./index.html'))));
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate'&&e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')))
})
