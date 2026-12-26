// +800 M — Moulins des Conditions : if/else, valeurs de vérité, ??, switch, boucles.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z2: Zone = {
  id: 2,
  name: 'Moulins des Conditions',
  short: 'contrôle',
  tag: '+800 M',
  biome: 'windmill',
  intro: 'Deuxième escale : les **Moulins des Conditions**, à 800 mètres. Les ailes tournent selon le vent : `if`, `else`, `switch`… et des boucles qui ne s’arrêtent que si on le leur dit !',
  levels: [
    {
      id: '2-1',
      name: 'Si le vent tourne',
      goal: 4,
      monsters: ['js_eqeq', 'js_falsy', 'js_eqeq'],
      lesson: [
        {
          text: '`if` exécute un bloc **seulement si** la condition, entre parenthèses, est vraie. Le bloc est entre accolades. `else if` teste une autre condition, et `else` attrape tout le reste.',
          code: js`
            const vent = 35;
            if (vent > 50) {
              console.log("Tempête : on reste au sol");
            } else if (vent > 20) {
              console.log("Vent fort : prudence");
            } else {
              console.log("Temps calme");
            }
          `,
          out: 'Vent fort : prudence',
        },
        {
          text: 'Les comparaisons : `===` (égal), `!==` (différent), `<`, `>`, `<=`, `>=`. Elles donnent un booléen, `true` ou `false`. Les chaînes se comparent dans l’ordre des codes de caractères : les majuscules passent avant les minuscules.',
          code: js`
            const altitude = 800;
            console.log(altitude === 800, altitude !== 800);
            console.log("abc" < "abd", "Zèbre" < "ara");
          `,
          out: 'true false\ntrue true',
        },
        {
          text: 'Sans accolades, un `if` ne contrôle **qu’une seule** instruction. On met donc toujours des accolades : une ligne ajoutée plus tard se retrouverait sinon hors du `if`, sans prévenir.',
          code: js`
            const carburant = 10;
            if (carburant < 5) console.log("Réserve !");
            console.log("Fin du contrôle");
          `,
          out: 'Fin du contrôle',
        },
        {
          text: 'L’opérateur ternaire `condition ? a : b` choisit entre deux valeurs, en une seule expression. Parfait pour un petit choix ; pour plus que ça, un vrai `if`.',
          code: js`
            const pluie = true;
            const tenue = pluie ? "ciré" : "t-shirt";
            console.log(tenue);
          `,
          out: 'ciré',
        },
      ],
      questions: [
        {
          id: 'js-2-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = 15;
            if (x > 10) {
              console.log("grand");
            }
            if (x > 5) {
              console.log("moyen");
            }
          `,
          choices: ['grand\nmoyen', 'grand', 'moyen', 'grand moyen'], answer: 0,
          explain: 'Ce sont **deux `if` indépendants** : chacun est testé. 15 > 10 et 15 > 5, donc les deux blocs s’exécutent.',
          verify: { expect: 'grand\nmoyen' },
        },
        {
          id: 'js-2-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = 15;
            if (x > 10) {
              console.log("grand");
            } else if (x > 5) {
              console.log("moyen");
            } else {
              console.log("petit");
            }
          `,
          choices: ['grand', 'grand\nmoyen', 'moyen', 'petit'], answer: 0,
          explain: 'Dans une chaîne `if` / `else if` / `else`, **un seul** bloc s’exécute : le premier dont la condition est vraie.',
          verify: { expect: 'grand' },
        },
        {
          id: 'js-2-1-c', type: 'bug',
          prompt: 'L’altitude vaut 500, et pourtant ce programme affiche `Trop haut !`. Quelle ligne est fautive ?',
          code: js`
            let altitude = 300;
            altitude += 200;
            if (altitude = 1000) {
              console.log("Trop haut !");
            } else {
              console.log("Altitude correcte");
            }
          `,
          answer: 3,
          explain: 'Un seul `=` **affecte** : `altitude = 1000` range 1000 dans la variable, et vaut 1000, une valeur vraie. La condition est donc toujours vraie ! Pour comparer : `===`. (La règle `no-cond-assign` d’ESLint repère ce piège.)',
          verify: { fix: 'if (altitude === 1000) {', expect: 'Altitude correcte' },
        },
        {
          id: 'js-2-1-d', type: 'fill',
          prompt: 'Complète pour afficher `Vent fort`.',
          code: js`
            const vent = 30;
            if (vent ___ 25) {
              console.log("Vent fort");
            } else {
              console.log("Vent faible");
            }
          `,
          choices: ['>', '<', '===', '<='], answer: 0,
          explain: '30 > 25 est vrai : c’est le bloc du `if` qui s’exécute. Avec les autres comparaisons, la condition serait fausse.',
          verify: { expect: 'Vent fort' },
        },
        {
          id: 'js-2-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log(3 > 2 > 1);
          `,
          answer: ['false'],
          explain: 'JavaScript n’enchaîne pas les comparaisons comme en maths : il calcule `3 > 2` (vrai), puis `true > 1`. `true` est converti en 1, et 1 > 1 est faux !',
          verify: { expect: 'false' },
        },
        {
          id: 'js-2-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const pv = 0;
            console.log(pv > 0 ? "debout" : "K.O.");
          `,
          choices: ['K.O.', 'debout', 'false', '0'], answer: 0,
          explain: '`condition ? a : b` vaut `a` si la condition est vraie, sinon `b`. Ici `pv > 0` est faux.',
          verify: { expect: 'K.O.' },
        },
        {
          id: 'js-2-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log("10" < "9", 10 < 9);
          `,
          choices: ['true false', 'false false', 'true true', 'false true'], answer: 0,
          explain: 'Entre deux **chaînes**, la comparaison se fait caractère par caractère : `"1"` vient avant `"9"`, donc `"10" < "9"`. Entre deux nombres, 10 < 9 est bien faux.',
          verify: { expect: 'true false' },
        },
      ],
    },
    {
      id: '2-2',
      name: 'Vrai, faux, et entre les deux',
      goal: 4,
      monsters: ['js_falsy', 'js_nullish', 'js_falsy'],
      lesson: [
        {
          text: 'Toute valeur a une valeur de vérité. Les valeurs **fausses** (falsy) sont : `false`, `0`, `""` (la chaîne vide), `null`, `undefined` et `NaN` (plus `-0` et `0n`, plus rares). Tout le reste est vrai (truthy), même `"0"`, `[]` et `{}` !',
          code: js`
            console.log(Boolean(0), Boolean("0"));
            console.log(Boolean(""), Boolean(" "));
            console.log(Boolean([]), Boolean(null));
          `,
          out: 'false true\nfalse true\ntrue false',
        },
        {
          text: '`&&` (et), `||` (ou) et `!` (non). `&&` et `||` sont **paresseux** et renvoient l’une des deux valeurs : `a || b` donne `a` si `a` est vrai, sinon `b` ; `a && b` donne `a` si `a` est faux, sinon `b`.',
          code: js`
            const pseudo = "";
            const essence = 0;
            const statut = "prêt";
            console.log(pseudo || "Anonyme");
            console.log(essence && "plein fait");
            console.log(statut && "décollage");
            console.log(!pseudo);
          `,
          out: 'Anonyme\n0\ndécollage\ntrue',
        },
        {
          text: '`??` (la coalescence des nuls) ne remplace que `null` et `undefined`, alors que `||` remplace toutes les valeurs fausses. Idéal quand 0 ou `""` sont des valeurs valables.',
          code: js`
            const volume = 0;
            const theme = null;
            console.log(volume || 50);
            console.log(volume ?? 50);
            console.log(theme ?? "défaut");
          `,
          out: '50\n0\ndéfaut',
        },
        {
          text: 'Les affectations logiques combinent les deux : `a ||= b`, `a &&= b`, `a ??= b`. Par exemple, `vitesse ??= 10` ne donne une valeur à `vitesse` que si elle n’en a pas encore.',
          code: js`
            let vitesse = null;
            vitesse ??= 10;
            let cap = "nord";
            cap ??= "sud";
            console.log(vitesse, cap);
          `,
          out: '10 nord',
        },
      ],
      questions: [
        {
          id: 'js-2-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(Boolean("0"), Boolean(0));
          `,
          choices: ['true false', 'false false', 'true true', 'false true'], answer: 0,
          explain: '`"0"` est une chaîne **non vide** : elle est vraie. Le nombre `0`, lui, est faux.',
          verify: { expect: 'true false' },
        },
        {
          id: 'js-2-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const texte = "";
            const nombre = 0;
            console.log(texte || "vide", nombre ?? "zéro");
          `,
          choices: ['vide 0', 'vide zéro', 'false zéro', '0 vide'], answer: 0,
          explain: '`||` remplace la chaîne vide, qui est fausse. Mais `??` ne remplace que `null` et `undefined` : le 0 est gardé.',
          verify: { expect: 'vide 0' },
        },
        {
          id: 'js-2-2-c', type: 'bug',
          prompt: 'Le joueur a coupé le son (volume 0), mais le programme affiche `Volume : 50`. Quelle ligne est fautive ?',
          code: js`
            const volumeChoisi = 0; // le joueur a coupé le son
            const volume = volumeChoisi || 50;
            console.log(\`Volume : \${volume}\`);
          `,
          answer: 2,
          explain: '`||` remplace **toutes** les valeurs fausses, et 0 en est une : le choix du joueur est écrasé. `??` ne remplace que `null` et `undefined`.',
          verify: { fix: 'const volume = volumeChoisi ?? 50;', expect: 'Volume : 0' },
        },
        {
          id: 'js-2-2-d', type: 'fill',
          prompt: 'Complète pour afficher `invité`.',
          code: js`
            const nom = null;
            console.log(nom ___ "invité");
          `,
          choices: ['??', '&&', '===', '+'], answer: 0,
          explain: '`nom ?? "invité"` donne la valeur par défaut quand `nom` vaut `null` ou `undefined`. `&&` renverrait `null`, et `+` collerait `"null"` devant le texte.',
          verify: { expect: 'invité' },
        },
        {
          id: 'js-2-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log(!!"false");
          `,
          answer: ['true'],
          explain: '`"false"` est une chaîne non vide, donc **vraie**. `!` l’inverse en `false`, et le second `!` en `true`. `!!x` est une façon courte d’écrire `Boolean(x)`.',
          verify: { expect: 'true' },
        },
        {
          id: 'js-2-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const a = null;
            const b = 0;
            const c = "";
            console.log(a || b || c || "fin");
          `,
          choices: ['fin', 'null', '0', 'false'], answer: 0,
          explain: '`||` renvoie la **première valeur vraie** qu’il rencontre. `a`, `b` et `c` (`null`, `0` et `""`) sont toutes fausses : on arrive à `"fin"`.',
          verify: { expect: 'fin' },
        },
        {
          id: 'js-2-2-g', type: 'choice',
          prompt: 'Laquelle de ces valeurs est **vraie** (truthy) en JavaScript ?',
          choices: ['`[]` (un tableau vide)', '`0`', '`""`', '`NaN`'], answer: 0,
          explain: 'Contrairement à Python, un tableau vide est **vrai** en JavaScript ! Pour tester qu’un tableau est vide, on écrit `tableau.length === 0`.',
          verify: { program: 'console.log(Boolean([]), Boolean(0), Boolean(""), Boolean(NaN));', expect: 'true false false false' },
        },
      ],
    },
    {
      id: '2-3',
      name: 'Le switch des moulins',
      goal: 4,
      monsters: ['js_eqeq', 'js_nullish', 'js_eqeq'],
      lesson: [
        {
          text: '`switch` compare une valeur à plusieurs cas, avec `===`. Chaque `case` se termine normalement par `break`, et `default` attrape tout le reste.',
          code: js`
            const vent = "nord";
            switch (vent) {
              case "nord":
                console.log("Cap au sud");
                break;
              case "sud":
                console.log("Cap au nord");
                break;
              default:
                console.log("On garde le cap");
            }
          `,
          out: 'Cap au sud',
        },
        {
          text: 'Sans `break`, l’exécution **continue** dans le cas suivant : c’est le « fallthrough ». Parfois voulu, souvent un bug ! La règle `no-fallthrough` d’ESLint le signale.',
          code: js`
            const niveau = 1;
            switch (niveau) {
              case 1:
                console.log("un");
              case 2:
                console.log("deux");
                break;
              case 3:
                console.log("trois");
            }
          `,
          out: 'un\ndeux',
        },
        {
          text: 'Plusieurs `case` peuvent partager le même bloc : on les empile. Et comme `switch` compare avec `===`, le nombre 1 ne correspond pas à la chaîne `"1"`.',
          code: js`
            const jour = "sam";
            switch (jour) {
              case "sam":
              case "dim":
                console.log("Week-end");
                break;
              default:
                console.log("Semaine");
            }
          `,
          out: 'Week-end',
        },
        {
          text: 'Souvent, un objet fait mieux qu’un long `switch` : on range les réponses par clé, et on lit la bonne. (On reverra les objets au Phare.)',
          code: js`
            const caps = { nord: "sud", sud: "nord", est: "ouest" };
            const vent = "est";
            console.log(caps[vent] ?? "inconnu");
            console.log(caps.ouest ?? "inconnu");
          `,
          out: 'ouest\ninconnu',
        },
      ],
      questions: [
        {
          id: 'js-2-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const code = 2;
            switch (code) {
              case 1:
                console.log("A");
                break;
              case 2:
                console.log("B");
              case 3:
                console.log("C");
                break;
              default:
                console.log("D");
            }
          `,
          choices: ['B\nC', 'B', 'B\nC\nD', 'C'], answer: 0,
          explain: 'On entre au `case 2`, qui n’a pas de `break` : l’exécution **tombe** dans le `case 3`, puis s’arrête à son `break`. Un oubli que la règle `no-fallthrough` d’ESLint signale.',
          verify: { expect: 'B\nC' },
        },
        {
          id: 'js-2-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = "1";
            switch (x) {
              case 1:
                console.log("nombre");
                break;
              default:
                console.log("autre");
            }
          `,
          choices: ['autre', 'nombre', 'nombre\nautre', '1'], answer: 0,
          explain: '`switch` compare avec `===` : la chaîne `"1"` n’est pas strictement égale au nombre 1. On arrive au `default`.',
          verify: { expect: 'autre' },
        },
        {
          id: 'js-2-3-c', type: 'bug',
          prompt: 'Par temps de pluie, ce programme conseille aussi des lunettes de soleil ! Quelle ligne faut-il remplacer ?',
          code: js`
            const meteo = "pluie";
            switch (meteo) {
              case "pluie":
                console.log("Prendre un ciré");
              // falls through
              case "soleil":
                console.log("Prendre des lunettes");
                break;
              default:
                console.log("Rien de spécial");
            }
          `,
          answer: 5,
          explain: 'Sans `break`, l’exécution **tombe** dans le cas suivant. Le commentaire `// falls through` (« on continue exprès ») est justement celui qu’ESLint accepte pour un fallthrough voulu… mais ici, il fallait un `break;`.',
          verify: { fix: '    break;', expect: 'Prendre un ciré' },
        },
        {
          id: 'js-2-3-d', type: 'fill',
          prompt: 'Complète pour afficher `Inconnu`.',
          code: js`
            const touche = "b";
            switch (touche) {
              case "a":
                console.log("Avancer");
                break;
              ___:
                console.log("Inconnu");
            }
          `,
          choices: ['default', 'else', 'case', 'otherwise'], answer: 0,
          explain: '`default` attrape toutes les valeurs qui ne correspondent à aucun `case`. `else` n’existe pas dans un `switch`, et `otherwise:` serait une simple étiquette, sans effet.',
          verify: { expect: 'Inconnu' },
        },
        {
          id: 'js-2-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let total = 0;
            const pieces = 3;
            switch (pieces) {
              case 3:
                total += 3;
              case 2:
                total += 2;
              case 1:
                total += 1;
            }
            console.log(total);
          `,
          answer: ['6'],
          explain: 'On entre au `case 3`, et faute de `break`, on traverse tous les cas suivants : 3 + 2 + 1 = 6. Un fallthrough voulu… mais **hors règles ESLint** sans commentaire `// falls through`.',
          verify: { expect: '6' },
        },
        {
          id: 'js-2-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const sons = { chat: "miaou", chien: "ouaf" };
            const animal = "poisson";
            console.log(sons[animal] ?? "...");
          `,
          choices: ['...', 'undefined', 'poisson', 'null'], answer: 0,
          explain: 'La clé `"poisson"` n’existe pas : `sons[animal]` vaut `undefined`, et `??` le remplace par `"..."`.',
          verify: { expect: '...' },
        },
        {
          id: 'js-2-3-g', type: 'choice',
          prompt: 'Avec quel opérateur `switch` compare-t-il la valeur à chaque `case` ?',
          choices: ['`===`', '`==`', '`=`', '`<=`'], answer: 0,
          explain: '`switch` utilise l’égalité **stricte** : pas de conversion de type. `0 == false` est vrai, mais un `switch (0)` n’entrera jamais dans un `case false`.',
          verify: {
            program: js`
              switch (0) {
                case false:
                  console.log("==");
                  break;
                case 0:
                  console.log("===");
              }
            `,
            expect: '===',
          },
        },
      ],
    },
    {
      id: '2-4',
      name: 'Les boucles',
      goal: 4,
      monsters: ['js_loop', 'js_falsy', 'js_loop'],
      lesson: [
        {
          text: 'La boucle `for` classique a trois parties : l’initialisation, la condition (testée avant chaque tour) et la mise à jour (faite après chaque tour).',
          code: js`
            for (let i = 0; i < 3; i++) {
              console.log("Tour", i);
            }
          `,
          out: 'Tour 0\nTour 1\nTour 2',
        },
        {
          text: '`while` répète tant que la condition est vraie ; `do … while` exécute le bloc **au moins une fois**, et teste la condition après.',
          code: js`
            let carburant = 3;
            while (carburant > 0) {
              carburant--;
            }
            console.log(carburant);
            let essais = 10;
            do {
              essais++;
            } while (essais < 5);
            console.log(essais);
          `,
          out: '0\n11',
        },
        {
          text: '`for … of` parcourt directement les **valeurs** d’un tableau, ou les caractères d’une chaîne. C’est la boucle à utiliser par défaut.',
          code: js`
            for (const ile of ["Nuage", "Brume"]) {
              console.log(ile);
            }
            for (const lettre of "JS") {
              console.log(lettre);
            }
          `,
          out: 'Nuage\nBrume\nJ\nS',
        },
        {
          text: '`break` sort de la boucle, `continue` passe au tour suivant. Attention : `for … in` parcourt les **clés** (pour un tableau, les indices… sous forme de chaînes !), pas les valeurs.',
          code: js`
            for (const i in ["a", "b"]) {
              console.log(i, typeof i);
            }
            for (let n = 0; n < 10; n++) {
              if (n % 2 === 0) {
                continue;
              }
              if (n > 5) {
                break;
              }
              console.log(n);
            }
          `,
          out: '0 string\n1 string\n1\n3\n5',
        },
      ],
      questions: [
        {
          id: 'js-2-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            for (let i = 1; i <= 3; i++) {
              console.log(i * 2);
            }
          `,
          choices: ['2\n4\n6', '1\n2\n3', '2\n4\n6\n8', '0\n2\n4'], answer: 0,
          explain: '`i` prend les valeurs 1, 2 et 3 (la condition `i <= 3` inclut 3), et on affiche le double de chacune.',
          verify: { expect: '2\n4\n6' },
        },
        {
          id: 'js-2-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let n = 10;
            do {
              console.log(n);
              n++;
            } while (n < 5);
          `,
          choices: ['10', '11', '10\n11', 'rien'], answer: 0,
          explain: '`do … while` exécute son bloc **avant** de tester la condition : 10 est affiché une fois, puis `11 < 5` est faux et la boucle s’arrête.',
          verify: { expect: '10' },
        },
        {
          id: 'js-2-4-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `10` (1 + 2 + 3 + 4), mais il ne s’arrête jamais. Quelle ligne est fautive ?',
          code: js`
            let total = 0;
            for (let i = 1; i <= 4; i--) {
              total += i;
            }
            console.log(total);
          `,
          answer: 2,
          explain: '`i--` fait **diminuer** `i` : il reste toujours inférieur ou égal à 4, et la condition ne devient jamais fausse. Il fallait `i++`. (La règle `for-direction` d’ESLint repère ce piège.)',
          verify: { fix: 'for (let i = 1; i <= 4; i++) {', expect: '10' },
        },
        {
          id: 'js-2-4-d', type: 'fill',
          prompt: 'Complète pour afficher les lettres `V`, `O`, `L`, une par ligne.',
          code: js`
            for (const lettre ___ "VOL") {
              console.log(lettre);
            }
          `,
          choices: ['of', 'in', 'from', '='], answer: 0,
          explain: '`for … of` donne les **valeurs** : ici, chaque caractère. `for … in` donnerait les indices `0` à `2`, et les deux autres ne sont pas du JavaScript valide.',
          verify: { expect: 'V\nO\nL' },
        },
        {
          id: 'js-2-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let compte = 0;
            for (const c of "banane") {
              if (c === "a") {
                compte++;
              }
            }
            console.log(compte);
          `,
          answer: ['2'],
          explain: 'La boucle passe sur chaque lettre de `"banane"`, et le `a` y apparaît deux fois.',
          verify: { expect: '2' },
        },
        {
          id: 'js-2-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            for (const i in ["x", "y"]) {
              console.log(i + 1);
            }
          `,
          choices: ['01\n11', '1\n2', 'x1\ny1', '0\n1'], answer: 0,
          explain: '`for … in` donne les **clés** du tableau, et ce sont des **chaînes** : `"0"` et `"1"`. Le `+ 1` les colle : `"01"`, puis `"11"`. Pour les valeurs, on utilise `for … of`.',
          verify: { expect: '01\n11' },
        },
        {
          id: 'js-2-4-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `3 2 1 Décollage !`',
          lines: jsLines`
            let compte = 3;
            let texte = "";
            while (compte > 0) {
              texte += compte + " ";
              compte--;
            }
            console.log(texte + "Décollage !");
          `,
          explain: 'On prépare les deux variables, puis la boucle ajoute chaque nombre au texte en décomptant. L’affichage vient **après** l’accolade fermante : il ne s’exécute qu’une fois.',
          verify: { expect: '3 2 1 Décollage !' },
        },
      ],
    },
    {
      id: '2-B',
      name: 'Le Moulin Fallthrough',
      goal: 6,
      monsters: ['js_switch'],
      boss: {
        taunt: [
          'Clac-clac-clac ! Je suis le **MOULIN FALLTHROUGH** !',
          'Mes ailes tournent sans jamais s’arrêter : chez moi, aucun `case` n’a de `break`. Une condition entre, et tout le reste dégringole !',
        ],
        defeat: ['Mes ailes… s’arrêtent… un `break`… enfin…', 'Tu maîtrises les conditions… Les ponts t’attendent… et leurs fonctions suspendues…'],
      },
      lesson: [
        {
          text: 'Le Moulin mélange tout. Révisons : `if`/`else` pour choisir, `switch` pour comparer une valeur à plusieurs cas (avec `===`, sans oublier les `break`), et `? :` pour un petit choix dans une expression.',
          code: js`
            const vent = 12;
            const force = vent > 30 ? "fort" : vent > 10 ? "moyen" : "faible";
            console.log(force);
          `,
          out: 'moyen',
        },
        {
          text: 'Une boucle peut porter une **étiquette** : `break exterieur` sort de deux boucles d’un coup. C’est rare, mais bien utile pour une recherche dans une grille.',
          code: js`
            exterieur: for (let x = 0; x < 3; x++) {
              for (let y = 0; y < 3; y++) {
                if (x + y === 3) {
                  console.log("Trouvé :", x, y);
                  break exterieur;
                }
              }
            }
          `,
          out: 'Trouvé : 1 2',
        },
        {
          text: 'Dernier conseil : une boucle `while` doit **toujours** faire évoluer sa condition. Et pour parcourir un tableau, `for … of` évite toutes les erreurs d’indice.',
          code: js`
            const iles = ["Nuage", "Brume", "Givre"];
            let i = 0;
            while (i < iles.length) {
              console.log(i, iles[i]);
              i++;
            }
          `,
          out: '0 Nuage\n1 Brume\n2 Givre',
        },
      ],
      questions: [
        {
          id: 'js-2-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            for (let x = 1; x <= 3; x++) {
              for (let y = 1; y <= 3; y++) {
                if (y === x) {
                  continue;
                }
                if (y > x) {
                  break;
                }
                console.log(x, y);
              }
            }
          `,
          choices: ['2 1\n3 1\n3 2', '1 2\n1 3\n2 3', '2 1\n3 2', '1 1\n2 2\n3 3'], answer: 0,
          explain: '`continue` saute le cas `y === x`, et `break` quitte la boucle sur `y` dès que `y > x`. On n’affiche donc que les paires où `y` est plus petit que `x`.',
          verify: { expect: '2 1\n3 1\n3 2' },
        },
        {
          id: 'js-2-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = 5;
            switch (x) {
              case 1:
                console.log("un");
              default:
                console.log("défaut");
              case 2:
                console.log("deux");
            }
          `,
          choices: ['défaut\ndeux', 'défaut', 'un\ndéfaut\ndeux', 'deux'], answer: 0,
          explain: 'Aucun `case` ne vaut 5 : on saute au `default`… qui n’a pas de `break`, et l’exécution **tombe** dans le `case 2` placé après lui. Un code **hors règles ESLint** (`no-fallthrough`), à ne pas imiter !',
          verify: { expect: 'défaut\ndeux' },
        },
        {
          id: 'js-2-b-c', type: 'bug',
          prompt: 'Ce programme affiche les trois îles en majuscules… puis plante. Quelle ligne est fautive ?',
          code: js`
            const iles = ["Nuage", "Brume", "Givre"];
            for (let i = 0; i <= iles.length; i++) {
              console.log(iles[i].toUpperCase());
            }
          `,
          answer: 2,
          explain: 'Avec `<=`, la boucle fait un tour de trop : `iles[3]` vaut `undefined` (en JavaScript, lire hors du tableau ne plante pas…), et c’est `undefined.toUpperCase()` qui lève la `TypeError`. Il fallait `<`, ou mieux, `for … of`.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')", fix: 'for (let i = 0; i < iles.length; i++) {', expect: 'NUAGE\nBRUME\nGIVRE' },
        },
        {
          id: 'js-2-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let n = 0;
            let i = 0;
            while (i < 5) {
              i++;
              if (i % 2 === 0) {
                continue;
              }
              n += i;
            }
            console.log(n);
          `,
          answer: ['9'],
          explain: '`continue` saute les nombres pairs : on additionne seulement 1, 3 et 5, ce qui fait 9.',
          verify: { expect: '9' },
        },
        {
          id: 'js-2-b-e', type: 'fill',
          prompt: 'Complète pour afficher `3` (le nombre de tours de boucle).',
          code: js`
            let tours = 0;
            for (let i = 2; i <= 6; ___) {
              tours++;
            }
            console.log(tours);
          `,
          choices: ['i += 2', 'i++', 'i += 3', 'i *= 2'], answer: 0,
          explain: 'De 2 en 2, `i` vaut 2, 4 et 6 : trois tours. Avec `i++`, il y en aurait cinq, et avec `i += 3` ou `i *= 2`, seulement deux.',
          verify: { expect: '3' },
        },
        {
          id: 'js-2-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let s = "";
            for (const a of "xy") {
              for (const b of "12") {
                s += a + b + " ";
              }
            }
            console.log(s.trim());
          `,
          choices: ['x1 x2 y1 y2', 'x1 y2', 'x1 y1 x2 y2', 'xy12'], answer: 0,
          explain: 'Pour **chaque** lettre de la boucle extérieure, la boucle intérieure fait tous ses tours. `trim()` retire l’espace en trop à la fin.',
          verify: { expect: 'x1 x2 y1 y2' },
        },
        {
          id: 'js-2-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const vitesse = 0;
            const affichee = vitesse || "à l'arrêt";
            const reelle = vitesse ?? "inconnue";
            console.log(affichee, reelle);
          `,
          choices: ["à l'arrêt 0", '0 0', "à l'arrêt inconnue", '0 inconnue'], answer: 0,
          explain: '`||` remplace 0, qui est faux. `??` le garde, car 0 n’est ni `null` ni `undefined`.',
          verify: { expect: "à l'arrêt 0" },
        },
        {
          id: 'js-2-b-h', type: 'choice',
          prompt: 'Combien de fois `console.log` est-il appelé ?',
          code: js`
            for (let i = 0; i < 10; i += 3) {
              console.log(i);
            }
          `,
          choices: ['4', '3', '10', '5'], answer: 0,
          explain: '`i` vaut 0, 3, 6 et 9. Au tour suivant, il vaudrait 12, et la condition `i < 10` arrête la boucle.',
          verify: { expect: '0\n3\n6\n9' },
        },
      ],
    },
  ],
};
