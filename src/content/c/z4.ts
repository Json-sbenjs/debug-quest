// −700 M — Forêt de Varech : tableaux, chaînes, string.h, tableaux et fonctions, débordements.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z4: Zone = {
  id: 4,
  name: 'Forêt de Varech',
  short: 'Tableaux',
  tag: '−700 m',
  biome: 'kelp',
  intro: 'Moins sept cents. **Forêt de Varech**. Les cases des **tableaux** sont posées au fond, numérotées à partir de zéro. Les **chaînes** montent le long des tiges et s’arrêtent au `\\0`. Sans lui, on lit dans le noir.',
  levels: [
    {
      id: '4-1',
      name: 'Tableaux',
      goal: 4,
      monsters: ['c_offby1', 'c_nul', 'c_offby1'],
      lesson: [
        {
          text: 'Un tableau est une suite de cases **contiguës**, toutes du même type. Sa taille est fixée à la déclaration, et ses indices vont de 0 à N − 1. Ici, `t` vaut `{1, 2, 3, 0, 0}`, la taille de `u` est déduite (3), et `z` est entièrement à zéro.',
          code: c`
            int t[5] = {1, 2, 3};
            int u[] = {7, 8, 9};
            int z[100] = {0};
          `,
        },
        {
          text: 'Une initialisation partielle met les cases restantes à **0**. Mais un tableau local **non initialisé** contient n’importe quoi !',
        },
        {
          text: '`sizeof(t)` donne la taille **en octets** du tableau entier. Son nombre d’éléments s’obtient avec `sizeof(t) / sizeof(t[0])`… tant que `t` est un vrai tableau, et pas un pointeur.',
          code: c`
            int t[5];

            printf("%zu\n", sizeof(t) / sizeof(t[0]));
          `,
          out: '5',
        },
        {
          text: 'En C99, on peut initialiser des cases précises : `int t[5] = {[2] = 7, [4] = 1};`. Et lire `t[5]` dans un tableau de 5 cases ? Comportement indéfini : la Seiche Off-by-One t’attend !',
        },
      ],
      questions: [
        {
          id: 'c-4-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[5] = {4, 2};

            printf("%d%d%d", t[0], t[1], t[4]);
          `,
          choices: ['420', '424', '422', '42'], answer: 0,
          explain: 'Quand on donne moins de valeurs que de cases, les cases restantes sont mises à **0** : `t` vaut `{4, 2, 0, 0, 0}`.',
          verify: { expect: '420' },
        },
        {
          id: 'c-4-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            short t[] = {1, 2, 3, 4, 5, 6};

            printf("%zu %zu", sizeof(t), sizeof(t) / sizeof(t[0]));
          `,
          choices: ['12 6', '6 6', '12 12', '24 6'], answer: 0,
          explain: '6 `short` de 2 octets : `sizeof(t)` vaut **12** octets. Divisé par la taille d’un élément, on retrouve les **6** éléments.',
          verify: { expect: '12 6' },
        },
        {
          id: 'c-4-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[6] = {[1] = 5, [4] = 2, 8};

            for (int i = 0; i < 6; i++)
                printf("%d", t[i]);
          `,
          choices: ['050028', '058200', '052800', '050020'], answer: 0,
          explain: 'Initialiseurs désignés : `t[1] = 5`, `t[4] = 2`, et la valeur suivante (8) va dans la case **d’après**, `t[5]`. Le reste vaut 0.',
          verify: { expect: '050028' },
        },
        {
          id: 'c-4-1-d', type: 'fill',
          prompt: 'Complète pour afficher le nombre de notes : `4`.',
          code: c`
            double notes[] = {12.5, 14.0, 9.5, 18.0};
            size_t n = ___;

            printf("%zu", n);
          `,
          choices: ['sizeof(notes) / sizeof(notes[0])', 'sizeof(notes)', 'sizeof(notes[0])', 'sizeof(double)'], answer: 0,
          explain: '`sizeof(notes)` vaut 32 octets (4 × 8) : il faut le diviser par la taille d’un élément. Les parenthèses sont facultatives quand `sizeof` s’applique à une expression (pas à un type).',
          verify: { expect: '4' },
        },
        {
          id: 'c-4-1-e', type: 'bug',
          prompt: 'Ce code écrit hors du tableau. Quelle ligne est fautive ?',
          code: c`
            int t[4];

            for (int i = 0; i <= 4; i++)
                t[i] = i * i;
            printf("%d\n", t[3]);
          `,
          answer: 3,
          explain: 'Les indices valides vont de 0 à **3**. Avec `<=`, le dernier tour écrit dans `t[4]`, hors du tableau : on écrase la mémoire voisine. La condition doit être `i < 4`.',
          verify: { sanitize: true, fix: 'for (int i = 0; i < 4; i++)', expect: '9' },
        },
        {
          id: 'c-4-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int m[2][3] = {{1, 2, 3}, {4, 5, 6}};

            printf("%d%d", m[1][2], m[0][1]);
          `,
          answer: ['62'],
          explain: '`m[1]` est la deuxième ligne `{4, 5, 6}` : `m[1][2]` vaut 6. `m[0][1]` vaut 2. Les lignes sont rangées l’une après l’autre en mémoire.',
          verify: { expect: '62' },
        },
        {
          id: 'c-4-1-g', type: 'choice',
          prompt: 'Que contient `int t[3];` déclaré dans une fonction, sans initialisation ?',
          choices: ['Des valeurs indéterminées', 'Trois zéros', 'Trois fois -1', 'Rien : ça ne compile pas'], answer: 0,
          explain: 'Un tableau **local** non initialisé contient ce qui traînait sur la pile. Seuls les tableaux globaux ou `static` sont mis à zéro automatiquement. Lire ces valeurs, c’est jouer à la loterie.',
        },
      ],
    },
    {
      id: '4-2',
      name: 'Chaînes',
      goal: 4,
      monsters: ['c_nul', 'c_literal', 'c_nul'],
      lesson: [
        {
          text: 'En C, une chaîne est un tableau de `char` terminé par le caractère nul `\'\\0\'`. `"abc"` occupe donc **4** octets. `sizeof` compte le zéro final, `strlen` non.',
          code: c`
            char s[] = "abc";

            printf("%zu\n", sizeof(s));
            printf("%zu\n", strlen(s));
          `,
          out: '4\n3',
        },
        {
          text: '`strlen` compte les caractères **jusqu’au** `\'\\0\'` (exclu). Sans `\'\\0\'`, elle continue à lire la mémoire jusqu’à tomber sur un zéro par hasard : c’est l’Anguille Sans-Zéro !',
        },
        {
          text: '`char s[] = "abc";` crée un tableau **modifiable** (une copie). `char *p = "abc";` pointe vers une chaîne **littérale**, en lecture seule : `p[0] = \'X\'` est un comportement indéfini (souvent un segfault).',
        },
        {
          text: 'On parcourt une chaîne caractère par caractère jusqu’au `\'\\0\'`. Et comme les `char` sont des entiers, `\'a\' + 1` vaut `\'b\'`. Cette boucle met la chaîne `s` en majuscules.',
          code: c`
            for (int i = 0; s[i] != '\0'; i++)
                s[i] = s[i] - 'a' + 'A';
          `,
        },
      ],
      questions: [
        {
          id: 'c-4-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[] = "plonge";

            printf("%zu %zu", sizeof(s), strlen(s));
          `,
          choices: ['7 6', '6 6', '6 7', '8 6'], answer: 0,
          explain: '`sizeof` compte le tableau entier, **y compris** le `\'\\0\'` final (7 octets). `strlen` s’arrête avant lui : 6 caractères.',
          verify: { expect: '7 6' },
        },
        {
          id: 'c-4-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[] = "abc\0def";

            printf("%s %zu", s, sizeof(s));
          `,
          choices: ['abc 8', 'abcdef 8', 'abc 4', 'abcdef 7'], answer: 0,
          explain: '`printf("%s")` s’arrête au **premier** `\'\\0\'` : il affiche `abc`. Mais le tableau contient bien les 7 caractères écrits **plus** le `\'\\0\'` final : 8 octets.',
          verify: { expect: 'abc 8' },
        },
        {
          id: 'c-4-2-c', type: 'bug',
          prompt: 'Ce code plante. Quelle ligne est fautive ?',
          code: c`
            char *nom = "nautile";

            nom[0] = 'N';
            printf("%s\n", nom);
          `,
          answer: 1,
          explain: '`nom` pointe vers une chaîne **littérale**, rangée en mémoire en lecture seule : la modifier fait planter le programme. Avec `char nom[] = "nautile";`, on obtient une copie modifiable.',
          verify: { sanitize: true, fix: 'char nom[] = "nautile";', expect: 'Nautile' },
        },
        {
          id: 'c-4-2-d', type: 'fill',
          prompt: 'Complète pour afficher la longueur de la chaîne : `6`.',
          code: c`
            char s[] = "Varech";
            int n = 0;

            while (s[n] ___)
                n++;
            printf("%d", n);
          `,
          choices: ["!= '\\0'", "!= '0'", "== '\\0'", "!= ' '"], answer: 0,
          explain: 'On avance tant qu’on n’a pas atteint le **caractère nul** `\'\\0\'` (qui vaut 0). Attention : `\'0\'` est le **chiffre** zéro (code 48) ; le chercher ferait sortir du tableau.',
          verify: { expect: '6' },
        },
        {
          id: 'c-4-2-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[] = "c'est bon";

            for (int i = 0; s[i]; i++)
                if (s[i] >= 'a' && s[i] <= 'z')
                    s[i] -= 32;
            printf("%s", s);
          `,
          choices: ["C'EST BON", "C'est bon", "c'est bon", "C'EST bon"], answer: 0,
          explain: 'Seules les lettres minuscules perdent 32 (l’écart ASCII entre minuscules et majuscules). L’apostrophe et l’espace sont épargnés. La condition `s[i]` s’arrête au `\'\\0\'`.',
          verify: { expect: "C'EST BON" },
        },
        {
          id: 'c-4-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            char s[] = "HAL";

            for (int i = 0; s[i]; i++)
                s[i]++;
            printf("%s", s);
          `,
          answer: ['IBM'],
          explain: 'Chaque lettre passe à la suivante : H→I, A→B, L→M. Selon la légende, c’est ainsi qu’Arthur C. Clarke aurait nommé l’ordinateur de *2001*.',
          verify: { expect: 'IBM' },
        },
        {
          id: 'c-4-2-g', type: 'output',
          prompt: 'Qu’affiche ce code (Linux 64 bits) ?',
          code: c`
            char t[] = "kelp";
            char *p = t;

            printf("%zu %zu", sizeof(t), sizeof(p));
          `,
          choices: ['5 8', '4 8', '5 5', '8 8'], answer: 0,
          explain: '`t` est un vrai tableau de 5 octets (4 lettres + `\'\\0\'`). `p` n’est qu’un pointeur : 8 octets, quelle que soit la taille de ce qu’il vise.',
          verify: { expect: '5 8' },
        },
      ],
    },
    {
      id: '4-3',
      name: 'string.h',
      goal: 4,
      monsters: ['c_strcpy', 'c_nul', 'c_strcpy'],
      lesson: [
        {
          text: '`<string.h>` fournit les outils des chaînes : `strlen` (longueur), `strcpy` (copie), `strcat` (concaténation), `strcmp` (comparaison)…',
          code: c`
            char dst[20];

            strcpy(dst, "Nau");
            strcat(dst, "tile");
            printf("%s %zu\n", dst, strlen(dst));
          `,
          out: 'Nautile 7',
        },
        {
          text: '`strcmp(a, b)` renvoie **0** si les chaînes sont égales, un nombre négatif si `a` vient avant `b`, positif sinon. Piège : `if (strcmp(a, b))` est vrai quand elles sont **différentes** ! Et `a == b` compare des adresses, pas du texte.',
        },
        {
          text: '`strcpy` et `strcat` ne vérifient **pas** la place disponible : c’est le terrain de chasse du Barracuda. `strncpy` limite la copie… mais n’ajoute pas de `\'\\0\'` si la source est trop longue ! La dernière ligne, qui pose le zéro final, est **à ne pas oublier** !',
          code: c`
            char petit[4];

            strncpy(petit, "abyssal", sizeof(petit) - 1);
            petit[sizeof(petit) - 1] = '\0';
          `,
        },
        {
          text: '`memset` remplit des **octets**, `memcpy` copie des octets (sans chevauchement, sinon `memmove`). Attention : `memset(t, 1, sizeof(t))` sur des `int` ne donne pas des 1 !',
        },
      ],
      questions: [
        {
          id: 'c-4-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char a[16] = "ab";

            strcat(a, "cd");
            strcpy(a + 1, "xyz");
            printf("%s %zu", a, strlen(a));
          `,
          choices: ['axyz 4', 'abcdxyz 7', 'xyz 3', 'axyzd 5'], answer: 0,
          explain: 'Après `strcat`, `a` vaut `abcd`. `strcpy(a + 1, …)` écrit à partir du **deuxième** caractère, `\'\\0\'` compris : il reste la première lettre (`a`), suivie de `xyz` : `axyz`, 4 caractères.',
          verify: { expect: 'axyz 4' },
        },
        {
          id: 'c-4-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%d %d %d", strcmp("abc", "abd") < 0, strcmp("b", "a") > 0,
                strcmp("x", "x"));
          `,
          choices: ['1 1 0', '0 1 0', '1 0 1', '-1 1 0'], answer: 0,
          explain: '`"abc"` vient avant `"abd"` (`c` < `d`) : négatif, donc `< 0` vaut 1. `"b"` vient après `"a"` : positif. Deux chaînes égales donnent **0**.',
          verify: { expect: '1 1 0' },
        },
        {
          id: 'c-4-3-c', type: 'bug',
          prompt: 'Ce code affiche `Refusé` alors que la réponse est bien `oui`. Quelle ligne est fautive ?',
          code: c`
            char rep[] = "oui";

            if (rep == "oui")
                printf("Accepté\n");
            else
                printf("Refusé\n");
          `,
          answer: 3,
          explain: '`==` compare les **adresses** : celle du tableau `rep` et celle de la chaîne littérale, qui sont forcément différentes. Pour comparer le texte : `strcmp(rep, "oui") == 0`.',
          verify: { fix: 'if (strcmp(rep, "oui") == 0)', expect: 'Accepté' },
        },
        {
          id: 'c-4-3-d', type: 'fill',
          prompt: 'Complète pour afficher `ouvert` quand le mot de passe est le bon.',
          code: c`
            const char *mdp = "abysse";

            if (___)
                printf("ouvert");
            else
                printf("ferme");
          `,
          choices: ['!strcmp(mdp, "abysse")', 'strcmp(mdp, "abysse")', 'strcmp(mdp, "abysse") > 0', 'strlen(mdp) == 5'], answer: 0,
          explain: '`strcmp` renvoie 0 pour deux chaînes égales, et `!0` vaut 1 : l’idiome `!strcmp(a, b)` signifie « a et b sont égales ». Sans le `!`, la condition serait vraie quand elles **diffèrent**.',
          verify: { expect: 'ouvert' },
        },
        {
          id: 'c-4-3-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[2];

            memset(t, 1, sizeof(t));
            printf("%d", t[0]);
          `,
          choices: ['16843009', '1', '11', '257'], answer: 0,
          explain: '`memset` met **chaque octet** à 1. Un `int` de 4 octets vaut alors `0x01010101`, soit 16 843 009. Pour mettre des 1 dans un tableau d’`int`, il faut une boucle.',
          verify: { expect: '16843009' },
        },
        {
          id: 'c-4-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            char buf[5];

            strncpy(buf, "pieuvre", sizeof(buf) - 1);
            buf[sizeof(buf) - 1] = '\0';
            printf("%s", buf);
          `,
          answer: ['pieu'],
          explain: 'On copie au plus `sizeof(buf) - 1` = 4 caractères (`pieu`), puis on pose soi-même le `\'\\0\'` dans la dernière case, car `strncpy` ne l’a pas fait.',
          verify: { expect: 'pieu' },
        },
        {
          id: 'c-4-3-g', type: 'bug',
          prompt: 'Ce code déborde du tableau. Quelle ligne faut-il corriger pour qu’il affiche `Bernard` ?',
          code: c`
            char nom[6];

            strcpy(nom, "Bernard");
            printf("%s\n", nom);
          `,
          answer: 1,
          explain: '`"Bernard"` fait 7 caractères, plus le `\'\\0\'` : il faut **8** octets. `strcpy` écrit sans vérifier et déborde de 2 octets. On agrandit le tampon : `char nom[8];`.',
          verify: { sanitize: true, fix: 'char nom[8];', expect: 'Bernard' },
        },
      ],
    },
    {
      id: '4-4',
      name: 'Tableaux et fonctions',
      goal: 4,
      monsters: ['c_literal', 'c_offby1', 'c_strcpy'],
      lesson: [
        {
          text: 'Passer un tableau à une fonction ne transmet que l’adresse de son premier élément : la fonction ne connaît **pas** sa taille. Il faut la passer en paramètre.',
          code: c`
            static int calculer_somme(const int *t, size_t n)
            {
                int s = 0;

                for (size_t i = 0; i < n; i++)
                    s += t[i];
                return s;
            }
          `,
        },
        {
          text: 'Dans la fonction, `sizeof(t)` donne donc la taille d’un **pointeur** (8), pas celle du tableau. Erreur très courante ! Les chaînes échappent au problème : leur fin est marquée par `\'\\0\'`.',
        },
        {
          text: 'Pour un tableau à deux dimensions, toutes les dimensions sauf la première doivent être connues : `void affiche(int m[][3], int lignes)`.',
        },
        {
          text: 'Une fonction ne peut pas renvoyer un tableau. Elle peut remplir un tableau fourni par l’appelant, ou renvoyer l’adresse d’une zone qui survit. Et `main` reçoit elle aussi un tableau : `int main(int argc, char **argv)`, où `argv[0]` est le nom du programme.',
        },
      ],
      questions: [
        {
          id: 'c-4-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void doubler_tout(int *t, int n)
            {
                for (int i = 0; i < n; i++)
                    t[i] *= 2;
            }

            int main(void)
            {
                int t[] = {1, 2, 3};

                doubler_tout(t + 1, 2);
                printf("%d %d %d", t[0], t[1], t[2]);
                return 0;
            }
          `,
          choices: ['1 4 6', '2 4 6', '2 4 3', '1 2 3'], answer: 0,
          explain: 'On passe `t + 1` : pour la fonction, le « tableau » commence à `t[1]`. Elle double ses 2 premiers éléments, c’est-à-dire `t[1]` et `t[2]`.',
          verify: { expect: '1 4 6' },
        },
        {
          id: 'c-4-4-b', type: 'output',
          prompt: 'Qu’affiche ce programme (Linux 64 bits) ?',
          code: c`
            static int calculer_somme(int t[])
            {
                int s = 0;

                for (size_t i = 0; i < sizeof(t) / sizeof(t[0]); i++)
                    s += t[i];
                return s;
            }

            int main(void)
            {
                int t[5] = {1, 2, 3, 4, 5};

                printf("%d", calculer_somme(t));
                return 0;
            }
          `,
          choices: ['3', '15', '1', '10'], answer: 0,
          explain: 'Dans `calculer_somme`, `t` est un **pointeur** : `sizeof(t)` vaut 8, divisé par 4 donne 2. On ne somme que `1 + 2` = 3. gcc avertit : `-Wsizeof-array-argument`. Il faut passer la taille en paramètre.',
          verify: { expect: '3' },
        },
        {
          id: 'c-4-4-c', type: 'fill',
          prompt: 'Complète l’appel : le programme doit afficher la trace de la matrice, `15`.',
          code: c`
            static int trace(int m[][3], int n)
            {
                int s = 0;

                for (int i = 0; i < n; i++)
                    s += m[i][i];
                return s;
            }

            int main(void)
            {
                int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};

                printf("%d", trace(___, 3));
                return 0;
            }
          `,
          choices: ['m', '&m', 'm[0]', '*m[0]'], answer: 0,
          explain: '`m` se convertit en pointeur sur sa première **ligne** (`int (*)[3]`), exactement ce qu’attend `int m[][3]`. `&m` est un pointeur sur toute la matrice, `m[0]` un `int *`, `*m[0]` un simple `int`.',
          verify: { expect: '15' },
        },
        {
          id: 'c-4-4-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static void renverse(char *s)
            {
                size_t n = strlen(s);

                for (size_t i = 0; i < n / 2; i++) {
                    char t = s[i];
                    s[i] = s[n - 1 - i];
                    s[n - 1 - i] = t;
                }
            }

            int main(void)
            {
                char mot[] = "algue";

                renverse(mot);
                printf("%s", mot);
                return 0;
            }
          `,
          choices: ['eugla', 'algue', 'eugle', 'augle'], answer: 0,
          explain: 'La fonction échange les caractères symétriques (0 avec 4, 1 avec 3) ; celui du milieu ne bouge pas. Elle modifie directement le tableau de `main` : `eugla`.',
          verify: { expect: 'eugla' },
        },
        {
          id: 'c-4-4-e', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: c`
            static void mettre_en_majuscules(char *s)
            {
                for (; *s; s++)
                    if (*s >= 'a' && *s <= 'z')
                        *s -= 32;
            }

            int main(void)
            {
                char *cri = "ohe";

                mettre_en_majuscules(cri);
                printf("%s\n", cri);
                return 0;
            }
          `,
          answer: 10,
          explain: '`mettre_en_majuscules` est correcte, mais on lui donne une chaîne **littérale**, en lecture seule. Il faut une copie modifiable : `char cri[] = "ohe";`. (Le prototype honnête d’une fonction qui ne modifie pas serait `const char *`.)',
          verify: { sanitize: true, fix: '    char cri[] = "ohe";', expect: 'OHE' },
        },
        {
          id: 'c-4-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            static int mesurer_longueur(const char *s)
            {
                const char *p = s;

                while (*p)
                    p++;
                return p - s;
            }

            int main(void)
            {
                printf("%d", mesurer_longueur("abysses") + mesurer_longueur(""));
                return 0;
            }
          `,
          answer: ['7'],
          explain: 'Un `strlen` maison : `p` avance jusqu’au `\'\\0\'`, et la différence de pointeurs donne le nombre de caractères. `"abysses"` en a 7, la chaîne vide 0.',
          verify: { expect: '7' },
        },
        {
          id: 'c-4-4-g', type: 'choice',
          prompt: 'Pour la commande `./plongee -v 300`, que vaut `argc` dans `int main(int argc, char **argv)` ?',
          choices: ['3', '2', '1', '4'], answer: 0,
          explain: '`argc` compte **tous** les mots, y compris le nom du programme : `argv[0]` = `"./plongee"`, `argv[1]` = `"-v"`, `argv[2]` = `"300"`. Et `argv[argc]` vaut toujours `NULL`.',
        },
      ],
    },
    {
      id: '4-B',
      name: 'Le Léviathan Débordement',
      goal: 6,
      monsters: ['c_overflow'],
      boss: {
        taunt: [
          'Huit cases. Tu m’as donné **huit cases**. Compte mes dents.',
          'J’écris la neuvième chez le voisin. La dixième aussi. Il ne dit jamais rien, le voisin. Pas tout de suite.',
        ],
        defeat: ['`i < 8`… Tu as fermé ma gueule avec un chevron.', 'Le voisin te remercie. Moi, je retourne dans mes huit cases.'],
      },
      lesson: [
        {
          text: 'Le Léviathan se nourrit de **débordements de tampon** : écrire plus de données qu’un tableau ne peut en contenir écrase la mémoire voisine. C’est la faille de sécurité la plus célèbre de l’histoire !',
        },
        {
          text: 'Les armes du plongeur : connaître la taille de chaque tampon, utiliser `snprintf` (qui ne déborde jamais et pose toujours le `\'\\0\'`), et tester avec `-fsanitize=address`. (7 caractères + le zéro final)',
          code: c`
            char buf[8];

            snprintf(buf, sizeof(buf), "%s", "Leviathan");
            printf("%s\n", buf);
          `,
          out: 'Leviath',
        },
        {
          text: 'Et grave-le dans ta combinaison : une chaîne de N caractères a besoin de **N + 1** octets.',
        },
      ],
      questions: [
        {
          id: 'c-4-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char buf[6];
            int n = snprintf(buf, sizeof(buf), "%d-%d", 123, 456);

            printf("%s %d", buf, n);
          `,
          choices: ['123-4 7', '123-456 7', '123-4 5', '123-45 6'], answer: 0,
          explain: '`snprintf` écrit au plus 5 caractères **plus** le `\'\\0\'` : `123-4`. Mais il renvoie la longueur qu’aurait eue la chaîne complète (7) : c’est ainsi qu’on détecte une troncature.',
          verify: { expect: '123-4 7' },
        },
        {
          id: 'c-4-b-b', type: 'bug',
          prompt: 'Ce code lit au-delà de `dst`. Quelle ligne faut-il corriger ?',
          code: c`
            char src[] = "fond";
            char dst[4];

            for (int i = 0; src[i] != '\0'; i++)
                dst[i] = src[i];
            printf("%s\n", dst);
          `,
          answer: 2,
          explain: 'La boucle copie les 4 lettres mais **pas** le `\'\\0\'`, et `dst` n’a même pas la place de le recevoir : `printf` lit au-delà. Avec `char dst[5] = {0};`, il y a 5 cases, toutes déjà à zéro.',
          verify: { sanitize: true, fix: 'char dst[5] = {0};', expect: 'fond' },
        },
        {
          id: 'c-4-b-c', type: 'fill',
          prompt: 'Complète pour copier sans déborder : le programme affiche `Leviathan`.',
          code: c`
            char buf[10];
            int n = snprintf(buf, ___, "%s", "Leviathan des abysses");

            printf("%s", buf);
            (void)n;
          `,
          choices: ['sizeof(buf)', 'sizeof(buf) - 5', 'sizeof(buf) * 2', '100'], answer: 0,
          explain: 'On donne à `snprintf` la taille **réelle** du tampon : il écrit 9 caractères et le `\'\\0\'`. Avec une taille plus grande que le tampon, il déborderait comme un vulgaire `sprintf`.',
          verify: { expect: 'Leviathan' },
        },
        {
          id: 'c-4-b-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[10] = "abc";

            printf("%zu %zu", strlen(s), sizeof(s));
          `,
          choices: ['3 10', '3 4', '10 10', '4 10'], answer: 0,
          explain: '`sizeof` mesure le tableau (10 octets, quel que soit son contenu). `strlen` mesure la chaîne jusqu’au premier `\'\\0\'` : 3. Les 6 octets restants valent 0.',
          verify: { expect: '3 10' },
        },
        {
          id: 'c-4-b-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char s[] = "abysse";

            s[3] = '\0';
            printf("%s|%s", s, s + 4);
          `,
          choices: ['aby|se', 'abysse|se', 'aby|sse', 'abys|se'], answer: 0,
          explain: 'Poser un `\'\\0\'` en `s[3]` coupe la chaîne en deux : `s` s’arrête à `aby`. Mais la suite existe toujours en mémoire : `s + 4` pointe sur `se`.',
          verify: { expect: 'aby|se' },
        },
        {
          id: 'c-4-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            char buf[32] = "";

            for (int i = 0; i < 3; i++) {
                strcat(buf, "glou");
                if (i < 2)
                    strcat(buf, "-");
            }
            printf("%s", buf);
          `,
          answer: ['glou-glou-glou'],
          explain: '`strcat` ajoute à la fin de la chaîne (il cherche le `\'\\0\'`). Le tiret n’est ajouté qu’après les deux premiers `glou` : 14 caractères, largement de quoi tenir dans 32 octets.',
          verify: { expect: 'glou-glou-glou' },
        },
        {
          id: 'c-4-b-g', type: 'choice',
          prompt: 'Combien d’octets faut-il pour stocker la chaîne `"Leviathan"` ?',
          choices: ['10', '9', '8', '11'], answer: 0,
          explain: '9 lettres + 1 pour le `\'\\0\'` = **10** octets. Le fameux « N + 1 » que le Léviathan espère te voir oublier.',
          verify: { program: 'printf("%zu", sizeof("Leviathan"));', expect: '10' },
        },
        {
          id: 'c-4-b-h', type: 'bug',
          prompt: 'Ce code écrit un octet de trop. Quelle ligne est fautive ?',
          code: c`
            char buf[5];
            const char *src = "abyssal";
            int i;

            for (i = 0; i < 5 && src[i]; i++)
                buf[i] = src[i];
            buf[i] = '\0';
            printf("%s\n", buf);
          `,
          answer: 5,
          explain: 'La boucle peut remplir les 5 cases, puis `buf[i] = \'\\0\'` écrit en `buf[5]`, hors du tableau ! Il faut garder une case pour le zéro final : `i < 4`.',
          verify: { sanitize: true, fix: 'for (i = 0; i < 4 && src[i]; i++)', expect: 'abys' },
        },
      ],
    },
  ],
};
