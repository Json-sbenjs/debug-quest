// Cartouche Python : « La Jungle de l'Indentation ». Une expédition jusqu'au Temple du Zen.
// Reprise de l’ancienne version (2026-12-23). Ouverte le 2026-12-26, ses 8 zones sont dessinées.
import type { LanguagePack } from '../types';
import { PY_HIGHLIGHT } from '../../engine/highlight';
import { Z1 } from './z1';
import { Z2 } from './z2';
import { Z3 } from './z3';
import { Z4 } from './z4';
import { Z5 } from './z5';
import { Z6 } from './z6';
import { Z7 } from './z7';
import { Z8 } from './z8';

export const PY: LanguagePack = {
  id: 'py',
  name: 'PYTHON',
  title: 'LA JUNGLE DE L’INDENTATION',
  subtitle: 'Expédition en Python : variables, listes, dictionnaires, fonctions, exceptions, objets… jusqu’au **Temple du Zen**, gardé par le Verrou Global.',
  ext: 'py',
  color: '#2f8a5a',
  available: true,
  highlight: PY_HIGHLIGHT,
  theme: {
    mentor: { portrait: 'python', name: 'Monty', journal: 'CARNET D’EXPÉDITION DE MONTY' },
    merchant: {
      portrait: 'parrot',
      name: 'Coco',
      shop: 'LE COMPTOIR DE COCO',
      shopDesc: 'Noix de coco, canards en plastique, blocs try/except et appels à help().',
      hello: [
        'Bienvenue ! Bienvenue ! Coco répète tout, mais Coco ne fait pas crédit !',
        'Un explorateur ! Coco a des noix de coco toutes fraîches, cueillies à la main… enfin, au bec.',
        'Entre, entre ! Ici on paie en octets. Coco répète : en octets !',
      ],
      bye: [
        'Bonne route ! Et garde tes quatre espaces bien alignés ! Coco répète : quatre !',
        'Reviens vite ! Coco garde ta place… dans une liste, à la fin, avec append.',
        'À bientôt ! Et si un bug te pique : try, except, et on repart !',
      ],
    },
    hero: 'explorer',
    music: { map: 'jungle_map', battle: 'jungle_battle', boss: 'jungle_boss', calm: 'jungle_calm' },
    // Clairière, Fleuve, Canopée, Village, Ruines, Cascades, Temple, Sanctuaire
    bgm: {
      map: ['tropical', 'grasslands', 'nights', 'sneaking', 'catacombs', 'mines', 'witch', 'whispers'],
      battle: ['battle1', 'battle2', 'battle3', 'battle4', 'battle5', 'battle1', 'battle3', 'battle5'],
      boss: 'boss',
      final: 'apocalypse',
      shop: 'shop',
    },
    items: {
      cafe: { name: 'Noix de coco', desc: '+20 PV. Fraîche, sucrée, et sans exception.' },
      canard: { name: 'Canard en plastique', desc: 'Même dans la jungle, il écoute. Explique-lui ton code : il élimine des mauvaises réponses.' },
      trycatch: { name: 'Bloc try/except', desc: 'Rattrape la prochaine attaque ennemie : 0 dégât.', badge: 'EXCEPT' },
      doc: { name: 'Appel à help()', desc: 'Affiche un indice sur la question en cours. La doc est dans l’interpréteur !' },
    },
    itemArt: { cafe: 'coco', trycatch: 'feuille', doc: 'parchemin' },
    map: { water: ['#1e6a5a', '#134a40', '#4aa88a', '#c8f0d0'], castle: 'castle', shop: 'house' },
    compile: {
      file: 'main.py',
      run: 'python3 main.py',
      sanitize: 'python3 -X dev main.py',
      script: true,
    },
    credits: [
      ['MENTOR', 'Monty, python sage et un peu myope'],
      ['BOUTIQUE', 'Coco, perroquet et commerçant (il répète)'],
      ['AUCUNE TABULATION N’A ÉTÉ MÉLANGÉE', '(avec des espaces, en tout cas)'],
    ],
    tips: [
      'Astuce : relis la leçon de Monty avant chaque étape de l’expédition.',
      'Astuce : la Noix de coco rend 20 PV en plein combat (touche TAB).',
      'Astuce : help() donne un indice sur la question. Python a sa doc intégrée !',
      'Astuce : chaque explication après une question vaut de l’or. Lis-la !',
    ],
  },
  zones: [Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8],
  intro: [
    'Sssalut, **{name}** ! Bienvenue dans la **Jungle de l’Indentation**. Je suis **Monty**, le vieux python qui garde ces sentiers. Un peu myope, mais jamais perdu.',
    'Au cœur de la jungle se dresse le **Temple du Zen**. On y gardait une tablette sacrée, la sagesse de Python : « Beau vaut mieux que laid. Simple vaut mieux que compliqué. »',
    'Mais le **Verrou Global** s’est emparé du temple. Depuis, les **bugs de la jungle** pullulent : erreurs d’indentation, exceptions sauvages, listes qui changent dans ton dos…',
    'Ici, pas d’accolades ni de points-virgules : c’est **l’indentation** qui structure le code. Quatre espaces, toujours alignés. Chaque bonne réponse est une **attaque**. Chaque erreur… et le bug te pique !',
    'Avant chaque étape, je te fais une leçon. Après chaque question, je t’explique la réponse. Lis bien : c’est comme ça qu’on traverse la jungle sans se perdre.',
    'Commandes : **flèches** pour marcher, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris et la manette marchent aussi.',
    'Chapeau sur la tête ? Sac sur le dos ? Alors en route ! **Sssimple vaut mieux que compliqué !**',
  ],
  ending: [
    'Tu as réussi, **{name}** ! Le **Verrou Global** est brisé, et la tablette du Zen brille à nouveau au sommet du temple.',
    'Variables, listes, dictionnaires, fonctions, exceptions, classes, générateurs… Tu as traversé toute la jungle. Par mes écailles, quel explorateur !',
    'Tu peux refaire chaque niveau pour décrocher les 3 étoiles. Et souviens-toi : `import this`. Le Zen de Python t’accompagnera partout.',
  ],
};
