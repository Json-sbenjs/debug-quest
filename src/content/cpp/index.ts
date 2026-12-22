// Cartouche C++ : « Le Royaume du C++ ».
import type { LanguagePack } from '../types';
import { CPP_HIGHLIGHT } from '../../engine/highlight';
import { Z1 } from './z1';
import { Z2 } from './z2';
import { Z3 } from './z3';
import { Z4 } from './z4';
import { Z5 } from './z5';
import { Z6 } from './z6';
import { Z7 } from './z7';
import { Z8 } from './z8';

export const CPP: LanguagePack = {
  id: 'cpp',
  name: 'C++',
  title: 'LE ROYAUME DU C++',
  subtitle: 'Des bases au C++ moderne : pointeurs, classes, STL, templates… et le redoutable **Comportement Indéfini**.',
  ext: 'cpp',
  color: '#3a6be0',
  available: true,
  highlight: CPP_HIGHLIGHT,
  theme: {
    mentor: { portrait: 'duck', name: 'Prof. Coin', journal: 'GRIMOIRE DU PROF. COIN' },
    merchant: {
      portrait: 'ram',
      name: 'RAMette',
      shop: 'BOUTIQUE DE RAMETTE',
      shopDesc: 'Cafés serrés, canards en plastique et blocs try/catch.',
      hello: [
        'Bienvenue chez RAMette ! Ici on vend de la mémoire vive… et surtout du café.',
        "Salut, l’aventurier ! Mes prix sont alloués dynamiquement, mais jamais libérés.",
        'Entre, entre ! Tout est en stock, sauf les points-virgules : ils partent trop vite.',
      ],
      bye: [
        "Reviens quand tu veux ! Et n’oublie pas : un new, un delete.",
        'Merci ! Bonne chasse aux bugs !',
        'À bientôt ! Garde toujours un café sous la main.',
      ],
    },
    hero: 'adventurer',
    // Prairie, Forêt, Grottes, Citadelle, Marais, Port, Tour des Templates, Volcan
    bgm: {
      map: ['grasslands', 'nights', 'mines', 'military', 'witch', 'tropical', 'sneaking', 'evil'],
      battle: ['battle1', 'battle2', 'battle3', 'battle4', 'battle5', 'battle2', 'battle3', 'battle5'],
      boss: 'boss',
      final: 'apocalypse',
      shop: 'shop',
    },
    map: { water: ['#3a74d6', '#2c5cbe', '#82bafa', '#d2ecff'], castle: 'castle', shop: 'house' },
    compile: {
      file: 'main.cpp',
      run: 'g++ -std=c++20 main.cpp && ./a.out',
      sanitize: 'g++ -fsanitize=address,undefined main.cpp && ./a.out',
    },
    credits: [
      ['MENTOR', 'Professeur Coin, canard diplômé'],
      ['BOUTIQUE', 'RAMette, barrette de 8 Go'],
      ['AUCUN POINTEUR N’A ÉTÉ MALTRAITÉ', '(sauf ceux du Spectre Nul)'],
    ],
    tips: [
      'Astuce : relis la leçon du niveau avant de retenter.',
      'Astuce : le Café serré rend 20 PV en plein combat (touche TAB).',
      'Astuce : le Canard en plastique élimine des mauvaises réponses.',
      'Astuce : chaque explication après une question vaut de l’or. Lis-la !',
    ],
  },
  zones: [Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8],
  intro: [
    'Coin ! Bienvenue, **{name}** ! Je suis le **Professeur Coin**, canard en plastique diplômé en débogage.',
    'Le Royaume du C++ est envahi par les **BUGS** : segfaults, fuites de mémoire, comportements indéfinis… Les compilateurs en tremblent.',
    'Pour les vaincre, il faut comprendre le code. Chaque bonne réponse est une **attaque**. Chaque erreur… et le bug te mord !',
    'Avant chaque niveau, je te donne une petite leçon. Après chaque question, je t’explique la réponse. Lis bien : c’est là qu’on apprend !',
    'Commandes : **flèches** pour bouger, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris marche aussi, et même une manette !',
    'Le Roi Overflow et ses sbires t’attendent au bout de la prairie. En route, coin coin !',
  ],
  ending: [
    'Tu l’as fait, **{name}** ! Le **Comportement Indéfini** est vaincu, et le Royaume du C++ compile à nouveau sans un seul avertissement !',
    'Des bases aux templates, des pointeurs au C++ moderne : tu as tout traversé. Je suis fier de toi, coin !',
    'Tu peux rejouer chaque niveau pour décrocher les 3 étoiles… et d’autres mondes attendent leur héros. Essaie donc la cartouche **C** : une plongée dans les Abysses du Malloc !',
  ],
};
