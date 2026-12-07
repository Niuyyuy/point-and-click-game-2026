// Lantern Hollow — a tiny seeded random source so staged shots are identical
// every run and the fireflies drift the same way for the same seed.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Firefly drift positions, fixed per seed: 26 dots wandering the garden air.
export function fireflySpots(seed, count) {
  const rnd = mulberry32(seed);
  const spots = [];
  for (let i = 0; i < count; i += 1) {
    spots.push({
      x: 60 + rnd() * 1160,
      y: 120 + rnd() * 380,
      r: 1.5 + rnd() * 2.2,
      phase: rnd() * Math.PI * 2,
      speed: 0.4 + rnd() * 0.9,
    });
  }
  return spots;
}
