const CACHE_NAME = 'islamic-site-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/pages/index.html',
    '/css/style.css',
    '/js/gallery.js',
    '/js/service-worker.js',
    '/pages/quran-reader.html',
    '/pages/tasbih.html',
    '/pages/qibla.html',
    '/pages/asma-allah.html',
    '/pages/calendar.html',
    '/pages/zakat.html',
    '/pages/nawawi-40.html',
    '/pages/prayer-guide.html',
    '/pages/prophet-biography.html',
    '/pages/prophet-stories.html',
    '/pages/routine-tracker.html',
    '/pages/aqeedah.html',
    '/pages/duas.html',
    '/pages/athkar.html',
    '/pages/prayer.html',
    '/pages/prophet-names.html',
    '/pages/islamic-art.html',
    '/pages/quran.html',
    '/manifest.json'
];

// Install service worker
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch service worker
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});

// Activate service worker
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
