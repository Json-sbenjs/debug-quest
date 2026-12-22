// Sprites dessinés à la main (héros, objets, icônes) et portraits construits par formes.
import { Grid, fromRows, gridURL } from './pixel';

// ---------------- Héros (16x16) ----------------
const HERO_KEYS = '.khHsSwbBrRypo';
export const HERO_PAL = ['', '#1c1424', '#8b4a2b', '#c0703a', '#f6c690', '#d6905e', '#ffffff', '#3a6be0', '#2443a0', '#e0403a', '#9a2430', '#f8d040', '#4a3424', '#2c1e18'];

const HEAD_DOWN = [
  '................',
  '.....kkkkkk.....',
  '....kHHhhhhk....',
  '...kHhhhhhhhk...',
  '...khhhhhhhhk...',
  '...khsssssshk...',
  '...kssksskssk...',
  '...kssksskssk...',
  '...kSssssssSk...',
  '....kSSSSSSk....',
  '...krrrrrrrrk...',
  '..kbbRrrrrRbbk..',
  '..ksbyyyyyybsk..',
  '...kBBBBBBBBk...',
];
const HEAD_UP = [
  '................',
  '.....kkkkkk.....',
  '....kHHhhhhk....',
  '...kHhhhhhhhk...',
  '...khhhhhhhhk...',
  '...khhhhhhhhk...',
  '...khhhhhhhhk...',
  '...kshhhhhhsk...',
  '...kShhhhhhSk...',
  '....kSSSSSSk....',
  '...krrrrrrrrk...',
  '..kbRRrrrrRRbk..',
  '..ksRrrrrrrRsk..',
  '...kRRRRRRRRk...',
];
const HEAD_SIDE = [
  '................',
  '.....kkkkk......',
  '....kHHhhhk.....',
  '...kHhhhhhhk....',
  '...khhhhhhhhk...',
  '...khhhsssssk...',
  '...khhssssksk...',
  '...khhssssksk...',
  '...khSsssssSk...',
  '....kSSSSSSk....',
  '....krrrrrrk....',
  '...kRrbbbbbbk...',
  '...kRbyyyysbk...',
  '....kBBBBBBk....',
];
const LEGS = {
  idle: ['....kppkkppk....', '....kookkook....'],
  walkA: ['....kppkkppk....', '....kook.kk.....'],
  walkB: ['....kppkkppk....', '.....kk.kook....'],
  sideIdle: ['.....kppppk.....', '.....kooook.....'],
  sideWalk: ['...kppk..kppk...', '...kook..kook...'],
};

export type HeroDir = 'down' | 'up' | 'left' | 'right';

// ---------------- Scaphandrier (cartouche C, 16x16) ----------------
const DIVER_KEYS = '.kgGqwWsoOybB';
const DIVER_PAL = ['', '#141026', '#d8a03a', '#f8d878', '#9a6a1e', '#8fd8f8', '#e8fbff', '#f6c690', '#e8742a', '#a8481a', '#c8c8d8', '#3a3a4a', '#24243a'];
const DIVER_DOWN = [
  '....kkkkkkkk....',
  '...kGGgggggqk...',
  '..kGgkkkkkkgqk..',
  '..kgkWWwwwwkqk..',
  '..kgkwksskwkqk..',
  '..kgkwsssswkqk..',
  '..kqkwwsswwkqk..',
  '..kqgkkkkkkgqk..',
  '...kqgggggqqk...',
  '....kyyyyyyk....',
  '...kooooooook...',
  '..kooOooooOook..',
  '..kgoOyyyyOogk..',
  '...kOOOOOOOOk...',
];
const DIVER_UP = [
  '....kkkkkkkk....',
  '...kGGgggggqk...',
  '..kGggggggggqk..',
  '..kgggggggggqk..',
  '..kgggggggggqk..',
  '..kgggggggggqk..',
  '..kqggggggggqk..',
  '..kqqgggggqqqk..',
  '...kqqqqqqqqk...',
  '....kyyyyyyk....',
  '...kyyyyyyyyk...',
  '..koyyyyyyyyok..',
  '..kgoyyyyyyogk..',
  '...kOOOOOOOOk...',
];
const DIVER_SIDE = [
  '.....kkkkkk.....',
  '....kGGggggqk...',
  '...kGgggggkkqk..',
  '...kggggkWwwk...',
  '...kggggkwskk...',
  '...kggggkwssk...',
  '...kqgggkwwwk...',
  '...kqqggkkkkk...',
  '....kqqqqqqk....',
  '.....kyyyyk.....',
  '....kyooooook...',
  '...kyyooooOok...',
  '...kyyoogOOk....',
  '....kOOOOOOk....',
];
const DIVER_LEGS = {
  idle: ['....kbbkkbbk....', '....kBBkkBBk....'],
  walkA: ['....kbbkkbbk....', '....kBBk.kk.....'],
  walkB: ['....kbbkkbbk....', '.....kk.kBBk....'],
  sideIdle: ['.....kbbbbk.....', '.....kBBBBk.....'],
  sideWalk: ['...kbbk..kbbk...', '...kBBk..kBBk...'],
};

export type HeroStyle = 'adventurer' | 'diver';

const heroCache = new Map<string, HTMLCanvasElement>();
/** Canvas du héros pour une direction et une frame (0 = repos, 1/2 = marche). */
export function heroSprite(dir: HeroDir, frame: number, scale = 1, style: HeroStyle = 'adventurer'): HTMLCanvasElement {
  const key = `${style}${dir}${frame}${scale}`;
  let c = heroCache.get(key);
  if (c) return c;
  const diver = style === 'diver';
  const legs = diver ? DIVER_LEGS : LEGS;
  let rows: string[];
  if (dir === 'down' || dir === 'up') {
    const head = diver ? (dir === 'down' ? DIVER_DOWN : DIVER_UP) : dir === 'down' ? HEAD_DOWN : HEAD_UP;
    rows = [...head, ...(frame === 0 ? legs.idle : frame === 1 ? legs.walkA : legs.walkB)];
  } else {
    rows = [...(diver ? DIVER_SIDE : HEAD_SIDE), ...(frame === 1 ? legs.sideWalk : legs.sideIdle)];
  }
  c = fromRows(rows, diver ? DIVER_KEYS : HERO_KEYS).toCanvas(diver ? DIVER_PAL : HERO_PAL, scale, dir === 'left');
  heroCache.set(key, c);
  return c;
}

// ---------------- Portraits construits par formes (32x32) ----------------
const DUCK_PAL = ['', '#1c1424', '#f8d838', '#d8961c', '#fff3a0', '#f8902c', '#c05a1a', '#ffffff', '#1c1424', '#2e2650', '#4a4080', '#f8d040', '#bfe8ff', '#e0403a', '#9a2430'];

/** Le Professeur Coin : canard en plastique diplômé en débogage. */
export function duckGrid(blink = false): Grid {
  const g = new Grid(32, 32);
  g.ellipse(15, 23.5, 12.5, 7.5, 2);
  g.poly([[1, 16], [8, 19], [6, 24]], 2);
  g.circle(18, 12.5, 7, 2);
  g.ellipse(26, 15, 4.6, 2.3, 5);
  // mortier de diplômé
  g.rect(12, 5, 12, 2, 9);
  g.poly([[7, 4], [18, 0.5], [29, 4], [18, 7.5]], 10);
  g.outline(1);
  g.shade(2, 3, 4);
  g.ellipse(25.5, 16.4, 3.6, 1.2, 6);
  // aile
  g.ellipse(13, 22.5, 7, 4.2, 3);
  g.ellipse(13, 21.6, 6, 3.2, 2);
  g.line(8, 20, 12, 19, 4);
  // œil + lunettes rondes
  if (blink) {
    g.line(19, 12, 22, 12, 8);
  } else {
    g.circle(20.5, 11.5, 2.2, 7);
    g.set(21, 11, 8);
    g.set(21, 12, 8);
    g.set(20, 10, 7);
  }
  g.ring(20.5, 11.5, 3.2, 1);
  g.line(17, 11, 12, 10, 1);
  g.set(23, 9, 12);
  // pompon
  g.line(18, 4, 25, 6, 11);
  g.line(25, 6, 25, 10, 11);
  g.rect(24, 10, 3, 2, 11);
  // nœud papillon
  g.poly([[14, 18], [18, 19.5], [14, 21.5]], 13);
  g.poly([[22, 18], [18, 19.5], [22, 21.5]], 13);
  g.set(18, 19, 14);
  g.set(18, 20, 14);
  return g;
}

export function duckCanvas(scale = 4, blink = false): HTMLCanvasElement {
  return duckGrid(blink).toCanvas(DUCK_PAL, scale);
}

const RAM_PAL = ['', '#1c1424', '#2fa85a', '#1c6e3c', '#7fe39a', '#22202e', '#f8d040', '#ffffff', '#1c1424', '#ff8ab0', '#5a5870'];
/** RAMette, la marchande : une barrette de mémoire vive très commerçante. */
export function ramGrid(blink = false): Grid {
  const g = new Grid(32, 32);
  g.rect(3, 7, 26, 17, 2);
  g.rect(14, 24, 4, 1, 0);
  for (let x = 4; x < 28; x += 2) if (x < 14 || x > 17) g.rect(x, 24, 1, 4, 6);
  g.outline(1);
  g.shade(2, 3, 4, 1);
  // puces mémoire
  for (const x of [5, 13, 21]) {
    g.rect(x, 9, 6, 5, 5);
    g.rect(x + 1, 10, 4, 1, 10);
    for (let i = 0; i < 6; i += 2) g.set(x + i, 14, 10);
  }
  // visage
  if (blink) {
    g.line(9, 18, 12, 18, 8);
    g.line(19, 18, 22, 18, 8);
  } else {
    g.circle(10.5, 18, 2.2, 7);
    g.circle(20.5, 18, 2.2, 7);
    g.rect(11, 18, 1, 2, 8);
    g.rect(21, 18, 1, 2, 8);
  }
  g.line(14, 21, 17, 21, 8);
  g.set(13, 20, 8);
  g.set(18, 20, 8);
  g.set(7, 20, 9);
  g.set(24, 20, 9);
  return g;
}
export function ramCanvas(scale = 4, blink = false): HTMLCanvasElement {
  return ramGrid(blink).toCanvas(RAM_PAL, scale);
}

// ---------------- Cartouche C : Capitaine Octet et Bernard ----------------
const OCTO_PAL = ['', '#141026', '#e8609a', '#a8386e', '#ff9ac8', '#ffffff', '#141026', '#24305e', '#3e5296', '#f8d040', '#ffd0e6'];
/** Le Capitaine Octet : une pieuvre aux huit tentacules… comme les huit bits d'un octet. */
export function octoGrid(blink = false): Grid {
  const g = new Grid(32, 32);
  const tent: [number, number][] = [];
  for (let i = 0; i < 5; i++) {
    const x0 = 7 + i * 4.5;
    const dir = i < 2 ? -1 : i > 2 ? 1 : 0;
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const y = 19 + t * 11;
      const x = x0 + (dir || (i % 2 ? 1 : -1)) * Math.sin(t * Math.PI * 1.25) * (dir ? 3.6 : 1.8);
      const r = Math.max(1, 2.5 - t * 1.5);
      g.circle(x, y, r, 2);
      if (Math.abs(t - 0.5) < 0.03 || Math.abs(t - 0.75) < 0.03) tent.push([x, y]);
    }
  }
  g.ellipse(16, 13.5, 10.5, 9.5, 2);
  // casquette de capitaine
  g.rect(9, 1, 14, 4, 7);
  g.poly([[7.5, 5], [24.5, 5], [22, 7.5], [10, 7.5]], 7);
  g.outline(1);
  g.shade(2, 3, 4);
  g.shade(7, 7, 8, 1);
  g.rect(9, 4, 14, 1, 5);
  g.rect(15, 2, 2, 2, 9);
  for (const [x, y] of tent) g.set(x, y, 10);
  g.circle(9.5, 10.5, 1.2, 4);
  g.circle(23, 10, 1, 4);
  g.set(21, 18, 4);
  if (blink) {
    g.line(10, 14, 14, 14, 6);
    g.line(18, 14, 22, 14, 6);
  } else {
    g.circle(12, 14, 2.6, 5);
    g.circle(20, 14, 2.6, 5);
    g.rect(12, 14, 2, 2, 6);
    g.rect(20, 14, 2, 2, 6);
    g.set(11, 13, 5);
    g.set(19, 13, 5);
  }
  g.line(14, 18, 18, 18, 6);
  g.set(13, 17, 6);
  g.set(19, 17, 6);
  return g;
}
export function octoCanvas(scale = 4, blink = false): HTMLCanvasElement {
  return octoGrid(blink).toCanvas(OCTO_PAL, scale);
}

const CRAB_PAL = ['', '#141026', '#f0d8a8', '#c8a070', '#fff4d8', '#e8503a', '#a8301e', '#ffffff', '#141026', '#8a5a3a', '#ff8a70', '#f8d040'];
/** Bernard, bernard-l'ermite marchand, qui vit dans sa boutique-coquille. */
export function crabGrid(blink = false): Grid {
  const g = new Grid(32, 32);
  g.ellipse(19.5, 12.5, 10.5, 9.5, 2);
  g.poly([[24, 3.5], [30.5, 8], [27, 13]], 2);
  g.ellipse(13, 23, 9, 5.5, 5);
  g.ellipse(5, 19.5, 4.2, 3.6, 5);
  g.ellipse(23.5, 25, 3.2, 2.6, 5);
  g.rect(10, 14, 1, 6, 5);
  g.rect(15, 14, 1, 6, 5);
  g.circle(10.5, 13, 2.2, 7);
  g.circle(15.5, 13, 2.2, 7);
  for (const [x0, x1] of [[7, 5], [10, 9], [16, 17], [19, 21]]) g.line(x0, 27, x1, 30, 6);
  g.outline(1);
  g.shade(2, 3, 4);
  g.shade(5, 6, 10, 1);
  g.ring(19.5, 12.5, 6.5, 9);
  g.ring(20.5, 11.5, 3.5, 9);
  g.set(21, 11, 9);
  g.line(1, 19, 5, 19, 1);
  if (blink) {
    g.line(9, 13, 12, 13, 8);
    g.line(14, 13, 17, 13, 8);
  } else {
    g.rect(11, 12, 1, 2, 8);
    g.rect(16, 12, 1, 2, 8);
  }
  g.line(11, 24, 15, 24, 8);
  g.set(10, 23, 8);
  g.set(16, 23, 8);
  // petite pièce d'or : c'est un marchand
  g.circle(25.5, 21, 1.8, 11);
  return g;
}
export function crabCanvas(scale = 4, blink = false): HTMLCanvasElement {
  return crabGrid(blink).toCanvas(CRAB_PAL, scale);
}

// ---------------- Objets (16x16) ----------------
const ITEM_ART: Record<string, { keys: string; pal: string[]; rows: string[] }> = {
  cafe: {
    keys: '.kwWcCs',
    pal: ['', '#1c1424', '#ffffff', '#c8c8e0', '#7a4a2a', '#4a2a18', '#dfe6ff'],
    rows: [
      '................', '.....s...s......', '......s...s.....', '.....s...s......',
      '................', '..kkkkkkkkkk....', '..kcccccCCck....', '..kwwwwwwwWkkk..',
      '..kwwwwwwwWk.k..', '..kwwwwwwwWk.k..', '..kwwwwwwwWkkk..', '..kWwwwwwwWk....',
      '...kWWWWWWk.....', '..kkkkkkkkkkk...', '.kWWWWWWWWWWWk..', '..kkkkkkkkkkk...',
    ],
  },
  canard: {
    keys: '.kydoY',
    pal: ['', '#1c1424', '#f8d838', '#d8961c', '#f8902c', '#fff3a0'],
    rows: [
      '................', '......kkkk......', '.....kyyyyk.....', '....kyYyyyyk....',
      '....kyykyyykkk..', '....kyyyyyykook.', '.....kyyyyykkk..', '..k...kyyyk.....',
      '.kyk.kyyyyykk...', '.kyykyyyyyyyyk..', '.kyyyyyyyyyyyk..', '.kdyyyyyyyyyydk.',
      '..kdyyyyyyyyydk.', '...kddddddddk...', '....kkkkkkkk....', '................',
    ],
  },
  trycatch: {
    keys: '.kbBwy',
    pal: ['', '#1c1424', '#3a6be0', '#2443a0', '#ffffff', '#f8d040'],
    rows: [
      '................', '..kkkkkkkkkkkk..', '..kyyyyyyyyyyk..', '..kybbbbbbbbyk..',
      '..kybwbbbbwbyk..', '..kybwbbbbwbyk..', '..kywbbbbbbwyk..', '..kybwbbbbwbyk..',
      '..kybwbbbbwbyk..', '...kyBbbbbByk...', '...kyBBbbBByk...', '....kyBBBByk....',
      '.....kyBByk.....', '......kyyk......', '.......kk.......', '................',
    ],
  },
  // --- variantes marines (cartouche C) ---
  bulle: {
    keys: '.kbBw',
    pal: ['', '#1c1424', '#5fd8ff', '#2a8ab8', '#ffffff'],
    rows: [
      '................', '.....kkkkkk.....', '...kkbbbbbbkk...', '..kbbwwbbbbbbk..',
      '.kbbwwbbbbbbbbk.', '.kbwwbbbbbbbbbk.', 'kbbwbbbbbbbbbbbk', 'kbbbbbbbbbbbbbBk',
      'kbbbbbbbbbbbbbBk', 'kbbbbbbbbbbbbBBk', '.kbbbbbbbbbbBBk.', '.kbbbbbbbbBBBBk.',
      '..kbbbbBBBBBBk..', '...kkBBBBBBkk.k.', '.....kkkkkk..kwk', '..............k.',
    ],
  },
  coque: {
    keys: '.koO',
    pal: ['', '#1c1424', '#ffb070', '#d8783a'],
    rows: [
      '................', '......kkkk......', '....kkoooOkk....', '...koOoOoOoOk...',
      '..koOoOoOoOoOk..', '.koOoOoOoOoOoOk.', '.kOoOoOoOoOoOok.', 'koOoOoOoOoOoOoOk',
      'kOoOoOoOoOoOoOok', 'koOoOoOoOoOoOoOk', '.kOoOoOoOoOoOok.', '..kkoOoOoOoOkk..',
      '....kkOoOokk....', '.....kOOOOk.....', '.....kkkkkk.....', '................',
    ],
  },
  man: {
    keys: '.kgdlw',
    pal: ['', '#1c1424', '#8a90a8', '#10141c', '#5ee36a', '#ffffff'],
    rows: [
      '................', '.kkkkkkkkkkkkkk.', '.kggggggggggggk.', '.kgddddddddddgk.',
      '.kgdllldlllldgk.', '.kgddddddddddgk.', '.kgdlllllllldgk.', '.kgddddddddddgk.',
      '.kgdlllllddddgk.', '.kgddddddddddgk.', '.kgdllldwddddgk.', '.kgddddddddddgk.',
      '.kggggggggggggk.', '.kkkkkkkkkkkkkk.', '......kkkk......', '....kkggggkk....',
    ],
  },
  doc: {
    keys: '.kwWl',
    pal: ['', '#1c1424', '#f8f0d8', '#d8c8a0', '#6a6aa0'],
    rows: [
      '................', '...kkkkkkkkk....', '...kwwwwwwwkk...', '...kwllllwwWkk..',
      '...kwwwwwwwWWk..', '...kwlllllwwwk..', '...kwwwwwwwwwk..', '...kwllllllwwk..',
      '...kwwwwwwwwwk..', '...kwlllwwwwwk..', '...kwwwwwwwwwk..', '...kwllllllwwk..',
      '...kwwwwwwwwWk..', '...kWWWWWWWWWk..', '...kkkkkkkkkkk..', '................',
    ],
  },
};

export function itemCanvas(id: string, scale = 3): HTMLCanvasElement {
  const a = ITEM_ART[id];
  return fromRows(a.rows, a.keys).toCanvas(a.pal, scale);
}
export function itemURL(id: string, scale = 3): string {
  return gridURL(`item-${id}-${scale}`, () => itemCanvas(id, scale));
}

// ---------------- Icônes d'interface (8x8) ----------------
const ICONS: Record<string, { keys: string; pal: string[]; rows: string[] }> = {
  cursor: { keys: '.kw', pal: ['', '#1c1424', '#ffffff'], rows: ['kk......', 'kwk.....', 'kwwk....', 'kwwwk...', 'kwwwk...', 'kwwk....', 'kwk.....', 'kk......'] },
  down: { keys: '.kw', pal: ['', '#1c1424', '#ffffff'], rows: ['kkkkkkk.', 'kwwwwwk.', '.kwwwk..', '..kwk...', '...k....', '........', '........', '........'] },
  star: { keys: '.kyY', pal: ['', '#1c1424', '#f8d040', '#fff3a0'], rows: ['...kk...', '..kYyk..', 'kkkyyykk', 'kYyyyyyk', '.kyyyyk.', '.kyyyyk.', 'kyykkyyk', 'kkk..kkk'] },
  starOff: { keys: '.kyY', pal: ['', '#1c1424', '#3a3560', '#4c467a'], rows: ['...kk...', '..kYyk..', 'kkkyyykk', 'kYyyyyyk', '.kyyyyk.', '.kyyyyk.', 'kyykkyyk', 'kkk..kkk'] },
  heart: { keys: '.krRw', pal: ['', '#1c1424', '#f03c4c', '#a01e30', '#ffffff'], rows: ['.kk.kk..', 'krrkrrk.', 'krwrrRk.', 'krrrrRk.', '.krrRk..', '..kRk...', '...k....', '........'] },
  coin: { keys: '.kyYd', pal: ['', '#1c1424', '#f8d040', '#fff3a0', '#c08a18'], rows: ['..kkkk..', '.kyYYyk.', 'kyYyyydk', 'kyYdydyk', 'kyYdydyk', 'kyyyyydk', '.kyddddk', '..kkkk..'] },
  check: { keys: '.kg', pal: ['', '#1c1424', '#5ee36a'], rows: ['......kk', '.....kgk', 'kk..kgk.', 'kgkkgk..', '.kggk...', '..kk....', '........', '........'] },
  cross: { keys: '.kr', pal: ['', '#1c1424', '#ff5d5d'], rows: ['kk....kk', 'krk..krk', '.krkkrk.', '..krrk..', '..krrk..', '.krkkrk.', 'krk..krk', 'kk....kk'] },
  lock: { keys: '.kgG', pal: ['', '#1c1424', '#9aa0c8', '#5a6090'], rows: ['..kkkk..', '.k....k.', '.k....k.', 'kkkkkkkk', 'kggggggk', 'kgggGggk', 'kggggggk', 'kkkkkkkk'] },
};

export function iconURL(name: string, scale = 2): string {
  const a = ICONS[name];
  return gridURL(`ico-${name}-${scale}`, () => fromRows(a.rows, a.keys).toCanvas(a.pal, scale));
}

/** Déclare les icônes comme variables CSS (utilisées par .menu, .dialog…). */
export function installIcons(): void {
  const root = document.documentElement.style;
  for (const name of Object.keys(ICONS)) root.setProperty(`--ico-${name}`, `url(${iconURL(name)})`);
  const sheet = document.createElement('style');
  sheet.textContent = Object.keys(ICONS).map((n) => `.ico-${n}{background-image:var(--ico-${n})}`).join('\n');
  document.head.append(sheet);
  installWindowBorders();
}

/** Bordures de fenêtres 9-slice en SVG (pixels de 4px, coins en escalier). */
function installWindowBorders(): void {
  const mk = (k: string, w: string, g: string) => {
    const P = [
      '..KKK..', '.KWWWK.', 'KWGGGWK', 'KWG.GWK', 'KWGGGWK', '.KWWWK.', '..KKK..',
    ];
    const col: Record<string, string> = { K: k, W: w, G: g };
    let rects = '';
    P.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        const c = col[row[x]];
        if (c) rects += `<rect x='${x * 4}' y='${y * 4}' width='4' height='4' fill='${c}'/>`;
      }
    });
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' shape-rendering='crispEdges'>${rects}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };
  const root = document.documentElement.style;
  root.setProperty('--win-border-img', mk('#05040c', '#f4f4fb', '#8a93c8'));
  root.setProperty('--win-border-gold', mk('#05040c', '#ffe27a', '#b8860b'));
  root.setProperty('--win-border-dark', mk('#05040c', '#8a93c8', '#2a2f55'));
}
