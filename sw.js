const C='mn-42209545c4';const CORE=["./", "./index.html", "./manifest.webmanifest", "./privacy.html", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const key=u.origin+u.pathname;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key)||(r.mode==='navigate'?await c.match('./'):null);
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(key,res.clone());return res});net.catch(()=>{});
  if(hit){try{e.waitUntil(net.catch(()=>{}))}catch(_){}return hit}
  return net.catch(()=>c.match('./'))}))});
