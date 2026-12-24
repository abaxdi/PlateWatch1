// node tools/lab/islands.mjs <folder> <visits a day> <days> <seed>
// The test player with both islands: every visit first the main zoo, then (from level 15) the boat. Prints the levels (home/island), the empty visits, the visits with something new, stars and gems.
// Compare two versions pair by pair on the same seeds; three seeds for a first look, six or more for a decision.
import path from 'path';
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(process.argv[2]), per = +process.argv[3], days = +process.argv[4], seed = +(process.argv[5]||0), patch = 'window.REL={}';
const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + root + '/index.html?bot=1');
let src = (await import('fs')).readFileSync(root + '/tools/bot.js','utf8').replace('/* play: sessions', 'B.act = act; /* play: sessions');
await p.addScriptTag({ content: src });
const r = await p.evaluate(([per, days, seed, patch]) => { BOT.isle = 0; BOT.reset(); if (seed) BOT.seed(seed);
  if (patch) eval(patch);
  const N = { fresh: 0, boat: 0, card: 0 }; const rows = [], t0 = Z.now(), day = () => ((Z.now()-t0)/864e5), ev = [];
  let cur = null; Z.on((t, d) => { if (t === 'goal' && cur) { cur[Z.isle?'wi':'wh']++; } if (t==='pond') ev.push([+day().toFixed(1),1,'pond',d.n]); if (t==='levelup') ev.push([+day().toFixed(1), Z.isle, d.lvl]); if (t==='ferry'||t==='released'&&d.to==='boat') ev.push([+day().toFixed(1), Z.isle, t+':'+d.sp]); if(t==='drink'&&(d.told||d.far&&d.fresh)) ev.push([+day().toFixed(1),1,d.told?'story':'guest',d.far||d.tale.id]); });
  const go = (n, ses) => { for (let t = 0; t < n; t += 5) { Z.spawnTrash(); Z.landTick(); Z.growUp(); BOT.act(ses); Z.timeOffset += 5000; } for (const g of Z.activeGoals()) if (g.job && Z.sawJob) Z.sawJob(g.id); };
  let allH=null, allI=null, raiseH=null, raiseI=null; const fams = {};
  for (const ses of BOT.schedule(days, per)) { const at = (Z.now()-t0)/1000; if (at < ses.at) Z.timeOffset += (ses.at-at)*1000; cur = { d: +day().toFixed(1), wh: 0, wi: 0 };
    go(ses.len, {}); const s = Z.S; cur.L = +(s.lvl + s.xp / Z.xpNeed(s.lvl)).toFixed(2); const F = q => q.habs.filter(h=>h.n>=4&&(h.rare||0)>=h.n).length; cur.f = F(s); if (!raiseH && s.jobs.some(j=>j.k==='home')) raiseH = cur.d;
    if (Z.isleOpen()) { cur.awayBefore = Z.awayReady(); const o = Z.sail(1); if (o.ok) { if (cur.d >= 7) { const fr = Z.farWhen() === 'now' || Z.taleWhen() === 'now'; if (fr) { N.fresh++; if (cur.awayBefore === 3) N.boat++; if (Z.activeGoals().some(g => g.job && /waterhole|^Greet the/.test(g.text))) N.card++; } } go(150, {}); cur.Li = +(Z.S.lvl + Z.S.xp / Z.xpNeed(Z.S.lvl)).toFixed(2); cur.fi = F(Z.S); if (!raiseI && Z.S.jobs.some(j=>j.k==='home')) raiseI = cur.d; Z.sail(0); go(10, {}); } }
    rows.push(cur); }
  const at = d => rows.filter(x=>x.d<d).pop();
  const st = Z.root().isle2 ? Z.root().isle2 : { habs: [], stats: {} }; return { N, stars: st.habs.reduce((a, h) => a + (h.stars || 0), 0), amber: (st.stats.amber || []).length, pond: ev.filter(e=>e[2]==='pond').map(e=>e[0]+':'+e[3]).join(' '), gems: Z.S.gems, raiseH, raiseI, days: [3,5,7,10,14,18,21,28,35,42,49,56].filter(d=>d<=days).map(d=>{const q=at(d);return d+':L'+q.L+'/'+(q.Li||'-')+' f'+q.f+'/'+(q.fi??'-')}).join(' '), dryBoth: rows.filter(x=>!x.wh&&!x.wi).map(x=>x.d).join(' '), dryHome: rows.filter(x=>!x.wh).length, dryIsle: rows.filter(x=>x.Li&&!x.wi).length, dryI: rows.filter(x=>x.Li&&!x.wi).map(x=>x.d).join(' '), visits: rows.length, order: ev.filter(e=>e[2]==='guest').map(e=>e[0]+e[3]).join(' '), rel: JSON.stringify(REL), stories: ev.filter(e=>e[2]==='story').map(e=>e[0]).join(' '), ferry: ev.filter(e=>/^(released|ferry)/.test(e[2])).slice(0,30).map(e=>e.join('|')).join(' '), isleOpen: (rows.find(x=>x.Li)||{}).d }; }, [per, days, seed, patch]);
console.log(root.split('/').pop(), per, seed, '|', r.days, '| dry home', r.dryHome, 'isle', r.dryIsle, 'both', r.dryBoth.split(' ').filter(Boolean).length, 'of', r.visits, '| island empty on days', r.dryI, '| N', JSON.stringify(r.N), 'stars', r.stars, 'amber', r.amber, '| looks', r.pond, '| gems left', r.gems, '| sailed', (r.ferry.match(/released/g)||[]).length, r.ferry.slice(0,120)); await b.close();
