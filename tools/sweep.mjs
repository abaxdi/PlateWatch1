// Usage: node tools/sweep.mjs '{"xpGrowth":[1.5,1.6]}' [days]
// BUTTON=1: the bot taps the green Breed button once per check-in. A second line shows collection, families, Diamond and dry check-ins (nothing paid); run it for 28 days with both policies when a one-tap action changes (c216).
// PER=1|2|3: check-ins a day (default 6); early pacing for players who come less often (c221).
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
  const r = await p.evaluate(([ov, d, sd, btn, per]) => { Object.assign(Z.ECON, ov); Z.applyEcon(); BOT.reset(); BOT.button = btn; if (sd) BOT.seed(sd); const s = BOT.play(BOT.schedule(d, per), 5);
    const f = s.firsts, L = s.levels, h = x => x == null ? '-' : (x / 3600).toFixed(1);
    return `L5 ${(L[5] / 60 || 0).toFixed(0)}m L10 ${h(L[10])}h L15 ${h(L[15])}h L20 ${h(L[20])}h final L${s.lvl} | ocean ${h(f['hab:seal'])}h whale ${h(f['hab:whale'])}h species ${Object.keys(f).filter(k => k.startsWith('hab:')).length} buys/ses ${(s.sessions.slice(1).reduce((a, x) => a + x.buys, 0) / (s.sessions.length - 1)).toFixed(1)} blocked ${s.stuckNoSpace}/${s.stuckStrict} coins ${s.coins} peak10-14 ${Math.max(...s.sessions.filter(x => x.at >= 9 * 86400 && x.at < 14 * 86400).map(x => x.coins))} peak15-21 ${Math.max(0, ...s.sessions.filter(x => x.at >= 14 * 86400).map(x => x.coins))} gems ${Z.S.gems} funds ${Z.S.stats.fund || 0} zerobuy ${(w => Math.round(w.filter(x => !x.buys).length / w.length * 100) + '% zerospend ' + Math.round(w.filter(x => !x.spent).length / w.length * 100))(s.sessions.filter(x => x.at >= 9 * 86400 && x.at < 14 * 86400))}%`
      + (o => { const S = s.sessions, at = n => S.filter(x => x.at < n * 86400).pop() || {}, dry = (a, b) => (w => w.filter(x => !x.won).length + '/' + w.length)(S.filter(x => x.at >= a * 86400 && x.at < b * 86400)), dia = S.find(x => x.gp >= Z.GRADE_AT[Z.GRADE_AT.length - 1]), e = at(14); return `\n   ${btn ? 'BUTTON' : 'plain '} d14: round ${(e.round / 1e6).toFixed(2)}M L${e.lvl} rares ${e.rares} album ${e.album} gp ${e.gp} | d21: fams ${at(21).fams} gp ${at(21).gp} | d28: fams ${at(28).fams} gp ${at(28).gp} | Diamond day ${dia ? (dia.at / 86400).toFixed(1) : '-'} | dry d7-14 ${dry(7, 14)} d14-28 ${dry(14, 28)} d2-14 ${dry(2, 14)} | d28 L${at(28).lvl} | 3 cards d21-28 ${S.filter(x => x.at >= 21 * 86400 && x.at < 28 * 86400 && x.cards >= 3).length}/${S.filter(x => x.at >= 21 * 86400 && x.at < 28 * 86400).length}, empty from d28 ${S.filter(x => x.at >= 28 * 86400 && !x.cards).length}/${S.filter(x => x.at >= 28 * 86400).length}`; })(); }, [ov, days, seed, !!process.env.BUTTON, +(process.env.PER || 6)]);
  console.log(JSON.stringify(ov), '→', r); await p.close();
}
await b.close();
