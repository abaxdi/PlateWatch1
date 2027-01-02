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
    landBase: 300, landGrowth: 1.35, landCap: 1500000 /* c49 Econ #2 (sweep: peak10-14 1.87 → 1.46M, whale unchanged) */, fundXp: .6, starBaseTop: 1.75, xpCap: 2e7, xpPost: 33, xpPostGrow: 1.2, xpLate: 1.9 /* c140 Econ #2: 1.8 → 1.9 absorbs the higher late pay; */ /* c137: re-tuned once the bot let babies grow up (real pace): 1.2e7/1.25 gave final L27; sweep 1.8/1.6e7/2.2 → L25 */, priceMult: 2.2 /* c122 Econ #2: Lv 19+ habitats are a save-up (with the single star cap) */, babyXp: 1.5 /* c42: babies join habitats far more now (4 per habitat, extra nests) */, penScale: 3, penRamp: .1, fundXpPerCoin: .12, landTime0: 600, landTimeGrowth: 1.45, landTimeCap: 21600, oceanBase: 8000, oceanGrowth: 2.0, checkins: 6, sessionSec: 300, jobReward: .1, starTiers: 2, capMin1: 1, starLate: 1, capLate: 1,
    jobW: { hello: .4, help: .4 /* c249 (c248 Econ #3): .04 of a round, as its own rule says */, clean: .1 /* c240 (c239 Econ #1, Loop #1): the kind is 'clean' since c222, so litter paid ten times this */, collect: .5, rarebreed: 1, star: 1, decor: 1, breed: 1.5 }, jobXp: .01, jobXpLate: .015 /* c131 Econ #1: from L25 a job pays .015 of a level (was .03), so week 3 doesn't outrun the unlock list */ }; // job coins weighted by effort (litter was 14% of all income)
  Z.collectsPerDay = cyc => Math.min(86400 / cyc, Z.ECON.checkins * (1 + Math.floor(Z.ECON.sessionSec / cyc)));
  // xp needed to go from level L to L+1
  Z.LVL_EXTRA = { 24: ['New crossbreed: Pizzly', '★3 for Lv 1–3 animals', 'Flamingo moves in'], 25: ['New crossbreed: Geep', '★7 for Lv 4–9 animals' /* c342 (council c338, by id): since c338, and no card said it */], 14: ['Nursery 2'], 15: ['Amber Island'] /* c275 */, 19: ['★6 for Lv 10+ animals'], 20: ['Nursery 3', 'Wild projects'], 21: ['Red Squirrel moves in', '★7 for Lv 10+ animals'], 36: ['Baby Flamingo moves in'], 38: ['Baby Scarlet Macaw moves in'], 41: ['Baby Red Rock Crab moves in', 'Marble Plinth'], 42: ['Baby Hedgehog moves in'], 43: ['Baby Red Squirrel moves in', 'Gold Plinth'], 44: ['Baby Grey Heron moves in'], 45: ['Baby Beaver moves in'], 46: ['Baby White Pelican moves in'], ...Object.fromEntries(['Red Rock Crab', 'Hedgehog', 'Red Squirrel', 'Grey Heron', 'Beaver', 'Flamingo', 'Scarlet Macaw', 'White Pelican'].map((n, i) => [47 + i, ['Lucky ' + n + ' moves in'].concat(i ? [] : ['Flower Ring'])])) /* c257 (c254 Loop #3) */, /* c234 (c233 Loop #2): L41 to L48 brought nothing */ /* c231 (c230 Econ #1): L21, L36 and L38 brought no animal or nothing at all */ 23: ['Nursery 4', '★6 for Lv 4–9 animals'], 26: ['Nursery 5'], 28: ['★4 for Lv 1–3 animals'],  32: ['Nursery 6'], 33: ['★5 for Lv 1–3 animals'],  /* c103 Loop #3 (c100): late levels still unlock something */ } /* c76 QA #2: text matches maxStars */; // c51 Econ #1: late levels unlock something (shown on level-up)
  Z.LVL_EXTRA[27] = ['Scarlet Macaw moves in']; for (let l = 25; l < 51; l++) (Z.LVL_EXTRA[l] || (Z.LVL_EXTRA[l] = [])).push(l === 25 ? '3 gold fences' : l < 37 ? '3 more gold fences' : l === 37 ? '2 more gold fences' : l === 38 ? '3 open pens' : l < 50 ? '3 more open pens' : '2 more open pens' /* c342: 38 pens, three a level */ /* c336: half of the pens end at ★10 */); // c331: see Z.starSlots
  Z.xpNeed = L => { if (Z.isle) return Math.round(xpMain(L) * (L <= 5 ? Z.ISLES[Z.isle].xp0 : Z.ISLES[Z.isle].xpk)); return xpMain(L); }; /* c275: fewer animals on the second island, so its levels have their own length */ const xpMain = L => { if (L === 1) return 90; const base = Math.round(Z.ECON.xpBase * Math.pow(Z.ECON.xpGrowth, L - 1) + 10 * L); return L === 4 || L === 5 ? Math.round(base * .5) : L === 9 ? Math.round(base * 1.6) /* c299 (council c296 Econ #1): who follows the cards was at level 10 on the first evening, and week 1 ran dry */ : Math.min(base * (L >= 23 ? Z.ECON.xpLate || 1 : L === 22 ? 1.5 : L === 21 ? 1.25 : 1) /* c243 (c239 Econ #2): 1.9 at once made level 21 a wall: 20 hours, then 40 */, ({ 24: 1.7e7, 25: 1.9e7, 26: 2.05e7, 27: 2.15e7, 28: 2.25e7, 29: 2.3e7, 30: 2.3e7, 31: 2.3e7, 32: 2.3e7, 33: 2.35e7 })[L] /* c315 (council c314 Econ #3): the same sum, but rising: the slowest stretch had come first, 5 days for level 24 and 2 for level 32 */ /* c247: the extra cards of day 1 are paid for here; c250 (c248 Econ #2): it fades out, level 26 needed 5M less than 25 */ || Z.ECON.xpCap || Infinity) * (L > (Z.ECON.xpPost || Infinity) ? Math.pow(Z.ECON.xpPostGrow || 1, L - Z.ECON.xpPost) : 1); }; /* c148 (c146 Econ #2): past the last new animal (L33) each level needs more XP, so levels stop racing by with nothing in them */ // xpCap: late levels keep coming once the collection is complete // quick first level-up (FTUE); L5→6 halved (was a 3.7h wall)

  // art: type, colours (b body, l belly/light, a accent), feature flags
  Z.SPECIES = [
    // ---------- land ----------
    { id: 'bunny', name: 'Cottontail', zone: 'land', lvl: 1, cost: 40, w: 2, h: 2, cap: 1, herd: 4, starter: 1, cyc: 30, inc: 3, xp: 1, ground: 'grass',
      art: { real: 0.55, t: 'hopper', b: '#d9c3a5', l: '#f6ede1', a: '#f29bb0', ears: 'long', s: 0.55, half: .68, capU: 1.2 /* c137 Art #1: sized by its body, the ears may pass the back rail */ } },
    { id: 'duck', name: 'Mallard', zone: 'land', lvl: 1, cost: 90, w: 2, h: 2, cap: 1, herd: 2, starter: 1, cyc: 60, inc: 7, xp: 1, ground: 'pond',
      art: { real: 0.55, t: 'bird', b: '#f7e7b0', l: '#fff8dc', a: '#f39c12', s: 0.55, duck: 1 } },
    { id: 'donkey', name: 'Onager', zone: 'land', lvl: 2, cost: 200, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 120, inc: 14, xp: 2, ground: 'steppe',
      art: { real: 0.8, t: 'quad', b: '#c8935c', l: '#fbeed8', a: '#5a3d28', ears: 'donkey', mane: 'brush', s: 0.75 } },
    { id: 'penguin', name: 'Emperor Penguin', zone: 'land', lvl: 3, cost: 400, w: 2, h: 2, cap: 1, herd: 2, starter: 1, cyc: 300, inc: 32, xp: 3, ground: 'snow',
      art: { real: 0.7, t: 'bird', b: '#22272e', l: '#f7f7f7', a: '#f5a623', s: 0.6, penguin: 1 } },
    { id: 'kangaroo', name: 'Red Kangaroo', zone: 'land', lvl: 4, cost: 750, w: 3, h: 3, cap: 1, herd: 3, cyc: 600, inc: 60, xp: 4, ground: 'sand',
      art: { real: 0.85, t: 'hopper', b: '#c27a46', l: '#e9c39d', a: '#6b3d1f', ears: 'pointy', s: 0.9, roo: 1 } },
    { id: 'zebra', name: 'Plains Zebra', zone: 'land', lvl: 5, cost: 1300, w: 3, h: 3, cap: 1, herd: 3, cyc: 900, inc: 95, xp: 5, ground: 'savanna',
      art: { real: 0.85, t: 'quad', b: '#f4f4f4', l: '#ffffff', a: '#1d1d1d', ears: 'tall', mane: 'stripe', stripes: '#1d1d1d', s: 0.85 } },
    { id: 'panda', name: 'Giant Panda', zone: 'land', lvl: 6, cost: 2200, w: 3, h: 3, cap: 1, herd: 3, cyc: 1800, inc: 170, xp: 7, ground: 'bamboo',
      art: { real: 0.85, t: 'quad', b: '#f6f6f2', l: '#ffffff', a: '#1f1f1f', ears: 'round', panda: 1, chunky: 1, s: 0.85 } },
    { id: 'gorilla', name: 'Mountain Gorilla', zone: 'land', lvl: 6, cost: 2800, w: 3, h: 3, cap: 1, herd: 3, cyc: 2400, inc: 200, xp: 8, ground: 'jungle',
      art: { real: 1, t: 'ape', b: '#3b3633', l: '#8c8580', a: '#2a2522', face: '#55504b', silver: 1, s: 0.95 } },
    { id: 'tiger', name: 'Bengal Tiger', zone: 'land', lvl: 7, cost: 3500, w: 3, h: 3, cap: 1, herd: 3, cyc: 2700, inc: 260, xp: 9, ground: 'jungle',
      art: { real: 0.9, t: 'quad', b: '#f08a24', l: '#fde8cf', a: '#2a1a10', ears: 'round', stripes: '#2a1a10', tail: 'long', s: 0.9 } },
    { id: 'lion', name: 'African Lion', zone: 'land', lvl: 8, cost: 5000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 340, xp: 11, ground: 'savanna',
      art: { real: 0.9, t: 'quad', b: '#e0a94f', l: '#f6dcae', a: '#9a5a1e', ears: 'round', mane: 'lion', tail: 'tuft', s: 0.95 } },
    { id: 'giraffe', name: 'Masai Giraffe', zone: 'land', lvl: 9, cost: 7500, w: 4, h: 4, cap: 1, herd: 3, cyc: 5400, inc: 480, xp: 14, ground: 'steppe',
      art: { real: 1.25, t: 'quad', b: '#f2c260', l: '#fbe4ad', a: '#9c5b22', ears: 'pointy', spots: '#a8642a', neck: 1, horns: 1, s: 1.0 } },
    { id: 'elephant', name: 'African Elephant', zone: 'land', lvl: 11, cost: 15000, w: 4, h: 4, cap: 1, herd: 3, cyc: 7200, inc: 700, xp: 18, ground: 'dirt',
      art: { real: 1.3, t: 'quad', b: '#a3afba', l: '#cdd5dc', a: '#6b7885', ears: 'fan', trunk: 1, chunky: 1, s: 1.35 } },
    { id: 'polarbear', name: 'Polar Bear', zone: 'land', lvl: 13, cost: 24000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, inc: 1000, xp: 22, ground: 'snow',
      art: { real: 1.0, t: 'quad', b: '#efe6cf', l: '#fbf6e8', a: '#2b2b2b', ears: 'round', chunky: 1, bear: 1, s: 1.2 } },
    { id: 'goat', name: 'Mountain Goat', zone: 'land', lvl: 2, cost: 150, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 90, inc: 10, xp: 2, ground: 'dirt',
      art: { real: 0.7, t: 'quad', b: '#f1ece2', l: '#ffffff', a: '#7a6a58', ears: 'pointy', horns: 1, s: 0.65 } },
    { id: 'sheep', name: 'Bighorn Sheep', zone: 'land', lvl: 3, cost: 300, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 240, inc: 25, xp: 3, ground: 'grass',
      art: { real: 0.72, t: 'quad', b: '#ad8661', l: '#f6ecdb', a: '#5f4736', s: 0.7 } },
    { id: 'fox', name: 'Red Fox', zone: 'land', lvl: 3, cost: 500, w: 2, h: 2, cap: 1, herd: 3, starter: 1, cyc: 360, inc: 40, xp: 3, ground: 'grass',
      art: { real: 0.7, t: 'quad', b: '#e2772e', l: '#fff4e6', a: '#3a2416', ears: 'pointy', tail: 'brush', snout: 'wedge', s: 0.65 } },
    { id: 'deer', name: 'Sika Deer', zone: 'land', lvl: 4, cost: 900, w: 3, h: 3, cap: 1, herd: 3, cyc: 720, inc: 70, xp: 4, ground: 'grass',
      art: { real: 0.88, t: 'quad', b: '#b8784a', l: '#f2dfc8', a: '#5a3a22', ears: 'pointy', antlers: 1, spots: '#f3e2cc', s: 0.85 } },
    { id: 'monkey', name: 'Capuchin Monkey', zone: 'land', lvl: 5, cost: 1500, w: 2, h: 2, cap: 1, herd: 3, cyc: 1200, inc: 110, xp: 5, ground: 'jungle',
      art: { real: 0.75, t: 'ape', b: '#8a5a34', l: '#c99a6a', a: '#5a3a20', face: '#e8c49a', ears: 'c', tail: 1, s: 0.6 } },
    { id: 'wolf', name: 'Grey Wolf', zone: 'land', lvl: 6, cost: 2600, w: 3, h: 3, cap: 1, herd: 3, cyc: 2100, inc: 190, xp: 7, ground: 'snow',
      art: { real: 0.75, t: 'quad', b: '#7c8896', l: '#eef1f4', a: '#3a424c', ears: 'pointy', tail: 'brush', tipC: '#3a424c', snout: 'wedge', s: 0.85 } },
    { id: 'chimp', name: 'Chimpanzee', zone: 'land', lvl: 8, cost: 5500, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 360, xp: 11, ground: 'jungle',
      art: { real: 0.92, t: 'ape', b: '#4a382c', l: '#6b5444', a: '#2e2219', face: '#e2bf96', ears: 'c', s: 0.72 } },
    { id: 'cheetah', name: 'Cheetah', zone: 'land', lvl: 9, cost: 8000, w: 3, h: 3, cap: 1, herd: 3, cyc: 5400, inc: 500, xp: 14, ground: 'steppe',
      art: { real: 0.8, t: 'quad', b: '#efc35a', l: '#fbecc4', a: '#2a1a10', ears: 'round', spots: '#2a1a10', tail: 'long', s: 0.9 } },
    { id: 'camel', name: 'Dromedary Camel', zone: 'land', lvl: 10, cost: 11000, w: 3, h: 3, cap: 1, herd: 3, cyc: 6300, inc: 600, xp: 16, ground: 'sand',
      art: { real: 1.05, t: 'quad', b: '#d6aa6a', l: '#efd4a6', a: '#8a6236', ears: 'round', hump: 1, neck: 'camel', s: 1.05 } },
    { id: 'rhino', name: 'White Rhino', zone: 'land', lvl: 12, cost: 20000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000, inc: 900, xp: 20, ground: 'dirt',
      art: { real: 1.15, t: 'quad', b: '#a89d88', l: '#cbc2b0', a: '#6d6452', ears: 'round', horns: 1, horn: 'nose', chunky: 1, s: 1.2 } },
    { id: 'hippo', name: 'River Hippo', zone: 'land', lvl: 17, cost: 28000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, inc: 1100, xp: 23, ground: 'pond',
      art: { real: 1.15, t: 'quad', b: '#9a7c93', l: '#e4adbd', a: '#5f4a5b', ears: 'round', chunky: 1, muzzle: 1, s: 1.2 } },
    { id: 'brownbear', name: 'Grizzly Bear', zone: 'land', lvl: 19, cost: 34000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 12600, payMul: .95 /* c140 Econ #2: was .5; a newer animal no longer earns less than an older one */, inc: 1300, xp: 25, ground: 'grass',
      art: { real: 1.05, t: 'quad', b: '#7a4f2e', l: '#a8764c', a: '#2b1c12', ears: 'round', chunky: 1, bear: 1, s: 1.15 } },
    { id: 'orangutan', name: 'Orangutan', zone: 'land', lvl: 20, cost: 42000, w: 3, h: 3, cap: 1, herd: 3, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 14400, payMul: .8 /* c140 Econ #2: was .5; a newer animal no longer earns less than an older one */, inc: 1500, xp: 27, ground: 'jungle',
      art: { real: 0.98, t: 'ape', b: '#c0642a', l: '#e08c4a', a: '#7a3a14', face: '#8a6a52', s: 1.0 } },
    { id: 'okapi', name: 'Okapi', zone: 'land', lvl: 22, cost: 220000, w: 3, h: 3, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'jungle',
      art: { real: 1.0, t: 'quad', b: '#5a3424', l: '#8a5a40', a: '#2a1810', ears: 'tall', legStripes: '#f4efe6', s: 1.0 } },
    { id: 'snowleopard', name: 'Snow Leopard', zone: 'land', lvl: 24, cost: 320000, w: 3, h: 3, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 25200, payMul: .68 /* c140 Econ #2: was .58; a newer animal no longer earns less than an older one */, inc: 0, xp: 0, ground: 'snow',
      art: { real: .85, t: 'quad', b: '#dcdcd6', l: '#f6f6f2', a: '#3a3a3e', ears: 'round', spots: '#4a4a50', ros: 1, tail: 'long', s: 0.9 } },
    // ---------- sea animals (tanks on land; zone 'ocean' = Aquarium shop tab + tank art) ----------
    { id: 'seal', name: 'Harbour Seal', zone: 'ocean', lvl: 10, cost: 6000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 380, xp: 12, ground: 'water',
      art: { t: 'seal', b: '#6e8296', l: '#bccad6', a: '#36475a', s: 0.9 } },
    { id: 'otter', name: 'Sea Otter', zone: 'ocean', lvl: 11, cost: 9000, w: 3, h: 3, cap: 1, herd: 3, cyc: 4500, inc: 470, xp: 14, ground: 'water',
      art: { t: 'seal', otter: 1, b: '#7a5a3e', l: '#c9a985', a: '#3a2818', s: 0.75 } },
    { id: 'walrus', name: 'Walrus', zone: 'ocean', lvl: 23, cost: 260000, w: 4, h: 3, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'deep',
      art: { t: 'seal', walrus: 1, b: '#a07a62', l: '#c9a48a', a: '#5a3e2e', s: 1.15 } },
    { id: 'turtle', name: 'Green Sea Turtle', zone: 'ocean', lvl: 12, cost: 11000, w: 3, h: 3, cap: 1, herd: 3, cyc: 5400, inc: 560, xp: 16, ground: 'water',
      art: { t: 'turtle', b: '#6aa84f', l: '#a8d08d', a: '#7b5a2b', s: 0.95 } },
    { id: 'dolphin', name: 'Bottlenose Dolphin', zone: 'ocean', lvl: 14, cost: 18000, w: 4, h: 3, cap: 1, herd: 3, cyc: 7200, inc: 820, xp: 20, ground: 'water',
      art: { t: 'cetacean', b: '#8a9bb0', l: '#eef2f6', a: '#5d6e83', beak: 1, s: 1.0 /* c141 (c140 Style #3): dolphin grey, not the tank's own blue */, wl: .82 /* c186 (c184 Art #2): head, beak and back above the surface, so it is not a shark fin */ } },
    { id: 'shark', name: 'Great White Shark', zone: 'ocean', lvl: 16, cost: 30000, w: 4, h: 3, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, inc: 1200, xp: 26, ground: 'deep',
      art: { t: 'shark', b: '#6c7883', l: '#f1f3f5', a: '#3f4952', s: 1.15 , wl: .74 /* c131 Art #3: belly under the water tint like the other sea animals (was .8); c200 (c197 Art #1): .74, head and eye above the surface like the orca and dolphins */} },
    { id: 'orca', name: 'Killer Whale', zone: 'ocean', lvl: 18, cost: 60000, w: 4, h: 4, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 14400, payMul: .6 /* c140 Econ #2: was .5; a newer animal no longer earns less than an older one */, inc: 1800, xp: 32, ground: 'deep',
      art: { t: 'cetacean', b: '#1c1f24', l: '#ffffff', a: '#ffffff', orca: 1, s: 1.3, wl: .85 /* c178 (c176 Art #1): back, eye patch and flank ride above the surface, so it reads as an orca, not a shark fin */ } },
    { id: 'whale', name: 'Blue Whale', zone: 'ocean', lvl: 22 /* c138: was 21; at real pace the first whale landed on the 150h floor whatever its price (income-gated two check-ins after unlock); L22 puts it at ~183h */, cost: 160000, w: 5, h: 4, cap: 1, herd: 2, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 21600, payMul: .75, inc: 3000, xp: 45, ground: 'deep',
      art: { t: 'whale', b: '#4f78a8', l: '#c3d6ea', a: '#3d6491', s: 1.7 } },
    // ---------- hybrids (breeding only) ----------
    { id: 'zonkey', name: 'Zonkey', zone: 'land', lvl: 5, cost: 1600, w: 3, h: 3, cap: 1, herd: 3, cyc: 1800, inc: 220, xp: 8, ground: 'savanna', hybrid: 1,
      art: { t: 'quad', b: '#9b948c', l: '#ece6de', a: '#2a2522', ears: 'donkey', mane: 'brush', legStripes: '#2a2522', s: 0.8 } },
    { id: 'liger', name: 'Liger', zone: 'land', lvl: 8, cost: 6000, w: 3, h: 3, cap: 1, herd: 3, cyc: 3600, inc: 520, xp: 15, ground: 'savanna', hybrid: 1,
      art: { t: 'quad', b: '#e6a24a', l: '#f8dfb5', a: '#8a521d', ears: 'round', stripes: '#c27a2e', mane: 'small', tail: 'tuft', s: 1.05 } },
    { id: 'wholphin', name: 'Wholphin', zone: 'ocean', lvl: 14, cost: 36000, w: 4, h: 3, cap: 1, herd: 2, cyc: 7200, inc: 1500, xp: 30, ground: 'water', hybrid: 1,
      art: { t: 'cetacean', b: '#3e4b5a', l: '#c9d6e2', a: '#27313c', beak: 1, s: 1.15, wl: .82 /* c186 */ } },
    /* c90 Loop #2 (c85/c88): two late crossbreeds so week 2 still has something new to breed and place */
    { id: 'pizzly', name: 'Pizzly', zone: 'land', lvl: 24 /* c143 Loop #1 tried L21: final L26 (fail), reverted */, cost: 90000, w: 4, h: 4, cap: 1, herd: 3, cyc: 9000 /* c146 Loop #1: 2h30m, so a player back a little early finds it ready; same collects per day */, cyc0: 12600, payMul: .5, inc: 3000, xp: 40, ground: 'snow', hybrid: 1,
      art: { real: 1.05, t: 'quad', b: '#c9ac80', l: '#efe1c3', a: '#3f2e20', ears: 'round', chunky: 1, bear: 1, s: 1.18 } },
    { id: 'geep', name: 'Geep', zone: 'land', lvl: 25 /* c94 Advocate #1 / Loop #3 */, cost: 80000, w: 3, h: 3, cap: 1, herd: 3, cyc: 7200, inc: 2000, xp: 35, ground: 'grass', hybrid: 1,
      art: { real: 0.75, t: 'quad', b: '#e8dcc6', l: '#fbf6ea', a: '#6d5a44', ears: 'pointy', horns: 1, wool: 1, woolC: '#efe5d2', s: 0.8 } },
    /* c147 (c140 Loop #1 / c143 Econ #3): four week-3+ animals on the Okapi/Walrus template, so the late game still has something new to save for (none is reached in the 14-day run) */
    { id: 'sealion', name: 'California Sea Lion', zone: 'ocean', lvl: 27, cost: 400000, w: 4, h: 3, cap: 1, herd: 2, cyc: 9000, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'water',
      art: { t: 'seal', sealion: 1, b: '#6b4a33', l: '#a07a5a', a: '#3a2618', s: 1.05, wl: .8 /* c149 Art #2: hauled out, chest and front flipper above the tint */ } },
    { id: 'beluga', name: 'Beluga Whale', zone: 'ocean', lvl: 29, cost: 480000, w: 4, h: 4, cap: 1, herd: 2, cyc: 9000, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'deep',
      art: { t: 'cetacean', beluga: 1, b: '#e6edf2', l: '#ffffff', a: '#9fb0bc', s: 1.1, wl: .9 /* c152: no fin, so its back and melon ride above the surface */ } },
    { id: 'bison', name: 'American Bison', zone: 'land', lvl: 31, cost: 560000, w: 4, h: 4, cap: 1, herd: 2, cyc: 9000, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'savanna',
      art: { real: 1.15, t: 'quad', bison: 1, b: '#7a5636', l: '#a07c58', a: '#2e1f14', ears: 'round', chunky: 1, tail: 'tuft', s: 1.12 } },
    { id: 'redpanda', name: 'Red Panda', zone: 'land', lvl: 33, cost: 650000, w: 3, h: 3, cap: 1, herd: 2, cyc: 9000, cyc0: 21600, payMul: .75, inc: 0, xp: 0, ground: 'bamboo',
      art: { real: 0.85 /* c172 (c168 Art #3): was .6, the smallest animal on screen */, t: 'quad', rpanda: 1, b: '#c4552a', l: '#fbf4ea', a: '#3a2418', ears: 'round', tail: 'brush', tipC: '#6e2c14', s: 0.7 } },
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
    { a: 'goat', b: 'sheep', r: 'geep', hint: 'two horned mountain climbers' },
  ];

  Z.DECOR = [
    { id: 'flowers', name: 'Flower Bed', lvl: 1, cost: 20, w: 1, h: 1, xp: 1, appeal: 1, max: 12, upTo: 60 /* c319 (council c311 Advocate #2): beyond the 12th for the looks alone, no appeal and no XP */ }, // c67 Advocate #3: no plaza carpet
    { id: 'tree', name: 'Tree', lvl: 1, cost: 35, w: 1, h: 1, xp: 2, appeal: 2, max: 12, upTo: 60 },
    { id: 'bench', name: 'Bench', lvl: 2, cost: 60, w: 1, h: 1, xp: 2, appeal: 2 },
    { id: 'lamp', name: 'Lamp Post', lvl: 3, cost: 90, w: 1, h: 1, xp: 3, appeal: 3 },
    { id: 'bush', name: 'Round Bush', lvl: 4, cost: 140, w: 1, h: 1, xp: 4, appeal: 4, max: 12, upTo: 60 }, // c68: no tree/bush carpet either
    { id: 'fountain', name: 'Fountain', lvl: 5, cost: 600, w: 2, h: 2, xp: 15, appeal: 12, max: 3 },
    { id: 'bin', name: 'Litter Bin', lvl: 4, cost: 150, w: 1, h: 1, xp: 3, appeal: 1, max: 12 }, // c156 (owner): no litter within 2 tiles of a bin
    { id: 'sweeper', name: 'Sweeper Cart', lvl: 12, cost: 20000, w: 1, h: 1, xp: 60, appeal: 3, max: 3 }, // c156 (owner): picks up litter within 4 tiles every 2 minutes
    { id: 'palm', name: 'Palm Tree', lvl: 7, cost: 400, w: 1, h: 1, xp: 8, appeal: 7 },
    { id: 'statue', name: 'Lion Statue', lvl: 9, cost: 2000, w: 2, h: 2, xp: 30, appeal: 25, max: 3 },
    { id: 'arch', name: 'Flower Arch', lvl: 14, cost: 15000, w: 2, h: 2, xp: 120, appeal: 60, max: 3 },
    { id: 'lighthouse', name: 'Lighthouse', lvl: 18, cost: 50000, w: 2, h: 2, xp: 300, appeal: 130, max: 3 },
    { id: 'rainbow', name: 'Rainbow Arch', lvl: 10, cost: 0, gems: 40, w: 2, h: 2, xp: 50, appeal: 40, max: 3 },
    { id: 'gstatue', name: 'Elephant Statue' /* c225: 'Golden …' names are rare colours */, lvl: 15, cost: 0, gems: 120, w: 2, h: 2, xp: 150, appeal: 100, max: 3 },
    // c319 (council c311 Advocate #2): for players who decorate, the last ordinary piece had come at level 18. Coins only, no appeal, no XP (js/garden.js)
    { id: 'hedge', name: 'Hedge', lvl: 19, cost: 2000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 },
    { id: 'steps', name: 'Stepping Stones', lvl: 21, cost: 3000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1, flat: 1 },
    { id: 'tulips', name: 'Tulip Bed', lvl: 25, cost: 12000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 },
    { id: 'gpond', name: 'Garden Pond', lvl: 32, cost: 60000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 },
    { id: 'topiary', name: 'Topiary Rabbit', lvl: 36, cost: 80000, w: 1, h: 1, xp: 0, appeal: 0, max: 60, garden: 1 },
    // c266 (c263 Advocate #1): seven levels from 28 to 40 opened nothing but two animals. No income, no appeal, no XP; one each, a fixed share of a round (Z.BIGK)
    { id: 'lilypond', name: 'Lily Pond', lvl: 26 /* c267 (c266 Econ #3): 25 to 27 was the longest wait of weeks 3 and 4 */, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 },
    { id: 'rosemaze', name: 'Rose Maze', lvl: 28, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 },
    { id: 'waterfall', name: 'Waterfall', lvl: 30, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 }, // c269
    { id: 'giantoak', name: 'Giant Oak', lvl: 34, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 },
    { id: 'butterbed', name: 'Butterfly Garden', lvl: 35, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 }, // c270
    { id: 'balloon', name: 'Hot-Air Balloon', lvl: 37, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 }, // c269
    { id: 'stonering', name: 'Stone Circle', lvl: 39, cost: 0, big: 1, w: 3, h: 3, xp: 0, appeal: 0, max: 1 }, // c270
    { id: 'mangrove', name: 'Mangrove', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 }, // c60: left on the island by a funded wild project (not in the shop, not sold)
    { id: 'turtlenest', name: 'Turtle Nest', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 },
    { id: 'palmgrove', name: 'Palm Grove', lvl: 99, cost: 0, w: 1, h: 1, xp: 0, appeal: 0, wild: 1 },
  ];
  for (const p of Z.SPECIES) Z.DECOR.push({ id: 'gs_' + p.id, name: p.name + ' Trophy' /* c153 (c152 Slop #2): 'Gold X' clashed with the Golden X rares and the Golden Elephant */, lvl: 99, cost: 0, gstat: p.id, w: 1, h: 1, xp: 0, appeal: 0, max: 1 }); /* c151 (c149 Advocate #2): a gold statue for each family made all rare; priced at one collect round, earns nothing (late coin sink) */
  Z.DC = {}; Z.DECOR.forEach(d => (Z.DC[d.id] = d));

  Z.BUILDINGS = [
    { id: 'nursery', name: 'Nursery', lvl: 4, cost: 800, w: 2, h: 2, xp: 20, max: 1, more: [[14, 1500000], [20, 3000000], [23, 4000000], [26, 6000000], [32, 8000000]] /* c134 Loop #3: Nursery 6 at L32 */ /* c103: Nursery 5; c109 Loop #3: at L26 */ /* c55: prices rise in order; nest 4 at L23 serves the rare hunt (QA #3, Econ #3) */, desc: 'Breed babies' } /* c42 Econ #1: a 2nd nest at L14 (1.5M), a 3rd at L20 (3M), a 4th at L23 (4M) */,
  ];
  // wet = water in the middle, raw = sand at its cliffs, fly = what flies there (wildland.js), snd = what one hears, at = where its animal lives, best tile first. c283: each island has four kinds of its own (isles.js)
  Z.WLAND = [{ id: 'meadow', name: 'Flower Meadow', fly: 0, snd: 'w:wings', at: [[1, 2], [2, 2], [2, 1], [3, 3]] }, { id: 'pond', name: 'Reed Pond', wet: 1, fly: 1, snd: 'w:frog', at: [[2, 2], [1, 1], [2, 1], [1, 2]] }, { id: 'pines', name: 'Pine Wood', fly: 2, snd: 'w:bird', at: [[3, 3], [3, 2], [2, 3], [3, 1], [1, 3]] }, { id: 'dunes', name: 'Sand Dunes', raw: 1, fly: 3, snd: 'w:gull', at: [[2, 2], [1, 2], [2, 1], [3, 2]] }]; Z.WLAND_PTS = 40; Z.WLAND_MORE = 4; /* each one takes a little longer than the last */ // c268: what the projects make of an empty plot, once every piece is grown up
  // Wild projects (Menu, from L20): cost scales with one round of zoo income, pays XP (the uncapped late coin sink)
  Z.FUND_LVL = 20;
  // c232 (c230 Econ #2): from the 125 goal on, a project counts for what it costs (1, 2 or 5); every one counted 1, so five taps on the cheapest row beat everything. The goals up to 20 still count projects
  Z.fundPts = (s = Z.S) => s.stats.fundPts > 0 ? s.stats.fundPts : s.stats.fund || 0;
  Z.showRare = h => (h.rare || 0) > 0 && h.coat !== 'n'; Z.allRare = h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n; Z.habArt = h => Z.showRare(h) ? Z.rareArt(h.sp) : Z.SP[h.sp].art; // c232 (c230 Advocate #3): the coat a pen shows is the player's choice; pay, grade and families read h.rare
  Z.PLINTHS = [null, { get name() { return Z.isle ? 'Stone Plinth' : 'Marble Plinth'; } /* c340: red sandstone on Amber Island */, lvl: 41, k: 1 }, { name: 'Gold Plinth', lvl: 43, k: 1.5 /* c237 (c236 Econ #2): two rounds were in hand on one visit in four */ }, { name: 'Flower Ring', lvl: 47, k: 2 } /* c262 (c260 Loop #2): from day 54 no coin changed anything one could see */]; // c236 (c233 Econ #3): a better foot for a Trophy, k = collect rounds; no income, no appeal
  Z.FUND = [
    { id: 'small', pv: 'decor:mangrove:2', name: 'Mangrove', pts: 1, k: .15, xpPct: .025 },
    { id: 'mid', pv: 'decor:turtlenest:2', name: 'Turtle Nest', pts: 2, kl: .3, k: .35, xpPct: .06 },
    { id: 'big', pv: 'decor:palmgrove:2', name: 'Palm Grove', pts: 5, kl: .7 /* c234 (c233 Econ #2): from L40, when points decide, the bigger project is the better buy */, k: .8, xpPct: .14 },
    { id: 'pledge', name: 'Wild gift' /* c264 (c263 Slop #2): it showed a sea turtle that never came */, pts: 1, gems: 30, xpPct: .025 },
  ];
  Z.BD = {}; Z.BUILDINGS.forEach(b => (Z.BD[b.id] = b));

  // chunk unlock: price and level gate grow with how much land (or sea) you already own.
  // the island grows outward in a fixed order (nearest plot to the start first); one plot builds at a time, on a timer
  Z.LAND_ORDER = (() => { const C = Z.CFG, n = C.chunk, out = [];
    for (let cy = 0; cy < C.mapH / n; cy++) for (let cx = 0; cx < C.mapW / n; cx++) { const k = cx + ',' + cy; if (!C.startChunks.includes(k)) out.push([k, (cx + .5 - 2) ** 2 + (cy + .5 - 2) ** 2, Math.atan2(cy + .5 - 2, cx + .5 - 2)]); }
    return out.sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]); })();
  Z.chunkInfo = () => { // price and build time of the next plot
    const E = Z.ECON, own = Z.S ? Z.S.chunks : Z.CFG.startChunks, n = own.length - Z.CFG.startChunks.length;
    return { ocean: false, lvl: 1, n, cost: Math.round(Math.max(Math.min(E.landCap || Infinity, E.landBase * Math.pow(E.landGrowth, n)), Z.S && Z.dailyIncome && Z.SPECIES.every(p => p.hybrid || p.lvl > Z.S.lvl || Z.count(Z.S, p.id)) && Z.S.lvl >= 24 ? Math.min(2e6, .06 * Z.dailyIncome(Z.S)) : 0)), /* c68 Econ #3: once every species is owned, land costs ~6% of a day (cap 2M) */ time: Math.round(Math.min(Z.rested && Z.rested() ? 60 : 1e9 /* c313 */, n < 18 ? E.landTimeCap / 2 /* c305 (council c302 Econ #1): on days 2 to 5 every third visit ended with an animal one could pay for and no place for it */ : E.landTimeCap, E.landTime0 * Math.pow(E.landTimeGrowth, n))) };
  };

  // rare colour variants: a same-species Nursery baby is rare 1 time in 12 (palette swap, earns +50%)
  Z.RARE = { sealion: { name: 'Golden Sea Lion', b: '#c9a05a', l: '#ecd8a8', a: '#7a5a2a' }, beluga: { name: 'Blush Beluga', b: '#f3b4c6', l: '#ffe6ec', a: '#c47f92' } /* c219: a clear pink */, bison: { name: 'White Bison', b: '#ece6da', l: '#fffaf2', a: '#8a8070' }, redpanda: { name: 'Shadow Red Panda', b: '#5a3a2e', l: '#c9a88e', a: '#24160f' }, /* c147 */ zonkey: { name: 'Cream Zonkey', b: '#e8ddc8', l: '#fbf6ea', a: '#5a4a3a', legStripes: '#8a7a68' }, liger: { name: 'White Liger', b: '#f2ece0', l: '#fffaf2', a: '#8a7a6a', stripes: '#d6cbb8' }, wholphin: { name: 'Pearl Wholphin', b: '#d8e2ea', l: '#f6f9fb', a: '#8a9aa8' }, pizzly: { name: 'Cocoa Pizzly', b: '#6b4630', l: '#c9a27a', a: '#3a2416', tips: '#e9d9c2' } /* c219: silver-tipped */, geep: { name: 'Black Geep', b: '#3e3834', l: '#5e5650', a: '#d8c9a8', woolC: '#4a4440' }, /* c143 Loop #2: the crossbreeds have rare colours too (41 in all) */
    bunny: { name: 'Golden Cottontail', b: '#f0c45a', l: '#fff1c4' }, duck: { name: 'Copper Mallard', b: '#e88a4a', l: '#fde2c8', a: '#d94a2b' },
    donkey: { name: 'Cream Onager', b: '#e9dcc3', l: '#fbf5ea', a: '#a08a6a' }, penguin: { name: 'Sapphire Emperor', b: '#5f82bf', a: '#ffb52e', royal: 1 } /* c219: slate-blue with gold brows */,
    kangaroo: { name: 'Ruby Kangaroo', b: '#b44a32', l: '#e8b39b' }, zebra: { name: 'Golden Zebra', b: '#f5dc8c', l: '#fff3cf', stripes: '#7a4a1e', a: '#7a4a1e' },
    goat: { name: 'Black Goat', b: '#3a3532', l: '#5a5450', a: '#d8c9a8' }, sheep: { name: 'Black Bighorn', b: '#564e4c', l: '#cfc4b6', a: '#2e2826' } /* c113 Art #2: charcoal wool, no white belly, face still readable */, fox: { name: 'Silver Fox', b: '#4a4e55', l: '#e6e8ea', a: '#2a2c30' } /* c129 (c128 Art #1): charcoal with a frosted tail tip, not the wolf's grey */,
    deer: { name: 'White Deer', b: '#f1ece2', l: '#ffffff', spots: '#d9cfbd', a: '#8a7a68' }, monkey: { name: 'Golden Capuchin', b: '#d99a3a', l: '#f2c77a', a: '#8a5a1a' }, wolf: { name: 'Arctic Wolf', b: '#f2f2ee', l: '#ffffff', a: '#9aa0a6' },
    chimp: { name: 'Bonny Chimp', b: '#8f8b96', l: '#c4c0c9', a: '#5c5963', face: '#f6dfc8' } /* c219: a silver coat (it was the same brown) */, cheetah: { name: 'King Cheetah', b: '#f0c878', l: '#fff3d6', spots: '#3a2210', king: 1 } /* c219: the real king pattern, stripes along the back */, camel: { name: 'White Camel', b: '#f0e6d2', l: '#fbf6ea', a: '#b8a888' },
    rhino: { name: 'Storm Rhino', b: '#5f7286', l: '#93a3b4', a: '#38434f' } /* c137 Art #2: slate blue, not a second pale bear */, hippo: { name: 'Pink Hippo', b: '#d98aa0', l: '#f3c4d0', a: '#a85a72' } /* c136: a deeper rose, less candy */, brownbear: { name: 'Cinnamon Grizzly', b: '#b8683a', l: '#e2a878', a: '#4a2a18' } /* c120 Art #1: rust, not the Polar Bear's cream */,
    orangutan: { name: 'Pale Orangutan', b: '#e8c8a4', l: '#f8e6d0', a: '#a07850' } /* c120 Art #1: pale peach, not the Golden Monkey's gold */, otter: { name: 'Golden Otter', b: '#c8a050', l: '#ecd49a', a: '#6a5020' },
    okapi: { name: 'Pale Okapi', b: '#9a7a62', l: '#c4a48a' }, walrus: { name: 'Snow Walrus', b: '#e8e2dc', l: '#ffffff', a: '#9a8a80' }, snowleopard: { name: 'Black Snow Leopard', b: '#3a3a40', l: '#5a5a60', spots: '#1a1a1e', a: '#dcdcd6' },
    gorilla: { name: 'Silver Gorilla', b: '#9a9a9e', l: '#d7d7da', a: '#4a4a50', face: '#6e6e74' },
    panda: { name: 'Snow Panda', b: '#ffffff', a: '#8a5a3a' }, tiger: { name: 'White Tiger', b: '#f3f0e8', l: '#ffffff', stripes: '#3a3a44', a: '#3a3a44' },
    lion: { name: 'White Lion', b: '#efe2c6', l: '#fbf4e4', a: '#e4cf9e' }, giraffe: { name: 'Pale Giraffe', b: '#f7e9c6', l: '#fff8e6', spots: '#c79a62' },
    elephant: { name: 'Rose Elephant', b: '#c9a8ad', l: '#e8d2d5', a: '#9d7f84' }, polarbear: { name: 'Frost Polar Bear', b: '#c8d8e6', l: '#f2f7fb', a: '#5a6a7a' } /* c120 Art #1: blue-grey, not the Pizzly's cream-brown */,
    seal: { name: 'Sandy Harbour Seal', b: '#c9c3b4', l: '#efe9dc', a: '#7a705e' }, turtle: { name: 'Golden Turtle', b: '#d8b24a', l: '#f0da8e', a: '#8a6a1e' },
    dolphin: { name: 'Pink Dolphin', b: '#f2a3b6', l: '#fde4ea', a: '#d77891' }, shark: { name: 'Golden Great White', b: '#cdb75e', l: '#f6efcf', a: '#8f7c32' },
    orca: { name: 'Snow Killer Whale', b: '#f4f1ea', l: '#ffffff', a: '#4c5a66' } /* c109 QA #3: ivory with dark patches, readable in the tank */, whale: { name: 'Pale Whale', b: '#e4e6e2', l: '#ffffff', a: '#9aa3a6' } /* c105 Art #1: pale ivory-grey, not blue on blue water */,
  };
  Z.rareChance = 1 / 12; Z.PITY = 12; Z.lastRare = sp => !Z.isle && !!Z.S && Z.S.habs.some(h => h.sp === sp && h.n >= 4 && h.rare === 3); /* c342 (council c338 Advocate #3): a plain baby out of a full pen changed nothing, a third of all babies; the last one of a family is sure now. From two on it was 36 golden families on day 35 at three visits a day, now 28 */ Z.pityFor = sp => Z.lastRare(sp) ? 1 : Z.S && (Z.S.rares || []).includes(sp) ? (Z.isle ? Z.slow && Z.slow(Z.S) ? 4 : 5 /* c331 (council c329 Economy #3): 16 of the island's 18 golden families stood by day 28, then two came in a month */ : 3) /* c139 (c137 Advocate #2): a found rare comes back within 3 tries, so whole rare families are reachable */ : Z.SP[sp] && Z.SP[sp].lvl >= 13 ? 8 : Z.PITY; /* c65: 6 → 8; c67 Loop #1: no album-complete switch (it dumped 11 rares in 33h); a 24h drought guard instead */ // big animals, and every animal once the album is complete // big animals breed slowly: their rare comes within 6 tries
  const KA = {}, KIDC = { duck: { b: '#ffd95c', a: '#f0902a', l: '#fff0b0' }, penguin: { b: '#8d97a8', l: '#f6f8fb' }, gorilla: { b: '#6b6360' }, sealion: { b: '#a87a58', l: '#d9b48e' }, bison: { b: '#c98a50', a: '#a86a38', l: '#e3b984' }, buffalo: { b: '#a06a4c', l: '#c79a7c' }, wildebeest: { b: '#c49a68', l: '#e2c79c' }, brownbear: { b: '#a87850', l: '#d8b48c' } }; Z.kidArt = (sp, rare) => { const k = sp + (rare ? '|r' : ''); return KA[k] || (KA[k] = Object.assign({}, rare ? Z.rareArt(sp) : Z.SP[sp].art, rare ? {} : KIDC[sp], { kid: 1 })); }; // c223: a baby's own look (yellow ducklings, grey penguin chicks)
  const RA = {}; Z.rareArt = sp => RA[sp] || (RA[sp] = Object.assign({}, Z.SP[sp].art, (Z.RAREALL || Z.RARE)[sp] /* c275: kept for good, so whichever island one is on */, { name: undefined })); // one object per species (sprite cache keys on identity)

  // goals: shown three at a time, in order
  const lastF = s => s.habs.filter(h => (h.stars || 0) >= 12).length; Z.goldN = lastF;
  // c340 (council c338 Loop #1, Economy #3): the longest work of weeks 4 to 9, and nothing said how far one is: how many pens the next reward asks for, and what it pays
  Z.GOLDS = ['g55', 'g56', 'g57', 'g57s11', 'g57s12']; Z.goldAim = (s = Z.S) => { const n = lastF(s), g = Z.GOLDS.map(id => Z.GOALS.find(q => q.id === id)).find(q => q && !s.goals.includes(q.id)); return { n, to: g ? g.prog({ habs: [] })[1] : 0, gems: g ? g.r.gems : 0 }; };
  Z.GOALS = [
    { id: 'g1', text: 'Build a Cottontail habitat', chk: s => Z.count(s, 'bunny') >= 1, r: { coins: 50, xp: 12 } },
    { id: 'g2', text: 'Collect coins 2 times' /* c228 (c227 Slop #2): it counts pens, not coins */, chk: s => s.stats.collects >= 2, prog: s => [s.stats.collects, 2], r: { coins: 60, xp: 30 } },
    { id: 'g3', text: 'Plant 2 trees', chk: s => s.decor.filter(d => d.t === 'tree').length >= 2, prog: s => [s.decor.filter(d => d.t === 'tree').length, 2], r: { coins: 40, xp: 4 } },
    { id: 'g4', text: 'Build a Mallard habitat', chk: s => Z.count(s, 'duck') >= 1, r: { coins: 80, xp: 20 } },
    { id: 'g5', text: 'Tap the litter', chk: s => s.stats.trash >= 1, r: { coins: 60, gems: 1 } },
    { id: 'g_egg', when: s => !!Z.eggDue && (Z.eggDue(s) || s.stats.egg === 1), text: 'Hatch the egg', chk: s => s.stats.egg === 1, r: { gems: 1 } }, /* c299: js/egg.js; c300 (council c299 Slop #3): among the first for everybody who has one, it came up a minute late; its name gave the surprise away */
    { id: 'g_fly', when: s => !!Z.flyDue && (Z.flyDue(s) || !!s.stats.flown), text: 'Let the Mallard fly', chk: s => !!s.stats.flown, r: { gems: 1 } }, /* c301: js/egg.js */
    { id: 'g6', text: 'Give the Cottontail a star' /* c304 (council c302 Slop #2): the first star card took two lines */, chk: s => s.habs.some(h => h.sp === 'bunny' && (h.stars || 0) >= 1), prog: s => { const h = s.habs.find(q => q.sp === 'bunny'); if (!h || (h.stars || 0) >= 1) return [1, 1]; const n = Z.upgradeCost(h); return [Math.min(n, s.coins + (h.starPaid || 0)), n]; }, r: { coins: 40 } /* c291 (c290 Econ #1): 120 and 10 XP; whoever tapped this first card was at level 10 on the first evening */ }, /* c113 tried 'Add a 2nd Bunny': whale_h 147 (fail), reverted */
    { id: 'g37', text: 'Build an Onager habitat', chk: s => Z.count(s, 'donkey') >= 1, r: { coins: 100, xp: 40 } },
    { id: 'g38', text: 'Place a bench', chk: s => s.decor.some(d => d.t === 'bench'), r: { coins: 40, xp: 15 } },
    { id: 'g12f', lvl: 2, after: 'g38', text: 'Add a second Cottontail', chk: s => s.habs.some(h => h.sp === 'bunny' && h.n >= 2), r: { coins: 40 } }, // c285 (c284 FTUE #2): after a fast 45 seconds there was nothing to buy for two and a half minutes
    ...[['g12g', 2, 'crab', 'Red Rock Crab'], ['g12h', 3, 'hedgehog', 'Hedgehog']].map(([id, lvl, w, nm]) => ({ id, lvl, find: 'w:' + w, when: s => (Z.WILDS || []).some(q => q.id === w && Z.wildHere(q, s)), text: 'Find the ' + nm, chk: s => !!Object(s.stats.hello)['w:' + w], r: { gems: 1 } })), // c287: a gem, no coins: with 120 and 150 level 10 came on the first evening and days 2 to 4 had more visits without a finished card
    { id: 'g12n', lvl: 2, after: 'g12g', when: s => !!s.stats.named || (s.stats.collects || 0) >= 14, text: 'Name your zoo', chk: s => !!s.stats.named, r: { gems: 1 } }, /* c341 (council c338 First-Time #2): nothing got finished from minute 3 to 6; js/name.js */
    { id: 'g9', text: 'Expand your island', prog: s => s.land ? [1, 1] : [Math.min(s.coins, Z.chunkInfo().cost), Z.chunkInfo().cost] /* c140 FTUE #1: reads 'Expand your island 208/300' */, chk: s => s.chunks.length > 4 || !!s.land, /* done when the builders start: the timer is no wait on the goal list */ r: { coins: 200, gems: 1 } },
    { id: 'g7', text: 'Reach level 3', chk: s => s.lvl >= 3, prog: s => s.lvl >= 3 ? [1, 1] : s.lvl === 2 ? [Math.floor(s.xp), Z.xpNeed(2)] : [0, 1], r: { coins: 150, gems: 1 } },
    { id: 'g12e', lvl: 2, after: 'g12d', text: 'Add a second Mountain Goat', chk: s => s.habs.some(h => h.sp === 'goat' && h.n >= 2), r: { coins: 120, xp: 10 } }, /* c261 (c260 FTUE #2): before the Penguin; the best buy of the first ten minutes was fourth in line */
    { id: 'g8', lvl: 3 /* c88 FTUE #1: not before Penguin unlocks */, text: 'Build an Emperor Penguin habitat', chk: s => Z.count(s, 'penguin') >= 1, r: { coins: 250, xp: 15 } },
    { id: 'g7b', after: 'g7' /* c122 FTUE #2: not while 'Reach level 3' is open */, text: 'Reach level 4', chk: s => s.lvl >= 4, prog: s => s.lvl >= 4 ? [1, 1] : s.lvl === 3 ? [Math.floor(s.xp), Z.xpNeed(3)] : [0, 1], r: { coins: 200 } },
    { id: 'g10', lvl: 4, text: 'Build the Nursery', chk: s => s.builds.some(b => b.t === 'nursery'), r: { coins: 300, xp: 20 } },
    { id: 'g11', lvl: 4, text: 'Breed a baby animal', chk: s => s.stats.bred >= 1, r: { coins: 400, gems: 2 } },
    { id: 'g12a', lvl: 2, text: 'Build a Mountain Goat habitat', chk: s => Z.count(s, 'goat') >= 1, r: { coins: 150, xp: 20 } },
    { id: 'g12b', lvl: 3, text: 'Build a Bighorn Sheep habitat', chk: s => Z.count(s, 'sheep') >= 1, r: { coins: 250, xp: 25 } },
    { id: 'g12d', lvl: 2, text: 'Add a second Mallard', chk: s => s.habs.some(h => h.sp === 'duck' && h.n >= 2), r: { coins: 80, xp: 10 } }, /* c251 (c248 FTUE #2): two to three minutes at levels 2 and 3 with nothing on the list to do, and the coins for a second Duck in hand */
    ...[['g12i', 'penguin', 'Emperor Penguin', 'g11'], ['g12j', 'sheep', 'Bighorn Sheep', 'g12i'], ['g12k', 'fox', 'Red Fox', 'g12j']].map(([id, sp, nm, after]) => ({ id, lvl: 5, after, when: s => s.habs.some(h => h.sp === sp), text: 'Add a second ' + nm, chk: s => s.habs.some(h => h.sp === sp && h.n >= 2), r: { coins: 150 } })), // c318 (council c317 FTUE #1): from minute 11 to 16 the one card of a phone was a countdown, while the coins piled up
    { id: 'g5b', text: 'Reach Bronze II', chk: s => Z.gradeBest(s) >= 1, prog: s => [Math.min(Z.GRADE_AT[1], Math.max(s.gradePts || 0, Z.gradePoints(s))), Z.GRADE_AT[1]], lvl: 3, r: { coins: 100 } }, /* c168 (c165 FTUE #1): the grade gets a first goal; c169 (c168 FTUE #2 / Econ #1): after the Sheep, when 5 animals make it 0–1 points away; coins only (the +10 XP put seed 4242 at L26) */
    { id: 'g12', lvl: 5, text: 'Build a Plains Zebra habitat', chk: s => Z.count(s, 'zebra') >= 1, r: { coins: 500, xp: 30 } },
    { id: 'g13', lvl: 5 /* c251: at level 2 it was the phone's one card and took every coin for twelve trees; level 3 came three minutes later */, text: 'Reach 30 appeal', chk: s => Z.appeal(s) >= 30, prog: s => [Z.appeal(s), 30], r: { coins: 600, gems: 1 } },
    { id: 'g27a', lvl: 5, text: 'Reach 5 habitat stars', chk: s => Z.totalStars(s) >= 5, prog: s => [Z.totalStars(s), 5], r: { coins: 800, gems: 1 } }, // c307 (council c305 FTUE #1): from minute 10 to 16 three cards were blocked at once while five to ten stars could be paid for
    { id: 'g35a', lvl: 5, text: 'Find a rare colour', chk: s => (s.rares || []).length >= 1, r: { gems: 2 } }, // c288 (c287 Econ #2): the second visit of the game brought the first rare one and finished no card
    { id: 'g14', when: s => Z.count(s, 'zebra') > 0 || s.album.includes('zebra') || s.album.includes('zonkey') /* c321 (council c320 FTUE #1): without a zebra it held a place for ten minutes */, text: 'Crossbreed a Zonkey', chk: s => Z.count(s, 'zonkey') + (s.inv.zonkey || 0) >= 1, r: { coins: 1000, gems: 3 } },
    { id: 'g15', lvl: 8 /* c131 Loop #1: not before the animal unlocks */, text: 'Build an African Lion habitat', chk: s => Z.count(s, 'lion') >= 1, r: { coins: 1500, xp: 60 } },
    { id: 'g16a', lvl: 5, after: 'g9', text: 'Own 5 plots', chk: s => s.chunks.length >= 5, prog: s => [s.chunks.length, 5], r: { gems: 1 } }, // c291 (c290 Loop #1): the plot begun on the first visit is ready on the second; half of those visits finished no card
    { id: 'g16b', lvl: 5, after: 'g16a', text: 'Own 6 plots', chk: s => s.chunks.length >= 6, prog: s => [s.chunks.length, 6], r: { gems: 1 } }, { id: 'g16c', lvl: 5, after: 'g16b', text: 'Own 7 plots', chk: s => s.chunks.length >= 7, prog: s => [s.chunks.length, 7], r: { gems: 1 } }, // c294 (council c293 Loop #1): the visit after the first day finished no card in 8 of 8 runs
    { id: 'g16', after: 'g16c', text: 'Own 8 plots', chk: s => s.chunks.length >= 8, prog: s => [s.chunks.length, 8], r: { coins: 3000, gems: 3 } },
    { id: 'g17', lvl: 10 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Harbour Seal tank', chk: s => Z.count(s, 'seal') >= 1, r: { coins: 2500, xp: 80 } },
    { id: 'g18', lvl: 11 /* c131 Loop #1: not before the animal unlocks */, text: 'Build an African Elephant habitat', chk: s => Z.count(s, 'elephant') >= 1, r: { coins: 4000, gems: 2 } },
    { id: 'g19', lvl: 14 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Bottlenose Dolphin tank', chk: s => Z.count(s, 'dolphin') >= 1, r: { coins: 6000, gems: 3 } },
    { id: 'g20', text: 'Crossbreed a Liger', chk: s => Z.count(s, 'liger') + (s.inv.liger || 0) >= 1, r: { coins: 8000, gems: 4 } },
    { id: 'g21', lvl: 18, text: 'Build a Killer Whale tank', chk: s => Z.count(s, 'orca') >= 1, r: { coins: 15000, gems: 4 } },
    { id: 'g23', text: 'Give a habitat 2 stars' /* c228 (c227 FTUE #2): 'its first star' was already met at 10 s and paid 2,000 coins for nothing visible */, chk: s => s.habs.some(h => (h.stars || 0) >= 2), r: { coins: 2000, gems: 2 } },
    { id: 'g24', text: 'Build a Masai Giraffe habitat', chk: s => Z.count(s, 'giraffe') >= 1, r: { coins: 5000, gems: 2 } },
    { id: 'g25', text: 'Album: 12 animals', chk: s => s.album.length >= 12, prog: s => [s.album.length, 12], r: { coins: 8000, gems: 3 } },
    { id: 'g35', after: 'g35a', text: 'Find 2 rare colours', chk: s => (s.rares || []).length >= 2, prog: s => [(s.rares || []).length, 2], r: { coins: 20000, gems: 3 } },
    { id: 'g26', lvl: 13 /* c131 Loop #1: not before the animal unlocks */, text: 'Build a Polar Bear habitat', chk: s => Z.count(s, 'polarbear') >= 1, r: { coins: 12000, gems: 3 } },
    { id: 'g27', after: 'g27a', text: 'Reach 10 habitat stars', chk: s => Z.totalStars(s) >= 10, prog: s => [Z.totalStars(s), 10], r: { coins: 15000, gems: 3 } },
    { id: 'g28', lvl: 16, text: 'Build a Great White Shark tank', chk: s => Z.count(s, 'shark') >= 1, r: { coins: 20000, gems: 3 } },
    { id: 'g22', lvl: 22, /* c49 QA #1: the whale unlocks at 21; c138: 22 */ text: 'Build a Blue Whale tank', chk: s => Z.count(s, 'whale') >= 1, prog: s => [Math.min(s.coins, Z.habCost('whale')), Z.habCost('whale')], /* c46: saving shows */ r: { coins: 40000, gems: 10 } },
    { id: 'g29', lvl: 18 /* c131 Loop #1: not before the animal unlocks */, text: 'Crossbreed a Wholphin', chk: s => Z.count(s, 'wholphin') + (s.inv.wholphin || 0) >= 1, r: { coins: 60000, gems: 5 } },
    { id: 'g29p', lvl: 24, text: 'Crossbreed a Pizzly', chk: s => Z.count(s, 'pizzly') + (s.inv.pizzly || 0) >= 1, r: { coins: 300000, gems: 10 } },
    { id: 'g29g', lvl: 25, text: 'Crossbreed a Geep', chk: s => Z.count(s, 'geep') + (s.inv.geep || 0) >= 1, r: { coins: 300000, gems: 10 } },
    { id: 'g49', after: 'g25', text: 'Album: 20 animals', chk: s => s.album.length >= 20, prog: s => [s.album.length, 20], r: { coins: 30000, gems: 5 } },
    { id: 'g50', lvl: 12, after: 'g49', text: 'Album: 28 animals', chk: s => s.album.length >= 28, prog: s => [s.album.length, 28], r: { coins: 80000, gems: 8 } },
    { id: 'g30', lvl: 25 /* c91 Loop #1 / Advocate #1: opens when every species can be had (Geep L26) */, after: 'g50', text: 'Album: 41 animals', chk: s => s.album.length >= 41, prog: s => [s.album.length, 41], /* c147: today's set; the full album is g30b */ r: { coins: 300000, gems: 20 } },
    { id: 'g30b', lvl: 33, after: 'g30', text: 'Album: ' + Z.SPECIES.length + ' animals' /* c149 Slop #2: same wording as the steps before */, chk: s => s.album.length >= Z.SPECIES.length, prog: s => [s.album.length, Z.SPECIES.length], r: { coins: 3000000, gems: 40 } }, /* c147: with the four late animals */
    // c238 (c236 Loop #2): 10 to 25 stars and 2 to 6 rares were days apart, so days 2 to 4 had visits that finished nothing; the same pay in steps
    { id: 'g31p', after: 'g27', text: 'Reach 15 habitat stars', chk: s => Z.totalStars(s) >= 15, prog: s => [Z.totalStars(s), 15], r: { coins: 30000, gems: 3 } },
    { id: 'g31q', after: 'g31p', text: 'Reach 20 habitat stars', chk: s => Z.totalStars(s) >= 20, prog: s => [Z.totalStars(s), 20], r: { coins: 50000, gems: 3 } },
    { id: 'g31', after: 'g31q', text: 'Reach 25 habitat stars', chk: s => Z.totalStars(s) >= 25, prog: s => [Z.totalStars(s), 25], r: { coins: 120000, gems: 4 } },
    { id: 'g46a', lvl: 18, after: 'g16', text: 'Own 32 plots', chk: s => s.chunks.length >= 32, prog: s => [s.chunks.length, 32], r: { coins: 50000, gems: 4 } },
    { id: 'g46b', lvl: 18, after: 'g46a', text: 'Own 36 plots', chk: s => s.chunks.length >= 36, prog: s => [s.chunks.length, 36], r: { coins: 60000, gems: 5 } },
    { id: 'g31a', after: 'g31', text: 'Reach 32 habitat stars', chk: s => Z.totalStars(s) >= 32, prog: s => [Z.totalStars(s), 32], r: { coins: 60000, gems: 5 } },
    { id: 'g34', lvl: 18, text: 'Give the Killer Whale 3 stars' /* c207 (c203 Slop #1): read 'Orca tank to 0/3 stars' */, chk: s => s.habs.some(h => h.sp === 'orca' && h.stars >= 3), prog: s => [Math.min(3, (s.habs.find(h => h.sp === 'orca') || {}).stars || 0), 3], r: { coins: 150000, gems: 5 } },
    { id: 'g36p', after: 'g35', text: 'Find 4 rare colours', chk: s => (s.rares || []).length >= 4, prog: s => [(s.rares || []).length, 4], r: { coins: 50000, gems: 4 } },
    { id: 'g36', after: 'g36p', text: 'Find 6 rare colours', chk: s => (s.rares || []).length >= 6, prog: s => [(s.rares || []).length, 6], r: { coins: 100000, gems: 6 } },
    { id: 'g43', after: 'g36', text: 'Find 8 rare colours', chk: s => (s.rares || []).length >= 8, prog: s => [(s.rares || []).length, 8], r: { coins: 300000, gems: 12 } },
    { id: 'g51', after: 'g43', text: 'Find 12 rare colours', chk: s => (s.rares || []).length >= 12, prog: s => [(s.rares || []).length, 12], r: { coins: 300000, gems: 14 } },
    { id: 'g51a', after: 'g51', text: 'Find 15 rare colours', chk: s => (s.rares || []).length >= 15, prog: s => [(s.rares || []).length, 15], r: { coins: 150000, gems: 8 } },
    { id: 'g52', after: 'g51a', text: 'Find 18 rare colours', chk: s => (s.rares || []).length >= 18, prog: s => [(s.rares || []).length, 18], r: { coins: 300000, gems: 18 } },
    { id: 'g52a', after: 'g52', text: 'Find 21 rare colours', chk: s => (s.rares || []).length >= 21, prog: s => [(s.rares || []).length, 21], r: { coins: 200000, gems: 10 } },
    { id: 'g53', after: 'g52a', text: 'Find 25 rare colours', chk: s => (s.rares || []).length >= 25, prog: s => [(s.rares || []).length, 25], r: { coins: 400000, gems: 24 } },
    { id: 'g53a', after: 'g53', text: 'Find 30 rare colours', chk: s => (s.rares || []).length >= 30, prog: s => [(s.rares || []).length, 30], r: { coins: 250000, gems: 14 } }, // c64 Loop #3
    { id: 'g44', after: 'g53a', lvl: Math.max(...Object.keys(Z.RARE).map(k => Z.SP[k].lvl)) /* c220 (c218 Econ #1): not before the last animal with a rare colour is unlocked (it sat unfinishable for 9 days) */, text: 'Find ' + Object.keys(Z.RARE).length + ' rare colours' /* c149 Slop #2 */, chk: s => (s.rares || []).length >= Object.keys(Z.RARE).length, prog: s => [(s.rares || []).length, Object.keys(Z.RARE).length], r: { coins: 600000, gems: 40 } }, /* c40 Loop #3: the rare chain never pays less for a harder step */
    { id: 'g45f1', after: 'g53a' /* c139: straight after every rare colour. c347 (council c344 Economy #1): that was day 59 once a day, the first golden family comes on day 15; now after 30 colours, and until the last colour is found a step is shown only when one family is missing */, text: 'Make a family all rare colours', chk: s => (s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s) >= 1, prog: s => [(s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s), 1], r: { coins: 1000000, gems: 10 } }, /* c134 Advocate #1: a short chain of whole rare families (each shows ✨ on its pill), not 24 identical counter cards */
    { id: 'g45f3', after: 'g45f1', text: 'Make 3 families all rare colours', chk: s => (s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s) >= 3, prog: s => [(s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s), 3], r: { coins: 1500000, gems: 15 } },
    { id: 'g45f6', after: 'g45f3', text: 'Make 6 families all rare colours', chk: s => (s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s) >= 6, prog: s => [(s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s), 6], r: { coins: 2000000, gems: 20 } },
    { id: 'g45f12', after: 'g45f6', text: 'Make 12 families all rare colours', chk: s => (s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s) >= 12, prog: s => [(s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length)(s), 12], r: { coins: 3000000, gems: 25 } },
    { id: 'g39', lvl: 20, text: 'First wild project' /* c312: the one goal of 696 that took two lines */, chk: s => (s.stats.fund || 0) >= 1, prog: s => [Math.min(s.coins, Z.fundCost('small')), Z.fundCost('small')], /* c55 Loop #2: a saving bar keeps it in view */ r: { coins: 50000, gems: 3 } },
    { id: 'g40', lvl: 20, after: 'g39', text: 'Fund 3 wild projects', when: s => s.stats.fundDay !== Z.zooDay() /* c310 (council c308 Advocate #1): six Fund cards in a row emptied the purse on the first evening; the next one comes on another day */, chk: s => (s.stats.fund || 0) >= 3, prog: s => [s.stats.fund || 0, 3], r: { coins: 100000, gems: 5 } },
    { id: 'g46', lvl: 18, after: 'g46b', text: 'Own 40 plots', chk: s => s.chunks.length >= 40, prog: s => [s.chunks.length, 40], r: { coins: 400000, gems: 10 } },
    { id: 'g48', lvl: 18, after: 'g31a', text: 'Reach 40 habitat stars', chk: s => s.habs.reduce((a, h) => a + (h.stars || 0), 0) >= 40, prog: s => [s.habs.reduce((a, h) => a + (h.stars || 0), 0), 40], r: { coins: 300000, gems: 8 } },
    { id: 'g48a', after: 'g48', text: 'Reach 60 habitat stars', chk: s => Z.totalStars(s) >= 60, prog: s => [Z.totalStars(s), 60], r: { coins: 150000, gems: 6 } }, // c64 Loop #1: stars are the late check-in, so they keep counting
    { id: 'g48b', after: 'g48a', text: 'Reach 80 habitat stars', chk: s => Z.totalStars(s) >= 80, prog: s => [Z.totalStars(s), 80], r: { coins: 200000, gems: 8 } },
    { id: 'g48c', after: 'g48b', text: 'Reach 110 habitat stars', chk: s => Z.totalStars(s) >= 110, prog: s => [Z.totalStars(s), 110], r: { coins: 300000, gems: 12 } },
    { id: 'g48d', after: 'g48c', text: 'Reach 140 habitat stars', chk: s => Z.totalStars(s) >= 140, prog: s => [Z.totalStars(s), 140], r: { coins: 100000, gems: 12 } }, // c67 Econ #1: week-3 star chain
    { id: 'g48e', after: 'g48d', text: 'Reach 170 habitat stars', chk: s => Z.totalStars(s) >= 170, prog: s => [Z.totalStars(s), 170], r: { coins: 100000, gems: 15 } },
    { id: 'g48f', after: 'g48e', /* c103 Advocate #2: filler steps cut */ text: 'Reach 200 habitat stars', chk: s => Z.totalStars(s) >= 200, prog: s => [Z.totalStars(s), 200], r: { coins: 100000, gems: 18 } },
    { id: 'g48g', after: 'g48f', text: 'Reach 220 habitat stars', chk: s => Z.totalStars(s) >= 220, prog: s => [Z.totalStars(s), 220], r: { coins: 100000, gems: 24 } },
    { id: 'g32', lvl: 22, text: 'Give the Blue Whale 3 stars', chk: s => s.habs.some(h => h.sp === 'whale' && h.stars >= 3), prog: s => [Math.min(3, (s.habs.find(h => h.sp === 'whale') || {}).stars || 0), 3], r: { coins: 500000, gems: 20 } },
    { id: 'g41', lvl: 20, after: 'g40', text: 'Fund 10 wild projects', when: s => s.stats.fundDay !== Z.zooDay(), chk: s => (s.stats.fund || 0) >= 10, prog: s => [s.stats.fund || 0, 10], r: { coins: 390000, gems: 18 } /* c310: with what 'Fund 6' and 'Fund 8' paid */ },
    { id: 'g47', lvl: 20, after: 'g41', text: 'Fund 20 wild projects', when: s => s.stats.fundDay !== Z.zooDay(), chk: s => (s.stats.fund || 0) >= 20, prog: s => [s.stats.fund || 0, 20], r: { coins: 400000, gems: 10 } }, // c225 (c224 Loop #2): the late zoo keeps a counted goal to come back for
    { id: 'gw1', lvl: 38, after: 'g47', text: 'Fund 125 wild projects', chk: s => Z.fundPts(s) >= 125, prog: s => [Z.fundPts(s), 125], r: { gems: 10 } },
    { id: 'gw2', lvl: 38, after: 'gw1', text: 'Fund 175 wild projects', chk: s => Z.fundPts(s) >= 175, prog: s => [Z.fundPts(s), 175], r: { gems: 10 } },
    { id: 'gw3', lvl: 38, after: 'gw2', text: 'Fund 235 wild projects', chk: s => Z.fundPts(s) >= 235, prog: s => [Z.fundPts(s), 235], r: { gems: 10 } },
    { id: 'gw4', lvl: 38, after: 'gw3', text: 'Fund 310 wild projects', chk: s => Z.fundPts(s) >= 310, prog: s => [Z.fundPts(s), 310], r: { gems: 10 } },
    { id: 'gw5', lvl: 38, after: 'gw4', text: 'Fund 400 wild projects', chk: s => Z.fundPts(s) >= 400, prog: s => [Z.fundPts(s), 400], r: { gems: 10 } },
    { id: 'gw6', lvl: 38, after: 'gw5', text: 'Fund 500 wild projects', chk: s => Z.fundPts(s) >= 500, prog: s => [Z.fundPts(s), 500], r: { gems: 10 } },
    { id: 'gw7', lvl: 38, after: 'gw6', text: 'Fund 620 wild projects', chk: s => Z.fundPts(s) >= 620, prog: s => [Z.fundPts(s), 620], r: { gems: 10 } },
    { id: 'gw8', lvl: 38, after: 'gw7', text: 'Fund 760 wild projects', chk: s => Z.fundPts(s) >= 760, prog: s => [Z.fundPts(s), 760], r: { gems: 10 } },
    ...['rhino', 'polarbear', 'hippo', 'brownbear', 'orangutan', 'okapi', 'walrus', 'snowleopard', 'orca', 'shark', 'whale', 'pizzly', 'geep', 'sealion', 'beluga', 'bison', 'redpanda'].map(sp => { const p = Z.SPECIES.find(q => q.id === sp); return { id: 'f_' + sp, lvl: p.lvl, text: p.name + ' family 4', /* c134 Slop #2: reads 'to 2/4' on the card */ chk: s => ((s.habs.find(h => h.sp === sp) || {}).n || 0) >= 4, prog: s => [(s.habs.find(h => h.sp === sp) || {}).n || 0, 4], r: { coins: Math.round(p.cost * .5), gems: 3 } }; }), // c55 Loop #1: each late species brings a short family goal that leads into the Nursery
    { id: 'g54a', lvl: 19, text: 'Give a habitat 6 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 6), prog: s => [Math.min(6, Math.max(0, ...s.habs.map(h => h.stars || 0))), 6], r: { coins: 120000, gems: 6 } }, // c67 Loop #2: a step to ★7
    { id: 'g54', lvl: 21, after: 'g54a', text: 'Give a habitat 7 stars', chk: s => s.habs.some(h => (h.stars || 0) >= 7), prog: s => [Math.min(7, Math.max(0, ...s.habs.map(h => h.stars || 0))), 7], r: { coins: 200000, gems: 12 } }, // c52 Econ #1: the late star tiers get goals
    ...[['g55', 1, 300000, 16], ['g56', 3, 400000, 24], ['g57', 8, 500000, 30], ['g57s11', 16, 500000, 30], ['g57s12', 27, 500000, 30]].map(([id, n, c, g], i, A) => ({ id, lvl: 25, after: i ? A[i - 1][0] : 'g54', when: s => lastF(s) >= n, text: n + (n > 1 ? ' pens' : ' pen') + ' at ★12', chk: s => lastF(s) >= n, prog: s => [Math.min(n, lastF(s)), n], r: { coins: c, gems: g } })),
  ];
  { /* c149 (c148 28-day run: fixed goals ran out at day 23): goal chains for week 4 — habitat stars past 220 and the ★11–★13 tiers */
    { let prev = 'g48g'; for (let k = 1; k <= 6; k++) { /* c149 Econ #1: to 460; one pen per kind caps the zoo near 487 stars at L40 */ const n = 220 + 40 * k, id = 'g48s' + n; Z.GOALS.push({ id, after: prev, lvl: n >= 460 ? 40 : n >= 420 ? 37 : undefined /* c149 QA #1: the cap is 449 at L37, 487 at L40 */, text: 'Reach ' + n + ' habitat stars', chk: s => Z.totalStars(s) >= n, prog: s => [Z.totalStars(s), n], r: { coins: 100000, gems: Math.min(30, 12 + 3 * k) } }); prev = id; } Z.GOALS.push({ id: 'g48top', lvl: 50, after: prev, text: 'Every habitat at its top star', chk: s => s.habs.length >= 20 && s.habs.every(h => (h.stars || 0) >= Z.maxStars(h)), prog: s => [s.habs.filter(h => (h.stars || 0) >= Z.maxStars(h)).length, s.habs.length], r: { coins: 100000, gems: 40 } }); /* c149 Econ #1: the chain ends at a finish the player can reach */ } /* stars only: a parallel wild-project chain cut jobs 314 → 214 in 28 days, and in one chain its steps were already met (free 400k each) */
    let prev = 'g57s12'; for (const [st, L] of [[13, 38 /* c342: with its places; from c149 to c339 the card stood for two levels before anybody could do it */]]) { const id = 'g57s' + st; Z.GOALS.push({ id, lvl: L, after: prev, text: 'Give a habitat ' + st + ' stars', chk: s => s.habs.some(h => (h.stars || 0) >= st), r: { coins: 500000, gems: 30 } }); prev = id; }
  }
  // c342 (council c338 Loop #3c): pairs of open pens, on both islands; the card comes with the first pair
  Z.PAIRS = [[2, 10], [4, 20], [8, 30]]; Z.pairGoals = (id, lvl) => Z.PAIRS.map(([n, g], i) => { const N = s => Z.openPairs ? Z.openPairs(s) : 0, o = { id: id + n, lvl, when: s => N(s) >= (i ? Z.PAIRS[i - 1][0] : 1), text: 'Open pens side by side', chk: s => N(s) >= n, prog: s => [Math.min(n, N(s)), n], r: { gems: g } }; if (i) o.after = id + Z.PAIRS[i - 1][0]; return o; }); Z.GOALS.push(...Z.pairGoals('g_pair', 38));
  { let p = 'gw8'; for (let k = 1; k <= 60; k++) { const id = 'gx' + (430 + 90 * k) /* the name old saves know */, n = 760 + 170 * k; Z.GOALS.push({ id, lvl: 38 /* c270 (c269 Loop #1): the list was empty at 38 and 39 */, after: p, text: 'Fund ' + n + ' wild projects', chk: s => Z.fundPts(s) >= n, prog: s => [Z.fundPts(s), n], r: { gems: 10 } }); p = id; } } // c228 (c227 Loop #3): the list ended on day 41 at six visits a day
  // c330 (council c326 Slop #3): the Menu said 377/760 projects, the card 377/400, the sheet Reed Pond 53/56: three counts for one thing. While there is a plot to fund, card and Menu count finished plots, as on Amber Island; the old points still do as well, nobody loses a step
  { let k = 0, C = {}; const by = s => { if (!s || !s.stats || !Z.wildNext) return false; const n = Object.keys(Object(s.stats.wl)).length, t = (s.stats.fund || 0) + '|' + (s.stats.wildPlaced || 0) + '|' + s.chunks.length; /* a costly question, asked for every card */ if (C.s !== s || C.v !== Z.ver || C.n !== n || C.t !== t) C = { s, v: Z.ver, n, t, r: !!Z.wildNext(s) }; return C.r; }; const P0 = s => Object.keys(Object(s.stats.wl)).length, ST = [], B = s => { const b = s && s.stats && s.stats.fundBase; return b && Number.isFinite(b.p) && Number.isFinite(b.n) && !by(s) ? b : null; };
    // c349 (council c347 Loop #3): with the last plot done the card fell back to the count of all points, 2406/2970, and stood there for 23 visits. From that moment on a step is 170 points; what was given before stays given
    Z.fundBase = B; Z.fundHave = (s, n) => { const b = B(s); return b ? Math.max(0, Math.min(170, Z.fundPts(s) - b.p - 170 * (n - b.n - 1))) : 0; }; Z.fundStart = (s = Z.S) => { const st = s && s.stats; if (!st || !P0(s)) return; if (by(s) || !Z.wildFull(s)) { if (st.fundBase != null) st.fundBase = undefined; return; } if (!B(s)) { let n = 0; if (!s.isle) while (n < ST.length && s.goals.includes(ST[n])) n++; st.fundBase = { p: Z.fundPts(s), n }; } };
    for (const g of Z.GOALS) { const m = /^g[wx]\d/.test(g.id) && g.text.match(/^Fund (\d+) wild projects$/); if (!m) continue; ST.push(g.id); const pts = +m[1], n = ++k, plots = s => Object.keys(Object(s.stats.wl)).length, old = g.text; Object.defineProperty(g, 'text', { enumerable: true, configurable: true, get: () => by(Z.S) ? 'Fund ' + n + ' wild plot' + (n > 1 ? 's' : '') : B(Z.S) ? 'Fund 170 wild projects' : old }); g.chk = s => Z.fundPts(s) >= pts || plots(s) >= n || Z.fundHave(s, n) >= 170; g.prog = s => by(s) ? [Math.min(n, plots(s)), n] : B(s) ? [Z.fundHave(s, n), 170] : [Z.fundPts(s), pts]; } }
  // c227 (c224 Loop #3): for players who come once or twice a day, a crossbreed goal names the step that is missing ('Build a Tiger habitat'); for everyone it moved a seed to L26 on day 14
  const buildText = k => 'Build a' + (/^[AEIOU]/.test(Z.SP[k].name) ? 'n ' : ' ') + Z.SP[k].name + (Z.SP[k].zone === 'ocean' ? ' tank' : ' habitat'), own0 = Z.GOALS.map(q => [q.id, q.text]); // the plain texts: two cards never ask for the same animal
  for (const [gid, hy] of [['g14', 'zonkey'], ['g20', 'liger'], ['g29', 'wholphin'], ['g29p', 'pizzly'], ['g29g', 'geep']]) { const g = Z.GOALS.find(q => q.id === gid), t0 = g.text, miss = () => { const s = Z.S, h = s && Z.slow && s.stats && (s.stats.last3 || []).length >= 3 /* not in the first three days: nobody's rhythm is known yet */ && Z.slow(s) && Z.HYBRIDS.find(x => x.r === hy); return h && Z.count(s, hy) < 1 && [h.a, h.b].find(k => !Z.count(s, k) && Z.SP[k].lvl <= s.lvl && !own0.some(([id, tx]) => tx === buildText(k) && !s.goals.includes(id))); };
    Object.defineProperty(g, 'text', { get: () => { const k = miss(); return k ? buildText(k) : t0; }, enumerable: true }); Object.defineProperty(g, 'step', { get: () => { const k = miss(); return k ? Z.SP[hy].name + ': build a' + (/^[AEIOU]/.test(Z.SP[k].name) ? 'n ' : ' ') + Z.SP[k].name : undefined; }, enumerable: true }); Object.defineProperty(g, 'prog', { get: () => { const k = miss(); return k ? s => [Math.min(s.coins, Z.habCost(k)), Z.habCost(k)] : undefined; }, enumerable: true }); }
  Z.spInText = (t, f) => { t = String(t).toLowerCase(); return Z.SPECIES.filter(p => (!f || f(p)) && (t.includes(p.name.toLowerCase()) || t.includes(p.name.toLowerCase().replace(/y$/, 'ies')))).sort((a, b) => b.name.length - a.name.length)[0]; }; /* c149 QA #2: longest match, so 'Sea Lion ★6' is the sea lion, not the lion */
  { /* c149 Loop #3: the rare-family goals were already met when they opened (g44, g45f1, g45f3, g45f6 in one tick, 4.5M at once); they now count families made all rare after the chain opens */
    const rfam = s => s.habs.filter(h => (h.n || 0) >= 4 && (h.rare || 0) >= h.n).length, rfNew = s => rfam(s) - (Number.isFinite(s.stats.rfBase) ? s.stats.rfBase : (s.stats.rfBase = rfam(s)));
    /* c318 (council c317 Econ #1): the last step was the start + 8, a zoo that opened the chain with 38 families read 'All-rare families 48' for weeks, there are 45. Now the four steps share what is left, the last one is always all of them */ const ALLF = Object.keys(Z.RARE).length, STEPS = [.12, .3, .6, 1]; for (const [id, k] of [['g45f1', 0], ['g45f3', 1], ['g45f6', 2], ['g45f12', 3]]) { const g = Z.GOALS.find(q => q.id === id); if (!g) continue; const goal = s => { const b = Math.min(ALLF, Number.isFinite(s.stats.rfBase) ? s.stats.rfBase : rfam(s)), left = ALLF - b; let v = 0; for (let i = 0; i <= k; i++) v = Math.min(left, Math.max(v + 1, Math.ceil(left * STEPS[i]))); return b + v; }; /* c264 (c263 Slop #1, Loop #1): it only reads; the text of every goal is read from level 18 on, that set the start to 0, and four goals paid at once */ /* c261 (c260 Slop #1): the card counted from a hidden start, 6/8 beside 15/20 and 15/45 */ Object.defineProperty(g, 'text', { get: () => 'All-rare families ' + (Z.S && Z.S.habs ? goal(Z.S) : k), enumerable: true }); g.chk = s => (rfNew(s), rfam(s) >= goal(s)); g.prog = s => [rfam(s), goal(s)]; g.when = s => { rfNew(s); return goal(s) - rfam(s) <= 1; /* c348: always; with the last colour it stood there for weeks */ }; }
  }
  /* c145 (c143 FTUE #2): a 'Build a X habitat/tank' card shows have/price while the animal is not owned */
  // c310 (council c308 Advocate #1): the Orangutan opened with the wild projects and stood on no card. From level 19 on an animal without a goal of its own gets a card the moment the purse can pay for it
  for (const p of Z.SPECIES) if (p.lvl >= 19 && !p.hybrid && !Z.GOALS.some(g => new RegExp('^Build an? ' + p.name + ' (habitat|tank)$').test(g.text))) Z.GOALS.push({ id: 'n_' + p.id, lvl: p.lvl, text: 'Build a' + (/^[AEIOU]/.test(p.name) ? 'n ' : ' ') + p.name + (p.zone === 'land' ? ' habitat' : ' tank'), when: s => !Z.count(s, p.id) && s.coins >= Z.habCost(p.id), chk: s => Z.count(s, p.id) >= 1, r: { coins: 20000 } });
  for (const g of Z.GOALS) { const m = !g.prog && g.text.match(/^Build an? (.+) (habitat|tank)$/), sp = m && Z.SPECIES.find(p => p.name === m[1]); if (sp) g.prog = s => Z.count(s, sp.id) ? [1, 1] : [Math.min(s.coins, Z.habCost(sp.id)), Z.habCost(sp.id)]; }
  { const g = Z.GOALS.find(q => q.id === 'g10'), c = () => Z.BD.nursery.cost; g.prog = s => s.builds.some(b => b.t === 'nursery') ? [1, 1] : [Math.min(s.coins, c()), c()]; } /* c264 (c263 FTUE #2): the one build card without a price; it held the phone's card for two minutes */
  /* c134 QA #2: any goal without a level waits for the highest unlock level of the animals its text names (a crossbreed counts as its parents), so no goal shows before its animal */
  for (const g of Z.GOALS) if (!g.lvl) { const t = g.text.toLowerCase(), named = Z.SPECIES.filter(p => t.includes(p.name.toLowerCase())); let L = 0; for (const p of named) { const hy = p.hybrid && Z.HYBRIDS.find(x => x.r === p.id); L = Math.max(L, p.lvl || 0, ...(hy ? [Z.SP[hy.a].lvl, Z.SP[hy.b].lvl] : [])); } if (L > 1) g.lvl = L; }
})(window.Z);
