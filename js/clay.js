/* Wildtide Zoo — "Painted Clay" prototype renderer (c110).
   Animals are rigs of ellipsoids in 3D, ray-cast per pixel through an isometric camera,
   lit by one top-left light and cut into three hue-shifted cel tones, with a warm rim and
   an edge-detected ink outline (thick outside, thin inside). Output is a 2D canvas sprite.
   Original rigs; only the shading technique is a genre convention. */
(function (Z) {
  const C = Z.clay = {};
  const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const rgb2hsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; };
  const hsl2rgb = ([h, s, l]) => { if (!s) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; };
  const mixHue = (h, to, k) => { let d = ((to - h + 1.5) % 1) - .5; return (h + d * k + 1) % 1; };
  // three cel tones per colour: shadows lean toward blue-violet, highlights toward warm yellow
  const tones = col => { const hsl = rgb2hsl(hex(col)); return {
    hi: hsl2rgb([mixHue(hsl[0], .13, .25), Math.min(1, hsl[1] + .05), Math.min(.96, hsl[2] + .13)]),
    mid: hex(col),
    sh: hsl2rgb([mixHue(hsl[0], .62, .08), Math.max(0, hsl[1] - .06), Math.max(.05, hsl[2] - .17)]), /* a cool, slightly greyer shadow; no swing through red */
    rim: hsl2rgb([mixHue(hsl[0], .1, .5), Math.min(1, hsl[1] + .15), Math.min(.95, hsl[2] + .2)]) }; };

  // render a rig (list of ellipsoid parts) at size px, facing yaw (radians), isometric 2:1 camera
  C.render = (rig, size, yaw = 0) => {
    const W = Math.round(size * 1.6), H = Math.round(size * 1.6), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d'), im = g.createImageData(W, H), D = im.data;
    const el = Math.atan(.5), az = Math.PI / 4 + yaw; // camera elevation of a 2:1 iso view
    const v = [-Math.cos(el) * Math.cos(az), -Math.cos(el) * Math.sin(az), -Math.sin(el)]; // view direction (into the scene)
    const R = [-Math.sin(az), Math.cos(az), 0]; // screen right
    const U = [R[1] * v[2] - R[2] * v[1], R[2] * v[0] - R[0] * v[2], R[0] * v[1] - R[1] * v[0]]; // screen up (R × v points up for a camera looking down)
    const Ld = (() => { const l = [-.5 * R[0] + .75 * U[0] - .45 * v[0], -.5 * R[1] + .75 * U[1] - .45 * v[1], -.5 * R[2] + .75 * U[2] - .45 * v[2]], n = Math.hypot(...l); return l.map(x => x / n); })(); // light from screen top-left, a bit toward the viewer
    const parts = rig.map(p => ({ ...p, t: tones(p.col) })), sc = size / 2.4, cx = W / 2, cy = H * .78;
    const id = new Int16Array(W * H).fill(-1), dep = new Float32Array(W * H);
    for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
      const sx = (px - cx) / sc, sy = (cy - py) / sc, O = [sx * R[0] + sy * U[0] - 9 * v[0], sx * R[1] + sy * U[1] - 9 * v[1], sx * R[2] + sy * U[2] - 9 * v[2]];
      let best = 1e9, bi = -1, bn = null;
      for (let i = 0; i < parts.length; i++) { const p = parts[i], r = p.r, o = [(O[0] - p.c[0]) / r[0], (O[1] - p.c[1]) / r[1], (O[2] - p.c[2]) / r[2]], d = [v[0] / r[0], v[1] / r[1], v[2] / r[2]];
        const a = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], b = 2 * (o[0] * d[0] + o[1] * d[1] + o[2] * d[2]), c = o[0] * o[0] + o[1] * o[1] + o[2] * o[2] - 1, disc = b * b - 4 * a * c; if (disc < 0) continue;
        const t = (-b - Math.sqrt(disc)) / (2 * a); if (t < best) { best = t; bi = i; const hp = [O[0] + v[0] * t - p.c[0], O[1] + v[1] * t - p.c[1], O[2] + v[2] * t - p.c[2]], n = [hp[0] / (r[0] * r[0]), hp[1] / (r[1] * r[1]), hp[2] / (r[2] * r[2])], nl = Math.hypot(...n); bn = n.map(x => x / nl); } }
      if (bi < 0) continue;
      const k = py * W + px; id[k] = bi; dep[k] = best; const p = parts[bi], nd = bn[0] * Ld[0] + bn[1] * Ld[1] + bn[2] * Ld[2], facing = -(bn[0] * v[0] + bn[1] * v[1] + bn[2] * v[2]);
      let col = p.flat ? p.t.mid : nd > .55 ? p.t.hi : nd > -.05 ? p.t.mid : p.t.sh; // three hard cel tones
      if (!p.flat && facing < .28 && nd < .2) col = p.t.rim; // warm rim on the far edge
      const o4 = k * 4; D[o4] = col[0]; D[o4 + 1] = col[1]; D[o4 + 2] = col[2]; D[o4 + 3] = 255;
    }
    // ink: thick outer silhouette (2px dilation), thin inner lines where parts meet with a depth step
    const ink = [38, 26, 20], out = new Uint8Array(W * H);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (id[k] >= 0) { const a = id[k - 1], b = id[k + 1], c2 = id[k - W], d2 = id[k + W]; if ([a, b, c2, d2].some((q, j) => q >= 0 && q !== id[k] && !parts[id[k]].noInk && Math.abs(dep[[k - 1, k + 1, k - W, k + W][j]] - dep[k]) > .08 && dep[[k - 1, k + 1, k - W, k + W][j]] < dep[k])) out[k] = 1; continue; }
      for (let dy = -2; dy <= 2 && !out[k]; dy++) for (let dx = -2; dx <= 2; dx++) { const yy = y + dy, xx = x + dx; if (dx * dx + dy * dy <= 5 && yy >= 0 && yy < H && xx >= 0 && xx < W && id[yy * W + xx] >= 0) { out[k] = 2; break; } } }
    for (let k = 0; k < W * H; k++) if (out[k]) { const o4 = k * 4; D[o4] = ink[0]; D[o4 + 1] = ink[1]; D[o4 + 2] = ink[2]; D[o4 + 3] = out[k] === 2 ? 235 : 210; }
    g.putImageData(im, 0, 0);
    // eye glints: a white dot on every eye part, on the light side
    for (const p of parts) if (p.eye) { const rel = [p.c[0], p.c[1], p.c[2]], sx = rel[0] * R[0] + rel[1] * R[1] + rel[2] * R[2], sy = rel[0] * U[0] + rel[1] * U[1] + rel[2] * U[2], dv = -(rel[0] * v[0] + rel[1] * v[1] + rel[2] * v[2]);
      const x = cx + sx * sc, y = cy - sy * sc, k = Math.round(y) * W + Math.round(x); if (id[k] !== parts.indexOf(p)) continue; g.fillStyle = '#fff'; g.beginPath(); g.arc(x - p.r[0] * sc * .25, y - p.r[2] * sc * .35, Math.max(1, p.r[2] * sc * .38), 0, 7); g.fill(); }
    for (const d of (rig.decals || [])) { const hi = parts.findIndex(p => p.name === d.host); if (hi < 0) continue; const sx = d.c[0] * R[0] + d.c[1] * R[1] + d.c[2] * R[2], sy = d.c[0] * U[0] + d.c[1] * U[1] + d.c[2] * U[2], x = cx + sx * sc, y = cy - sy * sc, k = Math.round(y) * W + Math.round(x);
      if (id[k] !== hi) continue; const z = d.s * sc; /* c111: face decals only show on the side facing the camera */
      if (d.t === 'smile') { g.strokeStyle = 'rgba(38,26,20,.85)'; g.lineWidth = Math.max(1, z * .28); g.lineCap = 'round'; g.beginPath(); g.moveTo(x - z, y - z * .2); g.quadraticCurveTo(x, y + z * .7, x + z, y - z * .2); g.stroke(); }
      if (d.t === 'blush') { g.fillStyle = 'rgba(255,120,140,.45)'; g.beginPath(); g.ellipse(x, y, z, z * .6, 0, 0, 7); g.fill(); } }
    return cv;
  };

  // helpers to build rigs: mirrored pairs and leg sets
  const pair = (c, r, col, o = {}) => [{ c: [c[0], c[1], c[2]], r, col, ...o }, { c: [c[0], -c[1], c[2]], r, col, ...o }];
  const leg = (x, y, len, rad, col) => [{ c: [x, y, len * .55], r: [rad, rad, len * .55], col }, { c: [x + rad * .25, y, rad * .55], r: [rad * 1.2, rad * 1.1, rad * .6], col }]; // a column plus a rounded foot, no pointed ends
  const legs = (xf, xb, y, len, rad, col) => [...leg(xf, y, len, rad, col), ...leg(xf, -y, len, rad, col), ...leg(xb, y, len, rad, col), ...leg(xb, -y, len, rad, col)];
  const face = (rig, snout, head, sm, bl) => { rig.decals = [{ t: 'smile', host: snout ? 'snout' : 'head', c: sm, s: .07 }, { t: 'blush', host: 'head', c: [bl[0], bl[1], bl[2]], s: .07 }, { t: 'blush', host: 'head', c: [bl[0], -bl[1], bl[2]], s: .07 }]; return rig; };
  C.RIGS = {
    bunny: [
      { c: [-.05, 0, .62], r: [.62, .46, .5], col: '#cdb592' }, { c: [.12, 0, .45], r: [.42, .36, .34], col: '#efe3cc' },
      { c: [.55, 0, 1.05], r: [.38, .34, .34], col: '#cdb592', name: 'head' }, { c: [.8, 0, .95], r: [.17, .2, .14], col: '#efe3cc', name: 'snout' }, { c: [.55, 0, 1.05], r: [.001, .001, .001], col: '#cdb592', name: 'none' },
      ...pair([.5, .13, 1.55], [.08, .06, .34], '#cdb592'), ...pair([.52, .13, 1.55], [.04, .035, .26], '#f0b2bd', { noInk: true }),
      ...pair([.84, .16, 1.12], [.085, .07, .1], '#1c1612', { eye: 1, flat: 1 }), { c: [.95, 0, .99], r: [.05, .06, .045], col: '#e98aa0', flat: 1 },
      { c: [-.68, 0, .7], r: [.16, .16, .16], col: '#f4ece0' }, ...legs(.3, -.35, .2, .26, .11, '#bfa684')],
    lion: [
      { c: [-.1, 0, .95], r: [.95, .45, .42], col: '#e2a54e' }, { c: [.05, 0, .78], r: [.6, .38, .28], col: '#f2d29a' },
      { c: [.8, 0, 1.25], r: [.42, .62, .62], col: '#a8622a' }, { c: [.72, 0, 1.55], r: [.36, .45, .3], col: '#a8622a' }, { c: [.72, 0, .98], r: [.36, .45, .3], col: '#a8622a' }, { c: [1.08, 0, 1.25], r: [.34, .32, .33], col: '#e2a54e', name: 'head' }, { c: [1.36, 0, 1.15], r: [.17, .18, .14], col: '#f2d29a', name: 'snout' },
      ...pair([1.33, .14, 1.38], [.075, .065, .09], '#1c1612', { eye: 1, flat: 1 }), { c: [1.5, 0, 1.2], r: [.05, .07, .045], col: '#4a2c1c', flat: 1 }, ...pair([.98, .26, 1.6], [.09, .06, .09], '#e2a54e'),
      ...legs(.6, -.75, .24, .7, .13, '#d89a45'), { c: [-1.2, 0, 1.05], r: [.4, .06, .06], col: '#d89a45' }, { c: [-1.6, 0, 1.0], r: [.1, .1, .12], col: '#9a5524' }],
    elephant: [
      { c: [-.1, 0, 1.25], r: [1.05, .62, .7], col: '#a3afba' }, { c: [.95, 0, 1.55], r: [.5, .46, .48], col: '#a3afba', name: 'head' },
      ...pair([.8, .48, 1.55], [.12, .32, .42], '#b9c4ce'), ...pair([.84, .5, 1.55], [.06, .24, .32], '#e6b8c0', { noInk: true }),
      { c: [1.35, 0, 1.35], r: [.16, .16, .2], col: '#a3afba' }, { c: [1.48, 0, 1.0], r: [.13, .13, .22], col: '#a3afba' }, { c: [1.52, 0, .68], r: [.11, .11, .16], col: '#a3afba' },
      ...pair([1.32, .2, 1.68], [.075, .065, .095], '#1c1612', { eye: 1, flat: 1 }), ...pair([1.32, .16, 1.22], [.14, .035, .035], '#f6f1e4'),
      ...legs(.6, -.75, .32, .85, .2, '#97a3ae'), { c: [-1.2, 0, 1.25], r: [.3, .04, .04], col: '#97a3ae' }] };
  face(C.RIGS.bunny, true, true, [.94, 0, .88], [.78, .27, .98]); face(C.RIGS.lion, true, true, [1.5, 0, 1.07], [1.28, .27, 1.22]); face(C.RIGS.elephant, false, true, [1.36, 0, 1.4], [1.2, .36, 1.5]);
})(window.Z || (window.Z = {}));
