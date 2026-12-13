'use strict';
/* STARFORGE ASCENT — rendering, effects, synth audio. */
window.SF = window.SF || {};
SF.esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* ---------- WebAudio synth SFX (muted by default) ---------- */
SF.soundOn = false;
SF._ac = null;
SF.sfx = function (kind) {
  if (!SF.soundOn) return;
  try {
    SF._ac = SF._ac || new (window.AudioContext || window.webkitAudioContext)();
    const ac = SF._ac, t = ac.currentTime;
    const osc = ac.createOscillator(), gain = ac.createGain();
    const conf = { attack: [220, 60, 'sawtooth', .16], skill: [520, 880, 'sine', .14],
                   hurt: [140, 70, 'square', .18], coin: [990, 1320, 'sine', .12],
                   win: [523, 1046, 'triangle', .4] }[kind] || [440, 660, 'sine', .12];
    osc.type = conf[2];
    osc.frequency.setValueAtTime(conf[0], t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, conf[1]), t + conf[3]);
    gain.gain.setValueAtTime(.12, t);
    gain.gain.exponentialRampToValueAtTime(.001, t + conf[3]);
    osc.connect(gain).connect(ac.destination);
    osc.start(t); osc.stop(t + conf[3] + .02);
  } catch (e) { /* audio unavailable */ }
};

/* ---------- floating combat effects ---------- */
SF.fx = {
  layer: () => document.getElementById('fxlayer'),
  float: function (anchorEl, text, cls) {
    const layer = SF.fx.layer(); if (!layer || !anchorEl) return;
    const r = anchorEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'float-num ' + (cls || '');
    el.textContent = text;
    el.style.left = (r.left + r.width / 2 + (Math.random() * 40 - 20)) + 'px';
    el.style.top = (r.top + r.height * 0.28) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  },
  burst: function (anchorEl, color, n) {
    const layer = SF.fx.layer(); if (!layer || !anchorEl) return;
    const r = anchorEl.getBoundingClientRect();
    for (let i = 0; i < (n || 14); i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.background = color;
      p.style.left = (r.left + r.width / 2) + 'px';
      p.style.top = (r.top + r.height / 2) + 'px';
      const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 90;
      p.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(ang) * dist - 30 + 'px');
      layer.appendChild(p);
      setTimeout(() => p.remove(), 750);
    }
  },
  enemyEl: e => document.querySelector(`[data-enemy="${e.key}"]`),
  heroEl: () => document.querySelector('.hero-unit'),
  hit: function (e, dmg, blocked, opts) {
    const el = SF.fx.enemyEl(e); if (!el) return;
    el.classList.remove('hit-flash'); void el.offsetWidth; el.classList.add('hit-flash');
    if (dmg > 0) SF.fx.float(el, '-' + dmg, opts && opts.poison ? 'poison-num' : dmg >= 15 ? 'big-num' : '');
    else if (blocked > 0) SF.fx.float(el, '🛡' + blocked, 'block-num');
    SF.fx.burst(el, opts && opts.poison ? '#7CFC6B' : '#ffd166', dmg >= 15 ? 22 : 12);
    if (dmg >= 18) document.body.classList.add('shake'), setTimeout(() => document.body.classList.remove('shake'), 320);
  },
  death: function (e) {
    const el = SF.fx.enemyEl(e); if (!el) return;
    SF.fx.burst(el, '#ff5fd2', 34); SF.fx.burst(el, '#7df3ff', 22);
    el.classList.add('dying');
  },
  playerHit: function (dmg, blocked) {
    const el = SF.fx.heroEl(); if (!el) return;
    if (dmg > 0) { SF.fx.float(el, '-' + dmg, 'hurt-num'); el.classList.remove('hit-flash'); void el.offsetWidth; el.classList.add('hit-flash'); SF.sfx('hurt'); }
    else if (blocked > 0) SF.fx.float(el, '🛡' + blocked, 'block-num');
  },
  block: function () { const el = SF.fx.heroEl(); if (el) { el.classList.add('shield-up'); setTimeout(() => el.classList.remove('shield-up'), 600); } },
  heal: function (n) { const el = SF.fx.heroEl(); if (el) { SF.fx.float(el, '+' + n, 'heal-num'); SF.fx.burst(el, '#6bffb8', 12); } },
  buff: function () { const el = SF.fx.heroEl(); if (el) SF.fx.burst(el, '#c084fc', 16); },
  revive: function () { const el = SF.fx.heroEl(); if (el) { SF.fx.float(el, 'REBORN!', 'big-num'); SF.fx.burst(el, '#ffb347', 40); } },
};

/* ---------- shared pieces ---------- */
SF.hudHTML = function () {
  const G = SF.G;
  if (!G) return '';
  const relics = G.relics.map(id => `<span class="relic-chip" title="${SF.esc(SF.RELICS[id].name)} — ${SF.esc(SF.RELICS[id].text)}">${SF.RELICS[id].icon}</span>`).join('');
  return `<div class="hud">
    <span class="hud-item hp">❤️ ${G.hp}/${G.maxHp}</span>
    <span class="hud-item gold">🪙 ${G.gold}</span>
    <span class="hud-item">Act ${G.act} · Floor ${G.floor || '—'}</span>
    <span class="hud-item shards">✦ ${SF.meta.shards + G.shardsEarned}</span>
    <span class="hud-relics">${relics}</span>
    <button class="hud-btn" data-act="deck">Deck ${G.deck.length}</button>
    <button class="hud-btn" data-act="sound">${SF.soundOn ? '🔊' : '🔇'}</button>
  </div>`;
};
SF.cardHTML = function (inst, opts) {
  opts = opts || {};
  const def = SF.cardDef(inst);
  const gems = def.rarity === 'rare' ? '◆◆◆' : def.rarity === 'uncommon' ? '◆◆' : '◆';
  const sel = opts.selected ? ' selected' : '';
  const dis = opts.disabled ? ' disabled' : '';
  return `<div class="card rarity-${def.rarity} type-${def.type}${sel}${dis}${inst.up ? ' upgraded' : ''}"
      ${opts.attrs || ''} title="${SF.esc(SF.cardName(inst))}">
    <div class="card-frame"></div>
    <div class="cost-gem">${def.cost}</div>
    <div class="card-name">${SF.esc(SF.cardName(inst))}</div>
    <div class="card-art">${SF.iconSVG(def.icon)}<span class="art-halo"></span></div>
    <div class="card-ribbon">${def.type} · ${def.rarity} <span class="gems">${gems}</span>${inst.up ? ' <span class="up-gem">+</span>' : ''}</div>
    <div class="card-text">${SF.cardText(inst)}</div>
  </div>`;
};
SF.statusChips = function (s) {
  const chips = [];
  if (s.block) chips.push(`<span class="chip block-chip" title="Block">🛡️ ${s.block}</span>`);
  if (s.str) chips.push(`<span class="chip" title="Strength">💪 ${s.str}</span>`);
  if (s.dex) chips.push(`<span class="chip" title="Dexterity">🦿 ${s.dex}</span>`);
  if (s.thorns) chips.push(`<span class="chip" title="Thorns">🌵 ${s.thorns}</span>`);
  if (s.vuln) chips.push(`<span class="chip debuff" title="Vulnerable: takes 50% more attack damage">💥 ${s.vuln}</span>`);
  if (s.weak) chips.push(`<span class="chip debuff" title="Weak: deals 25% less attack damage">🌀 ${s.weak}</span>`);
  if (s.poison) chips.push(`<span class="chip poison" title="Poison: takes damage each turn">☠️ ${s.poison}</span>`);
  return chips.length ? `<div class="chips">${chips.join('')}</div>` : '';
};
SF.hpBar = function (hp, max, cls) {
  const pct = Math.max(0, Math.min(100, hp / max * 100));
  return `<div class="hpbar ${cls || ''}"><div class="hpfill" style="width:${pct}%"></div><span>${hp} / ${max}</span></div>`;
};
SF.intentHTML = function (e) {
  const m = SF.intentOf(e);
  let icon, label;
  if (m.k === 'atk' || m.k === 'atkdebuff') {
    icon = '⚔️'; label = SF.intentValue(e) + (m.hits > 1 ? '×' + m.hits : '');
    if (m.vuln) label += ' 💥'; if (m.weak) label += ' 🌀';
  } else if (m.k === 'block') { icon = '🛡️'; label = m.v; }
  else if (m.k === 'buff') { icon = '⬆️'; label = 'STR+' + (m.str || 2); }
  else { icon = '🌀'; label = (m.vuln ? '💥' + m.vuln + ' ' : '') + (m.weak ? '🌀' + m.weak : ''); }
  return `<div class="intent" title="Enemy intent">${icon} ${label}</div>`;
};

/* ---------- screens ---------- */
SF.screens = {};
SF.screens.title = function () {
  return `<div class="screen title-screen">
    <div class="title-hero">${SF.heroSVG()}</div>
    <h1 class="game-title">STARFORGE<span>ASCENT</span></h1>
    <p class="tagline">Pilot THE FORGED up the shattered sky-forge. Three acts. One Warden. Your deck is your blade.</p>
    <div class="title-btns">
      <button class="big-btn primary" data-act="start">⚔️ Begin the Ascent</button>
      <button class="big-btn" data-act="forge">✦ Forge Upgrades <span class="shard-count">${SF.meta.shards} shards</span></button>
      <button class="big-btn ghost" data-act="howto">How to Play</button>
    </div>
    <p class="title-foot">${SF.meta.runs} runs · ${SF.meta.wins} victories · 37 cards · 12 relics · keyboard &amp; touch</p>
  </div>`;
};
SF.screens.howto = function () {
  return `<div class="screen panel-screen"><div class="panel">
    <h2>How to Play</h2>
    <p>Climb <b>3 acts</b> of a branching map. Each act ends with the <b>STARFORGE WARDEN</b>.</p>
    <p>In battle you have <b>3 Energy</b> and draw <b>5 cards</b> each turn. Enemies telegraph their
       <b>intent</b> above their heads — block the big hits, exploit 💥 Vulnerable, stack ☠️ Poison.</p>
    <p>Win battles to draft new cards, spend Gold in shops, rest to heal or upgrade, and grab relics.
       Dying still earns <b>Star Shards ✦</b> for permanent Forge Upgrades.</p>
    <p>Keys: <b>1–9</b> select card · click enemy to strike · <b>Space</b> end turn · <b>Esc</b> cancel.</p>
    <button class="big-btn primary" data-act="title">Back</button>
  </div></div>`;
};
SF.screens.forge = function () {
  const cards = SF.UPGRADES.map(u => {
    const owned = SF.hasUp(u.id);
    const afford = SF.meta.shards >= u.cost;
    return `<div class="upgrade-card${owned ? ' owned' : ''}">
      <div class="up-icon">${u.icon}</div>
      <div class="up-name">${u.name}</div>
      <div class="up-text">${u.text}</div>
      ${owned ? '<div class="up-owned">FORGED ✓</div>'
              : `<button class="buy-btn" data-act="buy-upgrade" data-id="${u.id}" ${afford ? '' : 'disabled'}>✦ ${u.cost}</button>`}
    </div>`;
  }).join('');
  return `<div class="screen panel-screen">
    <h2 class="screen-title">✦ Forge Upgrades</h2>
    <p class="screen-sub">Permanent power, bought with Star Shards earned every run — win or lose. You hold <b>${SF.meta.shards} ✦</b>.</p>
    <div class="upgrade-grid">${cards}</div>
    <button class="big-btn primary" data-act="title">Back to Title</button>
  </div>`;
};
SF.screens.map = function () {
  const G = SF.G, avail = SF.availableNodes();
  const W = 720, rowH = 72, H = 8 * rowH + 26;
  const pos = n => {
    const layer = G.map[n.layer];
    const x = layer.length === 1 ? W / 2 : 90 + (W - 180) * (n.idx / (layer.length - 1));
    return { x, y: H - 60 - n.layer * rowH };
  };
  let lines = '', nodes = '';
  G.map.flat().forEach(n => {
    const a = pos(n);
    n.next.forEach(id => {
      const b = pos(SF.nodeById(id));
      const hot = G.node && G.node.id === n.id;
      lines += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="map-line${hot ? ' hot' : ''}"/>`;
    });
  });
  G.map.flat().forEach(n => {
    const p = pos(n), meta = SF.NODE_META[n.type];
    const isAvail = avail.includes(n);
    const isCur = G.node && G.node.id === n.id;
    nodes += `<g class="map-node type-${n.type}${isAvail ? ' avail' : ''}${n.done ? ' done' : ''}${isCur ? ' current' : ''}"
        ${isAvail ? `data-act="node" data-id="${n.id}"` : ''} transform="translate(${p.x},${p.y})">
      <circle r="${n.type === 'boss' ? 34 : 27}" class="node-disc"/>
      <text class="node-icon" y="8">${meta.icon}</text>
      <text class="node-label" y="${n.type === 'boss' ? 52 : 44}">${meta.label}</text>
    </g>`;
  });
  return `<div class="screen map-screen">
    ${SF.hudHTML()}
    <h2 class="screen-title">Act ${G.act} — ${['The Shattered Base', 'The Burning Galleries', 'The Warden\'s Crown'][G.act - 1]}</h2>
    <p class="screen-sub">Choose your path upward. 💀 Elites guard relics; the 👑 Warden waits at the crown.</p>
    <svg class="map-svg" viewBox="0 0 ${W} ${H}">${lines}${nodes}</svg>
  </div>`;
};

SF.screens.battle = function () {
  const G = SF.G, c = G.combat;
  const enemies = c.enemies.map(e => `
    <div class="unit enemy-unit${e.alive ? '' : ' dead'}${c.selected && SF.needsTarget(c.selected) && e.alive ? ' targetable' : ''}"
         data-enemy="${e.key}" data-act="enemy" data-key="${e.key}">
      ${e.alive ? SF.intentHTML(e) : '<div class="intent gone">✖</div>'}
      <div class="mech-wrap ${e.def.boss ? 'boss-size' : e.def.elite ? 'elite-size' : ''}">${SF.enemySVG(e.def)}</div>
      <div class="unit-name">${e.def.name}</div>
      ${SF.hpBar(e.hp, e.maxHp, 'enemy-hp')}
      ${SF.statusChips(e)}
    </div>`).join('');
  const hand = c.hand.map((inst, i) => SF.cardHTML(inst, {
    selected: c.selected && c.selected.uid === inst.uid,
    disabled: !SF.canPlay(inst),
    attrs: `data-act="card" data-uid="${inst.uid}" style="--i:${i};--n:${c.hand.length}"`,
  })).join('');
  const orbs = Array.from({ length: Math.max(c.maxEnergy, c.energy) }, (_, i) =>
    `<span class="energy-orb${i < c.energy ? ' full' : ''}"></span>`).join('');
  return `<div class="screen battle-screen">
    ${SF.hudHTML()}
    <div class="arena">
      <div class="unit hero-unit" data-act="hero">
        <div class="mech-wrap hero-size">${SF.heroSVG()}</div>
        <div class="unit-name hero-name">THE FORGED</div>
        ${SF.hpBar(G.hp, G.maxHp, 'hero-hp')}
        ${SF.statusChips(c.p)}
      </div>
      <div class="enemies">${enemies}</div>
    </div>
    <div class="battle-bar">
      <div class="pile" title="Draw pile">🂠 ${c.drawPile.length}</div>
      <div class="energy-wrap">${orbs}<span class="energy-num">${c.energy}/${c.maxEnergy}</span></div>
      <div class="turn-label">Turn ${c.turn}${c.selected ? ' — choose a target' : ''}</div>
      <button class="end-turn" data-act="endturn">End Turn ⏭</button>
      <div class="pile" title="Discard pile">♻️ ${c.discard.length}</div>
    </div>
    <div class="hand" style="--n:${c.hand.length}">${hand || '<div class="hand-empty">No cards in hand</div>'}</div>
  </div>`;
};
SF.screens.reward = function () {
  const G = SF.G, r = G.reward;
  const cards = r.cards.map(id => SF.cardHTML(SF.newCard(id), { attrs: `data-act="reward-card" data-id="${id}"` })).join('');
  return `<div class="screen panel-screen">
    ${SF.hudHTML()}
    <h2 class="screen-title">${r.boss ? '👑 Warden Defeated!' : '⚔️ Victory!'}</h2>
    <p class="screen-sub">Spoils: <b class="gold-text">🪙 ${r.gold} Gold</b>${r.relic ? ` · Relic: <b>${SF.RELICS[r.relic].icon} ${SF.RELICS[r.relic].name}</b> — ${SF.RELICS[r.relic].text}` : ''}</p>
    <p class="screen-sub">Choose a card to add to your deck:</p>
    <div class="reward-cards">${cards}</div>
    <button class="big-btn ghost" data-act="skip-reward">Skip card</button>
  </div>`;
};
SF.screens.shop = function () {
  const G = SF.G, s = G.shop;
  const cards = s.cards.map((item, i) => `
    <div class="shop-item${item.sold ? ' sold' : ''}">
      ${SF.cardHTML(SF.newCard(item.id), { attrs: item.sold ? '' : `data-act="buy-card" data-i="${i}"` })}
      <div class="price ${G.gold < item.price ? 'cant' : ''}">${item.sold ? 'SOLD' : '🪙 ' + item.price}</div>
    </div>`).join('');
  const relics = s.relics.map((item, i) => `
    <div class="shop-relic${item.sold ? ' sold' : ''}" ${item.sold ? '' : `data-act="buy-relic" data-i="${i}"`}>
      <div class="relic-big">${SF.RELICS[item.id].icon}</div>
      <div class="relic-name">${SF.RELICS[item.id].name}</div>
      <div class="relic-text">${SF.RELICS[item.id].text}</div>
      <div class="price ${G.gold < item.price ? 'cant' : ''}">${item.sold ? 'SOLD' : '🪙 ' + item.price}</div>
    </div>`).join('');
  return `<div class="screen panel-screen">
    ${SF.hudHTML()}
    <h2 class="screen-title">🛒 Scrap Merchant</h2>
    <div class="shop-cards">${cards}</div>
    <div class="shop-row">${relics}
      <div class="shop-relic${s.removed ? ' sold' : ''}" ${s.removed ? '' : 'data-act="remove-card"'}>
        <div class="relic-big">✂️</div><div class="relic-name">Card Removal</div>
        <div class="relic-text">Remove a random card from your deck.</div>
        <div class="price ${G.gold < s.removePrice ? 'cant' : ''}">${s.removed ? 'DONE' : '🪙 ' + s.removePrice}</div>
      </div>
    </div>
    <button class="big-btn primary" data-act="leave">Leave Shop</button>
  </div>`;
};
SF.screens.rest = function () {
  const G = SF.G;
  const upgradable = G.deck.filter(c => !c.up);
  return `<div class="screen panel-screen"><div class="panel">
    ${SF.hudHTML()}
    <div class="event-art">🔥</div>
    <h2>Rest Site</h2>
    <p>A sheltered alcove in the forge wall. Embers drift like slow stars.</p>
    <div class="choice-row">
      <button class="big-btn primary" data-act="rest-heal">Rest — heal ${Math.floor(G.maxHp * 0.3)} HP</button>
      <button class="big-btn" data-act="rest-upgrade" ${upgradable.length ? '' : 'disabled'}>Smith — upgrade a card</button>
    </div>
    <div id="upgrade-list"></div>
  </div></div>`;
};
SF.screens.event = function () {
  const G = SF.G, ev = G.event;
  const choices = ev.choices.map((ch, i) => {
    const locked = ch.needGold && G.gold < ch.needGold;
    return `<button class="choice-btn" data-act="event-choice" data-i="${i}" ${locked ? 'disabled' : ''}>${SF.esc(ch.label)}</button>`;
  }).join('');
  return `<div class="screen panel-screen"><div class="panel">
    ${SF.hudHTML()}
    <div class="event-art">${ev.art}</div>
    <h2>${SF.esc(ev.title)}</h2>
    <p>${SF.esc(ev.text)}</p>
    <div class="choice-col">${choices}</div>
  </div></div>`;
};
SF.screens.treasure = function () {
  const G = SF.G;
  const relics = G.treasure.map(id => `
    <div class="shop-relic treasure-relic" data-act="take-relic" data-id="${id}">
      <div class="relic-big">${SF.RELICS[id].icon}</div>
      <div class="relic-name">${SF.RELICS[id].name}</div>
      <div class="relic-text">${SF.RELICS[id].text}</div>
    </div>`).join('');
  return `<div class="screen panel-screen">
    ${SF.hudHTML()}
    <h2 class="screen-title">🎁 Treasure Cache</h2>
    <p class="screen-sub">Choose one relic:</p>
    <div class="shop-row">${relics || '<p>The cache is empty. +50 Gold instead.</p>'}</div>
    ${relics ? '' : '<button class="big-btn primary" data-act="treasure-gold">Take 50 Gold</button>'}
  </div>`;
};
SF.screens.end = function () {
  const G = SF.G;
  return `<div class="screen panel-screen"><div class="panel end-panel">
    <div class="event-art">${G.won ? '👑' : '💀'}</div>
    <h2>${G.won ? 'THE FORGE IS YOURS' : 'THE FORGED FALLS'}</h2>
    <p>${G.won ? 'The Warden\'s crown crashes into the clouds below. Dawn breaks over the sky-forge.'
              : 'Your mech tumbles through cloud and ember... but the forge remembers.'}</p>
    <div class="end-stats">
      <div><span>Act reached</span><b>${G.act}</b></div>
      <div><span>Kills</span><b>${G.kills}</b></div>
      <div><span>Elites slain</span><b>${G.elitesKilled}</b></div>
      <div><span>Wardens felled</span><b>${G.bossesKilled}</b></div>
      <div><span>Star Shards earned</span><b class="gold-text">✦ ${G.shardsEarned}</b></div>
    </div>
    <div class="choice-row">
      <button class="big-btn primary" data-act="start">⚔️ New Run</button>
      <button class="big-btn" data-act="forge">✦ Forge Upgrades</button>
      <button class="big-btn ghost" data-act="title">Title</button>
    </div>
  </div></div>`;
};
SF.screens.deck = function () {
  const G = SF.G;
  const cards = G.deck.map(inst => SF.cardHTML(inst)).join('');
  return `<div class="screen panel-screen">
    <h2 class="screen-title">Your Deck (${G.deck.length})</h2>
    <div class="deck-grid">${cards}</div>
    <button class="big-btn primary" data-act="back">Back</button>
  </div>`;
};

/* ---------- render root ---------- */
SF.render = function () {
  const app = document.getElementById('app');
  const screen = SF.G ? SF.G.screen : 'title';
  app.innerHTML = (SF.screens[screen] || SF.screens.title)();
};
