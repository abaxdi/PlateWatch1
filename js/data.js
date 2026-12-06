/* Wildtide Zoo — game data. All balance numbers live here so the loop can tune them. */
window.Z = window.Z || {};
(function (Z) {
  Z.CFG = {
    tile: 64, mapW: 40, mapH: 35, chunk: 5, // 8×7 plots: the island grows outward one plot at a time
    startCoins: 300, startGems: 10,
    oceanX: 40,                      // no water tiles: sea animals live in tanks on land (the sea is only scenery past the map)
    startChunks: ['1,1', '2,1', '1,2', '2,2'],
    habPriceMult: 1.5,               // new habitat = species cost * this (includes first animal)
    sellRefund: 0.25,
    trashEverySec: 90, trashMax: 6, trashEveryLate: 900, trashMaxLate: 2,
    appealCap: 100, appealIncomeAt100: 0.5, // +50% income at 100 appeal
    gemsPerLevel: 1, gemsEvery5: 3,
    rushSecPerGem: 600,
  };

  // ---- economy curves (tuned by the loop; see docs/targets.json) ----
  // dailyROI: coins a casual player (6 check-ins a day) earns per day, per coin spent. Falls with level,
  // while income per TILE rises with level, so bigger animals win once land gets scarce.
  Z.ECON = { roiBase: 5.0, roiDecay: 0.875, roiDecayLate: 0.93, roiSplitLvl: 9, hybridRoi: 1.15, xpPerCoinCollect: 0.12, xpPerCoinSpent: 0.1, xpBase: 110, xpGrowth: 1.65,
    landBase: 300, landGrowth: 1.35, landCap: 1500000 /* c49 Econ #2 (sweep: peak10-14 1.87 → 1.46M, whale unchanged) */, fundXp: .6, starBaseTop: 1.75, xpCap: 1.2e7, xpLate: 1.25 /* c106 Econ #1 tried 1.0: final L26 (fail), reverted */, priceMult: 2 /* c122 Econ #2: Lv 19+ habitats are a save-up (with the single star cap) */, babyXp: 1.5 /* c42: babies join habitats far more now (4 per habitat, extra nests) */, penScale: 3, penRamp: .1, fundXpPerCoin: .12, landTime0: 600, landTimeGrowth: 1.45, landTimeCap: 21600, oceanBase: 8000, oceanGrowth: 2.0, checkins: 6, sessionSec: 300, jobReward: .1, starTiers: 2, capMin1: 1, starLate: 1, capLate: 1,
    jobW: { litter: .1, collect: .5, rarebreed: 1, star: 1, breed: 1.5 }, jobXp: .01, jobXpLate: .015 /* c131 Econ #1: from L25 a job pays .015 of a level (was .03), so week 3 doesn't outrun the unlock list */ }; // job coins weighted by effort (litter was 14% of all income)
  Z.collectsPerDay = cyc => Math.min(86400 / cyc, Z.ECON.checkins * (1 + Math.floor(Z.ECON.sessionSec / cyc)));
  // xp needed to go from level L to L+1
  Z.LVL_EXTRA = { 24: ['New crossbreed: Pizzly', '★3 for Lv 1–3 animals'], 25: ['★8 for Lv 10+ animals', 'New crossbreed: Geep'], 14: ['Nursery 2'], 19: ['★6 for Lv 10+ animals'], 20: ['Nursery 3', 'Wild projects'], 21: ['★7 for Lv 10+ animals'], 23: ['Nursery 4', '★6 for Lv 4–9 animals'], 27: ['★9 for Lv 10+ animals'],   29: ['★7 for Lv 4–9 animals'], 26: ['Nursery 5'], 28: ['★4 for Lv 1–3 animals'], 31: ['★10 for Lv 10+ animals'], 30: ['★8 for Lv 4–9 animals'] /* c128 Econ #3: L30/L31 unlock something */, 32: ['Nursery 6'], 33: ['★5 for Lv 1–3 animals'], 34: ['★9 for Lv 4–9 animals'], 35: ['★11 for Lv 10+ animals'] /* c134 Loop #3: L32–35 still unlock something */ /* c103 Loop #3 (c100): late levels still unlock something */ } /* c76 QA #2: text matches maxStars */; // c51 Econ #1: late levels unlock something (shown on level-up)
  Z.xpNeed = L => { if (L === 1) return 90; const base = Math.round(Z.ECON.xpBase * Math.pow(Z.ECON.xpGrowth, L - 1) + 10 * L); return L === 4 || L === 5 ? Math.round(base * .5) : Math.min(base * (L >= 21 ? Z.ECON.xpLate || 1 : 1), Z.ECON.xpCap || Infinity); }; // xpCap: late levels keep coming once the collection is complete // quick first level-up (FTUE); L5→6 halved (was a 3.7h wall)

  // art: type, colours (b body, l belly/light, a accent), feature flags
  Z.SPECIES = [
    // ---------- land ----------
    { id: 'bunny', name: 'Bunny', zone: 'land', lvl: 1, cost: 40, w: 2, h: 2, cap: 1, herd: 4, starter: 1, cyc: 30, inc: 3, xp: 1, ground: 'grass',
      art: { real: 0.55, t: 'hopper', b: '#d9c3a5', l: '#f6ede1', a: '#f29bb0', ears: 'long', s: 0.55 } },
    { id: 'duck', name: 'Duck', zone: 'land', lvl: 1, cost: 90, w: 2, h: 2, cap: 1, herd: 2, starter: 1, cyc: 60, inc: 7, xp: 1, ground: 'pond',
      art: { real: 0.55, t: 'bird', b: '#f7e7b0', l: '#fff8dc', a: '#f39c12', s: 0.55, duck: 1 } },
    { id: 'donkey', name: 'Donkey', zone: 'land', lvl: 2, cost: 200, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 120, inc: 14, xp: 2, ground: 'dirt',
      art: { real: 0.8, t: 'quad', b: '#9c8b78', l: '#efe4d4', a: '#55473a', ears: 'donkey', mane: 'brush', s: 0.75 } },
    { id: 'penguin', name: 'Penguin', zone: 'land', lvl: 3, cost: 400, w: 2, h: 2, cap: 1, herd: 2, starter: 1, cyc: 300, inc: 32, xp: 3, ground: 'snow',
      art: { real: 0.7, t: 'bird', b: '#22272e', l: '#f7f7f7', a: '#f5a623', s: 0.6, penguin: 1 } },
    { id: 'kangaroo', name: 'Kangaroo', zone: 'land', lvl: 4, cost: 750, w: 3, h: 3, cap: 1, herd: 3, cyc: 600, inc: 60, xp: 4, ground: 'sand',
      art: { real: 0.85, t: 'hopper', b: '#c27a46', l: '#e9c39d', a: '#6b3d1f', ears: 'pointy', s: 0.9, roo: 1 } },
    { id: 'zebra', name: 'Zebra', zone: 'land', lvl: 5, cost: 1300, w: 3, h: 3, cap: 1, herd: 3, cyc: 900, inc: 95, xp: 5, ground: 'savanna',
      art: { real: 0.85, t: 'quad', b: '#f4f4f4', l: '#ffffff', a: '#1d1d1d', ears: 'tall', mane: 'stripe', stripes: '#1d1d1d', s: 0.85 } },
    { id: 'panda', name: 'Panda', zone: 'land', lvl: 6, cost: 2200, w: 3, h: 3, cap: 1, herd: 3, cyc: 1800, inc: 170, xp: 7, ground: 'bamboo',
      art: { real: 0.85, t: 'quad', b: '#f6f6f2', l: '#ffffff', a: '#1f1f1f', ears: 'round', panda: 1, chunky: 1, s: 0.85 } },
    { id: 'gorilla', name: 'Gorilla', zone: 'land', lvl: 6, cost: 2800, w: 3, h: 3, cap: 1, herd: 3, cyc: 2400, inc: 200, xp: 8, ground: 'jungle',
      art: { real: 0.9, t: 'ape', b: '#3b3633', l: '#8c8580', a: '#2a2522', face: '#55504b', silver: 1, s: 0.95 } },
    { id: 'tiger', name: 'Tiger', zone: 'land', lvl: 7, cost: 3500, w: 3, h: 3, cap: 1, herd: 3, cyc: 2700, inc: 260, xp: 9, ground: 'jungle',
      art: { real: 0.9, t: 'quad', b: '#f08a24', l: '#fde8cf', a: '#2a1a10', ears: 'round', stripes: '#2a1a10', tail: 'long', s: 0.9 } },
    { id: 'lion', name: 'Lion', zone: 'land', lvl: 8, cost: 5000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 340, xp: 11, ground: 'savanna',
      art: { real: 0.9, t: 'quad', b: '#e0a94f', l: '#f6dcae', a: '#9a5a1e', ears: 'round', mane: 'lion', tail: 'tuft', s: 0.95 } },
    { id: 'giraffe', name: 'Giraffe', zone: 'land', lvl: 9, cost: 7500, w: 4, h: 4, cap: 1, herd: 3, cyc: 5400, inc: 480, xp: 14, ground: 'savanna',
      art: { real: 1.25, t: 'quad', b: '#f2c260', l: '#fbe4ad', a: '#9c5b22', ears: 'pointy', spots: '#a8642a', neck: 1, horns: 1, s: 1.0 } },
    { id: 'elephant', name: 'Elephant', zone: 'land', lvl: 11, cost: 15000, w: 4, h: 4, cap: 1, herd: 3, cyc: 7200, inc: 700, xp: 18, ground: 'dirt',
      art: { real: 1.3, t: 'quad', b: '#a3afba', l: '#cdd5dc', a: '#6b7885', ears: 'fan', trunk: 1, chunky: 1, s: 1.35 } },
    { id: 'polarbear', name: 'Polar Bear', zone: 'land', lvl: 13, cost: 24000, w: 4, h: 4, cap: 1, herd: 3, cyc: 10800, inc: 1000, xp: 22, ground: 'snow',
      art: { real: 1.0, t: 'quad', b: '#efe6cf', l: '#fbf6e8', a: '#2b2b2b', ears: 'round', chunky: 1, bear: 1, s: 1.2 } },
    { id: 'goat', name: 'Goat', zone: 'land', lvl: 2, cost: 150, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 90, inc: 10, xp: 2, ground: 'dirt',
      art: { real: 0.7, t: 'quad', b: '#f1ece2', l: '#ffffff', a: '#7a6a58', ears: 'pointy', horns: 1, s: 0.65 } },
    { id: 'sheep', name: 'Sheep', zone: 'land', lvl: 3, cost: 300, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 240, inc: 25, xp: 3, ground: 'grass',
      art: { real: 0.72, t: 'quad', b: '#fbf8ef', l: '#ffffff', a: '#3a3330', ears: 'round', chunky: 1, wool: 1, s: 0.7 } },
    { id: 'fox', name: 'Fox', zone: 'land', lvl: 3, cost: 500, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 360, inc: 40, xp: 3, ground: 'grass',
      art: { real: 0.7, t: 'quad', b: '#e2772e', l: '#fff4e6', a: '#3a2416', ears: 'pointy', tail: 'brush', snout: 'wedge', s: 0.65 } },
    { id: 'deer', name: 'Deer', zone: 'land', lvl: 4, cost: 900, w: 3, h: 3, cap: 1, herd: 3, cyc: 720, inc: 70, xp: 4, ground: 'grass',
      art: { real: 0.88, t: 'quad', b: '#b8784a', l: '#f2dfc8', a: '#5a3a22', ears: 'pointy', antlers: 1, spots: '#f3e2cc', s: 0.85 } },
    { id: 'monkey', name: 'Monkey', zone: 'land', lvl: 5, cost: 1500, w: 2, h: 2, cap: 1, herd: 3, cyc: 1200, inc: 110, xp: 5, ground: 'jungle',
      art: { real: 0.75, t: 'ape', b: '#8a5a34', l: '#c99a6a', a: '#5a3a20', face: '#e8c49a', ears: 'c', tail: 1, s: 0.6 } },
    { id: 'wolf', name: 'Wolf', zone: 'land', lvl: 6, cost: 2600, w: 3, h: 3, cap: 1, herd: 3, cyc: 2100, inc: 190, xp: 7, ground: 'snow',
      art: { real: 0.75, t: 'quad', b: '#7c8896', l: '#eef1f4', a: '#3a424c', ears: 'pointy', tail: 'brush', tipC: '#3a424c', snout: 'wedge', s: 0.85 } },
    { id: 'chimp', name: 'Chimpanzee', zone: 'land', lvl: 8, cost: 5500, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 360, xp: 11, ground: 'jungle',
      art: { real: 0.75, t: 'ape', b: '#4a382c', l: '#6b5444', a: '#2e2219', face: '#e2bf96', ears: 'c', s: 0.72 } },
    { id: 'cheetah', name: 'Cheetah', zone: 'land', lvl: 9, cost: 8000, w: 3, h: 3, cap: 1, herd: 3, cyc: 5400, inc: 500, xp: 14, ground: 'savanna',
      art: { real: 0.8, t: 'quad', b: '#efc35a', l: '#fbecc4', a: '#2a1a10', ears: 'round', spots: '#2a1a10', tail: 'long', s: 0.9 } },
    { id: 'camel', name: 'Camel', zone: 'land', lvl: 10, cost: 11000, w: 3, h: 3, cap: 1, herd: 3, cyc: 6300, inc: 600, xp: 16, ground: 'sand',
      art: { real: 1.05, t: 'quad', b: '#d6aa6a', l: '#efd4a6', a: '#8a6236', ears: 'round', hump: 1, neck: 'camel', s: 1.05 } },
    { id: 'rhino', name: 'Rhino', zone: 'land', lvl: 12, cost: 20000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000, inc: 900, xp: 20, ground: 'dirt',
      art: { real: 1.15, t: 'quad', b: '#a89d88', l: '#cbc2b0', a: '#6d6452', ears: 'round', horns: 1, horn: 'nose', chunky: 1, s: 1.2 } },
    { id: 'hippo', name: 'Hippo', zone: 'land', lvl: 17, cost: 28000, w: 4, h: 4, cap: 1, herd: 3, cyc: 10800, inc: 1100, xp: 23, ground: 'pond',
      art: { real: 1.15, t: 'quad', b: '#9a7c93', l: '#e4adbd', a: '#5f4a5b', ears: 'round', chunky: 1, muzzle: 1, s: 1.2 } },
    { id: 'brownbear', name: 'Brown Bear', zone: 'land', lvl: 19, cost: 34000, w: 4, h: 4, cap: 1, herd: 3, cyc: 10800, cyc0: 12600, payMul: .5, inc: 1300, xp: 25, ground: 'grass',
      art: { real: 1.05, t: 'quad', b: '#7a4f2e', l: '#a8764c', a: '#2b1c12', ears: 'round', chunky: 1, bear: 1, s: 1.15 } },
    { id: 'orangutan', name: 'Orangutan', zone: 'land', lvl: 20, cost: 42000, w: 3, h: 3, cap: 1, herd: 3, cyc: 10800, cyc0: 14400, payMul: .5, inc: 1500, xp: 27, ground: 'jungle',
      art: { real: 0.8, t: 'ape', b: '#c0642a', l: '#e08c4a', a: '#7a3a14', face: '#8a6a52', s: 1.0 } },
    { id: 'okapi', name: 'Okapi', zone: 'land', lvl: 22, cost: 220000, w: 3, h: 3, cap: 1, herd: 2, cyc: 10800, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'jungle',
      art: { real: 1.0, t: 'quad', b: '#5a3424', l: '#8a5a40', a: '#2a1810', ears: 'tall', legStripes: '#f4efe6', s: 1.0 } },
    { id: 'snowleopard', name: 'Snow Leopard', zone: 'land', lvl: 24, cost: 320000, w: 3, h: 3, cap: 1, herd: 2, cyc: 10800, cyc0: 25200, payMul: .58, inc: 0, xp: 0, ground: 'snow',
      art: { real: .85, t: 'quad', b: '#dcdcd6', l: '#f6f6f2', a: '#3a3a3e', ears: 'round', spots: '#4a4a50', ros: 1, tail: 'long', s: 0.9 } },
    // ---------- sea animals (tanks on land; zone 'ocean' = Aquarium shop tab + tank art) ----------
    { id: 'seal', name: 'Seal', zone: 'ocean', lvl: 10, cost: 6000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 380, xp: 12, ground: 'water',
      art: { t: 'seal', b: '#6e8296', l: '#bccad6', a: '#36475a', s: 0.9 } },
    { id: 'otter', name: 'Sea Otter', zone: 'ocean', lvl: 11, cost: 9000, w: 3, h: 3, cap: 1, herd: 3, cyc: 4500, inc: 470, xp: 14, ground: 'water',
      art: { t: 'seal', otter: 1, b: '#7a5a3e', l: '#c9a985', a: '#3a2818', s: 0.75 } },
    { id: 'walrus', name: 'Walrus', zone: 'ocean', lvl: 23, cost: 260000, w: 4, h: 3, cap: 1, herd: 2, cyc: 10800, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'deep',
      art: { t: 'seal', walrus: 1, b: '#a07a62', l: '#c9a48a', a: '#5a3e2e', s: 1.15 } },
    { id: 'turtle', name: 'Sea Turtle', zone: 'ocean', lvl: 12, cost: 11000, w: 3, h: 3, cap: 1, herd: 3, cyc: 5400, inc: 560, xp: 16, ground: 'water',
      art: { t: 'turtle', b: '#6aa84f', l: '#a8d08d', a: '#7b5a2b', s: 0.95 } },
    { id: 'dolphin', name: 'Dolphin', zone: 'ocean', lvl: 14, cost: 18000, w: 4, h: 3, cap: 1, herd: 3, cyc: 7200, inc: 820, xp: 20, ground: 'water',
      art: { t: 'cetacean', b: '#5fb8e8', l: '#e3f4fc', a: '#3f93c4', beak: 1, s: 1.0 } },
    { id: 'shark', name: 'Shark', zone: 'ocean', lvl: 16, cost: 30000, w: 4, h: 3, cap: 1, herd: 2, cyc: 10800, inc: 1200, xp: 26, ground: 'deep',
      art: { t: 'shark', b: '#6c7883', l: '#f1f3f5', a: '#3f4952', s: 1.15 , wl: .62 /* c131 Art #3: belly under the water tint like the other sea animals (was .8) */} },
    { id: 'orca', name: 'Orca', zone: 'ocean', lvl: 18, cost: 60000, w: 4, h: 4, cap: 1, herd: 2, cyc: 10800, cyc0: 14400, payMul: .5, inc: 1800, xp: 32, ground: 'deep',
      art: { t: 'cetacean', b: '#1c1f24', l: '#ffffff', a: '#ffffff', orca: 1, s: 1.3 } },
    { id: 'whale', name: 'Blue Whale', zone: 'ocean', lvl: 21, cost: 160000, w: 5, h: 4, cap: 1, herd: 2, cyc: 10800, cyc0: 21600, payMul: .75, inc: 3000, xp: 45, ground: 'deep',
      art: { t: 'whale', b: '#4f78a8', l: '#c3d6ea', a: '#3d6491', s: 1.7 } },
    // ---------- hybrids (breeding only) ----------
    { id: 'zonkey', name: 'Zonkey', zone: 'land', lvl: 5, cost: 1600, w: 3, h: 3, cap: 1, herd: 3, cyc: 1800, inc: 220, xp: 8, ground: 'savanna', hybrid: 1,
      art: { t: 'quad', b: '#9b948c', l: '#ece6de', a: '#2a2522', ears: 'donkey', mane: 'brush', legStripes: '#2a2522', s: 0.8 } },
    { id: 'liger', name: 'Liger', zone: 'land', lvl: 8, cost: 6000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 520, xp: 15, ground: 'savanna', hybrid: 1,
      art: { t: 'quad', b: '#e6a24a', l: '#f8dfb5', a: '#8a521d', ears: 'round', stripes: '#c27a2e', mane: 'small', tail: 'tuft', s: 1.05 } },
    { id: 'wholphin', name: 'Wholphin', zone: 'ocean', lvl: 14, cost: 36000, w: 4, h: 3, cap: 1, herd: 2, cyc: 7200, inc: 1500, xp: 30, ground: 'water', hybrid: 1,
      art: { t: 'cetacean', b: '#3e4b5a', l: '#c9d6e2', a: '#27313c', beak: 1, s: 1.15 } },
    /* c90 Loop #2 (c85/c88): two late crossbreeds so week 2 still has something new to breed and place */
    { id: 'pizzly', name: 'Pizzly', zone: 'land', lvl: 24, cost: 90000, w: 4, h: 4, cap: 1, herd: 3, cyc: 10800, cyc0: 12600, payMul: .5, inc: 3000, xp: 40, ground: 'snow', hybrid: 1,
      art: { real: 1.05, t: 'quad', b: '#c9ac80', l: '#efe1c3', a: '#3f2e20', ears: 'round', chunky: 1, bear: 1, s: 1.18 } },
    { id: 'geep', name: 'Geep', zone: 'land', lvl: 25 /* c94 Advocate #1 / Loop #3 */, cost: 80000, w: 3, h: 3, cap: 1, herd: 3, cyc: 7200, inc: 2000, xp: 35, ground: 'grass', hybrid: 1,
      art: { real: 0.75, t: 'quad', b: '#e8dcc6', l: '#fbf6ea', a: '#6d5a44', ears: 'pointy', horns: 1, wool: 1, woolC: '#efe5d2', s: 0.8 } },
  ];
  Z.SP = {}; Z.SPECIES.forEach(s => (Z.SP[s.id] = s));
  // income per cycle comes from a payback-time curve: bigger animals pay back slower per coin
  // but earn far more per tile, so upgrading is always worth it.
  // one habitat per species: a habitat is worth more the higher the animal (starter animals stay cheap so the first session flows)
  Z.penScale = sp => Math.min(Z.ECON.penScale || 1, 1 + Math.max(0, sp.lvl - 1) * (Z.ECON.penRamp || 0));
  Z.applyEcon = () => Z.SPECIES.forEach(s => {
    const E = Z.ECON, early = Math.min(s.lvl, E.roiSplitLvl) - 1, late = Math.max(0, s.lvl - E.roiSplitLvl);
    const roi = E.roiBase * Math.pow(E.roiDecay, early) * Math.pow(E.roiDecayLate, late) * (s.hybrid ? E.hybridRoi : 1);
    s.inc = Math.max(1, Math.round(s.cost * (s.herd || 1) * Z.penScale(s) * roi * (E.perAnimal || .5) / Z.collectsPerDay(s.cyc) * (s.payMul || 1))); /* c130 (c128 Loop #1): late pens on the 3h check-in rhythm; payMul keeps their real coins per day */ // per animal: 2 animals earn what one habitat earned in c25–36, 4 earn double // one animal per habitat: it earns what a full pen of the species used to (herd = old pen size)
    s.xp = Math.max(1, Math.round(s.inc * E.xpPerCoinCollect));
  });
  Z.applyEcon();

  Z.HYBRIDS = [
    { a: 'zebra', b: 'donkey', r: 'zonkey', hint: 'two hoofed grazers, one of them striped' },
    { a: 'lion', b: 'tiger', r: 'liger', hint: 'two big cats' },
    { a: 'dolphin', b: 'orca', r: 'wholphin', hint: 'two clever sea hunters' },
    { a: 'polarbear', b: 'brownbear', r: 'pizzly', hint: 'two big bears, one white' },
    { a: 'goat', b: 'sheep', r: 'geep', hint: 'two farmyard climbers, one woolly' },
  ];

  Z.DECOR = [
    { id: 'flowers', name: 'Flower Bed', lvl: 1, cost: 20, w: 1, h: 1, xp: 1, appeal: 1, max: 12 }, // c67 Advocate #3: no plaza carpet
    { id: 'tree', name: 'Oak Tree', lvl: 1, cost: 35, w: 1, h: 1, xp: 2, appeal: 2, max: 12 },
    { id: 'bench', name: 'Bench', lvl: 2, cost: 60, w: 1, h: 1, xp: 2, appeal: 2 },
    { id: 'lamp', name: 'Lamp Post', lvl: 3, cost: 90, w: 1, h: 1, xp: 3, appeal: 3 },
    { id: 'bush', name: 'Round Bush', lvl: 4, cost: 140, w: 1, h: 1, xp: 4, appeal: 4, max: 12 }, // c68: no tree/bush carpet either
    { id: 'fountain', name: 'Fountain', lvl: 5, cost: 600, w: 2, h: 2, xp: 15, appeal: 12, max: 3 },
    { id: 'palm', name: 'Palm Tree', lvl: 7, cost: 400, w: 1, h: 1, xp: 8, appeal: 7 },
    { id: 'statue', name: 'Lion Statue', lvl: 9, cost: 2000, w: 2, h: 2, xp: 30, appeal: 25, max: 3 },
    { id: 'arch', name: 'Flower Arch', lvl: 14, cost: 15000, w: 2, h: 2, xp: 120, appeal: 60, max: 3 },
    { id: 'lighthouse', name: 'Lighthouse', lvl: 18, cost: 50000, w: 2, h: 2, xp: 300, appeal: 130, max: 3 },
    { id: 'rainbow', name: 'Rainbow Arch', lvl: 10, cost: 0, gems: 40, w: 2, h: 2, xp: 50, appeal: 40, max: 3 },
    { id: 'gstatue', name: 'Golden Elephant', lvl: 15, cost: 0, gems: 120, w: 2, h: 2, xp: 150, appeal: 100, max: 3 },
    { id: 'mangrove', name: 'Mangrove', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 }, // c60: left on the island by a funded wild project (not in the shop, not sold)
    { id: 'turtlenest', name: 'Turtle Nest', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 },
    { id: 'palmgrove', name: 'Palm Grove', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 },
  ];
  Z.DC = {}; Z.DECOR.forEach(d => (Z.DC[d.id] = d));

  Z.BUILDINGS = [
    { id: 'nursery', name: 'Nursery', lvl: 4, cost: 800, w: 2, h: 2, xp: 20, max: 1, more: [[14, 1500000], [20, 3000000], [23, 4000000], [26, 6000000], [32, 8000000]] /* c134 Loop #3: Nursery 6 at L32 */ /* c103: Nursery 5; c109 Loop #3: at L26 */ /* c55: prices rise in order; nest 4 at L23 serves the rare hunt (QA #3, Econ #3) */, desc: 'Breed babies and crossbreeds' } /* c42 Econ #1: a 2nd nest at L14 (1.5M), a 3rd at L20 (3M), a 4th at L23 (4M) */,
  ];
  // Wild projects (Menu, from L20): cost scales with one round of zoo income, pays XP (the uncapped late coin sink)
  Z.FUND_LVL = 20;
  Z.FUND = [
    { id: 'small', name: 'Mangroves', k: .15, xpPct: .025 },
    { id: 'mid', name: 'Turtle beach', k: .35, xpPct: .06 },
    { id: 'big', name: 'Palm valley', k: .8, xpPct: .14 },
    { id: 'pledge', name: 'Sea reserve', gems: 30, xpPct: .025 },
  ];
  Z.BD = {}; Z.BUILDINGS.forEach(b => (Z.BD[b.id] = b));

  // chunk unlock: price and level gate grow with how much land (or sea) you already own.
  // the island grows outward in a fixed order (nearest plot to the start first); one plot builds at a time, on a timer
  Z.LAND_ORDER = (() => { const C = Z.CFG, n = C.chunk, out = [];
    for (let cy = 0; cy < C.mapH / n; cy++) for (let cx = 0; cx < C.mapW / n; cx++) { const k = cx + ',' + cy; if (!C.startChunks.includes(k)) out.push([k, (cx + .5 - 2) ** 2 + (cy + .5 - 2) ** 2, Math.atan2(cy + .5 - 2, cx + .5 - 2)]); }
    return out.sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]); })();
  Z.chunkInfo = () => { // price and build time of the next plot
    const E = Z.ECON, own = Z.S ? Z.S.chunks : Z.CFG.startChunks, n = own.length - Z.CFG.startChunks.length;
    return { ocean: false, lvl: 1, n, cost: Math.round(Math.max(Math.min(E.landCap || Infinity, E.landBase * Math.pow(E.landGrowth, n)), Z.S && Z.dailyIncome && Z.SPECIES.every(p => p.hybrid || p.lvl > Z.S.lvl || Z.count(Z.S, p.id)) && Z.S.lvl >= 24 ? Math.min(2e6, .06 * Z.dailyIncome(Z.S)) : 0)), /* c68 Econ #3: once every species is owned, land costs ~6% of a day (cap 2M) */ time: Math.round(Math.min(E.landTimeCap, E.landTime0 * Math.pow(E.landTimeGrowth, n))) };
  };

  // rare colour variants: a same-species Nursery baby is rare 1 time in 12 (palette swap, earns +50%)
  Z.RARE = {
    bunny: { name: 'Golden Bunny', b: '#f0c45a', l: '#fff1c4' }, duck: { name: 'Mandarin Duck', b: '#e88a4a', l: '#fde2c8', a: '#d94a2b' },
    donkey: { name: 'Cream Donkey', b: '#e9dcc3', l: '#fbf5ea', a: '#a08a6a' }, penguin: { name: 'Royal Penguin', b: '#2b3a5c', a: '#ffcc33' },
    kangaroo: { name: 'Red Kangaroo', b: '#b44a32', l: '#e8b39b' }, zebra: { name: 'Golden Zebra', b: '#f5dc8c', l: '#fff3cf', stripes: '#7a4a1e', a: '#7a4a1e' },
    goat: { name: 'Black Goat', b: '#3a3532', l: '#5a5450', a: '#d8c9a8' }, sheep: { name: 'Black Sheep', woolC: '#4a4442', b: '#5c5552', l: '#6e6763', a: '#2e2826' } /* c113 Art #2: charcoal wool, no white belly, face still readable */, fox: { name: 'Silver Fox', b: '#4a4e55', l: '#e6e8ea', a: '#2a2c30' } /* c129 (c128 Art #1): charcoal with a frosted tail tip, not the wolf's grey */,
    deer: { name: 'White Deer', b: '#f1ece2', l: '#ffffff', spots: '#d9cfbd', a: '#8a7a68' }, monkey: { name: 'Golden Monkey', b: '#d99a3a', l: '#f2c77a', a: '#8a5a1a' }, wolf: { name: 'Arctic Wolf', b: '#f2f2ee', l: '#ffffff', a: '#9aa0a6' },
    chimp: { name: 'Bonny Chimp', b: '#6a4a3a', l: '#8a6a58', face: '#f0d2b0' }, cheetah: { name: 'King Cheetah', b: '#e6b04a', spots: '#3a2210' }, camel: { name: 'White Camel', b: '#f0e6d2', l: '#fbf6ea', a: '#b8a888' },
    rhino: { name: 'Snow Rhino', b: '#d8d8dc', l: '#efeff2', a: '#9a9aa2' }, hippo: { name: 'Pink Hippo', b: '#e8a2b4', l: '#f6d0da', a: '#b86a80' }, brownbear: { name: 'Cinnamon Bear', b: '#b8683a', l: '#e2a878', a: '#4a2a18' } /* c120 Art #1: rust, not the Polar Bear's cream */,
    orangutan: { name: 'Pale Orangutan', b: '#e8c8a4', l: '#f8e6d0', a: '#a07850' } /* c120 Art #1: pale peach, not the Golden Monkey's gold */, otter: { name: 'Golden Otter', b: '#c8a050', l: '#ecd49a', a: '#6a5020' },
    okapi: { name: 'Pale Okapi', b: '#9a7a62', l: '#c4a48a' }, walrus: { name: 'Snow Walrus', b: '#e8e2dc', l: '#ffffff', a: '#9a8a80' }, snowleopard: { name: 'Black Snow Leopard', b: '#3a3a40', l: '#5a5a60', spots: '#1a1a1e', a: '#dcdcd6' },
    gorilla: { name: 'Silver Gorilla', b: '#9a9a9e', l: '#d7d7da', a: '#4a4a50', face: '#6e6e74' },
    panda: { name: 'Snow Panda', b: '#ffffff', a: '#8a5a3a' }, tiger: { name: 'White Tiger', b: '#f3f0e8', l: '#ffffff', stripes: '#3a3a44', a: '#3a3a44' },
    lion: { name: 'White Lion', b: '#efe2c6', l: '#fbf4e4', a: '#e4cf9e' }, giraffe: { name: 'Pale Giraffe', b: '#f7e9c6', l: '#fff8e6', spots: '#c79a62' },
    elephant: { name: 'Rose Elephant', b: '#c9a8ad', l: '#e8d2d5', a: '#9d7f84' }, polarbear: { name: 'Glacier Bear', b: '#c8d8e6', l: '#f2f7fb', a: '#5a6a7a' } /* c120 Art #1: blue-grey, not the Pizzly's cream-brown */,
    seal: { name: 'Spotted Seal', b: '#c9c3b4', l: '#efe9dc', a: '#7a705e' }, turtle: { name: 'Golden Turtle', b: '#d8b24a', l: '#f0da8e', a: '#8a6a1e' },
    dolphin: { name: 'Pink Dolphin', b: '#f2a3b6', l: '#fde4ea', a: '#d77891' }, shark: { name: 'Lemon Shark', b: '#cdb75e', l: '#f6efcf', a: '#8f7c32' },
    orca: { name: 'Snow Orca', b: '#f4f1ea', l: '#ffffff', a: '#4c5a66' } /* c109 QA #3: ivory with dark patches, readable in the tank */, whale: { name: 'Pale Whale', b: '#e4e6e2', l: '#ffffff', a: '#9aa3a6' } /* c105 Art #1: pale ivory-grey, not blue on blue water */,
  };
  Z.rareChance = 1 / 12; Z.PITY = 12; Z.pityFor = sp => Z.SP[sp] && Z.SP[sp].lvl >= 13 ? 8 : Z.PITY; /* c65: 6 → 8; c67 Loop #1: no album-complete switch (it dumped 11 rares in 33h); a 24h drought guard instead */ // big animals, and every animal once the album is complete // big animals breed slowly: their rare comes within 6 tries
  const RA = {}; Z.rareArt = sp => RA[sp] || (RA[sp] = Object.assign({}, Z.SP[sp].art, Z.RARE[sp], { name: undefined })); // one object per species (sprite cache keys on identity)

  // goals: shown three at a time, in order
  Z.GOALS = [
    { id: 'g1', text: 'Build a Bunny habitat', chk: s => Z.count(s, 'bunny') >= 1, r: { coins: 50, xp: 12 } },
    { id: 'g2', text: 'Collect coins 2 times', chk: s => s.stats.collects >= 2, prog: s => [s.stats.collects, 2], r: { coins: 60, xp: 30 } },
    { id: 'g3', text: 'Plant 2 trees', chk: s => s.decor.filter(d => d.t === 'tree').length >= 2, prog: s => [s.decor.filter(d => d.t === 'tree').length, 2], r: { coins: 40, xp: 4 } },
    { id: 'g4', text: 'Build a Duck habitat', chk: s => Z.count(s, 'duck') >= 1, r: { coins: 80, xp: 20 } },
    { id: 'g5', text: 'Clean up a piece of litter', chk: s => s.stats.trash >= 1, r: { coins: 60, gems: 1 } },
    { id: 'g6', text: 'Add a star to your Bunny habitat', chk: s => s.habs.some(h => h.sp === 'bunny' && (h.stars || 0) >= 1), r: { coins: 120, xp: 10 } }, /* c113 tried 'Add a 2nd Bunny': whale_h 147 (fail), reverted */
    { id: 'g37', text: 'Build a Donkey habitat', chk: s => Z.count(s, 'donkey') >= 1, r: { coins: 100, xp: 40 } },
    { id: 'g38', text: 'Place a bench', chk: s => s.decor.some(d => d.t === 'bench'), r: { coins: 40, xp: 15 } },
    { id: 'g9', text: 'Expand your island', chk: s => s.chunks.length > 4 || !!s.land, /* done when the builders start: the timer is no wait on the goal list */ r: { coins: 200, gems: 1 } },
    { id: 'g7', text: 'Reach level 3', chk: s => s.lvl >= 3, prog: s => s.lvl >= 3 ? [1, 1] : s.lvl === 2 ? [Math.floor(s.xp), Z.xpNeed(2)] : [0, 1], r: { coins: 150, gems: 1 } },
    { id: 'g8', lvl: 3 /* c88 FTUE #1: not before Penguin unlocks */, text: 'Build a Penguin habitat', chk: s => Z.count(s, 'penguin') >= 1, r: { coins: 250, xp: 15 } },
    { id: 'g7b', after: 'g7' /* c122 FTUE #2: not while 'Reach level 3' is open */, text: 'Reach level 4', chk: s => s.lvl >= 4, prog: s => s.lvl >= 4 ? [1, 1] : s.lvl === 3 ? [Math.floor(s.xp), Z.xpNeed(3)] : [0, 1], r: { coins: 200 } },
    { id: 'g10', lvl: 4, text: 'Build the Nursery', chk: s => s.builds.some(b => b.t === 'nursery'), r: { coins: 300, xp: 20 } },
    { id: 'g11', lvl: 4, text: 'Breed a baby animal', chk: s => s.stats.bred >= 1, r: { coins: 400, gems: 2 } },
    { id: 'g12a', lvl: 2, text: 'Build a Goat habitat', chk: s => Z.count(s, 'goat') >= 1, r: { coins: 150, xp: 20 } },
    { id: 'g12b', lvl: 3, text: 'Build a Sheep habitat', chk: s => Z.count(s, 'sheep') >= 1, r: { coins: 250, xp: 25 } },
    { id: 'g12', lvl: 5, text: 'Build a Zebra habitat', chk: s => Z.count(s, 'zebra') >= 1, r: { coins: 500, xp: 30 } },
    { id: 'g13', text: 'Reach 30 appeal', chk: s => Z.appeal(s) >= 30, prog: s => [Z.appeal(s), 30], r: { coins: 600, gems: 1 } },
    { id: 'g14', text: 'Crossbreed a Zonkey', chk: s => Z.count(s, 'zonkey') + (s.inv.zonkey || 0) >= 1, r: { coins: 1000, gems: 3 } },
    { id: 'g15', lvl: 8 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Lion habitat', chk: s => Z.count(s, 'lion') >= 1, r: { coins: 1500, xp: 60 } },
    { id: 'g16', text: 'Own 8 plots', chk: s => s.chunks.length >= 8, prog: s => [s.chunks.length, 8], r: { coins: 3000, gems: 3 } },
    { id: 'g17', lvl: 10 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Seal tank', chk: s => Z.count(s, 'seal') >= 1, r: { coins: 2500, xp: 80 } },
    { id: 'g18', lvl: 11 /* c131 Loop #1: not before the animal unlocks */, text: 'Build an Elephant habitat', chk: s => Z.count(s, 'elephant') >= 1, r: { coins: 4000, gems: 2 } },
    { id: 'g19', lvl: 14 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Dolphin tank', chk: s => Z.count(s, 'dolphin') >= 1, r: { coins: 6000, gems: 3 } },
    { id: 'g20', text: 'Crossbreed a Liger', chk: s => Z.count(s, 'liger') + (s.inv.liger || 0) >= 1, r: { coins: 8000, gems: 4 } },
    { id: 'g21', lvl: 18, text: 'Build an Orca tank', chk: s => Z.count(s, 'orca') >= 1, r: { coins: 15000, gems: 4 } },
    { id: 'g23', text: 'Give a habitat its first star', chk: s => Z.totalStars(s) >= 1, r: { coins: 2000, gems: 2 } },
    { id: 'g24', text: 'Build a Giraffe habitat', chk: s => Z.count(s, 'giraffe') >= 1, r: { coins: 5000, gems: 2 } },
    { id: 'g25', text: 'Collect 12 animals in your album', chk: s => s.album.length >= 12, prog: s => [s.album.length, 12], r: { coins: 8000, gems: 3 } },
    { id: 'g35', text: 'Find 2 rare colours', chk: s => (s.rares || []).length >= 2, prog: s => [(s.rares || []).length, 2], r: { coins: 20000, gems: 3 } },
    { id: 'g26', lvl: 13 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Polar Bear habitat', chk: s => Z.count(s, 'polarbear') >= 1, r: { coins: 12000, gems: 3 } },
    { id: 'g27', text: 'Reach 10 habitat stars', chk: s => Z.totalStars(s) >= 10, prog: s => [Z.totalStars(s), 10], r: { coins: 15000, gems: 3 } },
    { id: 'g28', lvl: 16, text: 'Build a Shark tank', chk: s => Z.count(s, 'shark') >= 1, r: { coins: 20000, gems: 3 } },
    { id: 'g22', lvl: 21, /* c49 QA #1: the whale unlocks at 21 */ text: 'Build a Blue Whale tank', chk: s => Z.count(s, 'whale') >= 1, prog: s => [Math.min(s.coins, Z.habCost('whale')), Z.habCost('whale')], /* c46: saving shows */ r: { coins: 40000, gems: 10 } },
    { id: 'g29', lvl: 18 /* c131 Loop #1: not before the animal unlocks */, text: 'Crossbreed a Wholphin', chk: s => Z.count(s, 'wholphin') + (s.inv.wholphin || 0) >= 1, r: { coins: 60000, gems: 5 } },
    { id: 'g29p', lvl: 24, text: 'Crossbreed a Pizzly', chk: s => Z.count(s, 'pizzly') + (s.inv.pizzly || 0) >= 1, r: { coins: 300000, gems: 10 } },
    { id: 'g29g', lvl: 25, text: 'Crossbreed a Geep', chk: s => Z.count(s, 'geep') + (s.inv.geep || 0) >= 1, r: { coins: 300000, gems: 10 } },
    { id: 'g49', after: 'g25', text: 'Collect 20 animals in your album', chk: s => s.album.length >= 20, prog: s => [s.album.length, 20], r: { coins: 30000, gems: 5 } },
    { id: 'g50', lvl: 12, after: 'g49', text: 'Collect 28 animals in your album', chk: s => s.album.length >= 28, prog: s => [s.album.length, 28], r: { coins: 80000, gems: 8 } },
    { id: 'g30', lvl: 25 /* c91 Loop #1 / Advocate #1: opens when every species can be had (Geep L26) */, after: 'g50', text: 'Complete the Animal album', chk: s => s.album.length >= Z.SPECIES.length, prog: s => [s.album.length, Z.SPECIES.length], r: { coins: 300000, gems: 20 } },
    { id: 'g31', text: 'Reach 25 habitat stars', chk: s => Z.totalStars(s) >= 25, prog: s => [Z.totalStars(s), 25], r: { coins: 200000, gems: 10 } },
    { id: 'g46a', lvl: 18, after: 'g16', text: 'Own 32 plots', chk: s => s.chunks.length >= 32, prog: s => [s.chunks.length, 32], r: { coins: 50000, gems: 4 } },
    { id: 'g46b', lvl: 18, after: 'g46a', text: 'Own 36 plots', chk: s => s.chunks.length >= 36, prog: s => [s.chunks.length, 36], r: { coins: 60000, gems: 5 } },
    { id: 'g31a', after: 'g31', text: 'Reach 32 habitat stars', chk: s => Z.totalStars(s) >= 32, prog: s => [Z.totalStars(s), 32], r: { coins: 60000, gems: 5 } },
    { id: 'g34', lvl: 18, text: 'Make a 3-star Orca tank', chk: s => s.habs.some(h => h.sp === 'orca' && h.stars >= 3), prog: s => [Math.min(3, (s.habs.find(h => h.sp === 'orca') || {}).stars || 0), 3], r: { coins: 150000, gems: 5 } },
    { id: 'g36', after: 'g35', text: 'Find 6 rare colours', chk: s => (s.rares || []).length >= 6, prog: s => [(s.rares || []).length, 6], r: { coins: 150000, gems: 10 } },
    { id: 'g43', after: 'g36', text: 'Find 8 rare colours', chk: s => (s.rares || []).length >= 8, prog: s => [(s.rares || []).length, 8], r: { coins: 300000, gems: 12 } },
    { id: 'g51', after: 'g43', text: 'Find 12 rare colours', chk: s => (s.rares || []).length >= 12, prog: s => [(s.rares || []).length, 12], r: { coins: 300000, gems: 14 } },
    { id: 'g51a', after: 'g51', text: 'Find 15 rare colours', chk: s => (s.rares || []).length >= 15, prog: s => [(s.rares || []).length, 15], r: { coins: 150000, gems: 8 } },
    { id: 'g52', after: 'g51a', text: 'Find 18 rare colours', chk: s => (s.rares || []).length >= 18, prog: s => [(s.rares || []).length, 18], r: { coins: 300000, gems: 18 } },
    { id: 'g52a', after: 'g52', text: 'Find 21 rare colours', chk: s => (s.rares || []).length >= 21, prog: s => [(s.rares || []).length, 21], r: { coins: 200000, gems: 10 } },
    { id: 'g53', after: 'g52a', text: 'Find 25 rare colours', chk: s => (s.rares || []).length >= 25, prog: s => [(s.rares || []).length, 25], r: { coins: 400000, gems: 24 } },
    { id: 'g53a', after: 'g53', text: 'Find 30 rare colours', chk: s => (s.rares || []).length >= 30, prog: s => [(s.rares || []).length, 30], r: { coins: 250000, gems: 14 } }, // c64 Loop #3
    { id: 'g44', after: 'g53a', text: 'Find every rare colour', chk: s => (s.rares || []).length >= Object.keys(Z.RARE).length, prog: s => [(s.rares || []).length, Object.keys(Z.RARE).length], r: { coins: 600000, gems: 40 } }, /* c40 Loop #3: the rare chain never pays less for a harder step */
    { id: 'g44a', after: 'g44', text: 'Own 39 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 39, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 39], r: { coins: 700000, gems: 10 } }, /* c128 (c125 Loop #1): week 3 milestones after the last rare colour; counts rare animals already in pens */
    { id: 'g44b', after: 'g44a', text: 'Own 42 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 42, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 42], r: { coins: 800000, gems: 10 } },
    { id: 'g44c', after: 'g44b', text: 'Own 45 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 45, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 45], r: { coins: 900000, gems: 10 } },
    { id: 'g44d', after: 'g44c', text: 'Own 48 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 48, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 48], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r52', after: 'g44d', text: 'Own 52 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 52, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 52], r: { coins: 1000000, gems: 10 } }, /* c134 Loop #1: the chain runs to every rare colour ×4 (36 × 4 = 144), so week 4 still has a collection goal */
    { id: 'g44r56', after: 'g44r52', text: 'Own 56 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 56, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 56], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r60', after: 'g44r56', text: 'Own 60 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 60, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 60], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r64', after: 'g44r60', text: 'Own 64 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 64, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 64], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r68', after: 'g44r64', text: 'Own 68 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 68, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 68], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r72', after: 'g44r68', text: 'Own 72 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 72, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 72], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r76', after: 'g44r72', text: 'Own 76 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 76, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 76], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r80', after: 'g44r76', text: 'Own 80 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 80, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 80], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r84', after: 'g44r80', text: 'Own 84 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 84, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 84], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r88', after: 'g44r84', text: 'Own 88 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 88, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 88], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r92', after: 'g44r88', text: 'Own 92 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 92, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 92], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r96', after: 'g44r92', text: 'Own 96 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 96, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 96], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r100', after: 'g44r96', text: 'Own 100 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 100, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 100], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r104', after: 'g44r100', text: 'Own 104 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 104, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 104], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r108', after: 'g44r104', text: 'Own 108 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 108, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 108], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r112', after: 'g44r108', text: 'Own 112 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 112, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 112], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r116', after: 'g44r112', text: 'Own 116 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 116, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 116], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r120', after: 'g44r116', text: 'Own 120 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 120, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 120], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r124', after: 'g44r120', text: 'Own 124 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 124, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 124], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r128', after: 'g44r124', text: 'Own 128 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 128, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 128], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r132', after: 'g44r128', text: 'Own 132 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 132, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 132], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r136', after: 'g44r132', text: 'Own 136 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 136, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 136], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r140', after: 'g44r136', text: 'Own 140 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 140, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 140], r: { coins: 1000000, gems: 10 } },
    { id: 'g44r144', after: 'g44r140', text: 'Own 144 rare-colour animals', chk: s => (s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s) >= 144, prog: s => [(s => s.habs.reduce((a, h) => a + Math.min(h.rare || 0, h.n || 0), 0))(s), 144], r: { coins: 1000000, gems: 10 } },
    { id: 'g39', lvl: 20, text: 'Fund your first wild project', chk: s => (s.stats.fund || 0) >= 1, prog: s => [Math.min(s.coins, Z.fundCost('small')), Z.fundCost('small')], /* c55 Loop #2: a saving bar keeps it in view */ r: { coins: 50000, gems: 3 } },
    { id: 'g40', lvl: 20, after: 'g39', text: 'Fund 3 wild projects', chk: s => (s.stats.fund || 0) >= 3, prog: s => [s.stats.fund || 0, 3], r: { coins: 100000, gems: 5 } },
    { id: 'g40a', lvl: 20, after: 'g40', text: 'Fund 6 wild projects', chk: s => (s.stats.fund || 0) >= 6, prog: s => [s.stats.fund || 0, 6], r: { coins: 60000, gems: 4 } }, // c52 Loop #1: smaller steps
    { id: 'g40b', lvl: 20, after: 'g40a', text: 'Fund 8 wild projects', chk: s => (s.stats.fund || 0) >= 8, prog: s => [s.stats.fund || 0, 8], r: { coins: 80000, gems: 4 } },
    { id: 'g46', lvl: 18, after: 'g46b', text: 'Own 40 plots', chk: s => s.chunks.length >= 40, prog: s => [s.chunks.length, 40], r: { coins: 400000, gems: 10 } },
    { id: 'g48', lvl: 18, after: 'g31a', text: 'Reach 40 habitat stars', chk: s => s.habs.reduce((a, h) => a + (h.stars || 0), 0) >= 40, prog: s => [s.habs.reduce((a, h) => a + (h.stars || 0), 0), 40], r: { coins: 300000, gems: 8 } },
    { id: 'g48a', after: 'g48', text: 'Reach 60 habitat stars', chk: s => Z.totalStars(s) >= 60, prog: s => [Z.totalStars(s), 60], r: { coins: 150000, gems: 6 } }, // c64 Loop #1: stars are the late check-in, so they keep counting
    { id: 'g48b', after: 'g48a', text: 'Reach 80 habitat stars', chk: s => Z.totalStars(s) >= 80, prog: s => [Z.totalStars(s), 80], r: { coins: 200000, gems: 8 } },
    { id: 'g48c', after: 'g48b', text: 'Reach 110 habitat stars', chk: s => Z.totalStars(s) >= 110, prog: s => [Z.totalStars(s), 110], r: { coins: 300000, gems: 12 } },
    { id: 'g48d', after: 'g48c', text: 'Reach 140 habitat stars', chk: s => Z.totalStars(s) >= 140, prog: s => [Z.totalStars(s), 140], r: { coins: 100000, gems: 12 } }, // c67 Econ #1: week-3 star chain
    { id: 'g48e', after: 'g48d', text: 'Reach 170 habitat stars', chk: s => Z.totalStars(s) >= 170, prog: s => [Z.totalStars(s), 170], r: { coins: 100000, gems: 15 } },
    { id: 'g48f', after: 'g48e', /* c103 Advocate #2: filler steps cut */ text: 'Reach 200 habitat stars', chk: s => Z.totalStars(s) >= 200, prog: s => [Z.totalStars(s), 200], r: { coins: 100000, gems: 18 } },
    { id: 'g48g', after: 'g48f', text: 'Reach 220 habitat stars', chk: s => Z.totalStars(s) >= 220, prog: s => [Z.totalStars(s), 220], r: { coins: 100000, gems: 24 } },
    { id: 'g32', lvl: 21, text: 'Make a 3-star Blue Whale tank', chk: s => s.habs.some(h => h.sp === 'whale' && h.stars >= 3), prog: s => [Math.min(3, (s.habs.find(h => h.sp === 'whale') || {}).stars || 0), 3], r: { coins: 500000, gems: 20 } },
    { id: 'g41', lvl: 20, after: 'g40b', text: 'Fund 10 wild projects', chk: s => (s.stats.fund || 0) >= 10, prog: s => [s.stats.fund || 0, 10], r: { coins: 250000, gems: 10 } },
    { id: 'g47', lvl: 20, after: 'g41', text: 'Fund 20 wild projects', chk: s => (s.stats.fund || 0) >= 20, prog: s => [s.stats.fund || 0, 20], r: { coins: 400000, gems: 10 } },
    ...['rhino', 'polarbear', 'hippo', 'brownbear', 'orangutan', 'okapi', 'walrus', 'snowleopard', 'orca', 'shark', 'whale', 'pizzly', 'geep'].map(sp => { const p = Z.SPECIES.find(q => q.id === sp); return { id: 'f_' + sp, lvl: p.lvl, text: 'Grow your ' + p.name + ' family to ×4', chk: s => ((s.habs.find(h => h.sp === sp) || {}).n || 0) >= 4, prog: s => [(s.habs.find(h => h.sp === sp) || {}).n || 0, 4], r: { coins: Math.round(p.cost * .5), gems: 3 } }; }), // c55 Loop #1: each late species brings a short family goal that leads into the Nursery
    { id: 'g54a', lvl: 19, text: 'Give a habitat 6 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 6), prog: s => [Math.min(6, Math.max(0, ...s.habs.map(h => h.stars || 0))), 6], r: { coins: 120000, gems: 6 } }, // c67 Loop #2: a step to ★7
    { id: 'g54', lvl: 21, after: 'g54a', text: 'Give a habitat 7 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 7), prog: s => [Math.min(7, Math.max(0, ...s.habs.map(h => h.stars || 0))), 7], r: { coins: 200000, gems: 12 } }, // c52 Econ #1: the late star tiers get goals
    { id: 'g55', lvl: 25, after: 'g54', text: 'Give a habitat 8 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 8), r: { coins: 300000, gems: 16 } },
    { id: 'g56', lvl: 27, after: 'g55', text: 'Give a habitat 9 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 9), r: { coins: 400000, gems: 24 } },
    { id: 'g57', lvl: 31, after: 'g56', text: 'Give a habitat 10 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 10), r: { coins: 500000, gems: 30 } } /* c134 Loop #1: ★10 opens at L31 */,
  ];
  /* c134 QA #2: any goal without a level waits for the highest unlock level of the animals its text names (a crossbreed counts as its parents), so no goal shows before its animal */
  for (const g of Z.GOALS) if (!g.lvl) { const t = g.text.toLowerCase(), named = Z.SPECIES.filter(p => t.includes(p.name.toLowerCase())); let L = 0; for (const p of named) { const hy = p.hybrid && Z.HYBRIDS.find(x => x.r === p.id); L = Math.max(L, p.lvl || 0, ...(hy ? [Z.SP[hy.a].lvl, Z.SP[hy.b].lvl] : [])); } if (L > 1) g.lvl = L; }
})(window.Z);
