// Format des cartouches (langages). Ajouter un langage = écrire un LanguagePack.

export type QType = 'choice' | 'output' | 'bug' | 'fill' | 'order' | 'input';

/** Métadonnées lues par `npm run verify` (compilation réelle avec g++). */
export interface Verify {
  /** Sortie standard attendue (comparée après suppression des espaces finaux). */
  expect?: string;
  /** Le programme doit refuser de compiler. */
  compileError?: boolean;
  /** Le programme doit déclencher AddressSanitizer / UBSan à l'exécution. */
  sanitize?: boolean;
  /** Programme complet à vérifier à la place de `code` (questions conceptuelles). */
  program?: string;
  /** Pour `bug` : la ligne corrigée. Le programme corrigé doit compiler (et afficher `expect`). */
  fix?: string;
  /** Pour `choice` : le programme doit seulement compiler (comportement non déterministe). */
  compileOnly?: boolean;
  /**
   * Python : le programme doit s'arrêter sur cette exception (début de la dernière ligne du traceback,
   * « ZeroDivisionError: division by zero »). Avec `compileError`, l'erreur de syntaxe attendue.
   */
  raises?: string;
  /** Python : ce que l'utilisateur tape au clavier (lu par input()). */
  stdin?: string;
}

interface QBase {
  id: string;
  prompt: string;
  /** Code affiché. Sans `int main`, il est considéré comme le corps de main(). */
  code?: string;
  hint?: string;
  explain: string;
  verify?: Verify;
}

/** QCM classique ('choice') ou « Qu'affiche ce programme ? » ('output'). */
export interface ChoiceQ extends QBase {
  type: 'choice' | 'output';
  choices: string[];
  answer: number;
}

/** Cliquer la ligne fautive (numéro de ligne à partir de 1). */
export interface BugQ extends QBase {
  type: 'bug';
  code: string;
  answer: number;
}

/** Compléter le trou `___` du code. */
export interface FillQ extends QBase {
  type: 'fill';
  code: string;
  choices: string[];
  answer: number;
}

/** Remettre les lignes dans l'ordre (l'ordre donné est le bon). */
export interface OrderQ extends QBase {
  type: 'order';
  lines: string[];
}

/** Taper la sortie exacte. */
export interface InputQ extends QBase {
  type: 'input';
  answer: string[];
}

export type Question = ChoiceQ | BugQ | FillQ | OrderQ | InputQ;

export interface LessonPage {
  text: string;
  code?: string;
  /** Ce qu'affiche le programme : montré dans un petit terminal sous le code. */
  out?: string;
  /** L'exemple s'arrête sur cette erreur, affichée en rouge après la sortie (même format que `Verify.raises`). */
  err?: string;
}

export interface Level {
  id: string;
  name: string;
  lesson: LessonPage[];
  questions: Question[];
  /** Nombre de bonnes réponses nécessaires pour finir le niveau. */
  goal: number;
  /** Monstres rencontrés, dans l'ordre (le dernier encaisse les réponses restantes). */
  monsters: string[];
  boss?: { taunt: string[]; defeat: string[] };
}

export type Biome =
  | 'plains' | 'forest' | 'cave' | 'citadel' | 'swamp' | 'harbor' | 'snow' | 'volcano'
  // biomes sous-marins (cartouche C)
  | 'lagoon' | 'reef' | 'wreck' | 'kelp' | 'heap' | 'sunken' | 'vents' | 'trench'
  // jungle (cartouche Python)
  | 'clearing' | 'river' | 'canopy' | 'village' | 'ruins' | 'falls' | 'temple' | 'sanctum'
  // îles du ciel (cartouche JavaScript)
  | 'skyisle' | 'windmill' | 'bridges' | 'bazaar' | 'lighthouse' | 'workshop' | 'storm' | 'clocktower'
  // forge (cartouche Rust)
  | 'cour' | 'fonderie' | 'prets' | 'moules' | 'quai' | 'engrenages' | 'horloge' | 'reacteur';

export interface Zone {
  id: number;
  name: string;
  short: string;
  /** Étiquette affichée à la place de « ZONE n » (ex. « −300 M »). */
  tag?: string;
  biome: Biome;
  intro: string;
  levels: Level[];
}

export interface HighlightDef {
  keywords: string[];
  types: string[];
  lib: string[];
  lineComment: string;
  blockComment?: [string, string];
  preprocessor?: string;
  /** Rust : `'a` est une durée de vie, `nom!` une macro, `0..3` un intervalle. */
  rust?: boolean;
  /** Python : chaînes entre triples guillemets et préfixes collés aux guillemets (f"…", r"…"). */
  python?: boolean;
  /** JavaScript : gabarits entre accents graves (sur plusieurs lignes), nombres 1_000 et 10n. */
  js?: boolean;
}

export type ThemeItem = 'cafe' | 'canard' | 'trycatch' | 'doc';

/** Habillage d'une cartouche : personnages, musique, objets, carte… */
export interface Theme {
  mentor: { portrait: string; name: string; journal: string };
  merchant: { portrait: string; name: string; shop: string; shopDesc: string; hello: string[]; bye: string[] };
  hero: 'adventurer' | 'diver' | 'smith' | 'explorer' | 'aviator';
  /** Pistes du synthé maison (bande-son « SYNTHÉ MAISON »). */
  music?: Partial<Record<'map' | 'battle' | 'boss' | 'calm', string>>;
  /**
   * Musiques enregistrées (bande-son « MUSIQUES LIBRES ») : clés des fichiers de src/audio/music/.
   * `map` et `battle` : une piste par zone ; `final` : le boss de la dernière zone.
   */
  bgm?: { map: string[]; battle: string[]; boss: string; final: string; shop: string };
  /** Renomme les objets ; `badge` = texte du badge de protection active (trycatch). */
  items?: Partial<Record<ThemeItem, { name: string; desc: string; badge?: string }>>;
  /** Dessin d'icône à utiliser pour chaque objet (clé de ITEM_ART). */
  itemArt?: Partial<Record<ThemeItem, string>>;
  map: {
    /** Couleurs du « liquide » qui entoure la carte : base, profond, reflet, écume. */
    water: [string, string, string, string];
    castle: 'castle' | 'sunken';
    shop: 'house' | 'shell';
  };
  /** `script` : le programme s'exécute tel quel, sans main() ni compilation (Python, JavaScript). `node` : erreurs affichées comme Node. */
  compile: { file: string; run: string; sanitize: string; script?: boolean; node?: boolean };
  credits: [string, string][];
  tips: string[];
}

export interface LanguagePack {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  ext: string;
  color: string;
  available: boolean;
  zones: Zone[];
  highlight?: HighlightDef;
  theme?: Theme;
  intro: string[];
  ending: string[];
}
