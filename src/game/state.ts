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
}

const SAVE_KEY = 'debugquest.save.v1';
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
  settings: Settings = { master: 0.8, music: 0.6, sfx: 0.7, soundtrack: 'files', text: 1, crt: true };
  lang = 'cpp';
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
    if (s) this.settings = { ...this.settings, ...s };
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
    const base = GameState.fresh(s.name);
    this.save = { ...base, ...s, items: { ...base.items, ...s.items }, stats: { ...base.stats, ...s.stats } };
    this.sessionStart = performance.now();
    return true;
  }

  newGame(name: string): void {
    this.save = GameState.fresh(name || 'HÉROS');
    this.sessionStart = performance.now();
    this.persist();
  }

  /** Écrit la sauvegarde (et cumule le temps de jeu). */
  persist(): boolean {
    const now = performance.now();
    this.save.stats.playMs += now - this.sessionStart;
    this.sessionStart = now;
    return writeJSON(SAVE_KEY, this.save);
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
