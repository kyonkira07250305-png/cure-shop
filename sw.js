'use strict';

const CACHE = 'cure-shop-showcase-v15';
const SHELL = [
  './',
  './index.html',
  './shop.js?v=showcase-v15',
  './manifest.json',
  './assets/cure-logo.jpg',
  './assets/cure-home-aqua.jpg',
  './assets/cure-product-showcase.webp',
  './assets/milky-lotion.jpg',
  './assets/premium-cream.jpg',
  './assets/serum.png',
  './assets/vc-serum-31.svg',
  './assets/bo-vc31-set.jpg',
  './assets/mesoceutical-3piece-set.jpg',
  './assets/control-wash.jpg',
  './assets/shiratama-bright.jpg',
  './assets/b3-serum.jpg',
  './assets/fa-serum-advanced.jpg',
  './assets/nano-white-serum.webp',
  './assets/stemcycle-essence-lotion.webp',
  './assets/lotion.png',
  './assets/mask.png',
  './assets/uv.png',
  './assets/cleanse.png',
  './assets/wash.png',
  './assets/cure-glass-192.png',
  './assets/cure-glass-512.png',
  './assets/cure-glass-180.png',
  './assets/cure-glass-32.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
