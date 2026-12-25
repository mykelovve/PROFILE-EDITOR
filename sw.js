// Pictures come from the saved copy at once and refresh behind it, so a repeat visit does not load them again.
// Everything else is the newest copy from the web first; the saved copy only when offline.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const fresh=()=>fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open('editor').then(k=>k.put(q,c))}return r});
  if(/\.(webp|png|jpg|svg)$|\/(renders\d*|big\d+|belts)\.js$/.test(new URL(q.url).pathname)){e.respondWith(caches.match(q).then(r=>{if(!r)return fresh();e.waitUntil(fresh().catch(()=>{}));return r}));return}
  e.respondWith(fresh().catch(()=>caches.match(q).then(r=>r||Response.error())))});
