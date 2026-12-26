// −80 M — Récif des Fonctions : prototypes, passage par valeur, portée, static, récursion.
import type { Zone } from '../types';
import { c, lines } from '../dsl';

export const Z2: Zone = {
  id: 2,
  name: 'Récif des Fonctions',
  short: 'Fonctions',
  tag: '−80 m',
  biome: 'reef',
  intro: 'Quatre-vingts mètres, fond de corail. **Récif des Fonctions**. On annonce chaque corail avant d’y toucher. Ce que tu lui donnes, il le recopie : ton original reste à la surface.',
  levels: [
    {
      id: '2-1',
      name: 'Prototypes',
      goal: 4,
      monsters: ['c_proto', 'c_copy', 'c_proto'],
      lesson: [
        {
          text: 'Une fonction se **déclare** (son prototype : nom, paramètres, type de retour) et se **définit** (son corps). On peut l’appeler dès qu’elle est déclarée, même si elle est définie plus bas. La première ligne est le **prototype**, la fonction du bas est la **définition**.',
          code: c`
            static int calculer_carre(int x);

            int main(void)
            {
                printf("%d\n", calculer_carre(5));
                return 0;
            }

            static int calculer_carre(int x)
            {
                return x * x;
            }
          `,
          out: '25',
        },
        {
          text: 'Appeler une fonction que le compilateur n’a pas encore vue est une **erreur** depuis gcc 14 (« implicit declaration of function »). Les prototypes partagés vont dans un fichier `.h`.',
        },
        {
          text: 'Subtilité du C : `int f();` ne dit **rien** sur les paramètres (vieux style, supprimé en C23), alors que `int f(void);` affirme qu’il n’y en a **aucun**. Écris toujours `(void)` !',
        },
        {
          text: 'Une fonction `void` ne renvoie rien. Les autres doivent renvoyer une valeur sur **tous** les chemins : sinon, utiliser le résultat est un comportement indéfini. `-Wall` te le signale (`-Wreturn-type`).',
        },
      ],
      questions: [
        {
          id: 'c-2-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int tripler(int x)
            {
                return 3 * x;
            }

            int main(void)
            {
                printf("%d", tripler(tripler(2)));
                return 0;
            }
          `,
          choices: ['18', '6', '12', '9'], answer: 0,
          explain: 'L’appel intérieur est évalué d’abord : `tripler(2)` vaut 6, puis `tripler(6)` vaut **18**.',
          verify: { expect: '18' },
        },
        {
          id: 'c-2-1-b', type: 'choice',
          prompt: 'Pourquoi ce programme ne compile-t-il pas avec gcc 14 ?',
          code: c`
            #include <stdio.h>

            int main(void)
            {
                printf("%d\n", doubler(21));
                return 0;
            }

            static int doubler(int x)
            {
                return 2 * x;
            }
          `,
          choices: [
            '`doubler` est appelée avant d’être déclarée',
            '`printf` n’est pas déclarée',
            'Il manque `return 0;` dans `doubler`',
            '`doubler` devrait être `static`',
          ],
          answer: 0,
          explain: 'À la ligne 5, le compilateur ne connaît pas encore `doubler` : c’est une **déclaration implicite**, interdite depuis C99 et devenue une erreur dans gcc 14. Solution : un prototype `int doubler(int x);` avant `main`.',
          verify: { compileError: true },
        },
        {
          id: 'c-2-1-c', type: 'fill',
          prompt: 'Complète le prototype : `dire_bonjour` ne prend **aucun** paramètre.',
          code: c`
            static void dire_bonjour(___);

            int main(void)
            {
                dire_bonjour();
                return 0;
            }

            static void dire_bonjour(void)
            {
                printf("Ahoy !");
            }
          `,
          choices: ['void', 'int', 'char *', '...'], answer: 0,
          explain: '`(void)` déclare explicitement qu’il n’y a aucun paramètre. Avec `(int)` ou `(char *)`, l’appel `dire_bonjour()` manquerait d’un argument, et `(...)` seul n’est pas permis en C17.',
          verify: { expect: 'Ahoy !' },
        },
        {
          id: 'c-2-1-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int classer(int n)
            {
                if (n < 10)
                    return 1;
                if (n < 100)
                    return 2;
                return 3;
            }

            int main(void)
            {
                printf("%d%d%d", classer(5), classer(50), classer(500));
                return 0;
            }
          `,
          choices: ['123', '111', '122', '321'], answer: 0,
          explain: '`return` **quitte** la fonction immédiatement. 5 sort au premier test, 50 au second, 500 arrive jusqu’au `return 3` : **123**.',
          verify: { expect: '123' },
        },
        {
          id: 'c-2-1-e', type: 'choice',
          prompt: 'En C17, que signifie le prototype `int f();` ?',
          choices: [
            'Les paramètres de `f` ne sont pas précisés',
            '`f` ne prend aucun paramètre',
            '`f` prend un nombre variable de paramètres',
            'Ce n’est pas une déclaration valide',
          ],
          answer: 0,
          explain: 'Jusqu’à C17, des parenthèses vides signifient « paramètres non précisés » : le compilateur accepte alors `f(2, 3)` sans rien vérifier ! Pour dire « aucun paramètre », il faut `int f(void);` (C23 a enfin aligné `()` sur `(void)`).',
          verify: { program: 'int f();\nint main(void) { printf("%d", f(2, 3)); return 0; }\nint f(int a, int b) { return a + b; }', expect: '5' },
        },
        {
          id: 'c-2-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static int trouver_max3(int a, int b, int c)
            {
                int m = a;

                if (b > m)
                    m = b;
                if (c > m)
                    m = c;
                return m;
            }

            int main(void)
            {
                printf("%d", trouver_max3(4, 9, 2) - trouver_max3(1, 1, 1));
                return 0;
            }
          `,
          answer: ['8'],
          explain: '`trouver_max3(4, 9, 2)` vaut 9 et `trouver_max3(1, 1, 1)` vaut 1 : 9 − 1 = **8**.',
          verify: { expect: '8' },
        },
        {
          id: 'c-2-1-g', type: 'bug',
          prompt: 'Ce programme ne compile pas. Quelle ligne est fautive ?',
          code: c`
            static int calculer_aire(int l, int h)
            {
                return l * h;
            }

            int main(void)
            {
                int a = calculer_aire(3, 4, 5);

                printf("%d\n", a);
                return 0;
            }
          `,
          answer: 8,
          explain: '`calculer_aire` attend **deux** paramètres, on lui en donne trois : « too many arguments to function ». Grâce au prototype (ici la définition placée avant `main`), le compilateur vérifie chaque appel.',
          verify: { compileError: true, fix: '    int a = calculer_aire(3, 4);', expect: '12' },
        },
      ],
    },
    {
      id: '2-2',
      name: 'Passage par valeur',
      goal: 4,
      monsters: ['c_copy', 'c_static', 'c_copy'],
      lesson: [
        {
          text: 'En C, les arguments sont **toujours** passés par valeur : la fonction reçoit une **copie**. La modifier ne change rien chez l’appelant. Ici, `plonger` ajoute 100 à **sa copie** : `p` vaut toujours 10.',
          code: c`
            static void plonger(int prof)
            {
                prof += 100;
            }

            int main(void)
            {
                int p = 10;

                plonger(p);
                printf("%d\n", p);
                return 0;
            }
          `,
          out: '10',
        },
        {
          text: 'Pour modifier une variable de l’appelant, on passe son **adresse** (`&p`), et la fonction écrit à travers le pointeur (`*prof`). On explorera les pointeurs dans l’Épave, plus bas.',
          code: c`
            static void plonger(int *prof)
            {
                *prof += 100;
            }
            // plonger(&p);  ->  p vaut 110
          `,
        },
        {
          text: 'Une `struct` passée en argument est copiée **entièrement**, même si elle est énorme. Un tableau, lui, n’est jamais copié : il est converti en **pointeur** vers son premier élément. Ici, la boucle modifie **le vrai tableau** de l’appelant !',
          code: c`
            static void remettre_a_zero(int t[], size_t n)
            {
                for (size_t i = 0; i < n; i++)
                    t[i] = 0;
            }
          `,
        },
        {
          text: 'Dans l’autre sens, `return` **copie** le résultat vers l’appelant : on peut même renvoyer une `struct` entière.',
        },
      ],
      questions: [
        {
          id: 'c-2-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void ajoute(int x)
            {
                x = x + 5;
                printf("%d ", x);
            }

            int main(void)
            {
                int n = 1;

                ajoute(n);
                printf("%d", n);
                return 0;
            }
          `,
          choices: ['6 1', '6 6', '1 1', '5 1'], answer: 0,
          explain: '`ajoute` modifie sa **copie** : elle affiche 6, mais le `n` de `main` vaut toujours 1.',
          verify: { expect: '6 1' },
        },
        {
          id: 'c-2-2-b', type: 'fill',
          prompt: 'Complète pour que le programme affiche `42`.',
          code: c`
            static void doubler_valeur(int *p)
            {
                ___ = *p * 2;
            }

            int main(void)
            {
                int v = 21;

                doubler_valeur(&v);
                printf("%d", v);
                return 0;
            }
          `,
          choices: ['*p', 'p', '&p', 'v'], answer: 0,
          explain: '`*p` désigne la variable **pointée** (ici `v`). Écrire dans `p` changerait l’adresse elle-même (et gcc refuse de ranger un `int` dans un pointeur), `&p` n’est pas modifiable, et `v` n’existe pas dans la fonction.',
          verify: { expect: '42' },
        },
        {
          id: 'c-2-2-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void remplir(int t[3])
            {
                t[0] = 9;
            }

            int main(void)
            {
                int a[3] = {1, 2, 3};

                remplir(a);
                printf("%d%d%d", a[0], a[1], a[2]);
                return 0;
            }
          `,
          choices: ['923', '123', '900', '999'], answer: 0,
          explain: 'Un tableau n’est **jamais** copié : `remplir` reçoit l’adresse de `a[0]`, et écrit donc directement dans le tableau de `main`.',
          verify: { expect: '923' },
        },
        {
          id: 'c-2-2-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct pt {
                int x;
                int y;
            };

            static void bouger(struct pt p)
            {
                p.x = 100;
            }

            int main(void)
            {
                struct pt a = {1, 2};

                bouger(a);
                printf("%d %d", a.x, a.y);
                return 0;
            }
          `,
          choices: ['1 2', '100 2', '100 100', '0 0'], answer: 0,
          explain: 'Contrairement aux tableaux, une `struct` est copiée **en entier** : `bouger` modifie sa copie, pas `a`. Pour modifier `a`, il faudrait passer `&a`. **Hors norme Epitech** (C-F7) : la norme impose de passer les structures **par pointeur**. Cette copie est justement le piège à connaître !',
          verify: { expect: '1 2' },
        },
        {
          id: 'c-2-2-e', type: 'bug',
          prompt: 'Ce programme affiche `42` au lieu de `0`. Quelle ligne est fautive ?',
          code: c`
            static void remettre_a_zero(int *compteur)
            {
                compteur = 0;
            }

            int main(void)
            {
                int c = 42;

                remettre_a_zero(&c);
                printf("%d\n", c);
                return 0;
            }
          `,
          answer: 3,
          explain: '`compteur = 0` remet à `NULL` la **copie locale du pointeur** : la variable pointée n’est pas touchée. Il faut écrire à travers le pointeur : `*compteur = 0;`.',
          verify: { fix: '    *compteur = 0;', expect: '0' },
        },
        {
          id: 'c-2-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct duo {
                int a;
                int b;
            };

            static struct duo inverser(struct duo d)
            {
                struct duo r = {d.b, d.a};

                return r;
            }

            int main(void)
            {
                struct duo d = {3, 8};
                struct duo x = inverser(d);

                printf("%d%d", x.a, x.b);
                return 0;
            }
          `,
          answer: ['83'],
          explain: '`(struct duo){ 3, 8 }` est un **littéral composé** (C99) : une struct temporaire. `inverser` renvoie une copie avec les champs échangés : `a` vaut 8 et `b` vaut 3. **Hors norme Epitech** (C-F7) : une structure passée par copie. Dans tes projets, passe un pointeur (`const struct duo *d`).',
          verify: { expect: '83' },
        },
        {
          id: 'c-2-2-g', type: 'choice',
          prompt: 'Que reçoit `void f(int t[100])` quand on lui passe un tableau ?',
          choices: [
            'Un pointeur vers son premier élément',
            'Une copie des 100 éléments',
            'Une copie des 100 premiers éléments seulement',
            'Le tableau et sa taille',
          ],
          answer: 0,
          explain: 'Le `100` est purement décoratif : un paramètre tableau est **réécrit** en pointeur (`int *t`). Preuve : `sizeof(t)` vaut 8 dans la fonction (la taille d’un pointeur), et gcc t’avertit avec `-Wsizeof-array-argument`.',
          verify: { program: 'void f(int t[100])\n{\n    printf("%zu", sizeof(t));\n}\n\nint main(void)\n{\n    int a[100] = {0};\n    f(a);\n    return 0;\n}', expect: '8' },
        },
      ],
    },
    {
      id: '2-3',
      name: 'Portée et static',
      goal: 4,
      monsters: ['c_static', 'c_stack', 'c_static'],
      lesson: [
        {
          text: 'Une variable déclarée dans un bloc `{ }` (ou dans un `for`) n’existe que là : c’est sa **portée**. Elle peut **masquer** une variable du même nom à l’extérieur : dans la boucle, `x` désigne le `x` du `for`.',
          code: c`
            int x = 1;

            for (int x = 2; x < 3; x++)
                printf("%d\n", x);
            printf("%d\n", x);
          `,
          out: '2\n1',
        },
        {
          text: 'Une variable locale `static` est créée **une seule fois** et garde sa valeur d’un appel à l’autre, comme une perle dans son huître. La ligne `static int n = 0;` n’est exécutée **qu’une fois**. **Hors norme Epitech** (C-G4) : une variable `static` compte comme une globale, interdite dans tes projets. Il faut savoir la lire !',
          code: c`
            static int compter(void)
            {
                static int n = 0;

                n++;
                return n;
            }

            // compter() renvoie 1, puis 2, puis 3...
          `,
        },
        {
          text: 'Les variables **globales** et `static` vivent pendant tout le programme et valent **0** par défaut (les locales ordinaires, elles, contiennent n’importe quoi). Une globale ou une fonction `static` n’est visible que dans **son fichier** ; `extern` déclare une globale définie ailleurs.',
        },
        {
          text: 'Danger : une locale **meurt** à la fin de sa fonction. Renvoyer son adresse donne un pointeur vers une zone morte. Le Calmar de Pile adore ça ! gcc prévient : *function returns address of local variable*.',
          code: c`
            static int *renvoyer_locale(void)
            {
                int local = 42;

                return &local;
            }
          `,
        },
      ],
      questions: [
        {
          id: 'c-2-3-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int compter(void)
            {
                static int n = 10;

                n++;
                return n;
            }

            int main(void)
            {
                compter();
                compter();
                printf("%d", compter());
                return 0;
            }
          `,
          choices: ['13', '11', '10', '3'], answer: 0,
          explain: '`n` est initialisée à 10 **une seule fois**, puis garde sa valeur : 11, 12, puis **13** au troisième appel. **Hors norme Epitech** (C-G4) : une variable `static` compte comme une globale, interdite dans tes projets. Il faut savoir la lire !',
          verify: { expect: '13' },
        },
        {
          id: 'c-2-3-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int x = 5;

            static void changer_x(void)
            {
                int x = 7;

                x++;
            }

            int main(void)
            {
                changer_x();
                printf("%d", x);
                return 0;
            }
          `,
          choices: ['5', '8', '7', '6'], answer: 0,
          explain: 'Dans `changer_x`, le `x` local **masque** la globale : c’est lui qui passe à 8, puis disparaît. La globale vaut toujours **5**. **Hors norme Epitech** (C-G4) : une variable globale modifiable. Ici, c’est le sujet de la question !',
          verify: { expect: '5' },
        },
        {
          id: 'c-2-3-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int g;

            int main(void)
            {
                static int s;

                g += 2;
                s += g;
                printf("%d %d", g, s);
                return 0;
            }
          `,
          choices: ['2 2', '2 0', '(valeurs aléatoires)', '0 2'], answer: 0,
          explain: 'Les variables à durée de vie **statique** (globales et `static`) sont initialisées à **0** si on ne précise rien. Une locale ordinaire non initialisée, elle, aurait une valeur indéterminée. **Hors norme Epitech** (C-G4) : la globale `g` et la `static` `s` sont interdites dans tes projets, mais leur valeur par défaut est à connaître.',
          verify: { expect: '2 2' },
        },
        {
          id: 'c-2-3-d', type: 'bug',
          prompt: 'Ce programme lit une zone mémoire morte. Quelle ligne est fautive ?',
          code: c`
            static int *creer(void)
            {
                static int a = 1;
                int b = 2;

                return &b;
            }

            int main(void)
            {
                int *p = creer();

                printf("%d\n", *p);
                return 0;
            }
          `,
          answer: 6,
          explain: '`b` est une locale **automatique** : elle disparaît dès que `creer` se termine, et `p` pointe dans le vide (gcc remplace même l’adresse par `NULL` pour que ça plante vite). `a`, déclarée `static`, survit : on peut renvoyer `&a`. **Hors norme Epitech** (C-G4) : renvoyer l’adresse d’une `static` marche, mais la norme interdit ce genre de variable : dans un projet, on ferait plutôt un `malloc`.',
          verify: { sanitize: true, fix: '    return &a;', expect: '1' },
        },
        {
          id: 'c-2-3-e', type: 'fill',
          prompt: 'Complète pour que la fonction compte ses appels (le programme affiche `3`).',
          code: c`
            static int compter_appels(void)
            {
                ___ int n = 0;

                n++;
                return n;
            }

            int main(void)
            {
                compter_appels();
                compter_appels();
                printf("%d", compter_appels());
                return 0;
            }
          `,
          choices: ['static', 'extern', 'const', 'auto'], answer: 0,
          explain: 'Avec `static`, `n` est initialisée une seule fois et survit entre les appels. `auto` (le défaut) la recréerait à 0 à chaque appel, `const` interdirait `n++`, et une déclaration `extern` ne peut pas avoir d’initialiseur dans une fonction. **Hors norme Epitech** (C-G4) : une variable `static` compte comme une globale, interdite dans tes projets. Il faut savoir la lire !',
          verify: { expect: '3' },
        },
        {
          id: 'c-2-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            int total = 0;

            static void ajoute(int v)
            {
                total += v;
            }

            int main(void)
            {
                for (int i = 1; i <= 4; i++)
                    ajoute(i);
                printf("%d", total);
                return 0;
            }
          `,
          answer: ['10'],
          explain: '`total` est une globale : toutes les fonctions partagent **la même**. 1 + 2 + 3 + 4 = **10**. **Hors norme Epitech** (C-G4) : la globale `total`. Dans tes projets, on passerait un pointeur vers le total.',
          verify: { expect: '10' },
        },
        {
          id: 'c-2-3-g', type: 'choice',
          prompt: 'Que signifie `static` devant une **fonction** définie dans un fichier `.c` ?',
          choices: [
            'Elle n’est visible que dans ce fichier',
            'Ses variables locales gardent leur valeur',
            'Elle ne peut être appelée qu’une fois',
            'Elle est évaluée à la compilation',
          ],
          answer: 0,
          explain: 'Pour une fonction (ou une globale), `static` signifie **liaison interne** : le nom reste privé au fichier, invisible pour l’éditeur de liens. C’est l’équivalent C d’une fonction « privée ».',
        },
      ],
    },
    {
      id: '2-4',
      name: 'Récursion',
      goal: 4,
      monsters: ['c_stack', 'c_copy', 'c_stack'],
      lesson: [
        {
          text: 'Une fonction **récursive** s’appelle elle-même. Il lui faut un **cas de base** qui arrête la descente, sinon elle plonge à l’infini. Ici, le cas de base est `n <= 1`.',
          code: c`
            static int calculer_factorielle(int n)
            {
                if (n <= 1)
                    return 1;
                return n * calculer_factorielle(n - 1);
            }

            // calculer_factorielle(5) = 5 * 4 * 3 * 2 * 1 = 120
          `,
        },
        {
          text: 'Chaque appel a ses **propres** variables locales, empilées sur la **pile d’appels**. Trop d’appels imbriqués, et la pile déborde : *stack overflow* !',
        },
        {
          text: 'L’ordre compte : ce qu’on fait **avant** l’appel récursif se passe en descendant, ce qu’on fait **après** se passe en remontant.',
          code: c`
            static void afficher_aller_retour(int n)
            {
                if (n == 0)
                    return;
                printf("%d ", n);
                afficher_aller_retour(n - 1);
                printf("%d ", n);
            }

            // afficher_aller_retour(3) affiche : 3 2 1 1 2 3
          `,
        },
        {
          text: 'Deux fonctions peuvent aussi s’appeler l’une l’autre : c’est la récursion **croisée**. Un prototype permet alors à la première de connaître la seconde.',
        },
      ],
      questions: [
        {
          id: 'c-2-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int calculer_somme(int n)
            {
                if (n == 0)
                    return 0;
                return n + calculer_somme(n - 1);
            }

            int main(void)
            {
                printf("%d", calculer_somme(4));
                return 0;
            }
          `,
          choices: ['10', '4', '24', '0'], answer: 0,
          explain: '`calculer_somme(4)` = 4 + `calculer_somme(3)` = 4 + 3 + 2 + 1 + `calculer_somme(0)` = **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'c-2-4-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void afficher_remontee(int n)
            {
                if (n == 0)
                    return;
                afficher_remontee(n - 1);
                printf("%d", n);
            }

            int main(void)
            {
                afficher_remontee(3);
                return 0;
            }
          `,
          choices: ['123', '321', '3210', '0123'], answer: 0,
          explain: 'Le `printf` est **après** l’appel récursif : on descend jusqu’à `afficher_remontee(0)` sans rien afficher, puis chaque appel affiche son `n` en remontant : 1, 2, 3.',
          verify: { expect: '123' },
        },
        {
          id: 'c-2-4-c', type: 'fill',
          prompt: 'Complète le cas de base : le programme doit afficher `32`.',
          code: c`
            static int calculer_puissance(int b, int e)
            {
                if (e == 0)
                    return ___;
                return b * calculer_puissance(b, e - 1);
            }

            int main(void)
            {
                printf("%d", calculer_puissance(2, 5));
                return 0;
            }
          `,
          choices: ['1', '0', 'b', 'e'], answer: 0,
          explain: 'Un nombre à la puissance 0 vaut **1**, l’élément neutre de la multiplication. Avec 0, tout le produit s’effondrerait à 0 ; avec `b`, on aurait une multiplication de trop (64).',
          verify: { expect: '32' },
        },
        {
          id: 'c-2-4-d', type: 'bug',
          prompt: 'Ce programme finit en *stack overflow*. Quelle ligne est fautive ?',
          code: c`
            static int compte_chiffres(int n)
            {
                if (n < 10)
                    return 1;
                return 1 + compte_chiffres(n);
            }

            int main(void)
            {
                printf("%d\n", compte_chiffres(1234));
                return 0;
            }
          `,
          answer: 5,
          explain: 'L’appel récursif repasse **le même** `n` : on ne se rapproche jamais du cas de base, et la pile explose. Il faut enlever un chiffre à chaque appel : `compte_chiffres(n / 10)`.',
          verify: { sanitize: true, fix: '    return 1 + compte_chiffres(n / 10);', expect: '4' },
        },
        {
          id: 'c-2-4-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int calculer_fib(int n)
            {
                return n < 2 ? n : calculer_fib(n - 1) + calculer_fib(n - 2);
            }

            int main(void)
            {
                for (int i = 0; i < 7; i++)
                    printf("%d ", calculer_fib(i));
                return 0;
            }
          `,
          choices: ['0 1 1 2 3 5 8', '1 1 2 3 5 8 13', '0 1 2 3 5 8 13', '1 2 3 5 8 13 21'], answer: 0,
          explain: '`calculer_fib(0)` = 0 et `calculer_fib(1)` = 1, puis chaque terme est la somme des deux précédents. Attention : cette version recalcule les mêmes valeurs des milliers de fois (complexité exponentielle) !',
          verify: { expect: '0 1 1 2 3 5 8' },
        },
        {
          id: 'c-2-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static int est_impair(int n);

            static int est_pair(int n)
            {
                return n == 0 ? 1 : est_impair(n - 1);
            }

            static int est_impair(int n)
            {
                return n == 0 ? 0 : est_pair(n - 1);
            }

            int main(void)
            {
                printf("%d%d", est_pair(4), est_pair(7));
                return 0;
            }
          `,
          answer: ['10'],
          explain: 'Récursion croisée : `est_pair` et `est_impair` se renvoient la balle en enlevant 1 à chaque fois. 4 est pair (1), 7 ne l’est pas (0). Sans le prototype de `est_impair`, `est_pair` ne compilerait pas.',
          verify: { expect: '10' },
        },
        {
          id: 'c-2-4-g', type: 'order',
          prompt: 'Remets ce programme dans l’ordre : il doit afficher `10`, la somme des chiffres de 1234.',
          lines: lines`
            static int additionner_chiffres(int n)
            {
                if (n < 10)
                    return n;
                return n % 10 + additionner_chiffres(n / 10);
            }

            int main(void)
            {
                printf("%d", additionner_chiffres(1234));
                return 0;
            }
          `,
          explain: 'La fonction d’abord (ou au moins son prototype), car `main` l’appelle. Dedans : le **cas de base** (un seul chiffre), puis « dernier chiffre + somme des autres ».',
          verify: { expect: '10' },
        },
      ],
    },
    {
      id: '2-B',
      name: 'Le Serpent de Pile',
      goal: 6,
      monsters: ['c_serpent'],
      boss: {
        taunt: [
          'Un anneau par appel. Tu entendsss ? Je viens encore d’en poser un.',
          'On m’a dit de m’arrêter à zéro. Personne ne l’a **écrit**. Alors je dessscends : moins un, moins deux…',
        ],
        defeat: ['`if (n == 0)`… C’était donc sssi court.', 'Je me déroule. Le dernier posé part le premier.'],
      },
      lesson: [
        {
          text: 'Le Serpent de Pile se nourrit des récursions sans fin et des variables mal rangées. Retiens bien : chaque appel empile un **cadre** (paramètres, variables locales, adresse de retour).',
        },
        {
          text: 'Toute récursion peut s’écrire avec une boucle, souvent plus économe en pile. Par exemple, la somme `1 + … + n` en itératif :',
          code: c`
            static int calculer_somme(int n)
            {
                int s = 0;

                for (int i = 1; i <= n; i++)
                    s += i;
                return s;
            }
          `,
        },
        {
          text: 'Et rappelle-toi : `static` garde une valeur entre les appels, les paramètres sont des **copies**, et l’adresse d’une locale ne survit pas à sa fonction. À l’attaque !',
        },
      ],
      questions: [
        {
          id: 'c-2-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int mesurer_profondeur(int n)
            {
                static int appels = 0;

                appels++;
                if (n > 0)
                    mesurer_profondeur(n - 1);
                return appels;
            }

            int main(void)
            {
                printf("%d", mesurer_profondeur(3));
                return 0;
            }
          `,
          choices: ['4', '1', '3', '0'], answer: 0,
          explain: 'Les 4 appels (3, 2, 1, 0) partagent **le même** `appels`, qui atteint 4. Quand l’appel de départ fait son `return`, il renvoie donc 4. **Hors norme Epitech** (C-G4) : une variable `static` compte comme une globale, interdite dans tes projets. Il faut savoir la lire !',
          verify: { expect: '4' },
        },
        {
          id: 'c-2-b-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void zigzaguer(int n)
            {
                if (n == 0)
                    return;
                printf("%d", n);
                zigzaguer(n - 1);
                printf("%d", n);
            }

            int main(void)
            {
                zigzaguer(3);
                return 0;
            }
          `,
          choices: ['321123', '321', '123321', '32123'], answer: 0,
          explain: 'En descendant, chaque appel affiche son `n` (3, 2, 1). En remontant, chacun l’affiche une seconde fois, dans l’ordre inverse (1, 2, 3) : **321123**.',
          verify: { expect: '321123' },
        },
        {
          id: 'c-2-b-c', type: 'bug',
          prompt: 'Ce PGCD de 48 et 18 affiche `9` au lieu de `6`. Quelle ligne est fautive ?',
          code: c`
            static int calculer_pgcd(int a, int b)
            {
                if (b == 0)
                    return a;
                return calculer_pgcd(b, a / b);
            }

            int main(void)
            {
                printf("%d\n", calculer_pgcd(48, 18));
                return 0;
            }
          `,
          answer: 5,
          explain: 'L’algorithme d’Euclide utilise le **reste** : calculer_pgcd(a, b) = calculer_pgcd(b, a % b). Avec `/`, on calcule n’importe quoi : (48, 18) → (18, 2) → (2, 9) → (9, 0) → 9.',
          verify: { fix: '    return calculer_pgcd(b, a % b);', expect: '6' },
        },
        {
          id: 'c-2-b-d', type: 'fill',
          prompt: 'Complète cette factorielle itérative : le programme doit afficher `120`.',
          code: c`
            static int calculer_factorielle(int n)
            {
                int r = 1;

                while (n > 1)
                    r *= ___;
                return r;
            }

            int main(void)
            {
                printf("%d", calculer_factorielle(5));
                return 0;
            }
          `,
          choices: ['n--', '--n', 'n', '(n -= 2)'], answer: 0,
          explain: '`n--` vaut 5, puis 4, 3, 2 (et décrémente au passage) : r = 5 × 4 × 3 × 2 = 120. Avec `--n`, on multiplierait par 4, 3, 2, 1 (24). Avec `n` seul, la boucle ne s’arrêterait jamais ! **Hors norme Epitech** (C-L1) : `r *= n--` fait deux actions sur une ligne. Dans tes projets : `r *= n;` puis `n--;`.',
          verify: { expect: '120' },
        },
        {
          id: 'c-2-b-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void doubler_et_afficher(int n)
            {
                n = n * 2;
                if (n < 20)
                    doubler_et_afficher(n);
                printf("%d ", n);
            }

            int main(void)
            {
                doubler_et_afficher(3);
                return 0;
            }
          `,
          choices: ['24 12 6', '6 12 24', '24 24 24', '24'], answer: 0,
          explain: 'Chaque appel a **sa propre copie** de `n` : 6, puis 12, puis 24 (qui ne relance pas). On affiche en remontant : 24, puis 12, puis 6.',
          verify: { expect: '24 12 6' },
        },
        {
          id: 'c-2-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static int calculer_suite(int n)
            {
                if (n <= 0)
                    return 1;
                return calculer_suite(n - 1) + calculer_suite(n - 2);
            }

            int main(void)
            {
                printf("%d", calculer_suite(4));
                return 0;
            }
          `,
          answer: ['8'],
          explain: 'Construis de bas en haut : calculer_suite(0) = calculer_suite(−1) = 1, calculer_suite(1) = 2, calculer_suite(2) = 3, calculer_suite(3) = 5, calculer_suite(4) = **8**. C’est Fibonacci décalé !',
          verify: { expect: '8' },
        },
        {
          id: 'c-2-b-g', type: 'choice',
          prompt: 'Que contient le **cadre de pile** créé à chaque appel de fonction ?',
          choices: [
            'Les paramètres, les variables locales et l’adresse de retour',
            'Uniquement la valeur de retour',
            'Le code machine de la fonction',
            'Une copie des variables globales',
          ],
          answer: 0,
          explain: 'Chaque appel empile ses paramètres, ses variables locales automatiques et l’adresse où revenir. Le code, lui, existe en un seul exemplaire, et les globales vivent ailleurs (segments `.data`/`.bss`).',
        },
        {
          id: 'c-2-b-h', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void afficher_compteurs(void)
            {
                static int s = 0;
                int a = 0;

                s++;
                a++;
                printf("%d%d ", s, a);
            }

            int main(void)
            {
                for (int i = 0; i < 3; i++)
                    afficher_compteurs();
                return 0;
            }
          `,
          choices: ['11 21 31', '11 22 33', '11 11 11', '10 20 30'], answer: 0,
          explain: '`s` survit entre les appels (1, 2, 3), alors que `a` est recréée à 0 à chaque appel et vaut toujours 1 après `a++`. **Hors norme Epitech** (C-G4) : une variable `static` compte comme une globale, interdite dans tes projets. Il faut savoir la lire !',
          verify: { expect: '11 21 31' },
        },
      ],
    },
  ],
};
