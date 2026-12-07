// Lantern Hollow — staged frames for the three screenshots. Each shot freezes the
// world at a fixed moment, so the same seed always paints the same frame:
//   ?shot=start — title over the dark garden, Mira waiting by the path.
//   ?shot=play  — mid-game: key found, lantern lit, Mira at the gate, a line spoken.
//   ?shot=end   — the gate open, lanterns burning, the ending panel up.
import { freshWorld, say } from './world.js';
import { LINES } from './config.js';

export function stageShot(shot, seed) {
  const world = freshWorld(seed);
  if (shot === 'start') {
    world.time = 2.4;
    world.mira.x = 470;
    world.mira.tx = 470;
    world.dialogue = LINES.intro;
    world.dialogueUntil = 999;
    return { world, mode: 'title' };
  }
  if (shot === 'play') {
    world.time = 6.0;
    world.flags.wellDone = true;
    world.flags.lanternLit = true;
    world.inventory = ['brass-key'];
    world.clicks = 3;
    world.mira.x = 930;
    world.mira.tx = 930;
    world.mira.face = 1;
    world.dialogue = LINES.gateLocked;
    world.dialogueUntil = 999;
    world.hover = 'gate';
    return { world, mode: 'play' };
  }
  if (shot === 'end') {
    world.time = 9.0;
    world.flags.wellDone = true;
    world.flags.lanternLit = true;
    world.flags.gateOpen = true;
    world.inventory = ['brass-key'];
    world.mira.x = 1010;
    world.mira.tx = 1010;
    world.mira.face = -1;
    world.solved = true;
    world.dialogue = LINES.gateOpen;
    world.dialogueUntil = 999;
    return { world, mode: 'end' };
  }
  return { world, mode: 'play' };
}

// Used by the live game only: say the intro line again on demand.
export function hintLine() {
  return LINES.intro;
}
export { say };
