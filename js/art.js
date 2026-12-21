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
  A.spout = (c, art, x, y, size, t, dir) => {
    const bw = art.t === 'whale'; if (!bw && !art.whale) return;
    const ph = (t % 6) / 6; if (ph >= .35) return;
    const u = size * art.s, h = Math.sin(ph / .35 * Math.PI) * u * .9, n = bw ? 7 : 6;
    c.save(); c.translate(x, y); c.scale(dir || 1, 1); c.fillStyle = 'rgba(220,240,255,.85)';
    for (let i = 0; i < n; i++) { c.beginPath(); c.arc(u * (bw ? .56 : .4) + Math.sin(i * 1.7) * u * .15, -u * (bw ? .98 : .7) - h * (i / n), u * ((bw ? .07 : .08) + i * .015), 0, 7); c.fill(); }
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
  const CROPS = new Map(), SANY = new Map(), WLC = new Map(); /* c174: the waterline rows of a sea sprite, in units of u, so a bake reads pixels once per animal and pose */ // SANY: latest sprite per animal+size+facing+pose at any resolution
  A.tick = 0; A.poseAt = -9; A.bakeMs = 0; A.baked = 0; A.firstMs = 0; A.over = () => A.baked > 0 && A.bakeMs > 6; // after the first bake of a frame, stop once bakes took ~6 ms
  A.sprBudget = 4; // new sprite builds allowed this frame (render resets it), so zooming across a step never hitches
  A.TOPS = {}; /* c217: heights by species, filled in beasts.js (measuring 40 animals in the first frame was a hitch) */
  A.topU = (art, measure) => { if (!measure && A.TOPS[art.k]) return A.TOPS[art.k]; if (!measure && TOPU.has(art)) return TOPU.get(art); const id = sprIds.get(art); let v = 0; if (id && !measure) for (const k of ['|1|0', '|-1|0', '|1|1', '|-1|1', '|1|2', '|-1|2']) { const cb = CROPS.get(id + k); if (cb) v = Math.max(v, 3.5 - cb[1] - .06); } if (!v) { /* c82 QA #1: measure once with a dry bake so the first frame is already the right size */ const u = 40, cv = document.createElement('canvas'); cv.width = u * 4.6; cv.height = u * 4; const g = cv.getContext('2d'); A.animal(g, art, u * 2.3, u * 3.5, u / art.s, 3, 1, false); const d = g.getImageData(0, 0, cv.width, cv.height).data; let y0 = -1; for (let yy = 0; yy < cv.height && y0 < 0; yy++) for (let xx = 0; xx < cv.width; xx++) if (d[(yy * cv.width + xx) * 4 + 3] > 4) { y0 = yy; break; } v = y0 < 0 ? 0 : 3.5 - y0 / u; } TOPU.set(art, v); return v; }; // sprite height above the feet, in u (once measured)
  A.animalCached = (c, art, x, y, size, dir, px, fr = 0, dry = 0, lift = 0) => {
    if (!sprIds.has(art)) sprIds.set(art, ++sprN);
    const sc = step(px), sz = Math.max(4, Math.round(size)), u = sz * art.s, base = sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? -1 : 1) + '|' + sc + (dry ? '|d' : ''); let k = base + '|' + fr;
    let e = SPR.get(k);
    const ak = sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? -1 : 1) + '|';
    if (!e && fr && !SPR.has(base + '|0')) { fr = 0; k = base + '|0'; } /* the sharp standing picture comes before any walking pose */
    if (!e && (A.sprBudget <= 0 || A.over() || (fr && !dry && SANY.has(ak + 0) && A.tick - A.poseAt < 3) /* c217: walking poses wait their turn, one every third frame */)) { e = SPR.get(base + '|0') || SANY.get(ak + fr) || SANY.get(ak + 0) || SANY.get(sprIds.get(art) + '|' + sz + '|' + (dir < 0 ? 1 : -1) + '|0'); if (!e && A.firstMs > 26) { A.miss = (A.miss || 0) + 1; return; } if (!e && sc > .6) return A.animalCached(c, art, x, y, size, dir, .6, 0, dry, lift); /* a small quick picture first, the sharp one in its turn */ } /* c217: an animal with no picture yet goes first (26 ms a frame of its own, whatever the ground and fences took), standing pose first */ /* it appears when its sprite is baked, a few frames later (drawing it live every frame cost more than the bake it waited for) */ // out of bakes: reuse this sprite at any resolution (zooming no longer draws herds live)
    if (!e) {
      A.sprBudget--; A.baked++; if (fr) A.poseAt = A.tick; const b0 = performance.now();
      const cv = document.createElement('canvas'); cv.width = Math.ceil(u * 4.6 * sc); cv.height = Math.ceil(u * 4 * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc);
      A.baking = true; A.bakeShadow = null;
      try { A.animal(g, art, u * 2.3, u * 3.5, sz, fr ? (fr === 1 ? Math.PI / 20 : 3 * Math.PI / 20) : 3, dir, fr > 0); } finally { A.baking = false; } // t=3: spout phase is off, the spout is drawn live by A.spout
      let wlY = 0; const sea = OCEAN_ART.has(art.t) && !dry, fx = u * 2.3 * sc, fy = u * 3.5 * sc;
      if (sea) { // half-submerged: tint the lower body, then a foam ring at the waterline
        g.setTransform(1, 0, 0, 1, 0, 0); const wk = sprIds.get(art) + '|' + fr, us0 = u * sc; let ya = -1, yb = -1; const wc = WLC.get(wk); if (wc) { ya = Math.round(wc[0] * us0); yb = Math.round(wc[1] * us0); } else { const dd = g.getImageData(0, 0, cv.width, cv.height).data; for (let yy = 0; yy < cv.height && ya < 0; yy++) for (let xx = 3; xx < cv.width * 4; xx += 16) if (dd[yy * cv.width * 4 + xx] > 8) { ya = yy; break; } for (let yy = cv.height - 1; yy >= 0 && yb < 0; yy--) for (let xx = 3; xx < cv.width * 4; xx += 16) if (dd[yy * cv.width * 4 + xx] > 8) { yb = yy; break; } if (ya >= 0) WLC.set(wk, [ya / us0, yb / us0]); } /* c174 (perf): rows read once per animal and pose (facing does not move them) */ wlY = ya < 0 ? fy - u * WL * sc : ya + (yb - ya) * (art.wl || .55); const wl = wlY; /* c41: waterline 55% down the body, whatever the species' float height */ g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(58,166,214,0)'; /* c41 Style #1: waterline at mid-body; c109 Art #1: no tint here, one tint pass later (no double wash) */ g.fillRect(0, wl, cv.width, cv.height); g.globalCompositeOperation = 'source-over';
      }
      // bold silhouette: stamp the sprite 8 times around, fill that dark, then put the sprite back on top
      const r = Math.min(2.4, Math.max(1.6, u * .05)) * sc /* c89 Style #2: one ink weight for big and small */, ol = document.createElement('canvas'); ol.width = cv.width; ol.height = cv.height; const og = ol.getContext('2d'), kb0 = CROPS.get(sprIds.get(art) + '|' + (dir < 0 ? -1 : 1) + '|0'); if (kb0) { const m = .3, q = u * sc; og.beginPath(); og.rect((kb0[0] - m) * q, (kb0[1] - m) * q, (kb0[2] - kb0[0] + 2 * m) * q, (kb0[3] - kb0[1] + 2 * m) * q); og.clip(); } /* c217: only the animal's own box, not the whole canvas */
      for (let k8 = 0; k8 < 8; k8++) og.drawImage(cv, Math.cos(k8 * Math.PI / 4) * r, Math.sin(k8 * Math.PI / 4) * r);
      og.globalCompositeOperation = 'source-in'; og.fillStyle = '#2b1b12'; og.fillRect(0, 0, ol.width, ol.height); og.globalCompositeOperation = 'source-over'; og.drawImage(cv, 0, 0);
      if (sea) { const wl = wlY, ink = document.createElement('canvas'); ink.width = ol.width; ink.height = ol.height; ink.getContext('2d').drawImage(ol, 0, 0); og.save(); og.beginPath(); og.rect(0, wl, ol.width, ol.height); og.clip(); og.clearRect(0, wl, ol.width, ol.height); og.drawImage(ink, 0, 0); og.globalCompositeOperation = 'source-atop'; og.fillStyle = 'rgba(40,140,190,.3)'; /* c88 Style #1: lighter, so species colour and form survive */ og.fillRect(0, wl, ol.width, ol.height); og.globalCompositeOperation = 'destination-out'; og.fillStyle = 'rgba(0,0,0,.42)'; og.fillRect(0, wl, ol.width, ol.height); /* c152 (c149 Style #2): the body under the surface is seen through the water (58%), not a sticker on it; baked, so it costs nothing per frame */ og.globalCompositeOperation = 'source-over'; og.restore(); /* c87 Style #2 / Art #3: a solid body under water, tinted by the water, ink kept */ /* c53 Style #1: faint ink and form under water, not a pale ghost */ /* no ink under water: the body shows through as a soft shape */
        og.lineWidth = Math.max(1.4, u * .045 * sc); og.strokeStyle = 'rgba(255,255,255,.75)'; og.fillStyle = 'rgba(255,255,255,.14)'; og.beginPath(); og.ellipse(fx, wl, u * .85 * sc, u * .18 * sc, 0, 0, Math.PI); og.fill(); og.stroke(); og.globalCompositeOperation = 'destination-over'; og.beginPath(); og.ellipse(fx, wl, u * .85 * sc, u * .18 * sc, 0, Math.PI, Math.PI * 2); og.stroke(); og.globalCompositeOperation = 'source-over'; } /* c152 (c149 Style #2): a foam ring where the body meets the water, its back half behind the body (was two short ripple arcs) */ /* ripple arcs at the waterline, no dark blob */
      og.globalCompositeOperation = 'destination-over';
      const shB = !sea && A.bakeShadow ? [A.bakeShadow[0] * .9, A.bakeShadow[0] * .4, -A.bakeShadow[0] * .1] : null; /* c135 (c134 Style #1): an iso-round ground shadow (was a thin sliver .19 tall), centred a little above the front feet so both rows stand on it */ /* c116 Art #1: the shadow is drawn live on the ground, not baked into the sprite */
      og.globalCompositeOperation = 'source-over';
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(ol, 0, 0);
      // crop to the visible pixels: drawing big mostly-transparent canvases was the main frame cost
      // the box is measured once per animal+facing (pixel readback is slow) and reused, in units of u, for every size and pose
      const ck = sprIds.get(art) + '|' + (dir < 0 ? -1 : 1) + '|' + fr, us = u * sc; let x0, y0, x1, y1, cb = CROPS.get(ck); // per pose: hop frames reach higher
      if (!cb) { const mb = CROPS.get(sprIds.get(art) + '|' + (dir < 0 ? 1 : -1) + '|' + fr); if (mb) { const m2 = .05; cb = [4.6 - mb[2] - m2, mb[1], 4.6 - mb[0] + m2, mb[3]]; CROPS.set(ck, cb); } } /* c174 (perf): the other facing is the mirror (the sprite turns about the canvas middle, 2.3u), so a pixel readback is done once per pose, not per facing */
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
      e = { sc, cv: out, ox: u * 2.3 - x0 / sc, oy: u * 3.5 - y0 / sc, w: cw / sc, h: ch / sc, sh: shB }; if (SPR.size > 1200) SPR.delete(SPR.keys().next().value); SPR.set(k, e); if (!SANY.has(ak + 0)) A.firstMs += performance.now() - b0; SANY.delete(ak + fr); SANY.set(ak + fr, e); if (SANY.size > 600) SANY.delete(SANY.keys().next().value); A.bakeMs += performance.now() - b0;
    }
    if (e.sh) { const k = Math.max(.55, 1 - lift / Math.max(1, size * .9)); c.fillStyle = 'rgba(40,30,20,' + (.28 * k).toFixed(3) + ')'; c.beginPath(); c.ellipse(x, y + lift + (e.sh[2] || 0) * k, e.sh[0] * k, e.sh[1] * k, art.t === 'quad' ? Math.atan(A.SHEAR) * (dir < 0 ? -1 : 1) : 0, 0, 7); c.fill(); } /* c154: a quad's shadow follows its sheared body */ /* stays on the ground and shrinks while the animal is in the air */
    if (e.sc !== sc && !c.imageSmoothingEnabled) { c.imageSmoothingEnabled = true; c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h); c.imageSmoothingEnabled = false; return; } /* c217: a stand-in picture of another size is smoothed */
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
  };

  // gorilla: hunched knuckle-walker, broad shoulders, silver saddle, dark face with a heavy brow
  A.d_ape = (c, a, u, t, mv) => {
    const sw = mv ? Math.sin(t * 10) * u * .07 : 0, br = Math.sin(t * 2) * u * .015, f0 = a.face || '#55504b', face = Math.abs(lum(f0) - lum(a.b)) < .1 ? A.shade(f0, .22) : f0 /* c122 QA #2: only when face and coat are too close */ /* c120 Art #3: the face always reads lighter than the coat */, far = A.shade(a.b, -.18);
    const limb = (pts, w, col) => { c.lineCap = 'round'; c.lineJoin = 'round'; for (const [cc, ww] of [[OUT, w + 2 * L], [col, w]]) { c.strokeStyle = cc; c.lineWidth = ww; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); } }; // a bent, inked limb
    shadow(c, u * .95, u * .26);
    rr(c, -u * .62 - sw, -u * .62, u * .3, u * .62, u * .12, far); // far leg
    limb([[u * .52, -u * 1.0], [u * .66 + sw, -u * .52], [u * .56 + sw, -u * .08]], u * .22, far); // far arm, bent at the elbow (c120)
    ell(c, -u * .1, -u * .9 + br, u * .78, u * .58, a.b, -.22); // body
    if (a.silver) ellNo(c, -u * .28, -u * 1.12 + br, u * .42, u * .17, a.l, -.25); // silver saddle (gorilla only)
    rr(c, -u * .42 + sw, -u * .58, u * .32, u * .58, u * .12, a.b); // near leg
    limb([[u * .36, -u * 1.02], [u * .54 - sw, -u * .55], [u * .4 - sw, -u * .1]], u * .27, a.b); // near arm, bent at the elbow (c120 Art #3)
    ell(c, u * .38 - sw, -u * .05, u * .2, u * .09, face); // knuckles
    ell(c, u * .68, -u * 1.36 + br, u * .36, u * .34, a.b); // head
    ell(c, u * .84, -u * 1.28 + br, u * .24, u * .22, face); // face
    rr(c, u * .62, -u * 1.5 + br, u * .42, u * .1, u * .05, A.shade(face, -.2)); // brow ridge
    eye(c, u * .86, -u * 1.36 + br, u * .072); /* c120: a bigger eye */
    ellNo(c, u * .98, -u * 1.22 + br, u * .035, u * .025, '#1c1612'); ellNo(c, u * .9, -u * 1.22 + br, u * .035, u * .025, '#1c1612'); // nostrils
    if (a.silver) ellNo(c, u * .52, -u * 1.62 + br, u * .12, u * .07, a.a); // crest
    if (a.ears === 'c') ell(c, u * .5, -u * 1.36 + br, u * .14, u * .16, face); // chimp/monkey: big round ears
    if (a.tail) { c.lineCap = 'round'; c.strokeStyle = a.b; c.lineWidth = u * .1; c.beginPath(); c.moveTo(-u * .8, -u * .9); c.bezierCurveTo(-u * 1.4, -u * 1.0, -u * 1.3, -u * 1.7, -u * .95, -u * 1.6 + Math.sin(t * 2) * u * .06); c.stroke(); } // monkey tail
  };
  A.d_quad = (c, a, u, t, mv) => {
    const step = mv ? Math.sin(t * 10) : 0, bob = mv ? Math.abs(Math.sin(t * 10)) * u * .05 : Math.sin(t * 2) * u * .015;
    const ch = a.chunky ? 1.18 : 1, dk = A.shade(a.b, -.18);
    shadow(c, u * .95, u * .22);
    const legH = u * (a.neck ? .75 : a.bear ? .38 : a.muzzle ? .32 : .5), legW = u * (a.bear ? .3 : a.muzzle ? .28 : a.chunky ? .24 : .16) /* c136 (c134 Art #3): the hippo's legs are short stumps */, by = -legH - u * .28 * ch;
    const legC = a.panda || a.wool || a.rpanda ? a.a : null; /* c147: the red panda's dark legs */
    [[-.55, 1, dk], [.4, -1, dk], [-.35, -1, a.b], [.6, 1, a.b]].forEach(([lx, ph, col], li) => {
      const sw = step * ph * u * .08, fy = li < 2 ? u * .09 : 0; // c135 (c134 Style #1): the far pair stands a little higher, so the four feet make an iso parallelogram on the ground
      const lc = legC || col, x0 = lx * u + sw, tw = legW * .68, bw = legW * .48, top = by + u * .1; // tapered leg reaching up under the belly
      poly(c, [x0 - tw, top, x0 + tw, top, x0 + bw, -u * .06 - fy, x0 - bw, -u * .06 - fy], lc);
      ell(c, x0 + u * .03, -u * .05 - fy, legW * .62, u * .07, A.shade(lc, -.15));
      if (a.legStripes) for (let k = 1; k < 4; k++) rr(c, lx * u - legW / 2 + sw, -legH + k * legH * .22, legW, legH * .07, 0, a.legStripes, false);
      ellNo(c, lx * u + sw, -u * .02 - fy, legW * .6, u * .05, a.trunk ? '#e9e4dc' : A.shade(legC || col, -.25));
    });
    c.save(); c.translate(0, -bob);
    // tail
    c.lineCap = 'round'; c.strokeStyle = a.a; c.lineWidth = u * .07;
    const tw = Math.sin(t * 3) * u * .1;
    c.beginPath(); c.moveTo(-u * .82, by - u * .1);
    if (a.tail === 'long') c.quadraticCurveTo(-u * 1.3, by - u * .1 + tw, -u * 1.25, by - u * .55);
    else c.quadraticCurveTo(-u * 1.05, by + u * .1, -u * 1.0 + tw * .3, by + u * .35);
    if (a.tail !== 'brush') c.stroke();
    if (a.tail === 'tuft') ellNo(c, -u * 1.0 + tw * .3, by + u * .38, u * .09, u * .12, a.a);
    if (a.tail === 'brush') { const cx = -u * 1.1, cy = by - u * .2 + tw * .3; const tw2 = a.rpanda ? .22 : .15; /* c172 (c168 Art #3): a fuller ringed tail that reads at zoom .55 */ ell(c, cx, cy, u * .42, u * tw2, a.b, -.6); ellNo(c, cx - .825 * u * .3, cy + .565 * u * .3, u * .14, u * .1, a.tipC || a.l, -.6); if (a.rpanda) { c.save(); c.beginPath(); c.ellipse(cx, cy, u * .42, u * tw2, -.6, 0, 7); c.clip(); c.strokeStyle = A.shade(a.b, -.35); c.lineWidth = u * .07; for (const d of [-.12, .08, .28]) { const px = cx + .825 * u * d, py = cy - .565 * u * d; c.beginPath(); c.moveTo(px - .565 * u * .3, py - .825 * u * .3); c.lineTo(px + .565 * u * .3, py + .825 * u * .3); c.stroke(); } c.restore(); } /* c147: ringed tail */ } /* c129 (c128 Art #1): a bushy brush tail for fox and wolf (was a thin string) */
    if (a.hump) ell(c, -u * .08, by - u * .4 * ch, u * .42, u * .36, a.b); // camel hump, above the back line
    // body
    ell(c, 0, by, u * .88, u * .45 * ch, a.b);
    if (a.wool) { const pts = []; for (let k = 0; k < 36; k++) { const an = k / 36 * Math.PI * 2, r = 1 + (k % 2 ? .09 : -.02); pts.push(Math.cos(an) * u * .95 * r, by + Math.sin(an) * u * .55 * ch * r); } poly(c, pts, a.woolC || '#fbf8ef'); [[-.4, -.1], [.1, -.2], [.45, 0], [-.1, .12]].forEach(([wx, wy]) => ellNo(c, wx * u, by + wy * u, u * .13, u * .1, A.shade(a.woolC || '#fbf8ef', .12))); } // fluffy wool coat; c116 QA #1: tufts follow the wool colour (no white blots on the Black Sheep)
    { c.save(); c.beginPath(); c.ellipse(0, by, u * .88, u * .45 * ch, 0, 0, 7); c.clip(); ellNo(c, u * .08, by + u * .4 * ch, u * .7, u * .2 * ch, a.l); c.fillStyle = 'rgba(60,35,25,.2)'; c.beginPath(); c.rect(-u * 1.2, by - u * ch, u * 2.4, u * 2 * ch); c.ellipse(-u * .08 * DIR, by - u * .1 * ch, u * .86, u * .42 * ch, 0, 0, 7); c.fill('evenodd'); c.restore(); } /* c140 Style #1: the pale belly is a crescent along the underside, and the core shadow follows the body's curve (lower right), not a flat bar across a floating oval */ /* c125 Style #1: the belly is countershading on the flank; one shadow band covers coat and belly, so the light stays top-left */
    if (a.panda) { c.save(); c.beginPath(); c.ellipse(0, by, u * .88, u * .45 * ch, 0, 0, 7); c.clip(); c.fillStyle = a.a; c.beginPath(); c.ellipse(u * .32, by - u * .05, u * .26, u * .62, -.35, 0, 7); c.fill(); c.restore(); } /* c83 Style #1: a soft shoulder band that follows the body, not a screen-aligned bar */
    if (a.stripes) {
      c.save(); c.beginPath(); c.ellipse(0, by, u * .88, u * .45 * ch, 0, 0, 7); c.clip();
      c.strokeStyle = a.stripes; c.lineWidth = u * .09;
      for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(k * u * .22, by - u * .5); c.quadraticCurveTo(k * u * .22 + u * .12, by - u * .1, k * u * .22 - u * .02, by + u * .15); c.stroke(); }
      c.restore();
    }
    if (a.spots) {
      c.save(); c.beginPath(); c.ellipse(0, by, u * .88, u * .45 * ch, 0, 0, 7); c.clip();
      [[-.5, -.2], [-.15, -.3], [.25, -.15], [.55, -.3], [-.35, .1], [.1, .12], [.5, .05]].forEach(([sx, sy], i) => a.ros ? (() => { /* c41: rosettes, a broken ring of 3 dabs (snow leopard) */ for (let k = 0; k < 3; k++) { const an = k * 2.1 + i; c.fillStyle = a.spots; c.beginPath(); c.ellipse(sx * u + Math.cos(an) * u * .09, by + sy * u + Math.sin(an) * u * .06, u * .06, u * .04, an, 0, 7); c.fill(); } })() :
        (() => { const rx = u * (.085 + (i % 3) * .018), ry = rx * (.7 + (i % 2) * .15), cxp = sx * u, cyp = by + sy * u; c.fillStyle = a.spots; c.beginPath(); for (let k = 0; k <= 9; k++) { const an = k / 9 * Math.PI * 2, w = 1 + .16 * Math.sin(an * 3 + i * 1.7); const px = cxp + Math.cos(an) * rx * w, py = cyp + Math.sin(an) * ry * w; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fill(); })()); /* c114 Style #2: soft irregular blotches, not square pixel blocks */
      c.restore();
    }
    // neck + head
    let hx = u * .82, hy = by - u * .42;
    if (a.bison) { hx = u * .98; hy = by - u * .02; ell(c, u * .32, by - u * .34, u * .55, u * .44, A.shade(a.b, -.2)); c.save(); c.beginPath(); c.ellipse(u * .32, by - u * .34, u * .55, u * .44, 0, 0, 7); c.clip(); c.fillStyle = 'rgba(255,240,220,.12)'; c.beginPath(); c.ellipse(u * .2, by - u * .55, u * .4, u * .18, -.2, 0, 7); c.fill(); c.restore(); } /* c147: the bison's big shaggy shoulder hump, head carried low */
    if (a.neck) { const cam = a.neck === 'camel'; /* c131 (c128 Art #1): the camel gets a short neck leaning forward, not a teddy head on the body */
      hx = u * (cam ? 1.15 : .95); hy = by - u * (cam ? .85 : 1.45);
      poly(c, [u * .4, by - u * .2, u * .75, by - u * .1, hx + u * .15, hy + u * .1, hx - u * .2, hy + u * .05], a.b);
      if (a.spots) [[.62, -.55], [.8, -.95], [.72, -1.25]].forEach(([sx, sy]) => ellNo(c, sx * u, by + sy * u, u * .08, u * .07, a.spots));
      if (!cam) { c.strokeStyle = a.a; c.lineWidth = u * .08; c.beginPath(); c.moveTo(hx - u * .2, hy + u * .1); c.lineTo(u * .38, by - u * .3); c.stroke(); }
    }
    c.save(); if (SHR) c.transform(1, -SHR, 0, 1, 0, SHR * hx); /* c154: the head is drawn unsheared (round face), moved with its neck */
    if (a.mane === 'lion') { const mc = A.shade(a.a, -.1), lob = []; for (let k = 0; k < 11; k++) { const an = k / 11 * Math.PI * 2 + .2; lob.push([hx - u * .05 + Math.cos(an) * u * .42, hy + Math.sin(an) * u * .42, u * (.17 + (k % 3) * .015)]); } /* c83 Style #3: soft scalloped lobes, not a 44-point gear */
      for (const [lx, ly, lr] of lob) ell(c, lx, ly, lr, lr, mc); for (const [lx, ly, lr] of lob) ellNo(c, lx, ly, lr - L * .6, lr - L * .6, mc); ellNo(c, hx - u * .05, hy, u * .44, u * .44, mc); ellNo(c, hx - u * .05, hy, u * .36, u * .36, a.a); }
    if (a.mane === 'small') ell(c, hx - u * .05, hy, u * .44, u * .44, a.a);
    if (a.mane === 'brush') { c.fillStyle = a.a; for (let k = 0; k < 6; k++) { const mx = hx - u * .15 - k * u * .08, my = hy - u * .22 + k * u * .07; poly(c, [mx - u * .05, my + u * .06, mx, my - u * .12, mx + u * .05, my + u * .06], a.a, false); } }
    if (a.mane === 'short' || a.mane === 'stripe') {
      c.strokeStyle = a.a; c.lineWidth = u * .12; c.beginPath(); c.moveTo(hx - u * .1, hy - u * .3); c.quadraticCurveTo(u * .45, by - u * .55, u * .2, by - u * .42); c.stroke();
    }
    if (a.bear) ellNo(c, u * .3, by - u * .3, u * .45, u * .26, a.b); // shoulder hump, merged into the body (no outline)
    const hr = u * (a.chunky ? .4 : .34);
    // ears behind head
    const ear = (ex, ey) => {
      if (a.ears === 'round') { const er = a.bear ? .22 : a.muzzle || a.horn === 'nose' || a.neck === 'camel' || a.bison ? .16 : .32; /* c65 Art #2: hippo and rhino have small ears */ ell(c, ex, ey, hr * er, hr * er, a.panda ? a.a : a.rpanda ? '#fbf4ea' : a.b); ellNo(c, ex, ey, hr * er * .53, hr * er * .53, a.panda ? a.a : a.rpanda ? a.b : a.l); }
      if (a.ears === 'tall') { poly(c, [ex - hr * .2, ey + hr * .2, ex, ey - hr * .6, ex + hr * .2, ey + hr * .2], a.b); }
      if (a.ears === 'donkey') { ell(c, ex - hr * .05, ey - hr * .45, hr * .22, hr * .72, a.b, -.35); ellNo(c, ex - hr * .05, ey - hr * .42, hr * .1, hr * .5, a.l, -.35); }
      if (a.ears === 'pointy') { poly(c, [ex - hr * .22, ey + hr * .15, ex + hr * .05, ey - hr * .45, ex + hr * .22, ey + hr * .15], a.b); }
      if (a.ears === 'fan') { ell(c, ex - hr * .55, ey + hr * .55, hr * .7, hr * .85, A.shade(a.b, -.08)); ellNo(c, ex - hr * .5, ey + hr * .55, hr * .45, hr * .6, '#d9b8b8'); }
    };
    ear(hx - hr * .45, hy - hr * .75); if (a.ears !== 'fan') ear(hx + hr * .25, hy - hr * .85);
    ell(c, hx, hy, hr * (a.mane === 'short' || a.mane === 'stripe' ? 1.05 : 1), hr, a.wool ? a.a : a.b);
    if (a.horns && a.horn !== 'nose') { rr(c, hx - hr * .25, hy - hr * 1.3, hr * .14, hr * .55, 2, a.a); rr(c, hx + hr * .1, hy - hr * 1.3, hr * .14, hr * .55, 2, a.a); } /* c131 (c128 Art #1): horns drawn after the head, so they show */
    if (a.antlers) { const ant = (x0, y0, d) => { const pts = [[[x0, y0], [x0 + d * hr * .1, y0 - hr * .6]], [[x0 + d * hr * .1, y0 - hr * .6], [x0 - d * hr * .12, y0 - hr * 1.02]], [[x0 + d * hr * .1, y0 - hr * .6], [x0 + d * hr * .4, y0 - hr * .95]], [[x0 + d * hr * .04, y0 - hr * .3], [x0 + d * hr * .32, y0 - hr * .42]]];
        c.lineCap = 'round'; for (const [w, col] of [[hr * .13 + L * 2, OUT], [hr * .13, '#d9c49a']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (const [[x1, y1], [x2, y2]] of pts) { c.moveTo(x1, y1); c.lineTo(x2, y2); } c.stroke(); } };
      ant(hx - hr * .25, hy - hr * .75, -1); ant(hx + hr * .18, hy - hr * .82, 1); } /* c131 (c128 Art #1): Y-shaped antlers with a side tine */
    if (a.horn === 'nose') { ell(c, hx + hr * .75, hy + hr * .2, hr * .7, hr * .42, a.b); poly(c, [hx + hr * .9, hy - hr * .05, hx + hr * 1.35, hy - hr * .02, hx + hr * 1.3, hy - hr * 1.35], '#ece3cf'); poly(c, [hx + hr * .45, hy - hr * .3, hx + hr * .78, hy - hr * .3, hx + hr * .62, hy - hr * .85], '#ece3cf'); } /* c65: long snout and a big front horn */ // rhino: horns on the nose
    if (a.muzzle) { ell(c, hx + hr * .9, hy + hr * .28, hr * 1.3, hr * .62, a.b); { c.save(); c.beginPath(); c.ellipse(hx + hr * .9, hy + hr * .28, hr * 1.3, hr * .62, 0, 0, 7); c.clip(); ellNo(c, hx + hr * .9, hy + hr * .78, hr * 1.25, hr * .32, a.l); c.restore(); } /* c136 (c134 Art #3): a wide flat muzzle in the coat colour, pale only on the lower jaw (the pale disc read as a pig snout) */ for (const nx of [.95, 1.45]) { ell(c, hx + hr * nx, hy - hr * .22, hr * .16, hr * .12, a.b); ellNo(c, hx + hr * nx, hy - hr * .2, hr * .08, hr * .05, '#3a2a30'); } /* nostril bumps on top */ c.strokeStyle = A.shade(a.l, -.3); c.lineWidth = L; c.beginPath(); c.arc(hx + hr * .9, hy + hr * .45, hr * .45, .3, 1.4); c.stroke(); } /* c65: big hippo muzzle, nostrils on top, a smile line */ // hippo: wide muzzle with nostrils on top
    if (a.stripes && !a.mane) { c.strokeStyle = a.stripes; c.lineWidth = u * .05; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(hx + k * hr * .3, hy - hr * .95); c.lineTo(hx + k * hr * .3 + hr * .1, hy - hr * .55); c.stroke(); } }
    if (a.ears === 'fan') ear(hx - hr * .3, hy - hr * .1);
    if (a.panda) { ellNo(c, hx + hr * .45, hy - hr * .1, hr * .26, hr * .2, a.a, -.5); }
    if (a.bison) { c.lineCap = 'round'; for (const d of [-1, 1]) { const x0 = hx + d * hr * .5 + hr * .1, y0 = hy - hr * .7; for (const [w, col] of [[hr * .16 + L * 2, OUT], [hr * .16, '#e6dcc4']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + d * hr * .4, y0 - hr * .05, x0 + d * hr * .3, y0 - hr * .45); c.stroke(); } } poly(c, [hx + hr * .2, hy + hr * .65, hx + hr * .75, hy + hr * .7, hx + hr * .4, hy + hr * 1.3], a.a); } /* c147: short hooked horns and a chin beard */
    // snout
    if (a.trunk) {
      c.strokeStyle = a.b; c.lineCap = 'round'; c.lineWidth = hr * .45; const sw = Math.sin(t * 1.5) * hr * .3;
      c.beginPath(); c.moveTo(hx + hr * .6, hy + hr * .1); c.quadraticCurveTo(hx + hr * 1.4, hy + hr * .6, hx + hr * 1.1 + sw, hy + hr * 1.6); c.stroke();
      c.strokeStyle = OUT; c.lineWidth = L; c.stroke();
      poly(c, [hx + hr * .55, hy + hr * .45, hx + hr * .95, hy + hr * .65, hx + hr * .6, hy + hr * .75], '#fffaf0');
    } else {
      const long = a.ears === 'tall' || a.ears === 'donkey' || a.neck || a.bear;
      if (a.snout === 'wedge') { poly(c, [hx + hr * .2, hy - hr * .05, hx + hr * 1.4, hy + hr * .3, hx + hr * .2, hy + hr * .6], a.l); ellNo(c, hx + hr * 1.36, hy + hr * .27, hr * .13, hr * .1, '#2a1a12'); } /* c129 (c128 Art #1): a pointed canid muzzle */
      else if (!a.muzzle) ell(c, hx + hr * (long ? .7 : .55), hy + hr * .3, hr * (long ? .55 : .45), hr * .38, a.l); /* c137 QA #2: the hippo has its own muzzle */
      if (a.snout !== 'wedge' && !a.muzzle) ellNo(c, hx + hr * (long ? 1.05 : .9), hy + hr * .15, hr * (a.bear ? .2 : .13), hr * (a.bear ? .15 : .1), a.bear ? '#1d1d1d' : a.panda || a.mane === 'lion' || a.stripes ? '#3a2a25' : A.shade(a.a, -.2));
    }
    eye(c, hx + hr * .38, hy - hr * .15, hr * .13);
    if (a.rpanda) { ellNo(c, hx + hr * .36, hy - hr * .5, hr * .14, hr * .09, '#fbf4ea'); poly(c, [hx + hr * .3, hy - hr * .02, hx + hr * .44, hy - hr * .02, hx + hr * .32, hy + hr * .55], A.shade(a.b, -.32), false); } /* c147: white brow spot and the red panda's tear mark */
    if (!a.bear) ellNo(c, hx + hr * .25, hy + hr * .35, hr * .14, hr * .08, 'rgba(255,120,140,.35)');
    if (!a.trunk && !a.muzzle) { const nx = hx + hr * (a.snout === 'wedge' ? 1.15 : a.ears === 'donkey' || a.horn === 'nose' ? 1.05 : .9), ny = hy + hr * .32; c.save(); c.strokeStyle = 'rgba(38,26,20,.75)'; c.lineWidth = Math.max(.9, hr * .06); c.lineCap = 'round'; c.beginPath(); c.moveTo(nx - hr * .22, ny - hr * .02); c.quadraticCurveTo(nx - hr * .08, ny + hr * .12, nx + hr * .04, ny + hr * .01); c.stroke(); c.restore(); } /* c109: a small smile (Tap Zoo-like friendly faces) */
    c.restore(); /* c154: head block */
    c.restore();
  };

  A.d_hopper = (c, a, u, t, mv) => {
    const hop = mv ? Math.abs(Math.sin(t * 7)) * u * .35 : 0, br = Math.sin(t * 2.2) * u * .01;
    shadow(c, u * .6 - hop * .3, u * .16);
    c.save(); c.translate(0, -hop);
    if (a.roo) { c.strokeStyle = a.b; c.lineWidth = u * .22; c.lineCap = 'round'; c.beginPath(); c.moveTo(-u * .3, -u * .4); c.quadraticCurveTo(-u * 1.0, -u * .1, -u * 1.1, -u * .05); c.stroke(); }
    else ell(c, -u * .5, -u * .55, u * .16, u * .16, '#fff');
    if (a.roo) ell(c, u * .2, -u * .04, u * .48, u * .08, A.shade(a.b, -.15)); else ell(c, u * .05, -u * .06, u * .38, u * .1, A.shade(a.b, -.1)); // foot (c131 Art #1: the roo's long flat hind foot sticks out past the belly)
    const bx0 = u * (a.roo ? .42 : .5); ell(c, 0, -u * (a.roo ? .75 : .5) + br, bx0, u * (a.roo ? .6 : .45), a.b);    // body
    { const cy = -u * (a.roo ? .75 : .5) + br, ry = u * (a.roo ? .6 : .45); c.save(); c.beginPath(); c.ellipse(0, cy, bx0, ry, 0, 0, 7); c.clip(); ellNo(c, u * .18, -u * (a.roo ? .65 : .42), u * .25, u * (a.roo ? .42 : .3), a.l); c.fillStyle = 'rgba(60,35,25,.2)'; c.fillRect(-u, cy + ry * .45, 2 * u, u); c.restore(); } /* c125 Style #1: same shadow band over the hopper's belly */
    if (a.roo) ell(c, -u * .12, -u * .42, u * .34, u * .3, A.shade(a.b, -.08)); // c131 Art #1: a big hind haunch
    if (a.roo) rr(c, u * .35, -u * 1.0, u * .3, u * .1, u * .05, a.b);
    const hx = u * .38, hy = -u * (a.roo ? 1.45 : 1.0), hr = u * (a.roo ? .3 : .32);
    const ew = Math.sin(t * 1.7) * .08;
    if (a.ears === 'long') {
      ell(c, hx - hr * .5, hy - hr * 1.4, hr * .28, hr * 1.0, a.b, -.25 + ew); ellNo(c, hx - hr * .5, hy - hr * 1.35, hr * .13, hr * .75, a.a, -.25 + ew);
      ell(c, hx - hr * .05, hy - hr * 1.45, hr * .28, hr * 1.0, a.b, .1 - ew); ellNo(c, hx - hr * .05, hy - hr * 1.4, hr * .13, hr * .75, a.a, .1 - ew);
    } else if (a.roo) { for (const [ox, rot] of [[-.35, -.18 + ew], [.05, .12 - ew]]) { ell(c, hx + hr * ox, hy - hr * 1.3, hr * .22, hr * .85, a.b, rot); ellNo(c, hx + hr * ox, hy - hr * 1.25, hr * .1, hr * .6, a.l, rot); } /* c131 Art #1: tall narrow roo ears */
    } else {
      poly(c, [hx - hr * .6, hy - hr * .3, hx - hr * .5, hy - hr * 1.4, hx - hr * .1, hy - hr * .6], a.b);
      poly(c, [hx - hr * .2, hy - hr * .4, hx, hy - hr * 1.5, hx + hr * .3, hy - hr * .6], a.b);
    }
    ell(c, hx, hy, hr, hr * .9, a.b);
    ell(c, hx + hr * (a.roo ? .75 : .65), hy + hr * .25, hr * (a.roo ? .5 : .42), hr * (a.roo ? .34 : .32), a.l);
    ellNo(c, hx + hr * (a.roo ? 1.18 : 1.0), hy + hr * .1, hr * .13, hr * .1, a.roo ? '#3a2418' : a.a);
    eye(c, hx + hr * .3, hy - hr * .2, hr * .14);
    ellNo(c, hx + hr * .2, hy + hr * .35, hr * .15, hr * .08, 'rgba(255,120,140,.4)');
    c.restore();
  };

  A.d_bird = (c, a, u, t, mv) => {
    const w = mv ? Math.sin(t * 12) * .15 : 0, by = a.penguin ? -u * .65 : -u * .45;
    shadow(c, u * .55, u * .16);
    c.save(); c.rotate(w * .3);
    rr(c, -u * .2, -u * .12, u * .14, u * .12, 2, a.a); rr(c, u * .06, -u * .12, u * .14, u * .12, 2, a.a);
    if (a.penguin) {
      ell(c, 0, by, u * .45, u * .62, a.b); ellNo(c, u * .14, by + u * .08, u * .3, u * .48, a.l);
      ell(c, -u * .3, by + u * .05, u * .14, u * .38, a.b, .3 + w);
      const hx = u * .1, hy = by - u * .55;
      ell(c, hx, hy, u * .3, u * .28, a.b); ellNo(c, hx + u * .1, hy + u * .03, u * .18, u * .16, a.l);
      poly(c, [hx + u * .25, hy, hx + u * .5, hy + u * .06, hx + u * .25, hy + u * .12], a.a);
      eye(c, hx + u * .14, hy - u * .04, u * .05);
    } else {
      ell(c, -u * .05, by, u * .55, u * .32, a.b);
      poly(c, [-u * .5, by - u * .1, -u * .75, by - u * .3, -u * .55, by + u * .05], a.b);
      ell(c, -u * .1, by - u * .02, u * .3, u * .16, A.shade(a.b, -.08), -.2 + w);
      const hx = u * .38, hy = by - u * .45;
      c.fillStyle = a.b; c.fillRect(u * .25, hy, u * .2, u * .35);
      ell(c, hx, hy, u * .24, u * .22, a.duck ? '#3f8f4f' : a.b);
      ell(c, hx + u * .3, hy + u * .06, u * .17, u * .07, a.a);
      eye(c, hx + u * .08, hy - u * .05, u * .05);
    }
    c.restore();
  };

  A.d_seal = (c, a, u, t) => {
    const r = Math.sin(t * 1.6) * .05;
    /* c87 Style #2: no pale wake ellipse */
    c.save(); c.rotate(r);
    const wal = a.walrus, ot = a.otter, sl = a.sealion; /* c131 Art #2: seal, otter and walrus are three animals, not one sprite in three colours; c147: the sea lion props up on its front flippers */
    if (ot) poly(c, [-u * .68, -u * .3, -u * 1.2, -u * .16, -u * .68, -u * .12], a.b); // one thick tapered otter tail
    else { // rear flippers splayed in a V
    poly(c, [-u * .7, -u * .22, -u * 1.05, -u * .5, -u * .95, -u * .2], a.a);
    poly(c, [-u * .7, -u * .2, -u * 1.08, -u * .05, -u * .85, u * .02], a.a); }
    // C-curve body: low at the back, chest raised
    c.beginPath(); c.moveTo(-u * .75, -u * .2);
    c.quadraticCurveTo(-u * .5, -u * .05, u * .05, -u * .08);
    c.quadraticCurveTo(u * .45, -u * .12, u * .48, -u * .7);
    c.quadraticCurveTo(u * .35, -u * 1.0, u * .1, -u * .75);
    c.quadraticCurveTo(-u * .25, -u * .48, -u * .75, -u * .38); c.closePath();
    c.fillStyle = vol(c, a.b, -u * .2 * DIR, -u * .45, u * .1 * DIR, u * .4); /* c108: cel bands on sea animals too */ c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
    c.save(); c.clip(); ellNo(c, u * .2, -u * .25, u * .45, u * .2, a.l, -.4); c.restore();
    if (sl) { ell(c, u * .36, -u * 1.0, u * .17, u * .3, a.b, .25); ell(c, u * .5, -u * .08, u * .2, u * .07, a.a, .2); } /* c147: neck up, front flipper planted flat */ else ell(c, u * .25, -u * .2, u * .22, u * .08, a.a, .7); // front flipper
    const hx = u * (sl ? .44 : .38), hy = -u * (sl ? 1.28 : 1.0), hs = wal ? 1.25 : ot ? .78 : sl ? .88 : 1;
    if (ot) { ell(c, hx - u * .1, hy - u * .17, u * .06, u * .06, a.b); ell(c, hx + u * .09, hy - u * .19, u * .06, u * .06, a.b); } // small round otter ears
    ell(c, hx, hy, u * .27 * hs, u * .24 * hs, a.b);
    if (ot) { ellNo(c, hx + u * .06, hy + u * .05, u * .16, u * .11, a.l); ell(c, u * .46, -u * .58, u * .07, u * .06, a.a); ell(c, u * .36, -u * .52, u * .07, u * .06, a.a); } // pale face mask, paws at the chest
    if (wal) { poly(c, [hx + u * .2, hy + u * .16, hx + u * .24, hy + u * .55, hx + u * .3, hy + u * .16], '#f6efdc'); poly(c, [hx + u * .33, hy + u * .15, hx + u * .38, hy + u * .52, hx + u * .43, hy + u * .14], '#f6efdc'); // inked ivory tusks
      ell(c, hx + u * .19, hy + u * .1, u * .14, u * .11, a.l); ell(c, hx + u * .37, hy + u * .1, u * .14, u * .11, a.l); } // wide whisker pad
    else if (sl) ell(c, hx + u * .26, hy + u * .07, u * .16, u * .08, a.l); /* c149 Art #2: a narrow, long, dog-like muzzle (the seal's is round) */
    else ell(c, hx + u * .2 * hs, hy + u * .07, u * .15 * hs, u * .11 * hs, a.l);
    ellNo(c, hx + u * (wal ? .3 : .3 * hs), hy + u * (wal ? -.02 : .01), u * .055, u * .045, '#222');
    c.fillStyle = 'rgba(40,40,40,.55)'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(hx + u * (.17 + k * .06) * (wal ? 1.15 : hs), hy + u * .1, u * .015, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = Math.max(1, u * .02); c.lineCap = 'round';
    for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(hx + u * .2 * (wal ? 1.15 : hs), hy + u * .1); c.lineTo(hx + u * .33 * (wal ? 1.15 : hs), hy + u * .09 + k * u * .04); c.stroke(); } /* c212 (c209 Style #3): whiskers end inside the muzzle pad (past it, the ink pass outlined them as black brushes) */
    eye(c, hx + u * .05, hy - u * .06, u * .065);
    if (sl) ell(c, hx - u * .14, hy - u * .02, u * .07, u * .11, a.a, .3); /* c147: ear flap, the sea lion's tell; c149 Art #2: bigger than the eye */
    c.restore();
  };

  A.d_turtle = (c, a, u, t) => {
    const p = Math.sin(t * 2.5) * .35;
    /* c87 Style #2: no pale wake ellipse */
    ell(c, -u * .2, -u * .2, u * .32, u * .1, a.l, -.6 - p);
    ell(c, u * .35, -u * .22, u * .35, u * .12, a.l, .6 + p);
    ell(c, 0, -u * .35, u * .6, u * .32, a.a);
    ellNo(c, 0, -u * .4, u * .48, u * .24, a.b);
    { c.save(); c.beginPath(); c.ellipse(0, -u * .4, u * .48, u * .24, 0, 0, 7); c.clip(); c.strokeStyle = A.shade(a.b, -.28); c.lineWidth = L; c.lineJoin = 'round'; /* c131 Style #2: hexagon scutes (the 5 stroked rings read as a well-known logo) */
      const hex = (x0, y0, r) => { c.beginPath(); for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2 + Math.PI / 6; c[k ? 'lineTo' : 'moveTo'](x0 + Math.cos(an) * r, y0 + Math.sin(an) * r * .62); } c.closePath(); c.fillStyle = A.shade(a.b, .1); c.fill(); c.stroke(); };
      for (const x0 of [-.24, 0, .24]) hex(x0 * u, -u * .42, u * .12);
      c.beginPath(); for (const [x1, y1, x2, y2] of [[-.36, -.42, -.5, -.42], [.36, -.42, .5, -.42], [-.12, -.36, -.18, -.18], [.12, -.36, .18, -.18], [-.12, -.48, -.16, -.66], [.12, -.48, .16, -.66]]) { c.moveTo(x1 * u, y1 * u); c.lineTo(x2 * u, y2 * u); } c.stroke(); c.restore(); }
    ell(c, u * .65, -u * .35, u * .17, u * .14, a.l);
    eye(c, u * .7, -u * .38, u * .04);
  };

  A.d_cetacean = (c, a, u, t) => {
    const sw = Math.sin(t * 2) * .08, k = a.whale ? 1.25 : 1;
    /* c87 Style #2: no pale wake ellipse */
    c.save(); c.translate(0, -u * .35); c.rotate(sw * .4);
    c.save(); c.translate(-u * .95 * k, 0); c.rotate(sw * 2);
    poly(c, [0, -u * .05, -u * .35, -u * .35, -u * .25, 0, -u * .35, u * .3, 0, u * .05], a.b); c.restore();
    c.beginPath(); c.moveTo(-u * 1.0 * k, 0);
    c.quadraticCurveTo(-u * .3 * k, -u * .5, u * .55 * k, -u * .25);
    c.quadraticCurveTo(u * .95 * k, -u * .1, u * (a.beak ? .85 : 1.0) * k, u * .05);
    c.quadraticCurveTo(u * .3 * k, u * .38, -u * 1.0 * k, 0); c.closePath();
    c.fillStyle = vol(c, a.b, -u * .2 * DIR, -u * .45, u * .1 * DIR, u * .4); /* c108: cel bands on sea animals too */ c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
    c.save(); c.clip();
    ellNo(c, u * .2 * k, u * .25, u * .8 * k, u * .2, a.l);
    if (a.orca) { const pc = lum(a.b) > .6 ? a.a : '#fff'; /* c113 QA #2: a pale (rare) orca gets dark patches */ ellNo(c, u * .45, -u * .12, u * .14, u * .07, pc, -.2); ellNo(c, -u * .2, u * .05, u * .3, u * .12, pc, -.3); }
    if (a.whale) { c.strokeStyle = A.shade(a.l, -.15); c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(u * .1 * k, u * (.12 + i * .05)); c.lineTo(u * .8 * k, u * (.06 + i * .04)); c.stroke(); } }
    c.restore();
    if (a.beak) ell(c, u * 1.0 * k, u * .06, u * .2, u * .07, a.b);
    if (a.beak) { // falcate (swept-back, curved) fin
      c.beginPath(); c.moveTo(-u * .05 * k, -u * .3); c.quadraticCurveTo(u * .02, -u * .5, -u * .22, -u * .68); c.quadraticCurveTo(u * .25, -u * .5, u * .3 * k, -u * .26); c.closePath();
      c.fillStyle = a.a; c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
      c.strokeStyle = '#2b3a46'; c.lineWidth = Math.max(1, u * .025); c.beginPath(); c.moveTo(u * 1.12 * k, u * .1); c.quadraticCurveTo(u * .95 * k, u * .17, u * .75 * k, u * .1); c.stroke();
    } else if (a.beluga) { ell(c, u * .78, -u * .16, u * .3, u * .24, a.b); ellNo(c, u * .74, -u * .24, u * .14, u * .07, '#ffffff', -.3); ell(c, u * 1.02, u * .02, u * .1, u * .06, a.b); c.strokeStyle = A.shade(a.b, -.25); c.lineWidth = Math.max(1, u * .025); c.beginPath(); c.moveTo(-u * .3, -u * .3); c.quadraticCurveTo(u * .05, -u * .38, u * .3, -u * .3); c.stroke(); } /* c147: the beluga's round melon and short beak; a back ridge, no fin */
    else poly(c, [-u * .1 * k, -u * .32, u * .1 * k, -u * (a.orca ? .85 : .6), u * .25 * k, -u * .28], a.a === '#ffffff' ? a.b : a.a);
    ell(c, u * .1 * k, u * .14, u * .2, u * .07, A.shade(a.b, -.15), .5);
    eye(c, u * (a.beluga ? .74 : .6) * k, -u * .02, u * .055);
    c.restore();
    if (a.whale) { // spout
      const ph = (t % 6) / 6; if (ph < .35) {
        const h = Math.sin(ph / .35 * Math.PI) * u * .9; c.fillStyle = 'rgba(220,240,255,.85)';
        for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(u * .4 + Math.sin(i * 1.7) * u * .15, -u * .7 - h * (i / 6), u * (.08 + i * .015), 0, 7); c.fill(); }
      }
    }
  };

  A.d_shark = (c, a, u, t) => {
    const sw = Math.sin(t * 2.6) * .1;
    /* c87 Style #2: no pale wake ellipse */
    c.save(); c.translate(0, -u * .3); c.rotate(sw * .3 - .08); /* c200 (c197 Style #2): nose up a touch */
    c.save(); c.translate(-u * .9, 0); c.rotate(sw * 2);
    c.beginPath(); c.moveTo(0, -u * .02); c.quadraticCurveTo(-u * .1, -u * .3, -u * .36, -u * .62); c.quadraticCurveTo(-u * .24, -u * .26, -u * .17, -u * .03); c.quadraticCurveTo(-u * .24, u * .1, -u * .29, u * .22); c.quadraticCurveTo(-u * .1, u * .13, 0, u * .06); c.closePath(); c.fillStyle = vol(c, a.b, -u * .2, -u * .5, 0, u * .2); c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.lineJoin = 'round'; c.stroke(); c.restore(); // c200: a curved, notched tail (was two straight triangles)
    c.beginPath(); c.moveTo(-u * .95, 0); c.quadraticCurveTo(-u * .2, -u * .4, u * .7, -u * .1);
    c.lineTo(u * 1.05, u * .02); c.quadraticCurveTo(u * .2, u * .32, -u * .95, 0); c.closePath();
    c.fillStyle = vol(c, a.b, -u * .2 * DIR, -u * .45, u * .1 * DIR, u * .4); /* c108: cel bands on sea animals too */ c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
    c.save(); c.clip();
    c.beginPath(); c.moveTo(-u, u * .3); for (let i = 0; i <= 10; i++) c.lineTo(-u + i * u * .2, u * (i % 2 ? .02 : .1)); c.lineTo(u * 1.1, u * .3); c.closePath(); c.fillStyle = a.l; c.fill();
    c.restore();
    c.beginPath(); c.moveTo(u * .26, -u * .21); c.quadraticCurveTo(u * .13, -u * .62, -u * .16, -u * .8); c.quadraticCurveTo(-u * .06, -u * .45, -u * .22, -u * .26); c.closePath(); c.fillStyle = vol(c, a.b, 0, -u * .8, u * .1, -u * .2); c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke(); /* c200 (c197 Style #2): a falcate dorsal, convex front, concave back, hooked tip (was a straight triangle) */
    c.strokeStyle = A.shade(a.b, .28); c.lineWidth = Math.max(1, u * .03); c.lineCap = 'round'; c.beginPath(); c.moveTo(u * .2, -u * .27); c.quadraticCurveTo(u * .09, -u * .6, -u * .12, -u * .74); c.stroke(); // a lit leading edge
    poly(c, [u * .1, u * .1, -u * .1, u * .42, u * .32, u * .14], a.a);
    c.strokeStyle = a.a; c.lineWidth = Math.max(1, u * .025);
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(u * (.38 + i * .05), -u * .1); c.lineTo(u * (.36 + i * .05), u * .04); c.stroke(); }
    c.strokeStyle = '#3a2a2a'; c.lineWidth = Math.max(1, u * .03); c.beginPath(); c.moveTo(u * .95, u * .07); c.quadraticCurveTo(u * .8, u * .13, u * .62, u * .08); c.stroke();
    c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) poly(c, [u * (.7 + i * .07), u * .085, u * (.735 + i * .07), u * .14, u * (.77 + i * .07), u * .085], '#fff', false);
    ellNo(c, u * .75, -u * .05, u * .045, u * .045, '#111');
    c.restore();
  };

  /* -------- blue whale: its own shape — fat blunt head, tiny fin, wide flat flukes -------- */
  A.d_whale = (c, a, u, t) => {
    const sw = Math.sin(t * 1.2) * .05;
    /* c87 Style #2: no pale wake ellipse */
    c.save(); c.translate(0, -u * .35); c.rotate(sw * .3);
    c.save(); c.translate(-u * 1.15, -u * .02); c.rotate(sw * 1.5);
    c.beginPath(); c.moveTo(u * .05, 0); c.quadraticCurveTo(-u * .25, -u * .05, -u * .45, -u * .2); c.quadraticCurveTo(-u * .3, 0, -u * .45, u * .2); c.quadraticCurveTo(-u * .25, u * .05, u * .05, 0);
    c.fillStyle = a.a; c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke(); c.restore();
    c.beginPath(); c.moveTo(-u * 1.15, -u * .02);
    c.quadraticCurveTo(-u * .5, -u * .3, u * .35, -u * .42);           // back rises toward the head
    c.quadraticCurveTo(u * 1.25, -u * .45, u * 1.2, u * .02);           // big blunt rounded head
    c.quadraticCurveTo(u * 1.15, u * .38, u * .4, u * .36);             // deep jaw
    c.quadraticCurveTo(-u * .5, u * .26, -u * 1.15, u * .02); c.closePath();
    c.fillStyle = vol(c, a.b, -u * .2 * DIR, -u * .45, u * .1 * DIR, u * .4); /* c108: cel bands on sea animals too */ c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
    c.save(); c.clip();
    ellNo(c, u * .45, u * .3, u * .85, u * .16, a.l);
    c.strokeStyle = A.shade(a.l, -.18); c.lineWidth = Math.max(1, u * .02);
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(u * .05, u * (.2 + i * .035)); c.quadraticCurveTo(u * .6, u * (.24 + i * .035), u * 1.1, u * (.16 + i * .03)); c.stroke(); }
    for (let i = 0; i < 9; i++) ellNo(c, u * (-.8 + i * .2), -u * (.05 + (i % 3) * .06), u * .035, u * .02, A.shade(a.b, .2)); // mottling
    c.restore();
    c.strokeStyle = A.shade(a.b, -.35); c.lineWidth = Math.max(1, u * .025); c.beginPath(); c.moveTo(u * 1.15, u * .1); c.quadraticCurveTo(u * .9, u * .2, u * .55, u * .16); c.stroke(); // mouth line
    poly(c, [-u * .62, -u * .2, -u * .5, -u * .32, -u * .45, -u * .22], a.a);   // tiny dorsal nub, far back
    ell(c, u * .2, u * .32, u * .28, u * .07, a.a, .35);                        // flipper
    eye(c, u * .62, u * .1, u * .05);
    c.restore();
    const ph = (t % 6) / 6; if (ph < .35) { // spout from the blowhole
      const h = Math.sin(ph / .35 * Math.PI) * u * .9; c.fillStyle = 'rgba(220,240,255,.85)';
      for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(u * .75 + Math.sin(i * 1.7) * u * .15, -u * .8 - h * (i / 7), u * (.07 + i * .015), 0, 7); c.fill(); }
    }
  };

  /* -------- habitat ground fill (top of a habitat) -------- */
  const GROUND = {
    grass: ['#8fcf63', '#7cc152'], pond: ['#8fcf63', '#7cc152'], dirt: ['#d1a777', '#c09468'], snow: ['#b9d4e7', '#a5c3da'] /* c125 Style #3: cool packed snow, so white coats read by value */,
    sand: ['#ecd29a', '#e2c385'], savanna: ['#c2c062', '#adab52'] /* c137 Style #1: dry olive grass, so lion/giraffe/cheetah stand out from their floor */, bamboo: ['#86c66a', '#74b25a'], jungle: ['#5fae5a', '#4f9a4c'],
    water: ['#5cc4e6', '#4bb4da'], deep: ['#3a93c9', '#2f82b8'],
  }; A.GROUND = GROUND;
  A.habitat = (c, sp, x, y, w, h, T, t, seed) => {
    L = Math.max(1, T * .03); const g = GROUND[sp.ground] || GROUND.grass, W = w * T, H = h * T, pad = T * .12;
    rr(c, x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25, g[0], false);
    c.save(); c.beginPath(); c.roundRect(x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25); c.clip();
    let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    if (sp.zone === 'ocean') { // a tank on land: tiled stone rim, shallow-to-deep water, coral and weed, caustics (all baked)
      const deep = sp.ground === 'deep', rim = T * .2;
      c.fillStyle = '#e8e2d6'; c.fillRect(x, y, W, H); /* c71 Style #3: warm paving stone, not cold grey */
      c.strokeStyle = '#cfc6b4'; c.lineWidth = 2; for (let k = x; k < x + W; k += T * .5) { c.beginPath(); c.moveTo(k, y); c.lineTo(k, y + H); c.stroke(); } for (let k = y; k < y + H; k += T * .5) { c.beginPath(); c.moveTo(x, k); c.lineTo(x + W, k); c.stroke(); }
      c.strokeStyle = '#9fb0bc'; c.lineWidth = 3; c.beginPath(); c.roundRect(x + pad + rim, y + pad + rim, W - (pad + rim) * 2, H - (pad + rim) * 2, T * .2); c.stroke();
      c.beginPath(); c.roundRect(x + pad + rim, y + pad + rim, W - (pad + rim) * 2, H - (pad + rim) * 2, T * .2); c.clip();
      const lg = c.createRadialGradient(x + W / 2, y + H / 2, 0, x + W / 2, y + H / 2, Math.max(W, H) * .55);
      lg.addColorStop(0, '#5cc8ec'); lg.addColorStop(.6, deep ? '#2f8fc8' : '#3aa6d6'); lg.addColorStop(1, deep ? '#1d6aa3' : '#2a86bf'); /* c71: light in the middle, deep toward the walls */ c.fillStyle = lg; c.fillRect(x, y, W, H);
      for (let i = 0; i < w * h * 1.5; i++) { const px = x + rnd() * W, py = y + rnd() * H; ellNo(c, px, py, T * .16, T * .05, 'rgba(255,255,255,.16)'); } // caustics
      for (let i = 0; i < 2; i++) { const px = x + W * (.25 + rnd() * .5), py = y + H * (i ? .78 : .22); ellNo(c, px, py, W * .2, H * .09, 'rgba(255,248,220,.28)'); } /* c47: sandy floor patches; c55 Style #1: pale, so the water stays clean blue */
      for (let i = 0; i < 2; i++) { const px = x + W * (i ? .78 : .2), py = y + H * (.4 + rnd() * .3), r = T * (.1 + rnd() * .06); ell(c, px, py, r, r * .75, '#8f9aa3'); ellNo(c, px - r * .25, py - r * .25, r * .45, r * .3, '#b8c2ca'); } /* rocks on the floor */
      const n = 3 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) { const side = i % 4, f = .15 + rnd() * .7, px = side < 2 ? x + W * f : x + (side === 2 ? W * .14 : W * .86), py = side < 2 ? y + (side ? H * .86 : H * .14) : y + H * f;
        if (i % 3 === 2) { c.strokeStyle = '#3f9a6a'; c.lineWidth = 4; c.lineCap = 'round'; for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(px + k * 6, py + 8); c.quadraticCurveTo(px + k * 10, py - 6, px + k * 4, py - 18); c.stroke(); } }
        else { const col = i % 3 ? '#ffb067' : '#ff8fa3'; ellNo(c, px, py, T * .14, T * .1, A.shade(col, -.15)); ellNo(c, px - 4, py - 3, T * .08, T * .06, col); ellNo(c, px + 6, py - 1, T * .06, T * .05, A.shade(col, .15)); } }
    } else {
      // lit patch top-left, then ground-specific texture, a worn gate patch, and a dark rim under the fence (all baked)
      const lg = c.createRadialGradient(x + W * .3, y + H * .3, 0, x + W * .3, y + H * .3, Math.max(W, H) * .6); lg.addColorStop(0, A.shade(g[0], .12)); lg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = lg; c.fillRect(x, y, W, H);
      const gr = sp.ground;
      for (let i = 0; i < w * h * 2.5; i++) { const px = x + rnd() * W, py = y + rnd() * H, k = i % 3; ellNo(c, px, py, T * (.22 + rnd() * .22), T * (.13 + rnd() * .12), k === 0 ? A.shade(g[0], .1) : k === 1 ? A.shade(g[1] || g[0], -.08) : A.shade(g[0], -.04)); } /* c121 Style #2: soft painted patches like the lawn, not a flat mat */
      for (let i = 0; i < w * h * 4; i++) { const px = x + rnd() * W, py = y + rnd() * H;
        if (gr === 'dirt' || gr === 'sand' && i % 3) { ellNo(c, px, py, T * .06, T * .045, gr === 'dirt' ? '#b08a60' : '#d9b978'); ellNo(c, px - 1, py - 1, T * .025, T * .02, gr === 'dirt' ? '#e0c8a4' : '#f4e2b0'); }
        else if (gr === 'savanna') { c.strokeStyle = '#8f8d3c'; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 3, py - 8); c.moveTo(px, py); c.lineTo(px + 3, py - 7); c.stroke(); }
        else if (gr === 'snow') { if (i % 2) { ellNo(c, px + 2, py + 3, T * .14, T * .06, '#9dbcd3'); ellNo(c, px, py, T * .14, T * .06, '#eef6fb'); } } /* c125 Style #3: fewer, softer drifts on the mid-value floor */
        else { c.strokeStyle = A.shade(g[0], -.2); c.lineWidth = 2; c.beginPath(); c.moveTo(px - 4, py - 5); c.lineTo(px, py + 2); c.lineTo(px + 4, py - 6); c.stroke(); if (gr === 'jungle' && i % 2) ellNo(c, px + 6, py + 4, T * .06, T * .03, '#3f8a3c', i); }
      }
      if (gr === 'dirt') { c.strokeStyle = '#a57f55'; c.lineWidth = 2; for (let k = 0; k < 2; k++) { const px = x + W * (.3 + rnd() * .4), py = y + H * (.3 + rnd() * .4); c.beginPath(); c.moveTo(px, py); c.lineTo(px + T * .2, py + T * .08); c.lineTo(px + T * .3, py - T * .05); c.stroke(); } }
      if (gr === 'savanna') A.water(c, x + W * .7, y + H * .68, W * .16, H * .1, '#c9a86a');
      ellNo(c, x + W * .82, y + H * .82, W * .14, H * .1, A.shade(g[0], .1));
      c.save(); c.globalAlpha = .35; c.strokeStyle = A.shade(g[1], -.3); c.lineWidth = T * .28; c.beginPath(); c.roundRect(x + pad, y + pad, W - pad * 2, H - pad * 2, T * .25); c.stroke(); c.restore();
      if (sp.ground === 'pond') A.water(c, x + W * .74, y + H * .3, W * .24, H * .22, A.shade(g[0], -.25)); /* c118 Style #3: off the animal's home spot (right corner) */
      if (sp.ground === 'snow') A.water(c, x + W * .76, y + H * .62, W * .18, H * .13, '#c8dff0', 1); /* c118: off the animal's spot; c119 QA #1: clear of both boulder spots too */
    }
    c.restore();
    if (sp.zone !== 'ocean') { /* c125 (c122 Style #3): an inked stone kerb edges every land pen, under the fence */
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
  A.prop = (c, kind, x, y, s, t) => {
    L = Math.max(1, s * .03);
    ellNo(c, x, y, s * .42, s * .14, 'rgba(0,0,0,.18)');
    if (kind === 'hay') { /* c143 Art #1 / Style #2: an inked iso hay bale on a low pallet (the flat rack read as a sign) */ c.strokeStyle = OUT; c.lineWidth = L * 1.2; c.lineJoin = 'round';
      poly(c, [x - s * .4, y - s * .04, x, y + s * .14, x + s * .4, y - s * .04, x, y - s * .22], '#a8743f'); c.beginPath(); c.moveTo(x - s * .4, y - s * .04); c.lineTo(x, y + s * .14); c.lineTo(x + s * .4, y - s * .04); c.stroke();
      const t0 = [x - s * .32, y - s * .42, x, y - s * .58, x + s * .32, y - s * .42, x, y - s * .26], dy = s * .3;
      poly(c, [t0[0], t0[1], t0[6], t0[7], t0[6], t0[7] + dy, t0[0], t0[1] + dy], '#e2c25a'); poly(c, [t0[6], t0[7], t0[4], t0[5], t0[4], t0[5] + dy, t0[6], t0[7] + dy], '#c9a23a'); poly(c, t0, '#f3dc7a');
      c.strokeStyle = '#9c7a2e'; c.lineWidth = L * 1.1; c.beginPath(); for (const f of [.35, .7]) { c.moveTo(t0[0] + (t0[6] - t0[0]) * f, t0[1] + (t0[7] - t0[1]) * f); c.lineTo(t0[0] + (t0[6] - t0[0]) * f, t0[1] + (t0[7] - t0[1]) * f + dy); c.moveTo(t0[6] + (t0[4] - t0[6]) * f, t0[7] + (t0[5] - t0[7]) * f); c.lineTo(t0[6] + (t0[4] - t0[6]) * f, t0[7] + (t0[5] - t0[7]) * f + dy); } c.stroke();
      c.strokeStyle = '#c9a23a'; c.lineWidth = L * .8; c.beginPath(); for (const [ax, ay] of [[-.12, -.45], [.02, -.5], [.14, -.42], [-.02, -.36], [.36, -.02], [-.36, -.02]]) { c.moveTo(x + s * ax, y + s * ay); c.lineTo(x + s * (ax + .05), y + s * (ay - .06)); } c.stroke(); return; }
    if (kind === 'floe') { /* c143 Art #1: an ice floe with a fish on it, the ★4 snow prop */ ell(c, x, y - s * .06, s * .46, s * .2, '#9cc9e6'); ell(c, x, y - s * .12, s * .42, s * .17, '#f4fbff'); ellNo(c, x - s * .12, y - s * .16, s * .16, s * .06, '#ffffff');
      c.fillStyle = '#8a98a6'; c.strokeStyle = OUT; c.lineWidth = L; c.beginPath(); c.ellipse(x + s * .08, y - s * .16, s * .12, s * .05, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x + s * .19, y - s * .16); c.lineTo(x + s * .28, y - s * .22); c.lineTo(x + s * .28, y - s * .1); c.closePath(); c.fill(); c.stroke(); return; }
    if (kind === 'lilies') { /* c143 Art #1: lily pads and a pink flower, the ★4 pond prop */ for (const [dx, dy, r] of [[-.2, -.02, .16], [.16, .02, .13], [-.02, -.14, .12]]) { c.fillStyle = '#5fae4a'; c.strokeStyle = OUT; c.lineWidth = L; c.beginPath(); c.ellipse(x + s * dx, y + s * dy, s * r, s * r * .5, 0, .35, Math.PI * 2 - .05); c.lineTo(x + s * dx, y + s * dy); c.closePath(); c.fill(); c.stroke(); }
      for (let k = 0; k < 5; k++) { const an = k / 5 * Math.PI * 2; ell(c, x - s * .02 + Math.cos(an) * s * .06, y - s * .2 + Math.sin(an) * s * .03, s * .06, s * .035, '#f6a3c0'); } ellNo(c, x - s * .02, y - s * .2, s * .035, s * .025, '#ffd23f'); return; }
    if (kind === 'frame') { /* c143: a climbing frame with a rope, the ★4 prop for apes */ c.strokeStyle = OUT; c.lineWidth = s * .09 + L * 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s * .38, y); c.lineTo(x - s * .3, y - s * .95); c.moveTo(x + s * .38, y); c.lineTo(x + s * .3, y - s * .95); c.moveTo(x - s * .34, y - s * .9); c.lineTo(x + s * .34, y - s * .9); c.stroke();
      c.strokeStyle = '#a8743f'; c.lineWidth = s * .09; c.stroke(); c.strokeStyle = '#d9c49a'; c.lineWidth = L * 1.4; c.beginPath(); c.moveTo(x, y - s * .9); c.quadraticCurveTo(x + s * .05, y - s * .5, x, y - s * .3); c.stroke(); ell(c, x, y - s * .28, s * .07, s * .07, '#d9c49a'); return; }
    if (kind === 'iceberg') { poly(c, [x - s * .42, y, x - s * .3, y - s * .4, x - s * .18, y - s * .3, x - s * .05, y - s * .78, x + s * .12, y - s * .45, x + s * .24, y - s * .55, x + s * .42, y], '#f4fbff'); poly(c, [x - s * .05, y - s * .78, x + s * .12, y - s * .45, x + s * .24, y - s * .55, x + s * .42, y, x + s * .05, y], '#cfe7f5', false); }
    if (kind === 'bush2') { ell(c, x, y - s * .25, s * .36, s * .26, '#3f8f3a'); ellNo(c, x - s * .12, y - s * .35, s * .14, s * .08, '#5aae4c'); }
    if (kind === 'reeds') for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * s * .1; c.strokeStyle = '#4f8a3a'; c.lineWidth = s * .04; c.beginPath(); c.moveTo(bx, y); c.quadraticCurveTo(bx + s * .05, y - s * .3, bx + (i - 2) * s * .04, y - s * (.5 + (i % 2) * .15)); c.stroke(); if (i % 2) rr(c, bx - s * .03, y - s * .55, s * .06, s * .14, s * .03, '#8b5a2b'); }
    if (kind === 'rock') { ell(c, x, y - s * .2, s * .38, s * .26, '#a99d8b'); ellNo(c, x - s * .12, y - s * .3, s * .14, s * .07, 'rgba(255,255,255,.35)'); ell(c, x + s * .3, y - s * .08, s * .16, s * .12, '#958a79'); }
    if (kind === 'bamboo') for (let i = 0; i < 4; i++) { const bx = x + (i - 1.5) * s * .16, hh = s * (.9 + (i % 2) * .35); rr(c, bx - s * .05, y - hh, s * .1, hh, 3, '#6aa84f'); for (let k = 1; k < 4; k++) rr(c, bx - s * .06, y - hh * k / 4, s * .12, s * .03, 1, '#4f8a3a', false); ell(c, bx + s * .1, y - hh * .8, s * .12, s * .04, '#7fc35c', -.5); }
    if (kind === 'acacia') { /* c114 Style #1 (tall, so the canopy clears the animals): a forked trunk under a layered, flat-topped canopy (inked, cel bands), not a floating disc */
      c.lineCap = 'round'; for (const [col, w] of [[OUT, s * .1 + 2 * L], ['#8b5a2b', s * .1]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s * 0.72); c.lineTo(x - s * .22, y - s * 1.31); c.moveTo(x, y - s * 0.72); c.lineTo(x + s * .2, y - s * 1.38); c.stroke(); }
      ell(c, x + s * .02, y - s * 1.38, s * .58, s * .17, '#5f8f34'); ell(c, x - s * .12, y - s * 1.55, s * .36, s * .12, '#6fa23e'); ell(c, x + s * .2, y - s * 1.52, s * .3, s * .1, '#6fa23e'); ellNo(c, x - s * .16, y - s * 1.63, s * .2, s * .05, '#93c25a'); }
    if (kind === 'log') { rr(c, x - s * .4, y - s * .22, s * .8, s * .22, s * .1, '#9b6a3c'); ell(c, x + s * .38, y - s * .11, s * .08, s * .11, '#d1a777'); }
    if (kind === 'boulder') { ell(c, x, y - s * .25, s * .34, s * .3, '#9fa6ad'); ellNo(c, x - s * .1, y - s * .38, s * .12, s * .07, 'rgba(255,255,255,.35)'); }
  };
  const PRC = new Map();
  A.propCached = (c, kind, x, y, s, px) => {
    const sc = step(px), k = kind + '|' + Math.round(s) + '|' + sc, m = s * 1.6;
    let e = PRC.get(k);
    if (!e) { const cv = document.createElement('canvas'); cv.width = Math.ceil(m * 2 * sc); cv.height = Math.ceil(m * 2 * sc); const g = cv.getContext('2d'); g.scale(sc, sc); A.prop(g, kind, m, m * 1.5, s, 0);
      const b = crop(cv); e = { cv: b.cv, ox: m - b.x0 / sc, oy: m * 1.5 - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; PRC.set(k, e); }
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
  };
  A.PROPS3 = { grass: 'hay', dirt: 'hay', savanna: 'hay', sand: 'hay', snow: 'floe', jungle: 'frame', bamboo: 'frame', pond: 'lilies' }; // c143: the ★4 prop
  A.PROPS2 = { snow: 'boulder', savanna: 'rock', sand: 'log', bamboo: 'rock', jungle: 'bush2', dirt: 'log', grass: 'log', pond: 'reeds' };
  A.PROPS = { snow: 'iceberg', savanna: 'acacia', sand: 'rock', bamboo: 'bamboo', jungle: 'log', dirt: 'rock', water: 'boulder' };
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
  const DGC = new Map(), STATIC_DECOR = new Set(['bin', 'sweeper', 'tree', 'flowers', 'bush', 'bench', 'arch', 'statue', 'palm', 'lamp', 'mangrove', 'turtlenest', 'palmgrove']) /* c55: palms and lamps baked (live palms cost ~10 fps at zoom 1) */;
  A.decorCached = (c, idv, x, y, T, t, px) => {
    const [id, vs] = idv.split(':'), v = +vs || 0;
    if (!STATIC_DECOR.has(id) && !id.startsWith('gs_')) return A.decor(c, id, x, y, T, t); /* c151: gold statues are baked too */
    const d = Z.DC[id], sc = step(px), k = idv + '|' + T + '|' + sc, mx = T * .5, my = T * 1.2;
    let e = DGC.get(k);
    if (!e && (A.sprBudget <= 0 || A.over())) e = DGC.get(idv + '|' + T + '|any');
    if (!e) { A.sprBudget--; A.baked++; const b0 = performance.now(), cv = document.createElement('canvas'); cv.width = Math.ceil((d.w * T + mx * 2) * sc); cv.height = Math.ceil((d.h * T + my + T * .3) * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc); A.decor(g, id, mx, my, T, 0, v);
      const b = crop(cv); e = { cv: b.cv, ox: mx - b.x0 / sc, oy: my - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; DGC.set(k, e); DGC.set(idv + '|' + T + '|any', e); A.bakeMs += performance.now() - b0; }
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
  };
  // the drawn pixel box of a decor (relative to the x,y passed to decor/decorCached), measured once: taps hit what you see
  const DBOX = new Map();
  A.decorBox = (idv, T) => {
    const [id, vs] = idv.split(':'), v = +vs || 0, k = idv + '|' + T; let e = DBOX.get(k); if (e) return e;
    const d = Z.DC[id], mx = T * .5, my = T * 1.6, cv = document.createElement('canvas'); cv.width = Math.ceil(d.w * T + mx * 2); cv.height = Math.ceil(d.h * T + my + T * .3);
    const g = cv.getContext('2d'); A.decor(g, id, mx, my, T, 0, v); const b = crop(cv);
    e = { ox: mx - b.x0, oy: my - b.y0, w: b.cv.width, h: b.cv.height }; DBOX.set(k, e); return e;
  };
  A.isoBox = (c, cx, by, hw, h, top, left, right) => { const hh = hw * .5; // c75 Style #2: an isometric plinth (two lit/shaded faces and a top), not a flat rectangle
    poly(c, [cx - hw, by - hh, cx, by, cx, by - h, cx - hw, by - hh - h], left); poly(c, [cx, by, cx + hw, by - hh, cx + hw, by - hh - h, cx, by - h], right); poly(c, [cx - hw, by - hh - h, cx, by - h, cx + hw, by - hh - h, cx, by - hh * 2 - h], top); };
  const GOLD = {}; A.goldArt = sp => GOLD[sp] || (GOLD[sp] = Object.assign({}, Z.SP[sp].art, { b: '#f2c230', l: '#ffe27a', a: '#c99512' }, ...['stripes', 'spots', 'legStripes', 'tipC', 'woolC'].filter(k => Z.SP[sp].art[k]).map(k => ({ [k]: '#b8860b' })))); /* c151: one gold art object per species (the sprite cache keys on identity) */
  A.decor = (c, id, x, y, T, t, v = 0) => {
    L = Math.max(1, T * .03); const cx = x + T / 2, by = y + T * .85;
    if (id.startsWith('gs_')) { const sp = id.slice(3), a = Z.SP[sp] && A.goldArt(sp); if (!a) return; ellNo(c, cx, by + T * .02, T * .42, T * .1, 'rgba(0,0,0,.18)');
      A.isoBox(c, cx, by, T * .36, T * .22, '#f4f0e6', '#d6cfbf', '#b9b1a1'); { const yb = by - T * .07, hb = T * .05, hw = T * .362, hh = hw * .5; poly(c, [cx - hw, yb - hh, cx, yb, cx, yb - hb, cx - hw, yb - hh - hb], '#e2b52a'); poly(c, [cx, yb, cx + hw, yb - hh, cx + hw, yb - hh - hb, cx, yb - hb], '#b8860b'); } /* white stone plinth, a gold band round both faces (c153 Art #1: was a flat bar) */
      { const m = c.getTransform(), k = Math.max(1, Math.hypot(m.a, m.b)), W = Math.ceil(T * 1.8 * k), oc = document.createElement('canvas'), gc = document.createElement('canvas'); oc.width = gc.width = W; oc.height = gc.height = W; const og = oc.getContext('2d'), gg = gc.getContext('2d'); og.scale(k, k); Z.art.animal(og, a, T * .9, T * 1.3, T * .34 / Math.pow(a.s || 1, .85), 0, 1, false);
        gg.drawImage(oc, 0, 0); gg.globalCompositeOperation = 'color'; gg.fillStyle = '#e0a820'; gg.fillRect(0, 0, W, W); gg.globalCompositeOperation = 'destination-in'; gg.drawImage(oc, 0, 0); gg.globalCompositeOperation = 'source-atop'; const sh = gg.createLinearGradient(0, 0, W, W); sh.addColorStop(.3, 'rgba(255,255,255,0)'); sh.addColorStop(.45, 'rgba(255,250,220,.35)'); sh.addColorStop(.6, 'rgba(255,255,255,0)'); gg.fillStyle = sh; gg.fillRect(0, 0, W, W);
        c.drawImage(gc, cx - T * .9, by - T * .4 - T * 1.3, T * 1.8, T * 1.8); } /* c153 (c152 Art #1 / QA #3): every part gold (wool, faces, beaks, ears, spouts were left in their own colours), with a metal sheen; baked */ ellNo(c, cx + T * .2, by - T * .78, T * .04, T * .04, '#fffbe0'); ellNo(c, cx - T * .16, by - T * .62, T * .03, T * .03, '#fffbe0'); return; } /* c151 (c149 Advocate #2): a gold statue of an all-rare family on a white plinth */
    if (v && (id === 'mangrove' || id === 'palmgrove') && T > 20) { for (const [dx, dy] of [[-.3, -.14], [.3, -.12], [0, -.26]].slice(0, v)) A.decor(c, id === 'mangrove' ? 'mangrove' : 'palm', x + dx * T + T * .22, y + dy * T + T * .3, T * .56, t, 0); } /* c82: grown stages add smaller ones behind */
    if (id === 'mangrove') { A.water(c, cx, by - T * .02, T * .36, T * .12, '#5d8f3e'); c.lineCap = 'round'; /* c78 Style #2: the wet patch first, roots stand in it */ for (const k of [-1, 0, 1]) for (const [col, w] of [[OUT, T * .06 + 2 * L], ['#7a5a3a', T * .06]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(cx + k * T * .05, by - T * .28); c.quadraticCurveTo(cx + k * T * .22, by - T * .2, cx + k * T * .26, by); c.stroke(); } A.decor(c, 'tree', x, y - T * .1, T, t, 0); return; } /* no fruit */ // c60: tree on arched roots over a wet patch
    if (id === 'turtlenest') { ell(c, cx, by - T * .06, T * .34, T * .14, '#e8d4a0'); ellNo(c, cx - T * .06, by - T * .1, T * .2, T * .07, '#f4e6bc'); for (const [ex, ey] of [[-.1, -.12], [.06, -.14], [-.01, -.07]].slice(0, 3 - Math.min(2, v))) ell(c, cx + ex * T, by + ey * T, T * .06, T * .07, '#fffaf0'); for (let i = 0; i < v * 2; i++) { const hx = cx + (i * .13 - .2) * T + (i % 2) * T * .04, hy = by + (.02 + (i % 3) * .05) * T; ell(c, hx + T * .035, hy - T * .01, T * .018, T * .016, '#8fbf6a'); ell(c, hx, hy, T * .035, T * .024, '#4f8a4a'); } return; } /* c82: hatchlings head for the sea */
    if (id === 'palmgrove') { for (const [dx, dy, k] of [[-.22, .04, .75], [.2, .06, .7], [0, .12, .85]]) A.decor(c, 'palm', x + dx * T + T * (1 - k) / 2, y + dy * T + T * (1 - k) * .85, T * k, t); return; }
    if (id === 'tree') { // 3 variants: size, green, fruit; canopy is a cluster of three blobs
      const k = [1, .88, 1.12][v], g = ['#4e9a3a', '#3f8a45', '#69a83a'][v], ty = by - T * .62 * k;
      ellNo(c, cx, by, T * .32 * k, T * .1, 'rgba(0,0,0,.18)'); rr(c, cx - T * .07, by - T * .45 * k, T * .14, T * .45 * k, 3, '#8b5a2b');
      ell(c, cx, ty - T * .1 * k, T * .26 * k, T * .22 * k, A.shade(g, -.15)); ell(c, cx - T * .14 * k, ty + T * .04 * k, T * .22 * k, T * .19 * k, g); ell(c, cx + T * .14 * k, ty + T * .05 * k, T * .22 * k, T * .19 * k, A.shade(g, .06));
      ellNo(c, cx - T * .16 * k, ty - T * .02 * k, T * .1 * k, T * .07 * k, A.shade(g, .25)); ellNo(c, cx + T * .02, ty - T * .16 * k, T * .09 * k, T * .06 * k, A.shade(g, .2));
      if (v === 2) for (const [fx, fy] of [[-.12, .1], [.15, .0], [.02, .14]]) ellNo(c, cx + T * fx, ty + T * fy, T * .035, T * .035, '#e74c5b'); }
    if (id === 'flowers') { // c54 Style #3: a raised planter with inked flower heads, one colour scheme per variant
      const sy = by - T * .1, rx = T * .36, ry = T * .16, hw = T * .1;
      c.fillStyle = '#b08a5e'; c.beginPath(); c.ellipse(cx, sy + hw, rx, ry, 0, 0, Math.PI); c.lineTo(cx - rx, sy); c.ellipse(cx, sy, rx, ry, 0, Math.PI, 0, true); c.closePath(); c.fill(); c.strokeStyle = OUT; c.lineWidth = L; c.stroke();
      ell(c, cx, sy, rx, ry, '#7a5a3a'); ellNo(c, cx, sy + ry * .1, rx * .85, ry * .75, '#5d8f3e');
      const sc = [['#ff6b8b', '#ffffff'], ['#ffd23f', '#ff8a3d'], ['#b084f5', '#6aa8ff']][v], nb = [7, 6, 8][v];
      for (let i = 0; i < nb; i++) { const fx = cx + Math.cos(i * 2.4) * rx * .62, fy = sy - T * .04 + Math.sin(i * 2.4) * ry * .55; ell(c, fx, fy, T * .062, T * .052, sc[i % 2]); ellNo(c, fx, fy, T * .022, T * .02, '#ffe27a'); } }
    if (id === 'bench') { /* c92 Style #2: an iso bench (seat slab, backrest, legs along the grid), not a flat front-view board */
      ellNo(c, cx, by - T * .02, T * .4, T * .12, 'rgba(0,0,0,.16)'); const dx = T * .32, dy = T * .16, ex = -T * .1, ey = T * .05, sy = by - T * .2, th = T * .05, bh = T * .22;
      const P2 = (a, b) => [cx + a * dx + b * ex, sy + a * dy + b * ey];
      c.strokeStyle = '#4a4a4a'; c.lineWidth = Math.max(1.5, T * .035); c.lineCap = 'round'; c.beginPath(); for (const a2 of [-.8, .8]) for (const b2 of [-1, 1]) { const [lx, ly] = P2(a2, b2); c.moveTo(lx, ly); c.lineTo(lx, ly + T * .16); } c.stroke();
      const back = [P2(-1, -1), P2(1, -1)]; poly(c, [back[0][0], back[0][1], back[1][0], back[1][1], back[1][0], back[1][1] - bh, back[0][0], back[0][1] - bh], '#b07a45'); c.strokeStyle = 'rgba(80,45,20,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(back[0][0], back[0][1] - bh * .5); c.lineTo(back[1][0], back[1][1] - bh * .5); c.stroke();
      const f0 = P2(-1, 1), f1 = P2(1, 1); poly(c, [f0[0], f0[1], f1[0], f1[1], f1[0], f1[1] + th, f0[0], f0[1] + th], '#9a6a3c');
      const t0 = P2(-1, -1), t1 = P2(1, -1); poly(c, [t0[0], t0[1], t1[0], t1[1], f1[0], f1[1], f0[0], f0[1]], '#d09358'); }
    if (id === 'bin') { /* c164 (c162 Style #1): an isometric cylinder — ellipse foot, cel-banded body, a rim with the dark opening, ribs that follow the body */
      const rx = T * .15, ry = T * .07, h = T * .42, top = by - h;
      ellNo(c, cx + T * .03, by + T * .01, T * .22, T * .08, 'rgba(0,0,0,.18)');
      c.beginPath(); c.moveTo(cx - rx, top); c.lineTo(cx - rx * .92, by); c.ellipse(cx, by, rx * .92, ry * .92, 0, Math.PI, 0, true); c.lineTo(cx + rx, top); c.ellipse(cx, top, rx, ry, 0, 0, Math.PI, false); c.closePath();
      c.fillStyle = vol(c, '#3f9a5a', cx - rx, top, cx + rx * .3, by); c.fill(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = Math.max(1, T * .018); for (const k of [-.5, 0, .5]) { c.beginPath(); c.moveTo(cx + k * rx, top + ry * Math.sqrt(1 - k * k) + T * .05); c.lineTo(cx + k * rx * .92, by + ry * .92 * Math.sqrt(1 - k * k) - T * .05); c.stroke(); }
      ell(c, cx, top, rx * 1.08, ry * 1.08, '#2f7a46'); ellNo(c, cx, top + ry * .1, rx * .78, ry * .62, '#1f4a2c');
      c.save(); c.translate(cx - rx * .5, top - ry * .2); c.rotate(-.5); ell(c, 0, -ry * .2, rx * .95, ry * .55, '#3f9a5a'); c.restore(); return; }
    if (id === 'sweeper') { /* c164 (c162 Style #1): an isometric cart — iso hopper, a grey sack on top, wheels seen on the slant, a broom */
      ellNo(c, cx + T * .03, by + T * .01, T * .32, T * .1, 'rgba(0,0,0,.18)');
      for (const [wx, wy] of [[-.16, -.02], [.12, .06]]) { ell(c, cx + wx * T, by + wy * T - T * .05, T * .045, T * .075, '#3b2a1a', .45); ellNo(c, cx + wx * T, by + wy * T - T * .05, T * .018, T * .03, '#8a8377', .45); }
      A.isoBox(c, cx, by - T * .06, T * .22, T * .22, '#ffc55a', '#e0952a', '#c47c1c');
      ell(c, cx, by - T * .33, T * .16, T * .09, '#b9b1a1'); ellNo(c, cx - T * .05, by - T * .36, T * .06, T * .03, '#e4ded2');
      c.strokeStyle = '#8a5a2a'; c.lineWidth = Math.max(1.5, T * .035); c.lineCap = 'round'; c.beginPath(); c.moveTo(cx + T * .18, by - T * .28); c.lineTo(cx + T * .34, by - T * .72); c.stroke();
      poly(c, [cx + T * .13, by - T * .04, cx + T * .22, by - T * .3, cx + T * .31, by - T * .27, cx + T * .28, by - T * .01], '#d9b45a'); return; }
    if (id === 'lamp') { ellNo(c, cx, by, T * .16, T * .06, 'rgba(0,0,0,.18)'); A.isoBox(c, cx, by, T * .09, T * .08, '#5a6470', '#3c4650', '#2c343c'); /* c164: a foot */ rr(c, cx - T * .035, by - T * .8, T * .07, T * .74, 2, '#3c4650'); ell(c, cx, by - T * .85, T * .13, T * .13, '#ffe58a'); ellNo(c, cx, by - T * .85, T * .3, T * .3, 'rgba(255,230,120,' + (.12 + .05 * Math.sin(t * 2)) + ')'); }
    if (id === 'bush') { const sh = Math.floor(v / 3) % 3; v = v % 3; ellNo(c, cx, by, T * (sh === 2 ? .22 : .34), T * .09, 'rgba(0,0,0,.18)'); const g = ['#3f8f3a', '#4a9a3e', '#367f3a'][v]; /* c196 (c191 Style #2): v = colour + 3 × shape; shape 0 two balls (the shop's Round Bush), 1 a low three-lobe hedge, 2 a tall shrub */
      if (sh === 1) { ell(c, cx - T * .17, by - T * .13, T * .16, T * .13, A.shade(g, -.1)); ell(c, cx + T * .18, by - T * .12, T * .16, T * .12, A.shade(g, -.03)); ell(c, cx, by - T * .17, T * .2, T * .16, g); ellNo(c, cx - T * .05, by - T * .27, T * .1, T * .05, A.shade(g, .22)); if (v !== 1) for (const [fx, fy] of [[-.17, -.14], [.06, -.2], [.19, -.12]]) ellNo(c, cx + T * fx, by + T * fy, T * .035, T * .035, v ? '#ffd23f' : '#e74c5b'); }
      else if (sh === 2) { const cp = () => { c.beginPath(); c.moveTo(cx - T * .17, by - T * .1); c.bezierCurveTo(cx - T * .21, by - T * .36, cx - T * .07, by - T * .58, cx, by - T * .63); c.bezierCurveTo(cx + T * .07, by - T * .58, cx + T * .21, by - T * .36, cx + T * .17, by - T * .1); c.quadraticCurveTo(cx, by + T * .03, cx - T * .17, by - T * .1); c.closePath(); }; /* a rounded cypress cone */ cp(); c.fillStyle = A.shade(g, -.04); c.fill(); c.save(); cp(); c.clip(); ellNo(c, cx - T * .09, by - T * .36, T * .07, T * .24, A.shade(g, .2)); ellNo(c, cx + T * .14, by - T * .2, T * .08, T * .2, A.shade(g, -.18)); c.restore(); c.strokeStyle = A.shade(g, -.35); c.lineWidth = Math.max(1, L * .9); c.lineCap = 'round'; for (const [fy, w] of [[-.24, .1], [-.42, .07]]) { c.beginPath(); c.moveTo(cx - T * w, by + T * fy); c.quadraticCurveTo(cx, by + T * (fy + .04), cx + T * w, by + T * fy); c.stroke(); } cp(); c.strokeStyle = OUT; c.lineWidth = L; c.stroke(); }
      else { ell(c, cx - T * .12, by - T * .22, T * .22, T * .2, A.shade(g, -.08)); ell(c, cx + T * .1, by - T * .26, T * .25, T * .23, g); ellNo(c, cx + T * .02, by - T * .38, T * .12, T * .07, A.shade(g, .22));
      if (v !== 1) for (const [fx, fy] of [[.12, -.2], [-.14, -.18], [.02, -.3]]) ellNo(c, cx + T * fx, by + T * fy, T * .04, T * .04, v ? '#ffd23f' : '#e74c5b'); } }
    if (id === 'palm') { ellNo(c, cx, by, T * .3, T * .08, 'rgba(0,0,0,.18)'); c.lineCap = 'round'; for (const [col, w] of [[OUT, T * .1 + 2 * L], ['#a0703c', T * .1]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(cx, by); c.quadraticCurveTo(cx + T * .15, by - T * .5, cx + T * .05, by - T * .95); c.stroke(); } c.strokeStyle = '#7a5028'; c.lineWidth = Math.max(1, L * .8); for (const k of [.25, .5, .75]) { const px = cx + T * .15 * 2 * k * (1 - k) + T * .05 * k * k, py = by - T * .95 * k; c.beginPath(); c.moveTo(px - T * .045, py); c.lineTo(px + T * .045, py - T * .015); c.stroke(); } /* c54: inked trunk with ring marks */ for (let i = 0; i < 5; i++) { const an = -Math.PI / 2 + (i - 2) * .7 + Math.sin(t + i) * .04; ell(c, cx + T * .05 + Math.cos(an) * T * .3, by - T * .95 + Math.sin(an) * T * .18 + T * .08, T * .3, T * .08, '#3f9a45', an); } }
    if (id === 'fountain') { const W = 2 * T, fx = x + T, fy = y + T * 1.3, wh = T * .22; c.fillStyle = '#b9b2a5'; c.beginPath(); c.ellipse(fx, fy, W * .42, W * .22, 0, 0, Math.PI); c.lineTo(fx - W * .42, fy - wh); c.ellipse(fx, fy - wh, W * .42, W * .22, 0, Math.PI, 0, true); c.closePath(); c.fill(); c.strokeStyle = OUT; c.lineWidth = L; c.stroke(); ell(c, fx, fy - wh, W * .42, W * .22, '#ddd7cb'); A.water(c, fx, fy - wh, W * .34, W * .16, '#b9b2a5'); /* c71 Style #2: a raised stone basin with real water */ rr(c, fx - T * .08, fy - T * .7, T * .16, T * .7, 3, '#cfd6dc'); for (let i = 0; i < 8; i++) { const ph = (t * 1.4 + i / 8) % 1; ellNo(c, fx + Math.cos(i * .8) * T * .4 * ph, fy - T * .75 + T * .9 * ph * ph - T * .3 * ph, T * .04, T * .04, 'rgba(200,240,255,.9)'); } }
    if (id === 'arch') { const fx = x + T, fy = y + T * 1.75, cols = ['#ff6b8b', '#ffd23f', '#ffffff', '#b084f5'];
      ellNo(c, fx, fy, T * .9, T * .14, 'rgba(0,0,0,.15)');
      const archP = () => { c.beginPath(); c.arc(fx, fy - T * .55, T * .7, Math.PI, 0); c.lineTo(fx + T * .7, fy); c.moveTo(fx - T * .7, fy - T * .55); c.lineTo(fx - T * .7, fy); };
      c.lineCap = 'round'; c.strokeStyle = OUT; c.lineWidth = T * .16 + 2 * L; archP(); c.stroke(); c.strokeStyle = '#4e9a3a'; c.lineWidth = T * .16; archP(); c.stroke(); c.strokeStyle = '#7cc25e'; c.lineWidth = T * .05; c.beginPath(); c.arc(fx - T * .02, fy - T * .57, T * .7, Math.PI * 1.1, Math.PI * 1.6); c.stroke(); // outline + lit top
      for (let i = 0; i < 14; i++) { const an = Math.PI + i / 13 * Math.PI; ellNo(c, fx + Math.cos(an) * T * .7, fy - T * .55 + Math.sin(an) * T * .7, T * .07, T * .07, cols[i % 4]); } }
    if (id === 'lighthouse') { const fx = x + T, fy = y + T * 1.8;
      ellNo(c, fx, fy, T * .7, T * .14, 'rgba(0,0,0,.18)');
      poly(c, [fx - T * .38, fy, fx - T * .22, fy - T * 1.45, fx + T * .22, fy - T * 1.45, fx + T * .38, fy], '#ffffff');
      c.save(); c.beginPath(); c.moveTo(fx - T * .38, fy); c.lineTo(fx - T * .22, fy - T * 1.45); c.lineTo(fx + T * .22, fy - T * 1.45); c.lineTo(fx + T * .38, fy); c.closePath(); c.clip();
      for (let k = 0; k < 3; k++) { const y1 = fy - T * (.25 + k * .45); rr(c, fx - T * .5, y1 - T * .2, T, T * .2, 0, '#e8574a', false); }
      c.fillStyle = 'rgba(40,30,40,.16)'; c.fillRect(fx + T * .08, fy - T * 1.5, T * .4, T * 1.5); c.restore(); // bands inside the tower + right-side shade
      c.beginPath(); c.moveTo(fx - T * .38, fy); c.lineTo(fx - T * .22, fy - T * 1.45); c.lineTo(fx + T * .22, fy - T * 1.45); c.lineTo(fx + T * .38, fy); c.closePath(); c.lineWidth = L; c.strokeStyle = OUT; c.stroke();
      rr(c, fx - T * .3, fy - T * 1.5, T * .6, T * .07, 2, '#3c4650'); rr(c, fx - T * .2, fy - T * 1.75, T * .4, T * .3, 4, '#ffe58a'); poly(c, [fx - T * .28, fy - T * 1.75, fx, fy - T * 2.0, fx + T * .28, fy - T * 1.75], '#3c4650'); // gallery rail, lamp room, roof (outlined)
      ellNo(c, fx, fy - T * 1.6, T * (.5 + .1 * Math.sin(t * 2)), T * .25, 'rgba(255,230,120,.25)'); }
    if (id === 'rainbow') { const fx = x + T, fy = y + T * 1.75, cols = ['#f2686b', '#f6a356', '#f7d35a', '#6cc47a', '#5aa6e6', '#9a7be6'], sk = 1; /* c84 Style #2: arch stands along the iso axis, softer bands with a shaded inner edge, shaded clouds */
      ellNo(c, fx, fy, T * .95, T * .3, 'rgba(0,0,0,.13)'); c.save(); c.translate(fx, fy - T * .1); c.transform(1, -sk * .5, 0, 1, 0, 0); c.lineCap = 'butt';
      c.strokeStyle = OUT; c.lineWidth = T * .6 + 2 * L; c.beginPath(); c.arc(0, 0, T * .6, Math.PI, 0); c.stroke(); // one outline around the whole band stack
      cols.forEach((col, i) => { const r = T * (.85 - i * .1); c.strokeStyle = col; c.lineWidth = T * .1 + .5; c.beginPath(); c.arc(0, 0, r, Math.PI, 0); c.stroke(); c.strokeStyle = 'rgba(60,30,60,.14)'; c.lineWidth = T * .025; c.beginPath(); c.arc(0, 0, r - T * .035, Math.PI, 0); c.stroke(); });
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = T * .03; c.beginPath(); c.arc(0, 0, T * .88, Math.PI * 1.08, Math.PI * 1.45); c.stroke(); c.restore(); // highlight
      for (const sxx of [-1, 1]) { const cx2 = fx + sxx * T * .66, cy2 = fy - T * .06 - sxx * T * .66 * sk * .5; ell(c, cx2, cy2, T * .26, T * .17, '#ffffff'); ellNo(c, cx2 + T * .03, cy2 + T * .06, T * .2, T * .08, '#dfe6f0'); ell(c, cx2 - sxx * T * .14, cy2 + T * .07, T * .17, T * .12, '#f6f8fc'); ellNo(c, cx2 - sxx * T * .12, cy2 + T * .12, T * .12, T * .04, '#dfe6f0'); }
      for (let i = 0; i < 4; i++) { const ph = (t * .7 + i / 4) % 1; ellNo(c, fx + Math.cos(i * 1.9) * T * .5, fy - T * (.4 + .6 * ph) - Math.cos(i * 1.9) * T * .5 * sk * .5, T * .035, T * .035, 'rgba(255,255,255,' + (1 - ph) + ')'); } }
    if (id === 'gstatue') { const fx = x + T, fy = y + T * 1.6; ellNo(c, fx, fy + T * .02, T * .75, T * .14, 'rgba(0,0,0,.18)');
      A.isoBox(c, fx, fy, T * .62, T * .3, '#b49be0', '#8a6db8', '#6f559c');
      Z.art.animal(c, Object.assign({}, Z.SP.elephant.art, { b: '#f2c230', l: '#ffe27a', a: '#c99512' }), fx, fy - T * .6, T * .42, 0, 1, false);
      const sp = .5 + .5 * Math.sin(t * 3); ellNo(c, fx + T * .3, fy - T * .95, T * .05 * sp, T * .05 * sp, '#fffbe0'); ellNo(c, fx - T * .25, fy - T * .8, T * .04 * (1 - sp), T * .04 * (1 - sp), '#fffbe0'); }
    if (id === 'statue') { const fx = x + T, fy = y + T * 1.6; A.isoBox(c, fx, fy, T * .5, T * .3, '#e4ded2', '#c2bbad', '#a59e91'); Z.art.animal(c, Object.assign({}, Z.SP.lion.art, { b: '#d3ccbe', l: '#e2dcd0', a: '#9a9284', mane: 'lion' }), fx, fy - T * .62, /* c76 Style #1: lower plinth, mane in a darker stone */ T * .5, 0, 1, false); } /* c70 Art #2 / Style #1: a small stone lion on a tall lit plinth, not a loose grey lion */
  };
  A.building = (c, id, x, y, T, t, busy) => {
    L = Math.max(1, T * .03);
    // the Nursery is an open animal-care yard, not a house: straw patch, low wooden fence, a thatched shelter on posts, a baby-bottle sign
    const cx = x + T, by = y + T * 1.95, hw = T * .92, hh = T * .46;
    if (id === 'nursery:baby') { const D = (u, v) => [cx + (u - v) * hw, by - (2 - u - v) * hh], sp = Z.SP[busy], [bx, byy] = D(.62, .6), sea = sp && sp.zone === 'ocean'; if (sea) { ell(c, bx, byy - T * .02, T * .3, T * .15, '#8a5a2e'); A.water(c, bx, byy - T * .03, T * .24, T * .11, '#b07a42'); } /* c142: a sea baby rests in a small tub, not on straw */ if (sp) A.animalCached(c, sp.art, bx, byy, T * .34 * Math.min(1, .75 / (sp.art.s || 1)), 1, A.curPx || 1, 0, sea ? 0 : 1); /* c58: big species (whale) stay inside the nest */ /* dry: no waterline in the straw (c45 QA #3) */ /* c43: was drawn live every frame per nest */
      const ph2 = (t * .6) % 1; c.fillStyle = 'rgba(80,80,140,' + (1 - ph2) + ')'; c.font = 'bold ' + Math.round(T * .18) + 'px sans-serif'; c.textAlign = 'center'; c.fillText('z', bx + T * .2, byy - T * .35 - ph2 * T * .3); return; }
    if (id === 'nursery:front') { /* c142 (c140 Style #2): the yard's front fences are drawn after the baby, so it sits inside the yard */
      const D = (u, v) => [cx + (u - v) * hw, by - (2 - u - v) * hh], fence = (a, b, n) => { const [ax, ay] = D(...a), [bx, by2] = D(...b), fh = T * .2; c.strokeStyle = '#8a5a2e'; c.lineWidth = T * .045; c.lineCap = 'round'; for (const hgt of [.45, .9]) { c.beginPath(); c.moveTo(ax, ay - fh * hgt); c.lineTo(bx, by2 - fh * hgt); c.stroke(); } for (let k = 0; k <= n; k++) { const f = k / n, px = ax + (bx - ax) * f, py = ay + (by2 - ay) * f; c.fillStyle = '#8a5a2e'; c.beginPath(); c.roundRect(px - T * .03, py - fh, T * .06, fh, 2); c.fill(); } };
      fence([0, 1], [1, 1], 4); fence([1, 1], [1, 0], 4); return; }
    if (id === 'nursery') {
      const D = (u, v) => [cx + (u - v) * hw, by - (2 - u - v) * hh]; // (u,v) in [0,1]^2 across the footprint; (1,1) = front corner
      const dia = (u0, v0, u1, v1) => [...D(u0, v0), ...D(u1, v0), ...D(u1, v1), ...D(u0, v1)];
      ellNo(c, cx, by - hh, hw * 1.1, hh * 1.2, 'rgba(0,0,0,.15)');
      poly(c, dia(.04, .04, .96, .96), '#e8cc78', false);
      c.strokeStyle = '#c9a24a'; c.lineWidth = Math.max(1, T * .02);
      for (let k = 0; k < 26; k++) { const u = .1 + ((k * 37) % 80) / 100, v = .1 + ((k * 53) % 80) / 100, [px, py] = D(u, v); c.beginPath(); c.moveTo(px - T * .05, py); c.lineTo(px + T * .04, py - T * .02); c.stroke(); }
      const fence = (a, b, n) => { const [ax, ay] = D(...a), [bx, by2] = D(...b), fh = T * .2;
        c.strokeStyle = '#8a5a2e'; c.lineWidth = T * .045; c.lineCap = 'round';
        for (const hgt of [.45, .9]) { c.beginPath(); c.moveTo(ax, ay - fh * hgt); c.lineTo(bx, by2 - fh * hgt); c.stroke(); }
        for (let k = 0; k <= n; k++) { const f = k / n, px = ax + (bx - ax) * f, py = ay + (by2 - ay) * f; c.fillStyle = '#8a5a2e'; c.beginPath(); c.roundRect(px - T * .03, py - fh, T * .06, fh, 2); c.fill(); c.fillStyle = '#c08a52'; c.fillRect(px - T * .03, py - fh, T * .06, T * .03); } };
      fence([0, 1], [0, 0], 4); fence([0, 0], [1, 0], 4);
      // thatched shelter over the back half: 4 posts, a hay bed, a straw hip roof
      const S0 = .08, S1 = .55, ph = T * .55, post = (u, v) => { const [px, py] = D(u, v); rr(c, px - T * .035, py - ph, T * .07, ph, 2, '#9a6a3a'); };
      post(S0, S0); post(S1, S0); post(S0, S1);
      { const [hx, hy] = D((S0 + S1) / 2, (S0 + S1) / 2); ell(c, hx, hy - T * .02, hw * .34, hh * .3, '#f2d98c'); ellNo(c, hx - T * .08, hy - T * .06, hw * .14, hh * .1, '#fff0b8'); ell(c, hx + T * .1, hy - T * .12, T * .1, T * .09, '#ffffff'); ellNo(c, hx + T * .06, hy - T * .14, T * .05, T * .03, '#ffd1dc'); }
      post(S1, S1);
      { const o = .06, [lx, ly] = D(S0 - o, S1 + o), [tx, ty] = D(S0 - o, S0 - o), [rx2, ry] = D(S1 + o, S0 - o), [fx, fy] = D(S1 + o, S1 + o), [ax2, ay2] = D((S0 + S1) / 2, (S0 + S1) / 2), rh = ph + T * .45;
        poly(c, [lx, ly - ph, fx, fy - ph, ax2, ay2 - rh], '#d9a84e'); poly(c, [fx, fy - ph, rx2, ry - ph, ax2, ay2 - rh], '#b98a36');
        c.strokeStyle = 'rgba(120,80,20,.45)'; c.lineWidth = Math.max(1, T * .02); for (let k = 1; k < 4; k++) { const f = k / 4; c.beginPath(); c.moveTo(lx + (fx - lx) * f, ly - ph + (fy - ly) * f); c.lineTo(ax2, ay2 - rh); c.stroke(); c.beginPath(); c.moveTo(fx + (rx2 - fx) * f, fy - ph + (ry - fy) * f); c.lineTo(ax2, ay2 - rh); c.stroke(); }
        ell(c, ax2, ay2 - rh + T * .02, T * .16, T * .16, '#ffffff'); c.fillStyle = '#e91e63'; c.font = 'bold ' + Math.round(T * .2) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♥', ax2, ay2 - rh + T * .03); }
      // the baby being bred sleeps in the straw; a "z" floats up (drawn live by buildingCached)
      if (busy && !A.baking) { const sp = Z.SP[busy], [bx, byy] = D(.75, .72); if (sp) Z.art.animal(c, sp.art, bx, byy, T * .34, 0, 1, false);
        const ph2 = (t * .6) % 1; c.fillStyle = 'rgba(80,80,140,' + (1 - ph2) + ')'; c.font = 'bold ' + Math.round(T * .18) + 'px sans-serif'; c.textAlign = 'center'; c.fillText('z', bx + T * .2, byy - T * .35 - ph2 * T * .3); }
      // baby-bottle sign at the front-left
      { const [sx, sy] = D(.15, .95); rr(c, sx - T * .025, sy - T * .55, T * .05, T * .55, 2, '#8a5a2e'); ell(c, sx, sy - T * .62, T * .16, T * .16, '#fffaf0');
        rr(c, sx - T * .05, sy - T * .66, T * .1, T * .14, 3, '#cfe9ff'); rr(c, sx - T * .055, sy - T * .7, T * .11, T * .04, 2, '#f48fb1'); ellNo(c, sx, sy - T * .73, T * .03, T * .03, '#f48fb1'); }
      if (!A.nurseryBack) { fence([0, 1], [1, 1], 4); fence([1, 1], [1, 0], 4); }
    }
  };
  // buildings are baked once per size/zoom step; only the moving bits (the sleeping baby) are drawn each frame
  const BGC = new Map();
  A.buildingCached = (c, id, x, y, T, t, busy, px) => {
    const sc = step(px), k = id + '|' + T + '|' + sc; let e = BGC.get(k);
    if (!e) { const mx = T * .3, my = T * 1.4, cv = document.createElement('canvas'); cv.width = Math.ceil((2 * T + mx * 2) * sc); cv.height = Math.ceil((2 * T + my + T * .3) * sc);
      const g = cv.getContext('2d'); g.scale(sc, sc); A.baking = true; A.nurseryBack = id === 'nursery'; try { A.building(g, id, mx, my, T, 0, null); } finally { A.baking = false; A.nurseryBack = false; }
      const b = crop(cv); e = { cv: b.cv, ox: mx - b.x0 / sc, oy: my - b.y0 / sc, w: b.cv.width / sc, h: b.cv.height / sc }; if (BGC.size > 40) BGC.clear(); BGC.set(k, e); }
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
    A.curPx = px; if (id === 'nursery') { if (busy) A.building(c, 'nursery:baby', x, y, T, t, busy); A.buildingCached(c, 'nursery:front', x, y, T, t, null, px); } /* c142: baby between the back and front fences */
  };
  A.trash = (c, k, x, y, T, t) => { /* c157 (c156 Art #1 / Style #1): litter in colours no guest wears and no flower has: a crumpled paper ball, a striped cup on its side, a banana peel; a ground smudge and two stink curls so it reads at zoom .55 */
    L = Math.max(1, T * .03); const cx = x + T / 2, cy = y + T * .66, u = T * .34; /* c179 (c176 Style #3): a piece is the size of a guest's head and body (was .28) */
    ellNo(c, cx, cy + u * .35, u * 1.1, u * .38, 'rgba(90,60,20,.25)');
    if (k === 0) { /* c179 (c176 Style #3): a lumpy crumpled wad (was a white 7-point star, like the ★ and the flowers): uneven radii, a shaded facet, a highlight, creases and a blue print stripe */
      const RR = [.6, .56, .61, .55, .58, .62, .57, .53, .59, .55, .6], pts = []; for (let i = 0; i < RR.length; i++) { const a = i / RR.length * Math.PI * 2 - .4; pts.push(cx + Math.cos(a) * RR[i] * u * 1.05, cy + Math.sin(a) * RR[i] * u * .8); } poly(c, pts, '#f4efe2');
      c.save(); c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.clip(); ellNo(c, cx + u * .32, cy + u * .3, u * .5, u * .34, '#d8cfb9', -.3); ellNo(c, cx - u * .26, cy - u * .22, u * .24, u * .13, '#fffaf0', -.4);
      c.strokeStyle = '#5b8fd6'; c.lineWidth = Math.max(1, u * .09); c.beginPath(); c.moveTo(cx - u * .5, cy + u * .05); c.quadraticCurveTo(cx - u * .1, cy - u * .12, cx + u * .3, cy + u * .02); c.stroke(); c.restore();
      c.strokeStyle = OUT; c.lineWidth = Math.max(1, L * .7); c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - u * .22, cy + u * .22); c.lineTo(cx - u * .02, cy + u * .08); c.moveTo(cx + u * .1, cy - u * .34); c.lineTo(cx + u * .18, cy - u * .1); c.moveTo(cx + u * .26, cy + u * .12); c.lineTo(cx + u * .4, cy + u * .2); c.stroke(); }
    if (k === 1) { c.save(); c.translate(cx, cy); c.rotate(-.35); rr(c, -u * .7, -u * .32, u * 1.2, u * .64, u * .12, '#ffffff'); c.save(); c.beginPath(); c.rect(-u * .7, -u * .32, u * 1.2, u * .64); c.clip(); c.fillStyle = '#e8545a'; for (const sx of [-.5, -.1, .3]) c.fillRect(sx * u, -u * .4, u * .18, u * .8); c.restore(); c.strokeStyle = OUT; c.lineWidth = L; c.beginPath(); c.roundRect(-u * .7, -u * .32, u * 1.2, u * .64, u * .12); c.stroke(); ell(c, u * .5, 0, u * .14, u * .32, '#f4f0e6'); c.strokeStyle = '#3f9a5a'; c.lineWidth = Math.max(1, u * .1); c.beginPath(); c.moveTo(-u * .7, -u * .1); c.lineTo(-u * 1.05, -u * .3); c.stroke(); c.restore(); }
    if (k === 2) { /* c171 (c168 Style #3): a banana lying on its side with three flaps peeled back on the ground — not a yellow flower */
      const bx = cx - u * .18, by = cy + u * .02; ell(c, bx, by, u * .5, u * .2, '#f5c93a', -.18); ellNo(c, bx - u * .05, by - u * .06, u * .3, u * .06, 'rgba(255,255,255,.5)', -.18);
      rr(c, bx - u * .66, by - u * .02, u * .16, u * .12, u * .04, '#7a5a2a');
      const ox = bx + u * .42, oy = by - u * .08; for (const [a, l] of [[-1.05, .85], [-.1, 1], [.85, .8]]) { const ex = ox + Math.cos(a) * u * .8 * l, ey = oy + Math.sin(a) * u * .52 * l, nx = -Math.sin(a) * u * .16, ny = Math.cos(a) * u * .11;
        poly(c, [ox + nx, oy + ny, ox + (ex - ox) * .6 + nx * .8, oy + (ey - oy) * .6 + ny * .8, ex, ey, ox + (ex - ox) * .6 - nx * .8, oy + (ey - oy) * .6 - ny * .8, ox - nx, oy - ny], '#f5c93a');
        poly(c, [ox + nx * .4, oy + ny * .4, ox + (ex - ox) * .55 + nx * .3, oy + (ey - oy) * .55 + ny * .3, ox + (ex - ox) * .8, oy + (ey - oy) * .8, ox + (ex - ox) * .55 - nx * .3, oy + (ey - oy) * .55 - ny * .3, ox - nx * .4, oy - ny * .4], '#fff0a8', false); }
      ellNo(c, bx - u * .15, by + u * .04, u * .05, u * .035, '#7a5a2a'); ellNo(c, bx + u * .12, by - u * .02, u * .04, u * .03, '#7a5a2a'); }
    for (const d of [0, 1]) { const a = t * (2.6 + d * .7) + d * 3 + k, fx = cx + Math.cos(a) * u * .6, fy = cy - u * (.55 + d * .3) + Math.sin(a * 1.3) * u * .22, fl = Math.sin(t * 40 + d) > 0 ? 1 : .6; /* c179 (c172 Art #3): a dark body with small pale wings above and behind it (they read as googly eyes before) */
      ellNo(c, fx - u * .07, fy - u * .08, u * .07, u * .04 * fl, 'rgba(225,240,255,.75)', -.7); ellNo(c, fx + u * .07, fy - u * .08, u * .07, u * .04 * fl, 'rgba(225,240,255,.75)', .7); ellNo(c, fx, fy, u * .11, u * .06, OUT); }
  };
  A.visitor = (c, v, x, y, T, t, stq) => { // chibi guest: big outlined head, short body, arm stubs, same ink as decor (c35 Art Style)
    L = Math.min(2.2, Math.max(1.2, T * .03)); const s = T * .3, st = (stq != null ? stq : Math.sin(t * 9 + v.seed)) * s * .18;
    ellNo(c, x, y, s * .55, s * .16, 'rgba(0,0,0,.18)');
    rr(c, x - s * .24 + st * .3, y - s * .45, s * .2, s * .45, s * .08, v.pants); rr(c, x + s * .04 - st * .3, y - s * .45, s * .2, s * .45, s * .08, v.pants);
    rr(c, x - s * .48 - st * .2, y - s * 1.12, s * .16, s * .42, s * .08, v.shirt); rr(c, x + s * .32 + st * .2, y - s * 1.12, s * .16, s * .42, s * .08, v.shirt); // arm stubs
    rr(c, x - s * .34, y - s * 1.2, s * .68, s * .8, s * .26, v.shirt);
    ell(c, x, y - s * 1.62, s * .46, s * .44, v.skin);
    ellNo(c, x - s * .14, y - s * 1.76, s * .2, s * .14, A.shade(v.skin, .18)); // c128 Style #2: a top-left skin highlight
    c.save(); c.beginPath(); c.ellipse(x, y - s * 1.62, s * .46, s * .44, 0, 0, 7); c.clip(); ellNo(c, x, y - s * 2.12, s * .56, s * .42, v.hair); ellNo(c, x - s * .4, y - s * 1.66, s * .12, s * .2, v.hair); c.restore(); // hair cap ends above the eyes (fringe), one side lock
    for (const ex of [-.15, .15]) { ellNo(c, x + s * ex, y - s * 1.52, s * .065, s * .075, '#2a1a12'); ellNo(c, x + s * ex - s * .022, y - s * 1.55, s * .022, s * .022, '#fff'); } // eyes with a glint
    ellNo(c, x - s * .27, y - s * 1.42, s * .08, s * .05, 'rgba(255,120,120,.35)'); ellNo(c, x + s * .27, y - s * 1.42, s * .08, s * .05, 'rgba(255,120,120,.35)'); // cheeks
    c.strokeStyle = '#2a1a12'; c.lineWidth = L * .8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - s * .08, y - s * 1.38); c.quadraticCurveTo(x, y - s * 1.31, x + s * .08, y - s * 1.38); c.stroke(); // a small smile
    if (v.balloon) { c.strokeStyle = '#555'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + s * .42, y - s * 1.0); c.lineTo(x + s * .55, y - s * 2.5); c.stroke(); ell(c, x + s * .55, y - s * 2.8, s * .3, s * .36, v.balloon); }
  };
  // c43: guests were drawn live every frame (~5 fps at zoom 1); now 3 baked walk poses per guest and zoom step
  A.visitorCached = (c, v, x, y, T, t, px) => {
    const sc = step(px), ph = v.wait > 0 ? 0 : Math.round(Math.sin(t * 9 + v.seed)) /* c140 (c128 Art #2): a waiting guest stands still */, k = (T | 0) + '|' + sc + '|' + ph; v._spr = v._spr || {};
    let e = v._spr[k];
    if (!e) { const s = T * .3, w = Math.ceil(s * 2.4 * sc), h = Math.ceil(s * 3.6 * sc), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.scale(sc, sc);
      A.visitor(g, v, s * 1.1, s * 3.4, T, 0, ph); e = v._spr[k] = { cv, ox: s * 1.1, oy: s * 3.4, w: w / sc, h: h / sc }; }
    c.drawImage(e.cv, x - e.ox, y - e.oy, e.w, e.h);
  };
  A.coin = (c, x, y, r) => {
    L = Math.max(1, r * .12);
    ell(c, x, y, r, r, '#ffcf3f'); ellNo(c, x, y, r * .68, r * .68, '#ffdf6e');
    c.fillStyle = '#c98a00'; c.font = 'bold ' + Math.round(r * 1.1) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', x, y + r * .05);
  };
  A.gem = (c, x, y, r) => {
    L = Math.max(1, r * .1);
    poly(c, [x - r, y - r * .3, x - r * .5, y - r * .9, x + r * .5, y - r * .9, x + r, y - r * .3, x, y + r], '#3ee0b5');
    poly(c, [x - r * .5, y - r * .3, x, y - r * .9, x + r * .5, y - r * .3, x, y + r * .7], '#8ff5d8', false);
  };
  A.medal = (c, x, y, r, tier) => { /* c155; c161 (c159 Art #2): inked like every sprite, five tiers that differ in shape, not only colour */
    const col = { bronze: ['#e39a58', '#a8642c', '#f4c08c'], silver: ['#e6ecf2', '#8f9cab', '#ffffff'], gold: ['#ffd23f', '#c99512', '#fff0a8'], platinum: ['#c9f4ef', '#4fa9a1', '#ffffff'], diamond: ['#a8e6ff', '#3a86c8', '#ffffff'] }[tier] || ['#e39a58', '#a8642c', '#f4c08c'];
    const ink = '#3b2a1a', lw = Math.max(1.2, r * .12), cy = y + r * .18, R0 = r * .82;
    c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = ink;
    const rib = (dx, colr) => { c.fillStyle = colr; c.beginPath(); c.moveTo(x + dx - r * .28, y - r * 1.05); c.lineTo(x + dx + r * .1, y - r * 1.05); c.lineTo(x + dx * .2 + r * .12, cy - R0 * .55); c.lineTo(x + dx * .2 - r * .16, cy - R0 * .55); c.closePath(); c.fill(); c.stroke(); };
    rib(-r * .3, '#e8545a'); rib(r * .3, '#3f8fd0');
    if (tier === 'platinum' || tier === 'diamond') { c.fillStyle = col[1]; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.beginPath(); c.ellipse(x + Math.cos(a) * R0 * 1.02, cy + Math.sin(a) * R0 * 1.02, R0 * .2, R0 * .11, a, 0, 7); c.fill(); } } /* laurel ring for the top two */
    c.fillStyle = col[1]; c.beginPath(); c.arc(x, cy, R0, 0, 7); c.fill(); c.stroke();
    c.fillStyle = col[0]; c.beginPath(); c.arc(x, cy, R0 * .76, 0, 7); c.fill();
    if (tier === 'diamond') { const g = R0 * .5; c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - g, cy - g * .3); c.lineTo(x - g * .5, cy - g * .8); c.lineTo(x + g * .5, cy - g * .8); c.lineTo(x + g, cy - g * .3); c.lineTo(x, cy + g); c.closePath(); c.fill(); c.lineWidth = lw * .8; c.stroke(); c.beginPath(); c.moveTo(x - g, cy - g * .3); c.lineTo(x + g, cy - g * .3); c.moveTo(x - g * .25, cy - g * .8); c.lineTo(x, cy + g); c.lineTo(x + g * .25, cy - g * .8); c.stroke(); }
    else { c.fillStyle = col[1]; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R0 * .22 : R0 * .5; c.lineTo(x + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath(); c.fill(); }
    c.fillStyle = col[2]; c.globalAlpha = .7; c.beginPath(); c.ellipse(x - R0 * .38, cy - R0 * .4, R0 * .16, R0 * .1, -.6, 0, 7); c.fill(); c.globalAlpha = 1;
    if (tier === 'bronze' || tier === 'silver' || tier === 'gold') { c.strokeStyle = ink; c.lineWidth = lw; c.beginPath(); c.arc(x, cy, R0, 0, 7); c.stroke(); } };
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
  let PCX = null; A.portrait = (art, small) => { if (!sprIds.has(art)) sprIds.set(art, ++sprN); const sz = Math.round((small ? 40 : 84) / art.s), k = sprIds.get(art) + '|' + sz + '|1|1|d|0'; let e = SPR.get(k); if (!e) { const b = [A.sprBudget, A.baked, A.bakeMs]; A.sprBudget = 9; A.baked = A.bakeMs = 0; if (!PCX) { const q = document.createElement('canvas'); q.width = q.height = 1; PCX = q.getContext('2d'); } A.animalCached(PCX, art, 0, 0, sz, 1, 1, 0, 1); [A.sprBudget, A.baked, A.bakeMs] = b; e = SPR.get(k); } return e; };
  const DPV = new Map(), decorPic = (id, v) => { const k = id + ':' + v; let e = DPV.get(k); if (!e) { const dd = Z.DC[id], S = 420, T = 170 / Math.max(dd.w, dd.h), q = document.createElement('canvas'); q.width = q.height = S; const g = q.getContext('2d'); A.decor(g, id, S / 2 - dd.w * T / 2, S * .7 - dd.h * T / 2, T, 0, v); e = Object.assign(crop(q), { T, y: S * .7 }); DPV.set(k, e); } return e; };
  A.preview = (cv, kind, id, v = 0) => {
    const c = cv.getContext('2d'), d = window.devicePixelRatio || 1, W = cv.clientWidth || 72, H = cv.clientHeight || 72;
    cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H);
    if (kind === 'sp' || kind === 'rare') {
      const sp = Z.SP[id], e = A.portrait(kind === 'rare' ? Z.rareArt(id) : sp.art, W * d <= 110), k = Math.min(W * .95 / e.w, H * .92 / e.h), w = e.w * k, h = e.h * k; // c217 (c215 Style #3): the whole animal always fits its card
      if (sp.zone === 'ocean') { ellNo(c, W / 2, H * .72, W * .45, H * .16, '#bfe6f5'); }
      c.fillStyle = 'rgba(40,30,20,.16)'; if (sp.zone !== 'ocean') { c.beginPath(); c.ellipse(W / 2, (H - h) / 2 + h * .94, w * .4, h * .07, 0, 0, 7); c.fill(); } c.imageSmoothingQuality = 'high'; c.drawImage(e.cv, (W - w) / 2, (H - h) / 2, w, h);
    } else if (kind === 'decor') { const dd = Z.DC[id], e = decorPic(id, v), k0 = Math.min(W, H) / Math.max(dd.w, dd.h) * .85 / e.T, k = Math.min(k0, (W - 6) / e.cv.width, (H - 6) / e.cv.height), w = e.cv.width * k, h = e.cv.height * k; c.imageSmoothingQuality = 'high'; c.drawImage(e.cv, (W - w) / 2, Math.min(H - h - 3, Math.max(3, (H - h) / 2 + (k === k0 ? H * .04 : 0))), w, h); } /* c217: palms and lamps no longer lose their tops */
    else if (kind === 'build') { const T = Math.min(W, H) / 2 * .9; A.building(c, id, W / 2 - T, H / 2 - T * .95, T, 0); }
    else if (kind === 'chunk') { c.fillStyle = '#8fcf63'; c.fillRect(8, 8, W - 16, H - 16); }
  };
})(window.Z);
