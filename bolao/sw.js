const cacheName="bolao-cache";

self.addEventListener("install",e=>{

e.waitUntil(

caches.open(cacheName).then(cache=>{

return cache.addAll([

"index.html",
"admin.html",
"style.css",
"script.js"

]);

})

);

});

self.addEventListener("fetch",e=>{

e.respondWith(

caches.match(e.request).then(response=>{

return response||fetch(e.request);

})

);

});