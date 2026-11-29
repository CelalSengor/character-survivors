const CACHE='cs-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  // oyun dosyası: önce internetten güncelini dene, olmazsa kayıtlı kopyayı aç
  if(r.mode==='navigate'||u.pathname.endsWith('.html')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));return}
 // yazı tipleri: kayıtlı kopya, arkada güncelle
 if(u.host.includes('fonts.googleapis.com')||u.host.includes('fonts.gstatic.com')){
  e.respondWith(caches.open(CACHE).then(ca=>ca.match(r).then(m=>{const f=fetch(r).then(res=>{ca.put(r,res.clone());return res}).catch(()=>m);return m||f})))}
});
