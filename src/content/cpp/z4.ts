// Zone 4 — Citadelle des Classes : classes, constructeurs, const/static, copie et opérateurs.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z4: Zone = {
  id: 4,
  name: 'Citadelle des Classes',
  short: 'Classes',
  biome: 'citadel',
  intro: 'La **Citadelle des Classes**, au soleil couchant. Lis les bannières : `public`, on entre ; `private`, on frappe, et on n’entre pas. Celle avec un `~`, c’est la sortie.',
  levels: [
    {
      id: '4-1',
      name: 'Classes & objets',
      goal: 4,
      monsters: ['private', 'uninit', 'constbreak'],
      lesson: [
        {
          text: 'Une **classe** regroupe des données (attributs) et des fonctions (méthodes). Un **objet** est une instance de la classe.',
          code: c`
            class Hero {
            public:
                std::string nom;
                int pv = 30;
                void soigner(int n) { pv += n; }
            };

            Hero h;
            h.nom = "Coin";
            h.soigner(5);   // h.pv == 35
          `,
        },
        {
          text: '`public:` est accessible partout, `private:` seulement depuis les méthodes de la classe. C’est l’**encapsulation** : on protège l’état interne.',
          code: c`
            class Compte {
            private:
                int solde = 0;
            public:
                void deposer(int n) { if (n > 0) solde += n; }
                int getSolde() const { return solde; }
            };
          `,
        },
        { text: 'Seule différence entre `struct` et `class` : dans une `struct`, tout est **public** par défaut ; dans une `class`, tout est **private** par défaut.' },
        { text: 'Avec un pointeur vers un objet, on accède aux membres avec `->` : `p->pv` est un raccourci pour `(*p).pv`.' },
      ],
      questions: [
        {
          id: 'cpp-4-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Point {
                int x = 0, y = 0;
                void deplacer(int dx, int dy) { x += dx; y += dy; }
            };

            int main() {
                Point p;
                p.deplacer(2, 3);
                p.deplacer(-1, 1);
                std::cout << p.x << ',' << p.y;
            }
          `,
          choices: ['1,4', '2,3', '1,1', '3,4'], answer: 0,
          explain: 'Chaque appel modifie l’état de **cet objet** p : x = 0 + 2 − 1 = 1, y = 0 + 3 + 1 = 4.',
          verify: { expect: '1,4' },
        },
        {
          id: 'cpp-4-1-b', type: 'bug',
          prompt: 'Accès refusé par le compilateur ! Quelle ligne est fautive ?',
          code: c`
            class Coffre {
                int pieces = 100;
            public:
                int compter() const { return pieces; }
            };

            int main() {
                Coffre c;
                std::cout << c.pieces;
            }
          `,
          answer: 9,
          explain: 'Dans une `class`, les membres sont **privés** par défaut : `pieces` n’est accessible que depuis les méthodes de Coffre. On passe par la méthode publique `compter()`.',
          verify: { compileError: true, fix: '    std::cout << c.compter();', expect: '100' },
        },
        {
          id: 'cpp-4-1-c', type: 'choice',
          prompt: 'Quelle est la seule différence entre `struct` et `class` en C++ ?',
          choices: ['L’accès par défaut : public pour struct, private pour class', 'Une struct ne peut pas avoir de méthodes', 'Une class va sur le tas, une struct sur la pile', 'Une struct ne peut pas hériter'], answer: 0,
          explain: 'Une `struct` peut avoir des méthodes, des constructeurs, de l’héritage… exactement comme une `class`. Seul l’accès **par défaut** change.',
          verify: { program: 'struct A { int f() { return 1; } };\nstruct B : A {};\nint main() { B b; std::cout << b.f(); }', expect: '1' },
        },
        {
          id: 'cpp-4-1-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Bug {
                int pv;
            };

            int main() {
                Bug b{12};
                Bug* p = &b;
                p->pv -= 5;
                (*p).pv *= 2;
                std::cout << b.pv;
            }
          `,
          choices: ['14', '7', '24', '12'], answer: 0,
          explain: '`p->pv` et `(*p).pv` désignent tous deux le pv de b : (12 − 5) × 2 = **14**.',
          verify: { expect: '14' },
        },
        {
          id: 'cpp-4-1-e', type: 'fill',
          prompt: 'Complète pour que `main` puisse lire le nom (affiche « R2 »).',
          code: c`
            class Robot {
            ___:
                std::string nom = "R2";
            };

            int main() {
                Robot r;
                std::cout << r.nom;
            }
          `,
          choices: ['public', 'private', 'protected', 'static'], answer: 0,
          explain: 'Pour qu’un membre soit accessible depuis l’extérieur de la classe, il doit être `public`. `private` et `protected` le réservent à la classe (et à ses dérivées pour protected).',
          verify: { expect: 'R2' },
        },
        {
          id: 'cpp-4-1-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            class Compteur {
                int n = 0;
            public:
                Compteur& inc() { n++; return *this; }
                int val() const { return n; }
            };

            int main() {
                Compteur c;
                c.inc().inc().inc();
                std::cout << c.val();
            }
          `,
          choices: ['3', '1', '0', 'Ne compile pas'], answer: 0,
          explain: '`inc()` renvoie une **référence** vers l’objet courant (`*this`) : on peut enchaîner les appels sur le même objet. Trois incréments : **3**.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-4-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct Rect {
                int l, h;
                int aire() { return l * h; }
                int perimetre() { return 2 * (l + h); }
            };

            int main() {
                Rect r{3, 5};
                std::cout << r.aire() << '/' << r.perimetre();
            }
          `,
          answer: ['15/16'],
          explain: 'Aire : 3 × 5 = 15. Périmètre : 2 × (3 + 5) = 16. Résultat : **15/16**.',
          verify: { expect: '15/16' },
        },
      ],
    },
    {
      id: '4-2',
      name: 'Constructeurs & destructeurs',
      goal: 4,
      monsters: ['uninit', 'shallow', 'uninit'],
      lesson: [
        {
          text: 'Le **constructeur** porte le nom de la classe et initialise l’objet. On initialise les membres dans la **liste d’initialisation**, après les `:`.',
          code: c`
            class Monstre {
                std::string nom;
                int pv;
            public:
                Monstre(std::string n, int p) : nom(n), pv(p) {}
            };

            Monstre m("Typolarve", 10);
          `,
        },
        {
          text: 'Le **destructeur** `~Monstre()` est appelé automatiquement quand l’objet meurt : en fin de bloc pour une variable locale, ou au `delete` pour un objet créé avec `new`.',
          code: c`
            ~Monstre() { std::cout << nom << " vaincu !\n"; }
          `,
        },
        {
          text: 'Les objets locaux sont détruits dans l’**ordre inverse** de leur construction, comme une pile d’assiettes.',
          code: c`
            {
                Monstre a("A", 1);
                Monstre b("B", 1);
            }   // affiche : B vaincu ! puis A vaincu !
          `,
        },
        { text: 'Piège : les membres sont initialisés dans l’**ordre de leur déclaration** dans la classe, pas dans l’ordre où tu les écris dans la liste d’initialisation !' },
      ],
      questions: [
        {
          id: 'cpp-4-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct T {
                char c;
                T(char x) : c(x) { std::cout << c; }
                ~T() { std::cout << (char)(c + 32); }
            };

            int main() {
                T a('A');
                T b('B');
            }
          `,
          choices: ['ABba', 'ABab', 'AaBb', 'AB'], answer: 0,
          explain: 'Construction : A puis B. À la fin de main, destruction dans l’**ordre inverse** : b d’abord, puis a (le +32 donne la minuscule). Résultat : **ABba**.',
          verify: { expect: 'ABba' },
        },
        {
          id: 'cpp-4-2-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Log {
                int id;
                Log(int i) : id(i) { std::cout << "+" << id; }
                ~Log() { std::cout << "-" << id; }
            };

            int main() {
                Log a(1);
                {
                    Log b(2);
                }
                Log c(3);
            }
          `,
          choices: ['+1+2-2+3-3-1', '+1+2+3-3-2-1', '+1+2-2+3-1-3', '+1-1+2-2+3-3'], answer: 0,
          explain: 'b meurt à la fin de **son bloc** (-2), avant même la création de c. En fin de main, c puis a sont détruits (ordre inverse) : -3 -1.',
          verify: { expect: '+1+2-2+3-3-1' },
        },
        {
          id: 'cpp-4-2-c', type: 'bug',
          prompt: 'Ce programme affiche une valeur imprévisible au lieu de 20. Quelle ligne corriger ?',
          code: c`
            class Barre {
                int largeur;
                int total;
            public:
                Barre(int n) : total(n * 10), largeur(total / 2) {}
                int get() const { return largeur; }
            };

            int main() {
                Barre b(4);
                std::cout << b.get();
            }
          `,
          answer: 5,
          explain: 'Les membres sont initialisés dans l’**ordre de déclaration** : `largeur` d’abord… avec `total` qui n’est pas encore initialisé ! Valeur indéterminée. g++ -Wall prévient (-Wreorder).',
          verify: { fix: '    Barre(int n) : largeur(n * 5), total(n * 10) {}', expect: '20' },
        },
        {
          id: 'cpp-4-2-d', type: 'fill',
          prompt: 'Complète la syntaxe de la liste d’initialisation (affiche 25).',
          code: c`
            class Potion {
                int soin;
            public:
                Potion(int s) ___ soin(s) {}
                int get() const { return soin; }
            };

            int main() {
                std::cout << Potion(25).get();
            }
          `,
          choices: [':', '=', '->', '::'], answer: 0,
          explain: 'La liste d’initialisation commence par `:` juste après la parenthèse du constructeur : `Potion(int s) : soin(s) {}`.',
          verify: { expect: '25' },
        },
        {
          id: 'cpp-4-2-e', type: 'choice',
          prompt: 'Pour un objet créé avec `new`, quand le destructeur est-il appelé ?',
          choices: ['Au moment du `delete`', 'À la fin du bloc où le pointeur est déclaré', 'Jamais, c’est automatique en C++', 'Au démarrage du programme'], answer: 0,
          explain: 'Un objet créé avec `new` vit sur le tas jusqu’au `delete` : c’est là que son destructeur s’exécute. Sans delete : fuite, et destructeur jamais appelé !',
          verify: { program: 'struct M { ~M() { std::cout << "D"; } };\nint main() { { M* m = new M; std::cout << "A"; delete m; std::cout << "B"; } std::cout << "C"; }', expect: 'ADBC' },
        },
        {
          id: 'cpp-4-2-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Arme {
                int degats;
                Arme() : Arme(3) {}
                Arme(int d) : degats(d * 2) {}
            };

            int main() {
                Arme a;
                Arme b(5);
                std::cout << a.degats << ' ' << b.degats;
            }
          `,
          choices: ['6 10', '3 5', '3 10', '0 10'], answer: 0,
          explain: 'Le constructeur par défaut **délègue** à `Arme(3)`, qui calcule 3 × 2 = 6. `Arme(5)` donne 10.',
          verify: { expect: '6 10' },
        },
        {
          id: 'cpp-4-2-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct D {
                ~D() { std::cout << '*'; }
            };

            int main() {
                D a;
                D* p = new D;
                D t[2];
                delete p;
                std::cout << '|';
            }
          `,
          answer: ['*|***'],
          explain: '`delete p` détruit l’objet du tas tout de suite (*), puis on affiche |. En fin de main : les 2 cases de t et enfin a (***).',
          verify: { expect: '*|***' },
        },
      ],
    },
    {
      id: '4-3',
      name: 'const, this & static',
      goal: 4,
      monsters: ['constbreak', 'private', 'constbreak'],
      lesson: [
        {
          text: 'Une méthode `const` promet de ne pas modifier l’objet. C’est la seule qu’on peut appeler sur un objet `const` (ou via une référence `const`).',
          code: c`
            class Carte {
                int valeur = 7;
            public:
                int get() const { return valeur; }   // lecture seule
                void set(int v) { valeur = v; }
            };

            const Carte c;
            c.get();     // OK
            c.set(3);    // erreur : c est const
          `,
        },
        {
          text: 'Dans une méthode, `this` est un pointeur vers l’objet courant. Pratique quand un paramètre porte le même nom qu’un membre.',
          code: c`
            void set(int valeur) { this->valeur = valeur; }
          `,
        },
        {
          text: 'Un membre `static` est **partagé** par tous les objets de la classe : il existe en un seul exemplaire.',
          code: c`
            class Bug {
            public:
                static int nb;
                Bug() { nb++; }
            };
            int Bug::nb = 0;   // définition, une seule fois
          `,
        },
        { text: 'Une méthode `static` n’a pas de `this` : on l’appelle avec `Classe::methode()`, sans objet.' },
      ],
      questions: [
        {
          id: 'cpp-4-3-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Bug {
                static int nb;
                Bug() { nb++; }
                ~Bug() { nb--; }
            };
            int Bug::nb = 0;

            int main() {
                Bug a, b;
                {
                    Bug c;
                    std::cout << Bug::nb;
                }
                std::cout << Bug::nb;
            }
          `,
          choices: ['32', '33', '31', '12'], answer: 0,
          explain: '`nb` est partagé : 3 bugs vivants dans le bloc, puis c est détruit (nb−−) en sortant : il en reste 2. Résultat : **32**.',
          verify: { expect: '32' },
        },
        {
          id: 'cpp-4-3-b', type: 'bug',
          prompt: 'Refus de compiler ! Quelle ligne est fautive ?',
          code: c`
            class Jauge {
                int niveau = 5;
            public:
                int lire() const {
                    niveau++;
                    return niveau;
                }
            };

            int main() {
                Jauge j;
                std::cout << j.lire();
            }
          `,
          answer: 5,
          explain: 'Dans une méthode `const`, l’objet est en lecture seule : `niveau++` est refusé. Une fonction « lire » ne devrait d’ailleurs rien modifier !',
          verify: { compileError: true, fix: '        // lecture seule : on ne modifie rien', expect: '5' },
        },
        {
          id: 'cpp-4-3-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            class Pion {
                int x = 0;
            public:
                void placer(int x) { this->x = x * 2; }
                int pos() const { return x; }
            };

            int main() {
                Pion p;
                p.placer(4);
                std::cout << p.pos();
            }
          `,
          choices: ['8', '4', '0', 'Ne compile pas'], answer: 0,
          explain: 'Le paramètre `x` masque le membre ; `this->x` désigne explicitement le **membre**. On y range 4 × 2 = **8**.',
          verify: { expect: '8' },
        },
        {
          id: 'cpp-4-3-d', type: 'fill',
          prompt: 'Complète l’appel de la méthode statique (affiche 36).',
          code: c`
            struct Outils {
                static int carre(int n) { return n * n; }
            };

            int main() {
                std::cout << Outils___carre(6);
            }
          `,
          choices: ['::', '.', '->', ':'], answer: 0,
          explain: 'Une méthode `static` appartient à la classe, pas à un objet : on l’appelle avec l’opérateur de portée `Outils::carre(6)`.',
          verify: { expect: '36' },
        },
        {
          id: 'cpp-4-3-e', type: 'choice',
          prompt: 'Sur un objet déclaré `const`, quelles méthodes peut-on appeler ?',
          choices: ['Uniquement les méthodes marquées `const`', 'Toutes les méthodes publiques', 'Aucune méthode', 'Uniquement les méthodes `static`'], answer: 0,
          explain: 'Le compilateur n’autorise que les méthodes qui promettent de ne rien modifier, c’est-à-dire celles déclarées `const`. (Les `static` aussi, mais elles n’utilisent pas l’objet.)',
          verify: { program: 'struct C { int g() const { return 1; } void s() {} };\nint main() { const C c{}; c.s(); }', compileError: true },
        },
        {
          id: 'cpp-4-3-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Joueur {
                static int score;
                void marquer() { score += 10; }
            };
            int Joueur::score = 0;

            int main() {
                Joueur a, b;
                a.marquer();
                b.marquer();
                b.marquer();
                std::cout << a.score;
            }
          `,
          choices: ['30', '10', '20', '0'], answer: 0,
          explain: '`score` est `static` : **un seul** compteur partagé par a et b. Trois appels à marquer : 30, qu’on lise via a ou via b.',
          verify: { expect: '30' },
        },
        {
          id: 'cpp-4-3-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct Moi {
                bool estMoi(const Moi& autre) const { return this == &autre; }
            };

            int main() {
                Moi a, b;
                std::cout << a.estMoi(a) << a.estMoi(b);
            }
          `,
          answer: ['10'],
          explain: '`this` est l’adresse de l’objet courant : elle est égale à `&a` (1), mais pas à `&b` (0). Résultat : **10**.',
          verify: { expect: '10' },
        },
      ],
    },
    {
      id: '4-4',
      name: 'Copie & opérateurs',
      goal: 4,
      monsters: ['shallow', 'constbreak', 'shallow'],
      lesson: [
        {
          text: 'Copier un objet appelle le **constructeur de copie** ; affecter un objet existant appelle `operator=`. Par défaut, le compilateur copie chaque membre un par un.',
          code: c`
            Hero a("Coin");
            Hero b = a;   // constructeur de copie
            Hero c("X");
            c = a;        // operator=
          `,
        },
        { text: 'Problème : si un membre est un pointeur, la copie par défaut copie l’**adresse**, pas la donnée. Deux objets partagent alors la même mémoire… et la libèrent deux fois ! C’est la **copie superficielle**.' },
        { text: '**Règle de 3** : si tu écris un destructeur, un constructeur de copie ou un `operator=`, il te faut sans doute les trois. **Règle de 0** : utilise `std::string`, `std::vector`, `std::unique_ptr`… et tu n’en écris aucun !' },
        {
          text: 'On peut **surcharger** les opérateurs pour ses classes : `+`, `==`, `<<`…',
          code: c`
            struct Vec2 {
                int x, y;
                Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }
                bool operator==(const Vec2& o) const { return x == o.x && y == o.y; }
            };
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-4-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Sac {
                int objets = 1;
            };

            int main() {
                Sac a;
                Sac b = a;
                b.objets = 5;
                std::cout << a.objets << b.objets;
            }
          `,
          choices: ['15', '55', '11', '51'], answer: 0,
          explain: '`b` est une **copie** indépendante de a : modifier b ne touche pas a. Résultat : **15**.',
          verify: { expect: '15' },
        },
        {
          id: 'cpp-4-4-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct V {
                int x, y;
                V operator+(const V& o) const { return {x + o.x, y + o.y}; }
            };

            int main() {
                V a{1, 2}, b{10, 20};
                V c = a + b + a;
                std::cout << c.x << ' ' << c.y;
            }
          `,
          choices: ['12 24', '11 22', '2 4', '21 42'], answer: 0,
          explain: '`a + b` vaut {11, 22}, puis + a donne {12, 24}. L’opérateur surchargé s’enchaîne comme un `+` normal.',
          verify: { expect: '12 24' },
        },
        {
          id: 'cpp-4-4-c', type: 'choice',
          prompt: 'Que se passe-t-il à la fin de `main` ?',
          code: c`
            struct Tampon {
                int* data;
                Tampon() : data(new int(7)) {}
                ~Tampon() { delete data; }
            };

            int main() {
                Tampon a;
                Tampon b = a;
                std::cout << *b.data;
            }
          `,
          choices: ['Double libération : a et b font `delete` sur la même adresse', 'Une fuite de mémoire', 'Rien de spécial', 'Une erreur de compilation'], answer: 0,
          explain: 'La copie par défaut copie le **pointeur** : a.data et b.data pointent sur le même int. Les deux destructeurs le libèrent : **double free** ! Il faut une copie profonde (règle de 3) ou un `std::unique_ptr`.',
          verify: { sanitize: true },
        },
        {
          id: 'cpp-4-4-d', type: 'fill',
          prompt: 'Complète l’opérateur de comparaison (affiche 1).',
          code: c`
            struct Carte {
                int valeur;
                bool operator___(const Carte& o) const { return valeur == o.valeur; }
            };

            int main() {
                Carte a{5}, b{5};
                std::cout << (a == b);
            }
          `,
          choices: ['==', '=', '!=', 'equals'], answer: 0,
          explain: 'Pour pouvoir écrire `a == b`, il faut définir `operator==`. Le nom de la fonction est littéralement « operator » suivi du symbole.',
          verify: { expect: '1' },
        },
        {
          id: 'cpp-4-4-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct C {
                C() {}
                C(const C&) { std::cout << "copie "; }
            };

            void parValeur(C c) {}
            void parRef(const C& c) {}

            int main() {
                C x;
                parValeur(x);
                parRef(x);
                C y = x;
            }
          `,
          choices: ['copie copie', 'copie', 'copie copie copie', 'Rien du tout'], answer: 0,
          explain: 'Le passage **par valeur** copie l’argument (1re copie), le passage par référence non. `C y = x;` copie encore (2e). Total : deux fois « copie ».',
          verify: { expect: 'copie copie' },
        },
        {
          id: 'cpp-4-4-f', type: 'choice',
          prompt: 'Une classe alloue un tableau avec `new[]` et le libère dans son destructeur. Que dit la **règle de 3** ?',
          choices: ['Il faut aussi écrire le constructeur de copie et `operator=`', 'Il faut trois constructeurs différents', 'Il ne faut pas plus de trois membres', 'Il faut appeler delete trois fois'], answer: 0,
          explain: 'Si la classe gère une ressource à la main, les versions par défaut de la copie et de l’affectation sont fausses (copie superficielle). On écrit les trois… ou on applique la **règle de 0** avec `std::vector`.',
        },
        {
          id: 'cpp-4-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct Pv {
                int n;
            };

            std::ostream& operator<<(std::ostream& os, const Pv& p) {
                return os << "PV:" << p.n;
            }

            int main() {
                Pv a{30};
                std::cout << a << '!';
            }
          `,
          answer: ['PV:30!'],
          explain: 'L’opérateur `<<` surchargé écrit « PV: » puis la valeur, et renvoie le flux pour pouvoir continuer à enchaîner avec `<< \'!\'`.',
          verify: { expect: 'PV:30!' },
        },
      ],
    },
    {
      id: '4-B',
      name: 'Dragon Double Free',
      goal: 6,
      monsters: ['doublefree'],
      boss: {
        taunt: [
          '« C’est à moi de la libérer. » « Non, à moi. »',
          'Nous sommes le **DRAGON DOUBLE FREE**. Deux têtes, deux `delete`. Une seule caisse.',
        ],
        defeat: [
          '« Il a fait… une copie profonde. » « Chacun… la sienne ? »',
          '« Alors on n’a plus… de raison de… » « Non. »',
        ],
      },
      lesson: [
        { text: 'Le Dragon Double Free a deux têtes et un seul repas : il libère deux fois la même mémoire. Son arme favorite : la **copie superficielle**.' },
        {
          text: 'Pour lui échapper : écris une **copie profonde** (règle de 3/5)… ou laisse `std::vector` et `std::unique_ptr` gérer la mémoire (règle de 0).',
          code: c`
            class Tampon {
                std::vector<int> data;   // copie profonde automatique
            public:
                Tampon(int n) : data(n) {}
            };   // aucun destructeur à écrire !
          `,
        },
        { text: 'Révise : constructeurs, destructeurs, ordre de destruction, `const`, `static` et opérateurs. Courage, coin !' },
      ],
      questions: [
        {
          id: 'cpp-4-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Boite {
                int* v;
                Boite(int x) : v(new int(x)) {}
                Boite(const Boite& o) : v(new int(*o.v)) {}
                ~Boite() { delete v; }
            };

            int main() {
                Boite a(1);
                Boite b = a;
                *b.v = 2;
                std::cout << *a.v << *b.v;
            }
          `,
          choices: ['12', '22', '11', '21'], answer: 0,
          explain: 'Le constructeur de copie alloue un **nouvel** int : copie profonde. b a sa propre mémoire, le modifier ne change pas a : **12**. Et pas de double free !',
          verify: { expect: '12' },
        },
        {
          id: 'cpp-4-b-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A {
                ~A() { std::cout << "A"; }
            };
            struct B {
                ~B() { std::cout << "B"; }
            };
            struct Duo {
                A a;
                B b;
                ~Duo() { std::cout << "D"; }
            };

            int main() {
                Duo d;
            }
          `,
          choices: ['DBA', 'ABD', 'DAB', 'BAD'], answer: 0,
          explain: 'Le corps du destructeur de Duo s’exécute d’abord (D), puis les membres sont détruits dans l’ordre **inverse** de leur déclaration : b (B), puis a (A).',
          verify: { expect: 'DBA' },
        },
        {
          id: 'cpp-4-b-c', type: 'bug',
          prompt: 'Le compilateur refuse l’appel dans `total`. Quelle ligne corriger ?',
          code: c`
            class Tresor {
                int valeur = 50;
            public:
                int estimer() { return valeur; }
            };

            int total(const Tresor& t) {
                return t.estimer();
            }

            int main() {
                std::cout << total(Tresor{});
            }
          `,
          answer: 4,
          explain: '`t` est une référence **const** : seules les méthodes `const` sont appelables dessus. `estimer` ne modifie rien, il suffit de la déclarer `const`.',
          verify: { compileError: true, fix: '    int estimer() const { return valeur; }', expect: '50' },
        },
        {
          id: 'cpp-4-b-d', type: 'output',
          prompt: 'Combien de copies ? (sortie du programme)',
          code: c`
            struct C {
                C() {}
                C(const C&) { std::cout << "c"; }
            };

            int main() {
                C a;
                C b(a);
                C t[2] = {a, b};
                C& r = a;
            }
          `,
          choices: ['ccc', 'cc', 'cccc', 'c'], answer: 0,
          explain: '`b(a)` copie (1), le tableau initialisé avec {a, b} copie deux fois (2 et 3). `C& r = a` ne copie rien : c’est un alias. Total : **ccc**.',
          verify: { expect: 'ccc' },
        },
        {
          id: 'cpp-4-b-e', type: 'fill',
          prompt: 'Complète le destructeur pour libérer correctement la mémoire.',
          code: c`
            struct Pile {
                int* cases;
                Pile() : cases(new int[8]) {}
                ~Pile() { ___ cases; }
            };

            int main() {
                Pile p;
                std::cout << "ok";
            }
          `,
          choices: ['delete[]', 'delete', 'free', 'return'], answer: 0,
          explain: '`new int[8]` alloue un **tableau** : on le libère avec `delete[]`. `delete` seul serait un comportement indéfini (le programme semble marcher, mais AddressSanitizer le détecte).',
          verify: { expect: 'ok' },
        },
        {
          id: 'cpp-4-b-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Clone {
                static int nb;
                Clone() { nb++; }
                Clone(const Clone&) { nb += 10; }
            };
            int Clone::nb = 0;

            int main() {
                Clone a;
                Clone b = a;
                Clone c;
                c = a;
                std::cout << Clone::nb;
            }
          `,
          choices: ['12', '22', '13', '3'], answer: 0,
          explain: 'a et c passent par le constructeur par défaut (+1 chacun), b par le constructeur de copie (+10). `c = a;` est une **affectation** (c existe déjà) : pas de constructeur. Total **12**.',
          verify: { expect: '12' },
        },
        {
          id: 'cpp-4-b-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            struct Score {
                int v = 0;
                Score& operator+=(int n) { v += n; return *this; }
            };

            int main() {
                Score s;
                (s += 5) += 10;
                s += 1;
                std::cout << s.v;
            }
          `,
          answer: ['16'],
          explain: '`operator+=` renvoie une référence vers l’objet : `(s += 5) += 10` ajoute 5 puis 10 au **même** s. Puis + 1 : **16**.',
          verify: { expect: '16' },
        },
        {
          id: 'cpp-4-b-h', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Fraction {
                int n, d;
                Fraction operator*(const Fraction& o) const { return {n * o.n, d * o.d}; }
                bool operator<(const Fraction& o) const { return n * o.d < o.n * d; }
            };

            int main() {
                Fraction a{1, 2}, b{2, 3};
                Fraction c = a * b;
                std::cout << c.n << '/' << c.d << ' ' << (a < b) << (b < a);
            }
          `,
          choices: ['2/6 10', '1/3 10', '2/6 01', '3/5 10'], answer: 0,
          explain: 'Le produit multiplie numérateurs et dénominateurs : 2/6 (non simplifié !). Et 1/2 < 2/3 car 1 × 3 < 2 × 2 : on affiche 1 puis 0.',
          verify: { expect: '2/6 10' },
        },
      ],
    },
  ],
};
