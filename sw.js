// Pedal Presets without internet: keeps a copy of the app on the device.
// With internet the published version is always the one that opens, and it is saved for later.
// Without it, or if it takes longer than WAIT, the saved copy opens.
// Publishing a new index.html needs no change here.
const CACHE = 'pedal-presets-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
const WAIT = 3000;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })));
    await saveFonts(cache).catch(() => {}); // the app also works without them
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Only our own old copies: other apps may live in this same domain
    for (const name of await caches.keys()) if (name.startsWith('pedal-presets-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

// The page links a style sheet of Google, which lists the font files
async function saveFonts(cache) {
  const html = await (await cache.match('./')).text();
  const css = html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0].replaceAll('&amp;', '&');
  if (await cache.match(css, { ignoreVary: true })) return;
  const res = await fetch(css);
  const latin = (await res.clone().text()).split('@font-face').filter(f => f.includes('U+0000-00FF'));
  await cache.addAll([...new Set(latin.map(f => f.match(/url\((https:[^)]+)\)/)[1]))]);
  await cache.put(css, res); // last, when its files are already here
}

self.addEventListener('fetch', (e) => {
  const { request } = e, url = new URL(request.url), scope = new URL(self.registration.scope);
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    if (url.origin === scope.origin && [scope.pathname, scope.pathname + 'index.html'].includes(url.pathname)) e.respondWith(openPage(e));
  } else if (FONTS.test(url.href)) {
    e.respondWith(openFile(e, true));
  } else if (url.href.startsWith(scope.href)) {
    e.respondWith(openFile(e, false));
  }
});

async function openPage(e) {
  const cache = await caches.open(CACHE), saved = await cache.match('./');
  const published = fetch(e.request, { cache: 'no-cache' }).then(async (res) => {
    if (res.ok && res.type === 'basic') await cache.put('./', res.clone());
    return res;
  });
  if (!saved) return published;
  e.waitUntil(published.catch(() => {})); // if it arrives late, it is saved for the next time
  const res = await Promise.race([published.catch(() => null), new Promise(r => setTimeout(r, WAIT, null))]);
  return res && (res.ok || res.type === 'opaqueredirect') ? res : saved;
}

// Saved copy first. `fixed`: its address changes when its content does, so there is nothing to check
async function openFile(e, fixed) {
  const cache = await caches.open(CACHE), saved = await cache.match(e.request, { ignoreVary: true });
  if (saved && fixed) return saved;
  const published = fetch(e.request).then(async (res) => {
    if (res.ok) await cache.put(e.request, res.clone());
    return res;
  });
  if (!saved) return published;
  e.waitUntil(published.catch(() => {}));
  return saved;
}
