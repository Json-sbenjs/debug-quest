// −6 000 M — Cheminées des Bits : opérateurs bit à bit, masques, décalages, signé/non signé, promotions entières.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z7: Zone = {
  id: 7,
  name: 'Cheminées des Bits',
  short: 'Les bits',
  tag: '−6 000 m',
  biome: 'vents',
  intro: 'Moins six mille. L’eau est brûlante, le fond est noir. **Cheminées des Bits**. On y travaille un bit à la fois : masque, décalage, signe. Note chaque bit avant de le toucher.',
  levels: [
    {
      id: '7-1',
      name: 'Bit à bit',
      goal: 4,
      monsters: ['c_hex', 'c_mask', 'c_hex'],
      lesson: [
        {
          text: 'Les opérateurs bit à bit travaillent sur chaque bit : `&` (ET), `|` (OU), `^` (OU exclusif), `~` (NON). À ne pas confondre avec `&&` et `||`, qui raisonnent en vrai/faux ! (12 s’écrit `1100` en binaire, et 10 s’écrit `1010`.)',
          code: c`
            unsigned int a = 12;
            unsigned int b = 10;

            printf("%u %u %u\n", a & b, a | b, a ^ b);
          `,
          out: '8 14 6',
        },
        {
          text: 'Les littéraux s’écrivent en hexadécimal avec `0x` (`0xFF` = 255)… et en **octal** avec un simple `0` devant : `010` vaut 8 ! Méfie-toi des zéros de tête.',
        },
        {
          text: '`x ^ x` vaut 0, `x ^ 0` vaut `x`, et `(x ^ k) ^ k` redonne `x` : le XOR est son propre inverse. On s’en sert pour les checksums, le chiffrement… et quelques tours de magie.',
        },
        {
          text: '`~` inverse **tous** les bits : sur un `unsigned` de 32 bits, `~0u` vaut 4 294 967 295 (`UINT_MAX`). Affiche en hexadécimal avec `%x` pour y voir clair.',
        },
      ],
      questions: [
        {
          id: 'c-7-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%d %d %d", 6 & 3, 6 | 3, 6 ^ 3);
          `,
          choices: ['2 7 5', '1 1 0', '9 7 5', '2 7 1'], answer: 0,
          explain: '6 = `110`, 3 = `011`. ET : `010` = 2. OU : `111` = 7. OU exclusif (bits différents) : `101` = 5.',
          verify: { expect: '2 7 5' },
        },
        {
          id: 'c-7-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[] = {07, 010, 0x10};

            printf("%d %d %d", t[0], t[1], t[2]);
          `,
          choices: ['7 8 16', '7 10 10', '7 10 16', '7 8 10'], answer: 0,
          explain: 'Un `0` en tête annonce de l’**octal** : `010` = 1 × 8 + 0 = 8. `0x10` est de l’hexadécimal : 16. Le piège classique des tableaux de nombres « alignés » avec des zéros !',
          verify: { expect: '7 8 16' },
        },
        {
          id: 'c-7-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%d %d", 2 & 4, 2 && 4);
          `,
          choices: ['0 1', '1 1', '0 0', '6 1'], answer: 0,
          explain: '`2 & 4` : `010` ET `100` n’ont aucun bit commun → 0. `2 && 4` : deux valeurs non nulles, donc vrai → 1. Le `&` simple n’est **pas** un ET logique !',
          verify: { expect: '0 1' },
        },
        {
          id: 'c-7-1-d', type: 'fill',
          prompt: 'Complète cet échange sans variable temporaire : le programme doit afficher `9 5`.',
          code: c`
            unsigned int x = 5;
            unsigned int y = 9;

            x ^= y;
            y ^= x;
            x ___ y;
            printf("%u %u", x, y);
          `,
          choices: ['^=', '|=', '&=', '+='], answer: 0,
          explain: 'Le célèbre échange par XOR : après `x ^= y`, `x` contient `5 ^ 9` ; `y ^= x` redonne 5 ; et `x ^= y` redonne 9. Joli, mais en vrai code, une variable temporaire est plus claire (et aussi rapide).',
          verify: { expect: '9 5' },
        },
        {
          id: 'c-7-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned int v = 0xF0F0;

            printf("%x %x", ~v & 0xFFFF, v ^ 0xFF00);
          `,
          choices: ['f0f ff0', 'ffff0f0f ff0', 'f0f f0f0', '0f0f 0ff0'], answer: 0,
          explain: '`~v` vaut `0xFFFF0F0F` (32 bits inversés), le masque garde les 16 bits du bas : `0x0F0F`. `0xF0F0 ^ 0xFF00` inverse l’octet du haut : `0x0FF0`. `%x` n’affiche pas les zéros de tête.',
          verify: { expect: 'f0f ff0' },
        },
        {
          id: 'c-7-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            printf("%u", ~0u >> 28);
          `,
          answer: ['15'],
          explain: '`~0u` met les 32 bits à 1. Décalé de 28 vers la droite, il en reste 4 : `1111` = **15**.',
          verify: { expect: '15' },
        },
        {
          id: 'c-7-1-g', type: 'bug',
          prompt: 'Ce code affiche `au moins un est faux` alors que `a` et `b` sont vrais. Quelle ligne est fautive ?',
          code: c`
            int a = 1;
            int b = 2;

            if (a & b)
                printf("les deux sont vrais\n");
            else
                printf("au moins un est faux\n");
          `,
          answer: 4,
          explain: '`1 & 2` compare les bits : `01` et `10` n’ont rien en commun, le résultat vaut 0. Pour un ET **logique** (vrai/faux), c’est `&&`.',
          verify: { fix: 'if (a && b)', expect: 'les deux sont vrais' },
        },
      ],
    },
    {
      id: '7-2',
      name: 'Masques et décalages',
      goal: 4,
      monsters: ['c_shift', 'c_mask', 'c_shift'],
      lesson: [
        {
          text: '`x << n` décale les bits vers la gauche (multiplie par 2 puissance `n`), `x >> n` vers la droite (divise par 2 puissance `n`, pour un non signé).',
          code: c`
            printf("%u %u\n", 3u << 4, 200u >> 3);
          `,
          out: '48 25',
        },
        {
          text: 'Les quatre gestes du masque, avec `1u << n` qui n’allume que le bit `n` : Dans l’ordre : **allumer** le bit `n`, l’**éteindre**, l’**inverser**, et le **tester**.',
          code: c`
            x |= 1u << n;
            x &= ~(1u << n);
            x ^= 1u << n;
            if (x & (1u << n))
                printf("bit %u : 1\n", n);
          `,
        },
        {
          text: 'Pour extraire un champ, on décale puis on masque. Par exemple, la composante verte d’une couleur `0xRRGGBB` : `(c >> 8) & 0xFF`.',
        },
        {
          text: 'Danger : décaler d’autant ou plus que la largeur du type (`x << 32` sur 32 bits) est un comportement indéfini, tout comme décaler un nombre **négatif** vers la gauche. Préfère les `unsigned` pour jouer avec les bits.',
        },
      ],
      questions: [
        {
          id: 'c-7-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%u %u", 5u << 3, 100u >> 2);
          `,
          choices: ['40 25', '15 50', '8 25', '40 98'], answer: 0,
          explain: '`5 << 3` = 5 × 2³ = 40. `100 >> 2` = 100 / 2² = 25.',
          verify: { expect: '40 25' },
        },
        {
          id: 'c-7-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned int x = 0;

            x |= 1u << 3;
            x |= 1u << 0;
            x ^= 1u << 1;
            x &= ~(1u << 0);
            printf("%u", x);
          `,
          choices: ['10', '11', '8', '9'], answer: 0,
          explain: 'On allume les bits 3 et 0 (`1001` = 9), on inverse le bit 1 (`1011` = 11), puis on éteint le bit 0 : `1010` = **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'c-7-2-c', type: 'fill',
          prompt: 'Complète pour extraire la composante verte : le programme doit afficher `255`.',
          code: c`
            unsigned int couleur = 0x3AFF7C;
            unsigned int vert = (couleur ___ 8) & 0xFF;

            printf("%u", vert);
          `,
          choices: ['>>', '<<', '&', '|'], answer: 0,
          explain: 'Le vert occupe les bits 8 à 15. On les ramène tout en bas avec `>> 8` (`0x3AFF`), puis `& 0xFF` ne garde que l’octet du bas : `0xFF` = 255.',
          verify: { expect: '255' },
        },
        {
          id: 'c-7-2-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned int v = 0xB5;
            int n = 0;

            for (int i = 0; i < 8; i++)
                if (v & (1u << i))
                    n++;
            printf("%d", n);
          `,
          choices: ['5', '4', '8', '181'], answer: 0,
          explain: 'On compte les bits allumés : `0xB5` = `1011 0101`, soit **5** bits à 1. C’est le « popcount ».',
          verify: { expect: '5' },
        },
        {
          id: 'c-7-2-e', type: 'bug',
          prompt: 'Ce code déclenche un comportement indéfini. Quelle ligne est fautive ?',
          code: c`
            unsigned int masque = 0;

            for (int i = 0; i <= 32; i++)
                masque |= 1u << i;
            printf("%x\n", masque);
          `,
          answer: 3,
          explain: 'Un `unsigned` fait 32 bits : on ne peut décaler que de 0 à 31. Au dernier tour, `1u << 32` est un comportement indéfini (UBSan : « shift exponent 32 is too large »). Sur x86, il donne souvent… 1 !',
          verify: { sanitize: true, fix: 'for (int i = 0; i < 32; i++)', expect: 'ffffffff' },
        },
        {
          id: 'c-7-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            unsigned int h = 0xA;
            unsigned int l = 0x7;

            printf("%u", (h << 4) | l);
          `,
          answer: ['167'],
          explain: 'On assemble deux quartets : `0xA << 4` = `0xA0`, puis `| 0x7` donne `0xA7` = 10 × 16 + 7 = **167**.',
          verify: { expect: '167' },
        },
        {
          id: 'c-7-2-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned int t[] = {16, 24, 1, 0};

            for (int i = 0; i < 4; i++)
                printf("%d", t[i] != 0 && (t[i] & (t[i] - 1)) == 0);
          `,
          choices: ['1010', '1011', '1110', '0101'], answer: 0,
          explain: '`x & (x - 1)` éteint le bit allumé le plus bas : il vaut 0 seulement pour une **puissance de 2**. 16 et 1 en sont, 24 non, et 0 est exclu par le premier test.',
          verify: { expect: '1010' },
        },
      ],
    },
    {
      id: '7-3',
      name: 'Signé et non signé',
      goal: 4,
      monsters: ['c_sign', 'c_hex', 'c_sign'],
      lesson: [
        {
          text: 'Un `unsigned` ne peut pas être négatif : ses calculs se font **modulo 2³²** (sur 32 bits). Passer sous zéro le renvoie tout en haut. C’est parfaitement défini.',
          code: c`
            unsigned int u = 0;

            u--;
            printf("%u\n", u);
          `,
          out: '4294967295',
        },
        {
          text: 'Un `int` qui déborde (`INT_MAX + 1`), en revanche, est un **comportement indéfini**. Le compilateur a le droit de supposer que ça n’arrive jamais… et d’optimiser en conséquence !',
        },
        {
          text: 'Quand on mélange `int` et `unsigned int`, l’`int` est converti en `unsigned`. Résultat : `-1 < 1u` est **faux**, car −1 devient 4 294 967 295 !',
          code: c`
            if (-1 < 1u)
                printf("logique\n");
            else
                printf("surprise !\n");
          `,
          out: 'surprise !',
        },
        {
          text: 'Piège des boucles descendantes : `for (size_t i = n - 1; i >= 0; i--)` ne s’arrête jamais, car un `size_t` est toujours `>= 0`. `-Wextra` te prévient. L’idiome correct : `for (size_t i = n; i-- > 0; )`.',
        },
      ],
      questions: [
        {
          id: 'c-7-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned char c = 250;

            c += 10;
            printf("%d", c);
          `,
          choices: ['4', '260', '-6', '255'], answer: 0,
          explain: 'Un `unsigned char` va de 0 à 255. 260 ne tient pas : on le réduit modulo 256, ce qui donne **4**. Aucun comportement indéfini : pour les non signés, c’est la règle.',
          verify: { expect: '4' },
        },
        {
          id: 'c-7-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%s", -1 < 1u ? "vrai" : "faux");
          `,
          choices: ['faux', 'vrai', 'Erreur de compilation', '(indéfini)'], answer: 0,
          explain: 'Comparaison `int` / `unsigned` : −1 est converti en `unsigned`, soit 4 294 967 295, qui n’est pas inférieur à 1. Le Globe Signé adore gonfler ainsi !',
          verify: { expect: 'faux' },
        },
        {
          id: 'c-7-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            const char *a = "ab";
            const char *b = "abc";

            if (strlen(a) - strlen(b) > 0)
                printf("a plus long");
            else
                printf("b plus long");
          `,
          choices: ['a plus long', 'b plus long', '(rien)', 'Erreur de compilation'], answer: 0,
          explain: '`strlen` renvoie un `size_t`, **non signé** : 2 − 3 ne vaut pas −1 mais 18 446 744 073 709 551 615, bien supérieur à 0. Il faut comparer directement : `strlen(a) > strlen(b)`.',
          verify: { expect: 'a plus long' },
        },
        {
          id: 'c-7-3-d', type: 'bug',
          prompt: 'Cette boucle doit afficher `321`, mais elle sort du tableau. Quelle ligne est fautive ?',
          code: c`
            int t[3] = {1, 2, 3};

            for (size_t i = 2; i >= 0; i--)
                printf("%d", t[i]);
            printf("\n");
          `,
          answer: 3,
          explain: 'Un `size_t` est toujours `>= 0` : après 0, `i--` repasse à `SIZE_MAX` et la boucle lit hors du tableau. Ici, il faut un compteur **signé** : `for (int i = 2; i >= 0; i--)`.',
          verify: { sanitize: true, fix: 'for (int i = 2; i >= 0; i--)', expect: '321' },
        },
        {
          id: 'c-7-3-e', type: 'fill',
          prompt: 'Complète pour que la comparaison soit correcte : le programme doit afficher `ok`.',
          code: c`
            int solde = -5;
            unsigned int limite = 10;

            if (solde < ___)
                printf("ok");
            else
                printf("bug");
          `,
          choices: ['(int)limite', 'limite', '(unsigned)limite', 'limite + 0u'], answer: 0,
          explain: 'Il faut que la comparaison se fasse en **signé** : on convertit `limite` (qui tient dans un `int`) en `int`. Sinon, −5 devient un énorme `unsigned` et la comparaison est fausse.',
          verify: { expect: 'ok' },
        },
        {
          id: 'c-7-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            unsigned int x = 3;

            printf("%u", x - 5);
          `,
          answer: ['4294967294'],
          explain: '3 − 5 en non signé : on repart du haut, 2³² − 2 = **4 294 967 294**.',
          verify: { expect: '4294967294' },
        },
        {
          id: 'c-7-3-g', type: 'choice',
          prompt: 'Lequel de ces calculs est un **comportement indéfini** ?',
          choices: ['`INT_MAX + 1`', '`UINT_MAX + 1u`', '`0u - 1u`', '`(unsigned char)300`'], answer: 0,
          explain: 'Seul le débordement **signé** est indéfini. Les calculs non signés font le tour du compteur (`UINT_MAX + 1u` vaut 0, `0u - 1u` vaut `UINT_MAX`), et la conversion vers un non signé est elle aussi définie (300 → 44).',
          verify: { program: 'int x = INT_MAX;\nx += 1;\nprintf("%d", x);', sanitize: true },
        },
      ],
    },
    {
      id: '7-4',
      name: 'Promotions',
      goal: 4,
      monsters: ['c_hex', 'c_shift', 'c_sign'],
      lesson: [
        {
          text: 'Dans une expression, les types plus petits qu’un `int` (`char`, `short`, `unsigned char`, `uint8_t`…) sont d’abord **promus** en `int`. Le calcul se fait donc au moins sur 32 bits. `s` vaut 300 (calcul en `int`, pas de débordement), mais `c` vaut 44 : tronqué au rangement (300 − 256).',
          code: c`
            unsigned char a = 200;
            unsigned char b = 100;
            int s = a + b;
            unsigned char c = a + b;

            printf("%d %d\n", s, c);
          `,
          out: '300 44',
        },
        {
          text: 'Conséquence surprenante : `~` sur un `unsigned char` s’applique **après** la promotion. `~(unsigned char)0xF0` ne vaut pas `0x0F`, mais l’`int` `0xFFFFFF0F` (négatif) !',
        },
        {
          text: 'En C, `sizeof(\'a\')` vaut 4 : un littéral caractère est un `int` (en C++, c’est un `char` !). Et `sizeof` n’évalue pas son expression : `sizeof(i++)` ne modifie pas `i`.',
        },
        {
          text: 'Pour des tailles exactes, `<stdint.h>` fournit `int8_t`, `uint16_t`, `uint32_t`, `int64_t`… indispensables pour les formats binaires et les registres matériels.',
        },
      ],
      questions: [
        {
          id: 'c-7-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned char a = 200;
            unsigned char b = 100;

            printf("%d %d", a + b, (unsigned char)(a + b));
          `,
          choices: ['300 44', '44 44', '300 300', '44 300'], answer: 0,
          explain: '`a` et `b` sont promus en `int` : `a + b` vaut 300 sans débordement. C’est seulement en le reconvertissant en `unsigned char` qu’on tronque : 300 − 256 = 44.',
          verify: { expect: '300 44' },
        },
        {
          id: 'c-7-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            printf("%zu %zu", sizeof('a'), sizeof(char));
          `,
          choices: ['4 1', '1 1', '4 4', '1 4'], answer: 0,
          explain: 'En C, `\'a\'` est une constante de type `int` : 4 octets. C’est une différence célèbre avec le C++, où `sizeof(\'a\')` vaut 1.',
          verify: { expect: '4 1' },
        },
        {
          id: 'c-7-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            unsigned char m = 0xF0;

            if (~m == 0x0F)
                printf("egal");
            else
                printf("different");
          `,
          choices: ['different', 'egal', 'Erreur de compilation', '(rien)'], answer: 0,
          explain: '`m` est promu en `int` (`0x000000F0`) **avant** le `~`, qui donne `0xFFFFFF0F` : rien à voir avec `0x0F`. Pour obtenir l’octet inversé, il faut masquer (`~m & 0xFF`) ou reconvertir en `unsigned char`.',
          verify: { expect: 'different' },
        },
        {
          id: 'c-7-4-d', type: 'fill',
          prompt: 'Complète pour que le programme affiche `256`.',
          code: c`
            uint8_t a = 0x80;
            int b = a ___ 1;

            printf("%d", b);
          `,
          choices: ['<<', '>>', '|', '^'], answer: 0,
          explain: '`a` est promu en `int` avant le décalage : `0x80 << 1` vaut `0x100` = 256, sans aucune perte. Le résultat ne serait tronqué que si on le rangeait dans un `uint8_t`.',
          verify: { expect: '256' },
        },
        {
          id: 'c-7-4-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int i = 5;
            size_t s = sizeof(i++);

            printf("%d %zu", i, s);
          `,
          choices: ['5 4', '6 4', '6 8', '5 8'], answer: 0,
          explain: '`sizeof` n’évalue **pas** son opérande (sauf pour un tableau de taille variable) : il regarde seulement son type. `i++` n’est jamais exécuté, `i` vaut toujours 5.',
          verify: { expect: '5 4' },
        },
        {
          id: 'c-7-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            unsigned char c = 200;

            c = c * 2;
            printf("%d", c);
          `,
          answer: ['144'],
          explain: '`c * 2` est calculé en `int` (400), puis rangé dans un `unsigned char` : 400 − 256 = **144**.',
          verify: { expect: '144' },
        },
        {
          id: 'c-7-4-g', type: 'choice',
          prompt: 'Si `a` et `b` sont des `short`, quel est le type de `a + b` ?',
          choices: ['`int`', '`short`', '`long`', '`unsigned short`'], answer: 0,
          explain: 'Promotion entière : les deux `short` deviennent des `int` avant l’addition, et le résultat est un `int`. On peut le vérifier avec `_Generic` (C11), qui choisit une branche selon le type d’une expression.',
          verify: { program: 'short a = 1, b = 2;\nprintf("%s", _Generic(a + b, int: "int", short: "short", default: "autre"));', expect: 'int' },
        },
      ],
    },
    {
      id: '7-B',
      name: 'La Chimère Bit-Flip',
      goal: 6,
      monsters: ['c_bitflip'],
      boss: {
        taunt: [
          'Zéro, un, un, zéro… Tu vois l’octet sur mon ventre ? J’en retourne **un**. Devine lequel.',
          'Tu ne sauras pas quelle tête te mord. Moi non plus. Ça dépend du bit.',
        ],
        defeat: ['Un `^`, au même endroit… et tout revient comme avant.', 'Mes trois têtes sont d’accord. C’est la première fois.'],
      },
      lesson: [
        {
          text: 'La Chimère crache des bits retournés. Pour la combattre, pense **binaire** : chaque chiffre hexadécimal vaut exactement 4 bits (`0xF` = `1111`).',
        },
        {
          text: 'Le XOR avec un masque inverse exactement les bits du masque. Combiné aux décalages, c’est l’arme absolue pour lire et écrire des champs de bits. `0x5A` s’écrit `0101 1010` ; après `^= 0xFF`, on obtient `1010 0101` = `0xA5`, et `haut` vaut `0xA`.',
          code: c`
            uint8_t reg = 0x5A;
            uint8_t haut = 0;

            reg ^= 0xFF;
            haut = reg >> 4;
            printf("%#x %#x\n", reg, haut);
          `,
          out: '0xa5 0xa',
        },
        {
          text: 'Et les pièges de la zone : les promotions en `int`, les conversions signé → non signé dans les comparaisons, et les décalages trop grands. Feu à volonté !',
        },
      ],
      questions: [
        {
          id: 'c-7-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            uint8_t r = 0x5A;

            r ^= 0xFF;
            printf("%X %X", r, r >> 4);
          `,
          choices: ['A5 A', 'A5 5', '5A A', 'FF F'], answer: 0,
          explain: 'XOR avec `0xFF` inverse les 8 bits : `0101 1010` devient `1010 0101` = `0xA5`. Décalé de 4, il reste le quartet du haut : `0xA`. `%X` affiche en majuscules.',
          verify: { expect: 'A5 A' },
        },
        {
          id: 'c-7-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            uint8_t x = 0x81;
            uint8_t rot = (uint8_t)((x << 1) | (x >> 7));

            printf("%02X", rot);
          `,
          choices: ['03', '02', '81', '103'], answer: 0,
          explain: 'Une **rotation** à gauche sur 8 bits : le bit de poids fort sort à gauche et revient à droite. `1000 0001` devient `0000 0011`. Le cast en `uint8_t` jette le 9e bit produit par `x << 1`.',
          verify: { expect: '03' },
        },
        {
          id: 'c-7-b-c', type: 'bug',
          prompt: 'Ce code doit afficher la température maximale, `5`, mais affiche `-3`. Quelle ligne est fautive ?',
          code: c`
            int temperatures[] = {-3, 2, 5};
            unsigned int max = 0;

            for (int i = 0; i < 3; i++)
                if (temperatures[i] > max)
                    max = temperatures[i];
            printf("%d\n", max);
          `,
          answer: 2,
          explain: '`max` est `unsigned` : la comparaison convertit −3 en 4 294 967 293, plus grand que tout ! On garde donc −3 comme « maximum ». Un `int max = 0;` règle le problème.',
          verify: { fix: 'int max = 0;', expect: '5' },
        },
        {
          id: 'c-7-b-d', type: 'fill',
          prompt: 'Complète pour isoler le bit allumé le plus bas (`0x58` s’écrit `0101 1000`) : le programme doit afficher `8`.',
          code: c`
            unsigned int x = 0x58;
            unsigned int bas = x & ___;

            printf("%u", bas);
          `,
          choices: ['-x', '~x', 'x - 1', '(x << 1)'], answer: 0,
          explain: 'En complément à deux, `-x` vaut `~x + 1` : tous les bits sont inversés **sauf** le bit allumé le plus bas (et les zéros en dessous). `x & -x` ne garde donc que ce bit : `1000` = 8.',
          verify: { expect: '8' },
        },
        {
          id: 'c-7-b-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            enum droit {
                LIRE = 4,
                ECRIRE = 2,
                EXEC = 1
            };

            int main(void)
            {
                unsigned int droits = 0755;
                unsigned int groupe = (droits >> 3) & 7;

                printf("%o %d %d", droits, (groupe & ECRIRE) != 0,
                    (groupe & EXEC) != 0);
                return 0;
            }
          `,
          choices: ['755 0 1', '755 1 1', '493 0 1', '755 1 0'], answer: 0,
          explain: 'Les droits Unix sont trois groupes de 3 bits, d’où l’octal ! `0755` = propriétaire 7 (rwx), groupe 5 (r-x), autres 5. Le groupe (`101`) ne peut pas écrire, mais peut exécuter.',
          verify: { expect: '755 0 1' },
        },
        {
          id: 'c-7-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            uint16_t a = 0xFFFF;

            a += 2;
            printf("%u", (unsigned)a);
          `,
          answer: ['1'],
          explain: '`0xFFFF + 2` = `0x10001` (calcul en `int`), puis rangé dans 16 bits : seul `0x0001` reste. Un compteur 16 bits fait le tour du cadran.',
          verify: { expect: '1' },
        },
        {
          id: 'c-7-b-g', type: 'choice',
          prompt: 'Pourquoi écrire `1u << 31` plutôt que `1 << 31` ?',
          choices: [
            '`1 << 31` déborde un `int` signé : comportement indéfini',
            '`1u << 31` est plus rapide',
            '`1 << 31` vaut toujours 0',
            'Il n’y a aucune différence',
          ],
          answer: 0,
          explain: '`1` est un `int` signé : 2³¹ ne tient pas dedans, et le décalage est indéfini en C. Avec `1u`, le calcul se fait en `unsigned` et donne proprement `0x80000000`.',
          verify: { program: 'int n = 31;\nint y = 1 << n;\nprintf("%d", y);', sanitize: true },
        },
        {
          id: 'c-7-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            uint8_t a = 0x0F;
            unsigned int r = (unsigned)~a >> 28;

            printf("%u", r);
          `,
          choices: ['15', '0', '240', '1'], answer: 0,
          explain: '`a` est promu en `int` avant le `~` : on obtient `0xFFFFFFF0`, dont les 24 bits du haut sont à **1**. Décalé de 28, il reste `1111` = 15. Sans promotion, on aurait attendu 0…',
          verify: { expect: '15' },
        },
      ],
    },
  ],
};
