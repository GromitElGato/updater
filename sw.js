/* ontvangt een gedeelde zip (uploaden gebeurt pas na een tik op de knop) en bewaart de app zelf voor gebruik zonder internet */
const CACHE='updater-shell-v9',FILES=['./','index.html','manifest.json','inter.woff2','plus-192.png','plus-512.png','OVERDRACHT.md','app-meenemen.png','app-BudgetBook.png','app-Weekmenu.png','app-w-sync.png','app-updater.png'];
/* online altijd de nieuwste versie; geen of trage verbinding (2,5 s): de opgeslagen versie */
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const net=fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(r,res.clone())}return res});
  const saved=()=>caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined)));
  e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,2500))]).catch(async()=>(await saved())||net));
  e.waitUntil(net.catch(()=>{}))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='POST'||u.origin!==location.origin||!u.pathname.endsWith('/share'))return;
  e.respondWith((async()=>{
    const f=(await e.request.formData()).getAll('zip'),c=await caches.open('update-gedeeld');
    if(f.length)for(const k of await c.keys())await c.delete(k);
    for(let i=0;i<f.length;i++)await c.put('zip-'+i,new Response(f[i],{headers:{'x-naam':encodeURIComponent(f[i].name)}}));
    return Response.redirect('./',303)})())});
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('updater-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
