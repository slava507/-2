const CACHE='pl-web-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{try{const c=await caches.open(CACHE),m=await(await fetch('files.json',{cache:'no-store'})).json();
 await c.addAll(['./','index.html','boot.js','files.json','manifest.webmanifest','icon-192.png',...(m.css||[]),...m.js.map(f=>'js/'+f)])}catch(e){}})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await clients.claim()})())});
/* Свежие файлы сайта — всегда сначала из сети, кэш только как запасной (без интернета).
   Картинки и прочее — сначала из кэша, в фоне обновляются. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const u=new URL(r.url),fresh=r.mode==='navigate'||u.pathname.endsWith('/')||/\.(html|js|json|css|webmanifest)$/i.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(fresh){try{const x=await fetch(r.url,{cache:'no-store',credentials:'same-origin'});if(x&&x.ok){c.put(r,x.clone()).catch(()=>{});return x}}catch(_){}
   const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
   if(r.mode==='navigate'){const idx=await c.match('index.html');if(idx)return idx}
   return Response.error()}
  const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone()).catch(()=>{});return x}).catch(()=>null);
  return hit||await net||Response.error()})())});
