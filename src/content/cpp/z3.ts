// Zone 3 — Grottes des Pointeurs : adresses, tableaux, références, mémoire dynamique.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z3: Zone = {
  id: 3,
  name: 'Grottes des Pointeurs',
  short: 'Pointeurs',
  biome: 'cave',
  intro: 'Baisse la tête, le plafond pique. Dans les **Grottes des Pointeurs**, les panneaux donnent des adresses, pas des noms. L’un d’eux indique `0x00`. Ne le suis pas, coin.',
  levels: [
    {
      id: '3-1',
      name: 'Adresses & pointeurs',
      goal: 4,
      monsters: ['nullghost', 'wildptr', 'dangling'],
      lesson: [
        {
          text: 'Chaque variable vit à une **adresse** en mémoire. L’opérateur `&` donne cette adresse, et un **pointeur** est une variable qui stocke une adresse.',
          code: c`
            int pv = 42;
            int* p = &pv;     // p contient l'adresse de pv
            std::cout << *p;  // 42 : * « déréférence »
          `,
        },
        {
          text: 'Avec `*p`, on accède à la variable pointée : on peut la lire **et** la modifier.',
          code: c`
            *p = 7;
            std::cout << pv;  // 7
          `,
        },
        {
          text: '`nullptr` représente un pointeur qui ne pointe sur rien. Déréférencer `nullptr` est un comportement indéfini, souvent un **segfault**. Teste toujours avant !',
          code: c`
            int* q = nullptr;
            if (q != nullptr) {
                std::cout << *q;
            }
          `,
        },
        { text: 'Un pointeur non initialisé contient une adresse au hasard : c’est un **pointeur sauvage**. Initialise toujours tes pointeurs, avec `nullptr` au pire.' },
      ],
      questions: [
        {
          id: 'cpp-3-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 3;
            int* p = &a;
            *p = *p + 4;
            std::cout << a;
          `,
          choices: ['7', '3', '4', 'Une adresse mémoire'], answer: 0,
          explain: '`p` pointe sur a : `*p = *p + 4` modifie donc **a lui-même**, qui passe de 3 à 7.',
          verify: { expect: '7' },
        },
        {
          id: 'cpp-3-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 1, b = 2;
            int* p = &a;
            p = &b;
            *p = 9;
            std::cout << a << b;
          `,
          choices: ['19', '92', '99', '12'], answer: 0,
          explain: 'Un pointeur peut changer de cible : `p = &b` le fait pointer sur b. `*p = 9` modifie donc b. a reste à 1 : **19**.',
          verify: { expect: '19' },
        },
        {
          id: 'cpp-3-1-c', type: 'bug',
          prompt: 'Ce programme plante (segfault). Quelle ligne est fautive ?',
          code: c`
            int* trouver(bool ok) {
                static int valeur = 42;
                return ok ? &valeur : nullptr;
            }

            int main() {
                int* p = trouver(false);
                std::cout << *p;
            }
          `,
          answer: 8,
          explain: '`trouver(false)` renvoie `nullptr`, et `*p` le déréférence : comportement indéfini, en pratique un **segfault**. Il faut tester le pointeur avant de s’en servir.',
          verify: { sanitize: true, fix: '    if (p) std::cout << *p; else std::cout << "rien";', expect: 'rien' },
        },
        {
          id: 'cpp-3-1-d', type: 'fill',
          prompt: 'Complète pour afficher 15.',
          code: c`
            int score = 10;
            int* p = ___score;
            *p += 5;
            std::cout << score;
          `,
          choices: ['&', '*', '%', '->'], answer: 0,
          explain: '`&score` donne l’**adresse** de score, rangée dans `p`. Ensuite `*p += 5` modifie score à travers le pointeur : **15**.',
          verify: { expect: '15' },
        },
        {
          id: 'cpp-3-1-e', type: 'choice',
          prompt: 'Après `int* p = nullptr;`, que contient `p` ?',
          choices: ['Une valeur spéciale qui ne pointe sur rien', 'L’adresse d’une variable qui vaut 0', 'Un pointeur vers un int qui vaut 0', 'Une adresse aléatoire'], answer: 0,
          explain: '`nullptr` est la valeur « pointe sur rien », qu’on peut tester. C’est très différent d’un pointeur **non initialisé**, qui contient une adresse au hasard.',
          verify: { program: 'int* p = nullptr;\nstd::cout << (p == nullptr);', expect: '1' },
        },
        {
          id: 'cpp-3-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int v = 5;
            int* p = &v;
            int** pp = &p;
            **pp = 8;
            std::cout << v << ' ' << (*pp == &v);
          `,
          choices: ['8 1', '5 1', '8 0', '5 0'], answer: 0,
          explain: '`pp` pointe sur p, qui pointe sur v. `*pp` vaut donc p (l’adresse de v), et `**pp` est v lui-même : v passe à 8, et la comparaison est vraie (1).',
          verify: { expect: '8 1' },
        },
        {
          id: 'cpp-3-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int x = 2, y = 3;
            int* p = &x;
            int* q = &y;
            *p = *q * 10;
            *q = *p + 1;
            std::cout << x << ',' << y;
          `,
          answer: ['30,31'],
          explain: '`*p = *q * 10` met x à 3 × 10 = 30, puis `*q = *p + 1` met y à 31. Résultat : **30,31**.',
          verify: { expect: '30,31' },
        },
      ],
    },
    {
      id: '3-2',
      name: 'Tableaux & arithmétique',
      goal: 4,
      monsters: ['wildptr', 'leak', 'nullghost'],
      lesson: [
        {
          text: 'Un tableau C `int t[4]` réserve 4 cases **contiguës**. Son nom se convertit en pointeur vers la **première case** (on dit qu’il se « dégrade » en pointeur).',
          code: c`
            int t[4] = {10, 20, 30, 40};
            int* p = t;          // &t[0]
            std::cout << *p;     // 10
          `,
        },
        {
          text: 'Ajouter 1 à un pointeur avance d’**un élément** (pas d’un octet). `*(t + i)` est exactement `t[i]`.',
          code: c`
            std::cout << *(p + 2);   // 30
            std::cout << p[3];       // 40
          `,
        },
        {
          text: '`sizeof(t)` donne la taille du tableau en octets… sauf une fois passé à une fonction : là, ce n’est plus qu’un **pointeur** !',
          code: c`
            int t[4];
            std::cout << sizeof(t) / sizeof(t[0]);   // 4
            void f(int t[]) { sizeof(t); }           // taille d'un pointeur !
          `,
        },
        { text: 'Lire ou écrire hors des bornes (`t[4]`, `t[-1]`) est un comportement indéfini : **rien n’est vérifié**. En C++ moderne, préfère `std::array` ou `std::vector` avec `.at()`.' },
      ],
      questions: [
        {
          id: 'cpp-3-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[5] = {2, 4, 6, 8, 10};
            int* p = t + 1;
            std::cout << *p << ' ' << p[2] << ' ' << *(p + 3);
          `,
          choices: ['4 8 10', '2 6 8', '4 6 8', '3 5 6'], answer: 0,
          explain: '`p` pointe sur t[1] (4). `p[2]` est donc t[3] (8), et `*(p + 3)` est t[4] (10).',
          verify: { expect: '4 8 10' },
        },
        {
          id: 'cpp-3-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[6] = {};
            std::cout << sizeof(t) / sizeof(t[0]);
          `,
          choices: ['6', '24', '1', '8'], answer: 0,
          explain: '`sizeof(t)` est la taille totale (6 × 4 = 24 octets), divisée par la taille d’une case (4) : **6** éléments. C’est l’astuce classique pour compter les cases.',
          verify: { expect: '6' },
        },
        {
          id: 'cpp-3-2-c', type: 'output',
          prompt: 'Qu’affiche ce programme sur une machine 64 bits ?',
          code: c`
            int taille(int t[]) {
                return sizeof(t) / sizeof(t[0]);
            }

            int main() {
                int t[10];
                std::cout << taille(t);
            }
          `,
          choices: ['2', '10', '1', '40'], answer: 0,
          explain: 'Dans la fonction, `t` n’est qu’un **pointeur** (`int*`) : `sizeof(t)` vaut 8 sur 64 bits, divisé par 4 octets par int : **2**. Le tableau s’est « dégradé » en pointeur (g++ -Wall prévient).',
          verify: { expect: '2' },
        },
        {
          id: 'cpp-3-2-d', type: 'bug',
          prompt: 'Ce code écrit en dehors du tableau. Quelle ligne est coupable ?',
          code: c`
            int t[3] = {1, 2, 3};
            for (int i = 1; i <= 3; i++) {
                t[i] = t[i - 1] * 2;
            }
            std::cout << t[2];
          `,
          answer: 2,
          explain: 'Le tableau a 3 cases (indices 0 à 2). Avec `i <= 3`, on écrit dans `t[3]` : **débordement de tampon**, comportement indéfini. Il faut `i < 3`.',
          verify: { sanitize: true, fix: 'for (int i = 1; i < 3; i++) {', expect: '4' },
        },
        {
          id: 'cpp-3-2-e', type: 'fill',
          prompt: 'Complète pour additionner **tous** les éléments (affiche 26).',
          code: c`
            int t[4] = {5, 6, 7, 8};
            int s = 0;
            for (int* p = t; p < t + 4; ___)
                s += *p;
            std::cout << s;
          `,
          choices: ['++p', 'p += 2', 'p += 3', 'p += 4'], answer: 0,
          explain: '`++p` avance d’**un élément** à chaque tour (pas d’un octet !) : on visite t[0] à t[3]. Avec `p += 2`, on sauterait une case sur deux.',
          verify: { expect: '26' },
        },
        {
          id: 'cpp-3-2-f', type: 'choice',
          prompt: 'Avec `int t[3];`, que se passe-t-il pour `t[5] = 1;` ?',
          choices: ['Comportement indéfini : écriture hors du tableau', 'Erreur de compilation', 'Exception std::out_of_range', 'Le tableau s’agrandit tout seul'], answer: 0,
          explain: 'Le C++ ne vérifie **pas** les bornes des tableaux C : `t[5]` piétine une autre zone mémoire. Parfois rien ne se voit… jusqu’au crash. `std::vector::at()`, lui, lance une exception.',
          verify: { program: 'int t[3] = {};\nint i = 5;\nt[i] = 1;\nstd::cout << t[0];', sanitize: true },
        },
        {
          id: 'cpp-3-2-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            char mot[] = "BUG";
            std::cout << sizeof(mot) << *(mot + 1);
          `,
          answer: ['4U'],
          explain: 'Une chaîne littérale se termine par un caractère nul `\\0` caché : « BUG » occupe **4** octets. `*(mot + 1)` est la deuxième lettre : **U**.',
          verify: { expect: '4U' },
        },
      ],
    },
    {
      id: '3-3',
      name: 'Références',
      goal: 4,
      monsters: ['dangling', 'nullghost', 'dangling'],
      lesson: [
        {
          text: 'Une **référence** est un alias : un autre nom pour une variable existante. Elle doit être initialisée et ne peut plus jamais désigner autre chose.',
          code: c`
            int vie = 3;
            int& r = vie;   // r EST vie
            r = 10;         // vie vaut 10
          `,
        },
        {
          text: 'Pas de `*` pour l’utiliser, jamais nulle… Mais attention : `r = autre;` **copie** la valeur de `autre` dans `vie`. Ça ne « rebranche » pas `r` !',
          code: c`
            int autre = 99;
            r = autre;      // vie vaut maintenant 99
          `,
        },
        {
          text: 'Ne renvoie **jamais** une référence (ou un pointeur) vers une variable locale : elle est détruite à la fin de la fonction, et la référence pend dans le vide.',
          code: c`
            int& mauvais() {
                int local = 5;
                return local;   // référence pendante !
            }
          `,
        },
        { text: 'Dans `for (auto& x : conteneur)`, `x` est une référence : modifier `x` modifie l’élément. Sans `&`, on travaillerait sur des copies.' },
      ],
      questions: [
        {
          id: 'cpp-3-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 1;
            int& r = a;
            r += 5;
            a *= 2;
            std::cout << r;
          `,
          choices: ['12', '6', '2', '7'], answer: 0,
          explain: '`r` et `a` sont **la même variable** : 1 + 5 = 6, puis 6 × 2 = 12. Lire r ou a, c’est pareil : **12**.',
          verify: { expect: '12' },
        },
        {
          id: 'cpp-3-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 1, b = 2;
            int& r = a;
            r = b;
            r = 7;
            std::cout << a << ' ' << b;
          `,
          choices: ['7 2', '1 7', '2 7', '7 7'], answer: 0,
          explain: 'Une référence ne se rebranche jamais : `r = b` **copie** 2 dans a. Puis `r = 7` met a à 7. b n’a jamais été touché : **7 2**.',
          verify: { expect: '7 2' },
        },
        {
          id: 'cpp-3-3-c', type: 'choice',
          prompt: 'Quel est le problème de ce programme ?',
          code: c`
            int& maximum(int a, int b) {
                int m = a > b ? a : b;
                return m;
            }

            int main() {
                std::cout << maximum(3, 8);
            }
          `,
          choices: ['Il renvoie une référence vers une variable locale détruite', 'L’opérateur `? :` ne compile pas ici', 'Il manque un `const` sur les paramètres', 'Aucun, il affiche 8'], answer: 0,
          explain: '`m` meurt à la fin de `maximum` : la référence renvoyée **pend dans le vide**. La lire est un comportement indéfini, même si ça semble marcher. Il faut renvoyer un `int` (par valeur).',
          verify: { sanitize: true },
        },
        {
          id: 'cpp-3-3-d', type: 'fill',
          prompt: 'Complète pour multiplier vraiment chaque case par 10 (affiche 60).',
          code: c`
            int t[3] = {1, 2, 3};
            for (___ x : t) {
                x *= 10;
            }
            std::cout << t[0] + t[1] + t[2];
          `,
          choices: ['int&', 'int', 'const int&', 'int*'], answer: 0,
          explain: 'Avec `int&`, chaque `x` est un **alias** de la case : on modifie vraiment t. Avec `int`, on multiplierait des copies (somme 6) ; avec `const int&`, interdit.',
          verify: { expect: '60' },
        },
        {
          id: 'cpp-3-3-e', type: 'choice',
          prompt: 'Laquelle de ces déclarations ne compile **pas** ?',
          choices: ['`int& r;`', '`int a = 0; int& r = a;`', '`const int& r = 5;`', '`int* p = nullptr;`'], answer: 0,
          explain: 'Une référence doit **toujours** être initialisée : elle ne peut pas exister sans désigner une variable. `const int& r = 5;` est permis : la référence constante prolonge la vie du temporaire.',
          verify: { program: 'int& r;\nstd::cout << 1;', compileError: true },
        },
        {
          id: 'cpp-3-3-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void f(int& a, int& b) {
                a = 1;
                b = 2;
                std::cout << a;
            }

            int main() {
                int x = 0;
                f(x, x);
            }
          `,
          choices: ['2', '1', '0', '12'], answer: 0,
          explain: '`a` et `b` sont **deux noms pour le même x** ! Après `b = 2`, x vaut 2… donc `a` aussi : on affiche **2**. C’est l’aliasing.',
          verify: { expect: '2' },
        },
        {
          id: 'cpp-3-3-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int t[] = {4, 5, 6};
            int& milieu = t[1];
            milieu = t[0] + t[2];
            std::cout << t[1];
          `,
          answer: ['10'],
          explain: '`milieu` est un alias de t[1] : on y range 4 + 6 = **10**.',
          verify: { expect: '10' },
        },
      ],
    },
    {
      id: '3-4',
      name: 'Mémoire dynamique',
      goal: 4,
      monsters: ['leak', 'dangling', 'leak'],
      lesson: [
        {
          text: '`new` alloue sur le **tas** (heap) un objet qui survit à la fin du bloc. Il faut le libérer soi-même avec `delete`.',
          code: c`
            int* p = new int(42);
            std::cout << *p;
            delete p;
          `,
        },
        {
          text: 'Pour un tableau, c’est `new[]`… et `delete[]` ! Mélanger `new[]` avec `delete` est un comportement indéfini.',
          code: c`
            int* t = new int[100];
            t[0] = 1;
            delete[] t;
          `,
        },
        {
          text: 'Oublier le `delete` crée une **fuite de mémoire**. Libérer deux fois (**double free**) ou utiliser après libération (**use-after-free**) sont des UB redoutables.',
          code: c`
            delete p;
            // *p = 3;    use-after-free !
            // delete p;  double free !
            p = nullptr;  // bonne habitude
          `,
        },
        { text: 'En C++ moderne, on évite `new`/`delete` à la main grâce à `std::vector` et aux pointeurs intelligents (zone 8). Mais il faut comprendre ce qu’ils font pour toi !' },
      ],
      questions: [
        {
          id: 'cpp-3-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int* p = new int(5);
            int* q = p;
            *q = 9;
            std::cout << *p;
            delete p;
          `,
          choices: ['9', '5', 'Une adresse mémoire', 'Crash'], answer: 0,
          explain: '`q = p` copie l’**adresse**, pas l’entier : p et q pointent sur le même int. Le modifier via q se voit via p : **9**. (Et un seul delete, c’est parfait.)',
          verify: { expect: '9' },
        },
        {
          id: 'cpp-3-4-b', type: 'bug',
          prompt: 'AddressSanitizer hurle « alloc-dealloc-mismatch ». Quelle ligne corriger ?',
          code: c`
            int* t = new int[3];
            for (int i = 0; i < 3; i++) t[i] = i * i;
            std::cout << t[2];
            delete t;
          `,
          answer: 4,
          explain: 'Ce qui est alloué avec `new[]` se libère avec `delete[]`. Le `delete` simple est un comportement indéfini.',
          verify: { sanitize: true, fix: 'delete[] t;', expect: '4' },
        },
        {
          id: 'cpp-3-4-c', type: 'choice',
          prompt: 'Que reproche-t-on à ce code ?',
          code: c`
            int total = 0;
            for (int i = 0; i < 3; i++) {
                int* v = new int(i);
                total += *v;
            }
            std::cout << total;
          `,
          choices: ['Une fuite de mémoire : aucun `new` n’a son `delete`', 'Une division par zéro', 'Une lecture hors du tableau', 'Rien du tout'], answer: 0,
          explain: 'Chaque tour alloue un int sur le tas et perd son adresse à la fin du bloc : **3 fuites** (LeakSanitizer les détecte). Ici, une simple variable locale suffisait !',
          verify: { sanitize: true },
        },
        {
          id: 'cpp-3-4-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int* t = new int[4]{1, 2, 3, 4};
            int* fin = t + 4;
            int s = 0;
            for (int* p = t; p != fin; ++p) s += *p;
            std::cout << s;
            delete[] t;
          `,
          choices: ['10', '4', '6', '1'], answer: 0,
          explain: '`fin` pointe **juste après** le dernier élément (c’est permis tant qu’on ne le déréférence pas). La boucle additionne 1 + 2 + 3 + 4 = **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-3-4-e', type: 'fill',
          prompt: 'Complète la libération de la mémoire.',
          code: c`
            double* notes = new double[5];
            notes[0] = 12.5;
            std::cout << notes[0];
            ___ notes;
          `,
          choices: ['delete[]', 'delete', 'free', '~'], answer: 0,
          explain: 'Un tableau alloué avec `new[]` se libère avec `delete[]`. `delete` seul serait un comportement indéfini, et `free` est réservé à `malloc` (en C).',
          verify: { expect: '12.5' },
        },
        {
          id: 'cpp-3-4-f', type: 'choice',
          prompt: 'Après `delete p;`, quelle est la bonne habitude ?',
          choices: ['`p = nullptr;` pour ne plus s’en servir par erreur', '`delete p;` encore une fois, par sécurité', '`*p = 0;` pour effacer la valeur', 'Rien : p pointe toujours sur une donnée valide'], answer: 0,
          explain: 'Après `delete`, p pointe vers une zone **libérée** : la relire, l’écrire ou la libérer encore (double free) est un comportement indéfini. Le mettre à `nullptr` évite ces accidents (`delete nullptr` ne fait rien).',
          verify: { program: 'int* p = new int(1);\ndelete p;\ndelete p;', sanitize: true },
        },
        {
          id: 'cpp-3-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int* a = new int(3);
            int* b = new int(4);
            *a = *a * *b;
            std::cout << *a << *b;
            delete a;
            delete b;
          `,
          answer: ['124'],
          explain: '`*a * *b` vaut 3 × 4 = 12, rangé dans *a. *b vaut toujours 4. On affiche 12 puis 4 : **124**.',
          verify: { expect: '124' },
        },
      ],
    },
    {
      id: '3-B',
      name: 'SEGFAULT',
      goal: 6,
      monsters: ['segfault'],
      boss: {
        taunt: [
          'Tu as entendu ce bruit ? C’était ton programme.',
          'Je suis **SEGFAULT**. Touche une adresse qui n’est pas à toi, une seule… et je te laisse le trognon.',
        ],
        defeat: [
          'La ligne exacte… AddressSanitizer t’a donné… la ligne exacte…',
          'Initialise-les… ils ne piqueront… plus personne…',
        ],
      },
      lesson: [
        { text: 'SEGFAULT, l’erreur de segmentation : le système tue ton programme quand il touche une mémoire interdite. Ses complices : `nullptr`, pointeurs pendants, débordements…' },
        {
          text: 'L’outil pour le traquer : compile avec `-g -fsanitize=address,undefined` et lance ton programme. AddressSanitizer t’indique la **ligne exacte** du crime !',
          code: c`
            // g++ -g -fsanitize=address,undefined main.cpp
            int* p = new int[2];
            p[2] = 5;       // ASan : heap-buffer-overflow
            delete[] p;
          `,
        },
        { text: 'Règle d’or : chaque pointeur doit savoir **sur quoi** il pointe et **jusqu’à quand** c’est valide. Bonne chance, coin !' },
      ],
      questions: [
        {
          id: 'cpp-3-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[3] = {7, 8, 9};
            int* p = &t[2];
            p--;
            *p += *(p - 1);
            std::cout << t[1];
          `,
          choices: ['15', '8', '17', '16'], answer: 0,
          explain: '`p` part de t[2] puis recule sur t[1]. `*(p - 1)` est t[0] (7) : t[1] devient 8 + 7 = **15**.',
          verify: { expect: '15' },
        },
        {
          id: 'cpp-3-b-b', type: 'choice',
          prompt: 'Qu’est-ce qu’un pointeur pendant (dangling) ?',
          choices: ['Un pointeur vers une mémoire déjà libérée ou détruite', 'Un pointeur qui vaut nullptr', 'Un pointeur vers un pointeur', 'Un pointeur constant'], answer: 0,
          explain: 'Il garde l’adresse d’un objet qui n’existe plus (libéré par `delete`, ou variable locale sortie de portée). Le déréférencer est un comportement indéfini, souvent silencieux… et vicieux.',
          verify: { program: 'int* p = new int(1);\ndelete p;\nstd::cout << *p;', sanitize: true },
        },
        {
          id: 'cpp-3-b-c', type: 'bug',
          prompt: 'Ce code lit hors du tableau alloué. Quelle ligne corriger ?',
          code: c`
            int n = 4;
            int* t = new int[n];
            for (int i = 0; i < n; i++) t[i] = i;
            std::cout << t[n];
            delete[] t;
          `,
          answer: 4,
          explain: 'Les indices valides vont de 0 à n − 1. `t[n]` lit juste après la fin du bloc : **heap-buffer-overflow**. Le dernier élément est `t[n - 1]`.',
          verify: { sanitize: true, fix: 'std::cout << t[n - 1];', expect: '3' },
        },
        {
          id: 'cpp-3-b-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void echange(int* a, int* b) {
                int t = *a;
                *a = *b;
                *b = t;
            }

            int main() {
                int x = 3, y = 4;
                echange(&x, &y);
                std::cout << x << y;
            }
          `,
          choices: ['43', '34', '33', '44'], answer: 0,
          explain: 'On passe les **adresses** de x et y : la fonction modifie les originaux à travers les pointeurs. x et y sont échangés : **43**.',
          verify: { expect: '43' },
        },
        {
          id: 'cpp-3-b-e', type: 'fill',
          prompt: 'Complète pour ne déréférencer p que s’il est valide (affiche « vide »).',
          code: c`
            int* p = nullptr;
            if (p ___ nullptr) std::cout << *p;
            else std::cout << "vide";
          `,
          choices: ['!=', '==', '<', '>='], answer: 0,
          explain: 'On ne déréférence que si `p != nullptr`. Avec `==`, on ferait exactement l’inverse : déréférencer le pointeur nul. Boum !',
          verify: { expect: 'vide' },
        },
        {
          id: 'cpp-3-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            const char* s = "SEGFAULT";
            std::cout << *(s + 3) << s[0] << (s + 5);
          `,
          choices: ['FSULT', 'FSU', 'GSULT', 'FS5'], answer: 0,
          explain: '`*(s + 3)` est la 4e lettre (**F**), `s[0]` la première (**S**), et `s + 5` est un `const char*` : cout affiche la chaîne à partir de là, **ULT**.',
          verify: { expect: 'FSULT' },
        },
        {
          id: 'cpp-3-b-g', type: 'bug',
          prompt: 'Cette boucle sort du tableau. Quelle ligne est fautive ?',
          code: c`
            int t[4] = {1, 2, 3, 4};
            int* p = t;
            int s = 0;
            for (int i = 0; i < 4; i++) {
                s += *p;
                p += 2;
            }
            std::cout << s;
          `,
          answer: 6,
          explain: 'On fait 4 tours mais `p += 2` saute une case à chaque fois : on lit t[0], t[2], puis t[4] et t[6]… **hors du tableau** ! Il faut avancer d’un seul élément : `p++`.',
          verify: { sanitize: true, fix: '    p++;', expect: '10' },
        },
        {
          id: 'cpp-3-b-h', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int x = 5;
            int* p = &x;
            int& r = *p;
            r = r * 2;
            *p = *p + 1;
            std::cout << x;
          `,
          answer: ['11'],
          explain: '`r` est un alias de `*p`, donc de x : 5 × 2 = 10, puis + 1 = **11**.',
          verify: { expect: '11' },
        },
      ],
    },
  ],
};
