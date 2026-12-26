// Carte du monde de la cartouche Python, dans le style de ses décors (Arco) : un plateau de jungle en plein jour,
// des terrasses aux falaises en facettes, des ombres mauves, des touches horizontales.
// Une zone pas encore atteinte dort sous la brume du matin.
import { TILE, hash2, noise2 } from '../art/tiles';
import { MAP_W, MAP_H, type MapNode } from './mapgen';

type RGB = [number, number, number];
export interface JungleMap {
  px: number;
  nodes: MapNode[];
  known: boolean[];
  /** [ombre, sol, lumière] de chaque zone. */
  tones: RGB[][];
  /** Roche de chaque zone, du sombre au clair. */
  roc: RGB[][];
  alt: (x: number, y: number) => number;
  zoneOf: (x: number, y: number) => number;
}
/** Ce que le reste de la carte doit savoir du relief. */
export interface Relief {
  /** Vrai sur une falaise. */
  mur: (x: number, y: number) => boolean;
  /** Vrai là où rien ne doit pousser : falaises, abords des portes. */
  pris: (x: number, y: number) => boolean;
}

const W = MAP_W * TILE;
const H = MAP_H * TILE;
const rgb = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as RGB;
const MAUVE = rgb('#5c4478');
const BRUME = ['#a4d4d0', '#c4e4d4', '#e0f0dc', '#f8fae8'].map(rgb);
const CIMES = ['#1c5c5c', '#28746a', '#3c8c78', '#5ca88c'].map(rgb);
const EAU = ['#2c98b0', '#44b4c0', '#7cd4d0', '#f0fff4'].map(rgb);
const SABLE = ['#b87c48', '#dca860', '#f0cc84', '#fce8b4'].map(rgb);
const BOIS = ['#5c3834', '#a06c40', '#d8a464'].map(rgb);
/** Largeur d'un pan de falaise, hauteur, écart entre deux terrasses. */
const PAN = 32;
const MUR = 15;
const ECART = 52;

/** Haut de chaque falaise, pan par pan (NaN : la pente est douce, pas de falaise). Jamais sur une borne ni une porte. */
function terrasses(nodes: MapNode[]): number[][] {
  const out: number[][] = [];
  for (let c = 0; c * PAN < W; c++) {
    const near = nodes.filter((n) => Math.abs(n.x * TILE + 8 - (c + 0.5) * PAN) < PAN / 2 + 14);
    const col: number[] = [];
    for (let k = 0; k * ECART < H; k++) {
      let y = 24 + k * ECART + Math.floor(hash2(Math.floor((c + k) / 2), k, 51) * 5) * 4;
      const gene = (): MapNode | undefined => near.find((n) => {
        const ny = n.y * TILE + 8;
        return y < ny + 13 && y + MUR + 3 > ny - (n.boss || n.kind === 'shop' ? 38 : 12);
      });
      for (let g = gene(), i = 0; g && i < 4; g = gene(), i++) y = g.y * TILE + 8 + 15;
      const trop = col.some((v) => Math.abs(v - y) < MUR + 10);
      col.push(trop || hash2(c, k, 57) > 0.8 ? NaN : y);
    }
    out.push(col);
  }
  return out;
}

export function jungleMap(c: CanvasRenderingContext2D, o: JungleMap): Relief {
  const { px: S, nodes, known, tones, roc, alt, zoneOf } = o;
  const cache = known.includes(false);
  const PW = W * S;
  const PH = H * S;
  const img = c.createImageData(PW, PH);
  const pans = terrasses(nodes);
  const pan = (x: number): number[] => pans[Math.max(0, Math.min(pans.length - 1, Math.floor(x / PAN)))];
  /** Profondeur sous le haut de la falaise ; -1 ailleurs. Va un peu plus bas que le mur, pour son ombre. */
  const sous = (x: number, y: number): number => {
    for (const w of pan(x)) if (y >= w && y < w + MUR + 6) return y - w;
    return -1;
  };
  /** Roche en facettes verticales ; `fin` : la fin d'un pan, dans l'ombre mauve. */
  const roche = (z: number, x: number, v: number, fin: boolean): RGB => {
    const u = x + (noise2(x / 3, v / 1.2, 33) - 0.5) * 2.4;
    const i = Math.floor(u / 4.6);
    const h = hash2(i, Math.floor((v + hash2(i, 2, 35) * 9) / 9), 34);
    const q = roc[z][h > 0.72 ? 2 : h > 0.24 ? 1 : 0];
    return fin ? mix(q, MAUVE, 0.55) : q;
  };
  /** En contrebas : des houppiers ronds, le plus bas devant ; bleuis par la distance. */
  const cime = (x: number, y: number, p: number): RGB => {
    let q = CIMES[0];
    let bas = -1e9;
    for (let j = Math.floor(y / 7) - 1; j <= Math.floor(y / 7) + 2; j++) for (let i = Math.floor(x / 11) - 1; i <= Math.floor(x / 11) + 1; i++) {
      const cx = (i + 0.5 + (j % 2) * 0.5 + (hash2(i, j, 42) - 0.5) * 0.5) * 11;
      const cy = (j + 0.5 + (hash2(i, j, 43) - 0.5) * 0.5) * 7;
      const r = 6.5 + hash2(i, j, 44) * 3;
      const u = (x - cx) / r;
      const v = (y - cy) / (r * 0.72);
      if (cy < bas || u * u + v * v > 1) continue;
      bas = cy;
      const l = 0.42 - v * 0.5 - u * 0.28 + (p - 0.5) * 0.7;
      q = CIMES[Math.max(0, Math.min(3, Math.floor(l * 3.8)))];
    }
    return q;
  };
  const touches = (x: number, y: number): number => noise2(x / 13, y / 2.6, 11) * 0.62 + noise2(x / 4, y / 0.8, 12) * 0.38;

  for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
    const x = px / S;
    const y = py / S;
    const d = alt(x, y);
    const z = zoneOf(x, y);
    const p = touches(x, y);
    const dent = (noise2(x / 2, y / 6, 13) - 0.5) * 3;
    let q: RGB;
    if (!known[z]) {
      const b = noise2(x / 34, y / 7, 71) * 0.6 + noise2(x / 9, y / 1.6, 72) * 0.4;
      q = BRUME[b > 0.64 ? 3 : b > 0.48 ? 2 : b > 0.32 ? 1 : 0];
    } else if (d <= 0) {
      const up = alt(x, y - 13);
      const riviere = x > 30 && x < W - 30 ? y > 150 && y < 232 : Math.abs(y - 192) < 16 + noise2(x / 9, 5, 45) * 12;
      if (up > 0 && !riviere) q = roche(z, x, y, false);
      else if (riviere) {
        const berge = alt(x, y - 5) > 0;
        const wob = noise2(x / 15, y / 2.4, 6) * 0.65 + noise2(x / 5, y / 0.9, 8) * 0.35;
        q = berge ? mix(roc[z][0], MAUVE, 0.35) : EAU[d > -2.5 && wob > 0.4 ? 3 : wob > 0.68 ? 2 : wob > 0.4 ? 1 : 0];
      } else {
        q = cime(x, y, p);
        if (up > 0) q = CIMES[0];
      }
    } else {
      const t = tones[z];
      const v = sous(x, y);
      const mur = v >= 0 && v < MUR;
      // fin de pan : la falaise s'arrête ou change de hauteur dans les trois unités suivantes
      const fin = mur && !(sous(x + 3 + dent * 0.5, y) >= 0 && sous(x + 3 + dent * 0.5, y) < MUR);
      if (mur && v > 2.4 + dent) q = roche(z, x, v, fin);
      else if (mur) q = v < 1 ? t[2] : t[1];
      else if (v >= MUR && v < MUR + 4 + dent) q = mix(t[0], MAUVE, 0.45);
      else q = alt(x, y - 1.2) <= 0 ? t[2] : p > 0.63 ? t[2] : p < 0.36 ? t[0] : t[1];
      if (d < 1.2 && alt(x, y + 2) <= 0) q = t[2];
    }
    // la brume déborde en lambeaux sur les zones voisines
    if (cache && known[z]) {
      const f = noise2(x / 11, y / 1.8, 73);
      const r = f * 13;
      if (f > 0.34 && (!known[zoneOf(x + r, y)] || !known[zoneOf(x - r, y)] || !known[zoneOf(x, y + r * 0.6)] || !known[zoneOf(x, y - r * 0.6)])) q = BRUME[f > 0.6 ? 3 : 2];
    }
    const i = (py * PW + px) * 4;
    img.data[i] = q[0];
    img.data[i + 1] = q[1];
    img.data[i + 2] = q[2];
    img.data[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  const portes = nodes.filter((n) => n.boss || n.kind === 'shop').map((n) => [n.x * TILE + 8, n.y * TILE + 8]);
  const mur = (x: number, y: number): boolean => {
    const v = sous(x, y);
    return v >= 0 && v < MUR;
  };
  return {
    mur,
    pris: (x, y) => portes.some(([a, b]) => Math.abs(x - a) < 42 && y > b - 36 && y < b + 24) || [-7, 0, 7].some((a) => [0, -5].some((b) => mur(x + a, y + b))),
  };
}

/** Chemin de terre ocre ; des marches de bois sur une falaise, un pont de planches sur l'eau, des pas tant qu'il est fermé. */
export function junglePath(c: CanvasRenderingContext2D, o: JungleMap, r: Relief, a: MapNode, b: MapNode, open: boolean): void {
  const { px: S, known, zoneOf, alt } = o;
  const vert = a.x === b.x;
  const L = (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) * TILE;
  const [sx, sy] = [Math.sign(b.x - a.x), Math.sign(b.y - a.y)];
  const [ax, ay] = [a.x * TILE + 8, a.y * TILE + 8];
  const box = (x: number, y: number, w: number, h: number, q: RGB): void => {
    c.fillStyle = `rgb(${q.join()})`;
    c.fillRect(Math.round(x * S), Math.round(y * S), Math.round(w * S), Math.round(h * S));
  };
  /** Tranche du chemin à la distance s, de `u` à `v` en travers, sur `e` unités. */
  const tranche = (s: number, u: number, v: number, e: number, q: RGB): void => {
    const x = ax + sx * s;
    const y = ay + sy * s;
    if (vert) box(x + u, y, v - u, e, q);
    else box(x, y + u, e, v - u, q);
  };
  if (!open) {
    for (let s = 11; s < L - 8; s += 7) {
      const x = ax + sx * s;
      const y = ay + sy * s;
      if (!known[zoneOf(x, y)]) continue;
      const cote = Math.floor(s / 7) % 2 ? 1.5 : -1.5;
      box(x + (vert ? cote : 0) - 1.5, y + (vert ? 0 : cote) - 1, 3, 2.5, BOIS[0]);
      box(x + (vert ? cote : 0) - 1, y + (vert ? 0 : cote) - 1, 2, 1.5, SABLE[3]);
    }
    return;
  }
  const at = (s: number): 'eau' | 'mur' | 'sol' => {
    const x = ax + sx * s;
    const y = ay + sy * s;
    return alt(x, y) < 1.5 ? 'eau' : r.mur(x, y) ? 'mur' : 'sol';
  };
  const lar = vert ? 5 : 4;
  for (let s = 0; s < L; s += 0.5) {
    const k = at(s);
    const g = Math.floor(s);
    if (k === 'sol') {
      const j = Math.round((noise2(g / 5, a.i, 61) - 0.5) * 5) / 2;
      const i = Math.round((noise2(g / 5, a.i, 62) - 0.5) * 5) / 2;
      tranche(s, -lar + j, lar + i, 0.5, SABLE[1]);
      tranche(s, lar + i - 1, lar + i, 0.5, SABLE[0]);
      const m = hash2(Math.floor(s / 3), a.i, 63);
      if (m > 0.35) tranche(s, -lar + 1 + m * 4, -lar + 2 + m * 4, 0.5, SABLE[m > 0.7 ? 3 : 2]);
      if (m < 0.3) tranche(s, m * 9, m * 9 + 0.5, 0.5, SABLE[0]);
    } else {
      // planches (pont) ou marches (falaise)
      const u = ((s % 3) + 3) % 3;
      tranche(s, -lar - 1, lar + 1, 0.5, u < 0.5 ? BOIS[0] : k === 'mur' && u > 2 ? BOIS[1] : BOIS[2]);
      tranche(s, -lar - 1.5, -lar - 0.5, 0.5, BOIS[0]);
      tranche(s, lar + 0.5, lar + 1.5, 0.5, BOIS[0]);
    }
  }
}
