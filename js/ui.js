/* Wildtide Zoo — HUD, menus, placement flow, boot. */
(function (Z) {
  const $ = s => document.querySelector(s), R = Z.R, T = Z.CFG.tile, fmt = n => Z.fmt(n);
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const time = ms => { const s = Math.ceil(ms / 1000); if (s < 60) return s + 's'; const m = Math.floor(s / 60); if (m < 60) return m + 'm' + (s % 60 ? ' ' + (s % 60) + 's' : ''); const h = Math.floor(m / 60); return h + 'h' + (m % 60 ? ' ' + (m % 60) + 'm' : ''); };
  const dur = sec => time(sec * 1000), timeM = ms => time(Math.max(1, Math.ceil(ms / 6e4)) * 6e4); /* whole minutes */
  const perMin = s => s.habs.reduce((t, h) => t + Math.round(Z.SP[h.sp].inc * Z.effN(h) * Z.incomeMult(s) * Z.starMult(h)) / Z.SP[h.sp].cyc * 60, 0);
  let payEv = null; const payTimes = s => { const now = Z.now(), k = Math.floor(now / 1000) + '|' + Z.ver + '|' + s.habs.length; if (payEv && payEv.k === k && payEv.s === s) return payEv.cum; const ev = []; for (const h of s.habs) { const p = Z.SP[h.sp], cyc = p.cyc * 1000, pay = Math.round(p.inc * Z.effN(h) * Z.incomeMult(s) * Z.starMult(h)); if (!(pay > 0) || !(cyc > 0)) continue; let t = Math.max(0, h.last + cyc - now); if (t === 0) { ev.push([0, Z.payNow(h)]); t = cyc; } for (; t <= 3600e3; t += cyc) ev.push([t, pay]); } ev.sort((a, b) => a[0] - b[0]); let g = 0; const cum = ev.map(([t, c]) => [t, g += c]); payEv = { k, s, cum }; return cum; };
  const waitFor = (n, s) => { if (!(n > 0)) return ''; const cum = payTimes(s); if (!cum.length) return ''; let lo = 0, hi = cum.length - 1; if (cum[hi][1] < n) return ' · ~1h+'; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m][1] >= n) hi = m; else lo = m + 1; } return ' · ~' + Math.max(1, Math.ceil(cum[lo][0] / 60000)) + 'm'; }; /* c208 (c203 FTUE #1): every 'Need N more' says how long; c211 (c209 QA #3): from each pen's real paydays over the next hour (an average per minute was 3–6× short after Collect all, when big pens pay every 2 h) */
  const params = new URLSearchParams(location.search);
  Z.noSave = params.has('bot');

  /* ---------- icons ---------- */
  function paintIcons(root) {
    (root || document).querySelectorAll('canvas[data-ic]').forEach(cv => {
      const d = window.devicePixelRatio || 1, w = cv.clientWidth || 24, h = cv.clientHeight || 24;
      cv.width = w * d; cv.height = h * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
      const r = Math.min(w, h) * .42, k = cv.dataset.ic;
      if (k === 'coin') Z.art.coin(c, w / 2, h / 2, r); if (k === 'gem') Z.art.gem(c, w / 2, h / 2, r); if (k === 'heart') Z.art.heart(c, w / 2, h / 2, r * .9); if (k === 'medal') Z.art.medal(c, w / 2, h / 2 + r * .06, r * .98, cv.dataset.tier); /* c161: as big as the coin; c217 (c215 Style #3): the ribbon fits */ if (k === 'spark') Z.art.spark(c, w / 2, h / 2, r);
    });
    { const L = [...(root || document).querySelectorAll('canvas[data-pv]')], step = () => { const t0 = performance.now(); { const vh = innerHeight, near = L.map(cv => { const q = cv.getBoundingClientRect(); return q.bottom < 0 ? -q.bottom : q.top > vh ? q.top - vh : 0; }), o = L.map((cv, i) => [near[i], i, cv]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); L.splice(0, L.length, ...o.map(q => q[2])); } /* c222: what is on screen first (a far card stayed blank) */ while (L.length) { const cv = L.shift(); if (!cv.isConnected) continue; const [k, id, v] = cv.dataset.pv.split(':'); Z.art.preview(cv, k, id, +v || 0); if (L.length && performance.now() - t0 > 20) return requestAnimationFrame(step); } }; step(); } /* c217: portraits fill in over a few frames (the album has 86), so a sheet opens at once */
    sparkle(root || document.body);
  }
  // c217 (c215 Art #1, Slop #1, Style #3): every ✨ in the UI is the game's own drawn spark (the text stays ✨ for readers)
  function sparkle(root) { if (!root || !root.textContent.includes('✨')) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) if (w.currentNode.data.includes('✨') && !/^(SCRIPT|STYLE)$/.test(w.currentNode.parentNode.tagName) && w.currentNode.parentNode.className !== 'spk') L.push(w.currentNode); for (const n of L) { const f = document.createDocumentFragment(); n.data.split('✨').forEach((t, i) => { if (i) { const e = document.createElement('span'); e.className = 'spk'; e.textContent = '✨'; f.append(e); } if (t) f.append(t); }); n.replaceWith(f); } }
  Z.sparkle = sparkle; { const q = document.createElement('canvas'); q.width = q.height = 64; Z.art.spark(q.getContext('2d'), 32, 34, 27); document.documentElement.style.setProperty('--spark', 'url(' + q.toDataURL() + ')'); }
  const coinIc = '<canvas class="ic" data-ic="coin"></canvas>', gemIc = '<canvas class="ic" data-ic="gem"></canvas>';

  /* ---------- HUD ---------- */
  let shown = { coins: -1 };
  function barBtn(s) { /* c215: Collect all / Breed; its own function so a tap can switch it at once */
    const ready = s.habs.length >= (innerWidth < 600 ? 3 : 6) && (s.habs.some(Z.habReady) || (Z.manyNests() && Z.readyNests().length > 0));
    { const cb = $('#collectBtn'), ag = Z.visiting ? [] : Z.nestPlan(), again = ag.length > 0 && (!ready || performance.now() < (hud.againTo || 0)), cost = again ? ag.reduce((t, q) => t + q.cost, 0) : 0, k = again ? 'breed:' + ag.map(q => q.r).join() + ':' + cost : 'all'; /* c215 (c209 Advocate #1): after Collect all the same spot offers the nests' last pairs (first in line for 10 s) */
      cb.hidden = !ready && !again; if (cb.dataset.k !== k) { cb.dataset.k = k; cb.classList.toggle('green', again); cb.classList.toggle('gold', !again); cb.innerHTML = again ? 'Breed ' + coinIc + fmt(cost) + '<span class="minis">' + ag.map(q => `<canvas data-pv="sp:${q.r}"></canvas>`).join('') + '</span>' /* c216: the button shows which animals */ : 'Collect all'; if (again) paintIcons(cb); } }
  }
  function hud() {
    const s = Z.S;
    if (shown.coins !== s.coins && !Z.visiting && !(performance.now() < (R.coinHold || 0))) { const from = hud.coinCur != null && shown.coins >= 0 ? hud.coinCur : shown.coins, to = s.coins; shown.coins = to; /* c189 (c188 QA #3): from the number on screen, not the last target */ /* c184 (c180 Art #2): the pill waits for the first coin to land, then counts up (it jumped to the total while coins were still flying) */
      if (from == null || from < 0 || to < from || (Z.noSave && window.BOT) || document.hidden) { hud.coinTw = (hud.coinTw || 0) + 1; hud.coinCur = to; $('#coins').textContent = fmt(to); } /* c185 (c184 QA #2): a spend cancels a running count-up; no count-up at boot */ else { const t0 = performance.now(), id = (hud.coinTw = (hud.coinTw || 0) + 1), step = () => { if (hud.coinTw !== id) return; const k = Math.min(1, (performance.now() - t0) / 450), e = 1 - (1 - k) * (1 - k); hud.coinCur = Math.round(from + (to - from) * e); $('#coins').textContent = fmt(hud.coinCur); if (k < 1) requestAnimationFrame(step); }; step(); } }
    $('#gems').textContent = s.gems; $('#lvl').textContent = s.lvl;
    $('#xpfill').style.width = Math.min(100, s.xp / Z.xpNeed(s.lvl) * 100) + '%';
    if (Z.activeGoals().some(g => g.id === 'g5')) { const on = q => { const p = R.toScreen((q.x + .5) * T, (q.y + .5) * T); return p.x > 40 && p.x < innerWidth - 40 && p.y > Math.min(120, innerHeight * .2) && p.y < innerHeight - Math.min(140, innerHeight * .25); }; /* c173 (c172 QA #3): the band scales with short screens */ if (!s.trash.length || (!s.trash.some(on) && !(performance.now() - (hud.lessonAt || -1e9) < 1e4))) { hud.lessonAt = performance.now(); const old = s.trash.slice(), w = R.toWorld(innerWidth / 2, innerHeight / 2); s.trash = []; if (!Z.spawnTrashNear(w.x / T, w.y / T, (x, y) => on({ x, y })) || (old.length && !s.trash.some(on))) s.trash = old.length ? old : s.trash; else if (old.length && old[0].x === s.trash[0].x && old[0].y === s.trash[0].y) s.trash = old; } /* c173: only a spot in view; otherwise the piece stays */ /* c169 (c168 QA #3): a piece out of view moves into view (at most every 10 s), still one piece */ const lh = R.litterHint, keep = lh && s.trash.some(q => q.x === lh.x && q.y === lh.y && on(q)); if (!keep) { const c = R.toWorld(innerWidth / 2, innerHeight / 2), tr = s.trash.filter(on).sort((a, b) => Math.hypot(a.x * T - c.x, a.y * T - c.y) - Math.hypot(b.x * T - c.x, b.y * T - c.y))[0] || s.trash[0]; if (tr && !(lh && lh.x === tr.x && lh.y === tr.y)) R.litterHint = { x: tr.x, y: tr.y, t0: performance.now() }; } } // the litter goal can be done right away: one piece, marked (c168 (c165 FTUE #2): it no longer adds a piece each time you pan away)
    { const sp = Z.spotOpen(s) && Z.spotlight(s), b = $('#spotBtn'); b.hidden = !sp; const ph = innerWidth < 600, key = sp + (ph ? '|p' : ''); if (sp && b.dataset.sp !== key) { b.dataset.sp = key; b.textContent = ph ? '☀ ' + Z.SP[sp].name /* c127 (c125 FTUE #2): short on phones, off the goal card */ : '☀ Today: ' + Z.SP[sp].name + (Z.spotStar() ? ' · star −20%' : ' · +' + fmt(Z.spotBonus(Z.S.habs.find(q => q.sp === sp)))); /* c105 Slop #3: a sun for today's bonus animal, not a star */ } } // c72: today's Spotlight
    { const gi = Z.gradeBest(s), nm = Z.GRADES[gi], tier = Z.gradeTier(gi), ic = $('#appealBtn canvas'); if (shown.grade !== nm) { $('#appeal').textContent = nm; shown.grade = nm; } if (ic.dataset.tier !== tier) { ic.dataset.tier = tier; paintIcons($('#appealBtn')); } const A = Z.GRADE_AT, best = Math.max(s.gradePts || 0, A[gi]), w = gi + 1 < A.length ? Math.max(0, Math.min(1, (best - A[gi]) / (A[gi + 1] - A[gi]))) : 1, pc = Math.round(w * 100) + '%'; if (shown.gbar !== pc) { shown.gbar = pc; $('#gbarFill').style.width = pc; } } /* c167 (c165 Loop #1): a thin bar to the next step */ /* c155 (owner): the HUD pill is the zoo grade (appeal is one of its parts, in the sheet) */
    if (Z.social && !Z.visiting && s.lvl >= 4 && !(performance.now() - (hud.inboxAt || -1e9) < 3e5)) { hud.inboxAt = performance.now(); Z.social.inbox().catch(() => {}); } /* c161: the day's gifts arrive without opening the panel (every 5 min) */
    { const mb = $('#menuBtn'), tr = !Z.visiting && Z.social && Z.social.rarePick && s.lvl >= 4 && (s.social || {}).seenDay !== Z.zooDay() && !!Z.social.rarePick(); if (mb.classList.contains('has-try') !== !!tr) mb.classList.toggle('has-try', !!tr); } /* c210 (c203 Loop #2): a gold ✨ while today's rare try is open; c215 (c209 Advocate #2): gone once Neighbours was opened that day, and no red count (Collect all brings the gifts in) */
    barBtn(s);
    $('#shopBtn').classList.toggle('nudge', !s.habs.length && !R.placing);
    const gs0 = Z.activeGoals(), bl = innerWidth < 600 ? gs0.map(g => goalBlocked(g, s)) : gs0.map(() => false), buildNow = innerWidth < 600 ? gs0.findIndex((g, i) => !bl[i] && /^(build|expand)/i.test(g.text)) : -1, stick0 = innerWidth < 600 && hud.top ? gs0.findIndex((g, i) => g.id === hud.top && !bl[i]) : -1, stick = buildNow >= 0 && stick0 >= 0 && /^(reach|own) /i.test(gs0[stick0].text) ? buildNow : stick0 /* c140 FTUE #1: a build you can pay beats a sticky 'Reach level'; c197 (c191 FTUE #1): and any sticky 'Reach …' (appeal, stars, a grade) */, fin = g => { const jb = (s.jobs || []).find(j => j.id === g.id); if (!jb) return false; if (jb.k === 'star') { const h = s.habs.find(q => q.sp === jb.sp); return !!h && (h.stars || 0) < Z.maxStars(h) && Z.starLeft(h) <= s.coins; } if (jb.k === 'fund') { const c = Z.fundCost('mid'); return c > 0 && c <= s.coins; } if (jb.k === 'rarebreed' && jb.sp && (s.rares || []).includes(jb.sp)) return s.builds.some(b => b.t === 'nursery' && b.job && Z.breedLeft(b) === 0 && b.job.a === jb.sp && b.job.b === jb.sp) && ((s.pity || {})[jb.sp] || 0) >= Z.pityFor(jb.sp) - 1; /* c205 (c203 QA #1): a family job finishes now only when a ready nest holds the pair and its rare is sure */ if (jb.k === 'rarebreed' || jb.k === 'breed') return s.builds.some(b => b.t === 'nursery' && (!b.job || Z.breedLeft(b) === 0)); return false; }, jobNow = innerWidth < 600 && buildNow < 0 ? gs0.findIndex((g, i) => g.job && !bl[i] && fin(g)) : -1, open0 = bl.indexOf(false), first0 = stick >= 0 ? stick : !bl[0] ? 0 : open0 >= 0 ? open0 : (i => i >= 0 ? i : bl.map((b, j) => [blockedFor(gs0[j], s), j]).sort((a, b) => a[0] - b[0] || a[1] - b[1])[0][1])(gs0.findIndex(g => g.id === hud.top && !(s.land && /plots/i.test(g.text)))) /* c215 (c209 FTUE #1): when nothing can be done now the card stays, else the goal that opens soonest (it fell back to the first goal and bounced) */, first = jobNow >= 0 && !(gs0[first0] && gs0[first0].job && fin(gs0[first0])) ? jobNow : first0; /* c205: a job that can no longer finish gives the card up too */ /* c203 (c197 Loop #1): late on phones, a job that can finish this check-in takes the one card from a multi-day meter (it repeated 51% of check-ins) */ /* c129 (c128 FTUE #1): on phones the one card shown is one you can act on now (display only); c137 FTUE #2: it stays put until done or blocked */
    const gs = first > 0 ? [gs0[first], ...gs0.filter((g, i) => i !== first)] : gs0; hud.top = gs[0] && gs[0].id; const key = gs.map(g => g.id + (g.prog ? ':' + Math.floor(Math.min(...g.prog(s))) : '') + g.text).join() /* c209: the text too ('sure in N' moves without the count) */ + ($('#goals').classList.contains('open') ? '|open' : '') + '|' + bl.join('');
    if ($('#goals').dataset.k !== key) {
      $('#goals').dataset.k = key;
      $('#goals').innerHTML = gs.map((g, i) => `<button class="goal${i ? ' extra' : ''}" data-goal="${g.id}">${goalText(g)}<small>${[g.r.coins ? '+' + coinIc + fmt(g.r.coins) : '', g.r.gems ? '+' + gemIc + g.r.gems : '' /* c76 Slop #2: icons like the HUD */, g.r.xp && g.r.xp >= Z.xpNeed(Z.S.lvl) * .01 /* c134 Slop #2: XP shown only when it matters */ ? '+' + fmt(g.r.xp) + ' XP' : ''].filter(Boolean).join(' · ')}</small></button>`).join('') + (gs.length > 1 ? `<button class="goal more" data-more="1">${$('#goals').classList.contains('open') ? 'Show fewer' : (gs.length - 1) + ' more goal' + (gs.length > 2 ? 's' : '')}</button>` : ''); paintIcons && paintIcons($('#goals'));
    }
  }

  function goalText(g) { // c131 Slop #1: progress sits where the target number is ('Reach 172/200 habitat stars'), not after it again
    const t = esc(g.text); if (!g.prog) return t; const [c, n] = g.prog(Z.S); if (!(n > 1 && c < n)) return t;
    const gp = `<b class="gp">${fmt(Math.min(c, n))}/${fmt(n)}${/^reach level/i.test(g.text) ? ' XP' : ''}</b>` /* c138 (c137 FTUE #3): a level goal's numbers are XP */, re = new RegExp('(^| )' + n + '(?= |$)'); return re.test(t) ? t.replace(re, '$1' + gp) : t + ' ' + gp;
  }
  function savingFor(s) { /* c175 (c172 FTUE #1): a Build or Expand goal on the list that is open at this level but not paid for yet: [name, price] */
    const all = []; for (const q of Z.activeGoals()) { const t = q.text.toLowerCase(), m = t.match(/^build an? (.+?) (habitat|tank)$/), sp = m && Z.SPECIES.find(p => p.name.toLowerCase() === m[1]);
      if (sp && sp.lvl <= s.lvl && !Z.count(s, sp.id)) all.push([sp.name, Z.habCost(sp.id), Z.habCost(sp.id) <= s.coins, sp.zone, sp.id]);
      if (/^expand/.test(t) && !s.land) all.push(['Expand', Z.chunkInfo().cost, Z.chunkInfo().cost <= s.coins, 'expand']); } /* c181 (c180 QA #3): every open, unpaid Build/Expand goal, and whether it can be paid now */
    return all.sort((a, b) => a[1] - b[1])[0]; /* c202 (c197 FTUE #2): the cheapest one */
    return null; }
  function blockedFor(g, s) { // c215: ms until a blocked goal can be acted on (Infinity: unknown or over an hour)
    const t = g.text.toLowerCase(), ms = n => { if (!(n > 0)) return 0; const e = payTimes(s).find(q => q[1] >= n); return e ? e[0] : Infinity; }, m = t.match(/^build an? (.+?) (habitat|tank)$/), sp = m && Z.SPECIES.find(p => p.name.toLowerCase() === m[1]), bd = Z.BUILDINGS.find(q => t === 'build the ' + q.name.toLowerCase());
    if (sp && sp.lvl <= s.lvl) return ms(Z.habCost(sp.id) - s.coins); if (bd) return ms(Z.bdCost(bd) - s.coins);
    if (/expand|plots/.test(t)) return Math.max(Z.landLeft(), ms(Z.chunkInfo().cost - s.coins));
    if (/^collect coins/.test(t)) return s.habs.length ? Math.min(...s.habs.map(Z.habLeft)) : Infinity;
    { const hy = Z.SPECIES.find(p => p.hybrid && t.includes(p.name.toLowerCase())), par = hy && Z.count(s, hy.id) < 2 && /breed|family/.test(t) && Z.HYBRIDS.find(x => x.r === hy.id); if (par && [par.a, par.b].some(k => !Z.count(s, k))) return Infinity; } /* c223: a missing parent is no timer */
    if (/breed|bab(y|ies)|rare/.test(t)) { const ns = s.builds.filter(b => b.t === 'nursery'); return ns.length ? Math.min(...ns.map(Z.breedLeft)) : Infinity; }
    return Infinity; }
  function goalBlocked(g, s) { // c129: a goal the player can't act on right now
    if (/album/i.test(g.text) && !g.job) return !Z.SPECIES.some(p => !p.hybrid && p.lvl <= s.lvl && !s.album.includes(p.id) && Z.habCost(p.id) <= s.coins); /* c182: the album card waits while no new animal can be bought */
    if (g.id === 'g5b') { const n = nextPoint(s, Z.gradeParts(s)); return !n || n[0] === 'wait' || (n[0] !== 'clean' && n[2] > s.coins); } /* c169 (c168 FTUE #2): the grade goal never holds the phone card while its next point can't be paid */
    const t = g.text.toLowerCase(), m = t.match(/^build an? (.+?) (habitat|tank)$/), sp = m && Z.SPECIES.find(p => p.name.toLowerCase() === m[1]);
    { const named = Z.SPECIES.filter(p => t.includes(p.name.toLowerCase())), hy = named.find(p => p.hybrid), par = hy && Z.HYBRIDS.find(x => x.r === hy.id); if (named.some(p => p.lvl > s.lvl) || (par && /breed|family/.test(t) && Z.count(s, hy.id) < 2 /* c225 (c224 QA): two of them can breed */ && [par.a, par.b].some(k => !Z.count(s, k)))) return true; } // c131 Loop #1: a goal naming an animal (or a crossbreed parent) above your level
    if (sp) return !Z.count(s, sp.id) && Z.habCost(sp.id) > s.coins;
    if (/expand|plots/.test(t)) return !!s.land || Z.chunkInfo().cost > s.coins; /* c149 FTUE #1: a plot being built is not something to do now ('Own 8 plots' held the phone card for 6 min) */
    if (/^collect coins/.test(t)) return !s.habs.some(Z.habReady);
    if (g.job && /trophy$/.test(t)) return Z.decorCost({ gstat: 1 }) > s.coins; /* c222 */
    { const bd = Z.BUILDINGS.find(q => t === 'build the ' + q.name.toLowerCase()); if (bd) return !Z.bdOwned(bd.id) && Z.bdCost(bd) > s.coins; } // c137 FTUE #1
    if (/appeal|tree|bench/.test(t) && !g.job) return !Z.DECOR.some(d => !d.wild && !d.gems && d.lvl <= s.lvl && d.cost <= s.coins && !(d.max && s.decor.filter(q => q.t === d.id).length >= d.max) && (!/tree/.test(t) || d.id === 'tree') && (!/bench/.test(t) || d.id === 'bench')); // c131 FTUE #1: decor goals need an affordable piece
    if (/^reach level/.test(t) && innerWidth < 600 && (sv => sv && !sv[2])(savingFor(s))) return true; /* c175: on phones the one card stays on what you are saving for */
    if (/^reach level/.test(t)) return !s.habs.some(h => !Z.SP[h.sp].hybrid && h.n < Z.BUY_MAX && Z.animalCost(h.sp) <= s.coins) && !Z.SPECIES.some(p => !p.hybrid && p.lvl <= s.lvl && !Z.count(s, p.id) && Z.habCost(p.id) <= s.coins);
    if (/breed|bab(y|ies)|rare/.test(t) && !g.job) { const ns = s.builds.filter(b => b.t === 'nursery'); return !ns.length || ns.every(b => b.job && Z.breedLeft(b) > 0); } /* c137 FTUE #1: no Nursery yet = blocked */
    return false;
  }
  /* ---------- toasts ---------- */
  const heldToasts = [];
  function toast(msg, cls, key) {
    if (Z.visiting && key === 'reply') return; /* c209 (c203 Slop #2): a reply to a tap is dropped in a visit, not held for later */
    if (Z.visiting && cls !== 'bad') { if (heldToasts.length < 3) heldToasts.push([msg, cls, key]); return; } /* c165: your own zoo's news waits until you are back */
    // one toast at a time (c18 Slop/Art: three stacked toasts covered the zoo); the rest wait in a short queue, stale ones are dropped
    (Z.toastLog || (Z.toastLog = [])).push(msg.length); // slop meter: every toast the game asks for
    const q = toast.q || (toast.q = []), now = performance.now();
    for (let i = q.length - 1; i >= 0; i--) if (q[i].msg === msg || (key && q[i].key === key)) q.splice(i, 1);
    const shown = toast.cur;
    if (cls === 'bad' || key === 'reply' || (shown && ((key && shown.key === key) || shown.msg === msg))) { /* c209: a reply to a tap shows at once */ q.unshift({ msg, cls, key, at: now }); return toastNext(); } // errors and same-kind updates show at once
    q.push({ msg, cls, key, at: now });
    if (!toast.busy) { toast.busy = true; clearTimeout(toast.tm); toast.tm = setTimeout(toastNext, 0); } else /* c45: wait one tick so a burst is summarised, not shown oldest-first */ if (shown && now - shown.at > 700) { clearTimeout(toast.tm); toast.tm = setTimeout(toastNext, 500); } // something waits: cut the visible one short
  }
  function toastNext() {
    clearTimeout(toast.tm); const q = toast.q, now = performance.now();
    while (q.length && q[0].cls !== 'bad' && !q[0].sum && now - q[0].at > (q.length > 1 ? 2500 : 5000)) q.shift(); /* stale toasts are dropped; errors and the summary never (c29, c45) */
    const t = q.shift(); const box = $('#toasts'); box.textContent = ''; if (!t) { toast.busy = false; toast.cur = null; return; } toast.busy = true; t.at = now; toast.cur = t;
    const el = document.createElement('div'); el.className = 'toast ' + (t.cls || ''); el.textContent = t.msg; sparkle(el); if (t.key) el.dataset.key = t.key; box.appendChild(el);
    toast.tm = setTimeout(toastNext, q.length ? 1500 : 2600);
  }
  Z.toast = toast;

  /* ---------- sheet ---------- */
  let sheetRefresh = null;
  let openedAt = 0;
  /* c137 Slop #2: the old grown-up toast queue is gone */
  function open(html, refresh) {
    openedAt = performance.now();
    $('.panel').classList.toggle('shop', html.startsWith('<h2>Shop</h2>')); /* c64 FTUE #3 */
    $('#sheet').classList.toggle('hab', /^<div class="hero"><canvas data-pv="(sp|rare):/.test(html)); /* c128 QA #1: habitat panels only, not decor */ /* c127 (c125 Art #2): the world stays bright behind a habitat panel, so its feedback shows */
    $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; paintIcons($('#sheetBody')); sheetRefresh = refresh || null;
  }
  function markSeen() { if (shopOpen) Z.SPECIES.forEach(p => { if (p.lvl <= Z.S.lvl) seen.add(p.id); }); shopOpen = false; }
  function close() { if (R.padB) { if (R.liftY != null && !R.dragSince && R.cam.z === R.liftZ) { R.cam.y = R.liftY; if (R.liftX != null) R.cam.x = R.liftX; } R.padB = 0; R.liftY = null; R.liftX = null; R.clampCam(); } /* c140 QA #1: the view drops back when the panel closes */ nursery.all = 0; shop.tro = null; markSeen(); $('#sheet').hidden = true; sheetRefresh = null; R.selected = null; flushLevel(); }
  Z.closeSheet = close;
  $('#sheet').addEventListener('click', e => { const t = e.target.closest('[data-close]'); if (t && (t.classList.contains('x') || performance.now() - openedAt > 400)) close(); }); // the X always works; the scrim ignores the opening tap's ghost click
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#sheet').hidden) close(); else if (R.placing) cancelPlace(); } });

  /* ---------- shop ---------- */
  let shopTab = 'land', shopOpen = false;
  const seen = new Set();
  function shop(tab) {
    if (Z.visiting) return; /* c163 */
    if (tab && tab !== shopTab) markSeen();
    shopTab = tab || shopTab; const s = Z.S;
    const zoneEmpty = z => Z.SPECIES.filter(p => p.zone === z).every(p => Z.pensOf(s, p.id) >= Z.MAX_PENS) && !Object.entries(s.inv).some(([id, k]) => k > 0 && Z.SP[id] && Z.SP[id].zone === z); /* c137 Slop #1: a tab with nothing left in it is not shown */
    if ((shopTab === 'land' || shopTab === 'ocean') && zoneEmpty(shopTab)) shopTab = 'decor';
    const narrow = innerWidth < 600, tabs = [['land', 'Animals'], ['ocean', 'Sea'], ['decor', 'Decor'], ['build', 'Build']].filter(([k]) => !((k === 'land' || k === 'ocean') && zoneEmpty(k)));
    let cards = '';
    const inv = Object.entries(s.inv).filter(([, n]) => n > 0);
    if (inv.length && (shopTab === 'land' || shopTab === 'ocean')) {
      cards += inv.filter(([id]) => Z.SP[id].zone === shopTab).map(([id, n]) => `<div class="card new"><canvas data-pv="sp:${id}"></canvas><b>${esc(Z.SP[id].name)}</b><div class="meta">From the Nursery · ×${n}</div>${(h => h ? `<button class="go" data-add="${h.id}" data-free="1">Move in</button>` : '')(s.habs.find(h => h.sp === id && h.n < Z.habCap(h))) || (Z.noRoom(id) || Z.pensOf(s, id) >= Z.MAX_PENS ? `<button class="go" data-release-inv="${id}">Release · +${fmt(Z.releaseValue(id))}</button>` : `<button class="go" data-place-inv="${id}">Build habitat · ${fmt(Z.penFee(id))}</button>`)}</div>`).join('');
    }
    if (shopTab === 'land' || shopTab === 'ocean') {
      const list = Z.SPECIES.filter(p => p.zone === shopTab && !p.hybrid).sort((a, b) => (Z.pensOf(s, a.id) >= Z.MAX_PENS) - (Z.pensOf(s, b.id) >= Z.MAX_PENS) || a.lvl - b.lvl || a.cost - b.cost) /* built ones go last */, nextL = (list.find(p => p.lvl > s.lvl) || {}).lvl, later = list.filter(p => p.lvl > nextL).length; // locked: only the next level's animals are shown (c29 Slop)
      const built = Z.SPECIES.filter(p => p.zone === shopTab && Z.pensOf(s, p.id) >= Z.MAX_PENS).length; /* c49 QA #3: owned crossbreeds count too */ /* c39 Slop: built species leave the shop (one each); one card points to the Album */
      cards += list.filter(p => !(p.lvl > nextL) && Z.pensOf(s, p.id) < Z.MAX_PENS).map(p => {
        const lock = p.lvl > s.lvl, cost = Z.habCost(p.id), maxed = Z.pensOf(s, p.id) >= Z.MAX_PENS, poor = cost > s.coins, isNew = !lock && !seen.has(p.id) && p.lvl === s.lvl;
        return `<div class="card ${lock ? 'locked' : ''} ${isNew ? 'new' : ''}">${lock ? `<span class="lock">Level ${p.lvl}</span>` : ''}
          <canvas data-pv="sp:${p.id}"></canvas><b>${esc(p.name)}</b>
          <div class="meta">+${fmt(p.inc)} · ${dur(p.cyc)}</div>
          <div class="price">${coinIc}${fmt(cost)}</div>
          ${lock ? '' : `<button class="act" data-buy-sp="${p.id}" ${poor || maxed ? 'disabled' : ''}>${maxed ? 'Built' : poor ? 'Need ' + fmt(cost - s.coins) + (waitFor(cost - s.coins, s) || ' more') : 'Buy'}</button>`}</div>`;
      }).join('');
      if (later) cards += `<div class="card locked more"><b>+${later} more</b><div class="meta">from level ${nextL + 1}</div></div>`;
      /* c137 (c134 Slop #3): no 'N built · in your album' filler card (the Menu album lists them) */
      const hy = Z.SPECIES.filter(p => p.zone === shopTab && p.hybrid);
      if (hy.length && s.builds.some(b => b.t === 'nursery')) cards += hy.filter(p => Z.pensOf(s, p.id) < Z.MAX_PENS && p.lvl <= s.lvl + 2 /* c91 QA #2 / Slop #2: late crossbreeds only near their level */).map(/* c48 Slop #2: crossbreed teasers only once there is a Nursery */p => { const h = Z.HYBRIDS.find(q => q.r === p.id); return `<div class="card locked"><span class="lock">Nursery</span><canvas data-pv="sp:${p.id}"></canvas><b>${esc(p.name)}</b><div class="meta">${s.album.includes(p.id) ? esc(Z.SP[h.a].name) + ' + ' + esc(Z.SP[h.b].name) : esc(h.hint)}</div></div>`; }).join('');
    }
    let moreTro = 0; if (shopTab === 'decor') cards = (() => { const cap = d => !!(d.max && s.decor.filter(q => q.t === d.id).length >= d.max) /* c91 Slop #1: a boolean, so the sort works */, all = Z.DECOR.filter(d => !d.wild && !d.gstat), nl = all.filter(d => d.lvl > s.lvl).sort((a, b) => a.lvl - b.lvl)[0], gs = Z.DECOR.filter(d => d.gstat && !cap(d) && Z.statueOpen(d.gstat)) /* c151: gold statues of all-rare families first */; const pick = gs.find(d => d.id === shop.tro) || gs[0], some = shop.tro === 'all' ? gs : pick ? [pick] : []; moreTro = gs.length - some.length; return all.filter(d => d.lvl <= s.lvl && !cap(d)).concat(nl ? [nl] : []).concat(some); })() /* c224 (c221 Slop #1): decor first, one Trophy, the rest behind one card (42 trophies pushed the first Buy 5,575 px down) */ /* c137 Slop #1: capped decor is not listed (Move/Sell by tapping it on the map) */.map(d => { /* c91 Slop #2 (c88): open items first, capped last, only the next locked one */
      const lock = d.lvl > s.lvl && !d.gstat, dc = Z.decorCost(d), poor = dc > s.coins || (d.gems || 0) > s.gems;
      return `<div class="card ${lock ? 'locked' : ''}">${lock ? `<span class="lock">Level ${d.lvl}</span>` : ''}<canvas data-pv="decor:${d.id}:${Z.R.decorVar({ t: d.id, id: s.nextId })}"></canvas><b>${esc(d.name)}</b>${d.gstat ? '' : ({ bin: 'No litter nearby', sweeper: 'Sweeps litter nearby' })[d.id] ? `<div class="meta">${({ bin: 'No litter nearby', sweeper: 'Sweeps litter nearby' })[d.id]}</div>` /* c157 (c156 QA #2): say what they do */ : Z.appeal(s) >= Z.appealNeed(s) || !d.appeal ? '' /* c93 Slop #3: appeal is maxed, the number means nothing */ : `<div class="meta">+${d.appeal} appeal</div>`}<div class="price">${d.gems ? gemIc + d.gems : coinIc + fmt(dc)}</div>${lock ? '' : `<button class="act" data-buy-decor="${d.id}" ${lock || poor || (d.max && s.decor.filter(q => q.t === d.id).length >= d.max) ? 'disabled' : ''}>${lock ? 'Level ' + d.lvl : d.max && s.decor.filter(q => q.t === d.id).length >= d.max ? 'All ' + d.max + ' placed' : poor ? (d.gems ? 'Need ' + (d.gems - s.gems) + ' gems' : 'Need ' + fmt(dc - s.coins) + (waitFor(dc - s.coins, s) || ' more')) : 'Buy'}</button>`}</div>`;
    }).join('');
    if (moreTro > 0) cards += `<div class="card more"><b>+${moreTro} ${moreTro > 1 ? 'Trophies' : 'Trophy'}</b><button class="ghost" data-more-tro="1">Show</button></div>`;
    if (shopTab === 'build') cards = Z.BUILDINGS.map(d => {
      const lock = d.lvl > s.lvl, own = Z.bdOwned(d.id), have = own >= Z.bdMax(d), nx = Z.bdNext(d), cost = Z.bdCost(d), poor = cost > s.coins;
      return `<div class="card ${lock ? 'locked' : ''}">${lock ? `<span class="lock">Level ${d.lvl}</span>` : ''}<canvas data-pv="build:${d.id}"></canvas><b>${esc(d.name)}${own && cost ? ' ' + (own + 1) : own > 1 ? ' ×' + own : ''}</b><div class="meta">${esc(d.desc || '')}</div>${cost ? `<div class="price">${coinIc}${fmt(cost)}</div>` : ''}${lock ? '' : `<button class="act" data-buy-build="${d.id}" ${lock || have || poor ? 'disabled' : ''}>${lock ? 'Level ' + d.lvl : have ? (nx ? 'Level ' + nx : 'Built') : poor ? 'Need ' + fmt(cost - s.coins) + (waitFor(cost - s.coins, s) || ' more') : 'Buy'}</button>`}</div>`;
    }).join('');
    open(`<h2>Shop</h2>
      <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" aria-selected="${k === shopTab}" data-tab="${k}">${n}</button>`).join('')}</div>
      <div class="grid">${cards}</div>`, () => shop());
    shopOpen = true;
  }
  $('#sheetBody').addEventListener('click', e => {
    const b = e.target.closest('button, .card[data-menu]') || (e.target.closest('.card') && e.target.closest('.card').querySelector('button[data-buy-sp]:not([disabled]), button[data-buy-decor]:not([disabled]), button[data-buy-build]:not([disabled]), button[data-more-tro]')); /* c73 FTUE #3: the whole card is a tap target */ if (!b || b.disabled) return;
    const d = b.dataset; if (d.moreTro) { shop.tro = 'all'; shop(); return; }
    if (d.tab) return shop(d.tab);
    if (d.buySp) { R.placing = true; close(); const p = Z.SP[d.buySp]; R.startPlacing({ kind: 'hab', sp: p.id, w: p.w, h: p.h, zone: p.zone, label: p.name, price: fmt(Z.habCost(p.id)) }); return showPlace(); }
    if (d.releaseInv) { Z.releaseInv(d.releaseInv); return shop(); }
    if (d.fund) { const r = Z.donate(d.fund); if (!r.ok) /* c57 Slop: the row already shows the XP */ toast(r.err || 'Not enough coins'); else if (r.grew) { toast(Z.DC[r.grew.t].name + ' grows'); } return wildPanel(); }
    if (d.menu) return menu();
    if (d.social) return socialPanel();
    if (d.visit) { if (Z.social.loading) return; flushLevel.hold = true; close(); setTimeout(() => { flushLevel.hold = false; }, 0); /* c166: the queued moment waits for Back */ document.body.classList.add('visiting'); Z.social.visit(d.visit).then(r => { if (!r.ok) { toast(r.err, 'bad'); if (!Z.visiting) document.body.classList.remove('visiting'); } }); return; } /* c159 QA #1: the bar hides at once, so no second Visit can start while one loads */
    if (d.npnext) { close(); gradePanel(); setTimeout(() => { const b = $('#sheetBody [data-groute].act'); if (b) b.classList.add('pulse'); }, 50); return; } /* c176 (c172 Loop #1): the gap to the zoo above you, and the way to close it */
    if (d.claim2) { const br = b.getBoundingClientRect(); Z.social.inbox().then(l => Z.social.claim(l.map(q => q.id))).then(r => { if (r.n) { R.flyTo('coinPill', 'flycoin', br.left + br.width / 2, br.top + br.height / 2, 8); R.pillFloat('coinPill', '+' + fmt(r.coins), 650, r.coins); if (r.cleaned) toast(r.cleaned + ' litter cleaned for you', 'gold'); } hud(); socialPanel(); }); return; } /* c167: coins fly from Claim */
    if (d.rename) { const v = $('#zooName') && $('#zooName').value, r = Z.social.rename(v); toast(r.ok ? 'Renamed' : r.err, r.ok ? 'good' : 'bad'); return socialPanel(); }
    if (d.grade) return gradePanel();
    if (d.groute) return gradeRoute(d.groute);
    if (d.hunt) { const ns = Z.S.builds.filter(b => b.t === 'nursery'), n = ns.find(b => !b.job) || ns.find(b => Z.breedLeft(b) === 0); if (!ns.length) return shop('build'); if (Z.count(Z.S, d.hunt) < 2) { const own = Z.S.habs.find(h => h.sp === d.hunt); if (own) { R.selected = own; { habPanel(own); showPen(own); return; } } const p = Z.SP[d.hunt]; shop(p.zone); const c = $('#sheetBody [data-buy-sp="' + d.hunt + '"]'); if (c) c.closest('.card').classList.add('pulse'); return; } /* c64 QA #2: build or fill first */ if (!n) return toast('All nests busy · ' + timeM(Math.min(...ns.map(b => Z.breedLeft(b)))), 'good', 'reply') /* c216 (c215 Slop #2): one wording */; bsel = Z.count(Z.S, d.hunt) >= 2 ? [d.hunt, d.hunt] : []; return nursery(n); }
    if (d.sound) { Z.sfx.set(!Z.sfx.on); return menu(); }
    if (d.collectAll) { collectNow(); return sheetRefresh && sheetRefresh(); }
    if (d.wild) return wildPanel();
    if (d.placeInv) { R.placing = true; close(); const p = Z.SP[d.placeInv]; R.startPlacing({ kind: 'inv', sp: p.id, w: p.w, h: p.h, zone: p.zone, label: p.name, price: fmt(Z.penFee(p.id)) }); return showPlace(); }
    if (d.buyDecor) { const fromGoal = !!b.closest('.card.pulse'); R.placing = true; close(); const p = Z.DC[d.buyDecor]; R.startPlacing({ kind: 'decor', fromGoal, decor: p.id, w: p.w, h: p.h, zone: 'land', label: p.name, price: p.gems ? gemIc + p.gems : fmt(Z.decorCost(p)) }); return showPlace(); }
    if (d.buyBuild) { R.placing = true; close(); const p = Z.BD[d.buyBuild]; R.startPlacing({ kind: 'build', build: p.id, w: p.w, h: p.h, zone: 'land', label: p.name, price: fmt(Z.bdCost(p)) }); return showPlace(); }
    if (d.allpairs) { nursery.all = 1; return sheetRefresh && sheetRefresh(); }
    if (d.moreHab) { for (const q of b.parentNode.querySelectorAll('[data-sell],[data-move]')) q.hidden = false; b.hidden = true; return; } /* c122 Advocate #3: Sell is one tap further */
    if (d.chip) { const h = Z.S.habs.find(q => q.id === +d.chip), r = Z.chipIn(+d.chip, Math.floor(Math.min(Z.S.coins, Z.starLeft(h)))); /* c125 (c122 Slop #1): puts in what the button says, so 'Need N more' and the toast agree */ if (!r.ok) toast(r.err, 'bad'); else toast('Next ★: ' + fmt(r.left) + ' coins left', 'good', 'chip'); /* toasts are plain text */ return habPanel(h); } /* c99 Loop #1 */
    if (d.upgrade) { if (performance.now() - (toast.upAt || 0) < 600) return; toast.upAt = performance.now(); const h = Z.S.habs.find(q => q.id === +d.upgrade), r = Z.upgradeHab(+d.upgrade); if (!r.ok) toast(r.err, 'bad'); else { const p = Z.SP[h.sp]; R.float((h.x + p.w / 2) * T, h.y * T, '★' + r.stars, '#ffd23f', null, 0, true); const now = performance.now(), cq = R.iso((h.x + p.w / 2) * T, (h.y + p.h / 2) * T), rx = (p.w + p.h) * T * .3, ry = (p.w + p.h) * T * .15; for (let k = 0; k < 8; k++) R.pops.push({ x: cq.x + Math.cos(k / 8 * Math.PI * 2) * rx, y: cq.y + Math.sin(k / 8 * Math.PI * 2) * ry, t0: now + k * 35 }); /* c127 (c125 Art #2): a ring of sparks around the pen on a star buy */ } /* c52 Slop #1: the panel already shows it */ return sheetRefresh && sheetRefresh(); } // 600 ms guard: a double tap no longer buys two stars
    if (d.add) { const r = Z.addAnimal(+d.add, d.free === '1'); if (!r.ok) toast(r.err, 'bad'); return sheetRefresh && sheetRefresh(); }
    if (d.rushHab) { const r = Z.rushHab(+d.rushHab); if (!r.ok) toast(r.err, 'bad'); return close(); }
    if (d.move) { const [k, id] = d.move.split(':'); close(); return startMove(k, +id); }
    if (d.remove) { Z.sell('decor', +d.remove); return close(); } /* c64 QA #1: wild scenery is removed, not sold */
    if (d.sell) { const [k, id] = d.sell.split(':'); if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = k === 'hab' ? (h => h && ((h.stars || 0) || (h.rare || 0) || (h.starPaid || 0)) ? 'Sell? Stars, rares and coins put in are lost' /* c100 QA #3 */ : 'Tap again to sell')(Z.S.habs.find(q => q.id === +id)) : 'Tap again to sell'; return; } /* c75 Advocate #1: say what selling a habitat loses */ const r = Z.sell(k, +id); if (r.ok) toast('Sold for ' + (r.gems ? r.gems + ' gems' + (r.coins ? ' + ' : '') : '') + (r.coins || !r.gems ? fmt(r.coins) + ' coins' : ''), 'gold'); else toast(r.err, 'bad'); return close(); }
    if (d.chunk) { const r = Z.buyChunk(d.chunk); close(); /* c223: pay first, so a waiting level-up sheet shows the coins you have */ if (r.ok) { const [cx, cy] = r.key.split(',').map(Number); R.centerOn((cx + .5) * Z.CFG.chunk * T, (cy + .5) * Z.CFG.chunk * T); if (innerWidth < 600 && Z.S.habs.length) R.backTo(1400); } if (!r.ok) toast(r.err, 'bad'); return; } /* c119 Slop #2 (c116): the sign already shows the countdown; no duplicate toast */
    if (d.rushLand) { const r = Z.rushLand(); if (!r.ok) toast(r.err, 'bad'); else close(); return; }
    if (d.pick) { breedPick(d.pick); return; }
    if (d.breed) { const r = Z.startBreed(+d.breed, bsel[0], bsel[1]); if (!r.ok) toast(r.err, 'bad'); else bsel = []; return sheetRefresh && sheetRefresh(); }
    if (d.rushBreed) { const r = Z.rushBreed(+d.rushBreed); if (!r.ok) toast(r.err, 'bad'); return sheetRefresh && sheetRefresh(); }
    if (d.breedhab) { const h = Z.S.habs.find(q => q.id === +d.breedhab), ns = Z.S.builds.filter(b => b.t === 'nursery'), n = ns.find(b => b.job && Z.breedLeft(b) === 0) || ns.find(b => !b.job); if (h && n) { bsel = [h.sp, h.sp]; nursery(n); const sb = $('#sheetBody [data-breed]'); if (sb && !sb.disabled) sb.classList.add('pulse'); } return; } /* c146 Advocate #1 */
    if (d.claim || d.again) { const pn0 = $('.panel'); R.claimTop = pn0 ? innerHeight - pn0.offsetHeight : innerHeight; const n0 = Z.S.builds.find(q => q.id === +(d.claim || d.again)); R.claimFrom = n0 ? { x: (n0.x + 1) * T, y: (n0.y + 1) * T, sp: n0.job && n0.job.r, t: performance.now() } : null; } /* c141: where the baby hops from */
    if (d.claim) { const r = Z.claimBaby(+d.claim); if (!r.ok) toast(r.err, 'bad'); if (r.ok && hopSeen(R.claimTop)) return close(); /* c141: the sheet steps aside so the baby's hop to its pen is seen */ return sheetRefresh && sheetRefresh(); }
    if (d.again) { const n = Z.S.builds.find(q => q.id === +d.again), j = n && n.job && { a: n.job.a, b: n.job.b }, r = Z.claimBaby(+d.again); if (!r.ok) { toast(r.err, 'bad'); return sheetRefresh && sheetRefresh(); } if (j) { const r2 = Z.startBreed(+d.again, j.a, j.b); if (!r2.ok) toast(r2.err, 'bad'); } if (hopSeen(R.claimTop)) return close(); return sheetRefresh && sheetRefresh(); } // c134: claim + the same pair again
    if (d.reset) { if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = 'Tap again: erase everything'; return; } Z.reset(); R.visitors = []; close(); toast('New zoo started', 'good'); return; }
    if (d.goShop) { return shop(d.goShop); }
  });

  /* ---------- placement ---------- */
  function showPlace() { $('#placeCancel').textContent = 'Cancel'; $('#placeOk').innerHTML = 'Place' + (R.placing && R.placing.price ? ' · ' + R.placing.price : ''); paintIcons($('#placebar')); /* c220 (c218 Slop #2): the price sits on the button you pay with (the name line cut it off on phones) */ $('#placebar').hidden = false; $('#bar').style.visibility = 'hidden'; updatePlace(); }
  function updatePlace() { const P = R.placing; if (!P) return; $('#placeName').textContent = P.label; }
  function cancelPlace() { R.placing = null; $('#placebar').hidden = true; $('#bar').style.visibility = ''; setTimeout(flushLevel, 900); /* c79 QA #2: the build float lands before the level-up */ }
  function startMove(kind, id) {
    const list = kind === 'hab' ? Z.S.habs : kind === 'decor' ? Z.S.decor : Z.S.builds, o = list.find(q => q.id === id);
    const d = kind === 'hab' ? Z.SP[o.sp] : kind === 'decor' ? Z.DC[o.t] : Z.BD[o.t];
    R.placing = { kind: 'move', mk: kind, obj: o, sp: kind === 'hab' ? o.sp : null, decor: kind === 'decor' ? o.t : null, build: kind === 'build' ? o.t : null, w: d.w, h: d.h, zone: d.zone || 'land', x: o.x, y: o.y, label: 'Move ' + d.name };
    showPlace();
  }
  $('#placeCancel').onclick = cancelPlace;
  $('#placeOk').onclick = () => {
    const P = R.placing; if (!P || (P.lock || 0) > Date.now()) return; let r; /* c61 FTUE #2: a quick double tap no longer buys twice */
    if (P.kind === 'hab') r = Z.buyHabitat(P.sp, P.x, P.y);
    if (P.kind === 'inv') r = Z.buyHabitat(P.sp, P.x, P.y, true);
    if (P.kind === 'decor') r = Z.buyDecor(P.decor, P.x, P.y);
    if (P.kind === 'build') r = Z.buyBuilding(P.build, P.x, P.y);
    if (P.kind === 'move') r = Z.move(P.mk, P.obj.id, P.x, P.y);
    if (!r.ok) return toast(r.err, 'bad');
    if (P.kind !== 'move') { const L0 = { hab: Z.S.habs, inv: Z.S.habs, decor: Z.S.decor, build: Z.S.builds }[P.kind], made = L0[L0.length - 1], pen = P.kind === 'hab' || P.kind === 'inv'; if (made) R.birth(pen ? 'hab' : P.kind, made, P.w, P.h); const now = performance.now() + (pen && R.born && R.born.id === made.id ? R.LAND : 0), cq = R.iso((P.x + P.w / 2) * T, (P.y + P.h / 2) * T); for (let k = 0; k < 3; k++) R.pops.push({ x: cq.x + (k - 1) * T * .6, y: cq.y + (k % 2) * T * .2, t0: now + k * 60 }); if (pen && made) R.bump[made.id] = now; } /* c77 Art #2: a little burst and a hop when something is built */
    if (P.kind === 'hab' || P.kind === 'inv') R.floatBuilt(Z.S.habs[Z.S.habs.length - 1]); else R.float((P.x + P.w / 2) * T, P.y * T, P.kind === 'move' ? 'Moved' : 'Built!', '#ffd23f', null, 0, true);
    if (P.kind === 'decor' && !Z.DC[P.decor].gems && !(P.fromGoal && !Z.activeGoals().some(g => (P.decor === 'tree' ? /tree|appeal/ : P.decor === 'bench' ? /bench|appeal/ : /decor|appeal/) /* c203 (c197 FTUE #3): the piece the appeal route rings keeps 'Another' while the appeal goal is open */.test(g.text.toLowerCase()))) /* c142 (c140 FTUE #2): 'Another' only while a goal still wants this piece (an open bench goal kept offering trees) */ && Z.decorCost(Z.DC[P.decor]) <= Z.S.coins && !(Z.DC[P.decor].max && Z.S.decor.filter(q => q.t === P.decor).length >= Z.DC[P.decor].max)) { const an = { x: P.x + P.w / 2, y: P.y + P.h / 2 }, sk = R.penFront(P.decor, P.w, P.h), s = (sk && Z.findSpot(P.w, P.h, 'land', an, sk)) || Z.findSpot(P.w, P.h, 'land', an); /* c52 QA #3: anchor at the centre */ /* c192: not in a pen's front ring */ if (s) { P.x = s.x; P.y = s.y; P.again = { x: s.x, y: s.y }; P.lock = Date.now() + 500; $('#placeCancel').textContent = 'Done'; $('#placeOk').textContent = 'Another · ' + fmt(Z.decorCost(Z.DC[P.decor])); return; } } // keep placing decor; c45 FTUE #2: say it was placed, and that the next one costs again
    cancelPlace();
  };
  const placeWhy = P => { // why the ghost is red, in plain words
    for (let y = P.y; y < P.y + P.h; y++) for (let x = P.x; x < P.x + P.w; x++) { if (x < 0 || y < 0 || x >= Z.CFG.mapW || y >= Z.CFG.mapH || !Z.unlocked(x, y)) return 'Not your land yet'; if (Z.isWater(x)) return 'This needs dry land'; }
    return 'Something is in the way';
  };
  setInterval(() => { const P = R.placing; if (!P) return; $('#placeOk').disabled = P.ok === false; const h = $('#placeHint'), bad = P.ok === false, txt = bad ? placeWhy(P) : P.again && P.again.x === P.x && P.again.y === P.y ? 'Placed ✓' : 'Drag to move'; if (h.textContent !== txt) h.textContent = txt; h.classList.toggle('bad', bad); }, 120);

  /* ---------- habitat panel ---------- */
  const stars = (n, max) => '<span class="stars">★' + n + '<i>/' + (max || Z.MAX_STARS) + '</i></span>'; /* c107 Slop #2: compact, like the map pill */
  function hopSeen(top0) { // c143 QA #1: the sheet steps aside only when the baby's hop lands on screen above it
    const h = R.hops && R.hops.find(x => performance.now() - x.t0 < 100); if (!h) return false; const q = R.toScreen(h.tx, h.ty), pn = $('.panel'), top = top0 != null ? top0 : pn ? innerHeight - pn.offsetHeight : innerHeight; /* c146 QA #1: measured before the claim re-rendered the sheet */
    if (q.x > 20 && q.x < innerWidth - 20 && q.y > 120 && q.y < top - 20) return true; const p = Z.SP[(Z.S.habs.find(x => x.id === h.hid) || {}).sp]; if (p) toast('Baby ' + p.name + ' ×' + (Z.S.habs.find(x => x.id === h.hid) || {}).n, 'good', 'baby'); return false; }
  function showPen(h) { // c135 (c134 FTUE #1): the pen you tapped stays visible above its panel (phones: the sheet covered it)
    const pn = $('.panel'); if (!pn || !h || !Z.SP[h.sp]) return; const top = innerHeight - pn.offsetHeight, p = Z.SP[h.sp], q = R.toScreen((h.x + p.w / 2) * T, (h.y + p.h / 2) * T);
    R.padB = pn.offsetHeight; if (R.liftY == null) { R.liftY = R.cam.y; R.liftZ = R.cam.z; R.dragSince = false; } if (q.y > top - 40) { const ty = Math.max(120, (165 + top) / 2); R.cam.y += (q.y - ty) / R.cam.z; R.clampCam(); }
    { const hw = (p.w + p.h) * T * .375 * R.cam.z, m = Math.min(innerWidth * .25, hw + 16); if (q.x < m || q.x > innerWidth - m) { if (R.liftX == null) R.liftX = R.cam.x; R.cam.x += (q.x - innerWidth / 2) / R.cam.z; R.clampCam(); } } /* c180 (c176 FTUE #2): a pen half off the side is brought in, not only lifted */
  }
  function habPanel(h) {
    if (!Z.S.habs.includes(h)) return close();
    const p = Z.SP[h.sp], cap = Z.habCap(h), full = h.n >= cap, left = Z.habLeft(h), inv = Z.S.inv[h.sp] || 0;
    const per = Math.round(p.inc * Z.effN(h) * Z.incomeMult(Z.S) * Z.starMult(h)), maxed = h.stars >= Z.maxStars(h), uc = Z.starLeft(h); /* c99: what is left after coins put in */ const starGoal = Z.activeGoals().some(g => /star|★/.test(g.text) && Z.spInText(g.text) === p); /* c149 QA #2 */ /* c122 FTUE #3: the star lesson makes ★ the gold button */
    open(`<div class="hero"><canvas data-pv="${h.rare ? 'rare' : 'sp'}:${p.id}"></canvas><div><h2>${esc(p.name) + (p.zone === 'ocean' ? ' tank' : ' habitat')}</h2>${stars(h.stars || 0, Z.maxStars(h))}
      <div class="stat"><span>×<b>${h.n}</b>/${cap}</span><span>+<b>${fmt(per)}</b> · <b data-left-hab="${h.id}"${left > 0 ? '' : ' data-ready="1"'}>${left > 0 ? time(left) : 'Ready!'}</b></span></div></div></div>
      <div class="meter"><i data-meter-hab="${h.id}" style="width:${(1 - left / (p.cyc * 1000)) * 100}%"></i></div>
      ${h.rare ? `<p class="hint">✨ ${esc(Z.RARE[h.sp].name)} ×${Math.min(h.rare, h.n)} · +50% coins each${h.rare < h.n && h.n >= 2 && chainOpen() ? ' · ' + rareOdds(h.sp) : '' /* c132 */}</p>` : ''}
      ${Z.babies(h) ? `<p class="hint">${Z.babies(h)} growing up (${time(Z.growLeft(h))}) · half pay</p>` : ''}
      ${(() => { const rr = !h.rare && Z.RARE[h.sp] && h.n >= 2 && Z.S.builds.some(b => b.t === 'nursery') && rareOdds(h.sp) !== '1 in 12' ? '✨ ' + rareOdds(h.sp) : '' /* c73 Slop #3: same rule as the Album */, fill = h.n >= Z.BUY_MAX && h.n < cap && !(Z.S.stats.bred > 0) /* c81 Slop #2: only until the first baby */ ? (cap - h.n > 1 ? '3rd & 4th' : '4th') + ' from the Nursery' : ''; return rr || fill ? `<p class="hint">${[fill, rr].filter(Boolean).join(' · ')}</p>` : ''; })()} 
      <div class="row">
        ${(() => { const ns = Z.S.builds.filter(b => b.t === 'nursery'); if (p.hybrid || !ns.length || h.n < 2 || !(h.n < cap || (Z.RARE[h.sp] && !(Z.S.rares || []).includes(h.sp))) || h.n < Z.BUY_MAX) return ''; const free = ns.find(b => !b.job || Z.breedLeft(b) === 0), fee = Z.breedCost(h.sp); /* c146 (c146 Advocate #1): the panel leads to the Nursery while the family can grow */
          return free ? `<button class="act" data-breedhab="${h.id}" ${fee > Z.S.coins ? 'disabled' : ''}>♥ Breed · ${coinIc}${fmt(fee)}</button>` : ''; /* c146 Slop #1: no disabled timer button (nests are busy most of the time) */ })()}
        ${!p.hybrid && h.n < Z.BUY_MAX ? `<button class="${starGoal && !maxed ? 'ghost' : 'act'}" data-add="${h.id}" ${Z.animalCost(h.sp) > Z.S.coins ? 'disabled' : ''}>Add ${esc(p.name)} +${fmt(Math.round(p.inc * Z.incomeMult(Z.S) * Z.starMult(h)))} · ${Z.animalCost(h.sp) > Z.S.coins ? 'Need ' + coinIc + fmt(Z.animalCost(h.sp) - Z.S.coins) + (waitFor(Z.animalCost(h.sp) - Z.S.coins, Z.S) || ' more') : coinIc + fmt(Z.animalCost(h.sp))}</button>` : ''}
        ${maxed ? '' : (() => { const c0 = Z.upgradeCost(h), poor = uc > Z.S.coins, chip = poor && Z.S.lvl >= 19 && Z.S.coins >= Math.max(1000, uc * .05) /* c100: not for a sliver */; /* c128 Slop #1: one star button; when it can't be bought it shows the goal card's 'have/price' and puts coins in (was 2 buttons and 3 numbers) */
          const sv = Z.S.lvl < 10 && !starGoal && savingFor(Z.S), drains = sv && Z.S.coins - uc < sv[1]; /* c220 (c218 FTUE #2): early on, ★ is not the gold button while it would spend the coins a Build or Expand goal needs */
          return `<button class="${(!p.hybrid && h.n < Z.BUY_MAX && !starGoal) || drains ? 'ghost' : 'act'}" ${chip ? `data-chip="${h.id}"` : `data-upgrade="${h.id}"`} ${poor && !chip ? 'disabled' : ''}>★ Upgrade +${fmt(Math.max(1, Math.round(p.inc * Z.effN(h) * Z.incomeMult(Z.S) * .25)))} · ${coinIc}${poor ? fmt(Math.min(c0, (h.starPaid || 0) + Z.S.coins)) + '/' + fmt(c0) : fmt(uc)}</button>`; })() /* c122 Advocate #2: not read as '+2 stars' */}
        ${left > 600000 && Z.S.gems >= Z.rushCost(left) /* c113 Slop #2 */ ? `<button class="ghost" data-rush-hab="${h.id}">Finish now · ${Z.rushCost(left)} gem${Z.rushCost(left) > 1 ? 's' : ''}</button>` : ''}
        <button class="ghost" data-more-hab="1" aria-label="More">…</button><button class="ghost" data-move="hab:${h.id}" hidden>Move</button><button class="ghost" data-sell="hab:${h.id}" hidden>Sell</button> <!-- c128 Slop #2: Move and Sell behind … -->
      </div>
      `, () => habPanel(h));
  }
  /* ---------- nursery ---------- */
  let bsel = [];
  const chainOpen = () => Z.activeGoals().some(g => /rare-colour animals|all rare colours|all-rare famil/.test(g.text)); // c132 (c131 Advocate #1): the week-3 'Own N rare-colour animals' chain is up
  const moreRare = id => Z.RARE[id] && Z.count(Z.S, id) >= 2 && Z.S.habs.some(h => h.sp === id && (h.rare || 0) < h.n); // a pen that can still get a rare-colour animal
  const pickChainPair = kind => { const R0 = Z.S.rares || [], busy = id => Z.S.builds.some(b => b.t === 'nursery' && b.job && b.job.a === id && b.job.b === id); /* c211 (c209 QA #2): never a pair already in a nest; 'rares' = colours not found yet, 'families' = found ones */ const L = Object.keys(Z.RARE).filter(moreRare).filter(id => !busy(id) && (kind === 'rares' ? !R0.includes(id) : kind === 'families' ? R0.includes(id) : true)).sort((a, b) => (Z.pityFor(a) - ((Z.S.pity || {})[a] || 0)) - (Z.pityFor(b) - ((Z.S.pity || {})[b] || 0)) || Z.SP[b].lvl - Z.SP[a].lvl); return L[0]; };
  function breedPick(id) { // one tap = a baby of that animal (both slots); a second, different animal = a crossbreed pair
    if (bsel.length === 2 && bsel[0] === bsel[1] && id !== bsel[0]) bsel = [bsel[0], id]; else bsel = [id, id];
    sheetRefresh && sheetRefresh(); }
  function nursery(n) {
    if (!Z.S.builds.includes(n)) return close();
    let body = '';
    if (n.job) {
      const left = Z.breedLeft(n), r = Z.SP[n.job.r];
      body = `<div class="pair"><div class="slot"><canvas data-pv="sp:${n.job.a}"></canvas></div>+<div class="slot"><canvas data-pv="sp:${n.job.b}"></canvas></div>→<div class="slot"><canvas data-pv="kid:${r.id}"></canvas></div></div>
        <p ${left > 0 ? `data-left-n="${n.id}"` : ''}>${left > 0 ? 'Baby ' + esc(r.name) + ' arrives in <b>' + time(left) + '</b>' : 'Your baby ' + esc(r.name) + ' is here!'}</p>
        <div class="meter"><i data-meter-n="${n.id}" style="width:${(1 - left / n.job.dur) * 100}%"></i></div>
        <div class="row">${left > 0 ? (Z.S.gems < Z.rushCost(left) ? '' /* c103 Advocate #3: no gem button you can't use */ : `<button class="ghost" data-rush-breed="${n.id}">Finish now · ${Z.rushCost(left)} gem${Z.rushCost(left) > 1 ? 's' : ''}</button>`) : (() => { const j = n.job, rr = j && Z.breedResult(j.a, j.b), rh = rr && Z.S.habs.find(q => q.sp === rr), again = j && !Z.canBreed(j.a, j.b) && Z.breedCost(rr) <= Z.S.coins && (j.a === j.b || (rh && rh.n + 1 < Z.habCap(rh) && !((Z.S.inv || {})[rr] > 0))); /* c134 QA #1: a crossbreed only when its baby will have room and none waits in storage */ /* c134 (c131 Advocate #2): claim and restart the same pair in one tap */ return again ? `<button class="go" data-again="${n.id}">Welcome + ♥ Breed · ${coinIc}${fmt(Z.breedCost(Z.breedResult(j.a, j.b)))}</button><button class="ghost" data-claim="${n.id}">Welcome</button>` : `<button class="go" data-claim="${n.id}">Welcome</button>`; })()}</div>`;
    } else {
      const own = Z.ownedSpecies();
      const res = bsel.length === 2 ? Z.breedResult(bsel[0], bsel[1]) : null, err = bsel.length === 2 ? Z.canBreed(bsel[0], bsel[1]) : null;
      body = `${bsel.length ? '' : '<p>Same kind: rare chance · two kinds: crossbreed</p>' /* c91 Slop #1: the rule only until a parent is picked */}
        <div class="pair"><div class="slot">${bsel[0] ? `<canvas data-pv="sp:${bsel[0]}"></canvas>` : 'Parent 1'}</div>+<div class="slot">${bsel[1] ? `<canvas data-pv="sp:${bsel[1]}"></canvas>` : 'Parent 2'}</div>→<div class="slot">${res ? `<canvas data-pv="kid:${res}"></canvas>` : '?'}</div></div>
        ${bsel.length === 2 ? (err ? `<p><b>${esc(err)}</b></p>` : `<p><b>${esc(Z.SP[res].name)}</b> · ${dur(Z.breedTime(res))}</p>${bsel[0] === bsel[1] && Z.RARE[res] ? (k => `<p class="hint">${(hh => hh && hh.n >= Z.habCap(hh) && (hh.rare || 0) >= hh.n ? 'Family all ✨ · goes to a partner zoo' : '✨ ' + rareOdds(res))(Z.S.habs.find(q => q.sp === res))}</p>`)(Z.pityFor(res) - ((Z.S.pity || {})[res] || 0)) /* c140 QA #2 */ : ''}`) : ''}
        <div class="row"><button class="go" data-breed="${n.id}" ${bsel.length === 2 && !err ? '' : 'disabled'}>♥ Breed${res && !err ? ' · ' + coinIc + fmt(Z.breedCost(res)) : ''}</button></div>
        <div class="chips">${(own.length > 12 && !nursery.all ? own.filter(id => bsel.includes(id) || (Z.RARE[id] && !(Z.S.rares || []).includes(id) && Z.count(Z.S, id) >= 2) || (chainOpen() && moreRare(id)) /* c132: chain species stay in the late picker */ || Z.HYBRIDS.some(h => (h.a === id || h.b === id) && Z.SP[h.r].lvl <= Z.S.lvl && Z.count(Z.S, h.r) + (Z.S.inv[h.r] || 0) < 4) || Z.S.habs.some(h => h.sp === id && h.n < Z.habCap(h))) /* c100 Slop #1 (c97): late, only pairs with something to win */ : own).slice().sort((a, b) => (+!!(Z.RARE[b] && !(Z.S.rares || []).includes(b) && Z.count(Z.S, b) >= 2) - +!!(Z.RARE[a] && !(Z.S.rares || []).includes(a) && Z.count(Z.S, a) >= 2))).map((id, i) => `<button class="chip" data-pick="${id}" aria-pressed="${bsel.includes(id)}"><canvas data-pv="sp:${id}"></canvas>${esc(Z.SP[id].name)}${i < 3 && Z.RARE[id] && !(Z.S.rares || []).includes(id) && Z.count(Z.S, id) >= 2 ? ' ✨' : '' /* c91 Slop: ✨ on the top three only */}</button>`).join('') + (own.length > 12 && !nursery.all ? ` <button class="chip" data-allpairs="1">All animals</button>` : '') /* c75 Advocate #3: pairs still missing a rare come first, marked ✨ */ || '<p>Build some habitats first.</p>'}</div>
        ${Z.HYBRIDS.every(h => Z.S.album.includes(h.r)) || !Z.HYBRIDS.some(h => (!Z.S.album.includes(h.r) || bsel.length === 0) && Z.SP[h.r].lvl <= Z.S.lvl + 2) /* c94 QA #3: no empty header */ ? '' : `<h3>Crossbreeds · ${Z.HYBRIDS.filter(h => Z.S.album.includes(h.r)).length}/${Z.HYBRIDS.length} found</h3><p>${Z.HYBRIDS.filter(h => (!Z.S.album.includes(h.r) || bsel.length === 0) && Z.SP[h.r].lvl <= Z.S.lvl + 2).map(h => Z.S.album.includes(h.r) ? esc(Z.SP[h.a].name) + ' + ' + esc(Z.SP[h.b].name) + ' → <b>' + esc(Z.SP[h.r].name) + '</b>' : '<b>' + esc(Z.SP[h.r].name) + '</b> <small>· ' + esc(h.hint) + '</small>').join('<br>')}</p>`}`;
    }
    open(`<h2>Nursery</h2>${body}<div class="row"><button class="ghost" data-move="build:${n.id}">Move</button></div>`, () => nursery(n));
  }
  function gradePanel() { if (Z.visiting) return; /* c155 (owner): what the zoo grade is made of; c157 (c156 council): the best grade, rows as points, each row leads somewhere */
    const s = Z.S, p = Z.gradePoints(s), gi = Z.gradeBest(s), nx = Z.GRADE_AT[gi + 1], parts = Z.gradePoints && Z.gradeParts(s);
    const go = { 'Album': 'animals', 'Rare colours': 'rares', 'Stars': 'stars', 'All-rare families': 'families', 'Appeal': 'appeal', 'Clean': 'clean' };
    open(`<h2>Zoo grade · ${Z.GRADES[gi]}</h2><div class="row" style="justify-content:center"><canvas class="ic" data-ic="medal" data-tier="${Z.gradeTier(gi)}" style="width:64px;height:64px"></canvas></div>
      ${nx != null ? `<p class="hint" style="text-align:center">${Math.max(s.gradePts || 0, p)}/${nx} to ${Z.GRADES[gi + 1]} · +${gemIc}${Z.gradeGems(gi + 1)}</p>` : ''}${(n => n ? `<div class="row" style="justify-content:center"><button class="act" data-groute="${n[0]}">Next point: ${n[1]}</button></div>` : '')(nextPoint(s, parts))}
      ${parts.map(([n, v, w]) => { const got = Math.round(Math.min(1, v) * w * 100), max = Math.round(w * 100), ap = Z.appeal(s), an = Z.appealNeed(s), own = { 'Album': s.album.length + '/' + Z.SPECIES.length, 'Rare colours': (s.rares || []).length + '/' + Object.keys(Z.RARE).length, 'Stars': '★' + Z.totalStars(s), 'All-rare families': Math.round(v * 20) + '/20', /* c194 (c191 QA #3 / Slop #1): a full row reads ✓ (no 21/20); c199 (c197 QA #3): full by the real count, and the bar shows it too (44/45 read ✓ from rounded points) */ 'Appeal': ap >= an ? '✓' : ap + '/' + an, 'Clean': s.trash.length ? s.trash.length + ' litter' : '✓' }[n]; /* c191 (c188 Slop #1): each row shows your own count, the number other screens show; points stay in the header */ return `<button class="row gpart" data-groute="${go[n]}"><span>${n}</span><span class="gbar"><i style="width:${Math.round(Math.min(1, v) * 100)}%"></i></span><b>${Math.min(1, v) >= 1 ? '✓' : own}</b></button>`; }).join('')}`, gradePanel);
  }
  function nextPoint(s, parts) { /* c165 (c162 FTUE #1): the cheapest thing that adds a point, in words */
    const P = Object.fromEntries(parts.map(([n, v, w]) => [n, [Math.round(Math.min(1, v) * w * 100), w * 100]])), need = (n, have, total, add = 1) => { const [pts, max] = P[n]; return pts + add > max ? Infinity : Math.max(1, Math.ceil((pts + add - .5) * total / max - have)); };
    const live = Z.gradePoints(s), best = Math.max(s.gradePts || 0, live); let cleanK = 0, liveC = live; if (s.trash.length) { for (let k = 1; k <= s.trash.length; k++) { const g = Z.gradePoints(Object.assign({}, s, { trash: s.trash.slice(k) })); if (g > best) { cleanK = k; break; } liveC = g; } if (cleanK) return ['clean', 'clean ' + cleanK + ' litter']; } /* c180 (c176 FTUE #1 / c172 Slop #2): litter counts only as far as it adds a point above your best */
    const add = Math.max(1, best + 1 - liveC); /* c181 (c180 QA #2): what the other rows must add (after any litter is cleaned) to pass your best, not always 1 */
    const N = Z.SPECIES.length, a = need('Album', s.album.length, N, add), st = need('Stars', Z.totalStars(s), Z.starCapAt(45), add), r = need('Rare colours', (s.rares || []).length, Object.keys(Z.RARE).length, add), ap = need('Appeal', Z.appeal(s), Z.appealNeed(s), add); /* c169 (c168 QA #2 / FTUE #1 / Econ #3): appeal to the next point, not to the full row */
    const missRare = [...new Set(s.habs.map(h => h.sp))].filter(sp => Z.RARE[sp] && !(s.rares || []).includes(sp)).length, starRoom = s.habs.reduce((n, h) => n + Math.max(0, Z.maxStars(h) - (h.stars || 0)), 0); /* c166 (c165 Econ #1 / QA #3): only what can be done now */
    const hc = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= s.lvl && !s.album.includes(p.id) && !Z.count(s, p.id)).map(p => Z.habCost(p.id)) /* c185 (c184 QA #3): a sold species is still in the album */.sort((x, y) => x - y), sc = Math.min(Infinity, ...s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)).map(h => Z.upgradeCost(h))), cpa = cheapAppeal(s); /* ranked by what it costs in coins */
    const RN = Object.keys(Z.RARE).length, nurs = s.builds.some(b => b.t === 'nursery'), U = { appeal: k => need('Appeal', Z.appeal(s), Z.appealNeed(s), k), animals: k => need('Album', s.album.length, N, k), stars: k => need('Stars', Z.totalStars(s), Z.starCapAt(45), k), rares: k => need('Rare colours', (s.rares || []).length, RN, k) };
    const C = { appeal: k => { const u = U.appeal(k); return u < Infinity && cpa ? Math.ceil(u / cpa.d.appeal) * Z.decorCost(cpa.d) : Infinity; } /* priced in whole pieces */, animals: k => { const u = U.animals(k); return u <= hc.length ? hc.slice(0, u).reduce((n, c) => n + c, 0) : Infinity; }, stars: k => { const u = U.stars(k); return u <= starRoom && sc < Infinity ? u * sc : Infinity; }, rares: k => { const u = U.rares(k); return u <= missRare && nurs ? u * 3 * Math.min(sc, hc[0] || Infinity, 1e15) : Infinity; } };
    const lab = (k, u) => k === 'appeal' ? u + ' appeal' : k === 'animals' ? u + (u > 1 ? ' new animals' : ' new animal') : k === 'stars' ? u + ' more ★' : u + (u > 1 ? ' rare colours' : ' rare colour');
    const al = {}, order = []; let tot = 0; for (let i = 0; i < add; i++) { let bk = null, bd = Infinity; for (const k of Object.keys(C)) { const c0 = al[k] ? C[k](al[k]) : 0, d = C[k]((al[k] || 0) + 1) - c0 + (k === 'rares' ? 1e12 : 0); if (d < bd) { bd = d; bk = k; } } if (!bk) break; if (!al[bk]) order.push(bk); al[bk] = (al[bk] || 0) + 1; } /* c204 (c197 FTUE #1): a plan built a point at a time from the cheapest row; rare colours (hours of breeding) only when nothing else covers a point */
    for (const k of order) tot += C[k](al[k]); const done = order.reduce((n, k) => n + al[k], 0) >= add;
    const opts = done ? [[order[0], order.slice(0, 2).map(k => lab(k, U[k](al[k]))).join(' + '), tot]] : [];
    const nx = nextSpecies(s), wait = nx ? 'Lv ' + nx.lvl + ' · ' + nx.name : null;
    if (s.trash.length) { const o = opts[0]; return ['clean', 'clean ' + s.trash.length + ' litter' + (o ? ' + ' + o[1].split(' + ')[0] : wait ? ' + ' + wait : ''), 0]; } /* c182 (c180 Slop #1): one join, no third clause */ /* the litter only wins back points you had: say what adds the new one (or the level that will) */
    if (opts[0]) return opts[0];
    return nx ? ['wait', wait, 0] : null; /* a level that brings a new animal (an Animals point), not any unlock */
  }
  function nextSpecies(s) { return Z.SPECIES.filter(p => !p.hybrid && p.lvl > s.lvl).sort((x, y) => x.lvl - y.lvl)[0] || null; }
  function cheapAppeal(s) { const ds = Object.values(Z.DC).filter(d => d.appeal > 0 && !d.wild && !d.gstat && !d.gems && Z.decorCost(d) > 0 /* c173 (c172 QA #1): coin decor only (the Rainbow Arch costs gems, 0 coins) */ && (d.lvl || 1) <= s.lvl && !(d.max && s.decor.filter(q => q.t === d.id).length >= d.max)).map(d => ({ d, per: Z.decorCost(d) / d.appeal })).sort((x, y) => x.per - y.per); return ds[0] || null; }
  function gradeRoute(k) { /* c157: a grade row leads to what raises it */
    const s = Z.S;
    if (k === 'wait') { const nu = nextSpecies(s); toast(nu ? nu.name + ' opens at level ' + nu.lvl : 'Every point is taken', 'good', 'reply'); return; }
    if (k === 'clean') { const hs = s.habs, mx = hs.reduce((a, h) => a + h.x, 0) / (hs.length || 1), my = hs.reduce((a, h) => a + h.y, 0) / (hs.length || 1), tr = s.trash.slice().sort((a, b) => (a.x - mx) ** 2 + (a.y - my) ** 2 - ((b.x - mx) ** 2 + (b.y - my) ** 2))[0]; close(); if (tr) { R.centerOn((tr.x + .5) * T, (tr.y + .5) * T); R.litterHint = { x: tr.x, y: tr.y, t0: performance.now() }; } else toast('All clean', 'good', 'reply'); return; }
    if (k === 'appeal') { const c = cheapAppeal(s); if (c && c.d.gstat) shop.tro = c.d.id; shop('decor'); const b = c && $('#sheetBody [data-buy-decor="' + c.d.id + '"]'); if (b) { const cd = b.closest('.card'); cd.classList.add('pulse'); cd.scrollIntoView({ block: 'center' }); } return; } /* c169 (c168 FTUE #1): the cheapest appeal pulses */
    if (k === 'animals') return shop(Z.SPECIES.some(p => !p.hybrid && p.zone === 'land' && p.lvl <= s.lvl && !s.album.includes(p.id) && !Z.count(s, p.id)) ? 'land' : 'ocean');
    if (k === 'stars') { const h = s.habs.filter(h => (h.stars || 0) < Z.maxStars(h)).sort((a, b) => Z.upgradeCost(a) - Z.upgradeCost(b))[0]; close(); if (h) { const ps = Z.SP[h.sp]; R.centerOn((h.x + ps.w / 2) * T, (h.y + ps.h / 2) * T); R.selected = h; Z.emit('ui:hab', h); setTimeout(() => { const u = $('#sheetBody [data-upgrade]'); if (u && !u.disabled) u.classList.add('pulse'); }, 50); /* c165: point at the star */ } else toast(s.habs.length ? 'Every habitat has its stars' : 'Build a habitat first', 'good'); return; } /* c162 (c159 FTUE): never a silent close */
    if (k === 'rares' && !s.builds.some(b => b.t === 'nursery') && s.lvl < Z.BD.nursery.lvl) { toast('Rare colours come from the Nursery · level ' + Z.BD.nursery.lvl, 'good', 'reply'); return; } /* c162 (c159 FTUE): not a locked card */
    if (k === 'families' && !s.builds.some(b => b.t === 'nursery')) return shop('build');
    if (k === 'rares' || k === 'families') { const ns = s.builds.filter(b => b.t === 'nursery'), n = ns.find(b => b.job && Z.breedLeft(b) === 0) || ns.find(b => !b.job), pk = pickChainPair(k); if (n) { bsel = pk ? [pk, pk] : []; return nursery(n); } /* c204 (c197 Advocate #1): a ready or free nest, with the soonest-sure pair already picked */ if (ns.length) { const soon = ns.slice().sort((a, b) => Z.breedLeft(a) - Z.breedLeft(b))[0], left = pk ? Math.max(1, Z.pityFor(pk) - ((s.pity || {})[pk] || 0)) : 0; toast('All nests busy · ' + timeM(Z.breedLeft(soon)), 'good', 'reply'); return; } /* c209 (c203 Slop #2): 20 chars, one wording (the freed nest opens with the pair picked) */ /* every nest busy: say when, and keep the grade sheet (it opened a busy Nursery whose only working button was the gem rush) */ return shop('build'); }
  }
  async function socialPanel() { /* c158 (owner): neighbours, ranking, inbox — docs/SOCIAL.md */
    const [list, inbox] = await Promise.all([Z.social.neighbours(), Z.social.inbox()]), m = Z.social.me(); m.seenDay = Z.zooDay(); /* c215: the Menu's ✨ rests for the day */
    open(`<h2>Neighbours</h2>
      ${inbox.length ? `<div class="row"><span>${inbox.length === 1 ? inbox[0].from + (inbox[0].kind === 'gift' ? ' sent a gift' : ' helped clean') : (g => [g ? g + (g > 1 ? ' gifts' : ' gift') : '', inbox.length - g ? (inbox.length - g) + ' help' : ''].filter(Boolean).join(' · '))(inbox.filter(q => q.kind === 'gift').length)}</span><button class="act" data-claim2="1">Claim</button></div>` : ''}
      ${(sp => sp && Z.RARE[sp] ? (k => `<div class="row"><span>✨ Clean a zoo · ${esc(Z.RARE[sp].name)} ${k - 1 <= 1 ? 'next baby' : 'sure in ' + (k - 1)}</span></div>`)(Math.max(1, Z.pityFor(sp) - ((Z.S.pity || {})[sp] || 0))) : '')(Z.social.rarePick())} <!-- c213 (c209 Slop #1): what the clean gives, in the Nursery's words; no '✓ ✨ today' --> <!-- c210 (c203 Loop #2 / Advocate #2): the daily rare try, before you visit -->
      ${list.map((z, i) => `<div class="row nrow${z.me ? ' me' : ''}"><b class="rk">${i + 1}</b><canvas class="ic" data-ic="medal" data-tier="${Z.gradeTier(z.grade)}"></canvas><span class="nm">${esc(z.name)}<small>${Z.GRADES[z.grade]} · Lv ${z.lvl}</small></span>${z.me ? '' : `<button class="ghost" data-visit="${esc(z.id)}">Visit</button>`}</div>`).join('')}
      ${(i => { if (i < 1) return ''; const me = list[i], up = list[i - 1], gap = Z.socialGap ? Z.socialGap(Z.S, up.id) : Math.max(1, up.pts - me.pts); if (!gap) return ''; return `<div class="row" style="justify-content:center"><button class="ghost" data-npnext="1">Pass ${esc(up.name)} · ${gap} point${gap > 1 ? 's' : ''}</button></div>`; })(list.findIndex(z => z.me))} 
      <details><summary>Your zoo's name</summary><div class="row"><input id="zooName" maxlength="20" value="${esc(m.name)}"><button class="ghost" data-rename="1">Save</button></div></details>`, socialPanel);
  }
  function visitBar(v) { const b = $('#visitBar'); if (!v) { b.hidden = true; document.body.classList.remove('visiting'); return; }
    document.body.classList.add('visiting'); b.hidden = false; const helped = (Z.social.me().helped || {})[v.id] === Z.zooDay();
    const gifted = (Z.social.me().gifted || {})[v.id] === Z.zooDay(), done = helped || v.cleaned >= (v.n || 5);
    b.innerHTML = `<canvas class="ic" data-ic="medal" data-tier="${Z.gradeTier(v.grade)}"></canvas><b class="vn">${esc(v.name)}</b><span class="vc" id="visitCount">${done ? '✓ Helped' : 'Clean ' + v.cleaned + '/' + (v.n || 5) + (Z.social.rarePick() ? ' · ✨' : '')}</span><button class="ghost" data-gift="${esc(v.id)}" ${gifted ? 'disabled' : ''}>${gifted ? '✓ Gift' : 'Gift'}</button><button class="act" data-back="1">Back</button>`; paintIcons(b); } /* c160 (c159 Slop #1): the bar shows state */
  $('#visitBar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.back) Z.social.leave();
    if (b.dataset.gift) Z.social.gift(b.dataset.gift).then(r => { visitBar(Z.visiting); if (r && r.ok) { const g = $('#visitBar [data-gift]'); if (g) { g.classList.add('pop'); } Z.sfx.pop(); } }); }); /* c167: Gift gets a pop */
  Z.on((t, d) => { if (t === 'ui:visit') { close(); visitBar(d); R.fx.length = 0; R.pops.length = 0; /* c166: no floats from home on the neighbour's map */ if (toast.q) { const q = toast.q, keep = q.filter(x => x.cls === 'bad'); for (const x of q) if (!keep.includes(x) && heldToasts.length < 3) heldToasts.push([x.msg, x.cls, x.key]); if (toast.cur && toast.cur.cls !== 'bad' && heldToasts.length < 3) heldToasts.unshift([toast.cur.msg, toast.cur.cls, toast.cur.key]); q.length = 0; q.push(...keep); toast.cur = null; toastNext(); } /* c166: news already queued waits too */ } if (t === 'ui:helped') { visitBar(Z.visiting); if (Z.visiting && d.n >= (Z.visiting.n || 5)) { Z.sfx.level(); for (let k = 0; k < 8; k++) { const a2 = k / 8 * Math.PI * 2; R.pops.push({ x: R.iso((d.tr.x + .5) * T, (d.tr.y + .5) * T).x + Math.cos(a2) * 30, y: R.iso((d.tr.x + .5) * T, (d.tr.y + .5) * T).y - 20 + Math.sin(a2) * 18, t0: performance.now() + k * 40 }); } R.float((d.tr.x + .5) * T, (d.tr.y + .5) * T, '♥ All clean', '#ff7aa8', null, 0, true); /* c178 (c176 Slop #2): no 'Thanks from' toast; the bar, the heart and the float carry it */ } /* c164: one float at the end (per-tap floats piled into '♥ 5/51/5') */ else Z.sfx.pop(); /* c164 (c162 Art #2): the last piece is a moment */ } if (t === 'ui:visitEnd') { if (d.coins) R.coinHold = performance.now() + 720; visitBar(null); R.visitors = []; R.fx.length = 0; R.pops.length = 0; hud(); setTimeout(flushLevel, 600); setTimeout(() => heldToasts.splice(0).forEach(a => toast(...a)), 300); /* c163: the moments that waited */ if (d.coins) { R.flyTo('coinPill', 'flycoin', innerWidth / 2, innerHeight * .55, 8); R.pillFloat('coinPill', '+' + fmt(d.coins), 650, d.coins); Z.sfx.coin(); } if (d.rareTry && Z.SP[d.rareTry]) R.pillFloat('appealBtn', '✨ ' + (Z.RARE[d.rareTry] ? Z.RARE[d.rareTry].name : Z.SP[d.rareTry].name) + ' · ' + rareOdds(d.rareTry), 1100); /* c210 (c203 Slop #3): the Nursery's wording ('Black Goat · sure in 2') */ /* c202: the day's rare try, a chip under the grade pill (the families row it feeds) */ /* c167 (c165 Slop #1 / Art #1): one message — the coins fly home, no toast after Back */ } });
  function wildPanel() {
    const s = Z.S;
    if (s.lvl < Z.FUND_LVL) return open(`<h2>Wild projects</h2><p>Reach level ${Z.FUND_LVL} to help wild animals with your coins.</p>`);
    open(`<h2>Wild projects · ${s.stats.fund || 0}</h2>
      ${Z.FUND.map(p => { const c = Z.fundCost(p.id), poor = p.gems ? p.gems > s.gems : c > s.coins; return `<div class="row fundrow"><span><b>${esc(p.name)}</b><br><small>+${fmt(Z.fundXp(p.id))} XP</small></span><button class="act" data-fund="${p.id}" ${poor ? 'disabled' : ''}>${p.gems ? gemIc + p.gems : coinIc + fmt(c)}</button></div>`; }).join('')}
      <div class="row"><button class="ghost" data-menu="1">Back</button></div>`, wildPanel);
  }
  function decorPanel(o) {
    const d = Z.DC[o.t];
    open(`<div class="hero"><canvas data-pv="decor:${o.t}:${Z.R.decorVar(o)}"></canvas><div><h2>${esc(d.name)}</h2>${d.wild ? '<p>From a wild project</p>' : Z.appeal(Z.S) >= Z.appealNeed(Z.S) ? '' /* c97 Slop #3 */ : '<p>+' + d.appeal + ' appeal</p>'}</div></div>
      <div class="row"><button class="ghost" data-move="decor:${o.id}">Move</button>${d.wild ? `<button class="ghost" data-remove="${o.id}">Remove</button>` : `<button class="ghost" data-sell="decor:${o.id}">Sell · ${d.gems ? gemIc + Math.floor(d.gems * Z.CFG.sellRefund) : coinIc + fmt(Math.round((o.paid != null ? o.paid : d.cost) * Z.CFG.sellRefund))}</button>`}</div>`);
  }
  function chunkPanel() { // one expansion at a time: the island grows to its next plot after a build timer
    const s = Z.S, info = Z.chunkInfo(), nk = Z.nextChunk(), left = Z.landLeft();
    if (s.land) return open(`<h2>Building…</h2><p><b data-left-land="1">${time(left)}</b></p>
      <div class="meter"><i data-meter-land="1" style="width:${Math.max(0, Math.min(1, 1 - left / s.land.dur)) * 100}%"></i></div>
      ${s.gems >= Z.rushCost(left) ? `<div class="row"><button class="ghost" data-rush-land="1">Finish now · ${Z.rushCost(left)} gem${Z.rushCost(left) === 1 ? '' : 's'}</button></div>` : ''}`, chunkPanel);
    if (!nk) return open('<h2>Your island is complete</h2><p>Every plot is yours.</p>');
    open(`<h2>Expand your island</h2><p><b>${dur(info.time)}</b> · +${fmt(Math.ceil(info.cost * Z.ECON.xpPerCoinSpent))} XP</p>
      <div class="row"><button class="act" data-chunk="${nk}" ${info.cost > s.coins ? 'disabled' : ''}>${info.cost > s.coins ? 'Need ' + coinIc + fmt(info.cost - s.coins) + (waitFor(info.cost - s.coins, s) || ' more') : 'Expand · ' + coinIc + fmt(info.cost)}</button>${info.cost > s.coins ? (() => { const sum = s.habs.filter(Z.habReady).reduce((t, h) => t + Z.payNow(h), 0); return sum >= (info.cost - s.coins) * .25 ? `<button class="go" data-collect-all="1">Collect all · +${fmt(sum)}</button>` : ''; /* c222 (c221 Slop #2): only when it really helps; the real amount, rounds included */ })() : ''}</div>`, chunkPanel); /* c47 FTUE #1: say where the coins come from */
  }
  function menu() {
    const s = Z.S;
    open(`<h2>Wildtide Zoo</h2>
      <div class="row"><button class="act" data-social="1">Neighbours${(s.social && s.social.inbox || []).length ? ' · ' + s.social.inbox.length : ''}${$('#menuBtn').classList.contains('has-try') ? ' ✨' : ''}</button></div>
      <!-- c210 (c197 Slop #1): the Collected / Babies / Animals stat row is gone (no goal or row used those numbers; "Animals" meant a third thing) -->
      ${(() => { const al = `<div class="chips album">${Z.SPECIES.map(p => s.album.includes(p.id) ? `<span class="chip"><canvas data-pv="sp:${p.id}"></canvas>${esc(p.name)}</span>` : `<span class="chip unknown"><canvas data-pv="sp:${p.id}"></canvas>${p.hybrid ? '?' : ''}</span>`).join('')}</div>`; /* c125 (c122 Advocate #3): a full album folds away instead of disappearing */
        return s.album.length >= Z.SPECIES.length ? `<details><summary>Animal album · ${s.album.length}/${Z.SPECIES.length} ✓</summary>${al}</details>` : `<h3>Animal album · ${s.album.length}/${Z.SPECIES.length}</h3>${al}`; })()}
      ${(() => { const R0 = s.rares || [], sureAll = !R0.length ? (s.stats.firstHunt || 0) >= 2 : (s.stats.lastRareAt || 0) > 0 && Z.now() - s.stats.lastRareAt > Z.rareWait(), /* c225 (c224 Slop #1): one line for all instead of the same hint on 28 chips */ rk = Object.keys(Z.RARE).filter(k => R0.includes(k) || s.habs.some(h => h.sp === k)) /* c81 Slop #1: no rares of species not owned yet */, chip = k => (s.rares || []).includes(k) ? /* c76 Slop #1: late, only the missing rares are listed */ `<span class="chip"><canvas data-pv="rare:${k}"></canvas>${esc(Z.RARE[k].name)}</span>` : `<button class="chip unknown" data-hunt="${k}"><canvas data-pv="sp:${k}"></canvas>${esc(Z.RARE[k].name)} ${Z.count(s, k) >= 2 && !sureAll && Z.pityFor(k) - ((s.pity || {})[k] || 0) <= 3 /* c224 (c221 Slop #3): only when it is close; ten chips said 'sure in 10' */ ? `<small>${rareOdds(k)}</small>` : ""}</button>` /* c62 Advocate #2: missing rares are visible targets */, got = rk.filter(k => R0.includes(k)), fold = got.length >= 12; /* c125 (c122 Advocate #3): found rares stay viewable, folded once there are many */
        if (R0.length >= Object.keys(Z.RARE).length) return `<details><summary>Rare colours · ${R0.length}/${R0.length} ✓</summary><div class="chips album">${got.map(chip).join('')}</div></details>`; return `<h3>Rare colours · ${R0.length}/${Object.keys(Z.RARE).length}</h3>${sureAll && s.builds.some(b => b.t === 'nursery') ? '<p class="hint">✨ Your next baby is rare</p>' : ''}<div class="chips album">${rk.filter(k => !fold || !R0.includes(k)).map(chip).join('')}</div>${fold ? `<details><summary>Found · ${got.length}</summary><div class="chips album">${got.map(chip).join('')}</div></details>` : ''}`; })()}
      <p class="hint">✨ Rare colour · +50% coins</p>
${s.lvl >= Z.FUND_LVL ? `<h3>Wild projects</h3><div class="row"><button class="act" data-wild="1">Fund a project</button></div>` : ''}
      <div class="row"><button class="ghost" data-sound="1">Sound ${Z.sfx.on ? 'on' : 'off'}</button><button class="ghost" data-reset="1">Start a new zoo</button></div>`);
  }

  /* ---------- level-up modal (queued so it is never lost or hidden by the action that caused it) ---------- */
  let pendingLvl = null; const celeQ = []; /* c155: a queue, so two moments at once (album + new grade metal) both show */ // c134 (c131 Advocate #3): the album and every rare colour get a celebration, not a toast
  const confetti = () => `<div class="confetti">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#ffd23f', '#ff6b8b', '#4fb3ff', '#6bd66b', '#b084f5'][i % 5]};animation-delay:${(i % 6) * .05}s"></i>`).join('')}</div>`;
  function flushLevel() {
    if (flushLevel.hold || Z.visiting || (Z.social && Z.social.loading)) return; /* c163 (c162 QA #3): moments wait until you are home */
    if (!pendingLvl && celeQ.length && !(Z.noSave && window.BOT) && $('#sheet').hidden && !R.placing) { const g = celeQ.shift(); const [c, n] = g.prog ? g.prog(Z.S) : [0, 0];
      if (g.grade != null) { open(`<div class="levelup">${confetti()}<h2>${esc(Z.GRADES[g.grade].split(' ')[0])} zoo!</h2><canvas class="ic" data-ic="medal" data-tier="${Z.gradeTier(g.grade)}" style="width:96px;height:96px"></canvas><p>${Z.GRADES[g.grade]} · +${gemIc}${g.gems}</p><div class="row" style="justify-content:center"><button class="act" data-grade="1">See grade</button><button class="ghost" data-close>Keep playing</button></div></div>`); Z.sfx && Z.sfx.level && Z.sfx.level(); return; } /* c155: new metal */
      if (g.rares) { open(`<div class="levelup">${confetti()}<h2>${g.rares.length} new rare colours!</h2><div class="rrow">${g.rares.map(k => `<span><canvas data-pv="rare:${k}"></canvas>${esc(Z.RARE[k].name)}</span>`).join('')}</div><div class="row" style="justify-content:center"><button class="act" data-close>Keep playing</button></div></div>`); Z.sfx && Z.sfx.level && Z.sfx.level(); return; } /* c216 (c215 Advocate #2) */
      if (g.trophy) { const d = Z.DC['gs_' + g.trophy], c = Z.decorCost(d), have = Z.S.decor.some(q => q.t === d.id); open(`<div class="levelup">${confetti()}<h2>${esc(d.name)}!</h2><canvas data-pv="decor:${d.id}" style="width:120px;height:120px"></canvas><p>Every ${esc(Z.SP[g.trophy].name)} is a rare colour</p><div class="row" style="justify-content:center">${have ? '' : `<button class="act" data-buy-decor="${d.id}" ${c > Z.S.coins ? 'disabled' : ''}>Place it · ${coinIc}${fmt(c)}</button>`}<button class="ghost" data-close>Keep playing</button></div></div>`); Z.sfx && Z.sfx.level && Z.sfx.level(); return; } /* c153: the trophy sheet */
      open(`<div class="levelup">${confetti()}<h2>${g.id === 'g30b' ? 'Album complete!' : 'Every rare colour!'}</h2><div class="num">${n}/${n}</div><p>+${coinIc}${fmt(g.r.coins || 0)}${g.r.gems ? ' · +' + gemIc + g.r.gems : ''}</p><div class="row" style="justify-content:center"><button class="act" data-menu="1">${g.id === 'g30b' ? 'See the album' : 'See your rare colours'}</button><button class="ghost" data-close>Keep playing</button></div></div>`); Z.sfx && Z.sfx.build && Z.sfx.build(); return; }
    if (!pendingLvl || Z.noSave && window.BOT) return;
    if (!$('#sheet').hidden || R.placing) return; // shown when the current sheet closes / placement ends
    const d = pendingLvl; pendingLvl = null;
    open(`<div class="levelup"><div class="confetti">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#ffd23f', '#ff6b8b', '#4fb3ff', '#6bd66b', '#b084f5'][i % 5]};animation-delay:${(i % 6) * .05}s"></i>`).join('')}</div><h2>Level up!</h2><div class="num">${d.lvl}</div><p>+${d.gems} gem${d.gems > 1 ? 's' : ''}</p>
      ${d.unlocks.length ? `<p>Unlocked: <b>${d.unlocks.map(esc).join(' · ')}</b></p>` : ''}${(n => n ? `<p class="hint">Next: ${esc(n.name)} at level ${n.lvl}</p>` : '')(Z.nextUnlock())}
      ${(() => { const nsp = Z.SPECIES.filter(p => !p.hybrid && p.lvl <= d.lvl && !Z.count(Z.S, p.id) && Z.habCost(p.id) <= Z.S.coins).sort((a, b) => b.lvl - a.lvl)[0], nbd = !nsp && Z.BUILDINGS.find(q => q.lvl <= d.lvl && Z.bdOwned(q.id) < Z.bdMax(q) && Z.bdCost(q) > 0 && Z.bdCost(q) <= Z.S.coins), ndc = !nsp && !nbd && Z.DECOR.some(q => q.lvl === d.lvl && !q.gems && q.cost <= Z.S.coins), can = !!(nsp || nbd || ndc), sz = nsp ? nsp.zone : nbd ? 'build' : ndc ? 'decor' : Z.SPECIES.some(p => p.lvl === d.lvl && p.zone === 'ocean') ? 'ocean' : 'land'; /* c125 QA #2: open the tab of the thing that made the button gold */ return can ? `<div class="row" style="justify-content:center"><button class="act" data-go-shop="${sz}">Open shop</button><button class="ghost" data-close>Keep playing</button></div>` : `<div class="row" style="justify-content:center"><button class="act" data-close>Keep playing</button><button class="ghost" data-go-shop="${sz}">Open shop</button></div>`; })() /* c122 FTUE #3 (c119): Open shop is the main button only when something new is affordable */}</div>`);
  }
  let pointerInSheet = false;
  $('#sheet').addEventListener('pointerdown', () => { pointerInSheet = true; });
  $('#sheet').addEventListener('click', () => { pointerInSheet = false; }, true);
  addEventListener('pointerup', () => { setTimeout(() => { pointerInSheet = false; }, 0); });
  addEventListener('pointercancel', () => { pointerInSheet = false; });
  // live timers: update text/meters in place every second instead of rebuilding the sheet
  function liveTick() {
    if ($('#sheet').hidden) return;
    let rebuild = false;
    $('#sheetBody').querySelectorAll('[data-left-land]').forEach(el => { const left = Z.landLeft(), m = $('#sheetBody [data-meter-land]');
      if (!Z.S.land || (Z.S.gems >= Z.rushCost(left)) !== !!$('#sheetBody [data-rush-land]')) { rebuild = true; return; } el.textContent = time(left); const rb = $('#sheetBody [data-rush-land]'); if (rb) rb.textContent = 'Finish now · ' + Z.rushCost(left) + ' gem' + (Z.rushCost(left) === 1 ? '' : 's'); if (m) m.style.width = Math.max(0, Math.min(1, 1 - left / Z.S.land.dur)) * 100 + '%'; });
    $('#sheetBody').querySelectorAll('[data-left-hab]').forEach(el => {
      const h = Z.S.habs.find(q => q.id === +el.dataset.leftHab); if (!h) return;
      const left = Z.habLeft(h), m = $('#sheetBody [data-meter-hab="' + h.id + '"]');
      if (m) m.style.width = (1 - left / (Z.SP[h.sp].cyc * 1000)) * 100 + '%';
      if (left > 0) el.textContent = time(left); else if (el.dataset.ready !== '1') { el.textContent = 'Ready!'; rebuild = true; } // once, on the change to ready (was every second, which killed button pulses)
    });
    $('#sheetBody').querySelectorAll('[data-left-n]').forEach(el => {
      const n = Z.S.builds.find(q => q.id === +el.dataset.leftN); if (!n || !n.job) return;
      const left = Z.breedLeft(n), m = $('#sheetBody [data-meter-n="' + n.id + '"]');
      if (m) m.style.width = (1 - left / n.job.dur) * 100 + '%';
      if (left > 0) el.innerHTML = 'Baby ' + esc(Z.SP[n.job.r].name) + ' arrives in <b>' + time(left) + '</b>'; else rebuild = true;
    });
    if (rebuild && sheetRefresh && !pointerInSheet && !$('#sheetBody [data-armed="1"]')) { const y = $('.panel').scrollTop; sheetRefresh(); $('.panel').scrollTop = y; }
  }

  /* ---------- events ---------- */
  /* ---------- sound (c58 Art #1): tiny WebAudio blips, no files; off in bot runs; Menu toggle ---------- */
  const rareOdds = sp => { if (!(Z.S.rares || []).length && (Z.S.stats.firstHunt || 0) >= 2) return 'next baby'; if (!(Z.S.rares || []).includes(sp) && (Z.S.stats.lastRareAt || 0) && Z.now() - Z.S.stats.lastRareAt > Z.rareWait()) return 'next baby'; /* c67 QA #3 */ const n = Z.pityFor(sp), k = Math.max(1, n - ((Z.S.pity || {})[sp] || 0)); return k <= 1 ? 'next baby' : k < 12 ? 'sure in ' + k : '1 in 12' /* c64 QA #3: big species say 'sure in 6' from the start */; }; // c61 Slop #1: one wording everywhere
  Z.sfx = (() => { let ac = null, on = !/bot=1/.test(location.search) && localStorage.getItem('wt-sound') !== '0', last = 0, burst = 0;
    const ctx = () => { if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; } return ac; };
    addEventListener('pointerdown', () => { if (on) { const a = ctx(); if (a && a.state === 'suspended') a.resume(); } }, { passive: true });
    const tone = (f0, f1, dur, type, vol, delay = 0) => { const a = ac; if (!on || !a || a.state !== 'running') return; const t0 = a.currentTime + delay, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t0); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + .02); };
    return { get on() { return on; }, set(v) { on = v; localStorage.setItem('wt-sound', v ? '1' : '0'); if (v) { const a = ctx(); if (a) a.resume(); } },
      coin() { const n = performance.now(); burst = n - last < 400 ? Math.min(burst + 1, 8) : 0; last = n; const k = Math.pow(2, burst / 12); tone(880 * k, 1320 * k, .08, 'square', .04, burst * .05); } /* c61 QA #3: a rising run, not a chord */,
      build() { tone(140, 70, .18, 'triangle', .25); }, pop() { tone(520, 1040, .09, 'sine', .16); },
      level() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0, .16, 'triangle', .14, i * .09)); } }; })();
  Z.on((t, d) => { if (t === 'collect') Z.sfx.coin(); else if (t === 'built' || t === 'building' || t === 'decor' || t === 'upgraded') Z.sfx.build(); /* c106 Art #2: a star buy has a sound */ else if (t === 'baby' && d && d.rare) Z.sfx.level(); /* c134 Art #1: a rare colour sounds like a win */ else if (t === 'baby' || t === 'added') Z.sfx.pop(); else if (t === 'levelup') Z.sfx.level(); });
  Z.on(t => { if (t === 'ui:placedone' && R.placing) cancelPlace(); });
  Z.on((t, d) => { const h = d && (d.hab || (d.h && d.h.id != null ? d.h : null)); if ((t === 'upgraded' || t === 'added' || t === 'baby') && h && h.id != null) R.bump[h.id] = performance.now(); });
  const hopTo = id => !!(R.hops && R.hops.some(x => x.hid === id && performance.now() - x.t0 < 100));
  R.rareMoment = h => { const p = h && Z.SP[h.sp]; if (!p) return; /* c134 (c134 Art #1): a rare colour gets a moment on the map: two gold spark rings and a big name float */
    const now = performance.now(), cq = R.iso((h.x + p.w / 2) * T, (h.y + p.h / 2) * T), rx = (p.w + p.h) * T * .3, ry = (p.w + p.h) * T * .15;
    for (const [w, k0] of [[1, 0], [1.3, 150]]) for (let k = 0; k < 12; k++) R.pops.push({ x: cq.x + Math.cos(k / 12 * Math.PI * 2) * rx * w, y: cq.y + Math.sin(k / 12 * Math.PI * 2) * ry * w, t0: now + k0 + k * 25 });
    R.float((h.x + p.w / 2) * T, (h.y + p.h / 2) * T, '✨', '#ffd23f', null, 0, true); }; /* the toast names it */ /* c106 Art #2 / c116 Art #1: a star, an added animal or a baby joining makes the animal hop */
  Z.on((t, d) => {
    if (t === 'ui:hab' && !Z.visiting) { habPanel(d); showPen(d); }
    if (t === 'ui:build') { bsel = []; nursery(d); }
    if (t === 'ui:decor') decorPanel(d);
    if (t === 'ui:chunk') { const k = Z.S.land ? Z.S.land.key : Z.nextChunk(); if (k) { const [cx, cy] = k.split(',').map(Number); R.centerOn((cx + .5) * Z.CFG.chunk * T, (cy + .5) * Z.CFG.chunk * T); } chunkPanel(); }
    if (t === 'expand') { const k = d && d.key; if (k) { const [cx, cy] = k.split(',').map(Number), n = Z.CFG.chunk, q = R.toScreen((cx + .5) * n * T, (cy + .5) * n * T); if (performance.now() > 2000 && q.x > 0 && q.x < innerWidth && q.y > 0 && q.y < innerHeight) R.float((cx + .5) * n * T, (cy + .5) * n * T, 'New plot!', '#ffd23f', null, 0, true); else toast('New plot ready', 'good', 'land'); Z.sfx.build(); } } /* c143 QA #1 / Art #3: off-screen or at load it is a toast; gold and with a sound */ /* c140 Slop #1: a float on the plot, not a toast */
    if (t === 'levelup') {
      pendingLvl = pendingLvl ? { lvl: d.lvl, gems: pendingLvl.gems + d.gems, unlocks: pendingLvl.unlocks.concat(d.unlocks) } : { lvl: d.lvl, gems: d.gems, unlocks: d.unlocks.slice() };
      setTimeout(flushLevel, R.placing ? 0 : 900); /* c78 FTUE #3: let the build float land before the level-up sheet */
    }
    if (!t.startsWith('ui:') && t !== 'levelup' && sheetRefresh && !$('#sheet').hidden && !pointerInSheet && !$('#sheetBody [data-armed="1"]')) {
      const y = $('.panel').scrollTop; sheetRefresh(); $('.panel').scrollTop = y;
    }
    if (t === 'goal' && (d.g.id === 'g30b' || d.g.id === 'g44')) { celeQ.push(d.g); setTimeout(flushLevel, 700); } else if (t === 'goal') { const vis = e => e && e.getClientRects().length && e.getBoundingClientRect().width > 0, el = [$('#goals [data-goal="' + d.g.id + '"]'), ...document.querySelectorAll('#goals .goal'), $('#coinPill')].find(vis) /* c173 (c172 QA #2): a card you can see (phones hide the others), else the pill */, rc = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }, x = rc.left + rc.width / 2, y = rc.top + rc.height / 2, rw = d.g.r || {}; if (rw.coins) { R.flyTo('coinPill', 'flycoin', x, y, 6); R.pillFloat('coinPill', '+' + fmt(rw.coins), 650, rw.coins); } if (rw.gems) { R.flyTo('gemPill', 'flygem', x, y, Math.min(4, rw.gems)); R.pillFloat('gemPill', '+' + rw.gems, 650, rw.gems); } if (!(Z.noSave && window.BOT)) Z.sfx.coin(); } /* c170 (c168 Slop #1): a job card pays with a flight from the card, not a toast that repeats it (43% of toasts) */ /* c175 (c172 Slop #1): every goal card pays with the flight from the card, no toast repeating its text (was 56% of toasts) */
    if (t === 'ui:hint') toast(d, 'good');
    if (t === 'gradepts' && d.p > d.old) { const ic = $('#appealBtn'); ic.classList.remove('pop'); void ic.offsetWidth; ic.classList.add('pop'); R.pillFloat('appealBtn', '+' + (d.p - d.old), 0, d.p - d.old); } /* (no hud() here: it can spawn the litter lesson mid-action; the 200 ms HUD tick draws the bar) */ /* c167 (c165 Loop #1): every grade point is seen */
    if (t === 'gradepts' && Z.socialRankSync) { const m = Z.social.me(), ps = m.passed || (m.passed = {}); const zs = Z.socialRankSync(Z.S).filter(q => q.pts >= d.old && q.pts <= d.p && !ps[q.id]) /* a tie counts: you are listed first */.sort((a, b) => b.pts - a.pts); if (zs.length) { zs.forEach(q => { ps[q.id] = 1; }); const pl = Z.socialPlace(Z.S); if (Z.S.lvl >= 4) toast('You passed ' + zs[0].name + '! · ' + pl + (['st', 'nd', 'rd'][pl - 1] || 'th') + ' of 6', 'gold'); } } /* c171 (c168 Loop #1 / c165 Loop #2): a neighbour you pass stays behind; the toast says your place */ /* c163 (c162 Slop #1 / Loop #1): each neighbour once */ /* c160 (c159 Advocate #1) */
    if (t === 'swept') { R.float((d.x + .5) * T, (d.y + .5) * T, '+' + fmt(d.coins), '#ffd23f', null, 0, false); const q = R.iso((d.x + .5) * T, (d.y + .5) * T); R.pops.push({ scoop: d.k || 0, x: q.x, y: q.y, t0: performance.now() }); } /* c172 (c168 Art #2): the cart's pick-up scoops too, without the flight */ /* c156: the cart picked one up (c157 Art #2: the small float; your own tap gets the pop) */
    if (t === 'trash') Z.sfx.pop(); /* c157 (c156 Art #2): cleaning has a sound */
    if (t === 'grade') { if (Z.gradeTier(d.g) !== Z.gradeTier(d.from)) { celeQ.push({ grade: d.g, gems: d.gems }); setTimeout(flushLevel, 700); } else if (!(Z.noSave && window.BOT)) { const r = $('#appealBtn').getBoundingClientRect(); R.flyTo('gemPill', 'flygem', r.left + 16, r.top + r.height / 2, Math.min(6, d.gems)); R.pillFloat('gemPill', '+' + d.gems, 650, d.gems); } /* c167 (c165 Art #1): the step's gems fly from the medal; the pill shows the new name */ const ic = $('#appealBtn'); ic.classList.remove('pop'); void ic.offsetWidth; ic.classList.add('pop'); } /* c155: a new metal is a moment, a step a toast */
    /* c137 Slop #2: no toast for a common baby sent to a partner zoo (the coin pill rises) */
    if (t === 'released' && d.bred && R.batch) R.batch.coins += d.coins || 0; /* c216 */
    else if (t === 'released' && d.bred && d.rare) { const pz = Z.S.stats.pz || (Z.S.stats.pz = {}); if (!pz[d.sp]) { pz[d.sp] = 1; toast('✨ ' + Z.RARE[d.sp].name + ' · +' + fmt(d.coins) + ' to a partner zoo', 'gold', 'rare'); Z.sfx.level(); } else { const nb = Z.S.builds.find(b => b.t === 'nursery'), bd = nb && Z.BD[nb.t]; if (nb) R.float((nb.x + (bd.w || 2) / 2) * T, nb.y * T, '+' + fmt(d.coins), '#ffd23f', null, 0, true); } } /* c140 QA #2: a rare one still has its moment; c150 (c149 Slop #1): only the first time per animal (41% of week 3–4 toasts were this line), then a quiet coin float over the Nursery */
    if (t === 'baby') { if (d.placed && d.hab && Z.SP[d.hab.sp] && R.claimFrom && performance.now() - R.claimFrom.t < 1000) { const f = R.claimFrom, p = Z.SP[d.hab.sp]; (R.hops || (R.hops = [])).push({ fx: f.x, fy: f.y, tx: (d.hab.x + p.w / 2) * T, ty: (d.hab.y + p.h / 2) * T, art: Z.kidArt(d.sp, d.rare), hid: d.hab.id, rare: !!d.rare, t0: performance.now() }); R.claimFrom = null; } /* c141 (c140 Advocate #2): the baby hops from the Nursery to its pen */ if (d.rare && d.hab && d.hab.id != null && !hopTo(d.hab.id)) R.rareMoment(d.hab); /* c216 (c215 Art #3): with a hop, the gold rings wait for the landing (render.js) */ }
    if (t === 'baby' && d.rare && Z.statueOpen(d.sp)) { const tr = Z.S.stats.trophy || (Z.S.stats.trophy = {}); if (!tr[d.sp]) { tr[d.sp] = 1; celeQ.push({ trophy: d.sp }); setTimeout(flushLevel, 900); } } /* c153 (c152 Loop #1 / Advocate #1): a family turning all rare is a moment: its trophy */
    if (t === 'baby' && R.batch) { R.batch.ev.push(d); R.batch.coins += d.coins || 0; } /* c216: Collect all tells the news of every nest once (tellBabies) */
    else if (t === 'baby' && d.rare && !d.first && d.placed && d.swapped !== true) { if (!hopTo(d.hab.id)) (R.pillPop || (R.pillPop = {}))[d.hab.id] = { t0: performance.now(), plus: 0 }; if (d.coins) R.pillFloat('coinPill', '+' + fmt(d.coins), 0, d.coins); } /* c215 (c209 Slop #3): a rare found before pops its pen, no toast */
    else if (t === 'baby' && d.rare) rareToast(d); /* c115 Advocate #1: a rare reveal has its own key and gold style, so the next baby can't wipe it */
    else if (t === 'baby') { if (d.placed && d.hab && Z.SP[d.hab.sp] && !hopTo(d.hab.id)) { (R.pillPop || (R.pillPop = {}))[d.hab.id] = { t0: performance.now(), plus: 0 }; } /* c199: when a hop flies from the Nursery, the pop waits for the landing (render.js) */ /* c197 (c191 Art #2): the pen's ×N pill pops gold with a +1 (render.js) */ /* c180 (c176 Art #3): over its own pen's middle, one at a time (was its top edge, over the next pen, stacking ×3 under ×4) */ else toast('Baby ' + Z.SP[d.sp].name + ' is in the Shop', 'good', 'baby'); } /* c140 Slop #1: a baby that joined its pen floats ×N over it; only 'is in the Shop' (you must act) is a toast */
    if (t === 'reset') { $('#goals').dataset.k = ''; }
    if (!t.startsWith('ui:')) Z.save();
  });

  // Shop opens on the tab the current goal needs (a species' zone, decor, buildings), otherwise the last tab used
  const goalTab = () => { for (const g of Z.activeGoals()) { const t = g.text.toLowerCase(), sp = Z.spInText(t, p => !p.hybrid); /* c149 QA #2 */
      if (sp && !/\bstar/.test(t) && Z.pensOf(Z.S, sp.id) < Z.MAX_PENS) return sp.zone; /* c137 (c134 Slop #3): an owned animal's goal (breed, family) is not a reason to open its shop tab */ if (/tree|decor|appeal/.test(t)) return 'decor'; if (/nursery/.test(t)) return 'build'; } };
  const buyTab = () => { const s = Z.S, L = s.lvl; { const st = Object.keys(s.inv).find(k => s.inv[k] > 0 && Z.SP[k]); if (st) return Z.SP[st].zone; } /* c140 QA #2: a stored animal (Geep) opens its own tab */ for (const z of ['land', 'ocean']) if (Z.SPECIES.some(p => !p.hybrid && p.zone === z && p.lvl <= L && !Z.count(s, p.id) && Z.habCost(p.id) <= s.coins)) return z; if (Z.BUILDINGS.some(q => q.lvl <= L && Z.bdOwned(q.id) < Z.bdMax(q) && Z.bdCost(q) > 0 && Z.bdCost(q) <= s.coins)) return 'build'; return Z.SPECIES.some(p => !p.hybrid && p.lvl <= L && !Z.count(s, p.id)) ? (Z.SPECIES.find(p => !p.hybrid && p.lvl <= L && !Z.count(s, p.id)).zone) : 'decor'; }; // c137: else the tab that has something to buy
  $('#shopBtn').onclick = () => shop(goalTab() || buyTab());
  $('#collectBtn').onclick = () => {
    if (!String($('#collectBtn').dataset.k).startsWith('breed')) return collectNow();
    if (performance.now() < (hud.againFrom || 0)) return; const r = Z.breedAll(); if (r.ok) { Z.sfx.pop(); R.pillFloat('coinPill', '−' + fmt(r.cost), 0); r.list.forEach((q, i) => { const n = Z.S.builds.find(b => b.id === q.id); if (!n) return; const at = R.iso((n.x + 1) * T, (n.y + 1) * T); for (let k = 0; k < 4; k++) R.pops.push({ x: at.x + Math.cos(k * 1.57) * 44, y: at.y - 30 + Math.sin(k * 1.57) * 26, t0: performance.now() + i * 80 + k * 30 }); setTimeout(() => R.float((n.x + 1) * T, (n.y + 1) * T, '♥', '#ff7aa8', null, 0, true), i * 80); }); } /* c216 (c215 Art #3): the price and the nests answer the tap */ hud(); }; /* c215 (c209 Advocate #1) */
  const rareToast = d => toast('✨ ' + Z.RARE[d.sp].name + (d.swapped === 'released' ? '' /* c225 (c224 Slop #3): the coin pill counts them */ : d.swapped ? ' · a common one is in the Shop' : d.placed ? '' : ' is in the Shop'), 'gold', 'rare');
  function tellBabies(ev) { // c216 (c215 QA #1/#2, Advocate #2): one tap can welcome six babies: every new rare is shown, a stored baby is named, sold ones are only coins
    const firsts = ev.filter(d => d.rare && d.first), one = firsts.length === 1 ? firsts[0] : null, shop = ev.filter(d => d !== one && (!d.placed || d.swapped === true)).map(d => !d.placed && d.rare ? Z.RARE[d.sp].name : Z.SP[d.sp].name);
    if (one) rareToast(one); else if (firsts.length) { celeQ.push({ rares: firsts.map(d => d.sp) }); setTimeout(flushLevel, 1100); }
    if (shop.length) toast((shop.length > 2 ? shop.length + ' babies are' : shop.length > 1 ? shop.join(' and ') + ' are' : 'Baby ' + shop[0] + ' is') + ' in the Shop', 'good', 'baby');
    const joined = ev.filter(d => d.placed && d.swapped !== 'released').length; if (!joined || firsts.length || shop.length) return;
    if (!(R.hops || []).some(h => { if (performance.now() - h.t0 > 200) return false; const q = R.toScreen(h.tx, h.ty); return q.x > 20 && q.x < innerWidth - 20 && q.y > 120 && q.y < innerHeight - 90; })) toast(joined > 1 ? '+' + joined + ' babies' : '+1 baby', 'good', 'babies'); }
  function collectNow() {
    const r = Z.collectAll(), nests = Z.manyNests() ? Z.readyNests() : []; if (!r.n && !nests.length) return; hud.againFrom = performance.now() + 800 /* a double tap on Collect all never spends */; hud.againTo = performance.now() + 10000;
    R.batch = { ev: [], coins: 0 }; for (const n of nests) { const j = n.job; R.claimFrom = { x: (n.x + 1) * T, y: (n.y + 1) * T, sp: j.r, t: performance.now() }; Z.claimBaby(n.id); } R.claimFrom = null; const news = R.batch, extra = news.coins; R.batch = null; tellBabies(news.ev); /* c215 (c209 Advocate #1): 2+ nests: every ready baby hops home with the coins */
    if (Z.social && !Z.visiting && Z.S.social && Z.S.social.inbox.length) { const ib = Z.S.social.inbox.slice(); Z.social.claim(ib.map(q => q.id)).then(g => { if (g.coins) R.pillFloat('coinPill', (ib.length > 1 ? 'Neighbours' : ib[0].from) /* c216: the sum isn't one zoo's */ + ' +' + fmt(g.coins), 2300); }).catch(() => {}); } /* c215 (c209 Advocate #2): a neighbour's answer comes in with the coins */
    barBtn(Z.S); if (r.coins + extra) R.pillFloat('coinPill', '+' + fmt(r.coins + extra), 650, r.coins + extra); /* c216 (c215 Slop #2): babies sold to a partner zoo are in the same number */ /* c178 (c176 Slop #1): Collect all pays with the chip, like every other reward */
    r.each.slice(0, 60).forEach(({ h, coins }, i) => { const p = Z.SP[h.sp]; setTimeout(() => R.collected({ x: h.x, y: h.y, w: p.w, h: p.h, o: h }, coins, 0), i * 40); });
  };
  $('#goals').addEventListener('click', e => {
    const el = e.target.closest('.goal'); if (!el) return;
    if (el.dataset.more) { $('#goals').classList.toggle('open'); return; }
    const g = Z.activeGoals().find(q => q.id === el.dataset.goal); if (!g) return;
    if (g.id === 'g5b') { gradePanel(); setTimeout(() => { const b = $('#sheetBody [data-groute].act'); if (b) b.classList.add('pulse'); }, 50); return; } /* c168: the grade goal opens the grade sheet, Next point pulsing */
    if (g.job && /Trophy$/.test(g.text)) { const j = Z.S.jobs.find(q => q.id === g.id), b = (shop.tro = 'gs_' + (j && j.sp), shop('decor'), $('#sheetBody [data-buy-decor="gs_' + (j && j.sp) + '"]')), cd = b && b.closest('.card'); if (cd) { cd.classList.add('pulse'); cd.scrollIntoView({ block: 'center' }); } return; } /* c222: straight to that Trophy's card */
    { const t0 = g.text.toLowerCase(), hy = /crossbreed|family/.test(t0) && Z.SPECIES.find(p => p.hybrid && t0.includes(p.name.toLowerCase())), par = hy && !(Z.S.inv[hy.id] > 0) && Z.count(Z.S, hy.id) < 2 && Z.HYBRIDS.find(q => q.r === hy.id), no = par && [par.a, par.b].find(k => !Z.count(Z.S, k)); if (no) { shop(Z.SP[no].zone); const c = $('#sheetBody [data-buy-sp="' + no + '"]'), cd = c && c.closest('.card'); if (cd) { cd.classList.add('pulse'); cd.scrollIntoView({ block: 'center' }); } return; } } /* c223 (c221 Advocate #1): the missing parent's card */
    const txt = g.text.toLowerCase(), sp = /^breed /.test(txt) ? null /* c79 QA #1: a named pair goes to the Nursery; c153: 'Breed a X' too */ : (g.job && Z.SP[(Z.S.jobs.find(j => j.id === g.id) || {}).sp]) /* c149 QA #2: a job card goes to its own pen */ || Z.spInText(txt, p => !p.hybrid || /★|family/.test(txt)) /* c88/c91 QA #1: crossbreed pens too */;
    if (sp && sp.hybrid && /family/.test(txt) && (Z.S.inv[sp.id] || 0) > 0) { shop(sp.zone); const c = $('#sheetBody .card.new canvas[data-pv="sp:' + sp.id + '"]'); /* the stored crossbreed's card */ if (c) { const cd = c.closest('.card'); if (cd) { cd.classList.add('pulse'); cd.scrollIntoView({ block: 'center' }); } } return; } /* c97 QA #3: a stored crossbreed is placed from the Shop first */
    if (sp && sp.hybrid && /family/.test(txt)) { const hy = Z.HYBRIDS.find(q => q.r === sp.id), ns = Z.S.builds.filter(b => b.t === 'nursery'), n = ns.find(b => b.job && Z.breedLeft(b) === 0) || ns.find(b => !b.job) || ns[0]; if (n && hy) { bsel = [hy.a, hy.b]; nursery(n); return; } } /* c94 QA #1: a crossbreed family grows in the Nursery */
    const room = sp && Z.S.habs.find(h => h.sp === sp.id && h.n < Z.habCap(h));
    const own = sp && (/\bstar|★/.test(txt) ? Z.S.habs.find(h => h.sp === sp.id) : (/\bhave|add\b/.test(txt) || Z.pensOf(Z.S, sp.id) >= Z.MAX_PENS) && room);
    if (own) { R.selected = own; { const ps = Z.SP[own.sp]; R.centerOn((own.x + ps.w / 2) * T, (own.y + ps.h / 2) * T); } if (/family/.test(txt) && own.n >= Z.BUY_MAX) { const ns = Z.S.builds.filter(b => b.t === 'nursery'), n = ns.find(b => b.job && Z.breedLeft(b) === 0) || ns.find(b => !b.job) || ns[0]; if (n) { bsel = []; nursery(n); return; } } habPanel(own); showPen(own); const b = (!/star|★/.test(txt) && /family|\badd\b/.test(txt) && $('#sheetBody [data-add]')) || $('#sheetBody [data-upgrade]'); /* c113: an Add goal pulses Add; c116 FTUE #1: a star goal pulses the star */ if (b) b.classList.add('pulse'); } /* c58 QA #3: ×2+ families grow in the Nursery */
    else if (sp) { shop(sp.zone); const c = $('#sheetBody [data-buy-sp="' + sp.id + '"]'); if (c) { c.closest('.card').classList.add('pulse'); c.closest('.card').scrollIntoView({ block: 'center' }); } }
    else if (/appeal/.test(txt) && !/tree|bench/.test(txt)) gradeRoute('appeal'); /* c197 (c191 FTUE #1): an appeal goal opens Decor with the cheapest appeal card pulsing (it opened with none) */
    else if (/tree|bench|decor|appeal/.test(txt)) { shop('decor'); const c = $('#sheetBody [data-buy-decor="' + (/bench/.test(txt) ? 'bench' : 'tree') + '"]'); if (c && /tree|bench/.test(txt)) c.closest('.card').classList.add('pulse'); }
    else if (/breed|crossbreed|bab(y|ies)|rare/.test(txt)) { const ns = Z.S.builds.filter(b => b.t === 'nursery'), n = ns.find(b => b.job && Z.breedLeft(b) === 0) || ns.find(b => !b.job) || ns[0], jp = (Z.S.jobs.find(j => j.id === g.id) || {}).sp || (/rare-colour animals|all rare colours|all-rare famil/.test(txt) ? pickChainPair() : null) /* c132: the chain goal preselects the pair closest to a sure rare */ || (!/crossbreed/.test(txt) && n && !n.job ? (Z.S.habs.filter(h => !Z.SP[h.sp].hybrid && h.n >= 2 && (!/rare/.test(txt) || (Z.RARE[h.sp] && !(Z.S.rares || []).includes(h.sp)))).sort((a, b) => Z.breedTime(a.sp) - Z.breedTime(b.sp))[0] || {}).sp : null) /* c134 FTUE #2: the first breed goal has a pair ready; c137 QA #3: a rare goal only picks a pair still missing its rare */; if (n) { bsel = jp && Z.count(Z.S, jp) >= 2 ? [jp, jp] : []; nursery(n); const sb = $('#sheetBody [data-breed]'); if (sb && bsel.length === 2 && !sb.disabled) sb.classList.add('pulse'); } /* c77: a named pair is preselected */ else shop('build'); }
    else if (/wild project/.test(txt)) wildPanel();
    else if (/nursery/.test(txt)) { shop('build'); const c = $('#sheetBody [data-buy-build="nursery"]'); if (c) c.closest('.card').classList.add('pulse'); }
    else if (/expand|plots/.test(txt)) { const k = Z.S.land ? Z.S.land.key : Z.nextChunk(); // centre on the next plot and open the expansion panel
      if (k && (Z.S.land || Z.chunkInfo().cost <= Z.S.coins)) { const [cx, cy] = k.split(',').map(Number), n = Z.CFG.chunk; R.centerOn((cx + .5) * n * T, (cy + .5) * n * T); } chunkPanel(); } /* c125 FTUE #3: the camera stays on the zoo while the plot can't be paid */
    else if (/star/.test(txt)) { const need = +((txt.match(/(\d+) stars/) || [])[1] || 0); const h = Z.S.habs.filter(q => (q.stars || 0) < Z.maxStars(q) && Z.maxStars(q) >= need).sort( /* c73 QA #2: only pens that can reach the goal */(a, b) => (b.stars || 0) - (a.stars || 0) || Z.upgradeCost(a) - Z.upgradeCost(b))[0]; if (h) { const ps = Z.SP[h.sp]; R.selected = h; R.centerOn((h.x + ps.w / 2) * T, (h.y + ps.h / 2) * T); habPanel(h); showPen(h); const b = $('#sheetBody [data-upgrade]'); if (b) b.classList.add('pulse'); } else toast('Tap a habitat, then ★', 'good'); } /* c70 Loop #1: star goals open the habitat to star */
    else if (/litter/.test(txt)) { const hs = Z.S.habs, mx = hs.reduce((a, h) => a + h.x, 0) / (hs.length || 1), my = hs.reduce((a, h) => a + h.y, 0) / (hs.length || 1), tr = Z.S.trash.slice().sort((a, b) => (a.x - mx) ** 2 + (a.y - my) ** 2 - ((b.x - mx) ** 2 + (b.y - my) ** 2))[0]; /* c97 FTUE #2 (c94): the litter nearest the zoo */ if (!tr) return toast('All clean', 'good', 'reply'); R.centerOn((tr.x + .5) * T, (tr.y + .5) * T); toast('Tap the litter', 'good'); }
    else if (/level/.test(txt) && Z.S.habs.some(h => h.n < Z.BUY_MAX)) { /* c58 FTUE #1: only pens you can still buy into */ // fill a pen with room first: same XP, no one-animal pens (c18 FTUE)
      const h = Z.S.habs.filter(h => h.n < Z.BUY_MAX).sort((a, b) => Z.SP[a.sp].cost - Z.SP[b.sp].cost)[0], ps = Z.SP[h.sp]; // even when it can't be paid yet: its button says how much more
      const sv = savingFor(Z.S); if (sv && Z.S.coins - Z.animalCost(h.sp) < sv[1]) { if (sv[3] === 'expand') { /* c202 (c197 FTUE #2): a tap while saving opens what you save for (its 'Need N more'), never only a toast */ const k = Z.nextChunk(); if (k && sv[2]) { /* the camera moves only when the plot can be paid (c125) */ const [cx, cy] = k.split(',').map(Number), n = Z.CFG.chunk; R.centerOn((cx + .5) * n * T, (cy + .5) * n * T); } chunkPanel(); } else { shop(sv[3]); const c = $('#sheetBody [data-buy-sp="' + sv[4] + '"]'); if (c) { c.closest('.card').classList.add('pulse'); c.closest('.card').scrollIntoView({ block: 'center' }); } } } /* c178 (c176 Slop #3) / c181 (c180 QA #3): no Add that spends the savings; when they are complete, the Expand or the Build itself */ else { R.selected = h; R.centerOn((h.x + ps.w / 2) * T, (h.y + ps.h / 2) * T); habPanel(h); showPen(h); const b = $('#sheetBody [data-add]:not([disabled])') || $('#sheetBody [data-upgrade]:not([disabled])'); if (b) b.classList.add('pulse'); toast('Buying gives XP', 'good'); } } /* c175 (c172 FTUE #1): no pulse that spends the savings */ /* c52 FTUE #1: pulse what can be bought */
    else if (/level|different animals|every animal/.test(txt)) { shop('land'); // pulse the cheapest thing you can buy: buying gives XP
      const b = [...$('#sheetBody').querySelectorAll('[data-buy-sp]:not([disabled])')].sort((a, c) => Z.habCost(a.dataset.buySp) - Z.habCost(c.dataset.buySp))[0];
      if (b) { b.closest('.card').classList.add('pulse'); b.scrollIntoView({ block: 'nearest' }); } if (!b && /level/.test(txt)) { const hs = Z.S.habs.filter(h => (h.stars || 0) < Z.maxStars(h) && Z.upgradeCost(h) <= Z.S.coins).sort((a, c) => Z.upgradeCost(a) - Z.upgradeCost(c))[0]; // nothing new to buy: a star gives XP too
        if (hs) { const ps = Z.SP[hs.sp]; R.selected = hs; R.centerOn((hs.x + ps.w / 2) * T, (hs.y + ps.h / 2) * T); habPanel(hs); const u = $('#sheetBody [data-upgrade]'); if (u) u.classList.add('pulse'); toast('Stars give XP', 'good'); } }
      else if (/level/.test(txt)) toast('Buying gives XP', 'good'); }
    else if (/album/.test(txt)) { const p = Z.SPECIES.filter(q => !q.hybrid && q.lvl <= Z.S.lvl && !Z.S.album.includes(q.id) && !Z.count(Z.S, q.id)).sort((a, b) => Z.habCost(a.id) - Z.habCost(b.id))[0]; if (!p) menu(); else { shop(p.zone); const c = $('#sheetBody [data-buy-sp="' + p.id + '"]'); if (c) { c.closest('.card').classList.add('pulse'); c.closest('.card').scrollIntoView({ block: 'center' }); } } } /* c182 (c180 FTUE #1): the album grows by the next new animal, so go there (it opened the Menu and led nowhere) */
    else if (/collect/.test(txt)) { const rd = Z.S.habs.find(Z.habReady); if (rd) { const ps = Z.SP[rd.sp]; R.selected = rd; R.centerOn((rd.x + ps.w / 2) * T, (rd.y + ps.h / 2) * T); toast('Tap a coin bubble to collect', 'good'); } /* c143 FTUE #1: the bubble is brought on screen */ else { const nx = Z.S.habs.slice().sort((a, b) => Z.habLeft(a) - Z.habLeft(b))[0]; if (nx) { R.selected = nx; toast('Coins in ' + time(Z.habLeft(nx)), 'good'); } } } /* c49 FTUE #2: no bubble to tap? say when */
  });
  $('#menuBtn').onclick = menu;
  $('#spotBtn').onclick = () => { const sp = Z.spotlight(), h = sp && Z.S.habs.find(q => q.sp === sp); if (!h) return; const ps = Z.SP[h.sp]; R.selected = h; R.centerOn((h.x + ps.w / 2) * T, (h.y + ps.h / 2) * T); if (Z.spotStar()) habPanel(h); };
  $('#appealBtn').onclick = () => gradePanel(); 
  $('#lvlBtn').onclick = () => toast('Level ' + Z.S.lvl + ' · ' + fmt(Z.S.xp) + '/' + fmt(Z.xpNeed(Z.S.lvl)) + ' XP'); /* c128 Slop #3: same 'have/need' shape as goal cards */

  /* ---------- boot ---------- */
  if (!Z.noSave) Z.load();
  R.init($('#world'));
  paintIcons();
  setInterval(() => { hud(); liveTick(); }, 1000);
  // another tab saved newer progress: adopt it instead of overwriting it
  addEventListener('storage', e => { if (e.key !== Z.SAVE_KEY || !e.newValue || Z.noSave) return; /* c169 (c168 QA #1): parse first; never load or save over a save this tab can't read */
    const st = Z.parseSave(e.newValue); if (!st) { Z.noSave = true; toast("Your zoo was saved in another tab that this one can't read. Reload to keep playing.", 'bad'); return; }
    const key = o => JSON.stringify(Object.assign({}, o, { stats: Object.assign({}, o.stats, { seen: 0 }) })); if (key(st) === key(Z.visiting ? Z.visiting.real : Z.S)) return; /* the same zoo: nothing to do */
    if (!Z.visiting && Z.lastSaved) { let ls = null; try { ls = JSON.parse(Z.lastSaved); } catch (x) {} if (ls && key(ls) !== key(Z.S)) { Z.save(); return; } } /* c173 (c172 QA): this tab changed since it last saved: its zoo wins, the other tab takes it */
    if (Z.visiting) { Z.visiting.real = st; return; } /* c166: the other tab's zoo becomes the one Back returns to and saves */
    Z.load(); R.visitors = []; close(); hud(); });
  setInterval(hud, 200);
  setInterval(Z.save, 5000);
  document.addEventListener('visibilitychange', Z.save);
  hud();
  if (Z.loadFailed) setTimeout(() => toast("Your saved zoo couldn't be read. It is kept safe; this visit won't save.", 'bad'), 600);
  if (!Z.S.habs.length && !Z.noSave) setTimeout(() => toast('Welcome! Tap Shop to build your first habitat', 'good'), 600);
})(window.Z);
