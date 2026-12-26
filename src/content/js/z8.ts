// +5 500 M — La Grande Horloge : async/await, promesses en parallèle, générateurs, boucle d'événements.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z8: Zone = {
  id: 8,
  name: 'La Grande Horloge',
  short: 'async',
  tag: '+5 500 M',
  biome: 'clocktower',
  intro: 'Dernière escale : la **Grande Horloge**, à 5 500 mètres, au sommet de l’archipel. Ses rouages cadencent la boucle d’événements… et le **Seigneur Undefined** s’y est installé. Ici, plus de bugs grossiers : `async`, `await`, générateurs, promesses en parallèle. Tout est une question de **timing**.',
  levels: [
    {
      id: '8-1',
      name: 'async et await',
      goal: 4,
      monsters: ['js_await', 'js_pending', 'js_await'],
      lesson: [
        {
          text: 'Une fonction `async` peut **attendre** une promesse avec `await` : elle se met en pause jusqu’à ce que la promesse soit tenue, puis reprend avec sa valeur. Pendant la pause, le reste du programme continue !',
          code: js`
            function attendre(ms) {
              return new Promise((resolve) => setTimeout(resolve, ms));
            }
            async function decoller() {
              console.log("Contact…");
              await attendre(50);
              console.log("Décollage !");
              return "en vol";
            }
            decoller().then((etat) => console.log("État :", etat));
            console.log("(le programme continue)");
          `,
          out: 'Contact…\n(le programme continue)\nDécollage !\nÉtat : en vol',
        },
        {
          text: 'Une fonction `async` renvoie **toujours** une promesse, même si elle renvoie une simple valeur : son `return` sert à tenir la promesse.',
          code: js`
            async function altitude() {
              return 5500;
            }
            console.log(altitude());
            altitude().then((a) => console.log(a));
          `,
          out: 'Promise { 5500 }\n5500',
        },
        {
          text: 'Dans un **module**, comme tous nos programmes, on peut même utiliser `await` au premier niveau, hors de toute fonction. Le code se lit alors comme du code ordinaire, de haut en bas.',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const tic = await attendre(30, "tic");
            const tac = await attendre(30, "tac");
            console.log(tic, tac);
          `,
          out: 'tic tac',
        },
        {
          text: 'Si la promesse attendue est rompue, `await` **lance** l’erreur : on la rattrape avec un `try … catch` ordinaire. Fini les `.then` et les `.catch` en cascade !',
          code: js`
            async function charger(ile) {
              if (ile === "Atlantide") {
                throw new Error(\`\${ile} introuvable\`);
              }
              return \`carte de \${ile}\`;
            }
            try {
              console.log(await charger("Brume"));
              console.log(await charger("Atlantide"));
            } catch (erreur) {
              console.log("Erreur :", erreur.message);
            }
          `,
          out: 'carte de Brume\nErreur : Atlantide introuvable',
        },
      ],
      questions: [
        {
          id: 'js-8-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            async function f() {
              console.log("A");
              await null;
              console.log("B");
            }
            f();
            console.log("C");
          `,
          choices: ['A\nC\nB', 'A\nB\nC', 'C\nA\nB', 'A\nC'], answer: 0,
          explain: 'Une fonction `async` s’exécute normalement **jusqu’au premier `await`**. Là, elle se met en pause et rend la main : `C` s’affiche, puis la fonction reprend pour afficher `B`.',
          verify: { expect: 'A\nC\nB' },
        },
        {
          id: 'js-8-1-b', type: 'bug',
          prompt: 'Ce programme affiche `Ciel : [object Promise]` au lieu de `Ciel : dégagé`. Quelle ligne est fautive ?',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            async function meteo() {
              const ciel = attendre(20, "dégagé");
              console.log(\`Ciel : \${ciel}\`);
            }
            meteo();
          `,
          answer: 5,
          explain: 'Sans `await`, `ciel` contient la **promesse**, pas sa valeur : convertie en texte, elle donne `[object Promise]`. Avec `await`, on attend la valeur.',
          verify: { fix: '  const ciel = await attendre(20, "dégagé");', expect: 'Ciel : dégagé' },
        },
        {
          id: 'js-8-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            async function double(n) {
              return n * 2;
            }
            const resultat = double(21);
            console.log(resultat instanceof Promise, typeof resultat);
          `,
          choices: ['true object', 'false number', 'true promise', 'false object'], answer: 0,
          explain: 'Une fonction `async` renvoie toujours une promesse, même pour un calcul immédiat. Et une promesse est un objet : `typeof` répond `"object"`.',
          verify: { expect: 'true object' },
        },
        {
          id: 'js-8-1-d', type: 'fill',
          prompt: 'Complète pour afficher `Fini`.',
          code: js`
            function attendre(ms) {
              return new Promise((resolve) => setTimeout(resolve, ms));
            }
            ___ function sequence() {
              await attendre(10);
              console.log("Fini");
            }
            sequence();
          `,
          choices: ['async', 'await', 'static', 'function'], answer: 0,
          explain: '`await` n’est permis que dans une fonction déclarée `async` (ou au premier niveau d’un module). Sans le mot-clé, c’est une erreur de syntaxe.',
          verify: { expect: 'Fini' },
        },
        {
          id: 'js-8-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            async function compter() {
              let total = 0;
              for (const n of [1, 2, 3]) {
                total += await Promise.resolve(n * 10);
              }
              return total;
            }
            console.log(await compter());
          `,
          answer: ['60'],
          explain: 'Chaque tour attend sa promesse, puis ajoute sa valeur : 10 + 20 + 30. Le `await` final récupère le total renvoyé par la fonction.',
          verify: { expect: '60' },
        },
        {
          id: 'js-8-1-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            async function verifier() {
              throw new Error("Moteur noyé");
            }
            verifier();
            console.log("Vérification lancée");
          `,
          choices: ['Il affiche `Vérification lancée`, puis Node plante', 'Node plante tout de suite, sans rien afficher', 'Il affiche `Vérification lancée`, et l’erreur est ignorée', 'Il affiche `Moteur noyé`'], answer: 0,
          explain: 'Dans une fonction `async`, `throw` ne fait pas planter tout de suite : il **rompt** la promesse renvoyée. Mais personne ne l’attend ni ne la rattrape : rejet non géré, et Node s’arrête.',
          verify: { raises: 'Error: Moteur noyé' },
        },
        {
          id: 'js-8-1-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `Plein : 80 %`.',
          lines: jsLines`
            const preparer = async () => {
              const carburant = await Promise.resolve(80);
              return \`Plein : \${carburant} %\`;
            };
            const message = await preparer();
            console.log(message);
          `,
          explain: 'La fonction attend le carburant **avant** de construire son message. Au premier niveau du module, `await preparer()` récupère ce message, qu’on affiche ensuite.',
          verify: { expect: 'Plein : 80 %' },
        },
      ],
    },
    {
      id: '8-2',
      name: 'Promesses en parallèle',
      goal: 4,
      monsters: ['js_all', 'js_await', 'js_all'],
      lesson: [
        {
          text: '`Promise.all` lance plusieurs tâches **en même temps** et attend qu’elles soient toutes finies. Les résultats arrivent dans l’ordre du tableau, pas dans l’ordre d’arrivée.',
          code: js`
            function tache(nom, ms) {
              console.log("début", nom);
              return new Promise((resolve) => {
                setTimeout(() => {
                  console.log("fin", nom);
                  resolve(nom);
                }, ms);
              });
            }
            const resultats = await Promise.all([tache("A", 60), tache("B", 20)]);
            console.log(resultats);
          `,
          out: "début A\ndébut B\nfin B\nfin A\n[ 'A', 'B' ]",
        },
        {
          text: 'Si une seule promesse est rompue, `Promise.all` est rompue aussitôt. `Promise.allSettled`, elle, attend tout le monde et rend un bilan pour chacune : `status`, puis `value` ou `reason`.',
          code: js`
            const bilans = await Promise.allSettled([
              Promise.resolve("Brume"),
              Promise.reject(new Error("Orage")),
            ]);
            for (const bilan of bilans) {
              console.log(bilan.status, bilan.value ?? bilan.reason.message);
            }
          `,
          out: 'fulfilled Brume\nrejected Orage',
        },
        {
          text: '`Promise.race` donne le résultat de la **première** promesse terminée. Pratique pour imposer un délai maximum à une tâche trop lente.',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const premier = await Promise.race([attendre(50, "lent"), attendre(10, "vif")]);
            console.log(premier);
          `,
          out: 'vif',
        },
        {
          text: 'Pour traiter tout un tableau en parallèle : `map` fabrique une promesse par élément, et `Promise.all` les attend toutes.',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const iles = ["Brume", "Givre", "Dune"];
            const cartes = await Promise.all(
              iles.map((ile) => attendre(20, \`carte \${ile}\`)),
            );
            console.log(cartes);
          `,
          out: "[ 'carte Brume', 'carte Givre', 'carte Dune' ]",
        },
      ],
      questions: [
        {
          id: 'js-8-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const resultats = await Promise.all([
              attendre(30, "lent"),
              attendre(10, "vif"),
            ]);
            console.log(resultats);
          `,
          choices: ["[ 'lent', 'vif' ]", "[ 'vif', 'lent' ]", 'vif', "[ Promise { 'lent' }, Promise { 'vif' } ]"], answer: 0,
          explain: '`vif` termine en premier, mais `Promise.all` range les résultats dans l’ordre **du tableau** d’origine.',
          verify: { expect: "[ 'lent', 'vif' ]" },
        },
        {
          id: 'js-8-2-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `3`, le nombre de vérifications faites, mais il plante sur la panne de radio. Quelle ligne est fautive ?',
          code: js`
            const verifs = [
              Promise.resolve("moteur OK"),
              Promise.reject(new Error("radio HS")),
              Promise.resolve("ailes OK"),
            ];
            const bilans = await Promise.all(verifs);
            console.log(bilans.length);
          `,
          answer: 6,
          explain: '`Promise.all` est rompue dès le premier échec, et l’erreur fait planter le programme. Pour obtenir le bilan de **toutes** les vérifications, réussies ou non : `Promise.allSettled`.',
          verify: { raises: 'Error: radio HS', fix: 'const bilans = await Promise.allSettled(verifs);', expect: '3' },
        },
        {
          id: 'js-8-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const gagnant = await Promise.race([attendre(40, "Ada"), attendre(20, "Lin")]);
            console.log(gagnant);
          `,
          choices: ['Lin', 'Ada', "[ 'Ada', 'Lin' ]", "[ 'Lin', 'Ada' ]"], answer: 0,
          explain: '`Promise.race` donne la valeur de la **première** promesse terminée : Lin arrive au bout de 20 ms, avant Ada.',
          verify: { expect: 'Lin' },
        },
        {
          id: 'js-8-2-d', type: 'fill',
          prompt: 'Complète pour afficher `[ 1, 2, 3 ]`.',
          code: js`
            const taches = [Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)];
            const valeurs = await Promise.___(taches);
            console.log(valeurs);
          `,
          choices: ['all', 'race', 'any', 'resolve'], answer: 0,
          explain: '`Promise.all` rassemble **toutes** les valeurs dans un tableau. `race` et `any` n’en garderaient qu’une, et `resolve` emballerait le tableau de promesses tel quel.',
          verify: { expect: '[ 1, 2, 3 ]' },
        },
        {
          id: 'js-8-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const bilans = await Promise.allSettled([
              Promise.resolve(10),
              Promise.reject(new Error("x")),
              Promise.resolve(5),
            ]);
            const total = bilans
              .filter((bilan) => bilan.status === "fulfilled")
              .reduce((somme, bilan) => somme + bilan.value, 0);
            console.log(total);
          `,
          answer: ['15'],
          explain: '`allSettled` rend trois bilans. On ne garde que les réussis (10 et 5), puis on additionne leurs valeurs.',
          verify: { expect: '15' },
        },
        {
          id: 'js-8-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const journal = [];
            async function tache(nom) {
              journal.push(\`début \${nom}\`);
              await null;
              journal.push(\`fin \${nom}\`);
            }
            await Promise.all([tache("A"), tache("B")]);
            console.log(journal.join(", "));
          `,
          choices: ['début A, début B, fin A, fin B', 'début A, fin A, début B, fin B', 'début B, début A, fin A, fin B', 'début A, début B, fin B, fin A'], answer: 0,
          explain: 'Les deux tâches démarrent l’une après l’autre, et chacune se met en pause à son `await`. Elles reprennent ensuite dans l’ordre où elles se sont mises en pause : `A`, puis `B`.',
          verify: { expect: 'début A, début B, fin A, fin B' },
        },
        {
          id: 'js-8-2-g', type: 'choice',
          prompt: 'Que fait `Promise.all` si l’une des promesses est rompue ?',
          choices: ['Elle est rompue aussitôt, avec cette erreur', 'Elle attend les autres et ignore l’échec', 'Elle met `undefined` à la place du résultat manquant', 'Elle relance la promesse rompue'], answer: 0,
          explain: '`Promise.all`, c’est « tout ou rien » : au premier échec, elle est rompue avec cette erreur. Pour tout récupérer malgré les échecs : `Promise.allSettled`.',
          verify: {
            program: js`
              try {
                await Promise.all([Promise.resolve(1), Promise.reject(new Error("panne"))]);
              } catch (e) {
                console.log("rompue :", e.message);
              }
            `,
            expect: 'rompue : panne',
          },
        },
      ],
    },
    {
      id: '8-3',
      name: 'Les générateurs',
      goal: 4,
      monsters: ['js_yield', 'js_all', 'js_yield'],
      lesson: [
        {
          text: 'Une fonction **génératrice** (`function*`) produit ses valeurs une à une, avec `yield`. Chaque appel à `next()` la fait avancer jusqu’au `yield` suivant, et renvoie `{ value, done }`.',
          code: js`
            function* horloge() {
              yield "tic";
            }
            const h = horloge();
            console.log(h.next());
            console.log(h.next());
          `,
          out: "{ value: 'tic', done: false }\n{ value: undefined, done: true }",
        },
        {
          text: 'Un générateur se parcourt avec `for … of`, ou s’étale dans un tableau avec `...`. C’est un **itérable**, comme les tableaux, les chaînes, les `Map` et les `Set`.',
          code: js`
            function* compteARebours(n) {
              for (let i = n; i > 0; i--) {
                yield i;
              }
            }
            for (const t of compteARebours(3)) {
              console.log(t);
            }
            console.log([...compteARebours(4)]);
          `,
          out: '3\n2\n1\n[ 4, 3, 2, 1 ]',
        },
        {
          text: 'Un générateur est **paresseux** : il ne calcule une valeur que lorsqu’on la demande. Il peut donc être infini, tant qu’on s’arrête à temps !',
          code: js`
            function* naturels() {
              let n = 1;
              while (true) {
                yield n++;
              }
            }
            const premiers = [];
            for (const n of naturels()) {
              if (n > 4) {
                break;
              }
              premiers.push(n);
            }
            console.log(premiers);
          `,
          out: '[ 1, 2, 3, 4 ]',
        },
        {
          text: 'Un itérateur ne sert **qu’une fois** : une fois parcouru, il est épuisé. Pour recommencer, il faut en créer un nouveau.',
          code: js`
            const it = [10, 20, 30][Symbol.iterator]();
            console.log(it.next().value);
            console.log([...it]);
            console.log([...it]);
          `,
          out: '10\n[ 20, 30 ]\n[]',
        },
      ],
      questions: [
        {
          id: 'js-8-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function* lettres() {
              yield "a";
              yield "b";
              yield "c";
            }
            console.log([...lettres()].join("-"));
          `,
          choices: ['a-b-c', 'abc', 'a', 'c'], answer: 0,
          explain: 'L’étalement `...` demande toutes les valeurs du générateur, une à une, et les range dans un tableau. `join` les recolle avec des tirets.',
          verify: { expect: 'a-b-c' },
        },
        {
          id: 'js-8-3-b', type: 'bug',
          prompt: 'Ce programme devrait afficher deux fois `2`, mais la seconde ligne affiche `0`. Quelle ligne est fautive ?',
          code: js`
            function* couleurs() {
              yield "rouge";
              yield "vert";
            }
            const gen = couleurs();
            console.log([...gen].length);
            console.log([...gen].length);
          `,
          answer: 7,
          explain: 'Le premier étalement a **épuisé** le générateur : il n’a plus rien à donner. Il faut en créer un neuf en rappelant `couleurs()`.',
          verify: { fix: 'console.log([...couleurs()].length);', expect: '2\n2' },
        },
        {
          id: 'js-8-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function* f() {
              yield 1;
              return 2;
            }
            const g = f();
            console.log(g.next().value, g.next().value, g.next().value);
          `,
          choices: ['1 2 undefined', '1 undefined undefined', '1 2 2', '1 2 3'], answer: 0,
          explain: 'Le premier `next()` s’arrête au `yield 1`. Le deuxième va jusqu’au `return 2` : valeur 2, et `done` passe à `true`. Ensuite, le générateur est fini : `undefined`.',
          verify: { expect: '1 2 undefined' },
        },
        {
          id: 'js-8-3-d', type: 'fill',
          prompt: 'Complète pour afficher `[ 0, 2, 4, 6 ]`.',
          code: js`
            function* pairs() {
              for (let n = 0; n <= 6; n += 2) {
                ___ n;
              }
            }
            console.log([...pairs()]);
          `,
          choices: ['yield', 'return', 'await', 'emit'], answer: 0,
          explain: '`yield` fournit une valeur et met le générateur en pause, jusqu’à la demande suivante. Un `return` terminerait tout dès le premier tour : on obtiendrait `[]`.',
          verify: { expect: '[ 0, 2, 4, 6 ]' },
        },
        {
          id: 'js-8-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            function* puissancesDeDeux() {
              let p = 1;
              while (true) {
                yield p;
                p *= 2;
              }
            }
            const gen = puissancesDeDeux();
            let somme = 0;
            for (let i = 0; i < 5; i++) {
              somme += gen.next().value;
            }
            console.log(somme);
          `,
          answer: ['31'],
          explain: 'Le générateur est infini, mais on ne lui demande que 5 valeurs : 1, 2, 4, 8 et 16. Leur somme fait 31.',
          verify: { expect: '31' },
        },
        {
          id: 'js-8-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const traces = [];
            function* gen() {
              traces.push("démarrage");
              yield 1;
            }
            const g = gen();
            traces.push("créé");
            traces.push(g.next().value);
            console.log(traces.join(", "));
          `,
          choices: ['créé, démarrage, 1', 'démarrage, créé, 1', 'créé, 1', 'démarrage, 1, créé'], answer: 0,
          explain: 'Appeler `gen()` ne lance **pas** son code : ça fabrique seulement le générateur. Le corps ne démarre qu’au premier `next()`.',
          verify: { expect: 'créé, démarrage, 1' },
        },
        {
          id: 'js-8-3-g', type: 'choice',
          prompt: 'Que renvoie `next()` sur un générateur qui a fini ?',
          choices: ['`{ value: undefined, done: true }`', '`null`', 'Une `RangeError`', 'Il recommence depuis le début'], answer: 0,
          explain: 'Un générateur terminé le reste pour toujours : chaque `next()` répond poliment `done: true`, sans valeur. C’est ce signal qui arrête les boucles `for … of`.',
          verify: {
            program: js`
              function* un() {
                yield 1;
              }
              const g = un();
              g.next();
              console.log(g.next());
            `,
            expect: '{ value: undefined, done: true }',
          },
        },
      ],
    },
    {
      id: '8-4',
      name: 'Les pièges de l’horloge',
      goal: 4,
      monsters: ['js_pending', 'js_yield', 'js_pending'],
      lesson: [
        {
          text: 'Oublier `await`, c’est manipuler la **promesse** au lieu de sa valeur. Et dans un `if`, une promesse est un objet… donc toujours vraie, même si elle contient `false` !',
          code: js`
            async function estPret() {
              return false;
            }
            if (estPret()) {
              console.log("Une promesse est toujours vraie !");
            }
            console.log(await estPret());
          `,
          out: 'Une promesse est toujours vraie !\nfalse',
        },
        {
          text: '`forEach` n’attend **pas** les callbacks `async` : il les lance tous, puis passe à la suite sans regarder en arrière.',
          code: js`
            function attendre(ms) {
              return new Promise((resolve) => setTimeout(resolve, ms));
            }
            const etapes = ["moteur", "ailes"];
            etapes.forEach(async (etape) => {
              await attendre(10);
              console.log("vérifié :", etape);
            });
            console.log("Tout est vérifié ?");
          `,
          out: 'Tout est vérifié ?\nvérifié : moteur\nvérifié : ailes',
        },
        {
          text: 'Pour attendre chaque étape **à la suite**, on utilise `for … of` avec `await`. (Et pour les lancer en parallèle : `Promise.all` avec `map`.)',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            for (const etape of ["moteur", "ailes"]) {
              console.log("vérifié :", await attendre(10, etape));
            }
            console.log("Tout est vérifié !");
          `,
          out: 'vérifié : moteur\nvérifié : ailes\nTout est vérifié !',
        },
        {
          text: '`await` coupe la fonction en deux : ce qui suit est mis en file d’attente, comme le callback d’un `then`. Même `await undefined` rend la main au reste du programme.',
          code: js`
            async function tache() {
              console.log("2");
              await undefined;
              console.log("4");
            }
            console.log("1");
            tache();
            console.log("3");
          `,
          out: '1\n2\n3\n4',
        },
      ],
      questions: [
        {
          id: 'js-8-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            async function aDuCarburant() {
              return false;
            }
            const test = aDuCarburant();
            console.log(test ? "on décolle" : "on reste", typeof test);
          `,
          choices: ['on décolle object', 'on reste boolean', 'on reste object', 'on décolle boolean'], answer: 0,
          explain: 'Sans `await`, `test` est une promesse : un objet, donc une valeur **vraie**, quel que soit son contenu. Il fallait `await aDuCarburant()`.',
          verify: { expect: 'on décolle object' },
        },
        {
          id: 'js-8-4-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `2`, le nombre de cartes chargées, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const cartes = Promise.all([attendre(10, "Nord"), attendre(20, "Sud")]);
            console.log(cartes.length);
          `,
          answer: 4,
          explain: '`Promise.all` renvoie une **promesse** de tableau, pas un tableau : elle n’a pas de `length`. Avec `await`, on récupère le tableau lui-même.',
          verify: { fix: 'const cartes = await Promise.all([attendre(10, "Nord"), attendre(20, "Sud")]);', expect: '2' },
        },
        {
          id: 'js-8-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const etapes = ["A", "B"];
            etapes.forEach(async (e) => {
              await null;
              console.log("étape", e);
            });
            console.log("fin");
          `,
          choices: ['fin\nétape A\nétape B', 'étape A\nétape B\nfin', 'étape A\nfin\nétape B', 'fin'], answer: 0,
          explain: '`forEach` lance les deux callbacks, qui se mettent aussitôt en pause sur leur `await`. Il n’attend pas leur fin : `fin` s’affiche d’abord.',
          verify: { expect: 'fin\nétape A\nétape B' },
        },
        {
          id: 'js-8-4-d', type: 'fill',
          prompt: 'Complète pour afficher `page`.',
          code: js`
            async function lire() {
              return "page";
            }
            const contenu = ___ lire();
            console.log(contenu);
          `,
          choices: ['await', 'async', 'yield', 'return'], answer: 0,
          explain: '`await` attend la promesse renvoyée par `lire()` et en extrait la valeur. Au premier niveau d’un module, c’est permis.',
          verify: { expect: 'page' },
        },
        {
          id: 'js-8-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const ordre = [];
            async function f() {
              ordre.push(1);
              await null;
              ordre.push(3);
            }
            f();
            ordre.push(2);
            await null;
            console.log(ordre.join(""));
          `,
          answer: ['123'],
          explain: '`f` ajoute 1 puis se met en pause ; le programme ajoute 2. Au `await null` du premier niveau, la suite de `f`, en file d’attente depuis plus longtemps, passe d’abord : 3. Puis on affiche.',
          verify: { expect: '123' },
        },
        {
          id: 'js-8-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            async function lireAltitude() {
              return 5500;
            }
            const altitude = lireAltitude();
            console.log(altitude + 100);
          `,
          choices: ['[object Promise]100', '5600', 'NaN', 'Promise { 5500 }100'], answer: 0,
          explain: 'Sans `await`, `altitude` est une promesse. Avec `+`, elle est convertie en texte, `"[object Promise]"`, et le 100 est collé derrière. Le Seigneur Undefined adore ce genre de piège.',
          verify: { expect: '[object Promise]100' },
        },
        {
          id: 'js-8-4-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `3`, `2`, `1` puis `Décollage !`.',
          lines: jsLines`
            const decompte = async (depart) => {
              let n = depart;
              while (n > 0) {
                console.log(await Promise.resolve(n));
                n--;
              }
            };
            await decompte(3);
            console.log("Décollage !");
          `,
          explain: 'Dans la boucle, on affiche d’abord `n`, puis on le diminue. Grâce au `await decompte(3)`, le décollage attend la fin du compte à rebours.',
          verify: { expect: '3\n2\n1\nDécollage !' },
        },
      ],
    },
    {
      id: '8-B',
      name: 'Le Seigneur Undefined',
      goal: 8,
      monsters: ['js_lord'],
      boss: {
        taunt: [
          'TIC… TAC… TIC… Ainsi, tu as atteint la **Grande Horloge**… Je suis le **SEIGNEUR UNDEFINED** !',
          'Je suis la valeur qu’on oublie de rendre, la promesse qu’on oublie d’attendre, le `this` qu’on égare… Chaque rouage m’obéit. Voyons si tu sais vraiment **dans quel ordre** tourne le temps !',
        ],
        defeat: ['Non… NON ! Mes rouages… se remettent à l’heure… Toutes les promesses… sont… tenues…', 'Je retourne au néant… `return undefined`… Tic… tac… …'],
      },
      lesson: [
        {
          text: 'Le Seigneur règne sur la **boucle d’événements** : d’abord le code synchrone, puis les microtâches (promesses, suites d’`await`, `queueMicrotask`), et enfin les minuteurs.',
          code: js`
            setTimeout(() => console.log("5 : minuteur"), 0);
            queueMicrotask(() => console.log("3 : microtâche"));
            (async () => {
              console.log("1 : début de l'async");
              await null;
              console.log("4 : suite de l'async");
            })();
            console.log("2 : synchrone");
          `,
          out: "1 : début de l'async\n2 : synchrone\n3 : microtâche\n4 : suite de l'async\n5 : minuteur",
        },
        {
          text: 'Les deux mondes se rejoignent : un générateur `async` produit ses valeurs au fil du temps, et `for await … of` les attend une à une.',
          code: js`
            async function* livraisons() {
              yield "thé";
              yield "café";
            }
            for await (const colis of livraisons()) {
              console.log("Livré :", colis);
            }
          `,
          out: 'Livré : thé\nLivré : café',
        },
        {
          text: 'Dernière arme : imposer un **délai maximum** avec `Promise.race`. Si la réponse tarde, la promesse du délai est rompue la première.',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            function delai(ms) {
              return new Promise((_, reject) => {
                setTimeout(() => reject(new Error("Trop tard !")), ms);
              });
            }
            try {
              await Promise.race([attendre(100, "réponse"), delai(30)]);
            } catch (erreur) {
              console.log(erreur.message);
            }
          `,
          out: 'Trop tard !',
        },
      ],
      questions: [
        {
          id: 'js-8-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const ordre = ["A"];
            setTimeout(() => ordre.push("B"), 0);
            Promise.resolve().then(() => ordre.push("C"));
            (async () => {
              ordre.push("D");
              await null;
              ordre.push("E");
            })();
            ordre.push("F");
            setTimeout(() => console.log(ordre.join(" ")), 10);
          `,
          choices: ['A D F C E B', 'A D F E C B', 'A F D C E B', 'A D E F C B'], answer: 0,
          explain: 'Synchrone : `A`, puis `D` (l’async démarre tout de suite), puis `F`. Microtâches, dans l’ordre d’arrivée : `C`, puis la suite de l’async, `E`. Enfin le minuteur : `B`. Le second minuteur, à 10 ms, affiche le tout.',
          verify: { expect: 'A D F C E B' },
        },
        {
          id: 'js-8-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            async function lire() {
              return "secret";
            }
            const a = lire();
            const b = await lire();
            console.log(typeof a, typeof b);
          `,
          choices: ['object string', 'string string', 'object object', 'undefined string'], answer: 0,
          explain: '`a` est la promesse elle-même (un objet). `b` est sa valeur, extraite par `await` : une chaîne.',
          verify: { expect: 'object string' },
        },
        {
          id: 'js-8-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `5530`, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            async function calculerAltitude(etages) {
              const hauteur = await Promise.resolve(etages * 3);
              hauteur + 5500;
            }
            console.log(await calculerAltitude(10));
          `,
          answer: 3,
          explain: 'Le calcul est fait, puis jeté : sans `return`, la promesse de la fonction `async` est tenue avec… `undefined`. Le Seigneur en personne !',
          verify: { fix: '  return hauteur + 5500;', expect: '5530' },
        },
        {
          id: 'js-8-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const valeurs = await Promise.all([1, Promise.resolve(2), (async () => 3)()]);
            console.log(valeurs.reduce((a, b) => a + b));
          `,
          answer: ['6'],
          explain: '`Promise.all` accepte aussi des valeurs ordinaires, qu’il traite comme des promesses déjà tenues. On obtient `[1, 2, 3]`, dont la somme fait 6.',
          verify: { expect: '6' },
        },
        {
          id: 'js-8-b-e', type: 'fill',
          prompt: 'Complète pour afficher `Rattrapé : Rouage bloqué`.',
          code: js`
            async function ouvrir() {
              throw new Error("Rouage bloqué");
            }
            try {
              ___ ouvrir();
            } catch (e) {
              console.log("Rattrapé :", e.message);
            }
          `,
          choices: ['await', 'void', 'yield', 'return'], answer: 0,
          explain: 'Seul `await` fait remonter l’erreur de la promesse **dans** le `try`. Sans lui, le `try` se termine avant que la promesse soit rompue, et le rejet n’est rattrapé par personne.',
          verify: { expect: 'Rattrapé : Rouage bloqué' },
        },
        {
          id: 'js-8-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const resultats = [];
            for (let i = 0; i < 3; i++) {
              setTimeout(() => resultats.push(i), 0);
            }
            await new Promise((resolve) => setTimeout(resolve, 10));
            console.log(resultats);
          `,
          choices: ['[ 0, 1, 2 ]', '[ 3, 3, 3 ]', '[]', '[ 2, 2, 2 ]'], answer: 0,
          explain: 'Grâce à `let`, chaque minuteur garde **son** `i`. Et l’`await` de 10 ms laisse le temps aux trois minuteurs de passer avant l’affichage.',
          verify: { expect: '[ 0, 1, 2 ]' },
        },
        {
          id: 'js-8-b-g', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const pilote = { nom: "Ada", avion: undefined };
            const { modele } = pilote.avion;
            console.log(modele);
          `,
          choices: ['Une `TypeError` : impossible de déstructurer `undefined`', 'Il affiche `undefined`', 'Il affiche `null`', 'Une `ReferenceError`'], answer: 0,
          explain: 'Déstructurer, c’est lire des propriétés : sur `undefined`, c’est impossible. Avec `pilote.avion ?? {}`, on déstructurerait un objet vide, et `modele` vaudrait `undefined` sans planter.',
          verify: { raises: "TypeError: Cannot destructure property 'modele' of 'pilote.avion' as it is undefined." },
        },
        {
          id: 'js-8-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Horloge {
              constructor() {
                this.heure = 11;
              }

              async avancer() {
                await null;
                this.heure++;
                return this.heure;
              }
            }
            const h = new Horloge();
            const promesse = h.avancer();
            console.log(h.heure);
            console.log(await promesse);
          `,
          choices: ['11\n12', '12\n12', '11\n11', '12\n13'], answer: 0,
          explain: 'La méthode se met en pause sur son `await` **avant** d’avancer l’heure : le premier affichage voit encore 11. Le `await promesse` attend la fin de la méthode, qui renvoie 12.',
          verify: { expect: '11\n12' },
        },
        {
          id: 'js-8-b-i', type: 'bug',
          prompt: 'Node refuse même de lancer ce programme. Quelle ligne est fautive ?',
          code: js`
            const ids = [1, 2, 3];
            const fiches = await Promise.all(
              ids.map((id) => await Promise.resolve(\`fiche \${id}\`)),
            );
            console.log(fiches.length);
          `,
          answer: 3,
          explain: 'Le `await` est permis au premier niveau du module… mais il est ici **dans** la fonction fléchée, qui n’est pas `async`. Avec `async (id) => …`, tout rentre dans l’ordre.',
          verify: { compileError: true, raises: 'SyntaxError: Unexpected reserved word', fix: '  ids.map(async (id) => await Promise.resolve(`fiche ${id}`)),', expect: '3' },
        },
        {
          id: 'js-8-b-j', type: 'choice',
          prompt: 'Que renvoie une fonction `async` qui se termine sans `return` ?',
          choices: ['Une promesse tenue avec `undefined`', '`undefined`, directement', 'Une promesse en attente pour toujours', 'Une promesse rompue'], answer: 0,
          explain: 'Une fonction `async` renvoie **toujours** une promesse. Sans `return`, elle est tenue… avec `undefined`. Le Seigneur Undefined se cache jusque dans tes promesses !',
          verify: {
            program: js`
              async function rien() {}
              const p = rien();
              console.log(p);
              console.log(await p);
            `,
            expect: 'Promise { undefined }\nundefined',
          },
        },
      ],
    },
  ],
};
