/* Wildtide Zoo — all art is drawn in code here (no image files). */
(function (Z) {
  const A = Z.art = {};
  const OUT = 'rgba(38,26,20,.72)';
  let L = 1; // current outline width
  A.facing = () => DIR; // for beasts.js
  let DIR = 1; // facing while drawing an animal (the canvas is mirrored for left-facing ones)

  // volume shading: every outlined shape gets a soft top-left light and a darker underside (chunky, toy-like look)
  const HEX = /^#[0-9a-f]{6}$/i;
  const vol = (c, fill, x0, y0, x1, y1, rad) => {
    if (!A.volume || typeof fill !== 'string' || !HEX.test(fill)) return fill;
    let g; const n = parseInt(fill.slice(1), 16), luma = (.3 * (n >> 16) + .59 * ((n >> 8) & 255) + .11 * (n & 255)) / 255;
    if (luma < .3) { g = rad ? c.createRadialGradient(x0, y0, 0, x0, y0, rad) : c.createLinearGradient(x0, y0, x1, y1); const hd = A.shade(fill, .4), sd = A.shade(fill, -.1); g.addColorStop(0, hd); g.addColorStop(.2, hd); g.addColorStop(.22, fill); g.addColorStop(.66, fill); g.addColorStop(.69, sd); g.addColorStop(1, sd); return g; } /* c109 QA #2: dark coats get the cel bands too (stronger highlight, mild shadow) */ // dark coats keep their form (gorilla, chimp, panda)
    /* c107 Tap Zoo-style cel shading (owner ok): three hard tones — a highlight, the base, a shadow band — instead of a soft blur */
    const hi = A.shade(fill, .24), sh = A.shade(fill, -.22);
    if (rad) { g = c.createRadialGradient(x0, y0, 0, x0, y0, rad); g.addColorStop(0, hi); g.addColorStop(.3, hi); g.addColorStop(.32, fill); g.addColorStop(.74, fill); g.addColorStop(.77, sh); g.addColorStop(1, sh); }
    else { g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, hi); g.addColorStop(.2, hi); g.addColorStop(.22, fill); g.addColorStop(.66, fill); g.addColorStop(.69, sh); g.addColorStop(1, sh); }
    return g;
  };
  A.volume = true;
  function ell(c, x, y, rx, ry, fill, rot) {
    rx = Math.max(rx, .1); ry = Math.max(ry, .1);
    c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    c.fillStyle = vol(c, fill, x - rx * .25 * DIR, y - ry, x + rx * .15 * DIR, y + ry); /* c107: cel bands top to bottom, light from the top-left */ /* c107 Style #2: light stays top-left when the animal faces left */ c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
  }
  function ellNo(c, x, y, rx, ry, fill, rot) {
    c.beginPath(); c.ellipse(x, y, Math.max(rx, .1), Math.max(ry, .1), rot || 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
  }
  function poly(c, pts, fill, stroke) {
    c.beginPath(); c.moveTo(pts[0], pts[1]); let y0 = pts[1], y1 = pts[1], xm = 0;
    for (let i = 2; i < pts.length; i += 2) { c.lineTo(pts[i], pts[i + 1]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); }
    for (let i = 0; i < pts.length; i += 2) xm += pts[i] / (pts.length / 2);
    c.closePath(); c.fillStyle = stroke === false ? fill : vol(c, fill, xm, y0, xm, y1); c.fill(); if (stroke !== false) { c.lineWidth = L; c.strokeStyle = OUT; c.stroke(); }
  }
  function rr(c, x, y, w, h, r, fill, stroke) {
    c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = stroke === false ? fill : vol(c, fill, x, y, x + w * .3, y + h); c.fill();
    if (stroke !== false) { c.lineWidth = L; c.strokeStyle = OUT; c.stroke(); }
  }
  function eye(c, x, y, r) {
    ellNo(c, x, y, r, r * 1.15, '#1c1612');
    ellNo(c, x - r * .3 * DIR, y - r * .42, r * .4, r * .4, '#fff'); ellNo(c, x + r * .38 * DIR, y + r * .42, r * .16, r * .16, 'rgba(255,255,255,.85)'); if (r > 1.4) { c.save(); c.strokeStyle = 'rgba(38,26,20,.8)'; c.lineWidth = Math.max(1, r * .38); c.lineCap = 'round'; c.beginPath(); c.moveTo(x - r * 1.05, y - r * 1.75); c.quadraticCurveTo(x, y - r * 2.45, x + r * 1.05, y - r * 1.9); c.stroke(); c.restore(); } /* c108: a friendly brow (expressive faces) */ /* c107: glints from the top-left light, plus a small second glint (Tap Zoo-like eyes) */
  }
  function shadow(c, rx, ry) { if (A.baking) { A.bakeShadow = [rx, ry]; return; } ellNo(c, 0, 0, rx, ry, 'rgba(0,0,0,.18)'); }
  A.shade = (hex, f) => { // f<0 darker, f>0 lighter
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  /* -------- animals. (x,y) = feet. size = pixel unit. t = seconds. dir = 1 right / -1 left. moving = walking -------- */
  // c79 Style #2: near-black fur and patches are lifted to a charcoal so the brown ink still outlines legs and faces
  const INKS = new WeakMap(), lum = h => { if (typeof h !== 'string' || h[0] !== '#' || h.length !== 7) return 1; const n = parseInt(h.slice(1), 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255; };
  const lift = h => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, k = Math.max(0, .26 - (.299 * r + .587 * g + .114 * b) / 255) * 255; return '#' + [r, g, b].map(v => Math.min(255, Math.round(v + k)).toString(16).padStart(2, '0')).join(''); };
  const inkSafe = art => { let o = INKS.get(art); if (o) return o; o = art; const ks = ['b', 'a', 'face'].filter(k => lum(art[k]) < .26); if (ks.length) { o = Object.assign({}, art); for (const k of ks) o[k] = lift(art[k]); } INKS.set(art, o); return o; };
  let SHR = 0; A.SHEAR = .25;
  A.animal = (c, art, x, y, size, t, dir, moving) => {
    const u = size * art.s; L = Math.max(.9, Math.min(u * .042, 1.9)); /* c108: thinner inner lines, the baked silhouette stays heavy (varied line weight) */ // one ink weight: big single animals no longer get heavy outlines (c29 Art Style)
    c.save(); c.translate(x, y); c.scale(dir || 1, 1); DIR = dir < 0 ? -1 : 1; SHR = art.t === 'quad' ? A.SHEAR : 0; if (SHR) c.transform(1, SHR, 0, 1, 0, 0); /* c154 (c152 Style #1): quads stand on the iso diagonal (vertical shear: legs stay upright, the head end comes toward the viewer) */
    const f = A['d_' + art.t]; try { if (f) f(c, inkSafe(art), u, t, moving); } finally { DIR = 1; SHR = 0; } c.restore();
  };

  // live spout over a cached whale sprite (same geometry as the vector draw)
  A.spout = (c, art, x, y, size, t, dir, now) => {
    const bw = art.t === 'whale'; if (!bw && !art.whale && !now) return;
    const ph = (t % 6) / 6; if (ph >= .35) return;
    const u = size * art.s, h = Math.sin(ph / .35 * Math.PI) * u * .9, n = bw ? 7 : 6;
    /* c303 (council c302 Style #3): a real blow in the colours of the splashes; it had been six pale discs */
    { const g = ph / .35, bx = u * (bw ? .56 : now ? .5 : .4), by = -u * (bw ? .94 : now ? .86 : .66), H = u * .95 * Math.sin(Math.PI * Math.min(1, g * .92)), up = Math.max(0, g - .55) / .45, w = u * .1, W = u * .5 * Math.min(1, g * 2.2);
      const plume = (k, f) => { c.moveTo(-w * k * (1 - up * .8), -H * up * .7); c.bezierCurveTo(-w * k * .8, -H * .55, -W * .3 * f, -H * 1.02 * f, -W * .72, -H * .98 * f); c.bezierCurveTo(-W * 1.12 * f, -H * .94 * f, -W * 1.16 * f, -H * .62, -W * .94, -H * .5); c.bezierCurveTo(-W * .92, -H * .68, -W * .6, -H * .74, 0, -H * (.46 + up * .3)); c.bezierCurveTo(W * .5, -H * .7, W * .78, -H * .64, W * .82, -H * .46); c.bezierCurveTo(W * 1.06 * f, -H * .58, W * 1.02 * f, -H * .88 * f, W * .62, -H * .92 * f); c.bezierCurveTo(W * .26 * f, -H * .96 * f, w * k * .8, -H * .55, w * k * (1 - up * .8), -H * up * .7); c.quadraticCurveTo(0, -H * up * .7 + w * 1.1, -w * k * (1 - up * .8), -H * up * .7); c.closePath(); };
      c.save(); c.translate(x, y); c.scale(dir || 1, 1); c.translate(bx, by); c.globalAlpha = g > .8 ? (1 - g) / .2 : 1; c.lineJoin = c.lineCap = 'round';
      if (H > u * .08) { c.beginPath(); plume(1, 1); c.lineWidth = Math.max(2.4, u * .06); c.strokeStyle = '#2b86ad'; c.stroke(); c.fillStyle = '#8fd6ee'; c.fill(); c.save(); c.clip(); c.translate(-u * .035, -u * .03); c.beginPath(); plume(.5, .96); c.fillStyle = '#e6f8fd'; c.fill(); c.restore(); }
      if (g > .3) for (const [q, v, r] of [[-1.05, .3, .05], [-.7, .75, .04], [.02, .98, .045], [.72, .7, .04], [1.0, .24, .05]]) { const e = (g - .3) / .7, X = q * W * (1 + e * .35), Y = -H * v - u * .12 + e * e * u * .5; c.beginPath(); c.ellipse(X, Y, u * r * .8, u * r * 1.2, q * .5, 0, 7); c.lineWidth = Math.max(2, u * .04); c.stroke(); c.fillStyle = '#e6f8fd'; c.fill(); } }
    c.restore();
  };
  // still sprite cache for zoomed-out views (keyed by species art, size and facing)
  const SPR = new Map(), sprIds = new WeakMap(), TOPU = new WeakMap(); let sprN = 0;
  const OCEAN_ART = new Set(['cetacean', 'shark', 'whale', 'seal', 'turtle']); const WL = .95; /* c41: tank waterline height (u above the feet point) */
  const step = px => px <= .6 ? .6 : px <= 1 ? 1 : px <= 1.5 ? 1.5 : 2; // resolution steps; 1.0 so play zoom blits without resampling
  // crop a canvas to its visible pixels (drawing big mostly-transparent canvases is the main frame cost)
  const crop = cv => {
    const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let x0 = cv.width, y0 = cv.height, x1 = -1, y1 = -1;
    for (let yy = 0; yy < cv.height; yy++) for (let xx = 0; xx < cv.width; xx++) if (d[(yy * cv.width + xx) * 4 + 3] > 4) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
    if (x1 < 0) { x0 = y0 = 0; x1 = y1 = 0; }
    const out = document.createElement('canvas'); out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    out.getContext('2d').drawImage(cv, x0, y0, out.width, out.height, 0, 0, out.width, out.height); return { cv: out, x0, y0 };
  };
  A.step = step;
  // fr: 0 = standing, 1/2 = the two extreme walk poses (sin(10t) = ±1), so walkers step at play zoom
  const CROPS = new Map(), SANY = new Map(), WLC = new Map(), FOAM = new Map(); /* c174: the waterline rows of a sea sprite, in units of u, so a bake reads pixels once per animal and pose */ // SANY: latest sprite per animal+size+facing+pose at any resolution
  A.tick = 0; A.sharpN = 0; A.sharpMax = 1; A.wantL = []; A.best = new Set(); A.poseAt = -9; A.bakeMs = 0; A.baked = 0; A.firstMs = 0; A.cover = A.lack = false; A.over = () => A.baked > 0 && A.bakeMs > (A.cover ? 40 : 6); // after the first bake of a frame, stop once bakes took ~6 ms
  A.sprBy = 0;
  A.missing = (art, size, dir, px, fr) => sprIds.has(art) && SPR.has(sprIds.get(art) + '|' + Math.max(4, Math.round(size)) + '|' + (dir < 0 ? -1 : 1) + '|' + step(px) + '|0') && !SPR.has(sprIds.get(art) + '|' + Math.max(4, Math.round(size)) + '|' + (dir < 0 ? -1 : 1) + '|' + step(px) + '|' + fr); // c225: is this pose still to be drawn (its standing picture is there)
  A.sprBudget = 4; // new sprite builds allowed this frame (render resets it), so zooming across a step never hitches
  A.TOPS = {}; /* c217: heights by species, filled in beasts.js (measuring 40 animals in the first frame was a hitch) */
  const WIDEU = new Map(); A.wideU = art => { let v = WIDEU.get(art); if (v) return v; const u = 24, cv = document.createElement('canvas'); cv.width = u * 6; cv.height = u * 4; const g = cv.getContext('2d'); A.animal(g, art, u * 3, u * 3.5, u / art.s, 3, 1, false); const d = g.getImageData(0, 0, cv.width, cv.height).data; let x0 = cv.width, x1 = 0; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 90) { if (x < x0) x0 = x; if (x > x1) x1 = x; } v = Math.max(.5, (x1 - x0) / 2 / u); WIDEU.set(art, v); return v; }; // c312: half the width of an animal, in its unit
  A.topU = (art, measure) => { if (!measure && !art.kid && A.TOPS[art.k]) return A.TOPS[art.k]; if (!measure && TOPU.has(art)) return TOPU.get(art); const id = sprIds.get(art); let v = 0; if (id && !measure) for (const k of ['|1|0', '|-1|0', '|1|1', '|-1|1', '|1|2', '|-1|2']) { const cb = CROPS.get(id + k); if (cb) v = Math.max(v, 3.5 - cb[1] - .06); } if (!v) { /* c82 QA #1: measure once with a dry bake so the first frame is already the right size */ const u = 40, cv = document.createElement('canvas'); cv.width = u * 4.6; cv.height = u * 4; const g = cv.getContext('2d'); A.animal(g, art, u * 2.3, u * 3.5, u / art.s, 3, 1, false); const d = g.getImageData(0, 0, cv.width, cv.height).data; let y0 = -1; for (let yy = 0; yy < cv.height && y0 < 0; yy++) for (let xx = 0; xx < cv.width; xx++) if (d[(yy * cv.width + xx) * 4 + 3] > 4) { y0 = yy; break; } v = y0 < 0 ? 0 : 3.5 - y0 / u; } TOPU.set(art, v); return v; }; // sprite height above the feet, in u (once measured)
  A.blit = (c, e, x, y, sc) => { const sm = c.imageSmoothingEnabled; if (e.sc !== sc) c.imageSmoothingEnabled = true; c.drawImage(e.cv, x, y, e.w, e.h); c.imageSmoothingEnabled = sm; }; /* c219 (c218 QA #3): a stand-in picture of another size is always smoothed */
  // c229: a wooden tub for a sea baby: water and back rim behind it, staves and front rim before it
  A.tub = (c, x, y, T, front) => { const rx = T * .47, ry = T * .2, h = T * .2, lw = Math.max(.9, Math.min(1.7, T * .021)), ink = '#3f2614'; c.save(); c.lineWidth = lw; c.strokeStyle = ink; c.lineJoin = c.lineCap = 'round';
    if (!front) { c.fillStyle = 'rgba(60,40,20,.22)'; c.beginPath(); c.ellipse(x + T * .03, y + h + T * .02, rx * .98, ry * 1.02, 0, 0, 7); c.fill(); c.fillStyle = '#c48a4c'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3fa9dc'; c.beginPath(); c.ellipse(x, y + T * .012, rx * .88, ry * .82, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x, y + T * .012, rx * .7, ry * .6, 0, 3.6, 4.6); c.stroke(); }
    else { const wall = () => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI); c.lineTo(x - rx * .9, y + h * .9); c.ellipse(x, y + h * .9, rx * .9, ry * .95, 0, Math.PI, 0, true); c.closePath(); }; wall(); c.fillStyle = '#a86f38'; c.fill(); c.save(); wall(); c.clip(); c.fillStyle = 'rgba(70,38,14,.24)'; c.fillRect(x + rx * .3, y - ry, rx, ry * 2 + h * 2); c.lineWidth = lw * .8; c.strokeStyle = 'rgba(63,38,20,.6)'; for (const k of [-.72, -.38, 0, .38, .72]) { const q = Math.sqrt(1 - k * k) * ry; c.beginPath(); c.moveTo(x + rx * k, y + q); c.lineTo(x + rx * .92 * k, y + q + h * 1.1); c.stroke(); } c.strokeStyle = '#d9b26a'; c.lineWidth = T * .04; c.beginPath(); c.ellipse(x, y + h * .52, rx * .96, ry * .98, 0, 0, Math.PI); c.stroke(); c.restore(); wall(); c.stroke(); c.strokeStyle = '#d9a262'; c.lineWidth = T * .035; c.beginPath(); c.ellipse(x, y, rx * .965, ry * .95, 0, .06, Math.PI - .06); c.stroke(); }
    c.restore(); };
  A.topAct = art => { const id = sprIds.get(art); let v = A.topU(art); for (const k of ['|1|5', '|-1|5', '|1|6', '|-1|6']) { const cb = CROPS.get(id + k); if (cb) v = Math.max(v, 3.5 - cb[1]); } return v; }; // c246: how tall it gets in its move, in u (once that picture was drawn)
  A.has = (art, size, dir, px, fr) => SPR.has(sprIds.get(art) + '|' + Math.max(4, Math.round(size)) + '|' + (dir < 0 ? -1 : 1) + '|' + step(px) + '|' + fr); // c231: is this very picture there
  A.wlUp = (art, fr) => { const nap = art.kid && fr === 3 && art.t === 'seal', w = WLC.get(sprIds.get(art) + (nap ? '|3' : '|0')); return w ? 3.5 - (w[0] + (w[1] - w[0]) * (nap ? .74 : art.wl || .55)) : .5; }; // c229: how far the drawn waterline is above the feet, in u
  A.any = (art, size) => { const k = sprIds.get(art) + '|' + Math.max(4, Math.round(size)) + '|'; return SANY.has(k + '1|0') || SANY.has(k + '-1|0'); }; // c229: is there a standing picture at all
  A.small = (art, size) => { if (!PCW) { const q = document.createElement('canvas'); q.width = q.height = 1; PCW = q.getContext('2d'); } A.animalCached(PCW, art, 0, 0, size, 1, .6, 0, 0, 0, 1); };
  A.warm = (art, size, dir, px, fr) => { if (!PCW) { const q = document.createElement('canvas'); q.width = q.height = 1; PCW = q.getContext('2d'); } A.animalCached(PCW, art, 0, 0, size, dir, px, fr); }; let PCW = null;
  A.sprMB = () => { let n = 0; for (const e of new Set(SPR.values())) n += e.cv.width * e.cv.height * 4; return n / 1e6; };
  A.animalCached = (c, art, x, y, size, dir, px, fr = 0, dry = 0, lift = 0, want = 0) => {
    A.last = null;
    if (!sprIds.has(art)) sprIds.set(art, ++sprN);
    const sc = step(px), sz = Math.max(4, Math.round(size)), u = sz * art.s, base = sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? -1 : 1) + '|' + sc + (dry ? '|d' : ''); let k = base + '|' + fr;
    let e = SPR.get(k); if (e && A.tick - e.used > 60) { SPR.delete(k); SPR.set(k, e); } if (e) e.used = A.tick; /* c225: the map stays in order of last use */
    const ak = sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? -1 : 1) + '|';
    if (!e && !want && !A.must) { const q = SANY.get(ak + fr); if (q && q.sc > sc && q.fr === fr && q.dry === (dry ? 1 : 0) && (A.baked > 0 || A.tick % 8)) e = q; } /* c231: zooming out, a sharper picture of the same pose is drawn smaller; the exact one follows one by one, when nothing else is made in that frame */
    const nap = art.kid && fr === 3 || fr === 15 /* c282 (c281 QA #3): grown ones stood up while one zoomed */; /* c244 (c242 Art #3): after a zoom a baby stood awake under its own Zz until its sharp picture was there */ if (!e && fr && !nap && !SPR.has(base + '|0')) { fr = 0; k = base + '|0'; } /* the sharp standing picture comes before any walking pose */
    if (!e && !fr && !want) A.wantL.push([y + sz * 2, k]); const turn = !e && !fr && !want && !A.hold && A.sharpN < A.sharpMax && (!A.best || !A.best.size || A.best.has(k)); /* c225 (c224 Art #1, Style): the biggest animal in front turns sharp first */ /* c219 (c218 Art): one sharp standing picture a frame is always allowed, so the big animals do not wait for every fence and bench */
    if (!e && !turn && !A.must /* c241: asked for by a tap */ && (A.sprBudget <= 0 || A.over() || (fr && !dry && SANY.has(ak + 0) && A.tick - A.poseAt < 2) /* c217: walking poses wait their turn; c219: one every sixth frame (blinks and idle poses joined the queue) */)) { e = nap ? SANY.get(ak + fr) : (fr && SANY.get(ak + fr)) /* c225 (c224 QA #3): a soft step beats a sharp slide */ || SPR.get(base + '|0') || SANY.get(ak + 0) || SANY.get(sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? 1 : -1) + '|0'); if (!e && A.firstMs > 26) { A.miss = (A.miss || 0) + 1; return; } if (!e && sc > .6 && !want) return A.animalCached(c, art, x, y, size, dir, A.firstMs > 9 ? .6 : Math.max(.6, step(sc / 2)) /* c259 (c257 Style #1): enlarged twice at most; the smallest one only while many are still missing, it was smeared 2.5 to 3.3 times */, nap ? fr : 0 /* c245: a baby asleep too; its nest stood empty for two seconds */, dry, lift, sc); /* a small quick picture first, the sharp one in its turn */ } /* c217: an animal with no picture yet goes first (26 ms a frame of its own, whatever the ground and fences took), standing pose first */ /* it appears when its sprite is baked, a few frames later (drawing it live every frame cost more than the bake it waited for) */ // out of bakes: reuse this sprite at any resolution (zooming no longer draws herds live)
    if (!e) {
      A.sprBudget--; A.baked++; if (fr) A.poseAt = A.tick; else { A.sharpN++; A.sharpAt = A.tick; } const b0 = performance.now();
      const cv = document.createElement('canvas'); cv.width = Math.ceil(u * 4.6 * sc); cv.height = Math.ceil(u * (art.k === 'humpback' ? 4.3 /* c303: its long flipper ended in a straight cut */ : 4) * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc);
      A.baking = true; A.bakeShadow = null;
      A.look(fr === 3 || fr === 15 ? 'blink' : ''); A.gal = fr === 16 ? 1 : fr === 17 ? 2 : 0; A.nap = fr === 15 /* c280: lying down, asleep */; A.turned = fr === 8 || fr === 18 || fr === 19 /* c317: two steps towards the viewer */; A.act = fr === 5 ? .5 : fr === 9 ? .75 /* c257: on the way */ : fr === 10 ? .25 /* c259: getting up */ : fr === 11 ? .62 : fr === 6 || fr === 7 || fr === 14 ? 1 : fr === 16 || fr === 17 ? .01 : 0; A.drink = fr === 14; /* c279: 14 = drinking */ /* 7 = the leap: the full move, out of the water (c231) */ try { A.animal(g, art, u * 2.3, u * 3.5 - (fr === 15 ? sz * .045 : 0) /* c282: the near paws lie in front of the body; without this the two biggest bears ran over the lower edge */, sz, fr === 1 || fr === 18 ? Math.PI / 20 : fr === 2 || fr === 19 ? 3 * Math.PI / 20 : fr === 12 ? Math.PI / 60 : fr === 13 ? 7 * Math.PI / 60 /* c265: half a step */ : fr === 4 ? 3.8 : 3, dir, fr === 1 || fr === 2 || fr === 12 || fr === 13 || fr === 18 || fr === 19); } finally { A.baking = false; A.gal = 0; A.look(''); A.act = 0; A.turned = false; A.drink = false; A.nap = false; } /* c219: 3 = a blink, 4 = the other idle pose */ // t=3: spout phase is off, the spout is drawn live by A.spout
      let wlY = 0; const sea = (OCEAN_ART.has(art.t) || art.wade && !art.kid /* c276: the crocodile in its pool */) && !dry && fr !== 7, fx = u * 2.3 * sc, fy = u * 3.5 * sc;
      if (sea) { // half-submerged: tint the lower body, then a foam ring at the waterline
        g.setTransform(1, 0, 0, 1, 0, 0); const nap = art.kid && fr === 3 && art.t === 'seal', wk = sprIds.get(art) + (nap ? '|3' : '|0') /* one waterline for every pose; c229: but a pup asleep lies flat */, us0 = u * sc; let ya = -1, yb = -1; const wc = WLC.get(wk); if (wc) { ya = Math.round(wc[0] * us0); yb = Math.round(wc[1] * us0); } else { const dd = g.getImageData(0, 0, cv.width, cv.height).data; for (let yy = 0; yy < cv.height && ya < 0; yy++) for (let xx = 3; xx < cv.width * 4; xx += 16) if (dd[yy * cv.width * 4 + xx] > 8) { ya = yy; break; } for (let yy = cv.height - 1; yy >= 0 && yb < 0; yy--) for (let xx = 3; xx < cv.width * 4; xx += 16) if (dd[yy * cv.width * 4 + xx] > 8) { yb = yy; break; } if (ya >= 0) WLC.set(wk, [ya / us0, yb / us0]); } /* c174 (perf): rows read once per animal and pose (facing does not move them) */ wlY = ya < 0 ? fy - u * WL * sc : ya + (yb - ya) * (nap ? .74 : art.wl || .55); const wl = wlY; /* c41: waterline 55% down the body, whatever the species' float height */ g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(58,166,214,0)'; /* c41 Style #1: waterline at mid-body; c109 Art #1: no tint here, one tint pass later (no double wash) */ g.fillRect(0, wl, cv.width, cv.height); g.globalCompositeOperation = 'source-over';
      }
      // bold silhouette: stamp the sprite 8 times around, fill that dark, then put the sprite back on top
      const r = Math.min(2.4, Math.max(1.6, u * .05)) * sc /* c89 Style #2: one ink weight for big and small */, ol = document.createElement('canvas'); ol.width = cv.width; ol.height = cv.height; const og = ol.getContext('2d'), kb0 = CROPS.get(sprIds.get(art) + '|' + (dir < 0 ? -1 : 1) + '|0'); if (kb0) { const m = fr >= 5 ? art.k === 'giraffe' ? 1.2 /* c296: it steps back as it bends */ : .8 : art.kid && fr === 3 ? 1.2 /* c229: asleep it lies down, much wider than it sits */ : (art.run || art.kid && A.APES.has(art.k)) && (fr === 1 || fr === 2 || art.kid && (fr === 12 || fr === 13)) ? .8 /* c276: the meerkat runs on four legs, much longer than it stands */ : .3 /* c227: a move may reach further (a ball in the air was cut) */, q = u * sc; og.beginPath(); const mt = fr >= 5 ? art.wade ? 2.4 /* c296: a crocodile out of the water */ : 1.5 : m; /* c236: a bear that stands up is twice as tall (its head was cut) */ og.rect((kb0[0] - m) * q, (kb0[1] - mt) * q, (kb0[2] - kb0[0] + 2 * m) * q, (kb0[3] - kb0[1] + m + mt) * q); og.clip(); } /* c217: only the animal's own box, not the whole canvas */
      for (let k8 = 0; k8 < 8; k8++) og.drawImage(cv, Math.cos(k8 * Math.PI / 4) * r, Math.sin(k8 * Math.PI / 4) * r);
      og.globalCompositeOperation = 'source-in'; og.fillStyle = '#2b1b12'; og.fillRect(0, 0, ol.width, ol.height); og.globalCompositeOperation = 'source-over'; og.drawImage(cv, 0, 0);
      if (sea) { const wl = wlY, ink = document.createElement('canvas'); ink.width = ol.width; ink.height = ol.height; ink.getContext('2d').drawImage(ol, 0, 0);
        // c222 (c221 Style #1): one foam arc where each part of the body meets the water (body, tail), as wide as that part; measured once per animal, facing and pose
        const fk = sprIds.get(art) + '|' + (dir < 0 ? -1 : 1) + '|' + fr, us1 = u * sc; let runs = FOAM.get(fk); if (!runs) { runs = []; const rw = og.getImageData(0, Math.max(0, Math.round(wl) - 1), ol.width, 1).data; let st = -1; for (let xx = 0; xx <= ol.width; xx++) { const on = xx < ol.width && rw[xx * 4 + 3] > 60; if (on && st < 0) st = xx; if (!on && st >= 0) { if (xx - st > .08 * us1) runs.push([st / us1, xx / us1]); st = -1; } } FOAM.set(fk, runs); }
        const arcs = runs.map(([a0, b0]) => { const w = ((b0 - a0) / 2 + .09) * us1; return [(a0 + b0) / 2 * us1, w, Math.min(.15 * us1, w * .3)]; }); /* c225 (c224 Style #3): the blue starts on the foam's own curve, so there is one waterline, not two */
        og.save(); og.beginPath(); og.moveTo(0, wl); for (const [cxx, w, hh] of arcs) { og.lineTo(cxx - w, wl); og.ellipse(cxx, wl, w, hh, 0, Math.PI, 0, true); } og.lineTo(ol.width, wl); og.lineTo(ol.width, ol.height); og.lineTo(0, ol.height); og.closePath(); og.clip(); og.clearRect(0, wl, ol.width, ol.height); og.drawImage(ink, 0, 0); og.globalCompositeOperation = 'source-atop'; og.fillStyle = 'rgba(30,128,190,.55)'; /* c222 (c221 Style #1): a solid, blue body under water */ og.fillRect(0, wl, ol.width, ol.height); og.globalCompositeOperation = 'destination-out'; og.fillStyle = 'rgba(0,0,0,.08)'; og.fillRect(0, wl, ol.width, ol.height); /* (the reef showed through the animals) */ og.globalCompositeOperation = 'source-over'; og.restore(); /* c87 Style #2 / Art #3: a solid body under water, tinted by the water, ink kept */ /* c53 Style #1: faint ink and form under water, not a pale ghost */ /* no ink under water: the body shows through as a soft shape */
        og.lineCap = 'round'; for (const [cxx, w, hh] of arcs) { for (const [lw, col, dy] of [[.11, 'rgba(255,255,255,.28)', .035], [.05, '#effbff', 0]]) { og.lineWidth = Math.max(1.6, us1 * lw); og.strokeStyle = col; og.beginPath(); og.ellipse(cxx, wl + dy * us1, w, hh, 0, .06, Math.PI - .06); og.stroke(); } } } /* ripple arcs at the waterline, no dark blob */
      og.globalCompositeOperation = 'destination-over';
      const shB = !sea && A.bakeShadow ? [A.bakeShadow[0] * .9, A.bakeShadow[0] * .4, -A.bakeShadow[0] * .1, A.bakeShadow[2] || 0] : null; /* c135 (c134 Style #1): an iso-round ground shadow (was a thin sliver .19 tall), centred a little above the front feet so both rows stand on it */ /* c116 Art #1: the shadow is drawn live on the ground, not baked into the sprite */
      og.globalCompositeOperation = 'source-over';
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(ol, 0, 0);
      // crop to the visible pixels: drawing big mostly-transparent canvases was the main frame cost
      // the box is measured once per animal+facing (pixel readback is slow) and reused, in units of u, for every size and pose
      const cf = fr === 3 && !art.kid ? 0 : fr /* c229: a sleeping baby lies down, so it has a box of its own */, ck = sprIds.get(art) + '|' + (dir < 0 ? -1 : 1) + '|' + cf, us = u * sc; let x0, y0, x1, y1, cb = CROPS.get(ck); // per pose: hop frames reach higher
      if (!cb) { const mb = CROPS.get(sprIds.get(art) + '|' + (dir < 0 ? 1 : -1) + '|' + cf); if (mb) { const m2 = .05; cb = [4.6 - mb[2] - m2, mb[1], 4.6 - mb[0] + m2, mb[3]]; CROPS.set(ck, cb); } } /* c174 (perf): the other facing is the mirror (the sprite turns about the canvas middle, 2.3u), so a pixel readback is done once per pose, not per facing */
      if (cb) { x0 = Math.max(0, Math.floor(cb[0] * us) - 2); y0 = Math.max(0, Math.floor(cb[1] * us) - 2); x1 = Math.min(cv.width - 1, Math.ceil(cb[2] * us) + 2); y1 = Math.min(cv.height - 1, Math.ceil(cb[3] * us) + 2); }
      else {
        const d = g.getImageData(0, 0, cv.width, cv.height).data; x0 = cv.width; y0 = cv.height; x1 = -1; y1 = -1;
        for (let yy = 0; yy < cv.height; yy++) for (let xx = 0; xx < cv.width; xx++) if (d[(yy * cv.width + xx) * 4 + 3] > 4) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
        if (x1 < 0) { x0 = y0 = 0; x1 = y1 = 0; }
        const m = .06 * us; CROPS.set(ck, [(x0 - m) / us, (y0 - m) / us, (x1 + m) / us, (y1 + m) / us]); // margin for walk poses
        x0 = Math.max(0, Math.floor(x0 - m)); y0 = Math.max(0, Math.floor(y0 - m)); x1 = Math.min(cv.width - 1, Math.ceil(x1 + m)); y1 = Math.min(cv.height - 1, Math.ceil(y1 + m));
      }
      const cw = x1 - x0 + 1, ch = y1 - y0 + 1, out = document.createElement('canvas'); out.width = cw; out.height = ch;
      out.getContext('2d').drawImage(cv, x0, y0, cw, ch, 0, 0, cw, ch);
      e = { sc, cv: out, ox: u * 2.3 - x0 / sc, oy: u * 3.5 - y0 / sc, w: cw / sc, h: ch / sc, sh: shB, fr, dry: dry ? 1 : 0, used: A.tick, ak: ak + fr, by: cw * ch * 4 }; SPR.set(k, e); A.sprBy += e.by; while (A.sprBy > 120e6 && SPR.size > 1) { const [k0, e0] = SPR.entries().next().value; if (e0 === e) break; SPR.delete(k0); A.sprBy -= e0.by; if (SANY.get(e0.ak) === e0) SANY.delete(e0.ak); } /* c225 (c224 QA #3): a limit in bytes, not in pictures; the least used go first */ if (!SANY.has(ak + 0)) A.firstMs += performance.now() - b0; SANY.delete(ak + fr); SANY.set(ak + fr, e); if (SANY.size > 600) SANY.delete(SANY.keys().next().value); A.bakeMs += performance.now() - b0;
    }
    if (e.sh) { const k = Math.max(.55, 1 - lift / Math.max(1, size * .9)); c.fillStyle = 'rgba(38,52,30,' + (.27 * k).toFixed(3) + ')'; c.beginPath(); c.ellipse(x + e.sh[0] * .1 + (e.sh[3] || 0) * (dir < 0 ? -1 : 1), y + lift + (e.sh[2] || 0) * k + (e.sh[3] || 0) * (art.t === 'quad' ? A.SHEAR : 0), e.sh[0] * k, e.sh[1] * k, art.t === 'quad' ? Math.atan(A.SHEAR) * (dir < 0 ? -1 : 1) : 0, 0, 7); c.fill(); } /* c154: a quad's shadow follows its sheared body */ /* stays on the ground and shrinks while the animal is in the air */
    A.last = { e, x, y }; /* c219: what was drawn, for taps */
    A.blit(c, e, x - e.ox, y - e.oy, want || sc);
  };

  /* -------- habitat ground fill (top of a habitat) -------- */
  const GROUND = {
    grass: ['#8fcf63', '#7cc152'], pond: ['#8fcf63', '#7cc152'], dirt: ['#d6ab78', '#c39566'], snow: ['#c3dcec', '#aecbe0'] /* c125 Style #3: cool packed snow, so white coats read by value */,
    sand: ['#f0d79c', '#e4c584'], savanna: ['#d3c76e', '#bdae55'] /* c219: sun-dried grass (the olive read as mud) */, bamboo: ['#86c66a', '#74b25a'], jungle: ['#66b85c', '#539f4e'], clay: ['#cd7f54', '#b76944'], sage: ['#a7b45a', '#92a04a'], steppe: ['#a7b45a', '#92a04a'] /* the same grass at home: cheetah and giraffe were the two animals closest to their own floor */, river: ['#c39462', '#ae7d4e'] /* c276 (c275 Art #1, Style #1): the floors of Amber Island. Its animals are tan, on sand and dirt they sank into the ground */,
    water: ['#5cc4e6', '#4bb4da'], deep: ['#3a93c9', '#2f82b8'],
  }; A.GROUND = GROUND;
  A.habitat = (c, sp, x, y, w, h, T, t, seed, wild) => {
    L = Math.max(1, T * .03); const g = A.ground ? A.ground(sp.ground, sp) /* c337 */ : GROUND[sp.ground] || GROUND.grass, W = w * T, H = h * T, pad = T * .12;
    rr(c, x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25, g[0], false);
    c.save(); c.beginPath(); c.roundRect(x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25); c.clip();
    let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    if (sp.zone === 'ocean') { // a tank on land: tiled stone rim, shallow-to-deep water, coral and weed, caustics (all baked)
      const deep = sp.ground === 'deep', rim = T * .2;
      c.fillStyle = '#e8e2d6'; c.fillRect(x, y, W, H); /* c71 Style #3: warm paving stone, not cold grey */
      c.strokeStyle = '#cfc6b4'; c.lineWidth = 2; for (let k = x; k < x + W; k += T * .5) { c.beginPath(); c.moveTo(k, y); c.lineTo(k, y + H); c.stroke(); } for (let k = y; k < y + H; k += T * .5) { c.beginPath(); c.moveTo(x, k); c.lineTo(x + W, k); c.stroke(); }
      c.strokeStyle = '#9fb0bc'; c.lineWidth = 3; c.beginPath(); c.roundRect(x + pad + rim, y + pad + rim, W - (pad + rim) * 2, H - (pad + rim) * 2, T * .2); c.stroke();
      c.beginPath(); c.roundRect(x + pad + rim, y + pad + rim, W - (pad + rim) * 2, H - (pad + rim) * 2, T * .2); c.clip();
      const lg = c.createRadialGradient(x + W * .42, y + H * .42, 0, x + W / 2, y + H / 2, Math.max(W, H) * .62);
      lg.addColorStop(0, deep ? '#4fc0e4' : '#7be0ee'); lg.addColorStop(.55, deep ? '#2b93cc' : '#3fb6de'); lg.addColorStop(1, deep ? '#175f9c' : '#2384bd'); c.fillStyle = lg; c.fillRect(x, y, W, H);
      for (let i = 0; i < 3; i++) { const px = x + W * (.24 + i * .26 + rnd() * .06), py = y + H * (.3 + rnd() * .4); ellNo(c, px, py, W * (.1 + rnd() * .05), H * (.07 + rnd() * .04), 'rgba(255,240,196,.3)'); } // pale sand on the bottom
      { c.lineCap = 'round'; c.lineJoin = 'round'; const n = w * 3, m = h * 3; for (const [al, lw] of [[.16, 5], [.3, 2]]) { c.strokeStyle = 'rgba(226,252,255,' + al + ')'; c.lineWidth = lw; let q = seed * 9301 + 777; const rr2 = () => ((q = (q * 9301 + 49297) % 233280) / 233280); c.beginPath(); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const px = x + (i + .2 + rr2() * .6) * W / n, py = y + (j + .2 + rr2() * .6) * H / m, a = rr2() * 6.28, l = T * (.1 + rr2() * .1); if (rr2() < .42) continue; c.moveTo(px - Math.cos(a) * l, py - Math.sin(a) * l); c.quadraticCurveTo(px + Math.sin(a) * l * .5, py - Math.cos(a) * l * .5, px + Math.cos(a) * l, py + Math.sin(a) * l); } c.stroke(); } } // light nets on the water
    } else {
      // lit patch top-left, then ground-specific texture, a worn gate patch, and a dark rim under the fence (all baked)
      const lg = c.createRadialGradient(x + W * .3, y + H * .3, 0, x + W * .3, y + H * .3, Math.max(W, H) * .6); lg.addColorStop(0, A.shade(g[0], .12)); lg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = lg; c.fillRect(x, y, W, H);
      const gr = sp.ground;
      for (let i = 0; i < w * h * 2.2; i++) { const px = x + rnd() * W, py = y + rnd() * H, k = i % 3, R0 = T * (.24 + rnd() * .24), col = k === 0 ? A.shade(g[0], .13) : k === 1 ? A.shade(g[1] || g[0], -.05) : A.shade(g[0], -.05); for (const [dx, dy, q] of [[0, 0, 1], [R0 * .7, R0 * .2, .66], [-R0 * .6, R0 * .3, .56]]) ellNo(c, px + dx, py + dy, R0 * q, R0 * q * .62, col); } /* c219: painted patches in clumps */
      const blade = (px, py, col, s) => { c.fillStyle = col; for (const [a, l] of [[-.55, .8], [0, 1.1], [.5, .85]]) { c.beginPath(); c.moveTo(px - 2.2 * s, py); c.quadraticCurveTo(px + a * 4 * s, py - 5 * s * l, px + a * 10 * s, py - 10 * s * l); c.quadraticCurveTo(px + a * 6 * s + 1.5 * s, py - 4 * s, px + 2.2 * s, py); c.fill(); } }, dot = (px, py, r, col, li) => { ellNo(c, px, py + r * .25, r * 1.12, r * .82, 'rgba(60,40,25,.35)'); ellNo(c, px, py, r, r * .7, col); ellNo(c, px - r * .25, py - r * .2, r * .45, r * .26, li); };
      for (let i = 0; i < w * h * 3.4; i++) { const px = x + pad * 2 + rnd() * (W - pad * 4), py = y + pad * 2 + rnd() * (H - pad * 4), q = rnd();
        if (gr === 'clay') q < .55 ? dot(px, py, T * (.03 + rnd() * .035), '#a4583a', '#eeb08c') : q < .74 ? blade(px, py, '#e3b44e', .9) : ellNo(c, px, py, T * .1, T * .05, '#bf7049'); else if (gr === 'sage' || gr === 'steppe') blade(px, py, q < .5 ? '#7f8d3c' : q < .82 ? '#cbd384' : '#d9b354', 1.0); else if (gr === 'river') q < .6 ? dot(px, py, T * (.03 + rnd() * .03), '#9a6c42', '#e2bd8c') : blade(px, py, '#8fa047', .9); else if (gr === 'dirt') q < .55 ? dot(px, py, T * (.03 + rnd() * .035), '#b88d60', '#e6cba4') : q < .72 ? blade(px, py, '#8fae4c', .8) : ellNo(c, px, py, T * .1, T * .05, '#c89c6c');
        else if (gr === 'sand') { if (q < .45) { c.strokeStyle = '#d7b673'; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(px - T * .16, py); c.quadraticCurveTo(px - T * .06, py - T * .06, px, py); c.quadraticCurveTo(px + T * .07, py + T * .05, px + T * .16, py - T * .01); c.stroke(); } else if (q < .75) dot(px, py, T * .035, '#d9b272', '#fff1cc'); else if (q < .85) blade(px, py, '#9fb04e', .8); }
        else if (gr === 'savanna') blade(px, py, q < .5 ? '#a59a3f' : q < .8 ? '#e9dd8c' : '#8f9a3c', 1.05);
        else if (gr === 'snow') { if (q < .5) { ellNo(c, px + 2, py + 4, T * .17, T * .075, '#9fbfd8'); ellNo(c, px, py, T * .17, T * .075, '#f3fafe'); } else if (q < .75) { c.strokeStyle = '#8fb3cd'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(px - T * .1, py); c.lineTo(px, py - T * .04); c.lineTo(px + T * .06, py + T * .03); c.stroke(); } else ellNo(c, px, py, 2.4, 2, '#ffffff'); }
        else { blade(px, py, A.shade(g[0], q < .6 ? -.2 : .22), gr === 'jungle' ? 1.25 : .95); if (q > .86 && gr !== 'jungle') { const col = ['#ffffff', '#ffd84a', '#ff9ab8'][i % 3]; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283; ellNo(c, px + 8 + Math.cos(a) * 3.2, py + 2 + Math.sin(a) * 2.6, 2.4, 2, col); } ellNo(c, px + 8, py + 2, 1.7, 1.5, col === '#ffd84a' ? '#d9791e' : '#ffc02e'); } if (gr === 'jungle' && q < .2) { ellNo(c, px + 8, py + 3, T * .09, T * .035, sp.isle ? '#6f9440' : '#3d8f45', .5); ellNo(c, px - 5, py + 5, T * .08, T * .03, sp.isle ? '#7a9f46' : '#489c4c', -.4); } }
      }
      if (gr === 'savanna') A.water(c, x + W * .7, y + H * .68, W * .16, H * .1, '#c9a86a');
      ellNo(c, x + W * .82, y + H * .82, W * .14, H * .1, A.shade(g[0], .1));
      c.save(); c.globalAlpha = .35; c.strokeStyle = A.shade(g[1], -.3); c.lineWidth = T * .28; c.beginPath(); c.roundRect(x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25); c.stroke(); c.restore();
      if (gr === 'river') A.river(c, x, y, W, H, T, seed);
      if (sp.ground === 'pond') A.water(c, x + W * .74, y + H * .3, W * .24, H * .22, A.shade(g[0], -.25)); /* c118 Style #3: off the animal's home spot (right corner) */
      { /* c339 (council c335 Advocate #2b, on their draft): the year had ended at the fence. Drifts of snow along the edge of the floor, over it a thin veil; fallen leaves; petals. Sand, clay and ice stay as they are */ const S = !sp.isle && A.sea ? A.sea() : 0; if (S && /^(grass|pond|bamboo|jungle|savanna|dirt|sage|steppe)$/.test(gr)) { let q0 = seed * 7907 + 13; const rs = () => ((q0 = (q0 * 9301 + 49297) % 233280) / 233280);
        if (S === 2) { c.fillStyle = 'rgba(214,231,240,.42)'; c.fillRect(x, y, W, H); for (let i = 0; i < w * h * 3; i++) { const e = i % 2 ? 0 : 1, a = rs(), px = e ? x + a * W : x + (rs() < .5 ? .05 + rs() * .16 : .8 + rs() * .16) * W, py = e ? y + (rs() < .6 ? .05 + rs() * .16 : .82 + rs() * .14) * H : y + a * H, r = T * (.2 + rs() * .26); ellNo(c, px + 2, py + 5, r, r * .6, '#bcd4e0'); ellNo(c, px, py, r, r * .58, '#f4fafd'); ellNo(c, px + r * .6, py + r * .12, r * .6, r * .38, '#f4fafd'); } }
        else for (let i = 0; i < w * h * (S === 1 ? 8 : 5); i++) { /* most of them along the edge, the middle is the animal's */ const u = rs(), v = rs(), edge = i % 3 !== 0, px = x + (edge && i % 2 ? (rs() < .5 ? .05 + u * .2 : .75 + u * .2) : .06 + u * .88) * W, py = y + (edge && !(i % 2) ? (rs() < .5 ? .05 + v * .2 : .75 + v * .2) : .06 + v * .88) * H, col = A.seaLeaf('fall')[i % 3], k = S === 1 ? .075 : .05; c.save(); c.translate(px, py); c.rotate(rs() * 6.3); ellNo(c, 1, 2, T * k, T * k * .48, 'rgba(60,40,20,.24)'); ellNo(c, 0, 0, T * k, T * k * .48, col); c.restore(); } } }
      if (sp.ground === 'snow') A.water(c, x + W * .76, y + H * .62, W * .18, H * .13, '#c8dff0', 1); /* c118: off the animal's spot; c119 QA #1: clear of both boulder spots too */
    }
    c.restore();
    if (wild) { /* no cut stone round a savanna: a bank of red earth with a loose rim */ const N = 72, pt = (k, d, am) => { const a = k / N * Math.PI * 2, co = Math.cos(a), si = Math.sin(a), q = 1 + am * (Math.sin(a * 5 + seed) + .7 * Math.sin(a * 9 + seed * 2)); return [x + W / 2 + Math.sign(co) * Math.pow(Math.abs(co), .3) * (W / 2 - d) * q, y + H / 2 + Math.sign(si) * Math.pow(Math.abs(si), .3) * (H / 2 - d) * q]; }, go = (d, am, rev) => { for (let k = 0; k <= N; k++) { const q = pt(rev ? N - k : k, d, am); k || rev ? c.lineTo(...q) : c.moveTo(...q); } }; c.save(); c.lineJoin = 'round'; for (const [d0, d1, col] of [[T * .1, T * .3, '#8a4a2c'], [T * .12, T * .28, '#c9744a'], [T * .13, T * .19, '#e09a6c']]) { c.beginPath(); go(d0, .006); c.closePath(); const Q = []; for (let k = N; k >= 0; k--) Q.push(pt(k, d1, .014)); Q.forEach((q, n) => n ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fillStyle = col; c.fill('evenodd'); } c.restore(); } else if (sp.zone !== 'ocean') {
      const kw = T * .13, ki = pad + T * .12 /* just inside the fence line (.14 T) so it shows */; c.save(); c.lineJoin = 'round'; c.beginPath(); c.roundRect(x + ki, y + ki, W - ki * 2, H - ki * 2, T * .18);
      c.strokeStyle = OUT; c.lineWidth = kw + L * 2; c.stroke(); c.strokeStyle = '#ddd2bb'; c.lineWidth = kw; c.stroke();
      c.strokeStyle = '#b8aa8e'; c.lineWidth = Math.max(1, L * .7); c.setLineDash([Math.max(1, L * .7), T * .3]); c.lineCap = 'butt'; c.lineWidth = kw; c.stroke(); c.restore(); }
  };
  // c40 Style #2: one water material for every pool (tank floors use the same colours): bank ring, deep-to-light fill, highlight, wave squiggles
  A.water = (c, cx, cy, rx, ry, bank, ice) => {
    ellNo(c, cx, cy + ry * .08, rx * 1.12, ry * 1.16, ice ? '#ffffff' : bank);
    const lg = c.createRadialGradient(cx - rx * .2, cy - ry * .2, 0, cx, cy, Math.max(rx, ry));
    lg.addColorStop(0, ice ? '#5fb8e0' : '#2f94c9'); lg.addColorStop(.7, '#3aa6d6'); lg.addColorStop(1, '#7fdcf0');
    c.fillStyle = lg; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fill(); c.strokeStyle = OUT; c.lineWidth = L; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = Math.max(1.5, rx * .06); c.lineCap = 'round';
    c.beginPath(); c.ellipse(cx, cy, rx * .8, ry * .72, 0, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
    for (const [fx, fy] of [[.15, .2], [-.3, .35]]) { const qx = cx + rx * fx, qy = cy + ry * fy, w = rx * .22; c.beginPath(); c.moveTo(qx - w, qy); c.quadraticCurveTo(qx - w / 2, qy - ry * .12, qx, qy); c.quadraticCurveTo(qx + w / 2, qy - ry * .12, qx + w, qy); c.stroke(); }
  };
  // c276 (c275 Art #2): a pool that fills the pen up to a muddy bank, for an animal that lives in it
  A.river = (c, x, y, W, H, T, seed) => { const cx = x + W / 2, cy = y + H / 2, ph = seed * 1.7, path = (d, wob) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2, co = Math.cos(a), si = Math.sin(a), k = 1 + wob * (Math.sin(a * 3 + ph) + .6 * Math.sin(a * 5 + ph * 2)), px = cx + Math.sign(co) * Math.pow(Math.abs(co), .46) * (W / 2 - d) * k, py = cy + Math.sign(si) * Math.pow(Math.abs(si), .46) * (H / 2 - d) * k; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); };
    path(T * .27, .012); c.fillStyle = '#8f6540'; c.fill(); path(T * .39, .012); const lg = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .56); lg.addColorStop(0, '#2f94c9'); lg.addColorStop(.62, '#3aa6d6'); lg.addColorStop(1, '#8fe0ee'); c.fillStyle = lg; c.fill(); c.strokeStyle = OUT; c.lineWidth = L; c.stroke();
    c.save(); path(T * .44, .012); c.clip(); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = Math.max(1.5, T * .035); for (const [fx, fy] of [[.3, .24], [.7, .3], [.24, .62], [.52, .5], [.76, .7], [.46, .82]]) { const qx = x + W * fx, qy = y + H * fy, w = T * .2; c.beginPath(); c.moveTo(qx - w, qy); c.quadraticCurveTo(qx - w / 2, qy - T * .08, qx, qy); c.quadraticCurveTo(qx + w / 2, qy - T * .08, qx + w, qy); c.stroke(); } c.restore(); };
  // land ground never changes: draw it once per habitat (and resolution step), then blit. Ocean ripples animate, so they stay live.
  const HGC = new Map();
  A.habitatCached = (c, sp, x, y, w, h, T, t, seed, px) => {
    const sc = step(px), k = sp.id + '|' + w + '|' + h + '|' + seed + '|' + T + '|' + sc;
    let cv = HGC.get(k);
    if (!cv) { cv = document.createElement('canvas'); cv.width = Math.ceil(w * T * sc); cv.height = Math.ceil(h * T * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc); A.habitat(g, sp, 0, 0, w, h, T, 0, seed); if (HGC.size > 150) HGC.clear(); HGC.set(k, cv); }
    c.drawImage(cv, x, y, w * T, h * T);
  };
  // upright props standing in a pen (iso view): (x,y) = the prop's base point in screen px, s = scale
  A.prop = () => {}; // drawn in scenery.js (plants, stones) and objects.js (toys, food)
  const PRC = new Map();
  A.propCached = (c, kind, x, y, s, px) => {
    const own = /^(lilies|reeds)$/.test(kind) /* c348: they have a winter of their own */, cold = A.sea && A.sea() === 2, win = cold && !own && !/^(floe|iceberg|boulder)$/.test(kind), sc = step(px), k = kind + '|' + Math.round(s) + '|' + sc + (win || cold && own ? '~W' : ''), m = s * 1.6;
    let e = PRC.get(k);
    if (!e) { const cv = document.createElement('canvas'); cv.width = Math.ceil(m * 2 * sc); cv.height = Math.ceil(m * 2 * sc); const g = cv.getContext('2d'); g.scale(sc, sc); A.prop(g, kind, m, m * 1.5, s, 0); if (win) A.snowOn(cv, sc * s, kind === 'acacia' ? 1.9 : kind === 'frame' || kind === 'bamboo' ? 1 : 1.5);
      const b = crop(cv); e = { cv: b.cv, ox: m - b.x0 / sc, oy: m * 1.5 - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; PRC.set(k, e); }
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
  };
  A.PROPS3 = { grass: 'hay', dirt: 'hay', savanna: 'hay', sand: 'hay', snow: 'floe', jungle: 'frame', bamboo: 'frame', pond: 'lilies', clay: 'hay', sage: 'hay', steppe: 'hay', river: 'lilies' }; // c143: the ★4 prop
  A.PROPS2 = { snow: 'boulder', savanna: 'rock', sand: 'log', bamboo: 'rock', jungle: 'bush2', dirt: 'log', grass: 'log', pond: 'reeds', clay: 'log', sage: 'bush2', steppe: 'rock', river: 'reeds' };
  A.PROPS = { snow: 'iceberg', savanna: 'acacia', sand: 'rock', bamboo: 'bamboo', jungle: 'log', dirt: 'rock', water: 'boulder', clay: 'redrock', sage: 'redrock', steppe: 'acacia', river: 'redrock' };
  A.fence = (c, x, y, w, h, T, ocean) => {
    const pad = T * .12, col = ocean ? '#e8e2d6' : '#9b6a3c', top = ocean ? '#ffffff' : '#c08a52';
    c.lineWidth = T * .06; c.strokeStyle = col;
    c.beginPath(); c.roundRect(x + pad, y + pad, w * T - pad * 2, h * T - pad * 2, T * .25); c.stroke();
    c.lineWidth = T * .025; c.strokeStyle = top; c.stroke();
    for (let i = 0; i <= w; i++) for (const yy of [y + pad, y + h * T - pad]) {
      const xx = Math.min(Math.max(x + i * T, x + pad + 3), x + w * T - pad - 3);
      rr(c, xx - T * .045, yy - T * .12, T * .09, T * .16, 2, col);
    }
  };

  /* -------- decor & buildings. (x,y) = top-left px of footprint -------- */
  const DGC = new Map(), STATIC_DECOR = new Set(['bin', 'sweeper', 'tree', 'flowers', 'bush', 'bench', 'arch', 'statue', 'palm', 'lamp', 'mangrove', 'turtlenest', 'palmgrove', 'fountain', 'rainbow', 'lighthouse', 'gstatue', 'lilypond', 'rosemaze', 'giantoak', 'waterfall', 'balloon', 'butterbed', 'stonering', 'waterhole', 'bed_siva', 'bed_ebird', 'bed_sabre' /* c306 */, 'hedge', 'wall', 'steps', 'gpond', 'topiary', 'tulips', 'cactbed' /* c318 */, 'acaciat', 'aloe', 'mound', 'baobab' /* c315: the pieces of Amber Island had been forgotten: twelve aloes cost 2,000 clips a frame, 15 instead of 50 frames a second on a wide screen */]) /* c55: palms and lamps baked (live palms cost ~10 fps at zoom 1) */;
  // c336 (council c335 Art #1): snow lies on what is open to the sky: the upper edge of a baked picture, just under its ink line, turns white. One rule for bench, lamp, statue, arch, hut and Trophy, and only when a picture is baked
  A.snowOn = (cv, u, m = 1) => { const ink = Math.max(1, u * .022), d = u * .062 * m, g = cv.getContext('2d'), q = document.createElement('canvas'); q.width = cv.width; q.height = cv.height; const k = q.getContext('2d'); k.drawImage(cv, 0, ink); k.globalCompositeOperation = 'destination-out'; for (const [x, y] of [[0, d + ink], [-d * .5, d * .8 + ink], [d * .5, d * .8 + ink]]) k.drawImage(cv, x, y); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#f4fafd'; k.fillRect(0, 0, q.width, q.height); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .55; g.drawImage(q, 0, ink * .9); g.globalAlpha = 1; g.drawImage(q, 0, 0); g.restore(); };
  const NOSNOW = /^(arch|tree|bush|mangrove|flowers|rosemaze|hedge|topiary|giantoak|lilypond|gpond|steps|rainbow|fountain|butterbed|tulips)$/; // these have a winter of their own, or are water and light
  A.decorCached = (c, idv, x, y, T, t, px) => {
    const [id, vs] = idv.split(':'), v = +vs || 0, sea = A.sea ? A.sea() : 0; if (sea && (sea === 2 || /^(tree|bush|mangrove|flowers|giantoak|rosemaze|waterfall|stonering|balloon|lilypond|hedge|topiary|tulips|arch|butterbed)$/.test(id))) idv += '~' + sea; if (A.wet && /^(acaciat|scrub)$/.test(id) && A.wet()) idv += '~R'; /* c337 */ // c335: a picture for each season
    if (!STATIC_DECOR.has(id) && !id.startsWith('gs_')) return A.decor(c, id, x, y, T, t); /* c151: gold statues are baked too */
    const d = Z.DC[id], sc = step(px), k = idv + '|' + T + '|' + sc, mx = T * (d.w > 2 ? 1 : .5), my = T * 1.2;
    let e = DGC.get(k); if (!e) for (const q of [1, 1.5, 2]) if (q > sc && (e = DGC.get(idv + '|' + T + '|' + q))) break; /* c231: a sharper picture is only drawn smaller */
    if (!e && (A.sprBudget <= 0 || A.over())) e = DGC.get(idv + '|' + T + '|any');
    if (!e) { A.sprBudget--; A.baked++; const b0 = performance.now(), cv = document.createElement('canvas'); cv.width = Math.ceil((d.w * T + mx * 2) * sc); cv.height = Math.ceil((d.h * T + my + T * .3) * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc); A.noBox = /^gs_|statue$/.test(id); /* c237: the shadow of a statue lies on the ground, not in its picture */ try { A.decorStill(g, id, mx, my, T, 0, v); } finally { A.noBox = false; }
      if (sea === 2 && !NOSNOW.test(id)) A.snowOn(cv, sc * T); const b = crop(cv); e = { sc, cv: b.cv, ox: mx - b.x0 / sc, oy: my - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; DGC.set(k, e); DGC.set(idv + '|' + T + '|any', e); A.bakeMs += performance.now() - b0; }
    A.blit(c, e, x - e.ox, y - e.oy, sc); A.decorLive(c, id, x, y, T, t, v); /* c219: fountains, the lighthouse beam and glints move on top of a baked picture */
  };
  // the drawn pixel box of a decor (relative to the x,y passed to decor/decorCached), measured once: taps hit what you see
  const DBOX = new Map();
  A.decorBox = (idv, T) => {
    const [id, vs] = idv.split(':'), v = +vs || 0, k = idv + '|' + T; let e = DBOX.get(k); if (e) return e;
    const d = Z.DC[id], mx = T * (d.w > 2 ? 1 : .5), my = T * 1.6, cv = document.createElement('canvas'); cv.width = Math.ceil(d.w * T + mx * 2); cv.height = Math.ceil(d.h * T + my + T * .3);
    const g = cv.getContext('2d'); A.decor(g, id, mx, my, T, 0, v); const b = crop(cv);
    e = { ox: mx - b.x0, oy: my - b.y0, w: b.cv.width, h: b.cv.height, cv: b.cv /* c267: the picture too, so a tap can ask for its pixels */ }; DBOX.set(k, e); return e;
  };
  A.isoBox = (c, cx, by, hw, h, top, left, right) => { const hh = hw * .5; // c75 Style #2: an isometric plinth (two lit/shaded faces and a top), not a flat rectangle
    poly(c, [cx - hw, by - hh, cx, by, cx, by - h, cx - hw, by - hh - h], left); poly(c, [cx, by, cx + hw, by - hh, cx + hw, by - hh - h, cx, by - h], right); poly(c, [cx - hw, by - hh - h, cx, by - h, cx + hw, by - hh - h, cx, by - hh * 2 - h], top); };
  const GOLD = {}; A.goldArt = sp => GOLD[sp] || (GOLD[sp] = Object.assign({}, Z.SP[sp].art, { b: '#f2c230', l: '#ffe27a', a: '#c99512' }, Z.SP[sp].art.face ? { face: '#ffdc78' } : {}, Z.SP[sp].art.woolC ? { woolC: '#ffe08a' } : {} /* c264 (c263 Art #3): faces and wool stayed dark brown in gold */, { gold: 1 }, ...['stripes', 'spots', 'legStripes', 'tipC'].filter(k => Z.SP[sp].art[k]).map(k => ({ [k]: '#b8860b' })))); /* c151: one gold art object per species (the sprite cache keys on identity) */
  A.decor = () => {}; // drawn in scenery.js (plants) and objects.js (everything built)
  A.building = (c, id, x, y, T, t, busy) => {
    L = Math.max(1, T * .03);
    // the Nursery is an open animal-care yard, not a house: straw patch, low wooden fence, a thatched shelter on posts, a baby-bottle sign
    const cx = x + T, by = y + T * 1.95, hw = T * .92, hh = T * .46;
    if (id === 'nursery:baby') { const D = (u, v) => [cx + (u - v) * hw, by - (2 - u - v) * hh], sp = Z.SP[busy], [bx, byy] = D(.62, .6), sea = sp && sp.zone === 'ocean'; if (sp) { const kid = Z.kidArt(busy, A.nestRare), sz = T * .4 * Math.min(1, .75 / (sp.art.s || 1)); if (sea) { const wy = byy - T * .16; A.tub(c, bx, wy, T, 0); A.animalCached(c, kid, bx, wy + T * .03 + A.wlUp(kid, A.nestAwake ? 0 : 3) * sz * (kid.s || 1), sz, 1, A.curPx || 1, A.nestAwake ? 0 : 3, 0); A.tub(c, bx, wy, T, 1); } /* c142: a sea baby rests in a small tub; c229: big enough to be seen, its front wall before the baby (it lay blue on the sand) */ else A.animalCached(c, kid, bx, byy, sz, 1, A.curPx || 1, A.nestAwake ? 0 : 3, 1); } /* c223: a real baby, lying asleep until it is ready */ /* c58: big species (whale) stay inside the nest */ /* dry: no waterline in the straw (c45 QA #3) */ /* c43: was drawn live every frame per nest */
      if (!A.nestAwake) for (const o of [0, .5]) { const p = (t * .4 + o) % 1, r = T * (.05 + .05 * p), x = bx + T * (.24 + .1 * p), y = byy - T * (.42 + .4 * p); c.save(); c.globalAlpha = Math.min(1, (1 - p) * 2.2); c.lineJoin = c.lineCap = 'round'; c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y - r); c.lineTo(x - r, y + r); c.lineTo(x + r, y + r); c.lineWidth = T * .062; c.strokeStyle = '#3b2a1a'; c.stroke(); c.lineWidth = T * .032; c.strokeStyle = '#fff'; c.stroke(); c.restore(); } return; } /* c223: a drawn Z in the game's ink */
  };
  // buildings are baked once per size/zoom step; only the moving bits (the sleeping baby) are drawn each frame
  const BGC = new Map();
  A.buildingCached = (c, id, x, y, T, t, busy, px, open = 0 /* 0 to 1: its roof lifted off, because someone stands behind it */) => {
    const snow = A.sea && A.sea() === 2, sc = step(px), k = id + '|' + T + '|' + sc + (snow ? '~' : ''); let e = BGC.get(k);
    if (!e) { const mx = T * .3, my = T * 1.4, cv = document.createElement('canvas'); cv.width = Math.ceil((2 * T + mx * 2) * sc); cv.height = Math.ceil((2 * T + my + T * .3) * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc); A.baking = true; A.nurseryBack = id !== 'nursery:front'; try { A.building(g, id, mx, my, T, 0, null); } finally { A.baking = false; A.nurseryBack = false; } if (snow) A.snowOn(cv, sc * T, 1.9);
      const b = crop(cv); e = { cv: b.cv, ox: mx - b.x0 / sc, oy: my - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; if (BGC.size > 40) BGC.clear(); BGC.set(k, e); }
    if (open && id === 'nursery') { A.buildingCached(c, 'nursery:open', x, y, T, t, null, px); if (open < 1) { const g0 = c.globalAlpha; c.globalAlpha = g0 * (1 - open); c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h); c.globalAlpha = g0; } } else c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
    A.curPx = px; if (id === 'nursery') { if (busy) A.building(c, 'nursery:baby', x, y, T, t, busy); A.buildingCached(c, 'nursery:front', x, y, T, t, null, px); } /* c142: baby between the back and front fences */
  };
  // c291: the drawn pixels of a building, back and front, for taps (the same anchor as buildingCached)
  const BBOX = new Map(); A.buildBox = (id, T) => { const k = id + '|' + T; let e = BBOX.get(k); if (e) return e; const mx = T * .3, my = T * 1.4, cv = document.createElement('canvas'); cv.width = Math.ceil(2 * T + mx * 2); cv.height = Math.ceil(2 * T + my + T * .3); const g = cv.getContext('2d', { willReadFrequently: true }); A.baking = true; try { A.nurseryBack = id === 'nursery'; A.building(g, id, mx, my, T, 0, null); A.nurseryBack = false; if (id === 'nursery') A.building(g, 'nursery:front', mx, my, T, 0, null); } finally { A.baking = false; A.nurseryBack = false; } const b = crop(cv); e = { ox: mx - b.x0, oy: my - b.y0, w: b.cv.width, h: b.cv.height, cv: b.cv }; BBOX.set(k, e); return e; };
  /* c227: A.medal lives in objects.js */
  A.heart = (c, x, y, r) => {
    c.fillStyle = '#ff5c8a'; c.beginPath(); c.moveTo(x, y + r * .8);
    c.bezierCurveTo(x - r * 1.4, y - r * .2, x - r * .6, y - r * 1.2, x, y - r * .4);
    c.bezierCurveTo(x + r * .6, y - r * 1.2, x + r * 1.4, y - r * .2, x, y + r * .8); c.fill(); c.lineJoin = 'round'; c.lineWidth = Math.max(1.2, r * .16); c.strokeStyle = OUT; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x - r * .42, y - r * .42, r * .2, r * .12, -.6, 0, 7); c.fill(); /* c179 (c176 Art #2): inked with a highlight, like the coin and gem */
  };

  /* -------- small canvas preview for menus -------- */
  A.spark = (c, x, y, r) => { // c217: the rare mark, a big and a small four-point star, white with the game's ink
    const star = (cx, cy, q) => { c.beginPath(); for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2 - Math.PI / 2, w = k % 2 ? q * .36 : q; c[k ? 'lineTo' : 'moveTo'](cx + Math.cos(an) * w, cy + Math.sin(an) * w); } c.closePath(); };
    c.save(); c.lineJoin = 'round'; for (const pass of [0, 1]) for (const [dx, dy, q] of [[-.14, .1, .86], [.62, -.56, .42]]) { star(x + dx * r, y + dy * r, q * r); if (!pass) { c.strokeStyle = '#3b2a1a'; c.lineWidth = Math.max(1.6, r * .34); c.stroke(); } else { c.fillStyle = '#ffffff'; c.fill(); star(x + dx * r, y + dy * r, q * r * .5); c.fillStyle = '#ffe98a'; c.fill(); } } c.restore(); };
  // a finished sprite of an animal for cards and sheets (the world's bold outline, cropped to the drawing), baked once
  let PCX = null; A.portrait = (art, small, fr = 0) => { if (!sprIds.has(art)) sprIds.set(art, ++sprN); const sz = Math.round((small ? 40 : 84) / art.s), k = sprIds.get(art) + '|' + sz + '|1|1|d|' + fr; let e = SPR.get(k); if (!e) { const e0 = fr ? A.portrait(art, small) : null /* c263: the standing picture first, then the pose */, b = [A.sprBudget, A.baked, A.bakeMs]; A.sprBudget = 9; A.baked = A.bakeMs = 0; if (!PCX) { const q = document.createElement('canvas'); q.width = q.height = 1; PCX = q.getContext('2d'); } A.animalCached(PCX, art, 0, 0, sz, 1, 1, fr, 1, 0, 1 /* c232: this very picture, no stand-in (c231's shortcut left the portrait empty) */); [A.sprBudget, A.baked, A.bakeMs] = b; e = SPR.get(k) || e0; } return e; };
  const DPV = new Map(), decorPic = (id, v) => { const k = id + ':' + v; let e = DPV.get(k); if (!e) { const dd = Z.DC[id], S = 420, T = 170 / Math.max(dd.w, dd.h), q = document.createElement('canvas'); q.width = q.height = S; const g = q.getContext('2d'); A.decor(g, id, S / 2 - dd.w * T / 2, S * .7 - dd.h * T / 2, T, 0, v); e = Object.assign(crop(q), { T, y: S * .7 }); DPV.set(k, e); } return e; };
  const secret = cv => { const mk = () => { const q = document.createElement('canvas'); q.width = cv.width; q.height = cv.height; return q; }, fill = (g, col) => { g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; }, a = mk(), b = mk(), g = a.getContext('2d'), h = b.getContext('2d'), r = Math.max(2, cv.width * .014); g.drawImage(cv, 0, 0); fill(g, '#3b2a1a'); h.drawImage(cv, 0, 0); h.globalCompositeOperation = 'destination-in'; for (let i = 0; i < 8; i++) h.drawImage(cv, Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r); fill(h, '#f2c04a'); g.drawImage(b, 0, 0); return a; }; // c258 (c257 Advocate #3): a rare baby in a colour still missing: its shape, in gold
  A.preview = (cv, kind, id, v = 0) => {
    const c = cv.getContext('2d'), d = window.devicePixelRatio || 1, W = cv.clientWidth || 72, H = cv.clientHeight || 72;
    cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    if (kind === 'sp' || kind === 'act' /* c263 (c254 Advocate #2): in its own move */ || kind === 'rare' || kind === 'kid' || kind === 'kidr' || kind === 'kidg') {
      const sp = Z.SP[id], e = A.portrait(kind === 'rare' ? Z.rareArt(id) : /^kid/.test(kind) ? Z.kidArt(id, kind === 'kidr') : sp.art, W * d <= 110, kind === 'act' ? 6 : 0), k = Math.min(W * .95 / e.w, H * .92 / e.h), w = e.w * k, h = e.h * k; // c217 (c215 Style #3): the whole animal always fits its card
      if (sp.zone === 'ocean') { ellNo(c, W / 2, H * .72, W * .45, H * .16, '#bfe6f5'); }
      c.fillStyle = 'rgba(40,30,20,.16)'; if (sp.zone !== 'ocean') { c.beginPath(); c.ellipse(W / 2, (H - h) / 2 + h * .94, w * .4, h * .07, 0, 0, 7); c.fill(); } c.imageSmoothingQuality = 'high'; c.drawImage(kind === 'kidg' ? secret(e.cv) : e.cv, (W - w) / 2, (H - h) / 2, w, h);
    } else if (kind === 'decor') { const dd = Z.DC[id], e = decorPic(id, v), k0 = Math.min(W, H) / Math.max(dd.w, dd.h) * .85 / e.T, k = Math.min(k0, (W - 6) / e.cv.width, (H - 6) / e.cv.height), w = e.cv.width * k, h = e.cv.height * k; c.imageSmoothingQuality = 'high'; c.drawImage(e.cv, (W - w) / 2, Math.min(H - h - 3, Math.max(3, (H - h) / 2 + (k === k0 ? H * .04 : 0))), w, h); } /* c217: palms and lamps no longer lose their tops */
    else if (kind === 'par') { A.parFlag(c, W * .5, H * .52, Math.min(W, H) / 58, id); } /* c316: the flag of a parade */
    else if (kind === 'build') { const T = Math.min(W, H) / 2 * .9; A.building(c, id, W / 2 - T, H / 2 - T * .95, T, 0); }
    else if (kind === 'chunk') { c.fillStyle = '#8fcf63'; c.fillRect(8, 8, W - 16, H - 16); }
  };
})(window.Z);
