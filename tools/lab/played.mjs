// node tools/lab/played.mjs <folder> <days> <seed> <file.json> [visits a day]
// A zoo as the test player has it after so many days, both islands, saved in a file (about half a minute). For questions about room: where paths, lawn and pens really lie.
// To open it again in a page of the same folder: const [root, off] = JSON.parse(text); localStorage.setItem(Z.SAVE_KEY, JSON.stringify(root)); Z.noSave = false; Z.load(); Z.noSave = true; Z.timeOffset = off;
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [dir, days, seed, out, per = 3] = process.argv.slice(2), root = path.resolve(dir), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 800 } });
p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + root + '/index.html?bot=1'); await p.waitForTimeout(400);
await p.addScriptTag({ content: fs.readFileSync(root + '/tools/bot.js', 'utf8').replace('/* play: sessions', 'B.act = act; /* play: sessions') });
await p.evaluate(([days, seed, per]) => { BOT.isle = 0; BOT.reset(); BOT.seed(seed); window.REL = {}; BOT.button = true; const t0 = Z.now(), go = n => { for (let t = 0; t < n; t += 5) { Z.spawnTrash(); Z.landTick(); Z.growUp(); BOT.act({}); Z.timeOffset += 5000; } };
  for (const ses of BOT.schedule(days, per)) { const at = (Z.now() - t0) / 1000; if (at < ses.at) Z.timeOffset += (ses.at - at) * 1000; go(ses.len); if (Z.isleOpen() && Z.sail(1).ok) { go(150); Z.sail(0); go(10); } } }, [+days, +seed, +per]);
const s = await p.evaluate(() => JSON.stringify([Z.root(), Z.timeOffset])); fs.writeFileSync(out, s); console.log(out, 'level', JSON.parse(s)[0].lvl, 'pens', JSON.parse(s)[0].habs.length); await b.close();
