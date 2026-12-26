// +2 000 M — Bazar des Tableaux : tableaux, méthodes, tri, références et copies.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z4: Zone = {
  id: 4,
  name: 'Bazar des Tableaux',
  short: 'tableaux',
  tag: '+2 000 M',
  biome: 'bazaar',
  intro: 'Quatrième escale : le **Bazar des Tableaux**, un marché flottant à 2 000 mètres. Chaque étal est un tableau, rangé de 0 à `length - 1`. Méfie-toi des marchands : certains trient, coupent et retournent ta marchandise **sur place** !',
  levels: [
    {
      id: '4-1',
      name: 'Les étals',
      goal: 4,
      monsters: ['js_index', 'js_ref', 'js_index'],
      lesson: [
        {
          text: 'Un **tableau** range des valeurs dans l’ordre, entre crochets. Les cases sont numérotées à partir de **0**, et `length` donne leur nombre. `at(-1)` lit la dernière case. Lire une case qui n’existe pas ne plante pas : on obtient `undefined`.',
          code: js`
            const fruits = ["mangue", "figue", "kiwi"];
            console.log(fruits[0], fruits.length);
            console.log(fruits.at(-1));
            console.log(fruits[5]);
          `,
          out: 'mangue 3\nkiwi\nundefined',
        },
        {
          text: '`push` ajoute à la fin et `pop` retire le dernier ; `unshift` et `shift` font de même au début. Ces méthodes **modifient** le tableau, même déclaré avec `const` : `const` empêche seulement de réaffecter la variable.',
          code: js`
            const panier = ["pomme"];
            panier.push("poire");
            panier.unshift("cerise");
            console.log(panier);
            const dernier = panier.pop();
            console.log(dernier, panier.length);
          `,
          out: "[ 'cerise', 'pomme', 'poire' ]\npoire 2",
        },
        {
          text: '`includes` dit si une valeur est présente, `indexOf` donne sa position (ou -1 si elle est absente), et `join` colle toutes les cases en un texte, avec le séparateur de son choix.',
          code: js`
            const epices = ["safran", "cumin", "poivre"];
            console.log(epices.includes("cumin"));
            console.log(epices.indexOf("poivre"), epices.indexOf("sel"));
            console.log(epices.join(" + "));
          `,
          out: 'true\n2 -1\nsafran + cumin + poivre',
        },
        {
          text: 'Un tableau peut contenir n’importe quoi, même d’autres tableaux : une **grille**. Attention, `typeof` répond `"object"` pour un tableau : pour le reconnaître, on utilise `Array.isArray`.',
          code: js`
            const grille = [
              [1, 2],
              [3, 4],
            ];
            console.log(grille[1][0]);
            console.log(typeof grille, Array.isArray(grille));
          `,
          out: '3\nobject true',
        },
      ],
      questions: [
        {
          id: 'js-4-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const iles = ["Nuage", "Brume", "Givre"];
            console.log(iles[1], iles.length);
          `,
          choices: ['Brume 3', 'Nuage 3', 'Brume 2', 'Nuage 2'], answer: 0,
          explain: 'Les cases commencent à 0 : `iles[1]` est la **deuxième**. Et `length` compte les cases : 3.',
          verify: { expect: 'Brume 3' },
        },
        {
          id: 'js-4-1-b', type: 'bug',
          prompt: 'Ce programme affiche `Dernier étal : undefined`. Quelle ligne est fautive ?',
          code: js`
            const etals = ["tapis", "lampes", "épices"];
            const dernier = etals[etals.length];
            console.log(\`Dernier étal : \${dernier}\`);
          `,
          answer: 2,
          explain: 'Les cases vont de 0 à `length - 1` : `etals[3]` n’existe pas, et JavaScript renvoie `undefined` sans broncher. Il fallait `etals[etals.length - 1]`, ou plus simplement `etals.at(-1)`.',
          verify: { fix: 'const dernier = etals[etals.length - 1];', expect: 'Dernier étal : épices' },
        },
        {
          id: 'js-4-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const pile = [1, 2];
            pile.push(3);
            pile.push(4);
            pile.pop();
            console.log(pile);
          `,
          choices: ['[ 1, 2, 3 ]', '[ 1, 2, 3, 4 ]', '[ 2, 3, 4 ]', '[ 1, 2 ]'], answer: 0,
          explain: '`push` ajoute 3 puis 4 à la fin, et `pop` retire le **dernier** élément : le 4.',
          verify: { expect: '[ 1, 2, 3 ]' },
        },
        {
          id: 'js-4-1-d', type: 'fill',
          prompt: 'Complète pour afficher `vert`.',
          code: js`
            const sacs = ["rouge", "bleu"];
            sacs.___("vert");
            console.log(sacs[0]);
          `,
          choices: ['unshift', 'push', 'shift', 'add'], answer: 0,
          explain: '`unshift` ajoute **au début** : `"vert"` devient la case 0. `push` ajoute à la fin, `shift` **retire** le premier élément, et `add` n’existe pas pour les tableaux.',
          verify: { expect: 'vert' },
        },
        {
          id: 'js-4-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const prix = [4, 8, 15, 16];
            console.log(prix.indexOf(15) + prix.indexOf(42));
          `,
          answer: ['1'],
          explain: '15 est à la position 2. 42 est absent : `indexOf` renvoie -1. Et 2 + (-1) = 1.',
          verify: { expect: '1' },
        },
        {
          id: 'js-4-1-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const lettres = ["a"];
            lettres.push("b");
            lettres[0] = "z";
            console.log(lettres.join("-"));
          `,
          choices: ['Il affiche `z-b`', 'Une `TypeError` : `lettres` est une constante', 'Il affiche `a-b`', 'Il affiche `z`'], answer: 0,
          explain: '`const` interdit seulement de **réaffecter** la variable (`lettres = …`). Le tableau lui-même reste modifiable : on peut y ajouter ou y changer des cases.',
          verify: { expect: 'z-b' },
        },
        {
          id: 'js-4-1-g', type: 'choice',
          prompt: 'Que vaut `nombres[3]` si `nombres` vaut `[10, 20, 30]` ?',
          choices: ['`undefined`', 'Une `RangeError`', '`30`', '`null`'], answer: 0,
          explain: 'Lire hors du tableau ne lève **aucune** erreur en JavaScript : on obtient `undefined`. L’erreur arrive souvent plus loin, quand on essaie d’utiliser cette valeur.',
          verify: {
            program: js`
              const nombres = [10, 20, 30];
              console.log(nombres[3]);
            `,
            expect: 'undefined',
          },
        },
      ],
    },
    {
      id: '4-2',
      name: 'Parcourir et transformer',
      goal: 4,
      monsters: ['js_map', 'js_index', 'js_map'],
      lesson: [
        {
          text: '`forEach` appelle une fonction pour **chaque** élément, avec sa position en second paramètre. Elle ne renvoie rien : elle sert juste à agir.',
          code: js`
            const epices = ["safran", "cumin"];
            epices.forEach((epice, i) => {
              console.log(i, epice);
            });
          `,
          out: '0 safran\n1 cumin',
        },
        {
          text: '`map` fabrique un **nouveau** tableau en transformant chaque élément. `filter` en fabrique un avec les seuls éléments qui passent le test. Le tableau d’origine ne change pas.',
          code: js`
            const prix = [10, 25, 40];
            const soldes = prix.map((p) => p / 2);
            const chers = prix.filter((p) => p > 20);
            console.log(soldes, chers, prix);
          `,
          out: '[ 5, 12.5, 20 ] [ 25, 40 ] [ 10, 25, 40 ]',
        },
        {
          text: '`find` renvoie le **premier** élément qui passe le test (ou `undefined`), `findIndex` sa position (ou -1). `some` dit si **au moins un** élément passe le test, `every` si **tous** le passent.',
          code: js`
            const notes = [12, 7, 18, 9];
            console.log(notes.find((n) => n < 10));
            console.log(notes.findIndex((n) => n > 15));
            console.log(notes.some((n) => n > 15));
            console.log(notes.every((n) => n > 5));
          `,
          out: '7\n2\ntrue\ntrue',
        },
        {
          text: 'Comme `map` et `filter` renvoient des tableaux, on peut les **enchaîner**. Prettier place alors chaque appel sur sa ligne, quand ça ne tient pas sur une seule.',
          code: js`
            const articles = ["tapis", "lampe", "théière", "tasse"];
            const resultat = articles
              .filter((article) => article.startsWith("t"))
              .map((article) => article.toUpperCase());
            console.log(resultat);
          `,
          out: "[ 'TAPIS', 'THÉIÈRE', 'TASSE' ]",
        },
      ],
      questions: [
        {
          id: 'js-4-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const nombres = [1, 2, 3];
            const carres = nombres.map((n) => n * n);
            console.log(carres);
          `,
          choices: ['[ 1, 4, 9 ]', '[ 1, 2, 3 ]', '[ 2, 4, 6 ]', '14'], answer: 0,
          explain: '`map` applique la fonction à chaque élément et range les résultats dans un **nouveau** tableau, de même longueur.',
          verify: { expect: '[ 1, 4, 9 ]' },
        },
        {
          id: 'js-4-2-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `[ 20, 40, 60 ]`, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            const prix = [10, 20, 30];
            const doubles = prix.forEach((p) => p * 2);
            console.log(doubles);
          `,
          answer: 2,
          explain: '`forEach` ne renvoie **rien** (`undefined`) : les valeurs calculées sont perdues. Pour fabriquer un nouveau tableau, c’est `map`.',
          verify: { fix: 'const doubles = prix.map((p) => p * 2);', expect: '[ 20, 40, 60 ]' },
        },
        {
          id: 'js-4-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const ages = [12, 18, 25, 9];
            console.log(ages.filter((a) => a >= 18).length);
          `,
          choices: ['2', '1', '3', '[ 18, 25 ]'], answer: 0,
          explain: '`filter` garde 18 et 25 (18 >= 18 est vrai) : un tableau de deux éléments, dont on affiche la longueur.',
          verify: { expect: '2' },
        },
        {
          id: 'js-4-2-d', type: 'fill',
          prompt: 'Complète pour afficher `bleu`.',
          code: js`
            const tapis = ["rouge", "bleu", "vert"];
            const trouve = tapis.___((t) => t.length === 4);
            console.log(trouve);
          `,
          choices: ['find', 'filter', 'some', 'map'], answer: 0,
          explain: '`find` renvoie le **premier** élément qui passe le test : `"bleu"`. `filter` renverrait `[ \'bleu\', \'vert\' ]`, `some` renverrait `true`, et `map` un tableau de booléens.',
          verify: { expect: 'bleu' },
        },
        {
          id: 'js-4-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const stocks = [3, 0, 7];
            const tousEnStock = stocks.every((s) => s > 0);
            const unEpuise = stocks.some((s) => s === 0);
            console.log(tousEnStock, unEpuise);
          `,
          answer: ['false true'],
          explain: '`every` exige que **tous** les stocks soient positifs : le 0 fait échouer le test. `some` se contente d’**un** élément égal à 0 : il y en a un.',
          verify: { expect: 'false true' },
        },
        {
          id: 'js-4-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const commandes = [5, 12, 8, 20];
            const total = commandes.filter((c) => c >= 8).map((c) => c * 10);
            console.log(total);
          `,
          choices: ['[ 120, 80, 200 ]', '[ 50, 120, 80, 200 ]', '[ 12, 8, 20 ]', '400'], answer: 0,
          explain: '`filter` garde 12, 8 et 20 (5 est trop petit), puis `map` les multiplie par 10. L’ordre d’origine est conservé.',
          verify: { expect: '[ 120, 80, 200 ]' },
        },
        {
          id: 'js-4-2-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `MANGUE ! FIGUE !`',
          lines: jsLines`
            const fruits = ["kiwi", "mangue", "figue"];
            const longs = fruits.filter((f) => f.length > 4);
            const cris = longs.map((f) => f.toUpperCase() + " !");
            console.log(cris.join(" "));
          `,
          explain: 'On déclare le tableau, on filtre les noms de plus de 4 lettres, on les transforme, puis on colle le tout avec des espaces. Chaque ligne a besoin de la précédente.',
          verify: { expect: 'MANGUE ! FIGUE !' },
        },
      ],
    },
    {
      id: '4-3',
      name: 'Trier, réduire, découper',
      goal: 4,
      monsters: ['js_sort', 'js_map', 'js_sort'],
      lesson: [
        {
          text: 'Piège célèbre : sans argument, `sort` trie **comme du texte**, et `"100"` passe avant `"9"` ! Pour des nombres, on lui donne une fonction de comparaison : `(a, b) => a - b` (croissant). Et `sort` modifie le tableau **sur place**.',
          code: js`
            const nombres = [10, 9, 1, 100];
            nombres.sort();
            console.log(nombres);
            nombres.sort((a, b) => a - b);
            console.log(nombres);
          `,
          out: '[ 1, 10, 100, 9 ]\n[ 1, 9, 10, 100 ]',
        },
        {
          text: '`reduce` combine tous les éléments en **une seule** valeur. Sa fonction reçoit l’accumulateur et l’élément courant ; le second argument de `reduce` est la valeur de départ.',
          code: js`
            const prix = [12, 5, 8];
            const total = prix.reduce((somme, p) => somme + p, 0);
            console.log(total);
          `,
          out: '25',
        },
        {
          text: '`slice(debut, fin)` **copie** un morceau (la case `fin` est exclue) sans toucher au tableau. `splice(debut, nombre)` **retire** des cases du tableau lui-même, et renvoie celles qu’il a retirées.',
          code: js`
            const etals = ["a", "b", "c", "d"];
            console.log(etals.slice(1, 3));
            const retires = etals.splice(1, 2);
            console.log(retires, etals);
          `,
          out: "[ 'b', 'c' ]\n[ 'b', 'c' ] [ 'a', 'd' ]",
        },
        {
          text: '`split` découpe un texte en tableau. `toSorted` et `toReversed` renvoient une copie triée ou retournée, alors que `sort` et `reverse` modifient l’original.',
          code: js`
            const mots = "tapis volant magique".split(" ");
            const tries = mots.toSorted();
            console.log(tries.join(", "));
            console.log(mots.toReversed()[0], mots[0]);
          `,
          out: 'magique, tapis, volant\nmagique tapis',
        },
      ],
      questions: [
        {
          id: 'js-4-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const scores = [5, 40, 100, 3];
            scores.sort();
            console.log(scores);
          `,
          choices: ['[ 100, 3, 40, 5 ]', '[ 3, 5, 40, 100 ]', '[ 100, 40, 5, 3 ]', '[ 5, 40, 100, 3 ]'], answer: 0,
          explain: 'Sans fonction de comparaison, `sort` compare des **textes** : `"100"` commence par `"1"`, qui passe avant `"3"`, `"4"` et `"5"`. Pour des nombres : `scores.sort((a, b) => a - b)`.',
          verify: { expect: '[ 100, 3, 40, 5 ]' },
        },
        {
          id: 'js-4-3-b', type: 'bug',
          prompt: 'Ce programme devrait afficher les prix triés, `[ 5, 12, 30 ]`, mais le tableau ne bouge pas. Quelle ligne est fautive ?',
          code: js`
            const prix = [30, 5, 12];
            prix.sort((a, b) => a > b);
            console.log(prix);
          `,
          answer: 2,
          explain: 'La fonction de comparaison doit renvoyer un **nombre** : négatif si `a` passe avant `b`, positif sinon, et 0 en cas d’égalité. Un booléen ne donne que 1 ou 0, et le tri n’y comprend rien. Il fallait `a - b`.',
          verify: { fix: 'prix.sort((a, b) => a - b);', expect: '[ 5, 12, 30 ]' },
        },
        {
          id: 'js-4-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const paniers = [3, 7, 2];
            const max = paniers.reduce((a, b) => (a > b ? a : b));
            console.log(max);
          `,
          choices: ['7', '12', '2', '3'], answer: 0,
          explain: 'Sans valeur de départ, `reduce` part du premier élément. À chaque étape, il garde le plus grand des deux : 3, puis 7, puis 7. (`Math.max(...paniers)` ferait la même chose.)',
          verify: { expect: '7' },
        },
        {
          id: 'js-4-3-d', type: 'fill',
          prompt: 'Complète pour trier du plus grand au plus petit : `[ 18, 12, 7 ]`.',
          code: js`
            const notes = [12, 18, 7];
            notes.sort((a, b) => ___);
            console.log(notes);
          `,
          choices: ['b - a', 'a - b', 'a > b', 'b'], answer: 0,
          explain: '`b - a` est positif quand `b` est plus grand que `a` : `b` passe alors devant. C’est l’ordre **décroissant**. `a - b` trierait dans l’ordre croissant.',
          verify: { expect: '[ 18, 12, 7 ]' },
        },
        {
          id: 'js-4-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const lettres = ["a", "b", "c", "d", "e"];
            lettres.splice(1, 3);
            console.log(lettres.join(""));
          `,
          answer: ['ae'],
          explain: '`splice(1, 3)` retire **3** cases à partir de la position 1 : `b`, `c` et `d`. Il reste `a` et `e`.',
          verify: { expect: 'ae' },
        },
        {
          id: 'js-4-3-f', type: 'choice',
          prompt: 'Laquelle de ces méthodes **ne modifie pas** le tableau ?',
          choices: ['`slice`', '`splice`', '`sort`', '`reverse`'], answer: 0,
          explain: '`slice` renvoie une **copie** d’un morceau. `splice`, `sort` et `reverse` travaillent **sur place**. Les deux noms se ressemblent : retiens que `splice`, avec son « p » en plus, prend des cases.',
          verify: {
            program: js`
              const t = [3, 1, 2];
              t.slice(0, 1);
              console.log(t);
            `,
            expect: '[ 3, 1, 2 ]',
          },
        },
        {
          id: 'js-4-3-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const chemin = "ciel/nuage/pluie";
            console.log(chemin.split("/").reverse().join(" < "));
          `,
          choices: ['pluie < nuage < ciel', 'ciel < nuage < pluie', 'eiulp/egaun/leic', "[ 'pluie', 'nuage', 'ciel' ]"], answer: 0,
          explain: '`split` découpe en `[\'ciel\', \'nuage\', \'pluie\']`, `reverse` inverse l’ordre des **cases** (pas des lettres), et `join` recolle avec `" < "`.',
          verify: { expect: 'pluie < nuage < ciel' },
        },
      ],
    },
    {
      id: '4-4',
      name: 'Copies et références',
      goal: 4,
      monsters: ['js_ref', 'js_sort', 'js_ref'],
      lesson: [
        {
          text: 'Une variable ne contient pas le tableau lui-même, mais une **référence** vers lui. `=` copie la référence : les deux noms désignent alors le **même** tableau.',
          code: js`
            const original = [1, 2, 3];
            const alias = original;
            alias.push(4);
            console.log(original);
          `,
          out: '[ 1, 2, 3, 4 ]',
        },
        {
          text: 'Pour une vraie copie, on **étale** le tableau dans un nouveau : `[...original]`. Et `===` compare les références : deux tableaux distincts ne sont jamais égaux, même avec le même contenu.',
          code: js`
            const a = [1, 2];
            const copie = [...a];
            const memeTableau = a;
            copie.push(3);
            console.log(a, copie);
            console.log(a === copie, a === memeTableau);
          `,
          out: '[ 1, 2 ] [ 1, 2, 3 ]\nfalse true',
        },
        {
          text: 'L’étalement sert aussi à **fusionner** des tableaux. Et la **déstructuration** range les cases dans des variables, `...reste` ramassant tout le reste.',
          code: js`
            const sud = ["Dune", "Oasis"];
            const nord = ["Givre"];
            const toutes = [...nord, ...sud, "Brume"];
            const [premiere, ...autres] = toutes;
            console.log(premiere, autres);
          `,
          out: "Givre [ 'Dune', 'Oasis', 'Brume' ]",
        },
        {
          text: 'Attention : `[...t]` est une copie **superficielle**. Les tableaux imbriqués, eux, restent partagés ! Pour tout copier en profondeur : `structuredClone`.',
          code: js`
            const grille = [
              [0, 0],
              [0, 0],
            ];
            const copie = [...grille];
            const profonde = structuredClone(grille);
            copie[0][0] = 9;
            console.log(grille[0][0], profonde[0][0]);
          `,
          out: '9 0',
        },
      ],
      questions: [
        {
          id: 'js-4-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const sac = ["corde"];
            const autreSac = sac;
            autreSac.push("lampe");
            console.log(sac.length);
          `,
          choices: ['2', '1', '0', 'undefined'], answer: 0,
          explain: '`autreSac` n’est pas une copie : c’est un deuxième nom pour **le même** tableau. Ajouter par l’un, c’est ajouter pour l’autre.',
          verify: { expect: '2' },
        },
        {
          id: 'js-4-4-b', type: 'bug',
          prompt: 'Après l’appel, `scores` devrait garder son ordre d’origine, `[ 12, 45, 30 ]`. Or il a été trié ! Quelle ligne est fautive ?',
          code: js`
            function meilleurScore(scores) {
              return scores.sort((a, b) => b - a)[0];
            }
            const scores = [12, 45, 30];
            console.log(meilleurScore(scores));
            console.log(scores);
          `,
          answer: 2,
          explain: 'La fonction reçoit une **référence** vers le tableau de l’appelant, et `sort` le trie sur place : l’original est chamboulé. `toSorted` travaille sur une copie.',
          verify: { fix: '  return scores.toSorted((a, b) => b - a)[0];', expect: '45\n[ 12, 45, 30 ]' },
        },
        {
          id: 'js-4-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const a = [1, 2];
            const b = [1, 2];
            const c = a;
            console.log(a === b, a === c);
          `,
          choices: ['false true', 'true true', 'true false', 'false false'], answer: 0,
          explain: '`===` compare les **références**, pas le contenu : `a` et `b` sont deux tableaux distincts. `c`, lui, désigne le même tableau que `a`.',
          verify: { expect: 'false true' },
        },
        {
          id: 'js-4-4-d', type: 'fill',
          prompt: 'Complète pour afficher `2 3`.',
          code: js`
            const original = ["a", "b"];
            const copie = ___;
            copie.push("c");
            console.log(original.length, copie.length);
          `,
          choices: ['[...original]', 'original', '[original]', 'original.push'], answer: 0,
          explain: '`[...original]` étale les éléments dans un **nouveau** tableau : l’original garde ses 2 cases. Avec `original` tout court, les deux noms désigneraient le même tableau (`3 3`).',
          verify: { expect: '2 3' },
        },
        {
          id: 'js-4-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const [a, , b, ...reste] = [10, 20, 30, 40, 50];
            console.log(a + b + reste.length);
          `,
          answer: ['42'],
          explain: 'La virgule seule **saute** une case : `a` vaut 10, `b` vaut 30, et `reste` ramasse `[40, 50]`, de longueur 2. Et 10 + 30 + 2 = 42.',
          verify: { expect: '42' },
        },
        {
          id: 'js-4-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const equipes = [["Ada"], ["Lin"]];
            const copie = [...equipes];
            copie[0].push("Tom");
            copie[1] = ["Zoé"];
            console.log(equipes);
          `,
          choices: ["[ [ 'Ada', 'Tom' ], [ 'Lin' ] ]", "[ [ 'Ada' ], [ 'Lin' ] ]", "[ [ 'Ada', 'Tom' ], [ 'Zoé' ] ]", "[ [ 'Ada' ], [ 'Zoé' ] ]"], answer: 0,
          explain: 'La copie est **superficielle** : `copie[0]` et `equipes[0]` sont le même petit tableau, donc `Tom` apparaît des deux côtés. Mais remplacer la case 1 de la copie ne touche pas l’original.',
          verify: { expect: "[ [ 'Ada', 'Tom' ], [ 'Lin' ] ]" },
        },
        {
          id: 'js-4-4-g', type: 'choice',
          prompt: 'Quelle est la façon la plus simple de copier un tableau **en profondeur**, tableaux imbriqués compris ?',
          choices: ['`structuredClone(t)`', '`[...t]`', '`t.slice()`', '`const copie = t;`'], answer: 0,
          explain: '`[...t]` et `t.slice()` ne copient que le premier niveau, et `=` ne copie rien du tout. `structuredClone` recopie tout, à tous les niveaux.',
          verify: {
            program: js`
              const t = [[1], [2]];
              const copie = structuredClone(t);
              copie[0].push(9);
              console.log(t[0].length);
            `,
            expect: '1',
          },
        },
      ],
    },
    {
      id: '4-B',
      name: 'Le Grand Mutateur',
      goal: 6,
      monsters: ['js_mutate'],
      boss: {
        taunt: [
          'Approchez, approchez ! Je suis le **GRAND MUTATEUR**, le marchand le plus rusé du Bazar !',
          'Tu me confies ton tableau ? Je le trie, je le retourne, je le découpe… **sur place** ! Et tes copies ? Elles pointent toutes vers le même étal, ha ha !',
        ],
        defeat: ['Mes étals… se vident… tu as tout copié…', 'Va donc au Phare des Objets… on dit que ses gardiens n’y retrouvent jamais leurs propriétés…'],
      },
      lesson: [
        {
          text: 'Révisons : `push`, `pop`, `splice`, `sort`, `reverse` et `fill` modifient le tableau **sur place**. `map`, `filter`, `slice` et `toSorted` renvoient un **nouveau** tableau.',
          code: js`
            const t = [3, 1, 2];
            const tri = t.toSorted();
            console.log(t, tri);
            t.reverse();
            console.log(t);
          `,
          out: '[ 3, 1, 2 ] [ 1, 2, 3 ]\n[ 2, 1, 3 ]',
        },
        {
          text: 'Pour fabriquer un tableau : `new Array(n).fill(valeur)`, ou `Array.from({ length: n }, fonction)`, qui appelle la fonction pour chaque case (le second paramètre est la position).',
          code: js`
            const zeros = new Array(3).fill(0);
            const pairs = Array.from({ length: 4 }, (_, i) => i * 2);
            console.log(zeros, pairs);
          `,
          out: '[ 0, 0, 0 ] [ 0, 2, 4, 6 ]',
        },
        {
          text: 'Le piège préféré du Mutateur : `fill([])` range **le même** tableau dans toutes les cases ! Pour des cases indépendantes : `Array.from({ length: 2 }, () => [])`, qui crée un tableau neuf à chaque appel.',
          code: js`
            const etageres = new Array(2).fill([]);
            etageres[0].push("vase");
            console.log(etageres);
          `,
          out: "[ [ 'vase' ], [ 'vase' ] ]",
        },
      ],
      questions: [
        {
          id: 'js-4-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const tapis = [3, 1, 2];
            const prix = tapis.map((t) => t * 100);
            tapis.sort();
            console.log(prix, tapis);
          `,
          choices: ['[ 300, 100, 200 ] [ 1, 2, 3 ]', '[ 100, 200, 300 ] [ 1, 2, 3 ]', '[ 300, 100, 200 ] [ 3, 1, 2 ]', '[ 100, 200, 300 ] [ 3, 1, 2 ]'], answer: 0,
          explain: '`map` a fabriqué un **nouveau** tableau avant le tri : il garde l’ordre d’origine. `sort`, lui, trie `tapis` sur place.',
          verify: { expect: '[ 300, 100, 200 ] [ 1, 2, 3 ]' },
        },
        {
          id: 'js-4-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const rayons = new Array(3).fill([]);
            rayons[1].push("thé");
            console.log(rayons[0].length + rayons[2].length);
          `,
          choices: ['2', '0', '1', '3'], answer: 0,
          explain: '`fill([])` place **le même** tableau dans les trois cases : ajouter du thé dans l’une, c’est l’ajouter dans toutes. Chaque case a donc une longueur de 1.',
          verify: { expect: '2' },
        },
        {
          id: 'js-4-b-c', type: 'bug',
          prompt: 'Ce programme devrait retirer **tous** les `"vide"`, mais il en oublie un. Quelle ligne faut-il changer ?',
          code: js`
            const stock = ["thé", "vide", "vide", "café"];
            for (let i = 0; i < stock.length; i++) {
              if (stock[i] === "vide") {
                stock.splice(i, 1);
              }
            }
            console.log(stock);
          `,
          answer: 2,
          explain: 'Quand `splice` retire une case, toutes les suivantes **reculent** d’un cran… et la boucle saute celle qui vient prendre la place. En parcourant le tableau **à l’envers**, le problème disparaît. (Plus simple encore : `stock.filter((s) => s !== "vide")`.)',
          verify: { fix: 'for (let i = stock.length - 1; i >= 0; i--) {', expect: "[ 'thé', 'café' ]" },
        },
        {
          id: 'js-4-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const nombres = [1, 2, 3, 4];
            const resultat = nombres
              .map((n) => n * 2)
              .filter((n) => n > 4)
              .reduce((a, b) => a + b, 0);
            console.log(resultat);
          `,
          answer: ['14'],
          explain: '`map` donne `[2, 4, 6, 8]`, `filter` garde `[6, 8]`, et `reduce` les additionne : 14.',
          verify: { expect: '14' },
        },
        {
          id: 'js-4-b-e', type: 'fill',
          prompt: 'Complète pour créer deux étagères **indépendantes** et afficher `0`.',
          code: js`
            const etageres = Array.from({ length: 2 }, ___);
            etageres[0].push("vase");
            console.log(etageres[1].length);
          `,
          choices: ['() => []', '[]', '() => etageres', 'Array'], answer: 0,
          explain: 'La fonction `() => []` est appelée **pour chaque case** : chacune reçoit un tableau tout neuf. Un simple `[]` n’est pas une fonction, et `Array.from` lèverait une `TypeError`.',
          verify: { expect: '0' },
        },
        {
          id: 'js-4-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const a = [1, 2, 3];
            const b = a.reverse();
            b.push(0);
            console.log(a);
          `,
          choices: ['[ 3, 2, 1, 0 ]', '[ 1, 2, 3 ]', '[ 3, 2, 1 ]', '[ 1, 2, 3, 0 ]'], answer: 0,
          explain: '`reverse` retourne `a` **sur place**, et renvoie… `a` lui-même ! `b` est donc un autre nom pour le même tableau, et le 0 s’y ajoute aussi.',
          verify: { expect: '[ 3, 2, 1, 0 ]' },
        },
        {
          id: 'js-4-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const valeurs = [1, NaN, 3];
            console.log(valeurs.includes(NaN), valeurs.indexOf(NaN));
          `,
          choices: ['true -1', 'true 1', 'false -1', 'false 1'], answer: 0,
          explain: '`indexOf` compare avec `===`, et `NaN === NaN` est faux : il ne trouve rien. `includes`, plus récent, sait reconnaître `NaN`.',
          verify: { expect: 'true -1' },
        },
        {
          id: 'js-4-b-h', type: 'choice',
          prompt: 'Que renvoie `t.push("b")` ?',
          choices: ['La nouvelle longueur du tableau', 'Le tableau modifié', 'L’élément ajouté', '`undefined`'], answer: 0,
          explain: '`push` renvoie la nouvelle **longueur**. Un piège classique : `t = t.push(x)` remplace le tableau par un nombre !',
          verify: {
            program: js`
              const t = ["a"];
              console.log(t.push("b"));
            `,
            expect: '2',
          },
        },
      ],
    },
  ],
};
