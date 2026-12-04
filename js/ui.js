/* Wildtide Zoo — HUD, menus, placement flow, boot. */
(function (Z) {
  const $ = s => document.querySelector(s), R = Z.R, T = Z.CFG.tile, fmt = n => Z.fmt(n);
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const time = ms => { const s = Math.ceil(ms / 1000); if (s < 60) return s + 's'; const m = Math.floor(s / 60); if (m < 60) return m + 'm ' + (s % 60 ? (s % 60) + 's' : '').trim(); const h = Math.floor(m / 60); return h + 'h' + (m % 60 ? ' ' + (m % 60) + 'm' : ''); };
  const dur = sec => time(sec * 1000);
  const params = new URLSearchParams(location.search);
  Z.noSave = params.has('bot');

  /* ---------- icons ---------- */
  function paintIcons(root) {
    (root || document).querySelectorAll('canvas[data-ic]').forEach(cv => {
      const d = window.devicePixelRatio || 1, w = cv.clientWidth || 24, h = cv.clientHeight || 24;
      cv.width = w * d; cv.height = h * d; const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
      const r = Math.min(w, h) * .42, k = cv.dataset.ic;
      if (k === 'coin') Z.art.coin(c, w / 2, h / 2, r); if (k === 'gem') Z.art.gem(c, w / 2, h / 2, r); if (k === 'heart') Z.art.heart(c, w / 2, h / 2, r * .9);
    });
    (root || document).querySelectorAll('canvas[data-pv]').forEach(cv => { const [k, id] = cv.dataset.pv.split(':'); Z.art.preview(cv, k, id); });
  }
  const coinIc = '<canvas class="ic" data-ic="coin"></canvas>', gemIc = '<canvas class="ic" data-ic="gem"></canvas>';

  /* ---------- HUD ---------- */
  let shown = { coins: -1 };
  function hud() {
    const s = Z.S;
    if (shown.coins !== s.coins) { $('#coins').textContent = fmt(s.coins); shown.coins = s.coins; }
    $('#gems').textContent = s.gems; $('#lvl').textContent = s.lvl;
    $('#xpfill').style.width = Math.min(100, s.xp / Z.xpNeed(s.lvl) * 100) + '%';
    $('#appeal').textContent = Z.appeal(s);
    const gs = Z.activeGoals(), key = gs.map(g => g.id).join();
    if ($('#goals').dataset.k !== key) {
      $('#goals').dataset.k = key;
      $('#goals').innerHTML = gs.map(g => `<div class="goal">${esc(g.text)}<small>Reward: ${[g.r.coins ? fmt(g.r.coins) + ' coins' : '', g.r.gems ? g.r.gems + ' gems' : '', g.r.xp ? g.r.xp + ' XP' : ''].filter(Boolean).join(' · ')}</small></div>`).join('');
    }
  }

  /* ---------- toasts ---------- */
  function toast(msg, cls) {
    const el = document.createElement('div'); el.className = 'toast ' + (cls || ''); el.textContent = msg;
    $('#toasts').appendChild(el); setTimeout(() => el.remove(), 2600);
    while ($('#toasts').children.length > 3) $('#toasts').firstChild.remove();
  }
  Z.toast = toast;

  /* ---------- sheet ---------- */
  let sheetRefresh = null;
  function open(html, refresh) {
    $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; paintIcons($('#sheetBody')); sheetRefresh = refresh || null;
  }
  function close() { $('#sheet').hidden = true; sheetRefresh = null; R.selected = null; }
  Z.closeSheet = close;
  $('#sheet').addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#sheet').hidden) close(); else if (R.placing) cancelPlace(); } });

  /* ---------- shop ---------- */
  let shopTab = 'land';
  const seen = new Set();
  function shop(tab) {
    shopTab = tab || shopTab; const s = Z.S;
    const tabs = [['land', 'Animals'], ['ocean', 'Coral Bay'], ['decor', 'Decor'], ['build', 'Buildings']];
    let cards = '';
    const inv = Object.entries(s.inv).filter(([, n]) => n > 0);
    if (inv.length && (shopTab === 'land' || shopTab === 'ocean')) {
      cards += inv.filter(([id]) => Z.SP[id].zone === shopTab).map(([id, n]) => `<div class="card new"><canvas data-pv="sp:${id}"></canvas><b>${esc(Z.SP[id].name)}</b><div class="meta">From the Nursery · ${n} waiting</div><button class="go" data-place-inv="${id}">Place free</button></div>`).join('');
    }
    if (shopTab === 'land' || shopTab === 'ocean') {
      cards += Z.SPECIES.filter(p => p.zone === shopTab && !p.hybrid).map(p => {
        const lock = p.lvl > s.lvl, cost = Z.habCost(p.id), poor = cost > s.coins, isNew = !lock && !seen.has(p.id) && p.lvl === s.lvl;
        return `<div class="card ${lock ? 'locked' : ''} ${isNew ? 'new' : ''}">${lock ? `<span class="lock">Level ${p.lvl}</span>` : ''}
          <canvas data-pv="sp:${p.id}"></canvas><b>${esc(p.name)}</b>
          <div class="meta">${fmt(p.inc)} coins every ${dur(p.cyc)}<br>${p.w}×${p.h} · up to ${p.cap}</div>
          <div class="price">${coinIc}${fmt(cost)}</div>
          <button class="act" data-buy-sp="${p.id}" ${lock || poor ? 'disabled' : ''}>${lock ? 'Locked' : poor ? 'Need ' + fmt(cost - s.coins) + ' more' : 'Buy'}</button></div>`;
      }).join('');
      const hy = Z.SPECIES.filter(p => p.zone === shopTab && p.hybrid);
      if (hy.length) cards += hy.map(p => { const h = Z.HYBRIDS.find(q => q.r === p.id); return `<div class="card locked"><span class="lock">Nursery</span><canvas data-pv="sp:${p.id}"></canvas><b>${esc(p.name)}</b><div class="meta">Crossbreed ${esc(Z.SP[h.a].name)} + ${esc(Z.SP[h.b].name)}</div></div>`; }).join('');
    }
    if (shopTab === 'decor') cards = Z.DECOR.map(d => {
      const lock = d.lvl > s.lvl, poor = d.cost > s.coins;
      return `<div class="card ${lock ? 'locked' : ''}">${lock ? `<span class="lock">Level ${d.lvl}</span>` : ''}<canvas data-pv="decor:${d.id}"></canvas><b>${esc(d.name)}</b><div class="meta">+${d.appeal} appeal · +${d.xp} XP</div><div class="price">${coinIc}${fmt(d.cost)}</div><button class="act" data-buy-decor="${d.id}" ${lock || poor ? 'disabled' : ''}>${lock ? 'Locked' : poor ? 'Need more' : 'Buy'}</button></div>`;
    }).join('');
    if (shopTab === 'build') cards = Z.BUILDINGS.map(d => {
      const lock = d.lvl > s.lvl, have = s.builds.filter(b => b.t === d.id).length >= d.max, poor = d.cost > s.coins;
      return `<div class="card ${lock ? 'locked' : ''}">${lock ? `<span class="lock">Level ${d.lvl}</span>` : ''}<canvas data-pv="build:${d.id}"></canvas><b>${esc(d.name)}</b><div class="meta">Breed babies and crossbreeds</div><div class="price">${coinIc}${fmt(d.cost)}</div><button class="act" data-buy-build="${d.id}" ${lock || have || poor ? 'disabled' : ''}>${lock ? 'Locked' : have ? 'Built' : poor ? 'Need more' : 'Buy'}</button></div>`;
    }).join('');
    const oceanOpen = s.chunks.some(k => +k.split(',')[0] >= 4);
    open(`<h2>Shop</h2><p>Appeal ${Z.appeal(s)} gives +${Math.round((Z.incomeMult(s) - 1) * 100)}% coins from every animal.</p>
      <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" aria-selected="${k === shopTab}" data-tab="${k}">${n}</button>`).join('')}</div>
      ${shopTab === 'ocean' && !oceanOpen ? '<p><b>Coral Bay is closed.</b> Buy the sea plots on the right side of your zoo (from level 10) to build lagoons.</p>' : ''}
      <div class="grid">${cards}</div>`, () => shop());
    Z.SPECIES.forEach(p => { if (p.lvl <= s.lvl) seen.add(p.id); });
  }
  $('#sheetBody').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.tab) return shop(d.tab);
    if (d.buySp) { close(); const p = Z.SP[d.buySp]; R.startPlacing({ kind: 'hab', sp: p.id, w: p.w, h: p.h, zone: p.zone, label: p.name + ' habitat · ' + fmt(Z.habCost(p.id)) }); return showPlace(); }
    if (d.placeInv) { close(); const p = Z.SP[d.placeInv]; R.startPlacing({ kind: 'inv', sp: p.id, w: p.w, h: p.h, zone: p.zone, label: p.name + ' · free' }); return showPlace(); }
    if (d.buyDecor) { close(); const p = Z.DC[d.buyDecor]; R.startPlacing({ kind: 'decor', decor: p.id, w: p.w, h: p.h, zone: 'land', label: p.name + ' · ' + fmt(p.cost) }); return showPlace(); }
    if (d.buyBuild) { close(); const p = Z.BD[d.buyBuild]; R.startPlacing({ kind: 'build', build: p.id, w: p.w, h: p.h, zone: 'land', label: p.name + ' · ' + fmt(p.cost) }); return showPlace(); }
    if (d.add) { const r = Z.addAnimal(+d.add, d.free === '1'); if (!r.ok) toast(r.err, 'bad'); else toast('New animal added!', 'good'); return sheetRefresh && sheetRefresh(); }
    if (d.rushHab) { const r = Z.rushHab(+d.rushHab); if (!r.ok) toast(r.err, 'bad'); return close(); }
    if (d.move) { const [k, id] = d.move.split(':'); close(); return startMove(k, +id); }
    if (d.sell) { const [k, id] = d.sell.split(':'); if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = 'Tap again to sell'; return; } const r = Z.sell(k, +id); if (r.ok) toast('Sold for ' + fmt(r.coins) + ' coins', 'gold'); else toast(r.err, 'bad'); return close(); }
    if (d.chunk) { const r = Z.buyChunk(d.chunk); if (r.ok) { toast('New land unlocked!', 'good'); close(); } else toast(r.err, 'bad'); return; }
    if (d.pick) { breedPick(d.pick); return; }
    if (d.breed) { const r = Z.startBreed(+d.breed, bsel[0], bsel[1]); if (!r.ok) toast(r.err, 'bad'); else { toast('Breeding started!', 'good'); bsel = []; } return sheetRefresh && sheetRefresh(); }
    if (d.rushBreed) { const r = Z.rushBreed(+d.rushBreed); if (!r.ok) toast(r.err, 'bad'); return sheetRefresh && sheetRefresh(); }
    if (d.claim) { const r = Z.claimBaby(+d.claim); if (!r.ok) toast(r.err, 'bad'); return sheetRefresh && sheetRefresh(); }
    if (d.reset) { if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = 'Tap again: erase everything'; return; } Z.reset(); R.visitors = []; close(); toast('New zoo started', 'good'); return; }
    if (d.goShop) { return shop(d.goShop); }
  });

  /* ---------- placement ---------- */
  function showPlace() { $('#placebar').hidden = false; $('#bar').style.visibility = 'hidden'; updatePlace(); }
  function updatePlace() { const P = R.placing; if (!P) return; $('#placeName').textContent = P.label; }
  function cancelPlace() { R.placing = null; $('#placebar').hidden = true; $('#bar').style.visibility = ''; }
  function startMove(kind, id) {
    const list = kind === 'hab' ? Z.S.habs : kind === 'decor' ? Z.S.decor : Z.S.builds, o = list.find(q => q.id === id);
    const d = kind === 'hab' ? Z.SP[o.sp] : kind === 'decor' ? Z.DC[o.t] : Z.BD[o.t];
    R.placing = { kind: 'move', mk: kind, obj: o, sp: kind === 'hab' ? o.sp : null, decor: kind === 'decor' ? o.t : null, build: kind === 'build' ? o.t : null, w: d.w, h: d.h, zone: d.zone || 'land', x: o.x, y: o.y, label: 'Move ' + d.name };
    showPlace();
  }
  $('#placeCancel').onclick = cancelPlace;
  $('#placeOk').onclick = () => {
    const P = R.placing; if (!P) return; let r;
    if (P.kind === 'hab') r = Z.buyHabitat(P.sp, P.x, P.y);
    if (P.kind === 'inv') r = Z.buyHabitat(P.sp, P.x, P.y, true);
    if (P.kind === 'decor') r = Z.buyDecor(P.decor, P.x, P.y);
    if (P.kind === 'build') r = Z.buyBuilding(P.build, P.x, P.y);
    if (P.kind === 'move') r = Z.move(P.mk, P.obj.id, P.x, P.y);
    if (!r.ok) return toast(r.err, 'bad');
    R.float((P.x + P.w / 2) * T, P.y * T, P.kind === 'move' ? 'Moved' : 'Built!', '#ffffff');
    if (P.kind === 'decor' && Z.DC[P.decor].cost <= Z.S.coins) { const s = Z.findSpot(P.w, P.h, 'land'); if (s) { P.x = s.x; P.y = s.y; return; } } // keep placing decor
    cancelPlace();
  };
  setInterval(() => { const P = R.placing; if (P) $('#placeOk').disabled = P.ok === false; }, 120);

  /* ---------- habitat panel ---------- */
  function habPanel(h) {
    if (!Z.S.habs.includes(h)) return close();
    const p = Z.SP[h.sp], full = h.n >= p.cap, left = Z.habLeft(h), inv = Z.S.inv[h.sp] || 0;
    const per = Math.round(p.inc * h.n * Z.incomeMult(Z.S));
    open(`<div class="hero"><canvas data-pv="sp:${p.id}"></canvas><div><h2>${esc(p.name)} habitat</h2>
      <div class="stat"><span>Animals <b>${h.n}/${p.cap}</b></span><span>Pays <b>${fmt(per)}</b> every <b>${dur(p.cyc)}</b></span></div></div></div>
      <div class="meter"><i style="width:${(1 - left / (p.cyc * 1000)) * 100}%"></i></div>
      <p>${left > 0 ? 'Coins ready in <b>' + time(left) + '</b>' : 'Coins are ready — tap the habitat to collect.'}</p>
      <div class="row">
        ${inv > 0 && !full ? `<button class="go" data-add="${h.id}" data-free="1">Add from Nursery (${inv})</button>` : ''}
        ${!p.hybrid ? `<button class="act" data-add="${h.id}" ${full || p.cost > Z.S.coins ? 'disabled' : ''}>${full ? 'Habitat full' : 'Add ' + p.name + ' · ' + fmt(p.cost)}</button>` : ''}
        ${left > 0 ? `<button class="ghost" data-rush-hab="${h.id}">Finish now · ${Z.rushCost(left)} gem${Z.rushCost(left) > 1 ? 's' : ''}</button>` : ''}
        <button class="ghost" data-move="hab:${h.id}">Move</button>
        <button class="ghost" data-sell="hab:${h.id}">Sell</button>
      </div>`, () => habPanel(h));
  }
  /* ---------- nursery ---------- */
  let bsel = [];
  function breedPick(id) { if (bsel.length >= 2) bsel = []; bsel.push(id); sheetRefresh && sheetRefresh(); }
  function nursery(n) {
    if (!Z.S.builds.includes(n)) return close();
    let body = '';
    if (n.job) {
      const left = Z.breedLeft(n), r = Z.SP[n.job.r];
      body = `<div class="pair"><div class="slot"><canvas data-pv="sp:${n.job.a}"></canvas></div>+<div class="slot"><canvas data-pv="sp:${n.job.b}"></canvas></div>→<div class="slot"><canvas data-pv="sp:${r.id}"></canvas></div></div>
        <p>${left > 0 ? 'Baby ' + esc(r.name) + ' arrives in <b>' + time(left) + '</b>' : 'Your baby ' + esc(r.name) + ' is here!'}</p>
        <div class="meter"><i style="width:${(1 - left / n.job.dur) * 100}%"></i></div>
        <div class="row">${left > 0 ? `<button class="act" data-rush-breed="${n.id}">Finish now · ${Z.rushCost(left)} gems</button>` : `<button class="go" data-claim="${n.id}">Welcome the baby</button>`}</div>`;
    } else {
      const own = Z.ownedSpecies();
      const res = bsel.length === 2 ? Z.breedResult(bsel[0], bsel[1]) : null, err = bsel.length === 2 ? Z.canBreed(bsel[0], bsel[1]) : null;
      body = `<p>Pick two parents. Two of the same animal make a baby. Some different pairs make a rare crossbreed.</p>
        <div class="pair"><div class="slot">${bsel[0] ? `<canvas data-pv="sp:${bsel[0]}"></canvas>` : 'Parent 1'}</div>+<div class="slot">${bsel[1] ? `<canvas data-pv="sp:${bsel[1]}"></canvas>` : 'Parent 2'}</div>→<div class="slot">${res ? `<canvas data-pv="sp:${res}"></canvas>` : '?'}</div></div>
        ${bsel.length === 2 ? (err ? `<p><b>${esc(err)}</b></p>` : `<p>Makes a <b>${esc(Z.SP[res].name)}</b> in ${dur(Z.breedTime(res))} for ${fmt(Z.breedCost(res))} coins.</p>`) : ''}
        <div class="chips">${own.map(id => `<button class="chip" data-pick="${id}" aria-pressed="${bsel.includes(id)}"><canvas data-pv="sp:${id}"></canvas>${esc(Z.SP[id].name)} ×${Z.count(Z.S, id)}</button>`).join('') || '<p>Build some habitats first.</p>'}</div>
        <h3>Known crossbreeds</h3><p>${Z.HYBRIDS.map(h => esc(Z.SP[h.a].name) + ' + ' + esc(Z.SP[h.b].name) + ' → ' + esc(Z.SP[h.r].name)).join('<br>')}</p>
        <div class="row"><button class="go" data-breed="${n.id}" ${bsel.length === 2 && !err ? '' : 'disabled'}>Start breeding</button></div>`;
    }
    open(`<h2>Nursery</h2>${body}<div class="row"><button class="ghost" data-move="build:${n.id}">Move</button></div>`, () => nursery(n));
  }
  function decorPanel(o) {
    const d = Z.DC[o.t];
    open(`<div class="hero"><canvas data-pv="decor:${o.t}"></canvas><div><h2>${esc(d.name)}</h2><p>+${d.appeal} appeal</p></div></div>
      <div class="row"><button class="ghost" data-move="decor:${o.id}">Move</button><button class="ghost" data-sell="decor:${o.id}">Sell</button></div>`);
  }
  function chunkPanel(key) {
    const [cx, cy] = key.split(',').map(Number), info = Z.chunkInfo(cx, cy), can = Z.chunkBuyable(key);
    open(`<h2>${info.ocean ? 'Coral Bay plot' : 'New land'}</h2>
      <p>${info.ocean ? 'Sea plots hold lagoons for seals, dolphins, orcas and whales.' : 'More room for habitats and decor.'}</p>
      ${!can ? '<p><b>Expand next to your zoo first.</b></p>' : info.lvl > Z.S.lvl ? `<p><b>Reach level ${info.lvl} to buy this.</b></p>` : ''}
      <div class="row"><button class="act" data-chunk="${key}" ${!can || info.lvl > Z.S.lvl || info.cost > Z.S.coins ? 'disabled' : ''}>Buy for ${fmt(info.cost)} coins</button></div>`);
  }
  function menu() {
    const s = Z.S;
    open(`<h2>Wildtide Zoo</h2><p>Animals earn coins on a timer — tap a habitat when the coin bubble shows. Spend coins on new animals, land and decor. Decor raises appeal, which boosts every animal's income. Build the Nursery at level 4 to breed babies and rare crossbreeds. Open Coral Bay at level 10 for sea animals.</p>
      <div class="stat"><span>Collected <b>${fmt(s.stats.coinsEarned)}</b> coins</span><span>Babies <b>${s.stats.bred}</b></span><span>Animals <b>${s.habs.reduce((a, h) => a + h.n, 0)}</b></span></div>
      <p>Your zoo saves in this browser.</p>
      <div class="row"><button class="ghost" data-reset="1">Start a new zoo</button></div>`);
  }

  /* ---------- events ---------- */
  Z.on((t, d) => {
    if (t === 'ui:hab') habPanel(d);
    if (t === 'ui:build') { bsel = []; nursery(d); }
    if (t === 'ui:decor') decorPanel(d);
    if (t === 'ui:chunk') chunkPanel(d);
    if (t === 'levelup') {
      open(`<div class="levelup"><h2>Level up!</h2><div class="num">${d.lvl}</div><p>+${d.gems} gem${d.gems > 1 ? 's' : ''}</p>
        ${d.unlocks.length ? `<p>Unlocked: <b>${d.unlocks.map(esc).join(', ')}</b></p>` : ''}
        <div class="row" style="justify-content:center"><button class="act" data-go-shop="${Z.SPECIES.some(p => p.lvl === d.lvl && p.zone === 'ocean') ? 'ocean' : 'land'}">Open shop</button><button class="ghost" data-close>Keep playing</button></div></div>`);
    }
    if (t === 'goal') toast('Goal done: ' + d.g.text + '!', 'gold');
    if (t === 'baby') toast(d.placed ? 'A baby ' + Z.SP[d.sp].name + ' joined its family!' : 'Baby ' + Z.SP[d.sp].name + ' is waiting in the Shop to be placed', 'good');
    if (t === 'expand' && d.ocean) toast('Coral Bay is open! Sea animals are in the Shop.', 'good');
    if (t === 'reset') { $('#goals').dataset.k = ''; }
    if (!t.startsWith('ui:')) Z.save();
  });

  $('#shopBtn').onclick = () => shop();
  $('#menuBtn').onclick = menu;
  $('#lvlBtn').onclick = () => toast('Level ' + Z.S.lvl + ': ' + fmt(Z.S.xp) + ' / ' + fmt(Z.xpNeed(Z.S.lvl)) + ' XP');

  /* ---------- boot ---------- */
  if (!Z.noSave) Z.load();
  R.init($('#world'));
  paintIcons();
  setInterval(() => { hud(); if (sheetRefresh && !$('#sheet').hidden && !$('#sheetBody [data-armed="1"]')) { const y = $('.panel').scrollTop; sheetRefresh(); $('.panel').scrollTop = y; } }, 1000);
  setInterval(hud, 200);
  setInterval(Z.save, 5000);
  document.addEventListener('visibilitychange', Z.save);
  hud();
  if (!Z.S.habs.length && !Z.noSave) setTimeout(() => toast('Welcome! Tap Shop and build your first Bunny habitat.', 'good'), 600);
})(window.Z);
