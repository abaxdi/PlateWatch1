/* Wildtide Zoo — world rendering, camera, input. */
(function (Z) {
  const C = Z.CFG, T = C.tile;
  const HALF = { quad: 1.15, hopper: .7, bird: .7, seal: 1.1, turtle: .9, cetacean: 1.3, shark: 1.15, whale: 1.6 };
  const rnd = Math.random.bind(Math); // render's own randomness: never consumes the seeded game/bot RNG (keeps playtests deterministic)
  const R = Z.R = { cam: { x: 0, y: 0, z: 1 }, fx: [], visitors: [], placing: null, hover: null, bump: {}, pops: [] };
  let cv, c, W = 0, H = 0, dpr = 1;

  R.init = canvas => {
    cv = canvas; c = cv.getContext('2d');
    const fit = () => { dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; R.clampCam(); };
    new ResizeObserver(fit).observe(cv); fit();
    R.cam.z = 1; R.centerOn(10 * T, 10 * T); // phones too: the first animals must be readable; pinch out to see more
    if (W < 600) R.cam.y -= 40 / R.cam.z; // frame the start plot between the HUD/goals and the bottom bar
    input(); requestAnimationFrame(loop);
  };
  R.centerOn = (wx, wy) => { R.cam.x = wx - W / 2 / R.cam.z; R.cam.y = wy - H / 2 / R.cam.z; R.clampCam(); };
  R.clampCam = () => {
    const z = R.cam.z, mw = C.mapW * T, mh = C.mapH * T, m = 2 * T;
    R.cam.x = Math.min(Math.max(R.cam.x, -m), mw + m - W / z);
    R.cam.y = Math.min(Math.max(R.cam.y, -m), mh + m - H / z);
  };
  R.toWorld = (sx, sy) => ({ x: sx / R.cam.z + R.cam.x, y: sy / R.cam.z + R.cam.y });
  R.toScreen = (wx, wy) => ({ x: (wx - R.cam.x) * R.cam.z, y: (wy - R.cam.y) * R.cam.z });

  R.float = (wx, wy, text, color, icon, delay) => R.fx.push({ wx, wy, text, color, icon, t0: performance.now() + (delay || 0) });
  // collect feedback: animals hop, the coin bubble pops into sparks
  R.collected = (o, coins, xp) => { const bx = (o.x + o.w / 2) * T, by = o.y * T + 4; R.bump[o.o.id] = performance.now(); R.pops.push({ x: bx, y: by, t0: performance.now() });
    R.float(bx, by + 6, '+' + fmt(coins), '#ffd23f', 'coin'); if (xp) R.float(bx, by + 34, '+' + xp + ' XP', '#7fe3ff', null, 220); };

  /* ---------- visitors ---------- */
  const SHIRTS = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c', '#e67e22', '#ff6fa7'];
  const SKINS = ['#f5d0b5', '#e0ac85', '#c68863', '#8d5a3b', '#f1c8a8'];
  const HAIR = ['#2c1e14', '#6b4226', '#e2b65b', '#1b1b1b', '#a0522d'];
  function freeLand(x, y) { return Z.unlocked(x, y) && !Z.isWater(x) && !Z.objectAt(x, y); }
  function tickVisitors(dt) {
    const want = Math.min(4 + Z.S.habs.length * 2 + Math.floor(Z.appeal(Z.S) / 10), 40);
    while (R.visitors.length < want) {
      for (let k = 0; k < 30; k++) {
        const x = Math.floor(rnd() * C.oceanX), y = Math.floor(rnd() * C.mapH);
        if (freeLand(x, y)) {
          const r = n => n[Math.floor(rnd() * n.length)];
          R.visitors.push({ x: (x + .5) * T, y: (y + .7) * T, tx: null, seed: rnd() * 9, shirt: r(SHIRTS), pants: r(['#34495e', '#2c3e50', '#7f8c8d', '#5d4037']), skin: r(SKINS), hair: r(HAIR), balloon: rnd() < .2 ? r(SHIRTS) : null, wait: 0, dir: 1 });
          break;
        }
      }
      if (R.visitors.length < want) break;
    }
    if (R.visitors.length > want) R.visitors.length = want;
    for (const v of R.visitors) {
      if (v.wait > 0) { v.wait -= dt; continue; }
      if (v.tx == null || Math.hypot(v.tx - v.x, v.ty - v.y) < 3) {
        const gx = Math.floor(v.x / T), gy = Math.floor(v.y / T), opts = [];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (freeLand(gx + a, gy + b)) opts.push([gx + a, gy + b]); });
        if (!opts.length || !freeLand(gx, gy)) { v.dead = true; continue; }
        const o = opts[Math.floor(rnd() * opts.length)];
        v.tx = (o[0] + .2 + rnd() * .6) * T; v.ty = (o[1] + .3 + rnd() * .6) * T;
        if (rnd() < .25) v.wait = 1 + rnd() * 3;
      }
      const dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy) || 1, sp = 28 * dt;
      v.x += dx / d * Math.min(sp, d); v.y += dy / d * Math.min(sp, d); if (Math.abs(dx) > .5) v.dir = dx > 0 ? 1 : -1;
    }
    R.visitors = R.visitors.filter(v => !v.dead);
  }

  /* ---------- draw ---------- */
  let last = performance.now();
  R.frames = 0;
  function loop(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now; R.frames++;
    try { Z.tick(); tickVisitors(dt); draw(now / 1000); } catch (e) { console.error(e); }
    requestAnimationFrame(loop);
  }
  function draw(t) {
    Z.art.sprBudget = 4;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#2f9ad0'; c.fillRect(0, 0, W, H);
    const z = R.cam.z; c.setTransform(dpr * z, 0, 0, dpr * z, -R.cam.x * z * dpr, -R.cam.y * z * dpr);
    const x0 = Math.max(0, Math.floor(R.cam.x / T) - 1), y0 = Math.max(0, Math.floor(R.cam.y / T) - 1);
    const x1 = Math.min(C.mapW, Math.ceil((R.cam.x + W / z) / T) + 1), y1 = Math.min(C.mapH, Math.ceil((R.cam.y + H / z) / T) + 1);
    // ground
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const wtr = Z.isWater(x), un = Z.unlocked(x, y);
      if (wtr) c.fillStyle = (x + y) % 2 ? '#4fb8e0' : '#55bfe6';
      else c.fillStyle = (x + y) % 2 ? '#8ccd5f' : '#93d266';
      c.fillRect(x * T, y * T, T + .5, T + .5);
      if (!wtr && z >= .5 && ((x * 7 + y * 13) % 5 === 0)) { c.fillStyle = '#7fc155'; c.fillRect(x * T + 18, y * T + 22, 4, 8); c.fillRect(x * T + 24, y * T + 26, 4, 6); }
      if (!un) { c.fillStyle = wtr ? 'rgba(10,40,70,.45)' : 'rgba(30,50,20,.45)'; c.fillRect(x * T, y * T, T + .5, T + .5); }
    }
    // waves: one path for all visible water (one stroke instead of one per tile)
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath();
    for (let y = y0; y < y1; y++) for (let x = Math.max(x0, C.oceanX); x < x1; x++) if ((x * 5 + y * 3) % 4 === 0) {
      const cx = x * T + 32 + Math.sin(t + x + y) * 4, cy = y * T + 32; c.moveTo(cx + 9 * Math.cos(3.6), cy + 9 * Math.sin(3.6)); c.arc(cx, cy, 9, 3.6, 5.8); }
    c.stroke();
    // shoreline
    c.fillStyle = '#f0d9a0'; c.fillRect(C.oceanX * T - 8, y0 * T, 12, (y1 - y0) * T);
    // locked chunk borders and signs
    const n = C.chunk;
    for (let cy = 0; cy < C.mapH / n; cy++) for (let cx = 0; cx < C.mapW / n; cx++) {
      const key = cx + ',' + cy; if (Z.S.chunks.includes(key) || !Z.chunkBuyable(key)) continue;
      const info = Z.chunkInfo(cx, cy), sx = (cx + .5) * n * T, sy = (cy + .5) * n * T;
      c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.strokeRect(cx * n * T + 4, cy * n * T + 4, n * T - 8, n * T - 8); c.setLineDash([]);
      const can = info.lvl <= Z.S.lvl;
      c.fillStyle = '#8b5a2b'; c.fillRect(sx - 4, sy - 6, 8, 46);
      c.fillStyle = can ? '#fff4d6' : '#d9d2c3'; c.beginPath(); c.roundRect(sx - 62, sy - 44, 124, 52, 10); c.fill(); c.strokeStyle = '#8b5a2b'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#5a3a1a'; c.font = 'bold 15px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(info.ocean ? 'Coral Bay' : 'For sale', sx, sy - 29);
      c.fillText(can ? fmt(info.cost) + ' coins' : 'Level ' + info.lvl, sx, sy - 10);
    }
    // objects sorted by bottom edge
    const objs = Z.objects().filter(o => o.x + o.w >= x0 && o.x <= x1 && o.y + o.h >= y0 && o.y <= y1);
    const habs = objs.filter(o => o.k === 'hab');
    for (const o of habs) Z.art.habitatCached(c, Z.SP[o.o.sp], o.x * T, o.y * T, o.w, o.h, T, t, o.o.id, R.cam.z * dpr);
    const items = [];
    for (const o of habs) {
      const sp = Z.SP[o.o.sp];
      for (let i = 0; i < o.o.n; i++) {
        const seed = o.o.id * 31 + i * 17, sw = sp.zone === 'ocean' ? .5 : 1;
        // keep the sprite inside its fence: shrink oversized animals, limit wander by half-width, give pen-mates lanes
        const half = T * .62 * sp.art.s * (HALF[sp.art.t] || 1.1) + (sp.art.trunk ? T * .25 : 0);
        // pen-mates get a slot on a small grid (odd rows shifted), wander a little around it, shrink only if the cell is too small
        const n = o.o.n, cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), col = i % cols, row = Math.floor(i / cols);
        const iw = o.w * T - T * .5, ih = o.h * T - T * 1.0, cw = iw / cols, ch = ih / rows;
        const sz = Math.min(1, (o.w * T * .42) / half, cols > 1 ? cw * 1.1 / (2 * half) : 1, rows > 1 ? ch * 1.6 / (2 * half) : 1), hw = half * sz; // a sprite may overlap its neighbour a little, never the fence
        const off = rows > 1 && row % 2 ? cw * .25 : 0;
        const sx0 = o.x * T + T * .25 + cw * (col + .5) + off, sy0 = o.y * T + T * .75 + ch * (row + .5) + T * .25;
        const mx = cols > 1 ? cw * .3 : Math.max(0, o.w * T / 2 - hw - T * .2), my = ch * .2;
        const ph = t * .25 * sw + seed, bump = R.bump[o.o.id], bk = bump ? (performance.now() - bump) / 350 : 1;
        const hop = bk < 1 ? Math.sin(bk * Math.PI) * T * .22 * (1 - i * .08) : 0;
        const ax = Math.min(o.x * T + o.w * T - hw - T * .1, Math.max(o.x * T + hw + T * .1, sx0 + Math.sin(ph) * mx * Math.cos(seed))), ay = sy0 + Math.sin(ph * .7 + seed) * my - hop;
        const vx = Math.cos(ph) * Math.cos(seed), moving = Math.abs(vx) > .35 && sp.zone !== 'ocean' && ((ph % 7) < 5);
        // cached sprite unless close up, hopping or selected (vector animals are the main frame cost); cached ones get a gentle bob
        const live = R.cam.z >= 1.2 || hop > 0 || R.selected === o.o, bob = R.cam.z >= .6 ? Math.abs(Math.sin(t * 3 + seed)) * T * .04 * (moving ? 1 : .4) : 0;
        items.push({ y: ay + hop, f: () => live ? Z.art.animal(c, sp.art, ax, ay, T * .62 * sz, t + seed, vx >= 0 ? 1 : -1, moving) : (Z.art.animalCached(c, sp.art, ax, ay - bob, T * .62 * sz, vx >= 0 ? 1 : -1, R.cam.z * dpr, moving ? (Math.sin((t + seed) * 10) > 0 ? 1 : 2) : 0), Z.art.spout(c, sp.art, ax, ay - bob, T * .62 * sz, t + seed, vx >= 0 ? 1 : -1)) });
      }
      items.push({ y: (o.y + o.h) * T - 1, f: () => {
        Z.art.fence(c, o.x * T, o.y * T, o.w, o.h, T, sp.zone === 'ocean');
        const st = o.o.stars || 0; if (!st) return;
        const bx = (o.x + o.w / 2) * T, by = (o.y + o.h) * T - T * .12, w = st * 13 + 12;
        c.fillStyle = '#5a3a1a'; c.beginPath(); c.roundRect(bx - w / 2, by - 10, w, 20, 8); c.fill();
        c.fillStyle = '#ffd23f'; c.font = 'bold 13px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('★'.repeat(st), bx, by + 1);
      } });
    }
    for (const o of objs.filter(o => o.k === 'decor')) items.push({ y: (o.y + o.h) * T - 2, f: () => Z.art.decorCached(c, o.o.t, o.x * T, o.y * T, T, t, R.cam.z * dpr) });
    for (const o of objs.filter(o => o.k === 'build')) items.push({ y: (o.y + o.h) * T - 2, f: () => Z.art.building(c, o.o.t, o.x * T, o.y * T, T, t, !!o.o.job) });
    for (const tr of Z.S.trash) items.push({ y: tr.y * T + T * .7, f: () => Z.art.trash(c, tr.k, tr.x * T, tr.y * T, T, t) });
    for (const v of R.visitors) items.push({ y: v.y, f: () => Z.art.visitor(c, v, v.x, v.y, T, t) });
    items.sort((a, b) => a.y - b.y).forEach(i => i.f());
    // fence front overlay (draw bottom fence line again over animals that stand on it)
    for (const o of habs) {
      const sp = Z.SP[o.o.sp];
      if (Z.habReady(o.o)) {
        const bx = (o.x + o.w / 2) * T, by = o.y * T + 4 + Math.sin(t * 4 + o.o.id) * 4;
        c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(bx - 22, by - 22, 44, 40, 14); c.fill();
        c.beginPath(); c.moveTo(bx - 6, by + 17); c.lineTo(bx, by + 26); c.lineTo(bx + 6, by + 17); c.fill();
        Z.art.coin(c, bx, by - 2, 13);
      } else if (R.selected === o.o) {
        const p = 1 - Z.habLeft(o.o) / (sp.cyc * 1000), bx = (o.x + o.w / 2) * T, by = o.y * T + 2;
        c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.roundRect(bx - 30, by - 6, 60, 12, 6); c.fill();
        c.fillStyle = '#ffd23f'; c.beginPath(); c.roundRect(bx - 28, by - 4, 56 * p, 8, 4); c.fill();
      }
    }
    for (const o of objs.filter(o => o.k === 'build' && o.o.job && Z.breedLeft(o.o) === 0)) {
      const bx = (o.x + 1) * T, by = o.y * T + Math.sin(t * 4) * 4;
      c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(bx - 22, by - 22, 44, 40, 14); c.fill();
      Z.art.heart(c, bx, by - 2, 12);
    }
    // placement ghost
    const P = R.placing;
    if (P && P.x != null) {
      const okp = P.kind === 'move' ? Z.canPlace(P.x, P.y, P.w, P.h, P.zone, P.obj) : Z.canPlace(P.x, P.y, P.w, P.h, P.zone);
      P.ok = okp;
      c.globalAlpha = .75;
      if (P.sp) { Z.art.habitat(c, Z.SP[P.sp], P.x * T, P.y * T, P.w, P.h, T, t, 1); Z.art.fence(c, P.x * T, P.y * T, P.w, P.h, T, P.zone === 'ocean'); Z.art.animal(c, Z.SP[P.sp].art, (P.x + P.w / 2) * T, (P.y + P.h / 2 + .35) * T, T * .62, t, 1, false); }
      else if (P.decor) Z.art.decor(c, P.decor, P.x * T, P.y * T, T, t);
      else if (P.build) Z.art.building(c, P.build, P.x * T, P.y * T, T, t);
      c.globalAlpha = 1;
      c.fillStyle = okp ? 'rgba(60,220,110,.28)' : 'rgba(240,60,60,.32)'; c.fillRect(P.x * T, P.y * T, P.w * T, P.h * T);
      c.strokeStyle = okp ? '#2ecc71' : '#e74c3c'; c.lineWidth = 3; c.strokeRect(P.x * T + 1.5, P.y * T + 1.5, P.w * T - 3, P.h * T - 3);
    }
    // floating text
    const now = performance.now();
    R.pops = R.pops.filter(p => now - p.t0 < 300);
    for (const p of R.pops) { const k = (now - p.t0) / 300; c.globalAlpha = 1 - k;
      for (let j = 0; j < 6; j++) { const an = j / 6 * Math.PI * 2, r = 10 + k * 30; c.fillStyle = j % 2 ? '#ffd23f' : '#fff6c2'; c.beginPath(); c.arc(p.x + Math.cos(an) * r, p.y + Math.sin(an) * r, 5 * (1 - k) + 1, 0, 7); c.fill(); }
      c.globalAlpha = 1; }
    R.fx = R.fx.filter(f => now - f.t0 < 1400);
    for (const f of R.fx) {
      if (now < f.t0) continue;
      const k = (now - f.t0) / 1400, y = f.wy - k * 50, pop = 1 + .45 * Math.max(0, 1 - k * 6);
      c.globalAlpha = 1 - k * k; c.font = 'bold ' + Math.round(22 * pop) + 'px Fredoka, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = 5; c.strokeStyle = 'rgba(0,0,0,.45)'; c.strokeText(f.text, f.wx + 10, y); c.fillStyle = f.color || '#ffd23f'; c.fillText(f.text, f.wx + 10, y);
      if (f.icon === 'coin') Z.art.coin(c, f.wx - c.measureText(f.text).width / 2 - 6, y, 10);
      c.globalAlpha = 1;
    }
  }
  const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : n.toLocaleString('en-US');
  Z.fmt = fmt;

  /* ---------- input: drag to pan, pinch / wheel to zoom, tap to act ---------- */
  function input() {
    const pts = new Map(); let drag = null, pinch = null;
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
      if (pts.size === 1) drag = { sx: e.offsetX, sy: e.offsetY, cx: R.cam.x, cy: R.cam.y, moved: false };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: R.cam.z }; drag = null; }
    });
    cv.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) {
        if (R.placing && e.pointerType === 'mouse') hoverPlace(e.offsetX, e.offsetY);
        return;
      }
      pts.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d); return; }
      if (drag) {
        const dx = e.offsetX - drag.sx, dy = e.offsetY - drag.sy;
        if (Math.hypot(dx, dy) > 8) drag.moved = true;
        if (drag.moved) {
          if (R.placing && R.placing.grab) { hoverPlace(e.offsetX, e.offsetY); return; }
          R.cam.x = drag.cx - dx / R.cam.z; R.cam.y = drag.cy - dy / R.cam.z; R.clampCam();
        }
      }
    });
    const up = e => {
      if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (drag && !drag.moved && pts.size === 0) tap(e.offsetX, e.offsetY);
      if (R.placing) R.placing.grab = false;
      if (pts.size === 0) drag = null;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, R.cam.z * (e.deltaY < 0 ? 1.12 : 1 / 1.12)); }, { passive: false });
    cv.addEventListener('pointerdown', e => { // start dragging the ghost if pressing on it
      const P = R.placing; if (!P || P.x == null) return;
      const w = R.toWorld(e.offsetX, e.offsetY), gx = Math.floor(w.x / T), gy = Math.floor(w.y / T);
      if (gx >= P.x && gy >= P.y && gx < P.x + P.w && gy < P.y + P.h) P.grab = true;
    });
  }
  function zoomAt(sx, sy, z) {
    z = Math.min(1.8, Math.max(.4, z)); const w = R.toWorld(sx, sy);
    R.cam.z = z; R.cam.x = w.x - sx / z; R.cam.y = w.y - sy / z; R.clampCam();
  }
  function hoverPlace(sx, sy) {
    const P = R.placing, w = R.toWorld(sx, sy);
    P.x = Math.round(w.x / T - P.w / 2); P.y = Math.round(w.y / T - P.h / 2);
  }
  function tap(sx, sy) {
    const w = R.toWorld(sx, sy), gx = Math.floor(w.x / T), gy = Math.floor(w.y / T);
    if (R.placing) { hoverPlace(sx, sy); Z.emit('ui:placemoved'); return; }
    // coin bubbles poke above their pen into the tile above: hit-test them first
    const bh = Z.S.habs.find(h => { if (!Z.habReady(h)) return false; const p = Z.SP[h.sp], bx = (h.x + p.w / 2) * T; return Math.abs(w.x - bx) <= 26 && w.y >= h.y * T - 26 && w.y <= h.y * T + 30; });
    if (bh) { const p = Z.SP[bh.sp], r = Z.collect(bh.id); if (r.ok) R.collected({ k: 'hab', o: bh, x: bh.x, y: bh.y, w: p.w, h: p.h }, r.coins, r.xp); return; }
    const tr = Z.S.trash.find(q => q.x === gx && q.y === gy);
    if (tr) { const r = Z.cleanTrash(tr.id); if (r.ok) R.float(w.x, w.y, '+' + r.coins, '#ffd23f', 'coin'); return; }
    const o = Z.objectAt(gx, gy);
    if (o && o.k === 'hab') {
      if (Z.habReady(o.o)) { const r = Z.collect(o.o.id); if (r.ok) { R.collected(o, r.coins, r.xp); } return; }
      R.selected = o.o; Z.emit('ui:hab', o.o); return;
    }
    if (o && o.k === 'build') { Z.emit('ui:build', o.o); return; }
    if (o && o.k === 'decor') { Z.emit('ui:decor', o.o); return; }
    if (gx >= 0 && gy >= 0 && gx < C.mapW && gy < C.mapH && !Z.unlocked(gx, gy)) { Z.emit('ui:chunk', Z.chunkOf(gx, gy)); return; }
    R.selected = null;
  }
  R.startPlacing = p => {
    R.placing = p;
    const cxy = R.toWorld(W / 2, H / 2), spot = Z.findSpot(p.w, p.h, p.zone);
    if (spot) { p.x = spot.x; p.y = spot.y; R.centerOn((p.x + p.w / 2) * T, (p.y + p.h / 2) * T); }
    else { p.x = Math.round(cxy.x / T - p.w / 2); p.y = Math.round(cxy.y / T - p.h / 2); }
  };
})(window.Z);
