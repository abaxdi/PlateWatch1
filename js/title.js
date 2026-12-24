/* Wildtide Zoo — the title page (c281, the owner's wish). The page itself is in index.html and css/game.css, the pictures in img/ (tools/title.mjs paints them).
   index.html counts the scripts as they arrive; from here on the bar follows the first pictures of the zoo, so nothing pops up later on the lawn.
   A new player gets a Play button, everyone else goes straight in. Loaded last. */
(function (Z) {
  const T = window.TTL, el = document.getElementById('title'); if (!T || !el || T.err /* a script is missing: only 'Try again' is left (c282, c281 QA #1) */) return; T.shut(true);
  const A = Z.art, bar = el.querySelector('.tbar'), go = el.querySelector('.tplay'), snd = el.querySelector('.tsnd'), t1 = performance.now(), fresh = !Z.root().habs.length && Z.root().lvl < 2 && !Z.loadFailed; let quiet = 0, done = false; T.taken = true;
  const leave = () => { if (T.gone) return; T.gone = true; el.classList.add('out'); setTimeout(() => { T.shut(false); /* c285 (c284 QA #3): Play lies right over the Shop button, a double tap opened it unseen */ el.remove(); document.documentElement.classList.remove('ttl'); }, 380); setTimeout(() => { for (const f of T.q.splice(0)) f(); }, 160); };
  const ready = () => { if (done) return; done = true; T.set(1); if (!fresh) return void setTimeout(leave, 180); setTimeout(() => { bar.hidden = true; go.hidden = false; snd.hidden = false; snd.setAttribute('aria-pressed', !!Z.sfx.on); if (window === window.top) go.focus({ preventScroll: true }); }, 220); };
  snd.addEventListener('click', () => { Z.sfx.set(!Z.sfx.on); snd.setAttribute('aria-pressed', !!Z.sfx.on); }); // c282 (c281 FTUE #2)
  go.addEventListener('click', () => { if (Z.sfx) Z.sfx.pop(); leave(); });
  const id = setInterval(() => { const n = performance.now(); quiet = A.baked ? 0 : quiet + 1; const k = Math.min(1, quiet / 5); T.set(.7 + .3 * Math.max(k, Math.min(.9, (n - t1) / 2600))); if ((quiet >= 5 && n - T.t0 > 1100) || n - t1 > 2600) { clearInterval(id); ready(); } }, 60);
})(window.Z);
