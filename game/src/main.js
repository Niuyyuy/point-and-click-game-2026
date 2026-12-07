// Lantern Hollow — the game loop: read the ?shot= query, stage a frozen frame
// for screenshots, or run the live garden with walking, clicking and dialogue.
import { VIEW_W, VIEW_H } from './config.js';
import { freshWorld, stepWalk, isSolved } from './world.js';
import { render } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '1');

const canvas = document.getElementById('game');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const ctx = canvas.getContext('2d');

let muted = false;
let world;
let mode = 'title';

if (shot) {
  // A staged shot: freeze the world and paint once, no loop needed.
  const staged = stageShot(shot, seed);
  world = staged.world;
  mode = staged.mode;
  render(ctx, world, mode);
} else {
  world = freshWorld(seed);
  attachInput(canvas, world, {
    onClick: () => {
      if (mode === 'title') mode = 'play';
    },
    onRestart: () => {
      world = freshWorld(seed);
      mode = 'title';
    },
    onMute: () => {
      muted = !muted;
    },
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (mode === 'play') {
      world.time += dt;
      stepWalk(world, dt);
      if (isSolved(world) && !world.solved) world.solved = true;
    } else {
      world.time += dt * 0.4;
    }
    render(ctx, world, mode);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Keep the page honest about its own state for anyone automating it.
window.__lanternHollow = {
  get mode() {
    return mode;
  },
  get muted() {
    return muted;
  },
  world: () => world,
};
