// −300 M — Épave des Pointeurs : adresses, déréférencement, NULL, pointeurs et fonctions, arithmétique, const, void *.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z3: Zone = {
  id: 3,
  name: 'Épave des Pointeurs',
  short: 'Pointeurs',
  tag: '−300 m',
  biome: 'wreck',
  intro: 'Trois cents mètres. Une **épave**, lanternes encore allumées. Dans les cales, des **pointeurs** : chacun porte l’adresse d’une autre caisse. Avant d’ouvrir, vérifie qu’elle existe. `NULL`, on n’y touche pas.',
  levels: [
    {
      id: '3-1',
      name: 'Adresses',
      goal: 4,
      monsters: ['c_deref', 'c_null', 'c_deref'],
      lesson: [
        {
          text: 'Chaque variable habite à une **adresse** en mémoire. `&x` donne cette adresse ; un **pointeur** est une variable qui la stocke. `*p` plonge à l’adresse pour lire ou écrire la valeur. `p` contient l’adresse de `tresor` : écrire `*p = 7` change donc `tresor` lui-même !',
          code: c`
            int tresor = 42;
            int *p = &tresor;

            printf("%d\n", *p);
            *p = 7;
            printf("%d\n", tresor);
          `,
          out: '42\n7',
        },
        {
          text: 'Attention à la déclaration : dans `int *a, b;`, seul `a` est un pointeur, `b` est un simple `int`. L’étoile s’attache au **nom**, pas au type.',
        },
        {
          text: '`NULL` est un pointeur qui ne pointe **nulle part**. Le déréférencer fait couler le programme (*segmentation fault*). Vérifie toujours avant de plonger !',
          code: c`
            int *p = NULL;

            if (p != NULL)
                printf("%d\n", *p);
          `,
        },
        {
          text: 'Un pointeur jamais initialisé contient une adresse **au hasard** : c’est le Globe Sauvage. Initialise toujours tes pointeurs, quitte à les mettre à `NULL`.',
        },
      ],
      questions: [
        {
          id: 'c-3-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 3;
            int *p = &a;

            *p = *p + 4;
            printf("%d", a);
          `,
          choices: ['7', '3', '4', 'une adresse'], answer: 0,
          explain: '`p` pointe sur `a` : `*p` **est** `a`. Écrire `*p = *p + 4` revient à écrire `a = a + 4`.',
          verify: { expect: '7' },
        },
        {
          id: 'c-3-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 1;
            int *p = &x;
            int *q = p;

            *q = 5;
            printf("%d %d", x, *p);
          `,
          choices: ['5 5', '1 5', '5 1', '1 1'], answer: 0,
          explain: '`q = p` copie l’**adresse** : les deux pointeurs visent le même `x`. Écrire via `q` modifie `x`, que `*p` relit aussitôt.',
          verify: { expect: '5 5' },
        },
        {
          id: 'c-3-1-c', type: 'choice',
          prompt: 'Dans la déclaration `int *a, b;`, quel est le type de `b` ?',
          choices: ['`int`', '`int *`', '`int **`', 'Erreur de compilation'], answer: 0,
          explain: 'L’étoile ne s’applique qu’au nom qui la suit : `a` est un `int *`, `b` un `int`. C’est pour ça que beaucoup écrivent `int *a` (étoile collée au nom), ou une déclaration par ligne.',
          verify: { program: 'int *a, b;\nb = 5;\na = &b;\nprintf("%zu %d", sizeof(b), *a);', expect: '4 5' },
        },
        {
          id: 'c-3-1-d', type: 'fill',
          prompt: 'Complète pour que le programme affiche `7`.',
          code: c`
            int pv = 10;
            int *p = ___;

            *p -= 3;
            printf("%d", pv);
          `,
          choices: ['&pv', 'pv', '*pv', 'NULL'], answer: 0,
          explain: 'Un pointeur se remplit avec une **adresse** : `&pv`. `pv` est un entier (gcc 14 refuse de le ranger dans un pointeur), `*pv` n’a pas de sens, et avec `NULL` on écrirait… nulle part : crash !',
          verify: { expect: '7' },
        },
        {
          id: 'c-3-1-e', type: 'bug',
          prompt: 'Ce code plante. Quelle ligne est fautive ?',
          code: c`
            int profondeur = 300;
            int *p = NULL;

            printf("%d\n", *p);
          `,
          answer: 2,
          explain: '`p` vaut `NULL` : `*p` déréférence l’adresse 0, et c’est le naufrage (UBSan : « load of null pointer »). Il fallait le faire pointer sur une vraie variable : `int *p = &profondeur;`.',
          verify: { sanitize: true, fix: 'int *p = &profondeur;', expect: '300' },
        },
        {
          id: 'c-3-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int a = 2;
            int b = 5;
            int *p = &a;

            *p = 10;
            p = &b;
            *p += *p;
            printf("%d %d", a, b);
          `,
          answer: ['10 10'],
          explain: '`*p = 10` modifie `a`. Puis `p` change de cible (`p = &b`, sans étoile : on modifie l’adresse) et `*p += *p` double `b` : 5 + 5 = 10.',
          verify: { expect: '10 10' },
        },
        {
          id: 'c-3-1-g', type: 'output',
          prompt: 'Qu’affiche ce code (Linux 64 bits) ?',
          code: c`
            char c = 'x';
            char *p = &c;

            printf("%zu %zu", sizeof(c), sizeof(p));
          `,
          choices: ['1 8', '1 1', '8 8', '1 4'], answer: 0,
          explain: 'Un `char` fait 1 octet, mais un **pointeur** fait la taille d’une adresse : 8 octets sur une machine 64 bits, quel que soit le type pointé.',
          verify: { expect: '1 8' },
        },
      ],
    },
    {
      id: '3-2',
      name: 'Pointeurs et fonctions',
      goal: 4,
      monsters: ['c_null', 'c_wild', 'c_null'],
      lesson: [
        {
          text: 'Pour qu’une fonction modifie des variables de l’appelant, on lui passe leurs **adresses**. L’exemple roi : l’échange de deux valeurs.',
          code: c`
            static void echanger(int *a, int *b)
            {
                int tmp = *a;

                *a = *b;
                *b = tmp;
            }
            // echanger(&x, &y);
          `,
        },
        {
          text: 'Les pointeurs servent aussi à « renvoyer » **plusieurs** résultats : ce sont des paramètres de sortie.',
          code: c`
            static void diviser(int a, int b, int *q, int *r)
            {
                *q = a / b;
                *r = a % b;
            }
          `,
        },
        {
          text: 'Pour modifier un **pointeur** de l’appelant, il faut… l’adresse de ce pointeur : un `int **`. Double étoile, double plongée ! Ici, `*pp = cible` modifie le pointeur **de l’appelant**.',
          code: c`
            static void pointe_sur(int **pp, int *cible)
            {
                *pp = cible;
            }
          `,
        },
        {
          text: 'Et souviens-toi : le pointeur lui-même est passé **par valeur**. Faire `p++` dans une fonction ne déplace que sa copie.',
        },
      ],
      questions: [
        {
          id: 'c-3-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void echanger(int *a, int *b)
            {
                int t = *a;

                *a = *b;
                *b = t;
            }

            int main(void)
            {
                int x = 1;
                int y = 2;

                echanger(&x, &y);
                printf("%d%d", x, y);
                return 0;
            }
          `,
          choices: ['21', '12', '22', '11'], answer: 0,
          explain: '`echanger` reçoit les **adresses** de `x` et `y` : elle écrit directement dans les variables de `main`. Les valeurs sont bien échangées.',
          verify: { expect: '21' },
        },
        {
          id: 'c-3-2-b', type: 'bug',
          prompt: 'Ce programme ne compile pas avec gcc 14. Quelle ligne est fautive ?',
          code: c`
            static void echanger(int *a, int *b)
            {
                int t = *a;

                *a = *b;
                *b = t;
            }

            int main(void)
            {
                int x = 1;
                int y = 2;

                echanger(x, y);
                printf("%d %d\n", x, y);
                return 0;
            }
          `,
          answer: 14,
          explain: '`echanger` attend des **adresses**, pas des valeurs. Passer un `int` là où on attend un `int *` est une erreur depuis gcc 14 (`-Wint-conversion`). Il faut `echanger(&x, &y)`.',
          verify: { compileError: true, fix: '    echanger(&x, &y);', expect: '2 1' },
        },
        {
          id: 'c-3-2-c', type: 'fill',
          prompt: 'Complète l’appel : le programme doit afficher `3 2`.',
          code: c`
            static void diviser(int a, int b, int *q, int *r)
            {
                *q = a / b;
                *r = a % b;
            }

            int main(void)
            {
                int q = 0;
                int r = 0;

                diviser(17, 5, ___);
                printf("%d %d", q, r);
                return 0;
            }
          `,
          choices: ['&q, &r', 'q, r', '*q, *r', '&r, &q'], answer: 0,
          explain: 'On donne les **adresses** des variables à remplir, dans l’ordre des paramètres : `&q` pour le quotient (3), `&r` pour le reste (2). Inversées, on obtiendrait `2 3`.',
          verify: { expect: '3 2' },
        },
        {
          id: 'c-3-2-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 1;
            int b = 2;
            int *p = &a;
            int **pp = &p;

            *pp = &b;
            **pp = 9;
            printf("%d %d", a, b);
          `,
          choices: ['1 9', '9 2', '9 9', '1 2'], answer: 0,
          explain: '`*pp` **est** `p` : `*pp = &b` fait pointer `p` sur `b`. Ensuite `**pp` désigne `b`, qui reçoit 9. `a` n’est jamais modifié.',
          verify: { expect: '1 9' },
        },
        {
          id: 'c-3-2-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void avance(const int *p)
            {
                p++;
            }

            int main(void)
            {
                int t[3] = {10, 20, 30};
                int *p = t;

                avance(p);
                printf("%d", *p);
                return 0;
            }
          `,
          choices: ['10', '20', '30', 'une adresse'], answer: 0,
          explain: 'Le pointeur est passé **par valeur** : `avance` déplace sa copie, pas le `p` de `main`, qui vise toujours `t[0]`. Pour le déplacer, il faudrait passer `&p` (un `int **`).',
          verify: { expect: '10' },
        },
        {
          id: 'c-3-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static void calculer_minmax(int a, int b, int *mn, int *mx)
            {
                *mn = a < b ? a : b;
                *mx = a < b ? b : a;
            }

            int main(void)
            {
                int lo = 0;
                int hi = 0;

                calculer_minmax(8, 3, &lo, &hi);
                printf("%d-%d", lo, hi);
                return 0;
            }
          `,
          answer: ['3-8'],
          explain: 'Deux paramètres de sortie : `lo` reçoit le minimum (3), `hi` le maximum (8).',
          verify: { expect: '3-8' },
        },
        {
          id: 'c-3-2-g', type: 'choice',
          prompt: 'Avec `int *p;` dans `main`, quel prototype permet à `f(&p)` de faire pointer `p` ailleurs ?',
          choices: ['`void f(int **pp)`', '`void f(int *pp)`', '`void f(int pp)`', '`void f(int &pp)`'], answer: 0,
          explain: '`&p` est l’adresse d’un `int *`, donc un `int **`. Dans `f`, `*pp = …` modifie le `p` de l’appelant. (`int &pp` est une référence C++ : ça n’existe pas en C !)',
          verify: { program: 'int cible = 5;\n\nvoid f(int **pp)\n{\n    *pp = &cible;\n}\n\nint main(void)\n{\n    int *p = NULL;\n    f(&p);\n    printf("%d", *p);\n    return 0;\n}', expect: '5' },
        },
      ],
    },
    {
      id: '3-3',
      name: 'Arithmétique',
      goal: 4,
      monsters: ['c_arith', 'c_deref', 'c_arith'],
      lesson: [
        {
          text: 'Un nom de tableau se **convertit** en pointeur vers son premier élément. Et `p + 1` n’avance pas d’un octet mais d’**un élément**, soit `sizeof(*p)` octets. `p` vaut `&t[0]`, et `p[i]` est exactement `*(p + i)`.',
          code: c`
            int t[3] = {10, 20, 30};
            int *p = t;

            printf("%d\n", *(p + 1));
            printf("%d\n", p[2]);
          `,
          out: '20\n30',
        },
        {
          text: 'La différence de deux pointeurs d’un même tableau donne le **nombre d’éléments** qui les séparent, de type `ptrdiff_t` (format `%td`).',
          code: c`
            int t[3] = {10, 20, 30};
            int *debut = &t[0];
            int *fin = &t[2];

            printf("%td\n", fin - debut);
          `,
          out: '2',
        },
        {
          text: 'Comme `a[i]` est **défini** comme `*(a + i)` et que l’addition est commutative… `i[a]` est valide aussi ! (À ne jamais écrire, mais c’est rigolo.)',
        },
        {
          text: 'Sortir d’un tableau avec un pointeur est un comportement indéfini. Seule exception : on peut **calculer** l’adresse juste après le dernier élément, pour comparer, sans jamais la déréférencer.',
        },
      ],
      questions: [
        {
          id: 'c-3-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[4] = {5, 6, 7, 8};
            int *p = t + 1;

            printf("%d %d", *p, p[2]);
          `,
          choices: ['6 8', '5 7', '6 7', '7 8'], answer: 0,
          explain: '`p` pointe sur `t[1]` (6). `p[2]` vaut `*(p + 2)`, c’est-à-dire `t[3]` : 8. L’indice est **relatif** au pointeur.',
          verify: { expect: '6 8' },
        },
        {
          id: 'c-3-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            double d[10];
            double *a = &d[2];
            double *b = &d[7];

            printf("%td", b - a);
          `,
          choices: ['5', '40', '7', '-5'], answer: 0,
          explain: 'La différence de pointeurs compte des **éléments**, pas des octets : 7 − 2 = 5 (même si cela représente 40 octets de `double`).',
          verify: { expect: '5' },
        },
        {
          id: 'c-3-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[3] = {1, 2, 3};
            int *p = t;
            int a = *p++;
            int b = *p;

            printf("%d %d", a, b);
          `,
          choices: ['1 2', '2 2', '1 1', '2 3'], answer: 0,
          explain: '`*p++` se lit `*(p++)` : on lit la valeur pointée (1), **puis** le pointeur avance. `b` lit donc `t[1]` : 2.',
          verify: { expect: '1 2' },
        },
        {
          id: 'c-3-3-d', type: 'fill',
          prompt: 'Complète la borne : le programme doit afficher `14`.',
          code: c`
            int t[] = {3, 1, 4, 1, 5};
            int s = 0;

            for (int *p = t; p < ___; p++)
                s += *p;
            printf("%d", s);
          `,
          choices: ['t + 5', 't + 4', 'sizeof(t)', 't + sizeof(t)'], answer: 0,
          explain: '`t + 5` est l’adresse **juste après** le dernier élément : on a le droit de la calculer pour s’arrêter avant. `t + 4` oublierait le 5, et `t + sizeof(t)` (t + 20 éléments !) sortirait du tableau.',
          verify: { expect: '14' },
        },
        {
          id: 'c-3-3-e', type: 'bug',
          prompt: 'Ce code lit hors du tableau. Quelle ligne est fautive ?',
          code: c`
            int t[3] = {1, 2, 3};
            int s = 0;

            for (int *p = t; p <= t + 3; p++)
                s += *p;
            printf("%d\n", s);
          `,
          answer: 4,
          explain: 'Avec `<=`, le dernier tour déréférence `t + 3`, une case **après** la fin du tableau (AddressSanitizer : stack-buffer-overflow). Il faut s’arrêter strictement avant : `p < t + 3`.',
          verify: { sanitize: true, fix: 'for (int *p = t; p < t + 3; p++)', expect: '6' },
        },
        {
          id: 'c-3-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int a[] = {4, 8, 15, 16};

            printf("%d", 2[a] + *(a + 1));
          `,
          answer: ['23'],
          explain: '`2[a]` vaut `*(2 + a)`, donc `a[2]` = 15. `*(a + 1)` vaut `a[1]` = 8. Total : **23**. Oui, `2[a]` compile vraiment !',
          verify: { expect: '23' },
        },
        {
          id: 'c-3-3-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[5];
            int *p = t;
            char *q = (char *)t;

            p += 2;
            q += 2;
            printf("%td %td", (char *)p - (char *)t, q - (char *)t);
          `,
          choices: ['8 2', '2 2', '8 8', '2 8'], answer: 0,
          explain: '`p += 2` avance de 2 `int`, soit 8 octets ; `q += 2` avance de 2 `char`, soit 2 octets. Les deux différences sont mesurées en `char *`, donc en **octets**.',
          verify: { expect: '8 2' },
        },
      ],
    },
    {
      id: '3-4',
      name: 'const et void *',
      goal: 4,
      monsters: ['c_wild', 'c_arith', 'c_wild'],
      lesson: [
        {
          text: '`const` protège, mais sa **position** compte ! Lis de droite à gauche : `const int *p` est un pointeur vers un int **constant** ; `int *const p` est un pointeur **constant** vers un int. Ici, `p = &b;` et `*q = 5;` sont permis, mais `*p = 5;` et `q = &b;` seraient **refusés** par le compilateur.',
          code: c`
            int a = 1;
            int b = 2;
            const int *p = &a;
            int *const q = &a;

            p = &b;
            *q = 5;
          `,
        },
        {
          text: '`void *` est le pointeur **générique** : il accepte l’adresse de n’importe quel objet, et se convertit sans cast vers `int *`, `char *`… C’est ce que renvoie `malloc`. La conversion de `void *` vers `int *` est implicite : c’est permis en C.',
          code: c`
            int n = 42;
            void *v = &n;
            int *ip = v;

            printf("%d\n", *ip);
          `,
          out: '42',
        },
        {
          text: 'Mais on ne peut pas déréférencer un `void *`, ni faire d’arithmétique dessus en C standard : il faut d’abord le convertir vers un vrai type.',
        },
        {
          text: 'Enfin, les chaînes littérales comme `"abc"` sont en lecture seule : on les pointe avec un `const char *`. Les modifier, c’est réveiller la Méduse Littérale !',
        },
      ],
      questions: [
        {
          id: 'c-3-4-a', type: 'choice',
          prompt: 'Avec `const int *p = &x;`, quelle instruction est **interdite** ?',
          choices: ['`*p = 3;`', '`p = &y;`', '`int z = *p;`', '`p++;`'], answer: 0,
          explain: '`const int *` protège la **valeur pointée** : on peut lire `*p` et déplacer `p`, mais pas écrire à travers lui (« assignment of read-only location »).',
          verify: { program: 'int x = 1;\nconst int *p = &x;\n*p = 3;', compileError: true },
        },
        {
          id: 'c-3-4-b', type: 'fill',
          prompt: 'Complète : `q` doit rester fixé sur `a`, mais pouvoir le modifier (le programme affiche `5`).',
          code: c`
            int a = 1;
            int ___ q = &a;

            *q = 5;
            printf("%d", a);
          `,
          choices: ['*const', 'const *', 'const', '**'], answer: 0,
          explain: '`int *const q` : un pointeur **constant** vers un `int` modifiable. Avec `const *`, c’est la valeur qui deviendrait constante et `*q = 5` serait refusé.',
          verify: { expect: '5' },
        },
        {
          id: 'c-3-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            double d = 2.5;
            void *v = &d;
            double *pd = v;

            printf("%.1f", *pd * 2);
          `,
          choices: ['5.0', '2.5', '5', 'Erreur de compilation'], answer: 0,
          explain: 'En C, un `void *` se convertit **implicitement** vers n’importe quel pointeur d’objet (en C++, il faudrait un cast). `pd` pointe sur `d` : 2.5 × 2 = 5.0.',
          verify: { expect: '5.0' },
        },
        {
          id: 'c-3-4-d', type: 'bug',
          prompt: 'Ce code ne compile pas. Quelle ligne est fautive ?',
          code: c`
            int n = 42;
            void *v = &n;

            printf("%d\n", *v);
          `,
          answer: 4,
          explain: 'On ne peut pas déréférencer un `void *` : le compilateur ne sait pas quel type lire (« invalid use of void expression »). Il faut le convertir d’abord : `*(int *)v`.',
          verify: { compileError: true, fix: 'printf("%d\\n", *(int *)v);', expect: '42' },
        },
        {
          id: 'c-3-4-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            const char *s = "abysse";

            s += 2;
            printf("%s %c", s, *s);
          `,
          choices: ['ysse y', 'abysse a', 'ysse a', 'by b'], answer: 0,
          explain: '`const char *` interdit de modifier les caractères, pas de **déplacer** le pointeur. Après `s += 2`, `s` pointe sur le `y` : `%s` affiche à partir de là, `%c` affiche le `y`.',
          verify: { expect: 'ysse y' },
        },
        {
          id: 'c-3-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int t[] = {1, 2, 3, 4};
            void *v = t;
            int *p = (int *)v + 3;

            printf("%d", *p);
          `,
          answer: ['4'],
          explain: 'Le cast s’applique à `v` **avant** l’addition : `(int *)v + 3` avance de 3 `int`, jusqu’à `t[3]`, qui vaut 4.',
          verify: { expect: '4' },
        },
        {
          id: 'c-3-4-g', type: 'output',
          prompt: 'Qu’affiche ce code sur un PC x86 (little-endian) ?',
          code: c`
            int n = 0x01020304;
            unsigned char *o = (unsigned char *)&n;

            printf("%d%d", o[0], o[3]);
          `,
          choices: ['41', '14', '12', '43'], answer: 0,
          explain: 'Un `unsigned char *` permet de lire un objet **octet par octet**. Sur x86, l’octet de poids faible est rangé en premier (*little-endian*) : `o[0]` vaut 0x04 et `o[3]` vaut 0x01.',
          verify: { expect: '41' },
        },
      ],
    },
    {
      id: '3-B',
      name: 'Le Capitaine Fantôme',
      goal: 6,
      monsters: ['c_ghostship'],
      boss: {
        taunt: [
          'Mon navire est là, juste derrière moi. Regarde bien. J’ai son **adresse**.',
          'On l’a libéré ? Et alors ? L’adresse, elle, n’a pas bougé. Déréférence-la donc, plongeur.',
        ],
        defeat: ['Derrière moi… il n’y a que des pointillés ?', 'Alors écris `p = NULL`. Que plus personne ne me suive jusque-là.'],
      },
      lesson: [
        {
          text: 'Le Capitaine Fantôme est un **pointeur pendant** : il vise une zone qui n’existe plus (variable dont la vie est terminée, mémoire libérée…). Le lire ou l’écrire est un comportement indéfini. Après la boucle, `bloc` est **mort** : lire `*p` serait un comportement indéfini !',
          code: c`
            int *p = NULL;

            for (int bloc = 5; bloc < 6; bloc++)
                p = &bloc;
          `,
        },
        {
          text: 'Trois règles de survie : initialise tes pointeurs, vérifie `NULL` avant de déréférencer, et ne garde jamais l’adresse d’une variable dont la vie est finie.',
        },
        {
          text: 'Révise aussi l’arithmétique : `*p++` lit puis avance le pointeur, alors que `(*p)++` incrémente la valeur pointée. Les parenthèses changent tout !',
        },
      ],
      questions: [
        {
          id: 'c-3-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[2] = {5, 9};
            int *p = t;

            (*p)++;
            p++;
            (*p)++;
            printf("%d %d", t[0], t[1]);
          `,
          choices: ['6 10', '5 10', '6 9', '7 9'], answer: 0,
          explain: '`(*p)++` incrémente la **valeur** pointée (t[0] devient 6), `p++` déplace le **pointeur** sur t[1], qui est incrémenté à son tour : 10.',
          verify: { expect: '6 10' },
        },
        {
          id: 'c-3-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[3] = {1, 5, 9};
            int *p = t;
            int s = *p++;

            s += *p++;
            printf("%d %d", s, *p);
          `,
          choices: ['6 9', '6 5', '10 9', '2 5'], answer: 0,
          explain: 'Chaque `*p++` lit puis avance : `s` = 1, puis `s` += 5. Après deux avancées, `p` pointe sur `t[2]` : 9.',
          verify: { expect: '6 9' },
        },
        {
          id: 'c-3-b-c', type: 'bug',
          prompt: 'Ce code utilise un pointeur fantôme. Quelle ligne est fautive ?',
          code: c`
            int *p = NULL;
            int sauvegarde = 0;

            for (int bloc = 5; bloc < 6; bloc++) {
                p = &bloc;
                sauvegarde = *p;
            }
            printf("%d\n", *p);
          `,
          answer: 8,
          explain: 'À la ligne 8, `bloc` n’existe plus : sa vie s’est arrêtée avec la boucle `for`, à l’accolade de la ligne 7 (AddressSanitizer : stack-use-after-scope). La valeur avait été sauvegardée à temps : `printf("%d\\n", sauvegarde);`.',
          verify: { sanitize: true, fix: 'printf("%d\\n", sauvegarde);', expect: '5' },
        },
        {
          id: 'c-3-b-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[] = "EPAVE";
            char *a = s;
            char *b = s + 4;
            char t = 0;

            while (a < b) {
                t = *a;
                *a = *b;
                *b = t;
                a++;
                b--;
            }
            printf("%s", s);
          `,
          choices: ['EVAPE', 'EPAVE', 'EVAPA', 'PAVEE'], answer: 0,
          explain: 'Deux pointeurs partent des extrémités et échangent leurs caractères en se rapprochant : la chaîne est **inversée**. EPAVE à l’envers donne EVAPE.',
          verify: { expect: 'EVAPE' },
        },
        {
          id: 'c-3-b-e', type: 'fill',
          prompt: 'Complète pour afficher `-1` sans plantage (9 n’est pas dans le tableau).',
          code: c`
            static int *trouve(int *t, int n, int v)
            {
                for (int i = 0; i < n; i++)
                    if (t[i] == v)
                        return &t[i];
                return NULL;
            }

            int main(void)
            {
                int t[] = {4, 7, 1};
                int *p = trouve(t, 3, 9);

                printf("%d", ___ ? *p : -1);
                return 0;
            }
          `,
          choices: ['p != NULL', '*p != 0', 'p == NULL', '&p'], answer: 0,
          explain: 'On teste le **pointeur** avant de le déréférencer. `*p != 0` déréférence `NULL` pour faire le test… et coule. `&p` est toujours non nul, donc toujours vrai.',
          verify: { expect: '-1' },
        },
        {
          id: 'c-3-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            const char *mots[] = {"ancre", "bouee", "cale"};
            const char **pp = mots;

            pp++;
            printf("%c%c", **pp, *(*pp + 1));
          `,
          answer: ['bo'],
          explain: '`mots` est un tableau de pointeurs ; `pp` avance sur le deuxième (`"bouee"`). `**pp` est son premier caractère (b), `*(*pp + 1)` le deuxième (o).',
          verify: { expect: 'bo' },
        },
        {
          id: 'c-3-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
            int *p = m[1];

            printf("%d %d", p[1], *m[0]);
          `,
          choices: ['5 1', '4 1', '5 4', '2 1'], answer: 0,
          explain: '`m[1]` est la deuxième ligne `{4, 5, 6}`, convertie en pointeur sur son premier élément : `p[1]` vaut 5. `*m[0]` est le premier élément de la première ligne : 1.',
          verify: { expect: '5 1' },
        },
        {
          id: 'c-3-b-h', type: 'choice',
          prompt: 'Lequel de ces pointeurs est **pendant** une fois la fonction terminée ?',
          code: c`
            int global = 1;

            static int *donner_statique(void)
            {
                static int s = 2;

                return &s;
            }

            static int *donner_locale(void)
            {
                int l = 3;

                return &l;
            }
          `,
          choices: ['Celui renvoyé par `donner_locale()`', 'Celui renvoyé par `donner_statique()`', '`&global`', 'Aucun'], answer: 0,
          explain: '`l` est une locale automatique : elle meurt quand `donner_locale` se termine. `s` (static) et `global` vivent pendant tout le programme : leurs adresses restent valides. **Hors norme Epitech** (C-G4) : `global` et la `static` `s` sont interdites dans tes projets, mais il faut savoir combien de temps elles vivent.',
          verify: { program: 'int global = 1;\n\nint *donner_statique(void)\n{\n    static int s = 2;\n    return &s;\n}\n\nint *donner_locale(void)\n{\n    int l = 3;\n    return &l;\n}\n\nint main(void)\n{\n    printf("%d %d\\n", *donner_statique(), global);\n    printf("%d\\n", *donner_locale());\n    return 0;\n}', sanitize: true },
        },
      ],
    },
  ],
};
