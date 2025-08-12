const CACHE_NAME = "call-reminder-v1";
const urlsToCache = [
  "/Call_Remainder/",
  "/Call_Remainder/index.html",
  "/Call_Remainder/style.css",
  "/Call_Remainder/script.js",
  "/Call_Remainder/manifest.json",
  "/Call_Remainder/Assets/icon.png",
  "/Call_Remainder/Assets/icon_2.png",
  "/Call_Remainder/Assets/Empty.png",
  "/Call_Remainder/Assets/call.svg",
  "/Call_Remainder/Assets/clear.svg"
];

// Install service worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch files from cache or network
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
