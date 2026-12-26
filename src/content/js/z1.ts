// +300 M — Îlots des Variables : console.log, let/const, types, opérateurs et conversions.
import type { Zone } from '../types';
import { js } from '../dsl';

export const Z1: Zone = {
  id: 1,
  name: 'Îlots des Variables',
  short: 'bases',
  tag: '+300 M',
  biome: 'skyisle',
  intro: 'Première escale : les **Îlots des Variables**, à 300 mètres d’altitude. Le vent est doux, mais les bugs d’ici adorent les valeurs **indéfinies** et les conversions surprises. Accroche-toi !',
  levels: [
    {
      id: '1-1',
      name: 'Premier envol',
      goal: 4,
      monsters: ['js_undef', 'js_concat', 'js_undef'],
      lesson: [
        {
          text: 'Bienvenue à bord ! En JavaScript, on affiche avec `console.log`. Chaque instruction se termine par un point-virgule, et le programme s’exécute de haut en bas.',
          code: js`
            console.log("Bienvenue à bord !");
            console.log("Altitude :", 300);
          `,
          out: 'Bienvenue à bord !\nAltitude : 300',
        },
        {
          text: '`console.log` accepte plusieurs valeurs : il les sépare par **un espace** et passe à la ligne à la fin. Le texte s’écrit entre guillemets doubles `"…"` ou simples `\'…\'`. Prettier, l’outil de mise en forme le plus utilisé, choisit les doubles.',
          code: js`
            console.log("a", "b", "c");
            console.log('Il a dit "tic-tac"');
            console.log("ligne 1\nligne 2");
          `,
          out: 'a b c\nIl a dit "tic-tac"\nligne 1\nligne 2',
        },
        {
          text: 'Les **gabarits** (template literals) s’écrivent entre accents graves. Chaque `${expression}` y est remplacée par sa valeur : bien plus pratique que de coller des morceaux avec `+`.',
          code: js`
            const pilote = "Ada";
            const altitude = 300;
            console.log(\`\${pilote} vole à \${altitude} m\`);
            console.log(\`Dans 1 h : \${altitude + 500} m\`);
          `,
          out: 'Ada vole à 300 m\nDans 1 h : 800 m',
        },
        {
          text: '`//` commence un commentaire jusqu’au bout de la ligne, `/* … */` en délimite un sur plusieurs lignes. Et `console.log` affiche les tableaux et les objets à sa façon : `[ 1, 2 ]`, `{ a: 1 }`.',
          code: js`
            // Le carnet de bord
            console.log([1, 2, 3]); /* un tableau */
            console.log({ nom: "Tic-Tac", age: 200 });
          `,
          out: "[ 1, 2, 3 ]\n{ nom: 'Tic-Tac', age: 200 }",
        },
      ],
      questions: [
        {
          id: 'js-1-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log("Altitude", 300, "m");
          `,
          choices: ['Altitude 300 m', 'Altitude300m', 'Altitude, 300, m', '"Altitude" 300 "m"'], answer: 0,
          explain: '`console.log` sépare ses valeurs par **un espace**, et affiche les chaînes sans leurs guillemets.',
          verify: { expect: 'Altitude 300 m' },
        },
        {
          id: 'js-1-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = 4;
            console.log(\`x vaut \${x * 2}\`);
          `,
          choices: ['x vaut 8', 'x vaut ${x * 2}', 'x vaut x * 2', 'x vaut 42'], answer: 0,
          explain: 'Dans un gabarit, `${…}` contient une vraie expression JavaScript : `x * 2` est calculé, et le résultat, 8, prend sa place dans le texte.',
          verify: { expect: 'x vaut 8' },
        },
        {
          id: 'js-1-1-c', type: 'fill',
          prompt: 'Complète pour afficher `Bonjour Ada`.',
          code: js`
            const nom = "Ada";
            console.log(___);
          `,
          choices: ['`Bonjour ${nom}`', '"Bonjour ${nom}"', '"Bonjour" + nom', '\'Bonjour \' nom'], answer: 0,
          explain: 'Seul le gabarit, entre accents graves, remplace `${nom}` par la valeur de la variable. Entre guillemets doubles, `${nom}` reste du texte, et `"Bonjour" + nom` colle les deux mots sans espace.',
          verify: { expect: 'Bonjour Ada' },
        },
        {
          id: 'js-1-1-d', type: 'bug',
          prompt: 'Node refuse de lancer ce programme. Quelle ligne est fautive ?',
          code: js`
            console.log("Décollage");
            console.log("Altitude :", 300;
            console.log("Cap au nord");
          `,
          answer: 2,
          explain: 'Il manque la **parenthèse fermante** de l’appel à `console.log`, d’où `missing ) after argument list`. Node lit tout le fichier avant de l’exécuter : même la ligne 1 ne s’affiche pas.',
          verify: { compileError: true, raises: 'SyntaxError: missing ) after argument list', fix: 'console.log("Altitude :", 300);', expect: 'Décollage\nAltitude : 300\nCap au nord' },
        },
        {
          id: 'js-1-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(["kiwi", "mangue"]);
          `,
          choices: ["[ 'kiwi', 'mangue' ]", 'kiwi,mangue', '["kiwi", "mangue"]', 'kiwi mangue'], answer: 0,
          explain: 'Pour un tableau, `console.log` affiche les crochets, avec un espace à l’intérieur, et met les chaînes entre **apostrophes**. C’est la façon d’afficher de Node.',
          verify: { expect: "[ 'kiwi', 'mangue' ]" },
        },
        {
          id: 'js-1-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log("tic" + "-" + "tac");
          `,
          answer: ['tic-tac'],
          explain: 'Entre chaînes, `+` **colle** les morceaux, sans rien ajouter entre eux : `tic`, `-` et `tac`.',
          verify: { expect: 'tic-tac' },
        },
        {
          id: 'js-1-1-g', type: 'bug',
          prompt: 'Node refuse de lancer ce programme. Quelle ligne est fautive ?',
          code: js`
            const ville = "Nuage;
            console.log(ville);
          `,
          answer: 1,
          explain: 'La chaîne n’est jamais refermée : il manque le `"` avant le point-virgule. Node voit un texte qui ne finit pas, d’où l’erreur `Invalid or unexpected token`.',
          verify: { compileError: true, raises: 'SyntaxError: Invalid or unexpected token', fix: 'const ville = "Nuage";', expect: 'Nuage' },
        },
      ],
    },
    {
      id: '1-2',
      name: 'Les variables',
      goal: 4,
      monsters: ['js_const', 'js_undef', 'js_const'],
      lesson: [
        {
          text: '`let` crée une variable qu’on peut **réaffecter**, `const` une variable qui ne bougera plus. Règle d’or : `const` par défaut, et `let` seulement si la valeur doit changer.',
          code: js`
            let altitude = 300;
            altitude = 450;
            const pilote = "Ada";
            console.log(pilote, altitude);
          `,
          out: 'Ada 450',
        },
        {
          text: 'Réaffecter une `const` lève une `TypeError`. Une variable déclarée sans valeur vaut `undefined`. Et lire une variable jamais déclarée lève une `ReferenceError`.',
          code: js`
            let carburant;
            console.log(carburant);
            carburant = 80;
            carburant -= 30;
            console.log(carburant);
          `,
          out: 'undefined\n50',
        },
        {
          text: 'L’ancien mot-clé `var` existe encore, mais il réserve des surprises (on les verra sur les Ponts des Fonctions) : on ne l’utilise plus. Petite astuce au passage : on peut échanger deux variables en une seule ligne.',
          code: js`
            let a = 1;
            let b = 2;
            [a, b] = [b, a];
            console.log(a, b);
          `,
          out: '2 1',
        },
        {
          text: 'Les noms de variables s’écrivent en **camelCase** : `vitesseDuVent`, `nombreDeNuages`. Ils peuvent contenir des lettres, des chiffres, `_` et `$`, mais pas commencer par un chiffre. Et la casse compte !',
          code: js`
            const vitesseDuVent = 40;
            const VitesseDuVent = 99;
            console.log(vitesseDuVent);
          `,
          out: '40',
        },
      ],
      questions: [
        {
          id: 'js-1-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let n = 5;
            n = n + 2;
            console.log(n);
          `,
          choices: ['7', '5', '52', 'n + 2'], answer: 0,
          explain: '`=` n’est pas l’égalité des maths : JavaScript calcule d’abord la partie droite (`5 + 2`), puis range le résultat dans `n`.',
          verify: { expect: '7' },
        },
        {
          id: 'js-1-2-b', type: 'bug',
          prompt: 'Ce programme plante à la ligne 3. Quelle ligne faut-il corriger ?',
          code: js`
            const altitude = 300;
            console.log(altitude);
            altitude = 500;
            console.log(altitude);
          `,
          answer: 1,
          explain: 'Une `const` ne peut pas être réaffectée : `TypeError: Assignment to constant variable.` L’erreur éclate à la ligne 3, mais la vraie faute est la déclaration : une valeur qui change se déclare avec `let`.',
          verify: { raises: 'TypeError: Assignment to constant variable.', fix: 'let altitude = 300;', expect: '300\n500' },
        },
        {
          id: 'js-1-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let carburant;
            console.log(carburant);
          `,
          choices: ['undefined', 'null', '0', 'carburant'], answer: 0,
          explain: 'Une variable déclarée sans valeur vaut `undefined` : « pas encore de valeur ». Ce n’est pas une erreur, et ce n’est pas `null` non plus.',
          verify: { expect: 'undefined' },
        },
        {
          id: 'js-1-2-d', type: 'fill',
          prompt: 'Complète pour échanger les deux valeurs et afficher `2 1`.',
          code: js`
            let a = 1;
            let b = 2;
            ___ = [b, a];
            console.log(a, b);
          `,
          choices: ['[a, b]', '(a, b)', 'a, b', '{ a, b }'], answer: 0,
          explain: '`[a, b] = [b, a]` est une **affectation par décomposition** : le tableau `[2, 1]` est construit d’abord, puis ses deux cases sont rangées dans `a` et `b`.',
          verify: { expect: '2 1' },
        },
        {
          id: 'js-1-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            let x = 3;
            const y = x;
            x = 10;
            console.log(y);
          `,
          answer: ['3'],
          explain: '`y` reçoit la **valeur** de `x` à ce moment-là, c’est-à-dire 3. Changer `x` ensuite ne change pas `y`.',
          verify: { expect: '3' },
        },
        {
          id: 'js-1-2-f', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: js`
            const nomDuPilote = "Ada";
            const altitude = 300;
            console.log(nomDuPilot, altitude);
          `,
          answer: 3,
          explain: 'Il manque un `e` : `nomDuPilot` n’a jamais été déclarée, d’où la `ReferenceError … is not defined`.',
          verify: { raises: 'ReferenceError: nomDuPilot is not defined', fix: 'console.log(nomDuPilote, altitude);', expect: 'Ada 300' },
        },
        {
          id: 'js-1-2-g', type: 'choice',
          prompt: 'Dans nos programmes (des modules, en mode strict), que fait `vitesse = 40;` si `vitesse` n’a jamais été déclarée ?',
          choices: ['Une `ReferenceError`', 'Elle crée une variable globale', 'Rien du tout', 'Elle vaut `undefined`'], answer: 0,
          explain: 'En mode strict, affecter une variable non déclarée est une erreur. Dans les vieux scripts non stricts, ça créait une variable **globale** par accident, une source de bugs célèbre ! Les modules et les classes sont toujours en mode strict.',
          verify: { program: 'vitesse = 40;\nconsole.log(vitesse);', raises: 'ReferenceError: vitesse is not defined' },
        },
      ],
    },
    {
      id: '1-3',
      name: 'Les types',
      goal: 4,
      monsters: ['js_typeof', 'js_undef', 'js_typeof'],
      lesson: [
        {
          text: 'JavaScript a peu de types : `number` (entiers et décimaux, c’est le même type !), `string`, `boolean`, `undefined`, `null`, plus les objets. L’opérateur `typeof` donne le type d’une valeur, sous forme de chaîne.',
          code: js`
            console.log(typeof 42, typeof 3.14);
            console.log(typeof "nuage", typeof true);
            console.log(typeof undefined);
          `,
          out: 'number number\nstring boolean\nundefined',
        },
        {
          text: 'Un piège historique : `typeof null` vaut `"object"`. C’est un bug de la toute première version de JavaScript, gardé pour ne rien casser ! `null` veut dire « vide, exprès », et `undefined` « pas encore de valeur ».',
          code: js`
            const colis = null;
            console.log(colis, typeof colis);
            let lettre;
            console.log(lettre, typeof lettre);
          `,
          out: 'null object\nundefined undefined',
        },
        {
          text: '`NaN` (« Not a Number ») est le résultat d’un calcul impossible… et pourtant, son type est `number`. Les nombres sont tous des décimaux en double précision : `0.1 + 0.2` ne tombe pas juste.',
          code: js`
            console.log(0 / 0, typeof NaN);
            console.log("abc" * 2);
            console.log(0.1 + 0.2);
          `,
          out: 'NaN number\nNaN\n0.30000000000000004',
        },
        {
          text: 'Les tableaux et les objets ont le type `"object"`. Pour reconnaître un tableau, on utilise `Array.isArray`. Et les fonctions ont leur propre type : `"function"`.',
          code: js`
            console.log(typeof [1, 2], Array.isArray([1, 2]));
            console.log(typeof { a: 1 });
            console.log(typeof console.log);
          `,
          out: 'object true\nobject\nfunction',
        },
      ],
      questions: [
        {
          id: 'js-1-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(typeof 7.5);
          `,
          choices: ['number', 'float', 'double', 'decimal'], answer: 0,
          explain: 'JavaScript n’a qu’un seul type pour les nombres, entiers ou décimaux : `number`.',
          verify: { expect: 'number' },
        },
        {
          id: 'js-1-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(typeof null);
          `,
          choices: ['object', 'null', 'undefined', 'number'], answer: 0,
          explain: 'C’est le bug le plus célèbre de JavaScript : `typeof null` vaut `"object"`, depuis 1995. Pour tester `null`, on écrit simplement `x === null`.',
          verify: { expect: 'object' },
        },
        {
          id: 'js-1-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(typeof "42");
          `,
          choices: ['string', 'number', 'object', 'char'], answer: 0,
          explain: 'Les guillemets font de `"42"` une **chaîne**, même si elle ne contient que des chiffres. Et JavaScript n’a pas de type `char` : un seul caractère est aussi une `string`.',
          verify: { expect: 'string' },
        },
        {
          id: 'js-1-3-d', type: 'fill',
          prompt: 'Complète pour afficher `true`.',
          code: js`
            const valeurs = [1, 2, 3];
            console.log(___(valeurs));
          `,
          choices: ['Array.isArray', 'typeof', 'Array.from', 'Object.keys'], answer: 0,
          explain: '`Array.isArray` répond par un booléen. `typeof` donnerait `"object"` (un tableau est un objet), et les deux autres fabriquent de nouveaux tableaux.',
          verify: { expect: 'true' },
        },
        {
          id: 'js-1-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log(typeof NaN);
          `,
          answer: ['number'],
          explain: 'Paradoxe célèbre : « Not a Number » est de type `number`. `NaN` est une valeur numérique spéciale, qui signale un calcul impossible.',
          verify: { expect: 'number' },
        },
        {
          id: 'js-1-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let a;
            const b = null;
            console.log(a === undefined, b === undefined);
          `,
          choices: ['true false', 'true true', 'false false', 'false true'], answer: 0,
          explain: '`a`, déclarée sans valeur, vaut `undefined`. `b` vaut `null`, qui est une **autre** valeur : avec `===`, elles ne sont pas égales.',
          verify: { expect: 'true false' },
        },
        {
          id: 'js-1-3-g', type: 'choice',
          prompt: 'Que vaut `typeof typeof 42` ?',
          choices: ['`"string"`', '`"number"`', '`"typeof"`', '`undefined`'], answer: 0,
          explain: '`typeof 42` vaut la **chaîne** `"number"`. Et le type d’une chaîne, c’est `"string"`. `typeof` renvoie toujours une chaîne !',
          verify: { program: 'console.log(typeof typeof 42);', expect: 'string' },
        },
      ],
    },
    {
      id: '1-4',
      name: 'Opérateurs et conversions',
      goal: 4,
      monsters: ['js_concat', 'js_typeof', 'js_concat'],
      lesson: [
        {
          text: 'Les opérateurs : `+`, `-`, `*`, `/` (toujours une division décimale), `%` (le reste) et `**` (la puissance). `++` et `--` ajoutent ou retirent 1.',
          code: js`
            console.log(7 / 2, 7 % 2, 2 ** 3);
            let vent = 10;
            vent++;
            console.log(vent);
          `,
          out: '3.5 1 8\n11',
        },
        {
          text: 'Attention au `+` : si l’un des deux côtés est une chaîne, il **colle** au lieu d’additionner. Les autres opérateurs, eux, convertissent les chaînes en nombres.',
          code: js`
            console.log("5" + 3);
            console.log("5" - 3);
            console.log("5" * "2");
            console.log(1 + 2 + "3");
          `,
          out: '53\n2\n10\n33',
        },
        {
          text: 'Pour convertir explicitement : `Number("42")`, `String(42)`, ou `parseInt("42px")`, qui lit le nombre au début du texte. Si la conversion échoue, on obtient `NaN`.',
          code: js`
            console.log(Number("42") + 1);
            console.log(String(42) + 1);
            console.log(parseInt("300m"), Number("300m"));
          `,
          out: '43\n421\n300 NaN',
        },
        {
          text: '`==` compare après avoir **converti** les types : `"5" == 5` est vrai ! `===` compare la valeur **et** le type. La règle `eqeqeq` d’ESLint impose `===` et `!==` partout.',
          code: js`
            console.log("5" == 5, "5" === 5);
            console.log(0 == "", null == undefined);
            console.log(1 !== 1);
          `,
          out: 'true false\ntrue true\nfalse',
        },
      ],
      questions: [
        {
          id: 'js-1-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log("2" + 2);
          `,
          choices: ['22', '4', 'NaN', '"2"2'], answer: 0,
          explain: 'Une chaîne d’un côté du `+`, et c’est une **concaténation** : le nombre 2 est converti en texte, puis collé. Résultat : `"22"`.',
          verify: { expect: '22' },
        },
        {
          id: 'js-1-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log("8" - 3);
          `,
          choices: ['5', '83', 'NaN', '8-3'], answer: 0,
          explain: 'Le `-` n’a pas de sens pour du texte : JavaScript convertit `"8"` en nombre, puis soustrait. Seul le `+` colle les chaînes.',
          verify: { expect: '5' },
        },
        {
          id: 'js-1-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(1 + 2 + "3", "1" + 2 + 3);
          `,
          choices: ['33 123', '6 6', '123 123', '33 15'], answer: 0,
          explain: 'Le calcul se fait de gauche à droite. `1 + 2` vaut 3, puis `3 + "3"` colle : `"33"`. Dans l’autre sens, `"1" + 2` donne déjà une chaîne, `"12"`, et le 3 est collé lui aussi.',
          verify: { expect: '33 123' },
        },
        {
          id: 'js-1-4-d', type: 'fill',
          prompt: 'Complète pour afficher `false`.',
          code: js`
            console.log("10" ___ 10);
          `,
          choices: ['===', '==', '>=', '<='], answer: 0,
          explain: '`===` compare aussi le type : une chaîne n’est jamais strictement égale à un nombre. Avec `==`, `>=` ou `<=`, `"10"` est d’abord converti en nombre, et la comparaison est vraie.',
          verify: { expect: 'false' },
        },
        {
          id: 'js-1-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log(parseInt("42 nuages") + 8);
          `,
          answer: ['50'],
          explain: '`parseInt` lit le nombre au **début** de la chaîne et s’arrête au premier caractère qui n’est pas un chiffre : 42. Puis 42 + 8 = 50.',
          verify: { expect: '50' },
        },
        {
          id: 'js-1-4-f', type: 'bug',
          prompt: 'Ce programme affiche `300200 m` au lieu de `500 m`. Quelle ligne est fautive ?',
          code: js`
            const saisie = "300"; // texte tapé dans un formulaire
            const montee = 200;
            const total = saisie + montee;
            console.log(\`Nouvelle altitude : \${total} m\`);
          `,
          answer: 3,
          explain: '`saisie` est une **chaîne** (tout ce qu’on tape dans un formulaire en est une) : le `+` colle `"300"` et `200`. Il faut la convertir avant d’additionner : `Number(saisie) + montee`.',
          verify: { fix: 'const total = Number(saisie) + montee;', expect: 'Nouvelle altitude : 500 m' },
        },
        {
          id: 'js-1-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(0.5 + 0.25, 7 % 3, 2 ** 10);
          `,
          choices: ['0.75 1 1024', '0.75 2 20', '0.7 1 1024', '0.75 1 100'], answer: 0,
          explain: '0,5 et 0,25 tombent juste en binaire : 0.75. Le reste de 7 par 3 vaut 1, et `2 ** 10`, c’est 2 multiplié dix fois par lui-même : 1024.',
          verify: { expect: '0.75 1 1024' },
        },
      ],
    },
    {
      id: '1-B',
      name: 'La Baronne Console',
      goal: 6,
      monsters: ['js_log'],
      boss: {
        taunt: [
          'Hohoho ! Je suis la **BARONNE CONSOLE** !',
          'Tout ce que tu affiches passe sous ma roue de plumes : des espaces entre les valeurs, des crochets autour des tableaux… et quelques conversions surprises. Devine ce que je vais imprimer !',
        ],
        defeat: ['Pfff… mes plumes… s’envolent au vent…', 'Tu sais lire une console… Les moulins t’attendent… et leurs conditions tourbillonnantes…'],
      },
      lesson: [
        {
          text: 'La Baronne affiche tout à sa façon. Révisons : plusieurs valeurs sont séparées par un espace, et les chaînes s’affichent sans guillemets… sauf à l’intérieur d’un tableau ou d’un objet, où elles prennent des apostrophes.',
          code: js`
            console.log("a", 1, true);
            console.log(["a", 1, true]);
            console.log({ nom: "Pépin" });
          `,
          out: "a 1 true\n[ 'a', 1, true ]\n{ nom: 'Pépin' }",
        },
        {
          text: 'Pour transformer un tableau en texte : `join` choisit le séparateur, `String()` met des virgules. Et `JSON.stringify` donne la forme qu’on enverrait sur le réseau.',
          code: js`
            const iles = ["Nuage", "Brume"];
            console.log(iles.join(" / "));
            console.log(String(iles));
            console.log(JSON.stringify(iles));
          `,
          out: 'Nuage / Brume\nNuage,Brume\n["Nuage","Brume"]',
        },
        {
          text: 'Dernier conseil : un objet collé à une chaîne avec `+` devient `[object Object]`. Pour afficher un objet dans un texte, passe-le comme argument séparé, ou utilise `JSON.stringify`.',
          code: js`
            const pilote = { nom: "Ada" };
            console.log("Pilote : " + pilote);
            console.log("Pilote :", pilote);
          `,
          out: "Pilote : [object Object]\nPilote : { nom: 'Ada' }",
        },
      ],
      questions: [
        {
          id: 'js-1-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log([1, "1", true]);
          `,
          choices: ["[ 1, '1', true ]", '1,1,true', '[ 1, 1, true ]', '[1, "1", true]'], answer: 0,
          explain: 'Dans un tableau affiché, les chaînes gardent des **apostrophes** : c’est comme ça qu’on distingue la chaîne `"1"` du nombre 1.',
          verify: { expect: "[ 1, '1', true ]" },
        },
        {
          id: 'js-1-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const iles = ["A", "B", "C"];
            console.log(iles.join(""), String(iles));
          `,
          choices: ['ABC A,B,C', 'A B C A,B,C', 'ABC ABC', 'A,B,C A,B,C'], answer: 0,
          explain: '`join("")` colle les éléments sans séparateur. `String()` utilise toujours la virgule, sans espace.',
          verify: { expect: 'ABC A,B,C' },
        },
        {
          id: 'js-1-b-c', type: 'bug',
          prompt: 'Ce programme devrait finir par `Île : Brume`, mais il affiche `Île : [object Object]`. Quelle ligne est fautive ?',
          code: js`
            const ile = { nom: "Brume", altitude: 400 };
            const pilote = "Ada";
            console.log(\`\${pilote} survole :\`);
            console.log("Île : " + ile);
          `,
          answer: 4,
          explain: 'Collé à une chaîne, un objet est converti en texte… et ça donne `[object Object]`. On voulait seulement son nom : `ile.nom`.',
          verify: { fix: 'console.log("Île : " + ile.nom);', expect: 'Ada survole :\nÎle : Brume' },
        },
        {
          id: 'js-1-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            console.log(typeof (1 + "1"));
          `,
          answer: ['string'],
          explain: '`1 + "1"` colle les deux : on obtient la chaîne `"11"`, de type `string`.',
          verify: { expect: 'string' },
        },
        {
          id: 'js-1-b-e', type: 'fill',
          prompt: 'Complète pour afficher `3`.',
          code: js`
            const texte = "3 nuages";
            console.log(___(texte));
          `,
          choices: ['parseInt', 'Number', 'String', 'typeof'], answer: 0,
          explain: '`parseInt` lit le nombre au début du texte. `Number` est plus strict : tout le texte doit être un nombre, sinon c’est `NaN`.',
          verify: { expect: '3' },
        },
        {
          id: 'js-1-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            let x = "4";
            x = x * 2;
            console.log(x, typeof x);
          `,
          choices: ['8 number', '44 string', '8 string', '44 number'], answer: 0,
          explain: '`*` convertit la chaîne `"4"` en nombre : `x` devient le **nombre** 8. Avec `+`, on aurait obtenu la chaîne `"42"`.',
          verify: { expect: '8 number' },
        },
        {
          id: 'js-1-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            console.log(null == 0, null == undefined, NaN == NaN);
          `,
          choices: ['false true false', 'true true true', 'false false false', 'true true false'], answer: 0,
          explain: '`null` n’est égal (avec `==`) qu’à `undefined`. Et `NaN` n’est égal à **rien**, pas même à lui-même : on le teste avec `Number.isNaN`. Ce code est d’ailleurs **hors règles ESLint** (`eqeqeq`, `use-isnan`) !',
          verify: { expect: 'false true false' },
        },
        {
          id: 'js-1-b-h', type: 'choice',
          prompt: 'En plus d’afficher `tic`, que **renvoie** `console.log("tic")` ?',
          choices: ['`undefined`', '`"tic"`', '`true`', '`null`'], answer: 0,
          explain: '`console.log` affiche, mais ne renvoie rien : sa valeur de retour est `undefined`. Une fonction qui ne fait pas de `return` renvoie toujours `undefined`.',
          verify: { program: 'const r = console.log("tic");\nconsole.log(r);', expect: 'tic\nundefined' },
        },
      ],
    },
  ],
};
