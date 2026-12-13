'use strict';
/* STARFORGE ASCENT — game engine: run state, map generation, combat rules. */
window.SF = window.SF || {};

/* ---------- seeded RNG ---------- */
SF.makeRng = function (seed) {
  let s = (seed >>> 0) || 1;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
SF.rng = SF.makeRng(Date.now() % 2147483647);
SF.ri = (a, b) => a + Math.floor(SF.rng() * (b - a + 1));
SF.pick = arr => arr[Math.floor(SF.rng() * arr.length)];
SF.shuffle = function (arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(SF.rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/* ---------- meta progression (localStorage with in-memory fallback) ---------- */
SF.meta = { shards: 0, upgrades: {}, runs: 0, wins: 0 };
SF._memSave = null;
SF.loadMeta = function () {
  try {
    const raw = localStorage.getItem('starforge-ascent-meta');
    if (raw) SF.meta = Object.assign(SF.meta, JSON.parse(raw));
  } catch (e) { if (SF._memSave) SF.meta = SF._memSave; }
};
SF.saveMeta = function () {
  SF._memSave = JSON.parse(JSON.stringify(SF.meta));
  try { localStorage.setItem('starforge-ascent-meta', JSON.stringify(SF.meta)); } catch (e) { /* in-memory only */ }
};
SF.hasUp = id => !!SF.meta.upgrades[id];

/* ---------- card helpers ---------- */
SF.cardDef = function (inst) {
  const base = SF.CARDS[inst.id];
  if (!inst.up) return base;
  return Object.assign({}, base, base.up || {}, { fx: (base.up && base.up.fx) || base.fx });
};
SF.cardName = inst => SF.CARDS[inst.id].name + (inst.up ? '+' : '');
SF.cardText = function (inst) {
  const def = SF.cardDef(inst), fx = def.fx;
  return def.text.replace(/\{(\w+)\}/g, (m, k) => {
    const v = fx[k] !== undefined ? fx[k] : (fx.power && fx.power[k]);
    return v === undefined ? m : `<b class="num">${v}</b>`;
  }).replace(/\b(Block|Vulnerable|Weak|Poison|Strength|Dexterity|Thorns|Energy|Exhaust)\b/g, '<span class="kw kw-$1">$1</span>');
};
SF.newCard = id => ({ id, up: false, uid: Math.random().toString(36).slice(2, 9) });

/* ---------- run state ---------- */
SF.G = null;
SF.newRun = function (seed) {
  if (seed !== undefined) SF.rng = SF.makeRng(seed);
  const maxHp = 90 + (SF.hasUp('vitality') ? 10 : 0);
  SF.G = {
    screen: 'map', act: 1, floor: 0, hp: maxHp, maxHp,
    gold: 110 + (SF.hasUp('warfund') ? 60 : 0),
    deck: SF.STARTER_DECK.map(SF.newCard),
    relics: [], map: null, node: null, combat: null,
    reward: null, shop: null, event: null, treasure: null,
    shardsEarned: 0, kills: 0, elitesKilled: 0, bossesKilled: 0,
    reviveUsed: false, log: [],
  };
  if (SF.hasUp('heirloom')) SF.gainRelic(SF.pick(Object.keys(SF.RELICS)));
  SF.genMap();
  return SF.G;
};
SF.hasRelic = id => SF.G.relics.includes(id);
SF.gainRelic = function (id) {
  if (SF.hasRelic(id)) { SF.G.gold += 40; return; }
  SF.G.relics.push(id);
  if (id === 'ironheart') { SF.G.maxHp += 12; SF.heal(12); }
};
SF.heal = n => { SF.G.hp = Math.min(SF.G.maxHp, SF.G.hp + n); };

/* ---------- branching map: 7 layers + boss ---------- */
SF.genMap = function () {
  const layers = [];
  const width = () => SF.ri(2, 4);
  for (let l = 0; l < 7; l++) {
    const nodes = [];
    const n = l === 0 ? 3 : width();
    for (let i = 0; i < n; i++) {
      let type = 'battle';
      if (l === 3) type = SF.pick(['treasure', 'event', 'shop']);
      else if (l === 6) type = SF.pick(['rest', 'shop', 'elite']);
      else if (l > 0) {
        const r = SF.rng();
        type = r < 0.52 ? 'battle' : r < 0.64 ? 'event' : r < 0.74 ? 'elite' : r < 0.84 ? 'shop' : r < 0.93 ? 'rest' : 'treasure';
      }
      nodes.push({ id: l + '-' + i, layer: l, idx: i, type, next: [], done: false });
    }
    layers.push(nodes);
  }
  layers.push([{ id: 'boss', layer: 7, idx: 0, type: 'boss', next: [], done: false }]);
  for (let l = 0; l < 7; l++) {
    const cur = layers[l], nxt = layers[l + 1];
    cur.forEach((node, i) => {
      const targets = new Set();
      const center = Math.round(i * (nxt.length - 1) / Math.max(1, cur.length - 1));
      targets.add(Math.min(nxt.length - 1, Math.max(0, center)));
      if (SF.rng() < 0.55) targets.add(SF.ri(0, nxt.length - 1));
      node.next = [...targets].sort((a, b) => a - b).map(j => nxt[j].id);
    });
    nxt.forEach((node, j) => {
      if (!cur.some(c => c.next.includes(node.id))) {
        const from = cur[Math.min(cur.length - 1, Math.round(j * (cur.length - 1) / Math.max(1, nxt.length - 1)))];
        from.next.push(node.id); from.next.sort();
      }
    });
  }
  SF.G.map = layers;
  SF.G.node = null;
};
SF.nodeById = function (id) {
  for (const layer of SF.G.map) for (const n of layer) if (n.id === id) return n;
  return null;
};
SF.availableNodes = function () {
  if (!SF.G.node) return SF.G.map[0];
  return SF.G.node.next.map(SF.nodeById).filter(Boolean);
};
SF.enterNode = function (node) {
  SF.G.node = node; node.done = true;
  SF.G.floor = node.layer + 1;
  SF.G.shardsEarned += 2;
  if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') SF.startCombat(node.type);
  else if (node.type === 'shop') SF.openShop();
  else if (node.type === 'event') { SF.G.event = SF.pick(SF.EVENTS); SF.G.screen = 'event'; }
  else if (node.type === 'treasure') { SF.G.treasure = SF.relicChoices(3); SF.G.screen = 'treasure'; }
  else if (node.type === 'rest') SF.G.screen = 'rest';
  SF.render();
};
SF.relicChoices = function (n) {
  const pool = Object.keys(SF.RELICS).filter(id => !SF.hasRelic(id));
  SF.shuffle(pool);
  return pool.slice(0, n);
};

/* ---------- combat ---------- */
SF.scaleHp = function (base, kind) {
  const actMul = [1, 1.3, 1.62][SF.G.act - 1];
  const floorMul = kind === 'battle' ? 1 + (SF.G.floor - 1) * 0.03 : 1;
  return Math.round(base * actMul * floorMul * (0.94 + SF.rng() * 0.12));
};
SF.startCombat = function (kind) {
  let ids;
  if (kind === 'boss') ids = ['warden'];
  else if (kind === 'elite') ids = [SF.pick(['dreadnought', 'hollowsaint'])];
  else ids = SF.pick(SF.ENCOUNTERS[SF.G.act]).slice();
  if (kind === 'elite' && SF.G.act === 3) ids.push('sparkmite');
  if (kind === 'boss' && SF.G.act === 3) ids.push('sparkmite');
  const enemies = ids.map((id, i) => {
    const def = SF.ENEMIES[id];
    const hp = SF.scaleHp(def.hp, kind);
    return { id, def, hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, poison: 0,
             moveIdx: SF.ri(0, def.moves.length - 1), alive: true, key: id + i };
  });
  const c = SF.G.combat = {
    kind, enemies, turn: 0, energy: 3, maxEnergy: 3,
    hand: [], drawPile: SF.shuffle(SF.G.deck.map(x => ({ ...x }))),
    discard: [], exhaust: [], selected: null, busy: false,
    p: { block: 0, str: 0, dex: 0, thorns: 0, vuln: 0, weak: 0 },
    powers: { energy: 0, draw: 0, thorns: 0 },
  };
  if (SF.hasRelic('embercore') || SF.hasUp('might')) c.p.str += 1;
  if (SF.hasRelic('aegisplate')) c.p.block += 8;
  if (SF.hasUp('aegisstart')) c.p.block += 6;
  if (SF.hasRelic('thornmesh')) c.p.thorns += 4;
  SF.G.screen = 'battle';
  SF.startTurn(true);
};
SF.intentOf = e => e.def.moves[e.moveIdx % e.def.moves.length];
SF.intentValue = function (e) {
  const m = SF.intentOf(e);
  if (m.k === 'atk' || m.k === 'atkdebuff') {
    let v = m.v + e.str + (SF.G.act - 1) * 2;
    if (e.weak > 0) v = Math.floor(v * 0.75);
    return Math.max(0, v);
  }
  return m.v || 0;
};
SF.drawCards = function (n) {
  const c = SF.G.combat;
  for (let i = 0; i < n; i++) {
    if (c.hand.length >= 10) return;
    if (!c.drawPile.length) {
      if (!c.discard.length) return;
      c.drawPile = SF.shuffle(c.discard); c.discard = [];
    }
    c.hand.push(c.drawPile.pop());
  }
};
SF.startTurn = function (first) {
  const c = SF.G.combat;
  c.turn++;
  c.p.block = first ? c.p.block : 0;
  c.energy = c.maxEnergy + c.powers.energy +
    (first && (SF.hasRelic('starcapacitor') || SF.hasUp('surge')) ? 1 : 0);
  if (c.powers.thorns) c.p.thorns += c.powers.thorns;
  let draw = 5 + c.powers.draw;
  if (first && (SF.hasRelic('battlelens') || SF.hasUp('swift'))) draw += 1;
  SF.drawCards(draw);
  c.selected = null;
};
SF.needsTarget = function (inst) {
  const fx = SF.cardDef(inst).fx;
  return (fx.dmg && !fx.aoe && !fx.rand) || ((fx.vuln || fx.weak || fx.poison) && !fx.aoe && !fx.dmg);
};
SF.canPlay = function (inst) {
  const c = SF.G.combat;
  return !c.busy && SF.cardDef(inst).cost <= c.energy;
};
SF.damageEnemy = function (e, raw, opts) {
  opts = opts || {};
  if (!e.alive) return 0;
  let v = raw;
  if (e.vuln > 0 && !opts.poison) v = Math.floor(v * 1.5);
  if (SF.hasRelic('warbanner') && (e.def.elite || e.def.boss)) v = Math.floor(v * 1.15);
  const blocked = Math.min(e.block, v);
  e.block -= blocked; v -= blocked;
  e.hp -= v;
  if (SF.fx) SF.fx.hit(e, v, blocked, opts);
  if (e.hp <= 0) {
    e.alive = false; e.hp = 0; SF.G.kills++;
    if (SF.fx) SF.fx.death(e);
  }
  return v;
};
SF.damagePlayer = function (raw, source) {
  const c = SF.G.combat;
  let v = raw;
  if (c.p.vuln > 0) v = Math.floor(v * 1.5);
  const blocked = Math.min(c.p.block, v);
  c.p.block -= blocked; v -= blocked;
  SF.G.hp -= v;
  if (SF.fx) SF.fx.playerHit(v, blocked);
  if (source && c.p.thorns > 0 && v >= 0) SF.damageEnemy(source, c.p.thorns, { thorns: true });
  if (SF.G.hp <= 0) {
    const canRevive = (SF.hasRelic('phoenixcell') || SF.hasUp('secondwind')) && !SF.G.reviveUsed;
    if (canRevive) {
      SF.G.reviveUsed = true;
      SF.G.hp = Math.max(1, Math.floor(SF.G.maxHp * 0.35));
      if (SF.fx) SF.fx.revive();
    } else SF.G.hp = 0;
  }
  return v;
};
SF.playCard = function (inst, target) {
  const c = SF.G.combat, def = SF.cardDef(inst), fx = def.fx;
  if (!SF.canPlay(inst)) return false;
  c.energy -= def.cost;
  c.hand = c.hand.filter(x => x.uid !== inst.uid);
  c.selected = null;
  const alive = () => c.enemies.filter(e => e.alive);
  const poisonBonus = SF.hasRelic('venomvial') ? 1 : 0;
  const applyDebuffs = e => {
    if (fx.vuln) e.vuln += fx.vuln;
    if (fx.weak) e.weak += fx.weak;
    if (fx.poison) e.poison += fx.poison + poisonBonus;
  };
  if (fx.dmg) {
    const strBonus = c.p.str * (fx.strTwice ? 2 : 1);
    let per = fx.dmg + strBonus;
    if (c.p.weak > 0) per = Math.floor(per * 0.75);
    if (fx.aoe) alive().forEach(e => { SF.damageEnemy(e, per); applyDebuffs(e); });
    else if (fx.rand) {
      for (let i = 0; i < fx.rand && alive().length; i++) SF.damageEnemy(SF.pick(alive()), per);
    } else if (target) {
      let dmg = per;
      if (fx.execute && target.hp < target.maxHp / 2) dmg = per * 2;
      const hits = fx.hits || 1;
      for (let i = 0; i < hits && target.alive; i++) SF.damageEnemy(target, dmg);
      if (target.alive) applyDebuffs(target);
    }
  } else if (fx.aoe) alive().forEach(applyDebuffs);
  else if (target) applyDebuffs(target);
  if (fx.block) { c.p.block += fx.block + c.p.dex; if (SF.fx) SF.fx.block(); }
  if (fx.str) c.p.str += fx.str;
  if (fx.dex) c.p.dex += fx.dex;
  if (fx.thorns) c.p.thorns += fx.thorns;
  if (fx.heal) { SF.heal(fx.heal); if (SF.fx) SF.fx.heal(fx.heal); }
  if (fx.selfDmg) SF.damagePlayer(fx.selfDmg, null);
  if (fx.energy) c.energy += fx.energy;
  if (fx.power) {
    if (fx.power.energy) c.powers.energy += fx.power.energy;
    if (fx.power.draw) c.powers.draw += fx.power.draw;
    if (fx.power.thorns) { c.powers.thorns += fx.power.thorns; c.p.thorns += fx.power.thorns; }
    if (fx.power.str) c.p.str += fx.power.str;
    if (fx.power.dex) c.p.dex += fx.power.dex;
    if (SF.fx) SF.fx.buff();
  }
  if (fx.draw) SF.drawCards(fx.draw);
  if (def.type === 'power' || fx.exhaust) c.exhaust.push(inst); else c.discard.push(inst);
  if (SF.sfx) SF.sfx(def.type === 'attack' ? 'attack' : 'skill');
  SF.checkCombatEnd();
  SF.render();
  return true;
};
SF.endTurn = function () {
  const c = SF.G.combat;
  if (!c || c.busy) return;
  c.discard.push(...c.hand); c.hand = []; c.selected = null;
  /* enemy phase */
  for (const e of c.enemies) {
    if (!e.alive) continue;
    if (e.poison > 0) {
      SF.damageEnemy(e, e.poison, { poison: true });
      e.poison = Math.max(0, e.poison - 1);
      if (!e.alive) continue;
    }
    e.block = 0;
    const m = SF.intentOf(e);
    if (m.k === 'atk' || m.k === 'atkdebuff') {
      const hits = m.hits || 1;
      for (let i = 0; i < hits; i++) {
        SF.damagePlayer(SF.intentValue(e), e);
        if (!e.alive || SF.G.hp <= 0) break;
      }
      if (m.vuln) c.p.vuln += m.vuln;
      if (m.weak) c.p.weak += m.weak;
    } else if (m.k === 'block') e.block += m.v;
    else if (m.k === 'buff') e.str += m.str || 2;
    else if (m.k === 'debuff') {
      if (m.vuln) c.p.vuln += m.vuln;
      if (m.weak) c.p.weak += m.weak;
    }
    if (e.vuln > 0) e.vuln--;
    if (e.weak > 0) e.weak--;
    e.moveIdx++;
    if (SF.G.hp <= 0) break;
  }
  if (c.p.vuln > 0) c.p.vuln--;
  if (c.p.weak > 0) c.p.weak--;
  if (SF.checkCombatEnd()) { SF.render(); return; }
  SF.startTurn(false);
  SF.render();
};
SF.checkCombatEnd = function () {
  const c = SF.G.combat;
  if (!c) return false;
  if (SF.G.hp <= 0) { SF.endRun(false); return true; }
  if (c.enemies.every(e => !e.alive)) {
    const kind = c.kind;
    let gold = kind === 'boss' ? SF.ri(70, 95) : kind === 'elite' ? SF.ri(38, 55) : SF.ri(16, 28);
    if (SF.hasRelic('goldmagnet')) gold = Math.floor(gold * 1.3);
    SF.G.gold += gold;
    if (SF.hasRelic('repairswarm')) SF.heal(4);
    if (SF.hasUp('fieldkit')) SF.heal(3);
    SF.heal(2);
    if (kind === 'elite') { SF.G.elitesKilled++; SF.G.shardsEarned += 6; }
    if (kind === 'boss') {
      SF.G.bossesKilled++; SF.G.shardsEarned += 15;
      SF.heal(Math.floor(SF.G.maxHp * 0.25));
      if (SF.G.act >= 3) { SF.endRun(true); return true; }
      SF.G.act++; SF.G.floor = 0; SF.genMap();
      SF.G.reward = { gold, cards: SF.cardChoices(), boss: true, relic: SF.relicChoices(1)[0] };
    } else {
      SF.G.reward = { gold, cards: SF.cardChoices(), relic: kind === 'elite' ? SF.relicChoices(1)[0] : null };
    }
    SF.G.combat = null;
    SF.G.screen = 'reward';
    return true;
  }
  return false;
};
SF.cardChoices = function () {
  const n = (SF.hasRelic('forgehammer') || SF.hasUp('arsenal')) ? 4 : 3;
  const out = [];
  for (let i = 0; i < n; i++) {
    const r = SF.rng();
    const rarity = r < 0.58 ? 'common' : r < 0.88 ? 'uncommon' : 'rare';
    const pool = SF.REWARD_POOL.filter(id => SF.CARDS[id].rarity === rarity && !out.includes(id));
    out.push(SF.pick(pool.length ? pool : SF.REWARD_POOL));
  }
  return out;
};
SF.endRun = function (won) {
  if (won) SF.G.shardsEarned += 40;
  SF.meta.shards += SF.G.shardsEarned;
  SF.meta.runs++;
  if (won) SF.meta.wins++;
  SF.saveMeta();
  SF.G.won = won;
  SF.G.screen = 'end';
};

/* ---------- shop / rest / event ---------- */
SF.openShop = function () {
  const cards = SF.cardChoices().concat(SF.cardChoices()).slice(0, 5).map(id => ({
    id, price: SF.CARDS[id].rarity === 'rare' ? SF.ri(130, 160) : SF.CARDS[id].rarity === 'uncommon' ? SF.ri(70, 95) : SF.ri(42, 60), sold: false,
  }));
  const relics = SF.relicChoices(2).map(id => ({ id, price: SF.ri(140, 175), sold: false }));
  SF.G.shop = { cards, relics, removePrice: 75, removed: false };
  SF.G.screen = 'shop';
};
SF.applyEventFx = function (fx) {
  const G = SF.G;
  if (fx.gold) G.gold = Math.max(0, G.gold + fx.gold);
  if (fx.heal) SF.heal(fx.heal);
  if (fx.selfDmg) G.hp = Math.max(1, G.hp - fx.selfDmg);
  if (fx.maxHp) { G.maxHp += fx.maxHp; }
  if (fx.relic) { const r = SF.relicChoices(1)[0]; if (r) SF.gainRelic(r); }
  if (fx.upgradeRandom) {
    const pool = G.deck.filter(c => !c.up);
    if (pool.length) SF.pick(pool).up = true;
  }
  if (fx.removeRandom && G.deck.length > 5) G.deck.splice(SF.ri(0, G.deck.length - 1), 1);
  if (fx.rareCard) G.deck.push(SF.newCard(SF.pick(SF.REWARD_POOL.filter(id => SF.CARDS[id].rarity === 'rare'))));
  if (fx.anyCard) G.deck.push(SF.newCard(SF.pick(SF.REWARD_POOL)));
};
