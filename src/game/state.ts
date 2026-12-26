// État du joueur, inventaire, progression, sauvegarde (localStorage).

export type ItemId = 'cafe' | 'canard' | 'trycatch' | 'doc';

export interface ItemDef {
  id: ItemId;
  name: string;
  price: number;
  desc: string;
}

export const ITEMS: Record<ItemId, ItemDef> = {
  cafe: { id: 'cafe', name: 'Café serré', price: 20, desc: 'Rend 20 PV. Le carburant officiel du développeur.' },
  canard: { id: 'canard', name: 'Canard en plastique', price: 40, desc: 'Explique-lui ton code : il élimine des mauvaises réponses.' },
  trycatch: { id: 'trycatch', name: 'Bloc try/catch', price: 30, desc: 'Rattrape la prochaine attaque ennemie : 0 dégât.' },
  doc: { id: 'doc', name: 'Page de doc', price: 15, desc: 'Affiche un indice sur la question en cours.' },
};
export const ITEM_ORDER: ItemId[] = ['cafe', 'canard', 'trycatch', 'doc'];

export interface LangProgress {
  pos: number;
  cleared: Record<string, number>;
  lessons: string[];
  finished?: boolean;
}

export interface Stats {
  correct: number;
  wrong: number;
  bestCombo: number;
  playMs: number;
  wins: number;
  crits: number;
}

export interface SaveData {
  v: 1;
  name: string;
  lvl: number;
  xp: number;
  hp: number;
  maxHp: number;
  gold: number;
  items: Record<ItemId, number>;
  langs: Record<string, LangProgress>;
  stats: Stats;
  bugdex: Record<string, number>;
  created: number;
}

export interface Settings {
  /** Volume général (0 à 1). */
  master: number;
  music: number;
  sfx: number;
  /** Bande-son : musiques et bruitages libres enregistrés, ou synthé maison. */
  soundtrack: 'files' | 'synth';
  text: 0 | 1 | 2;
  crt: boolean;
  /** Version de l'habillage : à la refonte graphique, l'effet cathodique est coupé une fois. */
  look?: number;
}

const SAVE_KEY = 'debugquest.save.v1';
/** La partie de test vit à part : elle ne touche jamais à la vraie sauvegarde. */
const TEST_KEY = 'debugquest.test.v1';
const SETTINGS_KEY = 'debugquest.settings.v1';

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function writeJSON(key: string, v: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
}

export function xpForNext(lvl: number): number {
  return 40 + lvl * 30;
}

class GameState {
  save: SaveData = GameState.fresh('HÉROS');
  settings: Settings = { master: 0.8, music: 0.6, sfx: 0.7, soundtrack: 'files', text: 1, crt: false, look: 2 };
  lang = 'cpp';
  /** Vrai pendant la partie de test (tout est déjà terminé). */
  test = false;
  private sessionStart = performance.now();

  static fresh(name: string): SaveData {
    return {
      v: 1,
      name,
      lvl: 1,
      xp: 0,
      hp: 30,
      maxHp: 30,
      gold: 30,
      items: { cafe: 2, canard: 1, trycatch: 0, doc: 1 },
      langs: {},
      stats: { correct: 0, wrong: 0, bestCombo: 0, playMs: 0, wins: 0, crits: 0 },
      bugdex: {},
      created: Date.now(),
    };
  }

  loadSettings(): void {
    const s = readJSON<Partial<Settings>>(SETTINGS_KEY);
    if (s) this.settings = { ...this.settings, ...s, ...(s.look === 2 ? {} : { crt: false, look: 2 }) };
  }
  saveSettings(): void {
    writeJSON(SETTINGS_KEY, this.settings);
  }

  hasSave(): boolean {
    return readJSON<SaveData>(SAVE_KEY) !== null;
  }

  load(): boolean {
    const s = readJSON<SaveData>(SAVE_KEY);
    if (!s || s.v !== 1) return false;
    this.test = false;
    const base = GameState.fresh(s.name);
    this.save = { ...base, ...s, items: { ...base.items, ...s.items }, stats: { ...base.stats, ...s.stats } };
    this.sessionStart = performance.now();
    return true;
  }

  /** Partie de test : tous les niveaux à 3 étoiles, bugdex plein, de quoi encaisser et acheter. */
  testGame(levels: Record<string, string[]>, zones: Record<string, number>, bugs: string[]): void {
    this.test = true;
    const s = GameState.fresh('TEST');
    Object.assign(s, { lvl: 30, hp: 999, maxHp: 999, gold: 9999, items: { cafe: 9, canard: 9, trycatch: 9, doc: 9 } });
    for (const [lang, ids] of Object.entries(levels)) {
      s.langs[lang] = {
        pos: 0,
        cleared: Object.fromEntries(ids.map((id) => [id, 3])),
        lessons: [...ids, ...Array.from({ length: zones[lang] }, (_, i) => `zone:${i}`)],
        finished: true,
      };
    }
    for (const id of bugs) s.bugdex[id] = 1;
    this.save = s;
    this.sessionStart = performance.now();
    this.persist();
  }

  newGame(name: string): void {
    this.test = false;
    this.save = GameState.fresh(name || 'HÉROS');
    this.sessionStart = performance.now();
    this.persist();
  }

  /** Écrit la sauvegarde (et cumule le temps de jeu). */
  persist(): boolean {
    const now = performance.now();
    this.save.stats.playMs += now - this.sessionStart;
    this.sessionStart = now;
    return writeJSON(this.test ? TEST_KEY : SAVE_KEY, this.save);
  }

  peek(): SaveData | null {
    return readJSON<SaveData>(SAVE_KEY);
  }

  progress(lang = this.lang): LangProgress {
    let p = this.save.langs[lang];
    if (!p) {
      p = { pos: 0, cleared: {}, lessons: [] };
      this.save.langs[lang] = p;
    }
    return p;
  }

  /** Ajoute de l'XP ; renvoie le nombre de niveaux gagnés. */
  addXp(n: number): number {
    const s = this.save;
    s.xp += n;
    let ups = 0;
    while (s.xp >= xpForNext(s.lvl)) {
      s.xp -= xpForNext(s.lvl);
      s.lvl++;
      s.maxHp += 4;
      ups++;
    }
    if (ups) s.hp = s.maxHp;
    return ups;
  }

  heal(n: number): number {
    const s = this.save;
    const before = s.hp;
    s.hp = Math.min(s.maxHp, s.hp + n);
    return s.hp - before;
  }

  playTime(): number {
    return this.save.stats.playMs + (performance.now() - this.sessionStart);
  }
}

export const game = new GameState();
