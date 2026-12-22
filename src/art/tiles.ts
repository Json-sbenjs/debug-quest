// Décors de la carte du monde : biomes, objets 16x16, châteaux, boutique.
import { Grid, tint } from './pixel';
import { hashStr, rng } from '../engine/util';
import type { Biome } from '../content/types';

export const TILE = 16;

export interface BiomeStyle {
  g: [string, string, string];
  path: [string, string];
  deco: string[];
  density: number;
  flowers?: string[];
  accent: string;
}

export const BIOMES: Record<Biome, BiomeStyle> = {
  plains: { g: ['#58b848', '#3f9a3c', '#7cd85a'], path: ['#e2bc7c', '#b48a52'], deco: ['tree', 'tree', 'bush', 'rock', 'tree'], density: 0.34, flowers: ['#ffffff', '#f8d040', '#ff8ab0'], accent: '#e0403a' },
  forest: { g: ['#2f8a46', '#236c39', '#46a85a'], path: ['#caa46c', '#9a7448'], deco: ['tree', 'pine', 'pine', 'mushroom', 'tree', 'pine'], density: 0.62, flowers: ['#f8d040'], accent: '#3fd870' },
  cave: { g: ['#7a6a5a', '#5c4e42', '#958670'], path: ['#bcae90', '#8a7a62'], deco: ['rock', 'rock', 'crystal', 'crystal2', 'rock'], density: 0.36, accent: '#5fd8ff' },
  citadel: { g: ['#8a8ab0', '#6c6c92', '#a8aacc'], path: ['#dcd4bc', '#a89c80'], deco: ['pillar', 'bush', 'banner', 'pillar'], density: 0.26, accent: '#b9a3ff' },
  swamp: { g: ['#5a7a3a', '#46602e', '#749448'], path: ['#a28c5c', '#786640'], deco: ['deadtree', 'reeds', 'reeds', 'puddle', 'deadtree'], density: 0.44, flowers: ['#d8f0a0'], accent: '#9ae36a' },
  harbor: { g: ['#e8d098', '#ccb074', '#f6e4b8'], path: ['#a87848', '#7a5430'], deco: ['crate', 'crate', 'barrel', 'palm', 'crate2'], density: 0.3, accent: '#ffa53a' },
  snow: { g: ['#e6ecf8', '#c4d0e8', '#ffffff'], path: ['#aab6d2', '#8090b8'], deco: ['snowpine', 'snowpine', 'snowman', 'rock', 'snowpine'], density: 0.36, accent: '#5fd8ff' },
  volcano: { g: ['#5a3a3a', '#402828', '#764842'], path: ['#2c1e22', '#160e12'], deco: ['lavarock', 'lavarock', 'deadtree', 'lavarock'], density: 0.32, accent: '#ff7a2a' },
  // --- cartouche C : biomes sous-marins ---
  lagoon: { g: ['#e6dcae', '#cbbd8a', '#f6eecc'], path: ['#9ad8e0', '#62a8b8'], deco: ['shell', 'starfish', 'seaweed', 'rock', 'seaweed', 'coral'], density: 0.3, flowers: ['#ffffff', '#ff9a8a'], accent: '#ff7a5a' },
  reef: { g: ['#dcbc94', '#bc9c74', '#f0d8b4'], path: ['#8ad0dc', '#5a9cb0'], deco: ['coral', 'coral2', 'fan', 'anemone', 'coral', 'starfish'], density: 0.42, flowers: ['#ff8ab0'], accent: '#ff5d8a' },
  wreck: { g: ['#8a8a78', '#6c6c5c', '#a4a48e'], path: ['#c6b690', '#988a68'], deco: ['plank', 'barrel', 'anchor', 'chest', 'rock', 'plank'], density: 0.3, accent: '#f8d040' },
  kelp: { g: ['#3c6c5a', '#2c5446', '#4c8270'], path: ['#8cbaa2', '#5c8a74'], deco: ['kelp', 'kelp', 'kelp2', 'rock', 'kelp', 'seaweed'], density: 0.56, accent: '#7ee8a0' },
  heap: { g: ['#4a3a5c', '#362a46', '#5e4a72'], path: ['#8c7caa', '#5c4c7a'], deco: ['glowshroom', 'crystal2', 'rock', 'glowshroom', 'crystal'], density: 0.36, accent: '#c88aff' },
  sunken: { g: ['#5a708a', '#465870', '#6e86a2'], path: ['#c8d0da', '#98a4b6'], deco: ['column', 'amphora', 'column', 'kelp2', 'rock'], density: 0.3, accent: '#5fd8ff' },
  vents: { g: ['#3a3436', '#2a2426', '#4e4446'], path: ['#22201e', '#0e0c0c'], deco: ['vent', 'vent', 'lavarock', 'tubeworm'], density: 0.32, accent: '#ff7a2a' },
  trench: { g: ['#141c3a', '#0c122a', '#1e2a4c'], path: ['#2c3c6c', '#1c264a'], deco: ['glowshroom', 'rock', 'crystal', 'glowshroom'], density: 0.3, flowers: ['#3afff0', '#c88aff'], accent: '#3afff0' },
};

const OUT = '#140c1c';
const decoCache = new Map<string, HTMLCanvasElement>();

/** Objet de décor 16x16 (arbre, rocher, caisse…). */
export function decoCanvas(type: string, v = 0): HTMLCanvasElement {
  const key = `${type}:${v}`;
  const hit = decoCache.get(key);
  if (hit) return hit;
  const g = new Grid(16, 16);
  const R = rng(hashStr(type) + v * 977);
  let pal: string[] = ['', OUT];
  const leaf = (c: string) => [c, tint(c, -0.35), tint(c, 0.35)];
  switch (type) {
    case 'tree': {
      pal = ['', OUT, ...leaf(v % 2 ? '#3fae4a' : '#4ab84a'), '#8a5a3a', '#5a3a24'];
      g.rect(7, 10, 2, 5, 5);
      g.circle(8, 6.5, 5.5, 2);
      g.circle(4.6, 8.6, 3.4, 2);
      g.circle(11.4, 8.6, 3.4, 2);
      g.outline(1);
      g.shade(2, 3, 4);
      g.shade(5, 6, 0, 1);
      break;
    }
    case 'pine':
    case 'snowpine': {
      pal = ['', OUT, ...leaf('#2a8a50'), '#7a4a2a', '#5a3a24', '#ffffff'];
      g.poly([[8, 0], [3, 7.5], [13, 7.5]], 2);
      g.poly([[8, 3.5], [1.5, 12.5], [14.5, 12.5]], 2);
      g.rect(7, 12, 2, 3, 5);
      g.outline(1);
      g.shade(2, 3, 4);
      if (type === 'snowpine') {
        for (let x = 0; x < 16; x++) {
          let prev = 0;
          for (let y = 0; y < 13; y++) {
            const c = g.get(x, y);
            if ((c === 2 || c === 4 || c === 3) && (prev === 1 || prev === 0)) g.set(x, y, 7);
            prev = c;
          }
        }
        g.set(5, 10, 7); g.set(10, 6, 7); g.set(11, 11, 7);
      }
      break;
    }
    case 'bush': {
      pal = ['', OUT, ...leaf('#3fa84a'), '#e0403a'];
      g.ellipse(8, 11.5, 6, 3.8, 2);
      g.ellipse(6, 10, 3.5, 3, 2);
      g.outline(1);
      g.shade(2, 3, 4);
      g.set(5, 11, 5); g.set(9, 10, 5); g.set(11, 12, 5);
      break;
    }
    case 'rock': {
      pal = ['', OUT, '#9a9ab0', '#6a6a84', '#c8c8dc'];
      g.ellipse(8, 11.5, 5.6, 3.8, 2);
      g.ellipse(6.2, 10, 3.2, 2.8, 2);
      g.outline(1);
      g.shade(2, 3, 4);
      break;
    }
    case 'crystal':
    case 'crystal2': {
      const c = type === 'crystal' ? '#5fd8ff' : '#b98aff';
      pal = ['', OUT, c, tint(c, -0.4), tint(c, 0.6)];
      g.poly([[7, 1], [4, 8], [7, 15], [10, 8]], 2);
      g.poly([[12, 6], [10, 10.5], [12, 15], [14, 10.5]], 2);
      g.outline(1);
      g.shade(2, 3, 4);
      g.line(7, 3, 6, 8, 4);
      break;
    }
    case 'mushroom': {
      pal = ['', OUT, '#e0403a', '#9a2430', '#ff8a7a', '#f8f0d8', '#c8b898', '#ffffff'];
      g.ellipse(8, 9.5, 6.5, 5, 2);
      for (let y = 10; y < 16; y++) for (let x = 0; x < 16; x++) g.set(x, y, 0);
      g.rect(6, 9, 4, 6, 5);
      g.outline(1);
      g.shade(2, 3, 4);
      g.shade(5, 6, 0, 1);
      g.set(5, 6, 7); g.set(9, 5, 7); g.set(11, 7, 7); g.set(7, 8, 7);
      break;
    }
    case 'deadtree': {
      pal = ['', OUT, '#6a5a4a', '#4a3a2e', '#8a7a62'];
      g.rect(7, 6, 2, 9, 2);
      g.line(8, 9, 3, 4, 2); g.line(8, 7, 13, 2, 2); g.line(4, 5, 4, 1, 2); g.line(11, 4, 13, 6, 2);
      g.rect(6, 14, 4, 1, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      break;
    }
    case 'reeds': {
      pal = ['', OUT, '#6a9a3a', '#4a6a2a', '#8aba5a', '#8a5a2a'];
      for (let i = 0; i < 4; i++) {
        const x = 3 + i * 3 + Math.floor(R() * 2);
        const top = 4 + Math.floor(R() * 5);
        g.line(x, 15, x + (R() > 0.5 ? 1 : 0), top, 2);
        if (i % 2 === 0) g.rect(x, top - 2, 1, 3, 5);
      }
      g.outline(1);
      break;
    }
    case 'puddle': {
      pal = ['', OUT, '#3a6a8a', '#24485e', '#6aa0c0', '#9ae36a'];
      g.ellipse(8, 11, 6.5, 3.2, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(5, 10, 8, 10, 4);
      g.ellipse(11, 12, 1.6, 1, 5);
      break;
    }
    case 'crate':
    case 'crate2': {
      const c = type === 'crate' ? '#c88a4a' : '#4a8ad8';
      pal = ['', OUT, c, tint(c, -0.4), tint(c, 0.35), tint(c, -0.6)];
      g.rect(2, 4, 12, 11, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      if (type === 'crate') {
        g.line(3, 5, 12, 13, 5); g.line(12, 5, 3, 13, 5);
      } else {
        for (let x = 4; x < 13; x += 3) g.line(x, 5, x, 13, 5);
      }
      break;
    }
    case 'barrel': {
      pal = ['', OUT, '#b07040', '#7a4a28', '#d89a60', '#6a6a84'];
      g.rect(4, 4, 8, 11, 2);
      g.rect(3, 6, 10, 7, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(3, 7, 12, 7, 5); g.line(3, 12, 12, 12, 5);
      break;
    }
    case 'palm': {
      pal = ['', OUT, ...leaf('#3aa85a'), '#a87848', '#7a5430'];
      for (let y = 6; y < 15; y++) g.rect(7 + Math.round(Math.sin(y * 0.35) * 1.5), y, 2, 1, 5);
      g.poly([[8, 5], [1, 8], [3.5, 4]], 2);
      g.poly([[8, 5], [15, 8], [12.5, 4]], 2);
      g.poly([[8, 5], [3, 1], [7.5, 2.5]], 2);
      g.poly([[8, 5], [13, 1], [9, 2.5]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.shade(5, 6, 0, 1);
      break;
    }
    case 'snowman': {
      pal = ['', OUT, '#ffffff', '#c4d0e8', '#ffffff', '#f8902c', '#2a2a3a', '#e0403a'];
      g.circle(8, 11.5, 4, 2);
      g.circle(8, 6, 3, 2);
      g.rect(6, 1, 5, 2, 6);
      g.rect(5, 3, 7, 1, 6);
      g.outline(1);
      g.shade(2, 3, 0, 1);
      g.set(7, 5, 6); g.set(9, 5, 6); g.set(10, 6, 5);
      g.rect(5, 8, 7, 1, 7);
      break;
    }
    case 'pillar': {
      pal = ['', OUT, '#dcdcec', '#9a9ab8', '#ffffff'];
      g.rect(4, 2, 8, 2, 2);
      g.rect(5, 4, 6, 9, 2);
      g.rect(4, 13, 8, 2, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(7, 5, 7, 12, 3);
      g.line(9, 5, 9, 12, 3);
      break;
    }
    case 'banner': {
      pal = ['', OUT, '#b9a3ff', '#6a4ab8', '#eadcff', '#c8c8dc', '#f8d040'];
      g.rect(5, 1, 1, 14, 5);
      g.poly([[6, 2], [13, 4], [6, 8]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.set(5, 0, 6);
      break;
    }
    case 'lavarock': {
      pal = ['', OUT, '#4a3438', '#2e1e22', '#6a4a4e', '#ff7a2a', '#ffd040'];
      g.ellipse(8, 11.5, 6, 3.8, 2);
      g.ellipse(6.5, 9.5, 3.4, 3, 2);
      g.outline(1);
      g.shade(2, 3, 4);
      g.line(5, 11, 8, 13, 5); g.line(8, 13, 10, 12, 5); g.set(9, 12, 6);
      break;
    }
    // ---------- cartouche C : fonds marins ----------
    case 'shell': {
      pal = ['', OUT, '#f8c8b0', '#d08870', '#fff0e8'];
      g.ellipse(8, 11.5, 5.5, 4.5, 2);
      for (let y = 12; y < 16; y++) for (let x = 0; x < 16; x++) g.set(x, y, 0);
      g.rect(6, 12, 4, 2, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      for (const x of [5, 8, 11]) g.line(8, 12, x, 8, 3);
      break;
    }
    case 'starfish': {
      pal = ['', OUT, '#ff8a3a', '#c8501a', '#ffc080'];
      const pts: [number, number][] = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 ? 2.3 : 6;
        pts.push([8 + Math.cos(a) * r, 9.5 + Math.sin(a) * r]);
      }
      g.poly(pts, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.set(8, 9, 4); g.set(8, 6, 4); g.set(5, 9, 4); g.set(11, 9, 4);
      break;
    }
    case 'seaweed': {
      pal = ['', OUT, '#4ab870', '#2a7a48', '#8ae0a0'];
      for (let i = 0; i < 3; i++) {
        const bx = 4 + i * 4;
        for (let y = 5 + (i % 2) * 2; y < 16; y++) g.rect(bx + Math.round(Math.sin(y * 0.55 + i) * 1.3), y, 2, 1, 2);
      }
      g.outline(1);
      g.shade(2, 3, 4, 1);
      break;
    }
    case 'coral':
    case 'coral2': {
      const col = type === 'coral' ? '#ff6a8a' : '#ffa04a';
      pal = ['', OUT, col, tint(col, -0.4), tint(col, 0.45)];
      const br: [number, number, number, number][] = [[8, 15, 8, 8], [8, 10, 4, 5], [8, 9, 12, 4], [5, 7, 3, 3], [11, 6, 13, 2], [8, 8, 8, 3]];
      for (const [a, b, c2, d] of br) {
        g.line(a, b, c2, d, 2);
        g.line(a + 1, b, c2 + 1, d, 2);
      }
      for (const [x, y] of [[4, 5], [12, 4], [3, 3], [13, 2], [8, 3]]) g.circle(x + 0.5, y + 0.5, 1.3, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      break;
    }
    case 'fan': {
      pal = ['', OUT, '#b86ae0', '#7a3aa8', '#e0b0ff'];
      g.ellipse(8, 10, 7, 7, 2);
      for (let y = 10; y < 16; y++) for (let x = 0; x < 16; x++) g.set(x, y, 0);
      g.rect(7, 10, 2, 5, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      for (let y = 4; y < 10; y += 2) for (let x = 3 + (y % 4); x < 14; x += 3) if (g.get(x, y) === 2) g.set(x, y, 3);
      break;
    }
    case 'anemone': {
      pal = ['', OUT, '#ff7ab8', '#b8407a', '#ffd0e8', '#ffffff'];
      g.ellipse(8, 13, 5, 2.5, 3);
      for (let i = 0; i < 7; i++) {
        const x = 3 + i * 1.7;
        const top = 5 + Math.abs(3 - i) * 0.9;
        g.line(8, 12, x, top, 2);
        g.set(x, top, 5);
      }
      g.outline(1);
      break;
    }
    case 'plank': {
      pal = ['', OUT, '#9a6a40', '#6a4424', '#c08a58'];
      g.poly([[2, 11], [12, 4], [14, 7], [4, 14]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(5, 10, 11, 6, 3);
      g.set(5, 11, 1); g.set(12, 6, 1);
      break;
    }
    case 'anchor': {
      pal = ['', OUT, '#8a96a8', '#5a6478', '#c8d0dc'];
      g.ring(8, 3, 1.6, 2);
      g.rect(7, 4, 2, 9, 2);
      g.rect(4, 6, 8, 1, 2);
      g.poly([[2, 10], [4, 13], [8, 14], [12, 13], [14, 10], [12, 11], [8, 12.5], [4, 11]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      break;
    }
    case 'chest': {
      pal = ['', OUT, '#a8703a', '#6a4220', '#d0985a', '#f8d040'];
      g.rect(3, 8, 10, 6, 2);
      g.ellipse(8, 8, 5.2, 3, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(3, 9, 12, 9, 3);
      g.rect(7, 9, 2, 2, 5);
      break;
    }
    case 'kelp':
    case 'kelp2': {
      pal = ['', OUT, '#5a9a3a', '#3a6a24', '#9ad070'];
      const strands = type === 'kelp' ? [7] : [4, 11];
      for (const bx of strands) {
        const top = type === 'kelp' ? 0 : 5;
        for (let y = top; y < 16; y++) {
          const x = bx + Math.round(Math.sin(y * 0.4) * 1.5);
          g.rect(x, y, 2, 1, 2);
          if (y % 4 === 2) g.ellipse(x + (y % 8 === 2 ? 3 : -1.5), y + 0.5, 1.8, 1, 2);
        }
      }
      g.outline(1);
      g.shade(2, 3, 4, 1);
      break;
    }
    case 'glowshroom': {
      const col = v % 2 ? '#5fe8ff' : '#c88aff';
      pal = ['', OUT, col, tint(col, -0.45), tint(col, 0.6), '#d8d0e8', '#9890b0'];
      g.ellipse(8, 9, 5.5, 4.2, 2);
      for (let y = 10; y < 16; y++) for (let x = 0; x < 16; x++) g.set(x, y, 0);
      g.rect(7, 9, 2, 6, 5);
      g.ellipse(13, 12, 2.2, 1.8, 2);
      for (let y = 13; y < 16; y++) for (let x = 10; x < 16; x++) if (g.get(x, y) === 2) g.set(x, y, 0);
      g.rect(13, 12, 1, 3, 5);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.shade(5, 6, 0, 1);
      g.set(6, 7, 4); g.set(10, 6, 4);
      break;
    }
    case 'column': {
      pal = ['', OUT, '#c8d0dc', '#8a96a8', '#eef2f8'];
      g.rect(5, 4, 6, 10, 2);
      g.rect(4, 13, 8, 2, 2);
      g.poly([[5, 4], [7, 2], [8, 4], [10, 1], [11, 4]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(7, 5, 7, 12, 3); g.line(9, 5, 9, 12, 3);
      break;
    }
    case 'amphora': {
      pal = ['', OUT, '#c8683a', '#8a4020', '#f09a60'];
      g.ellipse(8, 10.5, 4.5, 4.5, 2);
      g.rect(7, 3, 2, 4, 2);
      g.rect(6, 2, 4, 1, 2);
      g.ring(5, 6, 1.4, 2); g.ring(11, 6, 1.4, 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.line(5, 10, 11, 10, 3);
      break;
    }
    case 'vent': {
      pal = ['', OUT, '#4a4040', '#2a2424', '#6a5a58', '#ff7a2a', '#ffd040', '#7a7070'];
      g.poly([[4, 15], [6, 4], [10, 4], [12, 15]], 2);
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.rect(7, 4, 2, 1, 5); g.set(7, 5, 6);
      g.ellipse(8, 2, 2.5, 1.5, 7); g.set(10, 0, 7); g.set(6, 1, 7);
      break;
    }
    case 'tubeworm': {
      pal = ['', OUT, '#f0ece8', '#b8b0a8', '#ffffff', '#e8403a', '#ff8a70'];
      for (const [x, top] of [[4, 6], [7, 3], [10, 5], [12, 8]]) {
        g.rect(x, top + 2, 2, 15 - top - 2, 2);
        g.ellipse(x + 1, top + 1, 1.8, 1.6, 5);
      }
      g.outline(1);
      g.shade(2, 3, 4, 1);
      g.shade(5, 5, 6, 1);
      break;
    }
  }
  const cv = g.toCanvas(pal);
  decoCache.set(key, cv);
  return cv;
}

/** Château de boss (18x22) aux couleurs de la zone. */
export function castleCanvas(color: string, final = false, style: 'castle' | 'sunken' = 'castle'): HTMLCanvasElement {
  const key = `castle:${color}:${final}:${style}`;
  const sunk = style === 'sunken';
  const hit = decoCache.get(key);
  if (hit) return hit;
  const g = new Grid(18, 22);
  const stone = final ? (sunk ? '#28304a' : '#4a3a52') : sunk ? '#5a8a98' : '#b8b8d0';
  const pal = ['', OUT, stone, tint(stone, -0.4), tint(stone, 0.4), color, tint(color, -0.4), '#1c1424', '#f8d040', tint(color, 0.4), '#4ab870'];
  g.rect(1, 8, 5, 13, 2);
  g.rect(12, 8, 5, 13, 2);
  g.rect(5, 10, 8, 11, 2);
  for (const x of [5, 7, 9, 11]) g.rect(x, 9, 1, 1, 2);
  g.poly([[0.5, 8.5], [3.5, 1.5], [6.5, 8.5]], 5);
  if (sunk) g.poly([[11.5, 8.5], [12.5, 5.5], [14, 7.5], [15.5, 4.5], [17.5, 8.5]], 2);
  else g.poly([[11.5, 8.5], [14.5, 1.5], [17.5, 8.5]], 5);
  g.outline(1);
  g.shade(2, 3, 4, 1);
  g.shade(5, 6, 9, 1);
  g.rect(7, 15, 4, 6, 7);
  g.rect(8, 14, 2, 1, 7);
  g.set(3, 12, 7); g.set(3, 13, 7); g.set(14, 12, 7); g.set(14, 13, 7);
  g.set(3, 0, 8); g.set(14, 0, 8);
  if (final) {
    g.set(8, 17, 5); g.set(9, 17, 5); g.set(3, 12, 5); g.set(14, 12, 5);
  }
  if (sunk) {
    // algues accrochées aux murs
    for (const [x, top] of [[2, 15], [5, 17], [12, 16], [16, 14]]) for (let y = top; y < 21; y++) g.set(x + ((y >> 1) % 2), y, 10);
  }
  const cv = g.toCanvas(pal);
  decoCache.set(key, cv);
  return cv;
}

/** Boutique de RAMette (18x18). */
export function shopCanvas(): HTMLCanvasElement {
  const key = 'shop';
  const hit = decoCache.get(key);
  if (hit) return hit;
  const g = new Grid(18, 18);
  const pal = ['', OUT, '#f4e4c0', '#c8b088', '#ffffff', '#e0403a', '#9a2430', '#7a4a2a', '#8ad8ff', '#f8d040', '#ff8a7a'];
  g.rect(13, 1, 2, 5, 6);
  g.rect(3, 8, 12, 9, 2);
  g.poly([[0.5, 9], [9, 1], [17.5, 9]], 5);
  g.outline(1);
  g.shade(2, 3, 4, 1);
  g.shade(5, 6, 10, 1);
  g.rect(7, 12, 4, 5, 7);
  g.rect(4, 11, 2, 2, 8);
  g.rect(12, 11, 2, 2, 8);
  g.rect(8, 9, 2, 2, 9);
  const cv = g.toCanvas(pal);
  decoCache.set(key, cv);
  return cv;
}

/** Boutique de Bernard : une grande coquille avec une porte (18x18). */
export function shellShopCanvas(): HTMLCanvasElement {
  const key = 'shellshop';
  const hit = decoCache.get(key);
  if (hit) return hit;
  const g = new Grid(18, 18);
  const pal = ['', OUT, '#f6dcb4', '#c8a070', '#fff4e0', '#8a5a3a', '#2a1c30', '#f8d040'];
  g.ellipse(9, 10, 8, 7.2, 2);
  g.poly([[12, 1.5], [17, 4.5], [14.5, 7.5]], 2);
  g.outline(1);
  g.shade(2, 3, 4, 1);
  g.ring(9.5, 9, 4.5, 5);
  g.ring(10, 8.5, 2, 5);
  g.rect(5, 12, 4, 5, 6);
  g.rect(6, 11, 2, 1, 6);
  g.circle(13, 13.5, 1.6, 7);
  const cv = g.toCanvas(pal);
  decoCache.set(key, cv);
  return cv;
}

// ---------- Bruit pour un sol organique ----------
function hash2(x: number, y: number, s: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function noise2(x: number, y: number, s = 1): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s);
  const b = hash2(xi + 1, yi, s);
  const c = hash2(xi, yi + 1, s);
  const d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export { hash2 };
