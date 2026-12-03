const CACHE_NAME='mediCalc-test-cache-v3.24';
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mediCalc-test-cache-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(ROOT)||r.headers.has('authorization'))return;
 if(r.mode==='navigate'||(r.headers.get('accept')||'').includes('text/html')){
  e.respondWith((async()=>{const c=await caches.open(CACHE_NAME);try{const v=await fetch(r,{cache:'no-store'});if(v.ok&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL('index.html',ROOT).pathname))await c.put(ROOT,v.clone());return v;}catch{return await c.match(ROOT)||new Response('Bitte öffne MediCalc-Vet zunächst mit Internetverbindung.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());return;
 }
 e.respondWith(fetch(r).then(async v=>{if(v.ok){const c=await caches.open(CACHE_NAME);await c.put(r,v.clone());}return v;}).catch(async()=>await caches.match(r)||Response.error()));
});