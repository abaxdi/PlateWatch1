/* Wildtide Zoo — the first drink (c308, council c305 Advocate #3): a birth on Amber Island is seen again an hour later.
   The mother brings her calf to the waterhole. It stands at the front rim; a tap: it runs into the shallow water, jumps, splashes, shakes itself and stays in there until the two have gone. Once for each of the seventeen land species.
   Two that nobody has greeted make room for them, unless they have a story or one of them is a guest from home: on their stage stands no calf. The two grown ones are greeted and paid as always; the calf brings a heart, no coins, no XP, no card.
   A calf nobody taps comes again with the next two. Kept in s.stats: sips = [species that have been there]; in stats.wh: kid = whose calf stands there, wet = 1 once it is in the water. Loaded after pup.js; Z.drinkers (water.js) asks Z.firstDrink. */
(function (Z) {
  const T = Z.CFG.tile, R = Z.R, A = Z.art, PI = Math.PI, now = () => performance.now(), RUN = .75, END = 3.1;
  const land = sp => !!Z.SP[sp] && !!Z.SP[sp].isle && Z.SP[sp].zone === 'land', young = (s, sp) => s.habs.find(h => h.sp === sp && h.n > 1 && Z.babies(h) > 0);

  // ---------- the rules ----------
  Z.sips = (s = Z.S) => { const L = s && s.stats && s.stats.sips; return Array.isArray(L) ? [...new Set(L)].filter(land) : []; };
  // whose calf comes next: the one that was born first
  Z.firstDrink = (s = Z.S) => { if (!s.isle) return null; const D = Z.sips(s), L = s.habs.filter(h => land(h.sp) && !D.includes(h.sp) && young(s, h.sp) === h); return L.length ? L.reduce((a, h) => Math.min(...h.kids) < Math.min(...a.kids) ? h : a).sp : null; };
  // the calf that stands there now, or null
  Z.sipKid = (s = Z.S) => { if (Z.visiting || !s.isle || !Z.isle) return null; const w = Z.drinkers(s), k = w && w.kid; return k && w.who.includes(k) && young(s, k) ? { sp: k, h: young(s, k), i: w.who.indexOf(k), wet: w.wet === 1, w } : null; };
  Z.sipNow = () => { const q = Z.sipKid(); if (!q || q.wet) return null; q.w.wet = 1; if (!Z.sips().includes(q.sp)) Z.S.stats.sips = [...Z.sips(), q.sp]; Z.ver++; Z.emit('sip', { sp: q.sp, n: Z.sips().length }); Z.save(); return q; };

  // ---------- at the water ----------
  let GO = null; // the run: { sp, t0 }
  const spot = q => { const o = Z.waterhole(), m = R.iso((o.x + 1.5) * T, (o.y + 1.5) * T), sd = q.i ? 1 : -1; return { m, sd, a: [m.x + sd * T * 1.02, m.y + T * .66], b: [m.x + sd * T * .42, m.y + T * .3] }; };
  R.sipAt = () => { if (R.tale) return null; const q = Z.sipKid(); if (!q) return null; const p = spot(q), t = GO && GO.sp === q.sp ? (now() - GO.t0) / 1000 : 9, art = Z.kidArt(q.sp, q.h.kr === 1), size = R.kidSize(q.h), out = { ...q, art, size, t, x: p.a[0], y: p.a[1], dir: -p.sd, fr: 0, hop: 0, sink: 0, m: p.m };
    if (!q.wet) { const f = (now() / 1000 + q.h.id) % 4.6; if (!R.calm && f < .9) out.hop = Math.abs(Math.sin(f / .45 * PI)) * T * .13; /* here I am */ return out; } if (R.calm) return { ...out, x: p.b[0], y: p.b[1], sink: 1 };
    const f = Math.min(1, t / RUN), e = f * f * (3 - 2 * f); out.x = p.a[0] + (p.b[0] - p.a[0]) * e; out.y = p.a[1] + (p.b[1] - p.a[1]) * e; out.sink = Math.max(0, Math.min(1, (f - .55) / .35));
    if (f < 1) { out.fr = 1 + Math.floor(t * 10) % 2; out.hop = Math.abs(Math.sin(f * PI * 3)) * T * .1; } else if (t < 2.2) { const j = (t - RUN) / .72; out.hop = Math.abs(Math.sin(j * PI)) * T * .3; if (j > 1) out.dir = p.sd; } else if (t < 2.9) { out.x += Math.sin(t * 58) * T * .035; out.dir = p.sd; } else out.dir = (now() / 1000) % 9 < 4.5 ? p.sd : -p.sd; return out; };
  // wet to the knees: what is under water is not drawn, a ring of foam in front
  const HALF = {}; // half the width of its picture: the water line goes all the way round it
  R.sipDraw = (c, q, px) => { const wl = q.sink * T * .085, rx = Math.min(T * .56, Math.max(T * .27, (HALF[q.sp] || 0) * .96)), ry = T * .04 + rx * .1, low = q.hop < T * .08; if (!q.wet || q.sink < .5) { c.fillStyle = 'rgba(38,52,30,.2)'; c.beginPath(); c.ellipse(q.x, q.y, T * .2, T * .07, 0, 0, 7); c.fill(); } c.save(); if (wl > .5 && low) { c.beginPath(); c.moveTo(q.x - T, q.y - T * 2); c.lineTo(q.x + T, q.y - T * 2); c.lineTo(q.x + T, q.y - T * .02); c.lineTo(q.x + rx, q.y - T * .02); c.ellipse(q.x, q.y - T * .02, rx, ry, 0, 0, PI); c.lineTo(q.x - T, q.y - T * .02); c.closePath(); c.clip(); } A.animalCached(c, q.art, q.x, q.y + (low ? wl : 0) - q.hop, q.size, q.dir, px, q.fr, 1, q.hop); if (A.last && A.last.e) HALF[q.sp] = Math.max(A.last.e.ox, A.last.e.w - A.last.e.ox); c.restore();
    if (q.sink > .4) { if (low) { c.strokeStyle = '#f2fcff'; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.ellipse(q.x, q.y - T * .02, rx * .92, ry, 0, .25, PI - .25); c.stroke(); } const g = (now() / 1000 * .5) % 1; for (const f of R.calm ? [.2] : [g, (g + .5) % 1]) { c.strokeStyle = 'rgba(255,255,255,' + (.75 * (1 - f)).toFixed(2) + ')'; c.lineWidth = 1.8; c.beginPath(); c.ellipse(q.x, q.y, rx + T * .16 * f, ry + T * (.01 + .07 * f), 0, 0, PI); c.stroke(); } }
    if (R.FX && !R.calm && q.wet) for (const at of [RUN - .12, RUN + .6, RUN + 1.32]) { const a = (q.t - at) / .95; if (a > 0 && a < 1) R.FX.splash(c, q.x, q.y, a); } };
  // the only little one of its pen is not in two places
  { const k0 = R.kidIn; let at = -1e9, id = 0; R.kidIn = h => { if (!k0(h)) return false; if (now() - at > 200) { at = now(); const q = Z.sipKid(); id = q && q.h.kids.length < 2 && !R.tale ? q.h.id : 0; } return id !== h.id; }; }
  R.sipHit = ip => { const q = R.sipAt(), k = Math.max(1, .8 / R.cam.z); return q && Math.abs(ip.x - q.x) < 20 * k && ip.y < q.y + 8 * k && ip.y > q.y - 40 * k ? q : null; };
  R.sipTap = ip => { const q = R.sipHit(ip); if (!q) return false; const say = () => { if (Z.sfx && Z.sfx.voice) Z.sfx.voice(q.sp, 1.6); }; if (q.wet) { if (q.t > END) { GO = { sp: q.sp, t0: now() - RUN * 1000 }; R.floatIso(q.x, q.y - T * .7, '♥', '#ff6b8b'); say(); } return true; } if (!Z.sipNow()) return false; GO = { sp: q.sp, t0: now() }; say(); const at = spot(q), me = GO; for (const ms of R.calm ? [0] : [640, 1360, 2080]) setTimeout(() => { if (GO === me && Z.sfx && Z.sfx.voice) Z.sfx.voice('w:splash'); }, ms); setTimeout(() => { if (GO === me && !R.tale) R.floatIso(at.b[0], at.b[1] - T * .7, '♥', '#ff6b8b'); }, R.calm ? 100 : 2300); return true; };
})(window.Z);
