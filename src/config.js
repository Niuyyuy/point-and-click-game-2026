// Lantern Hollow — static setup: canvas size, palette, and the scene's hotspots.
// Everything here is plain data; the world module turns it into live state.
export const GAME_NAME = 'Lantern Hollow';
export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 560;
export const INVENTORY_Y = 648;

export const PALETTE = {
  skyTop: '#0d1b3e',
  skyMid: '#1d2f5e',
  skyLow: '#3a4a7d',
  hillFar: '#23386b',
  hillNear: '#1a2c52',
  grass: '#2e5d3a',
  grassDark: '#23482c',
  path: '#8a6f4d',
  pathEdge: '#6d5638',
  stone: '#7d7468',
  stoneDark: '#5d554a',
  wood: '#6b4a2f',
  woodDark: '#4e3420',
  iron: '#3a3f47',
  brass: '#d9a441',
  brassGlow: '#ffd97a',
  lanternLight: '#ffcf5e',
  firefly: '#b8ff7a',
  ink: '#f4ead2',
  inkDim: '#c9bd9f',
  panel: '#101a33',
  panelEdge: '#3d4f7d',
};

// Hotspots the player can click. x/y are scene coordinates, r is the click radius.
// `need` names an inventory item required to use the hotspot, `give` what it yields.
export const HOTSPOTS = [
  {
    id: 'well',
    label: 'Old Well',
    x: 250, y: 470, r: 78,
    hint: 'Something glints at the bottom of the well...',
    give: 'brass-key',
    doneLine: 'The well is empty now — only cold water below.',
  },
  {
    id: 'lantern',
    label: 'Brass Lantern',
    x: 640, y: 380, r: 66,
    hint: 'The lantern is dark. It needs a little living light.',
    need: 'firefly-jar',
    doneLine: 'The lantern burns warm and steady.',
  },
  {
    id: 'gate',
    label: 'Iron Gate',
    x: 1060, y: 430, r: 84,
    hint: 'The gate is locked. A brass keyhole catches the light.',
    need: 'brass-key',
    doneLine: 'The gate stands open.',
  },
];

export const ITEMS = {
  'brass-key': { name: 'Brass Key', color: '#d9a441' },
  'firefly-jar': { name: 'Firefly Jar', color: '#b8ff7a' },
};

// Lines Mira says. `say` is shown in the dialogue box at the bottom of the scene.
export const LINES = {
  intro: 'Mira: The Hollow has gone dark. Three lights, one open gate — let me start.',
  wellFound: 'Mira: A brass key! Cold, but it still turns in a lock.',
  wellEmpty: 'Mira: Nothing left down there but my own echo.',
  lanternLit: 'Mira: There — the lantern drinks the fireflies’ light. Warm at last.',
  lanternNeed: 'Mira: Dark glass, cold wick. I need something that glows on its own.',
  lanternReady: 'Mira: The lantern\u2019s dark. My jar still glows \u2014 let\u2019s light it.',
  gateLocked: 'Mira: Locked tight. The keyhole is brass — a brass key should fit.',
  gateOpen: 'Mira: The gate swings open. Lantern Hollow is lit again!',
  jarFound: 'Mira: Fireflies in a jar — a pocketful of stars.',
};
