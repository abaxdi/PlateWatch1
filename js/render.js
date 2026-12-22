/* Wildtide Zoo — world rendering, camera, input. */
(function (Z) {
  const C = Z.CFG, T = C.tile;
  const HALF = { ape: 1.05, quad: 1.15, hopper: .9, bird: .7, seal: 1.1, turtle: .9, cetacean: 1.3, shark: 1.15, whale: 1.2 /* c125 Art #3: the 168h trophy reads big (was 1.6) */ };
  const rnd = Math.random.bind(Math); // render's own randomness: never consumes the seeded game/bot RNG (keeps playtests deterministic)
  const R = Z.R = { cam: { x: 0, y: 0, z: 1 }, fx: [], visitors: [], placing: null, hover: null, bump: {}, pops: [] };
  let cv, c, W = 0, H = 0, dpr = 1, dpr0 = 1; /* c174 (perf): dpr0 is the device's ratio without the adaptive scale, used for every baked sprite and floor, so a resolution step does not re-bake them all */

  // isometric projection: game logic stays on the square grid (world px = grid * T); the screen shows it as 2:1 diamonds
  const K1 = .75, K2 = .375, ANI = 1.25; // iso tile = 96 x 48 px; animals drawn 25% larger than on the old flat map
  const P = R.iso = (wx, wy) => ({ x: (wx - wy) * K1, y: (wx + wy) * K2 });
  const unP = (ix, iy) => ({ x: (ix / K1 + iy / K2) / 2, y: (iy / K2 - ix / K1) / 2 });
  R.init = canvas => {
    cv = canvas; c = cv.getContext('2d', { alpha: false }); /* c179 (perf): every frame paints the whole canvas (the baked ground starts with the sea), so it can be opaque: cheaper to composite */
    const fit = () => { dpr0 = Math.min(window.devicePixelRatio || 1, 2); dpr = dpr0 * (R.rs || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; R.clampCam(); };
    new ResizeObserver(fit).observe(cv); fit(); R.refit = fit;
    R.cam.z = 1; R.centerOn(10 * T, 10 * T); // phones too: the first animals must be readable; pinch out to see more
    if (W < 600) R.cam.y -= 40 / R.cam.z; // frame the start plot between the HUD/goals and the bottom bar
    if (Z.S && Z.S.habs.length >= 6) { const h = Z.S.habs.reduce((a, q) => q.id > a.id ? q : a), p = Z.SP[h.sp]; if (p) { if (W < 600) R.cam.z = .8; R.centerOn((h.x + p.w / 2) * T, (h.y + p.h / 2) * T); } } /* c226 (c224 Advocate #1): a zoo with six pens or more opens on its newest one, not on the day-one corner */
    input(); requestAnimationFrame(loop);
  };
  R.centerOn = (wx, wy) => { if (R.padB) { R.liftY = null; R.dragSince = false; } /* c146 QA #2: a goal that moves the camera starts a fresh lift */ const p = P(wx, wy); R.cam.x = p.x - W / 2 / R.cam.z; R.cam.y = p.y - H / 2 / R.cam.z; R.clampCam(); };
  // c223 (c221 FTUE #1): on phones the view returns to the pens after a look at the new plot, unless the player moved it
  R.backTo = ms => { const x0 = R.cam.x, y0 = R.cam.y, z0 = R.cam.z; setTimeout(() => { const H1 = Z.S.habs, ok = () => !R.placing && !Z.visiting && R.cam.z === z0; if (!H1.length || !ok() || Math.abs(R.cam.x - x0) + Math.abs(R.cam.y - y0) > 2) return; const near = H1.slice().sort((a, b) => Z.habLeft(a) - Z.habLeft(b)).slice(0, 4); let mx = 0, my = 0; for (const h of near) { const p = Z.SP[h.sp]; mx += (h.x + p.w / 2) * T / near.length; my += (h.y + p.h / 2) * T / near.length; } R.centerOn(mx, my); const x1 = R.cam.x, y1 = R.cam.y, t0 = performance.now(); R.cam.x = x0; R.cam.y = y0; let lx = x0, ly = y0; const go = () => { if (!ok() || Math.abs(R.cam.x - lx) + Math.abs(R.cam.y - ly) > 1) return; const k = Math.min(1, (performance.now() - t0) / 450), e = k * k * (3 - 2 * k); R.cam.x = lx = x0 + (x1 - x0) * e; R.cam.y = ly = y0 + (y1 - y0) * e; if (k < 1) requestAnimationFrame(go); }; go(); }, ms); };
  R.clampCam = () => {
    if (!isFinite(R.cam.x) || !isFinite(R.cam.y) || !(R.cam.z > 0)) { console.error('camera was not a number; reset'); R.cam.z = R.cam.z > 0 ? R.cam.z : 1; const p = P(10 * T, 10 * T); R.cam.x = p.x - W / 2 / R.cam.z; R.cam.y = p.y - H / 2 / R.cam.z; }
    // pan limits follow the island (owned plots + the one being built + the next one), not the whole map: the zoo can't be lost at sea
    const z = R.cam.z, m = 2 * T, n = C.chunk, ks = Z.S ? [...Z.S.chunks, Z.S.land && Z.S.land.key, Z.nextChunk && Z.nextChunk()].filter(Boolean) : ['0,0'];
    let l = 1e9, r = -1e9, tp = 1e9, b = -1e9;
    for (const k of ks) { const [cx, cy] = k.split(',').map(Number); for (const [a, d] of [[cx, cy], [cx + 1, cy], [cx, cy + 1], [cx + 1, cy + 1]]) { const q = P(a * n * T, d * n * T); l = Math.min(l, q.x); r = Math.max(r, q.x); tp = Math.min(tp, q.y); b = Math.max(b, q.y); } }
    l -= m; r += m; tp -= m * 2; b += m; const bp = b + (R.padB || 0) / z; // c137 QA #1: an open panel adds room below the island (bp), so a front pen can be lifted above it; c140 QA #1: centring ignores it
    // an island smaller than the screen is centred instead of pinned to a corner
    R.cam.x = r - l < W / z ? (l + r) / 2 - W / 2 / z : Math.min(Math.max(R.cam.x, l), r - W / z);
    R.cam.y = b - tp < H / z && !R.padB ? (tp + b) / 2 - H / 2 / z : Math.min(Math.max(R.cam.y, Math.min(tp, (tp + b) / 2 - H / 2 / z)), Math.max(bp - H / z, (tp + b) / 2 - H / 2 / z));
  };
  const toIso = (sx, sy) => ({ x: sx / R.cam.z + R.cam.x, y: sy / R.cam.z + R.cam.y });
  R.toWorld = (sx, sy) => { const i = toIso(sx, sy); return unP(i.x, i.y); };
  R.toScreen = (wx, wy) => { const p = P(wx, wy); return { x: (p.x - R.cam.x) * R.cam.z, y: (p.y - R.cam.y) * R.cam.z }; };
  // where a pen's coin bubble sits (iso px): above the pen's back corner
  R.bubble = h => { const p = Z.SP[h.sp], q = P((h.x + p.w / 2) * T, (h.y + p.h / 2) * T); const y0 = q.y - K2 * (p.w + p.h) * T / 2 - 8, top = R.top && R.top[h.id]; const ap = p.zone !== 'ocean' && R.apos && R.apos[h.id]; let y = top != null ? Math.min(y0, top - 16) : y0; if (ap) y = Math.min(y, ap.y - 40); /* c88 Art #1 (c85): clear of the ×N badge at the feet */ return { x: q.x, y }; };

  const floatIso = (x, y, text, color, icon, delay, big) => { const t0 = performance.now() + (delay || 0); // floats near each other stack 28px apart
    const kb = R.bubK ? R.bubK() : 1, n = R.fx.filter(f => t0 - f.t0 < 1400 && Math.abs(f.wx - x) < 70 * kb && Math.abs(f.wy0 - y) < 60 * kb).length; /* c67 Art #3: any live float nearby pushes the next one up; c137 (c134 Art #2): spacing scales when zoomed out */
    R.fx.push({ wx: x, wy0: y, wy: y - n * 28 * kb, text, color, icon, t0, big }); };
  const sparkText = (s, x, y, fs) => { if (s[0] !== '✨') return c.fillText(s, x, y); const t = s.slice(1), w = c.measureText(t).width, k = fs * .56; c.fillText(t, x + k * 1.05, y); Z.art.spark(c, x - w / 2 - k * .45, y - fs * .06, k); }; /* c217 (c215 Art #1): the rare mark is drawn, not a system emoji */
  R.floatBuilt = h => { const p = Z.SP[h.sp], q = P((h.x + p.w / 2) * T, (h.y + p.h / 2) * T); floatIso(q.x, q.y - Z.art.topU(p.art) * R.sizeOf(p, p.w, p.h, h.n || 1, p.art) * p.art.s - (p.zone === 'ocean' ? TANK_H : 0) - 6, 'Built!', '#ffd23f', null, R.born && R.born.id === h.id ? R.LAND : 0, true); }; /* c222 (c221 Art #3): above the new animal's head, not over its face */
  R.float = (wx, wy, text, color, icon, delay, big) => { const p = P(wx, wy); floatIso(p.x, p.y - 30, text, color, icon, delay, big); };
  // collect feedback: animals hop, the coin bubble pops into sparks
  R.collected = (o, coins, xp) => { const b = R.bubble(o.o); R.bump[o.o.id] = performance.now(); R.pops.push({ x: b.x, y: b.y, t0: performance.now() });
    floatIso(b.x, b.y - 22, '+' + fmt(coins), '#ffd23f', 'coin'); if (xp && xp >= Z.xpNeed(Z.S.lvl) * .005) floatIso(b.x, b.y - 50, '+' + fmt(xp) + ' XP', '#7fe3ff', null, 220); /* c143 Slop #2: formatted, and only when it is a visible share of the level */ /* c89 Art #3: rewards start above the timer pill */
    R.flyCoins((b.x - R.cam.x) * R.cam.z, (b.y - R.cam.y) * R.cam.z, coins > 0 ? 4 : 0); };
  // collect payoff: a few coins fly from the bubble to the coin pill, which bumps when they land (c22 Art #2). Capped per burst.
  const ellNoR = (x, y, rx, ry, fill) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, 7); c.fill(); };
  R.cleanFx = (tr, w, coins) => { const now = performance.now(), q = P((tr.x + .5) * T, (tr.y + .5) * T); if (coins != null) R.coinHold = now + 720; /* c185 (c184 QA #2): the pill waits for these coins too */ R.pops.push({ scoop: tr.k || 0, x: q.x, y: q.y, t0: now }, { x: q.x, y: q.y - T * .2, t0: now + 200 }); if (coins != null) { R.float((tr.x + .5) * T, (tr.y + .5) * T, '+' + fmt(coins), '#ffd23f', 'coin', 200); const sp = R.toScreen((tr.x + .5) * T, (tr.y + .5) * T); setTimeout(() => R.flyCoins(sp.x, sp.y, 2), 200); } }; /* c176 (c172 Art #1): the scoop is seen first; the sparks, float and coins come 200 ms later, from the piece */ /* c172 (c168 Art #2): your own clean scoops the piece up and two coins fly home */
  R.flyCoins = (sx, sy, n) => { const cv = document.getElementById('world').getBoundingClientRect(); R.flyTo('coinPill', 'flycoin', cv.left + sx, cv.top + sy, n); };
  R.flyTo = (id, cls, px, py, n) => { const pill = document.getElementById(id); if (!pill || !n) return; if (id === 'coinPill' && !(performance.now() < (R.coinHold || 0) + 150)) R.coinHold = performance.now() + 520; /* c184: the pill's number waits for the first coin of a burst (later flights in the same burst do not push it back) */ const now = performance.now(), F = R.flyQ || (R.flyQ = {}), f = F[id] || (F[id] = { t: 0, n: 0 }); /* c167 (c165 Slop #1 / Art #1): coins and gems fly from any point on screen */
    if (now - f.t > 400) { f.t = now; f.n = 0; } const k = Math.min(n, 12 - f.n); if (k <= 0) return; f.n += k;
    const r = pill.getBoundingClientRect(), tx = r.left + 18, ty = r.top + r.height / 2;
    const img = (R.flyImg || (R.flyImg = {}))[cls] || (R.flyImg[cls] = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 48; const g = cv.getContext('2d'); if (cls === 'flygem') Z.art.gem(g, 24, 24, 19); else if (cls === 'flyheart') Z.art.heart(g, 24, 24, 17); else Z.art.coin(g, 24, 24, 19); return 'url(' + cv.toDataURL() + ')'; })()); /* c172 (c168 Style #2): the HUD's own inked coin and gem fly */
    for (let i = 0; i < k; i++) { const el = document.createElement('div'); el.className = cls; el.style.backgroundImage = img; const x0 = px + (Math.random() - .5) * 24, y0 = py + (Math.random() - .5) * 16;
      el.style.left = x0 + 'px'; el.style.top = y0 + 'px'; document.body.appendChild(el);
      const a = el.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${(tx - x0) * .45}px,${(ty - y0) * .45 + (ty < y0 - 80 ? -60 : 50)}px) scale(1.15)`, offset: .45 } /* c167: a flight along the HUD dips down, not off the screen */, { transform: `translate(${tx - x0}px,${ty - y0}px) scale(.7)` }], { duration: 520, delay: i * 45, easing: 'ease-in', fill: 'forwards' });
      a.onfinish = () => { el.remove(); const tg = document.getElementById(id) || pill; tg.classList.remove('bump'); void tg.offsetWidth; tg.classList.add('bump'); }; } }; /* c176: the target may have been redrawn (the visit bar) */
  R.pillFloat = (id, text, delay = 0, add = 0) => { const pill = document.getElementById(id); if (!pill || (Z.noSave && window.BOT)) return; setTimeout(() => { const P = R.pfl || (R.pfl = {}), o = P[id]; if (add && o && o.el.isConnected && performance.now() - o.t < 900) { o.n += add; add = o.n; text = '+' + fmt(o.n); o.el.remove(); } /* c167: points in a burst add up in one number */ const r = pill.getBoundingClientRect(), el = document.createElement('div'); el.className = 'pillfloat'; el.textContent = text; if (Z.sparkle) Z.sparkle(el); if (add) P[id] = { el, n: add, t: performance.now() }; el.style.left = (r.left + r.width / 2) + 'px'; el.style.top = (r.bottom - 12) + 'px'; document.body.appendChild(el); { const w = el.offsetWidth * 1.15 /* c219: its size at the top of the pop */; el.style.left = Math.min(innerWidth - w / 2 - 4, Math.max(w / 2 + 4, r.left + r.width / 2)) + 'px'; } /* c205 (c203 QA #2): a long chip stays on screen (the +1 try chip ran off a phone's edge) */ el.animate([{ transform: 'translate(-50%,-4px) scale(0)', opacity: 1 }, { transform: 'translate(-50%,0) scale(1.15)', opacity: 1, offset: .12 } /* c193 (c188 Art #3): grows in solid from nothing */, { transform: 'translate(-50%,0) scale(1)', opacity: 1, offset: .75 }, { transform: 'translate(-50%,6px) scale(0)', opacity: 1 }] /* c186 (c184 Art #3): shrinks away solid, no grey-yellow fade */, { duration: 1500, easing: 'ease-out', fill: 'forwards' }).onfinish = () => el.remove(); }, delay); }; /* c167: the number lands under the pill, not in a toast */

  /* ---------- visitors ---------- */
  const SHIRTS = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c', '#e67e22', '#ff6fa7'];
  const SKINS = ['#f5d0b5', '#e0ac85', '#c68863', '#8d5a3b', '#f1c8a8'];
  const HAIR = ['#2c1e14', '#6b4226', '#e2b65b', '#1b1b1b', '#a0522d'];
  R.lawnFree = (x, y) => { const lm = lawnMap(); return Z.unlocked(x, y) && lm.paved.wild(x, y) && !R.lawnProp(x, y) && !Z.S.trash.some(q => q.x === x && q.y === y); }; // c228: open lawn, nothing on it
  // c226 (c224 Style #1): the lawn's trees and tall cone bushes, found once per zoo state. They are baked into the lawn; one is drawn again in depth order only while a guest stands behind it, or always on the coast (foam runs behind the trunk). Drawing all of them every frame cost 7–12% fps
  R.talls = () => { if (R._tl && R._tl.s === Z.S && R._tl.v === Z.ver) return R._tl.l; const l = [], n = C.chunk, coast = (x, y) => [[1, 0], [0, 1], [1, 1], [2, 2]].some(([a, b]) => !Z.unlocked(x - a, y - b)); lawnMap(); for (const key of Z.S.chunks) { const [cx, cy] = key.split(',').map(Number); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = cx * n + x, gy = cy * n + y; if (cellK(gx, gy) >= .25 || !R.lawnTall(gx, gy)) continue; const hv0 = hash(gx + 11, gy + 29), hv = hv0 * .45, q = P((gx + .5) * T, (gy + .5) * T), TT = T * (1 + hv0 * .4);
      if (gx % 3 === 1 && gy % 3 === 1) l.push({ gx, gy, sea: coast(gx, gy), id: 'tree', cx: q.x, y: q.y, x: q.x - TT / 2, ty: q.y - TT * 1.1, S: TT * 1.05, v: (hv0 * 97 | 0) % 3, mir: 0 });
      else if ((hv * 311 | 0) % 3 === 2) { const jx = (hash(gx * 5 + 1, gy * 3) - .5) * .4 * T, jy = hash(gy * 7, gx * 2 + 5) * .1 * T, TB = TT * (.85 + hash(gx * 3 + 7, gy * 11 + 2) * .25), bx = q.x + jx; l.push({ gx, gy, sea: coast(gx, gy), id: 'bush', cx: bx, y: q.y + jy, x: bx - TB / 2, ty: q.y + jy - TB * .85, S: TB, v: (hv * 97 | 0) % 3 + 6, mir: (hv * 1e4 | 0) & 1 }); } } } R._tl = { s: Z.S, v: Z.ver, l }; return l; };
  function lawnMap() { if (R._lm && R._lm.s === Z.S && R._lm.v === Z.ver) return R._lm; /* c189: shared by draw and the guest tick, so a fresh crowd never reads the last zoo's map */
    const occ = new Int8Array(C.mapW * C.mapH); // 1 = pen/building, 2 = paving-friendly decor, 3 = other decor
    for (const o of Z.objects()) { const v = o.k === 'decor' ? (/^(flowers|bench|lamp)$/.test(o.o.t) ? 2 : 3) : 1; for (let yy = o.y; yy < o.y + o.h; yy++) for (let xx = o.x; xx < o.x + o.w; xx++) if (xx >= 0 && yy >= 0 && xx < C.mapW && yy < C.mapH) occ[yy * C.mapW + xx] = v; }
    const paved = (x, y) => { const v = occ[y * C.mapW + x]; if (v === 1 || v === 3 || x >= C.oceanX || !Z.unlocked(x, y)) return false;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < C.mapW && yy < C.mapH && occ[yy * C.mapW + xx] === 1) return true; } return false; };
    R.paved = paved; // c78: guests walk the paths
    paved.wild = (x, y) => x >= 0 && y >= 0 && x < C.mapW && y < C.mapH && !occ[y * C.mapW + x] && !paved(x, y);
    const pin = (x, y) => x >= 0 && y >= 0 && x < C.mapW && y < C.mapH && paved(x, y); R.pathBehind = (x, y) => pin(x - 1, y) || pin(x, y - 1) || pin(x - 1, y - 1); /* c195 (c191 Style #1 / Art #1): a lawn tile right in front of a walkway gets a low bush, never a tall one or a tree, so nothing on the walkway stands behind one */
    R.lawnProp = (x, y) => Z.unlocked(x, y) && paved.wild(x, y) && hash(x * 7 + 3, y * 5 + 1) < (cellK(x, y) < .25 ? .8 : cellK(x, y) < .45 ? .5 : .05); R.lawnTall = (x, y) => R.lawnProp(x, y) && !R.pathBehind(x, y); /* c195: lawnProp = something stands on the tile (guests keep off); lawnTall = it is tall enough to hide the tile behind */ /* c169 (c168 Art #1): the same rule that bakes a lawn bush or tree on a tile */
    R._lm = { s: Z.S, v: Z.ver, paved }; return R._lm; }
  R.lawnMap = lawnMap; /* c195: the engine refreshes it before placing litter */
  function freeLand(x, y) { return Z.unlocked(x, y) && !Z.isWater(x) && !Z.objectAt(x, y) && !(R.lawnProp && R.lawnProp(x, y)); } /* c187 (c184 Style #1): not a tile with a baked bush or tree (guests stood pasted on them) */
  function tickVisitors(dt) {
    lawnMap();
    const want = Math.min(4 + Z.S.habs.length * 2 + Math.floor(Z.appeal(Z.S) / 10), 40), empty = R.visitors.length === 0; let guard = 0; /* c179 (c176 Style #1): an empty zoo (load, visit, Back) fills in one tick, already there */
    while (R.visitors.length < want && guard++ < want * 2) {
      for (let k = 0; k < 30; k++) {
        const x = Math.floor(rnd() * C.oceanX), y = Math.floor(rnd() * C.mapH);
        if (freeLand(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => freeLand(x + a, y + b)) && (k > 20 || !R.paved || R.paved(x, y))) { /* c78 Style #3: guests start on paths */ /* c189 (c188 QA #2): never on a boxed-in tile (they faded out on the first step) */
          const r = n => n[Math.floor(rnd() * n.length)];
          R.visitors.push({ x: (x + .5) * T, y: (y + .7) * T, tx: null, seed: rnd() * 9, shirt: r(SHIRTS), pants: r(['#34495e', '#2c3e50', '#7f8c8d', '#5d4037']), skin: r(SKINS), hair: r(HAIR), balloon: rnd() < .2 ? r(SHIRTS) : null, wait: 0, dir: 1, born: empty ? 0 : performance.now() }); /* c140 (c137 Art #3): fades in */
          break;
        }
      }
      if (!empty && R.visitors.length < want) break;
    }
    if (R.visitors.length > want) R.visitors.length = want;
    for (const v of R.visitors) {
      if (v.gone) continue;
      { const gx = Math.floor(v.x / T), gy = Math.floor(v.y / T); if (!v.out && !freeLand(gx, gy)) { /* c140 (c137 Art #3): a pen was just built on this guest: walk off it, or fade out */
        v.wait = 0; let best = null; for (let r = 1; r <= 3 && !best; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r || !freeLand(gx + a, gy + b)) continue; const pv = R.paved && R.paved(gx + a, gy + b); if (!best || (pv && !best.pv)) best = { x: gx + a, y: gy + b, pv }; }
        if (best && !Z.objectAt(gx, gy)) { v.tx = (best.x + .5) * T; v.ty = (best.y + .7) * T; v.out = true; } else v.gone = performance.now(); } } /* c189 (c188 QA #2): on a baked bush or tree it walks off to the nearest free tile; under a new building it still pops out */ /* c140 Art #2: fade out at once under the build burst (walking out took 2-3 s, longer than the 'Built!' moment) */
      if (v.wait > 0) { v.wait -= dt; continue; }
      if (v.tx == null || Math.hypot(v.tx - v.x, v.ty - v.y) < 3) {
        v.out = false; const gx = Math.floor(v.x / T), gy = Math.floor(v.y / T), opts = [];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (freeLand(gx + a, gy + b)) opts.push([gx + a, gy + b]); });
        if (!opts.length || !freeLand(gx, gy)) { v.gone = v.gone || performance.now(); continue; } /* c140: fade out instead of vanishing */
        const pp = R.paved ? opts.filter(([a, b]) => R.paved(a, b)) : [], pool = pp.length && rnd() < .9 ? pp : opts, o = pool[Math.floor(rnd() * pool.length)]; /* c78: 90% of steps stay on paving */
        v.tx = (o[0] + .2 + rnd() * .6) * T; v.ty = (o[1] + .3 + rnd() * .6) * T;
        if (rnd() < .25) v.wait = 1 + rnd() * 3;
      }
      const dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy) || 1, sp = 28 * dt;
      v.x += dx / d * Math.min(sp, d); v.y += dy / d * Math.min(sp, d); if (Math.abs(dx) > .5) v.dir = dx > 0 ? 1 : -1;
    }
    R.visitors = R.visitors.filter(v => !v.dead && !(v.gone && performance.now() - v.gone > 300));
  }

  /* ---------- draw ---------- */
  let last = performance.now();
  R.frames = 0;
  function loop(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now; R.frames++;
    { const a = R.fpsAcc || (R.fpsAcc = { t: now, f: 0, b: 0 }); a.f++; if (Z.art.baked > 0) a.b = (a.b || 0) + 1; if (now - a.t > 3000) { const fps = a.f * 1000 / (now - a.t), busy = (a.b || 0) > a.f * .15; a.t = now; a.f = 0; a.b = 0; const rs = R.rs || 1, locked = R.rsLock && now < R.rsLock; /* c174 (perf): no decision while sprites are still baking (it measured the bake, not the step), and a failed step locks for 30 s, not for good */
      if (!busy) { if (R.rsTry && fps < R.rsTry + 4) { R.rs = Math.min(1, rs + .125); R.rsLock = now + 30000; R.rsTry = 0; R.refit && R.refit(); } else if (!locked && fps < 36 && rs > .75) { R.rsTry = fps; R.rs = rs - .125; R.refit && R.refit(); } else if (!locked && fps > 48 && rs < 1) { R.rs = rs + .125; R.refit && R.refit(); } if (R.rsTry && fps >= R.rsTry + 4) R.rsTry = 0; } } } /* c68: adaptive resolution: a slow device draws the world a little softer instead of stuttering */
    try { Z.tick(); tickVisitors(dt); draw(now / 1000); } catch (e) { console.error(e); }
    requestAnimationFrame(loop);
  }
  // upright fence along one pen edge: posts every tile, two rails (pts are iso px along the edge)
  const TANK_H = T * .6; /* c128 (c125 Style #2): a tall glass tank on land, not a paddling pool (was .4) */ // tanks stand this tall: their water surface is raised by it
  const TINK = '#54483d'; /* c219 (c218 Style #2): the tank frame is quieter than the animals inside */
  function fenceEdge(a, b, n, ocean, e0 = true, e1 = true) {
    if (ocean) { // tank: raised water box. Front faces: stone plinth + glass showing the water body; a low glass rail on the rim
      const th = TANK_H, ph = th * .18 /* c128: a thin stone foot, more glass */, front = ocean === 'front' || ocean === 'rail', gh = T * .16;
      if (ocean === 'front') {
        c.fillStyle = b.y < a.y ? '#c0ae8c' : '#d8c8a6'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(b.x, b.y - ph); c.lineTo(a.x, a.y - ph); c.closePath(); c.fill(); c.strokeStyle = TINK; c.lineWidth = 2; c.stroke(); // outlined plinth, like the fences
        c.fillStyle = '#f0e4c8'; c.beginPath(); c.moveTo(a.x, a.y - ph); c.lineTo(b.x, b.y - ph); c.lineTo(b.x, b.y - ph + 3); c.lineTo(a.x, a.y - ph + 3); c.closePath(); c.fill(); // lit lip
        c.strokeStyle = '#a8946e'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(a.x, a.y - ph * .5); c.lineTo(b.x, b.y - ph * .5); c.stroke();
        const wg = c.createLinearGradient(0, Math.min(a.y, b.y) - th, 0, Math.max(a.y, b.y) - ph); wg.addColorStop(0, 'rgba(70,180,230,.82)'); wg.addColorStop(1, 'rgba(25,95,160,.9)');
        c.fillStyle = wg; c.beginPath(); c.moveTo(a.x, a.y - ph); c.lineTo(b.x, b.y - ph); c.lineTo(b.x, b.y - th); c.lineTo(a.x, a.y - th); c.closePath(); c.fill(); if (b.y < a.y) { c.fillStyle = 'rgba(10,40,80,.2)'; c.fill(); } /* c128 (c125 Style #2): the SE face is in shade, like the island cliff */
        c.fillStyle = '#e8d4a0'; c.beginPath(); c.moveTo(a.x, a.y - ph); c.lineTo(b.x, b.y - ph); c.lineTo(b.x, b.y - ph - T * .06); c.lineTo(a.x, a.y - ph - T * .06); c.closePath(); c.fill();
        { const len = Math.hypot(b.x - a.x, b.y - a.y), m = Math.max(3, Math.round(len / (T * .55))), at = k => [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - ph - T * .04], hv = k => { const v = Math.sin((a.x + b.x * 3 + n * 17) * .37 + k * 91.7) * 9301.7; return v - Math.floor(v); }; for (let i = 0; i < m; i++) { const f = (i + .3 + hv(i) * .4) / m, [x, y] = at(f), w = hv(i + 50); if (w < .4) Z.art.reef(c, 'weed', x, y, T * .44, '#46b583'); else if (w < .62) Z.art.reef(c, 'coral', x, y, T * .4, ['#ff8d99', '#ffb95e', '#c99af2'][Math.floor(hv(i + 9) * 3)]); else if (w < .74) Z.art.reef(c, 'rock', x, y, T * .42, '#ffb04f'); else if (w < .88) { const fy = y - th * (.36 + hv(i + 3) * .2), d = hv(i + 5) < .5 ? -1 : 1, col = ['#ffb03a', '#ffe066', '#ff8fb0'][i % 3]; c.fillStyle = col; c.strokeStyle = 'rgba(40,30,40,.75)'; c.lineWidth = 1.4; c.lineJoin = 'round'; c.beginPath(); c.ellipse(x, fy, T * .07, T * .042, 0, 0, 7); c.moveTo(x - d * T * .055, fy); c.lineTo(x - d * T * .115, fy - T * .035); c.lineTo(x - d * T * .115, fy + T * .035); c.closePath(); c.stroke(); c.fill(); c.fillStyle = '#1b110d'; c.beginPath(); c.arc(x + d * T * .035, fy - T * .008, 1.5, 0, 7); c.fill(); } for (let j = 0; j < 2; j++) if (hv(i * 3 + j + 70) < .5) { c.strokeStyle = 'rgba(235,250,255,.75)'; c.lineWidth = 1.2; c.beginPath(); c.arc(x + T * (.12 + j * .05), y - th * (.3 + .22 * j), 1.6 + j, 0, 7); c.stroke(); } } } /* c219: weed, corals, a fish or two and bubbles behind the glass */
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = T * .05; for (const k of [.12, .62]) { c.beginPath(); c.moveTo(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - ph - T * .02); c.lineTo(a.x + (b.x - a.x) * (k + .08), a.y + (b.y - a.y) * (k + .08) - th + T * .03); c.stroke(); } /* c128: a second glint */
        c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(a.x, a.y - th); c.lineTo(b.x, b.y - th); c.stroke(); c.strokeStyle = 'rgba(214,242,255,.4)'; c.lineWidth = 2; c.beginPath(); for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y + (b.y - a.y) * i / n; c.moveTo(x, y - ph); c.lineTo(x, y - th); } c.stroke(); /* glass joints */
        return; // the front rim rail is its own image, drawn over the animals (tankRail)
      }
      const y0 = th; // rim rail at the water line
      c.fillStyle = 'rgba(200,240,255,.34)'; c.beginPath(); c.moveTo(a.x, a.y - y0); c.lineTo(b.x, b.y - y0); c.lineTo(b.x, b.y - y0 - gh); c.lineTo(a.x, a.y - y0 - gh); c.closePath(); c.fill(); /* c47 Style #2: a real glass pane, outlined; c104 Style #3: firmer ink */
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = T * .035; c.lineCap = 'round'; for (const k of [.22, .3]) { const x1 = a.x + (b.x - a.x) * k, y1 = a.y + (b.y - a.y) * k; c.beginPath(); c.moveTo(x1, y1 - y0 - gh * .2); c.lineTo(x1 + T * .12, y1 + (b.y - a.y) / (b.x - a.x || 1) * T * .12 - y0 - gh * .85); c.stroke(); } /* glints */
      { const ct = T * .07; c.fillStyle = '#e8e2d6'; c.beginPath(); c.moveTo(a.x, a.y - y0 + ct * .3); c.lineTo(b.x, b.y - y0 + ct * .3); c.lineTo(b.x, b.y - y0 - ct * .7); c.lineTo(a.x, a.y - y0 - ct * .7); c.closePath(); c.fill(); c.strokeStyle = TINK; c.lineWidth = 1.7; c.stroke(); } /* stone coping at the water line, same stone as the paving */
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = T * .03; c.lineCap = 'round'; c.beginPath(); c.moveTo(a.x, a.y - y0 - gh); c.lineTo(b.x, b.y - y0 - gh); c.stroke();
      for (const k of [e0 && 0, e1 && 1]) { if (k === false) continue; const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k, h0 = gh + (front ? y0 : 0), w = T * .075; c.fillStyle = '#e6d8b8'; c.strokeStyle = TINK; c.lineWidth = 1.9; c.beginPath(); c.roundRect(x - w, y - y0 - gh, w * 2, h0 + 1, 4); c.fill(); c.stroke(); c.fillStyle = '#c4b28c'; c.fillRect(x + w * .25, y - y0 - gh + 4, w * .55, h0 - 6); c.fillStyle = '#f7edd6'; c.beginPath(); c.roundRect(x - w * 1.25, y - y0 - gh - T * .05, w * 2.5, T * .09, 4); c.fill(); c.stroke(); }
      return;
    }
    const FM = FMAT[FGROUND] || FMAT.dirt; // c140 (c137 Style #2): the fence material follows the pen's ground
    const fh = T * .34, col = ocean ? '#e8e2d6' : FM.col, top = ocean ? '#ffffff' : FM.top;
    c.lineCap = 'round';
    const fine = true; /* c217 (c215 Style #1): fences are baked, so they keep their ink at every zoom */
    if (!ocean && FM.picket) { // white picket: two thin rails and pointed boards
      for (const [hh, lw, cc] of fine ? [[.3, T * .05 + 3, '#3b2a1a'], [.7, T * .05 + 3, '#3b2a1a'], [.3, T * .05, col], [.7, T * .05, col]] : [[.3, T * .05, col], [.7, T * .05, col]]) { c.strokeStyle = cc; c.lineWidth = lw; c.beginPath(); c.moveTo(a.x, a.y - fh * hh); c.lineTo(b.x, b.y - fh * hh); c.stroke(); }
      const len = Math.hypot(b.x - a.x, b.y - a.y), m = Math.max(2, Math.round(len / (T * .2))), bw = T * .07;
      for (let i = 0; i <= m; i++) { const k = i / m, x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k, h = fh * (i % 2 ? .95 : 1.05);
        c.fillStyle = col; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - bw / 2, y + 1); c.lineTo(x - bw / 2, y - h + bw * .6); c.lineTo(x, y - h); c.lineTo(x + bw / 2, y - h + bw * .6); c.lineTo(x + bw / 2, y + 1); c.closePath(); c.fill(); if (fine) c.stroke();
        if (fine) { c.fillStyle = FM.shade; c.fillRect(x + bw * .1, y - h + bw * .8, bw * .38, h - bw); } }
      if (FCAP) for (const k of [0, 1]) { const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k; c.fillStyle = FCAP; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - T * .065, y - fh * 1.05 - T * .05, T * .13, T * .07, 3); c.fill(); c.stroke(); }
      return;
    } // zoomed out: plain rails and posts (the detail is not visible and fences are drawn live)
    for (const [hh, lw, cc] of fine ? [[.42, T * .07 + 3, '#3b2a1a'], [.85, T * .07 + 3, '#3b2a1a'], [.42, T * .07, col], [.85, T * .07, col], [.85, T * .028, top], [.42, T * .022, top]] : [[.42, T * .07, col], [.85, T * .07, col], [.85, T * .028, top]]) { // dark outline first, then wood, then a lit top edge
      c.strokeStyle = cc; c.lineWidth = lw; c.beginPath(); c.moveTo(a.x, a.y - fh * hh); c.lineTo(b.x, b.y - fh * hh); c.stroke();
    }
    for (let i = 0; i <= n; i++) {
      const k = i / n, x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k;
      c.fillStyle = col; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - T * .05, y - fh, T * .1, fh + 2, 3); c.fill(); if (fine) c.stroke();
      if (fine) { c.fillStyle = ocean ? '#ffffff' : top; c.fillRect(x - T * .05 + 1.5, y - fh + 3, T * .03, fh - 4); } // lit left side
      c.fillStyle = top; c.beginPath(); c.roundRect(x - T * .05, y - fh, T * .1, T * .06, 2); c.fill();
      if (FCAP && !ocean) { c.fillStyle = FCAP; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - T * .065, y - fh - T * .03, T * .13, T * .07, 3); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x - T * .045, y - fh - T * .015, T * .04, T * .015); } // the tier cap
      if (ocean) { c.fillStyle = i % 2 ? '#ff6b5a' : '#ffffff'; c.beginPath(); c.arc(x, y - fh, T * .07, 0, 7); c.fill(); }
    }
  }
  // the 4 inset corners of a pen in iso px: top (x0,y0), right (x1,y0), bottom (x1,y1), left (x0,y1)
  // a whole tank (raised water floor + back rail + front wall) baked into ONE image per tank and zoom step:
  // three big mostly-transparent images per tank cost ~10 fps at zoom 1
  const TKC = new Map();
  function tankFull(sp, o) {
    const sc = Z.art.step(R.cam.z * dpr0), k = o.o.id + '|' + sp.id + '|' + o.w + '|' + o.h + '|' + sc, m = T * .2, top = TANK_H + T * .3;
    const ox = o.h * T * K1 + m, oy = top + m, bw = (o.w + o.h) * T * K1 + m * 2, bh = (o.w + o.h) * T * K2 + top + m * 2;
    let e = TKC.get(k);
    if (!e) {
      if ((bakeBudget <= 0 || Z.art.over())) { e = ANY.get('t' + o.o.id + sp.id); R.fell = true; } // out of bakes: this tank at any resolution
      if (!e) { // a tank is never drawn without its glass walls: bake now even over budget
 bakeBudget--; Z.art.baked++; const b0 = performance.now();
        const cvs = document.createElement('canvas'); cvs.width = Math.ceil(bw * sc); cvs.height = Math.ceil(bh * sc);
        const g = cvs.getContext('2d'), pc = penCorners(0, 0, o.w, o.h);
        g.setTransform(sc * K1, sc * K2, -sc * K1, sc * K2, ox * sc, (oy - TANK_H) * sc); Z.art.habitat(g, sp, 0, 0, o.w, o.h, T, 0, o.o.id); // the floor, raised
        g.setTransform(sc, 0, 0, sc, ox * sc, oy * sc);
        { const q = k => { const v = Math.sin((o.o.id + 1) * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, KD = ['coral', 'fan', 'weed', 'rock', 'coral', 'shell'], CL = ['#ff7f8e', '#ffb04f', '#c58af0', '#ff9ac4', '#ffd35a'], G = document.createElement('canvas'); G.width = cvs.width; G.height = cvs.height; const h2 = G.getContext('2d'); h2.setTransform(g.getTransform()); const pts = []; for (let i = 0; i < 4 + o.w; i++) { const e = i % 2 ? [.16 + q(i) * .66, .13 + q(i + 9) * .06] : [.13 + q(i) * .06, .16 + q(i + 9) * .66]; pts.push([...e, i]); } pts.push([.84, .5 + q(40) * .3, 7], [.5 + q(41) * .3, .84, 8]); pts.sort((a1, b1) => a1[0] + a1[1] - b1[0] - b1[1]);
          for (const [u, v, i] of pts) { const p = P(u * o.w * T, v * o.h * T), kd = KD[Math.floor(q(i + 20) * 6)]; Z.art.reef(h2, kd, p.x, p.y - TANK_H, T * (kd === 'weed' ? .62 : .72), kd === 'weed' ? '#3fae7c' : CL[Math.floor(q(i + 30) * 5)]); } h2.setTransform(1, 0, 0, 1, 0, 0); h2.globalCompositeOperation = 'source-atop'; h2.fillStyle = 'rgba(48,160,214,.34)'; h2.fillRect(0, 0, G.width, G.height); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .9; g.drawImage(G, 0, 0); g.restore(); } /* c219: a reef along the back walls, seen through the water */
        const prev = c; c = g;
        try { fenceEdge(pc.left, pc.top, o.h, true); fenceEdge(pc.top, pc.right, o.w, true); fenceEdge(pc.left, pc.bottom, o.w, 'front'); fenceEdge(pc.bottom, pc.right, o.h, 'front'); } finally { c = prev; }
        if (TKC.size > 150) TKC.delete(TKC.keys().next().value); TKC.set(k, e = cvs); anySet('t' + o.o.id + sp.id, cvs); Z.art.bakeMs += performance.now() - b0;
      }
    }
    const q = P(o.x * T, o.y * T); c.drawImage(e, q.x - ox, q.y - oy, bw, bh);
  }
  // front glass rail of a tank, drawn after its animals so they sit inside the glass, not on top of it (c18 Art Style #2)
  function tankRail(sp, o) { // a few strokes: cheaper live than a big mostly-transparent image
    const pc = penCorners(o.x, o.y, o.w, o.h); fenceEdge(pc.left, pc.bottom, o.w, 'rail'); fenceEdge(pc.bottom, pc.right, o.h, 'rail');
  }
  // land pen fences baked per pen and side (back / front): drawn live they cost ~10 fps at play zoom (c20)
  const FNC = new Map();
  const solid = ({ e, x, y }, ip, reach = 9) => { const k = e.cv.width / e.w, r = Math.max(1, Math.round(reach * k)), sx = Math.round((ip.x - x + e.ox) * k) - r, sy = Math.round((ip.y - y + e.oy) * k) - r, d = e.cv.getContext('2d').getImageData(sx, sy, r * 2, r * 2).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 60) return true; return false; }; // a tap within a fingertip of the animal's own pixels
  // c224 (c221 Art #2): how a land animal lives in its pen: a short real walk, then a rest. The feet follow the ground (a new picture per stretch covered, not per tick), it faces the way it walked, and every other rest it does its own thing (graze, yawn, lift its trunk).
  // Pictures: 0 standing, 1/2 steps, 3 blink, 4 tail and head sway, 5/6 the signature move (half, full)
  const BEAT = { gorilla: .16, penguin: .18, duck: .25, chimp: .2, monkey: .2, orangutan: .22, bunny: .22, kangaroo: .22, rhino: .3, bison: .3, hippo: .5 }; // c225 (c224 Art #1): moves with a rhythm switch between their two pictures; yawns, the trunk and grazing are held (a grazer lifts its head once)
  R.gait = (id, t, u, hopper, room, sp) => { const s = (id * 7.31) % 5, per = 5.8 + s * .5, tt = t + (id * 2.17) % per + 100 * per, k = Math.floor(tt / per), f = tt - k * per, pt = j => [(j & 1 ? 1 : -1) * room * (.62 + .38 * hash(id * 31 + j * 7, id + j * 13)), (hash(id + j * 5, id * 17 + j * 3) - .5) * room * .7];
    const a = pt(k), b = pt(k + 1), d = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.max(20, Math.min(32, u * .5)), T1 = d / v, g = Math.min(1, f / T1), e = g * .6 + g * g * (3 - 2 * g) * .4, dir = b[0] > a[0] ? 1 : -1, out = { x: a[0] + (b[0] - a[0]) * e, y: a[1] + (b[1] - a[1]) * e, dir, moving: g < 1, fr: 0, f: 0 };
    if (g < 1) { const n = Math.floor(e * d / (u * (hopper ? .15 : .1))); out.fr = (hopper ? [2, 1, 2, 0] : [1, 0, 2, 0])[n % 4]; return out; }
    const q = f - T1, act = 2.2, q2 = q - .9; if (k % 2 === 0 && q2 >= 0 && q2 < act) { const bt = BEAT[sp]; out.fr = q2 < .14 || q2 > act - .14 ? 5 : bt ? (Math.floor((q2 - .14) / bt) % 2 ? 5 : 6) : 6; return out; }
    if ((t + s) % (3.2 + s * .4) < .15) { out.fr = 3; return out; } if (q > .6 && q < 3 && k % 2) out.fr = Math.floor(q / .4) % 2 ? 4 : 0; return out; };
  const beachBall = (bx, by, br, rot) => { for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#ffffff' : ['#ff6b5a', '#ffd23f', '#4fb3ff'][k / 2 | 0]; c.beginPath(); c.moveTo(bx, by); c.arc(bx, by, br, k / 6 * Math.PI * 2 + rot, (k + 1) / 6 * Math.PI * 2 + rot); c.closePath(); c.fill(); } c.strokeStyle = '#3b2a1a'; c.lineWidth = 2; c.beginPath(); c.arc(bx, by, br, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(bx - br * .35, by - br * .35, br * .22, 0, 7); c.fill(); };
  // c228 (c227 Art #2): the sea lion's ball rises from the water to its nose, bounces three times and falls back
  R.ballAt = (a, u) => { const N = [.98, -2.16], S0 = [1.5, -.72], arc = (k, h) => -Math.sin(k * Math.PI) * h; if (a < .16) { const k = a / .16; return [S0[0] + (N[0] - S0[0]) * k, S0[1] + (N[1] - S0[1]) * k + arc(k, .5)].map(v => v * u); } if (a > .84) { const k = (a - .84) / .16; return [N[0] + (S0[0] - N[0]) * k, N[1] + (S0[1] - N[1]) * k + arc(k, .5)].map(v => v * u); } return [N[0] * u, (N[1] - Math.abs(Math.sin((a - .16) / .68 * Math.PI * 3)) * .6) * u]; };
  R.calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const SWIM = { seal: .3, sealion: .34, walrus: .5, turtle: .4, otter: .35 }; // c227 (c224 Art): the seal family and the turtle take longer turns, in their own rhythm
  R.seaAct = (id, t, sp) => { const s = (id * 7.31) % 5, q = (t + s * 2) % (8 + s), n = SWIM[sp] ? SWIM[sp] * 7 : .9; return q < n ? q / n : null; }; // how far a sea animal is in its move (0..1), or null
  R.poseSea = (id, t, sp) => { const s = (id * 7.31) % 5, bt = SWIM[sp], a = R.seaAct(id, t, sp); if (a != null) { if (sp === 'sealion') return a < .06 || a > .94 ? 5 : 6; if (bt) return Math.floor(a * 7) % 2 ? 6 : 5; return a < .16 || a > .84 ? 5 : 6; } /* c228 (c227 Art #2): the move comes before the blink, which cut 47–78% of them */ if ((t + s) % (3.2 + s * .4) < .15) return 3; return Math.floor((t + s) / (.46 + s * .05)) % 2 ? 4 : 0; };
  R.fenceKeys = () => [...FNC.keys()]; // for tests
  let FGROUND = null; const FMAT = { grass: { picket: 1, col: '#f4efe6', top: '#ffffff', shade: '#cfc6b8' }, pond: { picket: 1, col: '#f4efe6', top: '#ffffff', shade: '#cfc6b8' }, dirt: { col: '#8a5a2e', top: '#c08a52' }, savanna: { col: '#9a6a3a', top: '#c99a62' }, sand: { col: '#a37547', top: '#d1a874' }, jungle: { col: '#a8a24a', top: '#d6cf72' }, bamboo: { col: '#a8a24a', top: '#d6cf72' }, snow: { col: '#c2ae90', top: '#efe4d2' } }; /* c140: picket for grass and pond, logs for savanna/sand, bamboo for jungle, pale birch for snow (grey read as a tank rail) */
  let FCAP = null; // c136 (c134 Advocate #2): star tier on the fence post caps: bronze ★3+, silver ★6+, gold at the cap
  const capTier = h => { const st = h.stars || 0, mx = Z.maxStars(h); return st > 0 && st >= mx ? '#ffd23f' : st >= 6 ? '#dfe6ee' : st >= 3 ? '#f4a24e' : null; };
  const penTier = h => { const st = h.stars || 0; return st >= 12 ? [3, '#ffd23f'] : st >= 9 ? [2, '#dfe6ee'] : st >= 6 ? [1, '#f4a24e'] : null; }; /* c154 (c152 Advocate #2): pennants count stars (★6 bronze, ★9 two silver, ★12 three gold), so ★6–★13 pens look different */
  function fenceCached(o, side, xr) {
    const ct = capTier(o.o), pn = penTier(o.o), sc = Z.art.step(R.cam.z * dpr0), k = o.o.id + '|' + o.o.sp + '|' + o.w + '|' + o.h + '|' + side + '|' + sc + '|' + ct + '|' + (pn ? pn[0] : 0);
    const pl = penCorners(0, 0, o.w, o.h), mx = T * .3, top = T * .34 + T * .15 + (side === 'back' && pn ? T * .55 : 0) /* c143: room for the pennant */, x0 = pl.left.x - mx, x1 = pl.right.x + mx, y0 = (side === 'back' ? pl.top.y : Math.min(pl.left.y, pl.right.y)) - top, y1 = (side === 'back' ? Math.max(pl.left.y, pl.right.y) : pl.bottom.y) + T * .12;
    let e = FNC.get(k);
    if (!e && (bakeBudget <= 0 || Z.art.over())) e = FNC.get(o.o.id + '|' + o.o.sp + '|' + side + '|any');
    if (!e) { bakeBudget--; Z.art.baked++; const b0 = performance.now(), cvs = document.createElement('canvas'); cvs.width = Math.ceil((x1 - x0) * sc); cvs.height = Math.ceil((y1 - y0) * sc);
      const g = cvs.getContext('2d'); g.setTransform(sc, 0, 0, sc, -x0 * sc, -y0 * sc); const prev = c; c = g;
      FCAP = ct; FGROUND = Z.SP[o.o.sp] && Z.SP[o.o.sp].ground; try { if (side === 'back') { fenceEdge(pl.left, pl.top, o.h, false); fenceEdge(pl.top, pl.right, o.w, false); } else { fenceEdge(pl.left, pl.bottom, o.w, false); fenceEdge(pl.bottom, pl.right, o.h, false); }  if (side === 'back' && pn) { const tp = pl.top; c.strokeStyle = '#3b2a1a'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(tp.x, tp.y - T * .3); c.lineTo(tp.x, tp.y - T * .95); c.stroke(); c.fillStyle = pn[1]; for (let f = 0; f < pn[0]; f++) { const fy = tp.y - T * (.95 - f * .2); c.beginPath(); c.moveTo(tp.x, fy); c.lineTo(tp.x + T * .3, fy + T * .09); c.lineTo(tp.x, fy + T * .18); c.closePath(); c.fill(); c.stroke(); } } /* c143 (c140 Advocate #1): pennants readable when zoomed out; c154: one per tier of stars */} finally { c = prev; FCAP = null; FGROUND = null; }
      e = { cv: cvs, x0, y0, w: x1 - x0, h: y1 - y0, sc }; if (FNC.size > 400) FNC.delete(FNC.keys().next().value); FNC.set(k, e); FNC.set(o.o.id + '|' + o.o.sp + '|' + side + '|any', e); Z.art.bakeMs += performance.now() - b0; }
    const q = P(o.x * T, o.y * T);
    if (!xr) return c.drawImage(e.cv, q.x + e.x0, q.y + e.y0, e.w, e.h);
    const sx = Math.max(0, xr[0] - q.x - e.x0), sw = Math.min(e.w - sx, xr[1] - xr[0]); if (sw <= 0) return; // one column slice = one edge tile
    const sm = c.imageSmoothingEnabled; if (e.sc !== sc) c.imageSmoothingEnabled = true; c.drawImage(e.cv, sx * e.sc, 0, sw * e.sc, e.cv.height, q.x + e.x0 + sx, q.y + e.y0, sw, e.h); c.imageSmoothingEnabled = sm;
  }
  function penCorners(x, y, w, h) {
    const pd = T * .14, x0 = x * T + pd, y0 = y * T + pd, x1 = (x + w) * T - pd, y1 = (y + h) * T - pd;
    return { top: P(x0, y0), right: P(x1, y0), bottom: P(x1, y1), left: P(x0, y1) };
  }
  R.signHit = ip => { const g = R.signAt, k = g.s || 1, hw = g.chip ? 40 : 62, ht = g.chip ? 26 : 50; return Math.abs(ip.x - g.x) <= hw * k && ip.y >= g.y - ht * k && ip.y <= g.y + 4 * k; };
  R.bubK = () => Math.max(1, .8 / R.cam.z); // c123 Art #2: bubbles keep a readable size when zoomed out, above the pills
  function bubbleAt(x, y, t, icon) {
    const k = R.bubK(), by = y + Math.sin(t * 4 + x) * 4 * k;
    c.save(); c.translate(x, by + 26); c.scale(k, k); c.translate(0, -26); /* c125 QA #3: grows up from the tail tip, off the animal */
    c.fillStyle = 'rgba(255,255,255,.97)'; c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-8, 18); c.lineTo(-8, 18); c.arcTo(-22, 18, -22, -22, 14); c.arcTo(-22, -22, 22, -22, 14); c.arcTo(22, -22, 22, 18, 14); c.arcTo(22, 18, -22, 18, 14); c.lineTo(6, 18); c.lineTo(0, 26); c.lineTo(-6, 18); c.closePath(); c.fill(); c.stroke(); /* c123: inked like the pills, tail included */
    if (icon === 'heart') Z.art.heart(c, 0, -2, 12); else Z.art.coin(c, 0, -2, 13);
    c.restore();
  }
  // land pen floors are static: render each one already projected (a diamond), then blit it upright — no per-frame skewed drawImage
  const CROWN = { tree: [0, -.66, .36, .29], mangrove: [0, -.76, .36, .29], palm: [.05, -.88, .5, .22], palmgrove: [0, -.78, .5, .26] }; /* c190: crown ellipse per leafy piece [dx, dy, rx, ry] × TT from the foot (art.js tree/palm geometry) */
  const TALL = new Set(['tree', 'palm', 'mangrove', 'palmgrove', 'lighthouse']); /* c222 (c221 Style #3): rainbow and arch are open hoops, you see through them anyway */ // c97 Art #1: leafy pieces fade; c112 Art #3: arches and the lighthouse too (crown test keeps it rare)
  const VARD = new Set(['tree', 'flowers', 'bush']); // decor with 3 drawn variants (by id % 3)
  R.decorVar = o => VARD.has(o.t) ? o.id % 3 : o.g || 0; /* c219 (c218 QA #1): the shop card, the ghost, the placed piece and its panel all show the same one */
  const decorKey = o => { const v = R.decorVar(o); return o.t + (v ? ':' + v : ''); };
  const HIC = new Map(), ANY = new Map(); let bakeBudget = 2; // ≤2 floor/chunk bakes per frame; otherwise reuse any cached scale
  const vk = () => Z.visiting ? 'v' + Z.visiting.id + ':' : ''; /* c217 (c215 Art, Style #1): a visit never borrows your own zoo's lawn, and a pen never another animal's fence */
  const anySet = (k, cv) => { ANY.delete(k); ANY.set(k, cv); if (ANY.size > 120) ANY.delete(ANY.keys().next().value); }; // latest canvas per chunk / pen only
  function isoHab(sp, x, y, w, h, seed) {
    const sc = Z.art.step(R.cam.z * dpr0), bk = sp.id + '|' + w + '|' + h + '|' + seed, k = bk + '|' + sc;
    let cv = HIC.get(k);
    if (!cv && (bakeBudget <= 0 || Z.art.over())) { R.fell = true; cv = ANY.get('h' + seed + sp.id);
      if (!cv) { const a = P(x * T, y * T), b = P((x + w) * T, y * T), d = P((x + w) * T, (y + h) * T), e = P(x * T, (y + h) * T); // flat placeholder for one frame
        c.fillStyle = (Z.art.GROUND && Z.art.GROUND[sp.ground] || ['#9ccf6a'])[0]; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(d.x, d.y); c.lineTo(e.x, e.y); c.fill(); return; } }
    if (!cv) { bakeBudget--; Z.art.baked++; const b0 = performance.now();
      cv = document.createElement('canvas'); cv.width = Math.ceil((w + h) * T * K1 * sc); cv.height = Math.ceil((w + h) * T * K2 * sc);
      const g = cv.getContext('2d'); g.setTransform(sc * K1, sc * K2, -sc * K1, sc * K2, h * T * K1 * sc, 0); Z.art.habitat(g, sp, 0, 0, w, h, T, 0, seed);
      if (HIC.size > 300) HIC.delete(HIC.keys().next().value); HIC.set(k, cv); anySet('h' + seed + sp.id, cv); Z.art.bakeMs += performance.now() - b0;
    }
    const q = P(x * T, y * T); c.drawImage(cv, q.x - h * T * K1, q.y - (sp.zone === 'ocean' ? TANK_H : 0), (w + h) * T * K1, (w + h) * T * K2);
  }
  // static ground of one 5x5 chunk (tiles, tufts, locked shade), pre-projected; re-made when it unlocks or the resolution step changes
  const CGC = new Map(); const PVC = new Map();
  const hash = (x, y) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 1000 / 1000;
  const cellK = (gx, gy) => hash(((gx / 3) | 0) * 7 + 3, ((gy / 3) | 0) * 5 + 1); // c144: the lawn character of a 3×3 cell
  // c222 (c221 Art #3): how big an animal is drawn in its pen; the placing ghost asks the same sum, so what you place is what you saw
  R.sizeOf = (sp, w, h, cnt, art) => { const oc = sp.zone === 'ocean', trunk = sp.art.trunk ? T * .25 : 0, half = T * .62 * ANI * sp.art.s * (sp.art.half || HALF[sp.art.t] || 1.1) + trunk, hb = half - trunk /* c52: the trunk does not shrink the elephant */, isoW = (w + h) * T * K1;
    if (!R.maxReal) { R.maxReal = {}; for (const q of Z.SPECIES) if (q.zone !== 'ocean') { const k = q.w + 'x' + q.h; R.maxReal[k] = Math.max(R.maxReal[k] || 0, q.art.real || 1); } }
    const rel = (sp.art.real || 1) / (R.maxReal[w + 'x' + h] || 1), rank = oc ? 1 : Math.min(1, Math.max(w * h <= 4 ? .9 : .72 /* c84: small starters are not dots next to the donkey */, rel)); /* c61: species order inside a pen size (elephant biggest) */
    const sz = rank * (1 + .04 * (cnt - 1)) /* c39: a fuller habitat a touch bigger */ * (oc ? Math.min(1.9, isoW * .22 / half) /* inside the glass */ : Math.max(isoW * .22 / hb * Math.min(1, .3 + .7 * rel) /* c122: a duck is smaller than a donkey */, Math.min(1.6, isoW * .21 / hb, 1.35 * Math.max(.9, sp.art.real || 1))) /* c67: small starters fill their pen; c50: big ones stay inside */);
    const pc = penCorners(0, 0, w, h), at = q => T * .35 + (q * T - T * 1.05) * .5, base = T * .62 * ANI * sz;
    return base * Math.max(.7, Math.min(1, .82 * (pc.right.x - pc.left.x) / 2 / Math.max(1, half * sz))) /* c100: width cap */ * (oc ? 1 : R.hcap(art, (P(at(w), at(h)).y - (pc.top.y - T * .55)) * Math.max(.75, Math.min(1, rel)) /* c125: capped animals keep their order */, base)); };
  // c225 (c221 Art #3): what was just placed: fence posts drop in one after the other with dust, the animal lands last; decor pops up from its foot
  R.bornAge = (k, id) => R.born && R.born.k === k && R.born.id === id ? performance.now() - R.born.t0 : 1e9; R.LAND = 520;
  R.birth = (k, o, w, h) => { const now = performance.now(); if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; R.born = { k, id: o.id, t0: now }; if (k !== 'hab') return; const sea = Z.SP[o.sp].zone === 'ocean', L = [P(o.x * T, (o.y + h) * T), P((o.x + w) * T, (o.y + h) * T), P((o.x + w) * T, o.y * T)], up = sea ? TANK_H : 0;
    for (let e = 0; e < 2; e++) for (let i = 0; i < 6; i++) { const f = (i + .5) / 6; R.pops.push({ dust: 1, sea, x: L[e].x + (L[e + 1].x - L[e].x) * f, y: L[e].y + (L[e + 1].y - L[e].y) * f, t0: now + 200 + (e * 6 + i) * 14 }); }
    const q = P((o.x + w / 2) * T, (o.y + h / 2) * T); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283; R.pops.push({ dust: 2, sea, x: q.x + Math.cos(an) * T * .5, y: q.y - up + Math.sin(an) * T * .22, vx: Math.cos(an), t0: now + R.LAND }); } };
  const dropIn = (o, side, xr, draw) => { const a = R.bornAge('hab', o.o.id); if (a > 700) return draw(); const w = T * .5, m = Math.max(2, Math.ceil((xr[1] - xr[0]) / w)); for (let i = 0; i < m; i++) { const k = (a - (side === 'front' ? 120 : 0) - i * 24) / 170; if (k <= 0) continue; c.save(); c.beginPath(); c.rect(xr[0] + i * w, -1e5, w + .5, 2e5); c.clip(); if (k < 1) { c.globalAlpha = Math.min(1, k * 3); c.translate(0, -(1 - k * k) * T * .8); } draw(); c.restore(); } };
  R.hcap = (art, room, sz0) => { const tu = art.capU || Z.art.topU(art); if (!tu || room <= 0) return 1; const k = room / (tu * sz0 * art.s); return k >= 1 ? 1 : Math.max(.72, k); }; // shrink (to 72% at most) when the sprite top would pass the back corner
  // c225 (c221 Style #2): shadows of the big boxes, baked into the ground picture. A box of height h throws its own foot shape, moved by (.35h, .12h) on the screen; every shadow of one strength is one path, so overlaps never get darker
  function castAll(habs) {
    const own = new Path2D(), n = C.chunk * T; for (const k of Z.S.chunks) { const [cx, cy] = k.split(',').map(Number); own.rect(cx * n, cy * n, n, n); } c.save(); c.clip(own);
    const K = [new Path2D(), new Path2D()], add = (q, x0, y0, x1, y1, h) => { const dx = .39 * h, dy = -.073 * h; [[x0, y1], [x0, y0], [x0 + dx, y0 + dy], [x1 + dx, y0 + dy], [x1 + dx, y1 + dy], [x1, y1]].forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); };
    for (const o of habs) { const x0 = o.x * T, y0 = o.y * T, x1 = x0 + o.w * T, y1 = y0 + o.h * T; if (Z.SP[o.o.sp].zone === 'ocean') add(K[0], x0, y0, x1, y1, TANK_H * 1.15); else { add(K[1], x1 - 2, y0, x1, y1, T * .38); add(K[1], x0, y0, x0 + 2, y1, T * .38); } }
    c.fillStyle = 'rgba(38,52,30,.26)'; c.fill(K[0]); c.fillStyle = 'rgba(38,52,30,.17)'; c.fill(K[1]); c.restore(); }
  function chunkGround(cx, cy, paved) {
    const n = C.chunk, sc = Z.art.step(R.cam.z * dpr0), un = Z.unlocked(cx * n, cy * n), M = 3, sea = Z.isWater(cx * n);
    const bld = !un && !!Z.S.land && Z.S.land.key === cx + ',' + cy; if (!un && !bld) return; // the island is only what you own: the rest is sea; a plot being built shows as a sandbank
    const pck = cx + ',' + cy + '|' + un + bld; let pce = PVC.get(pck); // c132: pv and the neighbour ring are recomputed only when the state changes (Z.ver), not every frame (~140 paved() calls per chunk)
    if (!pce || pce.v !== Z.ver) { let pv = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = cx * n + x, gy = cy * n + y; pv += paved(gx, gy) ? 1 : un && paved.wild && paved.wild(gx, gy) && hash(gx * 7 + 3, gy * 5 + 1) < (cellK(gx, gy) < .25 ? .8 : cellK(gx, gy) < .45 ? .5 : .05) ? 2 : 0; /* c144 (c143 Style #1): decided per 3×3 cell: groves, meadows, open lawn (was an even 42% scatter) */ } // 2 = unused lawn that gets a bush, flowers or a rock
      let rg = ''; for (let i = -1; i <= n; i++) rg += +!!paved(cx * n + i, cy * n - 1) + '' + +!!paved(cx * n + i, cy * n + n) + +!!paved(cx * n - 1, cy * n + i) + +!!paved(cx * n + n, cy * n + i); // the neighbour ring, so a path edge re-bakes when a pen is built next door
      pce = { v: Z.ver, pv, rg }; PVC.set(pck, pce); if (PVC.size > 400) PVC.delete(PVC.keys().next().value); }
    const pv = pce.pv, rg = pce.rg;
    const TM = pv.includes('2') ? Math.round(T * 1.1) /* c222: a tall tree's crown was cut flat */ : 0;
    const bk = cx + ',' + cy + '|' + un + bld + '|' + pv + rg, k = cx + ',' + cy + '|' + un + bld + '|' + sc + '|' + pv + rg;
    let cv = CGC.get(k);
    if (!cv && (bakeBudget <= 0 || Z.art.over())) { R.fell = true; cv = ANY.get(vk() + 'c' + cx + ',' + cy);
      if (!cv) { const a = P(cx * n * T, cy * n * T), b = P((cx + 1) * n * T, cy * n * T), d = P((cx + 1) * n * T, (cy + 1) * n * T), e = P(cx * n * T, (cy + 1) * n * T);
        c.fillStyle = sea ? '#52bce4' : '#86c95a'; c.strokeStyle = c.fillStyle; c.lineWidth = 2; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(d.x, d.y); c.lineTo(e.x, e.y); c.closePath(); c.fill(); c.stroke(); return; } } // placeholder: grass tint with a 1px overlap, no seams
    if (!cv) { bakeBudget--; Z.art.baked++; const b0 = performance.now();
      cv = document.createElement('canvas'); cv.width = Math.ceil((2 * n * T * K1 + M * 2) * sc); cv.height = Math.ceil((2 * n * T * K2 + M * 2 + TM) * sc);
      const g = cv.getContext('2d'); g.setTransform(sc * K1, sc * K2, -sc * K1, sc * K2, (n * T * K1 + M) * sc, (M + TM) * sc);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const gx = cx * n + x, gy = cy * n + y, wtr = Z.isWater(gx), hv = hash(gx, gy);
        g.fillStyle = wtr ? '#4fc0e0' : '#92d264'; /* c219: one green under the patches (the per-tile shades drew a checkerboard) */
        g.fillRect(x * T - (x ? 0 : 3), y * T - (y ? 0 : 3), T + (x === n - 1 ? 3 : .6) + (x ? 0 : 3), T + (y === n - 1 ? 3 : .6) + (y ? 0 : 3));
      }
      g.save(); g.beginPath(); g.rect(-3.5, -3.5, n * T + 7, n * T + 7); g.clip(); /* c101 Style #1: blobs stay on their own chunk, never over the coast; c219: as far over the joint as the base green, so no hairline shows between plots */
      { const S = 3, wob = (px, py, q, sd) => { const L = Array.from({ length: 18 }, (_, i) => { const a = i / 18 * 6.2832, k = q * (1 + .18 * Math.sin(a * 2 + sd) + .12 * Math.sin(a * 3 + sd * 1.7)); return [px + Math.cos(a) * k, py + Math.sin(a) * k]; }), mid = i => { const p = L[i % 18], n1 = L[(i + 1) % 18]; return [(p[0] + n1[0]) / 2, (p[1] + n1[1]) / 2]; }; g.moveTo(...mid(17)); for (let i = 0; i < 18; i++) g.quadraticCurveTo(...L[i], ...mid(i)); }; /* c228 (c227 Style #3): round patches */ for (const [col, off, p0] of [['#83c55a', 0, .5], ['#a3dd72', 50, .56]]) { g.fillStyle = col; for (let by = Math.floor(cy * n / S) - 1; by <= Math.ceil((cy + 1) * n / S); by++) for (let bx = Math.floor(cx * n / S) - 1; bx <= Math.ceil((cx + 1) * n / S); bx++) { if (hash(bx * 7 + off, by * 5 + off) > p0) continue; const h1 = hash(bx * 3 + off, by * 11 + 1), h2 = hash(by * 7 + off, bx * 13 + 2), px = ((bx + h1) * S - cx * n) * T, py = ((by + h2) * S - cy * n) * T; g.beginPath(); wob(px, py, T * (.55 + h1 * .75), h2 * 6); g.fill(); g.beginPath(); wob(px + T * (.7 + h2 * .5), py + T * (h1 - .5) * 1.2, T * (.35 + h2 * .45), h1 * 6); g.fill(); } } } /* c219 (c218 Style #1): two flat greens in patches a few tiles wide */
      g.restore();
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (pv[y * n + x] === '1') {
        const X = x * T, Y = y * T, gx = cx * n + x, gy = cy * n + y, h = T / 2, lay = hash(gx * 9 + 5, gy * 7 + 2); g.fillStyle = '#b39c74'; { const l = !x && paved(gx - 1, gy) ? 3.4 : .3, u = !y && paved(gx, gy - 1) ? 3.4 : .3, r2 = x === n - 1 && paved(gx + 1, gy) ? 3.4 : .3, d2 = y === n - 1 && paved(gx, gy + 1) ? 3.4 : .3; g.fillRect(X - l, Y - u, T + l + r2, T + u + d2); } /* over the joint between two plots (a green hairline showed there) */ /* c219: warm sandstone (the grey slabs were the coldest thing on the island) */
        /* c79 Style (c73 #3): three stone layouts and warmer tones so long walks don't read as a grid */
        const st = lay < .45 ? [[0, 0, h, h], [h, 0, h, h], [0, h, h, h], [h, h, h, h]] : lay < .75 ? [[0, 0, T, h], [0, h, h * 1.3, h], [h * 1.3, h, T - h * 1.3, h]] : [[0, 0, T * .62, T * .62], [T * .62, 0, T * .38, T * .38], [T * .62, T * .38, T * .38, T * .62], [0, T * .62, T * .62, T * .38]];
        st.forEach(([a, b, sw, sh], i) => { const hv = hash(gx * 4 + i, gy * 3 + i), w = sw - 5, v = sh - 5, ax = X + a + 2.5, by = Y + b + 2.5;
          const col = hv < .3 ? '#e2d0aa' : hv < .6 ? '#d6c196' : hv < .85 ? '#ebdcba' : '#dcc6a4'; g.fillStyle = '#c3ab7f'; g.beginPath(); g.roundRect(ax, by, w, v, 7); g.fill(); g.fillStyle = '#f7ecd2'; g.beginPath(); g.roundRect(ax, by, w - 2, v - 2, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.roundRect(ax + 1.6, by + 1.6, w - 3.8, v - 3.8, 6); g.fill(); // rounded slabs with a lit and a shaded edge
          if (hv > .4 && hv < .62) { g.strokeStyle = 'rgba(150,120,80,.4)'; g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax + w * .3, by + v * .12); g.lineTo(ax + w * .42, by + v * .4); g.lineTo(ax + w * .34, by + v * .62); g.stroke(); }
          if (hv > .86) { g.fillStyle = 'rgba(150,120,80,.35)'; g.beginPath(); g.arc(ax + w * .6, by + v * .45, 1.6, 0, 7); g.arc(ax + w * .35, by + v * .7, 1.1, 0, 7); g.fill(); } }); // the odd speckled stone
      }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (pv[y * n + x] === '1') { // c132 (c131 Style #1): a kerb where the path meets lawn, rounded outer corners
        const X = x * T, Y = y * T, gx = cx * n + x, gy = cy * n + y, kw = 4, r = T * .28, L0 = !paved(gx - 1, gy), U0 = !paved(gx, gy - 1), R0 = !paved(gx + 1, gy), D0 = !paved(gx, gy + 1);
        const side = (x1, y1, x2, y2, ox, oy, front) => { g.fillStyle = front ? '#a3855a' : '#bfa679'; g.fillRect(Math.min(x1, x2) - (ox < 0 ? 0 : ox > 0 ? kw : 0), Math.min(y1, y2) - (oy < 0 ? 0 : oy > 0 ? kw : 0), Math.abs(x2 - x1) || kw, Math.abs(y2 - y1) || kw); };
        if (L0) side(X + kw, Y, X + kw, Y + T, 1, 0); if (U0) side(X, Y + kw, X + T, Y + kw, 0, 1); if (R0) side(X + T, Y, X + T, Y + T, 1, 0, 1); if (D0) side(X, Y + T, X + T, Y + T, 0, 1, 1);
        g.strokeStyle = 'rgba(70,48,26,.7)'; g.lineWidth = 1.6; g.beginPath(); if (L0) { g.moveTo(X + .8, Y); g.lineTo(X + .8, Y + T); } if (U0) { g.moveTo(X, Y + .8); g.lineTo(X + T, Y + .8); } if (R0) { g.moveTo(X + T - .8, Y); g.lineTo(X + T - .8, Y + T); } if (D0) { g.moveTo(X, Y + T - .8); g.lineTo(X + T, Y + T - .8); } g.stroke();
        for (const [a1, a2, cxr, cyr, sx, sy] of [[L0, U0, X + r, Y + r, X, Y], [U0, R0, X + T - r, Y + r, X + T, Y], [R0, D0, X + T - r, Y + T - r, X + T, Y + T], [D0, L0, X + r, Y + T - r, X, Y + T]]) if (a1 && a2) {
          const a0 = Math.atan2(sy - cyr, sx - cxr), st = a0 - Math.PI / 4, en = a0 + Math.PI / 4; // the quarter facing the outer corner
          g.fillStyle = '#92d264'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(cxr + Math.cos(st) * r * 1.42, cyr + Math.sin(st) * r * 1.42); g.arc(cxr, cyr, r, st, en); g.lineTo(cxr + Math.cos(en) * r * 1.42, cyr + Math.sin(en) * r * 1.42); g.closePath(); g.fill(); // back to lawn outside the round
          g.lineWidth = kw; g.strokeStyle = sx > X && sy > Y ? '#a3855a' : '#bfa679'; g.beginPath(); g.arc(cxr, cyr, r - kw / 2, st, en); g.stroke(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(70,48,26,.7)'; g.beginPath(); g.arc(cxr, cyr, r - .8, st, en); g.stroke();
        }
      }
      { g.save(); g.setTransform(sc, 0, 0, sc, (n * T * K1 + M) * sc, (M + TM) * sc); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = cx * n + x, gy = cy * n + y; if (pv[y * n + x] === '1' || Z.isWater(gx) || hash(gx * 13, gy * 7) > .1) continue; const q = P((x + .3 + hash(gx, gy * 3) * .4) * T, (y + .3 + hash(gx * 5, gy) * .4) * T); for (const [dx, dy, i] of [[-6, 0, 0], [5, -3, 1], [1, 5, 0]]) Z.art.posy(g, q.x + dx, q.y + dy, 2.9, i ? '#ffd23f' : '#ffffff', hash(gx + dx, gy + 4)); } for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = cx * n + x, gy = cy * n + y, near = paved(gx - 1, gy) || paved(gx + 1, gy) || paved(gx, gy - 1) || paved(gx, gy + 1); if (pv[y * n + x] === '1' || Z.isWater(gx) || hash(gx * 5 + 9, gy * 3 + 4) > (near ? .5 : .16)) continue; const q = P((x + .25 + hash(gx, gy * 9) * .5) * T, (y + .25 + hash(gx * 9, gy) * .5) * T), k = .8 + hash(gx + 3, gy + 8) * .5; for (const pass of [0, 1]) { g.fillStyle = pass ? '#6fbb48' : '#3f7d2e'; const w = pass ? 0 : 1.1; for (const [a, l] of [[-.95, .62], [-.45, .9], [0, 1.1], [.48, .88], [.98, .6]]) { const bx = q.x + a * 3 * k, tx = q.x + a * 9 * k, ty = q.y - 12 * k * l; g.beginPath(); g.moveTo(bx - 1.9 * k - w, q.y + w); g.quadraticCurveTo(bx + a * 1.5 * k - w, q.y - 6 * k * l, tx, ty - w * 1.4); g.quadraticCurveTo(bx + a * 3 * k + 1.6 * k + w, q.y - 5 * k * l, bx + 1.9 * k + w, q.y + w); g.closePath(); g.fill(); } } } g.restore(); } /* clumps of grass gather along the paths */
      if (TM) { // natural fill on unused owned land (c31: late zoos were bare lawn); low props only, cleared when something is built there
        g.save(); g.setTransform(sc, 0, 0, sc, (n * T * K1 + M) * sc, (M + TM) * sc);
        const spots = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (pv[y * n + x] === '2') spots.push([x, y, hash(cx * n + x + 11, cy * n + y + 29)]);
        spots.sort((p1, p2) => (p1[0] + p1[1]) - (p2[0] + p2[1]));
        const pin = (x, y) => x >= 0 && y >= 0 && x < C.mapW && y < C.mapH && paved(x, y);
        for (const [x, y, hv0] of spots) { const gx = cx * n + x, gy = cy * n + y, fp = pin(gx - 1, gy) || pin(gx, gy - 1) || pin(gx - 1, gy - 1), ck = cellK(gx, gy), hv = ck < .25 ? hv0 * .45 : ck < .45 ? .45 + hv0 * .3 : .75 + hv0 * .25 /* c144: a grove cell grows bushes, a meadow cell flowers, open lawn a tuft or a rock */, q = P((x + .5) * T, (y + .5) * T), TT = T * (ck < .25 ? 1 + hv0 * .4 : .8 + hv0 * .3) * (fp && hv < .45 ? .55 : 1); /* c195: a bush right in front of a walkway is a low one (about half height) */
          if (ck < .25 && !fp && ((cx * n + x) % 3 === 1) && ((cy * n + y) % 3 === 1)) { /* a grove-centre tree, unless it would stand in front of a walkway (then the low bush below) */ Z.art.stamp(g, 'tree', q.x - TT / 2, q.y - TT * 1.1, TT * 1.05, (hv0 * 97 | 0) % 3, sc); continue; } /* the grove's centre tile has a tree */
          if (hv < .45) { const mir = (hv * 1e4 | 0) & 1, jx = (hash(gx * 5 + 1, gy * 3) - .5) * .4 * T, jy = hash(gy * 7, gx * 2 + 5) * .1 * T, TB = TT * (.85 + hash(gx * 3 + 7, gy * 11 + 2) * .25), sh = (hv * 311 | 0) % 3, bx = q.x + jx; /* c196 (c191 Style #2): jittered in the tile (sideways, and only down, so the c195 walkway rule holds), sized .85–1.1, one of three shapes */ if (mir) { g.save(); g.translate(bx, 0); g.scale(-1, 1); g.translate(-bx, 0); } Z.art.stamp(g, 'bush', bx - TB / 2, q.y + jy - TB * .85 + (fp ? T * .08 : 0), TB, (hv * 97 | 0) % 3 + 3 * (fp ? (sh === 2 ? 1 : sh) : sh), sc); if (mir) g.restore(); }
          else if (hv < .75) { for (let j = 0; j < 9; j++) { const fx = q.x + (hash(x * 13 + j, y * 7) - .5) * T * .7, fy = q.y + (hash(y * 11 + j, x * 5) - .5) * T * .3; Z.art.posy(g, fx, fy, 3.9, ['#ff7aa8', '#ffd23f', '#ffffff', '#b38cff'][j % 4], hash(j * 3 + x, y * 9 + 2)); } }
          else if (hv < .85) continue; else Z.art.prop(g, 'rock', q.x, q.y, T * .5, 0); } /* c144: no logs on open lawn (they read as litter) */
        g.restore();
      }
      if (bld) { // builders at work: raw sand with darker patches
        g.save(); g.beginPath(); g.rect(0, 0, n * T, n * T); g.clip(); /* c113 QA #3: sand detail stays on the plot */
        g.fillStyle = '#e8cf8e'; g.fillRect(-.3, -.3, n * T + .6, n * T + .6); /* c95 Style #2 (c94): one smooth sand surface, no tile checkerboard or stains */
        for (let j = 0; j < 9; j++) { const h1 = hash(cx * 13 + j, cy * 7 + j * 3), h2 = hash(cy * 11 + j * 5, cx * 3 + j); g.fillStyle = j % 3 ? 'rgba(255,244,210,.16)' : 'rgba(190,150,90,.12)'; g.beginPath(); g.ellipse(h1 * n * T, h2 * n * T, T * (.8 + h1 * .9), T * (.5 + h2 * .6), h1 * 3, 0, 7); g.fill(); }
        g.strokeStyle = 'rgba(170,130,80,.25)'; g.lineWidth = 2; for (let j = 1; j < n; j++) { g.beginPath(); g.moveTo(T * .4, j * T + Math.sin(j) * 6); g.quadraticCurveTo(n * T / 2, j * T - 8, n * T - T * .4, j * T + Math.cos(j) * 6); g.stroke(); } // raked lines
        for (let j = 0; j < 5; j++) { const h1 = hash(cx * 17 + j * 3, cy * 13 + j), h2 = hash(cy * 19 + j, cx * 7 + j * 5), mx = T * (.8 + h1 * (n - 1.6)), my = T * (.8 + h2 * (n - 1.6)), mr = T * (.35 + h1 * .25); /* c113 Style #3: inked, cel-shaded dirt mounds and pebbles, not a placeholder slab */
          /* c188 (c184 Style #2): the mounds are drawn upright with the builders' props (here they lay flat like pancakes); the pebbles stay in the ground */
          for (let q = 0; q < 3; q++) { const px = mx + (hash(j * 7 + q, cx) - .5) * T * 1.6, py = my + (hash(cy, j * 5 + q) - .5) * T * 1.6, pr = 3 + q; g.fillStyle = '#b7aa98'; g.beginPath(); g.ellipse(px, py, pr * 1.3, pr, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(70,55,40,.7)'; g.lineWidth = 1.2; g.stroke(); } }
      }
      if (bld) g.restore();
      if (!un && !bld) {
        g.fillStyle = sea ? 'rgba(10,50,90,.35)' : 'rgba(110,140,80,.38)'; g.fillRect(-3, -3, n * T + 6, n * T + 6);
        if (!sea) { // wild land: a few trees, bushes and rocks, standing up (drawn in screen space, back to front)
          g.setTransform(sc, 0, 0, sc, (n * T * K1 + M) * sc, (M + TM) * sc);
          const spots = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const hv = hash(cx * n + x + 101, cy * n + y + 37); if (hv < .34) spots.push([x, y, hv]); }
          spots.sort((p1, p2) => (p1[0] + p1[1]) - (p2[0] + p2[1]));
          for (const [x, y, hv] of spots) { const q = P((x + .5) * T, (y + .5) * T), TT = T * (1.05 + hv * .5);
            if (hv < .2) Z.art.stamp(g, 'tree', q.x - TT / 2, q.y - TT * .85, TT, (hv * 97 | 0) % 2, sc); else if (hv < .29) Z.art.stamp(g, 'bush', q.x - TT / 2, q.y - TT * .85, TT, 0, sc); else Z.art.prop(g, 'rock', q.x, q.y, T * .55, 0); }
        }
      }
      for (const q of [...CGC.keys()]) if (q.startsWith(cx + ',' + cy + '|') && q !== k) CGC.delete(q);
      CGC.set(k, cv); cv.bk = bk; cv.sc = sc; anySet(vk() + 'c' + cx + ',' + cy, cv); Z.art.bakeMs += performance.now() - b0;
    }
    const q = P(cx * n * T, cy * n * T); c.drawImage(cv, q.x - n * T * K1 - M, q.y - M - TM, cv.width / cv.sc, cv.height / cv.sc);
  }
  function draw(t, wide) { // wide (c229): only paint the ground, for a view a little wider than the screen
    if (!wide) { Z.art.sprBudget = 4; bakeBudget = 2; Z.art.baked = 0; Z.art.bakeMs = 0; Z.art.firstMs = 0; Z.art.tick++; Z.art.best = Z.art.wantK; Z.art.wantK = null; Z.art.wantP = -1e9; }
    if (!wide) { const n0 = performance.now(), z0 = R.zLast; if (z0 !== R.cam.z) { if (z0) R.zAt = n0; R.zLast = R.cam.z; R.zOut = R.cam.z < z0; } Z.art.hold = R.zAt > 0 && n0 - R.zAt < 130; if (Z.art.hold) { Z.art.sprBudget = 0; bakeBudget = 0; const g = R.gcam, cm = R.cam, x0 = cm.x, y0 = cm.y, z1 = cm.z; if (R.zOut && z1 !== z0 && g && g.key === R.zooKey && !(z1 >= g.z && x0 >= g.x && y0 >= g.y && x0 + W / z1 <= g.x + W / g.z && y0 + H / z1 <= g.y + H / g.z && n0 - R.gpaintAt < 250)) { cm.z = z1 / 1.25; cm.x = x0 + W / 2 / z1 - W / 2 / cm.z; cm.y = y0 + H / 2 / z1 - H / 2 / cm.z; try { draw(t, 1); } finally { cm.x = x0; cm.y = y0; cm.z = z1; } } } } /* c229: while the zoom is moving nothing is drawn sharp (it is for a size that is gone in the next frame); 20 fps in a pinch */
    const z = R.cam.z, e = Math.round(-R.cam.x * z * dpr), f = Math.round(-R.cam.y * z * dpr); /* c217: the camera moves in whole pixels, so neighbouring sprites never shimmer against each other */
    const exact = Math.abs(z * dpr - Z.art.step(z * dpr0)) < .001; c.imageSmoothingEnabled = !exact; /* c217 (perf): sprites baked for this very scale are copied, not resampled: 31 → 45 fps at play zoom on the test host, and sharper */
    const ground = () => c.setTransform(dpr * z * K1, dpr * z * K2, -dpr * z * K1, dpr * z * K2, e, f);
    const upright = () => c.setTransform(dpr * z, 0, 0, dpr * z, e, f);
    // visible grid range: un-project the 4 screen corners
    const cs = [[0, 0], [W, 0], [0, H], [W, H]].map(([a, b]) => R.toWorld(a, b));
    const x0 = Math.max(0, Math.floor(Math.min(...cs.map(q => q.x)) / T) - 1), x1 = Math.min(C.mapW, Math.ceil(Math.max(...cs.map(q => q.x)) / T) + 1);
    const y0 = Math.max(0, Math.floor(Math.min(...cs.map(q => q.y)) / T) - 1), y1 = Math.min(C.mapH, Math.ceil(Math.max(...cs.map(q => q.y)) / T) + 1);
    // island sides (front faces under the land and the sea edge)
    upright();
    const D = T * .62 /* c117 Style #2: a chunkier island edge (was .45) */, side = (a, b, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.lineTo(b.x, b.y + D); c.lineTo(a.x, a.y + D); c.closePath(); c.fill(); };
    let edges = [], backs = [];
    { // the island's coast follows the plots you own: earth faces under every edge that meets the sea, then a foam line
      const n = C.chunk, own = new Set(Z.S.chunks); if (Z.S.land) own.add(Z.S.land.key);
      for (const k of own) { const [cx, cy] = k.split(',').map(Number);
        if (!own.has(cx + ',' + (cy + 1))) edges.push([P(cx * n * T, (cy + 1) * n * T), P((cx + 1) * n * T, (cy + 1) * n * T), '#a8743f', '#6e4a2a']);
        if (!own.has((cx + 1) + ',' + cy)) edges.push([P((cx + 1) * n * T, (cy + 1) * n * T), P((cx + 1) * n * T, cy * n * T), '#8f6236', '#5c3e22']);
        { const ap = !own.has(cx + ',' + (cy - 1)) && !own.has((cx - 1) + ',' + cy); if (!own.has(cx + ',' + (cy - 1))) backs.push([P(cx * n * T, cy * n * T), P((cx + 1) * n * T, cy * n * T), -K1, K2, ap, !own.has((cx + 1) + ',' + cy)]); if (!own.has((cx - 1) + ',' + cy)) backs.push([P(cx * n * T, cy * n * T), P(cx * n * T, (cy + 1) * n * T), K1, K2, ap, !own.has(cx + ',' + (cy + 1))]); } /* c199 (c197 QA): the last flag = the b end is a side corner (a cliff edge starts there) */ } /* c194: ap = the back apex, where the two strips are mitred */ /* c191 (c188 Style #3): back edges too (ix, iy = one world px inland, on screen) */
      { const bk0 = Z.S.land ? Z.S.land.key : '', lk = Z.S.chunks.length + '|' + bk0 + '|' + Z.S.chunks[0] + '|' + (Z.visiting ? 1 : 0); if (!R._sea || R._sea.k !== lk || R._sea.s !== Z.S) { const NX = Math.ceil(C.mapW / n), G = new Uint8Array(NX * Math.ceil(C.mapH / n)); for (const key of own) { const [a, b] = key.split(',').map(Number); if (a >= 0 && b >= 0 && a < NX) G[b * NX + a] = 1; }
        const land = (tx, ty) => tx >= 0 && ty >= 0 && tx < C.mapW && ty < C.mapH && G[Math.floor(ty / n) * NX + Math.floor(tx / n)] === 1, U = D / K1 / T;
        const bk1 = !Z.visiting && !Z.S.land && Z.nextChunk(), bc = bk1 && bk1.split(',').map(q => (+q + .5) * n * T), bank = (wx, wy) => { if (!bc) return false; for (const q of [0, .12, .24]) { const dx = wx - bc[0] - q * T, dy = wy - bc[1] - q * T, an = Math.atan2(dy, dx); if (Math.hypot(dx, dy) < n * T * .36 * 1.08 / Math.max(Math.abs(Math.cos(an)), Math.abs(Math.sin(an))) ** .55 + 12) return true; } return false; }; /* c225 (c224 Art #3): the next plot's sandbank is land to waves and foam */
        R._sea = { k: lk, s: Z.S, land, cov: (wx, wy) => { if (bank(wx, wy)) return true; for (const f of [0, .34, .67, 1]) { const v = f * U * T; if (land(Math.floor((wx - v) / T), Math.floor((wy - v) / T))) return true; } return false; }, fv: null }; } } /* c190 (c188 Style #1): a point on the water is hidden when the land top or a cliff face (the top pushed down by D) covers it; foam, crests, glints and swells skip those points */
      R.foam = () => { // c63 Style #3: a shallow-water ring and a lapping foam band (no bead row)
      /* c98 Style #2 (c97): the hard shallow band is gone; the baked depth canvas gives soft shallows */
      c.lineCap = 'round'; c.lineJoin = 'round';
      const SB = R._sea; if (!SB.fv) SB.fv = edges.map(([a, b]) => { const len = Math.hypot(b.x - a.x, b.y - a.y), k = Math.max(4, Math.round(len / 27)) /* curves need fewer points */; return [8, T * .3].map(off => { const r = []; for (let i = 0; i <= k; i++) { const f = i / k, x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f + D + off; r.push(!SB.cov((x / K1 + y / K2) / 2, (y / K2 - x / K1) / 2)); } return r; }); });
      if (R.cam.z < .6) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; c.beginPath(); edges.forEach(([a, b], ei) => { const vv = SB.fv[ei][0], k = vv.length - 1; let on = false; for (let i = 0; i <= k; i++) { const x = a.x + (b.x - a.x) * i / k, y = a.y + (b.y - a.y) * i / k + D + 4; if (!vv[i]) { on = false; continue; } if (on) c.lineTo(x, y); else c.moveTo(x, y); on = true; } }); c.stroke(); return; } // zoomed out: one line
      [[5, .85, 8, 1.2], [2.5, .45, T * .3, .9]].forEach(([w, al, off, sp], bi) => { c.strokeStyle = 'rgba(255,255,255,' + al + ')'; c.lineWidth = w; c.beginPath();
        const vx0 = R.cam.x - 20, vx1 = R.cam.x + W / R.cam.z + 20, vy0 = R.cam.y - 20, vy1 = R.cam.y + H / R.cam.z + 20; edges.forEach(([a, b], ei) => { if (Math.max(a.x, b.x) < vx0 || Math.min(a.x, b.x) > vx1 || Math.max(a.y, b.y) + D + 30 < vy0 || Math.min(a.y, b.y) + D > vy1) return; /* only the coast on the screen */ const vv = SB.fv[ei][bi], k = vv.length - 1; let L = []; const draw1 = () => { if (L.length > 1) { c.moveTo(...L[0]); for (let i = 1; i < L.length - 1; i++) c.quadraticCurveTo(L[i][0], L[i][1], (L[i][0] + L[i + 1][0]) / 2, (L[i][1] + L[i + 1][1]) / 2); c.lineTo(...L[L.length - 1]); } L = []; };
          for (let i = 0; i <= k; i++) { if (!vv[i]) { draw1(); continue; } const f = i / k, x = a.x + (b.x - a.x) * f; L.push([x, a.y + (b.y - a.y) * f + D + off + Math.sin(x * .0894 + t * sp) * 3 + Math.sin(t * .7 + x * .0224) * (off > 9 ? 3 : 0)]); } draw1(); }); /* c228 (c227 Style #3): one wave along the whole coast, in curves, off the sand */
        c.stroke(); });
      };
    }
    // ground (drawn on the grid, shown as diamonds)
    ground();
    // walkways: free land (or a flower bed / bench / lamp) next to a pen or building is paved; baked into the chunk ground cache
    const paved = lawnMap().paved; /* c189 (c188 QA #2): the path/prop map is built once per zoo state, before the guest tick reads it */
    const objs = Z.objects().filter(o => o.x + o.w >= x0 && o.x <= x1 && o.y + o.h >= y0 && o.y <= y1);
    const habs = objs.filter(o => o.k === 'hab');
    { const n2 = performance.now(); R.flip = R.flip || {}; if (!R.idleAt) R.idleAt = n2 + 4000; if (n2 > R.idleAt) { R.idleAt = n2 + 4000 + Math.random() * 3000; const land = habs, pk = land[Math.floor(Math.random() * land.length)]; if (pk) { R.bump[pk.o.id] = n2; if (Z.SP[pk.o.sp].zone !== 'ocean') R.flip[pk.o.id] = n2 + 2000; /* c112 Art #2: sea animals get idle beats too (no turn) */ const b = R.bubble(pk.o); floatIso(b.x, b.y + 24, '♥', '#ff6b8b'); } } } /* c56 Art #1: an idle beat every 4–7 s: one animal hops, turns round, a heart floats */
    // ---- static ground layer, cached as one screen image until the camera or the zoo changes (c21 perf: pixel fill dominated) ----
    { const zooKey = [W, H, dpr, Z.S.chunks.length, Z.S.land ? Z.S.land.key : '', Z.visiting ? 1 : 0, Z.S.habs.length, Z.S.decor.length, Z.S.builds.length, Z.objects().reduce((a, o) => (a * 31 + o.x * 97 + o.y * 13 + o.w + (o.o.id || 0)) % 1e9, 7), Z.S.habs.reduce((a, h) => a + (h.stars || 0), 0)].join('|'), sig = [R.cam.x, R.cam.y, z, zooKey].join('|'); R.zooKey = zooKey;
      const cvW = c.canvas.width, cvH = c.canvas.height;
      if (!R.gcv || R.gcv.width !== cvW || R.gcv.height !== cvH) { R.gcv = document.createElement('canvas'); R.gcv.width = cvW; R.gcv.height = cvH; R.gcv.getContext('2d', { alpha: false }); R.gsig = ''; } /* c179: the ground layer is opaque too (sea fill first) */
      let paint = sig !== R.gsig; const gc = R.gcam, kz = gc ? z / gc.z : 0, gdx = gc ? Math.round((gc.x - R.cam.x) * z * dpr) : 0, gdy = gc ? Math.round((gc.y - R.cam.y) * z * dpr) : 0;
      const stretch = !wide && paint && Z.art.hold && gc && gc.key === zooKey && kz > 1 && kz < 1.5 && performance.now() - R.gpaintAt < 250 && gdx <= 0 && gdy <= 0 && gdx + cvW * kz >= cvW && gdy + cvH * kz >= cvH; if (stretch) paint = false; // c229: zooming in shows the last ground picture stretched, painted again four times a second; zooming out, the picture was painted wider beforehand
      if (paint && !Z.art.hold && sig === R.gview && performance.now() - R.gpaintAt < 250) { // c229: the view stands still and only some floors are not drawn sharp yet: make them off screen, two a frame, instead of painting the whole ground again every frame (16 ms each for 2–3 s after a zoom)
        if (!R.g1) { const q = document.createElement('canvas'); q.width = q.height = 1; R.g1 = q.getContext('2d'); } const prev = c; c = R.g1; R.fell = false;
        try { for (let cy = Math.floor(y0 / C.chunk); cy * C.chunk < y1; cy++) for (let cx = Math.floor(x0 / C.chunk); cx * C.chunk < x1; cx++) chunkGround(cx, cy, paved); for (const o of habs) { const sp = Z.SP[o.o.sp]; if (sp.zone === 'ocean') tankFull(sp, o); else isoHab(sp, o.x, o.y, o.w, o.h, o.o.id); } } finally { c = prev; }
        paint = !R.fell; } // all there: one last paint, all sharp
      if (paint) { R.gview = sig; R.gcam = { x: R.cam.x, y: R.cam.y, z, key: zooKey }; R.gpaintAt = performance.now(); R.gpaints = (R.gpaints || 0) + 1; const g = R.gcv.getContext('2d'), prev = c; c = g; c.imageSmoothingEnabled = !exact; R.fell = false;
        try { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cvW, cvH);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sea = c.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, '#268fc9'); sea.addColorStop(1, '#1c78b6'); /* c219: the open sea; the bands around the island are drawn below */
    c.fillStyle = sea; c.fillRect(0, 0, W, H);
    { /* c96 Style #3 (c94/c79): sea depth baked once per island shape into a tile-sized canvas and drawn smoothed under the island: turquoise shallows, deeper blue further out */
      const bk = Z.S.land && Z.S.land.key, dk = Z.S.chunks.join(';') + '|' + bk /* c194 (c191 QA #2): a visited zoo with as many plots kept your shallows */;
      R.depthKey = dk;
      if (R.seaK !== dk) { R.seaK = dk; const n = C.chunk, NT = n * T, own = new Set(Z.S.chunks); if (bk) own.add(bk); R.seaP = [[5.6, '#2f9fd4'], [3.1, '#4fc0e0'], [1.25, '#8fe0e8']].map(([w, col], bi) => { const p = new Path2D(), W0 = w * T; for (const key of own) { const [cx, cy] = key.split(',').map(Number); p.rect(cx * NT - 1, cy * NT - 1, NT + 2, NT + 2); for (const [dx, dy, x1, y1, x2, y2] of [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]]) if (!own.has((cx + dx) + ',' + (cy + dy))) { const m = Math.max(3, Math.round(NT / (W0 * .62))); for (let i = 0; i <= m; i++) { const f = i / m, x = (cx + x1 + (x2 - x1) * f) * NT, y = (cy + y1 + (y2 - y1) * f) * NT, q = W0 * (.84 + .3 * hash(Math.round(x / 7) + bi * 31, Math.round(y / 7) + 5)); p.moveTo(x + q, y); p.arc(x, y, q, 0, Math.PI * 2); } } } return [p, col]; }); }
      const z = R.cam.z; c.save(); c.setTransform(dpr * z * K1, dpr * z * K2, -dpr * z * K1, dpr * z * K2, e, f + dpr * z * T * .62); for (const [p, col] of R.seaP) { c.fillStyle = col; c.fill(p); } c.restore(); /* c219 (c218 Style #1): flat turquoise bands at sea level, below the cliff */
      }
          upright();
      for (const [a, b, ix, iy, ap, bt] of backs) { const NT = C.chunk * T, dx = (b.x - a.x) / NT, dy = (b.y - a.y) / NT, o = k => [a.x - ix * k - (ap ? dx * k : 0), a.y - iy * k - (ap ? dy * k : 0), b.x - (bt ? 0 : ix * k) - (bt ? dx * k * 1.6 : 0), b.y - (bt ? 0 : iy * k) - (bt ? dy * k * 1.6 : 0)], /* c199 (c197 QA): at a side corner the strips taper into the corner (they stuck out as square stubs) */ A0 = o(0), A9 = o(9), AF = o(14); c.fillStyle = '#e8d29a'; c.beginPath(); c.moveTo(A0[0], A0[1]); c.lineTo(A0[2], A0[3]); c.lineTo(A9[2], A9[3]); c.lineTo(A9[0], A9[1]); c.closePath(); c.fill(); c.lineCap = 'round'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(A9[0], A9[1]); c.lineTo(A9[2], A9[3]); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(AF[0], AF[1]); c.lineTo(AF[2], AF[3]); c.stroke(); } /* c191 (c188 Style #3) back coast: sand, ink and a foam band, all offshore; c194 (c191 QA #1): baked before the cliffs and the ground, so back-row props, pens and tanks draw over it (it cut across them) */
      for (const [a, b, c1, c2] of edges) { c.save(); c.transform(b.x - a.x, b.y - a.y, 0, D, a.x, a.y); const gr = c.createLinearGradient(0, 0, 0, 1); gr.addColorStop(0, c1); gr.addColorStop(1, c2); c.fillStyle = gr; c.fillRect(0, 0, 1, 1.02); c.restore(); /* c101 Style #3: the gradient runs down the face, so it no longer restarts at each chunk */
        { const len = Math.hypot(b.x - a.x, b.y - a.y), at = f => [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f], hh = i => hash(Math.round(a.x * 3 + i * 17), Math.round(a.y * 5 + i * 11)), m = Math.max(3, Math.round(len / 34)), cutf = [0]; for (let i = 1; i < m; i++) cutf.push((i + (hh(i) - .5) * .5) / m); cutf.push(1); // rock facets, two tones, with a crack between them
          for (let i = 0; i < m; i++) { const f0 = cutf[i], f1 = cutf[i + 1], [x0, y0] = at(f0), [x1, y1] = at(f1), s0 = i ? (hh(i + 40) - .5) * 12 : 0, s1 = i < m - 1 ? (hh(i + 41) - .5) * 12 : 0, h3 = hh(i + 80), mh = (x, y) => D * (.36 + hash(Math.round(x * 2), Math.round(y * 2)) * .28), md = mh(x0, y0), m2 = mh(x1, y1) /* c228: neighbours share the layer's height at every cut, plots too */, sl = (b.y - a.y) / (b.x - a.x || 1); c.fillStyle = h3 < .5 ? 'rgba(255,226,170,.16)' : 'rgba(48,24,20,.13)'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x1 + s1, y1 + s1 * sl + m2); c.lineTo(x0 + s0, y0 + s0 * sl + md); c.closePath(); c.fill(); c.fillStyle = h3 < .5 ? 'rgba(48,24,20,.12)' : 'rgba(255,226,170,.1)'; c.beginPath(); c.moveTo(x0 + s0, y0 + s0 * sl + md); c.lineTo(x1 + s1, y1 + s1 * sl + m2); c.lineTo(x1, y1 + D); c.lineTo(x0, y0 + D); c.closePath(); c.fill(); if (i) { c.strokeStyle = 'rgba(58,32,20,.55)'; c.lineWidth = 1.8; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0, y0 + 6); c.lineTo(x0 + s0, y0 + s0 * sl + md); c.lineTo(x0, y0 + D - 8); c.stroke(); } }
          const n2 = Math.max(4, Math.round(len / 17)), lip = o => { c.moveTo(a.x, a.y - 1); c.lineTo(b.x, b.y - 1); c.lineTo(b.x, b.y + 5 + o); for (let i = n2; i > 0; i--) { const [x1] = at(i / n2), [x0, y0] = at((i - 1) / n2), y1 = at(i / n2)[1], d = 7 + hh(i + 120) * 11 + o; c.bezierCurveTo(x1 + (x0 - x1) * .1, y1 + d + 3, x1 + (x0 - x1) * .9, y0 + d + 3, x0, y0 + 4 + o); } c.closePath(); };
          c.fillStyle = 'rgba(40,26,16,.3)'; c.beginPath(); lip(5); c.fill(); c.fillStyle = '#5fa843'; c.beginPath(); lip(0); c.fill(); c.strokeStyle = '#2f5a24'; c.lineWidth = 1.8; c.lineJoin = 'round'; c.stroke(); c.strokeStyle = '#a4dd72'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(a.x, a.y + 1); c.lineTo(b.x, b.y + 1); c.stroke(); } /* c219 (c218 Style #1): grass hangs over the rock */
        c.fillStyle = '#e8d29a'; c.beginPath(); c.moveTo(a.x, a.y + D - 9); c.lineTo(b.x, b.y + D - 9); c.lineTo(b.x, b.y + D); c.lineTo(a.x, a.y + D); c.fill(); c.strokeStyle = 'rgba(150,110,60,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(a.x, a.y + D - 9); c.lineTo(b.x, b.y + D - 9); c.stroke(); // c117: sand at the waterline, not as trim under the grass
        c.strokeStyle = '#3b2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(a.x, a.y + D); c.lineTo(b.x, b.y + D); c.stroke(); }
      // c98: no hard shallows band (baked depth)
          ground();
    ground(); if (!Z.visiting && !Z.S.land && Z.nextChunk()) { const n = C.chunk, [cx, cy] = Z.nextChunk().split(',').map(Number); /* c224 (c221 Style #3): the bank lies behind the lawn, so it never covers a tree top (and it is baked, not drawn every frame) */
      { /* c93 Style #3: an irregular sand bank with a shallow rim and a foam line, not stacked rounded squares */
        const X0 = cx * n * T, Y0 = cy * n * T, W0 = n * T, ccx = X0 + W0 / 2, ccy = Y0 + W0 / 2, sd = cx * 31 + cy * 17;
        const blob = (rad, wob, k0) => { c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, /* c145 (c143 Style #3): 72 steps, no visible facets */ sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** .55, r = rad * sq * (1 + wob * (Math.sin(a * 3 + sd) * .5 + Math.sin(a * 5 + sd * 1.7 + k0) * .35)); const px = ccx + Math.cos(a) * r, py = ccy + Math.sin(a) * r; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); };
        c.save(); for (const k2 of Z.S.chunks) { const [ax, ay] = k2.split(',').map(Number); if (Math.abs(ax - cx) > 1 || Math.abs(ay - cy) > 1) continue; const q = new Path2D(), x0 = ax * W0, y0 = ay * W0, x1 = x0 + W0, y1 = y0 + W0, dn = T * .62 / K1; q.rect(X0 - W0 * 2, Y0 - W0 * 2, W0 * 5, W0 * 5); q.moveTo(x0, y0); q.lineTo(x1, y0); q.lineTo(x1 + dn, y0 + dn); q.lineTo(x1 + dn, y1 + dn); q.lineTo(x0 + dn, y1 + dn); q.lineTo(x0, y1); q.closePath(); c.clip(q, 'evenodd'); } /* each neighbouring plot with its cliff */ blob(W0 * .56, .1, 0); c.fillStyle = '#4fc0e0'; c.fill(); blob(W0 * .47, .08, 0); c.fillStyle = '#8fe0e8'; c.fill(); /* c225: the same flat shallows as the island */ c.restore(); /* c219: the bank's shallows never wash over the land */
        for (let k = 6; k >= 1; k--) { c.save(); c.translate(T * .04 * k, T * .04 * k); blob(W0 * .36, .1, 1); c.fillStyle = k === 6 ? '#8f6e3e' : '#a8854e'; c.fill(); if (k === 6) { c.strokeStyle = 'rgba(80,52,26,.75)'; c.lineWidth = 2.5; c.stroke(); } c.restore(); } /* c145 (c143 Style #3): an extruded wet-sand side about .25T thick, inked at the foot, like the island's cliff */ c.save(); c.translate(T * .24, T * .24); blob(W0 * .38, .1, 1); c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 6; c.stroke(); c.restore(); /* c187 (c184 Style #3): the foam line sits at the waterline, the foot of the wet-sand side (it ran across the side like a layer cake) */
        blob(W0 * .36, .1, 1); c.fillStyle = '#c9ad6e'; c.fill(); c.save(); c.clip(); c.fillStyle = '#e4cc8e'; c.save(); c.translate(-T * .22, -T * .22); blob(W0 * .36, .1, 1); c.restore(); c.fill(); c.restore(); /* c115 Style #3: cel shadow band on the lower edge */
        blob(W0 * .22, .14, 2); c.fillStyle = '#f2e2b4'; c.fill();
        { c.save(); blob(W0 * .36, .1, 1); c.clip(); c.strokeStyle = 'rgba(185,154,94,.6)'; c.lineWidth = T * .1; blob(W0 * .36, .1, 1); c.stroke(); /* c145: a wet band just inside the edge */
          for (let k = 0; k < 12; k++) { const a2 = k * 2.399 + sd, r2 = W0 * (.06 + ((k * 37 + sd) % 23) / 23 * .26), px = ccx + Math.cos(a2) * r2, py = ccy + Math.sin(a2) * r2; c.fillStyle = k % 3 ? '#b8986a' : '#fff4e6'; c.beginPath(); c.ellipse(px, py, k % 3 ? 3 : 4, k % 3 ? 2.2 : 3, a2, 0, 7); c.fill(); } /* shells and pebbles */
          c.strokeStyle = '#7cae4a'; c.lineWidth = 2.2; c.lineCap = 'round'; for (const [ox, oy] of [[-.18, -.12], [.14, .16]]) { const gx = ccx + W0 * ox, gy = ccy + W0 * oy; c.beginPath(); for (const d of [-1, 0, 1]) { c.moveTo(gx + d * 3, gy); c.quadraticCurveTo(gx + d * 5, gy - 8, gx + d * 8, gy - 13 + Math.abs(d) * 2); } c.stroke(); } /* beach grass */
          c.restore(); }
        blob(W0 * .36, .1, 1); c.strokeStyle = 'rgba(80,52,26,.75)'; c.lineWidth = 2.5; c.stroke(); /* c115 Style #3: inked like the island, a highlight on top */ } }
    upright();
    for (let cy = Math.floor(y0 / C.chunk); cy * C.chunk < y1; cy++) for (let cx = Math.floor(x0 / C.chunk); cx * C.chunk < x1; cx++) chunkGround(cx, cy, paved);
    ground();
    upright(); for (const o of habs) { const sp = Z.SP[o.o.sp]; if (sp.zone !== 'ocean') isoHab(sp, o.x, o.y, o.w, o.h, o.o.id); } ground();
    castAll(habs); upright(); for (const o of habs) { const sp = Z.SP[o.o.sp]; if (sp.zone === 'ocean') tankFull(sp, o); } ground(); /* c225 (c221 Style #2): floors, then what tanks and fences throw on them and on the paving, then the tanks */ // floors baked; a tank is one image with its walls (c173: back in the bake; it is drawn again in depth order only when something stands behind it) // floors baked; a tank is one image with its walls
        } finally { c = prev; }
        R.gsig = R.fell ? '' : sig; } // a frame that used a placeholder or another resolution is redrawn next frame
      if (wide) return;
      c.setTransform(1, 0, 0, 1, 0, 0); if (stretch) c.drawImage(R.gcv, gdx, gdy, cvW * kz, cvH * kz); else c.drawImage(R.gcv, 0, 0); upright(); R.foam(); ground();
    }
    { // the sea moves: drifting wave crests and blinking glints on every visible sea tile (c18 Art/Art Style: the sea was a still gradient)
      const bk = Z.S.land && Z.S.land.key, wx0 = Math.floor(Math.min(...cs.map(q => q.x)) / T) - 1, wx1 = Math.ceil(Math.max(...cs.map(q => q.x)) / T) + 1, wy0 = Math.floor(Math.min(...cs.map(q => q.y)) / T) - 1, wy1 = Math.ceil(Math.max(...cs.map(q => q.y)) / T) + 1;
      const SB = R._sea, sea = (x, y) => !SB.land(x, y), cov = SB.cov, far = R.cam.z < .6; /* c190: one land grid (was a string key per tile) */ // zoomed out: fewer crests, no glints or swells
      c.lineCap = 'round'; c.lineWidth = 3; const gl = [], bands = [[], [], []];
      for (let y = wy0; y < wy1; y++) for (let x = wx0; x < wx1; x++) { const hh = ((x * 73856093) ^ (y * 19349663)) >>> 0; if (hh % (far ? 13 : 8) !== 0 || !sea(x, y)) continue; /* c96: fewer crests */ // hashed: no lattice
        const jx = (hh >>> 4) % 41 - 20, jy = (hh >>> 9) % 31 - 15, rr = 10 + (hh >>> 13) % 9, ph = t * .8 + x * 1.3 + y * .7, cx = x * T + 32 + jx + Math.sin(ph) * 7, cy = y * T + 32 + jy + Math.cos(ph * .7) * 3; if (cov(cx, cy) || cov(cx - rr * .9, cy - rr * .25) || cov(cx + rr * .9, cy - rr * .25)) continue; /* c190 (c188 Style #1): no crest on a cliff or the land */
        const band = bands[(hh >>> 17) % 3]; band.push([cx, cy, rr]);
        const a = far ? 0 : Math.sin(t * 1.7 + x * y); if (a > .6 && !cov(cx + 14, cy - 6)) gl.push([cx + 14, cy - 6, (a - .6) * 2.2]); /* c194 (c191 QA #1) */ }
      R._crests = bands; /* c190: read by the smoke test */
      bands.forEach((b, i) => { c.fillStyle = 'rgba(255,255,255,' + [.3, .42, .55][i] + ')'; c.beginPath(); for (const [cx, cy, rr] of b) { const q = rr * .8, h1 = rr * .95, h2 = rr * .42; c.moveTo(cx - q, cy + q); c.quadraticCurveTo(cx - h1, cy - h1, cx + q, cy - q); c.quadraticCurveTo(cx - h2, cy - h2, cx - q, cy + q); } c.fill(); }); /* c219: swells that taper at both ends and lie level on the screen */ c.strokeStyle = 'rgba(127,211,238,.35)'; c.lineWidth = 2; c.beginPath();
      c.stroke(); for (const [gx, gy, a] of gl) { c.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; c.beginPath(); c.arc(gx, gy, 2.6, 0, 7); c.fill(); }
    }
    const n = C.chunk, signs = [];
    for (const key of Z.visiting ? [] : [Z.S.land ? Z.S.land.key : Z.nextChunk()].filter(Boolean)) { // only the next plot (or the one being built); c162: none in a zoo you visit
      const [cx, cy] = key.split(',').map(Number);
      signs.push([cx, cy]);
    }
    const PL = R.placing; let okp = false;
    if (PL && PL.x != null) {
      okp = PL.kind === 'move' ? Z.canPlace(PL.x, PL.y, PL.w, PL.h, PL.zone, PL.obj) : Z.canPlace(PL.x, PL.y, PL.w, PL.h, PL.zone); PL.ok = okp;
      if (PL.sp) { c.globalAlpha = .75; Z.art.habitat(c, Z.SP[PL.sp], PL.x * T, PL.y * T, PL.w, PL.h, T, t, 1); c.globalAlpha = 1; }
      c.fillStyle = okp ? 'rgba(60,220,110,.3)' : 'rgba(240,60,60,.34)'; c.fillRect(PL.x * T, PL.y * T, PL.w * T, PL.h * T);
      c.strokeStyle = okp ? '#2ecc71' : '#e74c3c'; c.lineWidth = 4; c.strokeRect(PL.x * T + 2, PL.y * T + 2, PL.w * T - 4, PL.h * T - 4);
    }
    // ---- upright things, back to front ----
    upright();
    R.signAt = null;
    const signOvl = []; /* c124: a pinned sign is drawn after the pens, so none covers it */
    for (const [cx, cy] of Z.S.habs.length && !Z.visiting ? signs : []) { // no expansion signs before the first habitat (c158: nor in a zoo you visit)
      let info = Z.chunkInfo(), q = P((cx + .5) * n * T, (cy + .5) * n * T), sx = Math.min(Math.max(q.x, R.cam.x + 70 / R.cam.z), R.cam.x + (W - 70) / R.cam.z) /* c95 FTUE #3: the sign stays fully on screen */, sy = Math.max(R.cam.y + (64 + 50) / R.cam.z, Math.min(q.y, R.cam.y + (H - 140) / R.cam.z)) /* c119: above the bottom buttons, below the HUD */, can = true, bld = !!Z.S.land; R.signAt = { x: sx, y: sy, k: cx + ',' + cy, pin: Math.abs(sx - q.x) > 1 || Math.abs(sy - q.y) > 1 /* c122 QA #1: a sign pinned to the screen edge sits on top, so it wins taps */ }; R.signAt.s = R.signAt.pin ? 1 / R.cam.z : 1; /* c125: pinned, it keeps one screen size (it filled the view when zoomed in) */
      const sk = R.signAt.s; R.signAt.chip = R.signAt.pin && (!bld || Z.landLeft() > 0); /* c219 (c218 Art #3): Expand too, so no board covers a face */ /* c140 Art #3: a pinned building plot is a small edge chip, not a board over a pen */ if (R.signAt.chip) { if (q.x < sx - 1) sx = R.cam.x + 50 / R.cam.z; else if (q.x > sx + 1) sx = R.cam.x + (W - 50) / R.cam.z; R.signAt.x = sx; { const ge = document.getElementById('goals'), gr = ge && ge.getBoundingClientRect(), z = R.cam.z, X = (sx - R.cam.x) * z, Y = (sy - R.cam.y) * z; if (gr && gr.height > 0 && X + 40 > gr.left && X - 40 < gr.right && Y > gr.top && Y - 26 < gr.bottom) { sy = R.cam.y + (gr.bottom + 32) / z; R.signAt.y = sy; } } } /* c198 (c191 Art #3): the chip sits flush on the screen edge, not over the middle of a pen; c205 (c203 QA #2): and below the goal cards (it hid under them and a tap opened the goal) */ if (R.signAt.pin && !R.signAt.chip) { const ge = document.getElementById('goals'), gr = ge && ge.getBoundingClientRect(), z = R.cam.z, X = (sx - R.cam.x) * z, Y = (sy - R.cam.y) * z; if (gr && gr.height > 0 && X + 62 > gr.left && X - 62 < gr.right && Y > gr.top && Y - 50 < gr.bottom) { sy = R.cam.y + (gr.bottom + 56) / z; R.signAt.y = sy; } } /* c211 (c209 QA): the pinned Expand board too */ const board = () => { c.save(); c.translate(sx, sy); c.scale(sk, sk); c.translate(-sx, -sy); if (R.signAt.chip) { const f = Z.S.land ? Math.max(0, Math.min(1, 1 - Z.landLeft() / Z.S.land.dur)) : 0, an = Math.atan2(q.y - sy, q.x - sx), ca = Math.cos(an), sa = Math.sin(an), cy0 = sy - 12, ex = sx + ca * 38, ey = cy0 + sa * 12, px = -sa, py = ca; c.fillStyle = '#fff4d6'; c.strokeStyle = '#8b5a2b'; c.lineWidth = 2.5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(ex + ca * 9, ey + sa * 9); c.lineTo(ex + px * 7 - ca * 2, ey + py * 7 - sa * 2); c.lineTo(ex - px * 7 - ca * 2, ey - py * 7 - sa * 2); c.closePath(); c.fill(); c.stroke(); /* an inked pointer toward the plot */ c.beginPath(); c.roundRect(sx - 38, sy - 24, 76, 24, 8); c.fill(); c.stroke(); if (!bld) { const tx = fmt(info.cost); c.font = 'bold 13px Fredoka, sans-serif'; const tw = c.measureText(tx).width; Z.art.coin(c, sx - tw / 2 - 5, sy - 12, 8.5); c.fillStyle = '#5a3a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, sx + 9, sy - 11.5); c.restore(); return; } c.fillStyle = '#b08850'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(sx - 31, sy - 9); c.quadraticCurveTo(sx - 25, sy - 21, sx - 19, sy - 9); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#7a5530'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(sx - 24, sy - 15); c.lineTo(sx - 20, sy - 22); c.stroke(); /* a little mound with a shovel: this is a plot being built */ c.fillStyle = '#5a3a1a'; c.font = 'bold 12px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(time(Z.landLeft()), sx + 7, sy - 14); c.fillStyle = '#e8dcc0'; c.fillRect(sx - 14, sy - 7, 46, 3); c.fillStyle = '#4caf50'; c.fillRect(sx - 14, sy - 7, 46 * f, 3); c.restore(); return; } c.strokeStyle = '#3b2a1a'; c.lineJoin = 'round'; c.fillStyle = '#a8743f'; for (const px of [-34, 34]) { c.lineWidth = 2.2; c.beginPath(); c.roundRect(sx + px - 5, sy - 8, 10, 40, 3); c.fill(); c.stroke(); } c.fillStyle = '#c98d4e'; c.lineWidth = 2.6; c.beginPath(); c.roundRect(sx - 65, sy - 53, 130, 58, 11); c.fill(); c.stroke(); c.fillStyle = '#e0ab6a'; c.beginPath(); c.roundRect(sx - 63, sy - 51, 126, 9, 7); c.fill(); c.fillStyle = '#fff6dc'; c.beginPath(); c.roundRect(sx - 57, sy - 46, 114, 44, 7); c.fill(); c.strokeStyle = '#8b5a2b'; c.lineWidth = 1.6; c.stroke(); /* c219: a wooden sign on two posts */
      c.fillStyle = '#5a3a1a'; c.font = 'bold 15px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(bld ? (Z.landLeft() > 0 ? 'Building…' : 'Ready!') : 'Expand', sx, sy - 35); if (bld) c.fillText(time(Z.landLeft()), sx, sy - 16); else { const tx = fmt(info.cost), tw = c.measureText(tx).width; c.fillText(tx, sx + 9, sy - 16); Z.art.coin(c, sx + 9 - tw / 2 - 12, sy - 17, 8.5); } /* c106 Slop #2: a coin, like the shop, not the word */
        if (bld) { const f = Math.max(0, Math.min(1, 1 - Z.landLeft() / Z.S.land.dur)); c.fillStyle = '#e8dcc0'; c.fillRect(sx - 48, sy - 9, 96, 5); c.fillStyle = '#4caf50'; c.fillRect(sx - 48, sy - 9, 96 * f, 5); } c.restore(); }; // progress bar
      if (R.signAt.pin) signOvl.push(board); else board();
      if (bld) { const ps = [], N = C.chunk * T; for (let k = 0; k <= 8; k++) { const e = Math.floor(k / 2) % 4, f2 = (k % 2) * .5; const wx = e === 0 ? f2 : e === 1 ? 1 : e === 2 ? 1 - f2 : 0, wy = e === 0 ? 0 : e === 1 ? f2 : e === 2 ? 1 : 1 - f2; ps.push(P((cx + wx) * N + (wx ? -6 : 6), (cy + wy) * N + (wy ? -6 : 6))); } /* c113 Style #3: a stake-and-rope fence around the building plot */
        c.strokeStyle = '#7a5530'; c.lineWidth = 2.5; c.beginPath(); for (let k = 0; k < 8; k++) { /* c121: a darker rope that reads on sand */ const a = ps[k], b = ps[k + 1]; c.moveTo(a.x, a.y - 14); c.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - 8, b.x, b.y - 14); } c.stroke();
        for (let k = 0; k < 8; k++) { const a = ps[k]; c.fillStyle = '#b07a42'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.8; c.beginPath(); c.roundRect(a.x - 3, a.y - 20, 6, 22, 2); c.fill(); c.stroke(); }
        { // builders' props
        /* c230 (c227 Art): drawn with the animals' kit in objects.js; back to front, clear of the sign and of the rope */
        const at1 = (u, v) => P((cx + u) * C.chunk * T, (cy + v) * C.chunk * T); for (const [id, u, v, k, q1] of [['heap', .7, .24, .84, 1], ['heap', .24, .7, 1, 0], ['planks', .8, .52, .92, 0], ['crate', .5, .88, 1, 0], ['barrow', .76, .82, 1.05, 0]]) { const m = at1(u, v); Z.art.site(c, id, m.x, m.y, T * k, t, q1); } } }
    }
    if (R.apos) { const live = new Set(Z.S.habs.map(h => String(h.id))); for (const k of Object.keys(R.apos)) if (!live.has(k)) { delete R.apos[k]; if (R.top) delete R.top[k]; } } /* c97 QA #2: no positions of sold pens */
    const layK = Z.S.habs.reduce((q, h) => (q * 31 + h.id * 7 + h.x * 97 + h.y * 13) % 1e9, 7) + '|' + (R.cam.z < .6);
    const pillSpot = (o, pc, x, y, kz) => { // c219 (c218 Art #3): the pill stands at the animal's feet, or on the pen's front fence when that would cover another animal's face. c225 (c224 QA #1): animals walk now, so a pill that sits on a face looks again (at most every .6 s), takes the spot with the least cover of nine, and glides there
      const M2 = R.pillAt || (R.pillAt = {}), id = o.o.id, n1 = performance.now(); let e = M2[id]; if (e && e.k !== layK) e = null;
      if (!R.top || (!e && Z.S.habs.some(h => Z.SP[h.sp].zone !== 'ocean' && !(R.apos && R.apos[h.id] && R.top[h.id] != null) && R.seen && R.seen.has(h.id)))) return [x, y];
      const m = (p, q, f) => [p.x + (q.x - p.x) * f, p.y + (q.y - p.y) * f + 3], at = i => i === 0 ? [x, y] : m(...(i % 2 ? [pc.left, pc.bottom] : [pc.right, pc.bottom]), [.72, .72, .42, .42, .88, .88, .2, .2][i - 1]);
      const cover = (px, py) => { let s = 0; for (const h of Z.S.habs) { if (h === o.o || Z.SP[h.sp].zone === 'ocean' || !R.apos[h.id] || R.top[h.id] == null) continue; const ap = R.apos[h.id], tp = R.top[h.id], ht = ap.y - tp, bx = R.box && R.box[h.id], hw = bx ? bx.e.w * .4 : ht * .55, mx2 = bx ? bx.x - bx.e.ox + bx.e.w / 2 : ap.x, w = Math.min(px + 16 * kz, mx2 + hw) - Math.max(px - 16 * kz, mx2 - hw), v = Math.min(py + 8 * kz, tp + ht * .55) - Math.max(py - 8 * kz, tp); if (w > 0 && v > 0) s += w * v; } return s; };
      if (!e || n1 - e.at > 600) { const i0 = e ? e.i : -1, c0 = e ? cover(...at(i0)) : 1e9; let bi = i0, bs = c0; if (c0 > 0) for (let i = 0; i < 9; i++) { const s = cover(...at(i)); if (s < bs - (e ? 20 : 0)) { bs = s; bi = i; } if (!s) break; } if (bi < 0) bi = 0; const ne = { k: layK, i: bi, at: n1, t0: 0 }; if (e && bi !== i0) { const a = at(i0), b = at(bi); ne.t0 = n1; ne.dx = a[0] - b[0]; ne.dy = a[1] - b[1]; } else if (e) { ne.t0 = e.t0; ne.dx = e.dx; ne.dy = e.dy; } e = M2[id] = ne; }
      const q = at(e.i), k = e.t0 ? Math.min(1, (n1 - e.t0) / 220) : 1, f = 1 - k * k * (3 - 2 * k); return (R._pill || (R._pill = {}))[id] = k < 1 ? [q[0] + e.dx * f, q[1] + e.dy * f] : q; };
    R.seen = new Set(habs.map(h => h.o.id));
    const warm = []; const items = [], ovl = []; /* c39: badges and star strips draw after every pen, never under a neighbour */
    for (const o of habs) {
      const sp = Z.SP[o.o.sp], pc = penCorners(o.x, o.y, o.w, o.h), oc = sp.zone === 'ocean';
      if (!oc) { items.push({ ph: o, y: pc.left.y + 1, f: () => dropIn(o, 'back', [pc.left.x - T * .3, pc.top.x], () => fenceCached(o, 'back', [pc.left.x - T * .3, pc.top.x])) }); items.push({ ph: o, y: pc.right.y + 1, f: () => dropIn(o, 'back', [pc.top.x, pc.right.x + T * .3], () => fenceCached(o, 'back', [pc.top.x, pc.right.x + T * .3])) }); } // c128 QA #3: the back fence in 2 edge items (per-tile cost ~36% more per frame); a guest behind an edge still sorts before it
      const inPen = y => Math.max(pc.left.y, pc.right.y) + 2 + (y - pc.top.y) * .001; // c125 Art #1: the pen's own animal and props stay over its back rails, under its front rails
      // front fences / tank rails are sorted one edge tile at a time, so decor standing in front of a tile is drawn over it (c22 QA)
      for (const [A, B, nn] of [[pc.left, pc.bottom, o.w], [pc.bottom, pc.right, o.h]]) for (let i = 0; i < nn; i++) {
        const a = { x: A.x + (B.x - A.x) * i / nn, y: A.y + (B.y - A.y) * i / nn }, b = { x: A.x + (B.x - A.x) * (i + 1) / nn, y: A.y + (B.y - A.y) * (i + 1) / nn };
        const xr = [a.x - (i === 0 ? T * .3 : 0), b.x + (i === nn - 1 ? T * .3 : 0)];
        items.push({ ph: o, y: Math.max(a.y, b.y) + 1, f: oc ? () => fenceEdge(a, b, 1, 'rail', i === 0, i === nn - 1) : () => dropIn(o, 'front', xr, () => fenceCached(o, 'front', xr)) });
      }
      const ocf = oc && 'front';
      { const cx0 = (pc.left.x + pc.right.x) / 2, cy0 = (pc.top.y + pc.bottom.y) / 2, ins = q => ({ x: q.x + (cx0 - q.x) * .07, y: q.y + (cy0 - q.y) * .07 }), rc = { left: ins(pc.left), top: ins(pc.top), right: ins(pc.right), bottom: ins(pc.bottom) }; /* corners copied now, set 7% in from the rails so the line sits on the floor, not on the rail base */ const ring = (pts, fill) => { const k = .8 + .2 * Math.abs(Math.sin(t * 3)); c.save(); c.beginPath(); c.moveTo(pts[0].x, pts[0].y); for (const q of pts.slice(1)) c.lineTo(q.x, q.y); if (fill) { c.closePath(); c.fillStyle = 'rgba(255,210,63,.1)'; c.fill(); c.beginPath(); c.moveTo(rc.left.x, rc.left.y); c.lineTo(rc.top.x, rc.top.y); c.lineTo(rc.right.x, rc.right.y); } c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = k; c.strokeStyle = '#3b2a1a'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.stroke(); c.restore(); }; items.push({ ph: o, y: inPen(rc.top.y) - .5, f: () => { if (R.selected === o.o) ring([rc.left, rc.top, rc.right, rc.bottom], true); } }); ovl.push(() => { if (R.selected === o.o) ring([rc.right, rc.bottom, rc.left]); }); } /* c52 Art #3: the selected pen glows; c214 (c209 Art #2): the back edges sit over the back rails and under the animal (on top they cut across its chest and the guests), the front edges stay on top, inked like the litter ring */
      { const ap0 = R.apos && R.apos[o.o.id]; var bAx = ap0 ? ap0.x : pc.bottom.x, bAy = ap0 ? ap0.y + 8 : pc.bottom.y + 10; } /* c66 Art #3: badges sit at the animal's feet, not the pen corner */
      items.push({ ph: o, y: pc.bottom.y + T * .5, f: () => { const ap = !oc && R.apos && R.apos[o.o.id], ax0 = ap ? ap.x : oc ? pc.left.x + (pc.bottom.x - pc.left.x) * .3 /* c91 Art #2: on the rim near the left corner, outside the swim loop */ : pc.bottom.x, ay0 = ap ? Math.min(ap.y + 8, pc.bottom.y + 4) : oc ? pc.left.y + (pc.bottom.y - pc.left.y) * .3 - TANK_H + 4 /* c89/c91 Art #2: on the glass rim, clear of the pen in front and the swimmer */ : pc.bottom.y + 10; /* c67 QA #1: sorted at the front (over its own fence), placed at the land animal; tanks keep the front corner */ /* c40: depth-sorted at the gate (on top of its own pen, behind pens in front); drawing over everything covered animals */
        const st = o.o.stars || 0, cnt = o.o.n || 1, kz = Math.max(1, 1 / R.cam.z), mx = st > 0 && st >= Z.maxStars(o.o); /* c125 Advocate #1: a pen at its star cap gets a gold tag */
        { const sc2 = cnt > 1, rr0 = (o.o.rare || 0) > 0 && (R.selected === o.o || (o.o.n >= 4 && o.o.rare >= o.o.n)) /* c134 Advocate #1: a whole rare family keeps ✨ on its pill */, paid = !mx && o.o.starPaid > 0 ? Math.min(1, o.o.starPaid / Math.max(1, Z.upgradeCost(o.o))) : 0; /* c128 Art #3: one merged '×N ★S' pill at every zoom (was a ★ pill + a ×N circle up close) */ /* c109 Advocate #2: owner rule, the ×N family count shows at every zoom */ if (!sc2 && !st && !paid) return; const far = R.cam.z < .6 && sc2 /* c140 Art #1: zoomed out, the pill is just the family count (stars are on the fence caps) */, lb = (rr0 ? '✨' : '') + (sc2 ? '×' + cnt : '') + (far ? '' : st ? (sc2 ? ' ' : '') + '★' + st : paid && !sc2 ? '★0' : ''), apF = R.apos && R.apos[o.o.id], up0 = oc ? TANK_H * .55 : 0, pcT = oc ? { left: { x: pc.left.x, y: pc.left.y - up0 }, bottom: { x: pc.bottom.x, y: pc.bottom.y - up0 }, right: { x: pc.right.x, y: pc.right.y - up0 } } : pc, spot = oc ? (R.apos ? pillSpot(o, pcT, pc.bottom.x, pc.bottom.y - up0, kz) : null) /* c228 (c227 QA): a tank's pill keeps off faces too */ : apF ? pillSpot(o, pc, apF.x, Math.min(apF.y + 13 * kz, pc.bottom.y + 2 * kz), kz) : null, ax0 = spot ? spot[0] : pc.bottom.x, ay0 = spot ? spot[1] : apF && !oc ? Math.min(apF.y + 13 * kz, pc.bottom.y + 2 * kz) : pc.bottom.y - TANK_H * .55; /* c122 Art #1: on the tank's own stand, not on the ground of the pen in front */ /* c116 Art #3: just below the feet, off the animal */ /* c107 Art #1: at the animal's feet, so it never reads as the pen in front's */ /* c82 Art #1 / Slop #1: on the path at the pen's front corner, smaller; ★ only below .5 */ /* c79 Art #1 / Advocate #1: one compact ×N ★S pill when zoomed out, so families and stars stay visible */
          ovl.push(() => { const pp = R.pillPop && R.pillPop[o.o.id], pdt = pp ? performance.now() - pp.t0 : 1e9, psc = pdt < 300 ? 1 + .35 * Math.sin(pdt / 300 * Math.PI) : 1; if (pp && pdt > 1200) delete R.pillPop[o.o.id]; else if (pp && !pp.plus && pdt < 300) { pp.plus = 1; R.pops.push({ x: ax0, y: ay0, t0: performance.now() }); } /* c201 (c197 Art #2): a 4-star spark burst at the pill, no '+1' over the new count and the animal's face */ /* c199 (c197 QA #2): a pen drawn later (off screen at the time) gets no stale +1 */ /* c197 (c191 Art #2): a new baby pops the pen's own ×N pill (scale 1.35, gold for 1 s) with a small +1, instead of a big ×N rising through the animal */ if (psc !== 1) { c.save(); c.translate(ax0, ay0); c.scale(psc, psc); c.translate(-ax0, -ay0); } c.font = 'bold ' + Math.round(11 * kz) + 'px Fredoka, sans-serif'; const tw = c.measureText(lb.replace('✨', '')).width + (rr0 ? 25 : 12) * kz; c.fillStyle = pdt < 1000 ? '#ffd23f' : '#ffffff'; c.strokeStyle = '#5a3a1a'; c.lineWidth = 2 * kz; c.beginPath(); c.roundRect(ax0 - tw / 2, ay0 - 9 * kz, tw, 18 * kz, 9 * kz); c.fill(); c.stroke(); if (mx) { c.strokeStyle = '#ffd23f'; c.lineWidth = 2 * kz; c.stroke(); } /* c140 Art #1: a capped pen gets a gold rim, not a gold fill: the coin bubble stays the one gold sign */
          c.fillStyle = '#5a3a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'; sparkText(lb, ax0, ay0 + kz, 11 * kz); if (paid) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(ax0 - tw / 2 + 5 * kz, ay0 + 10 * kz, tw - 10 * kz, 3 * kz); c.fillStyle = '#ffd23f'; c.fillRect(ax0 - tw / 2 + 5 * kz, ay0 + 10 * kz, (tw - 10 * kz) * paid, 3 * kz); } if (psc !== 1) c.restore(); }); /* c128: the put-in bar sits under the pill */ /* c94 Art #1: drawn over everything at far zoom (it sits on the path) */ return; }
        const rr = (o.o.rare || 0) > 0 && R.selected === o.o; /* c58 Art #2: ✨ only on the selected pen (most pens are rare late) */ if ((cnt > 1 || rr) && R.cam.z >= .7) { const gold = rr && R.selected === o.o; /* c49: gold only on the selected rare, pills hidden when zoomed out */ const lbl = (rr ? '✨' : '') + (cnt > 1 ? '×' + cnt : ''), w2 = (rr && cnt > 1 ? 9 : 0) * kz, bx2 = ax0 + (st ? 2 * 6.5 + 10 : 0) + (12 + w2 / kz) * kz, by2 = ay0; c.fillStyle = gold ? '#fff4c2' : '#ffffff'; c.strokeStyle = gold ? '#d99a00' : '#5a3a1a'; c.lineWidth = (gold ? 3 : 2) * kz; c.beginPath(); c.roundRect(bx2 - 13 * kz - w2, by2 - 13 * kz, 26 * kz + w2 * 2, 26 * kz, 13 * kz); c.fill(); c.stroke(); c.fillStyle = '#5a3a1a'; c.font = 'bold ' + Math.round(14 * kz) + 'px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lbl, bx2, by2 + 1); } /* c46 Advocate #1: a rare colour gets a gold ✨ badge, so it never reads as a wrong species */ /* how many animals live here; stays readable when zoomed out */
        if (!st && o.o.starPaid > 0 && R.cam.z >= .7) { const fr = Math.min(1, o.o.starPaid / Math.max(1, Z.upgradeCost(o.o))), w0 = 34; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(ax0 - w0 / 2, ay0 + 7, w0, 3); c.fillStyle = '#ffd23f'; c.fillRect(ax0 - w0 / 2, ay0 + 7, w0 * fr, 3); } /* c103 QA #1: the put-in bar on a ★0 pen too */
        if (!st || R.cam.z < .7) return;
        const bx = ax0, by = ay0, w = 2 * 13 + 12;
        c.fillStyle = mx ? '#ffd23f' : '#5a3a1a'; c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.beginPath(); c.roundRect(bx - w / 2, by - 10, w, 20, 8); c.fill(); if (mx) c.stroke();
        if (o.o.starPaid > 0) { const fr = Math.min(1, o.o.starPaid / Math.max(1, Z.upgradeCost(o.o))); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(bx - w / 2 + 4, by + 7, w - 8, 3); c.fillStyle = '#ffd23f'; c.fillRect(bx - w / 2 + 4, by + 7, (w - 8) * fr, 3); } /* c102 Loop #1 (c100): coins put in show on the map */ c.fillStyle = mx ? '#5a3a1a' : '#ffd23f'; c.font = 'bold 13px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('★' + st /* c97 Slop #2: one format everywhere, like the far pill */, bx, by + 1);
      } });
      const prop = Z.art.PROPS[sp.ground];
      const acc = prop === 'acacia', sd0 = o.o.id % 2; /* c208 (c203 Art #3): the tall acacia stands in a side corner (at the back corner its trunk rose out of the animal's spine); the ★4 prop takes the back corner */
      if (prop && !oc) { const q = acc ? P((o.x + o.w * (sd0 ? .25 : .8)) * T, (o.y + o.h * (sd0 ? .8 : .25)) * T) : P((o.x + o.w * .22) * T, (o.y + o.h * .22) * T); items.push({ ph: o, y: inPen(acc ? pc.top.y : q.y), f: () => Z.art.propCached(c, prop, q.x, q.y, T * .8, R.cam.z * dpr0) }); } /* c212 (c209 Art #1): the side-corner acacia sorts at the back of the pen, so the animal always draws over it (it hid a face turned its way) */
      const prop3 = R.cam.z >= .6 && (o.o.stars || 0) >= 4 && Z.art.PROPS3[sp.ground]; /* c143: not drawn when zoomed out (too small to read; the pennant shows the cap) */ if (prop3 && !oc) { const side = o.o.id % 2, q = acc ? P((o.x + o.w * .22) * T, (o.y + o.h * .22) * T) : P((o.x + o.w * (side ? .25 : .8)) * T, (o.y + o.h * (side ? .8 : .25)) * T); items.push({ ph: o, y: inPen(q.y), f: () => Z.art.propCached(c, prop3, q.x, q.y, T * .72, R.cam.z * dpr0) }); } /* c143 (c140 Advocate #1): from ★4 a pen gets a third prop, so a star buy shows on the map */
      const prop2 = Z.art.PROPS2[sp.ground];
      if (prop2 && !oc) { const side = o.o.id % 2, q = P((o.x + o.w * (side ? .8 : .25)) * T, (o.y + o.h * (side ? .25 : .8)) * T); items.push({ ph: o, y: inPen(q.y), f: () => Z.art.propCached(c, prop2, q.x, q.y, T * .6, R.cam.z * dpr0) }); }
      for (let i = 0; i < 1; i++) { // one big animal is drawn; a ×N badge shows how many live here (genre classic)
        const seed = o.o.id * 31 + i * 17, sw = oc ? .5 : 1;
        const nn = 1, cnt = o.o.n || 1, cols = Math.ceil(Math.sqrt(nn)), rows = Math.ceil(nn / cols), col = i % cols, row = Math.floor(i / cols);
        const iw = o.w * T - T * (oc ? .7 : 1.05), ih = o.h * T - T * (oc ? .7 : 1.05), cw = iw / cols, ch = ih / rows; // land herds keep clear of the front fences
        const sx0 = o.x * T + T * .35 + cw * (col + .5), sy0 = o.y * T + T * .35 + ch * (row + .5);
        const wf = nn >= 5 ? .12 : .22, mx = cols > 1 ? cw * wf : T * .25, my = cols > 1 ? ch * wf : T * .25; // a single big animal shifts a little, it does not roam
        const ph = t * .25 * sw + seed, bump = R.bump[o.o.id], bk = bump ? (performance.now() - bump) / 350 : 1;
        const age = R.bornAge('hab', o.o.id), fall = age < R.LAND ? T * 1.25 * (1 - Math.max(0, (age - R.LAND + 170) / 170) ** 2) : 0, hop = fall || (bk > 0 && bk < 1 ? Math.sin(bk * Math.PI) * T * .22 * (1 - i * .08) : 0);
        const uA = R.sizeOf(sp, o.w, o.h, cnt, (o.o.rare || 0) > 0 ? Z.rareArt(sp.id) : sp.art) * sp.art.s, gt = oc ? null : R.gait(o.o.id, t, uA, sp.art.t === 'hopper', Math.min(20, 11 + 2.2 * Math.min(o.w, o.h)), sp.id);
        let gx = sx0, gy = sy0, svx = 0; if (gt) { gx += (gt.x / K1 + gt.y / K2) / 2; gy += (gt.y / K2 - gt.x / K1) / 2; }
        if (oc) { // sea animals swim one loop around their tank, spaced evenly, each facing the way it swims
          const inner = nn >= 3 && i % 2 === 1, lane = inner ? Math.floor(nn / 2) : Math.ceil(nn / 3 > 0 && nn >= 3 ? nn / 2 : nn), li = nn >= 3 ? Math.floor(i / 2) : i, dirS = inner ? -1 : 1; // 3+ animals: two lanes, the inner one swims the other way
          const th = dirS * t * .12 + li / lane * Math.PI * 2 + (inner ? .8 : 0), jr = (1 + ((seed % 7) - 3) * .02) * (inner ? .5 : 1), cet = sp.art.t === 'cetacean', off = cet ? .06 : .22 /* c222 (c221 Style #1): beaks stay inside the front rim */, wl = sp.art.t === 'whale' || sp.art.sealion || cet ? .35 : sp.art.t === 'shark' ? .42 : .62 /* c125 Art #3: the whale stays mid-tank; c131 Art #3: the shark too, off the back glass; c206 (c203 Art #1): the upright sea lion too */, rx = (o.w * T / 2 - T * .55) * jr * wl, ry = (o.h * T / 2 - T * .55) * jr * wl; /* c64 Art #1: tighter swim loop; c92 Art #1: a bit tighter */
          gx = (o.x + o.w / 2 + off) * T + Math.cos(th) * rx; gy = (o.y + o.h / 2 + off) * T + Math.sin(th) * ry; /* c92 Art #1: the loop sits toward the front glass, so the back of the loop stays below the back rail */ svx = dirS * (-rx * Math.sin(th) - ry * Math.cos(th));
        }
        const dp = (t + (seed % 16)) % 16, bobS = sp.art.t === 'cetacean' || sp.art.t === 'whale' || sp.art.t === 'shark' /* c217 (c215 Art #2, Style #2): the whales keep their faces up too */, dive = oc && dp < 2.6 && !bobS && R.seaAct(o.o.id, t, sp.id) == null /* c228: no dive in the middle of a move */, bobK = oc && dp < 2.6 && bobS ? Math.sin(dp / 2.6 * Math.PI) : 0; /* c211 (c209 QA #1): dolphins, orcas and sharks never take the dive (c206 only changed the anchor; the dive's sink and waterline clip still hid all but the fin) */ // c143 Art #2: each tank dips once every 16 s, staggered (nn is always 1 since one animal per habitat) // one animal at a time dips below the surface
        const baby = i >= o.o.n - Z.babies(o.o), bh = baby ? Math.abs(Math.sin(t * 5 + seed)) * T * .06 : 0; // babies: small and bouncy
        const q = P(gx, gy), ax = q.x, ay = q.y - hop - bh - (oc ? TANK_H - (dive ? T * .12 * Math.sin(dp / 2.6 * Math.PI) : bobK ? T * .04 * bobK : 0) : 0) /* c206 (c203 Art #2): dolphins and sharks only bob (the full dip turned them back into a lone fin); seals and turtles still dive */, sizeA = R.sizeOf(sp, o.w, o.h, cnt, (o.o.rare || 0) > 0 ? Z.rareArt(sp.id) : sp.art /* c82 QA #1: the art actually drawn */) * (baby ? .58 : 1); /* c79 Art #2: tall animals stay inside their own back fence */
        (R.apos || (R.apos = {}))[o.o.id] = { x: ax, y: q.y + (oc ? -TANK_H * .3 : 0) }; if (!oc) { const artT = (o.o.rare || 0) > 0 ? Z.rareArt(sp.id) : sp.art, tu = Z.art.topU(artT); (R.top || (R.top = {}))[o.o.id] = ay + hop + bh - (tu ? tu * sizeA * artT.s : sizeA * 1.45); } /* c122 QA #2 (c119): the real sprite top, so see-through and the coin bubble use each species' height */ /* c58 QA #1: rest position, so hops don't move the bubble */ /* c56: sprite top, so the coin bubble sits above the head */
        const moving = !!gt && gt.moving, dir = (oc ? (svx >= 0 ? 1 : -1) : gt.dir) * (!moving && (R.flip && R.flip[o.o.id] || 0) > performance.now() ? -1 : 1);
        const live = false /* c58 QA #2: hops use the baked sprite too (live drawing flickered thin ink) */ /* c55: a selected animal keeps its baked bold look */ /* c45 QA #1: tank animals always use the baked sprite (it carries the waterline) */ /* cached sprites at every zoom: live paths at z>=1.2 halved fps */, bob = oc && R.cam.z >= .6 ? Math.abs(Math.sin(t * 3 + seed)) * T * .016 : 0; /* c224: land feet stay on the ground */
        const art = (o.o.rare || 0) > 0 ? Z.rareArt(sp.id) : sp.art; // rare colours are the newest animals (so a rare baby is the small one)
        const draw = () => live ? Z.art.animal(c, art, ax, ay, sizeA, t + seed, dir, moving) : (Z.art.animalCached(c, art, ax, ay - bob, sizeA, dir, R.cam.z * dpr0, R.cam.z < .6 ? (gt && gt.moving ? gt.fr : 0) /* c225: steps show from far away too */ : oc ? R.poseSea(o.o.id, t, sp.id) : gt.fr, 0, oc ? 0 : hop + bh + bob), (R.box || (R.box = {}))[o.o.id] = Z.art.last, Z.art.spout(c, art, ax, ay - bob, sizeA, t + seed, dir));
        const sq = bk > 0 && bk < 1 ? (() => { const e = bk < .18 ? 1 - bk / .18 : bk > .82 ? (bk - .82) / .18 : 0, sy = 1 + .1 * Math.sin(bk * Math.PI) - .16 * e; return [1 + (1 - sy) * .8, sy]; })() : null; /* c112 Art #2: squash on take-off and landing, stretch in the air */
        const br0 = !sq && gt && !gt.moving && !hop && R.cam.z >= .6 && !R.calm ? .019 * Math.max(0, Math.sin(t * 2 + seed)) : 0; /* breathing in and out takes half of each cycle; in the other half the plain, cheaper copy is drawn */ /* c228 (c227 Art #1): a resting animal breathes, its feet stay put (78% of frames were the same picture in the same place) */
        const drawS = () => { if (age < R.LAND - 170) return; if (br0 > .002) { c.save(); c.imageSmoothingEnabled = true; c.translate(ax, ay); c.scale(1 - br0 * .4, 1 + br0); c.translate(-ax, -ay); draw(); c.restore(); return; } if (!sq) return draw(); c.save(); c.imageSmoothingEnabled = true; c.translate(ax, ay); c.scale(sq[0], sq[1]); c.translate(-ax, -ay); draw(); c.restore(); };
        { const m = sizeA * 2.4, sx = (ax - R.cam.x) * R.cam.z, sy = (ay - R.cam.y) * R.cam.z, mz = m * R.cam.z; if (sx < -mz || sx > W + mz || sy < -mz * .3 || sy - mz * 1.4 > H) { if (R.box) delete R.box[o.o.id]; continue; } } /* c225 (c224 Art #1): 40 species queued for pictures while 18 were on a phone's screen */
        if (R.cam.z >= .6 || !oc) warm.push([art, sizeA, dir, gt]);
        if (!oc) { items.push({ ph: o, y: inPen(q.y), f: drawS }); continue; }
        const tuS = Z.art.topU(art), sink = tuS ? (1 - (art.wl || .55)) * tuS * sizeA * (art.s || 1) * .8 : 0; // c133 (c131 Style #2): the sprite's waterline sits on the water surface, so the body is in the water, not on it
        items.push({ ph: o, y: Math.max(q.y, P((o.x + o.w / 2) * T, (o.y + o.h / 2) * T).y + .5), f: () => { c.save(); c.beginPath(); c.moveTo(pc.left.x, pc.left.y - TANK_H - T * 4); c.lineTo(pc.top.x, pc.top.y - TANK_H - T * 4); c.lineTo(pc.right.x, pc.right.y - TANK_H - T * 4); c.lineTo(pc.right.x, pc.right.y - TANK_H); c.lineTo(pc.bottom.x, pc.bottom.y - TANK_H); c.lineTo(pc.left.x, pc.left.y - TANK_H); c.closePath(); c.clip(); /* c64 Art #1: nothing crosses the front glass; c206 (c203 Art #1 / Style #1): no back ceiling (it cut the upright sea lion's head flat at the back rail, which is drawn earlier, so a raised head overlaps it as it should) */ const jug = sp.id === 'sealion' && R.cam.z >= .6 ? R.seaAct(o.o.id, t, 'sealion') : null; if ((o.o.stars || 0) >= 4 && R.cam.z >= .6 && jug == null) { const bq = P((o.x + o.w * .28) * T, (o.y + o.h * .22) * T), bx = bq.x, by = bq.y - TANK_H - Math.sin(t * 2 + seed) * 2, br = T * .13; c.fillStyle = 'rgba(8,48,90,.18)'; c.beginPath(); c.ellipse(bx, by + br * .8, br * 1.1, br * .35, 0, 0, 7); c.fill(); beachBall(bx, by, br, t * .3); } /* c146 (c143 Art #3): the ★4 tank prop, a beach ball bobbing at the back of the water */ c.fillStyle = 'rgba(8,48,90,.22)'; c.beginPath(); c.ellipse(ax, ay + sizeA * .35, sizeA * (sp.art.t === 'whale' ? 1.3 : .95), sizeA * .2, 0, 0, 7); c.fill(); /* c98 Style #1: a soft water shadow under the swimmer */ c.translate(0, sink); if (dive) { const dd = .6 * (tuS || 1.4) * sizeA * (art.s || 1) * Math.sin(dp / 2.6 * Math.PI); c.beginPath(); c.rect(ax - T * 6, q.y - TANK_H - T * 8, T * 12, T * 8); c.clip(); c.translate(0, dd); drawS(); } else drawS(); if (jug != null) { const u1 = sizeA * (art.s || 1), bp = R.ballAt(jug, u1); beachBall(ax + dir * bp[0], ay - bob + bp[1], Math.max(T * .1, u1 * .19), t * 5 * dir); } c.restore(); /* c146 Art #1: a diving animal goes under the surface (clipped at the waterline), not see-through */
          if (sink > 0) { const ph = TANK_H * .18; c.save(); c.beginPath(); c.moveTo(pc.left.x, pc.left.y - TANK_H); c.lineTo(pc.bottom.x, pc.bottom.y - TANK_H); c.lineTo(pc.right.x, pc.right.y - TANK_H); c.lineTo(pc.right.x, pc.right.y - ph); c.lineTo(pc.bottom.x, pc.bottom.y - ph); c.lineTo(pc.left.x, pc.left.y - ph); c.closePath(); c.clip(); c.globalAlpha = dive ? .3 : .38; c.translate(0, sink + (dive ? .6 * (tuS || 1.4) * sizeA * (art.s || 1) * Math.sin(dp / 2.6 * Math.PI) : 0)); drawS(); c.restore(); } } }); // c133: what dips below the front rim shows faintly through the glass
      }
    }

    const DS = 1.2, at = (o, dy) => { const q = P((o.x + o.w / 2) * T, (o.y + o.h / 2) * T); return { x: q.x, y: q.y + (dy || 0) }; };
    for (const o of objs.filter(o => o.k === 'decor')) { const q = at(o), d = Z.DC[o.o.t], TT = T * DS; items.push({ y: q.y, bk: 'decor', q, id: o.o.id, tt: [o.x + o.w - 1, o.y + o.h - 1], f: () => { const tall = TALL.has(o.o.t), hw = d.w * TT * .5, fade = tall && R.apos && Object.keys(R.apos).some(k => { const ap = R.apos[k], tp = R.top && R.top[k]; const big = d.h > 1 || o.o.t === 'lighthouse', aTop = tp == null ? ap.y - TT : tp, aw = (ap.y - aTop) * .45; if (!(ap.y < q.y - 4 && ap.y > q.y - TT * (big ? 2.2 : 1.1))) return false; const cr = CROWN[o.o.t]; if (cr) { const ex = q.x + cr[0] * TT, ey = q.y + cr[1] * TT, rx = cr[2] * TT, ry = cr[3] * TT, bot = ap.y - (ap.y - aTop) * .2; let n = 0; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { const px = ap.x - aw + (a + .5) / 5 * 2 * aw, py = aTop + (b + .5) / 5 * (bot - aTop); if (((px - ex) / rx) ** 2 + ((py - ey) / ry) ** 2 <= 1) n++; } return n >= 10; } /* c190 (c188 Style #2 / Art #1): leafy pieces test the crown only, against the animal minus its feet, and fade at 40% cover (the air beside the trunk made trees ghost with nothing behind them) */ const top = q.y - TT * (big ? 2.2 : 1.3); const ox = Math.min(q.x + hw, ap.x + aw) - Math.max(q.x - hw, ap.x - aw), oy = Math.min(q.y, ap.y) - Math.max(top, aTop); return ox > 0 && oy > 0 && ox * oy > .25 * (2 * aw) * (ap.y - aTop); }); /* c116 QA #2: fade when the piece really covers a quarter of the animal's box */ /* c113 QA #1: arches and the lighthouse are taller, so their window is bigger */ /* c97 Art #1: only when the animal sits right behind the crown */ /* c94 Art #3 (c91): tall decor in front of an animal turns see-through */ const fa = R.fadeA || (R.fadeA = {}), fn = performance.now(), fr = fa[o.o.id] || (fa[o.o.id] = { a: 1, t: fn }); fr.a = fade ? Math.max(.7, fr.a - .3 * (fn - fr.t) / 120) : Math.min(1, fr.a + .3 * (fn - fr.t) / 120); fr.t = fn; const fading = fr.a < .999; if (fading) c.globalAlpha = fr.a; /* c190 (c188 Art #1): eases over 120 ms, never snaps */ const db = R.dbump && R.dbump.id === o.o.id ? (performance.now() - R.dbump.t0) / 320 : 1, dy = db > 0 && db < 1 ? -Math.sin(db * Math.PI) * TT * .12 : 0; if (dy) c.translate(0, dy); Z.art.decorCached(c, decorKey(o.o) /* c82: wild pieces grow in stages */, q.x - d.w * TT / 2, q.y - (d.h === 1 ? TT * .85 : TT * (d.h * .5 + .9)) + TT * (d.h === 1 ? 0 : .35), TT, t, R.cam.z * dpr0); if (dy) c.translate(0, -dy); if (fading) c.globalAlpha = 1; } }); }
    for (const o of objs.filter(o => o.k === 'build')) { const q = at(o), TT = T * DS; items.push({ y: q.y, bk: 'build', q, id: o.o.id, tt: [o.x + o.w - 1, o.y + o.h - 1], f: () => { Z.art.nestAwake = !!o.o.job && Z.breedLeft(o.o) === 0; Z.art.buildingCached(c, o.o.t, q.x - TT, q.y - TT * 1.6, TT, t, o.o.job ? o.o.job.r : null, R.cam.z * dpr0); } }); }
    for (const tr of Z.S.trash) { const q = P((tr.x + .5) * T, (tr.y + .5) * T), hint = (Z.visiting && !Z.visiting.done && Z.visiting.cleaned < (Z.visiting.n || 5)) || (R.litterHint && R.litterHint.x === tr.x && R.litterHint.y === tr.y); /* c160: in a visit every piece is marked (c163: not once done) */ items.push({ y: q.y + T * .3, tt: [tr.x, tr.y] /* c157: over the guests on its tile */, f: () => { if (hint) { const rs = 1 + .06 * Math.sin(t * 4); c.beginPath(); c.ellipse(q.x, q.y - T * .04, T * .42 * rs, T * .2 * rs, 0, 0, 7); c.strokeStyle = '#3b2a1a'; c.lineWidth = Math.max(3.5, 4.5 / R.cam.z); c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = Math.max(2, 2.5 / R.cam.z); c.stroke(); } /* c184 (c180 Style #2): an inked, solid ring that breathes in size (it was a see-through glow) */ /* c166 (c165 Style #1): a ring under the piece, not a wash over it */ Z.art.trash(c, tr.k, q.x - T / 2, q.y - T * .62, T, t + tr.x * 1.7 + tr.y * 2.9); /* c179: each piece's flies on their own beat */ } }); if (hint && !Z.visiting) ovl.push(() => { const b = Math.abs(Math.sin(t * 5)) * T * .12, mk = Math.min(T * .13, Math.max(T * .09, 6 / R.cam.z)); c.fillStyle = '#ffd23f'; c.strokeStyle = '#3b2a1a'; c.lineWidth = Math.max(2, 2 / R.cam.z); c.beginPath(); c.moveTo(q.x, q.y - T * .34 - b); c.lineTo(q.x - mk, q.y - T * .34 - b - mk * 1.6); c.lineTo(q.x + mk, q.y - T * .34 - b - mk * 1.6); c.closePath(); c.fill(); c.stroke(); }); } /* c166: the arrow just above the piece, no bigger than it */ /* c163 (c162 Art #1): the marker and a glowing ring draw over every pen and keep ≥18 px on phones */ /* c157 (c156 FTUE #1): the Clean row's bouncing marker */
    if (R.wilds) for (const w of R.wilds()) { const q = P(w.x, w.y); if (q.x < R.cam.x - T * 1.5 || q.x > R.cam.x + W / R.cam.z + T * 1.5 || q.y < R.cam.y - T || q.y > R.cam.y + H / R.cam.z + T * 2) continue; items.push({ y: q.y, tt: [w.gx, w.gy], f: () => { const m = R.wildPose(w, t); Z.art.wildCached(c, w.id, q.x, q.y, m.dir, R.cam.z * dpr0, m.lift); } }); } /* c228: the wild visitors */
    { const z1 = R.cam.z, L0 = R.cam.x - T * 1.5, R0 = R.cam.x + W / z1 + T * 1.5, U0 = R.cam.y - T * .5, D0 = R.cam.y + H / z1 + T * 2.2; const gs = R.visitors.map(v => P(v.x, v.y)); for (const o of R.talls()) { if (o.cx < L0 || o.cx > R0 || o.y < U0 || o.y > D0) continue; if (!o.sea && !gs.some(q => q.y < o.y && q.y > o.y - o.S * 1.3 && Math.abs(q.x - o.cx) < o.S * .75)) continue; items.push({ y: o.y, tt: [o.gx, o.gy], f: () => { c.save(); c.beginPath(); c.rect(o.cx - o.S, o.y - o.S * 3, o.S * 2, o.S * 2.93); c.clip(); /* not its shadow, that is in the ground */ if (o.mir) { c.save(); c.translate(o.cx, 0); c.scale(-1, 1); c.translate(-o.cx, 0); } Z.art.stamp(c, o.id, o.x, o.ty, o.S, o.v, z1 * dpr0); if (o.mir) c.restore(); c.restore(); } }); } }
    { const nw = performance.now(); for (const v of R.visitors) { const q = P(v.x, v.y), ki = v.born ? Math.min(1, (nw - v.born) / 220) : 1, eb = ki < 1 ? 1 + 2.7 * Math.pow(ki - 1, 3) + 1.7 * Math.pow(ki - 1, 2) : 1, sc = Math.min(eb, v.gone ? Math.max(0, 1 - (nw - v.gone) / 180) : 1); if (sc <= .02) continue; items.push({ y: q.y, tt: [Math.floor(v.x / T), Math.floor(v.y / T)], f: () => { if (sc !== 1) { c.save(); c.translate(q.x, q.y); c.scale(sc, sc); c.translate(-q.x, -q.y); } const hk = v.hop ? (nw - v.hop) / 300 : 1, lift = hk < 1 ? Math.sin(Math.PI * hk) * T * .18 : 0; Z.art.visitorCached(c, v, q.x, q.y - lift, T * 1.15, t, R.cam.z * dpr0); /* c201: the tap hop */ if (sc !== 1) c.restore(); } }); } } /* c179 (c176 Style #1): guests pop up from their feet and shrink away (easeOutBack), never see-through */
    if (PL && PL.x != null) { const q = P((PL.x + PL.w / 2) * T, (PL.y + PL.h / 2) * T); items.push({ y: 1e9, f: () => {
      c.globalAlpha = .8;
      if (PL.sp) { const pc = penCorners(PL.x, PL.y, PL.w, PL.h), oc = PL.zone === 'ocean'; FGROUND = Z.SP[PL.sp].ground; try { fenceEdge(pc.left, pc.top, PL.h, oc); fenceEdge(pc.top, pc.right, PL.w, oc); { const o2 = PL.obj, ga = o2 && o2.rare > 0 ? Z.rareArt(PL.sp) : Z.SP[PL.sp].art, fy = P((PL.x + .35 + (PL.w - 1.05) / 2) * T, (PL.y + .35 + (PL.h - 1.05) / 2) * T); Z.art.animal(c, ga, fy.x, oc ? q.y + 8 : fy.y, R.sizeOf(Z.SP[PL.sp], PL.w, PL.h, o2 && o2.n || 1, ga), 3, 1, false); } fenceEdge(pc.left, pc.bottom, PL.w, oc); fenceEdge(pc.bottom, pc.right, PL.h, oc); } finally { FGROUND = null; } } /* c144 (c143 QA #3): the ghost shows the fence the pen will get */
      else if (PL.decor) { const d = Z.DC[PL.decor], TT = T * DS; Z.art.decor(c, PL.decor, q.x - d.w * TT / 2, q.y - (d.h === 1 ? TT * .85 : TT * (d.h * .5 + .9)) + TT * (d.h === 1 ? 0 : .35), TT, t, R.decorVar(PL.kind === 'move' && PL.obj ? PL.obj : { t: PL.decor, id: Z.S.nextId })); }
      else if (PL.build) { const TT = T * DS; Z.art.building(c, PL.build, q.x - TT, q.y - TT * 1.6, TT, t); }
      c.globalAlpha = 1; } }); }
    { const tk = []; for (const o of habs) { const sp = Z.SP[o.o.sp]; if (sp.zone !== 'ocean') continue; const Kt = P((o.x + o.w / 2) * T, (o.y + o.h / 2) * T).y; /* c170 (c168 Style #1): what stands on a tank's back ring draws before the tank (hidden under the rim), its front ring after */
        const behindPen = q => q !== o && q.o && !(Z.SP[q.o.sp] && Z.SP[q.o.sp].zone === 'ocean') && ((q.y + q.h === o.y && q.x < o.x + o.w && q.x + q.w > o.x - 1) || (q.x + q.w === o.x && q.y < o.y + o.h && q.y + q.h > o.y - 1)); /* c177 (c176 QA #2): a pen whose front edge touches the tank's back */
        const back = items.filter(it => (it.tt && ((it.tt[0] === o.x - 1 && it.tt[1] >= o.y - 1 && it.tt[1] < o.y + o.h) || (it.tt[1] === o.y - 1 && it.tt[0] >= o.x - 1 && it.tt[0] < o.x + o.w))) || (it.ph && behindPen(it.ph))); if (!back.length) continue; /* c173 (perf): the baked tank is enough when nothing stands behind it (drawing every tank every frame cost ~10% fps) */
        for (const it of back) it.y = Math.min(it.y, Kt - 1); for (const it of items) if (it.tt) { const [gx, gy] = it.tt; if ((gx === o.x + o.w && gy >= o.y && gy <= o.y + o.h) || (gy === o.y + o.h && gx >= o.x && gx <= o.x + o.w)) it.y = Math.max(it.y, Kt + 1); }
        tk.push({ y: Kt, f: () => tankFull(sp, o) }); }
      items.push(...tk); }
    if (R.born && R.born.k !== 'hab') for (const i of items) if (i.bk) { const k = R.bornAge(i.bk, i.id) / 280; if (k >= 1) continue; const f0 = i.f, s = k < .6 ? .35 + k / .6 * .77 : 1.12 - (k - .6) / .4 * .12; i.f = () => { c.save(); c.imageSmoothingEnabled = true; c.translate(i.q.x, i.q.y); c.scale(2 - s > 1.2 ? 1.2 * s : s * (2 - s), s); c.translate(-i.q.x, -i.q.y); f0(); c.restore(); }; } /* c225: a new piece pops up from its foot */
    items.sort((a, b) => a.y - b.y).forEach(i => i.f());
    if (!Z.art.hold && Z.art.tick - Z.art.poseAt >= 2 && !Z.art.over() && Z.art.baked < 2) { const px = R.cam.z * dpr0, far = R.cam.z < .6; let idle = true; look: for (const [fr, turnd] of far ? [[1, 1], [2, 1]] : [[1, 1], [2, 1], [6, 0], [5, 0], [6, 1], [5, 1], [4, 0]]) for (const [art, size, dir, gt] of warm) { const d = turnd ? -dir : dir; if (turnd && (!gt || Z.art.sprBy > 100e6 /* c228 (c227 QA): near the limit only what is needed now, or it never settles */)) continue; if (Z.art.missing(art, size, d, px, fr)) { Z.art.warm(art, size, d, px, fr); idle = false; break look; } }
      if (idle && Z.art.baked < 1 && Z.art.sprBy < 90e6) for (const o of Z.objects()) { if (o.k !== 'hab') continue; const sp = Z.SP[o.o.sp], art = (o.o.rare || 0) > 0 ? Z.rareArt(sp.id) : sp.art, size = R.sizeOf(sp, o.w, o.h, o.o.n || 1, art) * (Z.babies(o.o) >= (o.o.n || 1) ? .58 : 1); if (!Z.art.any(art, size)) { Z.art.small(art, size); Z.art.poseAt = Z.art.tick; break; } } /* c229: with nothing else to draw, a small picture of every animal off the screen, so zooming out or scrolling there costs nothing */ } /* c225: the next step and move of everyone on screen are drawn while they rest */ ovl.forEach(f => f());
    // bubbles and timers on top
    for (const o of habs) {
      const sp = Z.SP[o.o.sp], b = R.bubble(o.o);
      if (Z.habReady(o.o)) { bubbleAt(b.x, b.y, t, 'coin'); if (Z.habRounds(o.o) > 1) { const k = R.bubK(), by = b.y + Math.sin(t * 4 + b.x) * 4 * k; c.save(); c.translate(b.x, by + 26); c.scale(k, k); c.translate(0, -26); c.font = 'bold 12px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 3; c.strokeStyle = '#5a3a1a'; c.strokeText('×' + Z.habRounds(o.o), 17, -17); c.fillStyle = '#ffd23f'; c.fillText('×' + Z.habRounds(o.o), 17, -17); c.restore(); } } /* c131: a double round shows ×2 on its bubble */
      else if (R.selected === o.o) {
        const p = 1 - Z.habLeft(o.o) / (sp.cyc * 1000);
        c.fillStyle = '#fff8e6'; c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.beginPath(); c.roundRect(b.x - 30, b.y - 7, 60, 14, 7); c.fill(); c.stroke(); /* c71 Art #3: a light pill, readable at 0% */
        c.fillStyle = '#ffd23f'; c.beginPath(); c.roundRect(b.x - 27, b.y - 4, Math.max(8, 54 * p), 8, 4); c.fill();
      }
    }
    for (const o of objs.filter(o => o.k === 'build' && o.o.job && Z.breedLeft(o.o) === 0)) { const q = at(o); bubbleAt(q.x, q.y - T * 2.2, t, 'heart'); }
    signOvl.forEach(f => f()); // c125: a pinned sign is above pens and bubbles
    // floating text and sparks (iso px)
    const now = performance.now();
    if (R.hops && R.hops.length) { R.hops = R.hops.filter(h => { const k = (now - h.t0) / 900;
        if (h.bye) { // c226 (c224 Art #2): a baby whose pen is full hops to the path, says goodbye with a heart, turns and leaves; its coins fly from there
          if (k < 0) return true; const a = P(h.fx, h.fy), b = P(h.tx, h.ty), sz = T * .62 * ANI * .6 * (h.art.s || 1), dr = b.x >= a.x ? 1 : -1; if (k < 1) { Z.art.animalCached(c, h.art, a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k - Math.abs(Math.sin(k * Math.PI * 2)) * T * .5, sz, dr, R.cam.z * dpr0, 0, 1, 0); return true; }
          const e = now - h.t0 - 900; if (!h.said) { h.said = 1; floatIso(b.x, b.y - T * .75, '♥', '#ff6b8b'); if (h.coins) R.flyCoins((b.x - R.cam.x) * R.cam.z, (b.y - T * .3 - R.cam.y) * R.cam.z, 3); } if (e >= 620) return false; const s = e < 380 ? 1 : 1 - (e - 380) / 240; c.save(); c.imageSmoothingEnabled = true; c.translate(b.x, b.y); c.scale(s, s); c.translate(-b.x, -b.y); Z.art.animalCached(c, h.art, b.x, b.y, sz, e < 200 ? dr : -dr, R.cam.z * dpr0, 0, 1, 0); c.restore(); return true; }
        if (k >= 1) { R.bump[h.hid] = now; (R.pillPop || (R.pillPop = {}))[h.hid] = { t0: now, plus: 0 }; if (h.rare && R.rareMoment && !Z.visiting) R.rareMoment(Z.S.habs.find(q => q.id === h.hid)); /* c216: a rare's gold rings fire as it lands */ return false; } /* c141: the baby lands and the pen hops; c199 (c197 QA #2): the pill pops on landing, not at the claim */
        const a = P(h.fx, h.fy), b = P(h.tx, h.ty), x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k - Math.abs(Math.sin(k * Math.PI * 3)) * T * .55; Z.art.animalCached(c, h.art, x, y, T * .62 * ANI * .6 * (h.art.s || 1), b.x >= a.x ? 1 : -1, R.cam.z * dpr0, 0, 1, 0); return true; }); } /* c153 (c152 QA #2): dry — a sea baby crossing land has no waterline or foam ring */
    R.pops = R.pops.filter(p => now - p.t0 < 300);
    const kb = R.bubK(); // c137 (c134 Art #2): sparks and floats keep their screen size when zoomed out, like the bubbles they pay off
    for (const p of R.pops) { if (now < p.t0) continue; const k = (now - p.t0) / 300; /* c77: delayed pops wait */
      if (p.dust) { c.globalAlpha = Math.max(0, 1 - k) * .95; const s = (p.dust === 1 ? .7 : 1) * T * .11, dx = (p.vx || 0) * k * T * .28; if (p.sea) { const up = Math.sin(k * Math.PI) * T * .3 * (p.dust - .4); ellNoR(p.x + dx, p.y - up, s * .4, s * .55, '#eafaff'); } else { ellNoR(p.x + dx - s * .5, p.y - k * T * .1, s * (.6 + k * .7), s * (.45 + k * .5), 'rgba(226,212,182,.95)'); ellNoR(p.x + dx + s * .5, p.y - k * T * .16, s * (.45 + k * .6), s * (.36 + k * .42), 'rgba(244,235,212,.95)'); } c.globalAlpha = 1; continue; }
      if (p.scoop != null) { const hop = k < .4 ? Math.sin(Math.PI * k / .4) * T * .15 : 0, s = k < .4 ? 1 : Math.max(0, 1 - (k - .4) / .45); /* c176 (c172 Art #1): a 120 ms hop, then it shrinks away */ if (s > 0) { c.save(); c.translate(p.x, p.y - hop); c.scale(s, s); Z.art.trash(c, p.scoop, -T / 2, -T * .62, T, 0); c.restore(); } c.globalAlpha = Math.max(0, 1 - k); for (let j = 0; j < 6; j++) { const an = j / 6 * Math.PI * 2, r = (6 + k * 24) * kb; ellNoR(p.x + Math.cos(an) * r * 1.3, p.y + T * .04 + Math.sin(an) * r * .6, (5 - 3 * k) * kb, (3.5 - 2 * k) * kb, 'rgba(214,200,170,.9)'); } c.globalAlpha = 1; continue; } /* c172 (c168 Art #2): the piece is scooped up into a dust ring */
      for (let j = 0; j < 4; j++) { const an = j / 4 * Math.PI * 2 + .4, r = (10 + k * 26) * kb, sx = p.x + Math.cos(an) * r, sy = p.y + Math.sin(an) * r * .8, sr = (11 * (1 - k) + 2) * kb; c.beginPath(); for (let q = 0; q < 8; q++) { const rr2 = q % 2 ? sr * .38 : sr, aa = q / 8 * Math.PI * 2; c.lineTo(sx + Math.cos(aa) * rr2, sy + Math.sin(aa) * rr2); } c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.lineWidth = 1.3 * kb; c.strokeStyle = '#3b2a1a'; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(sx, sy, sr * .22, 0, 7); c.fill(); } } /* c172 (c168 Style #2): inked 4-point stars that shrink, like the game's sparkles (were soft dots) */
    R.fx = R.fx.filter(f => now - f.t0 < 1400);
    for (const f of R.fx) {
      if (now < f.t0) continue;
      const k = (now - f.t0) / 1400, y = f.wy - k * 50 * kb, pop = 1 + .45 * Math.max(0, 1 - k * 6);
      const so = k > .8 ? Math.max(0, 1 - (k - .8) / .2) : 1; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.save(); if (so < 1) { c.translate(f.wx + 10, y); c.scale(so, so); c.translate(-(f.wx + 10), -y); } /* c182 (c180 Style #1): solid all its life and shrinks away at the end (ink and yellow faded together went olive) */
      if (f.text === '✨') { Z.art.spark(c, f.wx, y, 17 * pop * kb); c.restore(); continue; }
      if (/[A-Za-z]{2,}/.test(f.text) && !/^[+−-]/.test(f.text)) { const fs = Math.round(17 * pop * kb), w = (c.font = 'bold ' + fs + 'px Fredoka, sans-serif', c.measureText(f.text).width) + 16 * kb, h = fs + 10 * kb, x0 = f.wx + 10 - w / 2; c.beginPath(); c.roundRect(x0, y - h / 2, w, h, h / 2); c.fillStyle = '#ffd23f'; c.fill(); c.lineWidth = 2 * kb; c.strokeStyle = '#3b2a1a'; c.stroke(); c.fillStyle = '#3b2a1a'; c.fillText(f.text, f.wx + 10, y + kb); c.restore(); continue; } /* word floats ("New plot!", "Built!") are an inked chip, like the HUD chips */
      c.font = 'bold ' + Math.round(22 * pop * (f.big ? 1.3 : 1) * kb) + 'px Fredoka, sans-serif'; c.lineWidth = (f.big ? 7 : 5) * kb; c.strokeStyle = '#3b2a1a'; c.strokeText(f.text, f.wx + 10, y); c.fillStyle = f.color || '#ffd23f'; c.fillText(f.text, f.wx + 10, y);
      if (f.icon === 'coin') Z.art.coin(c, f.wx - c.measureText(f.text).width / 2 - 6 * kb, y, 10 * kb);
      c.restore();
    }
  }
  const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.0', '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(n < 1e4 ? 1 : 0).replace('.0', '') + 'k' : String(Math.round(n)); // one format everywhere: 950, 2.1k, 11k, 1.5M
  Z.fmt = fmt;
  const time = ms => { const s = Math.ceil(ms / 1000); if (s < 60) return s + 's'; const m = Math.floor(s / 60); if (m < 60) return m + 'm' + (s % 60 ? ' ' + (s % 60) + 's' : ''); const h = Math.floor(m / 60); return h + 'h' + (m % 60 ? ' ' + (m % 60) + 'm' : ''); }; // same as the panels

  /* ---------- input: drag to pan, pinch / wheel to zoom, tap to act ---------- */
  function input() {
    const pts = new Map(); let drag = null, pinch = null;
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
      if (pts.size === 1) drag = { sx: e.offsetX, sy: e.offsetY, cx: R.cam.x, cy: R.cam.y, moved: false };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: R.cam.z }; drag = null; }
    });
    cv.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) {
        return; // no hover-follow: the ghost moves only on tap or press-drag (mouse works like touch)
      }
      pts.set(e.pointerId, { x: e.offsetX, y: e.offsetY }); R.dragSince = true; // c140 QA #1: the player moved the view
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d); return; }
      if (drag) {
        const dx = e.offsetX - drag.sx, dy = e.offsetY - drag.sy;
        if (Math.hypot(dx, dy) > 8) drag.moved = true;
        if (drag.moved) {
          if (R.placing && R.placing.grab) { hoverPlace(e.offsetX, e.offsetY); return; }
          R.cam.x = drag.cx - dx / R.cam.z; R.cam.y = drag.cy - dy / R.cam.z; R.clampCam();
        }
      }
    });
    const up = e => {
      if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (drag && !drag.moved && pts.size === 0) tap(e.offsetX, e.offsetY);
      if (R.placing) R.placing.grab = false;
      if (pts.size === 0) drag = null;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('touchend', e => e.preventDefault(), { passive: false }); // c131 QA #1: no follow-up click lands on a panel button that just opened under the finger (it spent coins/gems)
    cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, R.cam.z * (e.deltaY < 0 ? 1.12 : 1 / 1.12)); }, { passive: false });
    cv.addEventListener('pointerdown', e => { // start dragging the ghost if pressing on it
      const P = R.placing; if (!P || P.x == null) return;
      const w = R.toWorld(e.offsetX, e.offsetY), gx = Math.floor(w.x / T), gy = Math.floor(w.y / T);
      if (gx >= P.x - 1 && gy >= P.y - 1 && gx < P.x + P.w && gy < P.y + P.h) P.grab = true; // one tile toward the back: the drawn fence and animal stand up there
    });
  }
  function zoomAt(sx, sy, z) { R.dragSince = true; // c143 QA #2: a zoom counts as moving the view
    z = Math.min(1.8, Math.max(.35, z)); const w = toIso(sx, sy);
    R.cam.z = z; R.cam.x = w.x - sx / z; R.cam.y = w.y - sy / z; R.clampCam();
  }
  function hoverPlace(sx, sy) {
    const P = R.placing, w = R.toWorld(sx, sy);
    P.x = Math.round(w.x / T - P.w / 2); P.y = Math.round(w.y / T - P.h / 2);
  }
  R.tapAt = (x, y) => tap(x, y); // for tests
  function tap(sx, sy) {
    const w = R.toWorld(sx, sy), gx = Math.floor(w.x / T), gy = Math.floor(w.y / T);
    if (Z.visiting) { const tr = Z.S.trash.find(q => q.x === gx && q.y === gy) || Z.S.trash.find(q => Math.abs(q.x - gx) <= 1 && Math.abs(q.y - gy) <= 1); if (tr && Z.social.tapLitter(tr) && !Z.S.trash.includes(tr)) { R.cleanFx(tr, null, null); const sp = R.toScreen((tr.x + .5) * T, (tr.y + .5) * T); setTimeout(() => R.flyTo('visitCount', 'flyheart', sp.x, sp.y, 1), 200); } return; } /* c176 (c172 Art #1): the neighbour's litter scoops too, and a heart flies to the Clean count */ /* c158: visiting — help clean, nothing else */
    if (R.placing && R.placing.again && R.placing.again.x === R.placing.x && R.placing.again.y === R.placing.y /* c85 QA #1: only while it reads Placed ✓ */ && (gx < R.placing.x - 1 || gy < R.placing.y - 1 || gx > R.placing.x + R.placing.w || gy > R.placing.y + R.placing.h)) Z.emit('ui:placedone'); /* c82 FTUE #1: after a placement, a tap away ends it and is handled normally */
    if (R.placing) { hoverPlace(sx, sy); Z.emit('ui:placemoved'); return; }
    { const tr0 = Z.S.trash.find(q => q.x === gx && q.y === gy); if (tr0) { const r = Z.cleanTrash(tr0.id); if (r.ok) { R.cleanFx(tr0, w, r.coins); R.litterHint = null; } return; } } /* c104 FTUE #1: litter under a coin bubble still takes the tap on its own tile */
    // coin bubbles float above their pen: hit-test them first (iso px)
    const ip = toIso(sx, sy);
    if (R.signAt && R.signAt.pin && Z.S.habs.length && R.signHit(ip)) { Z.emit('ui:chunk', R.signAt.k); return; } // c125: drawn on top of everything, so it wins the tap
    const bh = Z.S.habs.find(h => { if (!Z.habReady(h)) return false; const b = R.bubble(h), k = R.bubK(); return Math.abs(ip.x - b.x) <= 28 * k && ip.y >= b.y + 26 - 54 * k && ip.y <= b.y + 26 + 4 * k; });
    if (bh) { const p = Z.SP[bh.sp], r = Z.collect(bh.id); if (r.ok) R.collected({ k: 'hab', o: bh, x: bh.x, y: bh.y, w: p.w, h: p.h }, r.coins, r.xp); return; }
    // nursery heart bubble
    const ctr = o => P((o.x + o.w / 2) * T, (o.y + o.h / 2) * T);
    const nb = Z.S.builds.find(n => { if (!n.job || Z.breedLeft(n) !== 0) return false; const q = ctr(Z.objects().find(x => x.k === 'build' && x.o === n) || n); return Math.abs(ip.x - q.x) <= 28 && ip.y >= q.y - T * 2.2 - 28 && ip.y <= q.y - T * 2.2 + 30; });
    if (nb) { Z.emit('ui:build', nb); return; }
    // upright sprites (trees, lamps, buildings) stand above their footprint: hit-test their drawn box, frontmost first
    const DS = 1.2, TT = T * DS, up = Z.objects().filter(o => o.k === 'decor' || o.k === 'build' || (o.k === 'hab' && Z.SP[o.o.sp].zone !== 'ocean')).map(o => {
      const q = ctr(o); if (o.k === 'hab') { const bx = R.box && R.box[o.o.id]; if (bx) return { o, q, x0: bx.x - bx.e.ox - 6, x1: bx.x - bx.e.ox + bx.e.w + 6, y0: bx.y - bx.e.oy - 6, y1: bx.y - bx.e.oy + bx.e.h + 6, bx }; /* c219 (c218 FTUE #1): the drawn animal itself, ears and all */ const rl = Math.max(.7, Z.SP[o.o.sp].art.real || 1), hw = (o.w + o.h) * T * K1 * .22 * rl; return { o, q, x0: q.x - hw, x1: q.x + hw, y0: q.y - T * (.6 + o.h * .3) * rl, y1: q.y }; } // sized like the drawn animal // the big animal stands above its pen: its body is tappable too
      if (o.k === 'build') return { o, q, x0: q.x - TT, x1: q.x + TT, y0: q.y - TT * 1.6, y1: q.y + T * K2 };
      const d = Z.DC[o.o.t], dx = q.x - d.w * TT / 2, dy = q.y - (d.h === 1 ? TT * .85 : TT * (d.h * .5 + .9)) + TT * (d.h === 1 ? 0 : .35), bx = Z.art.decorBox(decorKey(o.o), TT); /* c85 QA #3: grown stages tap where drawn */ // same anchor as the draw
      return { o, q, x0: dx - bx.ox, x1: dx - bx.ox + bx.w, y0: dy - bx.oy, y1: dy - bx.oy + bx.h };
    }).filter(b => ip.x >= b.x0 && ip.x <= b.x1 && ip.y >= b.y0 && ip.y <= b.y1 && (!b.bx || solid(b.bx, ip))).map(b => (b.near = b.bx && !solid(b.bx, ip, 1) ? 1 : 0, b)).sort((a, b) => a.near - b.near || b.q.y - a.q.y)[0]; /* c219: a direct hit beats a near miss on an animal in front */
    const hitObj = up && up.o;
    const tr = Z.S.trash.find(q => q.x === gx && q.y === gy);
    if (tr) { const r = Z.cleanTrash(tr.id); if (r.ok) { R.cleanFx(tr, w, r.coins); R.litterHint = null; } return; }
    // tanks are drawn raised by TANK_H: a tap on the visible water belongs to that tank, frontmost first
    const tw = R.toWorld(sx, sy + TANK_H * R.cam.z), tx = tw.x / T, ty = tw.y / T;
    const tk = Z.S.habs.filter(h => Z.SP[h.sp].zone === 'ocean' && tx >= h.x && tx < h.x + Z.SP[h.sp].w && ty >= h.y && ty < h.y + Z.SP[h.sp].h).sort((a, b) => (b.x + b.y) - (a.x + a.y))[0];
    const tko = tk && Z.objects().find(x => x.k === 'hab' && x.o === tk);
    const ot = tko && !hitObj ? tko : Z.objectAt(gx, gy), o = ot && ot.k === 'hab' && hitObj && P((ot.x + ot.w / 2) * T, (ot.y + ot.h / 2) * T).y > up.q.y ? ot : hitObj || ot;
    if (R.wilds && !Z.visiting) { const w = R.wilds().find(q => { const p = P(q.x, q.y), s = T * q.h; return Math.abs(ip.x - p.x) < s * .5 && ip.y < p.y + 6 && ip.y > p.y - s * 1.2; }); if (w && (!o || o !== hitObj)) { const p = P(w.x, w.y); R.wildHop = { id: w.id, t0: performance.now() }; floatIso(p.x, p.y - T * w.h * 1.25, '♥', '#ff6b8b'); if (Z.sfx && Z.sfx.pop) Z.sfx.pop(); return; } } /* c228 */
    { let gv = null, gd = 1e9; for (const v of R.visitors) { if (v.gone) continue; const q = P(v.x, v.y), dx = Math.abs(ip.x - q.x), dy = q.y - ip.y; if (dx <= 16 && dy >= -4 && dy <= 54 && dx + Math.abs(dy - 25) * .3 < gd) { gd = dx + Math.abs(dy - 25) * .3; gv = v; } }
      if (gv && (!o || (o !== hitObj && o.k === 'hab' && Z.SP[o.o.sp].zone !== 'ocean') /* c226: only the pen's bare ground is under the finger, the guest behind it is in plain sight */ || P(gv.x, gv.y).y > (o === hitObj && up ? up.q.y : ctr(o).y))) { const q = P(gv.x, gv.y); gv.hop = performance.now(); gv.wait = Math.max(gv.wait || 0, 1.2); floatIso(q.x, q.y - 44, '♥', '#ff6b8b'); if (Z.sfx && Z.sfx.pop) Z.sfx.pop(); return; } } /* c201 (c197 Art #3): a tapped guest hops and a heart floats (no coins or XP); c205 (c203 QA #3): checked before the pen or tank under it, and wins when it stands in front (it opened the pen behind) */
    if (!o && R.signAt && Z.S.habs.length && R.signHit(ip)) { Z.emit('ui:chunk', R.signAt.k); return; } /* c95/c97 QA #1: the clamped sign, only when no pen, tank or decor was hit, unless pinned on top (c122) */
    if (o && o.k === 'hab') {
      if (Z.habReady(o.o)) { const r = Z.collect(o.o.id); if (r.ok) { R.collected(o, r.coins, r.xp); } return; }
      R.selected = o.o; R.bump[o.o.id] = performance.now(); /* c83 Art #2: the animal hops when its habitat is tapped */ Z.emit('ui:hab', o.o); return;
    }
    if (o && o.k === 'build') { Z.emit('ui:build', o.o); return; }
    if (o && o.k === 'decor') { R.dbump = { id: o.o.id, t0: performance.now() }; Z.emit('ui:decor', o.o); return; } /* c104 Art #3: tapped decor bounces */
    if (gx >= 0 && gy >= 0 && gx < C.mapW && gy < C.mapH && !Z.unlocked(gx, gy) && [Z.S.land && Z.S.land.key, Z.nextChunk()].includes(Z.chunkOf(gx, gy))) { Z.emit(Z.S.habs.length ? 'ui:chunk' : 'ui:hint', Z.S.habs.length ? Z.chunkOf(gx, gy) : 'Build your first habitat first: tap Shop'); return; } // only the next plot (or the one being built) opens the builders: other sea is just sea
    R.selected = null; if (Z.closeSheet && document.querySelector('#sheet.hab:not([hidden])')) Z.closeSheet(); // c128 QA #1: empty ground closes a habitat panel
  }
  R.penFront = (t, w, h) => TALL.has(t) ? (x, y) => Z.S.habs.some(hb => { const ps = Z.SP[hb.sp], fx = hb.x + ps.w, fy = hb.y + ps.h; for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) if ((a === fx && b >= hb.y - 1 && b <= fy) || (b === fy && a >= hb.x - 1 && a <= fx)) return true; return false; }) : null; /* c192 (c188 FTUE #2): a tall piece's preview never starts in a pen's front ring, where it covered the pen and read as an unplaced ghost */
  R.startPlacing = p => {
    R.placing = p;
    const cxy = R.toWorld(W / 2, H / 2), spot = (p.decor && R.penFront(p.decor, p.w, p.h) && Z.findSpot(p.w, p.h, p.zone, null, R.penFront(p.decor, p.w, p.h))) || Z.findSpot(p.w, p.h, p.zone);
    if (spot) { p.x = spot.x; p.y = spot.y; const s = R.toScreen((p.x + p.w / 2) * T, (p.y + p.h / 2) * T); if (s.x < 60 || s.y < 120 || s.x > W - 60 || s.y > H - 140) R.centerOn((p.x + p.w / 2) * T, (p.y + p.h / 2) * T); } // only move the camera if the spot is off screen
    else { p.x = Math.round(cxy.x / T - p.w / 2); p.y = Math.round(cxy.y / T - p.h / 2); }
  };
})(window.Z);
