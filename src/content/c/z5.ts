// −1 500 M — Grottes du Tas : malloc, calloc, realloc, free, fuites, double free, use-after-free, tableaux dynamiques.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z5: Zone = {
  id: 5,
  name: 'Grottes du Tas',
  short: 'Le tas',
  tag: '−1 500 m',
  biome: 'heap',
  intro: 'Moins mille cinq cents. **Grottes du Tas**. Chaque bloc empilé ici a été demandé par un `malloc`. Prends la taille qu’il te faut, garde l’adresse, rends avec `free`. Je compte les blocs à la remontée.',
  levels: [
    {
      id: '5-1',
      name: 'malloc et free',
      goal: 4,
      monsters: ['c_leak', 'c_dangle', 'c_leak'],
      lesson: [
        {
          text: 'Sur la **pile**, les variables meurent avec leur fonction. Le **tas** est une grotte où l’on réserve de la mémoire à la demande : `malloc(n)` réserve `n` octets et renvoie leur adresse… ou `NULL` si la grotte est pleine. Ici, `malloc` réserve 5 `int` sur le tas, et `free` rend la mémoire.',
          code: c`
            #include <stdlib.h>

            int main(void)
            {
                int *t = malloc(5 * sizeof(int));

                if (t == NULL)
                    return 1;
                t[0] = 42;
                free(t);
                return 0;
            }
          `,
        },
        {
          text: 'La forme idiomatique : `p = malloc(n * sizeof(*p));`. `sizeof(*p)` suit automatiquement le type de `p`. Et en C, inutile de caster le résultat : un `void *` se convertit tout seul.',
        },
        {
          text: 'La mémoire de `malloc` n’est **pas** initialisée : elle contient n’importe quoi. Mais elle survit à la fonction qui l’a demandée, jusqu’au `free`.',
        },
        {
          text: 'Règle d’or des grottes : **un malloc, un free**. Oublier le `free`, c’est une fuite. Libérer deux fois, ou utiliser un bloc après `free`, c’est le comportement indéfini.',
        },
      ],
      questions: [
        {
          id: 'c-5-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int *p = malloc(3 * sizeof(*p));

            if (p == NULL)
                return 1;
            for (int i = 0; i < 3; i++)
                p[i] = i * 10;
            printf("%d", p[0] + p[2]);
            free(p);
          `,
          choices: ['20', '30', '10', '0'], answer: 0,
          explain: 'Un bloc alloué s’utilise comme un tableau : `p` contient `{0, 10, 20}`, et `p[0] + p[2]` vaut 20. Sans oublier le `free` final !',
          verify: { expect: '20' },
        },
        {
          id: 'c-5-1-b', type: 'choice',
          prompt: 'Quelle est la bonne façon d’allouer un tableau de `n` `double` ?',
          choices: [
            '`double *t = malloc(n * sizeof(*t));`',
            '`double *t = malloc(n);`',
            '`double *t = malloc(sizeof(t));`',
            '`double t = malloc(n * sizeof(double));`',
          ],
          answer: 0,
          explain: '`malloc` compte en **octets** : il faut `n` fois la taille d’un élément. `malloc(n)` réserve 8 fois trop peu, `sizeof(t)` est la taille d’un pointeur, et le résultat doit aller dans un **pointeur**.',
          verify: { program: 'size_t n = 4;\ndouble *t = malloc(n * sizeof(*t));\nif (t == NULL)\n    return 1;\nfor (size_t i = 0; i < n; i++)\n    t[i] = 1.5;\nprintf("%.1f", t[3]);\nfree(t);', expect: '1.5' },
        },
        {
          id: 'c-5-1-c', type: 'fill',
          prompt: 'Complète l’allocation : le programme doit afficher `3`.',
          code: c`
            long *t = malloc(4 * ___);

            if (!t)
                return 1;
            for (int i = 0; i < 4; i++)
                t[i] = i;
            printf("%ld", t[3]);
            free(t);
          `,
          choices: ['sizeof(*t)', 'sizeof(int)', 'sizeof(short)', '1'], answer: 0,
          explain: '`sizeof(*t)` vaut la taille d’un `long` (8 octets) : on réserve bien 32 octets. Les autres choix réservent trop peu, et l’écriture de `t[3]` déborde du bloc (heap-buffer-overflow).',
          verify: { expect: '3' },
        },
        {
          id: 'c-5-1-d', type: 'bug',
          prompt: 'Ce code écrit hors du bloc alloué. Quelle ligne est fautive ?',
          code: c`
            char *s = malloc(strlen("abysse"));

            if (s == NULL)
                return 1;
            strcpy(s, "abysse");
            printf("%s\n", s);
            free(s);
          `,
          answer: 1,
          explain: 'Le grand classique : `strlen` ne compte pas le `\'\\0\'`. Il faut réserver `strlen(...) + 1` octets, sinon `strcpy` écrit son zéro final juste après le bloc.',
          verify: { sanitize: true, fix: 'char *s = malloc(strlen("abysse") + 1);', expect: 'abysse' },
        },
        {
          id: 'c-5-1-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static int *cree(int v)
            {
                int *p = malloc(sizeof(*p));

                if (p != NULL)
                    *p = v;
                return p;
            }

            int main(void)
            {
                int *a = cree(4);
                int *b = cree(5);

                if (a == NULL || b == NULL)
                    return 1;
                printf("%d", *a * *b);
                free(a);
                free(b);
                return 0;
            }
          `,
          choices: ['20', '9', '45', 'comportement indéfini'], answer: 0,
          explain: 'Contrairement à une locale, un bloc du tas **survit** à la fonction qui l’a créé : renvoyer son adresse est parfaitement valide. `4 * 5` = 20.',
          verify: { expect: '20' },
        },
        {
          id: 'c-5-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code (Linux 64 bits) :',
          code: c`
            int *p = malloc(10 * sizeof(*p));

            if (p == NULL)
                return 1;
            printf("%zu", sizeof(p));
            free(p);
          `,
          answer: ['8'],
          explain: '`sizeof(p)` est la taille du **pointeur** (8 octets), pas celle du bloc (40 octets). Aucune fonction standard ne retrouve la taille d’un bloc à partir de son adresse : c’est à toi de la mémoriser.',
          verify: { expect: '8' },
        },
        {
          id: 'c-5-1-g', type: 'choice',
          prompt: 'Que se passe-t-il quand `malloc` ne trouve plus de mémoire ?',
          choices: ['Il renvoie `NULL`', 'Le programme s’arrête avec un message', 'Il renvoie un bloc plus petit', 'Il libère d’autres blocs automatiquement'], answer: 0,
          explain: '`malloc` signale l’échec en renvoyant `NULL`, sans rien afficher. Si tu ne testes pas, ton prochain `*p` plonge droit sur l’adresse 0.',
        },
      ],
    },
    {
      id: '5-2',
      name: 'calloc et realloc',
      goal: 4,
      monsters: ['c_realloc', 'c_leak', 'c_realloc'],
      lesson: [
        {
          text: '`calloc(n, taille)` réserve `n` éléments de `taille` octets **et les met à zéro**. Pratique pour démarrer propre ! Ici, `score` vaut `{0, 0, 0, 0}`.',
          code: c`
            int *score = calloc(4, sizeof(*score));
          `,
        },
        {
          text: '`realloc(p, nouvelle_taille)` agrandit (ou rétrécit) un bloc. Le contenu est conservé… mais le bloc peut **déménager** : l’ancienne adresse n’est alors plus valable. En cas d’échec, `t` est toujours valide : on le libère. Sinon, on ne garde que la nouvelle adresse.',
          code: c`
            int *t = malloc(2 * sizeof(*t));
            int *tmp = realloc(t, 10 * sizeof(*t));

            if (tmp == NULL) {
                free(t);
                return 1;
            }
            t = tmp;
          `,
        },
        {
          text: 'N’écris jamais `t = realloc(t, …)` : si `realloc` échoue, il renvoie `NULL`… et tu perds ton seul pointeur vers l’ancien bloc. Fuite garantie !',
        },
        {
          text: 'Deux cas particuliers à connaître : `realloc(NULL, n)` équivaut à `malloc(n)`, et `free(NULL)` ne fait rien du tout (c’est autorisé).',
        },
      ],
      questions: [
        {
          id: 'c-5-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int *t = calloc(5, sizeof(*t));
            int s = 0;

            if (t == NULL)
                return 1;
            t[2] = 7;
            for (int i = 0; i < 5; i++)
                s += t[i];
            printf("%d", s);
            free(t);
          `,
          choices: ['7', '(valeur aléatoire)', '35', '0'], answer: 0,
          explain: '`calloc` met toute la mémoire à **zéro** : seule la case 2 vaut 7, la somme fait 7. Avec `malloc`, les autres cases contiendraient n’importe quoi.',
          verify: { expect: '7' },
        },
        {
          id: 'c-5-2-b', type: 'bug',
          prompt: 'Ce code perd un bloc (et son contenu). Quelle ligne est fautive ?',
          code: c`
            char *p = malloc(16);

            if (p == NULL)
                return 1;
            strcpy(p, "bulle");
            p = malloc(32);
            if (p == NULL)
                return 1;
            strcat(p, " !");
            printf("%s\n", p);
            free(p);
          `,
          answer: 6,
          explain: 'La ligne 6 écrase la seule adresse du premier bloc : il fuit, et le nouveau bloc ne contient pas `bulle` (ni même de `\'\\0\'` garanti). `realloc` agrandit en **conservant** le contenu : `p = realloc(p, 32);`.',
          verify: { sanitize: true, fix: 'p = realloc(p, 32);', expect: 'bulle !' },
        },
        {
          id: 'c-5-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int *t = malloc(2 * sizeof(*t));
            int *tmp = NULL;

            if (t == NULL)
                return 1;
            t[0] = 4;
            t[1] = 2;
            tmp = realloc(t, 4 * sizeof(*t));
            if (tmp == NULL) {
                free(t);
                return 1;
            }
            t = tmp;
            t[2] = t[0] + t[1];
            t[3] = t[2] * 2;
            printf("%d%d%d%d", t[0], t[1], t[2], t[3]);
            free(t);
          `,
          choices: ['42612', '4200', '0000', '42'], answer: 0,
          explain: '`realloc` **conserve** les anciennes valeurs (4 et 2), même si le bloc déménage. Les nouvelles cases sont non initialisées, mais on les remplit : 6 et 12.',
          verify: { expect: '42612' },
        },
        {
          id: 'c-5-2-d', type: 'fill',
          prompt: 'Complète l’agrandissement sécurisé : le programme affiche `1 9`.',
          code: c`
            int *t = malloc(3 * sizeof(*t));
            int *tmp = NULL;

            if (t == NULL)
                return 1;
            t[0] = 1;
            tmp = realloc(___, 6 * sizeof(*t));
            if (tmp == NULL) {
                free(t);
                return 1;
            }
            t = tmp;
            t[5] = 9;
            printf("%d %d", t[0], t[5]);
            free(t);
          `,
          choices: ['t', '&t', 'tmp', '*t'], answer: 0,
          explain: 'On passe à `realloc` l’adresse du bloc **à agrandir**, c’est-à-dire `t`, et on récupère le résultat dans `tmp`. Ainsi, en cas d’échec, `t` reste valide et peut être libéré.',
          verify: { expect: '1 9' },
        },
        {
          id: 'c-5-2-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char *s = malloc(16);
            char *tmp = NULL;

            if (s == NULL)
                return 1;
            strcpy(s, "abyssal");
            tmp = realloc(s, 4);
            if (tmp == NULL) {
                free(s);
                return 1;
            }
            s = tmp;
            s[3] = '\0';
            printf("%s", s);
            free(s);
          `,
          choices: ['aby', 'abyssal', 'abys', '(vide)'], answer: 0,
          explain: '`realloc` peut aussi **rétrécir** : seuls les 4 premiers octets sont conservés (`abys`). On pose le `\'\\0\'` dans la dernière case : la chaîne devient `aby`.',
          verify: { expect: 'aby' },
        },
        {
          id: 'c-5-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int *p = realloc(NULL, sizeof(*p));

            if (p == NULL)
                return 1;
            *p = 11;
            printf("%d", *p);
            free(p);
            free(NULL);
          `,
          answer: ['11'],
          explain: '`realloc(NULL, n)` se comporte exactement comme `malloc(n)`. Et `free(NULL)` est explicitement autorisé : il ne fait rien.',
          verify: { expect: '11' },
        },
        {
          id: 'c-5-2-g', type: 'choice',
          prompt: 'Pourquoi `t = realloc(t, n);` est-il dangereux ?',
          choices: [
            'Si `realloc` échoue, l’ancien bloc est perdu (fuite)',
            '`realloc` libère toujours l’ancien bloc',
            '`realloc` ne conserve pas le contenu',
            'On n’a pas le droit de réaffecter `t`',
          ],
          answer: 0,
          explain: 'En cas d’échec, `realloc` renvoie `NULL` **sans** libérer l’ancien bloc. L’affectation directe écrase alors la seule adresse qui permettait de le libérer. D’où le passage par `tmp`.',
        },
      ],
    },
    {
      id: '5-3',
      name: 'Fuites et fantômes',
      goal: 4,
      monsters: ['c_double', 'c_dangle', 'c_leak'],
      lesson: [
        {
          text: 'Trois monstres hantent les grottes. La **fuite** : un bloc jamais libéré, souvent parce qu’on a perdu son adresse. Le programme grossit… grossit…',
        },
        {
          text: 'Le **double free** : libérer deux fois le même bloc corrompt le tas. Attention aux pointeurs **copiés** : après `b = a`, faire `free(a)` puis `free(b)`, c’est libérer deux fois le même bloc !',
        },
        {
          text: 'Le **use-after-free** : utiliser un bloc après l’avoir rendu. Le pointeur contient toujours l’ancienne adresse : c’est la Raie Pendante. Bonne habitude : `free(NULL)` ne fait rien, et `*p` planterait franchement au lieu de corrompre la mémoire en silence.',
          code: c`
            free(p);
            p = NULL;
          `,
        },
        {
          text: 'Pour chasser ces monstres : `valgrind ./a.out`, ou `gcc -fsanitize=address -g`. Ils te disent où le bloc a été alloué, libéré, puis réutilisé.',
        },
      ],
      questions: [
        {
          id: 'c-5-3-a', type: 'bug',
          prompt: 'Ce code libère deux fois le même bloc. Quelle ligne est fautive ?',
          code: c`
            int *a = malloc(sizeof(*a));
            int *b = a;

            if (a == NULL)
                return 1;
            *b = 3;
            printf("%d\n", *a);
            free(a);
            free(b);
          `,
          answer: 9,
          explain: '`b = a` copie l’**adresse** : il n’y a qu’un seul bloc, déjà libéré à la ligne 8. Le second `free` corrompt le tas (« double free »). Un bloc, un free : `b = NULL;` suffit ici.',
          verify: { sanitize: true, fix: 'b = NULL;', expect: '3' },
        },
        {
          id: 'c-5-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int *p = malloc(sizeof(*p));

            if (p == NULL)
                return 1;
            *p = 5;
            free(p);
            p = NULL;
            free(p);
            printf("%s", p == NULL ? "propre" : "sale");
          `,
          choices: ['propre', 'sale', 'crash (double free)', '(rien)'], answer: 0,
          explain: 'Après `p = NULL`, le second `free(p)` est un `free(NULL)` : il ne fait rien. Mettre le pointeur à `NULL` après `free` désamorce les doubles libérations.',
          verify: { expect: 'propre' },
        },
        {
          id: 'c-5-3-c', type: 'bug',
          prompt: 'Ce code lit un bloc déjà libéré. Quelle ligne est fautive ?',
          code: c`
            char *nom = malloc(8);
            char *copie = malloc(8);

            if (nom == NULL || copie == NULL)
                return 1;
            strcpy(nom, "Bernard");
            strcpy(copie, nom);
            free(nom);
            printf("%s\n", nom);
            free(copie);
          `,
          answer: 9,
          explain: 'À la ligne 9, le bloc de `nom` a déjà été rendu : c’est un **use-after-free** (AddressSanitizer : heap-use-after-free). La copie, elle, est toujours valide : `printf("%s\\n", copie);`.',
          verify: { sanitize: true, fix: 'printf("%s\\n", copie);', expect: 'Bernard' },
        },
        {
          id: 'c-5-3-d', type: 'fill',
          prompt: 'Complète pour libérer les deux blocs exactement une fois (le programme affiche `21`).',
          code: c`
            int *a = malloc(sizeof(*a));
            int *b = malloc(sizeof(*b));
            int *tmp = NULL;

            if (a == NULL || b == NULL)
                return 1;
            *a = 1;
            *b = 2;
            tmp = a;
            a = b;
            b = tmp;
            printf("%d%d", *a, *b);
            free(a);
            free(___);
          `,
          choices: ['b', 'a', '&b', '*b'], answer: 0,
          explain: 'Après l’échange, `a` et `b` désignent toujours deux blocs **distincts** : on libère chacun une fois. `free(a)` deux fois serait un double free, et `&b` est une adresse de la pile, jamais allouée par `malloc`.',
          verify: { expect: '21' },
        },
        {
          id: 'c-5-3-e', type: 'output',
          prompt: 'Combien de blocs restent alloués ? Qu’affiche ce programme ?',
          code: c`
            static void *alloue(size_t n, int *vivants)
            {
                (*vivants)++;
                return malloc(n);
            }

            static void libere(void *p, int *vivants)
            {
                if (p != NULL)
                    (*vivants)--;
                free(p);
            }

            int main(void)
            {
                int vivants = 0;
                char *a = alloue(4, &vivants);
                char *b = alloue(4, &vivants);

                a = b;
                libere(a, &vivants);
                libere(NULL, &vivants);
                printf("%d", vivants);
                return 0;
            }
          `,
          choices: ['1', '0', '2', '-1'], answer: 0,
          explain: '`a = b` écrase l’adresse du premier bloc : il devient **impossible** à libérer. On ne libère que le second (le `libere(NULL)` ne compte pas) : il reste 1 bloc vivant, une fuite.',
          verify: { expect: '1' },
        },
        {
          id: 'c-5-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int *t = malloc(4 * sizeof(*t));
            int *fin = NULL;
            int s = 0;

            if (t == NULL)
                return 1;
            for (int i = 0; i < 4; i++)
                t[i] = (i + 1) * (i + 1);
            fin = t + 4;
            for (int *p = t; p != fin; p++)
                s += *p;
            free(t);
            t = NULL;
            printf("%d", s);
          `,
          answer: ['30'],
          explain: 'Les carrés 1, 4, 9, 16 font **30**. La somme est calculée **avant** le `free`, et on affiche la variable `s`, pas le bloc : aucun accès après libération.',
          verify: { expect: '30' },
        },
        {
          id: 'c-5-3-g', type: 'choice',
          prompt: 'Quel outil exécute ton programme et signale ses fuites de mémoire ?',
          choices: ['valgrind', 'gdb', 'make', 'strace'], answer: 0,
          explain: '`valgrind` (outil *memcheck*) surveille chaque accès mémoire et liste les blocs jamais libérés à la fin. `gdb` est un débogueur, `make` un outil de build, `strace` trace les appels système.',
        },
      ],
    },
    {
      id: '5-4',
      name: 'Tableaux dynamiques',
      goal: 4,
      monsters: ['c_realloc', 'c_double', 'c_dangle'],
      lesson: [
        {
          text: 'Avec `realloc`, on construit des tableaux qui **grandissent** : on double la capacité quand c’est plein. Chaque ajout coûte alors, en moyenne, un temps constant. (Avant le `return 1`, on aurait libéré `t`.)',
          code: c`
            if (n == cap) {
                cap *= 2;
                tmp = realloc(t, cap * sizeof(*t));
                if (tmp == NULL)
                    return 1;
                t = tmp;
            }
            t[n] = valeur;
            n++;
          `,
        },
        {
          text: 'Une matrice dynamique : un tableau de pointeurs, chacun vers une ligne allouée. Pour libérer : **chaque ligne d’abord**, puis le tableau de pointeurs. Dans l’autre ordre, on perd l’adresse des lignes ! (Entre les deux boucles, on utilise `m[i][j]`.)',
          code: c`
            int **m = malloc(lignes * sizeof(*m));

            for (int i = 0; i < lignes; i++)
                m[i] = calloc(cols, sizeof(**m));
            for (int i = 0; i < lignes; i++)
                free(m[i]);
            free(m);
          `,
        },
        {
          text: 'Pour copier une chaîne sur le tas : `malloc(strlen(s) + 1)` puis `strcpy`. C’est exactement ce que fait `strdup` (POSIX, et standard depuis C23).',
        },
      ],
      questions: [
        {
          id: 'c-5-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            static int agrandir(int **t, size_t *cap)
            {
                int *tmp = realloc(*t, *cap * 2 * sizeof(**t));

                if (tmp == NULL)
                    return 0;
                *t = tmp;
                *cap *= 2;
                return 1;
            }

            int main(void)
            {
                size_t n = 0;
                size_t cap = 1;
                int *t = malloc(cap * sizeof(*t));

                if (t == NULL)
                    return 1;
                for (int v = 1; v <= 5; v++) {
                    if (n == cap && !agrandir(&t, &cap)) {
                        free(t);
                        return 1;
                    }
                    t[n] = v * v;
                    n++;
                }
                printf("%zu %zu %d", n, cap, t[4]);
                free(t);
                return 0;
            }
          `,
          choices: ['5 8 25', '5 5 25', '5 4 16', '5 8 16'], answer: 0,
          explain: 'La capacité double à chaque fois que c’est plein : 1 → 2 (au 2e ajout) → 4 (au 3e) → 8 (au 5e). On a 5 éléments, et `t[4]` vaut 5² = 25.',
          verify: { expect: '5 8 25' },
        },
        {
          id: 'c-5-4-b', type: 'bug',
          prompt: 'Ce code déborde du tableau de pointeurs. Quelle ligne est fautive ?',
          code: c`
            int **m = malloc(3 * sizeof(int));

            if (m == NULL)
                return 1;
            for (int i = 0; i < 3; i++) {
                m[i] = malloc(2 * sizeof(**m));
                if (m[i] == NULL)
                    return 1;
                m[i][0] = i;
                m[i][1] = i * 10;
            }
            printf("%d\n", m[2][1]);
            for (int i = 0; i < 3; i++)
                free(m[i]);
            free(m);
          `,
          answer: 1,
          explain: '`m` contient des **pointeurs** (8 octets chacun), pas des `int` (4 octets) : on réserve 12 octets au lieu de 24. Avec `sizeof(*m)`, la taille est toujours la bonne.',
          verify: { sanitize: true, fix: 'int **m = malloc(3 * sizeof(*m));', expect: '20' },
        },
        {
          id: 'c-5-4-c', type: 'fill',
          prompt: 'Complète cette copie de chaîne sur le tas.',
          code: c`
            const char *src = "anemone des mers";
            char *copie = malloc(___);

            if (copie == NULL)
                return 1;
            strcpy(copie, src);
            printf("%s", copie);
            free(copie);
          `,
          choices: ['strlen(src) + 1', 'strlen(src)', 'sizeof(src)', 'sizeof(*src)'], answer: 0,
          explain: 'Il faut la longueur **plus** le `\'\\0\'`. `sizeof(src)` est la taille du pointeur (8) et `sizeof(*src)` celle d’un seul `char` (1) : rien à voir avec la longueur de la chaîne.',
          verify: { expect: 'anemone des mers' },
        },
        {
          id: 'c-5-4-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            static void liberer_matrice(int **m, int lignes)
            {
                for (int i = 0; i < lignes; i++)
                    free(m[i]);
                free(m);
            }

            int main(void)
            {
                int lignes = 3;
                int cols = 4;
                int s = 0;
                int **m = malloc(lignes * sizeof(*m));

                if (m == NULL)
                    return 1;
                for (int i = 0; i < lignes; i++) {
                    m[i] = calloc(cols, sizeof(**m));
                    if (m[i] == NULL)
                        return 1;
                    m[i][i] = i + 1;
                }
                for (int i = 0; i < lignes; i++)
                    for (int j = 0; j < cols; j++)
                        s += m[i][j];
                printf("%d", s);
                liberer_matrice(m, lignes);
                return 0;
            }
          `,
          choices: ['6', '12', '3', '(valeur aléatoire)'], answer: 0,
          explain: 'Les lignes viennent de `calloc` : tout est à 0, sauf la diagonale `m[i][i]` qui vaut 1, 2, 3. La somme fait 6.',
          verify: { expect: '6' },
        },
        {
          id: 'c-5-4-e', type: 'choice',
          prompt: 'Dans quel ordre libérer une matrice allouée comme un tableau de lignes ?',
          choices: [
            'Chaque ligne, puis le tableau de pointeurs',
            'Le tableau de pointeurs, puis chaque ligne',
            'Un seul `free(m)` suffit',
            'L’ordre n’a aucune importance',
          ],
          answer: 0,
          explain: 'Les adresses des lignes sont **rangées dans** `m`. Si on libère `m` d’abord, lire `m[i]` devient un use-after-free. Et `free(m)` seul ne libère pas les lignes : fuite.',
        },
        {
          id: 'c-5-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            const char *mots[] = {"bulle", "de", "savon"};
            size_t total = 1;
            char *phrase = NULL;

            for (int i = 0; i < 3; i++)
                total += strlen(mots[i]) + 1;
            phrase = malloc(total);
            if (phrase == NULL)
                return 1;
            phrase[0] = '\0';
            for (int i = 0; i < 3; i++) {
                strcat(phrase, mots[i]);
                strcat(phrase, i < 2 ? "_" : "");
            }
            printf("%s %zu", phrase, total);
            free(phrase);
          `,
          answer: ['bulle_de_savon 16'],
          explain: 'On calcule d’abord la place nécessaire : 1 (le `\'\\0\'`) + 6 + 3 + 6 = 16 octets. Puis on assemble : `bulle_de_savon`. Ne pas oublier `phrase[0] = \'\\0\'` : `strcat` cherche la fin de la chaîne existante !',
          verify: { expect: 'bulle_de_savon 16' },
        },
        {
          id: 'c-5-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            const char **noms = malloc(2 * sizeof(*noms));

            if (noms == NULL)
                return 1;
            noms[0] = "Octet";
            noms[1] = "Bernard";
            printf("%c%c", noms[1][0], *noms[0]);
            free(noms);
          `,
          choices: ['BO', 'OB', 'Bernard', 'BB'], answer: 0,
          explain: '`noms` est un tableau dynamique de **pointeurs** vers des chaînes. `noms[1][0]` est la première lettre de `"Bernard"`, et `*noms[0]` celle de `"Octet"`.',
          verify: { expect: 'BO' },
        },
      ],
    },
    {
      id: '5-B',
      name: 'La Gorgone du Tas',
      goal: 6,
      monsters: ['c_heap'],
      boss: {
        taunt: [
          'Approche. Seize, trente-deux, soixante-quatre… Ils portent tous une étiquette, et **c’est toi** qui les as demandés.',
          'Tu es remonté sans les rendre. Alors je les ai coiffés. Regarde-moi dans les yeux et dis-moi où sont tes `free`.',
        ],
        defeat: ['Le trente-deux s’en va… puis le soixante-quatre…', 'Un `free` pour chaque `malloc`. J’ai la tête légère. C’est étrange.'],
      },
      lesson: [
        {
          text: 'La Gorgone grandit avec chaque fuite et frappe à chaque double free. Pour la vaincre, il faut toujours savoir **qui** possède chaque bloc, et **qui** doit le libérer.',
        },
        {
          text: 'Une convention simple : une fonction qui renvoie un bloc alloué (comme `strdup`) transfère la responsabilité du `free` à l’appelant. Documente-le !',
          code: c`
            // L'appelant devra libérer le résultat avec free.
            static char *crie(const char *s)
            {
                char *r = malloc(strlen(s) + 2);

                if (r == NULL)
                    return NULL;
                strcpy(r, s);
                strcat(r, "!");
                return r;
            }
          `,
        },
        {
          text: 'Et n’oublie pas : `malloc` peut échouer, `realloc` peut déménager, `calloc` met à zéro, et `free(NULL)` ne fait rien. À toi de jouer !',
        },
      ],
      questions: [
        {
          id: 'c-5-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            static char *crie(const char *s)
            {
                char *r = malloc(strlen(s) + 2);

                if (r == NULL)
                    return NULL;
                strcpy(r, s);
                strcat(r, "!");
                return r;
            }

            int main(void)
            {
                char *a = crie("Ahoy");
                char *b = NULL;

                if (a == NULL)
                    return 1;
                b = crie(a);
                if (b == NULL)
                    return 1;
                printf("%s %zu", b, strlen(b));
                free(a);
                free(b);
                return 0;
            }
          `,
          choices: ['Ahoy!! 6', 'Ahoy! 5', 'Ahoy!! 7', 'Ahoy! 6'], answer: 0,
          explain: '`a` vaut `Ahoy!`, puis `b` ajoute un second `!` : `Ahoy!!`, 6 caractères. Chaque appel alloue `strlen + 2` octets : un pour le `!`, un pour le `\'\\0\'`.',
          verify: { expect: 'Ahoy!! 6' },
        },
        {
          id: 'c-5-b-b', type: 'bug',
          prompt: 'Ce programme utilise un bloc déjà rendu. Quelle ligne faut-il supprimer ?',
          code: c`
            static int *copie(const int *t, int n)
            {
                int *c = malloc(n * sizeof(*c));

                if (c == NULL)
                    return NULL;
                memcpy(c, t, n * sizeof(*c));
                free(c);
                return c;
            }

            int main(void)
            {
                int t[] = {8, 3};
                int *c = copie(t, 2);

                if (c == NULL)
                    return 1;
                printf("%d\n", c[0] + c[1]);
                free(c);
                return 0;
            }
          `,
          answer: 8,
          explain: '`copie` libère le bloc qu’elle s’apprête à renvoyer : l’appelant reçoit un pointeur pendant (use-after-free), puis le libère une seconde fois (double free). C’est à **l’appelant** de libérer : la ligne 8 doit disparaître.',
          verify: { sanitize: true, fix: '', expect: '11' },
        },
        {
          id: 'c-5-b-c', type: 'fill',
          prompt: 'Complète l’appel à `calloc` : le programme doit afficher `1`.',
          code: c`
            int *t = calloc(___);
            int s = 0;

            if (t == NULL)
                return 1;
            t[9] = 1;
            for (int i = 0; i < 10; i++)
                s += t[i];
            printf("%d", s);
            free(t);
          `,
          choices: ['10, sizeof(*t)', '10, 1', 'sizeof(*t), 1', '1, 10'], answer: 0,
          explain: '`calloc(nombre, taille)` : 10 éléments de `sizeof(*t)` octets, soit 40 octets à zéro. Les autres combinaisons ne réservent que 4 ou 10 octets : `t[9]` serait hors du bloc.',
          verify: { expect: '1' },
        },
        {
          id: 'c-5-b-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char *a = malloc(4);
            char *b = malloc(4);
            char *t = NULL;

            if (a == NULL || b == NULL)
                return 1;
            strcpy(a, "abc");
            strcpy(b, "xyz");
            t = a;
            a = b;
            b = t;
            a[0] = 'X';
            printf("%s %s", a, b);
            free(a);
            free(b);
          `,
          choices: ['Xyz abc', 'Xbc xyz', 'abc Xyz', 'Xyz xyz'], answer: 0,
          explain: 'On échange les **adresses**, pas le contenu : `a` vise maintenant le bloc `xyz`, dont on change la première lettre. Chaque bloc est ensuite libéré une seule fois.',
          verify: { expect: 'Xyz abc' },
        },
        {
          id: 'c-5-b-e', type: 'bug',
          prompt: 'Cette boucle fuit deux blocs sur trois. Quelle ligne est fautive ?',
          code: c`
            char *ligne = NULL;

            for (int i = 0; i < 3; i++) {
                ligne = malloc(16);
                if (ligne == NULL)
                    return 1;
                snprintf(ligne, 16, "palier %d", i);
            }
            printf("%s\n", ligne);
            free(ligne);
          `,
          answer: 4,
          explain: 'À chaque tour, `malloc` écrase l’adresse du bloc précédent, jamais libéré. Avec `ligne = realloc(ligne, 16);`, on réutilise le même bloc (et au premier tour, `realloc(NULL, 16)` équivaut à `malloc`).',
          verify: { sanitize: true, fix: '    ligne = realloc(ligne, 16);', expect: 'palier 2' },
        },
        {
          id: 'c-5-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            short *t = calloc(6, sizeof(*t));
            short *p = NULL;
            int s = 0;

            if (t == NULL)
                return 1;
            p = t + 2;
            *p = 5;
            p[2] = 7;
            for (int i = 0; i < 6; i++)
                s = s * 10 + t[i];
            printf("%d", s);
            free(t);
          `,
          answer: ['5070'],
          explain: '`t` vaut `{0, 0, 5, 0, 7, 0}` : `p` vise `t[2]`, donc `p[2]` est `t[4]`. La boucle colle les chiffres : 005070, soit **5070**.',
          verify: { expect: '5070' },
        },
        {
          id: 'c-5-b-g', type: 'choice',
          prompt: 'Une fonction renvoie un bloc obtenu par `malloc`. Qui doit appeler `free` ?',
          choices: [
            'L’appelant, quand il n’en a plus besoin',
            'La fonction elle-même, juste avant son `return`',
            'Personne : il est libéré à la fin de la fonction',
            'Le compilateur, automatiquement',
          ],
          answer: 0,
          explain: 'Le tas n’a pas de ramasse-miettes : le bloc vit jusqu’à ce que **quelqu’un** le libère. La fonction ne peut pas le faire (l’appelant recevrait un pointeur pendant) : c’est l’appelant qui en hérite.',
        },
        {
          id: 'c-5-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            double *v = malloc(3 * sizeof(*v));

            if (v == NULL)
                return 1;
            v[0] = 1.5;
            v[1] = v[0] * 2;
            v[2] = v[1] + v[0];
            printf("%.1f %zu", v[2], 3 * sizeof(*v));
            free(v);
          `,
          choices: ['4.5 24', '4.5 8', '4.5 12', '3.0 24'], answer: 0,
          explain: '`v[1]` = 3.0 et `v[2]` = 3.0 + 1.5 = 4.5. Le bloc fait 3 × 8 = 24 octets (`sizeof(*v)` est la taille d’un `double`).',
          verify: { expect: '4.5 24' },
        },
      ],
    },
  ],
};
