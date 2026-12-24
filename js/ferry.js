/* Wildtide Zoo — babies by boat (c287, council c284 Loop #1): the first baby of each species raised for the card "Raise a …" takes the boat to the other zoo of the player.
   It waits on the jetty there, three at most (the next ones go to a neighbour, as before). The first tap greets it: its voice, a hop and once .03 of a round. The last three stay and play.
   What a zoo knows: s.stats.ferry = { species: 1 waits · 2 greeted · 3 waits, rare · 4 greeted, rare }, in the order they came. Loaded after guests.js. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, A = Z.art, obj = q => q && typeof q === 'object' && !Array.isArray(q) ? q : {};
  const other = () => { const r = Z.root(); return Z.isle ? r : r.isle2; }; // the zoo on the other island, if there is one
  // the babies that can come to this zoo: those of the other island that the card can ask for
  Z.ferryAll = (s = Z.S) => { const L = Z.isleSet(s.isle ? 0 : 1); return L.SPECIES.filter(p => L.RARE[p.id]); };
  Z.ferryList = (s = Z.S) => { const F = obj(s.stats && s.stats.ferry), ok = new Set(Z.ferryAll(s).map(p => p.id)); return Object.keys(F).filter(k => ok.has(k) && [1, 2, 3, 4].includes(F[k])).map(k => ({ sp: k, r: F[k] > 2 ? 1 : 0, wait: F[k] % 2 === 1 })); };
  Z.ferryWait = (s = Z.S) => Z.ferryList(s).filter(q => q.wait);
  // who is on the jetty: those that wait and the last ones that were greeted, in the order they came: a greeting moves nobody
  Z.ferryAt = (s = Z.S) => { const L = Z.ferryList(s), w = L.filter(q => q.wait).slice(0, 3), g = L.filter(q => !q.wait), k = 3 - w.length; const S = new Set(w.concat(k ? g.slice(-k) : [])); return L.filter(q => S.has(q)); };
  // of these species, the ones whose baby could still take the boat from here (the card asks for them first)
  Z.ferryNew = L => { const o = !Z.visiting && other(); if (!o || !o.stats || Z.ferryWait(o).length >= 3) return []; const F = obj(o.stats.ferry), ok = new Set(Z.ferryAll(o).map(p => p.id)); return L.filter(k => ok.has(k) && !F[k]); };
  Z.ferry = (sp, rare) => { if (!Z.ferryNew([sp]).length) return false; const o = other(); o.stats.ferry = { ...obj(o.stats.ferry), [sp]: rare ? 3 : 1 }; return true; };
  // a tap on one of them
  Z.ferryHi = sp => { const s = Z.S, F = obj(s.stats.ferry), q = Z.ferryList(s).find(q => q.sp === sp); if (!q || Z.visiting) return null; if (!q.wait) return { sp }; s.stats.ferry = { ...F, [sp]: F[sp] + 1 }; const coins = Math.max(20, Math.round(Z.zooIncome(s) * .03)); s.coins += coins; s.stats.coinsEarned = (s.stats.coinsEarned || 0) + coins; Z.emit('ferry', { sp, coins }); Z.checkGoals(); Z.save(); return { sp, coins }; };
  // from the Menu: that one comes back to the jetty
  Z.ferryShow = sp => { const s = Z.S, F = { ...obj(s.stats.ferry) }, v = F[sp]; if (v !== 2 && v !== 4) return; delete F[sp]; F[sp] = v; s.stats.ferry = F; };

  // ---------- on the jetty ----------
  // on the planks one behind the other; those of the sea swim beside them, on the near side
  R.ferryKids = () => { const d = !Z.visiting && R.dock(); if (!d) return []; const near = d.s[1] < 0 ? -1 : 1; return Z.ferryAt().map((q, i) => { const sea = Z.SP[q.sp].zone === 'ocean', u = sea ? [1.7, 1.0, 1.3][i] : [1.56, 1.04, .52][i], v = sea ? near * [1.0, 1.15, 1.75][i] : (i % 2 ? -.1 : .06), x = d.x + d.o[0] * u + d.s[0] * v, y = d.y + d.o[1] * u + d.s[1] * v + d.h * (sea ? .96 : .58); return { ...q, i, sea, x, y, z: d.y + 1.2 + d.o[1] * u + (sea ? d.s[1] * v + d.h : 0) }; }); };
  R.ferryHit = ip => R.ferryKids().filter(q => Math.abs(ip.x - q.x) < T * .4 && ip.y < q.y + 9 && ip.y > q.y - T * (q.wait ? 1.25 : .8)).sort((a, b) => Math.hypot(ip.x - a.x, ip.y - a.y + 18) - Math.hypot(ip.x - b.x, ip.y - b.y + 18))[0];
  R.ferryTap = q => { R.ferryHop = { sp: q.sp, t0: performance.now() }; const r = Z.ferryHi(q.sp) || {}; if (Z.sfx && !(Z.sfx.voice && Z.sfx.voice(q.sp)) && Z.sfx.pop) Z.sfx.pop(); R.floatIso(q.x, q.y - T * .85, 'Baby ' + Z.SP[q.sp].name + ' ♥', '#ff6b8b'); if (r.coins) { R.floatIso(q.x, q.y - T * 1.25, '+' + Z.fmt(r.coins), '#ffd23f', null, 160); for (let k = 0; k < 4; k++) R.pops.push({ x: q.x + (k - 1.5) * 22, y: q.y - 26 - (k % 2) * 14, t0: performance.now() + k * 60 }); } };
  const half = art => Math.min(T * .66 / (A.topU(art) || 1.6), T * .34); // about one height for all, a crocodile not wider than the planks
  R.ferryItems = (items, ovl, c, px, t) => { for (const q of R.ferryKids()) { items.push({ y: q.z, f: () => { const art = Z.kidArt(q.sp, q.r), per = 4.4 + q.i * .8, x = t + q.i * 1.9, f = x % per, h0 = R.ferryHop && R.ferryHop.sp === q.sp ? (performance.now() - R.ferryHop.t0) / 1000 : 9, jump = R.calm ? 0 : h0 < .9 ? Math.abs(Math.sin(h0 / .9 * Math.PI * 2)) * T * .34 : f < .8 ? Math.abs(Math.sin(f / .8 * Math.PI * 2)) * T * (q.wait ? .16 : .1) : 0, dir = q.wait ? 1 : Math.floor(x / per) % 2 ? 1 : -1, u = half(art), sz = u / (art.s || 1);
      if (q.sea) { const dip = (A.topU(art) || 1.4) * u * (1 - Math.max(.66, art.wl || 0)); c.save(); c.beginPath(); c.rect(q.x - 90, q.y - 160, 180, 160); c.ellipse(q.x, q.y, u * 1.5, u * .28, 0, 0, 7); c.clip(); A.animalCached(c, art, q.x, q.y + dip - jump * .6, sz, dir, px, 0, 1, 0); c.restore(); c.lineCap = 'round'; for (const [w, k, col] of [[3.4, 1.35, 'rgba(255,255,255,.75)'], [1.8, 1.7, 'rgba(255,255,255,.45)']]) { c.lineWidth = w; c.strokeStyle = col; c.beginPath(); c.ellipse(q.x, q.y, u * k, u * k * .26, 0, .1, Math.PI - .1); c.stroke(); } return; }
      c.fillStyle = 'rgba(60,30,8,.28)'; c.beginPath(); c.ellipse(q.x, q.y, T * .24 * (1 - jump / T * .5), T * .08 * (1 - jump / T * .5), 0, 0, 7); c.fill(); A.animalCached(c, art, q.x, q.y - jump, sz, dir, px, 0, 1, 0); } });
    if (q.wait) ovl.push(() => { const s = Math.max(1, .75 / R.cam.z), art = Z.kidArt(q.sp, q.r), y = q.y - (A.topU(art) || 1.5) * half(art) * (q.sea ? .7 : 1) - 15 * s - (R.calm ? 0 : Math.abs(Math.sin(t * 2.6 + q.i)) * 4); c.fillStyle = '#ffffff'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 2 * s; c.beginPath(); c.arc(q.x, y, 12 * s, 0, 7); c.fill(); c.stroke(); A.heart(c, q.x, y + .5 * s, 7.5 * s); }); } };
  // its face over the boat at home, until it is greeted
  R.ferryFace = (c, x, y, k, px) => { const o = other(), q = o && Z.ferryWait(o)[0]; if (!q) return; const art = Z.kidArt(q.sp, q.r), top = A.topU(art) || 1.5, sz = 25 * k / top / (art.s || 1); A.animalCached(c, art, x, y + 12.5 * k, sz, 1, px, 0, 1, 0); };
  Z.awayKid = () => { const o = other(); return (o && Z.ferryWait(o)[0]) || null; };
})(window.Z);
