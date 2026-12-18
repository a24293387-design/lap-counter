const CACHE_NAME = 'lap-counter-v1';
// 要快取的檔案清單（./ 代表首頁 index.html）
const ASSETS_TO_CACHE = [
  './',
  './index.html'
];

// 1. 安裝階段：把網頁存進快取
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// 2. 啟用階段：清除舊版快取（方便未來更新）
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// 3. 攔截請求：離線時直接從快取讀取
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // 如果快取裡有就直接給，沒有才上網抓
      return cachedResponse || fetch(event.request);
    })
  );
});