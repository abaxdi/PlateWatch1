/* Wildtide Zoo — social layer (owner request 2026-12-07; contract in docs/SOCIAL.md).
   Z.social is the only API the UI uses. Two adapters with the same calls:
   - local : simulated neighbour zoos generated from seeds, inbox kept in the save (offline, used by tests)
   - online: REST calls to the backend in server/schema.sql (anonymous sign-in); used only when js/config.js says so */
(() => {
  const Z = window.Z, C = Z.CFG, cfg = window.WT_SOCIAL || { backend: 'local' };
  const DAY = 864e5; /* c183: Z.zooDay (engine) is the player's own day, rolling over at 04:00 local */
  const today = () => Z.zooDay();
  const me = () => { const s = Z.visiting ? Z.visiting.real : Z.S; return s.social || (s.social = { name: (a => a[Math.floor(Math.random() * a.length)])(['Sunny', 'Breezy', 'Mossy', 'Misty', 'Fern', 'Juniper', 'Willow', 'Tidal']) + ' ' + (a => a[Math.floor(Math.random() * a.length)])(['Paws', 'Grove', 'Glade', 'Haven', 'Meadow', 'Reef', 'Ridge', 'Harbor']) /* c160 (c159 Slop #2): a name, not 'Zoo 6281' */, helped: {}, gifted: {}, inbox: [], inboxDay: 0 }); };
  const hash = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => ((seed = (seed + 0x6D2B79F5) | 0, seed = Math.imul(seed ^ (seed >>> 15), seed | 1), seed ^= seed + Math.imul(seed ^ (seed >>> 7), seed | 61), ((seed ^ (seed >>> 14)) >>> 0) / 4294967296));
  const roundOf = s => Math.max(1000, Math.round(Z.zooIncome(s)));

  /* ---------- my public snapshot (what a visitor may see; no coins, gems, goals or save internals) ---------- */
  Z.snapshot = s => ({ v: 1, name: (s.social && s.social.name) || 'My Zoo', grade: Z.gradeBest(s), pts: Math.max(s.gradePts || 0, Z.gradePoints(s)) /* c157: the best grade, so being away costs no rank */, lvl: s.lvl, chunks: s.chunks.slice(),
    habs: s.habs.map(h => [h.sp, h.x, h.y, h.n, h.stars || 0, h.rare || 0, h.coat === 'n' ? 1 : 0]), decor: s.decor.map(d => [d.t, d.x, d.y]), builds: s.builds.map(b => [b.t, b.x, b.y]), trash: s.trash.map(t => [t.x, t.y, t.k]) });

  /* ---------- local adapter: five neighbour zoos that grow with you ---------- */
  const NB = [['n1', 'Coral Cove', 14, 1, .8], ['n2', 'Maple Hollow', 15, 4, .85], ['n3', 'Sunfin Bay', 16, 8, .9], ['n4', 'Pebble Point', 17, 14, .95], ['n5', 'Lantern Isle', 18, 24, .97]]; /* c171 (c168 Loop #1 / FTUE #3): [id, name, head start in points, day it closes by, long-run pace] */
  /* c160 (c159 Loop #1 / Econ #2 / Advocate #1): each neighbour grows on its own curve by days since your zoo began (the bot's grade and level by day, times its pace), so a player at the usual pace sits mid-table and can climb */
  const lerp = (tab, d) => { if (d <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (d <= tab[i][0]) { const [d0, v0] = tab[i - 1], [d1, v1] = tab[i]; return v0 + (v1 - v0) * (d - d0) / (d1 - d0); } return tab[tab.length - 1][1]; };
  const PTS = [[0, 8], [1, 23], [3, 34], [7, 45], [14, 65], [21, 83], [28, 93], [60, 94]] /* c188: the usual player's grade by day, after the families row was rescaled */, LVL = [[0, 1], [1, 10], [3, 16], [7, 21], [14, 25], [21, 31], [28, 38], [60, 50]];
  const inv = (tab, v) => { if (v <= tab[0][1]) return tab[0][0]; for (let i = 1; i < tab.length; i++) if (v <= tab[i][1]) { const [d0, v0] = tab[i - 1], [d1, v1] = tab[i]; return d0 + (d1 - d0) * (v - v0) / (v1 - v0); } return tab[tab.length - 1][0]; };
  /* c171 (c168 Loop #1): every neighbour starts a little ahead and the lead closes by a set day, then it grows a bit slower than the usual player; it never goes backwards, and one you passed stays behind you. At the bot's pace: 6th at the start, 1st around day 23 */
  const nbAt = ([, , o, c, k], days, cap, real = days) => { let p = 0; for (let j = 0; j <= 20; j++) { const d = days * j / 20, dr = real * j / 20; p = Math.max(p, lerp(PTS, d * k) + o * Math.max(0, 1 - dr / c)); } /* c176: the lead closes by play days (real); the base follows your own clock (days) */ let pts = Math.max(5, Math.min(94, Math.round(p))); if (cap != null) pts = Math.max(5, Math.min(pts, cap)); const lvl = Math.max(2, Math.min(60, Math.round(lerp(LVL, inv(PTS, pts))))); return { pts, lvl, grade: Z.gradeIdx(pts), animals: Math.min(Z.SPECIES.length, Math.round(lvl * 1.3)) }; };
  const bestPts = s => Math.max(s.gradePts || 0, Z.gradePoints(s));
  const dayBase = (s, b) => { const so = s.social, d = daysIn(s); if (!so) return { b, d, live: true }; const zd = Z.zooDay(); if (zd === Z.zooDay(s.created || Z.now())) return { b, d, live: true }; /* the first zoo day stays live (freezing it gives several passes at once) */ const nd = so.nbDay; if (!nd || nd.z !== zd) { so.nbDay = { z: zd, b, d }; return so.nbDay; } return nd; }; /* c183 (c180 Loop #1): the neighbours stand still through your zoo day (your best and play days at its start), so only your own points move the gap; they move on overnight */
  Z.socialDay = (s, b) => s && s.social ? dayBase(s, b == null ? bestPts(s) : b) : null; /* c181 (c180 QA #1): the engine records the day's base before a gain, not only when the list is opened */
  const proj = base => .5 * Math.max(.3, Math.min(1.1, inv(PTS, base.b) / Math.max(1, base.d))); /* half a day of your own pace */
  const rows = s => { const so = s.social, ps = (so && so.passed) || {}, b = bestPts(s), base = dayBase(s, b), d = base.live ? base.d : base.d + .5, dp = Math.min(1.1 * d, inv(PTS, base.b) + (base.live ? 0 : proj(base))); /* frozen at where they will be by the day's end (the usual player's day), so a normal day of play keeps the old pace */ /* c176 (c172 Loop #1): a neighbour's base runs on your own clock (the day the usual player has your points, at most 1.1× your play days) and its head start closes by your play days, so at any pace a pass comes every few days */
    const nbm = so ? (so.nb || (so.nb = {})) : {}; return NB.map(n => { const r = nbAt(n, dp, null, d), up = Math.max(r.pts, nbm[n[0]] || 0); nbm[n[0]] = up; const pts = ps[n[0]] ? Math.max(5, Math.min(up, b - 1)) : up; return { id: n[0], name: n[1], ...r, pts, grade: Z.gradeIdx(pts), lvl: Math.max(2, Math.min(60, Math.round(lerp(LVL, inv(PTS, pts))))) }; }); }; /* shown points never go down */
  const daysIn = s => { const st = s.stats || {}; if (st.playDays == null) return Math.max(0, (Z.now() - (s.created || Z.now())) / DAY); return Math.max(0, Math.min(st.playDays - 1 + Math.min(1, (st.today || 0) / 6), (st.returns || 0) / 6)); }; /* c166: today's check-ins, not the share of the UTC day */ /* c163: by the days you play and the check-ins you make, not the calendar */
  Z.socialRankSync = s => rows(s); /* for the 'you passed' check */
  Z.socialGap = (s, id) => { const n = NB.find(q => q[0] === id); if (!n) return null; const b = bestPts(s), d = daysIn(s), kept = ((s.social && s.social.nb) || {})[id] || 0; const base = dayBase(s, b), dd = base.live ? base.d : base.d + .5; for (let k = 1; k <= 60; k++) { const r = nbAt(n, Math.min(1.1 * dd, base.live ? inv(PTS, b + k) : inv(PTS, base.b) + proj(base)), null, dd); if (Math.max(r.pts, kept) <= b + k) return k; } return null; }; /* c177 (c176 QA #3 / Loop #1): the points you really need, counting that the neighbour grows as you do */
  Z.socialPlace = s => 1 + rows(s).filter(q => q.pts > bestPts(s)).length; /* ties: you first */
  const local = {
    async init() { return { me: { id: 'me', name: me().name } }; },
    async publish() { return { ok: true }; },
    async neighbours() { const L = (Z.visiting ? Z.visiting.real : Z.S).lvl, mine = Z.visiting ? Z.visiting.real : Z.S;
      const list = rows(mine);
      list.push({ id: 'me', name: me().name, lvl: mine.lvl, pts: Math.max(mine.gradePts || 0, Z.gradePoints(mine)), grade: Z.gradeBest(mine), animals: mine.album.length, me: true });
      return list.sort((a, b) => b.pts - a.pts || (b.me ? 1 : 0) - (a.me ? 1 : 0)); }, /* c171: on a tie you are listed first */
    async zoo(id) { const n = NB.find(q => q[0] === id); if (!n) return null; const nb = (await local.neighbours()).find(q => q.id === id); return { id, name: n[1], grade: nb.grade, pts: nb.pts, snap: genZoo(id, nb.lvl, n[1], nb.pts) }; },
    async help(id, k) { const m = me(); if (m.helped[id] === today()) return { ok: false, err: 'Already helped today' }; m.helped[id] = today(); return { ok: true, n: k }; },
    async gift(id) { const m = me(); if (m.gifted[id] === today()) return { ok: false, err: 'Already sent a gift today' }; m.gifted[id] = today(); return { ok: true }; },
    async inbox() { const m = me(), d = today(); if (m.inboxDay < d) { const r = rng(hash('inbox' + d)), from0 = m.inboxDay || 0, sent = k => k != null && k >= from0 && k < d; m.inboxDay = d; /* c216 (c215 QA): they answer everything you sent since the last answers (playing every other day got none) */ for (const [id, name] of NB) { const back = sent(m.helped[id]) || sent(m.gifted[id]); /* c160 (c159 Loop #2): they answer what you did yesterday */ if (back && r() < .85 && m.inbox.length < 6) /* c215 (c209 Advocate #2): only an answer to your own help or gift */ m.inbox.push({ id: id + ':' + d, from: name, kind: sent(m.gifted[id]) || r() < .5 ? 'gift' : 'help', n: 1 + Math.floor(r() * 3) }); } } return m.inbox.slice(); },
    async claim(ids) { const m = me(), got = m.inbox.filter(q => ids.includes(q.id)); m.inbox = m.inbox.filter(q => !ids.includes(q.id)); return got; },
  };
  // a neighbour's zoo, built the same way every time from its id and level: island plots, pens of the animals it has reached, a nursery, decor, a little litter
  function genZoo(id, lvl, name, pts) {
    const r = rng(hash(id + ':' + lvl)), n = Math.min(56, 4 + Math.floor(lvl * 1.2)), set = new Set(C.startChunks);
    while (set.size < n) { const fr = []; for (const k of set) { const [cx, cy] = k.split(',').map(Number); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = cx + a, y = cy + b, kk = x + ',' + y; if (x >= 0 && y >= 0 && x * C.chunk < C.oceanX && y * C.chunk < C.mapH && !set.has(kk)) fr.push(kk); } } if (!fr.length) break; fr.sort(); set.add(fr[Math.floor(r() * fr.length)]); }
    const chunks = [...set], own = (x, y) => x >= 0 && y >= 0 && x < C.oceanX && y < C.mapH && set.has(Math.floor(x / C.chunk) + ',' + Math.floor(y / C.chunk));
    /* c162 (c159 Style #1): pens pack outward from the island's middle with shared 1-tile walkways (like a real zoo), not dropped at random with a ring each */
    const pen = new Set(), ring = new Set(), K = (x, y) => x + ',' + y;
    const fits = (x, y, w, h) => { for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) if (!own(i, j) || pen.has(K(i, j)) || ring.has(K(i, j))) return false; return true; };
    const take = (x, y, w, h) => { for (let i = x - 1; i < x + w + 1; i++) for (let j = y - 1; j < y + h + 1; j++) { const k = K(i, j); if (i >= x && j >= y && i < x + w && j < y + h) { pen.add(k); ring.delete(k); } else if (!pen.has(k) && own(i, j)) ring.add(k); } };
    const cs = chunks.map(k => k.split(',').map(Number)), mx = (cs.reduce((a, c) => a + c[0], 0) / cs.length + .5) * C.chunk, my = (cs.reduce((a, c) => a + c[1], 0) / cs.length + .5) * C.chunk;
    const order = []; for (let x = 0; x < C.oceanX; x++) for (let y = 0; y < C.mapH; y++) if (own(x, y)) order.push([x, y, Math.hypot(x - mx, y - my) + r() * .8]); order.sort((a, b) => a[2] - b[2]);
    const spot = (w, h) => { for (const [x, y] of order) if (fits(x - Math.floor(w / 2), y - Math.floor(h / 2), w, h)) return [x - Math.floor(w / 2), y - Math.floor(h / 2)]; return null; };
    const lmOk = [['arch', 14], ['rainbow', 10], ['statue', 9], ['fountain', 5]].filter(([t, l]) => Z.DC[t] && lvl >= l), lm = lmOk.length ? lmOk[hash(id + ':lm') % lmOk.length] : null, land0 = lm ? spot(2, 2) : null; /* c207 (c203 Style #3): which landmark comes from the zoo's id (4 of 5 neighbours had the Rainbow Arch); still no random draw */ if (land0) take(land0[0], land0[1], 2, 2); /* c200 (c197 Style #1): a landmark in the middle (fountain from L5, statue L9, rainbow L10, arch L14), no random draw */
    const habs = [], sp = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= lvl).sort((a, b) => b.w * b.h - a.w * a.h || b.lvl - a.lvl || a.id.localeCompare(b.id)), want = Math.min(sp.length, Math.round(lvl * 1.3));
    for (const p of sp.slice(0, want)) { const at = spot(p.w, p.h); if (!at) continue; take(at[0], at[1], p.w, p.h); const st = Math.min(Z.MAX_STARS + 8, Math.floor(r() * (2 + lvl / 4))); habs.push([p.id, at[0], at[1], Math.min(4, 2 + Math.floor(r() * 3)), st, r() < Math.min(.6, lvl / 60) ? 4 : 0]); }
    const builds = []; { const at = spot(2, 2); if (at) { take(at[0], at[1], 2, 2); builds.push(['nursery', at[0], at[1]]); } }
    const decor = land0 ? [[lm[0], land0[0], land0[1]]] : [], used = new Set(), pathK = ['bench', 'lamp', 'flowers'].filter(t => Z.DC[t] && Z.DC[t].lvl <= lvl), lawnK = ['tree', 'bush', 'palm'].filter(t => Z.DC[t] && Z.DC[t].lvl <= lvl);
    const paths = [...ring].map(k => k.split(',').map(Number)).filter(([x, y]) => !pen.has(K(x, y)));
    { const isR = (x, y) => ring.has(K(x, y)) && !pen.has(K(x, y)); let j = 0; for (const [x, y] of paths) { if (j >= Math.floor(lvl / 2) || !lawnK.length) break; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => isR(x + a, y + b)).length >= 3 && ![[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => used.has(K(x + a, y + b))) && !(land0 && x >= land0[0] - 1 && x <= land0[0] + 2 && y >= land0[1] - 1 && y <= land0[1] + 2)) { const fr = habs.some(([sp, hx, hy]) => { const p = Z.SP[sp]; return (x === hx + p.w && y >= hy - 1 && y <= hy + p.h) || (y === hy + p.h && x >= hx - 1 && x <= hx + p.w); }) || builds.some(([, bx, by]) => (x === bx + 2 && y >= by - 1 && y <= by + 2) || (y === by + 2 && x >= bx - 1 && x <= bx + 2)), kinds = (fr ? ['bush'] : ['tree', 'bush']).filter(t => lawnK.includes(t)); if (!kinds.length) continue; used.add(K(x, y)); decor.push([kinds[hash(x * 31 + y * 17 + ':j') % kinds.length], x, y]); j++; } /* c207: none boxing in the landmark; the kind by hash, so a diagonal doesn't repeat; c212 (c209 Style #2): only a low bush in a pen's or building's front ring (trees and palms covered the glass and carried the pen's pill), no palms on paving */ } } /* c200 (c197 Style #1): a tree or bush on walkway junctions, a green island in the paving (it read as a car park) */
    for (let k = 0, want = Math.min(14, 3 + Math.floor(lvl / 2)); k < 80 && decor.length < want && paths.length && pathK.length; k++) { const [x, y] = paths[Math.floor(r() * paths.length)]; if (used.has(K(x, y)) || [[1, 0], [0, 1], [-1, 0], [0, -1]].some(([a, b]) => used.has(K(x + a, y + b)))) continue; used.add(K(x, y)); decor.push([pathK[Math.floor(r() * pathK.length)], x, y]); } /* benches, lamps and flower beds along the walkways, never two side by side */
    const lawn = order.map(([x, y]) => [x, y]).filter(([x, y]) => !pen.has(K(x, y)) && !ring.has(K(x, y)));
    for (let c = 0, clumps = Math.min(7, 1 + Math.floor(lvl / 5)); c < clumps && lawn.length && lawnK.length; c++) { const [sx, sy] = lawn[Math.floor(r() * lawn.length)]; for (let k = 0, m = 3 + Math.floor(r() * 3); k < 12 && m > 0; k++) { const x = sx + Math.floor(r() * 3) - 1, y = sy + Math.floor(r() * 3) - 1; if (own(x, y) && !pen.has(K(x, y)) && !ring.has(K(x, y)) && !used.has(K(x, y))) { used.add(K(x, y)); decor.push([lawnK[Math.floor(r() * lawnK.length)], x, y]); m--; } } } /* trees and bushes in clumps on the lawn */
    const trash = [], front = []; for (const [sp, x, y] of habs) { const p = Z.SP[sp]; for (let i = 0; i < p.w; i++) front.push([x + i, y + p.h]); for (let j = 0; j < p.h; j++) front.push([x + p.w, y + j]); } /* c160 (c159 Art #1): on the walkway in front of a pen, like the player's own litter */
    const isFree = (x, y) => own(x, y) && !habs.some(([sp, hx, hy]) => { const p = Z.SP[sp]; return x >= hx && y >= hy && x < hx + p.w && y < hy + p.h; }) && !builds.some(([, bx, by]) => x >= bx && y >= by && x < bx + 2 && y < by + 2) && !decor.some(([, dx, dy]) => dx === x && dy === y);
    const openFront = (x, y) => isFree(x, y) && [[1, 0], [0, 1], [1, 1]].every(([a, b]) => isFree(x + a, y + b)); /* the player's own rule: open in front, so no fence or pen hides it */
    const ok = front.filter(([x, y]) => openFront(x, y)), win = h => ok.filter(([x, y]) => Math.abs(x - h[1]) <= 3 && Math.abs(y - h[2]) <= 3);
    const hub = habs.slice().sort((a, b) => win(b).length - win(a).length || Math.hypot(a[1] - mx, a[2] - my) - Math.hypot(b[1] - mx, b[2] - my))[0]; /* c163 (c162 QA #1): the pen with the most open walkway near it, so one screen holds every piece */
    const pool = hub && win(hub).length >= 3 ? win(hub) : ok.length ? ok : front.filter(([x, y]) => isFree(x, y));
    for (let k = 0; k < 80 && trash.length < 5 && pool.length; k++) { const [x, y] = pool[Math.floor(r() * pool.length)]; if (!trash.some(t => t[0] === x && t[1] === y)) trash.push([x, y, trash.length % 3]); } /* 3–5 pieces, all of them cleanable; c179 (c176 Style #3): paper, cup and banana each */
    return { v: 1, name, grade: Z.gradeIdx(pts), pts, lvl, chunks, habs, decor, builds, trash };
  }

  /* ---------- online adapter (server/schema.sql); not used until js/config.js points at a backend ---------- */
  const online = (() => {
    const KEY = 'wt_social_auth', H = t => ({ apikey: cfg.anonKey, Authorization: 'Bearer ' + (t || cfg.anonKey), 'Content-Type': 'application/json' });
    let tok = null, myId = null;
    const req = async (path, opt = {}) => { const res = await fetch(cfg.url + path, { ...opt, headers: { ...H(tok), ...(opt.headers || {}) } }); if (!res.ok) throw new Error('social ' + res.status); const t = await res.text(); return t ? JSON.parse(t) : null; };
    return {
      async init() { try { tok = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { tok = null; }
        if (!tok) { const a = await fetch(cfg.url + '/auth/v1/signup', { method: 'POST', headers: H(), body: '{}' }).then(r => r.json()); tok = a.access_token; localStorage.setItem(KEY, JSON.stringify(tok)); }
        const z = await req('/rest/v1/zoos?select=id,name&limit=1', { headers: { Prefer: 'return=representation' } }); myId = z && z[0] && z[0].id; return { me: { id: myId, name: me().name } }; },
      async publish(snap) { const body = { name: snap.name, grade: snap.grade, pts: snap.pts, lvl: snap.lvl, animals: snap.habs.length, snap, updated_at: new Date().toISOString() };
        const z = await req('/rest/v1/zoos?on_conflict=owner', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(body) }); myId = z && z[0] ? z[0].id : myId; return { ok: true }; },
      async neighbours() { const l = await req('/rest/v1/ranking?select=id,name,grade,pts,lvl,animals'); return l.map(z => ({ ...z, me: z.id === myId })); },
      async zoo(id) { const l = await req('/rest/v1/zoos?id=eq.' + encodeURIComponent(id) + '&select=id,name,grade,pts,snap'); return l[0] || null; },
      async help(id, n) { try { await req('/rest/v1/actions', { method: 'POST', body: JSON.stringify({ from_zoo: myId, to_zoo: id, kind: 'help', n: Math.min(5, n) }) }); return { ok: true, n }; } catch (e) { return { ok: false, err: 'Already helped today' }; } },
      async gift(id) { try { await req('/rest/v1/actions', { method: 'POST', body: JSON.stringify({ from_zoo: myId, to_zoo: id, kind: 'gift', gift: 'coins' }) }); return { ok: true }; } catch (e) { return { ok: false, err: 'Already sent a gift today' }; } },
      async inbox() { const l = await req('/rest/v1/actions?to_zoo=eq.' + myId + '&claimed=is.false&select=id,kind,n,from_zoo(name)'); return l.map(a => ({ id: a.id, from: a.from_zoo && a.from_zoo.name, kind: a.kind, n: a.n })); },
      async claim(ids) { const l = await req('/rest/v1/actions?id=in.(' + ids.join(',') + ')', { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ claimed: true }) }); return l.map(a => ({ kind: a.kind, n: a.n })); },
    };
  })();

  const A = cfg.backend === 'online' && cfg.url && cfg.anonKey ? online : local;

  /* ---------- visiting a zoo: its snapshot is drawn read-only; only litter can be tapped (help clean) ---------- */
  const enter = (z) => {
    if (Z.R) Z.R.hops = []; /* c228 (c227 QA): a goodbye hop does not follow you to the neighbour */
    const prev = Z.visiting, real = prev ? prev.real : Z.S /* c159 QA #1: a second visit keeps the player's own zoo as the one to go back to */, st = Z.newState(), sn = z.snap, now = Z.now(); let id = 1e6;
    st.chunks = sn.chunks.slice(); st.lvl = sn.lvl;
    st.habs = sn.habs.filter(([sp]) => Z.SP[sp]).map(([sp, x, y, n, stars, rare, plain]) => ({ id: id++, sp, x, y, n, stars, rare, coat: plain ? 'n' : undefined, paid: 0, last: now }));
    st.decor = sn.decor.filter(([t]) => Z.DC[t]).map(([t, x, y]) => ({ id: id++, t, x, y }));
    st.builds = sn.builds.filter(([t]) => Z.BD[t]).map(([t, x, y]) => ({ id: id++, t, x, y }));
    st.trash = sn.trash.map(([x, y, k]) => ({ id: id++, x, y, k })); st.lastTrash = Infinity;
    Z.visiting = { id: z.id, name: z.name, grade: z.grade, real, cleaned: 0, cam: prev ? prev.cam : { ...Z.R.cam } }; Z.S = st; Z.ver++; Z.R.visitors = [];
    { const RR = Z.R; if (RR && RR.lawnMap) { RR.lawnMap(); const g = (x, y) => RR.lawnTall(x, y), bad = (x, y) => RR.lawnProp(x, y) || [[1, 0], [0, 1], [1, 1]].some(([a, b]) => g(x + a, y + b)), cand = []; for (const h of st.habs) { const p = Z.SP[h.sp]; for (let i = 0; i < p.w; i++) cand.push([h.x + i, h.y + p.h]); for (let j = 0; j < p.h; j++) cand.push([h.x + p.w, h.y + j]); }
      const okT = (x, y) => [[0, 0], [1, 0], [0, 1], [1, 1]].every(([a, b]) => Z.unlocked(x + a, y + b) && !Z.objectAt(x + a, y + b)) && !bad(x, y) && !st.trash.some(q => q.x === x && q.y === y);
      for (const t of st.trash.filter(q => bad(q.x, q.y))) { for (let dy = -8; dy <= 8; dy++) for (let dx = -8; dx <= 8; dx++) if (Z.onPath(t.x + dx, t.y + dy)) cand.push([t.x + dx, t.y + dy]); const c = cand.filter(([x, y]) => okT(x, y)).sort((A, B) => Math.hypot(A[0] - t.x, A[1] - t.y) - Math.hypot(B[0] - t.x, B[1] - t.y))[0]; if (c && Math.hypot(c[0] - t.x, c[1] - t.y) <= 8) { t.x = c[0]; t.y = c[1]; } else if (st.trash.length > 1) st.trash = st.trash.filter(q => q !== t); } } } /* c195 (c191 Art #1 / Style #1): a piece behind a baked lawn bush moves to the nearest open walkway within 8 tiles, or goes (1 stays) */
    if (me().helped[z.id] === today()) { st.trash = []; Z.visiting.done = true; } /* c163 (c162 QA #1): helped today — the zoo is still clean */
    Z.visiting.n = Math.min(5, st.trash.length); { const tr = st.trash, P = (x, y) => ({ x: (x - y) * 64 * .75, y: (x + y) * 64 * .375 }); if (tr.length) { const ps = tr.map(t => P(t.x + .5, t.y + .5)), x0 = Math.min(...ps.map(p => p.x)), x1 = Math.max(...ps.map(p => p.x)), y0 = Math.min(...ps.map(p => p.y)), y1 = Math.max(...ps.map(p => p.y)); Z.R.cam.z = Math.max(innerWidth < 600 ? .45 : .6, Math.min(innerWidth < 600 ? .7 : 1 /* c193 (c188 FTUE #3): a phone visit shows pens round the litter (Coral Cove opened at 1.0 with 0 of 12 pens in view) */, (innerWidth - 80) / Math.max(1, x1 - x0 + 160), (innerHeight - 260) / Math.max(1, y1 - y0 + 160))); const z = Z.R.cam.z, lx = (x0 + x1) / 2, ly = (y0 + y1) / 2, hp = st.habs.map(h => { const sp = Z.SP[h.sp] || { w: 2, h: 2 }; return P(h.x + sp.w / 2, h.y + sp.h / 2); }), hx = hp.length ? hp.reduce((a, q) => a + q.x, 0) / hp.length : lx, hy = hp.length ? hp.reduce((a, q) => a + q.y, 0) / hp.length : ly, ax = (innerWidth / 2 - 40) / z, ay = (innerHeight / 2 - 160) / z; let f = 1; for (; f > 0; f -= .1) { const cx = lx + (hx - lx) * f, cy = ly + (hy - ly) * f; if (ps.every(q => Math.abs(q.x - (cx - .75 * 40 / z)) <= ax && Math.abs(q.y - (cy + .375 * 40 / z)) <= ay)) break; } f = Math.max(0, f); /* c199 (c197 QA): the check includes centerOn's +40/z shift below (it moved pieces 30 px right, to 11 px from the edge) */ /* c193 (c188 FTUE #3): lean toward the zoo's pens as far as all the litter stays on screen (an edge cluster opened on half a screen of sea) */ const mxp = lx + (hx - lx) * f, myp = ly + (hy - ly) * f, wx = (mxp / .75 + myp / .375) / 2, wy = (myp / .375 - mxp / .75) / 2; Z.R.centerOn(wx, wy + 40 / Z.R.cam.z); /* c163: the box's middle, a little low for the bar */ } else { const h = st.habs[0] || { x: 15, y: 10 }; Z.R.centerOn((h.x + 2) * 64, (h.y + 2) * 64); } } /* c160 (c159 FTUE #1 / Art #1): open on the litter, all of it on screen */
    Z.emit('ui:visit', Z.visiting);
  };
  Z.social = {
    backend: A === online ? 'online' : 'local',
    me: () => me(),
    init: () => A.init(),
    publish: () => (Z.visiting ? null : A.publish(Z.snapshot(Z.S))),
    neighbours: () => A.neighbours(),
    loading: false,
    async visit(id) { if (Z.social.loading) return { ok: false, err: 'Loading…' }; Z.social.loading = true; try { const z = await A.zoo(id); if (!z || !z.snap || !z.snap.chunks) return { ok: false, err: 'Zoo not found' }; if (Z.visiting && Z.visiting.cleaned) await Z.social.leave(); enter(z); return { ok: true }; } catch (e) { console.error(e); return { ok: false, err: 'Could not reach that zoo' }; } finally { Z.social.loading = false; } }, /* c159 QA #1: one visit at a time */
    abort() { const v = Z.visiting; if (!v) return; Z.S = v.real; Z.visiting = null; Z.ver++; Z.R.visitors = []; Object.assign(Z.R.cam, v.cam); Z.emit('ui:visitEnd', { name: v.name, cleaned: 0, coins: 0 }); }, /* c159: another tab saved — drop the visit without touching Z.S (the caller loads the newer save) */
    tapLitter(tr) { const v = Z.visiting; if (!v) return false; const m = me(); if (m.helped[v.id] === today() || v.cleaned >= (v.n || 5)) return true; /* c160 (c159 Slop #1): the bar says ✓ Helped; no error toasts */ Z.S.trash = Z.S.trash.filter(q => q !== tr); v.cleaned++; Z.ver++; Z.emit('ui:helped', { tr, n: v.cleaned }); return true; },
    async leave() { const v = Z.visiting; if (!v) return; Z.S = v.real; Z.visiting = null; Z.ver++; Z.R.visitors = []; Object.assign(Z.R.cam, v.cam); Z.R.clampCam && Z.R.clampCam(); let coins = 0;
      let rareTry = null; if (v.cleaned) { const r = await A.help(v.id, v.cleaned); if (r.ok) { coins = Math.round(roundOf(Z.S) * .0015) * v.cleaned; Z.S.coins += coins; if (v.cleaned >= (v.n || 5)) rareTry = Z.social.rareTry(); } }
      Z.emit('ui:visitEnd', { name: v.name, cleaned: v.cleaned, coins, rareTry }); Z.save(); return { coins, rareTry }; },
    rarePick() { /* c202 (c197 Econ #1 / Loop #3, c191 Econ #1 / Advocate #1): once a zoo day, a full visit clean gives +1 rare try (pity) to the family you are finishing: today's family Breed job, else the full family with the fewest commons whose rare you have found. It moves the All-rare families row only. c210 (c203 Loop #2 / Advocate #2): the pick has no side effects, so the Menu, Neighbours and the visit bar can show it before you clean */
      const s = Z.visiting ? Z.visiting.real : Z.S, m = me(), d = today(); if (m.tryDay === d) return null; const R0 = s.rares || [], pity = s.pity || {}, open = sp => Z.RARE[sp] && R0.includes(sp) && (pity[sp] || 0) < Z.pityFor(sp) - 1 && s.habs.some(h => h.sp === sp && (h.n || 0) >= 4 && (h.rare || 0) < h.n);
      const j = (s.jobs || []).find(q => q.k === 'rarebreed' && q.sp && open(q.sp)), h = j ? null : s.habs.filter(q => open(q.sp)).sort((a, b) => (a.n - (a.rare || 0)) - (b.n - (b.rare || 0)) || a.id - b.id)[0]; return j ? j.sp : h ? h.sp : null; },
    tryUsed() { return me().tryDay === today(); },
    rareTry() { const sp = Z.social.rarePick(); if (!sp) return null; const s = Z.visiting ? Z.visiting.real : Z.S, pity = s.pity || (s.pity = {}); pity[sp] = Math.min(Z.pityFor(sp) - 1, (pity[sp] || 0) + 1); me().tryDay = today(); return sp; },
    async gift(id) { const r = await A.gift(id); Z.save(); return r; }, /* (gift only stamps the player's social block, which lives on the real zoo; Z.save writes the real zoo during a visit) */
    inbox: () => A.inbox(),
    async claim(ids) { if (Z.visiting) return { coins: 0, cleaned: 0, n: 0 }; /* c159 QA #1: never credit the visited zoo */ const got = await A.claim(ids), s = Z.S; let coins = 0, cleaned = 0;
      for (const g of got) { if (g.kind === 'gift') coins += Math.round(roundOf(s) * .01); else { const k = Math.min(g.n || 1, s.trash.length); s.trash.splice(0, k); cleaned += k; coins += Math.round(roundOf(s) * .0015) * (g.n || 1); } }
      s.coins += coins; Z.save(); Z.checkGrade(); return { coins, cleaned, n: got.length }; },
    rename(name) { const n = String(name || '').replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 20); if (n.length < 3) return { ok: false, err: 'Use 3–20 letters or digits' }; me().name = n; Z.save(); return { ok: true, name: n }; },
  };
})();
