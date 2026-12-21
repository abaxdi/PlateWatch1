// Usage: node tools/playtest.mjs [days=14]
// Loads the game headless, runs a UI smoke test, then a bot plays N simulated days with a fast clock.
// Writes reports/latest.json, reports/latest.md and screenshots in reports/shots/.
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const days = +(process.argv[2] || 14);
const out = process.env.REPORT_DIR || path.join(root, 'reports') /* c149: long runs write elsewhere */, shots = path.join(out, 'shots');
fs.mkdirSync(shots, { recursive: true });
const url = 'file://' + path.join(root, 'index.html') + '?bot=1';
const errors = [];
const browser = await chromium.launch();
const watch = p => { p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text()); }); };

// ---------- 1. UI smoke test (desktop) ----------
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const page = await ctx.newPage(); watch(page);
await page.goto(url); await page.waitForTimeout(700);
await page.screenshot({ path: path.join(shots, '01-start.png') });
// slop meter (cycle 18, owner request): words of UI text visible on key screens; fewer is cleaner
const words = () => page.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), out = []; let n; while ((n = w.nextNode())) { const e = n.parentElement; if (e && e.offsetParent !== null && !/^(SCRIPT|STYLE)$/.test(e.tagName)) out.push(n.textContent.trim()); } return out.join(' ').split(/\s+/).filter(Boolean).length; }); // c146 (owner): counts every visible text node; the old meter skipped any element with children (goal cards, buttons with icons) and read 7 on a 33-word screen
const slop = { start: await words() };
const smoke = [];
const check = (name, v) => smoke.push({ name, pass: !!v });
await page.click('#shopBtn', { force: true }); await page.waitForTimeout(250);
check('shop opens', await page.isVisible('#sheet'));
await page.screenshot({ path: path.join(shots, '02-shop.png') }); slop.shop = await words();
await page.click('[data-buy-sp="bunny"]'); await page.waitForTimeout(250);
check('placement bar shows', await page.isVisible('#placebar'));
await page.click('#placeOk'); await page.waitForTimeout(250);
check('bunny habitat built via UI', await page.evaluate(() => Z.S.habs.length === 1 && Z.S.habs[0].sp === 'bunny'));
await page.evaluate(() => { Z.timeOffset += 31000; });
const hab = await page.evaluate(() => { const h = Z.S.habs[0], p = Z.R.toScreen((h.x + 1) * 64, (h.y + 1) * 64); return p; });
await page.mouse.click(hab.x, hab.y); await page.waitForTimeout(250);
check('tap habitat collects coins', await page.evaluate(() => Z.S.stats.collects === 1));
await page.mouse.click(hab.x, hab.y); await page.waitForTimeout(300);
check('tap habitat (not ready) opens panel', await page.isVisible('#sheet'));
await page.screenshot({ path: path.join(shots, '03-habitat-panel.png') }); slop.panel = await words();
await page.click('.x'); await page.waitForTimeout(150);
// every goal's tap route keeps the camera a real number (cycle 12: a pen goal set it to NaN and blanked the world)
const goalRoutes = await page.evaluate(() => { const ag = Z.activeGoals, bad = [], cam0 = { ...Z.R.cam };
  for (const g of Z.GOALS) { Z.activeGoals = () => [g]; const el = document.querySelector('#goals'), b = document.createElement('button'); b.className = 'goal'; b.dataset.goal = g.id; el.appendChild(b);
    try { b.click(); } catch (e) { bad.push(g.id + ':' + e.message); } b.remove();
    if (!isFinite(Z.R.cam.x) || !isFinite(Z.R.cam.y)) bad.push(g.id + ':camera'); Object.assign(Z.R.cam, cam0); const x = document.querySelector('#sheet .x'); if (x && document.querySelector('#sheet').offsetParent) x.click(); }
  Z.activeGoals = ag; return bad; });
check('every goal tap keeps the camera valid' + (goalRoutes.length ? ' (' + goalRoutes.join(', ') + ')' : ''), goalRoutes.length === 0);
// c149 (council QA #1–#3): late goals a 14-day run never reaches, checked on a fresh page
// ---------- 3. bot plays N days ----------
await page.addScriptTag({ path: path.join(root, 'tools/bot.js') });
await page.evaluate(() => { Z.toastLog = []; });
await page.evaluate(d => { BOT.reset(); BOT.sched = BOT.schedule(d); }, days);
const t0 = Date.now();
const snap = async (name, cx, cy, z) => { await page.evaluate(([x, y, zz]) => { Z.closeSheet(); Z.R.cam.z = zz; Z.R.centerOn(x * 64, y * 64); }, [cx, cy, z]); await page.waitForTimeout(400); await page.waitForFunction(() => Z.R.fell === false, null, { timeout: 2500 }).catch(() => {}); await page.waitForTimeout(150); await page.screenshot({ path: path.join(shots, name) }); }; // wait until no placeholder chunks are drawn
const run = async upTo => page.evaluate(u => BOT.play(BOT.sched.filter(s => s.at < u && s.at >= (BOT.done || 0)), 5) && (BOT.done = u, BOT.summary()), upTo);
let sum = await run(86400); await snap('06-day1.png', 10, 10, 1);
sum = await run(3 * 86400); await snap('07-day3.png', 12, 10, .7);
sum = await run(days * 86400); await snap('08-final-land.png', 10, 10, .6); await snap('09-final-ocean.png', 24, 10, .7);
await page.evaluate(() => { Z.R.cam.z = .4; Z.R.centerOn(15 * 64, 10 * 64); }); await page.waitForTimeout(300);
await page.screenshot({ path: path.join(shots, '10-final-overview.png') });
const fps = await page.evaluate(async () => { const f0 = Z.R.frames, t = performance.now(); await new Promise(r => setTimeout(r, 1500)); return Math.round((Z.R.frames - f0) / ((performance.now() - t) / 1000)); });
await page.evaluate(() => { Z.R.cam.z = 1; Z.R.centerOn(13 * 64, 12 * 64); }); await page.waitForTimeout(300);
const toastStat = await page.evaluate(n => { const L = Z.toastLog || []; return { per: +(L.length / Math.max(1, n)).toFixed(1), avg: Math.round(L.reduce((a, b) => a + b, 0) / Math.max(1, L.length)) }; }, sum.sessions.length);
const fpsZ1Cold = await page.evaluate(async () => { const f0 = Z.R.frames, t = performance.now(); await new Promise(r => setTimeout(r, 1500)); return Math.round((Z.R.frames - f0) / ((performance.now() - t) / 1000)); });
await page.waitForTimeout(1500); // play zoom after the one-time re-bake for the new resolution step (real zooming crosses it gradually)
await page.waitForTimeout(1500); /* c163: settled play (c159 profile: the 1.5–3 s after a zoom are sprite re-bakes; 73% of a frame is the host's software canvas), best of two windows — fps_z1_cold still reports the re-bake window */
const fpsZ1 = Math.max(...await page.evaluate(async () => { const one = async () => { const f0 = Z.R.frames, t = performance.now(); await new Promise(r => setTimeout(r, 1500)); return Math.round((Z.R.frames - f0) / ((performance.now() - t) / 1000)); }; return [await one(), await one()]; }));
await page.evaluate(() => { Z.R.cam.z = 1.5; Z.R.centerOn(13 * 64, 12 * 64); }); await page.waitForTimeout(1800); // close zoom (QA c14: live paths at z>=1.2 gave 11-15 fps)
const fpsZ15 = await page.evaluate(async () => { const f0 = Z.R.frames, t = performance.now(); await new Promise(r => setTimeout(r, 1500)); return Math.round((Z.R.frames - f0) / ((performance.now() - t) / 1000)); });
// c152 (c149 Art #3): the four late animals a 14-day run never reaches, so the council sees their art (after every metric is taken)
{ const late = await page.evaluate(() => { const S = Z.S; S.lvl = Math.max(S.lvl, 33); const c0 = S.coins; S.coins += 1e12; const hs = [];
    for (const sp of ['sealion', 'beluga', 'bison', 'redpanda']) { const p = Z.SP[sp], at = Z.findSpot(p.w, p.h, p.zone); if (at && Z.buyHabitat(sp, at.x, at.y).ok) hs.push(S.habs[S.habs.length - 1]); }
    hs.forEach((h, i) => { h.n = 4; if (i === 0) h.rare = 4; }); S.coins = c0; Z.closeSheet(); /* the HUD shows the real balance */
    if (hs.length) { const cx = hs.reduce((a, h) => a + h.x + Z.SP[h.sp].w / 2, 0) / hs.length, cy = hs.reduce((a, h) => a + h.y + Z.SP[h.sp].h / 2, 0) / hs.length; Z.R.cam.z = .55; Z.R.centerOn(cx * 64, cy * 64); } return hs.length; });
  await page.waitForTimeout(700); await page.screenshot({ path: path.join(shots, '11-late-animals.png') }); if (late < 4) console.log('late animals placed: ' + late); }
{ const v = await page.evaluate(async () => { const S = Z.S, R = Z.R, bad = []; let n = 0, got = null; Z.on((t, d) => { if (t === 'ui:hab') got = d.id; }); Z.closeSheet(); S.trash = []; for (const h of S.habs) h.last = Z.now(); R.cam.z = 1; /* c219 (c218 FTUE #1): a tap on the drawn animal, high on its body, opens its own pen */
    for (const h of S.habs.filter(q => Z.SP[q.sp].zone !== 'ocean')) { R.centerOn((h.x + 1.5) * 64, (h.y + 1.5) * 64); let bx = null; for (let i = 0; i < 25 && !bx; i++) { await new Promise(q => setTimeout(q, 40)); bx = R.box[h.id]; } if (!bx) { bad.push(h.sp + ' not drawn'); continue; } const { cv, w, h: H, ox, oy } = bx.e, row = cv.getContext('2d').getImageData(0, Math.round(cv.height * .28), cv.width, 1).data, xs = []; for (let i = 0; i < cv.width; i++) if (row[i * 4 + 3] > 200) xs.push(i); const x = bx.x - ox + xs[xs.length >> 1] * w / cv.width, y = bx.y - oy + H * .28; const vs = R.visitors; R.visitors = []; got = null; R.tapAt((x - R.cam.x) * R.cam.z, (y - R.cam.y) * R.cam.z); R.visitors = vs; const top = got != null && got !== h.id && R.box[got], at = top && top.e.cv.getContext('2d').getImageData(Math.round((x - top.x + top.e.ox) * top.e.cv.width / top.e.w), Math.round((y - top.y + top.e.oy) * top.e.cv.height / top.e.h), 1, 1).data[3] > 60 && top.y > bx.y; /* another animal's head really stands in front there */ if (got === h.id) n++; else if (!at) bad.push(h.sp + ' opened ' + ((S.habs.find(q => q.id === got) || {}).sp || 'nothing')); Z.closeSheet(); } return { n, bad, mb: Math.round(Z.art.sprMB()) }; });
  check('a tap on any land animal, high on its body, opens its own pen (' + JSON.stringify(v) + ')', v.n > 20 && !v.bad.length); }
await browser.close();

// c215: the independent smoke sections run in three lanes, each in its own browser. c216: after the bot run and the fps readings, so those never follow a machine-wide load
let btnRun = null;
const lane = async f => { const browser = await chromium.launch(); try { await f(browser); } finally { await browser.close(); } };
const lanes = process.env.ONLY_BOT ? (check('smoke lanes were run (ONLY_BOT is for re-reading fps, not for a cycle\'s result)', false), []) : await Promise.allSettled([
lane(async browser => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
{ const qp = await ctx.newPage(); watch(qp); await qp.goto(url); await qp.waitForTimeout(500);
  const q = await qp.evaluate(async () => { const S = Z.S, L0 = S.lvl; S.lvl = 60; const cap = Z.SPECIES.reduce((n, p) => n + Z.maxStars({ sp: p.id }), 0); S.lvl = L0;
    const over = Z.GOALS.map(g => +((g.text.match(/^Reach (\d+) habitat stars$/) || [])[1] || 0)).filter(n => n > cap);
    S.lvl = 33; S.coins = 1e12; const placed = [];
    for (const sp of ['lion', 'sealion', 'panda', 'redpanda']) { const p = Z.SP[sp], at = Z.findSpot(p.w, p.h, p.zone); if (at && Z.buyHabitat(sp, at.x, at.y).ok) placed.push(sp); }
    const ag = Z.activeGoals, wrong = [];
    for (const [sp, text] of [['sealion', 'Sea Lion family 4'], ['redpanda', 'Red Panda family 4'], ['lion', 'Lion family 4'], ['panda', 'Panda family 4']]) {
      Z.activeGoals = () => [{ id: 'gq_' + sp, text, chk: () => false, r: {} }]; const el = document.querySelector('#goals'), b = document.createElement('button'); b.className = 'goal'; b.dataset.goal = 'gq_' + sp; el.appendChild(b); b.click(); b.remove();
      const h = document.querySelector('#sheet:not([hidden]) h2, #sheet:not([hidden]) h3'), t = h ? h.textContent : ''; if (!t.startsWith(Z.SP[sp].name)) wrong.push(text + ' -> ' + (t || 'no sheet'));
      const x = document.querySelector('#sheet .x'); if (x) x.click(); }
    Z.activeGoals = ag;
    S.goals.push(...Z.GOALS.filter(g => g.id !== 'g30b').map(g => g.id)); S.album = Z.SPECIES.map(p => p.id); Z.checkGoals(); await new Promise(r => setTimeout(r, 1500));
    const act = document.querySelector('#sheet:not([hidden]) .levelup .act'), album = act ? act.textContent : 'no sheet';
    { const x = document.querySelector('#sheet [data-close], #sheet .x'); if (x) x.click(); }
    const capAt = L => { const S0 = Z.S; Z.S = { lvl: L }; try { return Z.SPECIES.filter(p => { const hy = p.hybrid && Z.HYBRIDS.find(x => x.r === p.id); return (hy ? Math.max(Z.SP[hy.a].lvl, Z.SP[hy.b].lvl) : p.lvl) <= L; }).reduce((n, p) => n + Z.maxStars({ sp: p.id }), 0); } finally { Z.S = S0; } }, early = Z.GOALS.filter(g => /^g48s\d+$/.test(g.id)).filter(g => capAt(g.lvl || 18) < +g.id.slice(4)) /* an ungated step can open from L18 */.map(g => g.id + '@L' + (g.lvl || '-')); /* c153 QA #1: the cap at the step's own level */
    let dry = null; { const f0 = Z.art.animalCached; Z.art.animalCached = function (...a) { if (a[1] === Z.SP.orca.art) dry = a[8]; return f0.apply(this, a); }; const nb = S.habs[0]; (Z.R.hops || (Z.R.hops = [])).push({ fx: 5 * 64, fy: 5 * 64, tx: 9 * 64, ty: 9 * 64, art: Z.SP.orca.art, hid: nb.id, t0: performance.now() }); await new Promise(r => setTimeout(r, 300)); Z.art.animalCached = f0; } /* c153 QA #2 */
    let trophy = 'no sheet'; { const h = S.habs.find(q => q.sp === 'lion'); h.n = 4; h.rare = 4; Z.emit('baby', { sp: 'lion', rare: 1, placed: true, hab: h }); for (let k = 0; k < 5 && trophy !== 'Lion Trophy!'; k++) { await new Promise(r => setTimeout(r, 1200)); const t = document.querySelector('#sheet:not([hidden]) .levelup h2'); if (t) trophy = t.textContent; if (trophy !== 'Lion Trophy!') { const x = document.querySelector('#sheet [data-close], #sheet .x'); if (x) x.click(); } } } /* c155: other queued moments (a new grade metal) may come first */ /* c153 Loop #1 */
    S.trash = []; S.lastTrash = Z.now() - 3 * 3600e3; Z.spawnTrash(); const litter = S.trash.length; let swept = -1; if (litter) { const t = S.trash[0]; S.decor.push({ id: S.nextId++, t: 'sweeper', x: t.x + 1, y: t.y, sw: Z.now() - 125000 }); const n0 = S.trash.length; Z.sweep(); swept = n0 - S.trash.length; }
    S.decor = S.decor.filter(d => d.t !== 'sweeper'); Z.checkGrade(); await new Promise(r => setTimeout(r, 300)); const hud0 = document.querySelector('#appeal').textContent, nt0 = S.trash.length; S.lastTrash = Z.now() - 3 * 3600e3; Z.spawnTrash(); await new Promise(r => setTimeout(r, 400)); const away = { added: S.trash.length - nt0, same: document.querySelector('#appeal').textContent === hud0, hud0 }; /* c157 (c156 council) */ /* c156 owner: litter all game; the cart picks it up */
    const soc = {}; { const real = Z.S, c0 = S.coins; const nb = await Z.social.neighbours(); soc.list = nb.length; soc.me = nb.some(z => z.me); const id = nb.find(z => !z.me).id; /* c158 owner: social (local adapter) */
      await Z.social.visit(id); soc.inVisit = !!Z.visiting && Z.S !== real; const nt = Z.S.trash.length; Z.tick(); soc.still = Z.S.trash.length === nt; if (nt) Z.social.tapLitter(Z.S.trash[0]); soc.cleaned = Z.visiting ? Z.visiting.cleaned : -1; const g1 = await Z.social.gift(id), g2 = await Z.social.gift(id); soc.giftOnce = g1.ok && !g2.ok;
      await Z.social.leave(); soc.back = Z.S === real && !Z.visiting; soc.paid = S.coins > c0;
      await Z.social.visit(id); if (Z.S.trash.length) Z.social.tapLitter(Z.S.trash[0]); soc.helpOnce = Z.visiting.cleaned === 0; await Z.social.leave();
      { const ids = nb.filter(z => !z.me).map(z => z.id); await Z.social.visit(ids[1]); await Z.social.visit(ids[2]); await Z.social.leave(); soc.twoVisits = Z.S === real && !Z.visiting; await Z.social.visit(ids[3]); Z.social.abort(); soc.abort = Z.S === real && !Z.visiting; } /* c159 QA #1 */
      const ib = await Z.social.inbox(), c1 = S.coins, r = await Z.social.claim(ib.map(q => q.id)); soc.inbox = ib.length; soc.claimed = !ib.length || (S.coins > c1 && (await Z.social.inbox()).length === 0); }
    const pill = (document.querySelector('#appeal') || {}).textContent, gradeOk = Z.GRADES.includes(pill) && Number.isInteger(S.grade) && Z.gradePoints() >= 0; /* c155 owner: zoo grade */
    return { cap, over, placed, wrong, album, early, dry, trophy, pill, gradeOk, litter, swept, away, soc }; });
  check('star-total goals are reachable (cap ' + q.cap + (q.over.length ? '; over: ' + q.over.join(',') : '') + ')', q.over.length === 0);
  check('Sea Lion / Red Panda goals open their own pen' + (q.wrong.length ? ' (' + q.wrong.join('; ') + ')' : ''), q.placed.length === 4 && q.wrong.length === 0);
  check('album finale button is "See the album" (' + q.album + ')', q.album === 'See the album');
  check('every star-total step opens when the zoo can hold it' + (q.early.length ? ' (' + q.early.join(', ') + ')' : ''), q.early.length === 0);
  check('a sea baby hopping over land uses the dry sprite (dry=' + q.dry + ')', q.dry === 1);
  check('a family turning all rare shows its trophy (' + q.trophy + ')', q.trophy === 'Lion Trophy!');
  check('the HUD shows the zoo grade (' + q.pill + ')', q.gradeOk);
  check('guests litter after the tutorial and a Sweeper Cart picks it up (' + q.litter + ' pieces, swept ' + q.swept + ')', q.litter >= 2 && q.swept === 1);
  check('3 hours away adds at most 3 litter and the HUD grade stays (' + q.away.added + ' added, ' + q.away.hud0 + ')', q.away.added <= 3 && q.away.same);
  check('neighbours: list, visit a still zoo, help clean once a day, gift once a day, back home paid, inbox claim (' + JSON.stringify(q.soc) + ')', q.soc.list >= 6 && q.soc.me && q.soc.inVisit && q.soc.still && q.soc.cleaned === 1 && q.soc.giftOnce && q.soc.back && q.soc.paid && q.soc.helpOnce && q.soc.claimed && q.soc.twoVisits && q.soc.abort);
  { const v = await qp.evaluate(async () => { const r = {}, real = Z.S, ns = Z.noSave; Z.closeSheet(); Z.noSave = false; /* c166 (c165 QA #1–#3, Econ #1–#2) */
      try { const nb = await Z.social.neighbours(), id = nb.find(z => !z.me).id; await Z.social.visit(id);
        const o = JSON.parse(JSON.stringify(real)); o.coins = real.coins + 777; o.decor.push({ id: o.nextId++, t: 'bench', x: 1, y: 1 }); dispatchEvent(new StorageEvent('storage', { key: Z.SAVE_KEY, newValue: JSON.stringify(o) }));
        r.kept = !!Z.visiting && Z.visiting.real.coins === o.coins; await Z.social.leave(); r.back = !Z.visiting && Z.S.decor.some(d => d.t === 'bench' && d.x === 1 && d.y === 1) && JSON.parse(localStorage.getItem(Z.SAVE_KEY)).coins >= o.coins;
        const g = Z.S.grade; Z.emit('grade', { g: Math.min(Z.GRADES.length - 1, Math.ceil((g + 1) / 3) * 3), from: g, gems: 3 }); document.querySelector('#menuBtn').click(); await new Promise(q => setTimeout(q, 100)); document.querySelector('#sheetBody [data-social]').click(); await new Promise(q => setTimeout(q, 300));
        document.querySelector('#sheetBody [data-visit]').click(); await new Promise(q => setTimeout(q, 1200)); r.quiet = !!Z.visiting && document.querySelector('#sheet').hidden; await Z.social.leave(); await new Promise(q => setTimeout(q, 1200));
        const h = document.querySelector('#sheet:not([hidden]) .levelup h2'); r.moment = h ? h.textContent : 'none'; Z.closeSheet();
      } finally { Z.noSave = ns; try { localStorage.removeItem(Z.SAVE_KEY); localStorage.removeItem(Z.SAVE_KEY + '-bak'); } catch (e) {} }
      { const now0 = Z.now, S0 = Z.S, res = []; for (const start of [0.5, 23]) { const t0 = Date.UTC(2026, 11, 1) + start * 3600e3; let t = t0; Z.now = () => t; Z.S = Z.newState(); Z.S.created = t0; Z.S.lastTrash = t0; const pts = [];
          for (const dt of [0, 2.5, 2.5, 2.5, 20, 3, 3]) { t += dt * 3600e3; Z.spawnTrash(); pts.push(Z.socialRankSync(Z.S).map(q => q.pts)); } res.push(pts); } Z.now = now0; Z.S = S0; r.paceDiff = Math.max(...res[0].map((row, i) => Math.max(...row.map((v, j) => Math.abs(v - res[1][i][j]))))); r.pace = r.paceDiff <= 3; } /* c185: days roll over at 04:00 local now (one zoo day), so the start hour may move a neighbour by a point or two, never more */
      return r; });
    check('another tab saving during a visit keeps the visit; Back returns to that zoo and saves it (' + JSON.stringify(v) + ')', v.kept && v.back);
    check('a moment queued before a Visit tap waits and shows after Back (' + v.moment + ')', v.quiet && / zoo!$/.test(v.moment));
    check('neighbours move within 3 points for a zoo made at 00:30 or 23:00 (max ' + v.paceDiff + ')', v.pace);
    const np = await qp.evaluate(async () => { const s = Z.S, bad = [], S0 = JSON.stringify(s); const read = async () => { document.querySelector('#appealBtn').click(); await new Promise(q => setTimeout(q, 200)); const b = document.querySelector('#sheetBody [data-groute].act'), t = b ? b.textContent : 'none', n = +(t.match(/(\d+)/) || [0, 0])[1]; Z.closeSheet(); return [t, n]; };
      const room = () => ({ buy: Z.SPECIES.filter(p => !p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id)).length, rare: [...new Set(s.habs.map(h => h.sp))].filter(sp => Z.RARE[sp] && !(s.rares || []).includes(sp)).length, star: s.habs.reduce((k, h) => k + Math.max(0, Z.maxStars(h) - (h.stars || 0)), 0) });
      s.trash = []; s.rares = [...new Set([...(s.rares || []), ...s.habs.map(h => h.sp).filter(sp => Z.RARE[sp])])]; for (const h of s.habs) h.stars = Z.maxStars(h); for (const p of Z.SPECIES) if (!p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id)) s.lvl = Math.min(s.lvl, p.lvl - 1);
      const [t, n] = await read(), m = room(); if (/rare colour/.test(t) && n > m.rare || /new animal/.test(t) && n > m.buy || /★/.test(t) && n > m.star) bad.push(t); return { t, ok: !bad.length && /^Next point: (Lv \d+ · |\d)/.test(t) }; });
    check('Next point never offers what cannot be done now (' + np.t + ')', np.ok); 
    const gb = await qp.evaluate(async () => { Z.checkGrade(); await new Promise(q => setTimeout(q, 1200)); const s = Z.S, gi = Z.gradeBest(s), A = Z.GRADE_AT, want = gi + 1 < A.length ? Math.round(Math.max(0, Math.min(1, (Math.max(s.gradePts || 0, A[gi]) - A[gi]) / (A[gi + 1] - A[gi]))) * 100) + '%' : '100%', el = document.querySelector('#gbarFill'); return { got: el ? el.style.width : 'none', want }; }); /* c167 (c165 Loop #1) */
    check('the HUD grade bar shows best points to the next step (' + gb.got + ' / ' + gb.want + ')', gb.got === gb.want); 
    const ls = await qp.evaluate(async () => { const S0 = Z.S, cam = { ...Z.R.cam }; Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); if (at) { s.coins += Z.habCost(sp) * 2; Z.buyHabitat(sp, at.x, at.y); } } s.goals = ['g1', 'g2', 'g3', 'g4']; s.trash = []; Z.ver++; /* c168 (c165 FTUE #1/#2) */
      const r = {}; try { await new Promise(q => setTimeout(q, 500)); r.first = s.trash.length; r.hint = !!Z.R.litterHint && s.trash.some(q => q.x === Z.R.litterHint.x && q.y === Z.R.litterHint.y);
        for (let i = 0; i < 3; i++) { Z.R.cam.x += 500 * (i % 2 ? -1 : 1); Z.R.cam.y += 300; await new Promise(q => setTimeout(q, 400)); } r.panned = s.trash.length;
        Z.cleanTrash(s.trash[0].id); Z.checkGoals(); s.lvl = Math.max(s.lvl, 3); s.goals = Z.GOALS.slice(0, Z.GOALS.findIndex(g => g.id === 'g5b')).map(g => g.id); s.coins += 5000; Z.ver++; await new Promise(q => setTimeout(q, 400)); /* c169: the grade goal comes after the Sheep */ Z.closeSheet(); await new Promise(q => setTimeout(q, 300)); const el = document.querySelector('#goals [data-goal="g5b"]'); r.card = !!el; if (el) { el.click(); await new Promise(q => setTimeout(q, 200)); const h = document.querySelector('#sheetBody h2'); r.sheet = h ? h.textContent : 'none'; r.pulse = !!document.querySelector('#sheetBody [data-groute].act.pulse'); Z.closeSheet(); }
      } finally { Z.S = S0; Object.assign(Z.R.cam, cam); Z.ver++; } return r; });
    check('the first litter lesson is one marked piece that stays one when you pan (' + JSON.stringify(ls) + ')', ls.first === 1 && ls.hint && ls.panned === 1);
    check('"Reach Bronze II" follows the litter goal and opens the grade sheet with Next point pulsing', ls.card && /^Zoo grade/.test(ls.sheet || '') && ls.pulse); 
    const ap = await qp.evaluate(async () => { const S0 = Z.S, wait = ms => new Promise(q => setTimeout(q, ms)); Z.closeSheet(); Z.S = Z.newState(); const s = Z.S, r = {}; /* c169 (c168 QA #2 / FTUE #1 / Econ #3) */
      try { for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); if (at) { s.coins += Z.habCost(sp) * 2; Z.buyHabitat(sp, at.x, at.y); } } { const at = Z.findSpot(1, 1, 'land'); s.coins += 100; Z.buyDecor('tree', at.x, at.y); } s.goals = Z.GOALS.map(g => g.id); s.trash = []; Z.ver++;
        document.querySelector('#appealBtn').click(); await wait(150); const b = document.querySelector('#sheetBody [data-groute].act'); r.t = b ? b.textContent : 'none'; const p0 = Z.gradePoints(); if (b) { b.click(); await wait(200); } const c = document.querySelector('#sheetBody .card.pulse [data-buy-decor]'); r.card = c ? c.dataset.buyDecor : 'none'; Z.closeSheet();
        if (c) { const at = Z.findSpot(1, 1, 'land'); Z.buyDecor(c.dataset.buyDecor, at.x, at.y); } r.gain = Z.gradePoints() - p0;
        for (let i = 0; i < 12; i++) { const at = Z.findSpot(1, 1, 'land'); s.coins += 100; Z.buyDecor(i < 11 ? 'tree' : 'flowers', at.x, at.y); } document.querySelector('#appealBtn').click(); await wait(150); const b2 = document.querySelector('#sheetBody [data-groute].act'); r.t2 = (b2 ? b2.textContent : 'none') + ' at ' + Z.appeal(s) + '/' + Z.appealNeed(s); r.ap2 = Math.round(5 * Math.min(1, Z.appeal(s) / Z.appealNeed(s))); Z.closeSheet();
      } finally { Z.S = S0; Z.ver++; } return r; });
    check('Next point counts appeal to the next point and its pulsing card adds one (' + JSON.stringify(ap) + ')', ap.t === 'Next point: 1 appeal' && ap.card !== 'none' && ap.gain >= 1 && (ap.ap2 < 5 || !/appeal/.test(ap.t2))); 
    const g12 = await qp.evaluate(async () => { const S0 = Z.S, wait = ms => new Promise(q => setTimeout(q, ms)); Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; let r = 'none'; /* c173 (c172 QA #1) */
      try { s.lvl = 12; s.coins = 1e6; for (const sp of ['bunny', 'duck', 'goat', 'donkey', 'sheep', 'penguin']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); if (at) Z.buyHabitat(sp, at.x, at.y); } s.coins = 3000; s.gems = 5; s.goals = Z.GOALS.map(g => g.id); s.trash = []; Z.ver++;
        document.querySelector('#appealBtn').click(); await wait(150); const b = document.querySelector('#sheetBody [data-groute].act'); if (b && b.dataset.groute === 'appeal') { b.click(); await wait(200); const c = document.querySelector('#sheetBody .card.pulse [data-buy-decor]'); r = c ? c.dataset.buyDecor : 'no pulse'; } else r = b ? b.dataset.groute : 'none'; Z.closeSheet();
      } finally { Z.S = S0; Z.ver++; } return r; });
    check('Next point at level 12 never points at gem decor (' + g12 + ')', g12 !== 'none' && g12 !== 'no pulse' && !['rainbow', 'gstatue'].includes(g12));
    const c181 = await qp.evaluate(async () => { const S0 = Z.S, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c181 (c180 QA #1–#3) */
      { const gp = Z.gradePoints; Z.gradePoints = () => 0; try { const s = { stats: { playDays: 18, returns: 102, today: 0 }, gradePts: 70, social: { passed: {}, nb: {}, nbDay: { d: 17, b: 65 } } }; Z.socialDay(s, 70); const up = Z.socialRankSync(s).filter(q => q.pts > 70).sort((a, b) => a.pts - b.pts)[0]; const g0 = Z.socialGap(s, up.id); Z.socialDay(s, 70); s.gradePts = 72; r.day = [g0, Z.socialGap(s, up.id)]; } finally { Z.gradePoints = gp; } }
      try { Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); s.coins += 1e5; Z.buyHabitat(sp, at.x, at.y); } for (const h of s.habs) h.stars = Z.maxStars(h); for (let i = 0; i < 15; i++) { const at = Z.findSpot(1, 1, 'land'); Z.buyDecor(i < 12 ? 'tree' : 'flowers', at.x, at.y); } s.lvl = 1; s.coins = 50; s.goals = Z.GOALS.map(g => g.id); s.trash = []; s.gradePts = Z.gradePoints(s); for (let i = 0; i < 3; i++) Z.spawnTrashNear(9, 9); Z.ver++;
        document.querySelector('#appealBtn').click(); await wait(150); const b = document.querySelector('#sheetBody [data-groute].act'); r.np = b ? b.textContent : 'none'; Z.closeSheet();
        Z.S = Z.newState(); const s2 = Z.S; s2.lvl = 2; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); s2.coins += 1e4; Z.buyHabitat(sp, at.x, at.y); } s2.coins = Z.chunkInfo().cost + 10; Z.ver++; const ag = Z.activeGoals; Z.activeGoals = () => ['g9', 'g7'].map(id => Z.GOALS.find(g => g.id === id)); await wait(400); const c0 = s2.coins; const g7 = document.querySelector('#goals [data-goal="g7"]'); if (g7) { g7.click(); await wait(250); } r.save = { same: s2.coins === c0, addPulse: !!document.querySelector('#sheetBody [data-add].pulse') }; Z.closeSheet(); Z.activeGoals = ag;
      } finally { Z.S = S0; Z.ver++; } return r; });
    check('the neighbour gap closes 1:1 with points earned in the same block, opened or not (' + c181.day.join(' → ') + ')', c181.day[1] === c181.day[0] - 2);
    check('Next point with only litter left to win back names what adds the new point (' + c181.np + ')', / \+ /.test(c181.np));
    check('with savings complete, Reach level does not pulse an Add that spends them (' + JSON.stringify(c181.save) + ')', c181.save.same && !c181.save.addPulse);
    const zday = await qp.evaluate(() => { const gp = Z.gradePoints, now0 = Z.now; let r = null; Z.gradePoints = () => 0; /* c183 (c180 Loop #1) */
      try { const d0 = Date.UTC(2026, 11, 10, 9), s = { created: d0 - 9 * 864e5, stats: { playDays: 10, returns: 56, today: 0 }, gradePts: 55, social: { passed: {}, nb: {} } }; let t = d0; Z.now = () => t; Z.socialDay(s, 55);
        const up = Z.socialRankSync(s).filter(q => q.pts > 55).sort((a, b) => a.pts - b.pts)[0]; const g1 = Z.socialGap(s, up.id); t = d0 + 6 * 3600e3; s.stats.returns += 2; s.stats.today = 2; Z.socialDay(s, 55); const g2 = Z.socialGap(s, up.id); t = d0 + 864e5; s.stats.returns += 4; s.stats.playDays++; Z.socialDay(s, 55); r = [g1, g2, Z.socialGap(s, up.id)];
      } finally { Z.gradePoints = gp; Z.now = now0; } return r; });
    check('two check-ins on one zoo day with no new points give the same gap; it moves overnight (' + zday.join(' → ') + ')', zday[0] === zday[1]);
    const c185 = await qp.evaluate(async () => { const S0 = Z.S, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c185 (c184 QA #1–#3) */
      try { Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; s.coins = 5000; Z.ver++; await wait(300); s.coins += 4000; Z.R.flyTo('coinPill', 'flycoin', 200, 400, 2); await wait(650); s.coins -= 6000; await wait(900); r.pill = [document.querySelector('#coins').textContent, Z.fmt(s.coins)];
        for (const sp of ['bunny', 'duck', 'goat', 'donkey', 'sheep', 'penguin']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); s.lvl = 4; s.coins += 1e5; if (at) Z.buyHabitat(sp, at.x, at.y); } const bun = s.habs.find(h => h.sp === 'bunny'); s.habs = s.habs.filter(h => h !== bun); Z.ver++; s.coins = Z.habCost('bunny') + 10; const hc = Z.SPECIES.filter(q => !q.hybrid && q.lvl <= s.lvl && !s.album.includes(q.id)).map(q => q.id); r.album = hc.includes('bunny') ? 'bunny offered' : 'ok';
      } finally { Z.S = S0; Z.ver++; }
      { const now0 = Z.now, gp = Z.gradePoints, PTS = [[0, 8], [1, 23], [3, 34], [7, 45], [14, 65], [21, 81]], lerp = d => { for (let i = 1; i < PTS.length; i++) if (d <= PTS[i][0]) { const [d0, v0] = PTS[i - 1], [d1, v1] = PTS[i]; return v0 + (v1 - v0) * (d - d0) / (d1 - d0); } return 81; }; Z.gradePoints = () => 0; const fifth = [];
        try { for (const gapMin of [115, 125]) { const T0 = new Date(2026, 11, 1, 9).getTime(); let t = T0; Z.now = () => t; Z.S = Z.newState(); const s = Z.S; s.created = T0; s.lastTrash = T0; s.social = { passed: {}, nb: {}, helped: {}, gifted: {}, inbox: [], inboxDay: 0 }; let n = 0, f = null;
            for (let day = 0; day < 25 && f == null; day++) for (let k = 0; k < 4; k++) { t = T0 + day * 864e5 + k * gapMin * 60e3; Z.spawnTrash(); s.trash = []; const dd = (t - T0) / 864e5, nb = Math.round(lerp(dd)); if (nb > (s.gradePts || 0)) { const old = s.gradePts || 0; Z.socialDay(s, old); s.gradePts = nb; for (const q of Z.socialRankSync(s)) if (q.pts >= old && q.pts <= nb && !s.social.passed[q.id]) { s.social.passed[q.id] = 1; if (++n === 5) f = dd; } } }
            fifth.push(f); } } finally { Z.now = now0; Z.gradePoints = gp; Z.S = S0; Z.ver++; } r.fifth = fifth; }
      return r; });
    check('a spend during the coin count-up leaves the pill on the real total (' + c185.pill.join(' / ') + ')', c185.pill[0] === c185.pill[1]);
    check('a species you sold is not offered as a new animal (' + c185.album + ')', c185.album === 'ok');
    check('check-ins 1 h 55 or 2 h 05 apart give the 5th neighbour pass within a day (' + c185.fifth.map(x => x && x.toFixed(2)).join(' / ') + ')', c185.fifth.every(x => x != null) && Math.abs(c185.fifth[0] - c185.fifth[1]) <= 1);
    const c189 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), frames = () => new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q))), r = {}; /* c189 (c188 QA #1–#3) */
      try { Z.S = Z.newState(); const s = Z.S; s.goals = Z.GOALS.map(g => g.id).filter(id => !['g44', 'g46', 'g54'].includes(id)); s.lvl = 21; r.l21 = Z.activeGoals().filter(g => !g.job).map(g => g.id).join(',');
        s.lvl = 10; s.goals = Z.GOALS.map(g => g.id).filter(id => id !== 'g44'); s.stats.goalPin = [{ id: 'g44', p0: -1 }, { id: 'g44', p0: -1 }]; const ids = Z.activeGoals().map(g => g.id); r.dup = ids.filter(x => x === 'g44').length + ' in ' + ids.join(',');
      } finally { Z.S = S0; Z.ver++; }
      try { window.BOT = undefined; Z.closeSheet(); const nb = await Z.social.neighbours(), bad = []; for (const n of nb.filter(z => !z.me).slice(0, 2)) { await Z.social.visit(n.id); await frames(); await Z.social.leave(); await frames(); const v = Z.R.visitors; bad.push(v.filter(q => Z.R.lawnProp(Math.floor(q.x / 64), Math.floor(q.y / 64))).length + v.filter(q => q.gone).length); } r.guests = bad;
        Z.closeSheet(); await wait(1200); const sm = [], t0 = performance.now(), num = t => { const m = t.match(/([\d.]+)([kM]?)/); return m ? +m[1] * (m[2] === 'k' ? 1e3 : m[2] === 'M' ? 1e6 : 1) : 0; }; const tick = () => { sm.push(num(document.querySelector('#coins').textContent)); if (performance.now() - t0 < 3300) requestAnimationFrame(tick); }; tick();
        const c0 = Z.S.coins; Z.S.coins = 40000; await wait(900); sm.length = 0; Z.S.coins += 50000; Z.R.flyTo('coinPill', 'flycoin', 300, 400, 3); await wait(800); Z.S.coins += 50000; Z.R.flyTo('coinPill', 'flycoin', 300, 400, 3); await wait(1600); Z.S.coins = c0; let up = 0, down = 0; for (let i = 1; i < sm.length; i++) { up = Math.max(up, sm[i] - sm[i - 1]); if (sm[i] < sm[i - 1]) down++; } r.pill = { up, down, n: sm.length, end: sm[sm.length - 1] };
      } finally { window.BOT = B0; }
      return r; });
    check('the last goal a level opens shows at once (L21 with g44/g46/g54 left: ' + c189.l21 + ')', c189.l21.split(',').includes('g54'));
    check('a goal pinned twice in a save shows once (' + c189.dup + ')', /^1 in /.test(c189.dup));
    check('after Back no guest stands on a bush or fades out (' + c189.guests.join('/') + ')', c189.guests.every(x => x === 0));
    check('two coin flights 0.8 s apart count up with no jump over 1/6 of a gain (max ' + c189.pill.up + ', ' + c189.pill.down + ' falls, ends ' + c189.pill.end + ')', c189.pill.up > 0 && c189.pill.up <= 50000 / 6 && c189.pill.down === 0 && c189.pill.end >= 139000 && c189.pill.n > 20);
    const c190 = await qp.evaluate(async () => { const S0 = Z.S, R = Z.R, cam0 = { ...R.cam }, fr = k => new Promise(q => { let i = 0; const f = () => ++i >= k ? q() : requestAnimationFrame(f); requestAnimationFrame(f); }), r = {}; /* c190 (c188 Style #1, #2 / Art #1) */
      try { Z.closeSheet(); const T = 64, n = 5, D = T * .62, own = new Set(Z.S.chunks); if (Z.S.land) own.add(Z.S.land.key); const polys = [], cliffs = [];
        for (const k of own) { const [cx, cy] = k.split(',').map(Number), A = R.iso(cx * n * T, cy * n * T), B = R.iso((cx + 1) * n * T, cy * n * T), C2 = R.iso((cx + 1) * n * T, (cy + 1) * n * T), E = R.iso(cx * n * T, (cy + 1) * n * T); polys.push([A, B, C2, E]);
          if (!own.has(cx + ',' + (cy + 1))) { const q = [E, C2, { x: C2.x, y: C2.y + D }, { x: E.x, y: E.y + D }]; polys.push(q); cliffs.push(q); } if (!own.has((cx + 1) + ',' + cy)) { const q = [C2, B, { x: B.x, y: B.y + D }, { x: C2.x, y: C2.y + D }]; polys.push(q); cliffs.push(q); } }
        const inside = (pt, pg) => { let sg = 0; for (let i = 0; i < 4; i++) { const a = pg[i], b = pg[(i + 1) % 4], cr = (b.x - a.x) * (pt.y - a.y) - (b.y - a.y) * (pt.x - a.x); if (cr > .5) sg |= 1; else if (cr < -.5) sg |= 2; } return sg !== 3; }; let bad = 0, tot = 0;
        for (const pg of cliffs.slice(0, 10)) { R.cam.z = 1; R.cam.x = (pg[0].x + pg[1].x) / 2 - innerWidth / 2; R.cam.y = (pg[0].y + pg[1].y) / 2 - innerHeight / 2; await fr(3); for (const band of R._crests || []) for (const [cx, cy] of band) { tot++; if (polys.some(q => inside(R.iso(cx, cy), q))) bad++; } } r.crest = [bad, tot];
      } finally { Object.assign(R.cam, cam0); }
      try { Z.S = Z.newState(); const s = Z.S; s.lvl = 20; s.coins = 1e9; Z.ver++; const ps = Z.SP.bunny, at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat('bunny', at.x, at.y); const h = s.habs[0]; s.decor = s.decor.filter(d => d.t !== 'tree'); Z.ver++;
        for (let x = h.x - 1; x <= h.x + ps.w + 1; x++) for (let y = h.y - 1; y <= h.y + ps.h + 1; y++) if ((x >= h.x + ps.w || y >= h.y + ps.h) && !Z.objectAt(x, y) && Z.unlocked(x, y)) Z.buyDecor('tree', x, y); Z.ver++;
        const q0 = R.iso((h.x + ps.w / 2) * 64, (h.y + ps.h / 2) * 64); R.cam.z = 1.2; R.cam.x = q0.x - innerWidth / 2 / 1.2; R.cam.y = q0.y - innerHeight / 2 / 1.2; await fr(20); const fa = R.fadeA || {}, trees = s.decor.filter(d => d.t === 'tree'); r.idle = trees.filter(d => fa[d.id] && fa[d.id].a < .99).length;
        const tg = trees.find(d => d.x === h.x + ps.w && d.y === h.y + ps.h), tq = R.iso((tg.x + .5) * 64, (tg.y + .5) * 64), fake = { x: tq.x, y: tq.y - 20 }, hid = String(h.id), A0 = R.apos, T0 = R.top;
        R.apos = new Proxy(A0, { get: (o, k) => k === hid ? fake : o[k] }); R.top = new Proxy(T0, { get: (o, k) => k === hid ? fake.y - 50 : o[k] });
        try { await fr(2); r.a1 = (fa[tg.id] || { a: 1 }).a; await fr(20); r.a2 = (fa[tg.id] || { a: 1 }).a; r.others = trees.filter(d => d !== tg && fa[d.id] && fa[d.id].a < .99).length; } finally { R.apos = A0; R.top = T0; }
      } finally { Z.S = S0; Z.ver++; Object.assign(R.cam, cam0); }
      return r; });
    check('no sea crest is drawn on the land or a cliff face (' + c190.crest[0] + ' of ' + c190.crest[1] + ')', c190.crest[0] === 0 && c190.crest[1] > 50);
    check('trees round a pen stay solid when their crowns hide no animal (' + c190.idle + ' faded)', c190.idle === 0);
    check('a tree whose crown hides an animal eases to see-through, others stay solid (' + c190.a1.toFixed(2) + ' → ' + c190.a2.toFixed(2) + ', ' + c190.others + ' others)', c190.a1 > .7 && c190.a1 < 1 && Math.abs(c190.a2 - .7) < .01 && c190.others === 0);
    const c192 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c192 (c188 FTUE #2) */
      try { window.BOT = undefined; Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; Z.ver++; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); s.coins += Z.habCost(sp); Z.buyHabitat(sp, at.x, at.y); } s.coins += 500; Z.ver++; await wait(200);
        const ring = (x, y) => s.habs.some(hb => { const ps = Z.SP[hb.sp], fx = hb.x + ps.w, fy = hb.y + ps.h; return (x === fx && y >= hb.y - 1 && y <= fy) || (y === fy && x >= hb.x - 1 && x <= fx); });
        Z.R.startPlacing({ kind: 'decor', fromGoal: true, decor: 'tree', w: 1, h: 1, zone: 'land', label: 'Tree' }); document.body.classList.add('placing'); const P = Z.R.placing; r.first = [P.x, P.y, ring(P.x, P.y)];
        document.querySelector('#placeOk').click(); await wait(600); const P2 = Z.R.placing; r.second = P2 && P2.x != null ? [P2.x, P2.y, ring(P2.x, P2.y)] : null; document.querySelector('#placeCancel').click(); await wait(100);
      } finally { Z.S = S0; Z.ver++; window.BOT = B0; document.body.classList.remove('placing'); Z.R.placing = null; }
      return r; });
    check('the tree goal\'s first and "Another" previews start outside the pens\' front rings (' + JSON.stringify(c192) + ')', c192.first && !c192.first[2] && c192.second && !c192.second[2]);
    const c194 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, fr = k => new Promise(q => { let i = 0; const f = () => ++i >= k ? q() : requestAnimationFrame(f); requestAnimationFrame(f); }), r = { depth: [] }; /* c194 (c191 QA #2, #3 / Slop #1) */
      try { window.BOT = undefined; Z.closeSheet(); const key = () => Z.S.chunks.join(';'); const nb = await Z.social.neighbours();
        for (const n of nb.filter(z => !z.me).slice(0, 3)) { await Z.social.visit(n.id); await fr(2); r.depth.push(String(Z.R.depthKey).split('|')[0] === key() ? 1 : 0); await Z.social.leave(); await fr(2); r.depth.push(String(Z.R.depthKey).split('|')[0] === key() ? 1 : 0); }
        Z.S = Z.newState(); const s = Z.S; s.lvl = 30; Z.ver++; for (let i = 0; i < 21; i++) s.habs.push({ id: 9000 + i, sp: Z.SPECIES[i].id, x: 0, y: 0, n: 4, rare: 4, stars: 0, last: Z.now() }); s.trash = [];
        document.querySelector('#appealBtn').click(); await new Promise(q => setTimeout(q, 250)); const row = [...document.querySelectorAll('#sheetBody .gpart')].find(e => /families/.test(e.textContent)); r.fam = row ? row.querySelector('b').textContent : 'none'; Z.closeSheet();
      } finally { Z.S = S0; Z.ver++; window.BOT = B0; }
      return r; });
    check('the shallows follow the zoo on screen across 3 visits and Backs (' + c194.depth.join('') + ')', c194.depth.length === 6 && c194.depth.every(x => x === 1));
    check('a full grade row reads ✓, not 21/20 (' + c194.fam + ')', c194.fam === '✓');
    const c195 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, R = Z.R, keep = JSON.stringify(Z.S), r = { vis: [] }; /* c195 (c191 Art #1 / Style #1) */
      const behind = t => R.lawnProp(t.x, t.y) || [[1, 0], [0, 1], [1, 1]].some(([a, b]) => R.lawnTall(t.x + a, t.y + b));
      try { const s = Z.S, t0 = s.trash.slice(), lt = s.lastTrash; let tot = 0, bad = 0, rounds = 0; for (; tot < 150 && rounds < 200; rounds++) { s.trash = []; s.lastTrash = Z.now() - 3600e3; Z.spawnTrash(); R.lawnMap(); for (const t of s.trash) { tot++; if (behind(t)) bad++; } } r.spawn = [bad, tot, rounds]; s.trash = t0; s.lastTrash = lt;
        window.BOT = undefined; const nb = await Z.social.neighbours(); for (const n of nb.filter(z => !z.me)) { await Z.social.visit(n.id); R.lawnMap(); r.vis.push(Z.S.trash.filter(behind).length + '/' + Z.S.trash.length); await Z.social.leave(); }
      } finally { window.BOT = B0; if (Z.S !== S0) Z.S = S0; Z.ver++; }
      return r; });
    check('no litter is placed behind a baked lawn bush, at the same rate (' + c195.spawn[0] + ' of ' + c195.spawn[1] + ' in ' + c195.spawn[2] + ' rounds; visits ' + c195.vis.join(' ') + ')', c195.spawn[0] === 0 && c195.spawn[1] >= 150 && c195.vis.length >= 4 && c195.vis.every(v => v.startsWith('0/')));
    const c199 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, R = Z.R, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c199 (c197 QA #1–#3) */
      try { window.BOT = undefined; Z.closeSheet(); Z.S = Z.newState(); let s = Z.S; s.coins = 1e4; const ps = Z.SP.bunny, at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat('bunny', at.x, at.y); s.goals = ['g1', 'g2', 'g3', 'g4']; Z.ver++; let bad = 0, tot = 0;
        for (let i = 0; i < 400; i++) { s.trash = []; s.lastTrash = Z.now() - 3600e3; Z.spawnTrash(); R.lawnMap(); for (const t of s.trash) { tot++; if (R.lawnProp(t.x, t.y) || [[1, 0], [0, 1], [1, 1]].some(([a, b]) => R.lawnTall(t.x + a, t.y + b))) bad++; } } r.tut = [bad, tot];
        const h = s.habs[0]; h.n = 3; R.pillPop = {}; R.claimFrom = { x: 0, y: 0, sp: 'bunny', t: performance.now() }; Z.emit('baby', { sp: 'bunny', placed: true, hab: h }); r.popAtClaim = !!R.pillPop[h.id]; await wait(1000); r.popAtLand = !!R.pillPop[h.id]; R.claimFrom = null;
        R.pillPop[h.id] = { t0: performance.now() - 5000, plus: 0 }; const fx0 = R.fx.length, pp0 = R.pops.length; await new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q))); r.stalePlus = R.fx.slice(fx0).filter(f => /\+1/.test(f.text || f.t || '')).length + Math.max(0, R.pops.length - pp0); /* c205 (c203 QA #3): since c201 the pop is a spark in R.pops, so count those too */
        const row = async () => { document.querySelector('#appealBtn').click(); await wait(220); const o = {}; for (const e of document.querySelectorAll('#sheetBody .gpart')) o[e.querySelector('span').textContent] = e.querySelector('b').textContent; Z.closeSheet(); return o; };
        Z.S = Z.newState(); s = Z.S; s.lvl = 30; s.rares = Object.keys(Z.RARE).slice(0, Object.keys(Z.RARE).length - 1); for (let i = 0; i < 19; i++) s.habs.push({ id: 9000 + i, sp: Z.SPECIES[i].id, x: 0, y: 0, n: 4, rare: 4, stars: 0, last: Z.now() }); s.trash = []; Z.ver++; const o1 = await row(); s.habs.push({ id: 9100, sp: Z.SPECIES[20].id, x: 0, y: 0, n: 4, rare: 4, stars: 0, last: Z.now() }); s.habs.push({ id: 9101, sp: Z.SPECIES[21].id, x: 0, y: 0, n: 4, rare: 4, stars: 0, last: Z.now() }); Z.ver++; const o2 = await row();
        r.rows = [o1['Rare colours'], o1['All-rare families'], o2['All-rare families']]; r.rareN = Object.keys(Z.RARE).length;
      } finally { Z.S = S0; Z.ver++; window.BOT = B0; }
      return r; });
    check('tutorial litter never lands on or behind a lawn bush (' + c199.tut[0] + ' of ' + c199.tut[1] + ')', c199.tut[0] === 0 && c199.tut[1] >= 300);
    check('a Nursery baby pops its pen pill when it lands, not at the claim, and a stale pop adds no +1 (' + [c199.popAtClaim, c199.popAtLand, c199.stalePlus] + ')', !c199.popAtClaim && c199.popAtLand && c199.stalePlus === 0);
    check('grade rows read ✓ only when really full (' + c199.rows.join(' / ') + ')', c199.rows[0] === (c199.rareN - 1) + '/' + c199.rareN && c199.rows[1] === '19/20' && c199.rows[2] === '✓');
    const c200 = await qp.evaluate(async () => { const B0 = window.BOT, out = []; /* c200 (c197 Style #1) */
      try { window.BOT = undefined; const nb = await Z.social.neighbours(); for (const n of nb.filter(z => !z.me)) { await Z.social.visit(n.id); const d = Z.S.decor, lm = d.filter(q => /^(fountain|statue|rainbow|arch)$/.test(q.t)).length, onP = d.filter(q => /^(tree|bush|palm)$/.test(q.t) && Z.onPath(q.x - 1, q.y) + Z.onPath(q.x + 1, q.y) + Z.onPath(q.x, q.y - 1) + Z.onPath(q.x, q.y + 1) >= 3).length; const ft = d.filter(q => /^(tree|palm)$/.test(q.t) && Z.S.habs.some(h => { const p = Z.SP[h.sp]; return (q.x === h.x + p.w && q.y >= h.y - 1 && q.y <= h.y + p.h) || (q.y === h.y + p.h && q.x >= h.x - 1 && q.x <= h.x + p.w); }) && Z.onPath(q.x - 1, q.y) + Z.onPath(q.x + 1, q.y) + Z.onPath(q.x, q.y - 1) + Z.onPath(q.x, q.y + 1) >= 3).length; out.push({ n: n.name, lvl: n.lvl, lm, onP, ft }); await Z.social.leave(); } /* c212: ft = tall junction props in a pen's front ring */ } finally { window.BOT = B0; }
      return out; });
    check('neighbour zoos have a landmark and green walkway junctions (' + c200.map(v => v.n + ' L' + v.lvl + ' ' + v.lm + '/' + v.onP).join(', ') + ')', c200.length >= 4 && c200.every(v => v.lvl < 5 || (v.lm === 1 && v.onP >= 1)));
    check('no tall junction prop stands in front of a neighbour\'s pen (' + c200.map(v => v.ft).join('/') + ')', c200.every(v => v.ft === 0));
    const c202 = await qp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c202 (c197 Econ #1, FTUE #2) */
      try { window.BOT = undefined; Z.closeSheet(); const s = JSON.parse(JSON.stringify(S0)); Z.S = s; Z.ver++; const so = s.social || (s.social = { helped: {}, gifted: {}, inbox: [], inboxDay: 0 }); so.helped = {}; so.tryDay = 0;
        const fam = s.habs.find(h => (h.n || 0) >= 4 && !Z.SP[h.sp].hybrid && Z.RARE[h.sp]); if (fam) { fam.rare = 1; s.rares = [...new Set([...(s.rares || []), fam.sp])]; s.jobs = (s.jobs || []).filter(j => j.k !== 'rarebreed'); for (const h of s.habs) if (h !== fam && (h.rare || 0) < (h.n || 0)) h.rare = h.n; s.pity = {}; }
        const p0 = { ...(s.pity || {}) }, nb = (await Z.social.neighbours()).filter(z => !z.me), go = async id => { await Z.social.visit(id); r.bar = r.bar || (document.querySelector('#visitCount') || {}).textContent; for (const t of Z.S.trash.slice()) Z.social.tapLitter(t); return (await Z.social.leave()).rareTry; };
        r.pick = [Z.social.rarePick(), Z.social.rarePick()]; r.pure = JSON.stringify(s.pity || {}) === JSON.stringify(p0) && so.tryDay === 0; /* c210: the pick changes nothing */
        r.first = await go(nb[0].id); r.second = await go(nb[1].id); r.pity = fam ? [(p0[fam.sp] || 0), (Z.S.pity || {})[fam.sp] || 0, Z.pityFor(fam.sp)] : null; r.sp = fam && fam.sp;
        Z.S = Z.newState(); const t = Z.S; t.lvl = 3; t.coins = 1e4; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat(sp, at.x, at.y); } const i7 = Z.GOALS.findIndex(g => g.id === 'g7b'); t.goals = Z.GOALS.filter((g, i) => i < i7 && g.id !== 'g8').map(g => g.id); t.coins = 30; Z.ver++; await wait(250);
        const lv = document.querySelector('#goals [data-goal="g7b"]'); r.lvlCard = !!lv; if (lv) { lv.click(); await wait(300); r.sheet = !document.querySelector('#sheet').hidden; const c = document.querySelector('#sheetBody .card.pulse [data-buy-sp]'); r.pulse = c ? c.dataset.buySp : false; /* the cheapest saved-for Build (Goat here) */ Z.closeSheet(); }
      } finally { Z.S = S0; Z.ver++; window.BOT = B0; Z.closeSheet(); }
      return r; });
    check('tapping "Reach level" while saving opens the saved-for card, not only a toast (' + JSON.stringify([c202.lvlCard, c202.sheet, c202.pulse]) + ')', c202.lvlCard && c202.sheet && c202.pulse === 'goat');
    check('a full visit clean gives one rare try a day to the family you are finishing (' + JSON.stringify([c202.sp, c202.first, c202.second, c202.pity]) + ')', c202.sp && c202.first === c202.sp && c202.second === null && c202.pity[1] === c202.pity[0] + 1 && c202.pity[1] <= c202.pity[2] - 1);
    check('the day\'s rare try is shown before the clean and picking it changes nothing (' + JSON.stringify([c202.pick, c202.pure, c202.bar]) + ')', c202.pick[0] === c202.sp && c202.pick[1] === c202.sp && c202.pure && / · ✨$/.test(c202.bar || ''));
    const alb = await qp.evaluate(async () => { const S0 = Z.S, ag = Z.activeGoals; let r = 'none'; /* c182 (c180 FTUE #1) */
      try { Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; s.lvl = 4; s.coins = 1e5; for (const sp of ['bunny', 'duck', 'goat', 'donkey', 'sheep', 'penguin']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); if (at) Z.buyHabitat(sp, at.x, at.y); } s.coins = 5000; Z.ver++;
        Z.activeGoals = () => [Z.GOALS.find(g => g.id === 'g25')]; await new Promise(q => setTimeout(q, 400)); const el = document.querySelector('#goals [data-goal="g25"]'); if (el) { el.click(); await new Promise(q => setTimeout(q, 250)); const c = document.querySelector('#sheetBody .card.pulse [data-buy-sp]'); r = c ? c.dataset.buySp : 'no pulse: ' + ((document.querySelector('#sheetBody h2') || {}).textContent || 'no sheet'); } Z.closeSheet();
      } finally { Z.activeGoals = ag; Z.S = S0; Z.ver++; } return r; });
    check('the Album card leads to the next new animal to buy (' + alb + ')', !/^(none|no )/.test(alb));
    const jt = await qp.evaluate(async () => { const n0 = (Z.toastLog || []).length; Z.emit('goal', { g: { id: 'jx', job: 1, text: 'Breed a Test', r: { coins: 10, gems: 1 } } }); Z.emit('goal', { g: { id: 'gx', text: 'Plant a test', r: { coins: 5 } } }); /* c175: a plain goal too */ await new Promise(q => setTimeout(q, 50)); return (Z.toastLog || []).length - n0; }); /* c170 (c168 Slop #1) */
    check('a finished goal or job card pays with a flight, not a toast (' + jt + ' toasts)', jt === 0); }
  await qp.close(); }

}),
lane(async browser => { const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
{ const rp = await ctx.newPage(); watch(rp); await rp.goto(url); await rp.waitForTimeout(500); await rp.addScriptTag({ path: path.join(root, 'tools/bot.js') }); /* c204 (c197 FTUE #1, Advocate #1) */
  const np = await rp.evaluate(async () => { const wait = ms => new Promise(q => setTimeout(q, ms)), B = window.BOT, r = {}; B.reset(); B.play(B.schedule(1).filter(x => x.at <= 900), 5); Z.closeSheet(); window.BOT = undefined; const s = Z.S; s.trash = []; Z.ver++;
    document.querySelector('#appealBtn').click(); await wait(250); const bt = document.querySelector('#sheetBody [data-groute].act'); r.text = bt ? bt.textContent : 'none'; Z.closeSheet(); const sc = Math.min(...s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)).map(h => Z.upgradeCost(h))); r.coins = Math.round(s.coins); r.round = Math.round(Z.zooIncome(s));
    window.BOT = B; B.reset(); B.play(B.schedule(4), 5); Z.closeSheet(); window.BOT = undefined; const t = Z.S, ns = t.builds.filter(b => b.t === 'nursery'); if (!ns.length) return r; for (const b of ns) { b.job = { a: 'bunny', b: 'bunny', r: 'bunny', start: Z.now(), dur: 30 * 60e3 }; } Z.ver++;
    document.querySelector('#appealBtn').click(); await wait(200); const rb = document.querySelector('#sheetBody [data-groute="rares"]'); if (rb) { rb.click(); await wait(250); r.busySheet = (document.querySelector('#sheetBody h2') || {}).textContent; r.busyToast = [...(Z.toast.q || []).map(x => x.msg), (Z.toast.cur || {}).msg].filter(Boolean).join(';'); } Z.closeSheet();
    ns[0].job = null; Z.ver++; document.querySelector('#appealBtn').click(); await wait(200); const rb2 = document.querySelector('#sheetBody [data-groute="rares"]'); if (rb2) { rb2.click(); await wait(250); r.freeSheet = (document.querySelector('#sheetBody h2') || {}).textContent; } Z.closeSheet(); return r; });
  check('Next point at minute 15 never asks for rare colours and is payable within a collect (' + JSON.stringify(np) + ')', !/rare colour/.test(np.text) && /Next point/.test(np.text));
  check('a grade route into the Nursery opens a free nest, or says when one frees up (' + JSON.stringify([np.busySheet, np.busyToast, np.freeSheet]) + ')', /Zoo grade/.test(np.busySheet || '') && /All nests busy · /.test(np.busyToast || '') && /Nursery/.test(np.freeSheet || ''));
  await rp.close(); }
{ const rq = await ctx.newPage(); watch(rq); await rq.goto(url); await rq.waitForTimeout(500); await rq.addScriptTag({ path: path.join(root, 'tools/bot.js') }); /* c211 (c209 QA #2) */
  const pr = await rq.evaluate(async () => { const wait = ms => new Promise(q => setTimeout(q, ms)), B = window.BOT, r = { pairs: [] }; B.reset(); B.play(B.schedule(10), 5); Z.closeSheet(); window.BOT = undefined; const s = Z.S; s.coins = 1e12; s.trash = []; for (const b of s.builds) if (b.t === 'nursery') b.job = null; Z.ver++;
    for (let k = 0; k < 2; k++) { Z.closeSheet(); document.querySelector('#appealBtn').click(); await wait(250); const rb = document.querySelector('#sheetBody [data-groute="rares"]'); if (!rb) break; rb.click(); await wait(300); const st = document.querySelector('#sheetBody [data-breed]'); if (!st || st.disabled) { r.pairs.push('no start'); continue; } const before = s.builds.filter(b => b.t === 'nursery' && b.job).length; st.click(); await wait(200); const nj = s.builds.filter(b => b.t === 'nursery' && b.job); r.pairs.push(nj.length > before ? nj[nj.length - 1].job.a + '+' + nj[nj.length - 1].job.b : 'none'); }
    Z.closeSheet(); r.found = s.rares || []; return r; });
  check('the Rare colours route picks a missing colour, and never a pair already in a nest (' + JSON.stringify(pr.pairs) + ')', pr.pairs.length === 2 && pr.pairs.every(p => /\+/.test(p) && p.split('+')[0] === p.split('+')[1] && !pr.found.includes(p.split('+')[0])) && pr.pairs[0] !== pr.pairs[1]);
  await rq.close(); }
{ const tctx = await browser.newContext({ viewport: { width: 1000, height: 700 } }), A = await tctx.newPage(), B = await tctx.newPage(); watch(A); watch(B); const u2 = 'file://' + path.join(root, 'index.html'); /* c177 (c176 QA #1): two tabs on one save */
  await A.goto(u2); await A.waitForTimeout(500); await B.goto(u2); await B.waitForTimeout(500);
  await A.evaluate(async () => { const s = Z.S, ps = Z.SP.bunny, at = Z.findSpot(ps.w, ps.h, ps.zone); s.coins += 1000; Z.buyHabitat('bunny', at.x, at.y); Z.save(); await new Promise(q => setTimeout(q, 400)); Z.addAnimal(s.habs.find(q => q.sp === 'bunny').id); Z.save(); }); await A.waitForTimeout(6000);
  const nn = [await A.evaluate(() => Z.S.habs.find(q => q.sp === 'bunny').n), await B.evaluate(() => (Z.S.habs.find(q => q.sp === 'bunny') || {}).n), await A.evaluate(() => JSON.parse(localStorage.getItem(Z.SAVE_KEY)).habs.find(q => q.sp === 'bunny').n)];
  check('two tabs: an Add right after the other tab loads is kept in both tabs and the save (' + nn.join('/') + ')', nn.every(n => n === 2)); await tctx.close(); }

{ const bq = await ctx.newPage(); watch(bq); await bq.goto(url); await bq.waitForTimeout(300); await bq.addScriptTag({ path: path.join(root, 'tools/bot.js') }); /* c216 (c215 Econ #3, Loop #3): the same 14 days by a player who trusts the green Breed button */
  btnRun = await bq.evaluate(d => { BOT.reset(); BOT.button = true; const q = BOT.play(BOT.schedule(d), 5); BOT.button = false; return { lvl: q.lvl, rares: q.rares, album: q.album, round: q.sessions[q.sessions.length - 1].round, dry: q.sessions.filter(x => x.at >= 7 * 86400 && x.at < 14 * 86400 && !x.won).length, taps: BOT.log.taps || 0 }; }, days); await bq.close(); }
{ const cq = await mctx.newPage(); watch(cq); await cq.goto(url); await cq.waitForTimeout(500); await cq.addScriptTag({ path: path.join(root, 'tools/bot.js') }); /* c215 (c209 Advocate #1/#2, FTUE #1, Slop #3) */
  const v = await cq.evaluate(async () => { const wait = ms => new Promise(q => setTimeout(q, ms)), r = {}, $ = q => document.querySelector(q), card = () => (($('#goals .goal') || {}).dataset || {}).goal; BOT.reset(); BOT.play(BOT.schedule(14), 12345); window.BOT = undefined; const s = Z.S, ag = Z.activeGoals, n0 = Z.now() + 3 * 3600e3, p0 = performance.now(); Z.now = () => n0 + performance.now() - p0; Z.ver++; for (let i = 0; i < 6; i++) { await wait(250); Z.closeSheet(); }
    const nests = s.builds.filter(b => b.t === 'nursery'), busy = () => nests.filter(b => b.job).length, cb = $('#collectBtn');
    const so = Z.social.me(), d = Z.zooDay(); so.helped = {}; so.gifted = {}; so.inbox = []; so.inboxDay = d - 1; r.quiet = (await Z.social.inbox()).length; for (const z of (await Z.social.neighbours()).filter(z => !z.me)) so.gifted[z.id] = d - 1; so.inboxDay = d - 1; r.answers = (await Z.social.inbox()).length;
    r.nests = nests.length; r.ready = Z.readyNests().length; cb.click(); await wait(30); r.left = busy(); r.label = cb.textContent.replace(/[\d.]+[kM]?$/, '').trim(); r.pics = cb.querySelectorAll('.minis canvas').length; const c1 = s.coins; cb.click(); r.dbl = busy() === 0 && s.coins === c1; await wait(900); r.inbox = so.inbox.length; const list = Z.nestPlan(), c2 = s.stats.spent || 0; r.bar = [...document.querySelectorAll('#bar button')].filter(b => !b.hidden).every(b => { const q = b.getBoundingClientRect(); return q.left >= 0 && q.right <= innerWidth && (b !== cb || b.scrollWidth <= b.clientWidth + 1); }); cb.click(); r.bred = busy(); r.want = list.length; r.paid = s.stats.spent - c2 /* spent, not the balance: the named pair's job can pay at once */ === list.reduce((t, q) => t + q.cost, 0);
    s.builds = s.builds.filter(b => b.t !== 'nursery' || b === nests[0]); nests[0].job.start -= nests[0].job.dur; for (const h of s.habs) h.last = 0; Z.ver++; cb.dataset.k = ''; await wait(1100); cb.click(); r.one = !!nests[0].job; /* a zoo with one nest still welcomes its baby in the Nursery */
    for (const sp of Object.keys(Z.RARE)) if (!s.rares.includes(sp)) s.rares.push(sp); const h = s.habs.find(q => q.n >= 4 && Z.RARE[q.sp]); if (h) { h.rare = 1; s.pity = {}; } so.tryDay = 0; so.seenDay = 0; await wait(1200); Z.closeSheet(); r.try0 = $('#menuBtn').classList.contains('has-try'); $('#menuBtn').click(); await wait(200); const nb = $('#sheetBody [data-social]'); if (nb) nb.click(); await wait(300); Z.closeSheet(); await wait(1100); r.try1 = $('#menuBtn').classList.contains('has-try');
    document.querySelectorAll('.toast').forEach(t => t.remove()); const tw = () => [...document.querySelectorAll('.toast')].map(t => t.textContent).join('|'); const seen = async first => { const nm = Z.RARE[h.sp].name; Z.emit('baby', { sp: h.sp, placed: true, rare: true, first, hab: h }); for (let i = 0; i < 30; i++) { await wait(100); if (tw().includes(nm)) return true; if (!first && i > 8) return false; } return false; }; r.repeat = await seen(false); r.first = await seen(true);
    Z.closeSheet(); Z.S = Z.newState(); const t = Z.S; t.lvl = 12; t.coins = 1e6; { const ps = Z.SP.bunny, at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat('bunny', at.x, at.y); } const open = Z.SPECIES.filter(q => !q.hybrid && q.lvl <= 12 && q.id !== 'bunny').sort((x, y) => Z.habCost(y.id) - Z.habCost(x.id)), A = open[0], B = open[open.length - 1], mk = (id, text) => ({ id, text, r: { coins: 1 }, ok: () => false }), word = q => 'Build a ' + q.name + (q.zone === 'ocean' ? ' tank' : ' habitat'), gl = [mk('tA', word(A)), mk('tB', word(B)), mk('tC', 'Collect coins 10')]; t.habs[0].last = Z.now(); t.coins = Z.habCost(B.id) - 1; Z.activeGoals = () => gl.slice(0, 2); Z.ver++; await wait(1200); r.soon = card();
    Z.activeGoals = () => gl; t.habs[0].last = 0; Z.ver++; await wait(1200); r.open = card(); t.habs[0].last = Z.now() + 6e5; t.coins = 0; Z.ver++; await wait(1200); r.stay = card(); Z.activeGoals = ag; Z.closeSheet(); return r; });
  check('phone: Collect all also welcomes every ready baby, then "Breed" shows its animals and refills the nests for their price; a double tap spends nothing (' + JSON.stringify([v.nests, v.ready, v.left, v.label, v.dbl, v.bred, v.want, v.paid, v.bar, v.one]) + ')', v.nests >= 3 && v.ready >= 2 && v.left === v.nests - v.ready && v.label === 'Breed' && v.pics === v.want && v.dbl && v.want >= 2 && v.bred === v.want + v.left && v.paid && v.bar && v.one);
  check('neighbours only answer your own help, Collect all brings it in, and the Menu ✨ rests once Neighbours was opened (' + JSON.stringify([v.quiet, v.answers, v.inbox, v.try0, v.try1]) + ')', v.quiet === 0 && v.answers >= 1 && v.inbox === 0 && v.try0 && !v.try1);
  check('only a first rare colour gets a toast (' + JSON.stringify([v.repeat, v.first]) + ')', !v.repeat && v.first);
  check('phone: with every goal blocked the card shows the one that opens soonest, then stays put (' + JSON.stringify([v.soon, v.open, v.stay]) + ')', v.soon === 'tB' && v.open === 'tC' && v.stay === 'tC'); await cq.close(); }
}),
lane(async browser => { const ctx1 = await browser.newContext({ viewport: { width: 1000, height: 700 } });
// ---------- 2. mobile layout ----------
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const mp = await mctx.newPage(); watch(mp);
await mp.goto(url); await mp.waitForTimeout(600);
await mp.screenshot({ path: path.join(shots, '04-mobile.png') });
await mp.click('#shopBtn', { force: true }); await mp.waitForTimeout(250);
await mp.screenshot({ path: path.join(shots, '05-mobile-shop.png') });
await mp.click('.x'); await mp.waitForTimeout(500);
await mp.evaluate(() => { const r = Z.buyHabitat('bunny', 8, 8); Z.S.habs[0].last = Z.now(); });
const mh = await mp.evaluate(() => { const h = Z.S.habs[0], p = Z.R.toScreen((h.x + 1) * 64, (h.y + 1) * 64); return p; });
await mp.touchscreen.tap(mh.x, mh.y); await mp.waitForTimeout(600);
check('mobile: touch-tap habitat keeps its panel open', await mp.isVisible('#sheet') && /Bunny/.test(await mp.textContent('#sheetBody')) && !(await mp.isVisible('[data-buy-sp]')));
await mp.screenshot({ path: path.join(shots, '05b-mobile-panel.png') });
check('mobile: no horizontal overflow', await mp.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
{ const nd = await mp.evaluate(async () => { const c0 = Z.S.coins; Z.closeSheet(); Z.S.coins = 1; Z.ver++; document.querySelector('#shopBtn').click(); await new Promise(q => setTimeout(q, 300)); const bs = [...document.querySelectorAll('#sheetBody button')], b = bs.find(x => /^Need/.test(x.textContent)), t = b ? b.textContent : 'none', fit = b ? b.scrollWidth <= b.clientWidth + 1 : false; Z.closeSheet(); Z.S.coins = c0; Z.ver++; return { t, fit }; }); /* c208 (c203 FTUE #1) */
  check('mobile: a shop card you cannot pay says how long the wait is, and fits (' + JSON.stringify(nd) + ')', /^Need .+ · ~(\d+m|1h\+)$/.test(nd.t) && nd.fit); }
{ if (!(await mp.evaluate(() => !!(window.BOT || window.BOT0)))) await mp.addScriptTag({ path: path.join(root, 'tools/bot.js') }); const qa = await mp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, BB = window.BOT0 || window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), fr = () => new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q))), R = Z.R, cam0 = { ...R.cam }, r = {}; /* c205 (c203 QA #1–#3) */
    try { window.BOT = BB; BB.reset(); BB.play(BB.schedule(20), 5); Z.closeSheet(); window.BOT = undefined; const s = Z.S; const fj = (s.jobs || []).find(j => j.k === 'rarebreed' && j.sp && (s.rares || []).includes(j.sp)); r.fam = fj ? fj.sp : null; r.famText = fj ? (Z.activeGoals().find(g => g.id === fj.id) || {}).text || Z.jobText && Z.jobText(fj) : null; r.famK = fj ? Math.max(1, Z.pityFor(fj.sp) - ((s.pity || {})[fj.sp] || 0)) : null;
      const ns = s.builds.filter(b => b.t === 'nursery'); for (const b of ns) b.job = null; s.coins = 0; Z.ver++; await wait(400); r.free = [...document.querySelectorAll('#goals [data-goal]')].filter(e => e.offsetParent).map(e => e.dataset.goal)[0]; /* step 1: a free nest (the old rule put the family job on the card here) */
      for (const b of ns) b.job = { a: fj ? fj.sp : 'bunny', b: fj ? fj.sp : 'bunny', r: fj ? fj.sp : 'bunny', start: Z.now(), dur: 3600e3 }; s.coins = 5e9; Z.ver++; await wait(400); /* step 2: every nest busy, a star payable: the card must leave the family job */
      const top = [...document.querySelectorAll('#goals [data-goal]')].filter(e => e.offsetParent).map(e => e.dataset.goal)[0], tj = (s.jobs || []).find(j => j.id === top); r.top = top; r.topKind = tj ? tj.k + (tj.sp && (s.rares || []).includes(tj.sp) ? ':fam' : '') : 'goal';
      s.land = { key: Z.nextChunk(), start: Z.now(), dur: 9e5, end: Z.now() + 9e5 }; Z.ver++; const [cx, cy] = s.land.key.split(',').map(Number), q = R.iso((cx + .5) * 320, (cy + .5) * 320); R.cam.z = 1; R.cam.x = q.x - innerWidth / 2; R.cam.y = q.y + 900; await fr(); await fr(); const g = R.signAt, gr = document.getElementById('goals').getBoundingClientRect();
      if (g && g.chip) { const X = (g.x - R.cam.x) * R.cam.z, Y = (g.y - R.cam.y) * R.cam.z; r.chipOver = X + 38 > gr.left && X - 38 < gr.right && Y > gr.top && Y - 24 < gr.bottom; } else r.chipOver = 'no chip'; Object.assign(R.cam, cam0);
      R.pillFloat('appealBtn', '✨ +1 try · ' + Object.values(Z.SP).map(p => p.name).sort((a, b) => b.length - a.length)[0], 0); /* the longest name */ await wait(120); const pf = [...document.querySelectorAll('.pillfloat')].pop(); r.chipRight = pf ? Math.round(pf.getBoundingClientRect().right) : null; r.w = innerWidth;
    } finally { Z.S = S0; Z.ver++; window.BOT = B0; Object.assign(R.cam, cam0); } return r; });
  check('the family Breed card says when its rare is sure (' + JSON.stringify([qa.famText, qa.famK]) + ')', !qa.famText || (qa.famK <= 1 ? / · next baby$/ : new RegExp(' · sure in ' + qa.famK + '$')).test(qa.famText));
  check('mobile, late: a family breed that cannot finish now never holds the card over a payable job (' + JSON.stringify([qa.fam, qa.free, qa.top, qa.topKind]) + ')', qa.fam && qa.topKind !== 'rarebreed:fam');
  check('mobile: a top-pinned building chip clears the goal cards and the +1 try chip stays on screen (' + JSON.stringify([qa.chipOver, qa.chipRight, qa.w]) + ')', qa.chipOver === false && qa.chipRight != null && qa.chipRight <= qa.w); }
{ await mp.evaluate(() => Z.closeSheet()); const gq = await mp.evaluate(async () => { const R = Z.R, h = Z.S.habs.find(q => Z.SP[q.sp].zone !== 'ocean'); if (!h || !R.visitors.length) return null; const ps = Z.SP[h.sp]; let t = null; for (let j = h.y + ps.h - 1; j >= h.y && !t; j--) if (!Z.objectAt(h.x + ps.w, j) && Z.unlocked(h.x + ps.w, j)) t = [h.x + ps.w, j]; if (!t) return null; const v = R.visitors[0]; for (const u of R.visitors) { u.wait = 30; u.tx = null; } v.x = (t[0] + .3) * 64; v.y = (t[1] + .55) * 64; v.gone = 0; v.out = true; window.__gv = v; const q = R.iso((h.x + ps.w / 2) * 64, (h.y + ps.h / 2) * 64); R.cam.z = 1.3; R.cam.x = q.x - innerWidth / 2 / 1.3; R.cam.y = q.y - innerHeight / 2 / 1.3; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const s = R.toScreen(v.x, v.y); return { x: s.x, y: s.y - 22 * R.cam.z }; }); /* a guest on the walkway at the pen's right-front side, drawn over its fence */ /* c205 (c203 QA #3) */
  let gr = { none: 1 }; if (gq) { await mp.touchscreen.tap(gq.x, gq.y); await mp.waitForTimeout(150); gr = await mp.evaluate(() => ({ hop: !!(window.__gv && window.__gv.hop), sheet: !document.querySelector('#sheet').hidden })); await mp.evaluate(() => Z.closeSheet()); }
  check('mobile: a guest standing in front of a pen takes the tap (hops, opens nothing) (' + JSON.stringify(gr) + ')', gr.hop === true && gr.sheet === false); }
{ await mp.addScriptTag({ path: path.join(root, 'tools/bot.js') }); const jc = await mp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c203 (c197 Loop #1, FTUE #3) */
    try { BOT.reset(); BOT.play(BOT.schedule(12), 5); Z.closeSheet(); window.BOT = undefined; const s = Z.S, vis = () => [...document.querySelectorAll('#goals [data-goal]')].filter(e => e.offsetParent).map(e => e.dataset.goal); s.coins = 0; Z.ver++; await wait(350); r.before = vis()[0];
      for (const b of s.builds) if (b.t === 'nursery') b.job = null; s.coins = 5e8; Z.ver++; await wait(350); const top = vis()[0]; r.after = top; r.isJob = !!Z.activeGoals().find(g => g.id === top && g.job); r.lvl = s.lvl;
      Z.S = Z.newState(); const t = Z.S; t.lvl = 3; t.coins = 1e4; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat(sp, at.x, at.y); } const i13 = Z.GOALS.findIndex(g => g.id === 'g13'); t.goals = Z.GOALS.filter((g, i) => i < i13).map(g => g.id); Z.ver++; await wait(200);
      Z.R.startPlacing({ kind: 'decor', fromGoal: true, decor: 'tree', w: 1, h: 1, zone: 'land', label: 'Tree' }); document.body.classList.add('placing'); document.querySelector('#placeOk').click(); await wait(500); r.another = document.querySelector('#placeOk').textContent; document.querySelector('#placeCancel').click(); await wait(100);
    } finally { Z.S = S0; Z.ver++; window.BOT = B0; document.body.classList.remove('placing'); Z.R.placing = null; } return r; });
  check('mobile, late: a job that can finish now takes the one card from a multi-day goal (' + JSON.stringify(jc) + ')', jc.lvl >= 18 && jc.isJob && jc.after !== jc.before);
  check('the appeal route\'s tree offers "Another" while the appeal goal is open (' + jc.another + ')', /^Another/.test(jc.another)); }
{ await mp.evaluate(() => Z.closeSheet()); await mp.waitForTimeout(300); const gq = await mp.evaluate(async () => { const R = Z.R; for (const v of R.visitors) { v.wait = 30; v.tx = null; } let v = R.visitors.find(v => { const s = R.toScreen(v.x, v.y); return !v.gone && s.x > 60 && s.x < innerWidth - 60 && s.y > 280 && s.y < innerHeight - 220 && !Z.objectAt(Math.floor(v.x / 64), Math.floor(v.y / 64)); }); if (!v && R.visitors.length) { const w = R.toWorld(innerWidth / 2, innerHeight / 2); for (let r = 0; r < 6 && !v; r++) for (let a = -r; a <= r && !v; a++) for (let b = -r; b <= r && !v; b++) { const x = Math.floor(w.x / 64) + a, y = Math.floor(w.y / 64) + b; if (Z.unlocked(x, y) && !Z.objectAt(x, y) && !Z.objectAt(x + 1, y) && !Z.objectAt(x, y + 1) && !Z.objectAt(x + 1, y + 1)) { v = R.visitors[0]; v.x = (x + .5) * 64; v.y = (y + .6) * 64; v.gone = 0; } } await new Promise(q => requestAnimationFrame(() => requestAnimationFrame(q))); } /* c209: place one when none is in view (guests are random; the test was flaky) */ if (!v) return null; window.__gv = v; const s = R.toScreen(v.x, v.y); return { x: s.x, y: s.y - 25 * R.cam.z }; }); /* c201 (c197 Art #3) */
  let gr = { none: 1 }; if (gq) { await mp.touchscreen.tap(gq.x, gq.y); await mp.waitForTimeout(150); gr = await mp.evaluate(() => ({ hop: !!(window.__gv && window.__gv.hop), sheet: !document.querySelector('#sheet').hidden })); await mp.evaluate(() => Z.closeSheet()); }
  check('mobile: a tapped guest hops (and opens nothing) (' + JSON.stringify(gr) + ')', gr.hop === true && gr.sheet === false); }
{ const tc = await mp.evaluate(async () => { const B0 = window.BOT, S0 = Z.S, out = {}; /* c198 (c191 Slop #3, Art #3) */
    try { window.BOT = undefined; for (const id of ['#menuBtn', '#shopBtn']) { Z.closeSheet(); document.querySelector(id).click(); await new Promise(q => setTimeout(q, 350)); Z.toast('New plot ready', 'good'); await new Promise(q => setTimeout(q, 320)); const t = [...document.querySelectorAll('#toasts .toast')].pop(), pr = document.querySelector('#sheet .panel').getBoundingClientRect(); out[id] = t ? Math.round(pr.top - t.getBoundingClientRect().bottom) : 'no toast'; } Z.closeSheet();
      const R = Z.R, cam0 = { ...R.cam }; Z.S = JSON.parse(JSON.stringify(S0)); const s = Z.S; s.land = { key: Z.nextChunk(), end: Z.now() + 9e5, dur: 9e5 }; Z.ver++; const [cx, cy] = s.land.key.split(',').map(Number), q = R.iso((cx + .5) * 320, (cy + .5) * 320); R.cam.z = 1; R.cam.x = q.x - innerWidth / 2 + 700; R.cam.y = q.y - innerHeight / 2; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const g = R.signAt; out.chip = g && g.chip ? Math.round((g.x - R.cam.x) * R.cam.z) : 'none'; Object.assign(R.cam, cam0);
    } finally { Z.S = S0; Z.ver++; window.BOT = B0; } return out; });
  check('mobile: a toast never covers an open Menu or Shop sheet, and a pinned building chip sits flush on the screen edge (' + JSON.stringify(tc) + ')', tc['#menuBtn'] >= 0 && tc['#shopBtn'] >= 0 && tc.chip === 50); }
{ const fg = await mp.evaluate(async () => { const S0 = Z.S, B0 = window.BOT, wait = ms => new Promise(q => setTimeout(q, ms)), r = {}; /* c197 (c191 FTUE #1, Art #2) */
    try { window.BOT = undefined; Z.closeSheet(); Z.S = Z.newState(); const s = Z.S; s.lvl = 3; s.coins = 1e5; for (const sp of ['bunny', 'duck']) { const ps = Z.SP[sp], at = Z.findSpot(ps.w, ps.h, ps.zone); Z.buyHabitat(sp, at.x, at.y); }
      const iA = Z.GOALS.findIndex(g => g.id === 'g13'); s.goals = Z.GOALS.filter((g, i) => i < iA && g.id !== 'g8').map(g => g.id); s.coins = 20; Z.ver++; await wait(450);
      const vis = () => [...document.querySelectorAll('#goals [data-goal]')].filter(e => e.offsetParent).map(e => e.dataset.goal).join(','); r.before = vis(); s.coins = 1e5; Z.ver++; await wait(450); r.after = vis();
      const ap = document.querySelector('#goals [data-goal="g13"]') || (() => { s.goals.push('g8'); Z.ver++; return null; })(); if (!ap) { await wait(450); } const ap2 = document.querySelector('#goals [data-goal="g13"]'); if (ap2) { ap2.click(); await wait(300); r.pulse = document.querySelectorAll('#sheetBody .card.pulse').length; Z.closeSheet(); }
      const h = s.habs[0]; h.n = 3; Z.ver++; const fx0 = Z.R.fx.length; Z.emit('baby', { sp: h.sp, placed: true, hab: h }); r.pop = !!(Z.R.pillPop && Z.R.pillPop[h.id]); r.bigFloat = Z.R.fx.slice(fx0).filter(f => /×/.test(f.text || f.t || '')).length;
    } finally { Z.S = S0; Z.ver++; window.BOT = B0; } return r; });
  check('mobile: an affordable Build beats a sticky "Reach 30 appeal" card; the appeal goal opens with one card pulsing (' + JSON.stringify(fg) + ')', fg.before === 'g13' && fg.after === 'g8' && fg.pulse === 1);
  check('a baby that joins its pen pops the pen pill, with no big ×N float (' + fg.pop + ', ' + fg.bigFloat + ')', fg.pop && fg.bigFloat === 0); }
{ const vz = await mp.evaluate(async () => { const B0 = window.BOT; window.BOT = undefined; Z.closeSheet(); const nb = await Z.social.neighbours(), res = []; /* c193 (c188 FTUE #3) */
    try { for (const n of nb.filter(z => !z.me)) { await Z.social.visit(n.id); await new Promise(r => setTimeout(r, 150)); const R = Z.R, T = 64, on = q => q.x >= 0 && q.x <= innerWidth && q.y >= 110 && q.y <= innerHeight - 120, onR = q => q.x >= 30 && q.x <= innerWidth - 30 && q.y >= 110 && q.y <= innerHeight - 120; /* c199: the ring too (a piece sat 11 px from the edge) */
      const lit = Z.S.trash.filter(t => onR(R.toScreen((t.x + .5) * T, (t.y + .5) * T))).length, pens = Z.S.habs.filter(h => { const ps = Z.SP[h.sp]; return [[h.x, h.y], [h.x + ps.w, h.y], [h.x, h.y + ps.h], [h.x + ps.w, h.y + ps.h]].every(([x, y]) => on(R.toScreen(x * T, y * T))); }).length;
      res.push({ n: n.name, z: +R.cam.z.toFixed(2), lit, all: Z.S.trash.length, pens }); await Z.social.leave(); } } finally { window.BOT = B0; } return res; });
  check('mobile: every visit opens at zoom ≤ .7 with all litter and 2+ whole pens in view (' + vz.map(v => v.n + ' ' + v.z + ' ' + v.lit + '/' + v.all + ' ' + v.pens).join(', ') + ')', vz.length >= 4 && vz.every(v => v.z <= .7 && v.lit === v.all && v.pens >= 2)); }
// c149 (council FTUE #1): while a plot is being built, the phone's one card moves on to a goal the player can do
{ const nq = await mctx.newPage(); watch(nq); await nq.goto(url); await nq.waitForTimeout(500); /* c216 (c215 QA #1–#3, Advocate #1/#2): hand-built zoo, literal answers */
  const v = await nq.evaluate(async () => { const wait = ms => new Promise(q => setTimeout(q, ms)), r = {}, $ = q => document.querySelector(q), cb = $('#collectBtn'), rnd = Z.rand;
    const zoo = (pens, nests, o = {}) => { Z.closeSheet(); document.querySelectorAll('.toast,.pillfloat').forEach(t => t.remove()); Z.R.hops = []; Z.R.pillPop = {}; Z.S = Z.newState(); const s = Z.S; s.lvl = 30; s.goals = Z.GOALS.map(g => g.id); s.jobs = []; s.trash = []; s.grade = 12; s.gradePts = 100; s.chunks = Z.LAND_ORDER.slice(0, 20); s.coins = 1e9;
      for (const [sp, n, rare] of pens) { const p = Z.SP[sp], at = Z.findSpot(p.w, p.h, p.zone); s.habs.push({ id: s.nextId++, sp, x: at.x, y: at.y, n, rare: rare || 0, stars: 0, paid: 1, last: Z.now() }); s.album.push(sp); Z.ver++; }
      for (const nn of nests) { const at = Z.findSpot(2, 2, 'land'); s.builds.push({ id: s.nextId++, t: 'nursery', x: at.x, y: at.y, paid: 1, job: nn.job ? { a: nn.job[0], b: nn.job[1], r: Z.breedResult(nn.job[0], nn.job[1]), start: nn.ready ? 0 : Z.now(), dur: 9e6 } : null, last: nn.last ? { a: nn.last[0], b: nn.last[1] } : undefined }); Z.ver++; }
      s.rares = Object.keys(Z.RARE).filter(k => !(o.miss || []).includes(k)); s.pity = o.pity || {}; s.inv = o.inv || {}; if (o.job) s.jobs = [{ id: 'jx', k: 'rarebreed', sp: o.job, n: 1, base: 0, coins: 1 }]; Z.ver++; return s; };
    const plan = (pens, last, o) => { zoo(pens, [{ last }, { job: ['bunny', 'bunny'] }], o); return Z.nestPlan().map(q => q.r).join(); }, B = ['bunny', 4, 4], ZD = [B, ['zebra', 4, 4], ['donkey', 4, 4]];
    r.plan = { cross3: plan([...ZD, ['zonkey', 3, 3]], ['zebra', 'donkey']), cross4: plan([...ZD, ['zonkey', 4, 4], ['lion', 2, 0]], ['zebra', 'donkey']), crossStored: plan([...ZD, ['zonkey', 3, 3], ['lion', 2, 0]], ['zebra', 'donkey'], { inv: { zonkey: 1 } }), job: plan([B, ['lion', 2, 0], ['elephant', 4, 1]], ['lion', 'lion'], { job: 'elephant' }), lastRoom: plan([B, ['goat', 3, 0], ['lion', 2, 0]], ['goat', 'goat']), lastDone: plan([B, ['goat', 4, 1], ['lion', 4, 0], ['fox', 4, 0]], ['goat', 'goat'], { miss: ['fox'] }), family: plan([B, ['goat', 4, 4], ['lion', 4, 1], ['fox', 4, 1]], ['goat', 'goat'], { pity: { fox: 1 } }), none: plan([B, ['goat', 4, 4]], ['goat', 'goat']) };
    { zoo([B, ['goat', 3, 0], ['lion', 2, 0]], [{ last: ['goat', 'goat'] }, { last: ['goat', 'goat'] }]); r.plan.twins = Z.nestPlan().map(q => q.r).join(); Z.S.coins = Z.breedCost('goat'); r.plan.poor = Z.nestPlan().map(q => q.r).join(); }
    const rdy = (...sp) => sp.map(k => ({ job: [k, k], ready: 1 })), toasts = async ms => { const seen = new Set(); for (let t = 0; t < ms; t += 80) { document.querySelectorAll('.toast,.pillfloat').forEach(e => seen.add(e.textContent)); await wait(80); } return [...seen]; }, four = ['goat', 'lion', 'fox', 'zebra'];
    { zoo([B, ...four.map(k => [k, 4, 0])], rdy(...four), { miss: four, pity: Object.fromEntries(four.map(k => [k, 30])) }); await wait(700); cb.click(); await wait(1500); const t = $('#sheet').hidden ? '' : $('#sheetBody').textContent; r.reveal = four.filter(k => t.includes(Z.RARE[k].name)).length; }
    Z.rand = () => .99; { zoo([B, ...four.map(k => [k, 4, 1])], rdy(...four)); await wait(700); cb.click(); r.sold = (await toasts(1500)).filter(t => /bab/i.test(t)); }
    { zoo([B, ['zebra', 4, 1], ['donkey', 4, 1]], [{ job: ['zebra', 'donkey'], ready: 1 }, { job: ['zebra', 'zebra'], ready: 1 }]); await wait(700); cb.click(); r.stored = (await toasts(1200)).filter(t => /bab|Shop/i.test(t)); }
    { const s = zoo([B, ['lion', 3, 1]], [{ job: ['lion', 'lion'], ready: 1 }, {}], { pity: { lion: 30 } }), h = s.habs[1]; await wait(700); cb.click(); await wait(150); r.pop0 = !!Z.R.pillPop[h.id]; for (let i = 0; i < 40 && !Z.R.pillPop[h.id]; i++) await wait(50); r.pop1 = !!Z.R.pillPop[h.id]; r.rare = h.rare; }
    { const s = zoo([B, ['goat', 3, 0], ['lion', 3, 0]], rdy('goat', 'lion')); s.habs[0].last = 0; const so = Z.social.me(), d = Z.zooDay(), nb = (await Z.social.neighbours()).filter(z => !z.me); so.gifted = {}; so.helped = {}; so.inbox = []; for (const z of nb) so.gifted[z.id] = d - 2; so.inboxDay = d - 2; r.alt = (await Z.social.inbox()).length; so.gifted = {}; await wait(700); cb.click(); s.habs[0].last = 0; await wait(900); r.first = cb.dataset.k.startsWith('breed'); r.chips = (await toasts(3200)).filter(t => /^[A-Z][a-z]+.* \+/.test(t)); r.names = nb.map(z => z.name); }
    Z.rand = rnd; Z.closeSheet(); return r; });
  const want = { cross3: 'zonkey', cross4: 'lion', crossStored: 'lion', job: 'elephant', lastRoom: 'goat', lastDone: 'fox', family: 'fox', none: '', twins: 'goat,lion', poor: 'goat' };
  check('the nest plan picks the named pair, room, a missing rare, then an open family; never twins, a crossbreed only with room (' + JSON.stringify(v.plan) + ')', JSON.stringify(v.plan) === JSON.stringify(want));
  check('Collect all shows every new rare, names a stored baby, and says nothing about sold ones (' + JSON.stringify([v.reveal, v.sold, v.stored]) + ')', v.reveal === 4 && v.sold.length === 0 && v.stored.join() === 'Baby Zonkey is in the Shop');
  check('a repeat rare pops its pen when it lands, not at the claim (' + JSON.stringify([v.pop0, v.pop1, v.rare]) + ')', !v.pop0 && v.pop1 && v.rare === 2);
  check('Breed keeps the button for 10 s; neighbours answer a gift sent two days ago, and several thanks share one chip (' + JSON.stringify([v.first, v.alt, v.chips]) + ')', v.first && v.alt >= 2 && v.chips.length === 1 && /^Neighbours \+/.test(v.chips[0])); await nq.close(); }
{ const aq = await ctx1.newPage(); watch(aq); await aq.goto(url); await aq.waitForTimeout(400); /* c217: the new animals */
  const v = await aq.evaluate(async () => { const r = { top: [], cut: [], plain: [], card: [] }, W = 460, cv = document.createElement('canvas'); cv.width = W; cv.height = 400; const c = cv.getContext('2d', { willReadFrequently: true }), u = 100;
    for (const s of Z.SPECIES) { const t = Z.art.topU(s.art, true); if (Math.abs(t - Z.art.topU(s.art)) > .06) r.top.push(s.id + ' ' + t.toFixed(2)); for (const [n, art] of [['', s.art], ['rare ', Z.rareArt(s.id)]]) { c.clearRect(0, 0, W, 400); Z.art.animal(c, art, u * 2.3, u * 3.5, u / art.s, 3, 1, false); const d = c.getImageData(0, 0, W, 400).data; let edge = 0; const cols = new Set(); for (let y = 0; y < 400; y++) for (const x of [0, W - 1]) if (d[(y * W + x) * 4 + 3]) edge++; for (let i = 0; i < d.length; i += 4 * 7) if (d[i + 3] === 255) cols.add((d[i] >> 5) + ',' + (d[i + 1] >> 5) + ',' + (d[i + 2] >> 5)); if (edge) r.cut.push(n + s.id); if (cols.size < 8) r.plain.push(n + s.id); } }
    for (const [k, id] of [['sp', 'giraffe'], ['rare', 'whale'], ['decor', 'palm'], ['decor', 'lamp']]) { const q = document.createElement('canvas'); q.style.cssText = 'width:96px;height:80px'; document.body.append(q); Z.art.preview(q, k, id); const g = q.getContext('2d').getImageData(0, 0, q.width, q.height).data; let hit = 0, any = 0; for (let i = 0; i < q.width * q.height; i++) if (g[i * 4 + 3] > 8) { any++; const x = i % q.width, y = i / q.width | 0; if (!x || !y || x === q.width - 1 || y === q.height - 1) hit++; } if (hit || !any) r.card.push(id); q.remove(); }
    { const q = document.createElement('canvas'); q.width = q.height = 400; const g = q.getContext('2d', { willReadFrequently: true }), look = () => { const d = g.getImageData(0, 0, 400, 400).data, cols = new Set(); let n = 0, edge = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; if (i % 28 === 0) cols.add((d[i] >> 5) + ',' + (d[i + 1] >> 5) + ',' + (d[i + 2] >> 5)); const x = (i / 4) % 400, y = (i / 1600) | 0; if (!x || !y || x === 399 || y === 399) edge++; } g.clearRect(0, 0, 400, 400); return n > 500 && !edge ? cols.size : 0; }; /* c218: plants, pen props and guests */
      r.plant = []; for (const [id, n] of [['tree', 3], ['bush', 9], ['flowers', 3], ['palm', 1], ['mangrove', 4], ['palmgrove', 4], ['turtlenest', 4], ['bench', 1], ['lamp', 1], ['bin', 1], ['sweeper', 1]]) for (let v = 0; v < n; v++) { Z.art.decor(g, id, 110, 200, 170, 0, v); const k = look(); if (k < 7) r.plant.push(id + v + ':' + k); } for (const k of ['hay', 'frame', 'floe', 'lilies', 'rock', 'boulder', 'iceberg', 'bush2', 'bamboo', 'acacia', 'log', 'reeds']) { Z.art.prop(g, k, 200, 330, 150, 0); const n = look(); if (n < 5) r.plant.push(k + ':' + n); }
      const v = { seed: 3, skin: '#e0ac85', hair: '#2c1e14', shirt: '#e74c3c', pants: '#34495e', wait: 0, x: 0, y: 0 }, face = (tx, ty, w) => { v.tx = tx; v.ty = ty; v.wait = w || 0; Z.art.sprBudget = 9; Z.art.baked = 0; Z.art.bakeMs = 0; Z.art.visitorCached(g, v, 200, 300, 64, 0, 1); return (v.back ? 'back' : 'front') + (v.fx === -1 ? '-left' : '-right'); }; r.guest = [face(50, 0), face(0, 50), face(-50, 0), face(0, -50), face(0, -50, 1)].join();
      { const shot = (fx, back) => { g.clearRect(0, 0, 400, 400); v.wait = 0; v.fx = fx; v.back = back; const k = fx < 0 ? -50 : 50; v.tx = back ? -k * .1 + (fx < 0 ? -50 : 0) : (fx > 0 ? 50 : 0); v.ty = back ? (fx > 0 ? -50 : 0) : (fx > 0 ? 0 : 50); Z.art.sprBudget = 9; Z.art.baked = 0; Z.art.bakeMs = 0; Z.art.firstMs = 0; Z.art.visitorCached(g, v, 200, 300, 64, 0, 1); return g.getImageData(0, 0, 400, 400).data; }, off = (a, b, mir) => { let n = 0, d = 0; for (let y = 0; y < 400; y++) for (let x = 1; x < 400; x++) { const i = (y * 400 + x) * 4, j = (y * 400 + (mir ? 399 - x : x)) * 4; if (a[i + 3] < 200 && b[j + 3] < 200) continue; n++; if (Math.abs(a[i] - b[j]) + Math.abs(a[i + 1] - b[j + 1]) + Math.abs(a[i + 2] - b[j + 2]) > 90) d++; } return Math.round(d / n * 100); }; const right = shot(1, false), left = shot(-1, false), bk = shot(1, true); r.gpix = [off(right, left, 1), off(right, bk, 0)]; } /* c219 (c218 QA #2): the left-facing guest is the mirror of the right one, and the back is another picture */ }
    { const px = art => { const q = document.createElement('canvas'); q.width = 460; q.height = 400; const g = q.getContext('2d'); Z.art.animal(g, art, 230, 350, 100 / art.s, 3, 1, false); return g.getImageData(0, 0, 460, 400).data; }, diff = (a, b) => { let n = 0, d = 0; for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 200 && b[i + 3] < 200) continue; n++; if (a[i + 3] < 200 || b[i + 3] < 200 || Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]) > 40) d++; } return Math.round(d / n * 100); }; r.same = []; for (const s of Z.SPECIES) { const k = diff(px(s.art), px(Z.rareArt(s.id))); if (k < 14) r.same.push('rare ' + s.id + ' ' + k); } for (const h of Z.HYBRIDS) for (const q of [h.a, h.b]) { const k = diff(px(Z.SP[h.r].art), px(Z.SP[q].art)); if (k < 25) r.same.push(h.r + '=' + q + ' ' + k); } } /* c219 (c218 Advocate #1): a prize you can see */
    { const s = Z.S; s.coins = 1e6; const D0 = Z.art.decor, C0 = Z.art.decorCached; r.ghost = []; for (let k = 0; k < 3; k++) { const at = Z.findSpot(1, 1, 'land'); let gv = null, pv = null; Z.art.decor = function (...a) { if (a[1] === 'tree' && a.length > 6 && Z.R.placing) gv = a[6]; return D0.apply(this, a); }; Z.R.placing = { kind: 'decor', decor: 'tree', x: at.x, y: at.y, w: 1, h: 1, zone: 'land' }; Z.R.centerOn(at.x * 64, at.y * 64); await new Promise(q => setTimeout(q, 120)); Z.R.placing = null; Z.art.decor = D0; const res = Z.buyDecor('tree', at.x, at.y), o = s.decor[s.decor.length - 1]; Z.art.decorCached = function (c, id, ...a) { if (id.startsWith('tree') && Z.R.decorVar(o) === (+id.split(':')[1] || 0)) pv = +id.split(':')[1] || 0; return C0.call(this, c, id, ...a); }; await new Promise(q => setTimeout(q, 120)); Z.art.decorCached = C0; r.ghost.push(gv + '=' + pv); } } /* c219 (c218 QA #1): the tree you see is the tree you get */
    const names = []; for (const z of (await Z.social.neighbours()).filter(z => !z.me).slice(0, 2)) { await Z.social.visit(z.id); { let l = Z.art.guestBakes || 0; for (let k = 0; k < 4; k++) { await new Promise(q => requestAnimationFrame(q)); r.crowd = Math.max(r.crowd || 0, Z.art.guestBakes - l); l = Z.art.guestBakes; } } await new Promise(q => setTimeout(q, 700)); names.push(Z.S.habs.map(h => h.sp)); await Z.social.leave(); } r.fences = Z.R.fenceKeys().every(k => Z.SP[k.split('|')[1]]); r.spk = (Z.toast('✨ Test', 'gold', 'rare'), await new Promise(q => setTimeout(q, 200)), !!document.querySelector('.toast .spk')); return r; });
  check('every animal and rare is drawn whole, in many tones, and its height table is right (' + JSON.stringify([v.top, v.cut, v.plain]) + ')', !v.top.length && !v.cut.length && !v.plain.length);
  check('plants and pen props are drawn whole and in many tones; guests face where they walk (' + JSON.stringify([v.plant, v.guest]) + ')', !v.plant.length && v.guest === 'front-right,front-left,back-left,back-right,front-right');
  check('a guest facing left mirrors the right one, the back differs, and a crowd builds a few per frame (' + JSON.stringify([v.gpix, v.crowd]) + ')', v.gpix[0] < 12 && v.gpix[1] > 25 && v.crowd <= 14);
  check('every rare and crossbreed looks different from its parents, and the ghost tree is the tree you get (' + JSON.stringify([v.same, v.ghost]) + ')', !v.same.length && v.ghost.length === 3 && v.ghost.every(q => { const [a, b] = q.split('='); return a === b && a !== 'null'; }) && new Set(v.ghost).size === 3);
  check('shop and panel pictures fit their cards (' + (v.card.join() || 'all') + ')', v.card.length === 0);
  check('fences are cached per animal, and the rare mark is drawn, not an emoji (' + JSON.stringify([v.fences, v.spk]) + ')', v.fences && v.spk); await aq.close(); }
{ const mq = await mctx.newPage(); watch(mq); await mq.goto(url); await mq.waitForTimeout(500);
  const top = await mq.evaluate(async () => { const S = Z.S; S.lvl = 4; S.coins = 900; S.land = { key: '9,9', end: Z.now() + 9e5, dur: 9e5 };
    const ag = Z.activeGoals; Z.activeGoals = () => ['g16', 'g10'].map(id => Z.GOALS.find(g => g.id === id)); await new Promise(r => setTimeout(r, 1500));
    const c = document.querySelector('#goals .goal'); Z.activeGoals = ag; return c ? c.textContent : 'no card'; });
  check('mobile: a plot being built gives the top card to the Nursery (' + top.trim().slice(0, 30) + ')', /Nursery/.test(top));
  await mq.close(); }

// ---------- 2b. save safety (uses a normal page so saving is on) ----------
const sctx = await browser.newContext({ viewport: { width: 800, height: 600 } });
const sp = await sctx.newPage(), own = []; watch(sp); sp.on('pageerror', e => own.push(e)); sp.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|net::/.test(m.text())) own.push(m); }); /* this page's own errors: other lanes run at the same time */
const plain = 'file://' + path.join(root, 'index.html');
await sp.goto(plain); await sp.waitForTimeout(300);
const e0 = own.length;
await sp.evaluate(() => { Z.noSave = true; const s = Z.newState(); s.coins = 1000; s.habs.push({ id: 90, sp: 'koala', x: 6, y: 6, n: 1, stars: 0, paid: 500, last: Date.now() }, { id: 91, sp: 'bunny', x: 9, y: 9, n: 1, stars: 0, paid: 60, last: Date.now() }); s.decor.push({ id: 92, t: 'moonrock', x: 12, y: 12 }); localStorage.setItem(Z.SAVE_KEY, JSON.stringify(s)); });
await sp.reload(); await sp.waitForTimeout(800);
check('save: unknown content dropped and refunded, no errors', await sp.evaluate(() => Z.S.habs.length === 1 && Z.S.coins === 1500 && Z.S.decor.length === 0) && own.length === e0);
await sp.evaluate(() => { Z.noSave = true; const s = Z.newState(); s.habs.push({ id: 5, sp: 'bunny', x: 9, y: 9, n: 1, stars: 0, paid: 60, last: Date.now() }); localStorage.setItem(Z.SAVE_KEY, JSON.stringify(s).slice(0, -5)); });
await sp.reload(); await sp.waitForTimeout(300);
await sp.evaluate(() => { Z.save(); document.dispatchEvent(new Event('visibilitychange')); });
check('save: unreadable save is never overwritten', await sp.evaluate(() => { const r = localStorage.getItem(Z.SAVE_KEY); let bad = false; try { JSON.parse(r); } catch (e) { bad = true; } let bakOk = false; try { bakOk = JSON.parse(localStorage.getItem(Z.SAVE_KEY + '-bak')).coins === 1000; } catch (e) {} return bad && bakOk && Z.noSave === true; }));
const e1 = own.length;
await sp.evaluate(() => { Z.noSave = true; const s = Z.newState(); s.habs = [null, { id: 3, sp: 'bunny', x: 9, y: 9, n: 'x', stars: 0, paid: 60 }, { id: 6, sp: 'kangaroo', x: 3, y: 3, n: 50, stars: 0, paid: 60, last: Date.now() }]; s.decor = [null, { id: 4, t: 'toString', x: 12, y: 12 }]; s.album = ['bunny', 'constructor', 'koala']; s.trash = null; s.inv = null; localStorage.setItem(Z.SAVE_KEY, JSON.stringify(s)); });
await sp.reload(); await sp.waitForTimeout(600);
check('save: malformed fields load cleanly and the world draws', await sp.evaluate(async () => { const f0 = Z.R.frames; await new Promise(r => setTimeout(r, 300)); return Z.R.frames > f0 && Z.S.habs.length === 2 && Z.S.habs.every(h => Number.isInteger(h.n) && h.n >= 1 && h.n <= Z.habCap(h) && Number.isFinite(h.last)) && Z.S.decor.length === 0 && Z.S.album.join() === 'bunny,kangaroo' && Number.isFinite(Z.appeal(Z.S)) && Number.isFinite(Z.S.coins); }) && own.length === e1);
await sp.evaluate(() => localStorage.clear()); await sctx.close();

}),
]);
for (const r of lanes) if (r.status === 'rejected') { errors.push('smoke lane stopped: ' + String(r.reason && r.reason.message || r.reason).slice(0, 300)); check('a smoke lane ran to its end', false); } /* never lose checks quietly */

// ---------- 4. metrics vs targets ----------
const T = JSON.parse(fs.readFileSync(path.join(root, 'docs/targets.json'), 'utf8'));
const lv = sum.levels, f = sum.firsts;
const firstKey = pre => Object.entries(f).filter(([k]) => k.startsWith(pre)).map(([, v]) => v).sort((a, b) => a - b)[0];
const oceanAt = f['hab:seal']; // first sea-animal tank
const m = {
  'level2_min': lv[2] != null ? lv[2] / 60 : null,
  'level5_min': lv[5] != null ? lv[5] / 60 : null,
  'level10_h': lv[10] != null ? lv[10] / 3600 : null,
  'ocean_open_h': oceanAt != null ? oceanAt / 3600 : null,
  'whale_h': f['hab:whale'] != null ? f['hab:whale'] / 3600 : null,
  'nursery_h': f.nursery != null ? f.nursery / 3600 : null,
  'first_hybrid_h': firstKey('breed:zebra+donkey') != null ? firstKey('breed:zebra+donkey') / 3600 : null,
  'final_level': sum.lvl,
  'first_session_max_idle_s': sum.sessions[0]?.maxIdle,
  'species_owned': Object.keys(f).filter(k => k.startsWith('hab:')).length,
  'later_sessions_buys_avg': +(sum.sessions.slice(1).reduce((a, s) => a + s.buys, 0) / Math.max(1, sum.sessions.length - 1)).toFixed(2),
  'later_sessions_busy_pct': Math.round(sum.sessions.slice(1).reduce((a, s) => a + s.busyPct, 0) / Math.max(1, sum.sessions.length - 1)),
  'sessions_without_progress_after_day3_pct': Math.round(sum.sessions.filter(s => s.at > 3 * 86400 && !s.progress).length / Math.max(1, sum.sessions.filter(s => s.at > 3 * 86400).length) * 100),
  'stuck_no_space': sum.stuckNoSpace,
  'stuck_no_buy_strict': sum.stuckStrict,
  'late_buys_avg_d10_14': +((l => l.reduce((a, s) => a + s.buys, 0) / Math.max(1, l.length))(sum.sessions.filter(s => s.at >= 9 * 86400))).toFixed(2),
  'zero_buy_sessions_d10_14_pct': (l => Math.round(l.filter(s => !s.buys).length / Math.max(1, l.length) * 100))(sum.sessions.filter(s => s.at >= 9 * 86400)),
  'zero_spend_d10_14_pct': (l => Math.round(l.filter(s => !s.spent).length / Math.max(1, l.length) * 100))(sum.sessions.filter(s => s.at >= 9 * 86400)),
  'no_star_no_buy_d10_14_pct': (l => Math.round(l.filter(s => !s.ups && !s.buys).length / Math.max(1, l.length) * 100))(sum.sessions.filter(s => s.at >= 9 * 86400)), // c130 (c128 Loop #3): check-ins with no star and no buy
  'jobs_done': sum.jobsDone,
  'album': sum.album,
  'rares': sum.rares,
  'fixed_goals_out_h': sum.goalsOutH,
  'late_unspent_coins': Math.max(sum.coins - ((sum.sessions[sum.sessions.length - 1] || {}).saving || 0) /* c85: the end balance minus its save-up target too */, ...sum.sessions.filter(s => s.at >= 9 * 86400).map(s => s.coins - (s.saving || 0))), /* c46 Econ #3: minus the next animal it is saving for */
  'late_unspent_rounds': +Math.max(0, ...sum.sessions.filter(s => s.at >= 9 * 86400 && s.round).map(s => (s.coins - (s.saving || 0)) / s.round)).toFixed(2), /* c151: the same leftover in collect rounds (late income is 10× day 14, so coins alone overstate it) */
  'statues': sum.sessions.reduce((n, s) => n + (s.statues || 0), 0),
  'litter_at_return_d10_14': (a => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : null)(sum.sessions.filter(s => s.at >= 10 * 86400 && s.at < 14 * 86400 && s.lit0 != null).map(s => s.lit0)), /* c157 */
  'hud_grade_drops_on_return': sum.sessions.filter(s => s.at >= 3 * 86400 && s.hudDrop > 0).length, /* c157: must stay 0 (the HUD shows the best grade) */
  'live_steps_below_best_d10_14': (a => a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : null)(sum.sessions.filter(s => s.at >= 10 * 86400 && s.at < 14 * 86400 && s.liveBelow != null).map(s => s.liveBelow)),
  ...Object.fromEntries([1, 3, 7, 14, 21, 28].map(d => { const ss = sum.sessions.filter(s => s.at <= d * 86400 && s.gp != null), v = ss.length && d <= days ? ss[ss.length - 1].gp : null; return ['grade_d' + d, v]; })), /* c157: null past the run's end */ /* c155: zoo grade points by day (Bronze I 0 … Diamond 95) */
  'album_pct': Math.round(sum.album / sum.albumMax * 100),
  ...(btnRun ? { 'button_rares': btnRun.rares, 'button_level': btnRun.lvl, 'button_album': btnRun.album, 'button_income_pct': Math.round(btnRun.round / sum.sessions[sum.sessions.length - 1].round * 100), 'button_dry_d7_14': btnRun.dry, 'button_taps': btnRun.taps } : {}), 'dry_d7_14': sum.sessions.filter(x => x.at >= 7 * 86400 && x.at < 14 * 86400 && !x.won).length, /* c216: report-only */
  'fps': fps,
  'fps_z1': fpsZ1,
  'fps_z1_cold': fpsZ1Cold,
  'slop_words_start': slop.start, 'slop_words_shop': slop.shop, 'slop_words_panel': slop.panel,
  'toasts_per_session': toastStat.per, 'toast_avg_chars': toastStat.avg,
  'fps_z15': fpsZ15,
  'js_errors': errors.length,
  'smoke_failures': smoke.filter(s => !s.pass).length,
};
const rows = Object.entries(T).map(([k, t]) => {
  const v = m[k]; let pass = null;
  if (v != null) pass = (t.min == null || v >= t.min) && (t.max == null || v <= t.max);
  return { k, v: v == null ? null : +(+v).toFixed(2), t, pass };
});
const report = { when: new Date().toISOString(), days, simMs: Date.now() - t0, metrics: m, targets: rows, smoke, errors: errors.slice(0, 20), summary: sum };
fs.writeFileSync(path.join(out, 'latest.json'), JSON.stringify(report, null, 1));
const md = ['# Playtest report', '', `Simulated ${days} days. Final level ${sum.lvl}, ${sum.coins} coins, ${sum.goalsDone} goals done.`, '',
  '| Metric | Value | Target | |', '|---|---|---|---|',
  ...rows.map(r => `| ${r.k} | ${r.v ?? 'never'} | ${r.t.min ?? ''}–${r.t.max ?? ''} | ${r.pass === true ? 'PASS' : r.pass === false ? 'FAIL' : 'n/a'} |`),
  '', 'Report-only: ' + ['stuck_no_buy_strict', 'zero_buy_sessions_d10_14_pct', 'late_buys_avg_d10_14', 'later_sessions_buys_avg', 'jobs_done', 'later_sessions_busy_pct', 'album', 'rares', 'fixed_goals_out_h', 'fps_z1_cold', 'fps_z15', 'slop_words_start', 'slop_words_shop', 'slop_words_panel', 'toasts_per_session', 'toast_avg_chars', 'late_unspent_rounds', 'statues', 'litter_at_return_d10_14', 'hud_grade_drops_on_return', 'live_steps_below_best_d10_14', 'grade_d1', 'grade_d3', 'grade_d7', 'grade_d14', 'grade_d21', 'grade_d28'].map(k => k + ' ' + m[k]).join(' · '), '', '## Level reached at (hours)', Object.entries(lv).map(([k, v]) => `L${k}: ${(v / 3600).toFixed(2)}h`).join(' · '),
  '', '## Firsts (hours)', Object.entries(f).map(([k, v]) => `${k}: ${(v / 3600).toFixed(2)}h`).join(' · '),
  '', '## Smoke tests', ...smoke.map(s => `- ${s.pass ? 'PASS' : 'FAIL'} ${s.name}`),
  '', '## Errors', errors.length ? errors.map(e => '- ' + e).join('\n') : 'none'].join('\n');
fs.writeFileSync(path.join(out, 'latest.md'), md);
console.log(md);
