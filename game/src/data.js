'use strict';
/* STARFORGE ASCENT — game data: cards, enemies, relics, events, forge upgrades. */
window.SF = window.SF || {};

/* Card effect fields (all optional):
   dmg, hits, aoe, rand (random hits), block, draw, energy, vuln, weak, poison,
   str, dex, thorns, heal, selfDmg, exhaust (card exhausts itself),
   power:{...} persistent buffs applied once when played.                  */
SF.CARDS = {
  strike:    { name:'Strike',        cost:1, type:'attack', rarity:'common',   icon:'sword',   text:'Deal {dmg} damage.', fx:{dmg:7}, up:{fx:{dmg:10}} },
  defend:    { name:'Defend',        cost:1, type:'skill',  rarity:'common',   icon:'shield',  text:'Gain {block} Block.', fx:{block:6}, up:{fx:{block:9}} },
  forgeblade:{ name:'Forge Blade',   cost:2, type:'attack', rarity:'common',   icon:'blade',   text:'Deal {dmg} damage. Apply {vuln} Vulnerable.', fx:{dmg:11,vuln:1}, up:{fx:{dmg:15,vuln:2}} },

  cleave:    { name:'Cleave',        cost:1, type:'attack', rarity:'common',   icon:'arc',     text:'Deal {dmg} damage to ALL enemies.', fx:{dmg:6,aoe:1}, up:{fx:{dmg:9,aoe:1}} },
  quickslash:{ name:'Quick Slash',   cost:1, type:'attack', rarity:'common',   icon:'bolt',    text:'Deal {dmg} damage. Draw {draw} card.', fx:{dmg:5,draw:1}, up:{fx:{dmg:8,draw:1}} },
  venomedge: { name:'Venom Edge',    cost:1, type:'attack', rarity:'common',   icon:'venom',   text:'Deal {dmg} damage. Apply {poison} Poison.', fx:{dmg:4,poison:3}, up:{fx:{dmg:6,poison:5}} },
  shieldbash:{ name:'Shield Bash',   cost:1, type:'attack', rarity:'common',   icon:'bash',    text:'Deal {dmg} damage. Gain {block} Block.', fx:{dmg:6,block:5}, up:{fx:{dmg:9,block:8}} },
  twinlance: { name:'Twin Lance',    cost:1, type:'attack', rarity:'common',   icon:'lance',   text:'Deal {dmg} damage twice.', fx:{dmg:4,hits:2}, up:{fx:{dmg:6,hits:2}} },
  guardup:   { name:'Guard Up',      cost:1, type:'skill',  rarity:'common',   icon:'wall',    text:'Gain {block} Block. Draw {draw} card.', fx:{block:5,draw:1}, up:{fx:{block:8,draw:1}} },
  rally:     { name:'Rally',         cost:1, type:'skill',  rarity:'common',   icon:'banner',  text:'Gain {str} Strength.', fx:{str:2}, up:{fx:{str:3}} },
  parry:     { name:'Parry Stance',  cost:1, type:'skill',  rarity:'common',   icon:'parry',   text:'Gain {block} Block and {thorns} Thorns.', fx:{block:6,thorns:3}, up:{fx:{block:9,thorns:5}} },
  mend:      { name:'Field Mend',    cost:1, type:'skill',  rarity:'common',   icon:'mend',    text:'Heal {heal} HP. Exhaust.', fx:{heal:7,exhaust:1}, up:{fx:{heal:11,exhaust:1}} },
  overclock: { name:'Overclock',     cost:0, type:'skill',  rarity:'common',   icon:'clock',   text:'Gain {energy} Energy. Draw {draw} card. Exhaust.', fx:{energy:1,draw:1,exhaust:1}, up:{fx:{energy:1,draw:2,exhaust:1}} },
  jab:       { name:'Servo Jab',     cost:0, type:'attack', rarity:'common',   icon:'fist',    text:'Deal {dmg} damage.', fx:{dmg:4}, up:{fx:{dmg:7}} },
  brace:     { name:'Brace',         cost:0, type:'skill',  rarity:'common',   icon:'brace',   text:'Gain {block} Block.', fx:{block:4}, up:{fx:{block:7}} },

  plasmaarc: { name:'Plasma Arc',    cost:2, type:'attack', rarity:'uncommon', icon:'plasma',  text:'Deal {dmg} damage to ALL enemies. Apply {weak} Weak.', fx:{dmg:9,aoe:1,weak:1}, up:{fx:{dmg:13,aoe:1,weak:2}} },
  weakpoint: { name:'Weak Point',    cost:1, type:'skill',  rarity:'uncommon', icon:'target',  text:'Apply {vuln} Vulnerable and {weak} Weak.', fx:{vuln:2,weak:2}, up:{fx:{vuln:3,weak:3}} },
  corrosive: { name:'Corrosive Mist',cost:1, type:'skill',  rarity:'uncommon', icon:'mist',    text:'Apply {poison} Poison to ALL enemies.', fx:{poison:4,aoe:1}, up:{fx:{poison:6,aoe:1}} },
  bulwark:   { name:'Bulwark',       cost:2, type:'skill',  rarity:'uncommon', icon:'fort',    text:'Gain {block} Block.', fx:{block:14}, up:{fx:{block:19}} },
  siphon:    { name:'Siphon Strike', cost:1, type:'attack', rarity:'uncommon', icon:'siphon',  text:'Deal {dmg} damage. Heal {heal} HP.', fx:{dmg:7,heal:4}, up:{fx:{dmg:10,heal:6}} },
  barrage:   { name:'Missile Barrage',cost:2,type:'attack', rarity:'uncommon', icon:'missile', text:'Deal {dmg} damage to a random enemy {rand} times.', fx:{dmg:3,rand:4}, up:{fx:{dmg:4,rand:5}} },
  executioner:{name:'Executioner',   cost:2, type:'attack', rarity:'uncommon', icon:'axe',     text:'Deal {dmg} damage. Double against enemies below half HP.', fx:{dmg:13,execute:1}, up:{fx:{dmg:18,execute:1}} },
  berserk:   { name:'Berserk Core',  cost:1, type:'skill',  rarity:'uncommon', icon:'rage',    text:'Lose {selfDmg} HP. Gain {str} Strength and {energy} Energy.', fx:{selfDmg:3,str:3,energy:1}, up:{fx:{selfDmg:2,str:4,energy:1}} },
  capacitor: { name:'Capacitor',     cost:1, type:'power',  rarity:'uncommon', icon:'cap',     text:'At the start of your turn, gain {energy} Energy.', fx:{power:{energy:1}}, up:{cost:0,fx:{power:{energy:1}}} },
  plating:   { name:'Reactive Plating',cost:1,type:'power',  rarity:'uncommon', icon:'plate',   text:'Gain {dex} Dexterity. Block cards are stronger.', fx:{power:{dex:2}}, up:{fx:{power:{dex:3}}} },
  retaliate: { name:'Thorn Reactor', cost:1, type:'power',  rarity:'uncommon', icon:'thorn',   text:'Gain {thorns} Thorns every turn.', fx:{power:{thorns:3}}, up:{fx:{power:{thorns:5}}} },
  foresight: { name:'Foresight',     cost:1, type:'power',  rarity:'uncommon', icon:'eye',     text:'Draw {draw} extra card each turn.', fx:{power:{draw:1}}, up:{cost:0,fx:{power:{draw:1}}} },
  heavyblade:{ name:'Heavy Blade',   cost:2, type:'attack', rarity:'uncommon', icon:'heavy',   text:'Deal {dmg} damage. Strength applies twice.', fx:{dmg:14,strTwice:1}, up:{fx:{dmg:19,strTwice:1}} },
  aegisfield:{ name:'Aegis Field',   cost:2, type:'skill',  rarity:'uncommon', icon:'aegis',   text:'Gain {block} Block. Apply {weak} Weak to ALL.', fx:{block:10,weak:1,aoe:1}, up:{fx:{block:14,weak:2,aoe:1}} },

  starfall:  { name:'Starfall',      cost:3, type:'attack', rarity:'rare',     icon:'star',    text:'Deal {dmg} damage to ALL enemies.', fx:{dmg:21,aoe:1}, up:{fx:{dmg:28,aoe:1}} },
  novablade: { name:'Nova Blade',    cost:2, type:'attack', rarity:'rare',     icon:'nova',    text:'Deal {dmg} damage. Apply {vuln} Vulnerable.', fx:{dmg:20,vuln:2}, up:{fx:{dmg:27,vuln:3}} },
  aegisprime:{ name:'Aegis Prime',   cost:2, type:'skill',  rarity:'rare',     icon:'prime',   text:'Gain {block} Block and {thorns} Thorns.', fx:{block:20,thorns:6}, up:{fx:{block:27,thorns:9}} },
  forgeheart:{ name:'Forge Heart',   cost:2, type:'power',  rarity:'rare',     icon:'heart',   text:'Gain {str} Strength. Draw {draw} extra card each turn.', fx:{power:{str:2,draw:1}}, up:{fx:{power:{str:3,draw:1}}} },
  timewarp:  { name:'Time Warp',     cost:1, type:'skill',  rarity:'rare',     icon:'warp',    text:'Gain {energy} Energy. Draw {draw} cards. Exhaust.', fx:{energy:2,draw:3,exhaust:1}, up:{fx:{energy:2,draw:4,exhaust:1}} },
  singularity:{name:'Singularity',   cost:2, type:'skill',  rarity:'rare',     icon:'void',    text:'Apply {vuln} Vulnerable, {weak} Weak and {poison} Poison to ALL.', fx:{vuln:3,weak:3,poison:5,aoe:1}, up:{fx:{vuln:4,weak:4,poison:7,aoe:1}} },
  excalibur: { name:'Excalibur Protocol',cost:3,type:'attack',rarity:'rare',    icon:'excal',   text:'Deal {dmg} damage three times.', fx:{dmg:9,hits:3}, up:{fx:{dmg:12,hits:3}} },
  phoenix:   { name:'Phoenix Rebirth',cost:2,type:'skill',  rarity:'rare',     icon:'phoenix', text:'Heal {heal} HP. Gain {str} Strength. Exhaust.', fx:{heal:16,str:2,exhaust:1}, up:{fx:{heal:24,str:3,exhaust:1}} },
  dreadnought:{name:'Dreadnought Salvo',cost:3,type:'attack',rarity:'rare',    icon:'salvo',   text:'Deal {dmg} damage to a random enemy {rand} times.', fx:{dmg:5,rand:6}, up:{fx:{dmg:6,rand:8}} },
};
SF.STARTER_DECK = ['strike','strike','strike','strike','strike','defend','defend','defend','defend','forgeblade'];
SF.REWARD_POOL = Object.keys(SF.CARDS).filter(id => !['strike','defend','forgeblade'].includes(id));

/* Enemy moves: {k:'atk'|'block'|'buff'|'debuff'|'atkdebuff', v, hits, str, vuln, weak} */
SF.ENEMIES = {
  rustdrone:   { name:'Rust Drone',     hp:34,  hue:28,  kind:'drone',   moves:[{k:'atk',v:7},{k:'atk',v:5,hits:2},{k:'block',v:8}] },
  scraphound:  { name:'Scrap Hound',    hp:40,  hue:16,  kind:'hound',   moves:[{k:'atk',v:9},{k:'atk',v:6,hits:2},{k:'buff',str:2}] },
  sentry:      { name:'Sentry Turret',  hp:44,  hue:200, kind:'turret',  moves:[{k:'atk',v:8},{k:'block',v:10},{k:'atk',v:12}] },
  sparkmite:   { name:'Spark Mite',     hp:26,  hue:48,  kind:'mite',    moves:[{k:'atk',v:5,hits:2},{k:'debuff',weak:1},{k:'atk',v:8}] },
  furnaceimp:  { name:'Furnace Imp',    hp:38,  hue:8,   kind:'imp',     moves:[{k:'atk',v:10},{k:'atkdebuff',v:6,weak:1},{k:'buff',str:2}] },
  voidwraith:  { name:'Void Wraith',    hp:46,  hue:272, kind:'wraith',  moves:[{k:'atkdebuff',v:7,vuln:1},{k:'atk',v:11},{k:'block',v:9}] },
  coilserpent: { name:'Coil Serpent',   hp:52,  hue:150, kind:'serpent', moves:[{k:'atk',v:6,hits:3},{k:'debuff',vuln:2},{k:'atk',v:13}] },
  shieldbearer:{ name:'Shield Bearer',  hp:62,  hue:210, kind:'bearer',  moves:[{k:'block',v:14},{k:'atk',v:10},{k:'block',v:10},{k:'atk',v:14}] },
  needlewitch: { name:'Needle Witch',   hp:48,  hue:318, kind:'witch',   moves:[{k:'atkdebuff',v:6,weak:2},{k:'atk',v:8,hits:2},{k:'buff',str:3}] },
  gravegolem:  { name:'Grave Golem',    hp:78,  hue:96,  kind:'golem',   moves:[{k:'atk',v:15},{k:'block',v:12},{k:'atk',v:9,hits:2}] },
  dreadnought: { name:'Dreadnought Prime', hp:96, hue:222, kind:'elite1', elite:true, moves:[{k:'atk',v:11},{k:'atk',v:6,hits:3},{k:'block',v:13},{k:'buff',str:2},{k:'atk',v:16}] },
  hollowsaint: { name:'Hollow Saint',   hp:90, hue:282, kind:'elite2', elite:true, moves:[{k:'atkdebuff',v:8,vuln:2},{k:'atk',v:10,hits:2},{k:'block',v:12},{k:'atk',v:17}] },
  warden:      { name:'STARFORGE WARDEN', hp:128, hue:36, kind:'boss', boss:true, moves:[{k:'atk',v:13},{k:'atkdebuff',v:9,weak:2},{k:'atk',v:7,hits:3},{k:'block',v:16},{k:'buff',str:3},{k:'atk',v:21}] },
};
SF.ENCOUNTERS = {
  1: [['rustdrone'],['scraphound'],['sparkmite','sparkmite'],['sentry'],['rustdrone','sparkmite'],['furnaceimp']],
  2: [['voidwraith'],['coilserpent'],['shieldbearer'],['needlewitch'],['furnaceimp','sparkmite'],['scraphound','rustdrone']],
  3: [['gravegolem'],['needlewitch','voidwraith'],['coilserpent','sparkmite'],['shieldbearer','sentry'],['gravegolem','sparkmite']],
};

SF.RELICS = {
  embercore:  { name:'Ember Core',      icon:'🔥', text:'Start each combat with 1 Strength.' },
  aegisplate: { name:'Aegis Plate',     icon:'🛡️', text:'Start each combat with 8 Block.' },
  starcapacitor:{name:'Star Capacitor',icon:'🔋', text:'Gain 1 Energy on the first turn of combat.' },
  venomvial:  { name:'Venom Vial',      icon:'🧪', text:'Your Poison applies 1 extra stack.' },
  goldmagnet: { name:'Gold Magnet',     icon:'🧲', text:'Gain 30% more Gold from battles.' },
  repairswarm:{ name:'Repair Swarm',    icon:'🛠️', text:'Heal 4 HP after every battle.' },
  thornmesh:  { name:'Thorn Mesh',      icon:'🌵', text:'Start each combat with 4 Thorns.' },
  battlelens: { name:'Battle Lens',     icon:'🔭', text:'Draw 1 extra card on the first turn.' },
  ironheart:  { name:'Iron Heart',      icon:'❤️', text:'Max HP +12. Heal 12 now.' },
  warbanner:  { name:'War Banner',      icon:'🚩', text:'Elites and Bosses take 15% more damage.' },
  phoenixcell:{ name:'Phoenix Cell',    icon:'♻️', text:'Once per run, revive at 30% HP instead of dying.' },
  forgehammer:{ name:'Forge Hammer',    icon:'🔨', text:'Card rewards offer 4 choices instead of 3.' },
};

SF.EVENTS = [
  { title:'The Silent Forge', art:'⚒️', text:'A cold forge hums with leftover starlight. Its bellows still breathe.',
    choices:[
      { label:'Rekindle it — upgrade a random card', fx:{upgradeRandom:1} },
      { label:'Salvage parts — gain 70 Gold', fx:{gold:70} },
      { label:'Rest in its warmth — heal 14 HP', fx:{heal:14} } ] },
  { title:'Fallen Knight', art:'🗡️', text:'A ceremonial mech kneels broken in the ash, its core still glowing faintly.',
    choices:[
      { label:'Take its core — gain a random Relic, lose 6 HP', fx:{relic:1,selfDmg:6} },
      { label:'Honor it — gain 40 Gold', fx:{gold:40} },
      { label:'Leave it in peace', fx:{} } ] },
  { title:'Starlight Shrine', art:'✨', text:'Starlight pools in a cracked basin. Drinking it is said to sharpen the mind.',
    choices:[
      { label:'Drink deep — gain a rare card', fx:{rareCard:1} },
      { label:'Sip carefully — heal 10 HP', fx:{heal:10} },
      { label:'Bottle it — gain 55 Gold', fx:{gold:55} } ] },
  { title:'Scrap Merchant', art:'🛒', text:'A one-eyed drone haggles over a pile of glittering scrap.',
    choices:[
      { label:'Trade scrap — lose 40 Gold, gain a random Relic', fx:{gold:-40,relic:1}, needGold:40 },
      { label:'Sell a card from your deck — gain 60 Gold', fx:{gold:60,removeRandom:1} },
      { label:'Walk away', fx:{} } ] },
  { title:'Overcharged Relay', art:'⚡', text:'A relay tower crackles, begging to dump its charge into something.',
    choices:[
      { label:'Absorb it — Max HP +8, lose 8 HP', fx:{maxHp:8,selfDmg:8} },
      { label:'Ground it safely — heal 12 HP', fx:{heal:12} },
      { label:'Strip the coils — gain 65 Gold', fx:{gold:65} } ] },
  { title:'Echo of the Warden', art:'👁️', text:'A recorded voice booms: "LITTLE FORGED THING. TURN BACK."',
    choices:[
      { label:'Answer with defiance — gain a random card', fx:{anyCard:1} },
      { label:'Study the echo — upgrade a random card', fx:{upgradeRandom:1} },
      { label:'Turn back — heal 8 HP', fx:{heal:8} } ] },
];

/* Permanent meta upgrades bought with Star Shards between runs. */
SF.UPGRADES = [
  { id:'vitality',  name:'Reinforced Frame', icon:'❤️', cost:30, text:'+10 Max HP every run.' },
  { id:'warfund',   name:'War Fund',         icon:'🪙', cost:25, text:'Start each run with +60 Gold.' },
  { id:'fieldkit',  name:'Field Kit',        icon:'🩹', cost:35, text:'Heal 3 HP after every battle.' },
  { id:'aegisstart',name:'Aegis Start',      icon:'🛡️', cost:40, text:'Start each combat with 6 Block.' },
  { id:'swift',     name:'Swift Servos',     icon:'🃏', cost:55, text:'Draw 1 extra card on the first turn.' },
  { id:'might',     name:'Might Servos',     icon:'💪', cost:55, text:'Start each combat with 1 Strength.' },
  { id:'surge',     name:'Surge Cell',       icon:'🔋', cost:80, text:'Gain 1 Energy on the first turn.' },
  { id:'arsenal',   name:'Expanded Arsenal', icon:'🎴', cost:45, text:'Card rewards offer 4 choices.' },
  { id:'heirloom',  name:'Heirloom',         icon:'🏺', cost:90, text:'Start each run with a random Relic.' },
  { id:'secondwind',name:'Second Wind',      icon:'♻️', cost:120,text:'Once per run, revive at 35% HP.' },
];
SF.NODE_META = {
  battle:  { icon:'⚔️', label:'Battle' },
  elite:   { icon:'💀', label:'Elite' },
  event:   { icon:'❓', label:'Event' },
  shop:    { icon:'🛒', label:'Shop' },
  rest:    { icon:'🔥', label:'Rest Site' },
  treasure:{ icon:'🎁', label:'Treasure' },
  boss:    { icon:'👑', label:'BOSS' },
};
