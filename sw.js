const CACHE_NAME = 'ava-sima-v7';

const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/favicon.svg',
  './assets/icons/icon-192.svg',
  './assets/icons/icon-512.svg',
  './assets/icons/icon-maskable.svg',
  './assets/logos/iran-intl.svg',
  './assets/logos/bbc-persian.svg',
  './assets/logos/voa-persian.svg',
  './assets/logos/radio-farda.svg',
  './assets/logos/afghanistan-intl.svg',
  './assets/logos/irane-farda.svg',
  './assets/logos/euronews.svg',
  './assets/logos/dw-persian.svg',
  './assets/logos/radio-zamaneh.svg',
  './assets/logos/traditional-music.svg',
  './assets/logos/persiana-music.svg',
  './assets/logos/persian-music.svg',
  './assets/logos/persian-classic.svg',
  './assets/logos/azeri-music.svg',
  './assets/logos/turkish-music.svg',
  './assets/logos/irib-varzesh.svg',
  './assets/logos/irib-tv3.svg',
  './assets/logos/persiana-sports.svg',
  './assets/logos/irib-mostanad.svg',
  './assets/logos/persiana-docs.svg',
  './assets/logos/irib-tv.svg',
  './assets/logos/cinema.svg',
  './assets/logos/kids.svg',
  './assets/logos/world-news.svg',
  './assets/logos/intl-radio.svg',
];

const STREAM_PATTERNS = [
  /\.m3u8(\?|$)/i,
  /\.ts(\?|$)/i,
  /\.mp3(\?|$)/i,
  /\.aac(\?|$)/i,
  /\.ogg(\?|$)/i,
  /\.m4s(\?|$)/i,
  /\.mp4(\?|$)/i,
  /youtube\.com/i,
  /googlevideo\.com/i,
];

function isLiveStreamRequest(url) {
  return STREAM_PATTERNS.some((pattern) => pattern.test(url));
}

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL_ASSETS))
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = request.url;
  // Never intercept live audio/video streams or cross-origin media
  if (isLiveStreamRequest(url)) return;

  const isSameOrigin = url.startsWith(self.location.origin);
  if (!isSameOrigin) return;

  // Network-first bypassing HTTP cache so PWA always gets latest deployed assets
  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
