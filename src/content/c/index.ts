// Cartouche C : « Les Abysses du Malloc ». Une plongée sous-marine jusqu'au Noyau.
import type { LanguagePack } from '../types';
import { C_HIGHLIGHT } from '../../engine/highlight';
import { Z1 } from './z1';
import { Z2 } from './z2';
import { Z3 } from './z3';
import { Z4 } from './z4';
import { Z5 } from './z5';
import { Z6 } from './z6';
import { Z7 } from './z7';
import { Z8 } from './z8';

export const C: LanguagePack = {
  id: 'c',
  name: 'C',
  title: 'LES ABYSSES DU MALLOC',
  subtitle: 'Plongée dans le C : printf, pointeurs, malloc et free, structures, bits… jusqu’au **Noyau** corrompu par le comportement indéfini.',
  ext: 'c',
  color: '#2a9ad8',
  available: true,
  highlight: C_HIGHLIGHT,
  theme: {
    mentor: { portrait: 'octo', name: 'Capitaine Octet', journal: 'JOURNAL DE BORD DU CAPITAINE' },
    merchant: {
      portrait: 'crab',
      name: 'Bernard',
      shop: 'LA COQUILLE DE BERNARD',
      shopDesc: 'Bulles d’oxygène, canards en plastique, coques blindées et pages de man.',
      hello: [
        'Bienvenue dans ma coquille ! Elle est allouée sur la pile, alors ne traîne pas trop.',
        'Ah, un plongeur ! J’ai de l’oxygène frais, mis en bouteille à −10 mètres.',
        'Entre, entre ! Ici, tout se paie en octets. Pas de crédit, pas de pointeur pendant.',
      ],
      bye: [
        'Bonne plongée ! Et souviens-toi : un malloc, un free.',
        'Reviens vite ! Je change souvent de coquille, mais je laisse toujours ma nouvelle adresse.',
        'À bientôt ! Et ne remonte pas trop vite : les paliers, c’est sérieux.',
      ],
    },
    hero: 'diver',
    music: { map: 'sea_map', battle: 'sea_battle', boss: 'sea_boss', calm: 'sea_calm' },
    // Lagon, Récif, Épave, Varech, Grottes du Tas, Cité engloutie, Cheminées, Fosse du Noyau
    bgm: {
      map: ['tropical', 'grasslands', 'catacombs', 'nights', 'mines', 'sneaking', 'evil', 'whispers'],
      battle: ['battle2', 'battle1', 'battle4', 'battle3', 'battle5', 'battle2', 'battle4', 'battle5'],
      boss: 'boss',
      final: 'apocalypse',
      shop: 'shop',
    },
    items: {
      cafe: { name: 'Bulle d’oxygène', desc: '+20 PV. Une grande inspiration avant de replonger.' },
      canard: { name: 'Canard en plastique', desc: 'Il flotte même à −11 000 m. Explique-lui ton code : il élimine des mauvaises réponses.' },
      trycatch: { name: 'Coque blindée', desc: 'Absorbe la prochaine attaque ennemie : 0 dégât.', badge: 'BLINDÉ' },
      doc: { name: 'Page de man', desc: 'Affiche un indice sur la question en cours. RTFM !' },
    },
    itemArt: { cafe: 'bulle', trycatch: 'coque', doc: 'man' },
    map: { water: ['#0e1a3e', '#08102a', '#3a6ab8', '#5fe8ff'], castle: 'sunken', shop: 'shell' },
    compile: {
      file: 'main.c',
      run: 'gcc -Wall -Wextra main.c && ./a.out',
      sanitize: 'gcc -fsanitize=address,undefined main.c && ./a.out',
    },
    credits: [
      ['MENTOR', 'Capitaine Octet, poulpe 8 bits'],
      ['BOUTIQUE', 'Bernard, bernard-l’ermite et brocanteur'],
      ['AUCUN OCTET N’A ÉTÉ PERDU', '(sauf ceux qu’on a oublié de free)'],
    ],
    tips: [
      'Astuce : relis la leçon du Capitaine avant de replonger.',
      'Astuce : la Bulle d’oxygène rend 20 PV en plein combat (touche TAB).',
      'Astuce : la Page de man donne un indice sur la question. RTFM !',
      'Astuce : chaque explication après une question est un trésor. Lis-la !',
    ],
  },
  zones: [Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8],
  intro: [
    'Ahoy, **{name}** ! Bienvenue à bord du **Nautile**. Je suis le **Capitaine Octet** : huit tentacules, huit bits, et pas un seul segfault… enfin, presque.',
    'Tout au fond de la **Fosse**, à −11 000 mètres, brille le **Noyau** : le cristal qui fait tourner tous les programmes C du monde. Il a été corrompu.',
    'Depuis, les **bugs des abysses** remontent : fuites de mémoire, pointeurs pendants, débordements de tampon… Il faut plonger jusqu’au Noyau pour le réparer.',
    'En C, pas de filet : pas de ramasse-miettes, pas d’exceptions. Juste toi et la mémoire. Chaque bonne réponse est une **attaque**. Chaque erreur… et le bug te mord !',
    'Avant chaque plongée, je te fais une leçon. Après chaque question, je t’explique la réponse. Lis bien : c’est comme ça qu’on remonte vivant.',
    'Commandes : **flèches** pour nager, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris et la manette marchent aussi.',
    'Combinaison étanche ? Bouteille pleine ? Alors on plonge ! **Par mes huit bits !**',
  ],
  ending: [
    'Tu as réussi, **{name}** ! Le **Noyau** brille à nouveau, et les abysses compilent sans un seul avertissement… même avec `-Wall -Wextra` !',
    'Formats, pointeurs, tas, structures, bits, macros : tu as tout traversé, du lagon jusqu’à la fosse. Par mes huit bits, quel plongeur !',
    'Tu peux replonger dans chaque niveau pour décrocher les 3 étoiles. Et d’autres cartouches attendent leur héros…',
  ],
};
