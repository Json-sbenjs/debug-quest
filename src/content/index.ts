// Registre des cartouches. Pour ajouter un langage : créer un LanguagePack et l'ajouter ici.
import type { LanguagePack } from './types';
import { CPP } from './cpp';
import { C } from './c';
import { PY } from './py';
import { RS } from './rs';
import { JS } from './js';

export const PACKS: LanguagePack[] = [
  CPP,
  C,
  RS,
  PY,
  JS,
];

export function packById(id: string): LanguagePack {
  return PACKS.find((p) => p.id === id) ?? PACKS[0];
}
