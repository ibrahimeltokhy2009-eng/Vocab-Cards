/* ============================================================
   Service worker — keeps a copy of the app on the device so it
   opens with no internet connection.

   You do not need to change anything here. The only thing to
   remember: if you edit index.html and upload the new version,
   change the version number below (v1 -> v2). That tells the
   browser to download the new files.
   ============================================================ */

const CACHE_NAME = "vocab-cards-v2";

/* Every file the app needs while offline. */
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192_2.png",
  "./icon-512_3.png"
];

/* 1) INSTALL: download all the files and put them in the cache. */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(FILES_TO_CACHE);
      })
      .then(function () {
        return self.skipWaiting();   // start using this version right away
      })
  );
});

/* 2) ACTIVATE: delete caches from older versions of the app. */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (names) {
        return Promise.all(names.map(function (name) {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
          return null;
        }));
      })
      .then(function () {
        return self.clients.claim();  // take control of open pages
      })
  );
});

/* 3) FETCH: answer from the cache first, then try the network.
      This is why the app still opens when the phone is offline. */
self.addEventListener("fetch", function (event) {
  const request = event.request;

  // Only handle simple page/file requests from this same site.
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;

      return fetch(request)
        .then(function (response) {
          // Keep a copy of anything new we download.
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
          return response;
        })
        .catch(function () {
          // Offline and not in the cache: show the app page anyway.
          if (request.mode === "navigate") {
            return caches.match("./index.html").then(function (page) {
              return page || Response.error();
            });
          }
          return Response.error();
        });
    })
  );
});
