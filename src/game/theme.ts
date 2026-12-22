// Accès à l'habillage de la cartouche en cours (mentor, marchand, musique, objets…).
import type { LanguagePack, Theme } from '../content/types';
import { packById } from '../content';
import { game, ITEMS, type ItemId } from './state';

export function currentPack(): LanguagePack {
  return packById(game.lang);
}

export function theme(): Theme {
  return currentPack().theme ?? packById('cpp').theme!;
}

/** Nom de piste du synthé maison, éventuellement remplacé par la cartouche. */
export function track(name: 'map' | 'battle' | 'boss' | 'calm'): string {
  return theme().music?.[name] ?? name;
}

export type BgmKind =
  | 'title' | 'intro' | 'map' | 'battle' | 'boss' | 'final' | 'shop'
  | 'victory' | 'bossvictory' | 'gameover' | 'ending' | 'lesson';

/**
 * Musique à jouer pour un moment du jeu, au format « fichier|synthé » attendu par audio.music() :
 * le moteur choisit le fichier ou le synthé selon la bande-son réglée dans les options.
 * `zone` : index de la zone (0 à 7) pour la carte et les combats.
 */
export function bgm(kind: BgmKind, zone = 0): string {
  const b = theme().bgm;
  const pick = (file: string | undefined, synth: string) => (file !== undefined ? `${file}|${synth}` : synth);
  switch (kind) {
    case 'title': return 'title|title';
    case 'victory': return 'victory|victory';
    case 'bossvictory': return 'victory|fanfare';
    case 'gameover': return '|gameover';
    case 'ending': return 'victory|title';
    // l'histoire de la cartouche se raconte sur la musique de la première zone, qui continue sur la carte
    case 'intro': return pick(b?.map[0], track('calm'));
    case 'shop': return pick(b?.shop, track('calm'));
    case 'map': return pick(b?.map[zone], track('map'));
    // pendant une leçon, la musique de la zone continue (le synthé passe sur sa piste calme)
    case 'lesson': return pick(b?.map[zone], track('calm'));
    case 'battle': return pick(b?.battle[zone], track('battle'));
    case 'boss': return pick(b?.boss, track('boss'));
    case 'final': return pick(b?.final ?? b?.boss, track('boss'));
  }
}

export function itemName(id: ItemId): string {
  return theme().items?.[id]?.name ?? ITEMS[id].name;
}

/** Icône de l'objet, selon l'habillage de la cartouche. */
export function itemArt(id: ItemId): string {
  return theme().itemArt?.[id] ?? id;
}

export function itemDesc(id: ItemId): string {
  return theme().items?.[id]?.desc ?? ITEMS[id].desc;
}

/** « ZONE 3 » ou l'étiquette propre à la cartouche (« −300 M »…). */
export function zoneLabel(z: number): string {
  return currentPack().zones[z]?.tag ?? `ZONE ${z + 1}`;
}
