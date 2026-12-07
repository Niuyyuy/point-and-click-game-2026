# Lantern Hollow — a point-and-click tale

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Niuyyuy/point-and-click-game-2026/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Niuyyuy/point-and-click-game-2026/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Bounty: [best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000) — make the best point-and-click game.

## The game

Mira, keeper of the lanterns, walks a dark garden at night. The Hollow has gone
dark: the old well hides a brass key, the brass lantern needs living light, and
the iron gate is locked. Click a glowing hotspot to walk there and use it —
find the key, light the lantern with the firefly jar, and open the gate.

- **Painted scene**: a night garden drawn entirely in canvas code — moon, hills,
  winding path, fireflies that drift on a seeded pattern.
- **Character**: Mira walks to wherever you click, her little lantern swinging.
- **Three hotspots**: the Old Well, the Brass Lantern, the Iron Gate — each with
  a hover label, a hint, and a use.
- **Dialogue**: Mira talks back in a line at the bottom of the scene.
- **Inventory**: a strip holding the Firefly Jar and, once found, the Brass Key.

Controls: mouse to walk and use, `R` to restart, `M` to mute, `H` for a hint.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` and visit it).
Deterministic staged frames for screenshots: `?shot=start&seed=1`,
`?shot=play&seed=1`, `?shot=end&seed=1`.

## Hand-in

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`
(the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).
