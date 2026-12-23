/* Wildtide Zoo — the second island (c275). Loaded after data.js, before the engine.
   Amber Island is a zoo of its own: its own land, coins, level, animals and goals; only the gems are shared. The main zoo's numbers stay as they are.
   Its state lives inside the main save (s.isle2). Sailing (Z.sail, engine.js) swaps the content lists below, so every rule reads the island you are on. */
(function (Z) {
  const KEYS = ['SPECIES', 'HYBRIDS', 'DECOR', 'GOALS', 'RARE', 'LVL_EXTRA', 'FUND_LVL', 'WILDS', 'WVARS'];
  Z.ISLES = [{ id: 'home' /* it goes by the name of the player's own zoo */ }, { id: 'amber', name: 'Amber Island', lvl: 15, coins: 600, xp0: .6, xpk: 1.3, star: [1, .35], pay: 1.7 }]; /* found with the test player: eight animals must carry what 45 do on the main island. coins = in the purse on landing, xp0/xpk = length of the levels up to 5 / after, star = price of ★6 and what each further one adds (in rounds of collecting), pay = income of an animal against one of the same level at home */
  const land = (id, name, lvl, cost, w, herd, cyc, ground, art, o = {}) => ({ id, name, zone: 'land', lvl, cost, w, h: w, cap: 1, herd, cyc, inc: 1, xp: 1, payMul: Z.ISLES[1].pay, ground, isle: 1, ...(lvl <= 3 ? { starter: 1 } : {}), art, ...o });
  // prices and rhythms are those of the main zoo's animals of the same level, so the pace is known
  const SPECIES = [
    land('meerkat', 'Meerkat', 1, 40, 2, 4, 30, 'clay', { real: .55, t: 'hopper', run: 1, b: '#d8b483', l: '#f7ead2', a: '#4a3222', s: .56, half: .62 }),
    land('fennec', 'Fennec Fox', 2, 150, 2, 3, 90, 'clay', { real: .62, t: 'quad', b: '#ecc78f', l: '#fff6e4', a: '#6b4a30', s: .62 }),
    land('warthog', 'Warthog', 3, 400, 2, 2, 300, 'sage', { real: .75, t: 'quad', b: '#a9826a', l: '#d2b39b', a: '#4a3128', s: .72 }),
    land('ostrich', 'Ostrich', 4, 900, 3, 3, 720, 'savanna', { real: 1.0, t: 'bird', b: '#38322f', l: '#fbf6ec', a: '#e8a08e', s: .86, half: .92 }),
    land('gazelle', 'Thomson’s Gazelle', 5, 1300, 3, 3, 900, 'savanna', { real: .85, t: 'quad', b: '#d99a58', l: '#fffaf0', a: '#4c2f1c', s: .84 }),
    land('hyena', 'Spotted Hyena', 6, 4000, 3, 3, 2400, 'clay', { real: .8, t: 'quad', b: '#c4a37a', l: '#e8d3b0', a: '#3b2a20', spots: '#4a3426', s: .86 }),
    land('lemur', 'Ring-tailed Lemur', 8, 10000, 3, 3, 3600, 'jungle', { real: .72, t: 'ape', b: '#9b98a0', l: '#fbfaf6', a: '#2b2630', face: '#f7f4ee', s: .74 }),
    land('crocodile', 'Nile Crocodile', 10, 24000, 4, 3, 6300, 'river', { real: 1.1, t: 'hopper', wade: 1, wl: .6, b: '#6f9a4c', l: '#eadf9e', a: '#3f5f2e', s: .98, half: 1.5 }),
  ];
  const RARE = {
    meerkat: { name: 'Snow Meerkat', b: '#efe9df', l: '#ffffff', a: '#6d5c50' }, fennec: { name: 'Rose Fennec', b: '#e98f8f', l: '#ffe9e4', a: '#7d2f3c' },
    warthog: { name: 'Red Warthog', b: '#c4633c', l: '#eba783', a: '#5e2718' }, ostrich: { name: 'White Ostrich', b: '#f4f0e8', l: '#ffffff', a: '#8fb0cc' },
    gazelle: { name: 'Black Gazelle', b: '#54423a', l: '#f6ece0', a: '#241a16' }, hyena: { name: 'Silver Hyena', b: '#a3a7b0', l: '#dde0e6', a: '#2e323a', spots: '#4a4f5a' },
    lemur: { name: 'Red Lemur', b: '#b5532f', l: '#fdf3e6', a: '#2a1a18' }, crocodile: { name: 'Golden Crocodile', b: '#dcae42', l: '#fbeeb8', a: '#8a6420' },
  };
  const keep = ids => ids.map(id => Z.DECOR.find(d => d.id === id));
  const DECOR = [
    { id: 'acaciat', name: 'Acacia', lvl: 1, cost: 35, w: 1, h: 1, xp: 2, appeal: 2, max: 12 },
    { id: 'aloe', name: 'Aloe', lvl: 1, cost: 20, w: 1, h: 1, xp: 1, appeal: 1, max: 12 },
    ...keep(['bench', 'lamp', 'bin', 'fountain', 'palm']),
    { id: 'mound', name: 'Termite Mound', lvl: 6, cost: 300, w: 1, h: 1, xp: 6, appeal: 6, max: 12 },
    { id: 'baobab', name: 'Baobab', lvl: 9, cost: 2000, w: 2, h: 2, xp: 30, appeal: 25, max: 3 },
    ...keep(['sweeper', 'arch', 'rainbow']),
  ];
  for (const p of SPECIES) DECOR.push({ id: 'gs_' + p.id, name: p.name + ' Trophy', lvl: 99, cost: 0, gstat: p.id, w: 1, h: 1, xp: 0, appeal: 0, max: 1 });

  // ---------- goals: a short list of its own; what the main zoo has taught is not taught again ----------
  const N = SPECIES.length, stars = s => Z.totalStars(s), rares = s => (s.rares || []).length, fam = s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length;
  const build = (sp, r) => { const p = SPECIES.find(q => q.id === sp); return { id: 'ab_' + sp, lvl: p.lvl, text: 'Build a' + (/^[AEIOU]/.test(p.name) ? 'n ' : ' ') + p.name + ' habitat', chk: s => Z.count(s, sp) >= 1, prog: s => Z.count(s, sp) ? [1, 1] : [Math.min(s.coins, Z.habCost(sp)), Z.habCost(sp)], r }; };
  const second = (sp, r) => { const p = SPECIES.find(q => q.id === sp); return { id: 'a2_' + sp, lvl: p.lvl, after: 'ab_' + sp, text: 'Add a second ' + p.name, chk: s => s.habs.some(h => h.sp === sp && h.n >= 2), r }; }, level = (n, r) => ({ id: 'a_l' + n, lvl: n - 1, text: 'Reach level ' + n, chk: s => s.lvl >= n, prog: s => s.lvl >= n ? [1, 1] : s.lvl === n - 1 ? [Math.floor(s.xp), Z.xpNeed(n - 1)] : [0, 1], r });
  const chain = (id, L, text, of, pay) => L.map((n, i) => ({ id: id + n, after: i ? id + L[i - 1] : undefined, text: text(n), chk: s => of(s) >= n, prog: s => [of(s), n], r: pay(n, i) }));
  const GOALS = [
    build('meerkat', { coins: 60, xp: 12 }), build('fennec', { coins: 150, xp: 40 }),
    second('meerkat', { coins: 40, xp: 10 }), second('fennec', { coins: 80, xp: 10 }), level(3, { coins: 100, gems: 1 }), // c276 (c275 FTUE #1): the phone's one card went straight to 'Reach 5 habitat stars', the worst buy of the first ten minutes
    { id: 'a_land', text: 'Expand your island', chk: s => s.chunks.length > 4 || !!s.land, prog: s => s.land ? [1, 1] : [Math.min(s.coins, Z.chunkInfo().cost), Z.chunkInfo().cost], r: { coins: 200, gems: 1 } },
    build('warthog', { coins: 300, xp: 40 }), second('warthog', { coins: 150, xp: 20 }), level(4, { coins: 150, gems: 1 }),
    { id: 'a_nest', lvl: 4, text: 'Build the Nursery', chk: s => s.builds.some(b => b.t === 'nursery'), prog: s => s.builds.some(b => b.t === 'nursery') ? [1, 1] : [Math.min(s.coins, Z.BD.nursery.cost), Z.BD.nursery.cost], r: { coins: 400, xp: 30 } },
    build('ostrich', { coins: 500, xp: 60 }), build('gazelle', { coins: 700, xp: 80 }), build('hyena', { coins: 1200, xp: 120 }), build('lemur', { coins: 2500, xp: 200 }), build('crocodile', { coins: 5000, gems: 3 }),
    ...chain('a_star', [5, 10, 15, 20, 25, 32, 40, 48, 56, 64, 72, 80, 88, 96], n => 'Reach ' + n + ' habitat stars', stars, (n, i) => ({ coins: Math.round(2000 * Math.pow(1.75, i) / 100) * 100, gems: 2 + (i >> 1) })),
    ...chain('a_plot', [8, 14, 20], n => 'Own ' + n + ' plots', s => s.chunks.length, (n, i) => ({ coins: 3000 * Math.pow(4, i), gems: 3 + i })),
    ...chain('a_rare', [1, 2, 4, 6].filter(n => n < N).concat(N), n => n === 1 ? 'Find a rare colour' : 'Find ' + n + ' rare colours', rares, (n, i) => ({ coins: 5000 * Math.pow(2.4, i), gems: 3 + 2 * i })),
    { id: 'a_album', lvl: Math.max(...SPECIES.map(p => p.lvl)), text: 'Album: ' + N + ' animals', chk: s => s.album.length >= N, prog: s => [s.album.length, N], r: { coins: 20000, gems: 10 } },
    ...chain('a_fam', [1, 3, N], n => 'All-rare families ' + n, fam, (n, i) => ({ coins: 200000 * (i + 1), gems: 10 + 5 * i })).map((g, i) => i ? g : { ...g, after: 'a_rare' + N }),
  ].map(g => { if (g.id === 'a_star5' || g.id === 'a_plot8') g.lvl = 4; if (g.after === undefined) delete g.after; return g; });
  const EXTRA = Object.fromEntries(Object.entries(Z.LVL_EXTRA).map(([l, L]) => [l, L.filter(t => /^Nursery/.test(t))]).filter(([, L]) => L.length)); for (let k = 0; k < 7; k++) (EXTRA[10 + 2 * k] || (EXTRA[10 + 2 * k] = [])).push('★' + (6 + k) + ' for every animal'); // as Z.maxStars gives them

  const SETS = [null, { SPECIES, HYBRIDS: [], DECOR, GOALS, RARE, LVL_EXTRA: EXTRA, FUND_LVL: 99, WILDS: [], WVARS: [] }];
  { const L = Z.SPECIES; Z.SPECIES = SPECIES; Z.applyEcon(); Z.SPECIES = L; }
  for (const p of SPECIES) Z.SP[p.id] = p;
  for (const d of DECOR) Z.DC[d.id] = d;
  Z.ALLSP = Z.SPECIES.concat(SPECIES); // every animal there is, for the drawings
  Z.RAREALL = { ...Z.RARE, ...RARE };
  Z.isle = 0;
  // which island's lists the game reads. Nothing else happens here (the loader uses it too)
  Z.setIsle = i => { if (i === Z.isle) return; if (!SETS[0]) SETS[0] = Object.fromEntries(KEYS.map(k => [k, Z[k]])); /* taken at the first change: some lists are filled in later files */ Object.assign(Z, SETS[i]); Z.isle = i; if (Z.R) Z.R.maxReal = null; };
  Z.withIsle = (i, f) => { const was = Z.isle; Z.setIsle(i); try { return f(); } finally { Z.setIsle(was); } };
  Z.isleSet = i => i === Z.isle || !SETS[i] ? Z : SETS[i]; // the lists of an island you are not on
  // the state a player finds on the first landing: no lessons (they know the game), ids far from the main zoo's (the pictures are kept by id)
  Z.newIsle = () => { const s = Z.newState(); s.isle = 1; s.coins = Z.ISLES[1].coins; s.nextId = 500001; s.goals = ['g5', 'g32', 'g54a', 'g54', 'g55', 'g56'] /* steps of the main zoo the job rules ask about */; return s; };
  Z.isleOpen = (r = Z.root()) => !!r.isle2 || r.lvl >= Z.ISLES[1].lvl;
})(window.Z);
