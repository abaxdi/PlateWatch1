// Usage: node tools/sweep.mjs '{"xpGrowth":[1.5,1.6]}' [days]
// Runs the bot (no screenshots) for each combination of ECON overrides and prints key pacing numbers.
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'path'; import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const grid = JSON.parse(process.argv[2] || '{}'), days = +(process.argv[3] || 14); const seed = +(process.argv[4] || 0);
const keys = Object.keys(grid); let combos = [{}];
for (const k of keys) combos = combos.flatMap(c => grid[k].map(v => ({ ...c, [k]: v })));
const b = await chromium.launch();
for (const ov of combos) {
  const p = await b.newPage(); await p.goto('file://' + path.join(root, 'index.html') + '?bot=1');
  await p.addScriptTag({ path: path.join(root, 'tools/bot.js') });
  const r = await p.evaluate(([ov, d, sd]) => { Object.assign(Z.ECON, ov); Z.applyEcon(); BOT.reset(); if (sd) BOT.seed(sd); const s = BOT.play(BOT.schedule(d), 5);
    const f = s.firsts, L = s.levels, h = x => x == null ? '-' : (x / 3600).toFixed(1);
    return `L5 ${(L[5] / 60 || 0).toFixed(0)}m L10 ${h(L[10])}h L15 ${h(L[15])}h L20 ${h(L[20])}h final L${s.lvl} | ocean ${h(Object.entries(f).filter(([k]) => /^chunk:[45],/.test(k)).map(x => x[1]).sort((a, b) => a - b)[0])}h whale ${h(f['hab:whale'])}h species ${Object.keys(f).filter(k => k.startsWith('hab:')).length} buys/ses ${(s.sessions.slice(1).reduce((a, x) => a + x.buys, 0) / (s.sessions.length - 1)).toFixed(1)} blocked ${s.stuckNoSpace}/${s.stuckStrict} coins ${s.coins} peak10-14 ${Math.max(...s.sessions.filter(x => x.at >= 9 * 86400).map(x => x.coins))} peak15-21 ${Math.max(0, ...s.sessions.filter(x => x.at >= 14 * 86400).map(x => x.coins))} gems ${Z.S.gems} funds ${Z.S.stats.fund || 0} zerobuy ${(w => Math.round(w.filter(x => !x.buys).length / w.length * 100) + '% zerospend ' + Math.round(w.filter(x => !x.buys && !x.ups).length / w.length * 100))(s.sessions.filter(x => x.at >= 9 * 86400))}%`; }, [ov, days, seed]);
  console.log(JSON.stringify(ov), '→', r); await p.close();
}
await b.close();
