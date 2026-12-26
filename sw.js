// Gör appen tillgänglig utan internet. Höj versionen när filerna ändras.
const CACHE = "adhkar-v77";
// Nattens ljud ligger i en egen cache som appen fyller när nattfliken slås på.
const NIGHT = "adhkar-night-1";
const FILES = [
  "./", "index.html", "app.js", "data.js", "finish.js", "audio/audio.js", "manifest.webmanifest",
  "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/marcellus-latin-400-normal.woff2", "fonts/cormorant-garamond-latin-500-normal.woff2", "fonts/cormorant-garamond-latin-600-normal.woff2", "fonts/cormorant-garamond-latin-700-normal.woff2", "fonts/cormorant-garamond-latin-500-italic.woff2",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/favicon-32.png",
  "audio/adada.mp3", "audio/afini.mp3", "audio/afw.mp3", "audio/alim.mp3", "audio/bika.mp3", "audio/bika-m.mp3", "audio/bismillah.mp3", "audio/fitra.mp3", "audio/hasbi.mp3", "audio/hayy.mp3", "audio/ilm.mp3", "audio/istighfar.mp3", "audio/kalimat.mp3", "audio/khayr.mp3", "audio/kursi.mp3", "audio/mulk.mp3", "audio/nima.mp3", "audio/ikhlas.mp3", "audio/falaq.mp3", "audio/nas.mp3", "audio/raditu.mp3", "audio/salat.mp3", "audio/subhan100.mp3", "audio/tahlil.mp3", "audio/tawba.mp3", "audio/ushhiduk.mp3"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== NIGHT).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const sameOrigin = new URL(e.request.url).origin === location.origin;
  // Nätet först och utan webbläsarens mellanlagring, så att nya versioner syns direkt. Cachen används offline.
  const req = sameOrigin ? new Request(e.request, { cache: "no-cache" }) : e.request;
  e.respondWith(
    fetch(req).then((r) => {
      if (r.ok && sameOrigin) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
