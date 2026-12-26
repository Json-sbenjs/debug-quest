// −3 000 M — Cité Engloutie : struct, typedef, enum, unions, padding, listes chaînées.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z6: Zone = {
  id: 6,
  name: 'Cité Engloutie',
  short: 'Structures',
  tag: '−3 000 m',
  biome: 'sunken',
  intro: 'Trois mille mètres. **Cité Engloutie**. Ici on bâtissait en **structures** : des champs posés l’un sur l’autre, et du vide entre eux pour l’alignement. Compte les pierres, puis compte les trous.',
  levels: [
    {
      id: '6-1',
      name: 'Structures',
      goal: 4,
      monsters: ['c_arrow', 'c_padding', 'c_arrow'],
      lesson: [
        {
          text: 'Une `struct` regroupe plusieurs champs, de types différents, sous un même nom. On accède à un champ avec le point `.`.',
          code: c`
            struct plongeur {
                char nom[16];
                int profondeur;
                double oxygene;
            };

            int main(void)
            {
                struct plongeur p = {"Octet", 300, 0.75};

                printf("%s %d\n", p.nom, p.profondeur);
                return 0;
            }
          `,
          out: 'Octet 300',
        },
        {
          text: 'Les initialiseurs **désignés** (C99) nomment les champs : `struct plongeur q = {.profondeur = 80, .nom = "Bernard"};`. Les champs oubliés valent 0.',
        },
        {
          text: 'Avec un pointeur sur une struct, on écrit `ptr->champ`, raccourci de `(*ptr).champ`. Attention : `*ptr.champ` se lit `*(ptr.champ)`, car le `.` est prioritaire sur l’étoile ! Ici, `ptr->profondeur += 10` est pareil que `(*ptr).profondeur += 10`.',
          code: c`
            struct plongeur *ptr = &p;

            ptr->profondeur += 10;
          `,
        },
        {
          text: 'On peut **affecter** une struct à une autre : copie champ par champ, tableaux compris ! Mais on ne peut pas les comparer avec `==` : il faut comparer champ par champ.',
        },
      ],
      questions: [
        {
          id: 'c-6-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            struct pt {
                int x;
                int y;
            };

            int main(void)
            {
                struct pt a = {2, 3};
                struct pt b = a;

                b.x = 10;
                printf("%d %d %d", a.x, b.x, b.y);
                return 0;
            }
          `,
          choices: ['2 10 3', '10 10 3', '2 2 3', '10 2 3'], answer: 0,
          explain: '`b = a` fait une **copie** complète : `b` est une struct indépendante. Modifier `b.x` ne touche pas `a`.',
          verify: { expect: '2 10 3' },
        },
        {
          id: 'c-6-1-b', type: 'fill',
          prompt: 'Complète pour que le programme affiche `300`.',
          code: c`
            struct sub { int prof; };

            static void plonge(struct sub *s)
            {
                s___prof += 100;
            }

            int main(void)
            {
                struct sub n = {200};

                plonge(&n);
                printf("%d", n.prof);
                return 0;
            }
          `,
          choices: ['->', '.', '*', '::'], answer: 0,
          explain: '`s` est un **pointeur** : on accède au champ avec `->`. Le point ne marche que sur une struct elle-même (il faudrait `(*s).prof`), et `::` n’existe qu’en C++.',
          verify: { expect: '300' },
        },
        {
          id: 'c-6-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            struct cfg {
                int a;
                int b;
                int c;
            };

            int main(void)
            {
                struct cfg k = {.c = 3, .a = 1};

                printf("%d%d%d", k.a, k.b, k.c);
                return 0;
            }
          `,
          choices: ['103', '130', '310', '13'], answer: 0,
          explain: 'Les initialiseurs désignés peuvent être dans n’importe quel ordre. `b` n’est pas cité : il vaut **0**.',
          verify: { expect: '103' },
        },
        {
          id: 'c-6-1-d', type: 'bug',
          prompt: 'Ce code ne compile pas. Quelle ligne est fautive ?',
          code: c`
            struct pt {
                int x;
                int y;
            };

            int main(void)
            {
                struct pt a = {1, 2};
                struct pt b = {1, 2};

                if (a == b)
                    printf("egaux\n");
                return 0;
            }
          `,
          answer: 11,
          explain: 'Le C ne sait pas comparer deux structs avec `==` (« invalid operands to binary == »). Il faut comparer champ par champ : `a.x == b.x && a.y == b.y`. Et surtout pas `memcmp`, à cause du padding !',
          verify: { compileError: true, fix: '    if (a.x == b.x && a.y == b.y)', expect: 'egaux' },
        },
        {
          id: 'c-6-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            struct boite {
                int t[3];
            };

            int main(void)
            {
                struct boite a = {{1, 2, 3}};
                struct boite b = a;

                b.t[0] = 9;
                printf("%d %d", a.t[0], b.t[0]);
                return 0;
            }
          `,
          choices: ['1 9', '9 9', '1 1', '9 1'], answer: 0,
          explain: 'Surprise : on ne peut pas affecter un tableau avec `=`… sauf s’il est **dans une struct** ! La copie de la struct copie tout le tableau : `a` et `b` sont indépendantes.',
          verify: { expect: '1 9' },
        },
        {
          id: 'c-6-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            struct pt {
                int x;
                int y;
            };

            int main(void)
            {
                struct pt t[3] = {{1, 2}, {3, 4}, {5, 6}};
                struct pt *p = t + 1;

                printf("%d%d", p->y, (p + 1)->x);
                return 0;
            }
          `,
          answer: ['45'],
          explain: '`p` pointe sur `t[1]` = `{3, 4}` : `p->y` vaut 4. `p + 1` avance d’**une struct entière** jusqu’à `t[2]`, dont le `x` vaut 5.',
          verify: { expect: '45' },
        },
        {
          id: 'c-6-1-g', type: 'choice',
          prompt: 'Avec `struct s *p;`, comment le compilateur lit-il `*p.champ` ?',
          choices: [
            '`*(p.champ)` : une erreur, car `p` est un pointeur',
            '`(*p).champ`',
            '`p->champ`',
            '`&p->champ`',
          ],
          answer: 0,
          explain: 'Le `.` est prioritaire sur l’étoile : `*p.champ` signifie `*(p.champ)`. Comme `p` est un pointeur, `p.champ` n’a pas de sens (« request for member in something not a structure »). D’où l’invention de `->`.',
          verify: { program: 'struct s { int champ; };\nstruct s v = {1};\nstruct s *p = &v;\nprintf("%d", *p.champ);', compileError: true },
        },
      ],
    },
    {
      id: '6-2',
      name: 'typedef et enum',
      goal: 4,
      monsters: ['c_padding', 'c_arrow', 'c_union'],
      lesson: [
        {
          text: '`typedef` donne un **nouveau nom** à un type. Très pratique pour ne pas répéter `struct` partout. Ensuite, `vec2_t v = {1, 2};` suffit : plus besoin d’écrire `struct`. La norme Epitech veut que le nom d’un `typedef` finisse par `_t`.',
          code: c`
            typedef struct {
                int x;
                int y;
            } vec2_t;

            typedef unsigned char octet_t;
          `,
        },
        {
          text: 'Une `enum` définit des constantes entières nommées. La première vaut 0, et chacune vaut la précédente + 1, sauf valeur explicite.',
          code: c`
            enum zone {
                LAGON,
                RECIF,
                EPAVE = 10,
                VARECH
            };

            // LAGON = 0, RECIF = 1, EPAVE = 10, VARECH = 11
          `,
        },
        {
          text: 'En C, une `enum` n’est qu’un entier : on l’affiche avec `%d`, et le compilateur te laisse y ranger 42. Mais avec `-Wall`, il signale un `switch` qui oublie une valeur.',
        },
        {
          text: 'Pour une struct qui pointe vers elle-même (un maillon de liste), le nom du `typedef` n’existe pas encore à l’intérieur : on utilise le nom avec `struct`. (Dans les accolades, `maillon_t` n’existe pas encore.)',
          code: c`
            typedef struct maillon {
                int val;
                struct maillon *suiv;
            } maillon_t;
          `,
        },
      ],
      questions: [
        {
          id: 'c-6-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            enum zone {
                LAGON,
                RECIF,
                EPAVE = 10,
                VARECH
            };

            int main(void)
            {
                printf("%d %d %d", LAGON, RECIF, VARECH);
                return 0;
            }
          `,
          choices: ['0 1 11', '1 2 11', '0 1 3', '0 1 4'], answer: 0,
          explain: 'On commence à 0 : `LAGON` = 0, `RECIF` = 1. `EPAVE` est forcée à 10, donc `VARECH`, qui la suit, vaut **11**.',
          verify: { expect: '0 1 11' },
        },
        {
          id: 'c-6-2-b', type: 'output',
          prompt: 'Qu’affiche ce code (Linux 64 bits) ?',
          code: c`
            typedef int profondeur_t;
            typedef profondeur_t *pprof_t;

            int main(void)
            {
                profondeur_t p = 300;
                pprof_t q = &p;

                *q += 1;
                printf("%d %zu", p, sizeof(pprof_t));
                return 0;
            }
          `,
          choices: ['301 8', '300 4', '301 4', '300 8'], answer: 0,
          explain: '`typedef` ne crée pas de nouveau type, juste un **alias** : `profondeur_t` est un `int`, `pprof_t` un `int *`. On modifie `p` via `q`, et un pointeur fait 8 octets.',
          verify: { expect: '301 8' },
        },
        {
          id: 'c-6-2-c', type: 'fill',
          prompt: 'Complète le dernier `case` : le programme doit afficher `plonge`.',
          code: c`
            enum etat {
                REPOS,
                NAGE,
                PLONGE
            };

            static const char *donner_nom(enum etat e)
            {
                switch (e) {
                    case REPOS:
                        return "repos";
                    case NAGE:
                        return "nage";
                    case ___:
                        return "plonge";
                }
                return "?";
            }

            int main(void)
            {
                printf("%s", donner_nom(2));
                return 0;
            }
          `,
          choices: ['PLONGE', 'NAGE', '3', 'etat'], answer: 0,
          explain: '`PLONGE` vaut 2, comme l’argument. `NAGE` serait un `case` en double (erreur), 3 ne correspondrait pas, et `etat` est un nom de type, pas une constante.',
          verify: { expect: 'plonge' },
        },
        {
          id: 'c-6-2-d', type: 'bug',
          prompt: 'Ce code ne compile pas. Quelle ligne est fautive ?',
          code: c`
            typedef struct noeud {
                int val;
                noeud_t *suiv;
            } noeud_t;

            int main(void)
            {
                noeud_t b = {2, NULL};
                noeud_t a = {1, &b};

                printf("%d\n", a.val + a.suiv->val);
                return 0;
            }
          `,
          answer: 3,
          explain: 'À la ligne 3, le `typedef` n’est pas encore terminé : le nom `noeud_t` n’existe pas (« unknown type name »). Mais l’étiquette `struct noeud`, elle, est déjà connue : `struct noeud *suiv;`.',
          verify: { compileError: true, fix: '    struct noeud *suiv;', expect: '3' },
        },
        {
          id: 'c-6-2-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            enum direction {
                NORD = 1,
                EST = 2,
                SUD = 4,
                OUEST = 8
            };

            int main(void)
            {
                int dir = NORD | SUD;

                printf("%d %d", dir, (dir & EST) != 0);
                return 0;
            }
          `,
          choices: ['5 0', '5 1', '3 0', '6 0'], answer: 0,
          explain: 'Des puissances de 2 forment des **drapeaux** combinables : `NORD | SUD` = 1 + 4 = 5. Le bit de `EST` (2) n’est pas allumé : le test vaut 0. Les Cheminées des Bits t’en diront plus !',
          verify: { expect: '5 0' },
        },
        {
          id: 'c-6-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            typedef struct {
                int pv;
                int max;
            } jauge_t;

            static int calculer_pourcent(const jauge_t *j)
            {
                return j->pv * 100 / j->max;
            }

            int main(void)
            {
                jauge_t o2 = {.max = 80, .pv = 20};

                printf("%d%%", calculer_pourcent(&o2));
                return 0;
            }
          `,
          answer: ['25%'],
          explain: '20 × 100 / 80 = 25, suivi de `%%` qui affiche un `%`. Multiplier **avant** de diviser évite que la division entière donne 0 (20 / 80 = 0 !).',
          verify: { expect: '25%' },
        },
        {
          id: 'c-6-2-g', type: 'choice',
          prompt: 'Que vaut `sizeof(enum zone)` avec gcc sur x86-64 ?',
          choices: ['4', '1', '8', 'Le nombre de constantes'], answer: 0,
          explain: 'La norme laisse le choix au compilateur, mais gcc utilise un `int` (4 octets) tant que les valeurs y tiennent. Une `enum` ne stocke qu’une valeur à la fois, pas la liste !',
          verify: { program: 'enum zone { A, B, C };\nprintf("%zu", sizeof(enum zone));', expect: '4' },
        },
      ],
    },
    {
      id: '6-3',
      name: 'Unions et padding',
      goal: 4,
      monsters: ['c_union', 'c_padding', 'c_union'],
      lesson: [
        {
          text: 'Le compilateur **aligne** les champs : un `int` commence à une adresse multiple de 4, un `double` de 8… Il insère donc des octets de **padding** (rembourrage) invisibles.',
          code: c`
            struct a {
                char c;
                int i;
            };

            struct b {
                char c1;
                int i;
                char c2;
            };

            struct c {
                int i;
                char c1;
                char c2;
            };

            // a : 1 + 3 + 4 = 8 octets
            // b : 1 + 3 + 4 + 1 + 3 = 12 octets
            // c : 4 + 1 + 1 + 2 = 8 octets
          `,
        },
        {
          text: 'La taille d’une struct est un multiple de son plus grand alignement. Ranger les champs du plus grand au plus petit réduit souvent le padding. `offsetof(type, champ)` (de `<stddef.h>`) donne la position d’un champ.',
        },
        {
          text: 'Une `union` **superpose** ses champs : ils partagent la même mémoire, et sa taille est celle du plus grand. On n’y range qu’une valeur à la fois.',
          code: c`
            union valeur {
                int i;
                float f;
                char octets[4];
            };

            // sizeof(union valeur) = 4
          `,
        },
        {
          text: 'Écrire un champ puis en lire un autre réinterprète les mêmes octets (autorisé en C, pas en C++). On associe souvent l’union à une `enum` qui dit quel champ est valide : une union **étiquetée**.',
        },
      ],
      questions: [
        {
          id: 'c-6-3-a', type: 'output',
          prompt: 'Qu’affiche ce code (gcc, x86-64) ?',
          code: c`
            struct s {
                char c;
                int i;
                char d;
            };

            int main(void)
            {
                printf("%zu", sizeof(struct s));
                return 0;
            }
          `,
          choices: ['12', '6', '8', '9'], answer: 0,
          explain: '`c` (1) + 3 octets de padding pour aligner `i` (4) + `d` (1) + 3 octets de padding final, pour que la taille soit un multiple de 4 (sinon, dans un tableau, le `i` suivant serait mal aligné) : **12**.',
          verify: { expect: '12' },
        },
        {
          id: 'c-6-3-b', type: 'output',
          prompt: 'Qu’affiche ce code (gcc, x86-64) ?',
          code: c`
            struct a {
                char c;
                double d;
                char e;
            };

            struct b {
                double d;
                char c;
                char e;
            };

            int main(void)
            {
                printf("%zu %zu", sizeof(struct a), sizeof(struct b));
                return 0;
            }
          `,
          choices: ['24 16', '10 10', '24 24', '16 16'], answer: 0,
          explain: 'Dans `a`, le `double` doit être aligné sur 8 : 1 + 7 + 8 + 1 + 7 = 24. Dans `b`, les deux `char` se tassent après le `double` : 8 + 1 + 1 + 6 = 16. Mêmes champs, 8 octets d’écart !',
          verify: { expect: '24 16' },
        },
        {
          id: 'c-6-3-c', type: 'output',
          prompt: 'Qu’affiche ce code (gcc, x86-64) ?',
          code: c`
            struct s {
                char tag;
                short n;
                int v;
            };

            int main(void)
            {
                printf("%zu %zu %zu", offsetof(struct s, n), offsetof(struct s, v),
                    sizeof(struct s));
                return 0;
            }
          `,
          choices: ['2 4 8', '1 3 7', '1 4 8', '2 4 7'], answer: 0,
          explain: '`tag` est à 0 ; `n` (un `short`) doit être aligné sur 2 : il commence à 2. `v` (un `int`) est aligné sur 4 : il commence à 4. Total 8, sans un seul octet perdu… à part celui après `tag`.',
          verify: { expect: '2 4 8' },
        },
        {
          id: 'c-6-3-d', type: 'output',
          prompt: 'Qu’affiche ce code sur x86 (little-endian) ?',
          code: c`
            union u {
                int i;
                char c[8];
                short s;
            };

            int main(void)
            {
                union u x;

                x.i = 0;
                x.c[0] = 1;
                printf("%zu %d", sizeof(x), x.i);
                return 0;
            }
          `,
          choices: ['8 1', '14 1', '8 0', '4 1'], answer: 0,
          explain: 'Une union a la taille de son plus grand membre (`char c[8]`) : 8. Tous les champs commencent au même endroit : `c[0]` est le premier octet de `i`, celui de poids faible en little-endian. `i` vaut donc 1.',
          verify: { expect: '8 1' },
        },
        {
          id: 'c-6-3-e', type: 'fill',
          prompt: 'Complète l’initialisation de cette union étiquetée : le programme doit afficher `2.5`.',
          code: c`
            enum type {
                ENTIER,
                REEL
            };

            struct valeur {
                enum type t;
                union {
                    int i;
                    double d;
                } u;
            };

            static void afficher(const struct valeur *v)
            {
                if (v->t == ENTIER)
                    printf("%d", v->u.i);
                else
                    printf("%.1f", v->u.d);
            }

            int main(void)
            {
                struct valeur v = {REEL, ___};

                afficher(&v);
                return 0;
            }
          `,
          choices: ['{.d = 2.5}', '{2.5}', '{.i = 2.5}', '2.5'], answer: 0,
          explain: 'Sans désignateur, une union s’initialise par son **premier** membre (`i`) : 2.5 deviendrait l’entier 2, puis serait relu comme un `double`… Avec `{.d = 2.5}`, on remplit le bon champ, celui qu’annonce l’étiquette `REEL`.',
          verify: { expect: '2.5' },
        },
        {
          id: 'c-6-3-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code sur x86 (little-endian) :',
          code: c`
            union octets {
                unsigned int u;
                unsigned char o[4];
            };

            int main(void)
            {
                union octets x;

                x.u = 0x41424344;
                printf("%c%c", x.o[0], x.o[3]);
                return 0;
            }
          `,
          answer: ['DA'],
          explain: 'En little-endian, l’octet de poids faible (0x44, `D`) est rangé en premier, et celui de poids fort (0x41, `A`) en dernier. L’union permet de lire l’entier octet par octet.',
          verify: { expect: 'DA' },
        },
        {
          id: 'c-6-3-g', type: 'choice',
          prompt: 'Quelle struct est la plus **petite** (gcc, x86-64) ?',
          choices: [
            '`struct { int a; char b; char c; }`',
            '`struct { char b; int a; char c; }`',
            '`struct { char b; double a; }`',
            '`struct { char b; long a; char c; }`',
          ],
          answer: 0,
          explain: 'Les tailles sont 8, 12, 16 et 24 octets. Dans la première, les deux `char` se suivent après l’`int` : seulement 2 octets de padding.',
          verify: { program: 'struct s1 { int a; char b; char c; };\nstruct s2 { char b; int a; char c; };\nstruct s3 { char b; double a; };\nstruct s4 { char b; long a; char c; };\nprintf("%zu %zu %zu %zu", sizeof(struct s1), sizeof(struct s2), sizeof(struct s3), sizeof(struct s4));', expect: '8 12 16 24' },
        },
      ],
    },
    {
      id: '6-4',
      name: 'Listes chaînées',
      goal: 4,
      monsters: ['c_list', 'c_arrow', 'c_list'],
      lesson: [
        {
          text: 'Une **liste chaînée** est une suite de maillons, chacun pointant vers le suivant. Le dernier pointe vers `NULL`.',
          code: c`
            typedef struct maillon {
                int val;
                struct maillon *suiv;
            } maillon_t;

            for (maillon_t *m = tete; m != NULL; m = m->suiv)
                printf("%d ", m->val);
          `,
        },
        {
          text: 'Ajouter en tête modifie le pointeur de tête **de l’appelant** : on passe donc son adresse, un `maillon_t **`.',
          code: c`
            static int empiler(maillon_t **tete, int v)
            {
                maillon_t *m = malloc(sizeof(*m));

                if (m == NULL)
                    return -1;
                m->val = v;
                m->suiv = *tete;
                *tete = m;
                return 0;
            }
          `,
        },
        {
          text: 'Pour tout libérer, sauvegarde le suivant **avant** de libérer le maillon courant. Sinon, tu lis `m->suiv` dans un bloc déjà rendu ! (`suiv` est un `maillon_t *` déclaré en haut de la fonction.)',
          code: c`
            while (tete != NULL) {
                suiv = tete->suiv;
                free(tete);
                tete = suiv;
            }
          `,
        },
      ],
      questions: [
        {
          id: 'c-6-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            typedef struct maillon {
                int val;
                struct maillon *suiv;
            } maillon_t;

            static void empiler(maillon_t **tete, int v)
            {
                maillon_t *m = malloc(sizeof(*m));

                if (m == NULL)
                    return;
                m->val = v;
                m->suiv = *tete;
                *tete = m;
            }

            int main(void)
            {
                maillon_t *tete = NULL;
                maillon_t *suiv = NULL;

                for (int i = 1; i <= 3; i++)
                    empiler(&tete, i);
                while (tete != NULL) {
                    suiv = tete->suiv;
                    printf("%d", tete->val);
                    free(tete);
                    tete = suiv;
                }
                return 0;
            }
          `,
          choices: ['321', '123', '3', '1'], answer: 0,
          explain: 'Chaque nouveau maillon est inséré **en tête** : le dernier ajouté (3) se retrouve devant. Une pile, en somme : dernier entré, premier sorti. La boucle `while` affiche chaque maillon avant de le libérer.',
          verify: { expect: '321' },
        },
        {
          id: 'c-6-4-b', type: 'bug',
          prompt: 'Cette fonction renvoie `2` pour une liste de 3 maillons. Quelle ligne est fautive ?',
          code: c`
            typedef struct maillon {
                int val;
                struct maillon *suiv;
            } maillon_t;

            static int mesurer_longueur(const maillon_t *m)
            {
                int n = 0;

                while (m->suiv != NULL) {
                    n++;
                    m = m->suiv;
                }
                return n;
            }

            int main(void)
            {
                maillon_t c = {3, NULL};
                maillon_t b = {2, &c};
                maillon_t a = {1, &b};

                printf("%d\n", mesurer_longueur(&a));
                return 0;
            }
          `,
          answer: 10,
          explain: 'La boucle s’arrête **avant** de compter le dernier maillon (celui dont `suiv` est `NULL`)… et elle planterait sur une liste vide. Il faut tester le maillon lui-même : `while (m != NULL)`.',
          verify: { fix: '    while (m != NULL) {', expect: '3' },
        },
        {
          id: 'c-6-4-c', type: 'fill',
          prompt: 'Complète la libération de la liste : le programme doit afficher `3`.',
          code: c`
            typedef struct maillon {
                int val;
                struct maillon *suiv;
            } maillon_t;

            int main(void)
            {
                maillon_t *tete = NULL;
                maillon_t *suiv = NULL;
                int n = 0;

                for (int i = 0; i < 3; i++) {
                    suiv = tete;
                    tete = calloc(1, sizeof(*tete));
                    if (tete == NULL)
                        return 1;
                    tete->suiv = suiv;
                }
                while (tete != NULL) {
                    suiv = ___;
                    free(tete);
                    tete = suiv;
                    n++;
                }
                printf("%d", n);
                return 0;
            }
          `,
          choices: ['tete->suiv', 'tete', 'suiv->suiv', 'NULL'], answer: 0,
          explain: 'On mémorise l’adresse du suivant **tant que le maillon existe**, puis on le libère. Avec `NULL`, on ne libérerait que le premier (fuite des autres) ; avec `tete`, on libérerait le même maillon en boucle.',
          verify: { expect: '3' },
        },
        {
          id: 'c-6-4-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            typedef struct m {
                int v;
                struct m *s;
            } m_t;

            int main(void)
            {
                m_t n3 = {3, NULL};
                m_t n2 = {2, NULL};
                m_t n1 = {1, &n2};
                m_t **pp = &n1.s;

                while (*pp != NULL)
                    pp = &(*pp)->s;
                *pp = &n3;
                for (m_t *p = &n1; p != NULL; p = p->s)
                    printf("%d", p->v);
                return 0;
            }
          `,
          choices: ['123', '13', '12', '132'], answer: 0,
          explain: '`pp` désigne successivement les **champs** `s` de la liste, jusqu’au premier qui vaut `NULL` (celui de `n2`). Écrire `*pp = &n3` y accroche `n3` : ajout en fin de liste.',
          verify: { expect: '123' },
        },
        {
          id: 'c-6-4-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            typedef struct m {
                int v;
                struct m *s;
            } m_t;

            int main(void)
            {
                m_t c = {3, NULL};
                m_t b = {2, &c};
                m_t a = {1, &b};
                m_t *tete = &a;
                m_t **pp = &tete;

                while (*pp != NULL) {
                    if ((*pp)->v % 2 == 1)
                        *pp = (*pp)->s;
                    else
                        pp = &(*pp)->s;
                }
                for (m_t *p = tete; p != NULL; p = p->s)
                    printf("%d", p->v);
                return 0;
            }
          `,
          choices: ['2', '13', '123', '(rien)'], answer: 0,
          explain: 'La technique du pointeur de pointeur : `*pp = (*pp)->s` **décroche** le maillon courant, qu’il soit en tête ou au milieu. Les impairs 1 et 3 disparaissent : il reste 2.',
          verify: { expect: '2' },
        },
        {
          id: 'c-6-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            typedef struct m {
                int v;
                struct m *s;
            } m_t;

            static int calculer_somme(const m_t *p)
            {
                return p == NULL ? 0 : p->v + calculer_somme(p->s);
            }

            int main(void)
            {
                m_t c = {30, NULL};
                m_t b = {20, &c};
                m_t a = {10, &b};

                printf("%d", calculer_somme(&a) + calculer_somme(&c));
                return 0;
            }
          `,
          answer: ['90'],
          explain: 'Une liste se prête bien à la récursion : somme = valeur + somme du reste. Depuis `a` : 10 + 20 + 30 = 60. Depuis `c` : 30. Total : **90**.',
          verify: { expect: '90' },
        },
        {
          id: 'c-6-4-g', type: 'choice',
          prompt: 'Pourquoi `empile` prend-elle un `maillon_t **tete` et pas un `maillon_t *tete` ?',
          choices: [
            'Pour pouvoir modifier le pointeur de tête de l’appelant',
            'Pour économiser de la mémoire',
            'Parce que `malloc` l’exige',
            'Pour que la liste reste triée',
          ],
          answer: 0,
          explain: 'Le nouveau maillon devient la tête : il faut **écrire dans** la variable `tete` de l’appelant. Or tout est passé par valeur : avec un simple `maillon_t *`, on ne modifierait qu’une copie.',
        },
      ],
    },
    {
      id: '6-B',
      name: 'Le Titan de Corail',
      goal: 6,
      monsters: ['c_titan'],
      boss: {
        taunt: [
          'Vingt-quatre octets. **Dix** seulement sont à moi. Le reste, c’est du vide que je porte.',
          'Un `char`, sept trous. Un pointeur. Un `char`, sept trous. Voilà mille ans que personne n’a rangé mes champs.',
        ],
        defeat: ['Le pointeur d’abord… puis les deux `char`, côte à côte…', 'Seize octets. Je tiens debout avec seize octets. Passe, la porte est ouverte.'],
      },
      lesson: [
        {
          text: 'Le Titan garde la porte de la cité. Il mélange tout : structs imbriquées, pointeurs, unions, listes. Prends le temps de **dessiner** la mémoire : chaque boîte, chaque flèche.',
        },
        {
          text: 'Rappel d’accès : `a.b.c` traverse des structs imbriquées, `p->q->r` suit des pointeurs, `t[i].champ` indexe un tableau de structs.',
          code: c`
            struct moteur {
                int puissance;
            };

            struct sous_marin {
                char nom[8];
                struct moteur m;
                struct sous_marin *escorte;
            };

            // s.m.puissance, s.escorte->nom, flotte[2].m.puissance
          `,
        },
        {
          text: 'Et souviens-toi : une struct se copie avec `=`, mais pas ce que pointent ses pointeurs. Deux copies peuvent partager le même bloc… et le libérer deux fois !',
        },
      ],
      questions: [
        {
          id: 'c-6-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct moteur {
                int puissance;
            };

            struct sous_marin {
                char nom[8];
                struct moteur m;
                struct sous_marin *escorte;
            };

            int main(void)
            {
                struct sous_marin a = {"Alpha", {50}, NULL};
                struct sous_marin b = {"Beta", {70}, &a};

                printf("%s %d", b.escorte->nom,
                    b.m.puissance + b.escorte->m.puissance);
                return 0;
            }
          `,
          choices: ['Alpha 120', 'Beta 120', 'Alpha 70', 'Beta 50'], answer: 0,
          explain: '`b.escorte` pointe sur `a` : `b.escorte->nom` vaut `Alpha`. Les puissances : 70 (celle de `b`) + 50 (celle de son escorte) = 120.',
          verify: { expect: 'Alpha 120' },
        },
        {
          id: 'c-6-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            struct boite {
                int *val;
            };

            int main(void)
            {
                int x = 1;
                struct boite a = {&x};
                struct boite b = a;

                *b.val = 42;
                printf("%d %d", x, *a.val);
                return 0;
            }
          `,
          choices: ['42 42', '1 42', '42 1', '1 1'], answer: 0,
          explain: 'Copier la struct copie le **pointeur**, pas l’entier pointé : `a.val` et `b.val` visent tous deux `x`. C’est une copie *superficielle*.',
          verify: { expect: '42 42' },
        },
        {
          id: 'c-6-b-c', type: 'bug',
          prompt: 'Ce programme libère deux fois le même bloc. Quelle ligne est fautive ?',
          code: c`
            typedef struct {
                char *nom;
            } plongeur_t;

            int main(void)
            {
                plongeur_t a;
                plongeur_t b;

                a.nom = malloc(8);
                if (a.nom == NULL)
                    return 1;
                strcpy(a.nom, "Octet");
                b = a;
                printf("%s\n", b.nom);
                free(a.nom);
                free(b.nom);
                return 0;
            }
          `,
          answer: 17,
          explain: '`b = a` a copié le pointeur : `b.nom` et `a.nom` désignent **le même** bloc, déjà libéré à la ligne 16. Pour une vraie copie indépendante, il aurait fallu allouer un nouveau bloc. Ici, il suffit de ne pas le libérer deux fois : `b.nom = NULL;`.',
          verify: { sanitize: true, fix: '    b.nom = NULL;', expect: 'Octet' },
        },
        {
          id: 'c-6-b-d', type: 'fill',
          prompt: 'Complète la boucle : le programme doit afficher le plus grand poisson, `Thon`.',
          code: c`
            struct poisson {
                char nom[12];
                int taille;
            };

            int main(void)
            {
                struct poisson banc[] = {{"Merou", 80}, {"Thon", 120}, {"Sole", 30}};
                size_t max = 0;

                for (size_t i = 0; i < ___; i++)
                    if (banc[i].taille > banc[max].taille)
                        max = i;
                printf("%s", banc[max].nom);
                return 0;
            }
          `,
          choices: ['sizeof(banc) / sizeof(banc[0])', 'sizeof(banc)', 'sizeof(banc[0])', '1'], answer: 0,
          explain: 'Le nombre d’éléments, c’est la taille totale divisée par celle d’un élément : 48 / 16 = 3. `sizeof(banc)` (48) ou `sizeof(banc[0])` (16) feraient sortir du tableau, et `1` ne regarderait que le mérou.',
          verify: { expect: 'Thon' },
        },
        {
          id: 'c-6-b-e', type: 'output',
          prompt: 'Qu’affiche ce code (gcc, x86-64) ?',
          code: c`
            struct titan {
                char rang;
                union {
                    int force;
                    char runes[6];
                } u;
                short ecailles;
            };

            int main(void)
            {
                printf("%zu", sizeof(struct titan));
                return 0;
            }
          `,
          choices: ['16', '13', '12', '11'], answer: 0,
          explain: 'L’union fait 6 octets, arrondis à 8 car elle contient un `int` (alignement 4). La struct : `rang` (1) + 3 de padding + union (8) + `ecailles` (2) = 14, arrondi au multiple de 4 : **16**.',
          verify: { expect: '16' },
        },
        {
          id: 'c-6-b-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            struct case_ {
                int val;
                int suiv;
            };

            int main(void)
            {
                struct case_ t[4] = {{5, 2}, {9, -1}, {7, 1}, {1, 0}};
                int i = 3;
                int s = 0;

                while (i != -1) {
                    s = s * 10 + t[i].val;
                    i = t[i].suiv;
                }
                printf("%d", s);
                return 0;
            }
          `,
          answer: ['1579'],
          explain: 'Une liste chaînée… par **indices** : on part de la case 3 (1), puis 0 (5), 2 (7) et 1 (9), dont le suivant vaut −1, la fin. Les chiffres sont collés : 1579.',
          verify: { expect: '1579' },
        },
        {
          id: 'c-6-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            enum zone {
                LAGON,
                RECIF,
                EPAVE,
                NB_ZONES
            };

            int main(void)
            {
                const char *noms[NB_ZONES] = {"lagon", "recif", "epave"};
                enum zone z = EPAVE;

                printf("%d %s %c", NB_ZONES, noms[z], noms[z - 1][0]);
                return 0;
            }
          `,
          choices: ['3 epave r', '2 epave r', '3 epave e', '4 epave r'], answer: 0,
          explain: 'Astuce classique : une dernière constante `NB_…` vaut le **nombre** de valeurs (3), parfait pour dimensionner un tableau. `z - 1` vaut `RECIF`, dont le nom commence par `r`.',
          verify: { expect: '3 epave r' },
        },
        {
          id: 'c-6-b-h', type: 'choice',
          prompt: 'Quelle expression est équivalente à `p->suiv->val` ?',
          choices: ['`(*(*p).suiv).val`', '`*p.suiv.val`', '`(*p).suiv.val`', '`*(p->suiv).val`'], answer: 0,
          explain: 'Chaque `->` vaut une étoile entre parenthèses suivie d’un point : `p->suiv` est `(*p).suiv`, puis `->val` déréférence ce résultat. On comprend pourquoi la flèche a été inventée !',
          verify: { program: 'struct m { int val; struct m *suiv; };\nstruct m b = {7, NULL}, a = {1, &b};\nstruct m *p = &a;\nprintf("%d", (*(*p).suiv).val);', expect: '7' },
        },
      ],
    },
  ],
};
