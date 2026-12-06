'use strict';
const cacheName = 'galaxy-gift-v1:' + self.registration.scope;
const base = new URL('./', self.location.href);
const index = new URL('index.html', base).href;
const manifest = new URL('manifest.webmanifest', base).href;
self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([new Request(base.href, {cache:'force-cache'}), manifest])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    const path = url.origin + url.pathname;
    if (event.request.method !== 'GET' || url.origin !== base.origin || ![base.href, index, manifest].includes(path)) return;
    event.respondWith(caches.open(cacheName).then(async cache => {
        const cached = await cache.match(path === index ? base.href : path);
        return cached || fetch(event.request);
    }));
});
