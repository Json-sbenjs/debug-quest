// Cartouche JavaScript : « Les Chroniques de l'Async ». Un voyage d'île en île jusqu'à la Grande Horloge.
import type { LanguagePack } from '../types';
import { JS_HIGHLIGHT } from '../../engine/highlight';
import { Z1 } from './z1';
import { Z2 } from './z2';
import { Z3 } from './z3';
import { Z4 } from './z4';
import { Z5 } from './z5';
import { Z6 } from './z6';
import { Z7 } from './z7';
import { Z8 } from './z8';

export const JS: LanguagePack = {
  id: 'js',
  name: 'JS',
  title: 'LES CHRONIQUES DE L’ASYNC',
  subtitle: 'Des variables à async/await, d’île volante en île volante… jusqu’à la **Grande Horloge** des événements.',
  ext: 'js',
  color: '#c8a02a',
  available: true,
  highlight: JS_HIGHLIGHT,
  theme: {
    mentor: { portrait: 'owl', name: 'Tic-Tac', journal: 'CHRONIQUES DE TIC-TAC' },
    merchant: {
      portrait: 'pigeon',
      name: 'Pépin',
      shop: 'LE RELAIS DE PÉPIN',
      shopDesc: 'Barbes à papa, canards en plastique, parachutes try/catch et console.log().',
      hello: [
        'Roucou ! Bienvenue au relais ! Ta commande est… en attente. Je plaisante !',
        'Roucou ! Ici, tout se paie en octets. Et je livre en asynchrone : c’est promis !',
        'Entre, entre ! J’ai des parachutes tout neufs, et quelques promesses pas encore tenues.',
      ],
      bye: [
        'Roucou ! Bon vol ! Et n’oublie pas ton await.',
        'À bientôt ! Je te rends la monnaie… dans un callback.',
        'Bon vent ! Et si tu tombes : try, catch, et on repart !',
      ],
    },
    hero: 'aviator',
    music: { map: 'sky_map', battle: 'sky_battle', boss: 'sky_boss', calm: 'sky_calm' },
    // Îlots, Moulins, Ponts, Bazar, Phare, Atelier, Tempête, Grande Horloge
    bgm: {
      map: ['sunshine', 'hometown', 'airship', 'bazaar', 'childhood', 'steampunk', 'army', 'clocktower'],
      battle: ['sky1', 'sky2', 'sky1', 'sky2', 'sky1', 'sky2', 'sky3', 'sky3'],
      boss: 'skyboss',
      final: 'skyfinal',
      shop: 'shop',
    },
    items: {
      cafe: { name: 'Barbe à papa', desc: '+20 PV. Un petit nuage sucré, cueilli à 2 000 mètres.' },
      canard: { name: 'Canard en plastique', desc: 'Même en plein ciel, il écoute. Explique-lui ton code : il élimine des mauvaises réponses.' },
      trycatch: { name: 'Parachute try/catch', desc: 'Rattrape la prochaine attaque ennemie : 0 dégât.', badge: 'CATCH' },
      doc: { name: 'console.log()', desc: 'Affiche un indice sur la question en cours. Le débogueur préféré des développeurs JS !' },
    },
    itemArt: { cafe: 'barbe', trycatch: 'parachute', doc: 'console' },
    map: { water: ['#5aa8e8', '#4a94dc', '#d8ecfc', '#ffffff'], castle: 'castle', shop: 'house' },
    compile: {
      file: 'main.js',
      run: 'node main.js',
      sanitize: 'node main.js',
      script: true,
      node: true,
    },
    credits: [
      ['MUSIQUES DU CIEL (CC0)', 'Aureolus_Omicron · bertsz · KiluaBoy · MintoDog · HydroGene · Emma_MA'],
      ['MENTOR', 'Tic-Tac, chouette mécanique et horlogère'],
      ['BOUTIQUE', 'Pépin, pigeon voyageur (livraison asynchrone)'],
      ['AUCUNE PROMESSE N’A ÉTÉ ROMPUE', '(elles ont toutes été tenues… ou rejetées proprement)'],
    ],
    tips: [
      'Astuce : relis la leçon de Tic-Tac avant chaque envol.',
      'Astuce : la Barbe à papa rend 20 PV en plein combat (touche TAB).',
      'Astuce : console.log() donne un indice sur la question. Le débogage à l’ancienne !',
      'Astuce : chaque explication après une question est un trésor. Lis-la !',
    ],
  },
  zones: [Z1, Z2, Z3, Z4, Z5, Z6, Z7, Z8],
  intro: [
    'Tic, tac… Bonjour, **{name}** ! Je suis **Tic-Tac**, la chouette mécanique qui veille sur la **Grande Horloge**, tout là-haut, au sommet de l’archipel céleste.',
    'C’est elle qui cadence la **boucle d’événements** : chaque tic lance une tâche, chaque tac tient une promesse. Mais elle s’est déréglée, et un être étrange s’est glissé dans ses rouages : le **Seigneur Undefined**.',
    'Depuis, les **bugs du ciel** sèment la pagaille : variables indéfinies, `this` égarés, promesses jamais tenues, callbacks emmêlés… Il faut monter jusqu’à l’Horloge pour la remettre à l’heure.',
    'Ici, on parle **JavaScript**, le langage du Web. Il pardonne beaucoup… et c’est justement ce qui le rend traître. Chaque bonne réponse est une **attaque**. Chaque erreur… et le bug te pique !',
    'Avant chaque escale, je te fais une leçon. Après chaque question, je t’explique la réponse. Lis bien : c’est comme ça qu’on garde le cap.',
    'Commandes : **flèches** pour te déplacer, **ENTRÉE** pour valider, **ÉCHAP** pour le menu, **TAB** pour les objets en combat. La souris et la manette marchent aussi.',
    'Lunettes ajustées ? Écharpe au vent ? Alors larguez les amarres ! **Tic, tac, en avant !**',
  ],
  ending: [
    'Tu as réussi, **{name}** ! Le **Seigneur Undefined** s’est dissipé, et la Grande Horloge bat à nouveau la mesure : tic, tac, chaque promesse est tenue.',
    'Variables, fonctions, tableaux, objets, `this`, classes, promesses, async/await… Tu as traversé tout l’archipel. Tic, tac, quel voyage !',
    'Tu peux refaire chaque niveau pour décrocher les 3 étoiles. Et souviens-toi : en JavaScript, `===` vaut toujours mieux que `==`.',
  ],
};
