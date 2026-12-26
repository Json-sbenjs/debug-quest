// Zone 5 — Marais de l'Héritage : héritage, virtual, classes abstraites, slicing, destructeur virtuel.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z5: Zone = {
  id: 5,
  name: 'Marais de l’Héritage',
  short: 'Héritage',
  biome: 'swamp',
  intro: 'Le **Marais de l’Héritage**. On a cloué des noms sur les arbres : Animal, Oiseau, Canard. J’ai de la famille ici. Regarde où tu coupes, coin.',
  levels: [
    {
      id: '5-1',
      name: 'Héritage',
      goal: 4,
      monsters: ['slicing', 'diamond', 'hider'],
      lesson: [
        {
          text: 'Une classe dérivée **hérite** des membres de sa classe de base : elle « est un » cas particulier de la base.',
          code: c`
            class Monstre {
            public:
                int pv = 10;
                void rugir() { std::cout << "Grr\n"; }
            };

            class Slime : public Monstre {
            public:
                void rebondir() { std::cout << "Boing\n"; }
            };

            Slime s;
            s.rugir();     // hérité de Monstre
            s.rebondir();
          `,
        },
        { text: '`protected` : accessible dans la classe **et ses dérivées**, mais pas depuis l’extérieur. `private` reste interdit même aux dérivées.' },
        {
          text: 'À la construction, la **base** est construite d’abord, puis la dérivée. À la destruction, c’est l’inverse.',
          code: c`
            struct Base  { Base()  { std::cout << "B"; } ~Base()  { std::cout << "~B"; } };
            struct Fille : Base { Fille() { std::cout << "F"; } ~Fille() { std::cout << "~F"; } };
            // Fille f;  ->  B F ~F ~B
          `,
        },
        { text: 'Le constructeur de la dérivée peut appeler un constructeur précis de la base dans sa liste d’initialisation : `Fille(int x) : Base(x) {}`.' },
      ],
      questions: [
        {
          id: 'cpp-5-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A {
                A() { std::cout << "A"; }
                ~A() { std::cout << "a"; }
            };
            struct B : A {
                B() { std::cout << "B"; }
                ~B() { std::cout << "b"; }
            };

            int main() {
                B obj;
            }
          `,
          choices: ['ABba', 'BAab', 'ABab', 'BAba'], answer: 0,
          explain: 'On construit les fondations d’abord : la base A, puis B. On démolit dans l’ordre inverse : b puis a.',
          verify: { expect: 'ABba' },
        },
        {
          id: 'cpp-5-1-b', type: 'bug',
          prompt: 'La classe fille n’a pas le droit de lire `secret`. Quelle ligne changer ?',
          code: c`
            class Base {
            private:
                int secret = 42;
            };

            class Fille : public Base {
            public:
                int reveler() { return secret; }
            };

            int main() {
                std::cout << Fille().reveler();
            }
          `,
          answer: 2,
          explain: '`private` interdit l’accès même aux classes dérivées. Pour qu’une fille y accède sans l’ouvrir au monde entier, on utilise `protected`.',
          verify: { compileError: true, fix: 'protected:', expect: '42' },
        },
        {
          id: 'cpp-5-1-c', type: 'fill',
          prompt: 'Complète pour construire la base avec 100 PV.',
          code: c`
            struct Monstre {
                int pv;
                Monstre(int p) : pv(p) {}
            };

            struct Boss : Monstre {
                Boss() : ___(100) {}
            };

            int main() {
                std::cout << Boss().pv;
            }
          `,
          choices: ['Monstre', 'pv', 'Boss', 'super'], answer: 0,
          explain: 'Monstre n’a pas de constructeur par défaut : la dérivée doit appeler `Monstre(100)` dans sa liste d’initialisation. On ne peut pas initialiser directement un membre de la base (`pv`), et `super` n’existe pas en C++.',
          verify: { expect: '100' },
        },
        {
          id: 'cpp-5-1-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Animal {
                std::string nom = "animal";
                std::string decrire() { return "Je suis " + nom; }
            };

            struct Canard : Animal {
                Canard() { nom = "canard"; }
            };

            int main() {
                Canard c;
                std::cout << c.decrire();
            }
          `,
          choices: ['Je suis canard', 'Je suis animal', 'Je suis ', 'Ne compile pas'], answer: 0,
          explain: 'Canard hérite du membre `nom` et de `decrire()`. Son constructeur modifie `nom` (après la construction de la base) : **Je suis canard**.',
          verify: { expect: 'Je suis canard' },
        },
        {
          id: 'cpp-5-1-e', type: 'choice',
          prompt: 'Avec `class Slime : public Monstre`, laquelle de ces lignes est valide ?',
          choices: ['`Monstre* m = new Slime;`', '`Slime* s = new Monstre;`', '`Slime s = Monstre();`', '`Slime& r = *new Monstre;`'], answer: 0,
          explain: 'Un Slime **est un** Monstre : un pointeur vers la base peut désigner un objet dérivé. L’inverse est faux : un Monstre quelconque n’est pas forcément un Slime.',
          verify: { program: 'struct Monstre { virtual ~Monstre() {} };\nstruct Slime : Monstre {};\nint main() { Monstre* m = new Slime; delete m; std::cout << "ok"; }', expect: 'ok' },
        },
        {
          id: 'cpp-5-1-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                void f() { std::cout << "Base "; }
            };
            struct Fille : Base {
                void f() { std::cout << "Fille "; }
            };

            int main() {
                Fille x;
                Base& r = x;
                x.f();
                r.f();
            }
          `,
          choices: ['Fille Base', 'Fille Fille', 'Base Base', 'Base Fille'], answer: 0,
          explain: 'Sans `virtual`, c’est le type **déclaré** qui décide : `x` est une Fille, mais `r` est déclarée comme Base& : on appelle Base::f. La suite au prochain niveau !',
          verify: { expect: 'Fille Base' },
        },
        {
          id: 'cpp-5-1-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            class Compteur {
            protected:
                int n = 0;
            public:
                int valeur() const { return n; }
            };

            class Double : public Compteur {
            public:
                void ajouter() { n += 2; }
            };

            int main() {
                Double d;
                d.ajouter();
                d.ajouter();
                std::cout << d.valeur();
            }
          `,
          answer: ['4'],
          explain: '`n` est `protected` : la dérivée peut le modifier. Deux appels ajoutent 2 chacun : **4**.',
          verify: { expect: '4' },
        },
      ],
    },
    {
      id: '5-2',
      name: 'Méthodes virtuelles',
      goal: 4,
      monsters: ['hider', 'abstract', 'hider'],
      lesson: [
        {
          text: 'Avec `virtual`, l’appel dépend du type **réel** de l’objet, même via un pointeur ou une référence vers la base : c’est le **polymorphisme**.',
          code: c`
            struct Monstre {
                virtual void cri() const { std::cout << "..."; }
            };
            struct Slime : Monstre {
                void cri() const override { std::cout << "Blob"; }
            };

            Slime s;
            Monstre& m = s;
            m.cri();   // Blob
          `,
        },
        { text: '`override` demande au compilateur de vérifier que tu redéfinis bien une méthode virtuelle de la base. Une faute de frappe, un `const` oublié ? **Erreur de compilation** au lieu d’un bug silencieux !' },
        {
          text: 'Le polymorphisme permet de traiter des objets différents de façon uniforme.',
          code: c`
            std::vector<Monstre*> horde = {&s1, &s2, &b};
            for (Monstre* m : horde) m->cri();
          `,
        },
        { text: 'Il ne marche qu’à travers des **pointeurs** ou des **références**. Copier un objet dérivé dans un objet de base le « tranche » (on en reparle au niveau 5-4).' },
      ],
      questions: [
        {
          id: 'cpp-5-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                virtual void f() { std::cout << "B"; }
            };
            struct Fille : Base {
                void f() override { std::cout << "F"; }
            };

            int main() {
                Fille x;
                Base* p = &x;
                Base b;
                p->f();
                b.f();
                p = &b;
                p->f();
            }
          `,
          choices: ['FBB', 'FFB', 'BBB', 'FBF'], answer: 0,
          explain: '`f` est virtuelle : `p->f()` appelle la version du **vrai** type de l’objet pointé. D’abord une Fille (F), puis b est une vraie Base (B), puis p pointe sur b (B).',
          verify: { expect: 'FBB' },
        },
        {
          id: 'cpp-5-2-b', type: 'bug',
          prompt: '`override` déclenche une erreur. Quelle ligne corriger ?',
          code: c`
            struct Arme {
                virtual int degats() const { return 1; }
            };

            struct Epee : Arme {
                int degats() override { return 5; }
            };

            int main() {
                Epee e;
                const Arme& a = e;
                std::cout << a.degats();
            }
          `,
          answer: 6,
          explain: 'La version de base est `const`, pas celle d’Epee : ce n’est **pas** la même signature, donc pas une redéfinition. Grâce à `override`, le compilateur refuse au lieu de laisser passer un bug silencieux.',
          verify: { compileError: true, fix: '    int degats() const override { return 5; }', expect: '5' },
        },
        {
          id: 'cpp-5-2-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct M {
                virtual char c() const { return 'm'; }
            };
            struct S : M {
                char c() const override { return 's'; }
            };
            struct G : M {};

            int main() {
                S s;
                G g;
                M m;
                M* t[] = {&s, &g, &m};
                for (M* p : t) std::cout << p->c();
            }
          `,
          choices: ['smm', 'sgm', 'mmm', 'ssm'], answer: 0,
          explain: 'S redéfinit `c()` (s). G ne redéfinit rien : il **hérite** de la version de M (m). Et m est un M (m).',
          verify: { expect: 'smm' },
        },
        {
          id: 'cpp-5-2-d', type: 'fill',
          prompt: 'Complète pour activer le polymorphisme (affiche 9).',
          code: c`
            struct Forme {
                ___ double aire() const { return 0; }
            };
            struct Carre : Forme {
                double cote = 3;
                double aire() const override { return cote * cote; }
            };

            int main() {
                Carre c;
                Forme& f = c;
                std::cout << f.aire();
            }
          `,
          choices: ['virtual', 'static', 'const', 'inline'], answer: 0,
          explain: 'Sans `virtual` dans la base, il n’y a rien à redéfinir : `override` dans Carre provoquerait une erreur. Avec `virtual`, `f.aire()` appelle la version de Carre.',
          verify: { expect: '9' },
        },
        {
          id: 'cpp-5-2-e', type: 'choice',
          prompt: '`f` est virtuelle dans Base et redéfinie dans Fille, avec `Fille x;`. Quel appel exécute la version de **Base** ?',
          choices: ['`Base b = x; b.f();`', '`Base& r = x; r.f();`', '`Base* p = &x; p->f();`', '`x.f();`'], answer: 0,
          explain: '`Base b = x;` **copie** la partie Base de x dans un nouvel objet de type Base : c’est le slicing, b est vraiment une Base. Par référence ou pointeur, le vrai type (Fille) est conservé.',
          verify: { program: 'struct Base { virtual void f() { std::cout << "B"; } };\nstruct Fille : Base { void f() override { std::cout << "F"; } };\nint main() { Fille x; Base b = x; b.f(); Base& r = x; r.f(); Base* p = &x; p->f(); x.f(); }', expect: 'BFFF' },
        },
        {
          id: 'cpp-5-2-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                virtual std::string nom() const { return "base"; }
            };
            struct Fille : Base {
                std::string nom() const override { return "fille+" + Base::nom(); }
            };

            int main() {
                Fille f;
                const Base& b = f;
                std::cout << b.nom();
            }
          `,
          choices: ['fille+base', 'base', 'fille+fille', 'fille+'], answer: 0,
          explain: 'L’appel virtuel va chez Fille, qui appelle **explicitement** la version de la base avec `Base::nom()`. Résultat : **fille+base**.',
          verify: { expect: 'fille+base' },
        },
        {
          id: 'cpp-5-2-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            struct Ennemi {
                virtual int xp() const { return 1; }
                int bonus() const { return xp() * 10; }
            };
            struct Boss : Ennemi {
                int xp() const override { return 5; }
            };

            int main() {
                Boss b;
                std::cout << b.bonus();
            }
          `,
          answer: ['50'],
          explain: '`bonus()` est définie dans la base, mais elle appelle `xp()`, qui est **virtuelle** : c’est la version de Boss (5) qui répond. 5 × 10 = **50**.',
          verify: { expect: '50' },
        },
      ],
    },
    {
      id: '5-3',
      name: 'Classes abstraites',
      goal: 4,
      monsters: ['abstract', 'diamond', 'abstract'],
      lesson: [
        {
          text: 'Une méthode **virtuelle pure** `= 0` n’a pas d’implémentation : la classe devient **abstraite** et ne peut pas être instanciée. Elle sert d’**interface**.',
          code: c`
            struct Forme {
                virtual double aire() const = 0;
                virtual ~Forme() = default;
            };

            // Forme f;   erreur : classe abstraite
          `,
        },
        {
          text: 'Une classe dérivée doit redéfinir **toutes** les méthodes virtuelles pures pour devenir concrète (instanciable).',
          code: c`
            struct Cercle : Forme {
                double r = 1;
                double aire() const override { return 3.14 * r * r; }
            };
          `,
        },
        {
          text: '`final` interdit de redéfinir une méthode, ou d’hériter d’une classe, plus loin dans la hiérarchie.',
          code: c`
            struct Carre final : Forme { /* ... */ };
            // struct Mega : Carre {};   erreur : Carre est final
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-5-3-a', type: 'choice',
          prompt: 'Avec `struct Forme { virtual double aire() const = 0; };`, quelle ligne ne compile **pas** ?',
          choices: ['`Forme f;`', '`Forme* p = nullptr;`', '`void dessiner(const Forme& f);`', '`struct Rond : Forme { double aire() const override { return 1; } };`'], answer: 0,
          explain: 'On ne peut pas créer d’objet d’une classe **abstraite**. Mais pointeurs et références vers elle sont permis (c’est tout l’intérêt), tout comme les dérivées concrètes.',
          verify: { program: 'struct Forme { virtual double aire() const = 0; };\nint main() { Forme f; }', compileError: true },
        },
        {
          id: 'cpp-5-3-b', type: 'bug',
          prompt: 'Erreur : « cannot declare variable ‘h’ to be of abstract type ». Quelle ligne corriger ?',
          code: c`
            struct Arme {
                virtual int frapper() const = 0;
            };

            struct Hache : Arme {
                int frappe() const { return 8; }
            };

            int main() {
                Hache h;
                std::cout << h.frapper();
            }
          `,
          answer: 6,
          explain: 'Faute de frappe : `frappe` au lieu de `frapper` ! La méthode pure n’est donc pas redéfinie et Hache reste abstraite. Avec `override`, le compilateur aurait pointé la bonne ligne.',
          verify: { compileError: true, fix: '    int frapper() const override { return 8; }', expect: '8' },
        },
        {
          id: 'cpp-5-3-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Parleur {
                virtual std::string dire() const = 0;
                void parler() const { std::cout << "[" << dire() << "]"; }
            };

            struct Canard : Parleur {
                std::string dire() const override { return "coin"; }
            };

            int main() {
                Canard c;
                c.parler();
            }
          `,
          choices: ['[coin]', '[]', 'coin', 'Ne compile pas'], answer: 0,
          explain: 'La base fournit le « squelette » (`parler`) et laisse la dérivée remplir le trou (`dire`). C’est le patron de méthode : **[coin]**.',
          verify: { expect: '[coin]' },
        },
        {
          id: 'cpp-5-3-d', type: 'fill',
          prompt: 'Complète pour rendre la méthode virtuelle pure (affiche 800).',
          code: c`
            struct Plat {
                virtual int calories() const ___;
                virtual ~Plat() {}
            };

            struct Pizza : Plat {
                int calories() const override { return 800; }
            };

            int main() {
                Pizza p;
                const Plat& r = p;
                std::cout << r.calories();
            }
          `,
          choices: ['= 0', '= 1', '= delete', '= nullptr'], answer: 0,
          explain: 'La syntaxe d’une méthode virtuelle pure est `= 0` (« pure specifier »). `= delete` supprime une fonction, ce qui est tout autre chose.',
          verify: { expect: '800' },
        },
        {
          id: 'cpp-5-3-e', type: 'choice',
          prompt: 'Que provoque ce code ?',
          code: c`
            struct Base {
                virtual void f() final {}
            };
            struct Fille : Base {
                void f() {}
            };
          `,
          choices: ['Une erreur de compilation : f est final', 'Fille::f masque simplement Base::f', 'Un comportement indéfini', 'Fille::f est appelée en priorité'], answer: 0,
          explain: '`final` interdit toute redéfinition de f dans les classes dérivées : le compilateur refuse Fille::f.',
          verify: { program: 'struct Base { virtual void f() final {} };\nstruct Fille : Base { void f() {} };\nint main() {}', compileError: true },
        },
        {
          id: 'cpp-5-3-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A {
                virtual int v() const = 0;
                int deux() const { return v() * 2; }
            };
            struct B : A {
                int v() const override { return 3; }
            };
            struct C : B {
                int v() const override { return B::v() + 1; }
            };

            int main() {
                C c;
                const A& a = c;
                std::cout << a.deux();
            }
          `,
          choices: ['8', '6', '4', '2'], answer: 0,
          explain: 'L’objet est un C : `v()` vaut B::v() + 1 = 4. `deux()` renvoie 4 × 2 = **8**.',
          verify: { expect: '8' },
        },
        {
          id: 'cpp-5-3-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            struct Forme {
                virtual int cotes() const = 0;
                virtual ~Forme() = default;
            };
            struct Tri : Forme { int cotes() const override { return 3; } };
            struct Car : Forme { int cotes() const override { return 4; } };

            int main() {
                Tri t;
                Car c;
                const Forme* f[] = {&t, &c, &t};
                int s = 0;
                for (auto p : f) s += p->cotes();
                std::cout << s;
            }
          `,
          answer: ['10'],
          explain: 'Chaque pointeur appelle la version de son vrai type : 3 + 4 + 3 = **10**.',
          verify: { expect: '10' },
        },
      ],
    },
    {
      id: '5-4',
      name: 'Pièges de l’héritage',
      goal: 4,
      monsters: ['slicing', 'hider', 'slicing'],
      lesson: [
        {
          text: '**Slicing** : copier un objet dérivé dans une variable de type base ne garde que la partie base. Les données et le comportement dérivés sont perdus !',
          code: c`
            Slime s;
            Monstre m = s;   // tranché : m n'est qu'un Monstre
          `,
        },
        {
          text: '**Destructeur virtuel** : si on détruit un objet dérivé via un pointeur vers la base (`delete p`), le destructeur de la base doit être `virtual`. Sinon : comportement indéfini, et le destructeur dérivé n’est en général jamais appelé.',
          code: c`
            struct Base {
                virtual ~Base() = default;   // indispensable !
            };
          `,
        },
        { text: 'Dans un **constructeur** (ou un destructeur), un appel virtuel n’appelle **pas** la version dérivée : la partie dérivée n’existe pas encore (ou plus).' },
      ],
      questions: [
        {
          id: 'cpp-5-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Monstre {
                virtual std::string nom() const { return "monstre"; }
            };
            struct Slime : Monstre {
                std::string nom() const override { return "slime"; }
            };

            void afficher(Monstre m) { std::cout << m.nom() << ' '; }
            void afficherRef(const Monstre& m) { std::cout << m.nom() << ' '; }

            int main() {
                Slime s;
                afficher(s);
                afficherRef(s);
            }
          `,
          choices: ['monstre slime', 'slime slime', 'monstre monstre', 'slime monstre'], answer: 0,
          explain: 'Passé **par valeur**, le Slime est copié dans un Monstre : tranché, il ne reste qu’un monstre. Par référence, l’objet d’origine (un slime) est conservé.',
          verify: { expect: 'monstre slime' },
        },
        {
          id: 'cpp-5-4-b', type: 'bug',
          prompt: '`delete p` ne détruit que la moitié de l’objet. Quelle ligne corriger ?',
          code: c`
            struct Base {
                ~Base() { std::cout << "~B "; }
            };
            struct Fille : Base {
                int* data = new int[10];
                ~Fille() { delete[] data; std::cout << "~F "; }
            };

            int main() {
                Base* p = new Fille;
                delete p;
            }
          `,
          answer: 2,
          explain: 'Sans destructeur **virtuel**, `delete p` n’appelle que ~Base : le tableau de Fille n’est jamais libéré (et c’est un comportement indéfini). Avec `virtual`, on obtient « ~F ~B ».',
          verify: { sanitize: true, fix: '    virtual ~Base() { std::cout << "~B "; }', expect: '~F ~B' },
        },
        {
          id: 'cpp-5-4-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                Base() { qui(); }
                virtual void qui() { std::cout << "Base "; }
            };
            struct Fille : Base {
                Fille() { qui(); }
                void qui() override { std::cout << "Fille "; }
            };

            int main() {
                Fille f;
            }
          `,
          choices: ['Base Fille', 'Fille Fille', 'Base Base', 'Fille Base'], answer: 0,
          explain: 'Pendant le constructeur de Base, la partie Fille n’existe pas encore : l’appel virtuel s’arrête à Base. Ensuite, dans le constructeur de Fille, c’est bien Fille::qui.',
          verify: { expect: 'Base Fille' },
        },
        {
          id: 'cpp-5-4-d', type: 'fill',
          prompt: 'Complète pour que `delete p` détruise tout l’objet (affiche « Aa »).',
          code: c`
            struct Arme {
                ___ ~Arme() { std::cout << "a"; }
            };
            struct Arc : Arme {
                ~Arc() override { std::cout << "A"; }
            };

            int main() {
                Arme* p = new Arc;
                delete p;
            }
          `,
          choices: ['virtual', 'static', 'inline', 'explicit'], answer: 0,
          explain: 'Le destructeur de la base doit être `virtual` pour que `delete` via un `Arme*` appelle d’abord ~Arc, puis ~Arme.',
          verify: { expect: 'Aa' },
        },
        {
          id: 'cpp-5-4-e', type: 'choice',
          prompt: '`std::vector<Monstre> v; v.push_back(Slime());` Que contient v ?',
          choices: ['Un Monstre : la partie Slime a été tranchée', 'Un Slime complet', 'Un pointeur vers le Slime', 'Rien : ça ne compile pas'], answer: 0,
          explain: 'Un `std::vector<Monstre>` stocke des Monstre **par valeur** : le Slime est copié… et tranché. Pour garder le polymorphisme : `std::vector<std::unique_ptr<Monstre>>`.',
          verify: { program: "struct Monstre { virtual char c() const { return 'M'; } };\nstruct Slime : Monstre { char c() const override { return 'S'; } };\nint main() { std::vector<Monstre> v; v.push_back(Slime()); std::cout << v[0].c(); }", expect: 'M' },
        },
        {
          id: 'cpp-5-4-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A {
                virtual ~A() { std::cout << "A"; }
            };
            struct B : A {
                ~B() override { std::cout << "B"; }
            };
            struct C : B {
                ~C() override { std::cout << "C"; }
            };

            int main() {
                A* p = new C;
                delete p;
            }
          `,
          choices: ['CBA', 'ABC', 'A', 'C'], answer: 0,
          explain: 'Grâce au destructeur virtuel, `delete p` commence par le **vrai** type (C), puis remonte la hiérarchie : B, puis A.',
          verify: { expect: 'CBA' },
        },
        {
          id: 'cpp-5-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct Base {
                int x = 1;
            };
            struct Fille : Base {
                int y = 2;
            };

            int main() {
                Fille f;
                f.x = 10;
                f.y = 20;
                Base b = f;
                std::cout << b.x << sizeof(b) / sizeof(int);
            }
          `,
          answer: ['101'],
          explain: 'La copie ne garde que la partie Base : b.x vaut 10, et b ne contient qu’**un** int (y a été tranché). On affiche 10 puis 1 : **101**.',
          verify: { expect: '101' },
        },
      ],
    },
    {
      id: '5-B',
      name: 'Liche du Destructeur',
      goal: 6,
      monsters: ['novirtual'],
      boss: {
        taunt: [
          'Tu as fait `delete` sur moi. J’ai senti quelque chose… à gauche.',
          'Je suis la **LICHE DU DESTRUCTEUR**. Mon `~Base()` n’est pas `virtual`. Il me reste donc une moitié pour toi.',
        ],
        defeat: [
          '`virtual`… tu l’as écrit… devant le tilde…',
          'L’autre moitié… s’en va aussi… Enfin entière…',
        ],
      },
      lesson: [
        { text: 'La Liche du Destructeur hante ceux qui oublient `virtual`. Elle se nourrit d’objets à moitié détruits et de polymorphisme tranché.' },
        {
          text: 'Check-list de survie : destructeur `virtual` dans toute base polymorphe, `override` partout, et des objets manipulés par pointeur ou référence (idéalement des `std::unique_ptr`).',
          code: c`
            struct Base {
                virtual ~Base() = default;
                virtual void agir() = 0;
            };
            std::vector<std::unique_ptr<Base>> armee;
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-5-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A {
                void f() { std::cout << "A.f "; }
                virtual void g() { std::cout << "A.g "; }
            };
            struct B : A {
                void f() { std::cout << "B.f "; }
                void g() override { std::cout << "B.g "; }
            };

            int main() {
                B b;
                A* p = &b;
                p->f();
                p->g();
            }
          `,
          choices: ['A.f B.g', 'B.f B.g', 'A.f A.g', 'B.f A.g'], answer: 0,
          explain: '`f` n’est pas virtuelle : via un A*, on appelle A::f. `g` est virtuelle : c’est la version du vrai type, B::g.',
          verify: { expect: 'A.f B.g' },
        },
        {
          id: 'cpp-5-b-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct A { A() { std::cout << 1; } };
            struct B : A { B() { std::cout << 2; } };
            struct C : B { C() { std::cout << 3; } };

            int main() {
                C c;
                B b;
            }
          `,
          choices: ['12312', '32121', '123', '12321'], answer: 0,
          explain: 'Construire un C construit d’abord A, puis B, puis C (123). Construire un B : A puis B (12). Total : **12312**.',
          verify: { expect: '12312' },
        },
        {
          id: 'cpp-5-b-c', type: 'bug',
          prompt: 'Ce programme affiche 1 au lieu de 9. Quelle ligne corriger ?',
          code: c`
            struct Sort {
                virtual int puissance() const { return 1; }
            };
            struct Boule : Sort {
                int puissance() const override { return 9; }
            };

            int lancer(Sort s) {
                return s.puissance();
            }

            int main() {
                std::cout << lancer(Boule());
            }
          `,
          answer: 8,
          explain: 'Le paramètre est passé **par valeur** : la Boule est tranchée en simple Sort. Avec `const Sort& s`, le polymorphisme fonctionne et on obtient 9.',
          verify: { fix: 'int lancer(const Sort& s) {', expect: '9' },
        },
        {
          id: 'cpp-5-b-d', type: 'choice',
          prompt: 'Quel est le principal intérêt d’un destructeur virtuel ?',
          choices: ['Détruire correctement un objet dérivé via un pointeur vers sa base', 'Rendre la classe abstraite', 'Accélérer la destruction', 'Empêcher la copie de l’objet'], answer: 0,
          explain: 'Avec `virtual ~Base()`, un `delete` à travers un `Base*` appelle d’abord le destructeur du vrai type, puis remonte. Sans lui : comportement indéfini.',
          verify: { program: 'struct B { virtual ~B() { std::cout << "~B"; } };\nstruct F : B { ~F() override { std::cout << "~F"; } };\nint main() { B* p = new F; delete p; }', expect: '~F~B' },
        },
        {
          id: 'cpp-5-b-e', type: 'fill',
          prompt: 'Complète le type des éléments du vecteur (affiche 10).',
          code: c`
            struct Bete {
                virtual ~Bete() = default;
                virtual int pattes() const = 0;
            };
            struct Chat : Bete { int pattes() const override { return 4; } };
            struct Oie : Bete { int pattes() const override { return 2; } };

            int main() {
                Chat c;
                Oie o;
                std::vector<___> zoo = {&c, &o, &c};
                int s = 0;
                for (auto b : zoo) s += b->pattes();
                std::cout << s;
            }
          `,
          choices: ['Bete*', 'Bete', 'Chat*', 'Bete&'], answer: 0,
          explain: 'Pour un conteneur polymorphe, on stocke des **pointeurs** vers la base. `Bete` est abstraite (et serait tranchée), `Chat*` refuse l’oie, et un vector ne peut pas contenir de références.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-5-b-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                virtual ~Base() { std::cout << "b"; }
            };
            struct Fille : Base {
                ~Fille() { std::cout << "f"; }
            };

            int main() {
                Fille x;
                Base* p = new Fille;
                delete p;
                std::cout << "|";
            }
          `,
          choices: ['fb|fb', 'b|fb', 'fb|b', 'bf|bf'], answer: 0,
          explain: '`delete p` détruit la Fille du tas (f puis b). Puis on affiche |. En fin de main, x est détruit à son tour : f puis b. (~Fille est virtuel aussi, par héritage.)',
          verify: { expect: 'fb|fb' },
        },
        {
          id: 'cpp-5-b-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            struct Base {
                virtual int f() const { return 1; }
                virtual ~Base() = default;
            };
            struct D1 : Base { int f() const override { return 10; } };
            struct D2 : D1 {};

            int main() {
                D2 d;
                Base b = d;
                const Base& r = d;
                std::cout << b.f() + r.f();
            }
          `,
          answer: ['11'],
          explain: '`b` est une copie tranchée : c’est une vraie Base (1). `r` référence le D2, qui hérite de D1::f (10). 1 + 10 = **11**.',
          verify: { expect: '11' },
        },
        {
          id: 'cpp-5-b-h', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Base {
                virtual void hello() const { std::cout << "B"; }
            };
            struct Fille : Base {
                void hello() const override { std::cout << "F"; }
            };

            void viaValeur(Base b) { b.hello(); }
            void viaPointeur(const Base* b) { b->hello(); }

            int main() {
                Fille f;
                viaValeur(f);
                viaPointeur(&f);
                Base* p = &f;
                p->Base::hello();
            }
          `,
          choices: ['BFB', 'FFF', 'BFF', 'FFB'], answer: 0,
          explain: 'Par valeur : tranché (B). Par pointeur : polymorphe (F). Et `p->Base::hello()` **qualifie** l’appel : on force la version de Base, sans dispatch virtuel (B).',
          verify: { expect: 'BFB' },
        },
      ],
    },
  ],
};
