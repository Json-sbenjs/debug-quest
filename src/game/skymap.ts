// Carte du monde de la cartouche JavaScript, façon Cloudwright : une île volante par zone (dessins js/ile1…8),
// une mer de nuages dessous, des câbles et une nacelle d'une île à l'autre. Une île pas encore atteinte n'est pas dessinée.
import { TILE, hash2, noise2 } from '../art/tiles';
import { drawArt } from '../art/px';
import type { MapNode } from './mapgen';

type Ctx = CanvasRenderingContext2D;
/** Hauteur du câble au-dessus des escales, en unités de carte. */
const HAUT = 15;
const BOIS = ['#4c3028', '#a87040', '#d8a864'];
const TERRE = ['#b08048', '#c89c60', '#e0bc80'];

/** Coin haut gauche du dessin d'une île (toile de 320 × 180 unités, centrée sur sa colonne). */
const coin = (z: number): [number, number] => [(z < 4 ? z : 7 - z) * 160 - 80, z < 4 ? 20 : 200];
const pos = (n: MapNode): [number, number] => [n.x * TILE + 8, n.y * TILE + 8];

/** Détails animés posés sur les îles : zone, dessin, pieds (unités de carte). */
const VIE: { z: number; k: string; x: number; y: number }[] = [
  { z: 0, k: 'js/m-cascade', x: 111, y: 205 },
  { z: 1, k: 'js/m-moulin', x: 223, y: 95 },
  { z: 1, k: 'js/m-moulin', x: 279, y: 109 },
  { z: 4, k: 'js/m-phare', x: 512, y: 292 },
  { z: 5, k: 'js/m-roue', x: 416, y: 304 },
  { z: 5, k: 'js/m-roue', x: 368, y: 270 },
  { z: 6, k: 'js/m-orage', x: 257, y: 338 },
  { z: 7, k: 'js/m-horloge', x: 96, y: 314 },
];
/** Ruisseaux que le chemin franchit sur un pont : [x, demi-largeur], le long de l'axe des x. */
const PONTS: Record<number, [number, number][]> = { 0: [[112, 6]], 2: [[384, 7]] };

export function skyMap(c: Ctx, o: { px: number; nodes: MapNode[]; known: boolean[]; reachable: (i: number) => boolean }): void {
  const { px, nodes, known, reachable } = o;
  const box = (x: number, y: number, w: number, h: number, q: string): void => {
    c.fillStyle = q;
    c.fillRect(Math.round(x * px) / px, Math.round(y * px) / px, w, h);
  };
  c.save();
  c.scale(px, px);
  drawArt(c, 'js/m-mer', 0, 0, { anchor: 'corner' });
  known.forEach((k, z) => {
    if (k) drawArt(c, `js/ile${z + 1}`, ...coin(z), { anchor: 'corner' });
  });
  // sentiers : de la terre battue s'ils sont ouverts, quelques pierres sinon
  for (let i = 1; i < nodes.length; i++) {
    const [a, b] = [nodes[i - 1], nodes[i]];
    if (a.zone !== b.zone || !known[a.zone]) continue;
    const vert = a.x === b.x;
    const [ax, ay] = pos(a);
    const [bx, by] = pos(b);
    const L = Math.abs(bx - ax) + Math.abs(by - ay);
    const [sx, sy] = [Math.sign(bx - ax), Math.sign(by - ay)];
    /** Tranche du sentier à la distance s, de `u` à `v` en travers. */
    const tranche = (s: number, u: number, v: number, q: string, e = 0.5): void => {
      if (vert) box(ax + u, ay + sy * s, v - u, e, q);
      else box(ax + sx * s, ay + u, e, v - u, q);
    };
    if (!reachable(b.i)) {
      for (let s = 11; s < L - 7; s += 7) {
        const t = (Math.floor(s / 7) % 2 ? 1 : -1) * 1.5;
        const [x, y] = [ax + sx * s + (vert ? t : 0), ay + sy * s + (vert ? 0 : t)];
        box(x - 2, y - 1, 4, 3, '#4c4468');
        box(x - 1.5, y - 1, 3, 1.5, '#b0acb4');
      }
      continue;
    }
    for (let s = 0; s < L; s += 0.5) {
      const g = Math.floor(s);
      const pont = !vert && (PONTS[a.zone] ?? []).some(([x, w]) => Math.abs(ax + sx * s - x) < w);
      if (pont) {
        tranche(s, -4.5, 4.5, g % 3 === 0 ? BOIS[1] : BOIS[2]);
        tranche(s, -5, -4, BOIS[0]);
        tranche(s, 4, 5, BOIS[0]);
        continue;
      }
      const j = Math.round((noise2(g / 5, a.i, 61) - 0.5) * 5) / 2;
      const k = Math.round((noise2(g / 5, a.i, 62) - 0.5) * 5) / 2;
      tranche(s, -4 + j, 4 + k, TERRE[1]);
      tranche(s, 3.5 + k, 4 + k, TERRE[0]);
      tranche(s, -4 + j, -3.5 + j, TERRE[0]);
      const m = hash2(Math.floor(s / 3), a.i, 63);
      if (m > 0.6) tranche(s, -3 + m * 4, -2.5 + m * 4, TERRE[2]);
      if (m < 0.2) tranche(s, m * 12, m * 12 + 0.5, TERRE[0]);
    }
  }
  // câbles : un pylône au bord de chaque île
  for (const [a, b] of cables(nodes)) {
    if (!known[a.zone] || !known[b.zone]) continue;
    const [ax, ay] = pos(a);
    const [bx, by] = pos(b);
    if (a.x === b.x) {
      // d'un étage à l'autre, on voit le câble d'en haut
      for (const u of [-3, 2]) box(ax + u, ay + 6, 1, by - ay - 10, '#3c2c34');
      for (let y = ay + 10; y < by - 6; y += 6) box(ax - 3, y, 6, 1, '#a87c50');
      continue;
    }
    const s = Math.sign(bx - ax);
    const [x0, x1] = [ax + s * 12, bx - s * 12];
    for (const x of [x0, x1]) drawArt(c, 'js/m-pylone', x, ay + 2);
    for (let x = Math.min(x0, x1); x < Math.max(x0, x1); x += 0.5) {
      const u = (x - Math.min(x0, x1)) / Math.abs(x1 - x0);
      box(x, ay - HAUT + 2 + 4 * u * (1 - u) * 5, 0.5, 1, '#3c2c34');
    }
  }
  c.restore();
}

/** Passages d'une île à la suivante. */
function cables(nodes: MapNode[]): [MapNode, MapNode][] {
  return nodes.slice(1).map((n, i): [MapNode, MapNode] => [nodes[i], n]).filter(([a, b]) => a.zone !== b.zone);
}

/** Ce qui bouge sur la carte, sous les escales : cascades, moulins, dirigeable. */
export function skyLife(c: Ctx, t: number, cx: number, cy: number, vues: Set<number>): void {
  for (const v of VIE) if (vues.has(v.z)) drawArt(c, v.k, v.x - cx, v.y - cy, { t });
  // le dirigeable patrouille entre les deux rangées d'îles
  const T = 760;
  const u = (t * 7) % (2 * T);
  const retour = u > T;
  drawArt(c, 'js/m-dirigeable', (retour ? 2 * T - u : u) - 60 - cx, 206 + Math.sin(t * 0.8) * 2 - cy, { t, flip: retour });
}

/** Vrai entre deux îles : le héros voyage alors en nacelle. */
export function enNacelle(nodes: MapNode[], x: number, y: number): boolean {
  return cables(nodes).some(([a, b]) => {
    const [ax, ay] = pos(a);
    const [bx, by] = pos(b);
    const m = 11;
    return ax === bx ? Math.abs(x - ax) < 1 && y > ay + m && y < by - m : Math.abs(y - ay) < 1 && x > Math.min(ax, bx) + m && x < Math.max(ax, bx) - m;
  });
}
