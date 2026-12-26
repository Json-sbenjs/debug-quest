// +4 500 M — Tempête des Callbacks : exceptions, setTimeout, callbacks, promesses, rejets.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z7: Zone = {
  id: 7,
  name: 'Tempête des Callbacks',
  short: 'promesses',
  tag: '+4 500 M',
  biome: 'storm',
  intro: 'Septième escale : la **Tempête des Callbacks**, à 4 500 mètres. Ici, rien n’arrive dans l’ordre où on l’écrit : les fonctions sont appelées **plus tard**, les erreurs éclatent en plein vol, et les **promesses** ne sont pas toujours tenues. Accroche-toi au manche !',
  levels: [
    {
      id: '7-1',
      name: 'Lancer et rattraper',
      goal: 4,
      monsters: ['js_throw', 'js_timeout', 'js_throw'],
      lesson: [
        {
          text: '`throw` lance une erreur, qui interrompt tout. `try … catch` la **rattrape** : si une instruction du `try` échoue, on saute directement dans le `catch`. On lance toujours un objet `Error`, avec un message.',
          code: js`
            function decoller(carburant) {
              if (carburant < 10) {
                throw new Error("Pas assez de carburant");
              }
              return "Décollage !";
            }
            try {
              console.log(decoller(50));
              console.log(decoller(3));
              console.log("Jamais affiché");
            } catch (erreur) {
              console.log("Problème :", erreur.message);
            }
          `,
          out: 'Décollage !\nProblème : Pas assez de carburant',
        },
        {
          text: 'Chaque erreur a un nom (`name`) et un message (`message`). JavaScript lance lui-même des `TypeError`, `ReferenceError`, `RangeError` ou `SyntaxError`, qu’on rattrape de la même façon.',
          code: js`
            try {
              const pilote = undefined;
              console.log(pilote.nom);
            } catch (erreur) {
              console.log(erreur.name, "-", erreur.message);
            }
          `,
          out: "TypeError - Cannot read properties of undefined (reading 'nom')",
        },
        {
          text: 'Le bloc `finally` s’exécute **toujours**, erreur ou pas, et même après un `return` : parfait pour ranger, fermer, éteindre.',
          code: js`
            function atterrir() {
              try {
                return "Posé";
              } finally {
                console.log("Moteur coupé");
              }
            }
            console.log(atterrir());
          `,
          out: 'Moteur coupé\nPosé',
        },
        {
          text: 'On peut créer ses propres erreurs en héritant d’`Error`, puis les reconnaître avec `instanceof`. On leur donne un `name` à elles, sinon elles s’appellent simplement `Error`.',
          code: js`
            class TempeteError extends Error {
              constructor(force) {
                super(\`Tempête de force \${force}\`);
                this.name = "TempeteError";
                this.force = force;
              }
            }
            try {
              throw new TempeteError(9);
            } catch (erreur) {
              if (erreur instanceof TempeteError) {
                console.log(erreur.name, "/", erreur.message);
              }
            }
          `,
          out: 'TempeteError / Tempête de force 9',
        },
      ],
      questions: [
        {
          id: 'js-7-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function verifier(n) {
              if (n > 2) {
                throw new Error(\`trop grand : \${n}\`);
              }
              return n;
            }
            try {
              for (const n of [1, 5, 2]) {
                console.log(verifier(n));
              }
            } catch (e) {
              console.log(e.message);
            }
          `,
          choices: ['1\ntrop grand : 5', '1\ntrop grand : 5\n2', '1\n5\n2', 'trop grand : 5'], answer: 0,
          explain: 'Dès que `verifier(5)` lance son erreur, tout le reste du `try` est abandonné, boucle comprise : `verifier(2)` n’est jamais appelé. On saute directement dans le `catch`.',
          verify: { expect: '1\ntrop grand : 5' },
        },
        {
          id: 'js-7-1-b', type: 'bug',
          prompt: 'Ce programme affiche `Erreur : undefined`. Quelle ligne est fautive ?',
          code: js`
            function diviser(a, b) {
              if (b === 0) {
                throw "Division par zéro";
              }
              return a / b;
            }
            try {
              diviser(1, 0);
            } catch (erreur) {
              console.log(\`Erreur : \${erreur.message}\`);
            }
          `,
          answer: 3,
          explain: 'On peut lancer n’importe quoi… mais une simple chaîne n’a pas de propriété `message` (ni de pile d’appels pour retrouver l’origine). On lance toujours un objet : `throw new Error("Division par zéro");`.',
          verify: { fix: '    throw new Error("Division par zéro");', expect: 'Erreur : Division par zéro' },
        },
        {
          id: 'js-7-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            try {
              console.log("1");
              JSON.parse("{oups}");
              console.log("2");
            } catch {
              console.log("3");
            } finally {
              console.log("4");
            }
          `,
          choices: ['1\n3\n4', '1\n2\n3\n4', '1\n3', '1\n2\n4'], answer: 0,
          explain: '`JSON.parse` échoue sur ce texte invalide : on saute le `console.log("2")` pour aller dans le `catch`. Puis `finally` s’exécute, comme toujours. (Quand on n’a pas besoin de l’erreur, on peut écrire `catch` sans parenthèses.)',
          verify: { expect: '1\n3\n4' },
        },
        {
          id: 'js-7-1-d', type: 'fill',
          prompt: 'Complète pour afficher `RangeError`.',
          code: js`
            try {
              ___ new RangeError("Altitude négative");
            } catch (e) {
              console.log(e.name);
            }
          `,
          choices: ['throw', 'raise', 'return', 'new'], answer: 0,
          explain: 'En JavaScript, on lance avec `throw`. `raise` vient de Python. Avec `new new RangeError(…)`, on obtiendrait une `TypeError`… rattrapée à sa place !',
          verify: { expect: 'RangeError' },
        },
        {
          id: 'js-7-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let essais = 0;
            function connecter() {
              essais++;
              if (essais < 3) {
                throw new Error("Pas de réseau");
              }
              return "OK";
            }
            let etat = "?";
            while (etat !== "OK") {
              try {
                etat = connecter();
              } catch {
                etat = "échec";
              }
            }
            console.log(\`\${etat} après \${essais} essais\`);
          `,
          answer: ['OK après 3 essais'],
          explain: 'Les deux premiers essais lèvent une erreur, rattrapée à chaque fois : la boucle recommence. Au troisième, `connecter` renvoie `"OK"` et la boucle s’arrête.',
          verify: { expect: 'OK après 3 essais' },
        },
        {
          id: 'js-7-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class AltitudeError extends Error {}
            try {
              throw new AltitudeError("trop haut");
            } catch (e) {
              console.log(e instanceof AltitudeError, e instanceof Error, e.name);
            }
          `,
          choices: ['true true Error', 'true true AltitudeError', 'true false AltitudeError', 'false true Error'], answer: 0,
          explain: 'Une `AltitudeError` est aussi une `Error`, par héritage. Mais son `name` est hérité tel quel : `"Error"`. Pour afficher `AltitudeError`, il faut le définir dans le constructeur.',
          verify: { expect: 'true true Error' },
        },
        {
          id: 'js-7-1-g', type: 'choice',
          prompt: 'Quand le bloc `finally` s’exécute-t-il ?',
          choices: ['Toujours, après le `try` et l’éventuel `catch`', 'Seulement s’il n’y a pas eu d’erreur', 'Seulement s’il y a eu une erreur', 'Seulement si le `catch` relance l’erreur'], answer: 0,
          explain: 'Erreur ou pas, `finally` passe en dernier. C’est l’endroit idéal pour libérer une ressource : fermer un fichier, couper un moteur…',
          verify: {
            program: js`
              for (const risque of [false, true]) {
                try {
                  if (risque) {
                    throw new Error("panne");
                  }
                } catch {
                  console.log("catch");
                } finally {
                  console.log("finally");
                }
              }
            `,
            expect: 'finally\ncatch\nfinally',
          },
        },
      ],
    },
    {
      id: '7-2',
      name: 'Plus tard : les callbacks',
      goal: 4,
      monsters: ['js_timeout', 'js_throw', 'js_timeout'],
      lesson: [
        {
          text: '`setTimeout(fonction, ms)` demande d’appeler une fonction **plus tard**, au bout d’un certain nombre de millisecondes. Le programme, lui, n’attend pas : il continue tout de suite.',
          code: js`
            console.log("Tic");
            setTimeout(() => {
              console.log("Tac (plus tard)");
            }, 100);
            console.log("Toc");
          `,
          out: 'Tic\nToc\nTac (plus tard)',
        },
        {
          text: 'Même avec 0 ms, le callback attend que tout le code en cours soit fini : c’est la **boucle d’événements**. JavaScript ne fait qu’une chose à la fois, et ne passe aux tâches en attente qu’une fois les mains libres.',
          code: js`
            setTimeout(() => console.log("minuteur 0 ms"), 0);
            for (let i = 0; i < 3; i++) {
              console.log("boucle", i);
            }
          `,
          out: 'boucle 0\nboucle 1\nboucle 2\nminuteur 0 ms',
        },
        {
          text: 'Les minuteurs se déclenchent dans l’ordre de leur échéance, pas dans l’ordre où on les a écrits.',
          code: js`
            setTimeout(() => console.log("C : 300 ms"), 300);
            setTimeout(() => console.log("A : 100 ms"), 100);
            setTimeout(() => console.log("B : 200 ms"), 200);
          `,
          out: 'A : 100 ms\nB : 200 ms\nC : 300 ms',
        },
        {
          text: 'Pour récupérer un résultat qui arrive plus tard, on passe un **callback**. Mais enchaîner les étapes oblige à emboîter les callbacks les uns dans les autres : la célèbre « pyramide » des callbacks.',
          code: js`
            function chargerCarte(ile, rappel) {
              setTimeout(() => rappel(\`carte de \${ile}\`), 50);
            }
            chargerCarte("Brume", (carte) => {
              console.log(carte);
              chargerCarte("Givre", (autreCarte) => {
                console.log(autreCarte);
              });
            });
            console.log("En attente…");
          `,
          out: 'En attente…\ncarte de Brume\ncarte de Givre',
        },
      ],
      questions: [
        {
          id: 'js-7-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log("1");
            setTimeout(() => console.log("2"), 0);
            console.log("3");
          `,
          choices: ['1\n3\n2', '1\n2\n3', '2\n1\n3', '1\n3'], answer: 0,
          explain: 'Même avec un délai de 0, le callback n’est appelé qu’**après** la fin du code en cours. Le `"3"` passe donc avant.',
          verify: { expect: '1\n3\n2' },
        },
        {
          id: 'js-7-2-b', type: 'bug',
          prompt: 'Ce programme affiche trois fois `Tour 4` au lieu de `Tour 1`, `Tour 2`, `Tour 3`. Quelle ligne est fautive ?',
          code: js`
            for (var i = 1; i <= 3; i++) {
              setTimeout(() => console.log(\`Tour \${i}\`), i * 10);
            }
          `,
          answer: 1,
          explain: 'Avec `var`, les trois callbacks partagent **la même** variable `i`. Quand ils s’exécutent, la boucle est finie depuis longtemps, et `i` vaut 4. Avec `let`, chaque tour a son propre `i`. (La règle `no-var` d’ESLint aurait évité le piège.)',
          verify: { fix: 'for (let i = 1; i <= 3; i++) {', expect: 'Tour 1\nTour 2\nTour 3' },
        },
        {
          id: 'js-7-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            setTimeout(() => {
              console.log("A");
              setTimeout(() => console.log("B"), 0);
            }, 0);
            setTimeout(() => console.log("C"), 0);
          `,
          choices: ['A\nC\nB', 'A\nB\nC', 'C\nA\nB', 'A\nC'], answer: 0,
          explain: '`A` et `C` sont programmés dès le départ. `B` n’est programmé **que** pendant l’exécution de `A` : il passe donc après `C`, déjà en file d’attente.',
          verify: { expect: 'A\nC\nB' },
        },
        {
          id: 'js-7-2-d', type: 'fill',
          prompt: 'Complète pour afficher `Saut !` 50 ms après `Préparez-vous…`.',
          code: js`
            console.log("Préparez-vous…");
            ___(() => {
              console.log("Saut !");
            }, 50);
          `,
          choices: ['setTimeout', 'wait', 'sleep', 'delay'], answer: 0,
          explain: 'JavaScript n’a pas de fonction `sleep` qui bloquerait le programme : on **programme** un callback avec `setTimeout`, et le reste du code continue en attendant.',
          verify: { expect: 'Préparez-vous…\nSaut !' },
        },
        {
          id: 'js-7-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let compteur = 0;
            setTimeout(() => {
              compteur += 10;
              console.log(compteur);
            }, 20);
            compteur += 1;
          `,
          answer: ['11'],
          explain: 'La dernière ligne s’exécute **avant** le callback : quand celui-ci arrive, 20 ms plus tard, `compteur` vaut déjà 1. Il passe à 11.',
          verify: { expect: '11' },
        },
        {
          id: 'js-7-2-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            try {
              setTimeout(() => {
                throw new Error("Orage !");
              }, 10);
            } catch (e) {
              console.log("Rattrapée :", e.message);
            }
            console.log("Suite du vol");
          `,
          choices: ['Il affiche `Suite du vol`, puis plante sur l’erreur', 'Il affiche `Rattrapée : Orage !`, puis `Suite du vol`', 'Il affiche `Suite du vol`, puis `Rattrapée : Orage !`', 'Il affiche `Suite du vol`, et l’erreur est ignorée'], answer: 0,
          explain: 'Le `try` ne protège que le code exécuté **pendant** le `try` : il programme le minuteur, puis se termine. Quand le callback lance son erreur, 10 ms plus tard, plus personne n’est là pour la rattraper.',
          verify: { raises: 'Error: Orage !' },
        },
        {
          id: 'js-7-2-g', type: 'choice',
          prompt: 'Combien de temps `setTimeout(f, 0)` attend-il avant d’appeler `f` ?',
          choices: ['Au moins jusqu’à la fin du code en cours', 'Exactement 0 ms : `f` est appelée sur-le-champ', 'Une seconde, la durée par défaut', '`f` n’est jamais appelée'], answer: 0,
          explain: 'Le délai est un **minimum**. Le callback attend son tour dans la boucle d’événements, qui ne le traite qu’une fois le code en cours terminé.',
          verify: {
            program: js`
              let fini = false;
              setTimeout(() => console.log("callback, fini =", fini), 0);
              fini = true;
            `,
            expect: 'callback, fini = true',
          },
        },
      ],
    },
    {
      id: '7-3',
      name: 'Les promesses',
      goal: 4,
      monsters: ['js_promise', 'js_timeout', 'js_promise'],
      lesson: [
        {
          text: 'Une **promesse** représente une valeur qui arrivera plus tard. On la crée avec `new Promise`, en appelant `resolve(valeur)` quand le résultat est prêt. `then` reçoit ce résultat.',
          code: js`
            const livraison = new Promise((resolve) => {
              setTimeout(() => resolve("colis"), 50);
            });
            livraison.then((contenu) => console.log("Reçu :", contenu));
            console.log("Commande passée");
          `,
          out: 'Commande passée\nReçu : colis',
        },
        {
          text: '`then` renvoie une **nouvelle** promesse, qui contient ce que renvoie son callback : on peut donc enchaîner les étapes à plat, sans pyramide.',
          code: js`
            Promise.resolve(2)
              .then((n) => n * 10)
              .then((n) => n + 1)
              .then((n) => console.log(n));
          `,
          out: '21',
        },
        {
          text: 'Les callbacks des promesses passent **avant** les minuteurs : après le code en cours, JavaScript vide d’abord la file des promesses (les « microtâches »), puis traite les minuteurs.',
          code: js`
            setTimeout(() => console.log("minuteur"), 0);
            Promise.resolve().then(() => console.log("promesse"));
            console.log("code");
          `,
          out: 'code\npromesse\nminuteur',
        },
        {
          text: 'Si un `then` renvoie une promesse, l’étape suivante **attend** qu’elle soit tenue. Et `console.log` d’une promesse montre son état : `<pending>` tant qu’elle est en attente.',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const p = attendre(30, "tic");
            console.log(p);
            p.then((v) => attendre(30, v + "-tac")).then((v) => console.log(v));
          `,
          out: 'Promise { <pending> }\ntic-tac',
        },
      ],
      questions: [
        {
          id: 'js-7-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const p = Promise.resolve("A");
            p.then((v) => console.log(v));
            console.log("B");
          `,
          choices: ['B\nA', 'A\nB', 'A', 'B'], answer: 0,
          explain: 'Même déjà tenue, une promesse appelle son `then` **plus tard**, une fois le code en cours terminé. `B` passe avant.',
          verify: { expect: 'B\nA' },
        },
        {
          id: 'js-7-3-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `10`, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            Promise.resolve(5)
              .then((n) => {
                n * 2;
              })
              .then((n) => console.log(n));
          `,
          answer: 3,
          explain: 'Avec des accolades, le callback doit **renvoyer** sa valeur pour la passer à l’étape suivante. Sans `return`, le `then` suivant reçoit `undefined`.',
          verify: { fix: '    return n * 2;', expect: '10' },
        },
        {
          id: 'js-7-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            setTimeout(() => console.log("1"), 0);
            Promise.resolve().then(() => console.log("2"));
            console.log("3");
          `,
          choices: ['3\n2\n1', '3\n1\n2', '1\n2\n3', '2\n3\n1'], answer: 0,
          explain: 'D’abord le code synchrone (`3`), puis la file des promesses (`2`), et enfin les minuteurs (`1`), même à 0 ms.',
          verify: { expect: '3\n2\n1' },
        },
        {
          id: 'js-7-3-d', type: 'fill',
          prompt: 'Complète pour afficher `42`.',
          code: js`
            const p = new Promise((resolve) => {
              setTimeout(() => resolve(42), 10);
            });
            p.___((v) => console.log(v));
          `,
          choices: ['then', 'catch', 'finally', 'resolve'], answer: 0,
          explain: '`then` reçoit la valeur de la promesse tenue. `catch` ne sert que pour les échecs, et le callback de `finally` ne reçoit aucune valeur : il afficherait `undefined`.',
          verify: { expect: '42' },
        },
        {
          id: 'js-7-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            Promise.resolve(3)
              .then((x) => x * x)
              .then((x) => x - 1)
              .then((x) => console.log(x));
          `,
          answer: ['8'],
          explain: 'Chaque `then` reçoit ce que renvoie le précédent : 3, puis 3 × 3 = 9, puis 9 - 1 = 8.',
          verify: { expect: '8' },
        },
        {
          id: 'js-7-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const tenue = Promise.resolve(7);
            console.log(tenue);
            const enAttente = new Promise(() => {});
            console.log(enAttente);
          `,
          choices: ['Promise { 7 }\nPromise { <pending> }', '7\nundefined', 'Promise { <pending> }\nPromise { <pending> }', '7\nPromise { <pending> }'], answer: 0,
          explain: '`console.log` ne déballe pas une promesse : il affiche la boîte et son état. La première contient déjà 7 ; la seconde n’appelle jamais `resolve` et restera en attente pour toujours.',
          verify: { expect: 'Promise { 7 }\nPromise { <pending> }' },
        },
        {
          id: 'js-7-3-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `Servi : THÉ`.',
          lines: jsLines`
            const commande = new Promise((resolve) => {
              setTimeout(() => resolve("thé"), 20);
            });
            commande
              .then((boisson) => boisson.toUpperCase())
              .then((boisson) => console.log(\`Servi : \${boisson}\`));
          `,
          explain: 'On crée d’abord la promesse, puis on enchaîne les étapes : la mise en majuscules **avant** l’affichage, puisque chaque `then` reçoit le résultat du précédent.',
          verify: { expect: 'Servi : THÉ' },
        },
      ],
    },
    {
      id: '7-4',
      name: 'Promesses rompues',
      goal: 4,
      monsters: ['js_reject', 'js_promise', 'js_reject'],
      lesson: [
        {
          text: 'Une promesse peut aussi **échouer** : on appelle alors `reject(erreur)`. Le `catch` de la chaîne reçoit l’erreur, et les `then` intermédiaires sont sautés.',
          code: js`
            function decoller(meteo) {
              return new Promise((resolve, reject) => {
                if (meteo === "orage") {
                  reject(new Error("Vol annulé : orage"));
                } else {
                  resolve("Décollage !");
                }
              });
            }
            decoller("orage")
              .then((message) => console.log(message))
              .catch((erreur) => console.log(erreur.message));
          `,
          out: 'Vol annulé : orage',
        },
        {
          text: 'Une erreur lancée dans un `then` rejette la promesse suivante : direction le prochain `catch`. Et ce que renvoie `catch` permet à la chaîne de **repartir** normalement.',
          code: js`
            Promise.resolve(1)
              .then(() => {
                throw new Error("panne");
              })
              .then(() => console.log("jamais"))
              .catch((e) => {
                console.log("Rattrapé :", e.message);
                return "plan B";
              })
              .then((v) => console.log("Suite :", v));
          `,
          out: 'Rattrapé : panne\nSuite : plan B',
        },
        {
          text: '`finally` s’exécute que la promesse soit tenue ou rompue. Il ne reçoit aucune valeur et ne change pas le résultat de la chaîne.',
          code: js`
            Promise.reject(new Error("vent"))
              .catch((e) => console.log("Erreur :", e.message))
              .finally(() => console.log("Hangar fermé"));
          `,
          out: 'Erreur : vent\nHangar fermé',
        },
        {
          text: 'Attention : une promesse rompue que **personne** ne rattrape fait planter Node (« unhandled rejection »). Chaque chaîne a donc besoin de son `catch`… placé au bon endroit.',
          code: js`
            Promise.reject(new Error("A"))
              .catch((e) => console.log("catch 1 :", e.message))
              .then(() => {
                throw new Error("B");
              })
              .catch((e) => console.log("catch 2 :", e.message));
          `,
          out: 'catch 1 : A\ncatch 2 : B',
        },
      ],
      questions: [
        {
          id: 'js-7-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            Promise.reject(new Error("orage"))
              .then(() => console.log("vol"))
              .catch((e) => console.log("annulé :", e.message))
              .then(() => console.log("fin"));
          `,
          choices: ['annulé : orage\nfin', 'vol\nfin', 'annulé : orage', 'vol\nannulé : orage\nfin'], answer: 0,
          explain: 'Le rejet saute le premier `then` et tombe dans le `catch`. Une fois l’erreur rattrapée, la chaîne repart : le dernier `then` s’exécute.',
          verify: { expect: 'annulé : orage\nfin' },
        },
        {
          id: 'js-7-4-b', type: 'bug',
          prompt: 'À 6 000 mètres, ce programme devrait afficher `Échec : Trop haut`, mais il annonce un succès ! Quelle ligne est fautive ?',
          code: js`
            function verifier(altitude) {
              return new Promise((resolve, reject) => {
                if (altitude > 5000) {
                  resolve(new Error("Trop haut"));
                } else {
                  resolve(\`OK à \${altitude} m\`);
                }
              });
            }
            verifier(6000)
              .then((message) => console.log("Succès :", message))
              .catch((erreur) => console.log("Échec :", erreur.message));
          `,
          answer: 4,
          explain: 'Une erreur passée à `resolve` est une valeur comme une autre : la promesse est **tenue**, et c’est `then` qui la reçoit. Pour signaler un échec, il faut `reject`.',
          verify: { fix: '      reject(new Error("Trop haut"));', expect: 'Échec : Trop haut' },
        },
        {
          id: 'js-7-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            Promise.reject(new Error("x"))
              .catch(() => 5)
              .then((n) => console.log(n * 2));
          `,
          choices: ['10', 'NaN', '5', 'undefined'], answer: 0,
          explain: 'Le `catch` rattrape l’erreur et renvoie 5 : la chaîne repart avec cette valeur, comme si de rien n’était. Le `then` affiche donc 5 × 2.',
          verify: { expect: '10' },
        },
        {
          id: 'js-7-4-d', type: 'fill',
          prompt: 'Complète pour afficher `Problème : Pas de vent`.',
          code: js`
            const vol = Promise.reject(new Error("Pas de vent"));
            vol.___((e) => console.log("Problème :", e.message));
          `,
          choices: ['catch', 'then', 'except', 'error'], answer: 0,
          explain: '`catch` reçoit l’erreur d’une promesse rompue. Un `then` avec un seul callback ignorerait le rejet… qui ferait planter Node, faute d’être rattrapé.',
          verify: { expect: 'Problème : Pas de vent' },
        },
        {
          id: 'js-7-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            Promise.resolve(10)
              .then((n) => {
                if (n > 5) {
                  throw new Error(String(n));
                }
                return n;
              })
              .catch((e) => Number(e.message) + 1)
              .then((n) => console.log(n));
          `,
          answer: ['11'],
          explain: '10 est plus grand que 5 : le `then` lance une erreur dont le message est `"10"`. Le `catch` le convertit en nombre et ajoute 1, puis la chaîne repart avec 11.',
          verify: { expect: '11' },
        },
        {
          id: 'js-7-4-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            Promise.reject(new Error("Personne ne m'attrape"));
            console.log("Tic");
          `,
          choices: ['Il affiche `Tic`, puis Node plante : rejet non rattrapé', 'Il affiche `Tic`, et le rejet est ignoré', 'Node plante avant même d’afficher `Tic`', 'Il affiche `Tic`, puis `undefined`'], answer: 0,
          explain: 'Le rejet est constaté une fois le code en cours terminé : `Tic` a le temps de s’afficher. Puis Node voit qu’aucun `catch` n’a pris l’erreur, et il arrête tout.',
          verify: { raises: "Error: Personne ne m'attrape" },
        },
        {
          id: 'js-7-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            Promise.resolve("colis")
              .finally(() => "autre chose")
              .then((v) => console.log(v));
          `,
          choices: ['colis', 'autre chose', 'undefined', 'Promise { colis }'], answer: 0,
          explain: 'Ce que renvoie `finally` est ignoré : la valeur d’origine traverse intacte. `finally` sert à agir (fermer, nettoyer), pas à transformer.',
          verify: { expect: 'colis' },
        },
      ],
    },
    {
      id: '7-B',
      name: 'Le Cyclone des Callbacks',
      goal: 6,
      monsters: ['js_cyclone'],
      boss: {
        taunt: [
          'Vrrrouuum ! Je suis le **CYCLONE DES CALLBACKS** !',
          'Mes vents s’enroulent en pyramide : un callback dans un callback dans un callback… Et mes promesses ? Rompues, sans personne pour les rattraper !',
        ],
        defeat: ['Mes vents… se calment… tes promesses tiennent…', 'Tu peux monter… La Grande Horloge t’attend… mais le Seigneur Undefined ne te laissera pas passer si facilement…'],
      },
      lesson: [
        {
          text: 'Le Cyclone mélange tout. Retiens l’ordre de passage : d’abord le **code synchrone**, puis les callbacks des **promesses**, puis les **minuteurs**.',
          code: js`
            console.log("1 : synchrone");
            setTimeout(() => console.log("4 : minuteur"), 0);
            Promise.resolve().then(() => console.log("3 : promesse"));
            console.log("2 : synchrone");
          `,
          out: '1 : synchrone\n2 : synchrone\n3 : promesse\n4 : minuteur',
        },
        {
          text: 'Pour sortir de la pyramide, on **emballe** les fonctions à callback dans des promesses. Ici, `attendre` transforme `setTimeout` en promesse, et les étapes s’enchaînent à plat.',
          code: js`
            function attendre(ms) {
              return new Promise((resolve) => setTimeout(resolve, ms));
            }
            attendre(50)
              .then(() => {
                console.log("50 ms plus tard");
                return attendre(50);
              })
              .then(() => console.log("100 ms plus tard"));
          `,
          out: '50 ms plus tard\n100 ms plus tard',
        },
        {
          text: 'Une erreur lancée dans la fonction passée à `new Promise` rejette automatiquement la promesse : un `catch` la rattrape comme les autres.',
          code: js`
            const p = new Promise(() => {
              throw new Error("dès le départ");
            });
            p.catch((e) => console.log("Rejet :", e.message));
          `,
          out: 'Rejet : dès le départ',
        },
      ],
      questions: [
        {
          id: 'js-7-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            setTimeout(() => console.log("A"), 0);
            Promise.resolve()
              .then(() => console.log("B"))
              .then(() => console.log("C"));
            console.log("D");
          `,
          choices: ['D\nB\nC\nA', 'D\nA\nB\nC', 'A\nB\nC\nD', 'D\nB\nA\nC'], answer: 0,
          explain: 'Le code synchrone d’abord (`D`). Puis la file des promesses est **entièrement** vidée, même les étapes ajoutées en route (`B`, puis `C`). Le minuteur passe en dernier.',
          verify: { expect: 'D\nB\nC\nA' },
        },
        {
          id: 'js-7-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            setTimeout(() => {
              console.log("1");
              Promise.resolve().then(() => console.log("2"));
            }, 0);
            setTimeout(() => console.log("3"), 0);
          `,
          choices: ['1\n2\n3', '1\n3\n2', '3\n1\n2', '2\n1\n3'], answer: 0,
          explain: 'Après **chaque** callback de minuteur, JavaScript vide la file des promesses avant de passer au minuteur suivant. Le `2` s’intercale donc entre `1` et `3`.',
          verify: { expect: '1\n2\n3' },
        },
        {
          id: 'js-7-b-c', type: 'bug',
          prompt: 'Ce programme affiche `premier`, `fini`, `second`. Il devrait attendre `second` avant d’annoncer `fini`. Quelle ligne est fautive ?',
          code: js`
            function attendre(ms, texte) {
              return new Promise((resolve) => setTimeout(() => resolve(texte), ms));
            }
            attendre(50, "premier")
              .then((t) => {
                console.log(t);
                attendre(10, "second").then(console.log);
              })
              .then(() => console.log("fini"));
          `,
          answer: 7,
          explain: 'La promesse de `attendre(10, …)` est créée, puis **oubliée** : le callback se termine sans la renvoyer, et l’étape suivante n’a aucune raison d’attendre. Avec `return`, la chaîne attend qu’elle soit tenue.',
          verify: { fix: '    return attendre(10, "second").then(console.log);', expect: 'premier\nsecond\nfini' },
        },
        {
          id: 'js-7-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let n = 0;
            setTimeout(() => console.log(n), 0);
            Promise.resolve().then(() => (n += 10));
            n += 1;
          `,
          answer: ['11'],
          explain: 'Le code synchrone ajoute 1, puis la promesse ajoute 10, et seulement **ensuite** le minuteur affiche `n`, qui vaut 11.',
          verify: { expect: '11' },
        },
        {
          id: 'js-7-b-e', type: 'fill',
          prompt: 'Complète pour emballer `setTimeout` dans une promesse et afficher `Ding !`.',
          code: js`
            function attendre(ms) {
              return new Promise((resolve) => setTimeout(___, ms));
            }
            attendre(20).then(() => console.log("Ding !"));
          `,
          choices: ['resolve', 'reject', 'ms', 'console.log'], answer: 0,
          explain: 'On donne `resolve` lui-même au minuteur : au bout de `ms` millisecondes, il est appelé, et la promesse est tenue. Avec `reject`, elle serait rompue.',
          verify: { expect: 'Ding !' },
        },
        {
          id: 'js-7-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            Promise.resolve(1)
              .then((n) => n + 1)
              .then((n) => {
                throw new Error(\`stop à \${n}\`);
              })
              .then((n) => n + 100)
              .catch((e) => e.message)
              .then((v) => console.log(v));
          `,
          choices: ['stop à 2', '102', 'stop à 1', 'stop à 102'], answer: 0,
          explain: '1 devient 2, puis l’erreur éclate avec `n` égal à 2. Le `then` suivant est sauté, le `catch` renvoie le message, et le dernier `then` l’affiche.',
          verify: { expect: 'stop à 2' },
        },
        {
          id: 'js-7-b-g', type: 'choice',
          prompt: 'Dans quel ordre passent le code synchrone, les callbacks de promesses (`then`) et les minuteurs (`setTimeout`) ?',
          choices: ['Synchrone, puis promesses, puis minuteurs', 'Synchrone, puis minuteurs, puis promesses', 'Promesses, puis synchrone, puis minuteurs', 'Dans l’ordre où ils sont écrits'], answer: 0,
          explain: 'Le code en cours va toujours jusqu’au bout. Ensuite viennent les microtâches (les promesses), et seulement après, les tâches comme les minuteurs.',
          verify: {
            program: js`
              setTimeout(() => console.log("minuteur"), 0);
              Promise.resolve().then(() => console.log("promesse"));
              console.log("synchrone");
            `,
            expect: 'synchrone\npromesse\nminuteur',
          },
        },
        {
          id: 'js-7-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function attendre(ms, valeur) {
              return new Promise((resolve) => setTimeout(() => resolve(valeur), ms));
            }
            const lent = attendre(30, "lent");
            const rapide = attendre(10, "rapide");
            lent.then((v) => console.log(v));
            rapide.then((v) => console.log(v));
          `,
          choices: ['rapide\nlent', 'lent\nrapide', 'lent', 'rapide'], answer: 0,
          explain: 'Les deux promesses avancent **en même temps**. Chaque `then` s’exécute dès que **sa** promesse est tenue : la rapide d’abord, peu importe l’ordre d’écriture.',
          verify: { expect: 'rapide\nlent' },
        },
      ],
    },
  ],
};
