/* Wildtide Zoo — game state & rules. No DOM here: the playtest bot drives this API directly. */
(function (Z) {
  const C = Z.CFG;
  Z.timeOffset = 0;
  Z.now = () => Date.now() + Z.timeOffset;
  Z.SAVE_KEY = 'wildtide-zoo-v1';

  const listeners = [];
  Z.on = fn => listeners.push(fn);
  Z.ver = 0;
  Z.emit = (type, data) => (Z.ver++, listeners).forEach(fn => { try { fn(type, data || {}); } catch (e) { console.error(e); } });

  Z.newState = () => {
    const t = Z.now();
    return {
      v: 1, coins: C.startCoins, gems: C.startGems, xp: 0, lvl: 1,
      chunks: C.startChunks.slice(), land: null, habs: [], decor: [], builds: [], trash: [],
      inv: {}, goals: [], album: [], jobs: [], nextId: 1, lastTrash: t, created: t,
      stats: { collects: 0, trash: 0, bred: 0, coinsEarned: 0, stars: 0 },
      tut: 0,
    };
  };
  Z.S = Z.newState();
  // c275: two islands (isles.js). Z.S is always the zoo on the screen; Z.home is the main one while you are on the other island; the other island's state lies in the main one (isle2) and is saved with it
  Z.home = null; Z.root = () => Z.visiting ? Z.visiting.real : Z.home || Z.S;
  Z.board = i => { const r = Z.root(), from = Z.S; if (Z.home) r.gems = from.gems; /* one purse of gems */ Z.setIsle(i); if (i) { if (!r.isle2) r.isle2 = Z.newIsle(); r.isle2.gems = r.gems; Z.home = r; Z.S = r.isle2; } else { Z.home = null; Z.S = r; } Z.clampClocks(); Z.ver++; };
  Z.sail = i => { if (Z.visiting || i === Z.isle || (i && !Z.isleOpen())) return no('Locked'); Z.board(i); Z.tick(); Z.save(); return ok(); };
  // what waits on the island you are not on: enough coins, or a baby
  Z.awayReady = () => { const r = Z.root(), o = Z.isle ? r : r.isle2; if (Z.visiting || !o || !o.habs.length) return 0; if (!Z.isle && Z.taleWhen && Z.withIsle(1, () => Z.pondReady(o) /* c294: a look of the waterhole is paid and grows when one comes */ || Z.taleWhen(o) === 'now' || Z.farWhen(o) === 'now')) return 3; /* c285 (c284 Loop #2): a story waits there; c295 (council c293 Loop #2): it comes first, a baby or coins hid it on 28 of 28 visits */ if (Z.ferryWait && Z.ferryWait(o).length) return 4; /* c287: a baby waits on the jetty there */ if (o.builds.some(b => b.t === 'nursery' && b.job && Z.breedLeft(b) === 0)) return 2; let all = 0, on = 0; for (const h of o.habs) { const v = Z.SP[h.sp].inc * h.n * Z.starMult(h); all += v; if (Z.habReady(h)) on += v; } return on >= all * .6 ? 1 : 0; }; /* c276 (c275 Advocate #3): by coins; five small pens called for a tenth of a round every quarter of an hour */

  /* ---------- helpers ---------- */
  Z.count = (s, sp) => s.habs.reduce((n, h) => n + (h.sp === sp ? h.n : 0), 0);
  Z.totalStars = s => s.habs.reduce((n, h) => n + (h.stars || 0), 0);
  Z.appeal = s => { const N = {}; return s.decor.reduce((n, o) => { const d = Z.DC[o.t], k = N[o.t] = (N[o.t] || 0) + 1; return n + (d.upTo && k > d.max ? 0 : d.appeal); }, 0); }; // c319: the first 12 trees, bushes and flower beds count
  // how many there are, whether the limit is reached, what one more would bring
  Z.decorN = (t, s = Z.S) => s.decor.reduce((n, o) => n + (o.t === t ? 1 : 0), 0);
  Z.decorMax = d => d.upTo || d.max || 0;
  Z.decorFull = d => !!Z.decorMax(d) && Z.decorN(d.id) >= Z.decorMax(d);
  Z.decorWorth = d => d.appeal && !(d.max && Z.decorN(d.id) >= d.max) ? d.appeal : 0;
  // appeal needed for the full bonus grows with the zoo (6 per habitat, at least 30)
  Z.appealNeed = s => Math.max(30, 6 * s.habs.length); /* c70 QA #1: the c67 stars term made a star lower total income; reverted */
  Z.WILD_PAY = s => s.isle ? 1 : 2; Z.wildPay = s => Z.WILD_PAY(s) * Object.keys(Object(Object(s.stats).wl)).length / 100; // c308 (council c305 Econ #2): from day 35 to 49 on a coin bought nothing that earns; every finished wild plot draws guests: +2% coins, on the island +1%
  Z.incomeMult = s => 1 + Z.wildPay(s) + Math.min(1, Z.appeal(s) / Z.appealNeed(s)) * C.appealIncomeAt100 + (s.isle ? GOLD * Z.goldStars(s) : 0);
  // repeated habitats of one species earn less: -10% per extra habitat, floor 60% (applies to all of them)
  Z.rand = Math.random; // game-rule randomness only (the bot seeds this; drawing keeps Math.random so screenshots never change the run)
  Z.MAX_PENS = 1; // per species: a varied zoo instead of a wall of the best earner (replaces a hidden -10%/pen penalty)
  Z.pensOf = (s, sp) => s.habs.filter(h => h.sp === sp).length;
  // no pen with room and no new pen allowed: a Nursery baby (or a stored one) can only be released, for a small refund
  Z.noRoom = sp => Z.pensOf(Z.S, sp) >= Z.MAX_PENS && !Z.S.habs.some(h => h.sp === sp && h.n < Z.habCap(h));
  Z.releaseValue = sp => Math.round(Z.breedCost(sp) * (Z.S && Z.S.lvl >= 12 ? .6 : 1.3)); /* c64 Econ #2: from L12 a released baby refunds part of the fee (it was a coin faucet late) */ // the partner zoo pays more than the fee: a common baby is a small win (c26 FTUE)
  Z.releaseInv = sp => { const s = Z.S; if (!(s.inv[sp] > 0)) return no('None in storage');
    s.inv[sp]--; if ((s.invRare || {})[sp] > s.inv[sp]) s.invRare[sp] = s.inv[sp]; const c = Z.releaseValue(sp); s.coins += c; Z.emit('released', { sp, coins: c }); return ok({ coins: c }); };
  Z.repeatMult = () => 1;
  Z.animalCost = sp => Math.round(Z.habCost(sp) * (Z.ECON.addFrac || .6)); // the 2nd animal you buy for a habitat
  Z.habCost = sp => Z.S && !Z.S.habs.length && sp === strandedBy() ? 0 : fullCost(sp);
  // c294 (council c293 FTUE #2): all coins spent on trees and no pen: nothing brings coins any more, so the cheapest animal is a present
  const strandedBy = () => { const s = Z.S, L = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= s.lvl), p = L.length && L.reduce((a, b) => fullCost(b.id) < fullCost(a.id) ? b : a); return p && s.coins < fullCost(p.id) ? p.id : null; };
  const fullCost = sp => Math.round(Z.SP[sp].cost * (Z.SP[sp].lvl >= 19 ? Z.ECON.priceMult || 1 : 1) /* c44 Econ #2: late animals are a save-up, price only */ * Z.penScale(Z.SP[sp]) * ((Z.SP[sp].starter ? 1 : Z.SP[sp].herd || 1) - 1 + C.habPriceMult)); // starter animals stay cheap (first session) // the price of a full pen, paid once
  // a Nursery baby needs a pen: starting a NEW habitat with it costs the habitat part of the price (babies are not free habitats)
  Z.penFee = sp => Z.SP[sp].hybrid ? Math.max(0, Z.habCost(sp) - Z.breedCost(sp)) : Math.round(Z.SP[sp].cost * (C.habPriceMult - 1)); // a crossbreed's habitat costs what a bought habitat of its value would, minus the breeding fee
  Z.isWater = x => x >= C.oceanX;
  Z.chunkOf = (x, y) => Math.floor(x / C.chunk) + ',' + Math.floor(y / C.chunk);
  Z.unlocked = (x, y) => x >= 0 && y >= 0 && x < C.mapW && y < C.mapH && Z.S.chunks.includes(Math.floor(x / C.chunk) + ',' + Math.floor(y / C.chunk));
  Z.habReady = h => Z.now() - h.last >= Z.SP[h.sp].cyc * 1000;
  Z.habLeft = h => Math.max(0, Z.SP[h.sp].cyc * 1000 - (Z.now() - h.last));
  Z.objects = () => [
    ...Z.S.habs.map(o => ({ k: 'hab', o, x: o.x, y: o.y, w: Z.SP[o.sp].w, h: Z.SP[o.sp].h })),
    ...Z.S.decor.map(o => ({ k: 'decor', o, x: o.x, y: o.y, w: Z.DC[o.t].w, h: Z.DC[o.t].h })),
    ...Z.S.builds.map(o => ({ k: 'build', o, x: o.x, y: o.y, w: Z.BD[o.t].w, h: Z.BD[o.t].h })),
  ];
  Z.objectAt = (x, y) => Z.objects().find(r => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h) || null;

  // occupancy grid: cell -> object, rebuilt when the object lists change
  let occKey = '', occ = null;
  Z.occGrid = () => {
    const s = Z.S, key = Z.ver + '|' + s.habs.length + '|' + s.decor.length + '|' + s.builds.length;
    if (occ && key === occKey && Z.occState === s) return occ;
    occ = new Array(C.mapW * C.mapH).fill(null);
    for (const r of Z.objects()) for (let i = r.x; i < r.x + r.w; i++) for (let j = r.y; j < r.y + r.h; j++) if (i >= 0 && j >= 0 && i < C.mapW && j < C.mapH) occ[j * C.mapW + i] = r.o;
    occKey = key; Z.occState = s; return occ;
  };
  Z.moveTick = 0;
  Z.canPlace = (x, y, w, h, zone, ignore) => {
    const g = Z.occGrid();
    for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) {
      if (!Z.unlocked(i, j)) return false;
      if (Z.isWater(i)) return false; // every habitat (tanks too) sits on land
      const o = g[j * C.mapW + i];
      if (o && o !== ignore) return false;
    }
    return true;
  };

  Z.findSpot = (w, h, zone, near, skip) => {
    const cx = near ? near.x : 10, cy = near ? near.y : 10; /* c49 QA #2: optional anchor (next decor goes beside the last one) */ let best = null, bd = 1e9;
    for (let y = 0; y <= C.mapH - h; y++) for (let x = 0; x <= C.mapW - w; x++) {
      const d = Math.abs(x + w / 2 - cx) + Math.abs(y + h / 2 - cy);
      if (d < bd && Z.canPlace(x, y, w, h, zone) && !(skip && skip(x, y))) { bd = d; best = { x, y }; } /* c192: optional skip(x, y) for the spot's top-left tile */
    }
    return best;
  };

  /* ---------- progression ---------- */
  Z.addXp = n => {
    const s = Z.S; s.xp += n; if (s.lvl < 18 && s.xp >= Z.xpNeed(s.lvl) && !Z.visiting) Z._kept = { s, L: (Z._kept && Z._kept.s === s ? Z._kept.L : []).concat(Z.activeGoals().filter(g => !g.job)) }; /* c294 (council c293 FTUE #1): the goals of the new level pushed off the very card that this tap had met; it took the coins and paid days later */
    while (s.xp >= Z.xpNeed(s.lvl)) {
      s.xp -= Z.xpNeed(s.lvl); s.lvl++;
      const g = C.gemsPerLevel + (s.lvl % 5 === 0 ? C.gemsEvery5 : 0);
      s.gems += g;
      const unlocks = [...(s.isle && Z.waterhole(s) ? Z.POND.filter(q => q && q.lvl === s.lvl && q === Z.pondNext(s)).map(q => q.name) : []) /* c290 */, ...Z.SPECIES.filter(p => p.lvl === s.lvl && !p.hybrid).map(p => p.name),
        ...Z.DECOR.filter(p => p.lvl === s.lvl).map(p => p.name), ...Z.BUILDINGS.filter(p => p.lvl === s.lvl).map(p => p.name), ...(Z.LVL_EXTRA[s.lvl] || []).map(t => Z.extraText(t, 1)) /* c291: the index of the list came as 'short', so one star step in two was said in two lines */];
      Z.emit('levelup', { lvl: s.lvl, gems: g, unlocks });
    }
  };
  const pay = (coins, gems) => {
    const s = Z.S;
    if ((coins || 0) > s.coins) return 'Not enough coins';
    if ((gems || 0) > s.gems) return 'Not enough gems';
    s.coins -= coins || 0; s.gems -= gems || 0; if (coins > 0) s.stats.spent = (s.stats.spent || 0) + coins; return null; // stats.spent: every coin spent on anything (playtest spend meter)
  };
  const ok = (extra) => Object.assign({ ok: true }, extra);
  const no = err => ({ ok: false, err });

  /* ---------- actions (UI and bot both use these) ---------- */
  Z.buyHabitat = (sp, x, y, free) => {
    const p = Z.SP[sp], s = Z.S;
    if (!p) return no('Unknown animal');
    if (!!p.isle !== !!Z.isle) return no('Locked'); // c276 (c275 QA #3): each island has its own animals
    if (!free && (p.hybrid || p.lvl > s.lvl)) return no('Locked');
    if (free && !(s.inv[sp] > 0)) return no('None to place');
    if (Z.pensOf(s, sp) >= Z.MAX_PENS) return no('You already have a ' + p.name);
    if (!Z.canPlace(x, y, p.w, p.h, p.zone)) return no("Can't build there");
    const cost = free ? Z.penFee(sp) : Z.habCost(sp);
    { const e = pay(cost); if (e) return no(e); }
    if (free) s.inv[sp]--;
    const h = { id: s.nextId++, sp, x, y, n: 1, stars: 0, paid: cost, last: Z.now() };
    if (free) { h.kids = [Z.now()]; if ((s.invRare || {})[sp] > 0) { h.rare = 1; h.kr = 1; s.invRare[sp]--; } }
    if (!s.habs.length && !s.stats.collects) h.last = Z.now() - (p.cyc - 5) * 1000; // first habitat pays in 5s
    s.habs.push(h); clearTrashUnder(x, y, p.w, p.h);
    const first = !s.album.includes(sp); if (first) s.album.push(sp); // the Animal Album keeps every species you ever owned
    if (!free && (cost || first)) /* c297 (council c296 QA #3): build the free animal, sell it, build it again gave 18 XP a round */ Z.addXp(Math.ceil(Z.habCost(sp) * Z.ECON.xpPerCoinSpent));
    Z.emit('built', { hab: h, first }); Z.checkGoals();
    return ok({ hab: h });
  };
  Z.addAnimal = (hid, free) => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    const p = Z.SP[h.sp];
    if (h.n >= Z.habCap(h)) return no('Habitat is full');
    if (!free && h.n >= Z.BUY_MAX) return no('Breed the 3rd and 4th in the Nursery');
    let rare = false; if (free) { if (!(Z.S.inv[h.sp] > 0)) return no('None in storage'); Z.S.inv[h.sp]--; if ((Z.S.invRare || {})[h.sp] > 0) { Z.S.invRare[h.sp]--; rare = true; } }
    else { if (p.hybrid) return no('Only from the Nursery'); const c = Z.animalCost(h.sp), e = pay(c); if (e) return no(e); h.paid = (h.paid || 0) + c; }
    h.n++; if (rare) h.rare = (h.rare || 0) + 1; if (free) { h.kids = (h.kids || []).concat(Z.now()); h.kr = rare || h.kr === 1 && h.kids.length > 1 /* c306: a plain one after it does not send the rare one away */ ? 1 : 0; /* c304: the coat of the one that is shown */ } else Z.addXp(Math.ceil(Z.animalCost(h.sp) * Z.ECON.xpPerCoinSpent));
    Z.emit('added', { hab: h }); Z.checkGoals(); return ok();
  };
  // babies: a bred animal arrives small and grows up; until then it earns half (fits one or two 3h check-ins)
  Z.growSec = sp => Math.min(10800, Math.max(600, (Z.SP[sp].cyc0 || Z.SP[sp].cyc) * 2)); /* c130: breeding and growing keep the old cycle */
  Z.babies = h => (h.kids || []).length;
  Z.effN = h => h.n - .5 * Z.babies(h) + .5 * Math.min(h.rare || 0, h.n); // babies earn half, rare colours +50%
  Z.growLeft = h => (h.kids || []).length ? Math.max(0, Math.min(...h.kids) + Z.growSec(h.sp) * 1000 - Z.now()) : 0;
  Z.growUp = () => {
    for (const h of Z.S.habs) if (h.kids && h.kids.length) {
      const g = Z.growSec(h.sp) * 1000, before = h.kids.length; h.kids = h.kids.filter(b => Z.now() - b < g);
      if (h.kids.length < before) { Z.S.stats.grown = (Z.S.stats.grown || 0) + before - h.kids.length; Z.emit('grown', { hab: h, sp: h.sp, n: before - h.kids.length }); }
    }
  };
  // c72 Loop #2: a daily Spotlight species from L18: its first collect of the day pays ×3, and a same-kind baby that day counts double toward its rare. No streaks, nothing lost by skipping.
  Z.zooDay = (t = Z.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 60000 - 4 * 3600e3) / 86400e3); /* c185 (c184 QA #1): one 'today' for the whole game: the local date, rolling over at 04:00 */
  Z.day = () => Z.zooDay(); /* c261 (c260 Advocate #2): it changed at midnight in London, 19:00 in New York, and the animal of the day with it */ /* the Spotlight keeps the UTC day: moving it shifted which species is discounted on the bot's check-ins (late_unspent 1.76M → 1.96M, whale 180 → 174 h); queued */
  Z.spotlight = (s = Z.S) => { if (s.lvl < 10 /* c260 (c257 Advocate #2): a daily animal to greet from the first week on; it was 18 */) return null; const d = Z.day(); if (s.stats.spotPick && s.stats.spotPick.d === d && s.habs.some(h => h.sp === s.stats.spotPick.sp)) return s.stats.spotPick.sp; const own = [...new Set(s.habs.map(h => h.sp))].filter(k => !Z.SP[k].hybrid).sort(), hunt = own.filter(k => Z.RARE[k] && !(s.rares || []).includes(k) && Z.count(s, k) >= 2), stars = own.filter(k => s.habs.some(h => h.sp === k && (h.stars || 0) < Z.maxStars(h))), all = hunt.length ? hunt : stars.length ? stars : own, seen = Array.isArray(s.stats.spotSeen) ? s.stats.spotSeen : [], pool = all.length > 1 ? all.filter(k => !seen.slice(all.length > 3 ? -3 : -1).includes(k)) : all; /* c261: not one of the last three, or at least not yesterday's */ if (!pool.length) return null; const sp = pool[((d * 2654435761) >>> 0) % pool.length]; s.stats.spotSeen = [...seen.filter(k => k !== sp), sp].slice(-3); s.stats.spotPick = { d, sp, star: s.lvl >= 18 && !hunt.length && !!stars.length }; return sp; }; /* c76 Loop #1: with no rare left to hunt, the Spotlight is a star at −20% */ /* c73: fixed for the day (QA #1); prefers a pair still missing its rare (Loop #1) */
  Z.spotBonus = h => { const s = Z.S, p = Z.SP[h.sp], one = Math.round(p.inc * Z.effN(h) * Z.incomeMult(s) * Z.starMult(h)); return s.lvl < 18 ? Math.max(20, Math.round(zooIncome(s) * .04 / 10) * 10) : Math.max(one * 2, Math.round((zooIncome(s) * .25 - one) / 100) * 100); /* c260: on top of the pen's own coins, so the day pays what it paid */ }; // c73 Loop #2: worth a tap for any species
  Z.spotStar = (s = Z.S) => !!Z.spotlight(s) && !!(s.stats.spotPick && s.stats.spotPick.star);
  Z.spotOpen = (s = Z.S) => !!Z.spotlight(s) && (Z.spotStar(s) ? s.stats.spotStarDay !== Z.day() : s.stats.spotDay !== Z.day());
  Z.slow = s => { const L = s.stats.last3; return Array.isArray(L) && L.length >= 3 ? L.reduce((a, x) => a + (+x || 0), 0) / L.length <= 2.5 : (s.stats.returns || 0) <= 2.5 * (s.stats.playDays || 1); }; // c225 (c224 Loop #1): do they come once or twice a day? The last three days played decide (the lifetime average took weeks to notice a player who slowed down)
  Z.visits = s => { const L = s.stats.last3; return Array.isArray(L) && L.length >= 3 ? L.reduce((a, x) => a + (+x || 0), 0) / L.length : (s.stats.returns || 0) / Math.max(1, s.stats.playDays || 1); };
  Z.rareWait = () => (Z.slow(Z.S) || ((Z.S.stats.last3 || []).length >= 3 && Z.visits(Z.S) <= 3.5) /* c228 (c227 Econ #3): three visits a day missed the 24 h by minutes */ ? 20 : 24) * 3600e3; // c224 (c221 Loop #2, Advocate #3): a day without a rare makes the next baby rare; for people who come once or twice a day a 'day' is 20 h, or they missed it by minutes
  // c329 (council c326 Economy #3): who comes once a day uses a nest for 3 of 24 hours; a same-kind baby whose nest was begun 18 hours ago or more counts as two tries. At two visits a day and more no nest waits that long
  Z.LONG = 18 * 3600e3; const longNest = j => !!j && j.a === j.b && !!Z.RARE[j.r] && Z.now() - j.start >= Z.LONG ? 1 : 0; Z.longNest = longNest;
  const twins = n => Z.S.builds.filter(b => b !== n && b.t === 'nursery' && b.job && b.job.a === b.job.b && b.job.r === n.job.r), endOf = n => n.job.start + n.job.dur, nestSure = n => (n.job.a === n.job.b && Z.RARE[n.job.r] && ((Z.S.pity || {})[n.job.r] || 0) >= Z.pityFor(n.job.r) - 1 - longNest(n.job) && !twins(n).some(b => endOf(b) < endOf(n) || (endOf(b) === endOf(n) && b.id < n.id))); // its own tries make it certain; c252 (c251 QA #2): of two nests with the same animal the one that is ready first
  Z.sureNest = () => { /* c249 (c248, four seats): a day without a rare makes ONE baby rare, the next one of a missing colour. The promise belongs to the busy nest that can keep it first; it stood on every nest */
    const s = Z.S, R0 = s.rares || [], t0 = s.stats.lastRareAt || 0; let b = null; for (const n of s.builds) { const j = n.job; if (n.t !== 'nursery' || !j || j.a !== j.b || !Z.RARE[j.r]) continue; const ready = j.start + j.dur, own = nestSure(n); if (!own && (!R0.length || !t0 || R0.includes(j.r))) continue; const at = own || j.sure === t0 ? ready : Math.max(ready, j.said > 0 && j.saidFor === t0 ? Math.min(j.said, t0 + Z.rareWait() + 1000) : t0 + Z.rareWait() + 1000); if (!b || at < b.at) b = { n, at, ready, own }; } return b; };
  Z.nestRare = n => { const H = Z.sureNest(); return n.job && nestSure(n) ? { own: 1, at: 0, twin: twins(n).length > 0 } : H && H.n === n && H.at - H.ready < 6 * 3600e3 ? { at: H.at <= Math.max(H.ready, Z.now()) ? 0 : H.at } : null; };
  Z.babyCoat = n => { const q = n.job && !Z.visiting && Z.nestRare(n); return !q || !q.own || q.twin ? 0 : (Z.S.rares || []).includes(n.job.r) ? 2 : 1; }; // c258 (c257 Advocate #3): 2 = this baby is rare and its colour is known, 1 = rare in a colour still missing; only where the Nursery says 'This baby is rare'
  Z.sayRare = n => { const q = Z.nestRare(n); if (q && q.at) { n.job.said = q.at; n.job.saidFor = Z.S.stats.lastRareAt; } return q; }; // what the Nursery shows, and holds to
  Z.rareOdds = sp => { const s = Z.S, R0 = s.rares || [], t0 = s.stats.lastRareAt || 0; if (!R0.length && (s.stats.firstHunt || 0) >= 2) return 'next baby'; const H = Z.sureNest(); if (R0.length && !R0.includes(sp) && t0 && Z.now() - t0 > Z.rareWait() && (!H || H.n.job.r === sp)) return 'next baby'; /* c67 QA #3 */ const n = Z.pityFor(sp), k = Math.max(1, n - (s.builds.some(b => b.t === 'nursery' && b.job && b.job.r === sp && nestSure(b)) ? 0 /* that baby takes the tries with it */ : (s.pity || {})[sp] || 0)); return k <= 1 ? 'next baby' : k < 12 ? 'sure in ' + k : '1 in 12'; }; /* c249: one rule for the cards, the pens, the Nursery and the Menu */
  Z.habRounds = h => { const p = Z.SP[h.sp], gap = Z.now() - h.last; const st = Z.S.stats; if ((st.playDays || 1) > 4 && gap >= 8.5 * 3600e3 && gap < 18 * 3600e3 && Z.zooDay(h.last) !== Z.zooDay() && Z.visits(Z.S) <= 5.2) return 2; /* c260 (c257 Econ #1): from bedtime to breakfast is nine hours; a third visit at 23:00 earned next to nothing */ if (gap >= 18 * 3600e3) return 3; /* c222 (c221 Econ #3): 18 h, so arriving a few hours early costs nothing */ if (gap >= ((Z.S.stats.playDays || 1) > 2 ? Z.slow(Z.S) ? 7.5 : 9.5 : 11.5) * 3600e3) return 2; /* c226 (c224 Econ #1): before and after work is 8–9 h; for people who come once or twice a day that counts as half a day */ /* c222 (c221 Econ #1): a normal night counts from day 3, or three visits a day earned no more than two */ /* c221 (c218 Econ #2): a pen left for half a day pays 2 rounds, for a day 3, so one or two visits a day still get somewhere (coming more often pays more: 3 rounds in 9 hours) */ if (p.late) return Math.max(1, Math.min(1.6, Math.floor(gap / (p.cyc * 1000) * 10 + 1e-6) / 10)); return p.cyc0 && p.cyc0 > p.cyc ? Math.max(1, Math.min(2, (q => Math.floor(gap / (p.cyc * 1000) * q + 1e-6) / q)(Z.S.lvl >= 33 ? 10 : 2))) /* c264 (c263 Econ #1): in tenths from the last animal on; six visits a day collected less than four from week 5 */ /* c261 (c260 Loop #1): in half rounds; at a gap of four hours a pen of 2.5 h paid one, and a fifth visit a day earned less than four */ : 1; }; // c131 Loop #2: a late pen moved to 3h (c130) pays up to 2 rounds after a long gap, so 3-4 check-ins a day keep their coins; c283: p.late, the same for the second island, at most 1.6 (with 2, four visits earned as much as six)
  // c310 (council c308 Slop #2): '×2' stood on every coin bubble (30 of 30). The most common one, if it is a whole number, once on 'Collect all'
  Z.roundsNow = () => { const n = {}; let best = 0; for (const h of Z.S.habs) if (Z.habReady(h)) { const k = Z.habRounds(h); n[k] = (n[k] || 0) + 1; if (!best || n[k] > n[best]) best = k; } return best > 1 && best % 1 === 0 ? +best : 0; };
  Z.payNow = h => Math.round(Z.SP[h.sp].inc * Z.effN(h) * Z.incomeMult(Z.S) * Z.starMult(h) * Z.habRounds(h)); // c222 (c221 QA #3): what a tap on this pen pays right now, rounds and Spotlight included; every total uses it
  Z.collect = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if (!Z.habReady(h)) return no('Not ready');
    const p = Z.SP[h.sp], s = Z.S;
    const coins = Z.payNow(h), /* c260 (c257 Advocate #2): Collect all took today's bonus along, unseen */ rounds = Z.habRounds(h), xp = Math.round(p.xp * h.n * rounds);
    s.coins += coins; s.stats.coinsEarned += coins; s.stats.collects++; h.last = Z.now();
    Z.addXp(xp); Z.emit('collect', { hab: h, coins, xp }); Z.checkGoals();
    return ok({ coins, xp });
  };
  Z.extraText = (t, short) => t.replace(/for Lv (\d+)(?:–(\d+)|\+) animals/, (m, a, b) => { /* c125 (c122 QA #3): name the animals, not a hidden unlock-level bracket */
    const lo = +a, hi = b ? +b : 99, inT = p => p.lvl >= lo && p.lvl <= hi, own = [...new Set((Z.S ? Z.S.habs : []).map(h => Z.SP[h.sp]).filter(inT))], ls = own.length ? own : Z.SPECIES.filter(p => !p.hybrid && inT(p));
    return !ls.length ? m : short ? 'for ' + (ls.length > 1 ? ls.length + ' animals' : ls[0].name) /* c258 (c257 Slop #2) */ : 'for ' + ls.slice(0, 2).map(p => p.name).join(', ') + (ls.length > 2 ? ' & ' + (ls.length - 2) + ' more' : ''); });
  Z.nextUnlock = () => { const L = Z.S.lvl, c = []; if (!Z.isle && L < Z.ISLES[1].lvl) c.push([Z.ISLES[1].lvl, Z.ISLES[1].name]); /* c275: before the statue of the same level */ for (const p of [...Z.BUILDINGS, ...Z.SPECIES.filter(q => !q.hybrid), ...Z.DECOR.filter(q => !q.wild && q.lvl < 90)] /* c231: a building first when several come at one level */) if (p.lvl > L) c.push([p.lvl, p.name]); for (const [l, a] of Object.entries(Z.LVL_EXTRA)) if (+l > L) c.push([+l, Z.extraText(a[0], 1)]); c.sort((a, b) => a[0] - b[0]); return c[0] ? { lvl: c[0][0], name: c[0][1] } : null; };
  Z.collectAll = () => {
    let coins = 0, xp = 0, n = 0; const each = [];
    for (const h of Z.S.habs) if (Z.habReady(h)) { const r = Z.collect(h.id); if (r.ok) { coins += r.coins; xp += r.xp; n++; each.push({ h, coins: r.coins }); } }
    if (n) { Z.S.stats.collectAll = (Z.S.stats.collectAll || 0) + 1; Z.checkGoals(); }
    return ok({ coins, xp, n, each });
  };
  /* ---------- habitat stars (late-game coin sink) ---------- */
  Z.MAX_STARS = 5;
  // star cap by tier: starter animals can't be the best star farm (5★ duck cost 8k vs 480k for a whale's first star)
  Z.maxStars = h => { if (Z.SP[h.sp].isle) return Z.MAX_STARS + Math.max(0, Math.min(7, Math.floor(((Z.S ? Z.S.lvl : 1) - 8) / 2))); /* c275: few animals, so each one goes further: every second level from 10 to 22 opens a star for all of them */ const L = Z.SP[h.sp].lvl; const top = Z.MAX_STARS + (Z.ECON.starLate && Z.S ? (Z.S.lvl >= 19) + (Z.S.lvl >= 21) + (Z.S.lvl >= 25) + (Z.S.lvl >= 27) + (Z.S.lvl >= 31) + (Z.S.lvl >= 35) + (Z.S.lvl >= 37) + (Z.S.lvl >= 40) : 0); /* c148 (c146 Loop #2): ★12 at L37, ★13 at L40 */ /* c128 Econ #3: ★10 at L31 (was 32); c134: ★11 at L35 */ /* c51: ★8 at L25, ★9 at L27; c103: ★10 at L32 */ return !Z.ECON.starTiers ? top : L <= 3 ? 2 + (Z.S ? (Z.S.lvl >= 24) + (Z.S.lvl >= 28) + (Z.S.lvl >= 33) : 0) : /* c109: early ★4 at L28 */ L <= 9 ? (Z.ECON.starTiers === 1 ? 4 : Z.MAX_STARS) + (Z.S ? (Z.S.lvl >= 23) + (Z.S.lvl >= 29) + (Z.S.lvl >= 30) + (Z.S.lvl >= 34) + (Z.S.lvl >= 39) : 0) /* c128 Econ #3: mid ★8 at L30 (was 34); c134: ★9 at L34 */ : top; }; /* c103 Loop #1: first mid step at L23 */ /* c73 Econ #2: mid-tier stars at L26/L29 */ /* c64 Econ #1: early animals get stars again at L28/L30 */ // late ★6/★7 only for lvl ≥ 10 animals (c14 Econ: XP went to starring obsolete pens) // top-tier animals get ★6 at L19, ★7 at L21
  /* c278 (c275 Econ #3): on the second island a star from the sixth on lifts every pen there by the same small part, and costs the same for every animal. As on the main island, Meerkat's eleventh star cost 2.4M for +15 */
  const GOLD = .0075; Z.goldStars = s => s.isle ? s.habs.reduce((a, h) => a + Math.max(0, (h.stars || 0) - 5), 0) : 0; const gold = h => !!Z.SP[h.sp].isle && (h.stars || 0) >= 5;
  Z.starMult = h => 1 + Math.min(Z.SP[h.sp].isle ? 5 : 99, h.stars || 0) * 0.25;
  // what the next star of a pen adds: to one collect (of the pen, or of the whole island), and to a day
  Z.starGain = (h, s = Z.S) => gold(h) ? s.habs.reduce((a, q) => a + Z.SP[q.sp].inc * Z.effN(q) * Z.starMult(q), 0) * GOLD /* c279 (c278 QA #1): it promised 1.35 to 1.5 times what it paid, the decor bonus was left out */ : Z.SP[h.sp].inc * Z.effN(h) * Z.incomeMult(s) * .25;
  Z.starDaily = (h, s = Z.S) => gold(h) ? Z.dailyIncome(s) * GOLD / Z.incomeMult(s) : Z.starGain(h, s) * Z.collectsPerDay(Z.SP[h.sp].cyc); Z.goldStar = gold;
  Z.BUY_MAX = 2; Z.habCap = h => 4; // owner c37 (genre classic): one habitat per species holding up to 4 — buy 2, breed the 3rd and 4th
  Z.habCap1 = h => 1; // one animal per habitat (owner, c25): babies and extra animals get their own habitat
  Z.habCapOld = h => { const c = Z.SP[h.sp].cap, b = Z.ECON.capMin1 ? Math.max(1, Math.floor(c / 3)) : Math.floor(c / 3); const s = h.stars || 0; return c + (s >= 2 ? b : 0) + (s >= 4 ? b : 0) + (Z.ECON.capLate && s >= 6 ? b : 0) + (Z.ECON.capLate && s >= 7 ? b : 0); }; // late stars add room again, so week 2 has animals to buy
  Z.spotDisc = h => (Z.S && Z.S.stats.spotPick && Z.S.stats.spotPick.star && Z.S.stats.spotPick.d === Z.day() && Z.S.stats.spotPick.sp === h.sp && Z.S.stats.spotStarDay !== Z.day() ? .8 : 1);
  const upRaw = h => (Z.habCost(h.sp) * (Z.SP[h.sp].lvl >= 21 ? .85 : 1) /* c50 Econ #3: late species' stars pay back like mid ones */ * (k => Math.pow(Z.SP[h.sp].lvl >= 16 ? (Z.ECON.starBaseTop || 2) : 2, Math.min(k, 5 + (Z.ECON.starOff ?? 1))) * Math.pow(1.4, Math.max(0, k - 5 - (Z.ECON.starOff ?? 1))))((h.stars || 0) + (Z.ECON.starOff ?? 1)));
  Z.upgradeCost = h => { if (Z.SP[h.sp].isle && (h.stars || 0) >= 5 && Z.S) { const k = Z.ISLES[1].star; return Math.round(Z.spotDisc(h) * Math.max(1000, Math.round(zooIncome(Z.S) * k[0] * (1 + k[1] * (h.stars - 5)) / 100) * 100)); } /* c275: a share of a round of collecting, and a good step more with every star */ let c = upRaw(h); if (Z.S && Z.S.habs.length) { const zi = zooIncome(Z.S); if ((h.stars || 0) >= 4 || (Z.SP[h.sp].lvl >= 19 && Z.S.lvl >= 24) || Z.S.lvl >= 19 /* c125 QA #1: from L19 every star is capped, so no ladder inverts (c122 left L19–23 open) */) c = Math.min(c, Math.max(1000, Math.round(.55 * zi / 1000) * 1000)); /* c130 (c128 Loop #1): .4 → .55, a collect round is ~35% smaller with late pens on 3h */ /* c106 QA #1 / c122 Econ #1: one cap, so prices never drop as stars rise */ } if (Z.S && Z.S.lvl >= 26 && (h.stars || 0) >= 7) c *= 1 + .15 * ((h.stars || 0) - 6); /* c146 Econ #1: late top stars rise in price from L26 (after day 14), so a new tier is not bought out in a day; from L25 it pushed late_unspent to 1.98M */ return Math.round(Z.spotDisc(h) * c); }; /* c103 Econ #1: from ★5 a star costs at most .4 of a collect round (council test: d15-21 no-progress 26%→7%) */ /* c61 Econ #1: above ★5 each star costs ×1.4, so ★8/★9 are reachable */ // starOff 0: the first star costs one habitat price (c29 Econ #2) // top animals' stars grow slower so they stay reachable
  Z.upgradeHab = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if ((h.stars || 0) >= Z.maxStars(h)) return no('This habitat has all its stars');
    const full = Z.upgradeCost(h), over = Math.max(0, (h.starPaid || 0) - full), c = Math.max(0, full - (h.starPaid || 0)), e = pay(c); if (e) return no(e); /* c99 Loop #1: coins already put in count */ if (over) { Z.S.coins += over; h.paid = Math.max(0, (h.paid || 0) - over); Z.S.stats.spent = Math.max(0, (Z.S.stats.spent || 0) - over); Z.S.xp = Math.max(0, Z.S.xp - Math.floor(over * Z.ECON.xpPerCoinSpent)); } /* c106 QA #3 (c103): the refund takes back its XP and spend */ /* c100 QA #1: a later discount refunds what was put in above the price */
    if (Z.spotStar() && Z.spotlight() === h.sp) Z.S.stats.spotStarDay = Z.day();
    h.stars = (h.stars || 0) + 1; h.paid = (h.paid || 0) + c; h.starPaid = 0; Z.S.stats.stars = (Z.S.stats.stars || 0) + 1;
    Z.addXp(Math.ceil(c * Z.ECON.xpPerCoinSpent));
    Z.emit('upgraded', { hab: h }); Z.checkGoals(); return ok({ stars: h.stars });
  };
  Z.starLeft = h => Math.max(0, Z.upgradeCost(h) - (h.starPaid || 0));
  Z.chipIn = (hid, amt) => { /* c99 Loop #1 (c97/c91/c88): put coins toward the next star; the star lands when it is paid off */
    const s = Z.S, h = s.habs.find(q => q.id === hid); if (!h) return no('No habitat'); if (s.lvl < 19) return no('Opens at level 19');
    if ((h.stars || 0) >= Z.maxStars(h)) return no('This habitat has all its stars');
    const a = Math.floor(Math.min(amt, s.coins, Z.starLeft(h) - 1)); if (a <= 0) return no('Nothing to put in');
    s.coins -= a; s.stats.spent = (s.stats.spent || 0) + a; h.starPaid = (h.starPaid || 0) + a; h.paid = (h.paid || 0) + a; Z.addXp(Math.ceil(a * Z.ECON.xpPerCoinSpent)); s.stats.chipIns = (s.stats.chipIns || 0) + 1;
    Z.emit('chipin', { hab: h, coins: a }); return ok({ coins: a, left: Z.starLeft(h) }); };
  // c323 (council c320 Advocate #3): pieces that give no appeal and no XP go back for what they cost: rearranging forty hedges had cost 60k for nothing
  Z.forLooks = o => { const d = Z.DC[o.t]; return !!d && !d.gems && (!!d.garden || !!d.upTo && Z.decorN(o.t) > d.max); };
  Z.sellValue = (kind, o) => kind === 'decor' && Z.forLooks(o) ? (o.paid != null ? o.paid : Z.DC[o.t].cost) : Math.round((kind === 'hab' ? (o.paid != null ? o.paid : Z.habCost(o.sp) + Z.SP[o.sp].cost * (o.n - 1)) : o.paid != null ? o.paid : (kind === 'decor' ? Z.DC : Z.BD)[o.t].cost) * C.sellRefund); // what is paid back
  Z.sell = (kind, id) => {
    const s = Z.S, list = kind === 'hab' ? s.habs : kind === 'decor' ? s.decor : s.builds;
    const i = list.findIndex(o => o.id === id); if (i < 0) return no('Not found');
    const o = list[i];
    if (kind === 'build' && o.job) return no('Nursery is busy');
    // refund only what was actually paid (free nursery babies are worth nothing when sold)
    const v = Z.sellValue(kind, o); s.coins += v; list.splice(i, 1);
    const g = kind === 'decor' ? Math.floor((Z.DC[o.t].gems || 0) * C.sellRefund) : 0; s.gems += g; // gem decor refunds gems
    Z.emit('sold', { kind, coins: v, gems: g }); return ok({ coins: v, gems: g });
  };
  Z.move = (kind, id, x, y) => {
    const s = Z.S, list = kind === 'hab' ? s.habs : kind === 'decor' ? s.decor : s.builds;
    const o = list.find(q => q.id === id); if (!o) return no('Not found');
    const d = kind === 'hab' ? Z.SP[o.sp] : kind === 'decor' ? Z.DC[o.t] : Z.BD[o.t];
    if (!Z.canPlace(x, y, d.w, d.h, d.zone || 'land', o)) return no("Can't move there");
    o.x = x; o.y = y; Z.moveTick++; clearTrashUnder(x, y, d.w, d.h); Z.emit('moved', {}); return ok();
  };
  Z.plural = w => /(sheep|deer|fish)$/i.test(w) ? w : /wolf$/i.test(w) ? w.slice(0, -1) + 'ves' : /(sh|ch|x|s)$/i.test(w) ? w + 'es' : /[^aeiou]y$/i.test(w) ? w.slice(0, -1) + 'ies' : w + 's'; /* c116 QA #3: Wolves; irregulars first */ /* c113 Slop #1: Foxes, Bunnies, Sheep */
  Z.statueOpen = sp => Z.S.habs.some(h => h.sp === sp && (h.n || 0) >= 4 && (h.rare || 0) >= h.n); /* c151: the family is all rare colours */
  Z.starCapAt = L => { const S0 = Z.S; Z.S = { lvl: L }; try { return Z.SPECIES.filter(p => { const hy = p.hybrid && Z.HYBRIDS.find(x => x.r === p.id); return (hy ? Math.max(Z.SP[hy.a].lvl, Z.SP[hy.b].lvl) : p.lvl) <= L; }).reduce((n, p) => n + Z.maxStars({ sp: p.id }), 0); } finally { Z.S = S0; } }; /* c153 (c152 QA #1): most stars a zoo can hold at level L */
  for (const g of Z.GOALS) { const m = /^g48s(\d+)$/.exec(g.id); if (m) { let L = 18; while (L < 60 && Z.starCapAt(L) < +m[1]) L++; g.lvl = Math.max(g.lvl || 0, L); } }
  Z.holeFront = (x, y, w = 1, h = 1) => { const d = Z.isle && Z.waterhole && Z.waterhole(); if (!d) return false; for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) if (a >= d.x - 1 && b >= d.y - 1 && a < d.x + 5 && b < d.y + 5 && (a >= d.x + 3 || b >= d.y + 3)) return true; return false; }; // c291 (c290 Advocate #2)
  Z.trophySpot = sp => { const near = (x, y) => Z.S.decor.some(d => /^gs_/.test(d.t) && Math.abs(d.x - x) <= 1 && Math.abs(d.y - y) <= 1 || d.t === 'waterhole' && x >= d.x - 1 && y >= d.y - 1 && x < d.x + 5 && y < d.y + 5 && (x >= d.x + 3 || y >= d.y + 3)); /* c285 (c284 Advocate #3): nor before the waterhole */
    /* c304 (council c302 Advocate #3): beside its own pen: 25 of 28 stood beside a stranger's. The two side corners first, there it hides nothing; a tile further out, a tile further in; then behind the pen. Not in front of another pen while there is a choice */
    const own = Z.S.habs.filter(h => h.sp === sp), infr = (x, y, me) => Z.S.habs.some(h => { const p = Z.SP[h.sp]; return h !== me && x > h.x && y > h.y && x <= h.x + p.w && y <= h.y + p.h; }); for (const strict of [true, false]) for (const h of own) { const p = Z.SP[sp], a = h.x + p.w, b = h.y + p.h; for (const [x, y] of [[a, h.y], [h.x, b], [a, h.y - 1], [h.x - 1, b], [a, h.y + 1], [h.x + 1, b], [a - 1, h.y - 1], [h.x - 1, b - 1], [h.x, h.y - 1], [h.x - 1, h.y]]) if (Z.canPlace(x, y, 1, 1, 'land') && !near(x, y) && !(strict && infr(x, y, h))) return { x, y }; }
    if (own.length) { const h = own[own.length - 1], p = Z.SP[sp], c = { x: h.x + p.w / 2, y: h.y + p.h / 2 }, q = Z.findSpot(1, 1, 'land', c, (x, y) => near(x, y) || infr(x, y, null)) || Z.findSpot(1, 1, 'land', c, near); if (q) return q; } /* else as near to it as there is room */
    return Z.findSpot(1, 1, 'land', null, near) || Z.findSpot(1, 1, 'land'); }; // c237 (c236 Advocate #2): Trophies side by side were one gold heap
  Z.wildKind = (id, s = Z.S) => { const nw = s.stats.wildPlaced || 0, t = { small: 'mangrove', mid: 'turtlenest', big: 'palmgrove' }[id]; if (nw < 12) return t || ['mangrove', 'turtlenest', 'palmgrove'][nw % 3]; const L = s.decor.filter(d => Z.DC[d.t] && Z.DC[d.t].wild && (d.g || 0) < 3).sort((a, b) => (a.g || 0) - (b.g || 0) || a.id - b.id); return ((t && L.find(d => d.t === t)) || L[0] || { t: t || 'mangrove' }).t; /* c267 (c266 QA): once its own kind is grown up, a project names the piece it will grow */ }; // c264: what a project leaves or grows; the gem project takes the smallest piece
  Z.plinthLvl = p => Z.isle ? 17 + 2 * Z.PLINTHS.indexOf(p) : p.lvl; // c276: 19, 21 and 23 on the second island
  Z.plinthNext = o => { const d = Z.DC[o.t], p = d && d.gstat && Z.PLINTHS[(o.pl || 0) + 1]; return p && Z.S.lvl >= Z.plinthLvl(p) ? { ...p, cost: Math.max(10000, Math.round(zooIncome(Z.S) * p.k / 1000) * 1000) } : null; }; // c236
  Z.pond = (s = Z.S) => { const n = s.stats.pond; return s.isle && Number.isInteger(n) && n > 0 && n < Z.POND.length ? n : 0; };
  Z.pondNext = (s = Z.S) => { const p = s.isle && Z.waterhole(s) && Z.POND[Z.pond(s) + 1]; return p && s.lvl >= p.lvl ? p : null; };
  // c293: what the gifts have brought for the open look, and what is still to pay; the island's zoo keeps it, whichever zoo the gift comes from
  // c294 (council c293 Advocate #1): every gift counts, also before the level of the next look, and what is over goes on to the one after; a look that is paid grows by itself (ui.js), nothing is bought with gems at once any more
  Z.pondHave = (s = Z.S) => { const n = s.stats.pondHave; return Number.isInteger(n) && n > 0 ? n : 0; };
  Z.pondReady = (s = Z.S) => { const p = Z.pondNext(s); return !!p && Z.pondHave(s) >= p.gems; };
  // the look the gifts are filling now: a paid one that may grow, else the first that is not paid; null when all are there or paid
  Z.pondAim = w => { if (!w || !w.isle || !Z.waterhole(w)) return null; let i = Z.pond(w) + 1, have = Z.pondHave(w); if (!Z.POND[i]) return null; if (Z.pondReady(w)) return { i, p: Z.POND[i], have: Z.POND[i].gems, ready: true }; while (Z.POND[i] && have >= Z.POND[i].gems) have -= Z.POND[i++].gems; return Z.POND[i] ? { i, p: Z.POND[i], have, lock: w.lvl < Z.POND[i].lvl ? Z.POND[i].lvl : 0 } : null; };
  Z.pondZoo = () => { const r = Z.root(); return Z.isle ? Z.S : r && r.isle2 || null; };
  Z.growPond = () => { const s = Z.S, p = Z.pondNext(s); if (!p) return no('Locked'); if (!Z.pondReady(s)) return no('Give more Wild gifts'); s.stats.pondHave = Z.pondHave(s) - p.gems; s.stats.pond = Z.pond(s) + 1; Z.ver++; Z.emit('pond', { n: s.stats.pond, name: p.name }); Z.save(); return ok({ n: s.stats.pond, name: p.name }); }; // c290
  Z.raisePlinth = id => { const o = Z.S.decor.find(q => q.id === id), p = o && Z.plinthNext(o); if (!p) return no('Locked'); const e = pay(p.cost); if (e) return no(e); o.pl = (o.pl || 0) + 1; o.paid = (o.paid || 0) + p.cost; Z.ver++; Z.checkGoals(); Z.save(); return ok({ o, name: p.name }); };
  Z.zooIncome = s => zooIncome(s || Z.S); /* c151: one full collect round (tools measure late coins in rounds) */
  Z.decorCost = d => d.hole ? d.cost /* c279: the waterhole comes early */ : d.big ? Math.max(10000, Math.round(zooIncome(Z.S) * .3 / 1000) * 1000) /* c266 */ : d.gstat ? Math.max(10000, Math.round(zooIncome(Z.S) * .25 / 1000) * 1000) : d.id === 'sweeper' ? Math.max(d.cost, Math.round(zooIncome(Z.S) * .25 / 1000) * 1000) /* c161 (c159 Econ #1): a cart costs a quarter round late */ : d.cost; /* c151: a gold statue costs a quarter of a collect round (a full round was never in hand: stars take it first) */
  Z.buyDecor = (t, x, y) => { { const dd = Z.DC[t]; if (dd && Z.decorFull(dd)) return no('You have ' + Z.decorMax(dd) + ' ' + Z.plural(dd.name)); }
    const d = Z.DC[t]; if (!d) return no('Unknown'); if (!Z.DECOR.includes(d)) return no('Locked'); /* c276 */
    if (d.lvl > Z.S.lvl && !(d.gstat && Z.statueOpen(d.gstat))) return no('Locked');
    if (!Z.canPlace(x, y, d.w, d.h, 'land')) return no("Can't build there");
    const cost = Z.decorCost(d), e = pay(cost, d.gems); if (e) return no(e);
    const xp = d.upTo && !Z.decorWorth(d) ? 0 : d.xp /* c318 */, o = { id: Z.S.nextId++, t, x, y }; if (d.gstat || cost !== d.cost) o.paid = cost; Z.S.decor.push(o); clearTrashUnder(x, y, d.w, d.h);
    Z.S.stats.decorPlaced = (Z.S.stats.decorPlaced || 0) + 1; Z.addXp(xp); Z.emit('decor', { o }); Z.checkGoals(); return ok({ o }); // count first, so the 3rd placement completes the job at once
  };
  Z.bdOwned = t => Z.S.builds.filter(b => b.t === t).length;
  Z.bdMax = d => (d.max || 1) + (d.more || []).filter(([l]) => Z.S.lvl >= l && !(Z.isle && l > 23) /* c279 (c278 Loop #2): four are enough for fifteen animals */).length; // c42: extra nests unlock with level
  Z.bdCost = d => { const k = Z.bdOwned(d.id); if (d.id === 'nursery' && k === 1 && d.more && d.more[0]) { const s = Z.S; if (!(s.stats.nest2 > 0)) { if (s.lvl < d.more[0][0]) return d.more[0][1]; s.stats.nest2 = Math.min(d.more[0][1], Math.max(200000, Math.round(4 * zooIncome(s) / 1e4) * 1e4)); } return s.stats.nest2; } /* c228 (c227 Econ #1): fixed once, at 4 rounds, when it unlocks; the live price ran away from anyone saving for it */ /* c227 (c224 Econ #3): 2.5 rounds, at most 1.5M; the flat price was 10–12 rounds when it unlocked, the later nests cost 1–3 */ return !k ? d.cost : d.more && d.more[k - 1] ? d.more[k - 1][1] : 0; }; // 0 = no more to buy
  Z.bdNext = d => { const k = Z.bdOwned(d.id); return d.more && d.more[k - 1] && k >= Z.bdMax(d) && !(Z.isle && d.more[k - 1][0] > 23) /* c285 (c284 Slop #2): it was never for sale there */ ? d.more[k - 1][0] : 0; }; // level of the next locked extra, if any
  Z.buyBuilding = (t, x, y) => {
    const d = Z.BD[t]; if (!d) return no('Unknown');
    if (d.lvl > Z.S.lvl) return no('Locked');
    if (Z.bdOwned(t) >= Z.bdMax(d)) return no(Z.bdNext(d) ? 'Another opens at level ' + Z.bdNext(d) : 'You already have one');
    if (!Z.canPlace(x, y, d.w, d.h, 'land')) return no("Can't build there");
    const cost = Z.bdCost(d), e = pay(cost); if (e) return no(e);
    const o = { id: Z.S.nextId++, t, x, y, job: null, paid: cost }; Z.S.builds.push(o); clearTrashUnder(x, y, d.w, d.h);
    Z.addXp(d.xp); Z.emit('building', { o }); Z.checkGoals(); return ok({ o });
  };

  /* ---------- expansion ---------- */
  const adj = (s, k) => { const [cx, cy] = k.split(',').map(Number); return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => s.chunks.includes((cx + a) + ',' + (cy + b))); };
  Z.landDone = (s = Z.S) => { if (s.stats.landDone) return true; const d = s.lvl >= 24 && Z.SPECIES.every(p => p.hybrid || p.lvl > s.lvl || Z.count(s, p.id)) && !!Z.findSpot(4, 4, 'land'); if (d) s.stats.landDone = 1; return d; }; /* c76 QA #1: once done it stays done (decor filling the last 4×4 brought the plots back) */ // c74 Econ #1: every species owned and room to spare: no more plots to buy
  Z.nextChunk = () => { const s = Z.S; if (Z.isle && s.chunks.length === C.startChunks.length && !s.chunks.includes('1,0')) return '1,0'; /* c329 (council c326 Art #3): the opening parade of the island walks round its first plot, and on the one that came first (0,1) an animal was behind acacias for 23% of the lap; on this one never */ if (Z.isle && s.chunks.length >= 20) { /* c279 (c278 Advocate #2): it went on selling land for which there was no use */ const k = Z.ver + '|' + s.chunks.length; if (!Z._ncv || Z._ncv.k !== k || Z._ncv.s !== s) Z._ncv = { k, s, room: !!Z.findSpot(4, 4, 'land') }; if (Z._ncv.room) return null; } /* c134 Econ #2: the next plot stays on offer after landDone (late price path, no income bonus) */ return Z.LAND_ORDER.find(k => !s.chunks.includes(k) && adj(s, k)) || null; }; // the island's next plot
  Z.landLeft = () => Z.S.land ? Math.max(0, Z.S.land.end - Z.now()) : 0;
  Z.chunkBuyable = key => !Z.S.land && key === Z.nextChunk();
  // c313 (council c311 Econ #1): who comes once a day got one plot a visit, and 14 of 29 visits ended with an animal one could pay for and no place for it. After fourteen hours the builders are rested: the first plot takes a minute, the next one its time
  Z.rested = (s = Z.S) => !!s && !Z.isle && !s.isle && Z.slow(s) /* who comes once or twice a day; for the others it cost a quarter of a level by day 28 */ && (s.stats.playDays || 1) > 1 && s.stats.landAt > 0 && Z.now() - s.stats.landAt > 14 * 36e5;
  Z.buyChunk = key => { // start building the next plot (key optional: it is always the next one)
    const s = Z.S; if (s.land) return no('Your builders are busy: one plot at a time');
    const k = Z.nextChunk(); if (!k || (key && key !== k)) return no('No more land to add');
    const info = Z.chunkInfo(), e = pay(info.cost); if (e) return no(e);
    s.stats.landAt = Z.now(); s.land = { key: k, end: Z.now() + info.time * 1000, dur: info.time * 1000 }; Z.addXp(Math.ceil(info.cost * Z.ECON.xpPerCoinSpent));
    Z.emit('landstart', { key: k, time: info.time }); Z.checkGoals(); /* c128 FTUE #2: 'Expand your island' is done when the builders start */ Z.landTick(); return ok({ key: k });
  };
  Z.landTick = () => { const s = Z.S; if (!s.land || Z.now() < s.land.end) return;
    const k = s.land.key; s.land = null; if (!s.chunks.includes(k)) s.chunks.push(k);
    Z.emit('expand', { key: k, ocean: false }); Z.checkGoals(); };
  Z.rushLand = () => { const s = Z.S; if (!s.land) return no('Nothing is being built'); if (!Z.landLeft()) { Z.landTick(); return no('Already built'); } const g = Z.rushCost(Z.landLeft());
    if (s.gems < g) return no('Need ' + g + ' gems'); s.gems -= g; s.land.end = Z.now(); Z.landTick(); return ok(); };

  /* ---------- breeding ---------- */
  Z.ownedSpecies = () => [...new Set(Z.S.habs.map(h => h.sp))];
  Z.breedResult = (a, b) => {
    if (a === b) return a;
    const hy = Z.HYBRIDS.find(q => (q.a === a && q.b === b) || (q.a === b && q.b === a));
    return hy ? hy.r : null;
  };
  Z.breedCost = r => Math.round(Z.SP[r].cost * (Z.SP[r].herd || 1) * 0.25);
  Z.breedTime = r => Math.round((Z.SP[r].hybrid ? 1 : 0) ? Math.max(120, (Z.SP[r].cyc0 || Z.SP[r].cyc) * 0.6) * 2 : Math.min(10200, Math.max(120, (Z.SP[r].cyc0 || Z.SP[r].cyc) * 0.6))); /* c134 Loop #2: a non-hybrid breed never spans two 3h check-ins (cap 2h50m) */
  Z.canBreed = (a, b) => {
    if (!a || !b) return 'Pick two parents';
    const r = Z.breedResult(a, b); if (!r) return 'These two cannot have a baby together';
    if (a === b && Z.count(Z.S, a) < 2) return 'Needs a second ' + Z.SP[a].name; // owner c37: a pair breeds, like the genre classic
    if (Z.count(Z.S, a) < 1 || Z.count(Z.S, b) < 1) return 'You need both parents in your zoo';
    if (Z.SP[r].zone !== Z.SP[a].zone && Z.SP[r].zone !== Z.SP[b].zone) return 'Wrong zone';
    if (a !== b && Z.SP[r].lvl > Z.S.lvl) return 'Opens at level ' + Z.SP[r].lvl; /* c90: late crossbreeds wait for their level */
    if (a !== b && Z.noRoom(r)) return 'You already have a ' + Z.SP[r].name;
    if (a !== b && (Z.S.inv[r] || 0) > 0) return 'Your ' + Z.SP[r].name + ' is in the Shop';
    return null;
  };
  Z.startBreed = (bid, a, b) => {
    const n = Z.S.builds.find(q => q.id === bid && q.t === 'nursery'); if (!n) return no('No nursery');
    if (n.job) return no('Nursery is busy');
    const err = Z.canBreed(a, b); if (err) return no(err);
    const r = Z.breedResult(a, b), e = pay(Z.breedCost(r)); if (e) return no(e);
    n.job = { a, b, r, start: Z.now(), dur: Z.breedTime(r) * 1000, sure: (Z.S.stats.lastRareAt || 0) && Z.now() - Z.S.stats.lastRareAt > Z.rareWait() ? Z.S.stats.lastRareAt : 0 /* c225 (c224 QA): 'next baby' was promised at the start; it holds until another rare arrives */ }; if (a === b && Z.RARE[a]) { if (!(Z.S.rares || []).includes(a)) Z.S.stats.rareTries = (Z.S.stats.rareTries || 0) + 1; (Z.S.stats.rareTryBy || (Z.S.stats.rareTryBy = {}))[a] = (Z.S.stats.rareTryBy[a] || 0) + 1; Z.checkGoals(); } /* c139: a found rare's re-roll counts for the family job too */ /* c55 QA #1: the job pays at once */
    const forFam = !!Z.famBegin && Z.famBegin(a, b); /* c320 */ if (Z.herdBegin) Z.herdBegin(a, b); /* c315 */ if (Z.parBegin && !forFam /* c322: one baby, one place */) Z.parBegin(a, b); Z.emit('breed', { n }); return ok({ r });
  };
  Z.breedLeft = n => n.job ? Math.max(0, n.job.dur - (Z.now() - n.job.start)) : 0;
  Z.rushCost = ms => Math.max(1, Math.ceil(ms / 1000 / C.rushSecPerGem));
  Z.rushBreed = bid => {
    const n = Z.S.builds.find(q => q.id === bid); if (!n || !n.job) return no('Nothing to rush');
    if (!Z.breedLeft(n)) return no('Already done');
    const e = pay(0, Z.rushCost(Z.breedLeft(n))); if (e) return no(e);
    n.job.start -= n.job.dur; return ok();
  };
  Z.claimBaby = bid => {
    const n = Z.S.builds.find(q => q.id === bid); if (!n || !n.job) return no('Nothing here');
    if (Z.breedLeft(n) > 0) return no('Not ready yet');
    const r = n.job.r, same = n.job.a === n.job.b, more = longNest(n.job), jw = +n.job.sure || 0, told = +n.job.said > 0 && n.job.saidFor === Z.S.stats.lastRareAt && Z.now() >= n.job.said; /* c250: a time the player was shown is kept, even when a busier day makes the wait longer (c249 kept it for every nest, and that moved the rares of every game) */ n.last = { a: n.job.a, b: n.job.b }; /* c215: the nest plan starts from it */ n.job = null; Z.S.stats.bred++; { const by = Z.S.stats.bornBy = Object(Z.S.stats.bornBy); by[r] = (+by[r] || 0) + 1; } if (!Z.S.album.includes(r)) Z.S.album.push(r);
    const pity = Z.S.pity || (Z.S.pity = {}), roll = same && Z.RARE[r] && Z.rand() < Z.rareChance;
    if (same && Z.RARE[r] && !(Z.S.rares || []).length) Z.S.stats.firstHunt = (Z.S.stats.firstHunt || 0) + 1; const rare = !!(same && Z.RARE[r] && (roll || (pity[r] || 0) >= Z.pityFor(r) - 1 - more || (!(Z.S.rares || []).length && Z.S.stats.firstHunt >= 3) || (!(Z.S.rares || []).includes(r) && ((jw && jw === Z.S.stats.lastRareAt) || told || Z.now() - Math.min(Z.now(), Z.S.stats.lastRareAt || Z.now()) > Z.rareWait())))); /* c70 QA #2: only for a missing rare; a clock set back can't stall it */ /* c67 Loop #1: 24h without a rare guarantees the next */ /* c65 Advocate #1: the 3rd same-kind baby of any species is the first rare */ // a same-species pair can make a rare colour; the 12th try without one always does
    if (rare) Z.S.stats.lastRareAt = Z.now(); if (same && Z.RARE[r]) pity[r] = rare ? 0 : (pity[r] || 0) + (Z.S.lvl >= 18 && r === Z.spotlight() ? 2 : 1) + more;
    const card = (Z.S.jobs || []).some(j => j && j.k === 'home' && j.sp === r), to = () => { if (!card && Z.herdJoin && Z.herdJoin(r, rare)) return 'herd'; /* c314: it stays on Amber Island */ if (!card && Z.famJoin && Z.famJoin(r, rare)) return 'family'; /* c320 */ if (!card && Z.parJoin && Z.parJoin(r, rare)) return 'parade'; /* c316 */ if (Z.sails && Z.sails(r) && Z.ferry(r, rare)) { if (!card) Z.S.stats.sailDay = Z.zooDay(); return 'boat'; } /* c287: the first of its kind sails to the other zoo; c288: one a day without a card */ return card && Z.social && Z.social.adopt ? Z.social.adopt(r, rare) : null; }; /* c273 */
    const first = rare && !(Z.S.rares || []).includes(r); if (rare) { Z.S.rares = Z.S.rares || []; if (first) Z.S.rares.push(r); }
    const room = Z.S.habs.find(h => h.sp === r && h.n < Z.habCap(h));
    if (rare && !room && Z.S.habs.some(h => h.sp === r) && Z.S.habs.filter(h => h.sp === r).every(h => (h.rare || 0) >= h.n)) { // already rare: this one goes to a partner zoo for its full price
      const c = Math.round(Z.releaseValue(r) * 1.5); Z.S.coins += c; Z.emit('released', { sp: r, coins: c, bred: true, rare: true, to: to() }); /* a rare pays more than a common one */ Z.addXp(Z.SP[r].xp); Z.checkGoals(); return ok({ r });
    }
    if (rare && !room) { // pens full: the rare moves in and one common adult goes to storage
      const tgt = Z.S.habs.filter(h => h.sp === r && h.n > (h.rare || 0)).sort((a, b) => (b.n - (b.rare || 0)) - (a.n - (a.rare || 0)))[0];
      if (tgt) { tgt.rare = (tgt.rare || 0) + 1; tgt.kids = (tgt.kids || []).concat(Z.now()).slice(-tgt.n); tgt.kr = 1;
        let rel = 0; if (Z.noRoom(r)) { rel = Z.releaseValue(r); Z.S.coins += rel; } else Z.S.inv[r] = (Z.S.inv[r] || 0) + 1; // the common one goes to storage, or is released
        Z.emit('baby', { sp: r, placed: true, rare, first, swapped: rel ? 'released' : true, coins: rel, hab: tgt }); /* c119 QA #3: the pen hops when a rare moves in */ Z.addXp(Z.SP[r].xp * (Z.ECON.babyXp || 3)); Z.checkGoals(); return ok({ r }); }
    }
    if (room) { room.n++; room.kids = (room.kids || []).concat(Z.now()); room.kr = rare || room.kr === 1 && room.kids.length > 1 ? 1 : 0; if (rare) room.rare = (room.rare || 0) + 1; Z.emit('baby', { sp: r, placed: true, rare, first, hab: room }); }
    else if (!rare && Z.noRoom(r)) { const c = Z.releaseValue(r); Z.S.coins += c; Z.emit('released', { sp: r, coins: c, bred: true, to: to() }); Z.addXp(Math.ceil(Z.breedCost(r) * Z.ECON.xpPerCoinSpent)); Z.checkGoals(); return ok({ r }); } // released: XP for the coins it cost, not a baby's XP (c26 QA: was a 20× XP pump)
    else { Z.S.inv[r] = (Z.S.inv[r] || 0) + 1; if (rare) { Z.S.invRare = Z.S.invRare || {}; Z.S.invRare[r] = (Z.S.invRare[r] || 0) + 1; } Z.emit('baby', { sp: r, placed: false, rare, first }); }
    Z.addXp(Z.SP[r].xp * (Z.ECON.babyXp || 3)); Z.checkGoals(); return ok({ r });
  };
  /* c215 (c209 Advocate #1): a zoo with 2+ nests does the whole nest round in two taps */
  Z.manyNests = () => { const n = Z.S.builds.filter(b => b.t === 'nursery').length; return n >= 2 || n === 1 && (Z.S.stats.bred || 0) >= 3; }; /* c321 (council c320 FTUE #1): from the fourth baby on "Collect all" fetches it too; on 28 of 28 visits of the first days it had been left in the nest */
  Z.readyNests = () => Z.S.builds.filter(b => b.t === 'nursery' && b.job && Z.breedLeft(b) === 0);
  Z.nestPlan = purse => { /* purse: what it would begin with that many coins (c324) */ // c216 (c215 Econ/Loop/Advocate #1, QA #3): what each idle nest should breed next. Repeating the last pair blindly halved a player's rares by day 14
    const s = Z.S, out = []; let left = purse == null ? s.coins : purse, herdNest = false, famNest = false; if (!Z.manyNests() || Z.isle && s.builds.filter(b => b.t === 'nursery').length < 2 /* c321: with one Nursery the island's few coins went into babies, it came .8 of a level late in the first week */) return out;
    const R0 = s.rares || [], pity = s.pity || {}, nests = s.builds.filter(b => b.t === 'nursery'), taken = new Set(nests.filter(n => n.job).map(n => n.job.r)), pen = r => s.habs.find(h => h.sp === r);
    /* c322 (council c320 Econ #1): with every family golden the card, the family of a wild plot and the parade all began on the first visit of the day, on the others no nest had work. Who comes three times a day and more gets one of the three at a time */ const share = !Z.slow(s) && (!Z.isle || !!Z.famReady && Z.famReady(s)) /* on the island from the last calf on */; if (share && nests.some(n => n.job && n.job.a === n.job.b && (h => !!h && h.n >= Z.habCap(h) && (h.rare || 0) >= h.n)(pen(n.job.a)))) herdNest = true;
    const room = r => { const h = pen(r); return !!h && h.n < Z.habCap(h); }, miss = r => !!Z.RARE[r] && !R0.includes(r), family = r => { const h = pen(r); return !!Z.RARE[r] && !!h && (h.rare || 0) < h.n; }, sure = r => Z.pityFor(r) - (pity[r] || 0), earn = r => Z.SP[r].inc / Z.SP[r].cyc;
    const can = (a, b) => { const r = Z.breedResult(a, b); return !!r && !taken.has(r) && Z.breedCost(r) <= left && !Z.canBreed(a, b) && (a === b || (room(r) && !((s.inv[r] || 0) > 0))); }; /* never the same baby in two nests; a crossbreed only with room for it */
    const own = Z.ownedSpecies(), best = (f, cmp) => own.filter(r => f(r) && can(r, r)).sort(cmp)[0], jb = (s.jobs || []).find(j => (j.k === 'rarebreed' || j.k === 'home' /* c270 (c269 Advocate #3) */) && j.sp);
    const gf = Z.activeGoals().filter(g => /^f_/.test(g.id)).map(g => g.id.slice(2)); /* c245 (c242 Loop #1): 'Snow Leopard family 4' stood at 3 of 4 for 27 visits while the button bred others */
    // c308 (council c305 Econ #1): from the 4th nest on one of them always works on the family that lacks the fewest; they had spread their tries over all pens: 1 golden family on day 21, 2 on day 24, 40 on day 42
    const lack = r => pen(r).n - (pen(r).rare || 0), gold = r => { const h = pen(r); return !!h && h.n >= Z.habCap(h) && !miss(r) && family(r); }, near = (x, y) => lack(x) - lack(y) || (Z.parLeft ? Z.parLeft(x) - Z.parLeft(y) : 0) /* c318 (council c317 Econ #2): the set of a parade that lacks the fewest */ || sure(x) - sure(y);
    for (const n of nests) { if (n.job) continue; const l = n.last; let p = null, r;
      if (jb && can(jb.sp, jb.sp) && !(share && jb.k === 'home' && herdNest)) { p = [jb.sp, jb.sp]; if (share && jb.k === 'home') herdNest = true; } /* the animal the goal card names */
      else if (r = gf.find(q => room(q) && pen(q).n >= 3 && can(q, q))) p = [r, r];
      else if (nests.length >= 4 && !herdNest && Z.parSet && (r = Z.parSet(can))) { p = [r, r]; herdNest = true; } /* c318: a set whose animals are all golden is bred for before the last family of the zoo is */
      else if (!Z.isle && !share && !famNest && Z.famNext && (r = Z.famNext(can))) { p = [r, r]; famNest = true; } /* c322: who comes once or twice a day gets card, parade and family with one tap */
      else if (nests.length >= 4 && ![...taken].some(gold) && (r = best(gold, near))) p = [r, r];
      else if (l && can(l.a, l.b) && (l.a !== l.b || room(l.a) || miss(l.a))) p = [l.a, l.b]; /* the last pair while it still has something to give */
      else { const hy = Z.HYBRIDS.find(h => s.album.includes(h.r) && Z.count(s, h.r) < 2 && can(h.a, h.b)); /* a second of a crossbreed you already found (new ones stay yours to discover) */
        if (hy) p = [hy.a, hy.b]; else if ((r = best(room, (x, y) => miss(y) - miss(x) || earn(y) - earn(x)) /* a pen with room, missing rares first */ || best(miss, (x, y) => sure(x) - sure(y) || Z.SP[y].lvl - Z.SP[x].lvl) || best(family, near))) p = [r, r]; else if (!herdNest && Z.herdNext && (r = Z.herdNext(can) || Z.famNext && Z.famNext(can) /* c320: for the wild land of the island */ || Z.parNext && Z.parNext(can) /* c316: in the main zoo for the next parade */)) { p = [r, r]; herdNest = true; } /* c314 (council c311 Advocate #1): every family is golden */ }
      if (!p) continue; r = Z.breedResult(p[0], p[1]); const c = Z.breedCost(r); taken.add(r); left -= c; out.push({ id: n.id, a: p[0], b: p[1], r, cost: c }); }
    return out; };
  // c245 (c242 Advocate #2): the stars the Shop offers when there is no animal to buy, the four that pay back soonest. c246 (c245 Econ #1): not while an animal in either tab, a second one in a pen or a Nursery is still to be had (a player who followed the cards earned 30% less by day 14); the star on the goal card comes first, and while it cannot be paid the others wait
  // c328: the steps of a pen's fence are a rule now, the star card of the island asks for them (they stood in render.js since c326)
  const FSTEPS = [[3, 4, 5], [6, 8, 10], [6, 9, 12]], fsteps = sp => { const p = Z.SP[sp]; return FSTEPS[!p || p.isle || p.lvl > 9 ? 2 : p.lvl > 3 ? 1 : 0]; }; Z.fenceTier = (n, sp) => { const S = fsteps(sp); return n >= S[2] ? 3 : n >= S[1] ? 2 : n >= S[0] ? 1 : 0; };
  Z.toFence = h => { const n = h.stars || 0, m = Z.maxStars(h), t = fsteps(h.sp).find(k => k > n && k <= m); return t ? t - n : 99; }; // stars to its next fence
  Z.starCards = (s, z, no = c => c > s.coins) => { if (s.lvl < 10 || Z.SPECIES.some(p => !p.hybrid && p.lvl <= s.lvl && Z.pensOf(s, p.id) < Z.MAX_PENS) || s.habs.some(h => !Z.SP[h.sp].hybrid && h.n < Z.BUY_MAX) || Z.BUILDINGS.some(q => q.lvl <= s.lvl && Z.bdOwned(q.id) < Z.bdMax(q) && Z.bdCost(q) > 0)) return [];
    const j = (s.jobs || []).find(j => j.k === 'star' && j.sp), gh = j && s.habs.find(h => h.sp === j.sp && (h.stars || 0) < Z.maxStars(h)), hold = !!gh && no(Z.starLeft(gh));
    return s.habs.filter(h => (!z || Z.SP[h.sp].zone === z) && (h.stars || 0) < Z.maxStars(h)).map(h => { const p = Z.SP[h.sp], c = Z.starLeft(h), g = Z.starGain(h, s); return { h, p, c, g, pay: c / Z.starDaily(h, s), no: no(c), goal: h === gh, wait: hold && h !== gh }; }).sort((a, b) => b.goal - a.goal || a.no - b.no || (Z.isle && Z.goldStar(a.h) && Z.goldStar(b.h) ? Z.toFence(a.h) - Z.toFence(b.h) : 0) || a.pay - b.pay).filter((q, i, L) => !Z.goldStar(q.h) || L.findIndex(z => Z.goldStar(z.h)) === i) /* c279 (c278 Slop #1): four cards said the same */.slice(0, 4); };
  Z.breedAll = () => { const L = Z.nestPlan().filter(q => Z.startBreed(q.id, q.a, q.b).ok); return L.length ? ok({ n: L.length, cost: L.reduce((t, q) => t + q.cost, 0), list: L }) : no('Nothing to breed'); };
  Z.rushHab = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if (Z.habReady(h)) return no('Already ready');
    const e = pay(0, Z.rushCost(Z.habLeft(h))); if (e) return no(e);
    h.last = Z.now() - Z.SP[h.sp].cyc * 1000 /* c306 (council c305 Econ #3): one round, no more; two gems just before the end had paid up to 1.9 */; return ok();
  };

  /* ---------- litter ---------- */
  function clearTrashUnder(x, y, w, h) {
    Z.S.trash = Z.S.trash.filter(t => !(t.x >= x && t.y >= y && t.x < x + w && t.y < y + h));
  }
  Z.spawnTrash = () => { if (!(Z._bronze && !Z.isle && Z.S.lvl < 10) /* c294 (council c293 FTUE #1): no new litter while the card says 'Reach Bronze II' */) spawnTrash0(); else countVisit(); Z.sweep(); }; /* c157: the carts sweep after new litter lands, so what they catch up on counts */
  const countVisit = () => { /* c297 (council c296 QA #3): also while no litter falls; with the card 'Reach Bronze II' open six visits counted as none */ const s = Z.S, now = Z.now();
    { const st = s.stats, d = Z.zooDay(now); if (st.playDays == null) { const old = (st.spent || 0) > 0 && now - (s.created || now) > 864e5; st.playDays = old ? Math.max(1, Math.ceil((now - (s.created || now)) / 864e5)) : 1; st.returns = old ? st.playDays * 6 : 0; st.today = 0; st.seen = now; st.lastPlayDay = d; } if (st.lastPlayDay !== d) { if (st.lastPlayDay != null) { st.playDays++; st.last3 = [...(Array.isArray(st.last3) ? st.last3 : []), st.today || 0].slice(-3); } st.lastPlayDay = d; st.today = 0; } if (now - (st.seen || 0) > 45 * 60e3 && (st.today || 0) < 6) { st.returns = (st.returns || 0) + 1; st.today = (st.today || 0) + 1; /* c185 (c184 QA #1): a check-in after a 45-minute gap, at most 6 a zoo day (the > 2 h rule made 1 h 55 and 2 h 05 spacing a week apart) */ if (Z.socialDay && !Z.isle) Z.socialDay(s, s.gradePts || 0); /* c181: a new block's base is set as you arrive */ } if (!(Math.abs(now - (st.seen || 0)) < 60e3)) st.seen = now; } /* c169 (c168 QA #1): seen moves once a minute, so an idle tab's saves stay the same and don't wake the other tab */ /* c166 (c165 QA #2 / Econ #2): a new zoo starts at 0 check-ins */ /* c163 (c162 Advocate #1 / Econ #1): days you played and check-ins (≥2 h apart), for the neighbours' pace */
  };
  const spawnTrash0 = () => {
    const s = Z.S, now = Z.now();
    countVisit();
    const tut = !s.goals.includes('g5'), nh = s.habs.length, first = !tut && s.lvl <= 4 && (s.stats.playDays || 1) <= 1 /* c272 (c269 FTUE #2): six waits of 76 to 139 s with nothing to tap; one piece at a time */, every = (first ? 40 : tut ? C.trashEverySec : Math.max(240, C.trashEveryLate - 20 * nh)) * 1000, max = first ? 1 : tut ? C.trashMax : Math.max(1, Math.min(10, C.trashMaxLate + Math.floor(nh / 3)) - 2 * s.decor.filter(d => d.t === 'sweeper').length); /* c161 (c159 Econ #1): bins only block their area */ // c156 (owner): guests litter all game, more as the zoo grows (every 15 min → 4 min, up to 10 pieces); c157 (c156 Econ #2): bins (−1 per 2) and carts (−2 each) lower the cap
    let n = Math.floor((now - s.lastTrash) / every);
    if (n <= 0) return;
    s.lastTrash += n * every;
    if (tut && s.trash.length) return; // while the litter goal teaches: one piece at most (the HUD adds one on screen if it is out of view)
    if (tut) n = 1; else n = Math.min(n, 3); /* c157 (c156 council): at most 3 new pieces while the zoo was closed, so a return is not a downgrade */
    n = Math.min(n, max - s.trash.length);
    const RR = Z.R, lm = n > 0 && RR && RR.lawnMap ? RR.lawnMap() : null, onProp = (x, y) => !!(lm && RR.lawnProp(x, y)), grove = (x, y) => !!(lm && RR.lawnTall(x, y)); /* c195: the lawn map of this zoo, fresh */
    for (let k = 0; k < n; k++) {
      for (let tries = 0; tries < 40; tries++) {
        const x = Math.floor(Z.rand() * C.oceanX), y = Math.floor(Z.rand() * C.mapH);
        let x0 = x, y0 = y; if (!tut && s.habs.length) { const h = s.habs[Math.floor(Z.rand() * s.habs.length)], p = Z.SP[h.sp], side = Z.rand() < .5; x0 = side ? h.x + p.w + Math.floor(Z.rand() * 2) : h.x + Math.floor(Z.rand() * p.w); y0 = side ? h.y + Math.floor(Z.rand() * p.h) : h.y + p.h + Math.floor(Z.rand() * 2); } /* c156: where the guests are, along a pen's front sides (never behind a tank) */
        if (!tut && s.decor.some(d => d.t === 'bin' && Math.abs(d.x - x0) <= 2 && Math.abs(d.y - y0) <= 2)) continue; /* a bin keeps its corner clean (c157: no fallback to open lawn) */
        if (!tut && !Z.onPath(x0, y0)) continue; /* c157 (c156 Art/Style): only on the paths (a free tile next to a pen or building), never on a baked lawn bush or tree */
        const behind = (x, y) => onProp(x, y) || grove(x + 1, y) || grove(x, y + 1) || grove(x + 1, y + 1), fits = (x, y) => x < C.oceanX && y < C.mapH && Z.unlocked(x, y) && !s.trash.some(t => t.x === x && t.y === y) && !Z.objectAt(x, y) && [[1, 0], [0, 1], [1, 1]].every(([a, b]) => Z.unlocked(x + a, y + b) && !Z.objectAt(x + a, y + b)) && (tut ? [-1, 0, 1].every(a => [-1, 0, 1].every(b => !Z.objectAt(x + a, y + b))) : Z.onPath(x, y)) && !behind(x, y); /* c199: in the tutorial a stepped spot also passes the tutorial's own 3×3 test, so it is taken on the same try */
        if (behind(x0, y0)) { let best = null; for (let r = 1; r <= 3 && !best; r++) for (let dy = -r; dy <= r && !best; dy++) for (let dx = -r; dx <= r && !best; dx++) if (Math.max(Math.abs(dx), Math.abs(dy)) === r && fits(x0 + dx, y0 + dy)) best = [x0 + dx, y0 + dy]; if (!best) continue; [x0, y0] = best; } /* c195 (c191 Art #1 / Style #1): never behind a baked lawn bush or tree (the piece and its ring were drawn over it): step to the nearest open tile, without a new random draw */
        if (!tut && x0 < C.oceanX && y0 < C.mapH && Z.unlocked(x0, y0) && !s.trash.some(t => t.x === x0 && t.y === y0) && !Z.objectAt(x0, y0) && [[1, 0], [0, 1], [1, 1]].every(([a, b]) => Z.unlocked(x0 + a, y0 + b) && !Z.objectAt(x0 + a, y0 + b))) { /* open in front too, so no fence or coin bubble hides it */ s.trash.push({ id: s.nextId++, x: x0, y: y0, k: Math.floor(Z.rand() * 3) }); break; }
        if (!tut) continue;
        if (Z.unlocked(x0, y0) && !s.trash.some(t => t.x === x0 && t.y === y0) && [-1, 0, 1].every(a => [-1, 0, 1].every(b => !Z.objectAt(x0 + a, y0 + b)))) { // open grass: not behind a tank rim or under a coin bubble; c199 (c197 QA #1): the stepped spot (x0, y0), not the raw draw
          s.trash.push({ id: s.nextId++, x: x0, y: y0, k: Math.floor(Z.rand() * 3) }); break;
        }
      }
    }
  };
  Z.onPath = (x, y) => { if (!Z.unlocked(x, y) || Z.isWater(x)) return false; const o = Z.objectAt(x, y); if (o && !(o.k === 'decor' && /^(flowers|bench|lamp)$/.test(o.o.t))) return false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = (dx || dy) && Z.objectAt(x + dx, y + dy); if (q && (q.k === 'hab' || q.k === 'build')) return true; } return false; }; /* the same rule the renderer paves by (render.js paved), from the state, not the last drawn frame */
  Z.sweep = () => { /* c156 (owner): each Sweeper Cart picks up litter within 4 tiles, one piece per 2 minutes; c157: it catches up on time away (up to 5) */ const s = Z.S, now = Z.now();
    for (const d of s.decor) { if (d.t !== 'sweeper') continue; if (!d.sw) { d.sw = now; continue; } let k = Math.min(5, Math.floor((now - d.sw) / 120000)); if (k <= 0) continue; const away = now - d.sw > 6e5; d.sw = now;
      if (away && s.trash.length) { const tr = s.trash.slice().sort((a, b) => Math.hypot(a.x - d.x, a.y - d.y) - Math.hypot(b.x - d.x, b.y - d.y))[0], r = Z.cleanTrash(tr.id, true); if (r.ok) Z.emit('swept', { x: tr.x, y: tr.y, k: tr.k, coins: r.coins }); k--; } /* c161 (c159 Econ #1): after time away each cart has fetched one piece from anywhere on the island */
      while (k-- > 0) { const tr = s.trash.filter(t => Math.abs(t.x - d.x) <= 4 && Math.abs(t.y - d.y) <= 4).sort((a, b) => Math.hypot(a.x - d.x, a.y - d.y) - Math.hypot(b.x - d.x, b.y - d.y))[0]; if (!tr) break; const r = Z.cleanTrash(tr.id, true); if (r.ok) Z.emit('swept', { x: tr.x, y: tr.y, k: tr.k, coins: r.coins }); } } };
  // drop one piece of litter on a free tile near (cx, cy) — used when the litter goal appears, so it can be done right away
  Z.spawnTrashNear = (cx, cy, inView, path) => { /* c230: path = only a clean spot on a path, away from the bins, or nothing */ /* c173 (c172 QA #3): inView limits it to tiles on screen; no 'trash' event (that is the clean sound) */ /* c169 (c168 Art #1 / QA #3): the lesson piece goes on a walkway near the view, never on a baked bush or under a guest, and is the red-striped cup */
    const s = Z.S, RR = Z.R || {}, free = (x, y) => !Z.objectAt(x, y) && Z.unlocked(x, y), ok = (x, y) => x >= 0 && y >= 0 && x < C.oceanX && y < C.mapH && Z.unlocked(x, y) && !s.trash.some(t => t.x === x && t.y === y) && !Z.objectAt(x, y);
    const guest = (x, y) => (RR.visitors || []).some(v => Math.abs(v.x / 64 - (x + .5)) < .6 && Math.abs(v.y / 64 - (y + .5)) < .6), clear = (x, y) => [-1, 0, 1].every(a => [-1, 0, 1].every(b => !Z.objectAt(x + a, y + b)));
    if (RR.lawnMap) RR.lawnMap(); const grove = (x, y) => !!(RR.lawnTall && RR.lawnTall(x, y)), behind = (x, y) => !!(RR.lawnProp && RR.lawnProp(x, y)) || [[1, 0], [0, 1], [1, 1]].some(([a, b]) => grove(x + a, y + b)); /* c195 (c191 Art #1): not behind a baked bush */
    const tests = [(x, y) => Z.onPath(x, y) && [[1, 0], [0, 1], [1, 1]].every(([a, b]) => free(x + a, y + b)) && !guest(x, y) && !behind(x, y), (x, y) => clear(x, y) && !behind(x, y) && !guest(x, y), clear, () => true];
    const bin = (x, y) => s.decor.some(d => d.t === 'bin' && Math.abs(d.x - x) <= 2 && Math.abs(d.y - y) <= 2); for (const t of path ? [(x, y) => tests[0](x, y) && !bin(x, y)] : tests) for (let r = 0; r < 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const x = Math.round(cx) + dx, y = Math.round(cy) + 2 + dy; // a bit in front of the screen centre
      if (ok(x, y) && t(x, y) && (!inView || inView(x, y))) { s.trash.push({ id: s.nextId++, x, y, k: 1 }); Z.ver++; return true; }
    }
    return false;
  };
  Z.cleanTrash = (id, quiet) => {
    const s = Z.S, i = s.trash.findIndex(t => t.id === id); if (i < 0) return no('Gone');
    s.trash.splice(i, 1); const c = Math.max(5 + s.lvl * 3, Math.round(zooIncome(s) * .001)); /* c156: worth a tap late too (0.1% of a collect round; 0.3% pushed day 14 to L26; c157: .15% put late_unspent at 1.9994M once litter really spawned in bot runs) */
    s.coins += c; s.stats.trash++; Z.addXp(1);
    if (!quiet) Z.emit('trash', { coins: c }); Z.checkGoals(); return ok({ coins: c });
  };

  /* ---------- goals ---------- */
  // after the fixed list: repeatable "zoo jobs" fill the empty goal slots (no streaks, no timers, rewards scale with the zoo)
  const famDone = h => h.n >= 4 && (h.rare || 0) >= h.n; const firstFam = s => { const F = s.habs.filter(famDone).length, age = Math.max(s.stats.playDays || 1 /* a save without a date of birth */, Math.floor((Z.now() - (s.created || Z.now())) / 864e5) + 1); if (F > 1 /* c264 (c263 Econ #2): two families are guided, for everybody; every limit by visits a day (c254 to c261) made another rhythm the slowest */ || age < (Z.slow(s) ? 10 : 13) + 8 * F /* days on the calendar: every second day the first came on day 38 */ /* c256 (c254, three seats): three visits a day waited until day 25, twice a day until day 16 */) return null; const R0 = s.rares || [], left = h => Z.pityFor(h.sp) - ((s.pity || {})[h.sp] || 0); return (s.habs.filter(h => Z.RARE[h.sp] && R0.includes(h.sp) && h.n >= 4 && !famDone(h)).sort((a, b) => (b.rare || 0) - (a.rare || 0) || left(a) - left(b) || a.id - b.id)[0] || {}).sp || null; }; // c254 (c251 Advocate #3): someone who comes twice a day saw the first all-rare family on day 31; from day 10 one pen is finished first, as a taste
  const rarePick = s => { const R0 = s.rares || [], busy = k => s.builds.some(b => b.job && b.job.a === k && b.job.b === k); const ff = firstFam(s); if (ff && !busy(ff) && (s.builds.some(b => b.job && b.job.a === b.job.b && Z.RARE[b.job.a] && !R0.includes(b.job.a)) /* the day's sure rare is not wasted: another nest is on a missing colour */ || !Object.keys(Z.RARE).some(k => !R0.includes(k) && Z.count(s, k) >= 2))) return ff;
    const miss = Object.keys(Z.RARE).filter(k => !R0.includes(k) && Z.count(s, k) >= 2 && !busy(k) /* c79 QA #3: not a pair already in a nest */).sort((a, b) => (Z.pityFor(a) - ((s.pity || {})[a] || 0)) - (Z.pityFor(b) - ((s.pity || {})[b] || 0)) || Z.SP[a].lvl - Z.SP[b].lvl);
    if (miss.length) { const sp = s.lvl >= 18 && Z.spotlight && Z.spotlight(s); return miss.includes(sp) ? sp : miss[0]; } /* c143 Loop #3: the rare hunt follows today's Spotlight (its tries count double) */
    /* c139 (c137 Loop #2): every rare found: the family with the fewest commons left, never a 2-minute pair */
    const fam = s.habs.filter(h => Z.RARE[h.sp] && h.n >= 2 && (h.rare || 0) < h.n && !busy(h.sp)), slow = fam.filter(h => Z.breedTime(h.sp) >= 1800), L = slow.length ? slow : fam;
    return (L.sort((a, b) => (a.n - (a.rare || 0)) - (b.n - (b.rare || 0)) || Z.breedTime(b.sp) - Z.breedTime(a.sp))[0] || {}).sp; };
  const lowPlinth = s => { let b = null; for (const d of s.decor) { const p = Z.DC[d.t] && Z.DC[d.t].gstat && Z.plinthNext(d); if (p && (!b || (d.pl || 0) < b.pl)) b = { sp: Z.DC[d.t].gstat, pl: d.pl || 0, cost: p.cost }; } return b; };
  const openTrophy = s => (s.habs.filter(h => Z.DC['gs_' + h.sp] && Z.statueOpen(h.sp) && !s.decor.some(d => d.t === 'gs_' + h.sp)).sort((a, b) => Z.SP[b.sp].lvl - Z.SP[a.sp].lvl)[0] || {}).sp; // the best family that has earned its Trophy and has none yet
  const wildOf = k => typeof k === 'string' && k.startsWith('w:') ? (Z.WILDS || []).concat(Z.WVARS || [], Z.OWNW || [] /* c301 */).find(w => w.id === k.slice(2)) : null, allGold = s => { const L = s.habs.filter(h => Z.RARE[h.sp]); return L.length > 0 && L.every(famDone); }; // c260
  const lastHelp = s => s.social ? Math.max(0, s.social.helpDay || 0, ...Object.values(s.social.helped || {}).map(Number)) : 0, firstHelp = s => s.lvl >= 10 && s.lvl < 41 && Z.zooDay() - lastHelp(s) >= 4 /* c253 (c251 Loop #3): and again four days after a help; social had no card for five to eight weeks */ && (s.stats.helpAsk || 0) < 3; // c251 (c248 Loop #3): until you have helped once, a card leads to a neighbour: for one visit, three times at most, days apart (a whole day each time cost those who ignore it .4 of a level)
  const homePick = s => { const L = s.habs.filter(h => h.n >= 2 && Z.RARE[h.sp] && !Z.canBreed(h.sp, h.sp)).map(h => h.sp).sort(), d = Z.zooDay(), N = Z.ferryNew ? Z.ferryNew(L) : [], M = N.length ? N : L; /* c287: first those that have not sailed yet */ return M.length ? M[(d * (M.length % 17 ? 17 : 13) + 5) % M.length] : undefined; /* c312 (council c311 Loop #3): with 17 families on the island it was the Fennec Fox every day */ }; // another animal every day
  Z.openBig = (s = Z.S) => { const A = Object(s.stats.bigAsk), L = Z.DECOR.filter(d => d.big && !d.hole /* c279: it has a goal of its own */ && d.lvl <= s.lvl && !s.decor.some(q => q.t === d.id)); return (L.find(d => (A[d.id] || 0) < 2) || L[0] || {}).id; }; // c266: the first big piece that is open and not built yet; c267 (c266 Loop #3): one that was refused twice no longer hides the others
  const at = (s, home, isle) => s.lvl >= (Z.isle ? isle : home); // c276 (c275 Econ #1, Loop #1, Advocate #1): its goal list ran empty after three weeks
  // c313 (council c311 Econ #2): from level 24 on the star card of the island spent what the Cape Buffalo costs, 17 visits in a row
  const wantsAnimal = s => !!Z.isle && s.lvl >= 24 && Z.SPECIES.some(p => !p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id));
  const JOBS = [
    { k: 'collect', text: n => 'Collect coins ' + n + ' times', /* c143 Slop #1: shorter cards */ stat: s => s.stats.collects, n: s => Math.max(10, Math.min(60, s.habs.length)), half: 1 /* c238 (c236 Loop #2): one round, one visit, for half the pay */, ok: s => s.lvl < 18 && !(s.lvl >= 10 && Z.slow(s) && rarePick(s)) /* c228 (c227 Advocate #2): once a day it was the card that always waited, at 19/N, for a tap you make anyway */ }, // from L18 Collect all makes it free: star/breed jobs alternate // one or two check-ins, not 156 taps
    { k: 'star', text: (n, j) => { const h = j && j.sp && Z.S.habs.find(q => q.sp === j.sp); return h ? Z.SP[h.sp].name + ' ★' + ((j.base || 0) + 1) /* c143 Slop #1: 'Snow Leopard ★6' (one line) */ : 'Give any habitat a star' /* c306 (council c305 Slop #3) */; }, stat: (s, j) => { if (!j || !j.sp) return s.stats.stars || 0; const h = s.habs.find(q => q.sp === j.sp); return h ? h.stars || 0 : 0; }, n: () => 1, ok: s => !wantsAnimal(s) && !(Z.isle && s.lvl < 12) /* c276 (c275 Slop #3): beside 'Reach 10 habitat stars' it asked for the same star */ && s.habs.some(h => (h.stars || 0) < Z.maxStars(h)),
      /* c85 Loop #1: from L19 the star job names one pen, the highest-starred one below its cap that costs at most ~3 collect rounds, and pays 30% of that star */
      pick: s => { if (!at(s, 19, 12)) return undefined; const cs = s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)), zi = zooIncome(s), G = s.goals || []; if (Z.isle && s.habs.every(h => (h.stars || 0) >= 5)) { /* c328 (council c326 Economy #2): the cheapest star first brought every pen to 7, then every pen to 8: up to 22 visits without a new fence. Each of these stars pays the same there, so the pen comes first that needs the fewest to its next fence */ const c4 = cs.filter(h => Z.upgradeCost(h) <= zi * 2.1), q = (c4.length ? c4 : cs).slice().sort((a, b) => Z.toFence(a) - Z.toFence(b) || Z.upgradeCost(a) - Z.upgradeCost(b))[0]; return q && q.sp; }
        /* c85 Loop #2: a pen an open star goal needs comes first (3★ whale, then the ★6–★9 chain), up to one collect round */
        const wh = cs.find(h => h.sp === 'whale' && (h.stars || 0) < 3); if (s.lvl >= 21 && !G.includes('g32') && wh && Z.starLeft(wh) <= zi * .8) return wh.sp; /* c119 Loop #1: the whale job walks ★1→★3 (council-tested at .8) */
        const tier = [['g54a', 6, 19], ['g54', 7, 21, 'g54a'], ['g55', 8, 25, 'g54'], ['g56', 9, 27, 'g55']].find(([id, , lv, af]) => !G.includes(id) && s.lvl >= lv && (!af || G.includes(af)));
        if (tier) { const tg = cs.filter(h => Z.maxStars(h) >= tier[1] && Z.upgradeCost(h) <= zi * .6).sort((a, b) => (b.stars || 0) - (a.stars || 0) || Z.upgradeCost(a) - Z.upgradeCost(b))[0]; if (tg) return tg.sp; }
        /* c85 Econ #1: otherwise the best payback (cost per coin a day it adds), not the most stars */
        const pb = h => Z.upgradeCost(h) / Math.max(1, Z.SP[h.sp].inc * h.n * .25 * Z.collectsPerDay(Z.SP[h.sp].cyc)), c2 = cs.filter(h => Z.upgradeCost(h) <= zi * .5); if (Z.isle) { const c4 = cs.filter(h => Z.upgradeCost(h) <= zi * 1.6), by = h => Z.upgradeCost(h) / Math.max(1, Z.starDaily(h, s)); return ((c4.length ? c4 : cs).slice().sort(c4.length ? (a, b) => by(a) - by(b) : (a, b) => Z.upgradeCost(a) - Z.upgradeCost(b))[0] || {}).sp; } /* c276 (c275 Econ #1): every gold star there costs a round or more; it named the cheapest, which gave nothing */
        const c3 = cs.filter(h => Z.upgradeCost(h) <= zi); return ((c2.length ? c2 : c3).sort((a, b) => pb(a) - pb(b))[0] || cs.sort((a, b) => Z.upgradeCost(a) - Z.upgradeCost(b))[0] || {}).sp; }, /* c94 Econ #1 / Loop #1: never a multi-round save; else the cheapest star */
      stale: (s, j) => { const h = j.sp && s.habs.find(q => q.sp === j.sp); return !!j.sp && (!h || (j.hid && h.id !== j.hid) /* c88 QA #3: a rebuilt pen is a new pen */ || (h.stars || 0) >= Z.maxStars(h)); }, prog: (s, j) => { const h = j.sp && s.habs.find(q => q.sp === j.sp); if (!h || (h.stars || 0) > (j.base || 0)) return null; const c = Z.upgradeCost(h), pd = h.starPaid || 0; return [Math.min(c, pd + s.coins), c]; } /* c88 Loop #1: the card fills while you save */, pay: (s, j) => { const h = j.sp && s.habs.find(q => q.sp === j.sp); return h ? Math.round(Z.upgradeCost(h) * (s.lvl < 25 ? .22 : .3) /* c254: that pays for the breed cards */ / 1000) * 1000 : 0; } },
    { k: 'fund', text: () => { const w = Z.wildNext(), a = w && w.res && Z.resOf(w.kind, w.v); return w ? (a ? a.name : Z.WLAND[w.kind].name) + ' ' + w.have + '/' + w.need : 'Fund a wild project'; } /* c285 (c284 Slop #1): as on the sheet; with 'Fund the' it took two lines for 7 of 16 names */ /* c273 (c272 Slop #1): 'Grow the Reed Pond' was ticked off up to 18 times before there was a pond */ /* c271 (c269 Advocate #2): one card for ever; now it names what comes next */, stat: s => s.stats.fund || 0, n: () => 1, pay: () => Math.round(Z.fundCost('mid') * .3 / 1000) * 1000 /* c128 Econ #1: pays like the star job, .3 of a mid project */, ok: s => s.lvl >= Z.FUND_LVL && (Z.isle || s.goals.includes('g39')) /* c283: the second island has no such lesson */ && (s.lvl >= 25 /* c128 Econ #1: from L25 it rotates in; the Fund-N card hides while it is up */ || !Z._fundShown /* c128 QA #2: hidden only while a Fund-N card is on screen */) /* c125 Loop #2: never next to an open 'Fund N wild projects' goal */ }, /* c58 Slop #1: never next to 'Fund your first' (c55 had undone it) */ /* c49 Slop #1: not next to 'Fund your first wild project' */
    { k: 'rarebreed', text: (n, j) => { if (!(j && j.sp && Z.SP[j.sp])) return 'Breed a pair still missing a rare'; const h = (Z.S.rares || []).includes(j.sp) && Z.S.habs.find(q => q.sp === j.sp); const nm = Z.SP[j.sp].name; const k = Math.max(1, Z.pityFor(j.sp) - ((Z.S.pity || {})[j.sp] || 0)); return h ? 'Breed ' + nm + ' ✨ ' + Math.min(h.rare || 0, h.n) + '/' + h.n + ' · ' + (k <= 1 ? 'next baby' : 'sure in ' + k) : 'Breed ' + (/^[AEIOU]/.test(nm) ? 'an ' : 'a ') + nm + (Z.rareOdds(j.sp) === 'next baby' ? ' ✨ next baby' : k > 1 && k <= 6 ? ' ✨ sure in ' + k : ''); /* c228 (c227 Loop #2): why to breed it, once it is near */ }, /* c213 (c209 Slop #1): 'Breed Orangutan ✨ 1/4 · sure in 3', the Nursery's words ('next baby'), one line on a phone; 'Breed' stays first, the tap route reads it */ /* c209 (c203 Loop #1 / c197 Loop #2): the family card says when its rare is sure, so each breed and each visit try moves it */ /* c153 (c152 Slop #1): the animal once, not 'Blue Whale + Blue Whale' */
      stale: (s, j) => { if (!j.sp || Z.count(s, j.sp) < 2) return true; const R0 = s.rares || []; if (firstFam(s) === j.sp) return false; if (!R0.includes(j.sp)) return false; if (Object.keys(Z.RARE).some(k => !R0.includes(k) && Z.count(s, k) >= 2)) return true; const h = s.habs.find(q => q.sp === j.sp); return !h || (h.rare || 0) >= h.n; } /* c85 QA #2: a sold pair re-picks; c139: a family job ends when the family is all rare */,
      pick: s => rarePick(s), stat: (s, j) => { if (!(j && j.sp)) return s.stats.rareTries || 0; if ((s.rares || []).includes(j.sp) && !j.fam /* c254: the first family of a twice-a-day player pays per try, as a missing colour does; a card 'sure in 3' gave nothing for days */) { const h = s.habs.find(q => q.sp === j.sp); return h ? Math.min(h.rare || 0, h.n) : 0; } return (s.stats.rareTryBy || {})[j.sp] || 0; } /* c140 QA #3: a family job pays when a ✨ joins the family (was every breed start: a 1M-per-tap faucet) */, n: () => 1, /* c82 QA #3: only the named pair counts */ /* c77 Loop #2: names the pair closest to its rare */
      ok: s => (s.lvl >= 18 || (s.lvl >= 10 && Z.slow(s))) && s.builds.some(b => b.t === 'nursery') && !!rarePick(s) /* c82 QA #2: same filter as pick */ }, /* c52 Advocate #1: replaces 'Use Collect all' (it paid for a tap players make anyway) */
    { k: 'decor', text: n => 'Place ' + n + ' decorations', stat: s => s.stats.decorPlaced || 0, n: () => 3, ok: s => !!Z.findSpot(1, 1, 'land') && Z.appeal(s) < Z.appealNeed(s) }, // counts placements: selling decor can't undo it
    { k: 'breed', text: n => n === 1 ? 'Welcome a baby' : 'Welcome ' + n + ' babies', stat: s => s.stats.bred, n: s => s.lvl < 18 ? 1 : 2, half: s => s.lvl < 18 /* c238 */, ok: s => s.lvl < 20 /* c103 Loop #3: late, the slot goes to jobs that name a target */ && !(s.lvl >= 10 && Z.slow(s) && rarePick(s)) /* c227 (c224 Advocate #3): once a day the card said 'Welcome 2 babies' for two weeks; it names an animal while one can still turn up rare */ && s.builds.some(b => b.t === 'nursery') && s.habs.some(h => h.n < Z.habCap(h)) /* c91 Advocate #3: only while a pen has room */ },
    /* c222 (c218 Loop #2): two last resorts, only when no other kind applies, so the goal list never runs empty once every star, rare and family is done */
    { k: 'trophy', last: 1, text: (n, j) => 'Place the ' + (j && Z.SP[j.sp] ? Z.SP[j.sp].name + ' ' : '') + 'Trophy', n: () => 1, ok: s => !wantsAnimal(s) && s.lvl >= 18 && !!openTrophy(s) && !!Z.findSpot(1, 1, 'land'), pick: s => openTrophy(s), stat: (s, j) => +!!(j && j.sp && s.decor.some(d => d.t === 'gs_' + j.sp)),
      prog: (s, j) => saving(s, j, 'gs_' + j.sp), stale: (s, j) => !j.sp || (!Z.statueOpen(j.sp) && !s.decor.some(d => d.t === 'gs_' + j.sp)), pay: s => Math.round(zooIncome(s) * .08 / 1000) * 1000 },
    /* c237 (c236 Econ #1, Loop #1, Advocate #1): the plinths were on no card; the Trophy with the plainest foot is named */
    { k: 'home', text: (n, j) => { const nm = (j && Z.SP[j.sp] || {}).name || 'baby'; return 'Breed ' /* c312: as the button says */ + (/^[AEIOU]/.test(nm) ? 'an ' : 'a ') + nm; }, n: () => 1, ok: s => allGold(s) && s.builds.some(b => b.t === 'nursery') && (s.stats.homeDay || 0) !== Z.zooDay() && !!homePick(s), pick: s => homePick(s), stat: (s, j) => +(Object(s.stats.bornBy)[j && j.sp]) || 0, stale: (s, j) => !s.habs.some(h => h.sp === j.sp && h.n >= 2), pay: s => Math.round(zooIncome(s) * .08 / 1000) * 1000 }, // c269 (c263 Loop #2): with every family golden the Nursery had nothing left to do; one baby a day, it moves on to a partner zoo
    { k: 'big', last: 1, text: (n, j) => 'Place the ' + ((j && Z.DC[j.sp]) || {}).name, n: () => 1, ok: s => !!Z.openBig(s) && !!Z.findSpot(3, 3, 'land'), pick: s => Z.openBig(s), stat: (s, j) => +!!(j && j.sp && s.decor.some(d => d.t === j.sp)), prog: (s, j) => saving(s, j, j.sp), stale: (s, j) => !Z.DC[j.sp], pay: s => Math.round(zooIncome(s) * .08 / 1000) * 1000 }, // c266 (c263 Advocate #1): it invites as the first Trophy does
    { k: 'plinth', last: 1, text: (n, j) => (Z.PLINTHS[Math.min(3, (j && j.base || 0) + 1)] || {}).name + (j && Z.SP[j.sp] ? ' · ' + Z.SP[j.sp].name : '') /* c258 (c257 Slop #3): the only goal card of two lines */, n: () => 1, ok: s => !wantsAnimal(s) && at(s, 41, 19) && !openTrophy(s) && !!lowPlinth(s), pick: s => (lowPlinth(s) || {}).sp, stat: (s, j) => { const d = j && j.sp && s.decor.find(d => d.t === 'gs_' + j.sp); return d ? d.pl || 0 : 0; },
      stale: (s, j) => !j.sp || !s.decor.some(d => d.t === 'gs_' + j.sp), pay: s => { const l = lowPlinth(s); return l ? Math.round(l.cost * .3 / 1000) * 1000 : 1000; } },
    { k: 'help', last: 1, text: (n, j) => 'Clean ' /* c252 (c251 Slop #3): what the bar in that zoo says */ + ((Z.social && Z.social.nameOf(j && j.sp)) || 'a neighbour'), n: () => 5, ok: s => !Z.isle /* c275: the neighbours belong to the main zoo */ && (s.lvl >= 41 || firstHelp(s) || (s.jobs || []).some(j => j && j.k === 'help' && j.ask)) && !!Z.social && !!Z.social.toHelp(s), pick: s => Z.social.toHelp(s), stat: (s, j) => j && j.sp && Z.social ? Z.social.helpCount(s, j.sp) : 0, stale: (s, j) => !j.sp || (Z.social && (Z.social.wasHelped(s, j.sp) || (Z.social.here && !Z.social.here(s, j.sp)) /* c273 (c272 QA #3): it named an island that had just left */)), pay: s => Math.round(zooIncome(s) * .04 / 1000) * 1000 }, /* c248 (c245 Loop #2): once a day, a neighbour's zoo to clean */
    { k: 'hello', last: 1, text: (n, j) => { const w = j && wildOf(j.sp); return w ? 'Find the ' + w.name : 'Greet the ' /* c300 (council c299 Slop #3): one word for one tap */ + (j && Z.SP[j.sp] ? Z.SP[j.sp].name : 'animals'); }, n: () => 1, ok: s => s.habs.length > 0 && (at(s, 41, 10) || (s.lvl >= 25 && (allGold(s) || !s.habs.some(h => (h.stars || 0) < Z.maxStars(h)) /* c305 (council c302 Loop #3): levels 30, 38 and 39 opened with two cards */)) /* c260 (c257 Loop #1): the weeks between the last golden family and level 41 were routine */) && ((s.stats.helloDay || 0) !== Z.zooDay() || (!Z.slow(s) && s.stats.helloDone === Z.zooDay() && Z.now() - (s.stats.helloAt || 0) > 9e6 /* and again later that day, after one that was met */ && (Z.isle || s.lvl < 41 || !Z.social || !Z.social.toHelp(s)))), pick: s => { const H = s.stats.hello || {}, free = () => ((Z.wildOut ? Z.wildOut() : []).map((id, i) => ['w:' + id, i]).sort((a, b) => (H[a[0]] || 0) - (H[b[0]] || 0) || a[1] - b[1])[0] || [])[0]; if (Z.slow(s) && Z.zooDay() % 2) { const w = free(); if (w) return w; } /* c274 (c272 Loop #3): who comes once or twice a day never got a 'Find the …' */ if ((s.stats.helloDay || 0) !== Z.zooDay()) { const t = Z.spotOpen(s) && Z.spotlight(s); if (t) return t; /* the animal of the day: the card and the pill name the same one */ } else if (!s.stats.helloW) { const w = free(); if (w) return w; /* every other one is a visitor on the lawn */ } return (s.habs.slice().sort((a, b) => (H[a.sp] || 0) - (H[b.sp] || 0) || a.id - b.id)[0] || {}).sp; }, stat: (s, j) => +!!(j && j.sp && ((s.stats.hello || {})[j.sp] || 0) >= (j.at || Infinity)), stale: (s, j) => !j.sp || (wildOf(j.sp) ? !Z.visiting && !(Z.wildOut && Z.wildOut().includes(j.sp.slice(2))) : !s.habs.some(h => h.sp === j.sp)), pay: s => Math.round(zooIncome(s) * .04 / 1000) * 1000 }, /* c253 (c251 Loop #2): from level 41 every visit was the same list; once a day an animal waits to be greeted, the one greeted longest ago */
    { k: 'clean', last: 1, text: () => 'Clean up litter', n: () => 1, ok: s => at(s, 25, 10) && s.trash.length > 0 /* c225 (c224 Slop #2): only while there is something to clean */, stat: s => s.stats.trash || 0 },
  ]; Z.JOBS = JOBS;
  const dayGift = j => { const s = Z.S, h = j.k === 'hello' && !Z.spotStar(s) && s.stats.spotDay !== Z.day() && j.sp === Z.spotlight(s) && s.habs.find(q => q.sp === j.sp); return h ? Z.spotBonus(h) : 0; }; // c260: the card of today's animal shows all its tap will pay; the tap itself pays the gift, by then this is 0
  // c300 (council c299 Econ #2): beside a star card the island hides 'Reach N habitat stars', and its pay, the largest of the game, came unannounced. The star card carries the step now: 159/160, and its sum when this star completes it
  const stepUp = j => { const s = Z.S; if (!Z.isle || j.k !== 'star' || !j.sp) return undefined; const g = Z.GOALS.find(g => /^Reach \d+ habitat stars$/.test(g.text) && !s.goals.includes(g.id) && (!g.lvl || s.lvl >= g.lvl) && (!g.after || s.goals.includes(g.after))); if (!g) return undefined; const [c, n] = g.prog(s), last = c + 1 >= n; return [Math.min(c, n), n, last ? Z.cardPay(g) : 0, last ? g.r.gems || 0 : 0]; };
  const jobGoal = j => { const d = JOBS.find(q => q.k === j.k), up = stepUp(j); return { id: j.id, job: 1, ...(up ? { up } : {}), text: d.text(j.n, j), chk: s => d.stat(s, j) - j.base >= j.n, prog: s => (d.prog && d.prog(s, j)) || [Math.max(0, d.stat(s, j) - j.base), j.n], r: { coins: j.coins + dayGift(j), gems: j.gems, xp: +j.xp > 0 ? Math.round(+j.xp) : 0 } }; };
  Z.hello = sp => { const s = Z.S; if (Z.visiting) return; (s.stats.hello || (s.stats.hello = {}))[sp] = Z.now(); const h = s.habs.find(q => q.sp === sp); let b = 0; if (h && sp === Z.spotlight(s) && !Z.spotStar(s) && s.stats.spotDay !== Z.day()) { s.stats.spotDay = Z.day(); b = Z.spotBonus(h); s.coins += b; s.stats.coinsEarned += b; } const met = (s.jobs || []).some(j => j && j.k === 'hello' && j.sp === sp) || Z.GOALS.some(g => g.find === sp && !s.goals.includes(g.id)) /* c287 */; if (b || met) Z.checkGoals(); return b || met; }; // a tap on an animal greets it; c260: what the animal of the day gives, or true when a card asked for it
  const dearJob = j => Z.decorCost(j.k === 'big' && Z.DC[j.sp] ? Z.DC[j.sp] : { gstat: 1 }), saving = (s, j, t) => { if (s.decor.some(d => d.t === t)) return null; const c = dearJob(j); return [Math.min(s.coins, c), c]; }; // c267 (c266 Slop #2): a build card says its price while you save for it
  Z.sawJob = id => { const j = (Z.S.jobs || []).find(j => j && j.id === id); if (!j || !j.ask || j.till) return; if (j.k === 'big' && dearJob(j) > Z.S.coins) return; /* c267 (c266 Loop #1): its hour starts once it can be paid; it was gone before the purse was full again, 30 of 31 times. Costs .1 of a level by day 28 (12 seeds); for the Trophy card too it was .23, over the limit, so that one keeps its hour */ j.till = Z.now() + 3600e3; if (j.k === 'help') Z.S.stats.helpAsk = (Z.S.stats.helpAsk || 0) + 1; }; // c253 (c251 Advocate #2): an invitation counts, and its hour runs, from when it is seen; ten of thirteen lay under '2 more goals'
  Z.dailyIncome = s => s.habs.reduce((a, h) => a + Z.SP[h.sp].inc * h.n * Z.starMult(h) * Z.collectsPerDay(Z.SP[h.sp].cyc), 0) * Z.incomeMult(s);
  Z.fundCost = id => { const p = Z.FUND.find(q => q && q.id === id); if (!p || p.gems) return 0; if (id === 'small' && !(Z.S.stats.fund || 0) && !Z.isle) return 20000; /* c64 Loop #2: the first project is cheap, done the level it opens */ return Math.max(10000, Math.round(zooIncome(Z.S) * ((Z.S.lvl >= 40 || p.kl && Z.wildFull()) /* c271: from the moment points count */ && p.kl || p.k) / 1000) * 1000); }; // k × one full round of collecting
  Z.fundXp = id => { const p = Z.FUND.find(q => q && q.id === id); if (!p) return 0; return p.gems ? (Z.S.stats.giftDay === Z.zooDay() ? 0 /* c279 (c278 Loop #3): once a day; with the gems of two islands it was worth a third of a level */ : Math.ceil(Z.xpNeed(Z.S.lvl) * p.xpPct * (Z.ECON.fundXp || 1))) : Math.ceil(Z.fundCost(id) * (Z.ECON.fundXpPerCoin || .25)); }; // coin projects: XP follows what you pay (c18: share-of-level XP made projects 9× better than land by day 21) // a fixed share of the current level
  Z.wildFull = (s = Z.S) => Z.isle ? s.lvl >= Z.FUND_LVL /* c283: no small pieces there, the land comes at once */ : (s.stats.wildPlaced || 0) >= 12 && !s.decor.some(d => Z.DC[d.t] && Z.DC[d.t].wild && (d.g || 0) < 3); // c267 (c266 Advocate #1): nothing left to place or to grow
  // c268 (c266 Advocate #1): 86% of all projects left nothing behind. Now every 40 points turn the empty plot farthest out into wild land
  Z.wildPlot = (cx, cy, s = Z.S) => { const w = s.stats && s.stats.wl, k = w && w[cx + ',' + cy]; return Number.isInteger(k) && Z.WLAND[k] ? k : null; };
  Z.emptyPlot = (s = Z.S) => { const n = C.chunk, W = Object(s.stats.wl), own = new Set(s.chunks), full = new Set(), P0 = s.habs.length ? s.habs : [{ x: 12, y: 12 }], mx = P0.reduce((a, h) => a + h.x + 1.5, 0) / P0.length, my = P0.reduce((a, h) => a + h.y + 1.5, 0) / P0.length; const few = new Set(); for (const o of Z.objects()) for (let y = o.y; y < o.y + o.h; y++) for (let x = o.x; x < o.x + o.w; x++) (o.w * o.h > 1 ? full : few).add(Math.floor(x / n) + ',' + Math.floor(y / n)); /* c270 (c269 Loop #2): one loose tree shut the plot out; now those plots only come last */ let best = null, bs = -1e9; for (const k of s.chunks) { if (full.has(k) || W[k] != null) continue; const [cx, cy] = k.split(',').map(Number); if (Z.isWater(cx * n)) continue; const sea = [[1, 0], [0, 1], [-1, 0], [0, -1]].filter(([a, b]) => !own.has((cx + a) + ',' + (cy + b))).length, v = Math.hypot((cx + .5) * n - mx, (cy + .5) * n - my) + sea * 2 - (few.has(k) ? 1000 : 0); if (v > bs) { bs = v; best = k; } } return best; };
  // c271 (c269 Loop #3, Econ #2): every finished plot then calls its animal, for half the points; a zoo with plots from before gets theirs first. {key, kind, have, need, res: 1 for an animal}
  const wlHave = s => s.stats.wlPts == null ? Math.max(0, Math.min(Z.WLAND_PTS - 1, (s.stats.fund || 0) - 48)) /* what an older zoo has given for nothing */ : s.stats.wlPts, wlNeed = i => Z.WLAND_PTS + Z.WLAND_MORE * i;
  const freeT = (x, y) => !Z.objectAt(x, y) && !Z.onPath(x, y), wetK = k => !!(Z.WLAND[k] || {}).wet, wlRoom = (k, kind) => { const [cx, cy] = k.split(',').map(Number), n = C.chunk; let any = false; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const f = freeT(cx * n + x, cy * n + y); if (wetK(kind)) { if (!f && Math.hypot(x - 2, y - 2) < 1.5) return false; any = true; } else any = any || f; } return any; }; // c273 (c272 QA #1): a swan was sold for a pond with a bench in it; such a plot waits until it has room again
  // c283 (c281 Econ #2): with no empty plot left the next one rises from the sea, wild from the start; the points are its price. 24 of them, then the island is whole
  Z.WILD_MAX = 24; Z.risePlot = (s = Z.S) => Z.isle && (s.chunks.length >= 20 || s.stats.landDone) && !s.land ? Z.LAND_ORDER.find(k => !s.chunks.includes(k) && adj(s, k)) || null : null;
  Z.resOf = (kind, v) => (Z.WVARS || [])[kind * 3 + (v || 1) - 1]; // c274: v 1 grown, 2 young, 3 lucky
  Z.wildNext = (s = Z.S) => { if (!Z.wildFull(s)) return null; { const W = Object(s.stats.wl), A = Object(s.stats.wlr), K = Object.keys(W), i = K.findIndex(k => !A[k] && Z.WLAND[W[k]] && wlRoom(k, W[k])); if (i >= 0) { const need = Math.round(wlNeed(i) / 2); return { key: K[i], kind: W[K[i]], res: 1, v: 1 + K.filter(k => A[k] && W[k] === W[K[i]]).length % 3, have: Math.min(need - 1, wlHave(s)), need }; } } if (Z.isle && Object.keys(Object(s.stats.wl)).length >= Z.WILD_MAX) return null; const e = Z.emptyPlot(s), k = e || Z.risePlot(s), set = !!e && s.decor.some(d => Math.floor(d.x / C.chunk) + ',' + Math.floor(d.y / C.chunk) === k); return k ? { key: k, set, ...(e ? {} : { rise: 1 }), kind: (W => { const [cx, cy] = k.split(',').map(Number), n = Object.keys(W).length, by = new Set(); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) by.add(W[(cx + a) + ',' + (cy + b)]); const L = Z.WLAND.map((_, i) => (n + i) % Z.WLAND.length).filter(i => !(set && wetK(i))) /* no water under a bench */; return L.includes(s.stats.wlPick) ? s.stats.wlPick /* c271: the player's choice */ : L.find(i => !by.has(i)) ?? L[0]; })(Object(s.stats.wl)) /* no two alike side by side */, have: Math.min(wlNeed(Object.keys(Object(s.stats.wl)).length) - 1, wlHave(s)), need: wlNeed(Object.keys(Object(s.stats.wl)).length) } : null; };
  // no plot free for wild land right now, but there will be: what has been given for the next one
  Z.wildWait = (s = Z.S) => { const n = Object.keys(Object(s.stats.wl)).length; if (!Z.wildFull(s) || Z.wildNext(s) || Z.isle && n >= Z.WILD_MAX) return null; const need = wlNeed(n); return { have: Math.min(need - 1, wlHave(s)), need }; };
  Z.wildPick = kind => { const s = Z.S, w = Z.wildNext(s); if (!w || w.res || !Z.WLAND[kind]) return no('Nothing to choose'); if (w.set && wetK(kind)) return no('Not on this plot'); /* c273: the choice made before stays */ s.stats.wlPick = kind; return ok(); }; // c271 (c269 Advocate #2): the player says what the plot becomes
  // what the purse can give right now, never more than the plot still needs: the big projects first, they give the most for a coin
  Z.givePlan = (budget = Z.S.coins) => { const w = Z.wildNext(); if (!w) return null; let left = budget, room = w.need - w.have; const ids = []; for (const id of ['big', 'mid', 'small']) { const p = Z.FUND.find(q => q.id === id), c = Z.fundCost(id); while (room >= p.pts && left >= c) { ids.push(id); left -= c; room -= p.pts; } } return { ids, pts: w.need - w.have - room, cost: budget - left }; };
  // c273 (c272 Econ #1, Advocate #1): the gold button gave the whole purse while stars were for sale and 39 earned Trophies stood unpaid. It keeps back every open Trophy and the star, plinth or big piece on a card, and while any star is left to buy it gives one middle project at most
  Z.giveKeep = () => { const s = Z.S; let k = 0; for (const d of Z.DECOR) if (d.gstat && Z.statueOpen(d.gstat) && !s.decor.some(q => q.t === d.id)) k += Z.decorCost(d); for (const j of s.jobs || []) { if (!j || !j.sp) continue; if (j.k === 'star') { const h = s.habs.find(q => q.sp === j.sp && (q.stars || 0) < Z.maxStars(q)); if (h) k += Z.starLeft(h); } if (j.k === 'plinth') { const o = s.decor.find(d => d.t === 'gs_' + j.sp), p = o && Z.plinthNext(o); if (p) k += p.cost; } if (j.k === 'big' && Z.DC[j.sp] && !s.decor.some(d => d.t === j.sp)) k += Z.decorCost(Z.DC[j.sp]); } return k + Z.goalStar(s); };
  // c295: the next star of an open 'Reach N habitat stars', when no card names one
  Z.goalStar = (s = Z.S) => { if (!Z.isle || s.lvl < 24 || (s.jobs || []).some(j => j && j.k === 'star') || !Z.GOALS.some(g => /^Reach \d+ habitat stars$/.test(g.text) && !s.goals.includes(g.id))) return 0; const L = s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)).map(Z.starLeft); return L.length ? Math.min(...L) : 0; };
  Z.goldPlan = (total = Z.S.coins) => { let b = total - Z.giveKeep(); if (Z.S.habs.some(h => (h.stars || 0) < Z.maxStars(h))) b = Math.min(b, zooIncome(Z.S) * .31); return Z.givePlan(Math.min(total, Math.max(b, Z.fundCost('small')))); };
  Z.give = budget => { const g = Z.givePlan(budget); if (!g || !g.ids.length) return no('Not enough coins'); let land = null, n = 0, pts = 0, coins = 0, xp = 0; for (const id of g.ids) { const r = Z.donate(id); if (!r.ok) break; n++; pts += Z.FUND.find(q => q.id === id).pts; coins += r.coins; xp += r.xp; land = r.land || land; if (r.land) break; } return n ? ok({ n, pts, coins, xp, land }) : no('Not enough coins'); };
  Z.canGift = (s = Z.S) => s.lvl >= Z.FUND_LVL || !!(s.isle && Z.pondAim(s) && s.lvl >= Z.POND[1].lvl); // c294: on the island the gift opens with the first look of the waterhole, the plots later
  Z.donate = id => {
    const s = Z.S, p = Z.FUND.find(q => q && q.id === id); if (!p) return no('Unknown project');
    if (s.lvl < Z.FUND_LVL && !(p.gems && Z.canGift(s))) return no('Wild projects open at level ' + Z.FUND_LVL);
    const c = Z.fundCost(id), e = pay(c, p.gems); if (e) return no(e);
    const xp = Z.fundXp(id); if (p.gems) { s.stats.giftDay = Z.zooDay(); const w = Z.pondZoo(); if (Z.pondAim(w)) w.stats.pondHave = Z.pondHave(w) + p.gems; } const nx = Z.wildNext(s), g0 = (s.gradePts || 0) + (Z.landPts ? Z.landPts(s) : 0); let grew = null, land = null, piece = null; if (nx) { s.stats.wlPts = wlHave(s) + (p.pts || 1); if (s.stats.wlPts >= nx.need) { s.stats.wlPts -= nx.need; if (nx.res) (s.stats.wlr = Object(s.stats.wlr))[nx.key] = nx.v; else { if (nx.rise && !s.chunks.includes(nx.key)) s.chunks.push(nx.key); (s.stats.wl = Object(s.stats.wl))[nx.key] = nx.kind; s.stats.wlPick = null; } Z.ver++; land = nx; const g1 = (s.gradePts || 0) + (Z.landPts ? Z.landPts(s) : 0); if (g1 > g0) Z.emit('gradepts', { old: g0, p: g1 }); /* c274: 'You passed …' comes with a plot too */ } } else if (Z.wildWait(s)) s.stats.wlPts = wlHave(s) + (p.pts || 1); /* c285 (c284 QA #2): with no empty plot the coins bought nothing; the points wait for the next one */
    s.stats.fundPts = Z.fundPts(s) + (Z.isle || s.goals.includes('g47') ? p.pts || 1 : 1) /* c234 (c233 Loop #3): only once the sheet says so; the count jumped from 19 to 100 */; s.stats.fund = (s.stats.fund || 0) + 1; s.stats.fundCoins = (s.stats.fundCoins || 0) + c; Z.addXp(xp);
    if (!Z.isle) { const nw = s.stats.wildPlaced || 0, t = Z.wildKind(id) /* c234 (c233 Advocate #2): the gem project leaves a piece too; casual players fund only that one for weeks */, /* c64 QA #1: counts pieces ever placed, so a removed one stays removed */ at = [{ x: 0, y: 0 }, { x: C.mapW, y: 0 }, { x: 0, y: C.mapH }, { x: C.mapW, y: C.mapH }][nw % 4], hid = (x, y) => [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2]].some(([a, b]) => Z.objectAt(x + a, y + b) || Z.R && Z.R.lawnProp && Z.R.lawnProp(x + a, y + b)) /* c310: nothing stands before it; the first Mangrove grew behind an apple tree */, sp = t && nw < 12 && (Z.findSpot(1, 1, 'land', at, hid) || Z.findSpot(1, 1, 'land', at)); /* c61 QA #1: at most 12, placed toward the island's corners, away from pen space; removable */ if (sp) { piece = { id: s.nextId++, t, x: sp.x, y: sp.y }; s.decor.push(piece); s.stats.wildPlaced = nw + 1; clearTrashUnder(sp.x, sp.y, 1, 1); }
      else if (t && nw >= 12) { const gw = s.decor.filter(d => Z.DC[d.t] && Z.DC[d.t].wild && (d.g || 0) < 3).sort((a, b) => (a.g || 0) - (b.g || 0) || a.id - b.id), w = gw.find(d => d.t === t) || gw[0]; /* c85 QA #3: the funded project's own kind first */ if (w) { w.g = (w.g || 0) + 1; grew = w; } for (let i = 1; i < (p.pts || 1); i++) { const m = gw.filter(d => (d.g || 0) < 3).sort((a, b) => (a.g || 0) - (b.g || 0) || a.id - b.id)[0]; if (!m) break; m.g = (m.g || 0) + 1; } /* c271 (c269 Econ #1): a bigger project grows as many as it counts */ } /* c82 Econ #1 / Loop #3: after 12 pieces, each project grows one (3 stages) */ } /* c60 Loop #1: each project leaves scenery on the island */
    Z.emit('fund', { p, coins: c, xp }); Z.checkGoals(); return ok({ coins: c, xp, grew, land, piece });
  };
  const zooIncome = s => s.habs.reduce((a, h) => a + Z.SP[h.sp].inc * h.n * Z.starMult(h), 0) * (Z.incomeMult(s) - Z.wildPay(s) /* c309 (council c308 Econ #1): a round is what prices are made of; with the +2% of the plots in it every price rose by the same 2% and they bought nothing. The pens pay it */);
  const gfrac = g => { try { const [c, n] = g.prog(Z.S); return n ? c / n : 0; } catch (e) { return 0; } }, pinnable = g => !!g.prog && !g.job && !/^(build|expand|give any habitat|give the cottontail)/i.test(g.text);
  // c238 (c236 Loop #2): levels 10 to 17, three goals and none of them close: the third card is a zoo job for everyone
  const far = () => { const s = Z.S; if (s.lvl < (Z.isle ? 6 : 8) /* c279 (c278 Loop #1): on the island three Build cards nobody could pay stood there for a day */ /* c247 (c245 Loop #1): the last visit of day 1 finished nothing */ || s.lvl >= 18) return false; const L = Z.GOALS.filter(g => !s.goals.includes(g.id) && (!g.lvl || s.lvl >= g.lvl) && (!g.after || s.goals.includes(g.after))).slice(0, 3); return L.length === 3 && !L.some(g => g.chk(s) || gfrac(g) >= .85); };
  const halfPay = (d, s) => typeof d.half === 'function' ? d.half(s) : !!d.half;
  // c299 (council c296 Advocate #1): from level 8 on (c300: without an end) the proudest moments paid .4 to 1.3% of a round of collecting, a greeting 5%. A goal that pays coins, and the first baby of a card, pay at least 3%
  Z.cardPay = g => { const c = Math.round((g.r && g.r.coins) || 0), s = Z.S; if (!c || s.lvl < 8) return c; if (g.job && !(s.jobs || []).some(j => j.id === g.id && j.k === 'breed')) return c; return Math.max(c, Math.round((g.job ? .02 /* c300: paid at last, 3% emptied visits in week 1 at six a day: .85 -> 1.23 of 42 */ : .03) * Z.zooIncome(s) / 10) * 10); };
  Z.activeGoals = () => {
    const s = Z.S, slowJob = s.lvl >= (Z.isle ? 6 : 8) && s.lvl < 18 && (Z.slow(s) || (Array.isArray(s.jobs) && s.jobs.some(j => j && j.slow)) || far()), /* c222 (c221 QA #2): a job that was offered stays on its card until it pays, whatever the visit count says next */ ld = Z.landDone(s) || (s.lvl >= 18 && (Z._fsv === Z.ver ? Z._fs : (Z._fsv = Z.ver, Z._fs = !!Z.findSpot(5, 4, 'land') /* c106 QA #2: the whale tank is 5×4 */))) /* c103 Loop #2: plot goals only when land is short */, full = Z.GOALS.filter(g => !(ld && /^Own .*plots/.test(g.text) /* c283: not the wild ones */) && !s.goals.includes(g.id) && (!g.lvl || s.lvl >= g.lvl) && (!g.after || s.goals.includes(g.after)) && (!g.when || g.when(s)) /* c287: once it is there */)
      .map((g, i) => ({ g, i, f: s.lvl >= 18 ? (g.chk(s) ? 2 : Math.max(g.prog ? (([c, n]) => n ? c / n : 0)(g.prog(s)) : .5, /^n_/.test(g.id) || g.step === 'Tap the bone' /* c311 */ || /^Build /.test(g.text) && g.prog && s.coins >= g.prog(s)[1] ? 1.9 /* c310: an animal one can pay for before any other */ : (g.lvl || 0) >= s.lvl - 1 && !(g.after && /^Fund /.test(g.text)) ? 1.5 : 0)) /* c61 Loop #1: fresh goals show even with a counter */ /* c46 Loop #1: a fresh goal with no counter shows; an old one beats barely-started ones */ : 0 })).sort((a, b) => b.f - a.f || a.i - b.i).map(x => x.g) // late: nearly-done goals first, so a stalled long goal never holds the slots (c29 Loop)
      .reduce((acc, g, i, all) => { if (i === 0) { const pin = s.lvl >= 18 ? [] : [...new Set((Array.isArray(s.stats.goalPin) ? s.stats.goalPin : []).filter(e => e && typeof e.id === 'string').map(e => ({ g: all.find(q => q.id === e.id), p0: +e.p0 || 0 })).filter(x => x.g && pinnable(x.g) && gfrac(x.g) > x.p0).map(x => x.g))]; const met = /* c251 (c239 Loop #3): for someone who comes once or twice a day, a met goal in fourth place was not paid for days */ s.lvl >= (Z.isle ? 4 : 5) && s.lvl < 18 /* c310 (council c308 Loop #1): at home, too, for everybody: one an hour from level 10 on; below it after ten minutes of one sitting without a paid goal */ /* c305 (council c302 Econ #2): on the island they waited up to five days, then eleven came at once on level 18 */ ? (L => { const now = Z.now(); if (!Z._sa || now - Z._sa > 6e5 || now < Z._sa) Z._vs = now; Z._sa = now; if (Z.isle || Z.slow(s) && s.lvl >= 10 || !L.length) return L; const u = s.stats.metUp; if (u && !s.goals.includes(u.id) && L.some(q => q.id === u.id)) return L.filter(q => q.id === u.id); if (s.lvl < 10 ? now - Z._vs < 6e5 || now >= (Z._lg || 0) && now - (Z._lg || 0) < 6e5 : u && now >= u.t /* c312: a clock that ran ahead */ && now - u.t < 36e5) return []; const q = L.find(q => all.indexOf(q) >= (slowJob ? 2 : 3)) /* c325: beside a short job only two goals are shown, a met one in third place waited an hour unseen */; if (!q) return []; s.stats.metUp = { id: q.id, t: now }; return [q]; })(all.filter(q => q.chk(s) && !pin.includes(q))) : []; acc.push(...met, ...pin, ...all.filter(q => !pin.includes(q) && !met.includes(q))); } return acc; }, []).map((g, i) => [g, Z.isle && !g.chk(s) && (/waterhole stor/.test(g.text) && Z.taleWhen && Z.taleWhen(s) !== 'now' || /guests? from home/.test(g.text) && Z.farWhen && Z.farWhen(s) !== 'now') ? 1 : 0, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(q => q[0]) /* c325 (council c323 Econ #2): a story and a guest that cannot come before tomorrow stood before 'Reach 4 habitat stars'; the first stars of the island came on its third day, 14 to 17 at once */ /* c186 (c184 FTUE #1): a goal you were working on keeps its slot when a level-up unlocks earlier goals; c189 (c188 QA #1): below L18 only, only goals whose own counter has risen since they were first shown (not Build/Expand, whose counter is your coins) */
    , fixed = full.slice(0, at(s, 38, 14) /* c288 (c287 Loop #1): at 40, half of the visits at levels 38 and 39 finished no card */ ? 1 : s.lvl >= 18 || slowJob ? 2 : 3); /* c234 (c233 Loop #1, Econ #1): from L40 the goals left take days, two of them and a rare hunt left 40–60% of the visits without anything finished */ /* c221 (c218 Loop #1): from L10 a player who comes once or twice a day gets a zoo job as the third card, so a visit has something to finish */
    { const was = Z._show && Z._show.s === s ? Z._show.ids : [], lost = s.lvl < 18 && was.length ? full.find(g => !fixed.includes(g) && was.includes(g.id) && /^(build|expand)/i.test(g.text) && !g.chk(s) && gfrac(g) >= .5) : null; if (lost) { const l = fixed.findIndex(g => /^reach level/i.test(g.text)), f = l >= 0 ? l : fixed.findIndex(g => /^find /i.test(g.text) && !was.includes(g.id)); /* a level is nothing one can do; else the new Find card waits */ if (f >= 0) fixed[f] = lost; } Z._show = { s, ids: fixed.map(g => g.id) }; } /* c298 (council c296 FTUE #1): what one saves for went away at 745 of 720 coins, because a Find card came before it */
    { const old = Array.isArray(s.stats.goalPin) ? s.stats.goalPin : []; s.stats.goalPin = s.lvl >= 18 ? [] : fixed.filter(pinnable).map(g => { const e = old.find(q => q && q.id === g.id); return { id: g.id, p0: e ? +e.p0 || 0 : gfrac(g) }; }); } // from L18 one slot is always a short zoo job (long late goals filled all 3 for days) // goals you can't start yet don't block slots: zoo jobs fill them
    Z._bronze = fixed.some(g => g.id === 'g5b') && !fixed.some(g => /litter|clean/i.test(g.text)); /* c294 */
    Z._fundShown = fixed.some(g => /^Fund \d+ wild/.test(g.text));
    if (!Array.isArray(s.jobs)) s.jobs = [];
    s.jobs = s.jobs.filter(j => { if (j && j.k === 'big' && j.ask && j.till && Z.now() > j.till && !s.decor.some(d => d.t === j.sp)) { const A = s.stats.bigAsk = Object(s.stats.bigAsk); A[j.sp] = (A[j.sp] || 0) + 1; s.stats.bigRest = Z.zooDay() + 2; return false; } if (j && j.k === 'trophy' && j.ask && j.till && Z.now() > j.till) { s.stats.trophyAsk = (s.stats.trophyAsk || 0) + 1; s.stats.trophyRest = Z.zooDay() + 3; return false; } if (j && j.k === 'hello') { if (j.day === Z.zooDay() && !(j.till && Z.now() > j.till)) return true; s.stats.helloDay = j.day; /* c255 (c254 QA #3): a card left from yesterday took today's with it */ return false; } if (!j || j.k !== 'help' || (j.day === Z.zooDay() && !(j.till && Z.now() > j.till && !(Z.social && Z.social.helpCount(s, j.sp)))) || (Z.social && Z.social.wasHelped(s, j.sp))) return true; s.stats.helpRest = Z.zooDay() + 3; return false; }); /* c249 (c248 Loop #2): a neighbour card lives one day; ignored, it stays away for three (it held the slot of litter and plinths for good) */
    s.jobs = s.jobs.filter(j => { const d = j && JOBS.find(d => d.k === j.k); return d && (!d.ok || d.ok(s) || d.stat(s, j) - j.base > 0); }); /* c94 QA #2: a started job is kept even if it no longer applies */ /* retired kinds and kinds that no longer apply drop out, but a finished job is kept until it pays */
    s.jobs.forEach(j => { const d = JOBS.find(d => d.k === j.k); if (d.pick && (d.stale ? d.stale(s, j) : !j.sp || (s.rares || []).includes(j.sp)) && d.stat(s, j) - j.base < j.n) { const np = d.pick(s); if (np && (np !== j.sp || d.stale)) { /* c91 QA #3: a rebuilt pen of the same kind resets too */ j.sp = np; const hh = s.habs.find(q => q.sp === np); j.hid = hh && hh.id; j.base = d.stat(s, j); if (d.pay) j.coins = Math.max(200, d.pay(s, j)); /* c88 QA #2: the reward follows the new pen */ } else if (!np && j.sp) j.dead = 1; } }); s.jobs = s.jobs.filter(j => !j.dead); /* c85 QA #2: nothing left to name: the job drops */ /* c79/c82 QA #2: no pair or a found rare re-picks the named pair */
    const capC = Math.min(Infinity, ...fixed.filter(g => g.r && g.r.coins).map(g => g.r.coins * .5));
    const vis = () => { const f = s.jobs.some(j => j.k === 'fund'), t = !!Z.isle && s.jobs.some(j => j.k === 'star'); return f || t ? fixed.filter(g => !(f && /^Fund \d+ wild/.test(g.text)) && !(t && /^Reach \d+ habitat stars$/.test(g.text)) /* c299 (council c296 Slop #2): on the island two of the three cards were the same star */) : fixed; }; // c128 Econ #1: one fund card at a time (the hidden goal still pays: checkGoals checks hidden goals from L18)
    const canJob = d => !(d.k === 'big' && last(d)) /* c267 (c266 Econ #1): only ever an invitation; refused, it stood before the plinth card for good */ && (!d.ok || d.ok(s)) && !s.jobs.some(j => j.k === d.k) && !(d.k === 'fund' && Z.now() - (s.stats.fundJobAt || 0) < 2 * 3600e3) /* c140 Loop #2: a fund job at most once per check-in */ && !(d.k === 'clean' && Z.now() - (s.stats.cleanJobAt || 0) < 2 * 3600e3 && fixed.length + s.jobs.length) /* c248 (c245 Loop #2): litter too, unless the list would be empty */;
    const last = d => d.last && !(d.k === 'big' && Z.openBig(s) && (Object(s.stats.bigAsk)[Z.openBig(s)] || 0) < 2 && Z.zooDay() >= (s.stats.bigRest || 0)) && !(d.k === 'trophy' && (s.stats.trophyAsk || 0) < 3 && Z.zooDay() >= (s.stats.trophyRest || 0) && !s.decor.some(q => q.t.startsWith('gs_'))) /* c260 (c257 Advocate #1): the first Trophy waited 17 days for its card; one visit, three times at most, so it holds no slot of someone who does not want it */; for (const k of ['trophy', 'big']) { const td = JOBS.find(d => d.k === k); if (!last(td)) s.jobs = s.jobs.filter(j => j.k !== k || j.ask || td.stat(s, j) > 0); } /* c261 (c260 QA #1): one from the rest days, or from an old save, is dealt again as an invitation; it stayed for good */ if (s.jobs.some(j => last(JOBS.find(d => d.k === j.k))) && JOBS.some(d => !last(d) && canJob(d))) s.jobs = s.jobs.filter(j => { const d = JOBS.find(q => q.k === j.k); return !last(d) || j.ask || d.stat(s, j) - j.base > 0; }); /* c222: a last-resort card gives way as soon as a real job can be offered, unless it is already under way */
    { const w = JOBS.find(d => d.k === (Z.isle ? 'water' : 'out' /* c309: at home the animal that is out */)); if (w && s.lvl >= 6 && !s.jobs.some(j => j.k === w.k) && w.fresh(s) && w.ok(s) && vis().length + s.jobs.length >= 3) { const i = ['rarebreed', 'star', 'clean', 'decor', 'fund'].map(k => s.jobs.findIndex(j => j.k === k && !j.ask && JOBS.find(d => d.k === k).stat(s, j) - j.base <= 0)).find(i => i >= 0); if (i >= 0) s.jobs.splice(i, 1); } } /* c295 (council c293 Loop #2): a card nobody has begun steps aside for the new scene of the day */
    if (fixed.length < 3 && s.lvl >= 6) { // jobs top the list up to 3
      while (vis().length + s.jobs.length < 3) { // c131 QA #2: count the cards actually shown (a hidden Fund-N goal left a slot empty)
        const can = JOBS.filter(canJob), all = can.some(d => !last(d)) ? can.filter(d => !last(d)) : s.lvl >= 41 ? can.slice(0, 1) : can /* c237: Trophy, then plinth, then litter */; if (!all.length) break; s.jobN = (s.jobN || 0) + 1; /* c243: only when a card is added */
        const cands = all.filter(d => d.k !== s.lastJobK).length ? all.filter(d => d.k !== s.lastJobK) : all, hi = (firstHelp(s) && can.find(d => d.k === 'help')) || can.find(d => (d.k === 'water' || d.k === 'out') && d.fresh(s)) /* c295; c309 */ || can.find(d => d.k === 'hello') || can.find(d => d.k === 'home') || can.find(d => (d.k === 'trophy' || d.k === 'big') && !last(d)) || (Z.visits(s) <= 1.5 && firstFam(s) && can.find(d => d.k === 'rarebreed')) /* c256 (c254 Advocate #1): once a day the first family's card came only every second day */, d = hi || cands[s.jobN % cands.length]; s.lastJobK = d.k; // never the same job twice in a row
        s.jobs.push({ ...(slowJob ? { slow: 1 } : {}), id: 'j' + s.jobN, k: d.k, sp: d.pick ? d.pick(s) : undefined, n: d.n(s), base: 0, coins: Math.max(200, Math.min(capC, Math.round((halfPay(d, s) ? .5 : 1) * (s.lvl >= (Z.isle ? 6 : 8) && s.lvl < 18 && !Z.slow(s) ? .4 : 1) * zooIncome(s) * Z.ECON.jobReward * ((Z.ECON.jobW || {})[d.k] ?? 1) / 100) * 100)), gems: s.jobN % 2, xp: Math.round((s.lvl >= (Z.isle ? 6 : 8) && s.lvl < 18 && !Z.slow(s) ? 0 /* c238: the extra card of levels 10 to 17 pays coins and gems; with XP day 14 came at level 26 */ : halfPay(d, s) ? .5 : 1) * (s.lvl >= 20 && Z.slow(s) ? 2 : 1) /* c227 (c224 Econ #2): one visit finishes few jobs, so a day without a star to buy came at L26 */ * Z.xpNeed(s.lvl) * (s.lvl >= 25 ? (Z.ECON.jobXpLate || .03) : s.lvl >= 20 ? .03 : (Z.ECON.jobXp || 0))) }); // a quick job never pays more than half the smallest open long goal
        { const nj = s.jobs[s.jobs.length - 1]; if (nj.sp) { const hh = s.habs.find(q => q.sp === nj.sp); nj.hid = hh && hh.id; } if (d.k === 'rarebreed' && firstFam(s) === nj.sp) nj.fam = 1; nj.base = d.stat(s, nj); if (Z.isle && d.k !== 'star' && s.jobs.some(j => j.k === 'star') && fixed.some(g => /^Reach \d+ habitat stars$/.test(g.text))) nj.xp = Math.round(nj.xp / 2); /* c299: the card that moves up for it; with all its XP the island was .8 of a level ahead on day 28 at six visits a day, without any .7 behind */ if (d.k === 'hello') { nj.base = 0; nj.at = Z.now(); nj.day = Z.zooDay(); nj.xp = 0; nj.ask = 1; } if ((d.k === 'trophy' || d.k === 'big') && !last(d)) nj.ask = 1; if (d.k === 'water') { nj.xp = 0; if (d.fresh(s)) nj.fresh = 1; /* c297: it brings something new */ } /* c295: once a day now, and coins only: with XP the island was .7 of a level ahead on day 28 */ if (d.k === 'out') { nj.xp = 0; nj.gems = 0; nj.fresh = 1; } /* c309 */ if (d.k === 'home') { nj.xp = 0; nj.day = Z.zooDay(); } /* c269: coins only; with XP level 50 came 1.1 days earlier */ if (d.k === 'help') { nj.base = 0; nj.day = Z.zooDay(); if (s.lvl < 41) { nj.xp = 0; nj.ask = 1; } } if (d.pay && (nj.sp || !d.pick)) nj.coins = Math.max(nj.coins, d.pay(s, nj)); if (s.lvl >= 20) { const hh = nj.sp && s.habs.find(q => q.sp === nj.sp), tc = d.k === 'star' && hh ? Z.upgradeCost(hh) : d.k === 'rarebreed' && nj.sp ? Z.breedCost(nj.sp) : d.k === 'fund' ? Z.fundCost('mid') : d.k === 'decor' || d.k === 'clean' ? 300 : d.k === 'trophy' ? zooIncome(s) * .25 : d.k === 'big' ? zooIncome(s) * .3 : d.k === 'help' ? zooIncome(s) * .04 : null; if (tc != null) nj.xp = Math.min(nj.xp, Math.max(50, Math.round(tc))); if (d.k === 'rarebreed' && (Z.slow(s) || s.lvl >= 18 /* c254 (c251 Econ #1): it was 25; every second card of week 2 paid a seventh of a star card; c243 (c239 Econ #3): it paid .6% of a round, a piece of litter 1% */)) { if (Z.slow(s)) nj.xp = Math.max(nj.xp, Math.round(Z.xpNeed(s.lvl) * .02)); else if (Z.visits(s) <= 3.5) nj.xp = Math.max(nj.xp, Math.ceil(Z.xpNeed(s.lvl) * .01)); /* c256 (c254 Econ #2) */ nj.coins = Math.max(nj.coins, Math.round(zooIncome(s) * .04 / 100) * 100); } /* c228 (c227 Loop #2): half of a casual player's late jobs paid 0.2% of a level */ } } /* c116 Econ #1: late job XP never exceeds 1 XP per coin its target costs (a 40-coin bunny pair no longer pays 360k XP) */ /* c82 QA #3: base counts the named pair */
      }
    }
    return vis().concat(s.jobs.map(jobGoal)).slice(0, 3);
  };
  /* c155 (owner 2026-12-07): the zoo grade — Bronze I … Diamond, from what the zoo has collected and how it looks */
  Z.GRADES = ['Bronze I', 'Bronze II', 'Bronze III', 'Silver I', 'Silver II', 'Silver III', 'Gold I', 'Gold II', 'Gold III', 'Platinum I', 'Platinum II', 'Platinum III', 'Diamond'];
  Z.GRADE_AT = [0, 15, 22, 30, 37, 44, 51, 58, 65, 72, 80, 88, 98]; /* c216 (c215 Econ #2, Loop #1): Diamond 95 → 98: with the nest plan the families row fills by day 21, and 97 still came on day 27.6 (a grade already reached is kept) */
  Z.gradeTier = i => ['bronze', 'silver', 'gold', 'platinum', 'diamond'][Math.min(4, Math.floor(i / 3))];
  Z.cleanliness = s => Math.max(0, 1 - (s.trash || []).length / 10); /* c156: 10 pieces = a dirty zoo */
  const STARCAP = {}; Z.starFull = () => STARCAP[Z.isle] || (STARCAP[Z.isle] = Z.starCapAt(Z.isle ? 30 : 45)); /* c275: each island has its own */
  Z.gradeParts = (s = Z.S) => { const N = Z.SPECIES.length, fam = s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length;
    return [['Album' /* c210 (c197 Slop #1): the album's count, as the Menu says 'Animal album · 41/45' ('Animals' meant 3 numbers) */, s.album.length / N, .25], ['Rare colours', (s.rares || []).length / Object.keys(Z.RARE).length, .2], ['Stars', Math.min(1, Z.totalStars(s) / Z.starFull()), .3], ['All-rare families', fam / Math.min(20, Object.keys(Z.RARE).length) /* c188 (c184 Econ #1 / Loop #2 / Advocate #3): 20 families fill the row (it scored against all 45 species: 3/10 on day 28) */, .1], ['Appeal', Math.min(1, Z.appeal(s) / Math.max(1, Z.appealNeed(s))), .05], ['Clean', Z.cleanliness(s), .1]]; };
  Z.gradePoints = (s = Z.S) => Z.gradeParts(s).reduce((n, [, v, w]) => n + Math.round(Math.min(1, v) * w * 100), 0); /* c157 (c156 Slop #1): the sum of the rows as shown */
  Z.gradeBest = (s = Z.S) => Number.isInteger(s.grade) ? Math.max(s.grade, Z.gradeIdx(Z.gradePoints(s))) : Z.gradeIdx(Z.gradePoints(s)); /* c157 (c156 council): what the HUD shows — the best grade reached; it never drops */
  Z.gradeIdx = p => { let i = 0; while (i + 1 < Z.GRADE_AT.length && p >= Z.GRADE_AT[i + 1]) i++; return i; };
  Z.gradeGems = i => 2 + i;
  Z.checkGrade = () => { if (Z.visiting) return; const s = Z.S, p = Z.gradePoints(s), g = Z.gradeIdx(p); if (!(s.gradePts >= p)) { const old = s.gradePts || 0; if (Z.socialDay && !Z.isle) Z.socialDay(s, old); /* c181: the block's base is your best before this gain */ s.gradePts = p; if (old) { const l = Z.landPts ? Z.landPts(s) : 0; Z.emit('gradepts', { old: old + (old >= 99 ? l : 0), p: p + l }); } } /* best points, for the ranking (c160: an event so the UI can say who you passed) */ if (!Number.isInteger(s.grade)) { s.grade = g; return; } if (g <= s.grade) return; let gems = 0; for (let k = s.grade + 1; k <= g; k++) gems += Z.gradeGems(k); s.gems += gems; const from = s.grade; s.grade = g; Z.emit('grade', { g, from, gems }); }; /* rewards once per grade: s.grade is the best reached */
  Z.checkGoals = () => {
    if (Z.visiting) return; /* c158 */
    const s0 = Z.S, act = Z.activeGoals(), hidden = s0.lvl < 18 ? [] : Z.GOALS.filter(g => !s0.goals.includes(g.id) && (!g.lvl || s0.lvl >= g.lvl) && (!g.after || s0.goals.includes(g.after)) && !act.includes(g)); // c34: met goals pay even when not on screen
    const kept = Z._kept && Z._kept.s === s0 ? [...new Set(Z._kept.L)].filter(g => !act.includes(g) && !hidden.includes(g) && !s0.goals.includes(g.id)) : []; Z._kept = null; /* c294 */
    for (const g of act.concat(kept, hidden)) if (g.chk(Z.S)) {
      const pay = Z.cardPay(g); /* c300 (council c299 QA #1): before the job leaves the list below; 'Welcome a baby' said 22,340 and paid 7,500 */
      if (g.job) { const jj = Z.S.jobs.find(j => j.id === g.id); if (jj && jj.k === 'fund') Z.S.stats.fundJobAt = Z.now(); if (jj && jj.k === 'clean') Z.S.stats.cleanJobAt = Z.now(); if (jj && jj.k === 'water') Z.S.stats.waterDay = Z.zooDay(); /* c295 */ if (jj && jj.k === 'home') Z.S.stats.homeDay = jj.day || Z.zooDay() /* c270 (c269 QA #1): the day of the card, not of the welcome; once a day it came every second day */; if (jj && jj.k === 'hello') { const t = Z.S.stats; t.helloDay = t.helloDone = Z.zooDay(); t.helloAt = Z.now(); t.helloW = +!!wildOf(jj.sp); } Z.S.jobs = Z.S.jobs.filter(j => j.id !== g.id); Z.S.stats.jobs = (Z.S.stats.jobs || 0) + 1; } else Z.S.goals.push(g.id);
      const r = g.r; Z.S.coins += pay; Z.S.gems += r.gems || 0;
      if (r.xp) Z.addXp(r.xp);
      Z._lg = Z.now(); if (/^g(39|40|41|47)$/.test(g.id)) Z.S.stats.fundDay = Z.zooDay(); /* c310 */ Z.emit('goal', { g, pay });
    }
    Z.checkGrade();
  };

  /* ---------- save ---------- */
  Z.noSave = false;
  Z.save = () => { if (Z.noSave) return; try { if (Z.R && Z.R.dock) Z.R.dock(); /* c275: where the jetty stands is part of the save */ if (Z.home) Z.home.gems = Z.S.gems; const j = JSON.stringify(Z.root()); localStorage.setItem(Z.SAVE_KEY, j); Z.lastSaved = j; } catch (e) {} }; /* c173: what this tab last wrote, to tell its own unsaved changes */ /* c158: during a visit, the player's own zoo is what is saved */
  Z.loadFailed = false;
  Z.parseSave = raw => Z.withIsle(0, () => { /* c166 (c165 QA #1): the same checks as a load, without touching the running zoo */ const S0 = Z.S, ns = Z.noSave, lf = Z.loadFailed; let ok = false, out = null; try { ok = loadRaw(raw, true); out = Z.S; } finally { Z.S = S0; Z.noSave = ns; Z.loadFailed = lf; } return ok ? out : null; });
  Z.load = () => {
    let raw = null;
    try { raw = localStorage.getItem(Z.SAVE_KEY); } catch (e) { return false; }
    const was = Z.isle; Z.setIsle(0); Z.home = null; /* c275: a save is read as the main zoo; whoever was on the other island goes back there */ const loaded = loadMain(raw); if (was && Z.S.isle2) Z.board(was); return loaded;
  };
  const loadMain = raw => {
    const ns = Z.noSave; let ok = loadRaw(raw, false); let newer = false; try { newer = JSON.parse(raw).v > 1; } catch (e) {} Z.newerSave = !ok && newer; /* c243 (c242 QA #3): an old cached page put the old copy in place of a newer zoo */ if (!ok && raw && !newer) try { const bak = localStorage.getItem(Z.SAVE_KEY + '-bak'); if (bak && Z.parseSave(bak)) { localStorage.setItem(Z.SAVE_KEY + '-bad', raw); Z.noSave = ns; Z.loadFailed = false; ok = loadRaw(bak, true); Z.restored = ok; } } catch (e) {} /* c240 (c239 Advocate #1): a copy was written at every load and never read; what could not be read is kept */ if (ok) Z.lastSaved = JSON.stringify(Z.S); return ok; /* c177 (c176 QA #1): the zoo as loaded (loading fills in fields), so a fresh load is not 'changed since saved' */
  };
  const loadRaw = (raw, dry) => {
    if (!raw) return false;
    const fail = () => { Z.noSave = true; Z.loadFailed = true; Z.S = Z.newState(); return false; }; // never overwrite what we could not read
    let s;
    try { s = JSON.parse(raw); } catch (e) { return fail(); }
    if (!s || typeof s !== 'object' || s.v !== 1 || !Array.isArray(s.habs)) return fail();
    let lost = false; try {
      clean(s);
      if (s.isle2 != null) { /* c275: the second island passes the same checks with its own lists; if it cannot be read, the main zoo is not lost with it */ const home = Z.S, read = q => Z.withIsle(1, () => { if (!q || typeof q !== 'object' || !Array.isArray(q.habs)) throw new Error('isle2'); clean(q); delete Z.S.isle2; Z.S.isle = 1; Z.S.nextId = Math.max(500001, Z.S.nextId); return Z.S; }); let two = null; try { two = read(s.isle2); } catch (e) { lost = true; if (!dry) try { localStorage.setItem(Z.SAVE_KEY + '-bad', raw); two = read(JSON.parse(localStorage.getItem(Z.SAVE_KEY + '-bak')).isle2); /* c276 (c275 QA #3) */ } catch (x) {} } Z.S = home; if (two) { two.gems = home.gems; home.isle2 = two; } else delete home.isle2; }
      if (!dry && !lost) try { localStorage.setItem(Z.SAVE_KEY + '-bak', raw); } catch (e) {} // back up only a save that loaded
      return true;
    } catch (e) { return fail(); }
  };
  const clean = s => {
      const S = Z.S = Object.assign(Z.newState(), s), fresh = Z.newState(); let refund = 0;
      const num = v => Number.isFinite(v), int = v => Number.isInteger(v);
      const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); // 'toString' etc. are not content
      const arr = (v, okf) => Array.isArray(v) ? v.filter(o => o && typeof o === 'object' && okf(o)) : [];
      // drop content this version no longer has (refund what was paid) and anything malformed
      S.habs = arr(S.habs, h => { if (has(Z.SP, h.sp) && int(h.x) && int(h.y)) return true; if (!has(Z.SP, h.sp) && num(+h.paid)) refund += +h.paid; return false; });
      S.decor = arr(S.decor, d => has(Z.DC, d.t) && int(d.x) && int(d.y)); for (const d of S.decor) if (d.pl !== undefined && !(Z.DC[d.t].gstat && (d.pl === 1 || d.pl === 2 || d.pl === 3))) delete d.pl;
      S.builds = arr(S.builds, b => { if (b && b.t === 'fund') { refund += 400000; return false; } return has(Z.BD, b.t) && int(b.x) && int(b.y); }); // the Conservation Centre building (cycle 12) became Wild projects in the Menu
      S.trash = arr(S.trash, t => num(t.x) && num(t.y)); { const W = S.wildAt && typeof S.wildAt === 'object' && !Array.isArray(S.wildAt) ? S.wildAt : {}; S.wildAt = {}; for (const w of (Z.WILDS || []).concat(Z.OWNW || [])) if (Array.isArray(W[w.id]) && num(W[w.id][0]) && num(W[w.id][1])) S.wildAt[w.id] = [W[w.id][0], W[w.id][1]]; } /* c234 (c233 QA): the wild visitors' homes */
      for (const b of S.builds) if (b.job && (typeof b.job !== 'object' || !has(Z.SP, b.job.r))) b.job = null;
      for (const b of S.builds) if (b.last != null && !(b.last && typeof b.last === 'object' && has(Z.SP, b.last.a) && has(Z.SP, b.last.b))) delete b.last; /* c215 */
      if (!S.inv || typeof S.inv !== 'object' || Array.isArray(S.inv)) S.inv = {};
      for (const k of Object.keys(S.inv)) if (!has(Z.SP, k) || !num(S.inv[k])) delete S.inv[k];
      if (!S.invRare || typeof S.invRare !== 'object' || Array.isArray(S.invRare)) S.invRare = {};
      for (const k of Object.keys(S.invRare)) if (!has(Z.RARE, k) || !num(S.invRare[k])) delete S.invRare[k]; else S.invRare[k] = Math.max(0, Math.min(S.inv[k] || 0, Math.floor(S.invRare[k])));
      S.rares = Array.isArray(S.rares) ? [...new Set(S.rares.filter(k => has(Z.RARE, k)))] : [];
      S.chunks = Array.isArray(S.chunks) ? [...new Set(S.chunks.filter(k => typeof k === 'string' && /^\d,\d$/.test(k)))] : fresh.chunks;
      if (!S.chunks.length) S.chunks = fresh.chunks;
      S.land = S.land && typeof S.land.key === 'string' && /^\d,\d$/.test(S.land.key) && num(S.land.end) && num(S.land.dur) && S.land.dur > 0 && S.land.dur <= Z.ECON.landTimeCap * 1000 && !S.chunks.includes(S.land.key) ? { key: S.land.key, end: S.land.end, dur: S.land.dur } : null;
      if (!Array.isArray(S.goals)) S.goals = []; if (!S.stats || !S.stats.newG) { for (const g of Z.GOALS) if (/^n_/.test(g.id) && Array.isArray(S.habs) && S.habs.some(h => h && 'n_' + h.sp === g.id) && !S.goals.includes(g.id)) S.goals.push(g.id); if (S.stats) S.stats.newG = 1; } /* c310: what an older zoo has already built is not paid again */ for (const [a, L] of [['g16', ['g16a', 'g16b', 'g16c']] /* c291, c294 */, ['g31', ['g31p', 'g31q']], ['g36', ['g36p']], ['g12', ['g12d', 'g12e']] /* c251 */]) if (S.goals.includes(a)) for (const g of L) if (!S.goals.includes(g)) S.goals.push(g); /* c238: the new steps count as done in older zoos */ if (Z.isle && !Object(S.stats).skG) { const w = S.stats && Object.keys(Object(S.stats.wl)).length || 0; for (const g of Z.GOALS) if ((g.bone || /^a_wild(8|12|18|21)$/.test(g.id)) && !S.goals.includes(g.id) && (g.bone ? g.chk(S) : +g.id.slice(6) <= w)) S.goals.push(g.id); if (S.stats) S.stats.skG = 1; } if (Z.isle && S.goals.includes('a_star5') && !S.goals.includes('a_star4')) S.goals.push('a_star4'); /* c313 */ /* c311: their gems were paid */
      S.jobs = arr(S.jobs, j => typeof j.id === 'string' && (j.k === 'litter' || Z.JOBS.some(d => d.k === j.k)) /* c52 QA #2: every job kind survives a reload */ && num(j.n) && num(j.base) && num(j.coins) && num(j.gems)); for (const j of S.jobs) if (j.k === 'collect') j.n = Math.min(j.n, 60);
      S.album = Array.isArray(S.album) ? [...new Set(S.album.filter(k => has(Z.SP, k)))] : [];
      if (S.social != null) { const so = S.social; if (!so || typeof so !== 'object' || Array.isArray(so)) delete S.social; else { if (typeof so.name !== 'string' || !/^[A-Za-z0-9 ]{3,20}$/.test(so.name)) so.name = 'My Zoo'; for (const k of ['helped', 'gifted']) { if (!so[k] || typeof so[k] !== 'object' || Array.isArray(so[k])) so[k] = {}; for (const z of Object.keys(so[k])) if (!int(so[k][z])) delete so[k][z]; } so.inbox = arr(so.inbox, q => typeof q.id === 'string' && /^(gift|help|care)$/.test(q.kind)); if (!int(so.inboxDay)) so.inboxDay = 0; { const zd = Z.zooDay(); for (const k of ['helped', 'gifted']) for (const z of Object.keys(so[k])) if (so[k][z] > zd) so[k][z] = zd; if (so.inboxDay > zd) so.inboxDay = zd; if (so.tryDay != null && (!int(so.tryDay) || so.tryDay > zd)) so.tryDay = 0; /* c202: the day's rare try */ if (so.seenDay != null && (!int(so.seenDay) || so.seenDay > zd)) so.seenDay = 0; /* c215: Neighbours opened today */ } /* c185: marks from the old UTC day can sit a day ahead */ if (so.nbDay != null && !(so.nbDay && typeof so.nbDay === 'object' && int(so.nbDay.z) && num(so.nbDay.b) && num(so.nbDay.d))) delete so.nbDay; /* c183: {z: zoo day, b: best, d: play days} */ if (so.kids != null) so.kids = arr(so.kids, q => typeof q.sp === 'string' && !!Z.SP[q.sp] && /^n([1-9]|1[0-3])$/.test(q.z)).slice(-15); for (const k of ['lateN', 'first', 'wins', 'raceDay']) if (so[k] != null && !(int(so[k]) && so[k] >= 0)) delete so[k]; if (so.news != null && !/^n\d{1,2}$/.test(so.news)) delete so.news; if (so.ros != null && !(Array.isArray(so.ros) && so.ros.length === 5 && new Set(so.ros).size === 5 && so.ros.every(q => /^n([1-9]|1[0-3])$/.test(q)))) delete so.ros; /* c270 (c269 QA #3) */ for (const k of ['nb', 'passed']) { if (so[k] == null) continue; if (typeof so[k] !== 'object' || Array.isArray(so[k])) { delete so[k]; continue; } for (const z of Object.keys(so[k])) if (!num(so[k][z]) || so[k][z] < 0 || so[k][z] > 400 /* c274 */) delete so[k][z]; } /* c176: shown neighbour points and passed marks */ } } /* c158 social */
      for (const k of ['coins', 'xp', 'lvl', 'gems', 'nextId', 'lastTrash', 'created']) if (!num(S[k])) S[k] = fresh[k];
      { // c26: one habitat per species. Older saves may hold several: keep the best (stars, then rare), sell the rest
        const best = {}, rareMax = {}; for (const h of S.habs) { h.stars = int(h.stars) && h.stars > 0 ? h.stars : 0; h.rare = num(h.rare) ? Math.max(0, Math.floor(h.rare)) : 0; rareMax[h.sp] = Math.max(rareMax[h.sp] || 0, h.rare); const b = best[h.sp]; if (!b || (h.stars || 0) > (b.stars || 0) || ((h.stars || 0) === (b.stars || 0) && (h.rare || 0) > (b.rare || 0))) best[h.sp] = h; }
        S.habs = S.habs.filter(h => { if (best[h.sp] === h) { h.rare = Math.max(h.rare, rareMax[h.sp] ? 1 : 0); return true; } S.coins += Math.floor((num(h.paid) && h.paid > 0 ? h.paid : 0) * C.sellRefund); return false; }); // duplicates are sold for you, at the normal sell price
      }
      for (const h of S.habs) {
        if (!int(h.stars) || h.stars < 0) h.stars = 0; if (!int(h.n) || h.n < 1) h.n = 1; if (!num(h.paid) || h.paid < 0) h.paid = Z.SP[h.sp].hybrid ? 0 : Z.habCost(h.sp) + Z.SP[h.sp].cost * (h.n - 1); if (h.stars > Z.MAX_STARS + 8) h.stars = Z.MAX_STARS + 8; /* c148: ★13 at L40 */ /* c103: ★10 at L32; c146 Econ #2c: ★11 opens at L35, so a ★11 pen no longer loses a star on reload */ if (!num(h.starPaid) || h.starPaid < 0) h.starPaid = 0; /* c100 QA #3 */ /* c52 QA #1: ★9 is the ceiling since c51 */ /* stars a player owns are kept when tier caps change (c16: refunding them gave +8M on an old save); caps apply only to new upgrades */ if (!int(h.n) || h.n < 1) h.n = 1; if (h.n > Z.habCap(h)) { const v = (h.n - Z.habCap(h)) * Z.SP[h.sp].cost; S.coins += v; h.paid = Math.max(0, h.paid - v); h.n = Z.habCap(h); } if (!num(h.last)) h.last = Z.now();
        if (!num(h.paid)) h.paid = Z.SP[h.sp].hybrid ? 0 : Z.habCost(h.sp) + Z.SP[h.sp].cost * (h.n - 1);
        h.kids = Array.isArray(h.kids) ? h.kids.filter(num).slice(0, h.n) : []; if (h.kr !== 1 || !h.kids.length) delete h.kr;
        h.rare = num(h.rare) ? Math.max(0, Math.min(h.n, Math.floor(h.rare))) : 0; if (h.coat !== 'n') delete h.coat;
        if (h.n > Z.habCap(h)) { const x = h.n - Z.habCap(h), c = Z.SP[h.sp].hybrid ? 0 : Z.SP[h.sp].cost * Math.max(0, x - (h.kids || []).length); S.coins += c; /* only bought animals are refunded */ h.paid = Math.max(0, h.paid - c); h.n = Z.habCap(h); h.rare = Math.min(h.rare, h.n); h.kids = h.kids.slice(-h.n); } // c25: one animal per habitat; extra animals are refunded at full price
        if (!S.album.includes(h.sp)) S.album.push(h.sp);
      }
      S.coins += refund;
      S.stats = Object.assign(fresh.stats, s.stats && typeof s.stats === 'object' ? s.stats : {}); { const st = S.stats, own = new Set(S.chunks); if (st.wl != null) { const L = Object(st.wl), o = {}, q = {}; for (const k of Object.keys(L)) if (own.has(k) && Number.isInteger(L[k]) && Z.WLAND[L[k]]) o[k] = L[k]; for (const k of Object.keys(Object(st.wlr))) if (o[k] != null) q[k] = [1, 2, 3].includes(st.wlr[k]) ? st.wlr[k] : 1; st.wl = o; st.wlr = q; } if (st.wlPts != null && !(Number.isInteger(st.wlPts) && st.wlPts >= 0)) st.wlPts = 0; if (st.wlPick != null && !(Number.isInteger(st.wlPick) && Z.WLAND[st.wlPick])) st.wlPick = null; } /* c273 (c272 QA #1): odd wild land blocked the projects for good */ if (!(S.goals || []).includes('g44')) delete S.stats.rfBase; /* c264: saves of c261 to c263 hold a 0 that came too early */
      S.stats.wildPlaced = Math.max(+S.stats.wildPlaced || 0, (Array.isArray(S.decor) ? S.decor : []).filter(d => d && Z.DC[d.t] && Z.DC[d.t].wild).length); /* c67 QA #2: old saves keep their cap */
      S.pity = S.pity && typeof S.pity === 'object' ? Object.fromEntries(Object.entries(S.pity).filter(([k, v]) => has(Z.RARE, k) && int(v) && v >= 0).map(([k, v]) => [k, Math.min(v, Z.PITY)])) : {};
      { const seen = new Set(); S.stats.goalPin = (Array.isArray(S.stats.goalPin) ? S.stats.goalPin : []).filter(e => e && typeof e.id === 'string' && Z.GOALS.some(g => g.id === e.id) && !seen.has(e.id) && seen.add(e.id)).slice(0, 3).map(e => ({ id: e.id, p0: num(+e.p0) ? Math.max(0, Math.min(1, +e.p0)) : 0 })); } /* c189 (c188 QA #1): known ids, once each, at most 3 */
      S.stats.fund = Math.max(0, Math.floor(+S.stats.fund || 0)); if (S.stats.fundPts != null) S.stats.fundPts = Math.max(S.stats.fund, Math.floor(+S.stats.fundPts || 0)); S.stats.fundCoins = Math.max(0, +S.stats.fundCoins || 0);
      Z.clampClocks();
  };
  Z.oldZoo = () => { try { const o = Z.parseSave(localStorage.getItem(Z.SAVE_KEY + '-old')); return o && o.lvl >= 5 ? o : null; } catch (e) { return null; } }; /* c240: the zoo before 'Start a new zoo'; c245 (c242 Advocate #3): c246 (c245 QA #1, Advocate #3): offered whenever there is one; the lower of the two had no way back */
  Z.backToOld = () => { if (Z.isle) Z.board(0); const o = Z.oldZoo(); if (!o) return false; Z.swapAt = Date.now(); const was = Z.S; try { if (was.lvl >= 5) localStorage.setItem(Z.SAVE_KEY + '-old', JSON.stringify(was)); else localStorage.removeItem(Z.SAVE_KEY + '-old'); } catch (e) { return false; } /* they change places; one below level 5 is not kept */ Z.S = o; Z.clampClocks(); Z.ver++; Z.save(); Z.emit('reset'); return true; };
  Z.reset = () => { if (Z.isle) Z.board(0); Z.swapAt = Date.now(); const o = Z.oldZoo(); if (!Z.noSave && Z.S.lvl >= 5 && !(o && o.lvl > Z.S.lvl) /* never over a higher one */) try { localStorage.setItem(Z.SAVE_KEY + '-old', JSON.stringify(Z.S)); } catch (e) {} Z.S = Z.newState(); Z.save(); Z.emit('reset'); };
  // a device clock moved backwards must not freeze timers
  Z.clampClocks = () => { if (Z.S.stats && Z.S.stats.landAt > Z.now()) Z.S.stats.landAt = Z.now(); /* c313 */ { const u = Z.S.stats && Z.S.stats.metUp; if (u && !(u.t <= Z.now())) Z.S.stats.metUp = null; } /* c312 */ if (Z.S.stats && Z.S.stats.helpRest > Z.zooDay() + 3) Z.S.stats.helpRest = Z.zooDay() + 3; /* c252: a clock that ran ahead */ for (const [k, n] of [['bigRest', 2], ['trophyRest', 3]]) if (Z.S.stats && Z.S.stats[k] > Z.zooDay() + n) Z.S.stats[k] = Z.zooDay() + n; /* c267 (c266 QA) */
    const s = Z.S, now = Z.now();
    for (const h of s.habs) { if (h.last > now) h.last = now; if (h.kids) h.kids = h.kids.map(k => Math.min(k, now)); } // babies too (clock moved back)
    for (const b of s.builds) if (b.job && b.job.start > now) b.job.start = now;
    if (s.lastTrash > now) s.lastTrash = now;
    if (s.land && s.land.end - now > s.land.dur) s.land.end = now + s.land.dur; // land too
  };
  Z.tick = () => { if (Z.visiting) return; Z.clampClocks(); Z.spawnTrash(); Z.growUp(); Z.landTick(); }; /* c158: a visited zoo is a still picture */
})(window.Z);
