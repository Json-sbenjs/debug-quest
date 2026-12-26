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
        'RAMette, huit gigas, au service du Royaume. La tasse sur l’enseigne fume toute seule. Tu devines le produit phare.',
        'Essuie l’herbe de tes bottes. Et ne coupe pas le courant : j’oublie tout, même ce que tu me dois.',
        'Tout est en rayon, sauf les points-virgules. Le Gluant est passé ce matin.',
      ],
      bye: [
        'Un `new`, un `delete`. C’est gravé au-dessus de la porte, tu l’as lu en entrant ?',
        'Le café se boit chaud et le canard ne se boit pas. On me l’a demandé.',
        'Si tu croises le Roi, dis-lui qu’il me doit un octet. Il dit que ça ne rentre plus.',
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
    'Approche, **{name}**. **Professeur Coin**, docteur en bugs du Royaume. Je lis les programmes, et je flotte. Le bonnet carré est d’origine.',
    'Ici, chaque **bug** porte sa faute sur lui. Un serpent en rond qui mord sa queue ? C’est un `while(true)`. Regarde bien la bête, et tu sais déjà où frapper, coin.',
    'On se bat avec des réponses. Une bonne réponse est une **attaque**. Une mauvaise, et le bug te **mord**. La barre rouge en haut à gauche, c’est ce qu’il te reste.',
    'Avant chaque niveau, une leçon. Après chaque question, je t’explique la réponse, surtout quand tu l’as ratée.',
    'Commandes : **flèches** pour bouger, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris marche aussi, et même une manette !',
    'Au bout de la prairie, le **Roi Overflow** porte un compteur en guise de couronne. Il est plein, et la dernière roue tremble déjà. Va voir ça de près, coin.',
  ],
  ending: [
    'Le **Comportement Indéfini** est tombé, **{name}**. J’ai voulu le dessiner pour le grimoire : chaque fois que je lève la plume, il a une autre forme. Pas étonnant que personne n’ait su le décrire.',
    'Le Royaume compile, sans un avertissement. J’ai vérifié deux fois avec `-Wall`. J’ai laissé une page blanche à ton nom dans le grimoire. Les taches de café sont de RAMette.',
    'Il reste des étoiles à prendre dans les niveaux déjà faits. Et sous la ligne d’eau, il y a la cartouche **C**. Demande le Capitaine Octet, dis que tu viens de la part du canard.',
  ],
};
