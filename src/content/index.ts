// Registre des cartouches. Pour ajouter un langage : créer un LanguagePack et l'ajouter ici.
import type { LanguagePack } from './types';
import { CPP } from './cpp';
import { C } from './c';

const soon = (id: string, name: string, title: string, subtitle: string, color: string): LanguagePack => ({
  id, name, title, subtitle, color, ext: id, available: false, zones: [], intro: [], ending: [],
});

export const PACKS: LanguagePack[] = [
  CPP,
  C,
  soon('py', 'PYTHON', 'LE SERPENT D’INDENTATION', 'Listes, dictionnaires, compréhensions… et des espaces qui comptent.', '#2f8a5a'),
  soon('js', 'JS', 'LES CHRONIQUES DE L’ASYNC', 'Promesses, closures et le mystérieux `this`.', '#c8a02a'),
  soon('rs', 'RUST', 'LA FORGE DU BORROW CHECKER', 'Possession, emprunts et durées de vie.', '#c85a3a'),
];

export function packById(id: string): LanguagePack {
  return PACKS.find((p) => p.id === id) ?? PACKS[0];
}
