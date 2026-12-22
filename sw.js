/* 전기기능사 어드벤처 — 폰에 저장해 두기 (서비스 워커)
   - 인터넷이 되면 항상 새 버전을 먼저 받아 보고(3초 넘으면 저장된 것으로), 받은 것은 다시 저장
   - 인터넷이 안 되면 저장된 것으로 실행
   - 버전을 올릴 때 CACHE 이름을 바꾸면 옛 저장본은 지워짐 */
const CACHE = 'ngadv-v3.7';
const CORE = ['./', 'index.html', 'game.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png', 'img/qr.svg', 'img/pt-black.woff2', 'img/pt-bold.woff2',
  'img/squirrel.webp', 'img/bear.webp', 'img/raccoon.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('ngadv-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// 새것 받기 + 저장
const getNet = req => fetch(req).then(r => {
  if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
  return r;
});
// 새것을 먼저 기다리되, 3초가 넘거나 실패하면 저장된 것으로 (저장된 게 없으면 계속 기다림)
async function netFirst(req) {
  const net = getNet(req);
  const first = await Promise.race([net.catch(() => 'err'), new Promise(r => setTimeout(r, 3000, 'slow'))]);
  if (first !== 'slow' && first !== 'err') return first;
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  try { return await net; } catch (e) { return (await caches.match('index.html')) || Response.error(); }
}

self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  // 글꼴(구글 폰트): 한 번 받으면 저장된 것 사용
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(req).then(h => h || fetch(req).then(r => {
      const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r;
    })));
    return;
  }
  if (u.origin !== location.origin) return;   // Firebase 등 다른 곳은 그대로
  // 지난 버전 파일은 저장하지 않음
  if (u.pathname.includes('/versions/')) return;
  e.respondWith(netFirst(req));
});
