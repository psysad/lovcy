// Хранит копию игры, чтобы она открывалась даже без интернета
const C='game-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll([
  './','index.html',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js']))));
self.addEventListener('fetch',e=>e.respondWith(
  fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
