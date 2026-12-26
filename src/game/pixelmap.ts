// Carte du monde en pixel art, à deux pixels par unité. Le même relief sert à toutes les cartouches :
// C++ = île en aplats francs, bordée de falaises ; C = fonds noirs, éclairés seulement autour du chemin ouvert ;
// Rust = dalles de fonte sous la lune, entre deux coulées de métal qui réchauffent leurs bords ;
// Python = plateau de jungle en plein jour, falaises en facettes, brume sur l'inconnu (junglemap.ts) ;
// JavaScript = îles volantes sur une mer de nuages (skymap.ts).
import type { LanguagePack } from '../content/types';
import { BIOMES, TILE, hash2, noise2 } from '../art/tiles';
import { drawArt } from '../art/px';
import { skyMap } from './skymap';
import { jungleMap, junglePath, type JungleMap } from './junglemap';
import { MAP_H, MAP_W, segmentTiles, zoneAt, type MapNode } from './mapgen';

const W = MAP_W * TILE;
const H = MAP_H * TILE;
/** Pixels par unité de carte. */
export const MAP_PX = 2;
const Q = 2;
const GW = W / Q + 1;
const GH = H / Q + 1;

/** Distance signée au bord d'un masque (positive à l'intérieur), puis adoucie. */
function signedField(inside: (x: number, y: number) => boolean): Float32Array {
  const run = (want: boolean): Float32Array => {
    const d = new Float32Array(GW * GH);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) d[y * GW + x] = inside(x * Q, y * Q) === want ? 1e6 : 0;
    const relax = (i: number, X: number, Y: number, c: number): void => {
      if (X >= 0 && Y >= 0 && X < GW && Y < GH) d[i] = Math.min(d[i], d[Y * GW + X] + c);
    };
    const D = Q * Math.SQRT2;
    for (const s of [1, -1]) for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
      const x = s > 0 ? i : GW - 1 - i;
      const y = s > 0 ? j : GH - 1 - j;
      const k = y * GW + x;
      relax(k, x - s, y, Q); relax(k, x, y - s, Q); relax(k, x - s, y - s, D); relax(k, x + s, y - s, D);
    }
    return d;
  };
  const a = run(true);
  const b = run(false);
  let f = new Float32Array(GW * GH);
  for (let i = 0; i < f.length; i++) f[i] = a[i] > 0 ? a[i] - Q / 2 : Q / 2 - b[i];
  for (let k = 0; k < 2; k++) {
    const g = new Float32Array(f.length);
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
      let s = 0;
      let n = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const X = x + i;
        const Y = y + j;
        if (X < 0 || Y < 0 || X >= GW || Y >= GH) continue;
        s += f[Y * GW + X];
        n++;
      }
      g[y * GW + x] = s / n;
    }
    f = g;
  }
  return f;
}

function isWater(x: number, y: number): boolean {
  const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
  if (edge < 13 + noise2(x / 22, y / 22, 7) * 14) return true;
  const half = 10 + noise2(x / 18, 3, 9) * 9;
  return Math.abs(y - (11.5 * TILE + 8)) < half && x > 12 && x < W - 12;
}

/** Frontière irrégulière, avant nettoyage. */
function zoneBrute(x: number, y: number): number {
  const jx = (noise2(x / 14, y / 14, 1) - 0.5) * 26;
  const jy = (noise2(x / 14, y / 14, 2) - 0.5) * 26;
  const cl = (v: number, m: number): number => Math.max(0, Math.min(m - 1, v));
  return zoneAt(Math.floor(cl(x + jx, W) / TILE), Math.floor(cl(y + jy, H) / TILE));
}

let zones: Uint8Array | null = null;
/** Zone d'un point. Les taches coupées de leur zone par la frontière irrégulière sont rendues à la zone qui les entoure. */
function zoneOf(x: number, y: number): number {
  const PW = W * 2;
  const PH = H * 2;
  if (!zones) {
    const g = (zones = new Uint8Array(PW * PH));
    for (let i = 0; i < g.length; i++) g[i] = zoneBrute((i % PW) / 2, Math.floor(i / PW) / 2);
    const vu = new Uint8Array(g.length);
    for (let i = 0; i < g.length; i++) {
      if (vu[i]) continue;
      const tache = [i];
      let voisine = g[i];
      vu[i] = 1;
      for (let k = 0; k < tache.length; k++) {
        const j = tache[k];
        const px = j % PW;
        for (const v of [px ? j - 1 : -1, px < PW - 1 ? j + 1 : -1, j - PW, j + PW]) {
          if (v < 0 || v >= g.length) continue;
          if (g[v] !== g[i]) voisine = g[v];
          else if (!vu[v]) {
            vu[v] = 1;
            tache.push(v);
          }
        }
      }
      if (tache.length < 4000) for (const j of tache) g[j] = voisine;
    }
  }
  const cl = (v: number, m: number): number => Math.max(0, Math.min(m - 1, Math.floor(v * 2)));
  return zones[cl(y, PH) * PW + cl(x, PW)];
}

let field: Float32Array | null = null;
/** Altitude lissée d'un point de la carte (négative dans l'eau). */
function alt(x: number, y: number): number {
  field ??= signedField((a, b) => !isWater(a, b));
  const fx = Math.max(0, Math.min(GW - 1.001, x / Q));
  const fy = Math.max(0, Math.min(GH - 1.001, y / Q));
  const i = Math.floor(fx);
  const j = Math.floor(fy);
  const u = fx - i;
  const v = fy - j;
  const k = j * GW + i;
  return (field[k] * (1 - u) + field[k + 1] * u) * (1 - v) + (field[k + GW] * (1 - u) + field[k + GW + 1] * u) * v;
}

type RGB = [number, number, number];
const rgb = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t)) as RGB;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const NUIT = rgb('#1a1036');
const PRUNE = rgb('#43185e');
const MAG = rgb('#a01c5c');
const CREME = rgb('#fff0c4');
const MER = ['#0f8f9c', '#14a3a6', '#35bdb4', '#5fd6c4'].map(rgb);
/** Rampe des Abysses, du noir à la lumière : la même que les dessins. */
const ABYSSE = ['#02030a', '#060a20', '#0b1440', '#10276a', '#164a9c', '#2484cc', '#66ccec', '#dcfcff'].map(rgb);

/** Fer froid (zones de la forge pas encore redessinées), fer éclairé par le feu, métal chaud : les rampes de design/pixel/forge.py. */
const ACIER = ['#06080e', '#0d141e', '#172430', '#25394a', '#3e5a6e', '#6b8ea0', '#b4d4da'].map(rgb);
const TIEDE = ['#07060a', '#1c0c10', '#3a1514', '#662414', '#a04218', '#dc7c2c', '#ffc878'].map(rgb);
const CHAUD = ['#5c0f12', '#9c1c10', '#dc3c0c', '#ff7a10', '#ffb52c', '#ffe878', '#ffffec'].map(rgb);

/** Dessine toute la carte. */
export function renderMap(pack: LanguagePack, nodes: MapNode[], reachable: (i: number) => boolean): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  const PW = (cv.width = W * MAP_PX);
  const PH = (cv.height = H * MAP_PX);
  const c = cv.getContext('2d')!;
  const sea = pack.id === 'c';
  const forge = pack.id === 'rs';
  /** Zone explorée : au moins un de ses niveaux est accessible. */
  const known = pack.zones.map((_, z) => nodes.some((n) => n.zone === z && reachable(n.i)));
  const img = c.createImageData(PW, PH);
  const put = (i: number, q: RGB): void => {
    img.data[i * 4] = q[0];
    img.data[i * 4 + 1] = q[1];
    img.data[i * 4 + 2] = q[2];
    img.data[i * 4 + 3] = 255;
  };
  const tones = pack.zones.map((z) => {
    const b = BIOMES[z.biome];
    const l = rgb(b.land);
    return b.tones ? b.tones.map(rgb) : [mix(l, rgb('#0b2a50'), 0.4), l, mix(l, CREME, 0.45)];
  });
  const ramps = pack.zones.map((z) => BIOMES[z.biome].ramp?.map(rgb) ?? (forge ? ACIER : ABYSSE));
  if (pack.id === 'py') {
    const o: JungleMap = { px: MAP_PX, nodes, known, tones, roc: pack.zones.map((z) => (BIOMES[z.biome].roc ?? ['#a86848', '#cc9460', '#e8c088']).map(rgb)), alt, zoneOf };
    const relief = jungleMap(c, o);
    for (let i = 1; i < nodes.length; i++) junglePath(c, o, relief, nodes[i - 1], nodes[i], reachable(i));
    decor(c, pack, nodes, known, relief.pris);
    inconnues(c, pack, known);
    return cv;
  }
  if (pack.id === 'js') {
    skyMap(c, { px: MAP_PX, nodes, known, reachable });
    inconnues(c, pack, known);
    return cv;
  }
  const lamps = nodes.filter((n) => reachable(n.i)).map((n) => [n.x * TILE + 8, n.y * TILE + 8]);

  for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
    const x = px / MAP_PX;
    const y = py / MAP_PX;
    const i = py * PW + px;
    const d = alt(x, y);
    const z = zoneOf(x, y);
    if (sea) {
      let far = 1e9;
      for (const [lx, ly] of lamps) far = Math.min(far, (lx - x) * (lx - x) + (ly - y) * (ly - y));
      const lum = Math.max(0, 1 - Math.sqrt(far) / 105) ** 1.1;
      // courbes de niveau : un trait à chaque changement de palier
      const step = (v: number): number => Math.floor(v / 5.5);
      const line = step(d) !== step(alt(x + 0.5, y)) || step(d) !== step(alt(x, y + 0.5));
      const coast = (d > 0) !== (alt(x + 0.5, y) > 0) || (d > 0) !== (alt(x, y + 0.5) > 0);
      const grain = noise2(x / 9, y / 5, 4);
      let v = d > 0 ? 0.13 + Math.min(d, 22) * 0.006 + grain * 0.1 : 0.05 + grain * 0.05;
      if (line) v = d > 0 ? 0.42 : 0.26;
      if (coast) v = 0.8;
      v = v * (0.2 + lum * 1.05) + (d > 0 ? lum * 0.16 : lum * 0.05);
      const q = Math.max(0, Math.min(7, Math.floor(v * 7 + (BAYER[(py % 4) * 4 + (px % 4)] / 16 - 0.5) * 0.7 + 0.5)));
      put(i, (d > 0 ? ramps[z] : ABYSSE)[q]);
      continue;
    }
    if (forge) {
      const tr = (BAYER[(py % 4) * 4 + (px % 4)] / 16 - 0.5) * 0.8;
      const pick = (r: RGB[], v: number): RGB => r[Math.max(0, Math.min(6, Math.floor(v * 6 + tr + 0.5)))];
      if (d <= 0) {
        const up = alt(x, y - 6);
        // rive : une tranche de scories, rougie par en dessous
        if (up > 0) {
          put(i, pick(TIEDE, 0.12 + 0.4 * (1 - Math.min(1, up / 6))));
          continue;
        }
        // coulée : des plaques de croûte noire, le métal brille dans les fentes et le long des rives
        const a = noise2(x / 11, y / 6, 6) + (noise2(x / 4, y / 2.5, 8) - 0.5) * 0.35;
        const fente = Math.max(0, 1 - Math.abs(a - 0.5) / 0.075);
        const rive = Math.max(0, 1 - Math.abs(d + 3.5) / 4.5);
        const v = Math.max(fente * 0.95, rive * 0.75);
        put(i, v > 0.2 ? pick(CHAUD, v * 0.92) : pick(TIEDE, 0.14 + a * 0.2));
        continue;
      }
      let far = 1e9;
      if (known[z]) for (const [lx, ly] of lamps) far = Math.min(far, (lx - x) * (lx - x) + (ly - y) * (ly - y));
      const lum = Math.max(0, 1 - Math.sqrt(far) / 120);
      // grandes dalles à joints décalés, un rivet à chaque coin
      const row = Math.floor(y / 11);
      const u = (((x + (row % 2) * 9) % 18) + 18) % 18;
      const w = y - row * 11;
      const dalle = hash2(Math.floor((x + (row % 2) * 9) / 18), row, 14);
      let v = 0.36 + dalle * 0.12 + (noise2(x / 5, y / 4, 4) - 0.5) * 0.16;
      if (u < 0.5 || w < 0.5) v = 0.12;
      else if (u < 1 || w < 1) v += 0.16;
      else if ((u >= 2 && u < 3 && w >= 2 && w < 3) || (u >= 16 && u < 17 && w >= 2 && w < 3)) v += 0.24;
      v *= known[z] ? 0.62 + lum * 0.62 : 0.3;
      const chaleur = Math.exp(-d / 6);
      if (chaleur * (0.55 + v) > 0.34) put(i, pick(TIEDE, chaleur * (0.5 + v)));
      else put(i, pick(ramps[z], v));
      continue;
    }
    if (d <= 0) {
      const up = alt(x, y - 7);
      if (up > 0) {
        // falaise : pans de roche verticaux, un clair, un sombre
        put(i, up < 1.2 ? NUIT : hash2(Math.floor(x / 4.5), 3, 5) > 0.5 ? MAG : PRUNE);
        continue;
      }
      const wob = d + (noise2(x / 16, y / 4, 6) - 0.5) * 7;
      const foam = alt(x, y - 9) > 0 && noise2(x / 5, y / 2, 8) > 0.42;
      put(i, foam ? CREME : MER[wob > -5 ? 3 : wob > -11 ? 2 : wob > -20 ? 1 : 0]);
      continue;
    }
    if (!known[z]) {
      put(i, alt(x, y - 1.5) <= 0 ? MAG : (px >> 1) % 4 === 0 && (py >> 1) % 4 === ((px >> 3) % 2) * 2 ? rgb('#5a2a7a') : PRUNE);
      continue;
    }
    const frontier = !known[zoneOf(x + 2, y)] || !known[zoneOf(x, y + 2)];
    const p = noise2(x / 13, y / 3.2, 11) * 0.65 + noise2(x / 3.5, y / 0.9, 12) * 0.35;
    const t = tones[z];
    put(i, frontier ? NUIT : alt(x, y - 1.5) <= 0 ? t[2] : p > 0.7 ? t[2] : p < 0.33 ? t[0] : t[1]);
  }
  c.putImageData(img, 0, 0);

  // --- chemins : pavés de pixels ---
  const box = (x: number, y: number, w: number, h: number, col: string): void => {
    c.fillStyle = col;
    c.fillRect(Math.round(x * MAP_PX), Math.round(y * MAP_PX), Math.round(w * MAP_PX), Math.round(h * MAP_PX));
  };
  for (let i = 1; i < nodes.length; i++) {
    const [a, b] = [nodes[i - 1], nodes[i]];
    const vert = a.x === b.x;
    const n = (Math.abs(a.x - b.x) + Math.abs(a.y - b.y)) * TILE;
    const sx = Math.sign(b.x - a.x);
    const sy = Math.sign(b.y - a.y);
    const at = (s: number): [number, number] => [a.x * TILE + 8 + sx * s, a.y * TILE + 8 + sy * s];
    if (!reachable(i)) {
      for (let s = 10; s < n - 8; s += 6) {
        const [x, y] = at(s);
        box(x - 1, y - 1, 2, 2, sea ? '#16408c' : forge ? '#3e5a6e' : '#8a5ab0');
      }
      continue;
    }
    if (sea) {
      // au-dessus d'une fosse : une passerelle d'épave, tenue par deux chaînes, une lanterne à chaque coin
      const vide: number[] = [];
      for (let s = 0; s < n; s++) if (alt(...at(s)) < 3) vide.push(s);
      if (vide.length) {
        const [s0, s1] = [vide[0], vide[vide.length - 1]];
        const planche = (s: number, u: number, l: number, e: number, col: string): void => {
          const [x, y] = at(s);
          if (vert) box(x + u, y, l, e, col);
          else box(x, y + u, e, l, col);
        };
        for (let s = s0; s <= s1; s += 3) {
          planche(s, -5, 10, 2.5, '#33222c');
          planche(s, -5, 10, 1.5, (s - s0) % 2 ? '#7c5238' : '#94643f');
          planche(s, -5, 10, 0.5, '#c08c58');
        }
        for (let s = s0; s <= s1 + 2; s++) for (const u of [-6, 5]) planche(s, u, 1, 0.5, s % 2 ? '#8cb4d8' : '#48689c');
        for (const s of [s0 - 1, s1 + 2]) for (const u of [-7, 5]) {
          planche(s, u, 2, 2, '#ffd884');
          planche(s, u + 0.5, 1, 1, '#fffcec');
        }
      }
      for (let s = 8; s < n - 6; s += 5) {
        const [x, y] = at(s);
        box(x - 1.5, y - 1.5, 3, 3, '#331268');
        box(x - 1, y - 1, 2, 2, Math.floor(s / 5) % 2 ? '#f45cb4' : '#ffa6c8');
      }
      continue;
    }
    if (forge) {
      // rail de fonte, chauffé à l'orange : le chemin est prêté
      for (let s = 7; s < n - 5; s += 1) {
        const [x, y] = at(s);
        box(x - (vert ? 3 : 0.5), y - (vert ? 0.5 : 3), vert ? 6 : 1, vert ? 1 : 6, '#07070e');
      }
      for (let s = 8; s < n - 6; s += 4) {
        const [x, y] = at(s);
        box(x - (vert ? 2 : 1.5), y - (vert ? 1.5 : 2), vert ? 4 : 3, vert ? 3 : 4, '#25394a');
        box(x - 1, y - 1, 2, 2, Math.floor(s / 4) % 2 ? '#ff7a10' : '#ffc878');
      }
      continue;
    }
    const [x0, y0] = at(0);
    const [x1, y1] = at(n);
    const L = Math.min(x0, x1);
    const T = Math.min(y0, y1);
    box(L - (vert ? 5 : 0), T - (vert ? 0 : 4), vert ? 10 : n, vert ? n : 9, '#1a1036');
    for (let s = 0; s < n; s += 4) {
      const [x, y] = at(s + 2);
      const wet = alt(x, y) < 1;
      const col = wet ? (s % 8 ? '#ff7a5c' : '#e8344e') : s % 8 ? '#fff0c4' : '#ffd9a0';
      if (vert) box(x - (wet ? 5 : 4), y - 2, wet ? 10 : 8, 3.5, col);
      else box(x - 2, y - 3, 3.5, wet ? 8 : 6, col);
    }
  }

  decor(c, pack, nodes, known);

  inconnues(c, pack, known);
  return cv;
}

/** Objets du décor, du fond vers l'avant ; aucun sur un chemin, une borne ou un mur. */
function decor(c: CanvasRenderingContext2D, pack: LanguagePack, nodes: MapNode[], known: boolean[], mur?: (x: number, y: number) => boolean): void {
  c.setTransform(MAP_PX, 0, 0, MAP_PX, 0, 0);
  const path = new Set<string>();
  for (let i = 1; i < nodes.length; i++) for (const [x, y] of segmentTiles(nodes[i - 1], nodes[i])) path.add(`${x},${y}`);
  const busy = (tx: number, ty: number): boolean => path.has(`${tx},${ty}`) || path.has(`${tx},${ty - 1}`)
    || nodes.some((n) => Math.abs(n.x - tx) <= 1 && Math.abs(n.y - ty) <= 1);
  /** Objet prévu sur une case, s'il y en a un. */
  const objet = (tx: number, ty: number): { key: string; x: number; y: number } | null => {
    const x = tx * TILE + 8 + (hash2(tx, ty, 23) - 0.5) * 6;
    const y = ty * TILE + 14 + (hash2(tx, ty, 25) - 0.5) * 6;
    const z = zoneOf(x, y);
    const b = BIOMES[pack.zones[z].biome];
    if (!b.deco || !known[z] || busy(tx, ty) || alt(x, y) < 6 || mur?.(x, y) || hash2(tx, ty, 21) > (b.density ?? 0.3)) return null;
    return { key: b.deco[Math.floor(hash2(tx, ty, 31) * b.deco.length)], x, y };
  };
  const pancarte = (key?: string): boolean => /^py\/m\d-deco4$/.test(key ?? '');
  for (let ty = 0; ty < MAP_H; ty++) for (let tx = 0; tx < MAP_W; tx++) {
    const o = objet(tx, ty);
    if (!o) continue;
    const { key, x, y } = o;
    // rien ne pousse devant un panneau : il doit se lire
    if (!pancarte(key) && [[-1, 0], [1, 0], [0, -1], [-1, -1], [1, -1]].some(([a, b]) => pancarte(objet(tx + a, ty + b)?.key))) continue;
    // les cases numérotées se lisent de gauche à droite : jamais en miroir
    drawArt(c, key, x, y, { flip: key !== 'c/m4-deco2' && !pancarte(key) && hash2(tx, ty, 26) > 0.5 });
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
}

/** Étiquette posée sur chaque zone pas encore atteinte. */
function inconnues(c: CanvasRenderingContext2D, pack: LanguagePack, known: boolean[]): void {
  const sea = pack.id === 'c';
  const forge = pack.id === 'rs';
  c.textAlign = 'center';
  c.font = "11px 'Departure Mono'";
  pack.zones.forEach((_, i) => {
    if (known[i]) return;
    const col = i < 4 ? i : 7 - i;
    const x = Math.round((col * 10 + 5) * TILE * MAP_PX);
    const y = Math.round((i < 4 ? 6.4 : 17.4) * TILE * MAP_PX);
    const label = pack.id === 'py' ? 'sous la brume' : pack.id === 'js' ? 'dans les nuages' : sea ? 'fonds non sondés' : forge ? 'fours éteints' : 'terre inconnue';
    const w = c.measureText(label).width;
    c.fillStyle = pack.id === 'py' ? '#12323e' : pack.id === 'js' ? '#2a2030' : sea ? '#04071a' : forge ? '#0c0e14' : '#1a1036';
    c.fillRect(Math.round(x - w / 2) - 8, y - 13, Math.round(w) + 16, 20);
    c.fillStyle = pack.id === 'py' ? '#f4fbf4' : pack.id === 'js' ? '#f0e8d4' : sea ? '#5480b8' : forge ? '#6b8ea0' : '#d08af0';
    c.fillText(label, x, y + 1);
  });
}
