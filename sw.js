const CACHE = 'pixel-v1';
const FILES = ['./', './textfff.html', './manifest.json', './icon.svg'];
const EXTERNAL = ['https://cdn.tailwindcss.com/', 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Cairo:wght@600;700&display=swap'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled([
  ...FILES.map((f) => c.add(f)),
  ...EXTERNAL.map((u) => fetch(u, { mode: 'no-cors' }).then((r) => c.put(u, r))),
]))));
// network first, saved copy when offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
