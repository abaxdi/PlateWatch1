/* Playtest bot. Injected into the page; plays through the real game API with a fast-forwarded clock.
   Policy = a reasonably smart casual player: collects, cleans litter, buys the best income-per-coin
   option it can afford, expands when out of room, builds the nursery, breeds, sprinkles decor. */
(function () {
  const Z = window.Z;
  const B = window.BOT = {};
  const advance = sec => { Z.timeOffset += sec * 1000; };
  const simT = () => (Z.now() - Z.S.created) / 1000; // seconds since game start

  B.reset = () => { Z.timeOffset = 0; Z.S = Z.newState(); Z.R.visitors = []; B.log = { levels: { 1: 0 }, firsts: {}, sessions: [], events: [], errors: [] }; };

  function act(session) {
    const s = Z.S; let did = 0;
    for (const h of s.habs) if (Z.habReady(h)) { Z.collect(h.id); did++; }
    for (const t of s.trash.slice()) { Z.cleanTrash(t.id); did++; }
    // nursery
    const n = s.builds.find(b => b.t === 'nursery');
    if (n && n.job && Z.breedLeft(n) === 0) { Z.claimBaby(n.id); did++; }
    for (const [sp, k] of Object.entries(s.inv)) if (k > 0) {
      const room = s.habs.find(h => h.sp === sp && h.n < Z.SP[sp].cap);
      if (room) { Z.addAnimal(room.id, true); did++; }
      else { const p = Z.SP[sp], spot = Z.findSpot(p.w, p.h, p.zone); if (spot && Z.buyHabitat(sp, spot.x, spot.y, true).ok) { did++; mark('place:' + sp); } }
    }
    if (n && !n.job) {
      const own = Z.ownedSpecies();
      let pick = null;
      for (const h of Z.HYBRIDS) if (!Z.canBreed(h.a, h.b) && Z.breedCost(h.r) < s.coins * .5) { pick = [h.a, h.b]; break; }
      if (!pick) {
        const cands = own.filter(sp => !Z.canBreed(sp, sp) && s.habs.some(h => h.sp === sp && h.n < Z.SP[sp].cap) && Z.breedCost(sp) < s.coins * .3)
          .sort((a, b) => Z.SP[b].inc / Z.SP[b].cyc - Z.SP[a].inc / Z.SP[a].cyc);
        if (cands[0]) pick = [cands[0], cands[0]];
      }
      if (pick && Z.startBreed(n.id, pick[0], pick[1]).ok) { did++; mark('breed:' + pick.join('+')); }
    }
    // spend
    const goalTxt = Z.activeGoals().map(g => g.text.toLowerCase()).join(' ');
    for (let guard = 0; guard < 20; guard++) {
      const opts = [];
      for (const p of Z.SPECIES) {
        if (p.hybrid || p.lvl > s.lvl) continue;
        const rate = p.inc * Z.collectsPerDay(p.cyc), room = s.habs.find(h => h.sp === p.id && h.n < p.cap);
        let mult = 1;
        if (!Z.count(s, p.id)) mult *= 3;                                  // players chase new animals
        if (goalTxt.includes(p.name.toLowerCase())) mult *= 4;            // and goals
        if (room) opts.push({ k: 'add', p, cost: p.cost, val: rate / p.cost * mult, h: room });
        else opts.push({ k: 'hab', p, cost: Z.habCost(p.id), val: rate / Z.habCost(p.id) * mult, tileRate: rate * p.cap / (p.w * p.h) });
      }
      opts.sort((a, b) => b.val - a.val);
      if (!s.builds.some(b => b.t === 'nursery') && s.lvl >= Z.BD.nursery.lvl) {
        if (s.coins >= Z.BD.nursery.cost) { const sp = Z.findSpot(2, 2, 'land'); if (sp && Z.buyBuilding('nursery', sp.x, sp.y).ok) { did++; mark('nursery'); continue; } }
        else break; // saving for the nursery
      }
      let done = false;
      for (const o of opts) {
        if (o.cost > s.coins) { if (o === opts[0] && o.cost <= s.coins * 1.6) break; continue; } // close to the best? save for it
        if (o.k === 'add') { if (Z.addAnimal(o.h.id).ok) { did++; done = true; session.buys = (session.buys || 0) + 1; } break; }
        let spot = Z.findSpot(o.p.w, o.p.h, o.p.zone);
        if (!spot && expand(o.p.zone)) spot = Z.findSpot(o.p.w, o.p.h, o.p.zone);
        if (!spot && o.p.zone === 'land') { // replace the weakest habitat per tile
          const worst = s.habs.filter(h => Z.SP[h.sp].zone === 'land' && !Z.SP[h.sp].hybrid)
            .map(h => ({ h, tr: Z.SP[h.sp].inc * Z.collectsPerDay(Z.SP[h.sp].cyc) * Z.SP[h.sp].cap / (Z.SP[h.sp].w * Z.SP[h.sp].h) }))
            .sort((a, b) => a.tr - b.tr)[0];
          if (worst && worst.tr < o.tileRate * .5 && !session.sold) { Z.sell('hab', worst.h.id); session.sold = 1; mark('sold:' + worst.h.sp); spot = Z.findSpot(o.p.w, o.p.h, o.p.zone); }
        }
        if (!spot) { session.blocked = true; continue; }
        if (Z.buyHabitat(o.p.id, spot.x, spot.y).ok) { did++; done = true; session.buys = (session.buys || 0) + 1; mark('hab:' + o.p.id); }
        break;
      }
      if (!done) break;
    }
    // goal: trees
    if (goalTxt.includes('tree') && s.coins >= Z.DC.tree.cost) { const sp = Z.findSpot(1, 1, 'land'); if (sp && Z.buyDecor('tree', sp.x, sp.y).ok) did++; }
    // decor with spare change (keeps ~10% of wallet)
    const dec = Z.DECOR.filter(d => d.lvl <= s.lvl && d.cost < s.coins * .1).sort((a, b) => b.appeal / b.cost - a.appeal / a.cost)[0];
    if (dec && Z.appeal(s) < Z.CFG.appealCap) { const sp = Z.findSpot(dec.w, dec.h, 'land'); if (sp && Z.buyDecor(dec.id, sp.x, sp.y).ok) did++; }
    // proactively expand if land is cramped
    if (!Z.findSpot(3, 3, 'land')) expand('land');
    if (s.lvl >= 10 && !Z.findSpot(4, 3, 'ocean')) expand('ocean');
    return did;
  }
  function expand(zone) {
    const s = Z.S, keys = [];
    for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 6; cx++) {
      const k = cx + ',' + cy, inf = Z.chunkInfo(cx, cy);
      if (Z.chunkBuyable(k) && inf.lvl <= s.lvl && (inf.ocean === (zone === 'ocean'))) keys.push([k, inf.cost]);
    }
    keys.sort((a, b) => a[1] - b[1]);
    if (keys[0] && keys[0][1] <= s.coins) { Z.buyChunk(keys[0][0]); mark('chunk:' + keys[0][0]); return true; }
    return false;
  }
  function mark(k) { if (!(k in B.log.firsts)) B.log.firsts[k] = Math.round(simT()); }

  /* play: sessions = [{at: secondsFromStart, len: seconds}] ; step = seconds between actions */
  B.play = (sessions, step) => {
    step = step || 5;
    Z.on((t, d) => { if (t === 'levelup') B.log.levels[d.lvl] = Math.round(simT()); });
    for (const ses of sessions) {
      if (simT() < ses.at) advance(ses.at - simT());
      const startLvl = Z.S.lvl; let busy = 0, steps = 0, lastAct = 0, maxIdle = 0;
      for (let t = 0; t < ses.len; t += step) {
        Z.spawnTrash();
        const d = act(ses); steps++; if (d) { busy++; maxIdle = Math.max(maxIdle, t - lastAct); lastAct = t; }
        advance(step);
      }
      if (ses.blocked) B.log.stuckNoSpace = (B.log.stuckNoSpace || 0) + 1;
      B.log.sessions.push({ at: ses.at, len: ses.len, lvl: Z.S.lvl, lvlGain: Z.S.lvl - startLvl, coins: Z.S.coins, busyPct: Math.round(busy / steps * 100), maxIdle, buys: ses.buys || 0, habs: Z.S.habs.length, animals: Z.S.habs.reduce((a, h) => a + h.n, 0), appeal: Z.appeal(Z.S), chunks: Z.S.chunks.length });
    }
    return B.summary();
  };
  B.summary = () => ({ lvl: Z.S.lvl, coins: Z.S.coins, gems: Z.S.gems, simHours: +(simT() / 3600).toFixed(2), levels: B.log.levels, firsts: B.log.firsts, goalsDone: Z.S.goals.length, stuckNoSpace: B.log.stuckNoSpace || 0, sessions: B.log.sessions });

  // standard schedule: day 1 = one 20-min first session + 5 x 5-min check-ins; later days 6 x 5-min check-ins (08:00-23:00)
  B.schedule = days => {
    const out = [{ at: 0, len: 1200 }];
    [2, 4, 7, 10, 13].forEach(h => out.push({ at: h * 3600, len: 300 }));
    for (let d = 1; d < days; d++) [0, 3, 6, 9, 12, 15].forEach(h => out.push({ at: d * 86400 + h * 3600, len: 300 }));
    return out;
  };
})();
