/* Wildtide Zoo — the waterhole of Amber Island (c279, owner's second island; council c275 Loop #3, Advocate #2, Art #3).
   Two of your own animals come to drink. A tap greets them; once both are greeted, that pair of species has met. Others come two hours later, never before you have greeted these: nothing is missed.
   Rules first, then where the two stand (render.js draws them, the pond itself is in amber.js). Loaded after wildland.js. */
(function (Z) {
  const R = Z.R, T = Z.CFG.tile, WAIT = 2.2 * 36e5;
  const obj = q => q && typeof q === 'object' && !Array.isArray(q) ? q : {};
  const hole = (s = Z.S) => s.decor.find(d => d.t === 'waterhole'), pair = (a, b) => [a, b].sort().join('+'), here = k => !!Z.SP[k] && !!Z.SP[k].isle;
  const list = s => Object.keys(obj(s.stats.meet)).filter(k => { const [a, b, x] = k.split('+'); return !x && a < b && here(a) && here(b); });
  Z.waterhole = hole; Z.drinkWait = WAIT;
  Z.meetAll = () => { const n = Z.isleSet(1).SPECIES.length; return n * (n - 1) / 2; };
  Z.meets = (s = Z.S) => list(s).length;
  // how many others a species has met
  Z.metBy = (sp, s = Z.S) => list(s).filter(k => k.split('+').includes(sp)).length;
  // the next two: a pair that has not met, of those that have met the fewest; when all have met, the pair seen least often
  const untold = (s, a, b) => { const q = Z.taleOf && Z.taleOf(a, b); return !!q && !Z.talesSeen(s).includes(q); }, told = s => s.stats.taleDay === Z.zooDay();
  const pick = (s, own) => { const M = obj(s.stats.meet), n = {}, turn = +s.stats.meetN || 0; for (const k of list(s)) for (const q of k.split('+')) n[q] = (n[q] || 0) + 1; let best = null, bs = 1e9;
    own.forEach((a, i) => own.slice(i + 1).forEach((b, j) => { const v = (+M[pair(a, b)] || 0) * 1000 + (untold(s, a, b) ? 500 : 0) /* c284: kept for the day of its story */ + (n[a] || 0) + (n[b] || 0) + ((i * 7 + j * 13 + turn * 5) % 11) * .09; if (v < bs) { bs = v; best = [a, b]; } })); return best || own.slice(0, 1); };
  Z.drinkers = (s = Z.S) => { if (Z.visiting || !s.isle || !hole(s)) return null; const own = [...new Set(s.habs.map(h => h.sp))].filter(here), now = Z.now(); if (!own.length) return null; let w = s.stats.wh; const far = Z.farGuest && Z.farGuest(w, s); /* c286: one of the two may be a guest from the first zoo */
    const good = w && Array.isArray(w.who) && Array.isArray(w.hi) && w.who.length && w.who.length < 3 && w.who.every(k => own.includes(k) || k === far) && (w.who.length === 2 || own.length === 1); if (good && w.done > now) w.done = now; /* a clock that was set back */
    if (!good || (w.done && now - w.done >= WAIT)) { const q = Z.taleNext && !told(s) && Z.taleNext(s); /* c284: once a day the pair of a story that is still to come */ const f = !q && Z.farNext && !Z.farToday(s) && Z.farNext(s); /* c286: and once a day a guest from home, after the story */ w = s.stats.wh = { who: q ? [q.a, q.b] : f ? f.who : pick(s, own), hi: [0, 0], done: 0 }; } return w; };
  // the next story: 'now' = its pair stands there and waits, 'day' = one was told today, 'soon' = it comes when these two have gone; '' = an animal is still missing
  Z.taleWhen = (s = Z.S) => { const q = Z.taleNext && hole(s) && Z.taleNext(s); if (!q) return ''; const w = Z.drinkers(s); if (w && w.who.length === 2 && untold(s, ...w.who) && !(w.hi[0] && w.hi[1])) return 'now'; return told(s) ? 'day' : 'soon'; };
  // a tap on one of them: null = nobody there, otherwise what it brought
  Z.drink = i => { const s = Z.S, w = Z.drinkers(s), sp = w && w.who[i]; if (!sp) return null; const far = Z.farGuest && Z.farGuest(w, s); if (sp !== far) Z.hello(sp); if (w.hi[i]) return { sp }; w.hi[i] = 1; const zi = Z.zooIncome(s), out = { sp, coins: Math.max(5, Math.round(zi * .01)) };
    if (w.who.every((_, k) => w.hi[k])) { w.done = Z.now(); if (far) { const D = s.stats.far = { ...obj(s.stats.far) }, was = Z.farSeen(s).includes(far); out.pair = w.who.slice(); out.far = far; out.fresh = !was; if (!was) { D[far] = w.who.find(k => k !== far); s.stats.farDay = Z.zooDay(); out.farN = Z.farSeen(s).length; } s.stats.meetN = (+s.stats.meetN || 0) + 1; out.coins += Math.max(20, Math.round(zi * (was ? .02 : .05))); if (!was && out.farN % 5 === 0) { out.gems = 1; s.gems++; } out.tale = Z.farTale(far); } else if (w.who.length === 2) { const k = pair(...w.who), M = s.stats.meet = obj(s.stats.meet); out.pair = w.who.slice(); out.fresh = !M[k]; M[k] = Math.min(99, (+M[k] || 0) + 1); s.stats.meetN = (+s.stats.meetN || 0) + 1; out.coins += Math.max(20, Math.round(zi * (out.fresh ? .05 : .02))); if (out.fresh && Z.meets(s) % 5 === 0) { out.gems = 1; s.gems++; } const q = Z.taleOf && Z.taleOf(...w.who); if (q) { out.tale = q; if (!Z.talesSeen(s).includes(q)) { s.stats.tales = { ...obj(s.stats.tales), [q.id]: 1 }; s.stats.taleDay = Z.zooDay(); out.told = 1; } } } }
    s.coins += out.coins; s.stats.coinsEarned = (s.stats.coinsEarned || 0) + out.coins; Z.emit('drink', out); Z.checkGoals(); Z.save(); return out; };
  Z.JOBS.push({ k: 'water', text: () => 'Greet both at the waterhole' /* c282: one name for one thing */, n: () => 1, ok: s => { const w = !!s.isle && Z.drinkers(s); return !!w && w.who.length === 2 && !w.done && s.goals.includes('a_meet1') /* until then a goal of its own says it */; }, stat: s => +s.stats.meetN || 0, pay: s => Math.round(Z.zooIncome(s) * .06 / 100) * 100 });

  // where they stand: at the left and the right rim, facing the water; a crocodile lies in it
  // c284 (c281 Advocate #1): at .8 of their size in the pen; they were half as large and read as toys
  R.guest = (sp, i) => { const p = Z.SP[sp], h = (p.isle ? Z.S : Z.root()).habs.find(q => q.sp === sp) /* c286: a guest from home wears the coat of its pen there */ || { sp, n: 1, rare: 0 }, art = Z.habArt(h), wade = !!p.art.wade, size = Math.round(R.sizeOf(p, p.w, p.h, 1, art) * (wade ? .58 : .8 * Math.min(1.05, .55 + .5 * (p.art.real || 1)) /* a meerkat beside an ostrich */)), u = size * art.s, sd = i ? 1 : -1; return { sp, art, size, u, wade, dx: sd * (wade ? 22 : 82 + u * .95), dy: wade ? 10 : i ? 13 : -3, top: (Z.art.topU(art) || 1.5) * u }; };
  R.drink = () => { const w = Z.drinkers(), o = w && hole(); if (!o || R.tale /* c284: they are on stage */) return []; const far = Z.farGuest && Z.farGuest(w); const m = R.iso((o.x + 1.5) * T, (o.y + 1.5) * T); return w.who.map((sp, i) => { const g = R.guest(sp, i); return { ...g, i, far: sp === far, sips: Z.SP[sp].art.t === 'quad' /* it has a picture with its head down */, dir: i ? -1 : 1, hi: !!w.hi[i], x: m.x + g.dx, y: m.y + g.dy, z: m.y + .6 + i * .1 }; }); };
  R.drinkHit = ip => (R.drink() || []).slice().reverse().find(q => Math.abs(ip.x - q.x) < q.u * (q.wade ? 1.7 : 1.15) && ip.y < q.y + 8 && ip.y > q.y - q.top - (q.hi ? 0 : 30));
  R.drinkTap = {};
  // c285 (c284 QA #1): while a story plays, a tap on the pond, or on a pen around it that has no coins ready, does nothing
  R.taleTap = o => !!R.tale && !!o && (o.k === 'decor' && o.o.t === 'waterhole' || o.k === 'hab' && !!R.taleHush && R.taleHush.has(o.o.id) && !Z.habReady(o.o));
})(window.Z);
