// node tools/lab/steps.mjs <folder> <ids>
// How much of the outline changes at each step of a move. Standing to full wants .43 or more, no single step more than .38.
import path from 'path';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright'), [dir, ids] = process.argv.slice(2), root = path.resolve(dir), b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + root + '/index.html?bot=1'); await p.waitForTimeout(500);
console.log(await p.evaluate(async ids => { const A = Z.art, raf = () => new Promise(q => requestAnimationFrame(q)), out = [];
  for (const id of ids) { const art = Z.SP[id].art, size = 60 / art.s, M = [], F = A.MID[id] === 2 ? [0, 10, 5, 11, 9, 6] : [0, 10, 5, 9, 6];
    for (const f of F) { for (let k = 0; k < 200 && !A.has(art, size, 1, 1, f); k++) { if (!(A.over && A.over())) A.warm(art, size, 1, 1, f); await raf(); } const cv = document.createElement('canvas'); cv.width = 440; cv.height = 420; const g = cv.getContext('2d', { willReadFrequently: true }); A.animalCached(g, art, 220, 350, size, 1, 1, f); const d = g.getImageData(0, 0, 440, 420).data, m = []; for (let i = 3; i < d.length; i += 4) m.push(d[i] > 120 ? 1 : 0); M.push(m); }
    const far = (a, b) => { let u = 0, n = 0; for (let i = 0; i < a.length; i++) { if (a[i] || b[i]) u++; if (a[i] !== b[i]) n++; } return n / u; };
    out.push(id + ' ' + M.slice(1).map((m, i) => F[i] + '>' + F[i + 1] + ' ' + far(M[i], m).toFixed(3)).join('  ') + '  all ' + far(M[0], M[M.length - 1]).toFixed(3)); }
  return out.join('\n'); }, ids.split(','))); await b.close();
