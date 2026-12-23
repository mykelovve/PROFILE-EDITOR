// Newest copy from the web first; the saved copy only when offline.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open('editor').then(k=>k.put(q,c))}return r}).catch(()=>caches.match(q).then(r=>r||Response.error())))});
