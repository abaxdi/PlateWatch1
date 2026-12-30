/* Wildtide Zoo — the first pup (c307, council c305 Loop #2): the second landing on Amber Island was the emptiest visit of the game: one tap, no scene, and a purse that paid for nothing.
   Two hours after a second Meerkat has moved in, a pup looks out of a burrow in their pen, with a heart over it. A tap: it hops out, the pen has one more, js/kids.js draws it until it is grown.
   Once in a zoo, on the first six levels, only while there is room in the pen. It is no birth of the nest: "Breed a baby animal" stays open. Its card pays 320 coins, no XP.
   Kept in s.stats: pup = when it comes, 1 when it was met, 0 where it never comes. Loaded after bones.js. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, A = Z.art, K = Z.beasts, PI = Math.PI, WAIT = 2 * 36e5, now = () => performance.now();
  const pens = s => s.habs.filter(h => h.sp === 'meerkat' && h.n >= 2), own = s => pens(s).find(h => h.n < Z.habCap(h)), way = s => s.builds.filter(b => b.t === 'nursery' && b.job && b.job.r === 'meerkat').length;

  // ---------- the rules ----------
  { const g = Z.growUp; Z.growUp = () => { g(); const s = Z.S, st = s && s.stats; if (!s || !s.isle || !Z.isle || Z.visiting || st.pup === 0 || st.pup === 1) return; if (Number.isFinite(st.pup) && st.pup > 1) { if (st.pup > Z.now() + WAIT) st.pup = Z.now() + WAIT; /* a clock that was set back */ if (s.lvl > 8 && Z.now() < st.pup) st.pup = 0; return; } /* c309 (council c308 QA #2): a birth in the Nursery filled the pen, and the pup, its card and the 320 coins were gone */ if (s.lvl > 6) { st.pup = 0; return; } if (own(s)) st.pup = Z.now() + WAIT; }; }
  // the pen in which it looks out now, or null
  Z.pupHere = () => { const s = Z.S, p = s && s.isle && Z.isle && !Z.visiting && s.stats.pup; return p > 1 && Z.now() >= p ? own(s) || pens(s)[0] || null : null; };
  Z.meetPup = () => { const h = Z.pupHere(); if (!h) return null; const s = Z.S, stays = h.n + way(s) < Z.habCap(h); s.stats.pup = 1; if (stays) { h.n++; h.kids = (h.kids || []).concat(Z.now()); if (h.kr !== 1 || h.kids.length < 2) h.kr = 0; Z.emit('pup', { hab: h }); } Z.ver++; Z.checkGoals(); Z.save(); return { hab: h, stays }; };

  // ---------- in the pen ----------
  let BYE = null; const LONG = 1500; // no room: it jumps up once and goes back into the burrow
  R.pupIn = h => h.sp === 'meerkat' && (Z.pupHere() === h || !!BYE && BYE.h === h && now() - BYE.t0 < LONG);
  const U = .27, V = .6, at = R.pupSpot = h => { const p = Z.SP[h.sp]; return R.iso((h.x + p.w * U) * T, (h.y + p.h * V) * T); }; // in front, on the left: the big one walks behind it
  const art = () => Z.kidArt('meerkat', 0);
  // a heap of red earth with a dark hole; the front of the heap hides its feet
  const heap = (c, q, front) => { const r = T * .33; c.save(); c.translate(q.x, q.y); K.set(1, 1.5 / r); c.scale(r, r); if (!front) { c.fillStyle = 'rgba(60,26,8,.28)'; c.beginPath(); c.ellipse(.08, .1, 1.25, .5, 0, 0, 7); c.fill(); K.mass(c, [K.blob([[-1.05, .1], [-.9, -.22], [-.4, -.42], [.3, -.44], [.86, -.24], [1.08, .1], [.6, .3], [-.6, .3]])], '#b8704a', { d: .1, ink: '#54271a', line: 1.2 }); K.dab(c, K.oval(0, -.1, .66, .24), '#3a1a10'); } else { K.mass(c, [K.blob([[-1.05, .1], [-.7, -.06], [-.3, .06], [.1, .09], [.5, .04], [.8, -.08], [1.08, .1], [.66, .36], [0, .44], [-.66, .36]])], '#c47c52', { d: .1, ink: '#54271a', line: 1.2 }); for (const [x, y, s] of [[-.5, .2, .07], [.2, .27, .06], [.62, .16, .05]]) K.dab(c, K.oval(x, y, s, s * .7), '#8a4c30'); } c.restore(); };
  // up, a look to both sides, down, and again
  R.pupUp = t => { if (R.calm) return 1; const f = t * .19 % 1; return f < .1 ? f / .1 : f < .78 ? 1 : f < .88 ? 1 - (f - .78) / .1 : 0; };
  R.pupGround = (c, h, t, px) => { const q = at(h), bye = BYE && BYE.h === h ? (now() - BYE.t0) / LONG : -1, jump = bye >= 0 && bye < .5 && !R.calm ? Math.sin(bye / .5 * PI) * T * .42 : 0, up = bye >= 0 ? Math.max(0, Math.min(1, (1 - bye) / .4)) : R.pupUp(t), e = up * up * (3 - 2 * up), s = R.kidSize(h), f = R.calm ? .3 : t * .19 % 1; heap(c, q, false); if (e > .02) { c.save(); c.beginPath(); c.rect(q.x - T, q.y - T * 3, T * 2, T * 3 - T * .015); c.clip(); A.animalCached(c, art(), q.x, q.y + T * .21 + (1 - e) * T * .66 - jump, s, f > .42 ? -1 : 1, px, 0, 1, 0); c.restore(); } heap(c, q, true); };
  R.pupHit = ip => { const h = !Z.isle || Z.visiting ? null : Z.pupHere(); if (!h) return null; const q = at(h), k = Math.max(1, 1 / R.cam.z); return Math.abs(ip.x - q.x) < 24 * k && ip.y < q.y + 12 * k && ip.y > q.y - 44 * k ? h : null; };
  // the tap: out in an arc to the middle of the pen; from there kids.js walks it about
  R.pupTap = h => { if (!R.pupIn(h)) return false; const q = at(h), p = Z.SP.meerkat, r = !BYE || now() - BYE.t0 > LONG ? Z.meetPup() : null; if (!r) return !!BYE && BYE.h === h; if (!r.stays) BYE = { h, t0: now() }; else (R.hops || (R.hops = [])).push({ fx: (h.x + p.w * U) * T, fy: (h.y + p.h * V) * T, tx: (h.x + p.w / 2) * T, ty: (h.y + p.h / 2) * T, art: art(), sz: R.kidSize(h), hid: h.id, t0: now(), seen: 1 }); for (let k = 0; k < 6; k++) R.pops.push({ x: q.x + Math.cos(k / 6 * PI * 2) * 26, y: q.y - 14 + Math.sin(k / 6 * PI * 2) * 12, t0: now() + k * 30 }); R.floatIso(q.x, q.y - T * .8, '♥', '#ff6b8b'); if (Z.sfx && !(Z.sfx.voice && Z.sfx.voice('meerkat', 1.6)) && Z.sfx.pop) Z.sfx.pop(); setTimeout(() => { if (Z.S.habs.includes(h) && R.startAct) R.startAct(h); }, 950); return true; };
})(window.Z);
