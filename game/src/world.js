// Lantern Hollow — the living state of the garden: where Mira stands, what she
// carries, which lights are lit, and what she is saying right now.
import { HOTSPOTS, ITEMS, LINES, FLOOR_Y } from './config.js';
import { fireflySpots } from './random.js';

export function freshWorld(seed) {
  return {
    seed,
    time: 0,
    // Mira starts by the garden path, left of the lantern post.
    mira: { x: 470, y: FLOOR_Y, tx: 470, walking: false, face: 1 },
    inventory: ['firefly-jar'],
    flags: { wellDone: false, lanternLit: false, gateOpen: false },
    dialogue: LINES.intro,
    dialogueUntil: 0,
    hover: null,
    fireflies: fireflySpots(seed, 26),
    solved: false,
    clicks: 0,
  };
}

// The three hotspots with their live status folded in.
export function liveHotspots(world) {
  return HOTSPOTS.map((h) => {
    let state = 'idle';
    if (h.id === 'well' && world.flags.wellDone) state = 'done';
    if (h.id === 'lantern' && world.flags.lanternLit) state = 'done';
    if (h.id === 'gate' && world.flags.gateOpen) state = 'done';
    const usable = state !== 'done' && (!h.need || world.inventory.includes(h.need));
    return { ...h, state, usable };
  });
}

export function say(world, line, seconds = 4) {
  world.dialogue = line;
  world.dialogueUntil = world.time + seconds;
}

export function addItem(world, id) {
  if (!world.inventory.includes(id)) world.inventory.push(id);
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}

// Walk Mira toward a target; returns true while she is still moving.
export function stepWalk(world, dt) {
  const m = world.mira;
  const dx = m.tx - m.x;
  if (Math.abs(dx) < 4) {
    m.x = m.tx;
    m.walking = false;
    return false;
  }
  const speed = 170 * dt;
  m.x += Math.sign(dx) * Math.min(speed, Math.abs(dx));
  m.face = dx > 0 ? 1 : -1;
  m.walking = true;
  return true;
}

// Use a hotspot: walk there first, then apply its effect. Returns the line said.
export function useHotspot(world, id) {
  const hot = HOTSPOTS.find((h) => h.id === id);
  if (!hot) return null;
  world.clicks += 1;
  world.mira.tx = hot.x - 90 * Math.sign(hot.x - world.mira.x || 1);
  world.mira.face = hot.x >= world.mira.x ? 1 : -1;
  if (id === 'well') {
    if (world.flags.wellDone) {
      say(world, LINES.wellEmpty);
      return LINES.wellEmpty;
    }
    world.flags.wellDone = true;
    addItem(world, 'brass-key');
    say(world, LINES.wellFound, 5);
    return LINES.wellFound;
  }
  if (id === 'lantern') {
    if (world.flags.lanternLit) {
      say(world, LINES.doneLine || hot.doneLine);
      return hot.doneLine;
    }
    if (!world.inventory.includes('firefly-jar')) {
      say(world, LINES.lanternNeed, 5);
      return LINES.lanternNeed;
    }
    world.flags.lanternLit = true;
    world.inventory = world.inventory.filter((i) => i !== 'firefly-jar');
    say(world, LINES.lanternLit, 5);
    return LINES.lanternLit;
  }
  if (id === 'gate') {
    if (world.flags.gateOpen) {
      say(world, hot.doneLine);
      return hot.doneLine;
    }
    if (!world.inventory.includes('brass-key')) {
      say(world, LINES.gateLocked, 5);
      return LINES.gateLocked;
    }
    world.flags.gateOpen = true;
    world.solved = true;
    say(world, LINES.gateOpen, 6);
    return LINES.gateOpen;
  }
  return null;
}

// True once every light is lit and the gate stands open.
export function isSolved(world) {
  return world.flags.wellDone && world.flags.lanternLit && world.flags.gateOpen;
}
