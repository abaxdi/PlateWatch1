/* Wildtide Zoo — the game opens without a network (c274, council c272 FTUE #2).
   The server is always asked first. Only when it cannot be reached comes the last copy that had loaded completely.
   No time limit, on purpose: a slow answer must not mix old and new files. */
const NEXT = 'wildtide-next', LAST = 'wildtide-last', offline = new Set(), torn = new Set(); // torn: pages that got some files from the server and some from the copy
const key = r => { const u = new URL(r.url || r); u.search = ''; u.hash = ''; if (u.pathname.endsWith('/')) u.pathname += 'index.html'; return u.href; };
const last = async k => (await caches.open(LAST)).match(k);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, page = r.mode === 'navigate'; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const k = key(r);
    if (!page && offline.has(e.clientId)) { const c = await last(k); if (c) return c; } // a page that came from the copy gets everything from it
    try {
      const a = await fetch(r); if (page) offline.delete(e.resultingClientId);
      if (a.ok && a.type === 'basic') { const b = a.clone(); e.waitUntil(caches.open(NEXT).then(c => c.put(k, b)).catch(() => {})); }
      return a;
    } catch (x) { const c = await last(k); if (!c) throw x; if (page) offline.add(e.resultingClientId); else torn.add(e.clientId); return c; }
  })());
});
// the page says that everything has loaded and runs: now the files of this load are the copy to fall back on
self.addEventListener('message', e => { if (e.data !== 'loaded' || (e.source && (offline.has(e.source.id) || torn.has(e.source.id)))) return; e.waitUntil((async () => { const n = await caches.open(NEXT), l = await caches.open(LAST); for (const q of await n.keys()) { const a = await n.match(q); if (a) await l.put(q, a); } })()); });
