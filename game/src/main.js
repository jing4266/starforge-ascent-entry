'use strict';
/* STARFORGE ASCENT — boot, input (mouse / touch / keyboard), demo shot states. */
window.SF = window.SF || {};

SF.prevScreen = 'map';
SF.act = function (action, el) {
  const G = SF.G;
  switch (action) {
    case 'start': SF.newRun(); SF.render(); break;
    case 'title': SF.G = null; SF.render(); break;
    case 'howto': SF.G = { screen: 'howto' }; SF.render(); break;
    case 'forge': SF.G = { screen: 'forge' }; SF.render(); break;
    case 'buy-upgrade': {
      const u = SF.UPGRADES.find(x => x.id === el.dataset.id);
      if (u && !SF.hasUp(u.id) && SF.meta.shards >= u.cost) {
        SF.meta.shards -= u.cost; SF.meta.upgrades[u.id] = true; SF.saveMeta(); SF.sfx('coin');
      }
      SF.render(); break;
    }
    case 'sound': SF.soundOn = !SF.soundOn; if (SF.soundOn) SF.sfx('coin'); SF.render(); break;
    case 'deck': SF.prevScreen = G.screen; G.screen = 'deck'; SF.render(); break;
    case 'back': G.screen = SF.prevScreen; SF.render(); break;
    case 'node': {
      const node = SF.nodeById(el.dataset.id);
      if (node && SF.availableNodes().includes(node)) SF.enterNode(node);
      break;
    }
    case 'card': {
      const c = G.combat;
      const inst = c.hand.find(x => x.uid === el.dataset.uid);
      if (!inst || !SF.canPlay(inst)) break;
      if (SF.needsTarget(inst)) {
        c.selected = c.selected && c.selected.uid === inst.uid ? null : inst;
        SF.render();
      } else SF.playCard(inst, null);
      break;
    }
    case 'enemy': {
      const c = G.combat;
      if (!c || !c.selected) break;
      const e = c.enemies.find(x => x.key === el.dataset.key);
      if (e && e.alive) SF.playCard(c.selected, e);
      break;
    }
    case 'hero': if (G.combat) { G.combat.selected = null; SF.render(); } break;
    case 'endturn': SF.endTurn(); break;
    case 'reward-card':
      G.deck.push(SF.newCard(el.dataset.id));
      if (G.reward.relic) SF.gainRelic(G.reward.relic);
      G.reward = null; G.screen = 'map'; SF.sfx('coin'); SF.render(); break;
    case 'skip-reward':
      if (G.reward.relic) SF.gainRelic(G.reward.relic);
      G.reward = null; G.screen = 'map'; SF.render(); break;
    case 'buy-card': {
      const item = G.shop.cards[+el.dataset.i];
      if (item && !item.sold && G.gold >= item.price) {
        G.gold -= item.price; item.sold = true; G.deck.push(SF.newCard(item.id)); SF.sfx('coin');
      }
      SF.render(); break;
    }
    case 'buy-relic': {
      const item = G.shop.relics[+el.dataset.i];
      if (item && !item.sold && G.gold >= item.price) {
        G.gold -= item.price; item.sold = true; SF.gainRelic(item.id); SF.sfx('coin');
      }
      SF.render(); break;
    }
    case 'remove-card':
      if (!G.shop.removed && G.gold >= G.shop.removePrice && G.deck.length > 5) {
        G.gold -= G.shop.removePrice; G.shop.removed = true;
        G.deck.splice(SF.ri(0, G.deck.length - 1), 1);
      }
      SF.render(); break;
    case 'leave': G.shop = null; G.screen = 'map'; SF.render(); break;
    case 'rest-heal': SF.heal(Math.floor(G.maxHp * 0.3)); G.screen = 'map'; SF.render(); break;
    case 'rest-upgrade': {
      const list = document.getElementById('upgrade-list');
      if (list) {
        list.innerHTML = '<p>Choose a card to upgrade:</p><div class="reward-cards">' +
          G.deck.filter(c => !c.up).map(inst =>
            SF.cardHTML(inst, { attrs: `data-act="do-upgrade" data-uid="${inst.uid}"` })).join('') + '</div>';
      }
      break;
    }
    case 'do-upgrade': {
      const inst = G.deck.find(c => c.uid === el.dataset.uid);
      if (inst) inst.up = true;
      G.screen = 'map'; SF.sfx('win'); SF.render(); break;
    }
    case 'event-choice': {
      const ch = G.event.choices[+el.dataset.i];
      if (ch) SF.applyEventFx(ch.fx);
      G.event = null; G.screen = 'map'; SF.render(); break;
    }
    case 'take-relic': SF.gainRelic(el.dataset.id); G.treasure = null; G.screen = 'map'; SF.sfx('coin'); SF.render(); break;
    case 'treasure-gold': G.gold += 50; G.treasure = null; G.screen = 'map'; SF.render(); break;
  }
};

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (el) SF.act(el.dataset.act, el);
});
document.addEventListener('keydown', ev => {
  const G = SF.G;
  if (!G || G.screen !== 'battle' || !G.combat) return;
  if (ev.key === 'Escape') { G.combat.selected = null; SF.render(); }
  else if (ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); SF.endTurn(); }
  else if (/^[1-9]$/.test(ev.key)) {
    const inst = G.combat.hand[+ev.key - 1];
    if (!inst) return;
    if (SF.needsTarget(inst)) {
      if (SF.canPlay(inst)) { G.combat.selected = inst; SF.render(); }
    } else SF.playCard(inst, null);
  }
});

/* Demo states for screenshots: real engine state, fixed seed, rich mid-run look. */
SF.demo = function (shot, seed) {
  SF.meta = { shards: 145, upgrades: { vitality: true, might: true }, runs: 6, wins: 1 };
  if (shot === 'title') { SF.G = null; SF.render(); return; }
  SF.newRun(seed);
  const G = SF.G;
  G.act = 2; G.floor = 4; G.hp = 68; G.gold = 186;
  ['novablade', 'starfall', 'capacitor', 'venomedge', 'bulwark', 'timewarp'].forEach(id => G.deck.push(SF.newCard(id)));
  G.deck[0].up = true; G.deck[10].up = true;
  G.relics = ['embercore', 'aegisplate', 'goldmagnet', 'battlelens'];
  if (shot === 'map') {
    G.map[0][0].done = true; G.map[1][1].done = true; G.map[2][0].done = true;
    G.node = G.map[2][0];
    G.screen = 'map'; SF.render(); return;
  }
  if (shot === 'reward') {
    G.reward = { gold: 47, cards: ['starfall', 'forgeheart', 'plasmaarc'], relic: 'thornmesh' };
    G.screen = 'reward'; SF.render(); return;
  }
  /* battle: elite fight, turn 3, mixed hand with rares */
  G.floor = 5;
  SF.startCombat('elite');
  const c = G.combat;
  c.enemies.push((() => {
    const def = SF.ENEMIES.needlewitch, hp = 44;
    return { id: 'needlewitch', def, hp, maxHp: 58, block: 0, str: 0, vuln: 2, weak: 0, poison: 4,
             moveIdx: 1, alive: true, key: 'needlewitch9' };
  })());
  c.enemies[0].hp = Math.floor(c.enemies[0].maxHp * 0.72);
  c.enemies[0].vuln = 2; c.enemies[0].poison = 3;
  c.turn = 3; c.energy = 3; c.p.block = 11; c.p.str = 2; c.p.thorns = 3;
  c.hand = ['novablade', 'defend', 'venomedge', 'starfall', 'quickslash'].map(id => {
    const inst = SF.newCard(id); if (id === 'novablade') inst.up = true; return inst;
  });
  G.screen = 'battle';
  SF.render();
};

SF.boot = function () {
  SF.loadMeta();
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot) SF.demo(shot, parseInt(params.get('seed') || '7', 10));
  else SF.render();
};
document.addEventListener('DOMContentLoaded', SF.boot);
