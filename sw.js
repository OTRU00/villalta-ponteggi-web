// La pagina si prende sempre fresca quando c'è internet; senza rete si usa la copia salvata.
const C='villalta-v3';
const BASE=['./','index.html','logo.jpg','icon-192.png','manifest.webmanifest','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const html=r.mode==='navigate'||r.destination==='document';
  e.respondWith(caches.open(C).then(async c=>{
    if(html){try{const n=await fetch(r,{cache:'no-store'});if(n.ok)c.put(r,n.clone());return n}catch(err){return (await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))}}
    const hit=await c.match(r);if(hit)return hit;
    const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n;
  }));
});
