// Guarda o app no aparelho para abrir sem internet. web_build.js preenche VERSAO e ARQUIVOS.
const VERSAO = '25afa0245c9b', ARQUIVOS = ["./","assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/assets/fonts/roboto-bold.ttf","assets/assets/fonts/roboto-medium.ttf","assets/assets/fonts/roboto-regular.ttf","assets/assets/fonts/robotocondensed-bold.ttf","assets/fonts/MaterialIcons-Regular.otf","assets/packages/cupertino_icons/assets/CupertinoIcons.ttf","assets/packages/flutter_local_notifications_web/web/notifications_service_worker.js","assets/packages/material_ui/shaders/ink_sparkle.frag","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","canvaskit/canvaskit.js","canvaskit/canvaskit.wasm","favicon.png","flutter.js","flutter_bootstrap.js","icons/Icon-192.png","icons/Icon-512.png","icons/Icon-maskable-192.png","icons/Icon-maskable-512.png","icons/apple-touch-icon.png","main.dart.js","manifest.json","version.json"];
const CACHE = 'ficha-' + VERSAO;
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('ficha-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
