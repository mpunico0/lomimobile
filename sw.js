const staticCacheName = 'site-static-v1';
const assets = [
  '/',
  'index.html',
  'app.js',
  'navbuttons.js',
  'style.css',
  'navigation.css',
  'homepage.css',
  'assets/23.png',
  'assets/alarm.svg',
  'assets/circle.svg',
  'assets/clock.svg',
  'assets/dnd.svg',
  'assets/eye.svg',
  'assets/galley.png',
  'assets/icon.ico',
  'assets/logo.png',
  'assets/logo144.png',
  'assets/pyramid.svg',
  'assets/triangle.svg',
  'assets/wallpaper.jpg',
  'assets/wifi.svg',
  'HarmonyOS_Sans/HarmonyOS_Sans_Regular.tff'
]

self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(staticCacheName).then(cache => {
    cache.addAll(assets)
  }))
})

self.addEventListener('activate', evt => {
  evt.waitUntil(
    cache.keys().then(keys =>{
        return Promise.all(keys.filter(key => key !== staticCacheName).map(key => caches.delete(key))
    )
    })
  )
})

self.addEventListener('fetch', evt => {
  evt.respondWith(
    caches.match(evt.request).then(cacheRes => {
      return cacheRes || fetch(evt.request);
    })
  )
})

