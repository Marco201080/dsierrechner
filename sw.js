const CACHE_NAME='mediCalc-cache-v3.14';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mediCalc-cache-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||r.headers.has('authorization'))return;
 if(r.mode==='navigate'||(r.headers.get('accept')||'').includes('text/html')){e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('Für die Lizenzprüfung ist eine Internetverbindung erforderlich.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));return;}
 e.respondWith(fetch(r).then(async v=>{if(v.ok){const c=await caches.open(CACHE_NAME);await c.put(r,v.clone());}return v;}).catch(async()=>await caches.match(r)||Response.error()));
});