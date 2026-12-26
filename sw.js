// Offline helper for Little Jar. The newest copy is used when the internet answers within 1.5 seconds, otherwise the
// saved copy opens (net.js). Saved data is never touched here. When the file list changes, bump CACHE.
importScripts('net.js');
const CACHE = 'little-jar-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './guard.js', './feedback.js', './net.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'])).then(() => self.skipWaiting())));
// Drops older copies of this app only; the other apps share the same web address
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('little-jar-v') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === self.location.origin) e.respondWith(netFirst(e, CACHE, { ignoreSearch: true }));
});
