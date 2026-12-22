// Génération de la carte du monde : disposition des nœuds, sol, eau, chemins, décors.
import type { LanguagePack, Level } from '../content/types';
import { BIOMES, TILE, decoCanvas, hash2, noise2 } from '../art/tiles';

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

/** Emplacements libres (loin des chemins) pour les mares de lave d'une zone. */
function lavaSpots(zone: number, nearPath: (x: number, y: number) => boolean): [number, number][] {
  const cand: { x: number; y: number; r: number }[] = [];
  for (let ty = 1; ty < MAP_H - 1; ty++) {
    for (let tx = 1; tx < MAP_W - 1; tx++) {
      if (zoneAt(tx, ty) !== zone || zoneAt(tx + 1, ty) !== zone) continue;
      let free = true;
      for (let j = 0; j <= 1 && free; j++) for (let i = -1; i <= 2 && free; i++) if (nearPath(tx + i, ty + j)) free = false;
      // loin du bord de mer et de la rivière centrale
      if (ty <= 13 || ty >= MAP_H - 2) free = false;
      if (free) cand.push({ x: tx + 1, y: ty + 1, r: hash2(tx, ty, 77) });
    }
  }
  cand.sort((a, b) => a.r - b.r);
  const out: [number, number][] = [];
  for (const c of cand) {
    if (out.every(([x, y]) => Math.abs(x - c.x) + Math.abs(y - c.y) >= 4)) out.push([c.x, c.y]);
    if (out.length >= 4) break;
  }
  return out;
}

export interface MapLayers {
  ground: HTMLCanvasElement;
  liquid: HTMLCanvasElement[];
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function renderMap(pack: LanguagePack, nodes: MapNode[], reachable: (i: number) => boolean): MapLayers {
  const W = MAP_W * TILE;
  const H = MAP_H * TILE;
  const biomeOf = (z: number) => BIOMES[pack.zones[z]?.biome ?? 'plains'];

  // --- Cases de chemin (ouvert / verrouillé) ---
  const pathOpen = new Set<string>();
  const pathLocked = new Set<string>();
  for (let i = 1; i < nodes.length; i++) {
    const set = reachable(i) ? pathOpen : pathLocked;
    for (const [x, y] of segmentTiles(nodes[i - 1], nodes[i])) set.add(`${x},${y}`);
  }
  for (const k of pathOpen) pathLocked.delete(k);
  const isPath = (x: number, y: number) => pathOpen.has(`${x},${y}`) || pathLocked.has(`${x},${y}`);
  const nearPath = (x: number, y: number) => {
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (isPath(x + i, y + j)) return true;
    return false;
  };

  // --- Masque des liquides (0 terre, 1 eau, 2 lave) ---
  const liquid = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
      const coast = 13 + noise2(x / 22, y / 22, 7) * 14;
      let v = edge < coast ? 1 : 0;
      const ry = 11.5 * TILE + 8;
      const half = 10 + noise2(x / 18, 3, 9) * 9;
      if (Math.abs(y - ry) < half && x > 12 && x < W - 12) v = 1;
      liquid[y * W + x] = v;
    }
  }
  // mares de lave : zone volcanique (C++) ou cheminées hydrothermales (C)
  const lavaZone = pack.zones.findIndex((z) => z.biome === 'volcano' || z.biome === 'vents');
  if (lavaZone >= 0) {
    let pools: [number, number][] = [[9.3, 17.8], [2.3, 16.8], [5.6, 22.2], [9.5, 22.1]];
    if (pack.zones[lavaZone].biome !== 'volcano' || lavaZone !== 7) pools = lavaSpots(lavaZone, nearPath);
    for (const [px, py] of pools) {
      // coordonnées entières : un index fractionnaire décalerait la mare d'une ligne entière !
      const cx = Math.round(px * TILE);
      const cy = Math.round(py * TILE);
      for (let y = cy - 14; y < cy + 14; y++) for (let x = cx - 20; x < cx + 20; x++) {
        const tx = Math.floor(x / TILE);
        const ty = Math.floor(y / TILE);
        if (nearPath(tx, ty)) continue;
        const d = ((x - cx) / 18) ** 2 + ((y - cy) / 11) ** 2;
        if (d < 1 - noise2(x / 6, y / 6, 3) * 0.35 && x > 0 && y > 0 && x < W && y < H) liquid[y * W + x] = 2;
      }
    }
  }
  // veines de magma qui serpentent entre les cheminées hydrothermales (cartouche C)
  const ventsZone = pack.zones.findIndex((z) => z.biome === 'vents');
  if (ventsZone >= 0) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (liquid[y * W + x]) continue;
        const tx = Math.floor(x / TILE);
        const ty = Math.floor(y / TILE);
        if (zoneAt(tx, ty) !== ventsZone || isPath(tx, ty)) continue;
        const n = noise2(x / 24, y / 24, 61);
        if (Math.abs(n - 0.5) < 0.03) liquid[y * W + x] = 2;
      }
    }
  }
  // les chemins ne passent jamais sous l'eau : on garde un pont
  const bridge = new Set<string>();
  for (const k of [...pathOpen, ...pathLocked]) {
    const [tx, ty] = k.split(',').map(Number);
    let wet = false;
    for (let y = ty * TILE; y < ty * TILE + TILE; y++) for (let x = tx * TILE; x < tx * TILE + TILE; x++) if (liquid[y * W + x]) wet = true;
    if (wet) bridge.add(k);
  }

  // --- Couche sol ---
  const ground = document.createElement('canvas');
  ground.width = W;
  ground.height = H;
  const gctx = ground.getContext('2d')!;
  const img = gctx.createImageData(W, H);
  const pal = pack.zones.map((z) => BIOMES[z.biome].g.map(hexToRgb));
  const pathPal = pack.zones.map((z) => BIOMES[z.biome].path.map(hexToRgb));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const o = (y * W + x) * 4;
      if (liquid[y * W + x]) continue;
      const jx = (noise2(x / 9, y / 9, 1) - 0.5) * 22;
      const jy = (noise2(x / 9, y / 9, 2) - 0.5) * 22;
      const zx = Math.max(0, Math.min(W - 1, x + jx));
      const zy = Math.max(0, Math.min(H - 1, y + jy));
      const z = Math.min(pal.length - 1, zoneAt(Math.floor(zx / TILE), Math.floor(zy / TILE)));
      const biome = pack.zones[z].biome;
      const [base, dark, light] = pal[z];
      const h = hash2(x, y, 5);
      const n = noise2(x / 5, y / 5, 4);
      let c = base;
      if (n < 0.28 && h < 0.5) c = dark;
      else if (n > 0.74 && h < 0.45) c = light;
      if (biome === 'citadel' && ((y % 8 === 0) || ((x + (Math.floor(y / 8) % 2) * 6) % 12 === 0))) c = dark;
      if (biome === 'plains' || biome === 'forest' || biome === 'swamp') {
        const tx = x % 8;
        const ty = y % 8;
        if (hash2(Math.floor(x / 8), Math.floor(y / 8), 11) < 0.35 && ((ty === 5 && (tx === 2 || tx === 4)) || (ty === 4 && tx === 3))) c = dark;
      }
      if ((biome === 'volcano' || biome === 'vents') && h > 0.996) c = [255, 122, 42];
      if (biome === 'snow' && h > 0.993) c = [140, 200, 255];
      // fonds marins (cartouche C)
      if ((biome === 'lagoon' || biome === 'reef') && h < 0.7 && (y + Math.round(Math.sin(x / 6 + Math.floor(y / 7)) * 1.6)) % 7 === 0) c = dark;
      if (biome === 'kelp') {
        const tx = x % 8;
        const ty = y % 8;
        if (hash2(Math.floor(x / 8), Math.floor(y / 8), 11) < 0.35 && ((ty === 5 && (tx === 2 || tx === 4)) || (ty === 4 && tx === 3))) c = dark;
      }
      if (biome === 'wreck' && noise2(x / 26, y / 26, 51) > 0.62 && (y % 5 === 0 || (x + Math.floor(y / 5) * 7) % 19 === 0)) c = dark;
      if (biome === 'sunken' && noise2(x / 20, y / 20, 52) > 0.45 && (y % 10 === 0 || (x + (Math.floor(y / 10) % 2) * 8) % 16 === 0)) c = dark;
      if (biome === 'heap' && h > 0.995) c = [200, 138, 255];
      if (biome === 'trench' && h > 0.995) c = hash2(x, y, 9) > 0.5 ? [58, 255, 240] : [200, 138, 255];
      const fl = BIOMES[biome].flowers;
      if (fl && h > 0.9975) c = hexToRgb(fl[Math.floor(hash2(x, y, 8) * fl.length)]);
      // ombre de falaise au-dessus de l'eau
      let below = 0;
      for (let k = 1; k <= 4; k++) if (y + k < H && liquid[(y + k) * W + x]) { below = k; break; }
      if (below) c = below <= 2 ? [52, 40, 56] : dark;
      img.data[o] = c[0];
      img.data[o + 1] = c[1];
      img.data[o + 2] = c[2];
      img.data[o + 3] = 255;
    }
  }
  // chemins
  const paintPath = (tx: number, ty: number, locked: boolean) => {
    const z = zoneAt(tx, ty);
    const [pc, pd] = pathPal[Math.min(z, pathPal.length - 1)];
    const onBridge = bridge.has(`${tx},${ty}`);
    for (let y = ty * TILE; y < ty * TILE + TILE; y++) {
      for (let x = tx * TILE; x < tx * TILE + TILE; x++) {
        const lx = x - tx * TILE;
        const ly = y - ty * TILE;
        const o = (y * W + x) * 4;
        if (onBridge) {
          const vertical = isPath(tx, ty - 1) || isPath(tx, ty + 1);
          const plank = vertical ? ly % 4 === 0 : lx % 4 === 0;
          const rail = vertical ? lx < 2 || lx > 13 : ly < 2 || ly > 13;
          const c = rail ? [90, 56, 30] : plank ? [120, 80, 44] : [176, 122, 70];
          img.data.set([c[0], c[1], c[2], 255], o);
          continue;
        }
        const inset = 3;
        const inX = lx >= inset || isPath(tx - 1, ty);
        const inX2 = lx < TILE - inset || isPath(tx + 1, ty);
        const inY = ly >= inset || isPath(tx, ty - 1);
        const inY2 = ly < TILE - inset || isPath(tx, ty + 1);
        if (!(inX && inX2 && inY && inY2)) continue;
        if (locked) {
          // pointillés le long du chemin
          const horiz = isPath(tx - 1, ty) || isPath(tx + 1, ty);
          const vert = isPath(tx, ty - 1) || isPath(tx, ty + 1);
          const onH = horiz && (ly === 7 || ly === 8) && lx % 6 < 2;
          const onV = vert && (lx === 7 || lx === 8) && ly % 6 < 2;
          if (onH || onV) img.data.set([pd[0], pd[1], pd[2], 255], o);
          continue;
        }
        const edge = (!isPath(tx - 1, ty) && lx === inset) || (!isPath(tx + 1, ty) && lx === TILE - inset - 1) ||
          (!isPath(tx, ty - 1) && ly === inset) || (!isPath(tx, ty + 1) && ly === TILE - inset - 1);
        const peb = hash2(x, y, 13) > 0.94;
        const c = edge || peb ? pd : pc;
        img.data.set([c[0], c[1], c[2], 255], o);
      }
    }
  };
  for (const k of pathLocked) { const [x, y] = k.split(',').map(Number); paintPath(x, y, true); }
  for (const k of pathOpen) { const [x, y] = k.split(',').map(Number); paintPath(x, y, false); }
  gctx.putImageData(img, 0, 0);

  // --- Décors ---
  const nodeAt = new Set(nodes.map((n) => `${n.x},${n.y}`));
  for (let ty = 0; ty < MAP_H; ty++) {
    for (let tx = 0; tx < MAP_W; tx++) {
      // pas sur le chemin, ni juste en dessous (le sprite déborderait dessus)
      if (isPath(tx, ty) || isPath(tx, ty + 1)) continue;
      let near = false;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (nodeAt.has(`${tx + i},${ty + j}`)) near = true;
      if (near) continue;
      let wet = false;
      for (let y = ty * TILE; y < ty * TILE + TILE; y += 3) for (let x = tx * TILE; x < tx * TILE + TILE; x += 3) if (liquid[y * W + x]) wet = true;
      if (wet) continue;
      const z = zoneAt(tx, ty);
      const st = biomeOf(z);
      const r = hash2(tx, ty, 21);
      if (r > st.density) continue;
      const type = st.deco[Math.floor(hash2(tx, ty, 22) * st.deco.length)];
      const ox = Math.floor((hash2(tx, ty, 23) - 0.5) * 4);
      gctx.drawImage(decoCanvas(type, Math.floor(hash2(tx, ty, 24) * 4)), tx * TILE + ox, ty * TILE);
    }
  }

  // --- Liquides animés (2 frames) ---
  const water = (pack.theme?.map.water ?? ['#3a74d6', '#2c5cbe', '#82bafa', '#d2ecff']).map(hexToRgb);
  const frames: HTMLCanvasElement[] = [];
  for (let f = 0; f < 2; f++) {
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d')!;
    const id = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const v = liquid[y * W + x];
        if (!v) continue;
        let landD = 0;
        for (let k = 1; k <= 3 && !landD; k++) {
          if ((x - k >= 0 && !liquid[y * W + x - k]) || (x + k < W && !liquid[y * W + x + k]) || (y - k >= 0 && !liquid[(y - k) * W + x])) landD = k;
        }
        let c: number[];
        if (v === 1) {
          c = water[0];
          const deep = noise2(x / 30, y / 30, 17);
          if (deep > 0.62) c = water[1];
          const wv = hash2(Math.floor((x + f * 3) / 5), y, 31);
          if (wv < 0.05 && y % 3 === 0) c = water[2];
          if (landD === 1 + f || (landD === 1 && f === 0)) c = water[3];
        } else {
          c = [232, 82, 26];
          const b = noise2(x / 4 + f * 1.7, y / 4, 41);
          if (b > 0.7) c = [255, 190, 60];
          else if (b < 0.25) c = [170, 40, 20];
          if (landD === 1) c = [90, 20, 20];
        }
        id.data.set([c[0], c[1], c[2], 255], (y * W + x) * 4);
      }
    }
    ctx.putImageData(id, 0, 0);
    frames.push(cv);
  }
  return { ground, liquid: frames };
}
