const F=['./','index.html','manifest.json','icon.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.oninstall=e=>e.waitUntil(caches.open('fg63').then(c=>c.addAll(F)));
self.onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
