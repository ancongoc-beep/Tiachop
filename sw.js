const C='tiachop-v12';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./audio/en-index.json','./audio/en-pack.mp3','./audio/vi-index.json','./audio/vi-0.mp3','./audio/vi-1.mp3','./audio/vi-2.mp3','./audio/vi-3.mp3','./audio/vi-4.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&(x.startsWith('tiachop-')||x.startsWith('cubong-'))).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* chỉ lưu tệp của app (kể cả gói âm thanh tiếng Anh); mô hình AI do thư viện tự lưu */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.get('range'))return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return res}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
