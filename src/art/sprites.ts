// Personnages, objets et icônes : simples accès aux dessins de la cartouche en cours.
import { currentPack } from '../game/theme';
import { artImg, artURL } from './px';

/** Personnages non joueurs. */
const NPC_ART: Record<string, string> = { duck: 'cpp/coin', ram: 'cpp/ramette', octo: 'c/octet', crab: 'c/bernard', pince: 'rs/pince', escarbille: 'rs/escarbille', python: 'py/monty', parrot: 'py/coco', owl: 'js/tictac', pigeon: 'js/pepin' };

export const isNpc = (id: string): boolean => id in NPC_ART;

export function npcImg(id: string, w: number, h: number): HTMLElement {
  return artImg(NPC_ART[id], w, h);
}

export function heroImg(w: number, h: number): HTMLElement {
  return artImg(`${currentPack().id}/heros`, w, h);
}

/** Adresse du dessin d'un objet (chaque cartouche a le sien). */
export function itemURL(id: string): string {
  return artURL(`${currentPack().id}/o-${id}`);
}

const ICONS = ['cursor', 'down', 'star', 'starOff', 'heart', 'coin', 'check', 'cross', 'lock'];

/** Publie les icônes en variables CSS : --ico-star, --ico-coin… */
export function installIcons(): void {
  const css: string[] = [];
  for (const n of ICONS) {
    document.documentElement.style.setProperty(`--ico-${n}`, `url("${artURL(`commun/i-${n}`)}")`);
    css.push(`.ico-${n}{background-image:var(--ico-${n})}`);
  }
  const st = document.createElement('style');
  st.textContent = css.join('\n');
  document.head.append(st);
}
