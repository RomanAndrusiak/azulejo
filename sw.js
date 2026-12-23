// Згенеровано tools/build.mjs — не редагуйте sw.js вручну
const V = 'b53893390e';
const CACHE = 'azulejo-' + V;
const FILES = [
 "./",
 "css/app.css",
 "data/decks.js",
 "data/grammar.js",
 "data/grammar1.js",
 "data/grammar2.js",
 "data/texts.js",
 "data/verbs.js",
 "fonts/onest-cyrillic.woff2",
 "fonts/onest-latin.woff2",
 "fonts/yeseva-cyrillic.woff2",
 "fonts/yeseva-latin.woff2",
 "icons/192.png",
 "icons/512.png",
 "icons/apple.png",
 "icons/icon.svg",
 "icons/maskable.png",
 "js/app.js",
 "js/auth.js",
 "js/config.js",
 "js/conj.js",
 "js/dict.js",
 "js/grammar.js",
 "js/reader.js",
 "js/settings.js",
 "js/speech.js",
 "js/srs.js",
 "js/stats.js",
 "js/store.js",
 "js/study.js",
 "js/sync.js",
 "js/util.js",
 "js/words.js",
 "manifest.webmanifest"
];

self.addEventListener('install', (e) => {
  // cache: 'reload' — щоб у нову версію не потрапили старі файли з HTTP-кешу
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('azulejo-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
