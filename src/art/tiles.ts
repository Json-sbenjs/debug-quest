// Biomes de la carte du monde (couleur du sol, objets du décor) et bruit pour des formes organiques.
import type { Biome } from '../content/types';

export const TILE = 16;

export interface BiomeStyle {
  land: string;
  accent: string;
  /** Dessins semés sur la carte (clés de src/art/px). Absent : zone pas encore redessinée. */
  deco?: string[];
  density?: number;
  /** Trois teintes du sol : ombre, sol, lumière (C++ et Python). */
  tones?: [string, string, string];
  /** Roche des falaises, du sombre au clair (Python). */
  roc?: [string, string, string];
  /** Rampe de lumière propre à la zone, du noir au clair (C et Rust). */
  ramp?: string[];
}

export const BIOMES: Record<Biome, BiomeStyle> = {
  plains: { land: '#2fb16c', accent: '#e0403a', tones: ['#0f7a63', '#2fb16c', '#9be36a'], deco: ['cpp/m-arbre0', 'cpp/m-arbre1', 'cpp/m-arbre0', 'cpp/m-arbre2', 'cpp/m-fleur', 'cpp/m-fleur'], density: 0.62 },
  forest: { land: '#1f8f84', accent: '#d83c74', tones: ['#0e6e6c', '#1f8f84', '#5cc8a4'], deco: ['cpp/m2-arbre0', 'cpp/m2-arbre1', 'cpp/m2-arbre2', 'cpp/m2-arbre0', 'cpp/m2-champi'], density: 0.8 },
  cave: { land: '#2a3c94', accent: '#74b4f0', tones: ['#1a1f58', '#2a3c94', '#3f6cc8'], deco: ['cpp/m3-deco0', 'cpp/m3-deco1', 'cpp/m3-deco2'], density: 0.46 },
  citadel: { land: '#b0a0e0', accent: '#e02c44', tones: ['#7664b8', '#b0a0e0', '#ece0ff'], deco: ['cpp/m4-deco0', 'cpp/m4-deco1', 'cpp/m4-deco2'], density: 0.42 },
  swamp: { land: '#48682c', accent: '#ccc858', tones: ['#24402c', '#48682c', '#889c34'], deco: ['cpp/m5-deco0', 'cpp/m5-deco1', 'cpp/m5-deco2'], density: 0.6 },
  harbor: { land: '#c8a884', accent: '#f0502c', tones: ['#94705c', '#c8a884', '#e8cca4'], deco: ['cpp/m6-deco0', 'cpp/m6-deco1', 'cpp/m6-deco2'], density: 0.4 },
  snow: { land: '#d4e0ff', accent: '#7440d0', tones: ['#98a8e8', '#d4e0ff', '#ffffff'], deco: ['cpp/m7-deco0', 'cpp/m7-deco1', 'cpp/m7-deco2'], density: 0.55 },
  volcano: { land: '#40182c', accent: '#ff7a1c', tones: ['#200818', '#40182c', '#68142c'], deco: ['cpp/m8-deco0', 'cpp/m8-deco1', 'cpp/m8-deco2'], density: 0.46 },
  lagoon: { land: '#fbe6a8', accent: '#ff7a5a', deco: ['c/m-corail0', 'c/m-etoile', 'c/m-corail2', 'c/m-corail1', 'c/m-etoile'], density: 0.36 },
  reef: { land: '#dcbc94', accent: '#ff5d8a', ramp: ['#010806', '#03151a', '#062a34', '#0a4650', '#12706e', '#2cb098', '#86ecc0', '#eafff0'], deco: ['c/m2-corail0', 'c/m2-corail1', 'c/m2-corail2', 'c/m2-corail0'], density: 0.5 },
  wreck: { land: '#8a8a78', accent: '#f8d040', ramp: ['#03040c', '#0a1024', '#18203a', '#343850', '#6a5048', '#b0743c', '#ecbc58', '#fff2c0'], deco: ['c/m3-deco0', 'c/m3-deco1', 'c/m3-deco2'], density: 0.42 },
  kelp: { land: '#3c6c5a', accent: '#7ee8a0', ramp: ['#020604', '#061408', '#0d2c12', '#1a4c1c', '#3a7820', '#7cac28', '#c8e054', '#fafcc4'], deco: ['c/m4-deco0', 'c/m4-deco1', 'c/m4-deco2'], density: 0.62 },
  heap: { land: '#4a3a5c', accent: '#c88aff', ramp: ['#04020a', '#0e0620', '#20103e', '#3c1c68', '#6830a0', '#a454d0', '#dc94f0', '#fce8ff'], deco: ['c/m5-deco0', 'c/m5-deco1', 'c/m5-deco2'], density: 0.5 },
  sunken: { land: '#5a708a', accent: '#5fd8ff', ramp: ['#03050a', '#0a101c', '#162234', '#2a3e58', '#4a6a88', '#80a0b8', '#bcd8e0', '#f4ffff'], deco: ['c/m6-deco0', 'c/m6-deco1', 'c/m6-deco2'], density: 0.42 },
  vents: { land: '#3a3436', accent: '#ff7a2a', ramp: ['#050203', '#16060a', '#340a10', '#681610', '#ac320e', '#ec6e14', '#ffb83c', '#fff4c0'], deco: ['c/m7-deco0', 'c/m7-deco1', 'c/m7-deco2'], density: 0.46 },
  trench: { land: '#141c3a', accent: '#3afff0', ramp: ['#010103', '#05050a', '#0c0c16', '#1a1a2a', '#34384c', '#5c7084', '#9cc0cc', '#f0ffff'], deco: ['c/m8-deco0', 'c/m8-deco1', 'c/m8-deco2'], density: 0.42 },
  // ---------- cartouche Python : la jungle en plein jour : ombre, sol, lumière, et la roche des falaises ----------
  clearing: { land: '#9cbc44', accent: '#ff5d3c', tones: ['#7ca03c', '#9cbc44', '#c8d85c'], roc: ['#a8684c', '#cc9460', '#e8c088'], deco: ['py/m1-deco0', 'py/m1-deco1', 'py/m1-deco2', 'py/m1-deco0', 'py/m1-deco3', 'py/m1-deco1', 'py/m1-deco2', 'py/m1-deco0', 'py/m1-deco1', 'py/m1-deco4'], density: 0.5 },
  river: { land: '#58b090', accent: '#ff5d3c', tones: ['#3c9484', '#58b090', '#98d4a4'], roc: ['#b4584c', '#d8845c', '#f4b484'], deco: ['py/m2-deco0', 'py/m2-deco1', 'py/m2-deco2', 'py/m2-deco0', 'py/m2-deco3', 'py/m2-deco1', 'py/m2-deco2', 'py/m2-deco0', 'py/m2-deco1', 'py/m2-deco4'], density: 0.5 },
  canopy: { land: '#44984c', accent: '#ffb52c', tones: ['#2c7c50', '#44984c', '#84c050'], roc: ['#6c4c3c', '#94704c', '#c4a06c'], deco: ['py/m3-deco0', 'py/m3-deco1', 'py/m3-deco2', 'py/m3-deco0', 'py/m3-deco3', 'py/m3-deco1', 'py/m3-deco2', 'py/m3-deco0', 'py/m3-deco1', 'py/m3-deco4'], density: 0.5 },
  village: { land: '#e4bc60', accent: '#e03c5c', tones: ['#d0a048', '#e4bc60', '#f8e094'], roc: ['#8c5470', '#b47888', '#dca8a4'], deco: ['py/m4-deco0', 'py/m4-deco1', 'py/m4-deco2', 'py/m4-deco0', 'py/m4-deco3', 'py/m4-deco1', 'py/m4-deco2', 'py/m4-deco0', 'py/m4-deco1', 'py/m4-deco4'], density: 0.5 },
  ruins: { land: '#a8b890', accent: '#ff5d3c', tones: ['#8ca07c', '#a8b890', '#d0d8b0'], roc: ['#706c84', '#9890a0', '#c8c0c4'], deco: ['py/m5-deco0', 'py/m5-deco1', 'py/m5-deco2', 'py/m5-deco0', 'py/m5-deco3', 'py/m5-deco1', 'py/m5-deco2', 'py/m5-deco0', 'py/m5-deco1', 'py/m5-deco4'], density: 0.5 },
  falls: { land: '#44b0a4', accent: '#ff7a4c', tones: ['#2c9494', '#44b0a4', '#90dcc4'], roc: ['#4c6890', '#6c8cb0', '#a4c4d8'], deco: ['py/m6-deco0', 'py/m6-deco1', 'py/m6-deco2', 'py/m6-deco0', 'py/m6-deco3', 'py/m6-deco1', 'py/m6-deco2', 'py/m6-deco0', 'py/m6-deco1', 'py/m6-deco4'], density: 0.5 },
  temple: { land: '#ecb850', accent: '#c82c3c', tones: ['#d89c3c', '#ecb850', '#fce08c'], roc: ['#a4502c', '#cc7438', '#eca45c'], deco: ['py/m7-deco0', 'py/m7-deco1', 'py/m7-deco2', 'py/m7-deco0', 'py/m7-deco3', 'py/m7-deco1', 'py/m7-deco2', 'py/m7-deco0', 'py/m7-deco1', 'py/m7-deco4'], density: 0.5 },
  sanctum: { land: '#9880cc', accent: '#ffc83c', tones: ['#7c64b4', '#9880cc', '#c8b4ec'], roc: ['#443c80', '#6058a4', '#9088d0'], deco: ['py/m8-deco0', 'py/m8-deco1', 'py/m8-deco2', 'py/m8-deco0', 'py/m8-deco3', 'py/m8-deco1', 'py/m8-deco2', 'py/m8-deco0', 'py/m8-deco1', 'py/m8-deco4'], density: 0.5 },
  // ---------- cartouche JavaScript : les îles du ciel (provisoire) ----------
  skyisle: { land: '#7cb85c', accent: '#ffc83c', deco: [], density: 0 },
  windmill: { land: '#d8b85c', accent: '#ffc83c', deco: [], density: 0 },
  bridges: { land: '#a08868', accent: '#ffc83c', deco: [], density: 0 },
  bazaar: { land: '#d88c6c', accent: '#ffc83c', deco: [], density: 0 },
  lighthouse: { land: '#707ca8', accent: '#ffc83c', deco: [], density: 0 },
  workshop: { land: '#a87850', accent: '#ffc83c', deco: [], density: 0 },
  storm: { land: '#4c5870', accent: '#ffc83c', deco: [], density: 0 },
  clocktower: { land: '#8c7ca0', accent: '#ffc83c', deco: [], density: 0 },
  // ---------- cartouche Rust : la forge ----------
  cour: { land: '#514d6b', accent: '#ff7a10', ramp: ['#07070e', '#11111c', '#1e1e30', '#32314a', '#514d6b', '#8581a0', '#d0cce0'], deco: ['rs/m1-deco0', 'rs/m1-deco1', 'rs/m1-deco2', 'rs/m1-deco0', 'rs/m1-deco3'], density: 0.4 },
  fonderie: { land: '#3e5a6e', accent: '#ff7a10', ramp: ['#06080e', '#0d141e', '#172430', '#25394a', '#3e5a6e', '#6b8ea0', '#b4d4da'], deco: ['rs/m2-deco0', 'rs/m2-deco1', 'rs/m2-deco2', 'rs/m2-deco1', 'rs/m2-deco3'], density: 0.4 },
  prets: { land: '#346e5c', accent: '#ff7a10', ramp: ['#040b0b', '#0a1918', '#132c29', '#1f473f', '#346e5c', '#62a688', '#bce4c4'], deco: ['rs/m3-deco0', 'rs/m3-deco1', 'rs/m3-deco2', 'rs/m3-deco1', 'rs/m3-deco3'], density: 0.4 },
  moules: { land: '#786444', accent: '#ff7a10', ramp: ['#0b0907', '#1b1610', '#32291c', '#4f412c', '#786444', '#ac9468', '#e8d6a8'], deco: ['rs/m4-deco0', 'rs/m4-deco1', 'rs/m4-deco2', 'rs/m4-deco1', 'rs/m4-deco3'], density: 0.4 },
  quai: { land: '#435294', accent: '#ff7a10', ramp: ['#05060f', '#0b1024', '#171e40', '#283262', '#435294', '#7a8dcc', '#c8d6f6'], deco: ['rs/m5-deco0', 'rs/m5-deco1', 'rs/m5-deco2', 'rs/m5-deco1', 'rs/m5-deco3'], density: 0.4 },
  engrenages: { land: '#5e6932', accent: '#ff7a10', ramp: ['#070803', '#12150a', '#232912', '#3a431e', '#5e6932', '#929c58', '#d8dea0'], deco: ['rs/m6-deco0', 'rs/m6-deco1', 'rs/m6-deco2', 'rs/m6-deco1', 'rs/m6-deco3'], density: 0.4 },
  horloge: { land: '#6c7188', accent: '#ff7a10', ramp: ['#08080d', '#141620', '#282b3a', '#43475a', '#6c7188', '#a4aabc', '#eef2f6'], deco: ['rs/m7-deco0', 'rs/m7-deco1', 'rs/m7-deco2', 'rs/m7-deco1', 'rs/m7-deco3'], density: 0.4 },
  reacteur: { land: '#5c3054', accent: '#ff7a10', ramp: ['#050306', '#110910', '#22121f', '#391d34', '#5c3054', '#905a82', '#dcb0cc'], deco: ['rs/m8-deco0', 'rs/m8-deco1', 'rs/m8-deco2', 'rs/m8-deco1', 'rs/m8-deco3'], density: 0.4 },
};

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
