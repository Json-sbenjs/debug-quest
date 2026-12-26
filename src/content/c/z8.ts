// −11 000 M — Fosse du Noyau : préprocesseur, pointeurs de fonction, qualificatifs, comportements indéfinis… et le Noyau.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z8: Zone = {
  id: 8,
  name: 'Fosse du Noyau',
  short: 'Le Noyau',
  tag: '−11 000 m',
  biome: 'trench',
  intro: 'Moins onze mille. **Fosse du Noyau**. Plus de lumière, sauf la sienne. Macros, pointeurs de fonction, `volatile`. Et le **comportement indéfini** : là où la norme se tait, il décide. Je reste sur la fréquence.',
  levels: [
    {
      id: '8-1',
      name: 'Le préprocesseur',
      goal: 4,
      monsters: ['c_macro', 'c_volatile', 'c_macro'],
      lesson: [
        {
          text: 'Avant la compilation, le **préprocesseur** traite les lignes en `#` : il inclut des fichiers et remplace les macros **textuellement**, sans rien comprendre au C.',
          code: c`
            #define PROFONDEUR_MAX 11000
            #define CARRE(x) ((x) * (x))
          `,
        },
        {
          text: 'Parenthèse tout ! Avec `#define CARRE(x) x * x`, l’appel `CARRE(1 + 2)` devient `1 + 2 * 1 + 2`, soit 5. Et une macro qui utilise deux fois son argument double aussi ses effets de bord : `CARRE(i++)` est un désastre.',
        },
        {
          text: '`#x` transforme un argument en chaîne, et `a ## b` colle deux morceaux en un seul identifiant. `__FILE__` et `__LINE__` donnent la position dans le source.',
          code: c`
            #define AFFICHE(v) printf(#v " = %d\n", v)

            int main(void)
            {
                AFFICHE(3 * 4);
                return 0;
            }
          `,
          out: '3 * 4 = 12',
        },
        {
          text: '`#if`, `#ifdef`, `#ifndef` compilent du code sous condition. Les **gardes d’inclusion** empêchent un `.h` d’être inclus deux fois. (La norme Epitech veut qu’on **indente** les directives imbriquées : `    #define` à l’intérieur du `#ifndef`.)',
          code: c`
            #ifndef PLONGEE_H_
                #define PLONGEE_H_

            /* ... contenu du header ... */

            #endif
          `,
        },
      ],
      questions: [
        {
          id: 'c-8-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            #define CARRE(x) x * x

            int main(void)
            {
                printf("%d", CARRE(1 + 2));
                return 0;
            }
          `,
          choices: ['5', '9', '6', '3'], answer: 0,
          explain: 'La macro remplace le **texte** : `CARRE(1 + 2)` devient `1 + 2 * 1 + 2`, et la multiplication passe d’abord : 1 + 2 + 2 = 5. Il fallait `((x) * (x))`.',
          verify: { expect: '5' },
        },
        {
          id: 'c-8-1-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            #define AFFICHE(v) printf(#v "=%d", v)

            int main(void)
            {
                AFFICHE(6 * 7);
                return 0;
            }
          `,
          choices: ['6 * 7=42', 'v=42', '42=42', '6*7=42'], answer: 0,
          explain: '`#v` transforme l’argument en chaîne, tel qu’il est écrit : `"6 * 7"`. Deux chaînes littérales côte à côte sont collées : `"6 * 7" "=%d"` devient `"6 * 7=%d"`.',
          verify: { expect: '6 * 7=42' },
        },
        {
          id: 'c-8-1-c', type: 'fill',
          prompt: 'Complète la macro : le programme doit afficher `10`.',
          code: c`
            #define DOUBLE(x) ___

            int main(void)
            {
                printf("%d", 100 / DOUBLE(4 + 1));
                return 0;
            }
          `,
          choices: ['((x) * 2)', 'x * 2', '(x * 2)', '(x) * 2'], answer: 0,
          explain: 'Il faut des parenthèses autour de **l’argument** ET autour du **résultat**. Sans les premières, `(x * 2)` calcule `4 + 1 * 2` ; sans les secondes, `(x) * 2` donne `100 / (4 + 1) * 2` = 40.',
          verify: { expect: '10' },
        },
        {
          id: 'c-8-1-d', type: 'bug',
          prompt: 'Ce code a un comportement indéfini. Quelle ligne est fautive ?',
          code: c`
            #define CARRE(x) ((x) * (x))

            int main(void)
            {
                int n = 3;
                int c = CARRE(n++);

                printf("%d\n", c);
                return 0;
            }
          `,
          answer: 6,
          explain: 'La macro **recopie** son argument : on obtient `((n++) * (n++))`, deux modifications de `n` sans point de séquence. Comportement indéfini (gcc : `-Wsequence-point`). Une fonction `static inline` n’aurait pas ce piège.',
          verify: { fix: '    int c = CARRE(n);', expect: '9' },
        },
        {
          id: 'c-8-1-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            #define NIVEAU 2

            int main(void)
            {
            #if NIVEAU > 1
                printf("profond");
            #else
                printf("surface");
            #endif
            #ifdef DEBUG
                printf(" [debug]");
            #endif
                return 0;
            }
          `,
          choices: ['profond', 'surface', 'profond [debug]', 'surface [debug]'], answer: 0,
          explain: '`#if` évalue des constantes **à la compilation** : seule la branche `profond` existe dans le programme compilé. `DEBUG` n’est pas défini (il faudrait `-DDEBUG`) : le bloc disparaît.',
          verify: { expect: 'profond' },
        },
        {
          id: 'c-8-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            #define VAR(n) var_##n

            int main(void)
            {
                int var_1 = 10;
                int var_2 = 32;

                printf("%d", VAR(1) + VAR(2));
                return 0;
            }
          `,
          answer: ['42'],
          explain: '`##` colle les morceaux : `VAR(1)` devient l’identifiant `var_1`, et `VAR(2)` devient `var_2`. 10 + 32 = **42**.',
          verify: { expect: '42' },
        },
        {
          id: 'c-8-1-g', type: 'choice',
          prompt: 'À quoi sert le trio `#ifndef PLONGEE_H` / `#define PLONGEE_H` / `#endif` dans un header ?',
          choices: [
            'À éviter que son contenu soit inclus deux fois',
            'À accélérer l’exécution du programme',
            'À créer une variable globale `PLONGEE_H`',
            'À rendre ses fonctions `static`',
          ],
          answer: 0,
          explain: 'À la première inclusion, `PLONGEE_H` n’existe pas : on le définit et on garde le contenu. À la seconde, `#ifndef` est faux et tout est sauté. Sans garde, une struct serait définie deux fois (« redefinition »).',
          verify: { program: '#ifndef PLONGEE_H\n#define PLONGEE_H\nstruct p { int x; };\n#endif\n#ifndef PLONGEE_H\n#define PLONGEE_H\nstruct p { int x; };\n#endif\n\nint main(void)\n{\n    struct p v = {1};\n    printf("%d", v.x);\n    return 0;\n}', expect: '1' },
        },
      ],
    },
    {
      id: '8-2',
      name: 'Pointeurs de fonction',
      goal: 4,
      monsters: ['c_fnptr', 'c_macro', 'c_fnptr'],
      lesson: [
        {
          text: 'Une fonction a aussi une adresse ! Un **pointeur de fonction** la stocke, et permet d’appeler la fonction plus tard. Ici, `f` pointe sur `calculer_carre`.',
          code: c`
            static int calculer_carre(int x)
            {
                return x * x;
            }

            int main(void)
            {
                int (*f)(int) = calculer_carre;

                printf("%d\n", f(5));
                return 0;
            }
          `,
          out: '25',
        },
        {
          text: 'Les parenthèses autour de `*f` sont indispensables : sans elles, `int *f(int)` déclare une fonction qui **renvoie** un `int *`. Un `typedef` rend tout plus lisible : `typedef int (*operation)(int, int);`.',
        },
        {
          text: 'Un tableau de pointeurs de fonction remplace un long `switch` : c’est une **table de dispatch**. Et passer une fonction en paramètre, c’est un **callback**, comme le comparateur de `qsort`.',
          code: c`
            static int comparer(const void *a, const void *b)
            {
                int x = *(const int *)a;
                int y = *(const int *)b;

                return (x > y) - (x < y);
            }

            // qsort(t, n, sizeof(t[0]), comparer);
          `,
        },
        {
          text: 'Attention : appeler une fonction via un pointeur `NULL`, ou via un pointeur d’un type incompatible, est un comportement indéfini.',
        },
      ],
      questions: [
        {
          id: 'c-8-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int ajoute(int a, int b)
            {
                return a + b;
            }

            static int multiplie(int a, int b)
            {
                return a * b;
            }

            int main(void)
            {
                int (*op)(int, int) = ajoute;
                int r = op(3, 4);

                op = multiplie;
                printf("%d %d", r, op(3, 4));
                return 0;
            }
          `,
          choices: ['7 12', '12 12', '7 7', '12 7'], answer: 0,
          explain: '`r` a été calculé quand `op` pointait sur `ajoute` (7). Ensuite `op` change de cible : le second appel exécute `multiplie` (12).',
          verify: { expect: '7 12' },
        },
        {
          id: 'c-8-2-b', type: 'fill',
          prompt: 'Complète la déclaration du pointeur de fonction : le programme doit afficher `21`.',
          code: c`
            static int tripler(int x)
            {
                return 3 * x;
            }

            int main(void)
            {
                int ___(int) = tripler;

                printf("%d", f(7));
                return 0;
            }
          `,
          choices: ['(*f)', '*f', 'f', '&f'], answer: 0,
          explain: '`int (*f)(int)` : `f` est un pointeur vers une fonction qui prend un `int` et renvoie un `int`. Sans parenthèses, `int *f(int)` déclarerait une **fonction**, qu’on ne peut pas initialiser comme une variable.',
          verify: { expect: '21' },
        },
        {
          id: 'c-8-2-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int soustraire(int a, int b)
            {
                return a - b;
            }

            static int additionner(int a, int b)
            {
                return a + b;
            }

            static int multiplier(int a, int b)
            {
                return a * b;
            }

            int main(void)
            {
                int (*ops[3])(int, int) = {additionner, soustraire, multiplier};
                int acc = 10;

                for (int i = 0; i < 3; i++)
                    acc = ops[i](acc, 2);
                printf("%d", acc);
                return 0;
            }
          `,
          choices: ['20', '16', '24', '10'], answer: 0,
          explain: 'La table appelle `additionner`, `soustraire`, puis `multiplier` (l’ordre du tableau, pas celui des définitions) : 10 + 2 = 12, 12 − 2 = 10, 10 × 2 = **20**.',
          verify: { expect: '20' },
        },
        {
          id: 'c-8-2-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int comparer_decroissant(const void *a, const void *b)
            {
                int x = *(const int *)a;
                int y = *(const int *)b;

                return (x < y) - (x > y);
            }

            int main(void)
            {
                int t[] = {3, 9, 1, 7};

                qsort(t, 4, sizeof(t[0]), comparer_decroissant);
                for (int i = 0; i < 4; i++)
                    printf("%d", t[i]);
                return 0;
            }
          `,
          choices: ['9731', '1379', '3917', '7931'], answer: 0,
          explain: 'Le comparateur renvoie un nombre positif quand `x < y` : `x` doit alors passer **après** `y`. Le tri est donc décroissant. (`(a < b) - (a > b)` évite le piège du débordement de `b - a`.)',
          verify: { expect: '9731' },
        },
        {
          id: 'c-8-2-e', type: 'bug',
          prompt: 'Ce programme appelle une action qui n’existe pas. Quelle ligne est fautive ?',
          code: c`
            static void nager(void)
            {
                printf("nage\n");
            }

            static void plonger(void)
            {
                printf("plonge\n");
            }

            int main(void)
            {
                void (*actions[])(void) = {nager, plonger};

                for (int i = 0; i <= 2; i++)
                    actions[i]();
                return 0;
            }
          `,
          answer: 15,
          explain: 'Le tableau ne contient que 2 actions, mais la boucle va jusqu’à l’indice 2 : on lit une case hors du tableau… et on saute à une adresse au hasard ! La borne doit être `i < 2`.',
          verify: { sanitize: true, fix: '    for (int i = 0; i < 2; i++)', expect: 'nage\nplonge' },
        },
        {
          id: 'c-8-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            typedef int (*op_t)(int);

            static int incrementer(int x)
            {
                return x + 1;
            }

            static int doubler(int x)
            {
                return x * 2;
            }

            static op_t choisir(char c)
            {
                return c == '+' ? incrementer : doubler;
            }

            int main(void)
            {
                printf("%d", choisir('*')(choisir('+')(4)));
                return 0;
            }
          `,
          answer: ['10'],
          explain: '`choisir` **renvoie une fonction**, qu’on appelle aussitôt. Dedans : `choisir(\'+\')` donne `incrementer`, et `incrementer(4)` = 5. Puis `choisir(\'*\')` donne `doubler`, et `doubler(5)` = **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'c-8-2-g', type: 'choice',
          prompt: 'Que déclare `int *f(int);` ?',
          choices: [
            'Une fonction qui prend un `int` et renvoie un `int *`',
            'Un pointeur vers une fonction qui renvoie un `int`',
            'Un tableau de pointeurs sur `int`',
            'Une erreur de syntaxe',
          ],
          answer: 0,
          explain: 'Les parenthèses d’appel `(int)` sont prioritaires sur l’étoile : `f` est une **fonction**, et l’étoile se rattache au type de retour. Pour un pointeur de fonction, il faut `int (*f)(int);`.',
          verify: { program: 'int g = 7;\nint *f(int x);\n\nint *f(int x)\n{\n    (void)x;\n    return &g;\n}\n\nint main(void)\n{\n    printf("%d", *f(0));\n    return 0;\n}', expect: '7' },
        },
      ],
    },
    {
      id: '8-3',
      name: 'Qualificatifs',
      goal: 4,
      monsters: ['c_volatile', 'c_fnptr', 'c_volatile'],
      lesson: [
        {
          text: '`const` promet qu’on ne modifiera pas une valeur **à travers ce nom**. Un paramètre `const char *` dit à l’appelant : « je ne toucherai pas à ta chaîne ».',
        },
        {
          text: 'Les sens de `static` : dans une fonction, une variable qui **survit** entre les appels ; devant une globale ou une fonction, une visibilité limitée **au fichier**. `extern` déclare une variable définie ailleurs. **Hors norme Epitech** (C-G4) : une variable globale modifiable comme `score` est interdite dans tes projets, mais `extern` est à connaître.',
          code: c`
            // joueur.c
            int score = 0;      // définition
            // main.c
            extern int score;   // déclaration : « elle existe quelque part »
          `,
        },
        {
          text: '`volatile` dit au compilateur : « cette variable peut changer dans ton dos » (registre matériel, gestionnaire de signal). Il doit la relire à chaque accès, sans optimiser. Ce n’est **pas** un outil de synchronisation entre threads !',
        },
        {
          text: 'Enfin, `register` interdit de prendre l’adresse d’une variable (pour le reste, les compilateurs l’ignorent), et `inline` suggère d’insérer le corps d’une petite fonction à l’endroit de l’appel.',
        },
      ],
      questions: [
        {
          id: 'c-8-3-a', type: 'bug',
          prompt: 'Cette fonction doit modifier la chaîne, mais le programme ne compile pas. Quelle ligne faut-il corriger ?',
          code: c`
            static void mettre_majuscule_initiale(const char *s)
            {
                s[0] = s[0] - 'a' + 'A';
            }

            int main(void)
            {
                char mot[] = "ohe";

                mettre_majuscule_initiale(mot);
                printf("%s\n", mot);
                return 0;
            }
          `,
          answer: 1,
          explain: 'Le prototype promet de ne **pas** modifier la chaîne (`const char *`), alors que c’est le but de la fonction : l’écriture de la ligne 3 est refusée (« assignment of read-only location »). Le `const` n’a rien à faire là : `static void mettre_majuscule_initiale(char *s)`.',
          verify: { compileError: true, fix: 'static void mettre_majuscule_initiale(char *s)', expect: 'Ohe' },
        },
        {
          id: 'c-8-3-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            extern int compteur;

            static void avancer(void)
            {
                compteur += 2;
            }

            int compteur = 40;

            int main(void)
            {
                avancer();
                printf("%d", compteur);
                return 0;
            }
          `,
          choices: ['42', '2', '40', 'Erreur d’édition de liens'], answer: 0,
          explain: 'La déclaration `extern` annonce la variable, ce qui permet à `avancer` de l’utiliser ; sa **définition** (avec la valeur 40) vient plus bas. Il n’y a qu’une seule variable : 40 + 2 = 42. **Hors norme Epitech** (C-G4) : la globale `compteur`. Dans tes projets, elle serait interdite : c’est ici le sujet de la question.',
          verify: { expect: '42' },
        },
        {
          id: 'c-8-3-c', type: 'fill',
          prompt: 'Complète le type du paramètre : le programme doit afficher `5`.',
          code: c`
            static size_t compter_a(___s)
            {
                size_t n = 0;

                for (; *s; s++)
                    if (*s == 'a')
                        n++;
                return n;
            }

            int main(void)
            {
                printf("%zu", compter_a("abracadabra"));
                return 0;
            }
          `,
          choices: ['const char *', 'char *const ', 'const char *const ', 'char '], answer: 0,
          explain: 'La fonction lit la chaîne sans la modifier (`const char`), mais elle **déplace** son pointeur (`s++`) : le pointeur lui-même ne doit pas être `const`. `char *const` et `const char *const` interdisent `s++`.',
          verify: { expect: '5' },
        },
        {
          id: 'c-8-3-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int n = 1;

            static int donner_suivant(void)
            {
                static int n = 10;

                return n++;
            }

            int main(void)
            {
                int a = donner_suivant();
                int b = donner_suivant();

                printf("%d %d %d", a, b, n);
                return 0;
            }
          `,
          choices: ['10 11 1', '10 11 12', '1 2 3', '10 10 1'], answer: 0,
          explain: 'Deux variables différentes ! Dans `donner_suivant`, le `n` local statique masque la globale : il vaut 10, puis 11 (`n++` renvoie l’ancienne valeur). La globale `n`, elle, vaut toujours 1. **Hors norme Epitech** (C-G4 et C-L1) : deux variables `static` et un `return n++`. À savoir lire, pas à écrire !',
          verify: { expect: '10 11 1' },
        },
        {
          id: 'c-8-3-e', type: 'choice',
          prompt: 'Quand faut-il déclarer une variable `volatile` ?',
          choices: [
            'Quand elle peut changer hors du flot du programme (matériel, signal)',
            'Pour la rendre visible depuis tous les fichiers',
            'Pour que ses accès soient plus rapides',
            'Pour protéger ses accès entre plusieurs threads',
          ],
          answer: 0,
          explain: '`volatile` interdit au compilateur de garder la valeur en cache dans un registre : chaque lecture relit la mémoire. Utile pour un registre matériel ou un drapeau modifié par un signal. Pour les threads, il faut `<stdatomic.h>` ou des verrous.',
        },
        {
          id: 'c-8-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            const int paliers[] = {10, 80, 300, 700};
            int total = 0;

            for (const int *p = paliers; p < paliers + 4; p += 2)
                total += *p;
            printf("%d", total);
          `,
          answer: ['310'],
          explain: 'On saute de deux en deux : `paliers[0]` (10) puis `paliers[2]` (300). Le pointeur vers `const` peut avancer librement : c’est la valeur pointée qui est protégée.',
          verify: { expect: '310' },
        },
        {
          id: 'c-8-3-g', type: 'choice',
          prompt: 'Lequel de ces codes ne compile **pas** ?',
          choices: [
            '`register int r = 1; int *p = &r;`',
            '`static int s = 1; int *p = &s;`',
            '`const int c = 1; const int *p = &c;`',
            '`volatile int v = 1; volatile int *p = &v;`',
          ],
          answer: 0,
          explain: 'En C, on n’a pas le droit de prendre l’adresse d’une variable `register` (« address of register variable requested »). Les trois autres sont corrects : le pointeur garde bien les qualificatifs de la variable.',
          verify: { program: 'register int r = 1;\nint *p = &r;\nprintf("%d", *p);', compileError: true },
        },
      ],
    },
    {
      id: '8-4',
      name: 'Comportements indéfinis',
      goal: 4,
      monsters: ['c_seqpt', 'c_volatile', 'c_seqpt'],
      lesson: [
        {
          text: 'Bienvenue au fond de la fosse : le royaume du **comportement indéfini** (UB). Quand la norme dit « indéfini », le programme peut faire **n’importe quoi** : planter, marcher… ou marcher seulement sans optimisation.',
        },
        {
          text: 'Les grands classiques : débordement d’un entier signé, accès hors d’un tableau, pointeur nul ou pendant, variable non initialisée, décalage trop grand, chaîne littérale modifiée… et une variable modifiée deux fois sans **point de séquence**. Les deux dernières lignes sont des **comportements indéfinis** : `i` modifié deux fois, puis lu et modifié sans ordre défini. (Et bien sûr, hors norme Epitech !)',
          code: c`
            int i = 1;
            int t[3];

            i = i++ + 1;
            t[i] = i++;
          `,
        },
        {
          text: 'À distinguer : le comportement **non spécifié** (l’ordre d’évaluation des arguments de `f(a(), b())` n’est pas fixé, mais c’est l’un des ordres possibles) et le comportement **défini par l’implémentation** (taille d’un `int`, signe de `char`), que le compilateur documente.',
        },
        {
          text: 'Le compilateur suppose que l’UB n’arrive **jamais**, et optimise en conséquence. Tes meilleurs alliés : `-Wall -Wextra`, `-fsanitize=address,undefined`, et valgrind.',
        },
      ],
      questions: [
        {
          id: 'c-8-4-a', type: 'choice',
          prompt: 'Lequel de ces codes est un **comportement indéfini** ?',
          choices: ['`i = i++ + 1;`', '`i = i + 1;`', '`i += 1, i += 1;`', '`j = i++ + 1;`'], answer: 0,
          explain: '`i = i++ + 1` modifie `i` deux fois (par `++` et par `=`) sans point de séquence entre les deux. Les autres sont bien définis : la virgule est un point de séquence, et `j = i++ + 1` ne modifie `i` qu’une fois.',
        },
        {
          id: 'c-8-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int i = 1;

            i += 1, i *= 3;
            printf("%d", i);
          `,
          choices: ['6', '4', '3', 'indéfini'], answer: 0,
          explain: 'L’opérateur virgule est un **point de séquence** : `i += 1` est terminé avant `i *= 3`. (1 + 1) × 3 = 6, parfaitement défini. **Hors norme Epitech** (C-L1) : deux instructions sur une ligne grâce à la virgule. Dans tes projets : une ligne par instruction.',
          verify: { expect: '6' },
        },
        {
          id: 'c-8-4-c', type: 'bug',
          prompt: 'Cette boucle déborde un `int`. Quelle ligne est fautive ?',
          code: c`
            int n = INT_MAX - 2;
            int tours = 0;

            for (int i = n; i <= INT_MAX; i++)
                tours++;
            printf("%d\n", tours);
          `,
          answer: 4,
          explain: '`i <= INT_MAX` est **toujours** vrai : quand `i` vaut `INT_MAX`, `i++` déborde (comportement indéfini), et la boucle ne s’arrête jamais. gcc peut même en faire une boucle infinie à l’optimisation. Avec `i < INT_MAX`, on fait 2 tours.',
          verify: { sanitize: true, fix: 'for (int i = n; i < INT_MAX; i++)', expect: '2' },
        },
        {
          id: 'c-8-4-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int i = 0;
            int a = (i++ == 0) && (i++ == 1);

            printf("%d %d", a, i);
          `,
          choices: ['1 2', '0 1', '1 1', 'indéfini'], answer: 0,
          explain: '`&&` est un point de séquence : le premier `i++` est terminé (i vaut 1) avant d’évaluer le second. Les deux comparaisons sont vraies, et `i` finit à 2. Bien défini ! **Hors norme Epitech** (C-L1) : des `i++` au milieu d’une expression.',
          verify: { expect: '1 2' },
        },
        {
          id: 'c-8-4-e', type: 'bug',
          prompt: 'Ce code plante. Quelle ligne est fautive ?',
          code: c`
            char *phrase = "corail rouge";
            char *mot = strtok(phrase, " ");

            printf("%s\n", mot);
          `,
          answer: 1,
          explain: '`strtok` **modifie** sa chaîne : il remplace le séparateur par un `\'\\0\'`. Or `phrase` pointe sur une chaîne littérale, en lecture seule. Il faut une copie modifiable : `char phrase[] = "corail rouge";`.',
          verify: { sanitize: true, fix: 'char phrase[] = "corail rouge";', expect: 'corail' },
        },
        {
          id: 'c-8-4-f', type: 'fill',
          prompt: 'Complète ce calcul du milieu sans débordement : le programme doit afficher `2147483645`.',
          code: c`
            int a = INT_MAX - 1;
            int b = INT_MAX - 3;
            int milieu = ___;

            printf("%d", milieu);
          `,
          choices: ['a + (b - a) / 2', '(a + b) / 2', '(a + b) >> 1', 'a - b / 2'], answer: 0,
          explain: '`a + b` dépasse `INT_MAX` : débordement signé, donc comportement indéfini. `a + (b - a) / 2` ne calcule que des écarts, qui restent petits. C’est le bug célèbre de la recherche dichotomique de Java, découvert en 2006 !',
          verify: { expect: '2147483645' },
        },
        {
          id: 'c-8-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int i = 5;
            int r = i > 3 ? i++ : i--;

            printf("%d %d", r, i);
          `,
          answer: ['5 6'],
          explain: 'L’opérateur `? :` a un point de séquence après la condition, et une **seule** branche est évaluée : `i++` renvoie 5 et met `i` à 6. Le `i--` n’est jamais exécuté. **Hors norme Epitech** (C-L1) : un `i++` caché dans un ternaire.',
          verify: { expect: '5 6' },
        },
      ],
    },
    {
      id: '8-B',
      name: 'Le Noyau Corrompu',
      goal: 8,
      monsters: ['c_noyau'],
      boss: {
        taunt: [
          '… … LECTURE. UN PLONGEUR. OU ZÉRO. OU **DEUX**.',
          '`i = i++`. LA NORME NE DIT RIEN. ALORS JE RÉPONDS CE QUE JE VEUX, ET JAMAIS DEUX FOIS LA MÊME CHOSE.',
          'MES ANNEAUX NE TOURNENT PLUS ENSEMBLE. ESSAIE DONC DE LES RECALER.',
        ],
        defeat: ['ANNEAU UN… CALÉ. ANNEAU DEUX… CALÉ.', '`i = i + 1`. UNE SEULE ÉCRITURE. Une seule réponse. C’est… reposant.'],
      },
      lesson: [
        {
          text: 'Nous y sommes, moussaillon : le **Noyau**. Il mélange tout ce que tu as appris : formats, pointeurs, tas, structures, bits, macros. Prends ton temps, et dessine la mémoire.',
        },
        {
          text: 'Dernière check-list du plongeur : chaque `malloc` a son `free`, chaque tableau sa taille, chaque chaîne son `\'\\0\'`, chaque pointeur une cible vivante. Et dans le doute : `-Wall -Wextra -fsanitize=address,undefined`.',
        },
        {
          text: 'Par mes huit bits… je suis fier de toi. Allez, répare-le !',
        },
      ],
      questions: [
        {
          id: 'c-8-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            typedef struct {
                char nom[8];
                int *pv;
            } plongeur_t;

            int main(void)
            {
                int reserve = 30;
                plongeur_t p = {"Octet", &reserve};
                plongeur_t *q = &p;

                *q->pv -= 5;
                printf("%c%d", q->nom[1], reserve);
                return 0;
            }
          `,
          choices: ['c25', 'O25', 'c30', 'O30'], answer: 0,
          explain: '`->` est prioritaire sur l’étoile : `*q->pv` vaut `*(q->pv)`, c’est-à-dire `reserve`, qui passe à 25. `q->nom[1]` est la deuxième lettre de `Octet` : `c`.',
          verify: { expect: 'c25' },
        },
        {
          id: 'c-8-b-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            #define BIT(n) (1u << (n))
            #define ALLUME(x, n) ((x) |= BIT(n))

            int main(void)
            {
                unsigned int r = 0;

                ALLUME(r, 1);
                ALLUME(r, 4);
                printf("%u %x", r, r);
                return 0;
            }
          `,
          choices: ['18 12', '18 18', '5 5', '16 10'], answer: 0,
          explain: 'On allume les bits 1 (valeur 2) et 4 (valeur 16) : 18 en décimal, soit `0x12` en hexadécimal (1 × 16 + 2).',
          verify: { expect: '18 12' },
        },
        {
          id: 'c-8-b-c', type: 'bug',
          prompt: 'Ce code lit un bloc déjà déplacé. Quelle ligne est fautive ?',
          code: c`
            int *t = malloc(2 * sizeof(*t));
            int *premier = NULL;
            int *tmp = NULL;

            if (t == NULL)
                return 1;
            t[0] = 7;
            premier = &t[0];
            tmp = realloc(t, 1000 * sizeof(*t));
            if (tmp == NULL) {
                free(t);
                return 1;
            }
            t = tmp;
            printf("%d\n", *premier);
            free(t);
          `,
          answer: 15,
          explain: '`realloc` a pu **déménager** le bloc : `premier` pointe toujours sur l’ancien emplacement, déjà libéré (heap-use-after-free). Après un `realloc`, toutes les anciennes adresses sont suspectes : on repasse par `t[0]`.',
          verify: { sanitize: true, fix: 'printf("%d\\n", t[0]);', expect: '7' },
        },
        {
          id: 'c-8-b-d', type: 'fill',
          prompt: 'Complète l’appel à `qsort` : le programme doit afficher `anguille raie thon`.',
          code: c`
            static int comparer(const void *a, const void *b)
            {
                return strcmp(*(const char *const *)a, *(const char *const *)b);
            }

            int main(void)
            {
                const char *m[] = {"thon", "anguille", "raie"};

                qsort(m, 3, ___, comparer);
                printf("%s %s %s", m[0], m[1], m[2]);
                return 0;
            }
          `,
          choices: ['sizeof(m[0])', 'sizeof(m)', 'strlen(m[0])', 'sizeof(*m)[0]'], answer: 0,
          explain: '`qsort` trie des **éléments du tableau**, ici des pointeurs : leur taille est `sizeof(m[0])` (8). D’où le double niveau dans `comparer` : chaque argument est l’adresse d’un `const char *`.',
          verify: { expect: 'anguille raie thon' },
        },
        {
          id: 'c-8-b-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned char a = 0xFF;
            signed char b = -1;

            printf("%d %d %d", a == b, a == (unsigned char)b, (int)a);
          `,
          choices: ['0 1 255', '1 1 255', '0 0 -1', '1 1 -1'], answer: 0,
          explain: 'Les deux sont promus en `int` avant la comparaison : 255 contre −1, différents. Mais convertir `b` en `unsigned char` donne 255 : égaux. Mêmes octets, valeurs différentes !',
          verify: { expect: '0 1 255' },
        },
        {
          id: 'c-8-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static int est_palindrome(const char *s, int i, int j)
            {
                if (i >= j)
                    return 1;
                return s[i] == s[j] && est_palindrome(s, i + 1, j - 1);
            }

            int main(void)
            {
                const char *mots[] = {"kayak", "radar", "noyau"};

                for (int k = 0; k < 3; k++)
                    printf("%d", est_palindrome(mots[k], 0, (int)strlen(mots[k]) - 1));
                return 0;
            }
          `,
          answer: ['110'],
          explain: 'On compare les extrémités en se rapprochant du centre. `kayak` et `radar` se lisent dans les deux sens ; `noyau` échoue dès la première comparaison (`n` et `u` diffèrent).',
          verify: { expect: '110' },
        },
        {
          id: 'c-8-b-g', type: 'output',
          prompt: 'Qu’affiche ce programme (gcc, x86-64) ?',
          code: c`
            struct noyau {
                char etat;
                union {
                    uint32_t brut;
                    uint8_t octets[4];
                } v;
            };

            int main(void)
            {
                struct noyau n = {'C', {.brut = 0x11223344}};

                printf("%zu %X", sizeof(n), n.v.octets[0]);
                return 0;
            }
          `,
          choices: ['8 44', '5 44', '8 11', '5 11'], answer: 0,
          explain: '1 octet pour `etat`, 3 de padding pour aligner l’union (qui contient un `uint32_t`), puis 4 : **8**. En little-endian, le premier octet est celui de poids faible : `0x44`.',
          verify: { expect: '8 44' },
        },
        {
          id: 'c-8-b-h', type: 'bug',
          prompt: 'Ce programme écrit hors du bloc alloué. Quelle ligne est fautive ?',
          code: c`
            typedef struct {
                double x;
                double y;
                double z;
            } vec3_t;

            int main(void)
            {
                vec3_t *v = malloc(sizeof(vec3_t *));

                if (v == NULL)
                    return 1;
                v->x = 1.0;
                v->y = 2.0;
                v->z = 3.0;
                printf("%.1f\n", v->x + v->y + v->z);
                free(v);
                return 0;
            }
          `,
          answer: 9,
          explain: '`sizeof(vec3_t *)` est la taille d’un **pointeur** (8 octets), pas celle de la struct (24). Écrire `v->y` et `v->z` déborde du bloc. Avec `sizeof(*v)`, impossible de se tromper de type.',
          verify: { sanitize: true, fix: '    vec3_t *v = malloc(sizeof(*v));', expect: '6.0' },
        },
        {
          id: 'c-8-b-i', type: 'choice',
          prompt: 'Lequel de ces codes est **sans** comportement indéfini ?',
          choices: [
            '`unsigned u = 0; u--;`',
            '`int i = INT_MAX; i++;`',
            '`int t[2]; t[2] = 0;`',
            '`char *s = "abc"; s[0] = \'A\';`',
          ],
          answer: 0,
          explain: 'Décrémenter un `unsigned` qui vaut 0 est parfaitement défini : il passe à `UINT_MAX`. Les trois autres sont des UB classiques : débordement signé, écriture hors tableau, modification d’une chaîne littérale.',
          verify: { program: 'unsigned u = 0;\nu--;\nprintf("%u", u);', expect: '4294967295' },
        },
        {
          id: 'c-8-b-j', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int compter(void)
            {
                static int n = 0;

                n++;
                return n;
            }

            static int applique(int (*f)(void), int fois)
            {
                int r = 0;

                for (int i = 0; i < fois; i++)
                    r = f();
                return r;
            }

            int main(void)
            {
                int a = applique(compter, 3);
                int b = applique(compter, 2);

                printf("%d %d", a, b);
                return 0;
            }
          `,
          choices: ['3 5', '3 2', '3 3', '5 5'], answer: 0,
          explain: '`applique` appelle le callback plusieurs fois et garde le dernier résultat. Le compteur `static` n’est jamais remis à zéro : 1, 2, 3 au premier passage, puis 4, 5 au second. **Hors norme Epitech** (C-G4) : le compteur `static`, interdit dans tes projets.',
          verify: { expect: '3 5' },
        },
      ],
    },
  ],
};
