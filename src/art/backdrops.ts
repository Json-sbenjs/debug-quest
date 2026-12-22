// Décors plein écran (320x180, agrandis x4) : écran titre et arènes de combat par biome.
import type { Biome } from '../content/types';
import { noise2, hash2 } from './tiles';
import { rng } from '../engine/util';

export const VW = 320;
export const VH = 180;

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Dégradé vertical en bandes tramées (dithering de Bayer), très « 16-bit ». */
function ditherSky(img: ImageData, colors: string[], y0: number, y1: number): void {
  const cs = colors.map(hexToRgb);
  for (let y = y0; y < y1; y++) {
    const t = ((y - y0) / Math.max(1, y1 - y0)) * (cs.length - 1);
    const i = Math.min(cs.length - 2, Math.floor(t));
    const f = t - i;
    for (let x = 0; x < VW; x++) {
      const th = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
      const c = f > th ? cs[i + 1] : cs[i];
      const o = (y * VW + x) * 4;
      img.data[o] = c[0];
      img.data[o + 1] = c[1];
      img.data[o + 2] = c[2];
      img.data[o + 3] = 255;
    }
  }
}

function ridge(ctx: CanvasRenderingContext2D, color: string, base: number, amp: number, freq: number, seed: number, jag = 0.3): void {
  ctx.fillStyle = color;
  for (let x = 0; x < VW; x++) {
    const n = noise2(x / freq, 0.5, seed) * 0.7 + noise2(x / (freq / 3), 1.5, seed + 1) * jag;
    const h = Math.round(base - n * amp);
    ctx.fillRect(x, h, 1, VH - h);
  }
}

interface PSpec {
  n: number;
  colors: string[];
  vy: [number, number];
  vx: [number, number];
  size: number;
  glow?: boolean;
  /** Forme : point (défaut), bulle qui ondule, petit poisson. */
  shape?: 'dot' | 'bubble' | 'fish';
}
interface Particle { x: number; y: number; vx: number; vy: number; s: number; c: string; ph: number; spec: PSpec }

interface BiomeScene {
  sky: string[];
  horizon: number;
  ground: [string, string];
  layers: (ctx: CanvasRenderingContext2D) => void;
  particles?: PSpec | PSpec[];
  /** Effet animé dessiné sur le décor (reflets, braises, lueurs…). */
  anim?: (ctx: CanvasRenderingContext2D, t: number) => void;
}

const BUBBLES = (n: number, colors = ['#ffffff', '#c8f4ff'], vy: [number, number] = [-14, -6]): PSpec =>
  ({ n, colors, vy, vx: [-1, 1], size: 3, shape: 'bubble' });
const FISH = (n: number, colors: string[], vx: [number, number] = [8, 18]): PSpec =>
  ({ n, colors, vy: [-0.6, 0.6], vx, size: 1, shape: 'fish' });

const SCENES: Record<Biome, BiomeScene> = {
  plains: {
    sky: ['#3a78e0', '#5aa0f0', '#9cd0fa', '#d8f0ff'], horizon: 118, ground: ['#58b848', '#46a03e'],
    layers: (c) => { ridge(c, '#8ab8e8', 104, 40, 70, 3, 0.2); ridge(c, '#4a9a5a', 116, 20, 40, 4); clouds(c, 5); },
    particles: { n: 14, colors: ['#ffffff', '#ff8ab0', '#f8d040'], vy: [6, 14], vx: [8, 18], size: 1 },
  },
  forest: {
    sky: ['#1f4a3a', '#3a6a5a', '#7aa88a', '#b8d8b0'], horizon: 120, ground: ['#2f6a3a', '#24562f'],
    layers: (c) => { ridge(c, '#3a7a5a', 100, 30, 50, 7); trees(c, '#235a3e', 118, 26, 11); trees(c, '#163e2a', 124, 34, 12); },
    particles: { n: 18, colors: ['#e8ff8a', '#a8ff6a'], vy: [-4, 4], vx: [-5, 5], size: 1, glow: true },
  },
  cave: {
    sky: ['#120c14', '#2a2028', '#3e3038', '#5a4448'], horizon: 122, ground: ['#5a4a3a', '#4a3c30'],
    layers: (c) => { stalactites(c, '#1a1218', 21); ridge(c, '#2e2228', 118, 26, 30, 22, 0.5); crystals(c); },
    particles: { n: 16, colors: ['#9a8a72', '#6a5c4c'], vy: [3, 8], vx: [-2, 2], size: 1 },
  },
  citadel: {
    sky: ['#6a3a8a', '#d86a7a', '#f8a868', '#fcd8a0'], horizon: 120, ground: ['#8a8ab0', '#6c6c92'],
    layers: (c) => { sun(c, 240, 84, 22, '#ffe8a8'); towers(c, '#5a3a6a', 120, 31); towers(c, '#3a2450', 126, 32); },
    particles: { n: 8, colors: ['#ffffff'], vy: [-1, 1], vx: [4, 10], size: 1 },
  },
  swamp: {
    sky: ['#2a3a2a', '#4a5a3a', '#7a8a5a', '#a8b07a'], horizon: 122, ground: ['#4a5a30', '#3a4a26'],
    layers: (c) => { ridge(c, '#3a4a32', 112, 22, 40, 41); deadTrees(c, '#1e2a1a', 41); fog(c, 108, '#c8d0a0'); },
    particles: { n: 14, colors: ['#c8f0a0', '#a0d8f0'], vy: [-10, -4], vx: [-1, 1], size: 1 },
  },
  harbor: {
    sky: ['#3a8ae0', '#6ac8f8', '#a8e4ff', '#e0f8ff'], horizon: 112, ground: ['#b88a5a', '#9a7048'],
    layers: (c) => { clouds(c, 51); sea(c, 96, 112); containers(c, 51); },
    particles: { n: 10, colors: ['#ffffff'], vy: [-1, 1], vx: [-12, -6], size: 1 },
  },
  snow: {
    sky: ['#7a8ad8', '#a8b8e8', '#d0dcf8', '#f0f6ff'], horizon: 120, ground: ['#eef2fc', '#cfd8ee'],
    layers: (c) => { ridge(c, '#b8c4ec', 96, 50, 55, 61, 0.4); snowCaps(c, 96, 50, 55, 61); ridge(c, '#8a9ad0', 118, 24, 32, 62); },
    particles: { n: 40, colors: ['#ffffff', '#e0e8ff'], vy: [10, 22], vx: [-6, 2], size: 1 },
  },
  volcano: {
    sky: ['#1a0610', '#4a0e1a', '#a8301a', '#f0702a'], horizon: 120, ground: ['#3a2020', '#2a1616'],
    layers: (c) => { volcanoCone(c); ridge(c, '#2a1214', 120, 18, 30, 71, 0.5); },
    particles: { n: 26, colors: ['#ff7a2a', '#ffd040', '#ff4a1a'], vy: [-16, -6], vx: [-4, 4], size: 1, glow: true },
  },
  // ---------- cartouche C : la plongée ----------
  lagoon: {
    sky: ['#8ae8f4', '#4ac0dc', '#2296c0', '#14709c'], horizon: 120, ground: ['#e8d8a8', '#d6c492'],
    layers: (c) => {
      surfaceLine(c, '#e8ffff', '#b8f4fc');
      rays(c, '#d8faff', 3, 7, 125);
      ridge(c, '#2a8aa8', 116, 14, 40, 5);
      seaweedSil(c, '#1c6c7c', 121, 6, 22);
      corals(c, ['#e86a7a', '#f0a050', '#c0609a'], 122, 7, 0.8);
    },
    particles: [BUBBLES(16), FISH(7, ['#ffd040', '#ff7a5a', '#5ad0ff'])],
    anim: caustics('#fff8dc', 120),
  },
  reef: {
    sky: ['#4abcdc', '#2296c8', '#1672aa', '#0e5288'], horizon: 120, ground: ['#d8bc94', '#c6a880'],
    layers: (c) => {
      rays(c, '#a8e8ff', 13, 5, 110);
      ridge(c, '#1c5c8a', 104, 22, 50, 14, 0.5);
      corals(c, ['#2a6a9a', '#245e8c'], 112, 15, 1.2);
      corals(c, ['#ff5d8a', '#ff9a40', '#b86ae0', '#ffd040'], 123, 16, 1);
    },
    particles: [FISH(12, ['#ff8a3a', '#ffd040', '#5a8aff', '#ff5d8a', '#ffffff'], [8, 22]), BUBBLES(8)],
    anim: caustics('#f8f0d0', 120),
  },
  wreck: {
    sky: ['#1c6c92', '#14567a', '#0e3e60', '#0a2c48'], horizon: 122, ground: ['#8a8a74', '#76765e'],
    layers: (c) => {
      rays(c, '#4a9ac0', 23, 4, 100);
      ridge(c, '#0e3450', 112, 20, 44, 24, 0.5);
      wreckHull(c, '#081c2c', '#f8c850');
      seaweedSil(c, '#0c2a30', 124, 25, 14);
    },
    particles: [BUBBLES(10, ['#a8d8ec', '#78b0c8'], [-10, -4]), { n: 26, colors: ['#4a7a90', '#6a98a8'], vy: [2, 5], vx: [-2, 2], size: 1 }],
  },
  kelp: {
    sky: ['#2a7a6a', '#1a5a50', '#123e3a', '#0a2a28'], horizon: 122, ground: ['#3c5c48', '#2e4c3c'],
    layers: (c) => {
      rays(c, '#5aa890', 33, 4, 90);
      kelpForest(c, '#164a3e', 122, 34, [10, 18], [8, 50]);
      ridge(c, '#0e3028', 118, 10, 30, 35, 0.4);
      kelpForest(c, '#0a2620', 126, 36, [22, 40], [-10, 30]);
    },
    particles: [{ n: 22, colors: ['#9affb0', '#d0ffa0'], vy: [-3, 3], vx: [-3, 3], size: 1, glow: true }, FISH(5, ['#c8d8e0', '#90a8b8'], [6, 14])],
  },
  heap: {
    sky: ['#0c0818', '#1a1230', '#2a1e48', '#3a2a5e'], horizon: 122, ground: ['#3e3050', '#322644'],
    layers: (c) => {
      ridge(c, '#1e1632', 120, 70, 60, 43, 0.4);
      chunks(c, 44);
      stalactites(c, '#08050e', 45);
      glowCrystals(c, 46, ['#c88aff', '#5fe8ff'], 118);
    },
    particles: { n: 24, colors: ['#c88aff', '#5fe8ff', '#ffffff'], vy: [-8, -3], vx: [-2, 2], size: 1, glow: true },
  },
  sunken: {
    sky: ['#12345a', '#0e2a4c', '#0a2040', '#081830'], horizon: 122, ground: ['#4a5a72', '#3e4e64'],
    layers: (c) => {
      rays(c, '#1e4a74', 53, 3, 80);
      dome(c, '#163a5e', 230, 96, 46);
      ruins(c, '#14304e', 108, 54, 0.8);
      ruins(c, '#0a1c30', 124, 55, 1.15);
      runes(c, 56, '#5fd8ff');
    },
    particles: [BUBBLES(8, ['#9ad8ff', '#5a9ac8'], [-8, -4]), { n: 16, colors: ['#5fd8ff', '#3afff0'], vy: [-2, 2], vx: [-3, 3], size: 1, glow: true }],
  },
  vents: {
    sky: ['#0c0810', '#1c1014', '#3a1a16', '#74301a'], horizon: 122, ground: ['#3a3030', '#2c2424'],
    layers: (c) => { chimneys(c, '#160c0c', '#4a3a36', '#ff7a2a', 63); },
    particles: [{ n: 26, colors: ['#ff7a2a', '#ffd040', '#ff4a1a'], vy: [-18, -8], vx: [-3, 3], size: 1, glow: true }, BUBBLES(8, ['#7a6a66', '#5a4e4a'], [-22, -12])],
    anim: embers('#ff7a2a', 122),
  },
  trench: {
    sky: ['#020308', '#040618', '#060a24', '#0a1234'], horizon: 124, ground: ['#141a34', '#0e1228'],
    layers: (c) => { coreGlow(c, 160, 116); trenchWalls(c, '#01020a', '#1e4a6a', 73); },
    particles: { n: 28, colors: ['#3afff0', '#c88aff', '#5fe8ff'], vy: [-2, 2], vx: [-3, 3], size: 1, glow: true },
    anim: corePulse(160, 116),
  },
};

// ---------- éléments sous-marins ----------

/** Rayons de lumière tramés qui descendent de la surface. */
function rays(c: CanvasRenderingContext2D, color: string, seed: number, n: number, reach: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x0 = -40 + R() * (VW + 20);
    const w = 5 + R() * 12;
    const slope = 0.3 + R() * 0.25;
    for (let y = 0; y < reach; y++) {
      const xs = x0 + y * slope;
      const ww = w * (1 + y / 140);
      const fade = y / reach;
      for (let x = Math.max(0, Math.round(xs)); x < Math.min(VW, xs + ww); x++) {
        if (((x + y) & 1) === 0 && hash2(x, y, seed) > fade) c.fillRect(x, y, 1, 1);
      }
    }
  }
}
/** Surface de l'eau vue d'en dessous. */
function surfaceLine(c: CanvasRenderingContext2D, line: string, light: string): void {
  for (let x = 0; x < VW; x++) {
    const y = Math.round(5 + Math.sin(x / 9) * 1.5 + Math.sin(x / 23 + 1) * 1.5);
    c.fillStyle = light;
    c.fillRect(x, 0, 1, y);
    c.fillStyle = line;
    c.fillRect(x, y, 1, 1);
    if (x % 3 === 0) c.fillRect(x, y + 2, 1, 1);
  }
}
function seaweedSil(c: CanvasRenderingContext2D, color: string, base: number, seed: number, maxH: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let x = R() * 6; x < VW; x += 5 + R() * 18) {
    const h = 6 + R() * maxH;
    const ph = R() * 6;
    for (let y = 0; y < h; y++) c.fillRect(Math.round(x + Math.sin(y / 5 + ph) * 2), base - y, 2, 1);
  }
}
function branch(c: CanvasRenderingContext2D, x: number, y: number, len: number, ang: number, depth: number, R: () => number): void {
  const x2 = x + Math.cos(ang) * len;
  const y2 = y + Math.sin(ang) * len;
  const steps = Math.max(1, Math.ceil(len));
  const th = depth + 1;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    c.fillRect(Math.round(x + (x2 - x) * t - th / 2), Math.round(y + (y2 - y) * t), th, 1);
  }
  if (depth > 0) {
    branch(c, x2, y2, len * 0.62, ang - 0.45 - R() * 0.35, depth - 1, R);
    branch(c, x2, y2, len * 0.62, ang + 0.45 + R() * 0.35, depth - 1, R);
  } else {
    c.fillRect(Math.round(x2) - 1, Math.round(y2) - 1, 3, 3);
  }
}
/** Coraux : cerveaux, branches et éponges-tubes. */
function corals(c: CanvasRenderingContext2D, cols: string[], base: number, seed: number, scale: number): void {
  const R = rng(seed);
  for (let x = R() * 10; x < VW + 10; x += (14 + R() * 24) * scale) {
    c.fillStyle = cols[Math.floor(R() * cols.length)];
    const k = R();
    if (k < 0.35) {
      const r = (6 + R() * 7) * scale;
      c.beginPath();
      c.ellipse(Math.round(x), base, Math.round(r), Math.round(r * 0.8), 0, Math.PI, 0);
      c.fill();
    } else if (k < 0.75) {
      branch(c, x, base, (10 + R() * 10) * scale, -Math.PI / 2 + (R() - 0.5) * 0.4, scale > 1 ? 3 : 2, R);
    } else {
      for (let i = 0; i < 3; i++) {
        const hh = (8 + R() * 14) * scale;
        c.fillRect(Math.round(x + i * 4 * scale), Math.round(base - hh), Math.max(2, Math.round(3 * scale)), Math.round(hh));
      }
    }
  }
}
/** Épave de navire couchée sur le fond. */
function wreckHull(c: CanvasRenderingContext2D, color: string, light: string): void {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(30, 124); c.lineTo(46, 88); c.lineTo(236, 70); c.lineTo(286, 92); c.lineTo(262, 124);
  c.closePath();
  c.fill();
  c.beginPath();
  c.moveTo(150, 79); c.lineTo(152, 58); c.lineTo(196, 54); c.lineTo(198, 75);
  c.closePath();
  c.fill();
  // mât brisé et sa vergue
  c.beginPath();
  c.moveTo(108, 84); c.lineTo(112, 84); c.lineTo(92, 22); c.lineTo(88, 24);
  c.closePath();
  c.fill();
  c.fillRect(76, 44, 34, 2);
  // hublots encore allumés
  c.fillStyle = light;
  for (let i = 0; i < 7; i++) {
    const x = 66 + i * 26;
    c.fillRect(x, Math.round(96 - (x - 46) * 0.095), 3, 3);
  }
  c.fillRect(160, 63, 4, 3);
  c.fillRect(178, 62, 4, 3);
  // brèche dans la coque
  c.fillStyle = '#02080e';
  c.beginPath();
  c.moveTo(118, 104); c.lineTo(130, 94); c.lineTo(146, 106); c.lineTo(138, 118); c.lineTo(122, 116);
  c.closePath();
  c.fill();
  // chaîne d'ancre
  c.fillStyle = color;
  for (let y = 0; y < 30; y += 3) c.fillRect(274 - Math.round(y * 0.15), 94 + y, 2, 2);
}
function kelpForest(c: CanvasRenderingContext2D, color: string, base: number, seed: number, step: [number, number], top: [number, number]): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let x = R() * 8; x < VW + 6; x += step[0] + R() * (step[1] - step[0])) {
    const tp = top[0] + R() * (top[1] - top[0]);
    const ph = R() * 6;
    const off = Math.floor(R() * 10);
    for (let y = base; y > tp; y--) {
      const xx = Math.round(x + Math.sin(y / 13 + ph) * 3);
      c.fillRect(xx, y, 2, 1);
      if ((y + off) % 10 === 0) {
        const left = ((y + off) / 10) % 2 === 0;
        c.fillRect(left ? xx - 4 : xx + 2, y, 4, 2);
        c.fillRect(left ? xx - 6 : xx + 6, y + 1, 2, 2);
      }
    }
  }
}
/** Blocs de mémoire incrustés dans la roche : alloués (pleins) ou libérés (pointillés). */
function chunks(c: CanvasRenderingContext2D, seed: number): void {
  const R = rng(seed);
  let x = 6;
  while (x < VW - 12) {
    const w = 12 + Math.floor(R() * 30);
    const h = 9 + Math.floor(R() * 8);
    const y = 66 + Math.floor(R() * 26);
    const freed = R() < 0.35;
    c.fillStyle = '#120c20';
    c.fillRect(x - 1, y - 1, w + 2, h + 2);
    if (!freed) {
      c.fillStyle = '#4e3a72';
      c.fillRect(x, y, w, h);
      c.fillStyle = '#8a6ac8';
      c.fillRect(x, y, w, 2);
      c.fillStyle = '#c88aff';
      c.fillRect(x + 1, y, 2, 2);
    } else {
      c.fillStyle = '#5e4a80';
      for (let i = 0; i < w; i += 2) { c.fillRect(x + i, y, 1, 1); c.fillRect(x + i, y + h - 1, 1, 1); }
      for (let j = 0; j < h; j += 2) { c.fillRect(x, y + j, 1, 1); c.fillRect(x + w - 1, y + j, 1, 1); }
    }
    x += w + 4 + Math.floor(R() * 12);
  }
}
function glowCrystals(c: CanvasRenderingContext2D, seed: number, cols: string[], base: number): void {
  const R = rng(seed);
  for (let i = 0; i < 9; i++) {
    const x = R() * VW;
    const y = base + R() * 6;
    const h = 8 + R() * 14;
    const col = cols[i % cols.length];
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(Math.round(x), Math.round(y - h));
    c.lineTo(Math.round(x - 3), Math.round(y));
    c.lineTo(Math.round(x + 3), Math.round(y));
    c.fill();
    c.fillStyle = '#ffffff';
    c.fillRect(Math.round(x), Math.round(y - h + 3), 1, 3);
  }
}
/** Dôme lointain de la cité engloutie. */
function dome(c: CanvasRenderingContext2D, color: string, x: number, base: number, r: number): void {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, base, r, r * 0.8, 0, Math.PI, 0);
  c.fill();
  c.fillRect(x - r, base, r * 2, 20);
  c.fillRect(x - 1, base - r * 0.8 - 10, 2, 10);
}
function ruins(c: CanvasRenderingContext2D, color: string, base: number, seed: number, scale: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  c.strokeStyle = color;
  for (let x = R() * 20; x < VW; x += (30 + R() * 34) * scale) {
    const k = R();
    const w = Math.round(6 * scale);
    const h = Math.round((24 + R() * 30) * scale);
    if (k < 0.45) {
      c.fillRect(Math.round(x), base - h, w, h);
      c.fillRect(Math.round(x - scale), base - h, w + Math.round(2 * scale), Math.round(2 * scale));
    } else if (k < 0.72) {
      const span = Math.round(22 * scale);
      c.fillRect(Math.round(x), base - h, w, h);
      c.fillRect(Math.round(x + span), base - h, w, h);
      c.lineWidth = Math.max(2, Math.round(4 * scale));
      c.beginPath();
      c.ellipse(Math.round(x + (span + w) / 2), base - h, Math.round((span + w) / 2 - 1), Math.round(9 * scale), 0, Math.PI, 0);
      c.stroke();
    } else {
      const span = Math.round(30 * scale);
      for (let i = 0; i < 4; i++) c.fillRect(Math.round(x + i * (span / 3)), base - h, Math.max(2, Math.round(4 * scale)), h);
      c.fillRect(Math.round(x - 2 * scale), Math.round(base - h - 3 * scale), Math.round(span + 8 * scale), Math.round(3 * scale));
      c.beginPath();
      c.moveTo(Math.round(x - 2 * scale), Math.round(base - h - 3 * scale));
      c.lineTo(Math.round(x + span / 2 + 2 * scale), Math.round(base - h - 13 * scale));
      c.lineTo(Math.round(x + span + 6 * scale), Math.round(base - h - 3 * scale));
      c.fill();
    }
    // bloc tombé au pied
    if (R() < 0.5) c.fillRect(Math.round(x + w + 3 * scale), base - Math.round(4 * scale), Math.round(7 * scale), Math.round(4 * scale));
  }
  c.fillRect(0, base - 2, VW, 8);
}
/** Runes lumineuses gravées sur les ruines proches. */
function runes(c: CanvasRenderingContext2D, seed: number, color: string): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let i = 0; i < 14; i++) {
    const x = Math.round(R() * VW);
    const y = Math.round(84 + R() * 32);
    c.fillRect(x, y, 2, 1);
    c.fillRect(x + (R() < 0.5 ? 0 : 1), y + 1, 1, 2);
  }
}
/** Cheminées hydrothermales et leurs panaches. */
function chimneys(c: CanvasRenderingContext2D, color: string, smoke: string, glow: string, seed: number): void {
  const R = rng(seed);
  const base = 124;
  for (let x = 18 + R() * 20; x < VW; x += 46 + R() * 50) {
    const h = 32 + R() * 50;
    const w = 10 + R() * 8;
    c.fillStyle = smoke;
    for (let k = 0; k < 10; k++) {
      const r = 4 + k * 2.4;
      const yy = base - h - 4 - k * 8;
      const xx = x + Math.sin(k * 0.8 + x) * 3 + k * 1.5;
      for (let py = -r; py < r; py++) {
        for (let px = -r; px < r; px++) {
          if (px * px + py * py < r * r && ((Math.round(px) + Math.round(py)) & 1) === 0 && hash2(Math.round(px + xx), Math.round(py), seed) > k / 12) {
            c.fillRect(Math.round(xx + px), Math.round(yy + py * 0.7), 1, 1);
          }
        }
      }
    }
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(Math.round(x - w / 2 - 4), base);
    c.lineTo(Math.round(x - w / 4), Math.round(base - h));
    c.lineTo(Math.round(x + w / 4), Math.round(base - h));
    c.lineTo(Math.round(x + w / 2 + 4), base);
    c.fill();
    for (let k = 0; k < 4; k++) {
      c.beginPath();
      c.ellipse(Math.round(x + (R() - 0.5) * w * 0.8), Math.round(base - 6 - R() * h * 0.8), 3 + R() * 3, 2 + R() * 2, 0, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = glow;
    c.fillRect(Math.round(x - w / 4) + 1, Math.round(base - h), Math.max(2, Math.round(w / 2) - 2), 2);
    for (let k = 0; k < 3; k++) c.fillRect(Math.round(x - 2 + R() * 4), Math.round(base - 6 - R() * h * 0.6), 1, 4);
  }
}
/** Parois de la fosse qui se resserrent vers le fond. */
function trenchWalls(c: CanvasRenderingContext2D, color: string, rim: string, seed: number): void {
  for (let y = 0; y < 126; y++) {
    const t = y / 126;
    const l = Math.round(16 + t * 92 + noise2(y / 9, 0.3, seed) * 20);
    const r = Math.round(VW - 16 - t * 92 - noise2(y / 9, 2.3, seed) * 20);
    c.fillStyle = color;
    c.fillRect(0, y, l, 1);
    c.fillRect(r, y, VW - r, 1);
    c.fillStyle = rim;
    if (y % 2 === 0) {
      c.fillRect(l, y, 1, 1);
      c.fillRect(r - 1, y, 1, 1);
    }
  }
  const R = rng(seed + 1);
  const cols = ['#3afff0', '#c88aff', '#5fe8ff'];
  for (let i = 0; i < 40; i++) {
    const y = Math.floor(R() * 120);
    const t = y / 126;
    const side = R() < 0.5;
    const lim = 16 + t * 92;
    const x = side ? Math.floor(R() * lim) : Math.floor(VW - R() * lim);
    c.fillStyle = cols[i % 3];
    c.fillRect(x, y, 1, 1);
  }
}
/** Le Noyau, cristal qui brille au fond de la fosse. */
function coreGlow(c: CanvasRenderingContext2D, x: number, y: number): void {
  const cols = ['#0a1e3a', '#0e3a5a', '#16707e', '#3afff0', '#d8ffff'];
  for (let i = 0; i < cols.length; i++) {
    const r = 26 - i * 6;
    c.fillStyle = cols[i];
    for (let py = -r; py <= r; py++) {
      for (let px = -r; px <= r; px++) {
        if (Math.abs(px) * 0.8 + Math.abs(py) <= r && (i > 1 || ((px + py) & 1) === 0)) c.fillRect(x + px, y + py, 1, 1);
      }
    }
  }
}
/** Reflets de lumière qui dansent sur le sable. */
function caustics(color: string, y0: number) {
  return (c: CanvasRenderingContext2D, t: number): void => {
    c.fillStyle = color;
    for (let i = 0; i < 46; i++) {
      const s = Math.sin(t * 2 + i * 1.7);
      if (s < 0.2) continue;
      const x = Math.floor((hash2(i, 5, 3) * VW + t * (4 + (i % 3) * 2)) % VW);
      const y = Math.floor(y0 + 3 + hash2(i, 6, 3) * (VH - y0 - 6));
      c.fillRect(x, y, s > 0.75 ? 4 : 2, 1);
    }
  };
}
/** Fissures de lave qui palpitent au sol. */
function embers(color: string, y0: number) {
  return (c: CanvasRenderingContext2D, t: number): void => {
    c.fillStyle = color;
    for (let i = 0; i < 26; i++) {
      if (Math.sin(t * 4 + i * 2.3) < -0.2) continue;
      const x = Math.floor(hash2(i, 7, 4) * VW);
      const y = Math.floor(y0 + 2 + hash2(i, 8, 4) * (VH - y0 - 4));
      c.fillRect(x, y, 3 + (i % 3), 1);
    }
  };
}
/** Pulsation du Noyau. */
function corePulse(x: number, y: number) {
  return (c: CanvasRenderingContext2D, t: number): void => {
    const r = Math.round(9 + Math.sin(t * 2.4) * 3);
    c.fillStyle = '#3afff0';
    for (let a = 0; a < 24; a++) {
      const ang = (a / 24) * Math.PI * 2 + t * 0.6;
      c.fillRect(Math.round(x + Math.cos(ang) * r * 1.25), Math.round(y + Math.sin(ang) * r), 1, 1);
    }
    c.fillStyle = '#ffffff';
    c.fillRect(x, y - 3, 1, 6);
    c.fillRect(x - 3, y, 7, 1);
  };
}

function clouds(c: CanvasRenderingContext2D, seed: number): void {
  const R = rng(seed);
  for (let i = 0; i < 5; i++) {
    const x = R() * VW;
    const y = 18 + R() * 40;
    const w = 24 + R() * 30;
    c.fillStyle = '#ffffff';
    for (let k = 0; k < 4; k++) {
      const cx = x + (k - 1.5) * w * 0.22;
      const r = w * (0.16 + (k % 2) * 0.08);
      c.beginPath();
      c.ellipse(Math.round(cx), Math.round(y), Math.round(r), Math.round(r * 0.6), 0, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = '#d8e8f8';
    c.fillRect(Math.round(x - w * 0.45), Math.round(y + 2), Math.round(w * 0.9), 2);
  }
}
function trees(c: CanvasRenderingContext2D, color: string, base: number, h: number, seed: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let x = -10; x < VW + 10; x += 9 + R() * 8) {
    const th = h * (0.6 + R() * 0.5);
    c.beginPath();
    c.moveTo(Math.round(x), base - th);
    c.lineTo(Math.round(x - 8), base);
    c.lineTo(Math.round(x + 8), base);
    c.fill();
  }
  c.fillRect(0, base - 2, VW, VH);
}
function stalactites(c: CanvasRenderingContext2D, color: string, seed: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  c.fillRect(0, 0, VW, 10);
  for (let x = 0; x < VW; x += 6 + R() * 10) {
    const h = 10 + R() * 34;
    c.beginPath();
    c.moveTo(Math.round(x - 5), 8);
    c.lineTo(Math.round(x), Math.round(8 + h));
    c.lineTo(Math.round(x + 5), 8);
    c.fill();
  }
}
function crystals(c: CanvasRenderingContext2D): void {
  const R = rng(99);
  for (let i = 0; i < 7; i++) {
    const x = R() * VW;
    const y = 112 + R() * 8;
    const h = 8 + R() * 10;
    c.fillStyle = i % 2 ? '#5fd8ff' : '#b98aff';
    c.beginPath();
    c.moveTo(Math.round(x), Math.round(y - h));
    c.lineTo(Math.round(x - 3), Math.round(y));
    c.lineTo(Math.round(x + 3), Math.round(y));
    c.fill();
  }
}
function sun(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string): void {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
function towers(c: CanvasRenderingContext2D, color: string, base: number, seed: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let x = -6; x < VW; x += 24 + R() * 30) {
    const w = 10 + R() * 12;
    const h = 22 + R() * 34;
    c.fillRect(Math.round(x), Math.round(base - h), Math.round(w), Math.round(h));
    for (let k = 0; k < w; k += 4) c.fillRect(Math.round(x + k), Math.round(base - h - 3), 2, 3);
    if (R() > 0.5) {
      c.beginPath();
      c.moveTo(Math.round(x - 2), Math.round(base - h));
      c.lineTo(Math.round(x + w / 2), Math.round(base - h - 14));
      c.lineTo(Math.round(x + w + 2), Math.round(base - h));
      c.fill();
    }
  }
  c.fillRect(0, base - 6, VW, 10);
}
function deadTrees(c: CanvasRenderingContext2D, color: string, seed: number): void {
  const R = rng(seed);
  c.fillStyle = color;
  for (let x = 10; x < VW; x += 40 + R() * 40) {
    const h = 30 + R() * 30;
    const base = 122;
    c.fillRect(Math.round(x), Math.round(base - h), 3, Math.round(h));
    for (let k = 0; k < 3; k++) {
      const by = base - h * (0.4 + k * 0.2);
      const dir = k % 2 ? 1 : -1;
      for (let i = 0; i < 10; i++) c.fillRect(Math.round(x + dir * i), Math.round(by - i * 0.6), 2, 2);
    }
  }
}
function fog(c: CanvasRenderingContext2D, y: number, color: string): void {
  c.fillStyle = color;
  for (let x = 0; x < VW; x++) {
    const h = 4 + noise2(x / 20, 4, 3) * 8;
    for (let k = 0; k < h; k++) if ((x + k) % 2 === 0) c.fillRect(x, Math.round(y + k), 1, 1);
  }
}
function sea(c: CanvasRenderingContext2D, y0: number, y1: number): void {
  c.fillStyle = '#2a6ad0';
  c.fillRect(0, y0, VW, y1 - y0);
  c.fillStyle = '#8ad0ff';
  for (let y = y0 + 2; y < y1; y += 4) for (let x = (y * 7) % 13; x < VW; x += 13) c.fillRect(x, y, 4, 1);
}
function containers(c: CanvasRenderingContext2D, seed: number): void {
  const R = rng(seed);
  const cols = ['#d84a4a', '#4a8ad8', '#f0a83a', '#3aa85a', '#8a5ad8'];
  for (let x = 4; x < VW - 20; x += 36 + R() * 50) {
    const stacks = 1 + Math.floor(R() * 3);
    for (let s = 0; s < stacks; s++) {
      const col = cols[Math.floor(R() * cols.length)];
      const y = 112 - (s + 1) * 9;
      c.fillStyle = col;
      c.fillRect(Math.round(x), y, 28, 9);
      c.fillStyle = 'rgba(0,0,0,0.3)';
      for (let k = 2; k < 28; k += 3) c.fillRect(Math.round(x + k), y + 1, 1, 7);
    }
  }
  c.fillStyle = '#3a3a4a';
  c.fillRect(250, 40, 3, 72);
  c.fillRect(220, 40, 60, 3);
  c.fillRect(232, 43, 1, 30);
}
function snowCaps(c: CanvasRenderingContext2D, base: number, amp: number, freq: number, seed: number): void {
  c.fillStyle = '#ffffff';
  for (let x = 0; x < VW; x++) {
    const n = noise2(x / freq, 0.5, seed) * 0.7 + noise2(x / (freq / 3), 1.5, seed + 1) * 0.4;
    const h = Math.round(base - n * amp);
    if (h < base - amp * 0.45) c.fillRect(x, h, 1, 3 + ((x * 7) % 4));
  }
}
function volcanoCone(c: CanvasRenderingContext2D): void {
  c.fillStyle = '#2a0e14';
  c.beginPath();
  c.moveTo(70, 122);
  c.lineTo(150, 40);
  c.lineTo(176, 40);
  c.lineTo(260, 122);
  c.fill();
  c.fillStyle = '#ff7a2a';
  c.fillRect(150, 38, 26, 3);
  for (let i = 0; i < 5; i++) c.fillRect(156 + i * 3 - i, 41 + i * 9, 2, 8);
  c.fillStyle = '#4a1a1a';
  for (let k = 0; k < 6; k++) {
    c.beginPath();
    c.ellipse(163 + k * 6 - 10, 30 - k * 5, 10 + k * 2, 5 + k, 0, 0, Math.PI * 2);
    c.fill();
  }
}

export class Backdrop {
  private base: HTMLCanvasElement;
  private parts: Particle[] = [];
  private cfg: BiomeScene;

  constructor(biome: Biome) {
    this.cfg = SCENES[biome];
    this.base = document.createElement('canvas');
    this.base.width = VW;
    this.base.height = VH;
    const ctx = this.base.getContext('2d')!;
    const img = ctx.createImageData(VW, VH);
    ditherSky(img, this.cfg.sky, 0, this.cfg.horizon + 10);
    ctx.putImageData(img, 0, 0);
    this.cfg.layers(ctx);
    // sol en bandes perspective
    const [g1, g2] = this.cfg.ground;
    const hz = this.cfg.horizon;
    for (let y = hz; y < VH; y++) {
      const t = (y - hz) / (VH - hz);
      const band = Math.floor(6 / (t + 0.12)) % 2;
      ctx.fillStyle = band ? g1 : g2;
      ctx.fillRect(0, y, VW, 1);
    }
    for (let i = 0; i < 260; i++) {
      const x = Math.floor(hash2(i, 1, 9) * VW);
      const y = Math.floor(hz + 2 + hash2(i, 2, 9) * (VH - hz - 2));
      ctx.fillStyle = hash2(i, 3, 9) > 0.5 ? g2 : g1;
      ctx.fillRect(x, y, 2, 1);
    }
    const p = this.cfg.particles;
    const specs = p ? (Array.isArray(p) ? p : [p]) : [];
    const R = rng(7);
    for (const sp of specs) {
      for (let i = 0; i < sp.n; i++) {
        let vx = sp.vx[0] + R() * (sp.vx[1] - sp.vx[0]);
        if (sp.shape === 'fish' && R() < 0.45) vx = -vx;
        const fishY = 16 + R() * (hz - 34);
        this.parts.push({
          x: R() * VW, y: sp.shape === 'fish' ? fishY : R() * VH,
          vx, vy: sp.vy[0] + R() * (sp.vy[1] - sp.vy[0]),
          s: sp.shape === 'bubble' && R() < 0.4 ? 1 : sp.size,
          c: sp.colors[i % sp.colors.length], ph: R() * 6, spec: sp,
        });
      }
    }
  }

  get horizon(): number {
    return this.cfg.horizon;
  }

  draw(ctx: CanvasRenderingContext2D, dt: number, t: number): void {
    ctx.drawImage(this.base, 0, 0);
    this.cfg.anim?.(ctx, t);
    for (const q of this.parts) {
      const sp = q.spec;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      if (q.x < -6) q.x += VW + 12;
      if (q.x > VW + 6) q.x -= VW + 12;
      if (q.y < -3) q.y += VH + 6;
      if (q.y > VH + 3) q.y -= VH + 6;
      if (sp.glow && Math.sin(t * 3 + q.ph) < -0.3) continue;
      ctx.fillStyle = q.c;
      const x = Math.round(q.x);
      const y = Math.round(q.y);
      if (sp.shape === 'bubble') {
        const bx = x + Math.round(Math.sin(t * 2.2 + q.ph) * 1.2);
        if (q.s >= 3) {
          ctx.fillRect(bx + 1, y, 1, 1);
          ctx.fillRect(bx, y + 1, 1, 1);
          ctx.fillRect(bx + 2, y + 1, 1, 1);
          ctx.fillRect(bx + 1, y + 2, 1, 1);
        } else ctx.fillRect(bx, y, 1, 1);
      } else if (sp.shape === 'fish') {
        const right = q.vx >= 0;
        ctx.fillRect(x, y, 4, 2);
        const flick = Math.sin(t * 9 + q.ph) > 0 ? 0 : 1;
        ctx.fillRect(right ? x - 1 : x + 4, y - 1 + flick, 1, 3 - flick);
        ctx.fillStyle = '#10141c';
        ctx.fillRect(right ? x + 3 : x, y, 1, 1);
      } else ctx.fillRect(x, y, q.s, q.s);
    }
  }
}

/** Ciel étoilé + montagnes qui défilent (écran titre). */
export class TitleBackdrop {
  private far: HTMLCanvasElement;
  private near: HTMLCanvasElement;
  private sky: HTMLCanvasElement;
  private stars: { x: number; y: number; ph: number }[] = [];

  constructor() {
    this.sky = document.createElement('canvas');
    this.sky.width = VW;
    this.sky.height = VH;
    const sctx = this.sky.getContext('2d')!;
    const img = sctx.createImageData(VW, VH);
    ditherSky(img, ['#05040c', '#120c2e', '#2a1a5a', '#5a2a7a', '#a8487a'], 0, VH);
    sctx.putImageData(img, 0, 0);
    const R = rng(42);
    for (let i = 0; i < 70; i++) this.stars.push({ x: Math.floor(R() * VW), y: Math.floor(R() * 110), ph: R() * 6 });
    // Crête qui boucle sans couture sur VW pixels : mélange n(x) et n(x - VW).
    const mk = (color: string, base: number, amp: number, freq: number, seed: number) => {
      const cv = document.createElement('canvas');
      cv.width = VW;
      cv.height = VH;
      const c = cv.getContext('2d')!;
      c.fillStyle = color;
      const n = (x: number) => noise2(x / freq, 0.5, seed) * 0.7 + noise2(x / (freq / 3), 1.5, seed + 1) * 0.3;
      for (let x = 0; x < VW; x++) {
        const f = x / VW;
        const v = n(x) * (1 - f) + n(x - VW) * f;
        const h = Math.round(base - v * amp);
        c.fillRect(x, h, 1, VH - h);
      }
      return cv;
    };
    this.far = mk('#2a1a4a', 132, 60, 60, 5);
    this.near = mk('#160e2a', 156, 40, 34, 9);
  }

  draw(ctx: CanvasRenderingContext2D, t: number): void {
    ctx.drawImage(this.sky, 0, 0);
    for (const s of this.stars) {
      const b = Math.sin(t * 2 + s.ph);
      if (b < -0.6) continue;
      ctx.fillStyle = b > 0.7 ? '#ffffff' : '#a8a8ff';
      ctx.fillRect(s.x, s.y, 1, 1);
    }
    const ox1 = Math.floor((t * 6) % VW);
    const ox2 = Math.floor((t * 16) % VW);
    ctx.drawImage(this.far, -ox1, 0);
    ctx.drawImage(this.far, VW - ox1, 0);
    ctx.drawImage(this.near, -ox2, 0);
    ctx.drawImage(this.near, VW - ox2, 0);
    ctx.fillStyle = '#0c0818';
    ctx.fillRect(0, 160, VW, 20);
    ctx.fillStyle = '#2a1e48';
    const off = Math.floor(t * 30) % 8;
    for (let x = 0; x < VW + 8; x += 8) ctx.fillRect(x - off, 160, 4, 1);
  }
}
