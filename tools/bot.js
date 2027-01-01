/* Playtest bot. Injected into the page; plays through the real game API with a fast-forwarded clock.
   Policy = a reasonably smart casual player: collects, cleans litter, buys the best income-per-coin
   option it can afford, expands when out of room, builds the nursery, breeds, sprinkles decor. */
(function () {
  const Z = window.Z;
  const B = window.BOT = {};
  const advance = sec => { Z.timeOffset += sec * 1000; };
  const simT = () => (Z.now() - Z.S.created) / 1000; // seconds since game start

  // deterministic randomness so runs are comparable between cycles
  B.seed = n => { let x = n >>> 0 || 1; Z.rand = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); };
  B.reset = () => { B.seed(12345); const base = Date.UTC(2026, 0, 1, B.from || 0 /* c260: 8 = the first visit of a day is at 08:00 */); /* c85 Econ #3: fixed start at midnight, so the same seed gives the same days */ Z.now = () => base + Z.timeOffset; Z.timeOffset = 0; if (Z.setIsle) { Z.home = null; Z.setIsle(B.isle || 0); } /* c275: B.isle = 1 plays the second island */ Z.S = B.isle ? Z.newIsle() : Z.newState(); Z.R.visitors = []; B.log = { levels: { 1: 0 }, firsts: {}, sessions: [], events: [], errors: [] }; B.lastHud = 0; };

  const jobStarCost = s => { const jb = (s.jobs || []).find(j => j.k === 'star' && j.sp), h = jb && s.habs.find(q => q.sp === jb.sp); return h && (h.stars || 0) < Z.maxStars(h) ? Z.starLeft(h) : Z.goalStar ? Z.goalStar(s) : 0; }; // c85: a player saves for the named star; c295: or for the open star goal
  function act(session) {
    const s = Z.S; let did = 0;
    if (s.habs.length >= 3) { const r = Z.collectAll(); did += r.n || 0; } else for (const h of s.habs) if (Z.habReady(h)) { Z.collect(h.id); did++; } /* c49: a player with 3+ pens taps Collect all */
    if (!B.rude && Z.spotOpen(s) && !Z.spotStar(s)) Z.hello(Z.spotlight(s)); /* c260: the tap that Collect all used to spare */
    for (const g of Z.activeGoals().slice(0, 3)) if (g.job) { Z.sawJob(g.id); const j = (s.jobs || []).find(q => q.id === g.id); if (!B.rude && j && j.k === 'hello') { Z.hello(j.sp); did++; } } /* c260: it sees the three cards, as the HUD tells the engine, and greets who asks for it */
    if (!B.rude) for (const g of Z.activeGoals()) if (g.find && !g.chk(s)) { Z.hello(g.find); did++; } else if (g.id === 'g12n' && !g.chk(s)) { Z.nameZoo('Test Harbour'); did++; /* c341 */ } // c287: it finds the crab and the hedgehog
    if ((s.jobs || []).some(j => j.k === 'fund') && Z.fundCost('mid') && Z.fundCost('mid') <= s.coins && Z.donate('mid').ok) { did++; session.funds = (session.funds || 0) + 1; } // c128 Econ #1: the fund job is done right after collecting
    if (B.gold && Z.wildNext && Z.wildNext() && Z.goldPlan && (B.gold > 1 || Z.activeGoals().some(g => (s.jobs.find(j => j.id === g.id) || {}).k === 'fund'))) { const g = B.gold > 2 ? Z.givePlan() : Z.goldPlan(); if (g.ids.length && Z.give(g.cost).ok) did++; } /* c273: a player who taps the gold button first: 1 when the card asks, 2 on every visit, 3 the whole purse */
    for (const t of s.trash.slice()) { Z.cleanTrash(t.id); did++; }
    { const nb = s.decor.filter(d => d.t === 'bin').length, nc = s.decor.filter(d => d.t === 'sweeper').length, hs = s.habs; /* c157: a player buys bins and carts once litter is a chore */
      if (s.lvl >= 4 && nb < 4 && hs.length >= 4 && s.coins >= Z.DC.bin.cost * 4) { const h = hs[(nb * 7) % hs.length], p = Z.SP[h.sp], at = Z.findSpot(1, 1, 'land', { x: h.x + p.w, y: h.y + p.h }); if (at && Z.buyDecor('bin', at.x, at.y).ok) did++; }
      if (s.lvl >= 12 && nc < 2 && s.coins >= Z.decorCost(Z.DC.sweeper) * 3) { const h = hs[(nc * 11 + 3) % hs.length], p = Z.SP[h.sp], at = Z.findSpot(1, 1, 'land', { x: h.x + p.w, y: h.y + p.h }); if (at && Z.buyDecor('sweeper', at.x, at.y).ok) did++; } }
    // nursery
    const nests = s.builds.filter(b => b.t === 'nursery'); /* c42: every nest */
    for (const n of nests) if (n.job && Z.breedLeft(n) === 0) { Z.claimBaby(n.id); did++; }
    { const hj = Z.activeGoals().some(g => g.job && (s.jobs.find(j => j.id === g.id) || {}).k === 'home') && s.jobs.find(j => j.k === 'home'), free = hj && !nests.some(n => n.job && n.job.r === hj.sp) && nests.find(n => !n.job); if (free && Z.startBreed(free.id, hj.sp, hj.sp).ok) { did++; session.home = (session.home || 0) + 1; } } // c269
    if (B.button && Z.nestPlan && Z.manyNests()) { /* c216 (c215 Econ #3, Loop #3): a player who trusts the green Breed button; crossbreeds not found yet are still made by hand */
      const hy = Z.HYBRIDS.find(h => !s.album.includes(h.r) && !Z.canBreed(h.a, h.b) && Z.breedCost(h.r) < s.coins * .5 && !nests.some(n => n.job && n.job.r === h.r)), free = nests.find(n => !n.job); if (hy && free && Z.startBreed(free.id, hy.a, hy.b).ok) { did++; mark('breed:' + hy.a + '+' + hy.b); }
      const r = Z.breedAll(); if (r.ok) { did += r.n; B.log.taps = (B.log.taps || 0) + 1; } }
    for (const [sp, k] of Object.entries(s.inv)) if (k > 0) {
      const room = s.habs.find(h => h.sp === sp && h.n < Z.habCap(h));
      if (room) { Z.addAnimal(room.id, true); did++; }
      else { const p = Z.SP[sp], spot = Z.findSpot(p.w, p.h, p.zone); if (spot && Z.buyHabitat(sp, spot.x, spot.y, true).ok) { did++; mark('place:' + sp); } }
    }
    for (const n of nests) if (!n.job) {
      const own = Z.ownedSpecies(), pend = r => nests.filter(q => q.job && q.job.r === r).length, roomFor = sp => { const h = s.habs.find(q => q.sp === sp); return h && h.n + pend(sp) < Z.habCap(h); };
      let pick = null; { const jb = (s.jobs || []).find(j => j.k === 'rarebreed' && j.sp); if (jb && !Z.canBreed(jb.sp, jb.sp) && !pend(jb.sp) && Z.breedCost(jb.sp) < s.coins * .3) pick = [jb.sp, jb.sp]; } /* c82: a player taps the named job, which preselects the pair */
      if (!pick)
      for (const h of Z.HYBRIDS.slice().sort((a, b) => (Z.count(s, a.r) + (s.inv[a.r] || 0)) - (Z.count(s, b.r) + (s.inv[b.r] || 0)))) if (Z.count(s, h.r) + (s.inv[h.r] || 0) < 2 && !Z.canBreed(h.a, h.b) && Z.breedCost(h.r) < s.coins * .5) { pick = [h.a, h.b]; break; } /* c38: a pair of each hybrid, then the nursery goes to rare rolls */
      if (!pick) {
        const cands = own.filter(sp => !Z.canBreed(sp, sp) && Z.breedCost(sp) < s.coins * .3 && !pend(sp))
          .sort((a, b) => (+!!roomFor(b) - +!!roomFor(a)) || (+!!(Z.RARE[b] && !(s.rares || []).includes(b)) - +!!(Z.RARE[a] && !(s.rares || []).includes(a))) || Z.SP[b].inc / Z.SP[b].cyc - Z.SP[a].inc / Z.SP[a].cyc); // missing rare colours first
        if (cands[0]) pick = [cands[0], cands[0]];
      }
      if (!pick) { // late game: roll for rare colours you don't have yet (full pens are fine: a rare swaps in)
        const rc = own.filter(sp => Z.RARE[sp] && !(s.rares || []).includes(sp) && !Z.canBreed(sp, sp) && !pend(sp) && Z.breedCost(sp) < s.coins * .3).sort((a, b) => Z.SP[a].cost - Z.SP[b].cost);
        if (rc[0]) pick = [rc[0], rc[0]];
      }
      if (pick && Z.startBreed(n.id, pick[0], pick[1]).ok) { did++; mark('breed:' + pick.join('+')); }
    }
    if (B.shop && Z.starCards) for (let k = 0; k < 40; k++) { const q = Z.starCards(s, null)[0]; if (!q || q.no || q.wait || !Z.upgradeHab(q.h.id).ok) break; did++; mark('upgrade:' + q.h.sp); } /* c246 (c245 Econ #3): a player who buys the first gold star in the Shop before anything else */
    { const g = !B.rude && Z.activeGoals().slice(0, 3).find(g => /^(Give a habitat \d stars|Give any habitat a star|Reach \d+ habitat stars)/.test(g.text) && !g.chk(s)), last = g && /^Reach/.test(g.text) && g.prog && (([c, n]) => n - c === 1)(g.prog(s)), h = g && s.habs.filter(q => (q.stars || 0) < Z.maxStars(q)).sort((a, b) => (/^Give/.test(g.text) ? (b.stars || 0) - (a.stars || 0) : 0) || Z.starLeft(a) - Z.starLeft(b))[0]; if (h && Z.starLeft(h) <= s.coins * (last ? 1 : .25) /* c305 (council c302 Econ #3, Loop #3): the last star of 'Reach 25 habitat stars' stood open over five visits; the player pays it with the card's own coins */ && Z.upgradeHab(h.id).ok) { did++; mark('upgrade:' + h.sp); } } // c294 (council c293 Econ #3): a star for 240 coins lay open for days beside a purse of 12,000
    { const g = !B.rude && Z.activeGoals().slice(0, 3).find(g => g.id === 'g6'), h = g && s.habs.find(q => q.sp === 'bunny'); if (h && s.coins >= Z.upgradeCost(h) && Z.upgradeHab(h.id).ok) { did++; mark('upgrade:bunny'); } } // c291 (c290 Econ #1): it is the phone's one card in the first minutes, so a player taps it; the bot never did
    // spend
    const goalTxt = Z.activeGoals().map(g => g.text.toLowerCase()).join(' '), goalSp = new Set(Z.activeGoals().map(g => (Z.spInText(g.text) || {}).id)); /* c149 QA #2: 'Sea Lion' goals are not Lion goals */
    for (let guard = 0; guard < 20; guard++) {
      if (s.lvl === 2 && !s.land && /expand/.test(goalTxt)) { if (expand('land')) { did++; continue; } if (s.coins >= Z.chunkInfo().cost * .5) break; } /* c299: at level 2 the card says so: the plot comes before the Onager */
      const opts = [];
      for (const p of Z.SPECIES) {
        if (p.hybrid || p.lvl > s.lvl) continue;
        const rate = p.inc * Z.collectsPerDay(p.cyc), room = s.habs.find(h => h.sp === p.id && h.n < Z.BUY_MAX); // only the first 2 are bought
        let mult = 1;
        if (!Z.count(s, p.id)) mult *= 3;
        if (!room && Z.pensOf(s, p.id) >= Z.MAX_PENS) continue;                                                   // species cap
        if (goalSp.has(p.id)) mult *= 4;            // and goals
        if (room) opts.push({ k: 'add', p, cost: Z.animalCost(p.id), val: rate / Z.animalCost(p.id) * mult, h: room });
        else opts.push({ k: 'hab', p, cost: Z.habCost(p.id), val: rate / Z.habCost(p.id) * mult, tileRate: rate * p.cap / (p.w * p.h) });
      }
      opts.sort((a, b) => b.val - a.val);
      if (!s.builds.some(b => b.t === 'nursery') && s.lvl >= Z.BD.nursery.lvl) {
        if (s.coins >= Z.BD.nursery.cost) { const sp = Z.findSpot(2, 2, 'land'); if (sp && Z.buyBuilding('nursery', sp.x, sp.y).ok) { did++; mark('nursery'); continue; } }
        else break; // saving for the nursery
      }
      { const d = Z.BD.nursery, k = Z.bdOwned('nursery'); if (k && k < Z.bdMax(d) && s.coins >= Z.bdCost(d)) { const sp = Z.findSpot(2, 2, 'land'); if (sp && Z.buyBuilding('nursery', sp.x, sp.y).ok) { did++; mark('nest' + (k + 1)); continue; } } } /* c42: extra nests */
      let done = false;
      for (const o of opts) {
        if (o.cost > s.coins) { if (o === opts[0] && o.cost <= s.coins * 1.6) break; continue; } // close to the best? save for it
        if (o.k === 'add') { if (Z.addAnimal(o.h.id).ok) { did++; done = true; session.buys = (session.buys || 0) + 1; } break; }
        let spot = Z.findSpot(o.p.w, o.p.h, o.p.zone);
        if (!spot && expand('land')) spot = Z.findSpot(o.p.w, o.p.h, o.p.zone);
        if (!spot) { // replace the weakest habitat per tile in that zone
          const worst = s.habs.filter(h => Z.SP[h.sp].zone === o.p.zone && !Z.SP[h.sp].hybrid)
            .map(h => ({ h, tr: Z.SP[h.sp].inc * Z.collectsPerDay(Z.SP[h.sp].cyc) * Z.SP[h.sp].cap / (Z.SP[h.sp].w * Z.SP[h.sp].h) }))
            .sort((a, b) => a.tr - b.tr)[0];
          // find the window whose occupants are fewest and all low-level, then clear it
          let bestW = null;
          for (let y = 0; y <= Z.CFG.mapH - o.p.h; y++) for (let x = 0; x <= Z.CFG.mapW - o.p.w; x++) {
            let okw = true; const occ = new Set();
            for (let i = x; i < x + o.p.w && okw; i++) for (let j = y; j < y + o.p.h; j++) {
              if (!Z.unlocked(i, j) || Z.isWater(i)) { okw = false; break; }
              const r = Z.objectAt(i, j); if (!r) continue;
              const rp = Z.SP[r.o.sp], repeated = Z.pensOf(s, r.o.sp) > 1, newSp = !Z.count(s, o.p.id);
              if (r.k !== 'hab' || rp.hybrid || !repeated) { okw = false; break; } // one of each animal: never sell part of the collection to make room (c26 Econ/Advocate)
              occ.add(r.o);
            }
            if (okw && (!bestW || occ.size < bestW.size)) bestW = occ;
          }
          if (bestW && bestW.size <= 4 && (session.sold || 0) < 2) { for (const h of bestW) { Z.sell('hab', h.id); mark('sold:' + h.sp); } session.sold = (session.sold || 0) + 1; spot = Z.findSpot(o.p.w, o.p.h, o.p.zone); }
        }
        if (!spot) { session.wanted = true; continue; }
        if (Z.buyHabitat(o.p.id, spot.x, spot.y).ok) { did++; done = true; session.buys = (session.buys || 0) + 1; mark('hab:' + o.p.id); }
        break;
      }
      if (!done) {
        // nothing new to buy/place: spend on the best star upgrade (income gained per coin),
        // but keep saving for the next animal the player doesn't own yet (players chase new animals)
        const want = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id)).sort((a, b) => a.cost - b.cost)[0];
        const reserve = Math.max(want ? Z.habCost(want.id) : 0, jobStarCost(s));
        const up = s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)).map(h => {
          const p = Z.SP[h.sp], gain = Z.goldStar && Z.goldStar(h) ? Z.starDaily(h, s) * .8 : p.inc * Z.collectsPerDay(p.cyc) * h.n * 0.2 * Z.incomeMult(s);
          return { h, c: Z.upgradeCost(h), v: gain / Z.upgradeCost(h) };
        }).filter(u => u.c <= s.coins * .8 - reserve).sort((a, b) => b.v - a.v)[0];
        { const jb = (s.jobs || []).find(j => j.k === 'star' && j.sp), jh = jb && s.habs.find(h => h.sp === jb.sp); if (jh && (jh.stars || 0) < Z.maxStars(jh) && Z.starLeft(jh) <= s.coins && Z.upgradeHab(jh.id).ok /* c88 Loop #1: a player who taps the job pays in full */) { did++; session.ups = (session.ups || 0) + 1; session.stars = (session.stars || 0) + 1; continue; } if (jh && s.lvl >= 19 && (jh.stars || 0) < Z.maxStars(jh) && Z.starLeft(jh) > s.coins && s.coins > 2e5 && Z.chipIn(jh.id, Math.floor(s.coins * .9)).ok) { did++; session.chips = (session.chips || 0) + 1; } } /* c99: a player puts coins in toward the named star */ /* c85: a player taps the named star job */
        if (up && Z.upgradeHab(up.h.id).ok) { did++; session.ups = (session.ups || 0) + 1; session.stars = (session.stars || 0) + 1; /* c103 Econ #3: every star bought is visible progress (★N on the plinth) */ continue; }
        break;
      }
    }
    if (Z.eggDue && Z.eggDue() && Z.hatchEgg()) did++; // c299
    if (Z.flyDue && Z.flyDue() && Z.letFly()) did++; // c301
    // goal: trees
    if (goalTxt.includes('tree') && s.coins >= Z.DC.tree.cost) { const sp = Z.findSpot(1, 1, 'land'); if (sp && Z.buyDecor('tree', sp.x, sp.y).ok) did++; }
    if (goalTxt.includes('bench') && s.coins >= Z.DC.bench.cost) { const sp = Z.findSpot(1, 1, 'land'); if (sp && Z.buyDecor('bench', sp.x, sp.y).ok) did++; }
    // decor with spare change (keeps ~10% of wallet)
    const dec = Z.DECOR.filter(d => !d.big && d.lvl <= s.lvl && d.cost < s.coins * .1 && (d.gems || 0) <= s.gems && d.appeal /* c319: garden pieces are for the eye */ && !(d.max && s.decor.filter(q => q.t === d.id).length >= d.max)) /* gem decor only when the gems are there (c14: it always picked the 120-gem statue and bought nothing for 11 days) */.map(d => [d, d.appeal / (d.w * d.h) / (1 + s.decor.filter(q => q.t === d.id).length / 5)]).sort((a, b) => b[1] - a[1] || b[0].appeal / b[0].cost - a[0].appeal / a[0].cost).map(x => x[0])[0]; /* c69: a player mixes decor; each copy already placed lowers its pick (no palm carpet) */
    const decJob = Z.activeGoals().some(g => g.job && /decor/.test(g.text)); // the 'Place 3 decor' zoo job
    if (dec && (s.lvl >= 3 /* c299 (council c296 Econ #1): it bought twelve flower beds nobody had asked for */ && Z.appeal(s) < Z.appealNeed(s) || decJob)) { const sp = Z.findSpot(dec.w, dec.h, 'land'); if (sp && Z.buyDecor(dec.id, sp.x, sp.y).ok) did++; }
    // keep the builders busy first (c18 Econ: donations ate the coins and the island stopped at 35/56)
    if (!Z.findSpot(3, 3, 'land') || Z.chunkInfo().cost <= s.coins * .5 || (s.lvl >= Z.FUND_LVL && Z.chunkInfo().cost <= s.coins)) expand('land');
    // Wild projects (Menu): the late coin sink (still saves for the next animal not owned yet, and for the next plot)
    if (Z.ferryWait && !B.rude) for (const q of Z.ferryWait()) Z.ferryHi(q.sp); // c287
    if (Z.isle && Z.waterhole) { /* c279 */ const d = Z.DC.waterhole; if (s.lvl >= d.lvl && !Z.waterhole(s) && s.coins >= d.cost * 1.5) { const at = Z.findSpot(3, 3, 'land'); if (at && Z.buyDecor(d.id, at.x, at.y).ok) did++; } if (!B.rude && Z.drinkers(s)) for (const i of [0, 1]) { const r = Z.drink(i); if (r && r.pair) { did++; session.met = (session.met || 0) + 1; } } }
    if (Z.isle && s.lvl >= 10) { // c276: the second island has no projects; Trophies and plinths once nothing better is open
      const free = s.coins - (s.habs.some(h => (h.stars || 0) < Z.maxStars(h)) ? jobStarCost(s) : 0);
      for (const d of Z.DECOR.filter(d => d.gstat && Z.statueOpen(d.gstat) && !s.decor.some(q => q.t === d.id))) { if (Z.decorCost(d) > free * .7) break; const at = Z.trophySpot(); if (!at || !Z.buyDecor(d.id, at.x, at.y).ok) break; did++; session.statues = (session.statues || 0) + 1; }
      for (const g of Z.activeGoals()) { const j = g.job && s.jobs.find(q => q.id === g.id && q.k === 'plinth'), o = j && s.decor.find(d => d.t === 'gs_' + j.sp), p = o && Z.plinthNext(o); if (p && p.cost <= s.coins && Z.raisePlinth(o.id).ok) { did++; session.plinths = (session.plinths || 0) + 1; } }
    }
    if (Z.isle && Z.pupHere && Z.pupHere() && Z.meetPup()) did++; /* c307 */
    if (!Z.isle && Z.outNow && Z.outNow() && Z.goOut()) did++; /* c309 */
    if (Z.isle && Z.sipNow) Z.sipNow(); /* c308 */
    if (Z.isle && Z.amberHere && Z.amberHere() && Z.digAmber()) did++; /* c295 */
    if (Z.isle && Z.BEDS) { const b = Z.openBig(s), d = b && Z.DC[b]; if (d && /^bed_/.test(b) && Z.decorCost(d) <= s.coins * .5) { const at = Z.findSpot(3, 3, 'land'); if (at && Z.buyDecor(b, at.x, at.y).ok) did++; } if (Z.boneHere() && Z.digBone()) did++; } /* c306 */
    if (Z.isle && Z.canGift && Z.canGift(s) && s.lvl < Z.FUND_LVL) { if (Z.pondReady() && Z.growPond().ok) did++; if (s.gems >= 70 && s.stats.giftDay !== Z.zooDay() && Z.donate('pledge').ok) did++; } /* c294: from the waterhole's sheet */
    if (s.lvl >= Z.FUND_LVL) {
      const want = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id)).sort((a, b) => a.cost - b.cost)[0], reserve = Math.max(jobStarCost(s), want ? Z.habCost(want.id) : 0, !s.land && Z.nextChunk() ? Z.chunkInfo().cost : 0, !want && Z.bdOwned('nursery') && Z.bdOwned('nursery') < Z.bdMax(Z.BD.nursery) ? Z.bdCost(Z.BD.nursery) : 0); /* c45 Econ #2: save for the next nest once no new species is waiting */
      for (const d of Z.DECOR.filter(d => d.big && d.lvl <= s.lvl && !s.decor.some(q => q.t === d.id))) { if (Z.decorCost(d) > s.coins - reserve) break; const at = Z.findSpot(3, 3, 'land'); if (!at || !Z.buyDecor(d.id, at.x, at.y).ok) break; did++; session.big = (session.big || 0) + 1; } // c266
      for (const d of Z.DECOR.filter(d => d.gstat && Z.statueOpen(d.gstat) && !s.decor.some(q => q.t === d.id))) { if (Z.decorCost(d) > (s.coins - reserve) * .7) break; const at = Z.trophySpot(); if (!at || !Z.buyDecor(d.id, at.x, at.y).ok) break; did++; session.statues = (session.statues || 0) + 1; } // c151: a collector buys the gold statue of each all-rare family
      for (const g of Z.activeGoals()) { const j = g.job && s.jobs.find(q => q.id === g.id && q.k === 'plinth'), o = j && s.decor.find(d => d.t === 'gs_' + j.sp), p = o && Z.plinthNext(o); if (p && p.cost <= s.coins - reserve && Z.raisePlinth(o.id).ok) { did++; session.plinths = (session.plinths || 0) + 1; } } // c237: only the plinth the card names
      if (Z.pondReady && Z.pondReady() && Z.growPond().ok) did++; /* c294: a paid look grows by itself */ if (s.gems >= 70) { if (Z.donate('pledge').ok) { did++; session.funds = (session.funds || 0) + 1; } } // keeps a gem buffer for gem decor and rushes
      if (Z.wildNext()) { const r = Z.give((s.coins - reserve) * .97); if (r.ok) { did++; session.funds = (session.funds || 0) + r.n; } } else for (let k = 0; k < 3; k++) { const id = ['big', 'mid', 'small'].find(q => Z.fundCost(q) <= (s.coins - reserve) * .7); if (!id || !Z.donate(id).ok) break; did++; session.funds = (session.funds || 0) + 1; }
    }
    // proactively expand if land is cramped
    if (!Z.findSpot(3, 3, 'land') || Z.chunkInfo().cost <= s.coins * .5) expand('land'); // cramped, or cheap enough: keep the builders busy
    return did;
  }
  function expand(zone) { // one plot builds at a time; the bot keeps its builders busy whenever it can pay
    const s = Z.S; if (s.land) return false; const k = Z.nextChunk(); if (!k) return false;
    const inf = Z.chunkInfo(); if (inf.cost > s.coins) return false;
    if (Z.buyChunk(k).ok) { mark('chunk:' + k); return true; } return false;
  }
  function mark(k) { if (!(k in B.log.firsts)) B.log.firsts[k] = Math.round(simT()); }
  if (!B.hooked) { B.hooked = 1; Z.on((t, d) => { if (!B.log) return; if (t === 'goal' && d.g && !d.g.job) mark('goal:' + d.g.id); if (t === 'baby' && d.rare) mark('rare:' + d.sp); }); }

  /* play: sessions = [{at: secondsFromStart, len: seconds}] ; step = seconds between actions */
  B.play = (sessions, step) => {
    step = step || 5;
    Z.on((t, d) => { if (t === 'levelup') B.log.levels[d.lvl] = Math.round(simT()); });
    for (const ses of sessions) {
      if (simT() < ses.at) advance(ses.at - simT());
      Z.spawnTrash(); const gp0 = Z.gradePoints(Z.S), lit0 = Z.S.trash.length, best0 = Z.gradeBest(Z.S); /* c157: the zoo as the player finds it on return */
      for (const g of Z.activeGoals()) if (g.job && Z.sawJob) Z.sawJob(g.id); /* c253: it sees the invitations, and ignores them */ const spent0 = Z.S.stats.spent || 0, startLvl = Z.S.lvl, startGoals = Z.S.goals.length, startJobs = Z.S.stats.jobs || 0, startSpecies = new Set(Z.S.habs.map(h => h.sp)).size; let busy = 0, steps = 0, lastAct = 0, maxIdle = 0;
      for (let t = 0; t < ses.len; t += step) {
        Z.spawnTrash(); Z.landTick(); Z.growUp(); /* c137 Loop #1: babies grow up in the sim too (Z.tick runs only in the real frame loop) */
        const d = act(ses); steps++; if (d) { busy++; maxIdle = Math.max(maxIdle, t - lastAct); lastAct = t; }
        advance(step);
      }
      if (ses.wanted && !ses.buys) B.log.stuckStrict = (B.log.stuckStrict || 0) + 1; // old definition, kept for comparison
      if (ses.wanted && !ses.buys && !ses.ups) B.log.stuckNoSpace = (B.log.stuckNoSpace || 0) + 1;
      const progress = Z.S.lvl > startLvl || Z.S.goals.length > startGoals || new Set(Z.S.habs.map(h => h.sp)).size > startSpecies || (ses.stars || 0) > 0 || (Z.S.stats.jobs || 0) > startJobs; /* c70 Loop #3: a finished zoo job is progress too */
      for (const g of Z.activeGoals()) if (g.job && Z.sawJob) Z.sawJob(g.id);
      B.log.sessions.push({ cards: Z.activeGoals().length /* goal cards left when the player leaves (c222) */, won: Z.S.goals.length - startGoals + (Z.S.stats.jobs || 0) - startJobs, rares: (Z.S.rares || []).length, album: (Z.S.album || []).length, fams: Z.S.habs.filter(h => h.n >= 4 && (h.rare || 0) >= h.n).length, /* c216: for the policy lines */ spent: (Z.S.stats.spent || 0) - spent0, at: ses.at, len: ses.len, lvl: Z.S.lvl, lvlGain: Z.S.lvl - startLvl, coins: Z.S.coins, round: Math.round(Z.zooIncome(Z.S)), statues: ses.statues || 0, gp: Z.gradePoints(Z.S), gp0, lit0, hudDrop: Math.max(0, (B.lastHud || 0) - best0), liveBelow: Math.max(0, best0 - Z.gradeIdx(gp0)), ...(B.lastHud = Z.gradeBest(Z.S), {}), saving: (w => Math.max(jobStarCost(Z.S), w ? Z.habCost(w.id) : 0))(Z.SPECIES.filter(p => !p.hybrid && p.lvl <= Z.S.lvl && !Z.count(Z.S, p.id)).sort((a, b) => a.cost - b.cost)[0]), /* c46: the save-up target, so late_unspent counts hoarding, not saving */ busyPct: Math.round(busy / steps * 100), maxIdle, buys: ses.buys || 0, ups: ses.ups || 0, progress, habs: Z.S.habs.length, animals: Z.S.habs.reduce((a, h) => a + h.n, 0), appeal: Z.appeal(Z.S), chunks: Z.S.chunks.length });
    }
    return B.summary();
  };
  B.summary = () => ({ lvl: Z.S.lvl, coins: Z.S.coins, gems: Z.S.gems, simHours: +(simT() / 3600).toFixed(2), levels: B.log.levels, firsts: B.log.firsts, goalsDone: Z.S.goals.length, jobsDone: Z.S.stats.jobs || 0, stuckNoSpace: B.log.stuckNoSpace || 0, stuckStrict: B.log.stuckStrict || 0, album: (Z.S.album || []).length, rares: (Z.S.rares || []).length, goalsOutH: Z.GOALS.every(g => Z.S.goals.includes(g.id)) ? +(Math.max(...Object.entries(B.log.firsts).filter(([k]) => k.startsWith('goal:')).map(([, v]) => v)) / 3600).toFixed(1) : null, albumMax: Z.SPECIES.length, sessions: B.log.sessions });

  // standard schedule: day 1 = one 20-min first session + 5 x 5-min check-ins; later days 6 x 5-min check-ins (08:00-23:00)
  // per: check-ins a day. 6 is the standard; 3, 2 and 1 are players who come less often (c221)
  B.schedule = (days, per = 6) => {
    const out = [{ at: 0, len: 1200 }];
    const day = { 6: [0, 3, 6, 9, 12, 15], 4: [0, 4, 9, 14], 3: [0, 6, 14] /* c222: a normal night (0/6/12 made it 12 h and hid a tie with 2 a day) */, 2: [0, 12], 1: [0], 29: [0, 9] /* c226: before and after work */, 5: [0, 3, 7, 11, 15], 39: [0, 9, 15], 49: [0, 5, 10, 15] /* c260: with a night of nine hours */ }[per] || [0, 3, 6, 9, 12, 15];
    (per === 6 ? [2, 4, 7, 10, 13] : day.slice(1)).forEach(h => out.push({ at: h * 3600, len: 300 }));
    for (let d = 1; d < days; d++) day.forEach(h => out.push({ at: d * 86400 + h * 3600, len: 300 }));
    return out;
  };
})();
