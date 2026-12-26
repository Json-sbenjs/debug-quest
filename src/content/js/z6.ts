// +3 600 M — Atelier des Prototypes : méthodes, this, bind/call, classes, héritage, prototypes.
import type { Zone } from '../types';
import { js, jsLines } from '../dsl';

export const Z6: Zone = {
  id: 6,
  name: 'Atelier des Prototypes',
  short: 'classes',
  tag: '+3 600 M',
  biome: 'workshop',
  intro: 'Sixième escale : l’**Atelier des Prototypes**, une forge suspendue à 3 600 mètres, pleine d’engrenages et d’automates. On y fabrique des objets en série avec des **classes**. Mais attention au mot-clé `this` : il change de sens selon la façon dont on appelle une fonction !',
  levels: [
    {
      id: '6-1',
      name: 'Méthodes et this',
      goal: 4,
      monsters: ['js_method', 'js_bind', 'js_method'],
      lesson: [
        {
          text: 'Une fonction rangée dans un objet est une **méthode**. On l’écrit en abrégé : `decrire() { … }`. À l’intérieur, `this` désigne l’objet sur lequel on l’appelle : celui qui est **avant le point**.',
          code: js`
            const avion = {
              modele: "Libellule",
              vitesse: 180,
              decrire() {
                return \`\${this.modele} à \${this.vitesse} km/h\`;
              },
            };
            console.log(avion.decrire());
          `,
          out: 'Libellule à 180 km/h',
        },
        {
          text: '`this` ne dépend pas de l’endroit où la fonction est écrite, mais de la **façon dont on l’appelle**. La même fonction, rangée dans deux objets, voit deux `this` différents.',
          code: js`
            function presenter() {
              return \`Je suis \${this.nom}\`;
            }
            const ada = { nom: "Ada", presenter };
            const lin = { nom: "Lin", presenter };
            console.log(ada.presenter(), "/", lin.presenter());
          `,
          out: 'Je suis Ada / Je suis Lin',
        },
        {
          text: 'Détachée de son objet (`const f = pilote.saluer;`), une méthode perd son `this` : en mode strict, il vaut `undefined`, et `this.nom` lève une `TypeError`. `bind` fabrique une copie de la fonction dont le `this` est fixé pour de bon.',
          code: js`
            const pilote = {
              nom: "Ada",
              saluer() {
                return \`Bonjour, je suis \${this.nom}\`;
              },
            };
            const salut = pilote.saluer.bind(pilote);
            console.log(salut());
          `,
          out: 'Bonjour, je suis Ada',
        },
        {
          text: 'Une fonction fléchée n’a **pas de `this` à elle** : elle utilise celui du code qui l’entoure. Parfait pour un callback **dans** une méthode… mais à éviter **comme** méthode.',
          code: js`
            const horloge = {
              tics: 0,
              demarrer() {
                [1, 2, 3].forEach(() => {
                  this.tics++;
                });
                return this.tics;
              },
            };
            console.log(horloge.demarrer());
          `,
          out: '3',
        },
      ],
      questions: [
        {
          id: 'js-6-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const compteur = {
              valeur: 10,
              ajouter(n) {
                this.valeur += n;
                return this.valeur;
              },
            };
            compteur.ajouter(5);
            console.log(compteur.ajouter(1));
          `,
          choices: ['16', '15', '11', 'NaN'], answer: 0,
          explain: 'Appelée sous la forme `compteur.ajouter(…)`, la méthode a `compteur` pour `this` : elle modifie sa propriété `valeur`, qui passe à 15, puis à 16.',
          verify: { expect: '16' },
        },
        {
          id: 'js-6-1-b', type: 'bug',
          prompt: 'Ce programme plante au lieu d’afficher `Bonjour, je suis Ada`. Quelle ligne est fautive ?',
          code: js`
            const pilote = {
              nom: "Ada",
              saluer() {
                return \`Bonjour, je suis \${this.nom}\`;
              },
            };
            const salut = pilote.saluer;
            console.log(salut());
          `,
          answer: 7,
          explain: '`salut` est la fonction **seule**, détachée de `pilote` : appelée sans rien devant le point, elle a `this === undefined`, et `this.nom` lève une `TypeError`. `bind(pilote)` lui attache son objet pour de bon.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'nom')", fix: 'const salut = pilote.saluer.bind(pilote);', expect: 'Bonjour, je suis Ada' },
        },
        {
          id: 'js-6-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            const ada = {
              nom: "Ada",
              presenter() {
                return \`Moi, c'est \${this.nom}\`;
              },
            };
            const lin = { nom: "Lin" };
            lin.presenter = ada.presenter;
            console.log(lin.presenter());
          `,
          choices: ["Moi, c'est Lin", "Moi, c'est Ada", "Moi, c'est undefined", "Moi, c'est "], answer: 0,
          explain: 'La méthode a été **empruntée** : appelée sous la forme `lin.presenter()`, elle a `lin` pour `this`. Peu importe qu’elle ait été écrite dans `ada`.',
          verify: { expect: "Moi, c'est Lin" },
        },
        {
          id: 'js-6-1-d', type: 'fill',
          prompt: 'Complète pour afficher `Fréquence 118.5`.',
          code: js`
            const radio = {
              frequence: 118.5,
              annoncer() {
                return \`Fréquence \${___.frequence}\`;
              },
            };
            console.log(radio.annoncer());
          `,
          choices: ['this', 'self', 'radio.this', 'annoncer'], answer: 0,
          explain: 'Dans une méthode, l’objet s’appelle `this`. `self` vient de Python, et `annoncer` n’est pas une variable : c’est une propriété de `radio`.',
          verify: { expect: 'Fréquence 118.5' },
        },
        {
          id: 'js-6-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const equipe = {
              nom: "Aigles",
              membres: ["Ada", "Lin"],
              lister() {
                return this.membres.map((m) => \`\${m} (\${this.nom})\`);
              },
            };
            console.log(equipe.lister().join(", "));
          `,
          answer: ['Ada (Aigles), Lin (Aigles)'],
          explain: 'La fonction fléchée passée à `map` n’a pas de `this` à elle : elle utilise celui de `lister`, c’est-à-dire `equipe`.',
          verify: { expect: 'Ada (Aigles), Lin (Aigles)' },
        },
        {
          id: 'js-6-1-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const avion = {
              modele: "Libellule",
              decrire: () => \`Avion : \${this.modele}\`,
            };
            console.log(avion.decrire());
          `,
          choices: ['Une `TypeError` : `this` ne désigne pas `avion`', 'Il affiche `Avion : Libellule`', 'Il affiche `Avion : undefined`', 'Une `SyntaxError`'], answer: 0,
          explain: 'Une fléchée prend le `this` du code qui l’entoure : ici, le niveau du module, où `this` vaut `undefined`. D’où la `TypeError`. Pour une méthode, on écrit `decrire() { … }`.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'modele')" },
        },
        {
          id: 'js-6-1-g', type: 'choice',
          prompt: 'Que fait `f.bind(objet)` ?',
          choices: ['Elle renvoie une nouvelle fonction dont le `this` sera toujours `objet`', 'Elle appelle `f` tout de suite, avec `objet` pour `this`', 'Elle ajoute `f` aux méthodes de `objet`', 'Elle copie `objet` dans `f`'], answer: 0,
          explain: '`bind` n’appelle rien : il **fabrique** une fonction, à appeler plus tard, dont le `this` est fixé. Pratique pour passer une méthode à quelqu’un d’autre sans qu’elle perde son objet.',
          verify: {
            program: js`
              const objet = { nom: "Ada" };
              function f() {
                return this.nom;
              }
              const g = f.bind(objet);
              console.log(typeof g, g());
            `,
            expect: 'function Ada',
          },
        },
      ],
    },
    {
      id: '6-2',
      name: 'Les classes',
      goal: 4,
      monsters: ['js_class', 'js_method', 'js_class'],
      lesson: [
        {
          text: 'Une **classe** est un plan pour fabriquer des objets en série. Le `constructor` initialise chaque nouvel objet, et `new` le fabrique. Les noms de classes s’écrivent en **PascalCase**.',
          code: js`
            class Avion {
              constructor(modele, vitesse) {
                this.modele = modele;
                this.vitesse = vitesse;
              }

              decrire() {
                return \`\${this.modele} (\${this.vitesse} km/h)\`;
              }
            }
            const a = new Avion("Libellule", 180);
            console.log(a.decrire());
          `,
          out: 'Libellule (180 km/h)',
        },
        {
          text: 'Chaque objet (on dit une **instance**) a ses propres données. `instanceof` vérifie de quelle classe il vient. Et une classe, en coulisses… est une fonction !',
          code: js`
            class Ballon {
              constructor(couleur) {
                this.couleur = couleur;
              }
            }
            const b1 = new Ballon("rouge");
            const b2 = new Ballon("bleu");
            console.log(b1.couleur, b2.couleur);
            console.log(b1 instanceof Ballon, typeof Ballon);
          `,
          out: 'rouge bleu\ntrue function',
        },
        {
          text: 'Un **getter** (`get`) se lit comme une propriété, mais il est calculé à chaque lecture. Un membre `static` appartient à la classe elle-même, pas aux instances.',
          code: js`
            class Jauge {
              static maximum = 200;

              constructor(niveau) {
                this.niveau = niveau;
              }

              get pourcentage() {
                return \`\${(this.niveau / Jauge.maximum) * 100} %\`;
              }
            }
            const j = new Jauge(50);
            console.log(j.pourcentage, Jauge.maximum, j.maximum);
          `,
          out: '25 % 200 undefined',
        },
        {
          text: 'Un champ dont le nom commence par `#` est **privé** : seul le code de la classe peut y toucher. Ailleurs, `c.#or` serait une erreur de syntaxe.',
          code: js`
            class Coffre {
              #or = 0;

              deposer(montant) {
                this.#or += montant;
              }

              get solde() {
                return this.#or;
              }
            }
            const c = new Coffre();
            c.deposer(50);
            console.log(c.solde, c.or);
          `,
          out: '50 undefined',
        },
      ],
      questions: [
        {
          id: 'js-6-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Compteur {
              constructor() {
                this.n = 0;
              }

              incrementer() {
                this.n++;
                return this;
              }
            }
            const c = new Compteur();
            c.incrementer().incrementer().incrementer();
            console.log(c.n);
          `,
          choices: ['3', '1', '0', 'undefined'], answer: 0,
          explain: '`incrementer` renvoie `this`, l’objet lui-même : on peut donc **enchaîner** les appels. Les trois appels agissent sur le même compteur.',
          verify: { expect: '3' },
        },
        {
          id: 'js-6-2-b', type: 'bug',
          prompt: 'Ce programme plante au lieu d’afficher `rouge`. Quelle ligne est fautive ?',
          code: js`
            class Ballon {
              constructor(couleur) {
                this.couleur = couleur;
              }
            }
            const ballon = Ballon("rouge");
            console.log(ballon.couleur);
          `,
          answer: 6,
          explain: 'Une classe ne s’appelle pas comme une fonction : il faut `new` pour fabriquer l’instance. Sans lui, JavaScript refuse net : « Class constructor Ballon cannot be invoked without \'new\' ».',
          verify: { raises: "TypeError: Class constructor Ballon cannot be invoked without 'new'", fix: 'const ballon = new Ballon("rouge");', expect: 'rouge' },
        },
        {
          id: 'js-6-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Pilote {
              constructor(nom) {
                this.nom = nom;
              }

              saluer() {
                return \`Salut, \${this.nom} !\`;
              }
            }
            const a = new Pilote("Ada");
            const b = new Pilote("Lin");
            console.log(a.saluer === b.saluer, a.nom === b.nom);
          `,
          choices: ['true false', 'false false', 'true true', 'false true'], answer: 0,
          explain: 'Les données (`nom`) sont propres à chaque instance. Les méthodes, elles, sont rangées **une seule fois**, dans le prototype de la classe : toutes les instances partagent la même fonction.',
          verify: { expect: 'true false' },
        },
        {
          id: 'js-6-2-d', type: 'fill',
          prompt: 'Complète pour afficher `Brume`.',
          code: js`
            class Ile {
              ___(nom) {
                this.nom = nom;
              }
            }
            console.log(new Ile("Brume").nom);
          `,
          choices: ['constructor', 'init', '__init__', 'Ile'], answer: 0,
          explain: 'C’est la méthode nommée `constructor` que `new` appelle automatiquement. `init` ou `__init__` (le nom Python) seraient des méthodes ordinaires, jamais appelées.',
          verify: { expect: 'Brume' },
        },
        {
          id: 'js-6-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            class Rectangle {
              constructor(largeur, hauteur) {
                this.largeur = largeur;
                this.hauteur = hauteur;
              }

              get aire() {
                return this.largeur * this.hauteur;
              }
            }
            const r = new Rectangle(4, 5);
            r.largeur = 10;
            console.log(r.aire);
          `,
          answer: ['50'],
          explain: 'Un getter est **recalculé** à chaque lecture : il voit la nouvelle largeur. 10 × 5 = 50. (Et pas de parenthèses : `r.aire` se lit comme une propriété.)',
          verify: { expect: '50' },
        },
        {
          id: 'js-6-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Coffre {
              #code = 1234;

              ouvrir(essai) {
                return essai === this.#code;
              }
            }
            const c = new Coffre();
            console.log(c.code, Object.keys(c).length);
          `,
          choices: ['undefined 0', '1234 1', 'undefined 1', '1234 0'], answer: 0,
          explain: '`#code` et `code` sont deux noms différents, et le champ privé est invisible de l’extérieur : il n’apparaît même pas dans `Object.keys`. Seules les méthodes de la classe, comme `ouvrir`, peuvent le lire.',
          verify: { expect: 'undefined 0' },
        },
        {
          id: 'js-6-2-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `jaune`.',
          lines: jsLines`
            class Lanterne {
              constructor(couleur) {
                this.couleur = couleur;
              }
            }
            const lanterne = new Lanterne("jaune");
            console.log(lanterne.couleur);
          `,
          explain: 'Le constructeur est **dans** la classe, et il range la couleur dans `this`. On fabrique ensuite l’instance avec `new`, puis on lit sa propriété.',
          verify: { expect: 'jaune' },
        },
      ],
    },
    {
      id: '6-3',
      name: 'L’héritage',
      goal: 4,
      monsters: ['js_super', 'js_class', 'js_super'],
      lesson: [
        {
          text: 'Avec `extends`, une classe **hérite** d’une autre : elle reçoit toutes ses méthodes, et peut en **redéfinir** certaines.',
          code: js`
            class Engin {
              constructor(nom) {
                this.nom = nom;
              }

              decrire() {
                return \`\${this.nom} vole\`;
              }
            }

            class Planeur extends Engin {
              decrire() {
                return \`\${this.nom} plane sans moteur\`;
              }
            }
            console.log(new Engin("Ballon").decrire());
            console.log(new Planeur("Albatros").decrire());
          `,
          out: 'Ballon vole\nAlbatros plane sans moteur',
        },
        {
          text: 'Le constructeur d’une classe fille doit appeler `super(…)`, le constructeur parent, **avant** de toucher à `this`. Et `super.methode()` appelle la version du parent.',
          code: js`
            class Engin {
              constructor(nom) {
                this.nom = nom;
              }
              decrire() {
                return \`\${this.nom} vole\`;
              }
            }
            class Dirigeable extends Engin {
              constructor(nom, volume) {
                super(nom);
                this.volume = volume;
              }
              decrire() {
                return \`\${super.decrire()} (\${this.volume} m3)\`;
              }
            }
            console.log(new Dirigeable("Zéphyr", 900).decrire());
          `,
          out: 'Zéphyr vole (900 m3)',
        },
        {
          text: 'Une instance de la classe fille est aussi une instance de la classe mère. En coulisses, chaque objet a un **prototype** : l’objet où JavaScript va chercher ce qu’il ne trouve pas sur lui-même.',
          code: js`
            class Engin {}
            class Planeur extends Engin {}
            const p = new Planeur();
            console.log(p instanceof Planeur, p instanceof Engin);
            console.log(Object.getPrototypeOf(p) === Planeur.prototype);
          `,
          out: 'true true\ntrue',
        },
        {
          text: 'Les méthodes vivent sur le prototype, partagé. Une propriété posée **directement** sur une instance masque celle du prototype, pour cette instance seulement.',
          code: js`
            class Avion {
              voler() {
                return "Je vole";
              }
            }
            const a = new Avion();
            a.voler = () => "Je fais du rase-mottes";
            const b = new Avion();
            console.log(a.voler(), "/", b.voler());
            console.log(Object.hasOwn(a, "voler"), Object.hasOwn(b, "voler"));
          `,
          out: 'Je fais du rase-mottes / Je vole\ntrue false',
        },
      ],
      questions: [
        {
          id: 'js-6-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Oiseau {
              cri() {
                return "cui";
              }

              chanter() {
                return this.cri() + " " + this.cri();
              }
            }

            class Corbeau extends Oiseau {
              cri() {
                return "croa";
              }
            }
            console.log(new Corbeau().chanter());
          `,
          choices: ['croa croa', 'cui cui', 'cui croa', 'croa cui'], answer: 0,
          explain: '`chanter` est héritée d’`Oiseau`, mais `this` est un **corbeau** : `this.cri()` appelle donc la version redéfinie dans `Corbeau`.',
          verify: { expect: 'croa croa' },
        },
        {
          id: 'js-6-3-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `Comète 3`, mais il plante. Quelle ligne est fautive ?',
          code: js`
            class Engin {
              constructor(nom) {
                this.nom = nom;
              }
            }

            class Fusee extends Engin {
              constructor(nom, etages) {
                Engin(nom);
                this.etages = etages;
              }
            }
            const f = new Fusee("Comète", 3);
            console.log(f.nom, f.etages);
          `,
          answer: 9,
          explain: 'Pour appeler le constructeur parent, on écrit `super(nom)`. Appeler `Engin(nom)` comme une fonction ordinaire lève une `TypeError` : une classe exige `new`. (La règle `constructor-super` d’ESLint signale ce `super()` manquant.)',
          verify: { raises: "TypeError: Class constructor Engin cannot be invoked without 'new'", fix: '    super(nom);', expect: 'Comète 3' },
        },
        {
          id: 'js-6-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Lampe {
              allumer() {
                return "lumière";
              }
            }

            class Phare extends Lampe {
              allumer() {
                return super.allumer().toUpperCase() + " !";
              }
            }
            console.log(new Phare().allumer());
          `,
          choices: ['LUMIÈRE !', 'lumière !', 'lumière', 'LUMIÈRE'], answer: 0,
          explain: '`super.allumer()` appelle la version de `Lampe`, qui renvoie `"lumière"`. La version de `Phare` la met en majuscules et ajoute `" !"`.',
          verify: { expect: 'LUMIÈRE !' },
        },
        {
          id: 'js-6-3-d', type: 'fill',
          prompt: 'Complète pour afficher `En l\'air !`.',
          code: js`
            class Engin {
              voler() {
                return "En l'air !";
              }
            }

            class Planeur ___ Engin {}
            console.log(new Planeur().voler());
          `,
          choices: ['extends', 'inherits', ':', 'implements'], answer: 0,
          explain: 'L’héritage s’écrit `extends`. Le `:` vient du C++, et `implements` est un mot réservé de JavaScript… qui ne sert à rien (il vient de TypeScript et Java).',
          verify: { expect: "En l'air !" },
        },
        {
          id: 'js-6-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            class A {}
            class B extends A {}
            class C extends B {}
            const objet = new B();
            const classes = [A, B, C];
            console.log(classes.filter((Classe) => objet instanceof Classe).length);
          `,
          answer: ['2'],
          explain: 'Un `B` est un `B`, et aussi un `A`, puisque `B` hérite de `A`. Mais ce n’est pas un `C` : l’héritage ne descend pas.',
          verify: { expect: '2' },
        },
        {
          id: 'js-6-3-f', type: 'choice',
          prompt: 'Que se passe-t-il à l’appel de `new Fusee("Comète")` ?',
          code: js`
            class Engin {}

            class Fusee extends Engin {
              constructor(nom) {
                this.nom = nom;
                super();
              }
            }
            console.log(new Fusee("Comète").nom);
          `,
          choices: ['Une `ReferenceError` : `super()` doit venir avant `this`', 'Il affiche `Comète`', 'Il affiche `undefined`', 'Une `SyntaxError`'], answer: 0,
          explain: 'Dans une classe fille, `this` n’existe pas encore avant l’appel à `super()` : c’est le constructeur parent qui crée l’objet. Ce code est **hors règles ESLint** (`no-this-before-super`).',
          verify: { raises: "ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor" },
        },
        {
          id: 'js-6-3-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Robot {
              parler() {
                return "bip";
              }
            }
            const r1 = new Robot();
            const r2 = new Robot();
            Robot.prototype.parler = () => "bop";
            r1.parler = () => "biiip";
            console.log(r1.parler(), r2.parler());
          `,
          choices: ['biiip bop', 'biiip bip', 'bop bop', 'bip bip'], answer: 0,
          explain: 'Modifier le **prototype** change la méthode pour toutes les instances, même déjà créées : `r2` dit `bop`. Mais `r1` a sa propre propriété `parler`, qui masque celle du prototype.',
          verify: { expect: 'biiip bop' },
        },
      ],
    },
    {
      id: '6-4',
      name: 'This perdu, this retrouvé',
      goal: 4,
      monsters: ['js_bind', 'js_super', 'js_bind'],
      lesson: [
        {
          text: 'Passer une méthode **toute seule** comme callback la détache de son objet : `forEach(c.ajouter)` l’appellerait sans `this`. On l’enveloppe donc dans une fléchée, qui l’appelle sous la forme `c.ajouter(…)`.',
          code: js`
            class Compteur {
              constructor() {
                this.total = 0;
              }

              ajouter(n) {
                this.total += n;
              }
            }
            const c = new Compteur();
            [1, 2, 3].forEach((n) => c.ajouter(n));
            console.log(c.total);
          `,
          out: '6',
        },
        {
          text: '`call` et `apply` appellent une fonction **tout de suite**, avec le `this` de ton choix. La seule différence : `apply` reçoit les arguments dans un tableau.',
          code: js`
            function presenter(salut) {
              return \`\${salut}, je suis \${this.nom}\`;
            }
            const ada = { nom: "Ada" };
            console.log(presenter.call(ada, "Bonjour"));
            console.log(presenter.apply(ada, ["Salut"]));
          `,
          out: 'Bonjour, je suis Ada\nSalut, je suis Ada',
        },
        {
          text: 'Une fléchée rangée dans un **champ** de classe garde le `this` de l’instance, même détachée. Pratique pour les fonctions qu’on passe ailleurs, comme les réactions aux clics.',
          code: js`
            class Bouton {
              clics = 0;

              cliquer = () => {
                this.clics++;
              };
            }
            const b = new Bouton();
            const action = b.cliquer;
            action();
            action();
            console.log(b.clics);
          `,
          out: '2',
        },
        {
          text: 'Dans une méthode, une fonction `function` imbriquée a son **propre** `this`… qui vaut `undefined`. Une fléchée imbriquée, elle, garde celui de la méthode.',
          code: js`
            const horloge = {
              heure: 12,
              sonner() {
                const annoncer = () => \`Il est \${this.heure} h\`;
                return annoncer();
              },
            };
            console.log(horloge.sonner());
          `,
          out: 'Il est 12 h',
        },
      ],
      questions: [
        {
          id: 'js-6-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            function decrire() {
              return \`\${this.nom} : \${this.altitude} m\`;
            }
            const ile = { nom: "Brume", altitude: 3600 };
            console.log(decrire.call(ile));
          `,
          choices: ['Brume : 3600 m', 'undefined : undefined m', ' : m', 'decrire : 3600 m'], answer: 0,
          explain: '`call` appelle `decrire` avec `ile` pour `this`, sans même qu’elle soit rangée dans l’objet.',
          verify: { expect: 'Brume : 3600 m' },
        },
        {
          id: 'js-6-4-b', type: 'bug',
          prompt: 'Ce programme devrait afficher `2`, mais il plante. Quelle ligne est fautive ?',
          code: js`
            class Panier {
              constructor() {
                this.articles = [];
              }

              ajouter(article) {
                this.articles.push(article);
              }
            }
            const panier = new Panier();
            ["thé", "café"].forEach(panier.ajouter);
            console.log(panier.articles.length);
          `,
          answer: 11,
          explain: '`forEach(panier.ajouter)` reçoit la méthode **détachée** : `forEach` l’appelle sans objet devant, et `this` vaut `undefined`. On l’enveloppe dans une fléchée : `(article) => panier.ajouter(article)`.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'articles')", fix: '["thé", "café"].forEach((article) => panier.ajouter(article));', expect: '2' },
        },
        {
          id: 'js-6-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Lampe {
              allumee = false;

              basculer = () => {
                this.allumee = !this.allumee;
              };
            }
            const lampe = new Lampe();
            const interrupteur = lampe.basculer;
            interrupteur();
            interrupteur();
            interrupteur();
            console.log(lampe.allumee);
          `,
          choices: ['true', 'false', 'undefined', 'null'], answer: 0,
          explain: 'La fléchée du champ `basculer` garde le `this` de la lampe, même détachée : les trois appels marchent. Faux, vrai, faux, vrai : la lampe finit **allumée**.',
          verify: { expect: 'true' },
        },
        {
          id: 'js-6-4-d', type: 'fill',
          prompt: 'Complète pour afficher `R2 : bip !`.',
          code: js`
            const robot = {
              nom: "R2",
              bip() {
                return \`\${this.nom} : bip !\`;
              },
            };
            const bipper = robot.bip.___(robot);
            console.log(bipper());
          `,
          choices: ['bind', 'call', 'apply', 'this'], answer: 0,
          explain: '`bind` renvoie une **fonction** au `this` fixé, qu’on appelle ensuite. `call` et `apply` appelleraient `bip` tout de suite : `bipper` serait alors un texte, et `bipper()` une `TypeError`.',
          verify: { expect: 'R2 : bip !' },
        },
        {
          id: 'js-6-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            const pilote = {
              nom: "Lin",
              equipiers: ["Ada", "Tom"],
              presenter() {
                return this.equipiers.map((e) => \`\${e}>\${this.nom}\`).join(" ");
              },
            };
            console.log(pilote.presenter());
          `,
          answer: ['Ada>Lin Tom>Lin'],
          explain: 'La fléchée de `map` garde le `this` de `presenter`, c’est-à-dire `pilote`. Chaque équipier est suivi de `>` et du nom du pilote.',
          verify: { expect: 'Ada>Lin Tom>Lin' },
        },
        {
          id: 'js-6-4-f', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            const horloge = {
              heure: 9,
              sonner() {
                function annoncer() {
                  return this.heure;
                }
                return annoncer();
              },
            };
            console.log(horloge.sonner());
          `,
          choices: ['Une `TypeError` : dans `annoncer`, `this` vaut `undefined`', 'Il affiche `9`', 'Il affiche `undefined`', 'Une `ReferenceError`'], answer: 0,
          explain: '`annoncer()` est appelée sans rien devant : son `this` à elle vaut `undefined` (mode strict). Une fléchée, `const annoncer = () => this.heure;`, aurait gardé celui de `sonner`.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'heure')" },
        },
        {
          id: 'js-6-4-g', type: 'choice',
          prompt: 'Quelle est la différence entre `call` et `bind` ?',
          choices: ['`call` appelle la fonction tout de suite ; `bind` renvoie une fonction à appeler plus tard', 'Aucune : ce sont deux noms de la même méthode', '`bind` appelle la fonction tout de suite ; `call` renvoie une fonction', '`call` ne marche qu’avec les classes'], answer: 0,
          explain: 'Les deux fixent `this`. Mais `f.call(o)` exécute `f` immédiatement, tandis que `f.bind(o)` fabrique une nouvelle fonction, qu’on pourra appeler (ou passer à quelqu’un) plus tard.',
          verify: {
            program: js`
              function f() {
                return this.x;
              }
              const o = { x: 7 };
              console.log(f.call(o), typeof f.bind(o), f.bind(o)());
            `,
            expect: '7 function 7',
          },
        },
      ],
    },
    {
      id: '6-B',
      name: 'L’Automate Égaré',
      goal: 6,
      monsters: ['js_automaton'],
      boss: {
        taunt: [
          'Tic… tic… ERREUR. Je suis **L’AUTOMATE ÉGARÉ**. On m’a démonté pièce par pièce…',
          'Depuis, mes méthodes ne savent plus à qui elles appartiennent. **this** ? `undefined`. Et je vais te faire perdre le tien !',
        ],
        defeat: ['Mes engrenages… se réalignent… `this`… c’est… moi…', 'Merci, voyageur… Mais prends garde : plus haut gronde la Tempête des Callbacks… et ses promesses jamais tenues…'],
      },
      lesson: [
        {
          text: 'L’Automate mélange tout. Révisons : `this` est l’objet **avant le point** au moment de l’appel. Une méthode détachée le perd, `bind` le fixe, et une fléchée prend celui du code qui l’entoure.',
          code: js`
            class Automate {
              constructor(nom) {
                this.nom = nom;
              }

              penser() {
                return \`\${this.nom} pense\`;
              }
            }
            const a = new Automate("Rouage");
            const reparee = a.penser.bind(a);
            console.log(reparee());
          `,
          out: 'Rouage pense',
        },
        {
          text: 'Une classe peut définir `toString` : JavaScript l’appelle tout seul quand il faut transformer l’objet en texte, par exemple dans un gabarit.',
          code: js`
            class Engrenage {
              constructor(dents) {
                this.dents = dents;
              }

              toString() {
                return \`Engrenage à \${this.dents} dents\`;
              }
            }
            const e = new Engrenage(12);
            console.log(\`\${e}\`);
          `,
          out: 'Engrenage à 12 dents',
        },
        {
          text: 'Une méthode `static` s’appelle sur la classe, pas sur une instance : idéal pour des **fabriques** ou des compteurs communs à tous les objets.',
          code: js`
            class Robot {
              static nombre = 0;

              constructor(nom) {
                this.nom = nom;
                Robot.nombre++;
              }

              static fabriquer(...noms) {
                return noms.map((nom) => new Robot(nom));
              }
            }
            const robots = Robot.fabriquer("R1", "R2", "R3");
            console.log(robots.length, Robot.nombre, robots[0].nombre);
          `,
          out: '3 3 undefined',
        },
      ],
      questions: [
        {
          id: 'js-6-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Piece {
              decrire() {
                return "pièce";
              }
            }

            class Rouage extends Piece {
              decrire() {
                return \`rouage > \${super.decrire()}\`;
              }
            }

            class Ressort extends Rouage {
              decrire() {
                return \`ressort > \${super.decrire()}\`;
              }
            }
            console.log(new Ressort().decrire());
          `,
          choices: ['ressort > rouage > pièce', 'ressort > pièce', 'pièce > rouage > ressort', 'ressort'], answer: 0,
          explain: 'Chaque `super.decrire()` remonte d’**un** cran : `Ressort` appelle la version de `Rouage`, qui appelle celle de `Piece`.',
          verify: { expect: 'ressort > rouage > pièce' },
        },
        {
          id: 'js-6-b-b', type: 'choice',
          prompt: 'Que se passe-t-il ?',
          code: js`
            class Automate {
              constructor() {
                this.energie = 100;
              }

              recharger() {
                this.energie += 10;
                return this.energie;
              }
            }
            const { recharger } = new Automate();
            console.log(recharger());
          `,
          choices: ['Une `TypeError`', 'Il affiche `110`', 'Il affiche `NaN`', 'Il affiche `10`'], answer: 0,
          explain: 'La déstructuration **détache** la méthode de son objet, comme `const recharger = automate.recharger;`. Appelée seule, elle a `this === undefined`, et `this.energie` lève une `TypeError`.',
          verify: { raises: "TypeError: Cannot read properties of undefined (reading 'energie')" },
        },
        {
          id: 'js-6-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `3048` mètres, mais il plante. Quelle ligne est fautive ?',
          code: js`
            class Convertisseur {
              static enMetres(pieds) {
                return Math.round(pieds * 0.3048);
              }
            }
            const conv = new Convertisseur();
            console.log(conv.enMetres(10000));
          `,
          answer: 7,
          explain: 'Une méthode `static` appartient à la **classe**, pas aux instances : `conv.enMetres` vaut `undefined`, d’où « conv.enMetres is not a function ». On écrit `Convertisseur.enMetres(…)`.',
          verify: { raises: 'TypeError: conv.enMetres is not a function', fix: 'console.log(Convertisseur.enMetres(10000));', expect: '3048' },
        },
        {
          id: 'js-6-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: js`
            class Jauge {
              #niveau = 0;

              set niveau(valeur) {
                this.#niveau = Math.min(100, Math.max(0, valeur));
              }

              get niveau() {
                return this.#niveau;
              }
            }
            const j = new Jauge();
            j.niveau = 150;
            const a = j.niveau;
            j.niveau = -20;
            console.log(a + j.niveau);
          `,
          answer: ['100'],
          explain: 'Le **setter** est appelé à chaque affectation : il bloque la valeur entre 0 et 100. 150 devient 100, puis -20 devient 0. Et 100 + 0 = 100.',
          verify: { expect: '100' },
        },
        {
          id: 'js-6-b-e', type: 'fill',
          prompt: 'Complète pour que la méthode garde son `this` même détachée, et afficher `1`.',
          code: js`
            class Minuteur {
              secondes = 0;

              tic ___ {
                this.secondes++;
              };
            }
            const m = new Minuteur();
            const f = m.tic;
            f();
            console.log(m.secondes);
          `,
          choices: ['= () =>', '()', '= function ()', ': () =>'], answer: 0,
          explain: 'Un **champ** contenant une fléchée garde le `this` de l’instance. Une méthode `tic() { … }` ou une `function` perdraient leur `this` une fois détachées : `TypeError`.',
          verify: { expect: '1' },
        },
        {
          id: 'js-6-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Machine {}
            class Horloge extends Machine {}
            const h = new Horloge();
            console.log(h instanceof Machine, h.constructor.name);
          `,
          choices: ['true Horloge', 'true Machine', 'false Horloge', 'false Machine'], answer: 0,
          explain: 'Une horloge **est** une machine (`instanceof` remonte la chaîne des prototypes). Mais elle a bien été construite par la classe `Horloge`.',
          verify: { expect: 'true Horloge' },
        },
        {
          id: 'js-6-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: js`
            class Rouage {
              static total = 0;

              constructor() {
                Rouage.total++;
                this.numero = Rouage.total;
              }
            }
            const a = new Rouage();
            const b = new Rouage();
            const c = new Rouage();
            console.log(a.numero, c.numero, Rouage.total);
          `,
          choices: ['1 3 3', '1 1 3', '3 3 3', '0 2 3'], answer: 0,
          explain: '`Rouage.total` est **un seul** compteur, partagé par la classe. Chaque instance, elle, copie sa valeur du moment dans son propre `numero`.',
          verify: { expect: '1 3 3' },
        },
        {
          id: 'js-6-b-h', type: 'choice',
          prompt: 'Dans une méthode appelée sous la forme `objet.methode()`, que vaut `this` ?',
          choices: ['`objet`', 'La classe de `objet`', 'La fonction `methode`', '`globalThis`'], answer: 0,
          explain: 'C’est la règle d’or : `this` est l’objet **avant le point**, au moment de l’appel. Tout le reste (détacher, `bind`, `call`, fléchées) découle de cette règle.',
          verify: {
            program: js`
              const objet = {
                methode() {
                  return this === objet;
                },
              };
              console.log(objet.methode());
            `,
            expect: 'true',
          },
        },
      ],
    },
  ],
};
