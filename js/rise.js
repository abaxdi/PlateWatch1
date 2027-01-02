/* Wildtide Zoo — a wild plot comes out of the sea (c346, council c344 Economy #2). On Amber Island the last plots grow where there is water. Each took four to five visits, and until the last point its place was open sea: of 72 visits after day 56 25 ended with nothing new to see.
   Now the place shows what was given: a small bank of sand at a quarter of its points, a larger one at half, the ground of its landscape with its first plants at three quarters, then the plot as before.
   The picture changes once the sheet is closed and the view is there; the view goes there once in a while, else it changes where it is. A tap on the bank opens the wild projects. Nothing is kept: all of it follows from the points. Loaded after plot.js, which fades the old picture into the new one. */
(function (Z) {
  const T = Z.CFG.tile, C = Z.CFG, R = Z.R, now = () => performance.now(), F = [0, .62, 1, 1.18];
  let SH = null /* what the picture shows: { s, key, step } */, went = -1e9, hold = null, memo = {};
  const real = () => { const s = Z.S; if (!Z.isle || Z.visiting || !s || !s.stats || s.land) return null; const v = Z.ver + '|' + s.stats.wlPts + '|' + s.stats.wlPick + '|' + s.chunks.length; if (memo.s === s && memo.v === v) return memo.q; let q = null; if (!Z.nextChunk()) { const w = Z.wildNext(s); if (w && w.rise && !w.res) q = { key: w.key, kind: w.kind, step: Math.max(0, Math.min(3, Math.floor(4 * w.have / w.need + 1e-6))) }; } memo = { s, v, q }; return q; };
  R.riseShown = () => { const q = real(); if (!q) { SH = null; return null; } if (!SH || SH.s !== Z.S || SH.key !== q.key || SH.step > q.step) SH = { s: Z.S, key: q.key, step: q.step }; const k = hold == null ? SH.step : hold; return k ? { key: q.key, kind: q.kind, step: k, f: F[k] } : null; };
  // the bank in the sea: the next plot one can buy, else the wild one under way
  R.bank = () => { if (Z.visiting || Z.S.land) return null; const k = Z.nextChunk(); return k ? { key: k, step: 0, f: 1 } : R.riseShown(); };
  // from one step to the next: the picture as it was fades, foam runs round it
  const grow = q => { const was = SH.step; if (R.landRise && !R.calm) R.landRise(q.key, on => { hold = on ? was : null; }); SH.step = q.step; Z.ver++; if (Z.sfx && Z.sfx.pop) Z.sfx.pop(); };
  const free = () => { const K = R.lineKit, sh = document.querySelector('#sheet'); return K && K.idle() && (!sh || sh.hidden) && now() - Math.max(R.tapT || -1e9, R.touchT || -1e9) > 350; };
  R.riseTick = () => { const q = real(); if (!q || !SH || SH.s !== Z.S || SH.key !== q.key || q.step <= SH.step) return; if (R.calm) return grow(q); if (!free()) return; const n = C.chunk, [cx, cy] = q.key.split(',').map(Number), x = (cx + .5) * n * T, y = (cy + .5) * n * T, p = R.toScreen(x, y), here = p.x > 40 && p.x < innerWidth - 40 && p.y > 150 && p.y < innerHeight - 130; if (here) return grow(q); if (now() - went < 6e5) { SH.step = q.step; Z.ver++; return; } /* a player who gives ten times in a row is not led away ten times */
    went = now(); const s = Z.S, b = R.findBack = { ...R.cam }; R.glide(x, y, 600); setTimeout(() => { if (Z.S !== s || R.findBack !== b) return; const w = real(); if (w && SH && SH.key === w.key && w.step > SH.step) grow(w); R.wayBack('findBack', 1500); }, 680); };
  { const o = R.openTick; R.openTick = () => { if (o) o(); R.riseTick(); }; }
})(window.Z);
