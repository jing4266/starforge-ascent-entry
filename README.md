# STARFORGE ASCENT

![make.fun competition](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)
![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jing4266/starforge-ascent-entry/rank.svg)
![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/jing4266/starforge-ascent-entry/reward.svg)

A neon mecha roguelike deckbuilder, entered in the
[make.fun roguelike deckbuilder bounty](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

You pilot **THE FORGED**, the last ceremonial war-mech, climbing a shattered
sky-forge across three acts against the **STARFORGE WARDEN**. Choose your path
on a branching node map (battles, elites, events, shops, rests, treasure),
fight turn-based card battles against telegraphed enemy intents, draft from 37
ornate cards, collect 12 relics, and spend Star Shards between runs on
permanent Forge Upgrades.

## Play

Open `game/index.html` in a desktop browser — no build step, no network.
Keyboard: `1`-`9` select a card, click an enemy to strike, `Space` ends the
turn, `Esc` cancels. Touch works too: tap a card, then tap its target.

## Layout

- `game/` — the static game (HTML/CSS/JS, inline SVG art, WebAudio synth SFX)
- `screenshots/` — real renders of the game
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's library, unchanged

Run the hand-in locally with:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built with an AI agent for [make.fun](https://make.fun).
