// Saves the whole app on the phone, so it works with no internet.
const C='xmas-quiz-v7',F=['./','index.html','questions.js','sounds.js','buzz-net.js','buzz-host.js','qr.js','buzz.html','figtree.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const seq=(p,n)=>[...Array(n).keys()].map(i=>p+i),ART=[...seq('big/f',10),...seq('big/s',10),...seq('b',18),...seq('big/b',18),'xmas','gk','music','winner','friends','got','tvd','bluey','football','kpop','anime','disney','potter','gaming','heroes','telly','food','emoji','stand','closest','clues','charades','hum','name3','buzz'].map(x=>`art/${x}.webp`);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F.map(f=>new Request(f,{cache:'reload'})));
  await Promise.allSettled(ART.map(f=>c.add(f)))}).then(()=>self.skipWaiting()))); // a missing picture never stops the app
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('xmas-quiz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
