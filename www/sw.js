const V="mahi-ghurbaghe-v4";
const CORE=["./","index.html","style.css","script.js","data.js","extras.js","made.js","fun.js","manifest.json","icons/icon-192.png","icons/icon-512.png","icons/logo.png","cases/sarv-mansion.html","cases/case-24-last-tea.html","cases/case-31-star-crack.html","cases/digital-trace.html","cases/pardeh-akhar.html","cases/khat-3-bamdad.html","cases/parto.html","cases/dushun-rahatla.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||r.headers.has("range"))return;
  const same=new URL(r.url).origin===location.origin;
  if(same)e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(x=>x||caches.match("index.html"))));
  else if(r.url.includes("fonts.g"))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
});
