/* Wildtide Zoo — guests from home (c286, council c284 Advocate #1): the land animals of the player's first zoo come over to the waterhole of Amber Island.
   One new guest a day, the lowest level first, in the coat it wears at home. It stands there with an animal of the island; once both are greeted the two play a scene that suits the guest.
   Who came and with whom is kept in s.stats.far = { guest: partner }, so a scene can be seen again from the Menu. The scenes are key frames like those in tales.js, but they fit themselves to the size of the two. Loaded after tales.js. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, obj = q => q && typeof q === 'object' && !Array.isArray(q) ? q : {};
  const SMALL = ['meerkat', 'fennec', 'lemur'], LOW = ['meerkat', 'fennec', 'warthog', 'lemur', 'aardvark', 'hyena'], RUN = ['ostrich', 'gazelle', 'hyena', 'warthog', 'serval', 'caracal', 'wildebeest', 'leopard'],
    ANY = ['ostrich', 'lemur', 'meerkat', 'fennec', 'gazelle', 'warthog', 'hyena', 'serval', 'secretarybird', 'aardvark', 'caracal', 'caraval', 'leopard', 'wildebeest'];
  // what each guest does, and with whom
  const WHO = { bunny: ['jump', LOW], duck: ['swim', ANY], donkey: ['race', RUN], goat: ['mount', ['warthog', 'wildebeest']], sheep: ['copy', ANY], penguin: ['swim', ANY], fox: ['joke', ['hyena']], kangaroo: ['jump', LOW], deer: ['race', RUN], monkey: ['copy', ANY], zebra: ['race', RUN], zonkey: ['carry', SMALL], panda: ['nap', SMALL], gorilla: ['copy', ANY], wolf: ['race', RUN], tiger: ['dive', ANY], lion: ['nap', SMALL], chimp: ['joke', ['hyena']], liger: ['jump', LOW], giraffe: ['carry', SMALL], cheetah: ['race', RUN], camel: ['carry', SMALL], elephant: ['spray', ANY], rhino: ['carry', SMALL], polarbear: ['dive', ANY], hippo: ['dive', ANY], brownbear: ['nap', SMALL], orangutan: ['copy', ANY], okapi: ['race', RUN], snowleopard: ['jump', LOW], pizzly: ['dive', ANY], geep: ['copy', ANY], bison: ['carry', SMALL], redpanda: ['mount', ['wildebeest', 'warthog']] };
  // c292 (c290 Loop #2): with the 34th guest (day 34 to 57) the one new scene a day ended for good. Now each comes a second time, with somebody else and for something else: only kinds that need no back to sit on
  const AGAIN = { bunny: 'copy', duck: 'race', donkey: 'copy', goat: 'jump', sheep: 'jump', penguin: 'copy', fox: 'race', kangaroo: 'race', deer: 'jump', monkey: 'swim', zebra: 'copy', zonkey: 'race', panda: 'swim', gorilla: 'dive', wolf: 'copy', tiger: 'jump', lion: 'copy', chimp: 'copy', liger: 'dive', giraffe: 'copy', cheetah: 'jump', camel: 'race', elephant: 'dive', rhino: 'dive', polarbear: 'copy', hippo: 'race', brownbear: 'dive', orangutan: 'swim', okapi: 'copy', snowleopard: 'swim', pizzly: 'race', geep: 'race', bison: 'copy', redpanda: 'jump' }, KIND = { jump: LOW, race: RUN, swim: ANY, dive: ANY, copy: ANY };
  const kindOf = (sp, two) => two ? AGAIN[sp] : WHO[sp][0], mates = (sp, two) => two ? KIND[AGAIN[sp]] : WHO[sp][1];
  const RIGHT = { carry: 1, nap: 1 }; // the guest stands on the right there, everywhere else on the left
  // how high the back is, in body units: standing, and lying down (measured on the pictures; a rider sits a little lower)
  const BACK = { zonkey: 1.14, giraffe: 1.44, camel: 1.8, rhino: 1.07, bison: 1.32, warthog: 1.15, wildebeest: 1.12 }, LYING = { panda: 1.02, lion: .78, brownbear: .95 };
  const n = null, PI = Math.PI;
  // a and b: { u: half a body in tiles, X: its own place at the rim }
  const spots = (a, b) => { const w = 1.42 * (a.u + b.u), m = Math.max(-.25, Math.min(.25, (b.u - a.u) * -.3)), c = v => Math.max(-1.12, Math.min(1.12, v)); return [c(m - w / 2), c(m + w / 2)]; };
  const S = {
    jump: () => ({ A: [[0, n, n, { f: 'head' }], [.7, n, n, { m: 'hop', h: 2 }], [1.55, .25, .95, { d: 1 }], [2.6, .25, .95, { f: 'act', d: 1 }], [3.4, .25, .95, { m: 'hop', h: 2 }], [4.2, n, n, { d: 1 }], [4.6, n, n]],
      B: [[0, n, n, { d: -1 }], [1.5, n, n, { d: -1, r: 0 }], [1.7, n, n, { d: -1, r: 1.5 }], [2.5, n, n, { d: -1, r: 1.5 }], [2.75, n, n, { d: -1, r: 0, f: 'act' }], [4.2, n, n, { d: -1 }], [4.6, n, n]],
      fx: [[.7, 'say', 'a'], [.75, 'dust', 'a'], [1.55, 'dust', 'a'], [1.7, 'dizzy', 'b'], [2.8, 'say', 'b'], [3.0, 'heart', 'b'], [4.2, 'dust', 'a']] }),
    // in, across and back; the other one looks on from the rim
    swim: () => ({ A: [[0, n, n, { f: 'act' }], [.8, n, n, { m: 'hop', h: .9 }], [1.25, -.75, .05, { sk: .3, d: 1 }], [2.55, .7, .05, { sk: .3, f: 'act', d: 1 }], [3.35, .7, .05, { sk: .3, d: -1 }], [4.5, -.75, .05, { sk: .3, m: 'hop', h: .9, d: -1 }], [4.95, n, n, { d: 1 }], [5.3, n, n]],
      B: [[0, n, n, { d: -1 }], [1.35, n, n, { m: 'hop', h: .4, n: 2, d: -1 }], [2.0, n, n, { d: -1 }], [2.8, n, n, { f: 'act', d: -1 }], [4.4, n, n, { d: -1 }], [5.3, n, n]],
      fx: [[.1, 'say', 'a'], [1.25, 'splash', -.75, .05], [2.6, 'say', 'a'], [2.75, 'heart', 'a'], [2.9, 'say', 'b'], [3.0, 'heart', 'b'], [4.95, 'splash', -.8, .1]] }),
    race: () => ({ A: [[0, n, n, { f: 'head' }], [.6, n, n, { m: 'lap', from: 1, to: -1 }], [3.0, n, n, { m: 'hop', h: .45, n: 2 }], [3.8, n, n, { f: 'act' }], [5.0, n, n]],
      B: [[0, n, n], [.35, n, n, { m: 'hop', h: .4 }], [.65, n, n, { m: 'lap', from: 0, to: -2 }], [3.35, n, n, { f: 'head' }], [5.0, n, n]],
      fx: [[.4, 'say', 'b'], [.8, 'dust', 'a'], [1.1, 'dust', 'b'], [1.5, 'dust', 'a'], [1.9, 'dust', 'b'], [2.4, 'dust', 'a'], [3.0, 'say', 'a'], [3.0, 'star', 'a'], [3.5, 'sweat', 'b']] }),
    // a on the back of b: across before the pond and down again
    ride: (a, b, on) => { const w = b.u > .8 ? .8 : 1, off = Math.max(-1.05, w - 1.25 * b.u - a.u * .6); return { A: [[0, n, n, { f: 'act' }], [1.15, n, n, { m: 'hop', h: .9 }], [1.6, 0, 0, { on }], [2.1, 0, 0, { on, f: 'act' }], [3.4, 0, 0, { on, m: 'hop', h: .8 }], [3.85, off, .97, { m: 'run' }], [4.6, n, n]],
      B: [[0, n, n], [.2, n, n, { m: 'run' }], [1.1, -w, .95, { d: -1 }], [1.75, -w, .95, { m: 'run' }], [3.2, w, .95, { d: 1 }], [3.9, w, .95, { m: 'run' }], [4.4, n, n]],
      fx: [[.2, 'say', 'b'], [1.6, 'say', 'a'], [2.0, 'dust', 'b'], [2.35, 'dust', 'b'], [2.7, 'dust', 'b'], [3.05, 'dust', 'b'], [2.5, 'heart', 'a']] }; },
    copy: (a, b) => { const [p, q] = spots(a, b), y = .95, z = .97; return { A: [[0, n, n, { m: 'run' }], [.7, p, y, { d: 1 }], [.8, p, y, { m: 'hop', h: .4, d: 1 }], [1.15, p, y, { d: 1 }], [1.7, p, y, { m: 'hop', h: .4, n: 2, d: 1 }], [2.3, p, y, { d: 1 }], [3.1, p, y, { f: 'act', d: 1 }], [4.5, p, y, { m: 'run' }], [5.1, n, n]],
      B: [[0, n, n, { m: 'run' }], [.7, q, z, { d: -1 }], [1.25, q, z, { m: 'hop', h: .45, d: -1 }], [1.6, q, z, { d: -1 }], [2.35, q, z, { m: 'hop', h: .45, n: 2, d: -1 }], [2.95, q, z, { d: -1 }], [3.35, q, z, { f: 'act', d: -1 }], [4.5, q, z, { m: 'run' }], [5.1, n, n]],
      fx: [[.8, 'note', 'a'], [1.25, 'note', 'b'], [1.7, 'note', 'a'], [2.35, 'note', 'b'], [2.6, 'note', 'b'], [1.7, 'say', 'a'], [2.35, 'say', 'b'], [3.7, 'heart', 'a'], [3.8, 'heart', 'b']] }; },
    joke: () => ({ A: [[0, n, n, { m: 'run' }], [.6, -.7, .95, { f: 'act', d: 1 }], [1.7, -.7, .95, { d: 1 }], [2.5, -.7, .95, { m: 'hop', h: .4, d: 1 }], [2.9, -.7, .95, { d: 1 }], [3.7, -.7, .95, { m: 'run' }], [4.4, n, n]],
      B: [[0, n, n, { m: 'run' }], [.6, .75, .97, { d: -1 }], [1.35, .75, .97, { f: 'act', d: -1 }], [2.0, .75, .97, { f: 6, d: -1, r: 0 }], [2.35, .85, .97, { f: 6, d: -1, r: 2.85 }], [2.6, .85, .97, { f: 5, d: -1, r: 3.4 }], [2.85, .85, .97, { f: 6, d: -1, r: 2.85 }], [3.1, .85, .97, { f: 5, d: -1, r: 3.35 }], [3.25, .85, .97, { f: 6, d: -1, r: 3.0 }], [3.55, .75, .97, { d: -1, r: 2 * PI }], [3.6, .75, .97, { m: 'run' }], [4.3, n, n]],
      fx: [[.7, 'say', 'a'], [1.4, 'say', 'b'], [1.45, 'ha', 'b'], [1.8, 'ha', 'b'], [2.4, 'ha', 'b'], [2.5, 'say', 'b'], [2.85, 'ha', 'b'], [3.2, 'heart', 'a']] }),
    // a heavy one jumps in, the other one gets wet
    dive: a => ({ A: [[0, n, n, { m: 'run', d: 1 }], [.6, a.X - .3, .05, { d: 1 }], [.95, a.X - .3, .05, { m: 'run' }], [1.3, a.X + .15, .02, { m: 'hop', h: 1.15 }], [1.8, -.25, .05, { sk: .42, d: 1 }], [2.3, -.25, .05, { sk: .42, f: 'act', d: 1 }], [3.7, -.25, .05, { m: 'hop', h: .9, d: 1, sk: .42 }], [4.25, n, n, { d: 1 }], [4.9, n, n]],
      B: [[0, n, n, { d: -1 }], [1.85, n, n, { m: 'hop', h: .9, d: -1 }], [2.35, n, n, { d: -1 }], [3.0, n, n, { f: 'act', d: -1 }], [4.6, n, n, { d: -1 }], [4.9, n, n]],
      fx: [[.9, 'say', 'a'], [1.0, 'dust', 'a'], [1.8, 'splash', -.25, .05], [1.85, 'splash', .3, .1], [1.9, 'bang', 'b'], [2.4, 'sweat', 'b'], [2.6, 'say', 'a'], [3.1, 'say', 'b'], [3.3, 'heart', 'b'], [3.75, 'splash', -.25, .05]] }),
    // the trunk: a long drink, and a shower for the other one
    spray: () => ({ A: [[0, n, n, { f: 'head' }], [1.3, n, n, { d: 1 }], [1.5, n, n, { f: 'act', d: 1 }], [3.4, n, n, { d: 1 }], [4.6, n, n]],
      B: [[0, n, n, { d: -1 }], [2.1, n, n, { m: 'hop', h: .4, n: 3, d: -1 }], [3.2, n, n, { d: -1 }], [3.4, n, n, { f: 'act', d: -1 }], [4.6, n, n, { d: -1 }]],
      fx: [[1.55, 'say', 'a'], [1.65, 'jet', 'a', 'b'], [2.15, 'bang', 'b'], [3.3, 'sweat', 'b'], [3.4, 'say', 'b'], [3.5, 'heart', 'b'], [3.7, 'heart', 'a']] }),
    nap: (a, b, on) => { const q = Math.max(.2, .75 - b.u * .5), l = Math.max(-1.1, q - 1.2 * b.u - a.u * .5); return { A: [[0, n, n, { d: 1 }], [1.9, n, n, { m: 'run' }], [2.6, l, .95, { d: 1 }], [2.8, l, .95, { m: 'hop', h: .8 }], [3.25, 0, 0, { on, f: 'blink' }], [5.0, 0, 0, { on, m: 'hop', h: .6, d: -1 }], [5.35, l, .95, { m: 'run' }], [6.0, n, n]],
      B: [[0, n, n, { m: 'run' }], [.7, q, .97, { f: 'act', d: -1 }], [1.7, q, .97, { f: 'nap', d: -1 }], [5.3, q, .97, { m: 'run' }], [6.0, n, n]],
      fx: [[.8, 'say', 'b'], [2.2, 'zzz', 'b'], [2.9, 'zzz', 'b'], [3.5, 'heart', 'a'], [3.7, 'zzz', 'b'], [4.4, 'zzz', 'b'], [4.9, 'say', 'a']] }; },
  };
  S.mount = S.ride; S.carry = S.ride;

  // ---------- the rules (water.js asks them) ----------
  Z.farAll = () => Z.isleSet(0).SPECIES.filter(p => p.zone === 'land' && WHO[p.id]);
  Z.farKind = (sp, two) => WHO[sp] && kindOf(sp, two);
  Z.isFar = sp => !!WHO[sp] && !!Z.SP[sp];
  const seen = s => { const D = obj(s.stats && s.stats.far); return Object.keys(D).filter(k => Z.isFar(k) && WHO[k][1].includes(D[k])); };
  Z.farSeen = (s = Z.S) => { const D = seen(s); return Z.farAll().filter(p => D.includes(p.id)).map(p => p.id); };
  // the second time: only whoever was here before, and never with the same one
  const seen2 = s => { const D = obj(s.stats && s.stats.far), E = obj(s.stats && s.stats.far2), was = seen(s); return Object.keys(E).filter(k => was.includes(k) && E[k] !== D[k] && mates(k, 1).includes(E[k])); };
  Z.farSeen2 = (s = Z.S) => { const E = seen2(s); return Z.farAll().filter(p => E.includes(p.id)).map(p => p.id); };
  // is this pair a second visit?
  Z.farTwice = (sp, w, s = Z.S) => Z.isFar(sp) && seen(s).includes(sp) && obj(s.stats.far)[sp] !== w && mates(sp, 1).includes(w);
  const atHome = (s, sp) => { const r = Z.root(); return !!r && r !== s && r.habs.some(h => h.sp === sp); }, sides = (sp, w, two) => RIGHT[kindOf(sp, two)] ? [w, sp] : [sp, w];
  // the next guest and the one it meets: of those that suit it, the one that has met the fewest guests
  Z.farNext = (s = Z.S) => { if (!(+s.stats.meetN >= 1)) return null; /* the first two at the pond live here */ const only = evening(s) ? lateOf(s) : null; const D = obj(s.stats.far), was = seen(s), own = new Set(s.habs.map(h => h.sp)); const kinds = new Set(was.map(k => WHO[k][0])), first = p => p.id === s.stats.farPick ? 0 : kinds.has(WHO[p.id][0]) ? 2 : 1; /* c289 (c287 Loop #3): the elephant's shower came with guest 23 */ for (const p of only ? [] : Z.farAll().sort((a, b) => first(a) - first(b) || a.lvl - b.lvl)) { if (was.includes(p.id) || !atHome(s, p.id)) continue; const c = WHO[p.id][1].filter(k => own.has(k)); if (!c.length) continue; const met = k => was.filter(q => D[q] === k).length, w = c.reduce((a, b) => met(b) < met(a) ? b : a); return { sp: p.id, who: sides(p.id, w) }; }
    { const E = obj(s.stats.far2), done = seen2(s), k2 = new Set(done.map(k => AGAIN[k])), f2 = p => p.id === s.stats.farPick ? 0 : k2.has(AGAIN[p.id]) ? 2 : 1; for (const p of Z.farAll().sort((a, b) => f2(a) - f2(b) || a.lvl - b.lvl)) { if (!was.includes(p.id) || done.includes(p.id) || !atHome(s, p.id) || only && !only.includes(p.id)) continue; const c = mates(p.id, 1).filter(k => own.has(k) && k !== D[p.id]); if (!c.length) continue; const met = k => done.filter(q => E[q] === k).length, w = c.reduce((a, b) => met(b) < met(a) ? b : a); return { sp: p.id, who: sides(p.id, w, 1), two: 1 }; } } return only ? null : encore(s); };
  // c295 (council c293 Loop #3): after the 68th visit (day 72 at three visits a day) nobody came any more. Now the one seen longest ago comes again, with the partner and the scene of its first and its second visit in turn; the player may wish for any. Kept in s.stats.enc = { guest: the number of its last encore }
  const encores = s => { const D = obj(s.stats.far), E = obj(s.stats.far2), C = obj(s.stats.enc), own = new Set(s.habs.map(h => h.sp)), n = k => Number.isInteger(C[k]) && C[k] > 0 ? C[k] : 0; return seen2(s).filter(k => atHome(s, k)).map(k => { const two = n(k) % 2 ? 1 : 0; /* odd: the first scene was the last one */ return { sp: k, two, w: two ? E[k] : D[k], at: n(k) }; }).filter(q => own.has(q.w)); };
  const encore = s => { const L = encores(s); if (!L.length) return null; const q = L.find(q => q.sp === s.stats.farPick) || L.reduce((a, b) => (b.at >> 1) < (a.at >> 1) ? b : a); return { sp: q.sp, who: sides(q.sp, q.w, q.two), two: q.two, enc: 1 }; };
  Z.encored = (sp, s = Z.S) => { const C = obj(s.stats.enc), top = Math.max(0, ...Object.values(C).filter(Number.isInteger).map(v => v >> 1)) + 1, odd = Number.isInteger(C[sp]) && C[sp] > 0 && C[sp] % 2; s.stats.enc = { ...C, [sp]: top * 2 + (odd ? 0 : 1) }; };
  // c289 (c287 Loop #3b): those who could come next, for the player to choose from
  Z.farList = (s = Z.S) => { const was = seen(s), own = new Set(s.habs.map(h => h.sp)); if (!(+s.stats.meetN >= 1)) return []; const D = obj(s.stats.far), done = seen2(s), by = L => L.sort((a, b) => a.lvl - b.lvl).map(p => p.id), one = by(Z.farAll().filter(p => !was.includes(p.id) && atHome(s, p.id) && WHO[p.id][1].some(k => own.has(k)))); return one.length ? one : by(Z.farAll().filter(p => was.includes(p.id) && !done.includes(p.id) && atHome(s, p.id) && mates(p.id, 1).some(k => own.has(k) && k !== D[p.id]))).concat(Z.farAll().some(p => atHome(s, p.id) && (!was.includes(p.id) && WHO[p.id][1].some(k => own.has(k)) || was.includes(p.id) && !done.includes(p.id) && mates(p.id, 1).some(k => own.has(k) && k !== D[p.id]))) ? [] : encores(s).map(q => Z.SP[q.sp]).sort((a, b) => a.lvl - b.lvl).map(p => p.id)); };
  Z.farChoose = sp => { const s = Z.S; if (!Z.farList(s).includes(sp)) return false; s.stats.farPick = sp; Z.save(); return true; };
  // the guest that stands there now, if there is one that still belongs to the first zoo
  Z.farGuest = (w, s = Z.S) => { const k = w && w.who && w.who.length === 2 && w.who.find(q => Z.isFar(q)); if (!k || !atHome(s, k)) return null; const m = w.who.find(q => q !== k); return WHO[k][1].includes(m) || Z.farTwice(k, m, s) ? k : null; };
  // the guest that waits over there, for the button of the boat (c295)
  Z.awayGuest = () => { const o = !Z.isle && !Z.visiting && Z.root().isle2; return o ? Z.withIsle(1, () => Z.farWhen(o) === 'now' ? Z.farGuest(Z.drinkers(o), o) : null) : null; };
  // c299 (council c296 Loop #2): the one new scene a day always went to the first visit. When all stories are told and today's guest was greeted five hours ago, a second one comes in the evening: a second visit of somebody who came at least seven guests earlier; the first visits stay with the morning
  const evening = s => s.stats.farDay === Z.zooDay() && s.stats.eveDay !== Z.zooDay() && Z.now() - (+s.stats.farAt || 0) >= 5 * 36e5 && Z.talesSeen(s).length >= Z.TALES.length && !(Z.taleNext && Z.taleNext(s)), lateOf = s => { const L = Object.keys(obj(s.stats.far)); return L.slice(0, Math.max(0, L.length - 7)); };
  Z.farToday = s => s.stats.farDay === Z.zooDay() && !(evening(s) && Z.farNext(s));
  // the next guest: 'now' = it stands there and waits, 'day' = one came today, 'soon' = it comes when these two have gone, '' = nobody is left or no waterhole
  Z.farWhen = (s = Z.S) => { if (!Z.waterhole(s)) return ''; const w = Z.drinkers(s), k = Z.farGuest(w, s); if (k && !(w.hi[0] && w.hi[1]) && (w.enc /* c295 */ || (m => Z.farTwice(k, m, s) ? !seen2(s).includes(k) : !seen(s).includes(k))(w.who.find(q => q !== k)))) return 'now'; return !Z.farNext(s) ? '' : Z.farToday(s) ? 'day' : 'soon'; };

  // ---------- the scene ----------
  Z.farTale = (sp, w, two) => { if (!Z.isFar(sp) || two && !w && !seen2(Z.S).includes(sp)) return null; w = w || obj(Z.S.stats[two ? 'far2' : 'far'])[sp]; if (!mates(sp, two).includes(w)) return null; const [a, b] = sides(sp, w, two), k = kindOf(sp, two), g = [a, b].map((q, i) => { const g = R.guest(q, i); return { u: g.u / T, X: g.dx / T }; }), q = S[k](g[0], g[1], (k === 'nap' ? LYING : BACK)[b] || 1.1); q.fx = q.fx.slice(); return { id: (two ? 'far2:' : 'far:') + sp, far: sp, a, b, name: Z.SP[sp].name, ...q, t: Math.max(q.A[q.A.length - 1][0], q.B[q.B.length - 1][0]) }; };
  // the scene of two that stand at the pond, a story of the island or that of a guest
  let memo = {}; // asked for in every frame while they drink
  Z.sceneOf = who => { const q = Z.taleOf(...who); if (q) return q; const sp = Z.farGuest({ who }); if (!sp) return null; const k = who.join(), t = performance.now(); if (memo.k !== k || t - memo.t > 3000 || memo.q && /^far:/.test(memo.q.id) === !!Z.farTwice(sp, who.find(q => q !== sp))) memo = { k, t, q: (m => Z.farTale(sp, m, Z.farTwice(sp, m)))(who.find(q => q !== sp)) }; return memo.q; };
  Z.sceneBy = id => /^far2:/.test(id) ? Z.farTale(id.slice(5), null, 1) : /^far:/.test(id) ? Z.farTale(id.slice(4)) : Z.TALES.find(q => q.id === id) || null;

  // the sign over a guest: the little boat it came with
  R.farSign = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineWidth = 1.5; c.strokeStyle = '#3b2a1a'; c.beginPath(); c.moveTo(.6, -8.5); c.lineTo(6.6, 1.6); c.lineTo(.6, 1.6); c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-1.2, -5.6); c.lineTo(-1.2, 1.6); c.lineTo(-5.6, 1.6); c.closePath(); c.fillStyle = '#fff6e4'; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-7.6, 3.4); c.lineTo(7.6, 3.4); c.lineTo(4.8, 7.6); c.lineTo(-4.8, 7.6); c.closePath(); c.fillStyle = '#e0533d'; c.fill(); c.stroke(); c.restore(); };
})(window.Z);
