const CACHE='apps-links-v5';
const ASSETS=['./','index.html','styles.css?v=5','app.js?v=5','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','icons/favicon-16.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
  // شبكة أولًا بمهلة قصيرة: إن بطؤت الشبكة تظهر النسخة المحفوظة بدل أن تعلّق الصفحة
  const network=fetch(e.request).then(res=>{
    if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
    return res;
  });
  const timeout=new Promise((_,reject)=>setTimeout(()=>reject(new Error('timeout')),3500));
  e.respondWith(Promise.race([network,timeout]).catch(()=>
    caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||caches.match('index.html'))));
});
