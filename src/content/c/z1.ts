// −10 M — Lagon de Printf : printf et ses formats, types, opérateurs, contrôle du flux.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z1: Zone = {
  id: 1,
  name: 'Lagon de Printf',
  short: 'printf',
  tag: '−10 m',
  biome: 'lagoon',
  intro: 'Dix mètres, fond de sable, visibilité parfaite. **Lagon de Printf**. On voit tout, sauf ce qui cloche : un **type**, un **format**. Un `%d` mal placé, et c’est la Reine qui répond.',
  levels: [
    {
      id: '1-1',
      name: 'Premières bulles',
      goal: 4,
      monsters: ['c_format', 'c_semi', 'c_format'],
      lesson: [
        {
          text: 'Bienvenue à bord, moussaillon ! En C, on affiche avec `printf` (de `<stdio.h>`). Son premier argument est une **chaîne de format** : chaque `%` y annonce une valeur à insérer.',
          code: c`
            #include <stdio.h>

            int main(void)
            {
                printf("Profondeur : %d m\n", 10);
                printf("%s a %d bras\n", "Octet", 8);
                return 0;
            }
          `,
        },
        {
          text: 'Les spécificateurs à connaître : `%d` (int), `%u` (unsigned), `%ld` (long), `%c` (caractère), `%s` (chaîne), `%f` (double), `%x` (hexadécimal), `%p` (pointeur), `%zu` (size_t)… et `%%` pour afficher un vrai `%`.',
          code: c`
            printf("%c%c\n", 'O', 'K');
            printf("%x\n", 255);
            printf("%.2f\n", 3.14159);
            printf("100%%\n");
          `,
          out: 'OK\nff\n3.14\n100%',
        },
        {
          text: 'Entre le `%` et la lettre, on règle la **largeur** et la **précision** : `%5d` complète avec des espaces à gauche, `%-5d` à droite, `%05d` avec des zéros, `%.3f` garde 3 décimales.',
          code: c`
            printf("[%5d]\n", 42);
            printf("[%-5d]\n", 42);
            printf("[%05d]\n", 42);
          `,
          out: '[   42]\n[42   ]\n[00042]',
        },
        {
          text: 'Dernière chose : si le spécificateur ne correspond pas au type de la valeur, c’est un **comportement indéfini**. Compile toujours avec `-Wall -Wextra` : gcc te prévient. Allez, à l’eau !',
        },
      ],
      questions: [
        {
          id: 'c-1-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int bras = 8;

            printf("%d%d", bras, bras / 3);
          `,
          choices: ['82', '8 2', '8, 2', '83'], answer: 0,
          explain: '`printf` n’ajoute **aucun** espace entre les valeurs : on obtient `8` puis `2` collés. Et `8 / 3` entre deux `int` est une division entière : 2.',
          verify: { expect: '82' },
        },
        {
          id: 'c-1-1-b', type: 'choice',
          prompt: 'Quel spécificateur faut-il pour afficher un `size_t` (le type renvoyé par `sizeof`) ?',
          choices: ['`%zu`', '`%d`', '`%s`', '`%c`'], answer: 0,
          explain: '`%zu` : `z` pour la taille de `size_t`, `u` car il est non signé. `%d` attend un `int` : sur 64 bits, `size_t` fait 8 octets, et gcc t’avertit avec `-Wformat`.',
          verify: { program: 'printf("%zu", sizeof(int));', expect: '4' },
        },
        {
          id: 'c-1-1-c', type: 'fill',
          prompt: 'Complète pour afficher `ff`.',
          code: c`
            printf("%___", 255);
          `,
          choices: ['x', 'd', 'o', 'u'], answer: 0,
          explain: '`%x` affiche en **hexadécimal** minuscule : 255 = 15 × 16 + 15 = `ff`. `%d` et `%u` afficheraient 255, et `%o` (octal) afficherait 377.',
          verify: { expect: 'ff' },
        },
        {
          id: 'c-1-1-d', type: 'bug',
          prompt: 'Ce programme refuse de compiler. Quelle ligne est fautive ?',
          code: c`
            int main(void)
            {
                int profondeur = 10

                printf("%d m\n", profondeur);
                return 0;
            }
          `,
          answer: 3,
          explain: 'Il manque le **point-virgule** à la fin de la ligne 3. gcc signale souvent l’erreur… sur la ligne du `printf` (`expected ‘,’ or ‘;’ before ‘printf’`) : pense à regarder juste au-dessus !',
          verify: { compileError: true, fix: '    int profondeur = 10;', expect: '10 m' },
        },
        {
          id: 'c-1-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("[%4d]", 7);
          `,
          choices: ['[   7]', '[7   ]', '[0007]', '[47]'], answer: 0,
          explain: '`%4d` réserve une largeur de **4 caractères** et aligne à droite : trois espaces puis `7`. Pour aligner à gauche : `%-4d`. Pour des zéros : `%04d`.',
          verify: { expect: '[   7]' },
        },
        {
          id: 'c-1-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            printf("%d%%", 50);
          `,
          answer: ['50%'],
          explain: '`%%` est la seule façon d’afficher un `%` avec `printf` : il ne consomme aucun argument. On obtient **50%**.',
          verify: { expect: '50%' },
        },
        {
          id: 'c-1-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int n = printf("abc");

            printf("%d", n);
          `,
          choices: ['abc3', 'abc', 'abc0', '3abc'], answer: 0,
          explain: '`printf` **renvoie** le nombre de caractères écrits (ou une valeur négative en cas d’erreur). Le premier appel affiche `abc` et renvoie 3, que le second affiche.',
          verify: { expect: 'abc3' },
        },
      ],
    },
    {
      id: '1-2',
      name: 'Types et tailles',
      goal: 4,
      monsters: ['c_cast', 'c_format', 'c_semi'],
      lesson: [
        {
          text: 'Chaque variable a un **type** qui fixe sa taille et la façon de lire ses octets. Sur un Linux 64 bits classique : `char` 1 octet, `short` 2, `int` 4, `long` 8, `long long` 8, `float` 4, `double` 8.',
          code: c`
            printf("%zu %zu %zu\n", sizeof(char), sizeof(int), sizeof(long));
          `,
          out: '1 4 8',
        },
        {
          text: '`sizeof(char)` vaut **toujours** 1 : c’est l’unité de mesure. Les autres tailles dépendent de la machine ; la norme ne garantit que des minimums (un `int` fait au moins 16 bits).',
        },
        {
          text: 'Un `char` est un petit **entier** : en ASCII, `\'A\'` vaut 65. On peut donc calculer avec des lettres !',
          code: c`
            char c = 'A' + 2;

            printf("%c %d\n", c, c);
          `,
          out: 'C 67',
        },
        {
          text: 'Les `unsigned` ne sont jamais négatifs : de 0 à `UINT_MAX`. Les limites de chaque type sont dans `<limits.h>`.',
          code: c`
            #include <limits.h>
            #include <stdio.h>

            int main(void)
            {
                printf("%d\n", INT_MAX);
                printf("%u\n", UINT_MAX);
                return 0;
            }
          `,
          out: '2147483647\n4294967295',
        },
      ],
      questions: [
        {
          id: 'c-1-2-a', type: 'output',
          prompt: 'Qu’affiche ce code (Linux 64 bits) ?',
          code: c`
            printf("%zu", sizeof(char) + sizeof(int));
          `,
          choices: ['5', '2', '8', '9'], answer: 0,
          explain: '`sizeof(char)` vaut toujours 1 et `sizeof(int)` vaut 4 sur cette machine : 1 + 4 = **5**.',
          verify: { expect: '5' },
        },
        {
          id: 'c-1-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            char c = 'a';

            printf("%c", c - 32);
          `,
          choices: ['A', 'a', '65', 'a-32'], answer: 0,
          explain: 'En ASCII, `\'a\'` vaut 97 et `\'A\'` vaut 65 : l’écart entre minuscules et majuscules est de **32**. 97 − 32 = 65, affiché avec `%c` : **A**.',
          verify: { expect: 'A' },
        },
        {
          id: 'c-1-2-c', type: 'choice',
          prompt: 'Laquelle de ces affirmations est vraie sur **toutes** les machines ?',
          choices: ['`sizeof(char)` vaut 1', '`sizeof(int)` vaut 4', '`sizeof(long)` vaut 8', '`sizeof(int *)` vaut 8'], answer: 0,
          explain: 'La norme définit `sizeof(char)` comme **1**, par définition. Le reste dépend de la plateforme : `long` fait 4 octets sous Windows 64 bits, et un pointeur 4 octets sur une machine 32 bits.',
          verify: { program: 'printf("%zu", sizeof(char));', expect: '1' },
        },
        {
          id: 'c-1-2-d', type: 'fill',
          prompt: 'Complète pour afficher `3.50`.',
          code: c`
            double prix = 3.5;

            printf("%___f", prix);
          `,
          choices: ['.2', '2', '.1', '3'], answer: 0,
          explain: 'Après le point, c’est la **précision** : `%.2f` garde 2 décimales. Sans point, `%2f` est une largeur minimale : on garde les 6 décimales par défaut (`3.500000`).',
          verify: { expect: '3.50' },
        },
        {
          id: 'c-1-2-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 7;
            double d = x / 2;

            printf("%.1f", d);
          `,
          choices: ['3.0', '3.5', '3', '4.0'], answer: 0,
          explain: '`x / 2` est calculé **entre deux int** (division entière : 3) **avant** d’être rangé dans le `double`. Le Crabe Conversion adore ce piège ! Il fallait écrire `x / 2.0`.',
          verify: { expect: '3.0' },
        },
        {
          id: 'c-1-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            printf("%d", 'B' - 'A' + 1);
          `,
          answer: ['2'],
          explain: 'Les caractères sont des entiers : `\'B\' - \'A\'` vaut 1 (66 − 65), plus 1 donne **2**. C’est l’astuce classique pour connaître le rang d’une lettre.',
          verify: { expect: '2' },
        },
        {
          id: 'c-1-2-g', type: 'bug',
          prompt: 'Ce code doit afficher `Moyenne : 2.5` mais affiche n’importe quoi. Quelle ligne est fautive ?',
          code: c`
            int a = 5;
            int b = 2;
            double moyenne = (double)a / b;

            printf("Moyenne : %d\n", moyenne);
          `,
          answer: 5,
          explain: '`%d` attend un `int`, mais on lui donne un `double` : **comportement indéfini** (sur x86-64, il lit carrément le mauvais registre !). Il faut `%f`, ici `%.1f`. La ligne 3 est correcte grâce au cast.',
          verify: { fix: 'printf("Moyenne : %.1f\\n", moyenne);', expect: 'Moyenne : 2.5' },
        },
      ],
    },
    {
      id: '1-3',
      name: 'Opérateurs',
      goal: 4,
      monsters: ['c_semi', 'c_cast', 'c_loop'],
      lesson: [
        {
          text: 'Entre deux entiers, `/` fait une division **entière** : la partie décimale est tronquée, vers zéro. `%` donne le reste, qui prend le **signe du dividende**.',
          code: c`
            printf("%d %d\n", 7 / 2, 7 % 2);
            printf("%d %d\n", -7 / 2, -7 % 2);
            printf("%.1f\n", 7 / 2.0);
          `,
          out: '3 1\n-3 -1\n3.5',
        },
        {
          text: '`i++` renvoie l’**ancienne** valeur puis incrémente ; `++i` incrémente puis renvoie la **nouvelle**. **Hors norme Epitech** : la norme veut **une seule action par ligne** (C-L1), donc pas de `i++` caché dans un calcul dans tes projets. Mais il faut savoir le lire !',
          code: c`
            int i = 5;
            int a = i++;
            int b = ++i;

            printf("a = %d, b = %d, i = %d\n", a, b, i);
          `,
          out: 'a = 5, b = 7, i = 7',
        },
        {
          text: '`&&` et `||` sont **paresseux** : si le résultat est connu après l’opérande de gauche, celui de droite n’est même pas évalué. Une comparaison vaut `1` (vrai) ou `0` (faux). Ici, `10 / n` n’est jamais calculé : pas de division par zéro !',
          code: c`
            int n = 0;

            if (n != 0 && 10 / n > 1)
                printf("jamais\n");
            printf("%d\n", 3 > 2);
          `,
          out: '1',
        },
        {
          text: 'Le **cast** `(type)` convertit explicitement : `(double)7 / 2` vaut 3.5. Mais attention aux priorités : `(double)(7 / 2)` vaut 3.0, car la division entière a déjà eu lieu !',
        },
      ],
      questions: [
        {
          id: 'c-1-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%d %d", 17 / 5, 17 % 5);
          `,
          choices: ['3 2', '3.4 2', '3 3', '2 3'], answer: 0,
          explain: '17 = 3 × 5 + 2 : le quotient entier est **3** et le reste **2**.',
          verify: { expect: '3 2' },
        },
        {
          id: 'c-1-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int i = 3;
            int j = i++ + 10;

            printf("%d %d", i, j);
          `,
          choices: ['4 13', '4 14', '3 13', '3 14'], answer: 0,
          explain: '`i++` vaut l’**ancienne** valeur (3) dans l’expression : `j = 3 + 10 = 13`. Ensuite `i` passe à 4. **Hors norme Epitech** (C-L1) : un `i++` au milieu d’un calcul, c’est deux actions sur une ligne. Dans tes projets : `j = i + 10;` puis `i++;`.',
          verify: { expect: '4 13' },
        },
        {
          id: 'c-1-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%d", -7 % 3);
          `,
          choices: ['-1', '2', '1', '-2'], answer: 0,
          explain: 'Depuis C99, la division tronque vers zéro : `-7 / 3` vaut −2, et le reste vaut `-7 - (-2 * 3)` = **−1**. Le reste a le signe du dividende (contrairement au modulo mathématique, qui donnerait 2).',
          verify: { expect: '-1' },
        },
        {
          id: 'c-1-3-d', type: 'fill',
          prompt: 'Complète pour que le programme affiche `3.5`.',
          code: c`
            int total = 7;
            int n = 2;
            double moy = ___;

            printf("%.1f", moy);
          `,
          choices: ['(double)total / n', '(double)(total / n)', 'total / n', '(int)total / n'], answer: 0,
          explain: 'Le cast s’applique à `total` **avant** la division, donc la division se fait en `double` : 3.5. Avec `(double)(total / n)`, la division entière a déjà donné 3.',
          verify: { expect: '3.5' },
        },
        {
          id: 'c-1-3-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int a = 0;
            int b = 0;

            if (a++ || b++)
                printf("vrai ");
            printf("%d %d", a, b);
          `,
          choices: ['1 1', '1 0', 'vrai 1 1', '0 0'], answer: 0,
          explain: '`a++` vaut 0 (faux) : `||` doit donc évaluer `b++`, qui vaut 0 aussi. La condition est fausse, mais les **deux** incrémentations ont eu lieu : `1 1`. **Hors norme Epitech** (C-L1) : des `++` dans une condition, à ne jamais écrire dans tes projets !',
          verify: { expect: '1 1' },
        },
        {
          id: 'c-1-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            printf("%d", 2 + 3 * 4 % 5);
          `,
          answer: ['4'],
          explain: '`*` et `%` ont la même priorité et s’évaluent de gauche à droite : `3 * 4 = 12`, puis `12 % 5 = 2`. Enfin `2 + 2` = **4**.',
          verify: { expect: '4' },
        },
        {
          id: 'c-1-3-g', type: 'choice',
          prompt: 'Que vaut `x` après `int x = (1, 2, 3);` ?',
          choices: ['3', '1', '6', 'Ça ne compile pas'], answer: 0,
          explain: 'C’est l’**opérateur virgule** : il évalue ses opérandes de gauche à droite et renvoie le **dernier**. Les parenthèses sont indispensables : sans elles, la virgule serait un séparateur.',
          verify: { program: 'int x = (1, 2, 3);\nprintf("%d", x);', expect: '3' },
        },
      ],
    },
    {
      id: '1-4',
      name: 'Courants et boucles',
      goal: 4,
      monsters: ['c_loop', 'c_semi', 'c_loop'],
      lesson: [
        {
          text: '`if`/`else` choisit, `while` et `for` répètent. En C, une condition est vraie dès qu’elle est **différente de 0**.',
          code: c`
            int n = 3;

            for (int i = 0; i < 3; i++)
                printf("%d ", i);
            while (n > 0) {
                printf("*");
                n--;
            }
          `,
          out: '0 1 2 ***',
        },
        {
          text: '`do { … } while (cond);` exécute le corps **au moins une fois** avant de tester. `break` sort de la boucle, `continue` saute au tour suivant.',
        },
        {
          text: 'Dans un `switch`, l’exécution **continue dans le case suivant** tant qu’il n’y a pas de `break` : c’est le *fall-through*.',
          code: c`
            switch (2) {
                case 1:
                    printf("un ");
                case 2:
                    printf("deux ");
                case 3:
                    printf("trois ");
            }
          `,
          out: 'deux trois ',
        },
        {
          text: 'Piège classique : `if (x = 0)` **affecte** 0 à x, et la condition est donc fausse. Pour comparer, c’est `==`. Avec `-Wall`, gcc te suggère des parenthèses : écoute-le !',
        },
      ],
      questions: [
        {
          id: 'c-1-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            for (int i = 0; i < 10; i += 3)
                printf("%d", i);
          `,
          choices: ['0369', '036', '03691', '0 3 6 9'], answer: 0,
          explain: '`i` prend 0, 3, 6, 9 ; au tour suivant il vaut 12, la condition `i < 10` est fausse. Sans espace dans le format, tout est collé : **0369**.',
          verify: { expect: '0369' },
        },
        {
          id: 'c-1-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 1;

            switch (x) {
                case 0:
                    printf("A");
                case 1:
                    printf("B");
                case 2:
                    printf("C");
                    break;
                case 3:
                    printf("D");
            }
          `,
          choices: ['BC', 'B', 'BCD', 'ABC'], answer: 0,
          explain: 'On entre au `case 1` (B), puis on **tombe** dans le `case 2` (C) faute de `break`. Le `break` du `case 2` nous fait sortir : **BC**.',
          verify: { expect: 'BC' },
        },
        {
          id: 'c-1-4-c', type: 'bug',
          prompt: 'Ce code affiche `PV : 0` au lieu de `PV : 3`. Quelle ligne est fautive ?',
          code: c`
            int pv = 3;

            if (pv = 0)
                printf("Perdu !\n");
            else
                printf("PV : %d\n", pv);
          `,
          answer: 3,
          explain: '`pv = 0` est une **affectation** : elle met 0 dans `pv` et vaut 0, donc on passe dans le `else`… avec un `pv` écrasé ! Il fallait `pv == 0`.',
          verify: { fix: 'if (pv == 0)', expect: 'PV : 3' },
        },
        {
          id: 'c-1-4-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int n = 5;

            do {
                printf("%d", n);
                n++;
            } while (n < 3);
          `,
          choices: ['5', '(rien)', '56', '345'], answer: 0,
          explain: 'Un `do … while` exécute son corps **avant** le premier test : il affiche 5, puis `6 < 3` est faux et la boucle s’arrête.',
          verify: { expect: '5' },
        },
        {
          id: 'c-1-4-e', type: 'fill',
          prompt: 'Complète pour afficher `1245`.',
          code: c`
            for (int i = 1; i <= 5; i++) {
                if (i == 3)
                    ___;
                printf("%d", i);
            }
          `,
          choices: ['continue', 'break', 'return 0', 'i = 5'], answer: 0,
          explain: '`continue` saute la fin du corps et passe directement à `i++` : le 3 n’est pas affiché. `break` (ou `return`) arrêterait tout après `12`.',
          verify: { expect: '1245' },
        },
        {
          id: 'c-1-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            int n = 3;

            while (n--)
                printf("%d", n);
          `,
          answer: ['210'],
          explain: '`n--` teste l’**ancienne** valeur puis décrémente : on teste 3 et on affiche 2, on teste 2 et on affiche 1, on teste 1 et on affiche 0. Puis on teste 0 : fin. Résultat : **210**. **Hors norme Epitech** (C-L1) : modifier `n` dans la condition du `while`. À la norme : `while (n > 0)`, et `n--;` en début de boucle.',
          verify: { expect: '210' },
        },
        {
          id: 'c-1-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            static void afficher_ligne(int i)
            {
                for (int j = 0; j < 3; j++) {
                    if (j == i)
                        break;
                    printf("%d%d ", i, j);
                }
            }

            int main(void)
            {
                for (int i = 0; i < 3; i++)
                    afficher_ligne(i);
                return 0;
            }
          `,
          choices: ['10 20 21', '00 11 22', '01 02 12', '10 20 21 22'], answer: 0,
          explain: '`break` ne sort que de la boucle **la plus proche** (celle de `j`) : on revient dans `main`, qui passe au `i` suivant. Pour chaque `i`, on affiche les `j` strictement inférieurs : rien pour 0, `10` pour 1, `20 21` pour 2.',
          verify: { expect: '10 20 21' },
        },
      ],
    },
    {
      id: '1-B',
      name: 'La Méduse Reine Printf',
      goal: 6,
      monsters: ['c_printf'],
      boss: {
        taunt: [
          'Approche. J’affiche tout ce qu’on me donne. **Tout.** Même ce que tu as oublié de me donner.',
          'Un `%` par tentacule. Compte-les, compte tes arguments. S’il en manque un, je me sers dans la mémoire.',
        ],
        defeat: ['Le compte est bon. `%s`, `%d`, rien qui dépasse… Que c’est vexant.', 'Descends. En bas, ils ne se contentent pas de mal afficher.'],
      },
      lesson: [
        {
          text: 'La Méduse Reine garde la sortie du lagon : elle connaît **tous** les formats de `printf`. Révisons les plus traîtres : `%x`/`%X` (hexadécimal), `%o` (octal), `%+d` (signe forcé).',
          code: c`
            printf("%x %X %o\n", 255, 255, 8);
            printf("%+d %+d\n", 5, -5);
          `,
          out: 'ff FF 10\n+5 -5',
        },
        {
          text: '`%s` attend l’adresse d’une chaîne terminée par `\'\\0\'`. `%.3s` n’en affiche que les 3 premiers caractères. Et `%*d` lit la largeur… dans les arguments !',
          code: c`
            printf("%.3s\n", "Octopus");
            printf("[%*d]\n", 4, 7);
          `,
          out: 'Oct\n[   7]',
        },
        {
          text: 'Mon dernier conseil : `printf` ne vérifie **rien** à l’exécution. Un `%s` pour un `char` ou un `%d` pour un `double`, et c’est le comportement indéfini. Ses tentacules n’attendent que ça !',
        },
      ],
      questions: [
        {
          id: 'c-1-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%x-%o", 26, 26);
          `,
          choices: ['1a-32', '1A-32', '26-26', '1a-26'], answer: 0,
          explain: '26 = 1 × 16 + 10 : en hexadécimal **1a** (minuscule avec `%x`). En octal, 26 = 3 × 8 + 2 : **32**.',
          verify: { expect: '1a-32' },
        },
        {
          id: 'c-1-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%.3s|%5.1f", "abyssal", 3.14159);
          `,
          choices: ['aby|  3.1', 'aby|3.1', 'abyssal|  3.1', 'aby|3.14159'], answer: 0,
          explain: '`%.3s` coupe la chaîne après 3 caractères (`aby`). `%5.1f` : 1 décimale (`3.1`, 3 caractères) dans une largeur de 5, donc deux espaces devant.',
          verify: { expect: 'aby|  3.1' },
        },
        {
          id: 'c-1-b-c', type: 'bug',
          prompt: 'Ce programme plante (segmentation fault). Quelle ligne est fautive ?',
          code: c`
            char initiale = 'O';

            printf("Initiale : %s\n", initiale);
          `,
          answer: 3,
          explain: '`%s` attend une **adresse** de chaîne. On lui passe le caractère `\'O\'` (79) : `printf` va lire la mémoire à l’adresse 79… et c’est le crash. Pour un caractère : `%c`.',
          verify: { sanitize: true, fix: 'printf("Initiale : %c\\n", initiale);', expect: 'Initiale : O' },
        },
        {
          id: 'c-1-b-d', type: 'fill',
          prompt: 'Complète pour afficher `+7`.',
          code: c`
            printf("%___d", 7);
          `,
          choices: ['+', '-', '0', ' '], answer: 0,
          explain: 'Le drapeau `+` force l’affichage du signe, même pour un nombre positif. `-` aligne à gauche, `0` complète avec des zéros, et l’espace met un espace devant les positifs.',
          verify: { expect: '+7' },
        },
        {
          id: 'c-1-b-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("[%-4s]", "ab");
          `,
          choices: ['[ab  ]', '[  ab]', '[ab]', '[abab]'], answer: 0,
          explain: 'Largeur 4, alignée à **gauche** grâce au `-` : `ab` suivi de deux espaces.',
          verify: { expect: '[ab  ]' },
        },
        {
          id: 'c-1-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            printf("%d %c", 'A', 66);
          `,
          answer: ['65 B'],
          explain: 'Le même entier s’affiche différemment selon le format : `%d` montre le code de `\'A\'` (65), `%c` montre le caractère de code 66 (B).',
          verify: { expect: '65 B' },
        },
        {
          id: 'c-1-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            if (printf("abc") == 3)
                printf("!");
          `,
          choices: ['abc!', 'abc', '!', '3!'], answer: 0,
          explain: 'L’appel dans la condition **affiche** `abc` et renvoie 3 (le nombre de caractères écrits). La condition est vraie : on affiche ensuite `!`.',
          verify: { expect: 'abc!' },
        },
        {
          id: 'c-1-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int largeur = 3;

            printf("[%*d]", largeur, 5);
          `,
          choices: ['[  5]', '[35]', '[5  ]', '[   5]'], answer: 0,
          explain: 'L’étoile de `%*d` dit : « la largeur est le prochain argument ». `printf` lit donc 3 pour la largeur, puis 5 pour la valeur : deux espaces et `5`.',
          verify: { expect: '[  5]' },
        },
      ],
    },
  ],
};
