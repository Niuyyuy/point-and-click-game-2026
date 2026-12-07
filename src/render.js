// Lantern Hollow — everything painted on the canvas: the night garden, the well,
// the lantern post, the iron gate, Mira herself, the inventory strip and the
// dialogue box. All art is drawn here, in code — no image assets.
import { VIEW_W, VIEW_H, FLOOR_Y, INVENTORY_Y, PALETTE, HOTSPOTS, ITEMS } from './config.js';
import { liveHotspots } from './world.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx, world) {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, 500);
  // Stars, fixed by seed.
  ctx.fillStyle = '#dfe8ff';
  for (let i = 0; i < 70; i += 1) {
    const sx = ((i * 173) % 1240) + 20;
    const sy = ((i * 97) % 220) + 16;
    const tw = 0.5 + 0.5 * Math.sin(world.time * 1.4 + i);
    ctx.globalAlpha = 0.35 + 0.5 * tw;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;
  // A fat low moon.
  ctx.fillStyle = '#f2e7c4';
  ctx.beginPath();
  ctx.arc(1120, 96, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2d3a8';
  ctx.beginPath();
  ctx.arc(1106, 86, 8, 0, Math.PI * 2);
  ctx.arc(1132, 108, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawHills(ctx) {
  ctx.fillStyle = PALETTE.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.quadraticCurveTo(320, 350, 640, 460);
  ctx.quadraticCurveTo(960, 560, 1280, 440);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.hillNear;
  ctx.beginPath();
  ctx.moveTo(0, 520);
  ctx.quadraticCurveTo(420, 430, 860, 520);
  ctx.quadraticCurveTo(1080, 560, 1280, 500);
  ctx.lineTo(1280, 560);
  ctx.lineTo(0, 560);
  ctx.closePath();
  ctx.fill();
}

function drawGround(ctx) {
  ctx.fillStyle = PALETTE.grass;
  ctx.fillRect(0, FLOOR_Y, VIEW_W, VIEW_H - FLOOR_Y);
  ctx.fillStyle = PALETTE.grassDark;
  for (let i = 0; i < 40; i += 1) {
    const gx = ((i * 211) % 1260) + 10;
    const gy = FLOOR_Y + 14 + ((i * 53) % 130);
    ctx.fillRect(gx, gy, 14, 3);
  }
  // Winding path from the well to the gate.
  ctx.fillStyle = PALETTE.path;
  ctx.beginPath();
  ctx.moveTo(180, FLOOR_Y + 150);
  ctx.quadraticCurveTo(500, FLOOR_Y + 60, 700, FLOOR_Y + 110);
  ctx.quadraticCurveTo(950, FLOOR_Y + 150, 1120, FLOOR_Y + 60);
  ctx.lineTo(1120, FLOOR_Y + 150);
  ctx.quadraticCurveTo(950, FLOOR_Y + 190, 700, FLOOR_Y + 150);
  ctx.quadraticCurveTo(500, FLOOR_Y + 110, 180, FLOOR_Y + 190);
  ctx.closePath();
  ctx.fill();
}

function drawWell(ctx, world, hot) {
  const { x, y } = hot;
  ctx.fillStyle = PALETTE.stoneDark;
  ctx.fillRect(x - 62, y - 18, 124, 74);
  ctx.fillStyle = PALETTE.stone;
  ctx.fillRect(x - 62, y - 18, 124, 16);
  ctx.fillStyle = '#101a2e';
  ctx.fillRect(x - 50, y - 2, 100, 58);
  // Wooden roof on two posts.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 66, y - 96, 10, 82);
  ctx.fillRect(x + 56, y - 96, 10, 82);
  ctx.fillStyle = PALETTE.wood;
  ctx.beginPath();
  ctx.moveTo(x - 84, y - 88);
  ctx.lineTo(x, y - 138);
  ctx.lineTo(x + 84, y - 88);
  ctx.closePath();
  ctx.fill();
  // Rope and bucket.
  ctx.strokeStyle = '#c9bd9f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y - 96);
  ctx.lineTo(x, y - 40);
  ctx.stroke();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 18, y - 40, 36, 22);
  if (hot.state !== 'done') {
    // Pulse with the world's own clock, not the wall clock, so staged
    // screenshots are identical every run.
    ctx.fillStyle = PALETTE.brassGlow;
    ctx.beginPath();
    ctx.arc(x + 8, y + 8, 5 + Math.sin(world.time * 2.5) * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLanternPost(ctx, world, hot) {
  const { x, y } = hot;
  const lit = world.flags.lanternLit;
  if (lit) {
    const glow = ctx.createRadialGradient(x, y - 60, 8, x, y - 60, 190);
    glow.addColorStop(0, 'rgba(255, 207, 94, 0.5)');
    glow.addColorStop(1, 'rgba(255, 207, 94, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y - 60, 190, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.iron;
  ctx.fillRect(x - 7, y - 120, 14, 176);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x, y - 128, 12, 0, Math.PI * 2);
  ctx.fill();
  // The hanging lantern.
  ctx.strokeStyle = PALETTE.iron;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y - 128);
  ctx.lineTo(x, y - 96);
  ctx.stroke();
  ctx.fillStyle = lit ? PALETTE.lanternLight : '#2c3444';
  rr(ctx, x - 22, y - 96, 44, 62, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.iron;
  ctx.fillRect(x - 26, y - 100, 52, 8);
  ctx.fillRect(x - 26, y - 34, 52, 8);
  if (lit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(x, y - 65, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawGate(ctx, world, hot) {
  const { x, y } = hot;
  const open = world.flags.gateOpen;
  ctx.fillStyle = PALETTE.stoneDark;
  ctx.fillRect(x - 96, y - 190, 26, 246);
  ctx.fillRect(x + 70, y - 190, 26, 246);
  ctx.fillStyle = PALETTE.stone;
  ctx.fillRect(x - 100, y - 200, 34, 16);
  ctx.fillRect(x + 66, y - 200, 34, 16);
  // Iron bars; the left leaf swings when open.
  ctx.strokeStyle = PALETTE.iron;
  ctx.lineWidth = 7;
  for (let i = 0; i < 5; i += 1) {
    const bx = x - 70 + i * 30;
    const lean = open ? (i + 1) * 9 : 0;
    ctx.beginPath();
    ctx.moveTo(bx - lean, y - 176);
    ctx.lineTo(bx - lean * 0.4, y + 56);
    ctx.stroke();
  }
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 78, y - 120);
  ctx.lineTo(x + 78, y - 120);
  ctx.moveTo(x - 78, y - 30);
  ctx.lineTo(x + 78, y - 30);
  ctx.stroke();
  // Brass keyhole.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x, y - 70, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.iron;
  ctx.beginPath();
  ctx.arc(x, y - 70, 4, 0, Math.PI * 2);
  ctx.fill();
  if (open) {
    ctx.fillStyle = PALETTE.brassGlow;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OPEN', x, y - 210);
  }
}

function drawMira(ctx, world) {
  const m = world.mira;
  const bob = m.walking ? Math.sin(world.time * 12) * 3 : Math.sin(world.time * 2) * 1.2;
  const x = m.x;
  const y = m.y + bob * 0.3;
  // Cloak.
  ctx.fillStyle = '#7a4a8f';
  ctx.beginPath();
  ctx.moveTo(x, y - 92);
  ctx.quadraticCurveTo(x - 22, y - 40, x - 18, y);
  ctx.lineTo(x + 18, y);
  ctx.quadraticCurveTo(x + 22, y - 40, x, y - 92);
  ctx.closePath();
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#8f5aa8';
  ctx.beginPath();
  ctx.arc(x, y - 96, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4d7b0';
  ctx.beginPath();
  ctx.arc(x + m.face * 5, y - 94, 10, 0, Math.PI * 2);
  ctx.fill();
  // Her little lantern, always lit.
  ctx.fillStyle = PALETTE.lanternLight;
  const glow = ctx.createRadialGradient(x + m.face * 26, y - 52, 2, x + m.face * 26, y - 52, 46);
  glow.addColorStop(0, 'rgba(255, 207, 94, 0.55)');
  glow.addColorStop(1, 'rgba(255, 207, 94, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x + m.face * 26, y - 52, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd97a';
  rr(ctx, x + m.face * 26 - 7, y - 62, 14, 20, 3);
  ctx.fill();
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, m.y + 4, 24, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFireflies(ctx, world) {
  for (const f of world.fireflies) {
    const wob = Math.sin(world.time * f.speed + f.phase);
    const glow = 0.45 + 0.45 * Math.sin(world.time * 2 + f.phase);
    ctx.fillStyle = PALETTE.firefly;
    ctx.globalAlpha = glow;
    ctx.beginPath();
    ctx.arc(f.x + wob * 14, f.y + Math.cos(world.time * f.speed + f.phase) * 9, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawHotspotMarks(ctx, world) {
  const live = liveHotspots(world);
  ctx.textAlign = 'center';
  for (const h of live) {
    const pulse = 1 + 0.08 * Math.sin(world.time * 3 + h.x);
    ctx.strokeStyle = h.state === 'done' ? 'rgba(201,189,159,0.55)' : 'rgba(255,217,122,0.9)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(h.x, h.y - 40, 26 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = h.state === 'done' ? '#c9bd9f' : '#ffd97a';
    ctx.font = 'bold 15px Georgia, serif';
    const label = h.state === 'done' ? `${h.label} ✓` : h.label;
    ctx.fillText(label, h.x, h.y - 132);
    if (world.hover === h.id && h.state !== 'done') {
      ctx.fillStyle = PALETTE.inkDim;
      ctx.font = 'italic 14px Georgia, serif';
      ctx.fillText(h.hint, h.x, h.y - 108);
    }
  }
}

function drawInventory(ctx, world) {
  ctx.fillStyle = PALETTE.panel;
  rr(ctx, 24, INVENTORY_Y, 480, 56, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  rr(ctx, 24, INVENTORY_Y, 480, 56, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 40, INVENTORY_Y + 22);
  let ix = 150;
  for (const id of world.inventory) {
    const item = ITEMS[id];
    ctx.fillStyle = item.color;
    rr(ctx, ix, INVENTORY_Y + 12, 34, 32, 6);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '13px Georgia, serif';
    ctx.fillText(item.name, ix + 42, INVENTORY_Y + 33);
    ix += 42 + ctx.measureText(item.name).width + 18;
  }
  if (world.inventory.length === 0) {
    ctx.fillStyle = PALETTE.inkDim;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('— empty —', 150, INVENTORY_Y + 33);
  }
  // Objective line on the right.
  const left = world.flags.wellDone && world.flags.lanternLit && world.flags.gateOpen
    ? 'The Hollow is lit. Well done!'
    : 'Light the lantern, then open the gate.';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(left, VIEW_W - 24, INVENTORY_Y + 34);
}

function drawDialogue(ctx, world) {
  if (world.time > world.dialogueUntil && world.dialogueUntil !== 0) return;
  ctx.fillStyle = 'rgba(16, 26, 51, 0.92)';
  rr(ctx, 380, 596, 876, 44, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  rr(ctx, 380, 596, 876, 44, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(world.dialogue, 398, 624);
}

function drawTitle(ctx) {
  ctx.fillStyle = 'rgba(8, 14, 32, 0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.brassGlow;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LANTERN HOLLOW', VIEW_W / 2, 220);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A tiny point-and-click tale of one dark garden', VIEW_W / 2, 262);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = PALETTE.inkDim;
  ctx.fillText('Click a glowing spot to walk there and use it.', VIEW_W / 2, 330);
  ctx.fillText('Find the key. Light the lantern. Open the gate.', VIEW_W / 2, 358);
  ctx.fillStyle = PALETTE.brassGlow;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Click anywhere to begin  •  R to restart  •  H for a hint', VIEW_W / 2, 430);
}

function drawEnding(ctx) {
  ctx.fillStyle = 'rgba(8, 14, 32, 0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.brassGlow;
  ctx.font = 'bold 56px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE HOLLOW IS LIT', VIEW_W / 2, 300);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('Every lantern burns. Every gate stands open.', VIEW_W / 2, 348);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Thanks for playing — press R to wander again.', VIEW_W / 2, 400);
}

export function render(ctx, world, mode) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  drawSky(ctx, world);
  drawHills(ctx);
  drawGround(ctx);
  const live = liveHotspots(world);
  const well = live.find((h) => h.id === 'well');
  const lantern = live.find((h) => h.id === 'lantern');
  const gate = live.find((h) => h.id === 'gate');
  drawWell(ctx, world, well);
  drawLanternPost(ctx, world, lantern);
  drawGate(ctx, world, gate);
  drawFireflies(ctx, world);
  drawMira(ctx, world);
  drawHotspotMarks(ctx, world);
  drawInventory(ctx, world);
  drawDialogue(ctx, world);
  if (mode === 'title') drawTitle(ctx);
  if (mode === 'end' || world.solved) drawEnding(ctx);
}
