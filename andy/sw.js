
// Service Worker 已暂时禁用以解决 404 缓存问题
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // 不进行拦截
});
