// Lantern Hollow — mouse and keyboard input: hover labels, click-to-walk,
// click-a-hotspot to use it, and keys to restart or mute.
import { liveHotspots, useHotspot, say } from './world.js';
import { LINES } from './config.js';

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const sx = canvas.width / rect.width;
  const sy = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * sx,
    y: (event.clientY - rect.top) * sy,
  };
}

export function hotspotAt(world, x, y) {
  const live = liveHotspots(world);
  for (const h of live) {
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

export function attachInput(canvas, world, hooks) {
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(canvas, event);
    const hot = hotspotAt(world, p.x, p.y);
    world.hover = hot ? hot.id : null;
    canvas.style.cursor = hot ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    world.hover = null;
    canvas.style.cursor = 'default';
  });

  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(canvas, event);
    if (hooks.onClick) hooks.onClick(p);
    const hot = hotspotAt(world, p.x, p.y);
    if (hot) {
      useHotspot(world, hot.id);
      return;
    }
    // Clicking empty ground: Mira walks there.
    if (p.y > 380 && p.y < 640) {
      world.mira.tx = Math.max(60, Math.min(1220, p.x));
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      if (hooks.onClick) hooks.onClick({ x: 640, y: 360 });
    }
    if (event.key === 'r' || event.key === 'R') {
      if (hooks.onRestart) hooks.onRestart();
    }
    if (event.key === 'm' || event.key === 'M') {
      if (hooks.onMute) hooks.onMute();
    }
    if (event.key === 'h' || event.key === 'H') {
      say(world, LINES.intro, 4);
    }
  });
}
