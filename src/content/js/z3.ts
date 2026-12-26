// +1 400 M — Ponts des Fonctions : fonctions, fonctions fléchées, portée, hoisting, fermetures.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z3: Zone = {
  id: 3,
  name: 'Ponts des Fonctions',
  short: 'fonctions',
  tag: '+1 400 M',
  biome: 'bridges',
  intro: 'Troisième escale : les **Ponts des Fonctions**, suspendus à 1 400 mètres entre deux îles. Chaque pont est une fonction : on y entre avec des paramètres, on en ressort avec une valeur… à condition de ne pas oublier le `return` !',
  levels: [
    {
      id: '3-1',
      name: 'Le premier pont',
      goal: 4,
      monsters: ['js_return', 'js_scope', 'js_return'],
      lesson: [
        {
          text: 'Une **fonction** regroupe des instructions sous un nom. On la déclare avec `function`, ses **paramètres** entre parenthèses, et `return` renvoie le résultat. On l’appelle avec des parenthèses.',
          code: js`
            function carre(n) {
              return n * n;
            }
            console.log(carre(4));
            console.log(carre(carre(2)));
          `,
          out: '16\n16',
        },
        {
          text: 'Sans `return`, une fonction renvoie `undefined`. Et `return` arrête la fonction **immédiatement** : ce qui suit n’est pas exécuté.',
          code: js`
            function saluer(nom) {
              console.log(\`Bonjour, \${nom} !\`);
            }
            const resultat = saluer("Ada");
            console.log(resultat);
          `,
          out: 'Bonjour, Ada !\nundefined',
        },
        {
          text: 'Un argument oublié vaut `undefined`, sans erreur. On peut donner une **valeur par défaut** à un paramètre avec `=` : elle sert quand l’argument manque.',
          code: js`
            function decoller(pilote, altitude = 500) {
              console.log(pilote, altitude);
            }
            decoller("Ada", 900);
            decoller("Lin");
            decoller();
          `,
          out: 'Ada 900\nLin 500\nundefined 500',
        },
        {
          text: 'En JavaScript, une fonction est une **valeur** comme une autre : on peut la ranger dans une variable, ou la passer à une autre fonction. Une fonction passée en argument s’appelle un **callback**.',
          code: js`
            const doubler = function (x) {
              return x * 2;
            };
            function appliquer(f, valeur) {
              return f(valeur);
            }
            console.log(appliquer(doubler, 21));
            console.log(typeof doubler);
          `,
          out: '42\nfunction',
        },
      ],
      questions: [
        {
          id: 'js-3-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function signe(n) {
              if (n < 0) {
                return "négatif";
              }
              return "positif ou nul";
            }
            console.log(signe(-3));
            console.log(signe(0));
          `,
          choices: ['négatif\npositif ou nul', 'négatif', 'positif ou nul\npositif ou nul', 'négatif\nnégatif'], answer: 0,
          explain: 'Pour -3, le premier `return` arrête la fonction tout de suite. Pour 0, la condition est fausse : on arrive au second `return`.',
          verify: { expect: 'négatif\npositif ou nul' },
        },
        {
          id: 'js-3-1-b', type: 'bug',
          prompt: 'Ce programme affiche `undefined` au lieu de `12`. Quelle ligne est fautive ?',
          code: js`
            function aire(largeur, hauteur) {
              largeur * hauteur;
            }
            console.log(aire(3, 4));
          `,
          answer: 2,
          explain: 'Le calcul est fait… puis jeté ! Sans `return`, la fonction renvoie `undefined`. Il fallait `return largeur * hauteur;`.',
          verify: { fix: '  return largeur * hauteur;', expect: '12' },
        },
        {
          id: 'js-3-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function presenter(nom, ville) {
              console.log(\`\${nom} de \${ville}\`);
            }
            presenter("Ada");
          `,
          choices: ['Ada de undefined', 'Ada de ', 'Ada de null', 'Ada'], answer: 0,
          explain: 'JavaScript ne vérifie pas le nombre d’arguments : le paramètre `ville`, oublié, vaut simplement `undefined`, et le gabarit l’écrit en toutes lettres. Une valeur par défaut (`ville = "?"`) l’aurait évité.',
          verify: { expect: 'Ada de undefined' },
        },
        {
          id: 'js-3-1-d', type: 'fill',
          prompt: 'Complète pour afficher `Vol à 1000 m`.',
          code: js`
            function voler(altitude ___ 1000) {
              console.log(\`Vol à \${altitude} m\`);
            }
            voler();
          `,
          choices: ['=', ':', '??', '==='], answer: 0,
          explain: '`altitude = 1000` donne une **valeur par défaut** au paramètre : elle sert quand l’argument manque, ou vaut `undefined`. Les autres écritures sont des erreurs de syntaxe.',
          verify: { expect: 'Vol à 1000 m' },
        },
        {
          id: 'js-3-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            function premierPair(nombres) {
              for (const n of nombres) {
                if (n % 2 === 0) {
                  return n;
                }
              }
              return -1;
            }
            console.log(premierPair([3, 7, 8, 10]));
          `,
          answer: ['8'],
          explain: 'Le `return` arrête la boucle **et** la fonction dès le premier nombre pair : 8. Le `return -1` ne sert que si aucun nombre ne convient.',
          verify: { expect: '8' },
        },
        {
          id: 'js-3-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function altitude() {
              return 300;
            }
            console.log(altitude);
            console.log(altitude());
          `,
          choices: ['[Function: altitude]\n300', '300\n300', 'undefined\n300', 'altitude\n300'], answer: 0,
          explain: 'Sans parenthèses, `altitude` désigne la fonction elle-même, et `console.log` l’affiche comme telle. Ce sont les parenthèses qui l’**appellent**.',
          verify: { expect: '[Function: altitude]\n300' },
        },
        {
          id: 'js-3-1-g', type: 'choice',
          prompt: 'Que renvoie une fonction qui se termine sans rencontrer de `return` ?',
          choices: ['`undefined`', '`null`', '`0`', 'Rien : elle lève une erreur'], answer: 0,
          explain: 'Toute fonction renvoie quelque chose : sans `return`, c’est `undefined`. C’est souvent le signe d’un `return` oublié !',
          verify: {
            program: js`
              function rien() {}
              console.log(rien());
            `,
            expect: 'undefined',
          },
        },
      ],
    },
    {
      id: '3-2',
      name: 'Les fonctions fléchées',
      goal: 4,
      monsters: ['js_arrow', 'js_return', 'js_arrow'],
      lesson: [
        {
          text: 'Les **fonctions fléchées** s’écrivent avec `=>`. Si le corps est une simple expression, elle est renvoyée **automatiquement**. Avec des accolades, il faut un vrai `return`.',
          code: js`
            const carre = (n) => n * n;
            const saluer = (nom) => {
              const message = \`Bonjour, \${nom} !\`;
              return message;
            };
            console.log(carre(5));
            console.log(saluer("Lin"));
          `,
          out: '25\nBonjour, Lin !',
        },
        {
          text: 'Deux pièges. Des accolades **sans** `return` : la fonction renvoie `undefined`. Et pour renvoyer un objet en une ligne, il faut l’entourer de **parenthèses**, sinon ses accolades sont prises pour celles d’un bloc.',
          code: js`
            const oubli = (n) => {
              n * 2;
            };
            const objet = (n) => ({ valeur: n });
            console.log(oubli(4));
            console.log(objet(4));
          `,
          out: 'undefined\n{ valeur: 4 }',
        },
        {
          text: 'Les fléchées sont parfaites comme **callbacks** : on les écrit directement dans l’appel. Prettier met toujours le paramètre entre parenthèses, même s’il est seul : `(n) => …`.',
          code: js`
            function repeter(fois, action) {
              for (let i = 1; i <= fois; i++) {
                action(i);
              }
            }
            repeter(3, (n) => console.log("Tic", n));
          `,
          out: 'Tic 1\nTic 2\nTic 3',
        },
        {
          text: 'Le **paramètre du reste** `...nombres` rassemble tous les arguments restants dans un tableau. Pratique pour accepter autant de valeurs qu’on veut.',
          code: js`
            const somme = (...nombres) => {
              let total = 0;
              for (const n of nombres) {
                total += n;
              }
              return total;
            };
            console.log(somme(1, 2, 3));
            console.log(somme());
          `,
          out: '6\n0',
        },
      ],
      questions: [
        {
          id: 'js-3-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const triple = (x) => x * 3;
            const ajouter = (a, b) => a + b;
            console.log(ajouter(triple(2), 1));
          `,
          choices: ['7', '9', '6', '8'], answer: 0,
          explain: 'On calcule d’abord `triple(2)`, qui vaut 6, puis `ajouter(6, 1)`, qui vaut 7. Sans accolades, chaque fléchée renvoie son expression.',
          verify: { expect: '7' },
        },
        {
          id: 'js-3-2-b', type: 'bug',
          prompt: 'Ce programme affiche `undefined` au lieu de `120`. Quelle ligne est fautive ?',
          code: js`
            const prixTTC = (prix) => {
              prix * 1.2;
            };
            console.log(prixTTC(100));
          `,
          answer: 2,
          explain: 'Avec des accolades, une fléchée devient un **bloc** : plus de renvoi automatique ! Il faut `return prix * 1.2;`… ou retirer les accolades : `(prix) => prix * 1.2`.',
          verify: { fix: '  return prix * 1.2;', expect: '120' },
        },
        {
          id: 'js-3-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const compter = (...valeurs) => valeurs.length;
            console.log(compter(4, 8, 15), compter());
          `,
          choices: ['3 0', '3 undefined', '1 0', '27 0'], answer: 0,
          explain: '`...valeurs` rassemble tous les arguments dans un tableau : `[4, 8, 15]`, de longueur 3. Sans argument, c’est un tableau vide, de longueur 0.',
          verify: { expect: '3 0' },
        },
        {
          id: 'js-3-2-d', type: 'fill',
          prompt: 'Complète pour afficher `true`.',
          code: js`
            const estPair = (n) ___ n % 2 === 0;
            console.log(estPair(10));
          `,
          choices: ['=>', '->', '=', '>='], answer: 0,
          explain: 'La flèche s’écrit `=>` (égal puis supérieur). `->` vient d’autres langages, et les deux autres ne font pas une fonction.',
          verify: { expect: 'true' },
        },
        {
          id: 'js-3-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const deuxFois = (f, x) => f(f(x));
            console.log(deuxFois((n) => n + 10, 1));
          `,
          answer: ['21'],
          explain: 'La fonction `(n) => n + 10` est appliquée deux fois : 1 devient 11, puis 21.',
          verify: { expect: '21' },
        },
        {
          id: 'js-3-2-f', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `10`.',
          lines: jsLines`
            const moyenne = (a, b) => {
              const somme = a + b;
              return somme / 2;
            };
            console.log(moyenne(8, 12));
          `,
          explain: 'Le corps entre accolades calcule la somme, puis la renvoie divisée par 2. Le point-virgule après l’accolade fermante termine l’instruction `const`.',
          verify: { expect: '10' },
        },
        {
          id: 'js-3-2-g', type: 'choice',
          prompt: 'Laquelle de ces fonctions fléchées renvoie bien l’objet `{ ok: true }` ?',
          choices: ['`() => ({ ok: true })`', '`() => { ok: true }`', '`() => { { ok: true } }`', '`() => [ok: true]`'], answer: 0,
          explain: 'Sans parenthèses, `{` ouvre un **bloc**, et `ok:` devient une étiquette : la fonction renvoie `undefined`. Les parenthèses forcent la lecture comme un objet.',
          verify: {
            program: js`
              const valider = () => ({ ok: true });
              console.log(valider());
            `,
            expect: '{ ok: true }',
          },
        },
      ],
    },
    {
      id: '3-3',
      name: 'Portée et hoisting',
      goal: 4,
      monsters: ['js_scope', 'js_arrow', 'js_scope'],
      lesson: [
        {
          text: 'Une variable `let` ou `const` n’existe que dans son **bloc**, entre les accolades où elle est déclarée. Une variable intérieure peut porter le même nom qu’une extérieure : elle la **masque**, le temps du bloc.',
          code: js`
            const vent = "faible";
            {
              const vent = "fort";
              console.log("Dans le bloc :", vent);
            }
            console.log("Dehors :", vent);
          `,
          out: 'Dans le bloc : fort\nDehors : faible',
        },
        {
          text: 'Une fonction voit les variables de l’endroit où elle est **écrite** (la portée lexicale). Les variables déclarées dans la fonction, elles, restent invisibles de l’extérieur.',
          code: js`
            let compteur = 0;
            function incrementer() {
              const pas = 2;
              compteur += pas;
            }
            incrementer();
            incrementer();
            console.log(compteur);
          `,
          out: '4',
        },
        {
          text: 'Le **hoisting** (« hissage ») remonte les déclarations en haut de leur portée : une `function` peut être appelée **avant** sa ligne. Mais un `let` ou un `const` lu trop tôt lève une `ReferenceError`.',
          code: js`
            console.log(double(21));
            function double(n) {
              return n * 2;
            }
          `,
          out: '42',
        },
        {
          text: 'Et `var` ? Hissée elle aussi, elle vaut `undefined` avant sa ligne, et elle **ignore les blocs** : elle fuit hors d’un `if` ou d’une boucle. Ce code est **hors règles ESLint** (`no-var`) : il montre justement pourquoi on ne l’utilise plus.',
          code: js`
            console.log(ancien);
            var ancien = "vieux mot-clé";
            if (ancien) {
              var fuite = "je sors du bloc";
            }
            console.log(fuite);
          `,
          out: 'undefined\nje sors du bloc',
        },
      ],
      questions: [
        {
          id: 'js-3-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const nom = "Ada";
            function afficher() {
              const nom = "Lin";
              console.log(nom);
            }
            afficher();
            console.log(nom);
          `,
          choices: ['Lin\nAda', 'Lin\nLin', 'Ada\nAda', 'Ada\nLin'], answer: 0,
          explain: 'Dans la fonction, le `nom` intérieur **masque** celui du dehors. Une fois sorti, on retrouve le `nom` extérieur, qui n’a jamais changé.',
          verify: { expect: 'Lin\nAda' },
        },
        {
          id: 'js-3-3-b', type: 'bug',
          prompt: 'Ce programme devrait afficher le meilleur score, `45`, mais il affiche `0`. Quelle ligne est fautive ?',
          code: js`
            let meilleur = 0;
            for (const score of [12, 45, 30]) {
              if (score > meilleur) {
                let meilleur = score;
              }
            }
            console.log(meilleur);
          `,
          answer: 4,
          explain: '`let meilleur` déclare une **nouvelle** variable, qui n’existe que dans le bloc du `if` et masque celle du dehors. Il fallait simplement réaffecter : `meilleur = score;`. (La règle `prefer-const` d’ESLint met d’ailleurs la puce à l’oreille : ce `let` n’est jamais réaffecté.)',
          verify: { fix: '    meilleur = score;', expect: '45' },
        },
        {
          id: 'js-3-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(vitesse);
            var vitesse = 120;
            console.log(vitesse);
          `,
          choices: ['undefined\n120', '120\n120', 'null\n120', '0\n120'], answer: 0,
          explain: 'La déclaration `var vitesse` est hissée en haut, mais pas sa valeur : avant la ligne 2, `vitesse` vaut `undefined`. Avec `let`, la ligne 1 lèverait une `ReferenceError`, bien plus claire. Code **hors règles ESLint** (`no-var`).',
          verify: { expect: 'undefined\n120' },
        },
        {
          id: 'js-3-3-d', type: 'fill',
          prompt: 'Complète pour afficher `2`.',
          code: js`
            let compteur = 0;
            function compter() {
              ___ += 1;
            }
            compter();
            compter();
            console.log(compteur);
          `,
          choices: ['compteur', 'let compteur', 'const compteur', 'this.compteur'], answer: 0,
          explain: 'La fonction voit la variable `compteur` du dehors et la modifie. `let compteur += 1` est une erreur de syntaxe, et `this` vaut `undefined` dans une fonction simple (mode strict) : `this.compteur` lèverait une `TypeError`.',
          verify: { expect: '2' },
        },
        {
          id: 'js-3-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let x = 1;
            function f() {
              x = x * 10;
              return x;
            }
            const a = f();
            const b = f();
            console.log(a + b);
          `,
          answer: ['110'],
          explain: 'Chaque appel modifie la **même** variable `x`, déclarée dehors : le premier renvoie 10, le second 100. Et 10 + 100 = 110.',
          verify: { expect: '110' },
        },
        {
          id: 'js-3-3-f', type: 'choice',
          prompt: 'Que se passe-t-il quand on appelle `monter()` ?',
          code: js`
            const altitude = 100;
            function monter() {
              console.log(altitude);
              const altitude = 200;
            }
            monter();
          `,
          choices: ['Une `ReferenceError`', 'Il affiche `100`', 'Il affiche `undefined`', 'Il affiche `200`'], answer: 0,
          explain: 'Le `const altitude` de la fonction est hissé en haut de **son** bloc : il masque celui du dehors dès la première ligne. Mais il est dans sa « zone morte » jusqu’à sa déclaration : « Cannot access \'altitude\' before initialization ».',
          verify: { raises: "ReferenceError: Cannot access 'altitude' before initialization" },
        },
        {
          id: 'js-3-3-g', type: 'choice',
          prompt: 'Où une variable déclarée avec `let` à l’intérieur d’un `if { … }` est-elle visible ?',
          choices: ['Seulement dans ce bloc', 'Dans toute la fonction', 'Dans tout le programme', 'Partout après sa déclaration'], answer: 0,
          explain: '`let` et `const` ont une **portée de bloc** : leur variable disparaît à l’accolade fermante. Seul le vieux `var` s’étend à toute la fonction.',
          verify: {
            program: js`
              if (Math.PI > 3) {
                let secret = 42;
              }
              console.log(typeof secret);
            `,
            expect: 'undefined',
          },
        },
      ],
    },
    {
      id: '3-4',
      name: 'Les fermetures',
      goal: 4,
      monsters: ['js_closure', 'js_scope', 'js_closure'],
      lesson: [
        {
          text: 'Une fonction créée dans une autre **se souvient** des variables de l’endroit où elle est née, même une fois cette fonction terminée. C’est une **fermeture** (closure) : ici, `n` survit entre les appels.',
          code: js`
            function creerCompteur() {
              let n = 0;
              return () => {
                n++;
                return n;
              };
            }
            const compteur = creerCompteur();
            console.log(compteur(), compteur(), compteur());
          `,
          out: '1 2 3',
        },
        {
          text: 'Chaque appel de `creerCompteur` crée un **nouvel** environnement : deux compteurs ne partagent rien. (`++n` augmente `n` puis renvoie sa nouvelle valeur.)',
          code: js`
            function creerCompteur() {
              let n = 0;
              return () => ++n;
            }
            const a = creerCompteur();
            const b = creerCompteur();
            a();
            a();
            console.log(a(), b());
          `,
          out: '3 1',
        },
        {
          text: 'Les fermetures servent de **fabriques** : une fonction qui fabrique des fonctions sur mesure, chacune avec ses propres réglages.',
          code: js`
            function multiplicateur(facteur) {
              return (x) => x * facteur;
            }
            const double = multiplicateur(2);
            const triple = multiplicateur(3);
            console.log(double(7), triple(7));
          `,
          out: '14 21',
        },
        {
          text: 'Dans une boucle `for`, `let` crée une **nouvelle** variable à chaque tour : chaque fonction garde la sienne. Avec `var`, elles partageraient toutes la même… qui vaudrait 3 à la fin !',
          code: js`
            const fonctions = [];
            for (let i = 0; i < 3; i++) {
              fonctions.push(() => i);
            }
            console.log(fonctions[0](), fonctions[2]());
          `,
          out: '0 2',
        },
      ],
      questions: [
        {
          id: 'js-3-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function creerTirelire() {
              let total = 0;
              return (piece) => {
                total += piece;
                return total;
              };
            }
            const tirelire = creerTirelire();
            tirelire(5);
            tirelire(10);
            console.log(tirelire(1));
          `,
          choices: ['16', '1', '15', 'undefined'], answer: 0,
          explain: 'La fonction renvoyée garde `total` en mémoire entre les appels : 5, puis 15, puis 16.',
          verify: { expect: '16' },
        },
        {
          id: 'js-3-4-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `2`, mais il affiche `1`. Quelle ligne est fautive ?',
          code: js`
            function creerCompteur() {
              let n = 0;
              return () => {
                n++;
                return n;
              };
            }
            const compter = creerCompteur();
            compter();
            console.log(creerCompteur()());
          `,
          answer: 10,
          explain: '`creerCompteur()()` fabrique un **nouveau** compteur, tout neuf, et l’appelle une fois : 1. Pour continuer le compte, il faut rappeler le même : `compter()`.',
          verify: { fix: 'console.log(compter());', expect: '2' },
        },
        {
          id: 'js-3-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const actions = [];
            for (var i = 0; i < 3; i++) {
              actions.push(() => i);
            }
            console.log(actions[0](), actions[1]());
          `,
          choices: ['3 3', '0 1', '0 0', '2 2'], answer: 0,
          explain: 'Avec `var`, il n’y a **qu’une seule** variable `i` pour toute la boucle : les trois fonctions la partagent, et elle vaut 3 à la fin. Avec `let`, chaque tour aurait la sienne, et on lirait `0 1`. Code **hors règles ESLint** (`no-var`).',
          verify: { expect: '3 3' },
        },
        {
          id: 'js-3-4-d', type: 'fill',
          prompt: 'Complète pour afficher `15`.',
          code: js`
            function multiplicateur(facteur) {
              return (x) => x * ___;
            }
            const triple = multiplicateur(3);
            console.log(triple(5));
          `,
          choices: ['facteur', 'x', '3x', 'triple'], answer: 0,
          explain: 'La fonction fléchée se souvient de `facteur`, qui vaut 3 pour `triple` : 5 × 3 = 15. Avec `x`, on obtiendrait 25.',
          verify: { expect: '15' },
        },
        {
          id: 'js-3-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            function creerCompteur(depart) {
              let n = depart;
              return () => (n += 10);
            }
            const a = creerCompteur(5);
            const b = creerCompteur(100);
            a();
            b();
            console.log(a());
          `,
          answer: ['25'],
          explain: '`a` et `b` ont chacun **leur** `n`. Celui de `a` part de 5 et prend 10 à chaque appel : 15, puis 25. Les appels à `b` ne le touchent pas.',
          verify: { expect: '25' },
        },
        {
          id: 'js-3-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function creerPorteMonnaie() {
              let argent = 0;
              const deposer = (somme) => {
                argent += somme;
              };
              const solde = () => argent;
              return [deposer, solde];
            }
            const [deposer, solde] = creerPorteMonnaie();
            deposer(30);
            deposer(12);
            console.log(solde());
          `,
          choices: ['42', '0', '12', 'undefined'], answer: 0,
          explain: 'Les deux fonctions sont nées dans le même appel : elles partagent **la même** variable `argent`. `deposer` la modifie, `solde` la lit.',
          verify: { expect: '42' },
        },
        {
          id: 'js-3-4-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `2`.',
          lines: jsLines`
            function creerChrono() {
              let tics = 0;
              return () => ++tics;
            }
            const chrono = creerChrono();
            chrono();
            console.log(chrono());
          `,
          explain: 'La fabrique déclare `tics`, puis renvoie la fonction qui l’incrémente. On fabrique un chrono, on l’appelle une première fois (1), et on affiche le résultat du second appel (2).',
          verify: { expect: '2' },
        },
      ],
    },
    {
      id: '3-B',
      name: 'Le Troll du Hoisting',
      goal: 6,
      monsters: ['js_hoist'],
      boss: {
        taunt: [
          'GRRR ! Qui ose traverser MON pont ? Je suis le **TROLL DU HOISTING** !',
          'Moi, je **hisse** tout en haut : les fonctions, les `var`… Tu crois lire ton code de haut en bas ? Ha ! Chez moi, ce qui est en bas se retrouve en haut !',
        ],
        defeat: ['Grrr… tu as compris… le hoisting… et les fermetures…', 'Passe ton chemin… Le Bazar des Tableaux t’attend… et ses marchands qui modifient tout sur place…'],
      },
      lesson: [
        {
          text: 'Le Troll mélange tout. Révisons : les fonctions déclarées avec `function` sont hissées **entières** ; une fonction rangée dans une `const` ne peut être appelée qu’**après** sa ligne.',
          code: js`
            console.log(planer());
            function planer() {
              return "Je plane !";
            }
            const atterrir = () => "Posé.";
            console.log(atterrir());
          `,
          out: 'Je plane !\nPosé.',
        },
        {
          text: 'Une fonction peut s’appeler elle-même : c’est la **récursivité**. Il lui faut un **cas de base** qui s’arrête, sinon la pile d’appels déborde : `RangeError: Maximum call stack size exceeded`.',
          code: js`
            function compteARebours(n) {
              if (n === 0) {
                return "Décollage !";
              }
              return \`\${n}… \${compteARebours(n - 1)}\`;
            }
            console.log(compteARebours(3));
          `,
          out: '3… 2… 1… Décollage !',
        },
        {
          text: 'Dernier piège : après un `return` seul sur sa ligne, JavaScript ajoute un point-virgule… et la fonction renvoie `undefined` ! Pour une longue valeur, on ouvre une parenthèse **sur la ligne du `return`**.',
          code: js`
            function peutDecoller(carburant, vent, pilote) {
              return (
                carburant > 20 && vent < 50 && pilote !== undefined && pilote !== "fatigué"
              );
            }
            console.log(peutDecoller(80, 12, "Ada"));
          `,
          out: 'true',
        },
      ],
      questions: [
        {
          id: 'js-3-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(typeof decoller);
            console.log(decoller());
            function decoller() {
              return "En l'air !";
            }
          `,
          choices: ["function\nEn l'air !", "undefined\nEn l'air !", 'undefined\nundefined', 'function\nundefined'], answer: 0,
          explain: 'Une déclaration `function` est hissée **entière**, corps compris : dès la première ligne, `decoller` est une fonction qu’on peut appeler.',
          verify: { expect: "function\nEn l'air !" },
        },
        {
          id: 'js-3-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function somme(n) {
              if (n <= 0) {
                return 0;
              }
              return n + somme(n - 1);
            }
            console.log(somme(4));
          `,
          choices: ['10', '4', '24', '0'], answer: 0,
          explain: '`somme(4)` vaut 4 + `somme(3)`, qui vaut 3 + `somme(2)`… jusqu’au cas de base, `somme(0)`, qui vaut 0. Au total : 4 + 3 + 2 + 1 + 0 = 10.',
          verify: { expect: '10' },
        },
        {
          id: 'js-3-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `32` (2 puissance 5), mais il plante. Quelle ligne est fautive ?',
          code: js`
            function puissance(base, exposant) {
              if (exposant === 0) {
                return 1;
              }
              return base * puissance(base, exposant);
            }
            console.log(puissance(2, 5));
          `,
          answer: 5,
          explain: 'L’appel récursif repart avec le **même** exposant : on n’atteint jamais le cas de base, et la pile d’appels déborde. Il fallait `exposant - 1`.',
          verify: { raises: 'RangeError: Maximum call stack size exceeded', fix: '  return base * puissance(base, exposant - 1);', expect: '32' },
        },
        {
          id: 'js-3-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            function f(n) {
              return n < 10 ? f(n * 2) : n;
            }
            console.log(f(3));
          `,
          answer: ['12'],
          explain: '3 est plus petit que 10 : on rappelle `f(6)`, puis `f(12)`. 12 n’est plus plus petit que 10 : il est renvoyé tel quel.',
          verify: { expect: '12' },
        },
        {
          id: 'js-3-b-e', type: 'fill',
          prompt: 'Complète le cas de base pour afficher `4`.',
          code: js`
            function longueur(texte) {
              if (texte === ___) {
                return 0;
              }
              return 1 + longueur(texte.slice(1));
            }
            console.log(longueur("ciel"));
          `,
          choices: ['""', 'null', 'undefined', '0'], answer: 0,
          explain: '`texte.slice(1)` renvoie le texte sans sa première lettre : `"ciel"`, `"iel"`, `"el"`, `"l"`, puis `""`. C’est la chaîne vide qu’il faut attendre : elle n’est jamais égale (`===`) à `null`, `undefined` ou `0`, et la récursion ne s’arrêterait pas.',
          verify: { expect: '4' },
        },
        {
          id: 'js-3-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function meteo() {
              return
                "Grand soleil";
            }
            console.log(meteo());
          `,
          choices: ['undefined', 'Grand soleil', 'null', '"Grand soleil"'], answer: 0,
          explain: 'JavaScript ajoute un point-virgule après un `return` seul sur sa ligne : la fonction s’arrête là et renvoie `undefined`. Ce code est **hors Prettier** : en le reformatant, Prettier aurait écrit `return;` et révélé le piège (la règle `no-unreachable` d’ESLint le signale aussi).',
          verify: { expect: 'undefined' },
        },
        {
          id: 'js-3-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const tics = [];
            for (let i = 1; i <= 3; i++) {
              tics.push(() => i * 10);
            }
            console.log(tics[0]() + tics[2]());
          `,
          choices: ['40', '60', '80', '20'], answer: 0,
          explain: 'Avec `let`, chaque tour a son propre `i` : la première fonction garde 1, la troisième garde 3. 10 + 30 = 40. (Avec `var`, toutes verraient le `i` final, 4 : on obtiendrait 80.)',
          verify: { expect: '40' },
        },
        {
          id: 'js-3-b-h', type: 'choice',
          prompt: 'Quelle erreur lève une fonction récursive qui n’a pas de cas de base ?',
          choices: ['`RangeError: Maximum call stack size exceeded`', '`TypeError: f is not a function`', '`SyntaxError: Unexpected token`', 'Aucune : le programme tourne à l’infini'], answer: 0,
          explain: 'Chaque appel en attente occupe une place sur la **pile d’appels**. Sans cas de base, elle finit par déborder : c’est le fameux « stack overflow ».',
          verify: {
            program: js`
              function sansFin(n) {
                return sansFin(n + 1);
              }
              try {
                sansFin(0);
              } catch (erreur) {
                console.log(erreur.name);
              }
            `,
            expect: 'RangeError',
          },
        },
      ],
    },
  ],
};
