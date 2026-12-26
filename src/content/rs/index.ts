// Cartouche Rust : « La Forge du Borrow Checker ».
import type { LanguagePack } from '../types';
import { RS_HIGHLIGHT } from '../../engine/highlight';
import { Z1 } from './z1';
import { Z2 } from './z2';
import { Z3 } from './z3';
import { Z4 } from './z4';
import { Z5 } from './z5';
import { Z6 } from './z6';
import { Z7 } from './z7';
import { Z8 } from './z8';

export const RS: LanguagePack = {
  id: 'rs',
  name: 'RUST',
  title: 'LA FORGE DU BORROW CHECKER',
  subtitle: 'Une nuit dans la forge du Rust : possession, emprunts, `Option`, `Result`, traits, durées de vie… jusqu’au **Cœur `unsafe`**.',
  ext: 'rs',
  color: '#c85a3a',
  available: true,
  highlight: RS_HIGHLIGHT,
  theme: {
    mentor: { portrait: 'pince', name: 'Maître Pince', journal: 'REGISTRE DE MAÎTRE PINCE' },
    merchant: {
      portrait: 'escarbille',
      name: 'Escarbille',
      shop: 'LE SEAU D’ESCARBILLE',
      shopDesc: 'Eau froide, tabliers de cuir, canards en fonte et pages du Livre.',
      hello: [
        'Ne touche pas l’étagère du haut, elle est encore rouge. Celle du bas aussi. Regarde, c’est tout.',
        'Tu regardes ? C’est gratuit. Tu prends ? C’est à toi, et je ne l’ai plus. On est d’accord ?',
        'Une pièce, un propriétaire. Si tu veux la même que ton voisin, je dis `clone` et je compte deux fois.',
      ],
      bye: [
        'Ce qui est vendu est déplacé. Je ne m’en souviens déjà plus.',
        'Le canard est en fonte. Il ne flotte pas, mais il écoute aussi bien.',
        'Ferme la porte, tu fais tomber ma température.',
      ],
    },
    hero: 'smith',
    music: { map: 'forge_map', battle: 'forge_battle', boss: 'forge_boss', calm: 'forge_calm' },
    // Cour, Fonderie, Prêts, Moules, Quai, Engrenages, Horloge, Réacteur
    bgm: {
      map: ['workshop', 'steelmill', 'diamonds', 'mines', 'workshop', 'gears', 'diamonds', 'terminal'],
      battle: ['forge1', 'forge2', 'forge1', 'forge3', 'forge2', 'forge1', 'forge2', 'forge3'],
      boss: 'forgeboss',
      final: 'forgefinal',
      shop: 'shop',
    },
    items: {
      cafe: { name: 'Seau d’eau froide', desc: '+20 PV. Sur la tête, d’un coup. Ça fume un peu.' },
      canard: { name: 'Canard en fonte', desc: 'Quatre kilos. Explique-lui ton code : il élimine des mauvaises réponses.' },
      trycatch: { name: 'Tablier de cuir', desc: 'Absorbe la prochaine attaque ennemie : 0 dégât.', badge: 'TABLIER' },
      doc: { name: 'Page du Livre', desc: 'Affiche un indice sur la question en cours.' },
    },
    map: { water: ['#2a1410', '#160a0a', '#c8501e', '#ffb04a'], castle: 'castle', shop: 'house' },
    compile: { file: 'main.rs', run: 'rustc --edition 2024 main.rs && ./main', sanitize: 'rustc --edition 2024 main.rs && ./main' },
    credits: [
      ['MUSIQUES DE LA FORGE (CC0)', 'MintoDog · tamesu · Spring Spring · iamoneabe · HydroGene · Ruskerdax'],
      ['MENTOR', 'Maître Pince, crabe forgeron'],
      ['BOUTIQUE', 'Escarbille, qui ne vend jamais deux fois la même chose'],
      ['AUCUN EMPRUNT N’A ÉTÉ OUBLIÉ', '(il ne l’aurait pas permis)'],
    ],
    tips: [
      'Astuce : le message de rustc donne souvent la réparation. Lis-le jusqu’en bas.',
      'Astuce : le Seau d’eau froide rend 20 PV en plein combat (touche TAB).',
      'Astuce : demande-toi toujours qui possède la valeur, et jusqu’à quelle ligne.',
      'Astuce : relis la leçon de Maître Pince avant de rallumer le feu.',
    ],
  },
  zones: [Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8],
  intro: [
    'Refusé. La porte, **{name}** : tu l’as laissée ouverte derrière toi. Ferme. Voilà. **Maître Pince**. Je refuse beaucoup, mais je dis toujours pourquoi.',
    'Regarde le métal. **Blanc**, quelqu’un le possède. **Orange**, il est prêté. **Gris**, il a été donné, et tu n’y touches plus. Tout le Rust est là.',
    'Au centre de la forge, il y a un **Cœur**. Sur sa porte, un seul mot : `unsafe`. Il s’est remis à battre tout seul, et des bugs sortent des fours.',
    'Une bonne réponse, tu **frappes**. Une mauvaise, tu te brûles. Avant chaque four, une leçon. Après chaque question, une explication.',
    'Commandes : **flèches** pour marcher, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris et la manette marchent aussi.',
    'Prends une pince. Une seule. On commence par la cour.',
  ],
  ending: [
    'Il bat toujours, le **Cœur**. Lentement. Tu ne l’as pas éteint, **{name}** : tu as mis une porte autour, et tu as écrit pourquoi elle tient. C’est ça, le métier.',
    'J’ai cherché quelque chose à te refuser. J’ai relu deux fois. Tiens, prends mon marteau. Non : je te le **donne**. Je ne l’ai plus.',
    'Il reste des étoiles à forger dans certaines salles. Et si tu croises un canard ou un poulpe, dis-leur que chez moi, on ne libère rien à la main.',
  ],
};
