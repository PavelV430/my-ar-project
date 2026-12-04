const CACHE_NAME = 'ar-monitor-v1';
const ASSETS = [
  './',
  './index.html',
  './aframe.min.js',
  './mindar-image-aframe.prod.js',
  './Monitor.glb',
  './targets.mind',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Установка: кешируем все файлы
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Активация: удаляем старые кеши, если версия обновилась
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Перехват запросов: сначала ищем в кеше, если нет — идём в сеть
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});