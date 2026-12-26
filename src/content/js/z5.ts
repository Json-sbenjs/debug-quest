// +2 800 M — Phare des Objets : objets, clés, JSON, déstructuration, ?., références.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z5: Zone = {
  id: 5,
  name: 'Phare des Objets',
  short: 'objets',
  tag: '+2 800 M',
  biome: 'lighthouse',
  intro: 'Cinquième escale : le **Phare des Objets**, perché à 2 800 mètres au-dessus de la mer de nuages. Ici, tout est rangé par **clés** et par **valeurs**. Mais la nuit, un spectre rôde, et il adore les propriétés qui n’existent pas…',
  levels: [
    {
      id: '5-1',
      name: 'Les objets',
      goal: 4,
      monsters: ['js_prop', 'js_bracket', 'js_prop'],
      lesson: [
        {
          text: 'Un **objet** range des valeurs sous des noms, les **propriétés** (ou clés), entre accolades. On les lit avec un point. Une propriété absente vaut `undefined`, sans erreur.',
          code: js`
            const phare = { nom: "Phare d'Argent", hauteur: 42, allume: true };
            console.log(phare.nom);
            console.log(phare.hauteur, phare.couleur);
          `,
          out: "Phare d'Argent\n42 undefined",
        },
        {
          text: 'On peut ajouter, modifier ou supprimer (`delete`) des propriétés à tout moment. Comme pour les tableaux, `const` n’empêche pas de modifier l’objet : seulement de réaffecter la variable.',
          code: js`
            const gardien = { nom: "Tic-Tac" };
            gardien.age = 200;
            gardien.nom = "Tac-Tic";
            delete gardien.age;
            console.log(gardien);
          `,
          out: "{ nom: 'Tac-Tic' }",
        },
        {
          text: 'Avec des **crochets**, le nom de la propriété peut venir d’une variable, ou contenir des espaces. Attention : `objet.couleur` cherche une propriété qui s’appelle **vraiment** `couleur`.',
          code: js`
            const lumieres = { rouge: 3, vert: 5 };
            const couleur = "vert";
            console.log(lumieres[couleur]);
            console.log(lumieres.couleur);
            lumieres["bleu nuit"] = 1;
            console.log(lumieres);
          `,
          out: "5\nundefined\n{ rouge: 3, vert: 5, 'bleu nuit': 1 }",
        },
        {
          text: 'Les objets s’imbriquent. Et quand une variable porte déjà le nom de la propriété, on peut abréger : `{ nom }` veut dire `{ nom: nom }`.',
          code: js`
            const nom = "Ada";
            const altitude = 2800;
            const pilote = {
              nom,
              altitude,
              avion: { modele: "Libellule", places: 2 },
            };
            console.log(pilote.avion.modele, pilote.nom);
          `,
          out: 'Libellule Ada',
        },
      ],
      questions: [
        {
          id: 'js-5-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const balise = { id: 7, active: false };
            balise.active = true;
            balise.portee = 300;
            console.log(balise);
          `,
          choices: ['{ id: 7, active: true, portee: 300 }', '{ id: 7, active: false, portee: 300 }', '{ id: 7, active: true }', '{ portee: 300, id: 7, active: true }'], answer: 0,
          explain: '`active` est modifiée, et `portee`, qui n’existait pas, est **ajoutée** à la fin. Les clés s’affichent dans l’ordre où elles ont été créées.',
          verify: { expect: '{ id: 7, active: true, portee: 300 }' },
        },
        {
          id: 'js-5-1-b', type: 'bug',
          prompt: 'Ce programme devrait afficher le stock de mèches, `40`, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            const stock = { huile: 12, meches: 40 };
            const article = "meches";
            console.log(stock.article);
          `,
          answer: 3,
          explain: '`stock.article` cherche une propriété qui s’appelle **littéralement** `article`. Pour utiliser le contenu de la variable, il faut des crochets : `stock[article]`.',
          verify: { fix: 'console.log(stock[article]);', expect: '40' },
        },
        {
          id: 'js-5-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const carte = { nord: "Givre", sud: "Dune" };
            console.log(carte.est, carte["nord"]);
          `,
          choices: ['undefined Givre', 'null Givre', 'est Givre', 'undefined nord'], answer: 0,
          explain: 'La propriété `est` n’existe pas : `undefined`, sans erreur. Et `carte["nord"]` est une autre façon d’écrire `carte.nord`.',
          verify: { expect: 'undefined Givre' },
        },
        {
          id: 'js-5-1-d', type: 'fill',
          prompt: 'Complète pour afficher `{}` (un objet vide).',
          code: js`
            const reglages = { volume: 5 };
            ___ reglages.volume;
            console.log(reglages);
          `,
          choices: ['delete', 'remove', 'del', 'unset'], answer: 0,
          explain: 'L’opérateur `delete` retire une propriété de l’objet. `del` vient de Python, `unset` de PHP… et `remove` n’existe nulle part !',
          verify: { expect: '{}' },
        },
        {
          id: 'js-5-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const phare = { etages: 4, marches: 120 };
            phare.etages += 1;
            phare.marches = phare.etages * 30;
            console.log(phare.marches);
          `,
          answer: ['150'],
          explain: 'Les propriétés s’utilisent comme des variables : `etages` passe à 5, puis `marches` reçoit 5 × 30 = 150.',
          verify: { expect: '150' },
        },
        {
          id: 'js-5-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const x = 3;
            const y = 8;
            const point = { x, y, z: x + y };
            console.log(point);
          `,
          choices: ['{ x: 3, y: 8, z: 11 }', "{ x: 'x', y: 'y', z: 11 }", '{ z: 11 }', '{ x, y, z: 11 }'], answer: 0,
          explain: '`{ x, y }` est l’abréviation de `{ x: x, y: y }` : la propriété prend le nom **et** la valeur de la variable.',
          verify: { expect: '{ x: 3, y: 8, z: 11 }' },
        },
        {
          id: 'js-5-1-g', type: 'choice',
          prompt: 'Quelle écriture lit la propriété dont le nom est rangé **dans la variable** `cle` ?',
          choices: ['`objet[cle]`', '`objet.cle`', '`objet["cle"]`', '`objet->cle`'], answer: 0,
          explain: 'Entre crochets, `cle` est évaluée : on lit la propriété qui porte son **contenu**. `objet.cle` et `objet["cle"]` cherchent toutes deux une propriété nommée `"cle"`.',
          verify: {
            program: js`
              const objet = { vent: "nord" };
              const cle = "vent";
              console.log(objet[cle], objet.cle);
            `,
            expect: 'nord undefined',
          },
        },
      ],
    },
    {
      id: '5-2',
      name: 'Parcourir un objet',
      goal: 4,
      monsters: ['js_json', 'js_prop', 'js_json'],
      lesson: [
        {
          text: '`Object.keys` donne la liste des clés, `Object.values` celle des valeurs, et `Object.entries` les paires `[clé, valeur]`, parfaites à déstructurer dans un `for … of`.',
          code: js`
            const stock = { huile: 12, meches: 40, verres: 3 };
            console.log(Object.keys(stock));
            console.log(Object.values(stock));
            for (const [article, quantite] of Object.entries(stock)) {
              console.log(\`\${article} : \${quantite}\`);
            }
          `,
          out: "[ 'huile', 'meches', 'verres' ]\n[ 12, 40, 3 ]\nhuile : 12\nmeches : 40\nverres : 3",
        },
        {
          text: 'Pour savoir si une clé existe, `in` ou `Object.hasOwn`. Ne te fie pas à la valeur : une propriété peut **exister** et valoir `undefined` !',
          code: js`
            const phare = { nom: "Argent", gardien: undefined };
            console.log("gardien" in phare, phare.gardien);
            console.log(Object.hasOwn(phare, "nom"), "couleur" in phare);
          `,
          out: 'true undefined\ntrue false',
        },
        {
          text: '**JSON** est le format d’échange du Web. `JSON.stringify` transforme un objet en texte, `JSON.parse` fait le chemin inverse. Les clés y sont toujours entre guillemets doubles.',
          code: js`
            const balise = { id: 7, active: true, tags: ["sud", "mer"] };
            const texte = JSON.stringify(balise);
            console.log(texte);
            const copie = JSON.parse(texte);
            console.log(copie.tags[1]);
          `,
          out: '{"id":7,"active":true,"tags":["sud","mer"]}\nmer',
        },
        {
          text: 'JSON ne connaît ni `undefined` ni les fonctions : ces propriétés disparaissent en route. Le troisième argument de `stringify` indente le texte, pour le rendre lisible.',
          code: js`
            const reglages = { son: true, theme: undefined, volume: 3 };
            console.log(JSON.stringify(reglages));
            console.log(JSON.stringify({ a: 1, b: [2] }, null, 2));
          `,
          out: '{"son":true,"volume":3}\n{\n  "a": 1,\n  "b": [\n    2\n  ]\n}',
        },
      ],
      questions: [
        {
          id: 'js-5-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const sac = { corde: 1, lampe: 2, carte: 1 };
            console.log(Object.keys(sac).length, Object.values(sac).join("+"));
          `,
          choices: ['3 1+2+1', '4 1+2+1', '3 corde+lampe+carte', '3 4'], answer: 0,
          explain: 'Trois clés, donc `Object.keys` renvoie un tableau de longueur 3. `Object.values` donne `[1, 2, 1]`, que `join` colle avec des `+` : on ne calcule rien, on assemble du texte !',
          verify: { expect: '3 1+2+1' },
        },
        {
          id: 'js-5-2-b', type: 'bug',
          prompt: 'Ce programme plante au lieu d’afficher chaque article et sa quantité. Quelle ligne est fautive ?',
          code: js`
            const stock = { huile: 12, meches: 40 };
            for (const [article, quantite] of stock) {
              console.log(article, quantite);
            }
          `,
          answer: 2,
          explain: 'Un objet ordinaire n’est **pas itérable** : `for … of` ne sait pas le parcourir (« stock is not iterable »). On passe par `Object.entries(stock)`, qui fournit les paires `[clé, valeur]`.',
          verify: { raises: 'TypeError: stock is not iterable', fix: 'for (const [article, quantite] of Object.entries(stock)) {', expect: 'huile 12\nmeches 40' },
        },
        {
          id: 'js-5-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const point = { x: 1, y: undefined, z: null };
            console.log(JSON.stringify(point));
          `,
          choices: ['{"x":1,"z":null}', '{"x":1,"y":undefined,"z":null}', '{"x":1}', '{ x: 1, z: null }'], answer: 0,
          explain: 'JSON connaît `null`, mais pas `undefined` : la propriété `y` disparaît du texte. Et en JSON, les clés et les chaînes sont toujours entre guillemets doubles.',
          verify: { expect: '{"x":1,"z":null}' },
        },
        {
          id: 'js-5-2-d', type: 'fill',
          prompt: 'Complète pour afficher `Réglage trouvé`.',
          code: js`
            const options = { son: false };
            if ("son" ___ options) {
              console.log("Réglage trouvé");
            } else {
              console.log("Pas de réglage");
            }
          `,
          choices: ['in', 'of', '===', 'has'], answer: 0,
          explain: '`"son" in options` teste l’**existence** de la clé, quelle que soit sa valeur : même `false`, elle est bien là. `of` et `has` ne sont pas des opérateurs, et `===` comparerait la chaîne à l’objet.',
          verify: { expect: 'Réglage trouvé' },
        },
        {
          id: 'js-5-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const pieces = { or: 3, argent: 10 };
            let total = 0;
            for (const [metal, nombre] of Object.entries(pieces)) {
              total += metal === "or" ? nombre * 10 : nombre;
            }
            console.log(total);
          `,
          answer: ['40'],
          explain: 'Chaque pièce d’or compte pour 10 : 3 × 10 = 30. Les pièces d’argent comptent pour 1 : 10. Total : 40.',
          verify: { expect: '40' },
        },
        {
          id: 'js-5-2-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const texte = "{'cap': 'nord'}";
            const donnees = JSON.parse(texte);
            console.log(donnees.cap);
          `,
          choices: ['Une `SyntaxError` : JSON exige des guillemets doubles', 'Il affiche `nord`', 'Il affiche `undefined`', 'Il affiche `{\'cap\': \'nord\'}`'], answer: 0,
          explain: 'Ressembler à un objet JavaScript ne suffit pas : en JSON, clés et chaînes s’écrivent **obligatoirement** entre guillemets doubles. Le texte valide serait `{"cap": "nord"}`.',
          verify: { raises: "SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)" },
        },
        {
          id: 'js-5-2-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `120 150`.',
          lines: jsLines`
            const sauvegarde = { niveau: 5, or: 120 };
            const texte = JSON.stringify(sauvegarde);
            const relu = JSON.parse(texte);
            relu.or += 30;
            console.log(sauvegarde.or, relu.or);
          `,
          explain: 'Le passage par le texte JSON fabrique un objet **tout neuf** : modifier `relu` ne touche pas la sauvegarde d’origine.',
          verify: { expect: '120 150' },
        },
      ],
    },
    {
      id: '5-3',
      name: 'Déstructurer et étaler',
      goal: 4,
      monsters: ['js_chain', 'js_json', 'js_chain'],
      lesson: [
        {
          text: 'La **déstructuration** range des propriétés dans des variables du même nom. On peut renommer avec `:`, et prévoir une valeur par défaut avec `=`.',
          code: js`
            const avion = { modele: "Libellule", vitesse: 180 };
            const { modele, vitesse: v, couleur = "rouge" } = avion;
            console.log(modele, v, couleur);
          `,
          out: 'Libellule 180 rouge',
        },
        {
          text: 'Elle marche aussi dans les **paramètres** d’une fonction : très pratique pour recevoir des options nommées, dans n’importe quel ordre.',
          code: js`
            function decrire({ nom, altitude = 0 }) {
              return \`\${nom} à \${altitude} m\`;
            }
            console.log(decrire({ nom: "Phare", altitude: 2800 }));
            console.log(decrire({ nom: "Port" }));
          `,
          out: 'Phare à 2800 m\nPort à 0 m',
        },
        {
          text: '`...` **étale** un objet dans un autre : en cas de doublon, la **dernière** valeur gagne. Dans une déstructuration, `...reste` ramasse les propriétés restantes.',
          code: js`
            const defaut = { son: true, volume: 5, theme: "clair" };
            const choix = { volume: 8 };
            const reglages = { ...defaut, ...choix };
            const { theme, ...reste } = reglages;
            console.log(reglages.volume, theme, reste);
          `,
          out: '8 clair { son: true, volume: 8 }',
        },
        {
          text: 'Lire une propriété de `null` ou d’`undefined` lève une `TypeError`. Le **chaînage optionnel** `?.` s’arrête net et renvoie `undefined` à la place. Avec `??`, on choisit une valeur de secours.',
          code: js`
            const pilote = { nom: "Ada", avion: null };
            console.log(pilote.avion?.modele);
            console.log(pilote.avion?.modele ?? "à pied");
          `,
          out: 'undefined\nà pied',
        },
      ],
      questions: [
        {
          id: 'js-5-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const { a = 1, b = 2 } = { a: undefined, b: null };
            console.log(a, b);
          `,
          choices: ['1 null', '1 2', 'undefined null', 'null null'], answer: 0,
          explain: 'La valeur par défaut ne sert que si la propriété vaut `undefined`. `null` est une vraie valeur, choisie exprès : elle est gardée.',
          verify: { expect: '1 null' },
        },
        {
          id: 'js-5-3-b', type: 'bug',
          prompt: 'Ce programme affiche `Libellule`, puis plante. Il devrait afficher `aucun` pour Lin, qui n’a pas d’avion. Quelle ligne est fautive ?',
          code: js`
            const pilotes = [
              { nom: "Ada", avion: { modele: "Libellule" } },
              { nom: "Lin" },
            ];
            for (const pilote of pilotes) {
              console.log(pilote.avion.modele);
            }
          `,
          answer: 6,
          explain: 'Pour Lin, `pilote.avion` vaut `undefined`, et lire `.modele` dessus lève une `TypeError`. Avec `pilote.avion?.modele ?? "aucun"`, la lecture s’arrête sans erreur et `??` fournit le texte de secours.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'modele')", fix: '  console.log(pilote.avion?.modele ?? "aucun");', expect: 'Libellule\naucun' },
        },
        {
          id: 'js-5-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const base = { vitesse: 100, couleur: "bleu" };
            const turbo = { ...base, vitesse: 300 };
            const rate = { vitesse: 300, ...base };
            console.log(turbo.vitesse, rate.vitesse);
          `,
          choices: ['300 100', '300 300', '100 100', '100 300'], answer: 0,
          explain: 'En cas de doublon, c’est la **dernière** valeur écrite qui gagne. Dans `rate`, l’étalement de `base` vient après et écrase le 300.',
          verify: { expect: '300 100' },
        },
        {
          id: 'js-5-3-d', type: 'fill',
          prompt: 'Complète pour ranger le vent dans une variable nommée `rafales` et afficher `40`.',
          code: js`
            const meteo = { temp: 12, vent: 40 };
            const { vent___ rafales } = meteo;
            console.log(rafales);
          `,
          choices: [':', '=', 'as', '=>'], answer: 0,
          explain: '`{ vent: rafales }` lit la propriété `vent` et la range dans la variable `rafales`. Avec `=`, on donnerait une valeur **par défaut** à `vent`. Et `as` sert aux `import`, pas ici.',
          verify: { expect: '40' },
        },
        {
          id: 'js-5-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const phare = { gardien: { nom: "Tic-Tac" } };
            const a = phare.gardien?.nom ?? "personne";
            const b = phare.cuisinier?.nom ?? "personne";
            console.log(\`\${a}/\${b}\`);
          `,
          answer: ['Tic-Tac/personne'],
          explain: 'Le gardien existe : on lit son nom. Pas de cuisinier : `?.` renvoie `undefined` au lieu de planter, et `??` le remplace par `"personne"`.',
          verify: { expect: 'Tic-Tac/personne' },
        },
        {
          id: 'js-5-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function allumer({ couleur = "blanc", intensite = 1 } = {}) {
              return \`\${couleur} x\${intensite}\`;
            }
            console.log(allumer({ intensite: 3 }));
            console.log(allumer());
          `,
          choices: ['blanc x3\nblanc x1', 'undefined x3\nblanc x1', 'blanc x3\nundefined x1', 'blanc x1\nblanc x1'], answer: 0,
          explain: 'Chaque propriété absente prend sa valeur par défaut. Et sans argument du tout, le `= {}` final fournit un objet vide à déstructurer : sans lui, l’appel `allumer()` lèverait une `TypeError`.',
          verify: { expect: 'blanc x3\nblanc x1' },
        },
        {
          id: 'js-5-3-g', type: 'choice',
          prompt: 'Que vaut `objet?.propriete` quand `objet` vaut `null` ?',
          choices: ['`undefined`', '`null`', 'Une `TypeError`', '`false`'], answer: 0,
          explain: '`?.` vérifie ce qui est à sa gauche : si c’est `null` ou `undefined`, toute la lecture s’arrête et vaut `undefined`. Sans le `?`, ce serait une `TypeError`.',
          verify: {
            program: js`
              const objet = null;
              console.log(objet?.propriete);
            `,
            expect: 'undefined',
          },
        },
      ],
    },
    {
      id: '5-4',
      name: 'Références et dictionnaires',
      goal: 4,
      monsters: ['js_bracket', 'js_chain', 'js_bracket'],
      lesson: [
        {
          text: 'Comme les tableaux, les objets se manipulent par **référence** : une fonction qui reçoit un objet peut le modifier, et l’appelant voit le changement.',
          code: js`
            function renommer(objet) {
              objet.nom = "Nouveau";
            }
            const phare = { nom: "Ancien" };
            renommer(phare);
            console.log(phare.nom);
          `,
          out: 'Nouveau',
        },
        {
          text: '`===` compare les références : deux objets distincts ne sont jamais égaux. Pour comparer leur contenu, on compare les propriétés une à une.',
          code: js`
            const a = { x: 1 };
            const b = { x: 1 };
            console.log(a === b, a.x === b.x);
          `,
          out: 'false true',
        },
        {
          text: '`Object.freeze` gèle un objet. En **mode strict**, comme dans nos programmes (tous les modules le sont), le modifier lève une `TypeError`. Mais le gel est **superficiel** : les objets imbriqués restent modifiables.',
          code: js`
            const config = Object.freeze({ altitude: 2800, options: { son: true } });
            config.options.son = false;
            console.log(config.options.son);
          `,
          out: 'false',
        },
        {
          text: 'Un objet fait un bon **dictionnaire** : par exemple, pour compter des occurrences. `compte[mot] ?? 0` démarre à 0 les mots pas encore vus.',
          code: js`
            const mots = ["vent", "pluie", "vent", "soleil", "vent"];
            const compte = {};
            for (const mot of mots) {
              compte[mot] = (compte[mot] ?? 0) + 1;
            }
            console.log(compte);
          `,
          out: '{ vent: 3, pluie: 1, soleil: 1 }',
        },
      ],
      questions: [
        {
          id: 'js-5-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function vider(sac) {
              sac.objets = [];
              sac = { objets: ["piège"] };
            }
            const monSac = { objets: ["lampe"] };
            vider(monSac);
            console.log(monSac.objets);
          `,
          choices: ['[]', "[ 'piège' ]", "[ 'lampe' ]", 'undefined'], answer: 0,
          explain: 'La ligne 2 modifie l’objet reçu : l’appelant le voit. La ligne 3, elle, fait seulement pointer le **paramètre** `sac` vers un autre objet : `monSac` n’en sait rien.',
          verify: { expect: '[]' },
        },
        {
          id: 'js-5-4-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `2800 0`, mais il plante. Quelle ligne est fautive ?',
          code: js`
            const depart = Object.freeze({ altitude: 0, cap: "nord" });
            const vol = depart;
            vol.altitude = 2800;
            console.log(vol.altitude, depart.altitude);
          `,
          answer: 2,
          explain: '`vol` n’est pas une copie : c’est **le même** objet, gelé. En mode strict, le modifier lève une `TypeError`. Avec `{ ...depart }`, on obtient une copie neuve, et modifiable.',
          verify: { raises: "TypeError: Cannot assign to read only property 'altitude' of object '#<Object>'", fix: 'const vol = { ...depart };', expect: '2800 0' },
        },
        {
          id: 'js-5-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const lettres = "abracadabra";
            const compte = {};
            for (const l of lettres) {
              compte[l] = (compte[l] ?? 0) + 1;
            }
            console.log(compte.a, compte.z);
          `,
          choices: ['5 undefined', '5 0', '4 undefined', '5 null'], answer: 0,
          explain: 'Le `a` apparaît 5 fois dans « abracadabra ». Le `z` n’a jamais été vu : la clé n’existe pas, et sa lecture donne `undefined`.',
          verify: { expect: '5 undefined' },
        },
        {
          id: 'js-5-4-d', type: 'fill',
          prompt: 'Complète pour afficher `true`.',
          code: js`
            const a = { x: 1, y: 2 };
            const b = { x: 1, y: 2 };
            console.log(___);
          `,
          choices: ['a.x === b.x && a.y === b.y', 'a === b', 'a == b', '{ ...a } === { ...b }'], answer: 0,
          explain: '`===` et `==` comparent des **références**, et chaque `{ … }` fabrique un nouvel objet. Pour comparer le contenu, on compare les propriétés.',
          verify: { expect: 'true' },
        },
        {
          id: 'js-5-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const a = { valeur: 1 };
            const b = a;
            const c = { ...a };
            b.valeur = 2;
            c.valeur = 3;
            console.log(a.valeur + b.valeur + c.valeur);
          `,
          answer: ['7'],
          explain: '`b` désigne le même objet que `a` : tous deux valent 2. `c` est une copie indépendante, qui vaut 3. Et 2 + 2 + 3 = 7.',
          verify: { expect: '7' },
        },
        {
          id: 'js-5-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const a = { x: 1, y: 2 };
            const b = { y: 2, x: 1 };
            console.log(JSON.stringify(a) === JSON.stringify(b));
          `,
          choices: ['false', 'true', '{"x":1,"y":2}', 'undefined'], answer: 0,
          explain: 'Même contenu, mais pas le même **ordre** de clés : les deux textes JSON diffèrent (`{"x":1,"y":2}` contre `{"y":2,"x":1}`). Comparer des objets via JSON est donc fragile.',
          verify: { expect: 'false' },
        },
        {
          id: 'js-5-4-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `{ oui: 2, non: 1 }`.',
          lines: jsLines`
            const votes = ["oui", "non", "oui"];
            const total = {};
            for (const v of votes) {
              total[v] = (total[v] ?? 0) + 1;
            }
            console.log(total);
          `,
          explain: 'On prépare les votes et un dictionnaire vide, puis la boucle compte chaque vote. L’affichage vient après la boucle.',
          verify: { expect: '{ oui: 2, non: 1 }' },
        },
      ],
    },
    {
      id: '5-B',
      name: 'Le Spectre Null',
      goal: 6,
      monsters: ['js_null'],
      boss: {
        taunt: [
          'Hou-hou… Bienvenue dans mon phare… Je suis le **SPECTRE NULL**…',
          'Ici, chaque objet peut être vide, chaque propriété peut manquer… Essaie donc de lire `.nom` sur moi, et ta lumière s’éteindra : **Cannot read properties of null** !',
        ],
        defeat: ['Ma lanterne… s’éteint… tu as tout vérifié avec `?.`…', 'Monte donc à l’Atelier des Prototypes… là-haut, même `this` ne sait plus qui il est…'],
      },
      lesson: [
        {
          text: 'Le Spectre mélange tout. Révisons : `undefined` est une valeur **jamais donnée**, `null` une absence **voulue**. Lire une propriété de l’une ou de l’autre lève une `TypeError`, sauf avec `?.`.',
          code: js`
            const lanterne = null;
            console.log(lanterne?.couleur ?? "éteinte");
            console.log(typeof lanterne, lanterne === null);
          `,
          out: 'éteinte\nobject true',
        },
        {
          text: 'Pour un vrai dictionnaire, il existe aussi `Map` : ses clés peuvent être de n’importe quel type, et elle a ses propres méthodes, `set`, `get`, `has`, plus la propriété `size`.',
          code: js`
            const visites = new Map();
            visites.set("Ada", 3);
            visites.set("Lin", 1);
            console.log(visites.get("Ada"), visites.has("Tom"), visites.size);
            console.log(visites);
          `,
          out: "3 false 2\nMap(2) { 'Ada' => 3, 'Lin' => 1 }",
        },
        {
          text: '`Object.entries` puis `Object.fromEntries` : la paire idéale pour transformer toutes les valeurs d’un objet, en passant par un tableau.',
          code: js`
            const prix = { huile: 4, meche: 1 };
            const doubles = Object.fromEntries(
              Object.entries(prix).map(([cle, valeur]) => [cle, valeur * 2]),
            );
            console.log(doubles);
          `,
          out: '{ huile: 8, meche: 2 }',
        },
      ],
      questions: [
        {
          id: 'js-5-b-a', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const phare = { gardien: null };
            console.log(phare.gardien.nom);
          `,
          choices: ['Une `TypeError`', 'Il affiche `undefined`', 'Il affiche `null`', 'Une `ReferenceError`'], answer: 0,
          explain: '`phare.gardien` vaut `null`, et `null` n’a aucune propriété : « Cannot read properties of null ». Avec `phare.gardien?.nom`, on obtiendrait `undefined`.',
          verify: { raises: "TypeError: Cannot read properties of null (reading 'nom')" },
        },
        {
          id: 'js-5-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const reglages = { volume: 0, theme: null };
            const volume = reglages.volume || 5;
            const theme = reglages.theme ?? "sombre";
            const langue = reglages.langue?.toUpperCase() ?? "FR";
            console.log(volume, theme, langue);
          `,
          choices: ['5 sombre FR', '0 sombre FR', '5 null FR', '0 null undefined'], answer: 0,
          explain: '`||` remplace le 0 (faux) par 5. `??` remplace `null` par `"sombre"`. Et `langue` n’existe pas : `?.` évite d’appeler `toUpperCase` sur `undefined`, puis `??` fournit `"FR"`.',
          verify: { expect: '5 sombre FR' },
        },
        {
          id: 'js-5-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher le score d’Ada, `12`, mais il affiche `undefined`. Quelle ligne est fautive ?',
          code: js`
            const scores = new Map();
            scores.set("Ada", 12);
            console.log(scores["Ada"]);
          `,
          answer: 3,
          explain: 'Une `Map` ne range pas ses entrées comme des propriétés : les crochets cherchent une propriété `Ada` sur l’objet `Map`, qui n’existe pas. On lit une entrée avec `scores.get("Ada")`.',
          verify: { fix: 'console.log(scores.get("Ada"));', expect: '12' },
        },
        {
          id: 'js-5-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const inventaire = { huile: 2, meche: 0, verre: 5 };
            const vides = Object.entries(inventaire)
              .filter(([, quantite]) => quantite === 0)
              .map(([article]) => article);
            console.log(vides.join(","));
          `,
          answer: ['meche'],
          explain: '`Object.entries` donne les paires `[clé, valeur]`. `filter` garde celles dont la quantité vaut 0, et `map` n’en garde que la clé : il ne reste que `meche`.',
          verify: { expect: 'meche' },
        },
        {
          id: 'js-5-b-e', type: 'fill',
          prompt: 'Complète pour afficher `sans avion`.',
          code: js`
            const pilote = { nom: "Lin", avion: null };
            console.log(pilote.avion___modele ?? "sans avion");
          `,
          choices: ['?.', '.', '?', '!.'], answer: 0,
          explain: 'Avec `?.`, la lecture s’arrête sur `null` et vaut `undefined`, que `??` remplace. Un simple `.` lèverait une `TypeError`, et `!.` vient de TypeScript : ce n’est pas du JavaScript.',
          verify: { expect: 'sans avion' },
        },
        {
          id: 'js-5-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const cle1 = { id: 1 };
            const cle2 = { id: 2 };
            const objet = {};
            objet[cle1] = "A";
            objet[cle2] = "B";
            console.log(Object.keys(objet), objet[cle1]);
          `,
          choices: ["[ '[object Object]' ] B", "[ 'cle1', 'cle2' ] A", "[ '[object Object]', '[object Object]' ] A", '[ { id: 1 }, { id: 2 } ] A'], answer: 0,
          explain: 'Les clés d’un objet sont des **chaînes** : chaque objet-clé est converti en `"[object Object]"`… la même clé pour les deux ! Le `"B"` écrase le `"A"`. Pour des clés objets, il faut une `Map`.',
          verify: { expect: "[ '[object Object]' ] B" },
        },
        {
          id: 'js-5-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const phare = Object.freeze({ nom: "Argent", lampes: ["A"] });
            phare.lampes.push("B");
            console.log(phare.lampes.length);
          `,
          choices: ['2', '1', '0', 'undefined'], answer: 0,
          explain: '`Object.freeze` est **superficiel** : on ne peut plus changer `phare.lampes` lui-même, mais le tableau qu’il désigne reste modifiable.',
          verify: { expect: '2' },
        },
        {
          id: 'js-5-b-h', type: 'choice',
          prompt: 'Quelle est la différence entre `null` et `undefined` ?',
          choices: ['`null` est une absence voulue, `undefined` une valeur jamais donnée', 'Aucune : ce sont deux noms de la même valeur', '`undefined` est un objet, et `null` un nombre', '`null === undefined` vaut `true`'], answer: 0,
          explain: 'Une variable non initialisée, une propriété absente ou un `return` oublié donnent `undefined`. `null`, lui, est toujours écrit **exprès**. Et `null === undefined` est faux (seul le vieux `==` les confond).',
          verify: {
            program: js`
              let jamaisDonnee;
              const videExpres = null;
              console.log(jamaisDonnee, videExpres, jamaisDonnee === videExpres);
            `,
            expect: 'undefined null false',
          },
        },
      ],
    },
  ],
};
