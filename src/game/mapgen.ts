// Disposition de la carte du monde : nœuds, zones, chemins (le dessin est dans vectormap.ts).
import type { LanguagePack, Level } from '../content/types';

export const MAP_W = 40;
export const MAP_H = 24;

export interface MapNode {
  i: number;
  x: number;
  y: number;
  kind: 'level' | 'shop';
  zone: number;
  level?: Level;
  boss?: boolean;
  final?: boolean;
}

// Serpent de 8 zones : 4 en haut (gauche -> droite), 4 en bas (droite -> gauche).
// L = niveau, S = boutique. Deux nœuds consécutifs sont toujours alignés.
const LAYOUT: [number, number, 'L' | 'S'][] = [
  [2, 9, 'L'], [2, 5, 'L'], [5, 5, 'L'], [5, 9, 'S'], [8, 9, 'L'], [8, 3, 'L'],
  [12, 3, 'L'], [12, 8, 'L'], [15, 8, 'L'], [15, 4, 'L'], [18, 4, 'L'],
  [22, 4, 'L'], [22, 9, 'L'], [25, 9, 'L'], [25, 4, 'S'], [28, 4, 'L'], [28, 8, 'L'],
  [32, 8, 'L'], [32, 3, 'L'], [36, 3, 'L'], [36, 6, 'L'], [36, 9, 'L'],
  [36, 14, 'L'], [36, 19, 'L'], [33, 19, 'S'], [33, 15, 'L'], [30, 15, 'L'], [30, 20, 'L'],
  [27, 20, 'L'], [27, 15, 'L'], [24, 15, 'L'], [24, 20, 'L'], [21, 20, 'L'],
  [17, 20, 'L'], [17, 15, 'L'], [14, 15, 'S'], [14, 20, 'L'], [11, 20, 'L'], [11, 15, 'L'],
  [7, 15, 'L'], [7, 20, 'L'], [4, 20, 'L'], [4, 17, 'L'], [4, 14, 'L'],
];
const ZONE_SIZES = [6, 5, 6, 5, 6, 5, 6, 5];

export function buildNodes(pack: LanguagePack): MapNode[] {
  const nodes: MapNode[] = [];
  let k = 0;
  pack.zones.forEach((zone, zi) => {
    let li = 0;
    for (let n = 0; n < (ZONE_SIZES[zi] ?? 0); n++, k++) {
      const [x, y, t] = LAYOUT[k];
      if (t === 'S') {
        nodes.push({ i: k, x, y, kind: 'shop', zone: zi });
      } else {
        const level = zone.levels[li++];
        if (!level) continue;
        nodes.push({ i: k, x, y, kind: 'level', zone: zi, level, boss: !!level.boss, final: zi === pack.zones.length - 1 && !!level.boss });
      }
    }
  });
  return nodes.map((n, i) => ({ ...n, i }));
}

/** Zone (0..7) d'une case de la carte. */
export function zoneAt(tx: number, ty: number): number {
  const col = Math.max(0, Math.min(3, Math.floor(tx / 10)));
  return ty < 12 ? col : 4 + (3 - col);
}

/** Cases traversées par le chemin entre deux nœuds alignés. */
export function segmentTiles(a: MapNode, b: MapNode): [number, number][] {
  const out: [number, number][] = [];
  const dx = Math.sign(b.x - a.x);
  const dy = Math.sign(b.y - a.y);
  let x = a.x;
  let y = a.y;
  out.push([x, y]);
  while (x !== b.x || y !== b.y) {
    x += dx;
    y += dy;
    out.push([x, y]);
  }
  return out;
}
