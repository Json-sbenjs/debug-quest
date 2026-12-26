// Zone 1 — Prairie des Bases : affichage, types, opérateurs, conditions, boucles.
import type { Zone } from '../types';
import { c, lines } from '../dsl';

export const Z1: Zone = {
  id: 1,
  name: 'Prairie des Bases',
  short: 'Bases',
  biome: 'plains',
  intro: '**Prairie des Bases** : de l’herbe, des fleurs, un lion au bout. Les bugs y sont jeunes. Une faute de frappe, un point-virgule avalé, une boucle qui compte onze pour dix. Rien qui morde jusqu’à l’os, coin.',
  levels: [
    {
      id: '1-1',
      name: 'Premiers pas',
      goal: 4,
      monsters: ['typo', 'semicolon', 'typo'],
      lesson: [
        {
          text: 'Première leçon ! En C++, on affiche avec `std::cout` et l’opérateur `<<`, qui « pousse » les valeurs vers la sortie, les unes après les autres.',
          code: c`
            #include <iostream>

            int main() {
                std::cout << "Coin coin !" << '\n';
                std::cout << 6 * 7 << std::endl;
                return 0;
            }
          `,
        },
        {
          text: 'Une variable a un **type** fixé à la compilation : `int` (entier), `double` (réel), `char` (un caractère), `bool` (vrai/faux), `std::string` (texte).',
          code: c`
            int vies = 3;
            double vitesse = 2.5;
            char touche = 'A';
            bool gagne = false;
            std::string nom = "Coin";
          `,
        },
        {
          text: 'On initialise avec `=`, avec des parenthèses ou avec des accolades `{}`. Les accolades sont plus strictes : elles **refusent** les conversions qui perdent de l’information.',
          code: c`
            int a = 7;
            int b(7);
            int c{7};
            int d{7.5};   // erreur : conversion qui rétrécit !
          `,
        },
        {
          text: '`\'\\n\'` et `std::endl` passent tous les deux à la ligne, mais `std::endl` vide aussi le tampon de sortie (plus lent). Et `<<` n’ajoute **jamais** d’espace tout seul. À toi de jouer !',
        },
      ],
      questions: [
        {
          id: 'cpp-1-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 4;
            int y = x + 3;
            std::cout << x << y;
          `,
          choices: ['47', '4 7', '7', '11'], answer: 0,
          explain: '`<<` enchaîne les valeurs **sans** ajouter d’espace : `4` puis `7` donnent **47**. Pour séparer, il faut écrire `<< \' \' <<`.',
          verify: { expect: '47' },
        },
        {
          id: 'cpp-1-1-b', type: 'choice',
          prompt: 'Quel type choisir pour stocker la valeur 3.14 ?',
          choices: ['`double`', '`int`', '`char`', '`bool`'], answer: 0,
          explain: '`double` stocke des nombres à virgule. Dans un `int`, 3.14 serait tronqué en 3 ; un `char` est un petit entier ; un `bool` ne vaut que vrai ou faux.',
          verify: { program: 'double pi = 3.14; int n = pi; std::cout << pi << " " << n;', expect: '3.14 3' },
        },
        {
          id: 'cpp-1-1-c', type: 'fill',
          prompt: 'Complète pour afficher « Coin ! » à l’écran.',
          code: c`
            std::___ << "Coin !";
          `,
          choices: ['cout', 'cin', 'print', 'endl'], answer: 0,
          explain: '`std::cout` est le flux de **sortie** (console out). `std::cin` sert à lire au clavier, et `std::endl` est un manipulateur qui passe à la ligne.',
          verify: { expect: 'Coin !' },
        },
        {
          id: 'cpp-1-1-d', type: 'bug',
          prompt: 'Ce programme refuse de compiler. Quelle ligne est fautive ?',
          code: c`
            int main() {
                int score = 10;
                std::cout << score << '\n'
                return 0;
            }
          `,
          answer: 3,
          explain: 'Il manque le **point-virgule** à la fin de la ligne 3. Le compilateur se plaint souvent… à la ligne suivante (`return`), d’où la confusion !',
          verify: { compileError: true, fix: String.raw`    std::cout << score << '\n';`, expect: '10' },
        },
        {
          id: 'cpp-1-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char c = 'A';
            c = c + 2;
            std::cout << c;
          `,
          choices: ['C', 'A2', '67', 'B'], answer: 0,
          explain: 'Un `char` est un petit entier : `\'A\'` vaut 65, donc `c + 2` vaut 67. Rangé dans un `char` et affiché, 67 donne la lettre **C**.',
          verify: { expect: 'C' },
        },
        {
          id: 'cpp-1-1-f', type: 'choice',
          prompt: 'Laquelle de ces lignes ne compile **pas** ?',
          choices: ['`int c{7.9};`', '`int a = 7.9;`', '`int b(7.9);`', '`double d{7};`'], answer: 0,
          explain: 'Avec les accolades, une conversion qui **rétrécit** (double → int) est interdite. `int a = 7.9;` et `int b(7.9);` compilent, mais tronquent en 7 sans prévenir (ou avec un simple avertissement).',
          verify: { program: 'int c{7.9}; std::cout << c;', compileError: true },
        },
        {
          id: 'cpp-1-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::cout << "A" << 1 + 1 << "B";
          `,
          answer: ['A2B'],
          explain: '`1 + 1` est calculé avant d’être envoyé dans le flux : on obtient **A**, puis **2**, puis **B**, collés.',
          verify: { expect: 'A2B' },
        },
      ],
    },
    {
      id: '1-2',
      name: 'Opérateurs',
      goal: 4,
      monsters: ['semicolon', 'typo', 'offbyone'],
      lesson: [
        {
          text: 'Opérateurs arithmétiques : `+ - * /` et `%` (le reste). Entre deux entiers, `/` fait une division **entière** : la partie décimale est jetée !',
          code: c`
            std::cout << 7 / 2 << '\n';    // 3
            std::cout << 7 % 2 << '\n';    // 1
            std::cout << 7.0 / 2 << '\n';  // 3.5
          `,
        },
        {
          text: '`++x` incrémente **puis** renvoie la nouvelle valeur. `x++` renvoie l’**ancienne** valeur, puis incrémente.',
          code: c`
            int x = 5;
            int a = x++;   // a = 5, puis x = 6
            int b = ++x;   // x = 7, puis b = 7
          `,
        },
        {
          text: 'Priorité : `*`, `/` et `%` passent avant `+` et `-`. Dans le doute, mets des parenthèses ! Les opérateurs composés comme `+=` modifient la variable sur place.',
          code: c`
            int s = 2 + 3 * 4;    // 14
            int t = (2 + 3) * 4;  // 20
            s += 1;               // 15
          `,
        },
        {
          text: 'Si on mélange `int` et `double`, l’entier est converti en `double`… mais seulement au moment du calcul concerné : `5 / 2 * 2.0` vaut 4, car `5 / 2` est déjà une division entière !',
        },
      ],
      questions: [
        {
          id: 'cpp-1-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::cout << 17 / 5 << ' ' << 17 % 5;
          `,
          choices: ['3 2', '3.4 2', '3 3', '2 3'], answer: 0,
          explain: '17 / 5 entre entiers donne **3** (le reste est jeté) et 17 % 5 donne le reste : **2**, car 17 = 3 × 5 + 2.',
          verify: { expect: '3 2' },
        },
        {
          id: 'cpp-1-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 5;
            int y = x++ + 10;
            std::cout << x << ' ' << y;
          `,
          choices: ['6 15', '6 16', '5 15', '5 16'], answer: 0,
          explain: '`x++` vaut l’**ancienne** valeur (5) dans l’expression, puis x passe à 6. Donc y = 5 + 10 = 15.',
          verify: { expect: '6 15' },
        },
        {
          id: 'cpp-1-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::cout << 2 + 3 * 4 - 1;
          `,
          choices: ['13', '19', '11', '24'], answer: 0,
          explain: '`3 * 4` est calculé en premier (12), puis 2 + 12 − 1 = **13**.',
          verify: { expect: '13' },
        },
        {
          id: 'cpp-1-2-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            double r = 5 / 2 * 2.0;
            std::cout << r;
          `,
          choices: ['4', '5', '4.0', '5.0'], answer: 0,
          explain: '`5 / 2` est une division **entière** (2), faite avant la multiplication. Ensuite 2 × 2.0 = 4.0, que `cout` affiche simplement **4**.',
          verify: { expect: '4' },
        },
        {
          id: 'cpp-1-2-e', type: 'fill',
          prompt: 'Complète pour que `pair` vaille vrai quand `n` est pair.',
          code: c`
            int n = 42;
            bool pair = (n ___ 2 == 0);
            std::cout << pair;
          `,
          choices: ['%', '/', '&&', '*'], answer: 0,
          explain: '`n % 2` est le reste de la division par 2 : il vaut 0 pour un nombre pair. Remarque : `cout` affiche un `bool` vrai sous la forme **1**.',
          verify: { expect: '1' },
        },
        {
          id: 'cpp-1-2-f', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int a = 10;
            a += 5;
            a *= 2;
            a -= 4;
            std::cout << a;
          `,
          answer: ['26'],
          explain: 'On suit pas à pas : 10 + 5 = 15, puis 15 × 2 = 30, puis 30 − 4 = **26**.',
          verify: { expect: '26' },
        },
        {
          id: 'cpp-1-2-g', type: 'bug',
          prompt: 'Ce code devait afficher la moyenne 2.5… mais il affiche 2. Quelle ligne est fautive ?',
          code: c`
            int total = 5;
            int nb = 2;
            double moyenne = total / nb;
            std::cout << moyenne;
          `,
          answer: 3,
          explain: '`total / nb` divise deux `int` : le résultat vaut 2 **avant** d’être rangé dans le `double`. Il faut convertir un opérande avant la division, par exemple avec `static_cast<double>`.',
          verify: { fix: 'double moyenne = static_cast<double>(total) / nb;', expect: '2.5' },
        },
      ],
    },
    {
      id: '1-3',
      name: 'Conditions',
      goal: 4,
      monsters: ['offbyone', 'semicolon', 'infloop'],
      lesson: [
        {
          text: '`if` exécute un bloc si la condition est vraie, `else` sinon. Comparaisons : `==` `!=` `<` `>` `<=` `>=`. Attention : `=` **affecte**, `==` **compare** !',
          code: c`
            int pv = 0;
            if (pv == 0) {
                std::cout << "Game over\n";
            } else {
                std::cout << "On continue\n";
            }
          `,
        },
        {
          text: 'Opérateurs logiques : `&&` (ET), `||` (OU), `!` (NON). Ils sont **paresseux** : si le résultat est connu après la partie gauche, la partie droite n’est pas évaluée.',
          code: c`
            int* p = nullptr;
            if (p != nullptr && *p > 0) {   // *p jamais lu si p est nul
                std::cout << "positif\n";
            }
          `,
        },
        {
          text: 'L’opérateur ternaire `cond ? a : b` est un `if` compact qui **produit une valeur**.',
          code: c`
            int age = 20;
            std::string statut = (age >= 18) ? "majeur" : "mineur";
          `,
        },
        {
          text: 'Le `switch` saute au bon `case`… puis continue jusqu’au prochain `break` ! Oublier un `break` provoque une **chute** (fallthrough) dans le case suivant.',
          code: c`
            switch (choix) {
                case 1: std::cout << "Un";   break;
                case 2: std::cout << "Deux"; break;
                default: std::cout << "Autre";
            }
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-1-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 7;
            if (x > 5)
                std::cout << "A";
            else
                std::cout << "B";
            std::cout << "C";
          `,
          choices: ['AC', 'A', 'BC', 'ABC'], answer: 0,
          explain: 'x > 5 est vrai : on affiche **A**. La dernière ligne est en dehors du if/else (sans accolades, seule l’instruction suivante est concernée) : **C** s’affiche toujours.',
          verify: { expect: 'AC' },
        },
        {
          id: 'cpp-1-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int n = 2;
            switch (n) {
                case 1: std::cout << "un ";
                case 2: std::cout << "deux ";
                case 3: std::cout << "trois ";
                    break;
                default: std::cout << "autre";
            }
          `,
          choices: ['deux trois', 'deux', 'deux trois autre', 'un deux trois'], answer: 0,
          explain: 'On entre au `case 2`, puis, faute de `break`, on **tombe** dans le `case 3`. Le `break` stoppe tout avant `default`.',
          verify: { expect: 'deux trois' },
        },
        {
          id: 'cpp-1-3-c', type: 'bug',
          prompt: 'Ce code affiche toujours « Gagne », même quand score vaut 0. Trouve la ligne fautive.',
          code: c`
            int score = 0;
            if (score = 100) {
                std::cout << "Gagne";
            } else {
                std::cout << "Perdu";
            }
          `,
          answer: 2,
          explain: '`score = 100` est une **affectation** : elle range 100 dans score et vaut 100, donc « vrai ». Pour comparer, il faut `==`. Compile avec `-Wall` : g++ te prévient !',
          verify: { fix: 'if (score == 100) {', expect: 'Perdu' },
        },
        {
          id: 'cpp-1-3-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 0;
            bool ok = (a != 0) && (10 / a > 1);
            std::cout << ok;
          `,
          choices: ['0', '1', 'Crash : division par zéro', 'Ne compile pas'], answer: 0,
          explain: '`(a != 0)` est faux, donc `&&` s’arrête là : la division par zéro n’est **jamais évaluée**. `ok` vaut false, affiché **0**.',
          verify: { expect: '0' },
        },
        {
          id: 'cpp-1-3-e', type: 'fill',
          prompt: 'Complète pour afficher « vivant ».',
          code: c`
            int pv = 3;
            std::cout << (pv > 0 ___ "vivant" : "KO");
          `,
          choices: ['?', ':', '&&', '||'], answer: 0,
          explain: 'L’opérateur ternaire s’écrit `condition ? siVrai : siFaux`. Ici pv > 0 est vrai, donc l’expression vaut « vivant ».',
          verify: { expect: 'vivant' },
        },
        {
          id: 'cpp-1-3-f', type: 'choice',
          prompt: 'Que vaut `!(3 > 2) || (1 == 1)` ?',
          choices: ['true', 'false', 'Ça ne compile pas', 'Ça dépend du compilateur'], answer: 0,
          explain: '`3 > 2` est vrai, donc `!(3 > 2)` est faux. Mais `faux || vrai` donne **vrai**.',
          verify: { program: 'std::cout << std::boolalpha << (!(3 > 2) || (1 == 1));', expect: 'true' },
        },
        {
          id: 'cpp-1-3-g', type: 'input',
          prompt: 'Tape ce qu’affiche ce code :',
          code: c`
            int t = 15;
            if (t < 10) std::cout << "froid";
            else if (t < 20) std::cout << "doux";
            else std::cout << "chaud";
          `,
          answer: ['doux'],
          explain: '15 < 10 est faux, on passe au `else if` : 15 < 20 est vrai, on affiche **doux** et on ignore le dernier `else`.',
          verify: { expect: 'doux' },
        },
      ],
    },
    {
      id: '1-4',
      name: 'Boucles',
      goal: 4,
      monsters: ['infloop', 'offbyone', 'typo'],
      lesson: [
        {
          text: 'La boucle `for` a trois parties : initialisation ; condition ; incrément. Elle répète son bloc tant que la condition est vraie.',
          code: c`
            for (int i = 0; i < 3; i++) {
                std::cout << i << ' ';   // 0 1 2
            }
          `,
        },
        {
          text: '`while` teste la condition **avant** chaque tour. `do … while` exécute le corps **au moins une fois**, puis teste.',
          code: c`
            int n = 0;
            while (n > 0) { n--; }       // 0 tour
            do { n--; } while (n > 0);   // 1 tour : n vaut -1
          `,
        },
        {
          text: '`break` sort immédiatement de la boucle. `continue` saute directement au tour suivant.',
          code: c`
            for (int i = 0; i < 10; i++) {
                if (i % 2 == 0) continue;  // saute les pairs
                if (i > 7) break;          // stoppe à 9
                std::cout << i;            // 1357
            }
          `,
        },
        {
          text: 'Le bug le plus célèbre : l’**off-by-one**, la boucle qui fait un tour de trop (ou de moins). Pour un tableau de taille N, les indices vont de 0 à N − 1 : on écrit `i < N`, pas `i <= N` !',
        },
      ],
      questions: [
        {
          id: 'cpp-1-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            for (int i = 1; i <= 4; i++)
                std::cout << i * i << ' ';
          `,
          choices: ['1 4 9 16', '0 1 4 9', '1 4 9', '1 2 3 4'], answer: 0,
          explain: 'i prend les valeurs 1, 2, 3 et 4 (à cause du `<=`) et on affiche i × i : **1 4 9 16**.',
          verify: { expect: '1 4 9 16' },
        },
        {
          id: 'cpp-1-4-b', type: 'output',
          prompt: 'Combien de tours fait cette boucle ? (valeur affichée)',
          code: c`
            int n = 10;
            int tours = 0;
            while (n > 1) {
                n /= 2;
                tours++;
            }
            std::cout << tours;
          `,
          choices: ['3', '4', '5', '2'], answer: 0,
          explain: '10 → 5 → 2 → 1 : trois divisions entières avant que `n > 1` devienne faux, donc **3**.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-1-4-c', type: 'bug',
          prompt: 'Ce code lit en dehors du tableau. Quelle ligne est coupable ?',
          code: c`
            int notes[5] = {12, 15, 9, 18, 11};
            int somme = 0;
            for (int i = 0; i <= 5; i++) {
                somme += notes[i];
            }
            std::cout << somme;
          `,
          answer: 3,
          explain: 'Avec `i <= 5`, la boucle lit `notes[5]`, qui est **hors du tableau** (indices 0 à 4) : comportement indéfini ! La condition doit être `i < 5`.',
          verify: { fix: 'for (int i = 0; i < 5; i++) {', expect: '65', sanitize: true },
        },
        {
          id: 'cpp-1-4-d', type: 'order',
          prompt: 'Remets ce programme dans l’ordre pour qu’il affiche « 5 4 3 2 1 ».',
          lines: lines`
            int main() {
                for (int i = 5; i > 0; i--) {
                    std::cout << i << ' ';
                }
                return 0;
            }
          `,
          explain: 'On ouvre `main`, la boucle compte à rebours de 5 à 1, on ferme la boucle, on renvoie 0, puis on ferme `main`. L’indentation est un bon indice !',
          verify: { expect: '5 4 3 2 1' },
        },
        {
          id: 'cpp-1-4-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int k = 10;
            do {
                std::cout << k << ' ';
                k++;
            } while (k < 5);
          `,
          choices: ['10', 'Rien du tout', '10 11 12 13 14', '5 6 7 8 9'], answer: 0,
          explain: 'Un `do … while` exécute son corps **au moins une fois** avant de tester. 11 < 5 est faux : on s’arrête après un seul tour, en ayant affiché **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-1-4-f', type: 'fill',
          prompt: 'Complète pour afficher « 12356 » (tout sauf le 4).',
          code: c`
            for (int i = 1; i <= 6; i++) {
                if (i == 4) ___;
                std::cout << i;
            }
          `,
          choices: ['continue', 'break', 'return 0', 'skip'], answer: 0,
          explain: '`continue` saute la fin du tour courant (l’affichage) et passe à i = 5. `break` ou `return` auraient tout arrêté après « 123 ».',
          verify: { expect: '12356' },
        },
        {
          id: 'cpp-1-4-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int s = 0;
            for (int i = 0; i < 4; i++) s += i;
            std::cout << s;
          `,
          answer: ['6'],
          explain: 'i vaut 0, 1, 2 puis 3 : 0 + 1 + 2 + 3 = **6**.',
          verify: { expect: '6' },
        },
      ],
    },
    {
      id: '1-B',
      name: 'Le Roi Overflow',
      goal: 6,
      monsters: ['overflow'],
      boss: {
        taunt: [
          'À genoux ! Tu lis **2 147 483 647** sur ma couronne ? Personne ne compte plus haut que moi.',
          'Ne touche pas au dernier chiffre. Je t’ai dit de ne pas… **Ajoute un, pour voir. Un seul !**',
        ],
        defeat: ['Tu as ajouté un. Mon compteur… il repart en dessous de zéro…', 'Vérifie les bornes **avant** de compter. Moi, je regardais la vue.'],
      },
      lesson: [
        {
          text: 'Le Roi Overflow garde la sortie de la prairie. Son pouvoir : les **dépassements**. Un `int` (32 bits en général) va de −2 147 483 648 à 2 147 483 647.',
          code: c`
            #include <climits>
            std::cout << INT_MAX << '\n';   // 2147483647
          `,
        },
        {
          text: 'Dépasser `INT_MAX` avec un entier **signé** est un comportement indéfini (UB). Les entiers **non signés**, eux, reviennent proprement à 0 : arithmétique modulo 2^32.',
          code: c`
            unsigned int u = 0;
            u = u - 1;          // 4294967295 : défini
            int s = INT_MAX;
            s = s + 1;          // UB !
          `,
        },
        {
          text: 'Piège classique : comparer un signé et un non signé. Le signé est converti en non signé… et −1 devient énorme !',
          code: c`
            int a = -1;
            unsigned int b = 1;
            if (a < b) { /* jamais exécuté ! */ }
          `,
        },
        { text: 'Le Roi mélange tout : opérateurs, conditions, boucles. Garde ton calme et suis le code pas à pas. Bonne chance, coin !' },
      ],
      questions: [
        {
          id: 'cpp-1-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned int u = 0;
            u--;
            std::cout << u;
          `,
          choices: ['4294967295', '-1', '0', 'Comportement indéfini'], answer: 0,
          explain: 'Les non signés suivent l’arithmétique **modulo 2³²** : 0 − 1 donne 4 294 967 295. C’est parfaitement défini, contrairement aux entiers signés.',
          verify: { expect: '4294967295' },
        },
        {
          id: 'cpp-1-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = -1;
            unsigned int b = 1;
            std::cout << (a < b ? "oui" : "non");
          `,
          choices: ['non', 'oui', 'Ne compile pas', 'Comportement indéfini'], answer: 0,
          explain: 'Pour comparer, `a` est converti en `unsigned int` : −1 devient 4 294 967 295, qui n’est **pas** inférieur à 1. `-Wall` le signale (-Wsign-compare).',
          verify: { expect: 'non' },
        },
        {
          id: 'cpp-1-b-c', type: 'choice',
          prompt: '`int x = INT_MAX; x = x + 1;` Que se passe-t-il ?',
          choices: ['Comportement indéfini', 'x vaut INT_MIN, c’est garanti', 'x vaut 0', 'Erreur de compilation'], answer: 0,
          explain: 'Le dépassement d’un entier **signé** est un comportement indéfini. Tu verras sans doute INT_MIN sur ta machine… mais rien ne le garantit, et l’optimiseur peut en profiter.',
          verify: { program: 'int x = INT_MAX; x = x + 1; std::cout << x;', sanitize: true },
        },
        {
          id: 'cpp-1-b-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int c = 0;
            for (int i = 0; i < 10; i++) {
                if (i % 3 == 0) c++;
            }
            std::cout << c;
          `,
          choices: ['4', '3', '10', '9'], answer: 0,
          explain: 'Les multiples de 3 entre 0 et 9 sont 0, 3, 6 et 9 : **4** valeurs. N’oublie pas 0 !',
          verify: { expect: '4' },
        },
        {
          id: 'cpp-1-b-e', type: 'bug',
          prompt: 'Cette boucle ne s’arrête jamais. Quelle ligne est fautive ?',
          code: c`
            int total = 0;
            for (unsigned int i = 5; i >= 0; i--) {
                total += i;
            }
            std::cout << total;
          `,
          answer: 2,
          explain: 'Un `unsigned int` n’est **jamais négatif** : `i >= 0` est toujours vrai ! Après 0, `i--` donne 4 294 967 295 et la boucle repart. Avec un `int`, on obtient bien 15.',
          verify: { fix: 'for (int i = 5; i >= 0; i--) {', expect: '15' },
        },
        {
          id: 'cpp-1-b-f', type: 'fill',
          prompt: 'Complète pour afficher 1.',
          code: c`
            int x = 10;
            int y = 3;
            std::cout << x ___ y;
          `,
          choices: ['%', '/', '-', '+'], answer: 0,
          explain: '10 % 3 = **1**, car 10 = 3 × 3 + 1. Les autres opérateurs donnent 3, 7 et 13.',
          verify: { expect: '1' },
        },
        {
          id: 'cpp-1-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 5, b = 2;
            a = a * b + a % b;
            b = a / b;
            std::cout << a << ' ' << b;
          `,
          choices: ['11 5', '10 5', '11 5.5', '15 7'], answer: 0,
          explain: 'a = 5 × 2 + 5 % 2 = 10 + 1 = **11**, puis b = 11 / 2 = **5** (division entière).',
          verify: { expect: '11 5' },
        },
        {
          id: 'cpp-1-b-h', type: 'input',
          prompt: 'Tape ce qu’affiche ce code :',
          code: c`
            int n = 3;
            while (n--) std::cout << n;
          `,
          answer: ['210'],
          explain: '`n--` teste l’**ancienne** valeur puis décrémente : on teste 3, 2, 1 (vrais) en affichant 2, 1, 0, puis on teste 0 (faux) et on sort.',
          verify: { expect: '210' },
        },
      ],
    },
  ],
};
