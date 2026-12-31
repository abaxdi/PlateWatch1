/* Wildtide Zoo — babies by boat (c287, council c284 Loop #1; c288, council c287): a baby for which no pen has room takes the boat to the other zoo of the player, the first of its species, one a day;
   for the card "Raise a …" always, as long as its species has not sailed. It waits on the jetty there, three at most (the next ones leave as before). The first tap greets it: its voice, a hop and once .03 of a round.
   Then it runs ashore; the last six play on the lawn near the jetty, the others come when they are called from the Menu.
   What a zoo knows: s.stats.ferry = { species: 1 waits · 2 greeted · 3 waits, rare · 4 greeted, rare }, in the order they came; s.stats.sailDay = the day the last one left without a card. Loaded after guests.js. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, A = Z.art, obj = q => q && typeof q === 'object' && !Array.isArray(q) ? q : {};
  const other = () => { const r = Z.root(); return Z.isle ? r : r.isle2; }; // the zoo on the other island, if there is one
  // the babies that can come to this zoo: those of the other island that a Nursery can raise
  Z.ferryAll = (s = Z.S) => { const L = Z.isleSet(s.isle ? 0 : 1); return L.SPECIES.filter(p => L.RARE[p.id]); };
  Z.ferryList = (s = Z.S) => { const F = obj(s.stats && s.stats.ferry), ok = new Set(Z.ferryAll(s).map(p => p.id)); return Object.keys(F).filter(k => ok.has(k) && [1, 2, 3, 4].includes(F[k])).map(k => ({ sp: k, r: F[k] > 2 ? 1 : 0, wait: F[k] % 2 === 1 })); };
  Z.ferryWait = (s = Z.S) => Z.ferryList(s).filter(q => q.wait);
  // who is on the lawn: the last ones that were greeted
  Z.ferryAshore = (s = Z.S) => Z.ferryList(s).filter(q => !q.wait).slice(-6);
  // of these species, the ones whose baby could still take the boat from here (the card asks for them first)
  Z.ferryNew = L => { const o = !Z.visiting && other(); if (!o || !o.stats || Z.ferryWait(o).length >= 3) return []; const F = obj(o.stats.ferry), ok = new Set(Z.ferryAll(o).map(p => p.id)); return L.filter(k => ok.has(k) && !F[k]); };
  // would a baby of this species without a pen take the boat now? c288 (c287 Advocate #1, Loop #2): it needed every family golden, so nobody saw it for six weeks
  Z.sails = sp => { const s = Z.S; return ((s.jobs || []).some(j => j && j.k === 'home' && j.sp === sp) || s.stats.sailDay !== Z.zooDay()) && Z.ferryNew([sp]).length > 0; };
  Z.ferry = (sp, rare) => { if (!Z.ferryNew([sp]).length) return false; const o = other(); o.stats.ferry = { ...obj(o.stats.ferry), [sp]: rare ? 3 : 1 }; return true; };
  // a tap on one of them
  Z.ferryHi = sp => { const s = Z.S, F = obj(s.stats.ferry), q = Z.ferryList(s).find(q => q.sp === sp); if (!q || Z.visiting) return null; if (!q.wait) return { sp }; s.stats.ferry = { ...F, [sp]: F[sp] + 1 }; Z.ferryShow(sp); const coins = Math.max(20, Math.round(Z.zooIncome(s) * .03)); s.coins += coins; s.stats.coinsEarned = (s.stats.coinsEarned || 0) + coins; Z.emit('ferry', { sp, coins }); Z.checkGoals(); Z.save(); return { sp, coins }; };
  // the last of all, so it is among those on the lawn: just greeted, or called from the Menu
  Z.ferryShow = sp => { const s = Z.S, F = { ...obj(s.stats.ferry) }, v = F[sp]; if (v !== 2 && v !== 4) return; delete F[sp]; F[sp] = v; s.stats.ferry = F; };
  Z.awayKid = () => { const o = other(); return (o && Z.ferryWait(o)[0]) || null; };

  // ---------- on the jetty: only those that wait ----------
  const half = art => Math.min(T * .62 / (A.topU(art) || 1.6), T * .31); // about one height for all, a crocodile not wider than the planks
  const tileOf = (x, y) => [Math.floor((y / .375 + x / .75) / 2 / T), Math.floor((y / .375 - x / .75) / 2 / T)];
  // the free tile above the steps, where the third one waits; nobody who has come ashore plays there
  const step3 = d => { const at = v => [d.x + d.o[0] * -.35 + d.s[0] * v, d.y + d.o[1] * -.35 + d.s[1] * v], v = [.3, -.35, .95, -1.0, 1.6, -1.65].find(v => { const [x, y] = tileOf(...at(v)); return R.lawnFree && R.lawnFree(x, y) && !(R.lawnTall && R.lawnTall(x, y)); }); return v == null ? null : { v, t: tileOf(...at(v)) }; };
  // two on the planks, the third on the lawn above the steps; those of the sea swim on the near side. Each keeps its place until it is greeted
  const slots = {};
  R.ferryKids = () => { const d = !Z.visiting && R.dock(); if (!d) return []; const W = Z.ferryWait().slice(0, 3); if (!W.length) return []; const M = slots[Z.isle] || (slots[Z.isle] = {}), now = new Set(W.map(q => q.sp)); for (const k of Object.keys(M)) if (!now.has(k)) delete M[k]; for (const q of W) if (M[q.sp] == null) M[q.sp] = [0, 1, 2].find(i => !Object.values(M).includes(i)); const near = d.s[1] < 0 ? -1 : 1;
    return W.map(q => { const i = M[q.sp], sea = Z.SP[q.sp].zone === 'ocean'; let u = sea ? [1.8, .62, 1.2][i] : [1.36, .74, -.35][i], v = sea ? near * [1.0, 1.0, 2.1][i] : i === 2 ? .3 : i ? -.08 : .06; const at = (u, v, h) => [d.x + d.o[0] * u + d.s[0] * v, d.y + d.o[1] * u + d.s[1] * v + h]; if (!sea && i === 2) { const f = step3(d); if (!f) { u = .2; v = 0; } else v = f.v; } const [x, y] = at(u, v, d.h * (sea ? .96 : u < 0 ? 0 : .58)); return { ...q, i, sea, x, y, z: d.y + (u < 0 ? .1 : 1.2) + d.o[1] * u + (sea ? d.s[1] * v + d.h : u < 0 ? d.s[1] * v : 0) }; }); };
  // where its heart floats and how large: drawn and tapped by the same numbers
  R.ferryHeart = (q, t = 0) => { const s = Math.max(1, .75 / R.cam.z), art = Z.kidArt(q.sp, q.r); return { x: q.x, y: q.y - (A.topU(art) || 1.5) * half(art) * (q.sea ? .7 : 1) - 15 * s - (R.calm ? 0 : Math.abs(Math.sin(t * 2.6 + q.i)) * 4), r: 12 * s }; };
  // c288 (c287 QA #3, FTUE #2): a tap on a heart is meant for the baby below it, the one in front first; then the bodies
  R.ferryHit = ip => { const K = R.ferryKids().sort((a, b) => b.z - a.z), on = K.find(q => { const h = R.ferryHeart(q); return Math.hypot(ip.x - h.x, ip.y - h.y) < h.r + 4; }); return on || K.filter(q => Math.abs(ip.x - q.x) < T * .4 && ip.y < q.y + 9 && ip.y > q.y - T * .8).sort((a, b) => Math.hypot(ip.x - a.x, ip.y - a.y + 18) - Math.hypot(ip.x - b.x, ip.y - b.y + 18))[0]; };

  // ---------- ashore ----------
  const homes = {};
  R.ashore = () => { const d = !Z.visiting && R.dock(), L = d ? Z.ferryAshore() : []; if (!L.length || !R.lawnFree) return []; const F = Z.S.stats.ferry, c = R._ash; if (c && c.v === Z.ver && c.F === F && c.s === Z.S) return c.l; const M = homes[Z.isle] || (homes[Z.isle] = {}), n = Z.CFG.chunk, ok = (x, y) => R.lawnFree(x, y) && ![[1, 0], [0, 1], [1, 1]].some(([a, b]) => Z.objectAt(x + a, y + b) || R.lawnTall(x + a, y + b)) && !(R.talls ? R.talls() : []).some(o => { if (!o.rock) return false; const q = R.iso((x + .5) * T, (y + .55) * T); return o.y > q.y && o.y - o.S < q.y && Math.abs(o.cx - q.x) < o.w + T * .2; }) /* not behind a boulder */, W = R.wilds ? R.wilds() : [], l = [], s3 = step3(d), far = (x, y) => !(s3 && Math.max(Math.abs(s3.t[0] - x), Math.abs(s3.t[1] - y)) < 2) && !l.some(o => Math.max(Math.abs(o.gx - x), Math.abs(o.gy - y)) < 2) && !W.some(o => Math.abs(o.gx - x) + Math.abs(o.gy - y) < 2);
    const put = (q, x, y) => { M[q.sp] = [x, y]; const p = R.iso((x + .5) * T, (y + .55) * T); l.push({ ...q, gx: x, gy: y, x: p.x, y: p.y, i: l.length }); }; for (const q of L) { const h = M[q.sp]; if (h && ok(...h) && far(...h)) put(q, ...h); }
    if (l.length < L.length) { const tiles = []; for (const key of Z.S.chunks) { const [cx, cy] = key.split(',').map(Number); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const gx = cx * n + x, gy = cy * n + y, e = Math.hypot((gx + .5) * T - d.wx, (gy + .5) * T - d.wy) / T; if (e < 14 && ok(gx, gy)) tiles.push([gx, gy, e + (Z.isle && (!Z.unlocked(gx + 1, gy) || !Z.unlocked(gx, gy + 1)) ? 20 : 0) /* c325: the front coast is the stage of the herd, there only when nothing else is free */]); } } tiles.sort((a, b) => a[2] - b[2]); for (const q of L) if (!l.some(o => o.sp === q.sp)) { const t = tiles.find(t => far(t[0], t[1])); if (t) put(q, t[0], t[1]); } }
    R._ash = { v: Z.ver, F, s: Z.S, l }; return l; };
  R.ashoreHit = ip => R.ashore().slice().sort((a, b) => b.y - a.y).find(q => Math.abs(ip.x - q.x) < T * .4 && ip.y < q.y + 9 && ip.y > q.y - T * .8);

  // ---------- a tap ----------
  R.ferryTap = q => { const was = { x: q.x, y: q.y }, r = Z.ferryHi(q.sp) || {}; R.ferryHop = { sp: q.sp, t0: performance.now() }; if (Z.sfx && !(Z.sfx.voice && Z.sfx.voice(q.sp)) && Z.sfx.pop) Z.sfx.pop(); R.floatIso(q.x, q.y - T * .85, 'Baby ' + Z.SP[q.sp].name + ' ♥', '#ff6b8b'); if (!r.coins) return; R.floatIso(q.x, q.y - T * 1.25, '+' + Z.fmt(r.coins), '#ffd23f', null, 160); for (let k = 0; k < 4; k++) R.pops.push({ x: q.x + (k - 1.5) * 22, y: q.y - 26 - (k % 2) * 14, t0: performance.now() + k * 60 }); if (!R.calm) R.ferryRun = { sp: q.sp, x: was.x, y: was.y, t0: performance.now() + 750 };
    if (!Z.ferryWait().length && R.ferryBack) { R.wayBack('ferryBack', 2600); } }; // c291 (c290 QA #2b): it left while a pen's sheet was open
  // where the view lands while a baby waits: close to them (c287 Advocate #2, FTUE #2: they were 18 px high in the corner of a phone, or under the cards when it is held sideways)
  R.ferryView = () => { const K = R.ferryKids(); if (!K.length) return null; const W = innerWidth, H = innerHeight, z = W < 600 ? 1.3 : 1.1, mx = K.reduce((a, q) => a + q.x, 0) / K.length, my = K.reduce((a, q) => a + q.y, 0) / K.length - T * .4; return { z, x: mx - (W / 2 + (H < 460 ? 130 : 0)) / z, y: my - H * (H < 460 ? .55 : .5) / z }; };

  R.ferryItems = (items, ovl, c, px, t) => { const now = performance.now(), hopOf = q => { const h0 = R.ferryHop && R.ferryHop.sp === q.sp ? (now - R.ferryHop.t0) / 1000 : 9, per = 4.4 + q.i * .8, x = t + q.i * 1.9, f = x % per; return { jump: R.calm ? 0 : h0 < .75 ? Math.abs(Math.sin(h0 / .75 * Math.PI * 2)) * T * .34 : f < .8 ? Math.abs(Math.sin(f / .8 * Math.PI * 2)) * T * (q.wait ? .16 : .1) : 0, dir: q.wait ? 1 : Math.floor(x / per) % 2 ? 1 : -1 }; }, dry = (art, x, y, jump, sz, dir) => { c.fillStyle = 'rgba(50,40,18,.24)'; c.beginPath(); c.ellipse(x, y, T * .24 * (1 - jump / T * .5), T * .08 * (1 - jump / T * .5), 0, 0, 7); c.fill(); A.animalCached(c, art, x, y - jump, sz, dir, px, 0, 1, 0); };
    for (const q of R.ferryKids()) { items.push({ y: q.z, f: () => { const art = Z.kidArt(q.sp, q.r), { jump, dir } = hopOf(q), u = half(art), sz = u / (art.s || 1);
      if (q.sea) { const dip = (A.topU(art) || 1.4) * u * (1 - Math.max(.66, art.wl || 0)); c.save(); c.beginPath(); c.rect(q.x - 90, q.y - 160, 180, 160); c.ellipse(q.x, q.y, u * 1.5, u * .28, 0, 0, 7); c.clip(); A.animalCached(c, art, q.x, q.y + dip - jump * .6, sz, dir, px, 0, 1, 0); c.restore(); c.lineCap = 'round'; for (const [w, k, col] of [[3.4, 1.35, 'rgba(255,255,255,.75)'], [1.8, 1.7, 'rgba(255,255,255,.45)']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.ellipse(q.x, q.y, u * k, u * k * .26, 0, .1, Math.PI - .1); c.stroke(); } return; }
      dry(art, q.x, q.y, jump, sz, dir); } });
      ovl.push(() => { const h = R.ferryHeart(q, t), s = h.r / 12; c.fillStyle = '#ffffff'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 2 * s; c.beginPath(); c.arc(h.x, h.y, h.r, 0, 7); c.fill(); c.stroke(); A.heart(c, h.x, h.y + .5 * s, 7.5 * s); }); }
    for (const q of R.ashore()) { const g = R.ferryRun, k = g && g.sp === q.sp ? (now - g.t0) / 1100 : 9; if (k < 1) { const e = Math.max(0, k), x = g.x + (q.x - g.x) * e, y = g.y + (q.y - g.y) * e, j = k > 0 ? Math.abs(Math.sin(e * Math.PI * 4)) * T * .3 : hopOf(q).jump, art = Z.kidArt(q.sp, q.r); items.push({ y: y + 2, f: () => dry(art, x, y, j, half(art) / (art.s || 1), q.x >= g.x ? 1 : -1) }); continue; } /* from the planks to its place on the lawn */
      items.push({ y: q.y, tt: [q.gx, q.gy], f: () => { const art = Z.kidArt(q.sp, q.r), { jump, dir } = hopOf(q), sz = half(art) / (art.s || 1), sea = Z.SP[q.sp].zone === 'ocean'; if (!sea) return dry(art, q.x, q.y, jump, sz, dir); A.pool(c, q.x, q.y, T * .86, 0); A.animalCached(c, art, q.x, q.y - jump * .5, sz, dir, px, 0, 1, 0); A.pool(c, q.x, q.y, T * .86, 1); } }); } };
  // its face over the boat at home, until it is greeted
  R.ferryFace = (c, x, y, k, px) => { const q = Z.awayKid(); if (!q) return; const art = Z.kidArt(q.sp, q.r), top = A.topU(art) || 1.5, sz = 25 * k / top / (art.s || 1); A.animalCached(c, art, x, y + 12.5 * k, sz, 1, px, 0, 1, 0); };
})(window.Z);
