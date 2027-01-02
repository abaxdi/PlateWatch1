/* Wildtide Zoo — the second island (c275). Loaded after data.js, before the engine.
   Amber Island is a zoo of its own: its own land, coins, level, animals and goals; only the gems are shared. The main zoo's numbers stay as they are.
   Its state lives inside the main save (s.isle2). Sailing (Z.sail, engine.js) swaps the content lists below, so every rule reads the island you are on. */
(function (Z) {
  const KEYS = ['SPECIES', 'HYBRIDS', 'DECOR', 'GOALS', 'RARE', 'LVL_EXTRA', 'FUND_LVL', 'WILDS', 'WVARS', 'WLAND'];
  Z.ISLES = [{ id: 'home' /* it goes by the name of the player's own zoo */ }, { id: 'amber', name: 'Amber Island', lvl: 15, coins: 600, xp0: .6, xpk: 1.3, star: [1, .35], pay: 1.7 }]; /* found with the test player: eight animals must carry what 45 do on the main island. coins = in the purse on landing, xp0/xpk = length of the levels up to 5 / after, star = price of ★6 and what each further one adds (in rounds of collecting), pay = income of an animal against one of the same level at home */
  const land = (id, name, lvl, cost, w, herd, cyc, ground, art, o = {}) => ({ id, name, zone: 'land', lvl, cost, w, h: w, cap: 1, herd, cyc, inc: 1, xp: 1, payMul: Z.ISLES[1].pay, ground, isle: 1, ...(lvl <= 3 ? { starter: 1 } : {}), art, ...o });
  // prices and rhythms are those of the main zoo's animals of the same level, so the pace is known
  const SPECIES = [
    land('meerkat', 'Meerkat', 1, 40, 2, 4, 30, 'clay', { real: .55, t: 'hopper', run: 1, sips: 1, b: '#d8b483', l: '#f7ead2', a: '#4a3222', s: .56, half: .62 }),
    land('fennec', 'Fennec Fox', 2, 150, 2, 3, 90, 'clay', { real: .62, t: 'quad', b: '#ecc78f', l: '#fff6e4', a: '#6b4a30', s: .62 }),
    land('warthog', 'Warthog', 3, 400, 2, 2, 300, 'sage', { real: .75, t: 'quad', b: '#a9826a', l: '#d2b39b', a: '#4a3128', s: .72 }),
    land('ostrich', 'Ostrich', 4, 900, 3, 3, 720, 'savanna', { real: 1.0, t: 'bird', b: '#38322f', l: '#fbf6ec', a: '#e8a08e', s: .86, half: .92 }),
    land('gazelle', 'Thomson’s Gazelle', 5, 1300, 3, 3, 900, 'savanna', { real: .85, t: 'quad', b: '#d99a58', l: '#fffaf0', a: '#4c2f1c', s: .84 }),
    land('hyena', 'Spotted Hyena', 6, 4000, 3, 3, 2400, 'clay', { real: .8, t: 'quad', b: '#c4a37a', l: '#e8d3b0', a: '#3b2a20', spots: '#4a3426', s: .86 }),
    land('lemur', 'Ring-tailed Lemur', 8, 10000, 3, 3, 3600, 'jungle', { real: .72, t: 'ape', b: '#9b98a0', l: '#fbfaf6', a: '#2b2630', face: '#f7f4ee', s: .74 }),
    land('crocodile', 'Nile Crocodile', 10, 24000, 4, 3, 6300, 'river', { real: 1.1, t: 'hopper', wade: 1, wl: .6, b: '#6f9a4c', l: '#eadf9e', a: '#3f5f2e', s: .98, half: 1.72 }, { payMul: 1.05 }),
    // c278 (c275 Econ #2): one on every odd level, at almost the same price: with rising prices, as at home, the island earned more than the main zoo after a week. payMul 1: with the island's own 1.7 it still did on day 7. c279 (c278 Econ #1): .95 and a crocodile at 1.7 made the crocodile the best animal of the island; now each one earns more than those before it
    land('serval', 'Serval', 11, 26000, 3, 3, 7200, 'steppe', { real: .8, t: 'quad', b: '#e6b45e', l: '#fff3da', a: '#3a2a1c', spots: '#3a2a1c', s: .82 }, { payMul: 1 }),
    land('wildebeest', 'Blue Wildebeest', 13, 30000, 3, 3, 9000, 'savanna', { real: 1.0, t: 'quad', b: '#7f7f8a', l: '#a9a6a8', a: '#2e2a2c', s: .95 }, { payMul: 1 }),
    land('caracal', 'Caracal', 15, 35000, 3, 3, 9000, 'sage', { real: .8, t: 'quad', b: '#cf8148', l: '#ffeed8', a: '#2b1d16', s: .86 }, { payMul: 1 }),
    land('caraval', 'Caraval', 15, 34000, 3, 3, 9000, 'steppe', { real: .8, t: 'quad', b: '#dc9a50', l: '#fff0d8', a: '#33221a', spots: '#6e4022', s: .85 }, { hybrid: 1, payMul: 1 }),
    land('aardvark', 'Aardvark', 17, 42000, 3, 3, 9000, 'sage', { real: .8, t: 'quad', b: '#cda28e', l: '#f0d8c8', a: '#7d5a4e', s: .86, half: 1.42 }, { payMul: 1 }),
    land('secretarybird', 'Secretary Bird', 19, 50000, 3, 3, 9000, 'savanna', { real: .9, t: 'bird', b: '#b9c0ca', l: '#f8f7f3', a: '#2b2930', face: '#f0843a', leg: '#e6b596', s: .84, half: .95 }, { payMul: 1 }),
    land('leopard', 'African Leopard', 21, 60000, 3, 3, 9000, 'jungle', { real: .92, t: 'quad', b: '#e9ad4a', l: '#fff2d8', a: '#4a2c16', spots: '#4a2c16', s: .92 }, { payMul: 1 }),
    // c301 (council c296 Econ #2): three pens for the weeks after the Leopard, with the numbers of the Economy seat; each still earns more than those before it
    land('buffalo', 'Cape Buffalo', 24, 372000, 4, 3, 9000, 'savanna', { real: 1.05, t: 'quad', b: '#6b5d58', l: '#94857b', a: '#2c2322', s: 1.02 }, { payMul: .25 }),
    land('pangolin', 'Ground Pangolin', 27, 485000, 3, 3, 9000, 'steppe', { real: .95, t: 'hopper', run: 1, b: '#b98a52', l: '#ecd9bd', a: '#6e4a28', s: .84, half: 1.0 }, { payMul: .28 }),
    land('humpback', 'Humpback Whale', 30, 530000, 4, 3, 9000, 'deep', { t: 'whale', b: '#48566c', l: '#f1f5f7', a: '#28323f', s: 1.5 }, { payMul: .37, zone: 'ocean' }),
    // c344 (council c341 Economy #1): the last new pen of both islands was the Humpback, on day 66 at once a day and day 37 at three
    land('gerenuk', 'Gerenuk', 33, 700000, 3, 3, 9000, 'sage', { real: 1.0, t: 'quad', b: '#c98a56', l: '#fdf3e4', a: '#6b3a22', s: .84 }, { payMul: .36 }),
  ];
  const RARE = {
    meerkat: { name: 'Snow Meerkat', b: '#efe9df', l: '#ffffff', a: '#6d5c50' }, fennec: { name: 'Rose Fennec', b: '#e98f8f', l: '#ffe9e4', a: '#7d2f3c' },
    warthog: { name: 'Red Warthog', b: '#c4633c', l: '#eba783', a: '#5e2718' }, ostrich: { name: 'White Ostrich', b: '#f4f0e8', l: '#ffffff', a: '#8fb0cc' },
    gazelle: { name: 'Black Gazelle', b: '#54423a', l: '#f6ece0', a: '#241a16' }, hyena: { name: 'Silver Hyena', b: '#a3a7b0', l: '#dde0e6', a: '#2e323a', spots: '#4a4f5a' },
    lemur: { name: 'Red Lemur', b: '#b5532f', l: '#fdf3e6', a: '#2a1a18' }, crocodile: { name: 'Golden Crocodile', b: '#dcae42', l: '#fbeeb8', a: '#8a6420' },
    serval: { name: 'White Serval', b: '#f1ece2', l: '#ffffff', a: '#8a7c6c', spots: '#a3978a' }, wildebeest: { name: 'Golden Wildebeest', b: '#dcaa58', l: '#f6e2b4', a: '#8a5520' }, caracal: { name: 'Black Caracal', b: '#4c4040', l: '#8d7a70', a: '#171011' },
    caraval: { name: 'Silver Caraval', b: '#b4bac6', l: '#f2f5f8', a: '#3a3f4a', spots: '#5d6472' }, aardvark: { name: 'Plum Aardvark', b: '#946f94', l: '#e2cbe0', a: '#52354f' }, secretarybird: { name: 'Blue Secretary Bird', b: '#7fa9dc', l: '#eef5fd', a: '#27406b', face: '#f7c04a' }, leopard: { name: 'Black Leopard', b: '#45404e', l: '#77707f', a: '#211d28', spots: '#221e2a' },
    gerenuk: { name: 'Silver Gerenuk', b: '#b4b9c4', l: '#ffffff', a: '#6d7484' }, buffalo: { name: 'Red Buffalo', b: '#b8633a', l: '#e0a27c', a: '#54241a' }, pangolin: { name: 'Rose Pangolin', b: '#d98a94', l: '#fbe6e2', a: '#8a3f52' }, humpback: { name: 'White Humpback', b: '#e9eef0', l: '#ffffff', a: '#93a5b0' },
  };
  // c290 (c287 Econ #3): what the waterhole can become, one after the other, for gems: looks only, no appeal, XP or coins. 40, 90 and 160 gems cost half a level at home by day 28 (the daily Wild gift went without), 25, 50 and 80 .13. It stays when the waterhole is sold.
  // c293 (c290 Econ #3): the Wild gift no longer goes without: its 30 gems count here as well, so the prices are for some days of gifts
  Z.POND = [null, { name: 'Water Lilies', gems: 60, lvl: 10 }, { name: 'Little Waterfall', gems: 120, lvl: 16 }, { name: 'Lanterns', gems: 180, lvl: 22 }, { name: 'Desert Roses', gems: 240, lvl: 26 }, { name: 'Rainbow', gems: 300, lvl: 30 },
    /* c351 (council c347 Economy #3): from day 36 to 60 on 110 to 190 gems a week had nothing to fill; the landing places of both islands (js/dock.js) */ { name: 'Jetty Lamps', gems: 200, lvl: 32, dock: 1 }, { name: 'Flower Tubs', gems: 240, lvl: 34, dock: 2 }, { name: 'Fishing Boat', gems: 280, lvl: 36, dock: 3 }, { name: 'Pennants', gems: 320, lvl: 39, dock: 4 }];
  const keep = ids => ids.map(id => Z.DECOR.find(d => d.id === id));
  const DECOR = [
    { id: 'acaciat', name: 'Acacia', lvl: 1, cost: 35, w: 1, h: 1, xp: 2, appeal: 2, max: 12, upTo: 60 /* c318 */ },
    { id: 'aloe', name: 'Aloe', lvl: 1, cost: 20, w: 1, h: 1, xp: 1, appeal: 1, max: 12, upTo: 60 },
    ...keep(['bench', 'lamp', 'bin', 'fountain', 'palm']),
    { id: 'waterhole', name: 'Waterhole', lvl: 5, cost: 1500, hole: 1, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 }, // c279 (water.js)
    { id: 'mound', name: 'Termite Mound', lvl: 6, cost: 300, w: 1, h: 1, xp: 6, appeal: 6, max: 12, upTo: 60 },
    { id: 'baobab', name: 'Baobab', lvl: 9, cost: 2000, w: 2, h: 2, xp: 30, appeal: 25, max: 3 },
    ...keep(['sweeper', 'arch', 'rainbow']),
    { id: 'wall', name: 'Stone Wall', lvl: 16, cost: 2000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 },
    ...keep(['steps']), // one object for both islands: Z.DC holds one per id
    { id: 'cactbed', name: 'Cactus Bed', lvl: 22, cost: 12000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 }, // c319 (js/garden.js)
    ...[['siva', 'Sivatherium Dig', 21], ['ebird', 'Elephant Bird Dig', 26], ['sabre', 'Sabre-toothed Dig', 29]] /* c336: 31 and 33 left 22 days without a find at one visit a day */.map(([k, name, lvl]) => ({ id: 'bed_' + k, name, lvl, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 })), // c306 (bones.js)
  ];
  for (const p of SPECIES) if (p.cyc >= 7200) p.late = 1; // c283 (c281 Econ #1): after a longer gap they pay up to 1.6 rounds (Z.habRounds); a third visit a day earned nothing here
  for (const p of SPECIES) DECOR.push({ id: 'gs_' + p.id, name: p.name + ' Trophy', lvl: 99, cost: 0, gstat: p.id, w: 1, h: 1, xp: 0, appeal: 0, max: 1 });

  // ---------- goals: a short list of its own; what the main zoo has taught is not taught again ----------
  const N = SPECIES.length, stars = s => Z.totalStars(s), rares = s => (s.rares || []).length, fam = s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length;
  const build = (sp, r) => { const p = SPECIES.find(q => q.id === sp); return { id: 'ab_' + sp, lvl: p.lvl, text: 'Build a' + (/^[AEIOU]/.test(p.name) ? 'n ' : ' ') + p.name + (p.zone === 'ocean' ? ' tank' : ' habitat'), chk: s => Z.count(s, sp) >= 1, prog: s => Z.count(s, sp) ? [1, 1] : [Math.min(s.coins, Z.habCost(sp)), Z.habCost(sp)], r }; };
  const second = (sp, r) => { const p = SPECIES.find(q => q.id === sp); return { id: 'a2_' + sp, lvl: p.lvl, after: 'ab_' + sp, text: 'Add a second ' + p.name, chk: s => s.habs.some(h => h.sp === sp && h.n >= 2), r }; }, level = (n, r) => ({ id: 'a_l' + n, lvl: n - 1, text: 'Reach level ' + n, chk: s => s.lvl >= n, prog: s => s.lvl >= n ? [1, 1] : s.lvl === n - 1 ? [Math.floor(s.xp), Z.xpNeed(n - 1)] : [0, 1], r });
  // the last four animals come at levels 24, 27, 30 and 33: a step for each, what the last one paid shared among them
  const LATE = { 16: 24, 17: 27, 18: 30 }, last4 = (n, c, g) => ({ coins: Math.round(c / 4 / 1000) * 1000, gems: Math.floor(g / 4) + (n === N ? g % 4 : 0) });
  const chain = (id, L, text, of, pay) => L.map((n, i) => ({ id: id + n, after: i ? id + L[i - 1] : undefined, text: text(n), chk: s => of(s) >= n, prog: s => [of(s), n], r: pay(n, i) }));
  const MEET = chain('a_meet', [1, 5, 15] /* c284: up to all 105 they were four goals of the same; now the stories are */, n => n === 1 ? 'Greet both at the waterhole' : n + ' pairs at the waterhole', s => Z.meets(s), (n, i) => ({ coins: 1500 * Math.pow(4, i), gems: 1 + i })).map((g, i) => i ? g : { ...g, after: 'a_water' }); // the pairs at the waterhole
  const FAR = chain('a_far', [1, 6, 15, 30], n => n === 1 ? 'Greet a guest from home' : 'Greet ' + n + ' guests from home', s => Z.farSeen(s).length, (n, i) => ({ gems: [2, 4, 6, 10][i] })).map((g, i) => i ? g : { ...g, after: 'a_tale1' }).concat(chain('a_two', [11, 26, 34], n => 'Greet ' + n + ' guests again', s => Z.farSeen2(s).length, (n, i) => ({ gems: [10, 12, 15][i] })).map((g, i) => i ? g : { ...g, after: 'a_far30' })) /* c294 (council c293 Slop #2): 'Greet 45 guests from home', and there are 34 */; // c286: the land animals of the first zoo come over, one a day (guests.js)
  const TALE = chain('a_tale', [1, 3, 6, 10], n => n === 1 ? 'See a waterhole story' : 'See ' + n + ' waterhole stories', s => Z.talesSeen(s).length, (n, i) => ({ coins: [1000, 20000, 324000, 2916000][i], gems: 2 + 2 * i })).map((g, i) => i ? g : { ...g, after: 'a_meet1' }); // c284 (c281 Advocate #1); c285 (c284 Econ #2): the first two stand where they are met, not behind every star goal
  const GOALS = [
    { id: 'a_pup', text: 'Meet the Meerkat pup', when: s => s.stats.pup === 1 || s === Z.S && !!Z.pupHere && !!Z.pupHere(), chk: s => s.stats.pup === 1, r: { coins: 320 } }, // c307 (council c305 Loop #2)
    { id: 'a_bone', lvl: 21, text: 'Tap the bone', when: s => !!Z.bonesAll && (Z.bonesAll(s) > 0 || s === Z.S && !!Z.boneHere()), chk: s => !!Z.bonesAll && Z.bonesAll(s) > 0, r: { gems: 1 } }, // c306
    // c311 (council c308 Loop #3): thirty days of bones stood on no card. A skeleton counts on its own; while a bone lies in the pen the card says so. The 5 gems are those Z.digBone paid
    ...[['siva', 'Sivatherium', 12], ['ebird', 'Elephant Bird', 9], ['sabre', 'Sabre-toothed Cat', 9]].map(([k, name, n]) => ({ id: 'a_sk_' + k, lvl: 21, text: name, bone: k, get step() { return Z.boneHere && Z.boneHere() && (Z.boneNow(Z.S) || {}).k === k ? 'Tap the bone' : undefined; }, when: s => !!Z.boneNow && (Z.boneNow(s) || {}).k === k && s.goals.includes('a_bone'), chk: s => !!Z.boneN && Z.boneN({ k, n }, s) >= n, prog: s => [Z.boneN ? Z.boneN({ k, n }, s) : 0, n], r: { gems: 5 } })),
    { id: 'a_amb', text: 'Tap the amber', when: s => !!Z.amber && (Z.amber(s).length > 0 || s === Z.S && !!Z.amberHere()), chk: s => !!Z.amber && Z.amber(s).length > 0, r: { gems: 1 } },
    ...[2, 3, 4, 5].map(n => ({ id: 'a_amb' + n, text: 'Tap the amber', when: s => !!Z.amber && Z.amber(s).length >= n - 1 && (Z.amber(s).length >= n || s === Z.S && !!Z.amberHere()), chk: s => !!Z.amber && Z.amber(s).length >= n, r: { coins: 40 } })), // c307 (council c305 FTUE #3): the wait for the Nursery showed a grey button while the second piece lay there
    // c305 (council c302 FTUE #3): the first piece only; it was made for the quiet waits and no card named it; first in the list, or it is neither shown nor paid
    build('meerkat', { coins: 60, xp: 12 }), build('fennec', { coins: 150, xp: 40 }),
    ...[['a_find1', 2, 'guineafowl', 'Helmeted Guineafowl'], ['a_find2', 3, 'hyrax', 'Rock Hyrax']].map(([id, lvl, w, nm]) => ({ id, lvl, find: 'w:' + w, when: s => (Z.WILDS || []).some(q => q.id === w && Z.wildHere(q, s)), text: 'Find the ' + nm, chk: s => !!Object(s.stats.hello)['w:' + w], r: { gems: 1 } })), // c288 (c287 FTUE #1): as the crab and the hedgehog on the first island
    second('meerkat', { coins: 40, xp: 10 }), second('fennec', { coins: 80, xp: 20 }), level(3, { coins: 200 /* c300 (council c299 FTUE #2): 100 and 150; two waits of three minutes stood one after the other, for the Warthog and for the Nursery. 300 and 400 emptied visits on days 5 and 7 */, gems: 1 }), // c276 (c275 FTUE #1): the phone's one card went straight to 'Reach 5 habitat stars', the worst buy of the first ten minutes
    { id: 'a_land', text: 'Expand your island', chk: s => s.chunks.length > 4 || !!s.land, prog: s => s.land ? [1, 1] : [Math.min(s.coins, Z.chunkInfo().cost), Z.chunkInfo().cost], r: { coins: 200, gems: 1 } },
    build('warthog', { coins: 300, xp: 40 }), second('warthog', { coins: 150, xp: 20 }), level(4, { coins: 250, gems: 1 }),
    { id: 'a_nest', lvl: 4, text: 'Build the Nursery', chk: s => s.builds.some(b => b.t === 'nursery'), prog: s => s.builds.some(b => b.t === 'nursery') ? [1, 1] : [Math.min(s.coins, Z.BD.nursery.cost), Z.BD.nursery.cost], r: { coins: 400, xp: 30 } },
    { id: 'a_breed', lvl: 4, after: 'a_nest', text: 'Breed a baby animal', chk: s => s.stats.bred >= 1, r: { coins: 400, gems: 1 } }, // c288: after the Nursery no card asked for it
    { id: 'a_water', lvl: 5, text: 'Place the Waterhole', chk: s => !!Z.waterhole(s), prog: s => Z.waterhole(s) ? [1, 1] : [Math.min(s.coins, Z.DC.waterhole.cost), Z.DC.waterhole.cost], r: { coins: 500, gems: 1 } },
    MEET[0], TALE[0], // c282 (c281 FTUE #1): it pays for itself at once and brings the Ostrich nearer; it stood fourth in the list, and no card ever led there
    build('ostrich', { coins: 500, xp: 60 }), second('ostrich', { coins: 300, xp: 30 }) /* c321 (council c320 FTUE #2) */, build('gazelle', { coins: 700, xp: 80 }), build('hyena', { coins: 1200, xp: 120 }), TALE[1], FAR[0], build('lemur', { coins: 2500, xp: 200 }), build('crocodile', { coins: 5000, gems: 3 }),
    build('serval', { coins: 8000, xp: 250 }), build('wildebeest', { coins: 9000, xp: 300 }), build('caracal', { coins: 10000, xp: 350 }), { id: 'a_mix', lvl: 15, text: 'Crossbreed a Caraval', chk: s => Z.count(s, 'caraval') + (s.inv.caraval || 0) >= 1, r: { coins: 30000, gems: 5 } }, build('aardvark', { coins: 12000, xp: 400 }), build('secretarybird', { coins: 14000, xp: 450 }), build('leopard', { coins: 18000, gems: 5 }), build('buffalo', { coins: 60000, gems: 5 }), build('pangolin', { coins: 80000, gems: 5 }), build('humpback', { coins: 100000, gems: 10 }), /* c301 */ build('gerenuk', { coins: 120000, gems: 10 }), /* c344 */
    { id: 'a_star4', lvl: 4, text: 'Reach 4 habitat stars', chk: s => stars(s) >= 4, prog: s => [stars(s), 4], r: { coins: 1000, gems: 1 } }, // c313 (council c311 FTUE #2): two and a half minutes on a grey button before the waterhole; its pay is half of that for five
    ...chain('a_star', [5, 10, 15, 20, 25, 32, 40, 48, 56, 64, 72, 80, 88, 96, 110, 125, 140, 160, 180, 200, 12 * N], n => 'Reach ' + n + ' habitat stars', stars, (n, i) => ({ coins: Math.round(2000 * Math.pow(1.75, Math.min(i, 13)) * Math.pow(1.2, Math.max(0, i - 13)) / 100) * 100, gems: 2 + (Math.min(i, 14) >> 1) })).map((g, i) => i ? g : { ...g, after: 'a_star4', r: { coins: 1000, gems: 1 } }),
    ...MEET.slice(1),
    ...TALE.slice(2),
    ...FAR.slice(1),
    ...chain('a_plot', [8, 14, 20], n => 'Own ' + n + ' plots', s => s.chunks.length, (n, i) => ({ coins: 3000 * Math.pow(4, i), gems: 3 + i })),
    ...chain('a_rare', [1, 2, 4, 6, 9, 12, 15, 16, 17, 18].filter(n => n < N).concat(N) /* c347 (council c344 Economy #1b): from 15 both lists jumped to the last one and waited for level 33 */, n => n === 1 ? 'Find a rare colour' : 'Find ' + n + ' rare colours', rares, (n, i) => n > 15 ? last4(n, 5000 * Math.pow(2.4, 7), 17) : ({ coins: 5000 * Math.pow(2.4, i), gems: 3 + 2 * i })).map((g, i) => i ? (/^a_rare1[678]$/.test(g.id) ? { ...g, lvl: LATE[g.id.slice(-2)] } : g.id === 'a_rare' + N ? { ...g, lvl: Math.max(...SPECIES.map(p => p.lvl)) /* c312 (council c311 Loop #3): the last colour belongs to an animal nobody can have before */ } : g) : { ...g, lvl: 4, after: 'a_nest' }), // c279 (c278 FTUE #1): it stood there from the first minute and led to a Nursery that opens at level 4
    ...chain('a_wild', [1, 3, 6, 8, 10, 12, 15, 18, 21, 24] /* c311 (council c308 Loop #3): 1, 3, 6, 10, 15, 20, 24: 'Fund 10' stood at the end of 24 visits in a row; the same 56 gems */, n => 'Fund ' + n + ' wild plot' + (n > 1 ? 's' : ''), s => Object.keys(Object(s.stats.wl)).length, (n, i) => ({ gems: [5, 5, 5, 4, 5, 5, 6, 6, 7, 8][i] })).map((g, i) => i ? g : { ...g, lvl: 23, text: 'First wild plot', prog: s => { const w = Object.keys(Object(s.stats.wl)).length ? null : Z.wildNext(s); return w ? [Math.floor(w.have), w.need] : [1, 1]; } /* c304 (council c302 Slop #3): 'Fund 1 wild plot' stood for days while the sheet behind it counted 20/40 */ }), // c283
    ...Array.from({ length: 30 }, (_, i) => ({ id: 'a_more' + (i + 1), after: i ? 'a_more' + i : 'a_wild24', when: s => !!Z.fundBase(s), text: 'Fund 170 wild projects', chk: s => Z.fundHave(s, i + 1) >= 170, prog: s => [Z.fundHave(s, i + 1), 170], r: { gems: 8 } })), // c349 (council c347 Loop #3): with the 24th plot the list of the island was empty
    ...Z.pairGoals('a_pair', 22) /* c342 */,
    { id: 'a_album', lvl: Math.max(...SPECIES.map(p => p.lvl)), text: 'Album: ' + N + ' animals', chk: s => s.album.length >= N, prog: s => [s.album.length, N], r: { coins: 20000, gems: 10 } },
    ...chain('a_fam', [1, 3, 6, 10, 15, 16, 17, 18, N], n => 'All-rare families ' + n, fam, (n, i) => n > 15 ? last4(n, 1200000, 20) : ({ coins: 200000 * (i + 1), gems: 10 + 2 * i })).map((g, i) => i ? (/^a_fam1[678]$/.test(g.id) ? { ...g, lvl: LATE[g.id.slice(-2)] } : g.id === 'a_fam' + N ? { ...g, lvl: Math.max(...SPECIES.map(p => p.lvl)) } : g) : { ...g, after: 'a_rare6' }),
  ].map(g => { if (g.id === 'a_star5' || g.id === 'a_plot8') g.lvl = 4; if (g.after === undefined) delete g.after; return g; });
  const EXTRA = Object.fromEntries(Object.entries(Z.LVL_EXTRA).map(([l, L]) => [l, L.filter(t => /^Nursery/.test(t) && +l < 24)]).filter(([, L]) => L.length)); for (let k = 0; k < 7; k++) (EXTRA[10 + 2 * k] || (EXTRA[10 + 2 * k] = [])).push('★' + (6 + k) + ' for every animal'); EXTRA[15] = ['New crossbreed: Caraval'].concat(EXTRA[15] || []); EXTRA[38] = ['Flower Ring']; for (let l = 39; l < 45; l++) EXTRA[l] = [Math.min(19, 3 * (l - 37)) + ' Flower Rings']; /* c346; c348: how many there are, as the open pens of the main zoo count */ // as Z.maxStars gives them

  (EXTRA[23] || (EXTRA[23] = [])).push('Wild plots');
  // c283 (c278 Econ #3, c281 Loop #1): from level 26 the projects make wild land here too, from the first one on; when every plot is used the island itself grows (Z.risePlot)
  const WLAND = [{ id: 'oatgrass', name: 'Red Oat Grass', fly: 0, snd: 'w:wings', at: [[2, 3], [3, 3], [3, 2], [2, 2]] }, { id: 'mudpan', name: 'Mud Pan', lip: ['#c08d5c', '#6f452a', '#e6c296'] /* what hangs over its cliff */, wet: 1, fly: 1, snd: 'w:frog', at: [[2, 2], [1, 1], [2, 1], [1, 2]] }, { id: 'thorns', name: 'Thorn Grove', lip: ['#98a349', '#4c5422', '#c6cf7c'], high: 1 /* two rows before an animal stay low, not one (render.js) */, fly: 2, snd: 'w:bird', at: [[3, 3], [3, 2], [2, 3], [3, 1], [1, 3]] }, { id: 'kopje', name: 'Red Kopje', lip: ['#c4704a', '#7a3420', '#e2a07a'], fly: 0, snd: 'w:bird', at: [[2, 2], [3, 3], [2, 3], [3, 2]] }];

  const SETS = [null, { SPECIES, HYBRIDS: [{ a: 'serval', b: 'caracal', r: 'caraval', hint: 'two cats with fine ears' }], DECOR, GOALS, RARE, LVL_EXTRA: EXTRA, FUND_LVL: 23 /* c285 (c284 Econ #1): at 26 the wild land came after most of the island was over */, WILDS: [], WVARS: [] /* both: savanna.js */, WLAND }];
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
