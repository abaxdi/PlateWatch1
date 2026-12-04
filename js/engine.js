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
      chunks: C.startChunks.slice(), habs: [], decor: [], builds: [], trash: [],
      inv: {}, goals: [], album: [], nextId: 1, lastTrash: t, created: t,
      stats: { collects: 0, trash: 0, bred: 0, coinsEarned: 0, stars: 0 },
      tut: 0,
    };
  };
  Z.S = Z.newState();

  /* ---------- helpers ---------- */
  Z.count = (s, sp) => s.habs.reduce((n, h) => n + (h.sp === sp ? h.n : 0), 0);
  Z.totalStars = s => s.habs.reduce((n, h) => n + (h.stars || 0), 0);
  Z.appeal = s => s.decor.reduce((n, d) => n + Z.DC[d.t].appeal, 0);
  // appeal needed for the full bonus grows with the zoo (6 per habitat, at least 30)
  Z.appealNeed = s => Math.max(30, 6 * s.habs.length);
  Z.incomeMult = s => 1 + Math.min(1, Z.appeal(s) / Z.appealNeed(s)) * C.appealIncomeAt100;
  // repeated habitats of one species earn less: -10% per extra habitat, floor 60% (applies to all of them)
  Z.repeatMult = (s, sp) => Math.max(0.6, 1 - 0.1 * (s.habs.filter(h => h.sp === sp).length - 1));
  Z.habCost = sp => Math.round(Z.SP[sp].cost * C.habPriceMult);
  // a Nursery baby needs a pen: starting a NEW habitat with it costs the habitat part of the price (babies are not free habitats)
  Z.penFee = sp => Math.round(Z.SP[sp].cost * (C.habPriceMult - 1));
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
      if ((zone === 'ocean') !== Z.isWater(i)) return false;
      const o = g[j * C.mapW + i];
      if (o && o !== ignore) return false;
    }
    return true;
  };

  Z.findSpot = (w, h, zone) => {
    const cx = zone === 'ocean' ? 22 : 10, cy = 10; let best = null, bd = 1e9;
    for (let y = 0; y <= C.mapH - h; y++) for (let x = 0; x <= C.mapW - w; x++) {
      const d = Math.abs(x + w / 2 - cx) + Math.abs(y + h / 2 - cy);
      if (d < bd && Z.canPlace(x, y, w, h, zone)) { bd = d; best = { x, y }; }
    }
    return best;
  };

  /* ---------- progression ---------- */
  Z.addXp = n => {
    const s = Z.S; s.xp += n;
    while (s.xp >= Z.xpNeed(s.lvl)) {
      s.xp -= Z.xpNeed(s.lvl); s.lvl++;
      const g = C.gemsPerLevel + (s.lvl % 5 === 0 ? C.gemsEvery5 : 0);
      s.gems += g;
      const unlocks = [...Z.SPECIES.filter(p => p.lvl === s.lvl && !p.hybrid).map(p => p.name),
        ...Z.DECOR.filter(p => p.lvl === s.lvl).map(p => p.name), ...Z.BUILDINGS.filter(p => p.lvl === s.lvl).map(p => p.name)];
      Z.emit('levelup', { lvl: s.lvl, gems: g, unlocks });
    }
  };
  const pay = (coins, gems) => {
    const s = Z.S;
    if ((coins || 0) > s.coins) return 'Not enough coins';
    if ((gems || 0) > s.gems) return 'Not enough gems';
    s.coins -= coins || 0; s.gems -= gems || 0; return null;
  };
  const ok = (extra) => Object.assign({ ok: true }, extra);
  const no = err => ({ ok: false, err });

  /* ---------- actions (UI and bot both use these) ---------- */
  Z.buyHabitat = (sp, x, y, free) => {
    const p = Z.SP[sp], s = Z.S;
    if (!p) return no('Unknown animal');
    if (!free && (p.hybrid || p.lvl > s.lvl)) return no('Locked');
    if (free && !(s.inv[sp] > 0)) return no('None to place');
    if (!Z.canPlace(x, y, p.w, p.h, p.zone)) return no("Can't build there");
    const cost = free ? Z.penFee(sp) : Z.habCost(sp);
    { const e = pay(cost); if (e) return no(e); }
    if (free) s.inv[sp]--;
    const h = { id: s.nextId++, sp, x, y, n: 1, stars: 0, paid: cost, last: Z.now() };
    if (!s.habs.length && !s.stats.collects) h.last = Z.now() - (p.cyc - 5) * 1000; // first habitat pays in 5s
    s.habs.push(h); clearTrashUnder(x, y, p.w, p.h);
    if (!s.album.includes(sp)) s.album.push(sp); // the Animal Album keeps every species you ever owned
    if (!free) Z.addXp(Math.ceil(Z.habCost(sp) * Z.ECON.xpPerCoinSpent));
    Z.emit('built', { hab: h }); Z.checkGoals();
    return ok({ hab: h });
  };
  Z.addAnimal = (hid, free) => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    const p = Z.SP[h.sp];
    if (h.n >= Z.habCap(h)) return no('Habitat is full');
    if (free) { if (!(Z.S.inv[h.sp] > 0)) return no('None in storage'); Z.S.inv[h.sp]--; }
    else { if (p.hybrid) return no('Only from the Nursery'); const e = pay(p.cost); if (e) return no(e); h.paid = (h.paid || 0) + p.cost; }
    h.n++; if (!free) Z.addXp(Math.ceil(p.cost * Z.ECON.xpPerCoinSpent));
    Z.emit('added', { hab: h }); Z.checkGoals(); return ok();
  };
  Z.collect = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if (!Z.habReady(h)) return no('Not ready');
    const p = Z.SP[h.sp], s = Z.S;
    const coins = Math.round(p.inc * h.n * Z.incomeMult(s) * Z.starMult(h) * Z.repeatMult(s, h.sp)), xp = p.xp * h.n;
    s.coins += coins; s.stats.coinsEarned += coins; s.stats.collects++; h.last = Z.now();
    Z.addXp(xp); Z.emit('collect', { hab: h, coins, xp }); Z.checkGoals();
    return ok({ coins, xp });
  };
  Z.collectAll = () => {
    let coins = 0, xp = 0, n = 0; const each = [];
    for (const h of Z.S.habs) if (Z.habReady(h)) { const r = Z.collect(h.id); if (r.ok) { coins += r.coins; xp += r.xp; n++; each.push({ h, coins: r.coins }); } }
    return ok({ coins, xp, n, each });
  };
  /* ---------- habitat stars (late-game coin sink) ---------- */
  Z.MAX_STARS = 5;
  Z.starMult = h => 1 + (h.stars || 0) * 0.25;
  Z.habCap = h => { const c = Z.SP[h.sp].cap, b = Math.floor(c / 3); return c + ((h.stars || 0) >= 2 ? b : 0) + ((h.stars || 0) >= 4 ? b : 0); };
  Z.upgradeCost = h => Math.round((Z.SP[h.sp].hybrid ? Z.SP[h.sp].cost * 1.5 : Z.habCost(h.sp)) * Math.pow(2, (h.stars || 0) + 1));
  Z.upgradeHab = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if ((h.stars || 0) >= Z.MAX_STARS) return no('Already 5 stars');
    const c = Z.upgradeCost(h), e = pay(c); if (e) return no(e);
    h.stars = (h.stars || 0) + 1; h.paid = (h.paid || 0) + c; Z.S.stats.stars = (Z.S.stats.stars || 0) + 1;
    Z.addXp(Math.ceil(c * Z.ECON.xpPerCoinSpent));
    Z.emit('upgraded', { hab: h }); Z.checkGoals(); return ok({ stars: h.stars });
  };
  Z.sell = (kind, id) => {
    const s = Z.S, list = kind === 'hab' ? s.habs : kind === 'decor' ? s.decor : s.builds;
    const i = list.findIndex(o => o.id === id); if (i < 0) return no('Not found');
    const o = list[i];
    if (kind === 'build' && o.job) return no('Nursery is busy');
    // refund only what was actually paid (free nursery babies are worth nothing when sold)
    let v = kind === 'hab' ? (o.paid != null ? o.paid : Z.habCost(o.sp) + Z.SP[o.sp].cost * (o.n - 1))
      : kind === 'decor' ? Z.DC[o.t].cost : Z.BD[o.t].cost;
    v = Math.round(v * C.sellRefund); s.coins += v; list.splice(i, 1);
    Z.emit('sold', { kind, coins: v }); return ok({ coins: v });
  };
  Z.move = (kind, id, x, y) => {
    const s = Z.S, list = kind === 'hab' ? s.habs : kind === 'decor' ? s.decor : s.builds;
    const o = list.find(q => q.id === id); if (!o) return no('Not found');
    const d = kind === 'hab' ? Z.SP[o.sp] : kind === 'decor' ? Z.DC[o.t] : Z.BD[o.t];
    if (!Z.canPlace(x, y, d.w, d.h, d.zone || 'land', o)) return no("Can't move there");
    o.x = x; o.y = y; Z.moveTick++; clearTrashUnder(x, y, d.w, d.h); Z.emit('moved', {}); return ok();
  };
  Z.buyDecor = (t, x, y) => {
    const d = Z.DC[t]; if (!d) return no('Unknown');
    if (d.lvl > Z.S.lvl) return no('Locked');
    if (!Z.canPlace(x, y, d.w, d.h, 'land')) return no("Can't build there");
    const e = pay(d.cost); if (e) return no(e);
    const o = { id: Z.S.nextId++, t, x, y }; Z.S.decor.push(o); clearTrashUnder(x, y, d.w, d.h);
    Z.addXp(d.xp); Z.emit('decor', { o }); Z.checkGoals(); return ok({ o });
  };
  Z.buyBuilding = (t, x, y) => {
    const d = Z.BD[t]; if (!d) return no('Unknown');
    if (d.lvl > Z.S.lvl) return no('Locked');
    if (Z.S.builds.filter(b => b.t === t).length >= d.max) return no('You already have one');
    if (!Z.canPlace(x, y, d.w, d.h, 'land')) return no("Can't build there");
    const e = pay(d.cost); if (e) return no(e);
    const o = { id: Z.S.nextId++, t, x, y, job: null }; Z.S.builds.push(o); clearTrashUnder(x, y, d.w, d.h);
    Z.addXp(d.xp); Z.emit('building', { o }); Z.checkGoals(); return ok({ o });
  };

  /* ---------- expansion ---------- */
  Z.chunkBuyable = key => {
    const s = Z.S; if (typeof key !== 'string' || !/^\d,\d$/.test(key) || s.chunks.includes(key)) return false;
    const [cx, cy] = key.split(',').map(Number);
    if (cx < 0 || cy < 0 || cx >= C.mapW / C.chunk || cy >= C.mapH / C.chunk) return false;
    return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => s.chunks.includes((cx + a) + ',' + (cy + b)));
  };
  Z.buyChunk = key => {
    if (!Z.chunkBuyable(key)) return no('Not next to your zoo');
    const [cx, cy] = key.split(',').map(Number), info = Z.chunkInfo(cx, cy);
    if (info.lvl > Z.S.lvl) return no('Reach level ' + info.lvl);
    const e = pay(info.cost); if (e) return no(e);
    Z.S.chunks.push(key); Z.addXp(Math.ceil(info.cost * Z.ECON.xpPerCoinSpent));
    Z.emit('expand', { key, ocean: info.ocean }); Z.checkGoals(); return ok();
  };

  /* ---------- breeding ---------- */
  Z.ownedSpecies = () => [...new Set(Z.S.habs.map(h => h.sp))];
  Z.breedResult = (a, b) => {
    if (a === b) return a;
    const hy = Z.HYBRIDS.find(q => (q.a === a && q.b === b) || (q.a === b && q.b === a));
    return hy ? hy.r : null;
  };
  Z.breedCost = r => Math.round(Z.SP[r].cost * 0.25);
  Z.breedTime = r => Math.round(Math.max(120, Z.SP[r].cyc * 0.6) * (Z.SP[r].hybrid ? 2 : 1));
  Z.canBreed = (a, b) => {
    if (!a || !b) return 'Pick two parents';
    const r = Z.breedResult(a, b); if (!r) return 'These two cannot have a baby together';
    if (a === b && Z.count(Z.S, a) < 2) return 'You need two ' + Z.SP[a].name + 's';
    if (Z.count(Z.S, a) < 1 || Z.count(Z.S, b) < 1) return 'You need both parents in your zoo';
    if (Z.SP[r].zone !== Z.SP[a].zone && Z.SP[r].zone !== Z.SP[b].zone) return 'Wrong zone';
    return null;
  };
  Z.startBreed = (bid, a, b) => {
    const n = Z.S.builds.find(q => q.id === bid && q.t === 'nursery'); if (!n) return no('No nursery');
    if (n.job) return no('Nursery is busy');
    const err = Z.canBreed(a, b); if (err) return no(err);
    const r = Z.breedResult(a, b), e = pay(Z.breedCost(r)); if (e) return no(e);
    n.job = { a, b, r, start: Z.now(), dur: Z.breedTime(r) * 1000 };
    Z.emit('breed', { n }); return ok({ r });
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
    const r = n.job.r; n.job = null; Z.S.stats.bred++;
    const room = Z.S.habs.find(h => h.sp === r && h.n < Z.habCap(h));
    if (room) { room.n++; Z.emit('baby', { sp: r, placed: true }); }
    else { Z.S.inv[r] = (Z.S.inv[r] || 0) + 1; Z.emit('baby', { sp: r, placed: false }); }
    Z.addXp(Z.SP[r].xp * 3); Z.checkGoals(); return ok({ r });
  };
  Z.rushHab = hid => {
    const h = Z.S.habs.find(q => q.id === hid); if (!h) return no('No habitat');
    if (Z.habReady(h)) return no('Already ready');
    const e = pay(0, Z.rushCost(Z.habLeft(h))); if (e) return no(e);
    h.last -= Z.SP[h.sp].cyc * 1000; return ok();
  };

  /* ---------- litter ---------- */
  function clearTrashUnder(x, y, w, h) {
    Z.S.trash = Z.S.trash.filter(t => !(t.x >= x && t.y >= y && t.x < x + w && t.y < y + h));
  }
  Z.spawnTrash = () => {
    const s = Z.S, now = Z.now();
    let n = Math.floor((now - s.lastTrash) / (C.trashEverySec * 1000));
    if (n <= 0) return;
    s.lastTrash += n * C.trashEverySec * 1000;
    n = Math.min(n, C.trashMax - s.trash.length);
    for (let k = 0; k < n; k++) {
      for (let tries = 0; tries < 40; tries++) {
        const x = Math.floor(Math.random() * C.oceanX), y = Math.floor(Math.random() * C.mapH);
        if (Z.unlocked(x, y) && !Z.objectAt(x, y) && !s.trash.some(t => t.x === x && t.y === y)) {
          s.trash.push({ id: s.nextId++, x, y, k: Math.floor(Math.random() * 3) }); break;
        }
      }
    }
  };
  Z.cleanTrash = id => {
    const s = Z.S, i = s.trash.findIndex(t => t.id === id); if (i < 0) return no('Gone');
    s.trash.splice(i, 1); const c = 5 + s.lvl * 3;
    s.coins += c; s.stats.trash++; Z.addXp(1);
    Z.emit('trash', { coins: c }); Z.checkGoals(); return ok({ coins: c });
  };

  /* ---------- goals ---------- */
  Z.activeGoals = () => Z.GOALS.filter(g => !Z.S.goals.includes(g.id)).slice(0, 3);
  Z.checkGoals = () => {
    for (const g of Z.activeGoals()) if (g.chk(Z.S)) {
      Z.S.goals.push(g.id);
      const r = g.r; Z.S.coins += r.coins || 0; Z.S.gems += r.gems || 0;
      if (r.xp) Z.addXp(r.xp);
      Z.emit('goal', { g });
    }
  };

  /* ---------- save ---------- */
  Z.noSave = false;
  Z.save = () => { if (Z.noSave) return; try { localStorage.setItem(Z.SAVE_KEY, JSON.stringify(Z.S)); } catch (e) {} };
  Z.loadFailed = false;
  Z.load = () => {
    let raw = null;
    try { raw = localStorage.getItem(Z.SAVE_KEY); } catch (e) { return false; }
    if (!raw) return false;
    const fail = () => { Z.noSave = true; Z.loadFailed = true; Z.S = Z.newState(); return false; }; // never overwrite what we could not read
    let s;
    try { s = JSON.parse(raw); } catch (e) { return fail(); }
    if (!s || typeof s !== 'object' || s.v !== 1 || !Array.isArray(s.habs)) return fail();
    try {
      const S = Z.S = Object.assign(Z.newState(), s), fresh = Z.newState(); let refund = 0;
      const num = v => Number.isFinite(v);
      const arr = (v, okf) => Array.isArray(v) ? v.filter(o => o && typeof o === 'object' && okf(o)) : [];
      // drop content this version no longer has (refund what was paid) and anything malformed
      S.habs = arr(S.habs, h => { if (Z.SP[h.sp] && num(h.x) && num(h.y)) return true; if (!Z.SP[h.sp]) refund += +h.paid || 0; return false; });
      S.decor = arr(S.decor, d => Z.DC[d.t] && num(d.x) && num(d.y));
      S.builds = arr(S.builds, b => Z.BD[b.t] && num(b.x) && num(b.y));
      S.trash = arr(S.trash, t => num(t.x) && num(t.y));
      for (const b of S.builds) if (b.job && (typeof b.job !== 'object' || !Z.SP[b.job.r])) b.job = null;
      if (!S.inv || typeof S.inv !== 'object' || Array.isArray(S.inv)) S.inv = {};
      for (const k of Object.keys(S.inv)) if (!Z.SP[k] || !num(S.inv[k])) delete S.inv[k];
      S.chunks = Array.isArray(S.chunks) ? [...new Set(S.chunks.filter(k => typeof k === 'string' && /^\d,\d$/.test(k)))] : fresh.chunks;
      if (!S.chunks.length) S.chunks = fresh.chunks;
      if (!Array.isArray(S.goals)) S.goals = [];
      if (!Array.isArray(S.album)) S.album = [];
      for (const k of ['coins', 'xp', 'lvl', 'gems', 'nextId', 'lastTrash', 'created']) if (!num(S[k])) S[k] = fresh[k];
      for (const h of S.habs) {
        if (!num(h.n) || h.n < 1) h.n = 1; if (!num(h.stars)) h.stars = 0; if (!num(h.last)) h.last = Z.now();
        if (h.paid == null) h.paid = Z.SP[h.sp].hybrid ? 0 : Z.habCost(h.sp) + Z.SP[h.sp].cost * (h.n - 1);
        if (!S.album.includes(h.sp)) S.album.push(h.sp);
      }
      S.coins += refund;
      S.stats = Object.assign(fresh.stats, s.stats && typeof s.stats === 'object' ? s.stats : {});
      Z.clampClocks();
      try { localStorage.setItem(Z.SAVE_KEY + '-bak', raw); } catch (e) {} // back up only a save that loaded
      return true;
    } catch (e) { return fail(); }
  };
  Z.reset = () => { Z.S = Z.newState(); Z.save(); Z.emit('reset'); };
  // a device clock moved backwards must not freeze timers
  Z.clampClocks = () => {
    const s = Z.S, now = Z.now();
    for (const h of s.habs) if (h.last > now) h.last = now;
    for (const b of s.builds) if (b.job && b.job.start > now) b.job.start = now;
    if (s.lastTrash > now) s.lastTrash = now;
  };
  Z.tick = () => { Z.clampClocks(); Z.spawnTrash(); };
})(window.Z);
