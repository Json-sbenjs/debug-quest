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
        'Essuie tes palmes. Cette coquille est à louer, c’est écrit `0x7F` sur l’étiquette. Oui, la mienne aussi.',
        'Oxygène de surface, mis en bulle à moins dix. Celui d’en bas a un goût de `free`.',
        'On paie en octets, d’avance. La dernière ardoise pointait vers une adresse vide.',
      ],
      bye: [
        'Un `malloc`, un `free`. Moi, je rends toujours ma coquille avant d’en prendre une autre.',
        'Je déménage souvent. Si tu trouves la coquille vide, ne frappe pas : l’adresse est périmée.',
        'Remonte par paliers. Et garde le canard : à moins onze mille, il flotte encore.',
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
    '**{name}** ? **Capitaine Octet**. Compte mes bras : levé, c’est un ; baissé, c’est zéro. De gauche à droite, ça fait `01000011`. Un C. C’est comme ça que je signe.',
    'Voilà la carte. En haut, le lagon, moins dix. En bas, la **Fosse**, moins onze mille. Au fond de la Fosse, le **Noyau**. Il tourne encore, mais il répond n’importe quoi.',
    'Depuis, les **bugs** remontent. Les petits d’abord : formats, types, boucles. Les gros attendent plus bas, là où la carte s’arrête.',
    'En C, personne ne range derrière toi et personne ne crie quand ça casse. Une bonne réponse est une **attaque**. Une mauvaise, et le bug **mord** dans ta réserve d’air.',
    'Une leçon avant chaque plongée. Une explication après chaque question. Je parle peu, alors lis tout.',
    'Commandes : **flèches** pour nager, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris et la manette marchent aussi.',
    'Premier palier, dix mètres, fond de sable. Casque fermé ? On descend.',
  ],
  ending: [
    'Moins onze mille. Le **Noyau** répond juste, **{name}**. J’ai relancé avec `-Wall -Wextra`. Silence complet. Le bon silence.',
    'J’ai porté ton nom sur la carte, à côté de la dernière sonde. Au crayon, puis à l’encre. Je ne passe à l’encre que ce qui a été vérifié.',
    'Il manque encore des étoiles sur certains paliers. Et là-haut, sur la terre ferme, un canard cherche du monde pour la cartouche **C++**.',
  ],
};
