const C='mn-2ff306eddf';const CORE=["./", "./index.html", "./manifest.webmanifest", "./privacy.html", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const key=u.origin+u.pathname,page=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
 e.respondWith(caches.open(C).then(async c=>{
  const net=fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic')c.put(key,res.clone());return res});net.catch(()=>{});
  if(page){/* the page itself: network first, so an update shows on the next open; the cache is the offline fallback */
   try{const res=await Promise.race([net,new Promise(ok=>setTimeout(ok,4000))]);if(res)return res}catch(_){}
   const hit=await c.match(key)||await c.match('./');if(hit){try{e.waitUntil(net.catch(()=>{}))}catch(_){}return hit}
   return net.catch(()=>Response.error())}
  const hit=await c.match(key);
  if(hit){try{e.waitUntil(net.catch(()=>{}))}catch(_){}return hit}
  return net.catch(()=>c.match('./'))}))});
