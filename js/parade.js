/* Wildtide Zoo — parades (c316, council c314: Economy #1, Loop #2, Advocate #1): with the 45th golden family all six Nurseries of the main zoo stopped for good and the green Breed button was gone, on day 27 at six visits a day, on day 45 at three.
   Now it breeds for the next parade, one nest a day: the baby runs out onto the lawn and is grown the next day. Seven sets hold all 34 land animals. The day after the last one of a set was born the parade comes through the picture once by itself and waits until it was seen: a child with the flag of the set in front, the animals in the coat one has chosen, one with a balloon behind, paper snow, 4 gems.
   After that one finished parade a day walks by when there is room where one looks; a tap on it in the Menu calls it. When all seven are complete each animal gets a young one that walks behind it. No card, no toast.
   What a zoo knows: s.stats.par = { species: day it came · 2 + 1 if rare }, s.stats.par2 = the same for the young ones, s.stats.parOn = the day the last nest began, s.stats.parSeen = { set: 1 } the paid ones, s.stats.parDay = the day of the last one that came by itself. Loaded after herd.js: lines, ways, the trip of the view and the drawing are its own. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, A = Z.art, PI = Math.PI, now = () => performance.now(), obj = q => q && typeof q === 'object' && !Array.isArray(q) ? q : {}, GEMS = 4;
  Z.PARADES = [
    { id: 'stripes', name: 'Stripes', of: ['tiger', 'zebra', 'okapi', 'liger', 'zonkey'], c: ['#ff9a3c', '#3b2a1a'] },
    { id: 'horns', name: 'Horns', of: ['bison', 'deer', 'goat', 'sheep', 'geep'], c: ['#e6504a', '#fff1c4'] },
    { id: 'snow', name: 'Snow', of: ['polarbear', 'snowleopard', 'wolf', 'penguin', 'pizzly'], c: ['#5fb7e8', '#ffffff'] },
    { id: 'treetops', name: 'Treetops', of: ['gorilla', 'orangutan', 'chimp', 'redpanda', 'monkey'], c: ['#5cb85a', '#ffe08a'] },
    { id: 'giants', name: 'Giants', of: ['elephant', 'giraffe', 'rhino', 'hippo', 'camel'], c: ['#8a6fd6', '#ffd23f'] },
    { id: 'small', name: 'Small Feet', of: ['kangaroo', 'donkey', 'fox', 'bunny', 'duck'], c: ['#ff8fb0', '#ffffff'] },
    { id: 'kings', name: 'Kings', of: ['lion', 'brownbear', 'cheetah', 'panda'], c: ['#ffc62e', '#c8372d'] },
  ];
  const ALL = Z.PARADES.flatMap(q => q.of), OF = new Set(ALL), home = s => !!s && !Z.isle && !s.isle && !Z.visiting;
  const read = (s, k) => { const H = obj(s && s.stats && s.stats[k]), d = Z.zooDay(), M = new Map(); for (const q of Object.keys(H)) if (OF.has(q) && H[q] > 1) M.set(q, { sp: q, r: H[q] % 2, grown: Math.floor(H[q] / 2) !== d }); return M; };
  const gold = (s, r) => s.habs.some(h => h.sp === r && h.n >= Z.habCap(h) && (h.rare || 0) >= h.n);
  // the seven sets with whoever is there: got = born, full = all of them grown
  Z.parades = (s = Z.S) => { const M = read(s, 'par'), K = read(s, 'par2'); return Z.PARADES.map(q => { const got = q.of.filter(k => M.has(k)); return { ...q, got, kids: got.filter(k => K.has(k)), full: got.length === q.of.length && got.every(k => M.get(k).grown) }; }); };
  // 1: a golden family that has nobody in the parades yet · 2: all are there, and its animal has no young one · 0: no
  Z.parWants = (sp, s = Z.S) => { if (!home(s) || !OF.has(sp) || !gold(s, sp)) return 0; const M = read(s, 'par'); if (!M.has(sp)) return 1; return M.size === ALL.length && !read(s, 'par2').has(sp) ? 2 : 0; };
  // the Nursery offers only those of the set that is being filled, five at most
  Z.parOffer = sp => { const s = Z.S, w = Z.parWants(sp); if (!w) return false; const q = order(s).find(q => q.of.some(k => Z.parWants(k, s) === w)); return !!q && q.of.includes(sp); };
  // for the green button, when nothing else is left to breed: the next missing animal of the first set that lacks one; one nest a day
  const ripe = (s, q) => q.of.every(k => gold(s, k)), order = s => Z.PARADES.filter(q => ripe(s, q)).concat(Z.PARADES.filter(q => !ripe(s, q))); // c318: sets whose animals are all golden first
  Z.parNext = can => { const s = Z.S; if (!home(s) || s.stats.parOn === Z.zooDay()) return null; for (const w of [1, 2]) for (const q of order(s)) for (const k of q.of) if (Z.parWants(k, s) === w && can(k, k)) return k; return null; };
  // c318 (council c317 Econ #2): "Small Feet" was all golden on day 19, its parade came on day 32, after the 45th family
  Z.parSet = can => { const s = Z.S; if (!home(s) || s.stats.parOn === Z.zooDay()) return null; for (const q of Z.PARADES) if (ripe(s, q)) for (const k of q.of) if (Z.parWants(k, s) === 1 && can(k, k)) return k; return null; };
  // how many animals of its set still lack a golden family
  Z.parLeft = sp => { const s = Z.S, q = home(s) && Z.PARADES.find(q => q.of.includes(sp)); return q ? q.of.filter(k => !gold(s, k)).length : 9; };
  Z.parBegin = (a, b, s = Z.S) => { if (a === b && Z.parWants(a, s) && !(s.jobs || []).some(j => j && j.k === 'home' && j.sp === a)) s.stats.parOn = Z.zooDay(); };
  Z.parJoin = (sp, rare) => { const w = Z.parWants(sp); if (!w) return false; const k = w === 1 ? 'par' : 'par2', s = Z.S; s.stats[k] = { ...obj(s.stats[k]), [sp]: Z.zooDay() * 2 + (rare ? 1 : 0) }; return true; };
  // the first finished one nobody has seen
  Z.parNew = (s = Z.S) => home(s) ? Z.parades(s).find(q => q.full && !obj(s.stats.parSeen)[q.id]) || null : null;
  Z.parPay = id => { const s = Z.S; if (obj(s.stats.parSeen)[id] || !Z.parades(s).some(q => q.id === id && q.full)) return 0; s.stats.parSeen = { ...obj(s.stats.parSeen), [id]: 1 }; s.gems += GEMS; Z.save(); return GEMS; };

  // ---------- who walks, and what they carry ----------
  const hs = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); }, KIT = R.lineKit;
  const child = (seed, shirt, balloon) => ({ seed, shirt, pants: '#34495e', skin: ['#f6d3b3', '#d9a066', '#8a5a3a'][Math.floor(hs(seed) * 3)], hair: ['#3b2a1a', '#8a4b22', '#e3b04b'][Math.floor(hs(seed + 2) * 3)], balloon, wait: 0, tx: null, fx: 1, back: false, _look: { kid: true, hair: Math.floor(hs(seed + 3) * 7), fit: 1, bag: false, snack: false, trim: '#ffffff', hat: '#f2c14e', h: .84 } });
  // the flag: a pole in the child's hand, a swallowtail that waves, in the two colours of the set
  const flag = (c, x, y, dir, t, col) => { const px = x + dir * 12.5 /* clear of the face */, top = y - T * 1.5, w = T * .78, h = T * .44, N = 7, wave = u => Math.sin(t * 6 - u * 3.4) * 3.2 * u; c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#3b2a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(px, y - T * .16); c.lineTo(px, top - 3); c.stroke(); c.strokeStyle = '#c98f4e'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(px, y - T * .16); c.lineTo(px, top - 3); c.stroke(); const edge = (v, back) => { for (let i = 0; i <= N; i++) { const u = (back ? N - i : i) / N, X = px - dir * u * w, Y = top + v * h + wave(u); (i || back) ? c.lineTo(X, Y) : c.moveTo(X, Y); } }, shape = (a, b, tail) => { c.beginPath(); edge(a); if (tail) c.lineTo(px - dir * w * .78, top + h * .5 + wave(.78)); edge(b, 1); c.closePath(); };
    shape(0, 1, 1); c.fillStyle = col[0]; c.fill(); c.save(); c.clip(); shape(.36, .64); c.fillStyle = col[1]; c.fill(); c.restore(); shape(0, 1, 1); c.strokeStyle = '#3b2a1a'; c.lineWidth = 2; c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(px, top - 4, 3.4, 0, 7); c.fill(); c.lineWidth = 1.6; c.stroke(); c.restore(); };
  // the arm that carries it: sleeve and fist about the pole (it had floated before the ear, both hands hung down)
  const grip = (c, v, x, y, dir) => { const sk = v.skin, go = (P, w, col, l = 0) => { c.strokeStyle = col; c.lineWidth = w + l; c.beginPath(); c.moveTo(...P[0]); c.quadraticCurveTo(...P[1], ...P[2]); c.stroke(); }, arm = [[x + dir * 4.6, y - 20.2], [x + dir * 7.6, y - 14.6], [x + dir * 11.4, y - 17]]; c.save(); c.lineCap = 'round'; go(arm, 4.4, '#3b2a1a', 2); go(arm, 4.4, v.shirt); c.beginPath(); c.ellipse(x + dir * 12.6, y - 17.6, 2.5, 2.7, 0, 0, 7); c.fillStyle = sk; c.strokeStyle = '#3b2a1a'; c.lineWidth = 1.7; c.stroke(); c.fill(); c.restore(); };
  const guest = (v, col) => ({ guest: v, art: { t: 'guest' }, u: 1, w: T * (col ? .62 : .3), tail: col ? 1 : 0, /* room for the flag; c318 (council c317 Art #1): one tile more, it hung over the first animal in a third of all moments */ hop: -1e9, dust: 0, draw: (c, w, px, t) => { const up = Math.abs(Math.sin(t * 9 + v.seed)) * 1.6; v.fx = w.dir; v.back = !w.face && w.climb; if (col && v.back) { flag(c, w.x, w.y - up, w.dir, t, col); grip(c, v, w.x, w.y - up, w.dir); } A.visitorCached(c, v, w.x, w.y - up, T * 1.15, t, px); if (col && !v.back) { flag(c, w.x, w.y - up, w.dir, t, col); grip(c, v, w.x, w.y - up, w.dir); } } });
  R.parWho = q => { const s = Z.S, out = [guest(child(q.of.length * 7 + q.id.length, q.c[0], null), q.c)]; for (const sp of q.of) { const h = s.habs.find(h => h.sp === sp), a = h ? Z.habArt(h) : Z.SP[sp].art, u = KIT.sizeOf(sp, a), b = KIT.one(sp, a, u, 0); out.push(b); if (q.kids.includes(sp)) { const k = Z.kidArt(sp, h && Z.showRare(h) ? 1 : 0), up = z => (A.topU(z) || 1.5) * (z.s || 1); out.push(KIT.one(sp, k, Math.min(R.kidU(k), u * up(a) * .62 / up(k)), 1)); } } out.push(guest(child(q.id.length * 3 + 1, q.c[1] === '#ffffff' ? '#ffd23f' : q.c[1], q.c[0]))); return out; };

  // ---------- the parade ----------
  const V = 2.1; // tiles a second: a brisk walk; at 1.75 the view was away for 22 seconds
  R.parRun = (q, least = 0, any) => { if (!q || R.calm || !home(Z.S) || R.herdBusy()) return false; const w = R.herdWay(); if (!w || w.see < least || !any && !(w.ends[0] && w.ends[1])) return false; const l = KIT.trim(KIT.line(KIT.down(w.P), KIT.order(KIT.down(w.P), R.parWho(q)), { par: q.id, col: q.c, v: V, gap: .3 })); if (Z.sfx && Z.sfx.march) Z.sfx.march(); return l; };
  // called from the Menu, or by itself for a new one: where it is seen best
  R.parCall = (id, again) => { const q = Z.parades().find(q => q.id === id && q.full); if (!q) return false; if (!again) KIT.clear(); const l = R.parRun(q, KIT.GOOD()); if (l) { KIT.hold(l); return true; } return !R.calm && home(Z.S) && !R.herdBusy() && KIT.trip(() => R.parRun(q, 0, true), again); };
  let st = { s: null };
  const seen = (s, id) => !!obj(s.stats.parSeen)[id], inView = w => { const x = (w.x - R.cam.x) * R.cam.z, y = (w.y - R.cam.y) * R.cam.z; return x > 20 && x < innerWidth - 20 && y > 90 && y < innerHeight - 60; };
  const paid = id => { const g = Z.parPay(id); if (g && R.pillFloat) R.pillFloat('gemPill', '+' + g, 0, g); Z.S.stats.parDay = Z.zooDay(); st.ran = true; };
  const OWN = /^(first|week)$/; // the lines of opening.js
  R.parTick = () => { const n = now(), today = Z.zooDay(), s = Z.S; if (st.s !== s || st.day !== today) { st = { s, day: today, idle: n }; return; }
    /* a new one pays as it comes into the picture, whoever called it; one that was not seen comes again */ if (R.herdBusy()) { const w = R.herdNow().find(w => w.l.par && !OWN.test(w.l.par) /* c320, c323 */ && !w.b.guest && !seen(s, w.l.par) && inView(w)); if (w) paid(w.l.par); else if (s.stats.parDay !== today && R.herdNow().some(w => w.l.par && !OWN.test(w.l.par) && inView(w))) s.stats.parDay = today; st.idle = n; return; }
    if (st.ran || n < (st.next || 0)) return; const fresh = Z.parNew(s), daily = !fresh && s.stats.parDay !== today; if (!fresh && !daily) { st.next = n + 2000; return; }
    if (!KIT.idle() || KIT.waits() && n - (st.t0 || (st.t0 = n)) < 4e4) { st.idle = n; return; } if (n - st.idle < 4200) return; st.idle = n; st.next = n + 4000;
    if (fresh) { if (R.calm) return paid(fresh.id); if (R.parRun(fresh, KIT.GOOD())) return; const go = KIT.mayGo(n); if (go === true) R.parCall(fresh.id, () => { st.idle = now(); }); else if (go === 'face' && !st.face && R.herdFace) { st.face = 1; R.herdFace(fresh.of[0], fresh.id); } return; }
    /* one of the finished ones a day, only where one looks anyway */ const L = Z.parades(s).filter(q => q.full); if (!L.length || R.calm) { st.next = n + 6e4; return; } const q = L[today % L.length]; if (R.parRun(q, KIT.GOOD())) st.ran = true; else if (!st.face && s.stats.parFace !== today && KIT.mayGo(n) && R.herdFace) { /* c318 (council c317 Loop #1): a grown zoo is all pens, the parade of the day never came; its flag over the bar calls it, once a day */ st.face = 1; s.stats.parFace = today; R.herdFace(q.of[0], q.id); } };
  R.parLeave = () => { if (st.s) st = { s: null }; };
  // paper snow over the whole line, as long as it is in the picture
  const PAPER = ['#ff6b8b', '#ffd23f', '#5fb7e8', '#7ccf8a', '#ffffff', '#ff9a3c'];
  R.parPaper = (c, W, t) => { const L = W.filter(w => w.l.par && !w.b.kid); if (!L.length || R.calm) return; c.save(); for (let i = 0; i < 54; i++) { const w = L[i % L.length], f = (t * (.3 + hs(i) * .14) + hs(i + 50)) % 1, x = w.x + (hs(i + 9) - .5) * T * 1.9 + Math.sin(t * 3 + i) * 5, y = w.y - T * 2.5 * (1 - f) + (hs(i + 21) - .5) * T * .5; c.globalAlpha = Math.min(1, f * 6, (1 - f) * 5) * w.al; c.translate(x, y); c.rotate(t * (2 + hs(i + 4) * 3) + i); c.scale(1, .35 + .65 * Math.abs(Math.sin(t * 4 + i * 1.7))); c.fillStyle = PAPER[i % 6]; c.fillRect(-4.6, -2.8, 9.2, 5.6); c.strokeStyle = 'rgba(59,42,26,.45)'; c.lineWidth = .8; c.strokeRect(-4.6, -2.8, 9.2, 5.6); c.scale(1, 1 / (.35 + .65 * Math.abs(Math.sin(t * 4 + i * 1.7)))); c.rotate(-(t * (2 + hs(i + 4) * 3) + i)); c.translate(-x, -y); } c.restore(); };
  // the picture of a set for its chip in the Menu: the flag alone
  A.parFlag = (c, x, y, k, id) => { const q = id === 'week' ? { c: R.weekCol() } /* c324 */ : Z.PARADES.find(q => q.id === id); if (!q) return; c.save(); c.translate(x, y); c.scale(k, k); flag(c, 12, T * 1.4, 1, .4, q.c); c.restore(); };
})(window.Z);
