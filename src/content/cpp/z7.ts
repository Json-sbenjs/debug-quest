// Zone 7 — Tour des Templates : templates de fonctions et de classes, auto, constexpr, spécialisation.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z7: Zone = {
  id: 7,
  name: 'Tour des Templates',
  short: 'Templates',
  biome: 'snow',
  intro: 'La **Tour des Templates**. Un seul plan, `<T>`, et le compilateur bâtit un étage par type. Si le mur te crie dessus en trois cents lignes, lis la première, coin.',
  levels: [
    {
      id: '7-1',
      name: 'Templates de fonctions',
      goal: 4,
      monsters: ['deducer', 'errwall', 'deducer'],
      lesson: [
        {
          text: 'Un **template** est un modèle : on écrit la fonction une fois pour un type `T` quelconque, et le compilateur génère une version par type utilisé.',
          code: c`
            template <typename T>
            T maximum(T a, T b) {
                return a > b ? a : b;
            }

            maximum(3, 7);        // T = int
            maximum(2.5, 1.5);    // T = double
          `,
        },
        { text: 'Le type `T` est **déduit** des arguments. Si la déduction est contradictoire (`maximum(3, 2.5)` : int ou double ?), on le précise : `maximum<double>(3, 2.5)`.' },
        { text: 'Le template doit être **visible** là où il est utilisé : on le met généralement en entier dans un fichier `.h`.' },
        { text: 'Le code n’est vraiment vérifié qu’à l’**instanciation** : appeler `maximum` sur un type sans opérateur `>` provoque une erreur… souvent très longue !' },
      ],
      questions: [
        {
          id: 'cpp-7-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            T doubler(T x) {
                return x + x;
            }

            int main() {
                std::cout << doubler(21) << ' ' << doubler(1.5) << ' ' << doubler(std::string("ha"));
            }
          `,
          choices: ['42 3 haha', '42 3.0 haha', '42 3 ha', 'Ne compile pas'], answer: 0,
          explain: 'Trois instanciations : int (42), double (3, affiché sans « .0 ») et std::string, pour qui `+` concatène : « haha ».',
          verify: { expect: '42 3 haha' },
        },
        {
          id: 'cpp-7-1-b', type: 'bug',
          prompt: '« deduced conflicting types for parameter T ». Quelle ligne corriger ?',
          code: c`
            template <typename T>
            T plusGrand(T a, T b) {
                return a > b ? a : b;
            }

            int main() {
                std::cout << plusGrand(3, 4.5);
            }
          `,
          answer: 7,
          explain: '3 est un `int`, 4.5 un `double` : T ne peut pas être les deux à la fois. On précise le type voulu : `plusGrand<double>(3, 4.5)`.',
          verify: { compileError: true, fix: '    std::cout << plusGrand<double>(3, 4.5);', expect: '4.5' },
        },
        {
          id: 'cpp-7-1-c', type: 'fill',
          prompt: 'Complète la déclaration du template (affiche « [7][c] »).',
          code: c`
            ___ <typename T>
            void afficher(T x) {
                std::cout << "[" << x << "]";
            }

            int main() {
                afficher(7);
                afficher('c');
            }
          `,
          choices: ['template', 'typename', 'class', 'auto'], answer: 0,
          explain: 'Un template commence par le mot-clé `template` suivi de la liste des paramètres : `template <typename T>` (on peut aussi écrire `class T`).',
          verify: { expect: '[7][c]' },
        },
        {
          id: 'cpp-7-1-d', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            T moitie(T x) {
                return x / 2;
            }

            int main() {
                std::cout << moitie(7) << ' ' << moitie<double>(7);
            }
          `,
          choices: ['3 3.5', '3.5 3.5', '3 3', '3.5 3'], answer: 0,
          explain: '`moitie(7)` déduit T = int : division entière, 3. `moitie<double>(7)` force T = double : 7.0 / 2 = 3.5.',
          verify: { expect: '3 3.5' },
        },
        {
          id: 'cpp-7-1-e', type: 'choice',
          prompt: 'Un template utilisant `a < b` est appelé avec un type qui n’a pas d’opérateur `<`. Que se passe-t-il ?',
          choices: ['Erreur de compilation à l’instanciation', 'Le template est ignoré en silence', 'Erreur à l’exécution', 'Le compilateur invente une comparaison par défaut'], answer: 0,
          explain: 'Le compilateur génère la version pour ce type, tente de compiler `a < b`… et échoue. Tout se joue à la **compilation**, jamais à l’exécution.',
          verify: { program: 'template <typename T> bool inf(T a, T b) { return a < b; }\nstruct S {};\nint main() { std::cout << inf(S{}, S{}); }', compileError: true },
        },
        {
          id: 'cpp-7-1-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename A, typename B>
            auto somme(A a, B b) {
                return a + b;
            }

            int main() {
                std::cout << somme(1, 2.5) << ' ' << somme(std::string("x"), 'y');
            }
          `,
          choices: ['3.5 xy', '3 xy', '3.5 x121', 'Ne compile pas'], answer: 0,
          explain: 'Deux paramètres de type indépendants, et `auto` déduit le type de retour : int + double donne un double (3.5), string + char ajoute le caractère (« xy »).',
          verify: { expect: '3.5 xy' },
        },
        {
          id: 'cpp-7-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            template <typename T>
            int compter(const std::vector<T>& v, T val) {
                int n = 0;
                for (const T& x : v) if (x == val) n++;
                return n;
            }

            int main() {
                std::vector<char> v = {'b', 'u', 'g', 'b'};
                std::cout << compter(v, 'b') << compter(std::vector<int>{1, 1, 1}, 1);
            }
          `,
          answer: ['23'],
          explain: 'La même fonction sert pour `char` (deux « b ») et pour `int` (trois 1) : **23**.',
          verify: { expect: '23' },
        },
      ],
    },
    {
      id: '7-2',
      name: 'Templates de classes',
      goal: 4,
      monsters: ['errwall', 'sfinae', 'errwall'],
      lesson: [
        {
          text: 'On peut aussi paramétrer une **classe** par un type. C’est exactement ainsi que sont faits `std::vector<T>` ou `std::map<K, V>` !',
          code: c`
            template <typename T>
            class Boite {
                T contenu;
            public:
                Boite(T c) : contenu(c) {}
                T ouvrir() const { return contenu; }
            };

            Boite<int> b(42);
            Boite<std::string> s("coin");
          `,
        },
        { text: 'Depuis C++17, le type peut souvent être **déduit** à partir des arguments du constructeur : `Boite b(42);` suffit (on appelle ça la CTAD).' },
        {
          text: 'Un template peut aussi prendre une **valeur** constante en paramètre, comme la taille de `std::array<int, 5>`.',
          code: c`
            template <typename T, int N>
            struct Tableau {
                T cases[N];
                int taille() const { return N; }
            };
            Tableau<double, 8> t;   // t.taille() == 8
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-7-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            struct Paire {
                T a, b;
                T somme() const { return a + b; }
            };

            int main() {
                Paire<int> p{2, 3};
                Paire<std::string> q{"co", "in"};
                std::cout << p.somme() << q.somme();
            }
          `,
          choices: ['5coin', '23coin', '5co', 'Ne compile pas'], answer: 0,
          explain: '`Paire<int>` additionne : 5. `Paire<std::string>` concatène : « coin ». Deux classes générées à partir du même modèle.',
          verify: { expect: '5coin' },
        },
        {
          id: 'cpp-7-2-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <int N>
            int fois(int x) {
                return x * N;
            }

            int main() {
                std::cout << fois<3>(4) + fois<10>(2);
            }
          `,
          choices: ['32', '26', '12', '20'], answer: 0,
          explain: 'N est une **valeur** fixée à la compilation : `fois<3>(4)` = 12 et `fois<10>(2)` = 20. Total : **32**.',
          verify: { expect: '32' },
        },
        {
          id: 'cpp-7-2-c', type: 'bug',
          prompt: 'Le compilateur ne peut pas deviner le type. Quelle ligne corriger ?',
          code: c`
            template <typename T>
            class Pile {
                std::vector<T> v;
            public:
                void empiler(T x) { v.push_back(x); }
                T sommet() const { return v.back(); }
            };

            int main() {
                Pile p;
                p.empiler(5);
                std::cout << p.sommet();
            }
          `,
          answer: 10,
          explain: 'Sans argument de constructeur, rien ne permet de déduire T : `Pile p;` est incomplet. Il faut l’écrire explicitement : `Pile<int> p;`.',
          verify: { compileError: true, fix: '    Pile<int> p;', expect: '5' },
        },
        {
          id: 'cpp-7-2-d', type: 'fill',
          prompt: 'Complète le type pour afficher 6.',
          code: c`
            template <typename T>
            struct Boite {
                T val;
            };

            int main() {
                Boite<___> b{"tresor"};
                std::cout << b.val.size();
            }
          `,
          choices: ['std::string', 'int', 'char', 'const char*'], answer: 0,
          explain: 'Pour appeler `.size()`, il faut un vrai `std::string`. Un `const char*` est un simple pointeur : il n’a aucune méthode.',
          verify: { expect: '6' },
        },
        {
          id: 'cpp-7-2-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            struct Compteur {
                static int n;
                Compteur() { n++; }
            };
            template <typename T>
            int Compteur<T>::n = 0;

            int main() {
                Compteur<int> a, b;
                Compteur<char> c;
                std::cout << Compteur<int>::n << Compteur<char>::n;
            }
          `,
          choices: ['21', '33', '3', '12'], answer: 0,
          explain: '`Compteur<int>` et `Compteur<char>` sont deux classes **différentes**, chacune avec son propre membre statique : 2 et 1.',
          verify: { expect: '21' },
        },
        {
          id: 'cpp-7-2-f', type: 'choice',
          prompt: 'Dans `std::array<int, 4>`, que représente le 4 ?',
          choices: ['La taille, fixée à la compilation (paramètre template non-type)', 'La capacité initiale, qui peut grandir', 'L’indice du premier élément', 'Le nombre maximal de copies'], answer: 0,
          explain: '`std::array` a une taille **fixe**, connue à la compilation : elle fait partie du type. `std::array<int, 4>` et `std::array<int, 5>` sont deux types différents.',
          verify: { program: 'std::array<int, 4> a{};\nstd::cout << a.size() << sizeof(a) / sizeof(int);', expect: '44' },
        },
        {
          id: 'cpp-7-2-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            template <typename T>
            struct Duo {
                T premier, second;
                Duo(T a, T b) : premier(a), second(b) {}
                T max() const { return premier > second ? premier : second; }
            };

            int main() {
                Duo d(4, 9);
                Duo e(2.5, 1.5);
                std::cout << d.max() << '/' << e.max();
            }
          `,
          answer: ['9/2.5'],
          explain: 'La CTAD déduit `Duo<int>` puis `Duo<double>` à partir des arguments du constructeur. Maximums : 9 et 2.5.',
          verify: { expect: '9/2.5' },
        },
      ],
    },
    {
      id: '7-3',
      name: 'auto & decltype',
      goal: 4,
      monsters: ['autotrap', 'deducer', 'autotrap'],
      lesson: [
        {
          text: '`auto` laisse le compilateur **déduire** le type d’une variable à partir de son initialisation. Pratique pour les types longs comme les itérateurs.',
          code: c`
            auto n = 42;          // int
            auto d = 3.14;        // double
            auto it = v.begin();  // std::vector<int>::iterator
          `,
        },
        {
          text: 'Piège : `auto` seul **retire** les références et le `const` de premier niveau. Pour garder une référence, écris `auto&` (ou `const auto&`).',
          code: c`
            int x = 1;
            int& r = x;
            auto a = r;     // int : une COPIE
            auto& b = r;    // int& : un alias
          `,
        },
        {
          text: '`decltype(expr)` donne le type exact d’une expression. Et `auto` sert aussi de type de retour déduit.',
          code: c`
            decltype(x) y = 5;          // int
            auto f() { return 2.5; }    // renvoie un double
          `,
        },
        { text: 'Attention aux littéraux : `auto s = "coin";` donne un `const char*`, pas un `std::string` ! Pour une vraie chaîne : `auto s = std::string("coin");`.' },
      ],
      questions: [
        {
          id: 'cpp-7-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 1;
            int& r = x;
            auto a = r;
            auto& b = r;
            a = 10;
            b = 20;
            std::cout << x;
          `,
          choices: ['20', '10', '1', '30'], answer: 0,
          explain: '`auto a = r` est une **copie** (int) : la modifier ne touche pas x. `auto& b` est un alias : `b = 20` modifie x.',
          verify: { expect: '20' },
        },
        {
          id: 'cpp-7-3-b', type: 'output',
          prompt: 'Qu’affiche ce code sur une machine 64 bits ?',
          code: c`
            auto s = "coin";
            auto t = std::string("coin");
            std::cout << sizeof(s) << ' ' << t.size();
          `,
          choices: ['8 4', '5 4', '4 4', '8 5'], answer: 0,
          explain: '`s` est un `const char*` : sa taille est celle d’un **pointeur** (8 octets en 64 bits), pas celle du texte. `t` est un vrai std::string de 4 caractères.',
          verify: { expect: '8 4' },
        },
        {
          id: 'cpp-7-3-c', type: 'bug',
          prompt: 'On voulait retirer 5 à chaque élément (total attendu 45), mais rien ne change. Quelle ligne corriger ?',
          code: c`
            std::vector<int> pv = {10, 20, 30};
            for (auto p : pv) {
                p -= 5;
            }
            std::cout << pv[0] + pv[1] + pv[2];
          `,
          answer: 2,
          explain: '`auto p` est une **copie** de chaque élément : on modifie les copies. Avec `auto& p`, on modifie vraiment le vecteur.',
          verify: { fix: 'for (auto& p : pv) {', expect: '45' },
        },
        {
          id: 'cpp-7-3-d', type: 'fill',
          prompt: 'Complète pour obtenir une copie **modifiable** (affiche 20).',
          code: c`
            const int limite = 10;
            ___ copie = limite;
            copie = 20;
            std::cout << copie;
          `,
          choices: ['auto', 'decltype(limite)', 'const auto', 'auto&'], answer: 0,
          explain: '`auto` retire le `const` de premier niveau : `copie` est un simple `int`. `decltype(limite)` garderait le type exact, `const int`, et `auto&` deviendrait une `const int&`.',
          verify: { expect: '20' },
        },
        {
          id: 'cpp-7-3-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            auto moyenne(int a, int b) {
                return (a + b) / 2.0;
            }

            auto entier(int a, int b) {
                return (a + b) / 2;
            }

            int main() {
                std::cout << moyenne(3, 4) << ' ' << entier(3, 4);
            }
          `,
          choices: ['3.5 3', '3.5 3.5', '3 3', '3 3.5'], answer: 0,
          explain: 'Le type de retour est déduit de l’expression du `return` : `/ 2.0` donne un double (3.5), `/ 2` un int (3).',
          verify: { expect: '3.5 3' },
        },
        {
          id: 'cpp-7-3-f', type: 'choice',
          prompt: 'Quel est le type de `x` dans `auto x = {1, 2, 3};` ?',
          choices: ['`std::initializer_list<int>`', '`int`', '`std::vector<int>`', '`int[3]`'], answer: 0,
          explain: 'Avec `auto` et des accolades après un `=`, on obtient une `std::initializer_list<int>`. Une petite surprise bien connue du C++ !',
          verify: { program: 'auto x = {1, 2, 3};\nstd::cout << std::is_same_v<decltype(x), std::initializer_list<int>> << x.size();', expect: '13' },
        },
        {
          id: 'cpp-7-3-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::map<std::string, int> m = {{"b", 2}, {"a", 1}};
            for (const auto& [k, v] : m) std::cout << k << v;
          `,
          answer: ['a1b2'],
          explain: '`const auto& [k, v]` décompose chaque paire de la map sans copie. La map est triée par clé : a1 puis b2.',
          verify: { expect: 'a1b2' },
        },
      ],
    },
    {
      id: '7-4',
      name: 'constexpr & spécialisation',
      goal: 4,
      monsters: ['sfinae', 'autotrap', 'sfinae'],
      lesson: [
        {
          text: '`constexpr` permet d’évaluer une fonction ou une variable **à la compilation** quand ses arguments sont connus. Coût à l’exécution : zéro !',
          code: c`
            constexpr int carre(int x) { return x * x; }
            constexpr int N = carre(4);    // calculé par le compilateur
            int tab[N];                    // taille connue à la compilation
          `,
        },
        {
          text: '`static_assert(condition, "message")` vérifie une condition à la compilation : si elle est fausse, la compilation échoue avec ton message.',
          code: c`
            static_assert(sizeof(int) >= 4, "int trop petit !");
          `,
        },
        {
          text: 'On peut **spécialiser** un template pour un type précis : une version sur mesure qui remplace la version générique.',
          code: c`
            template <typename T>
            std::string nom() { return "inconnu"; }

            template <>
            std::string nom<int>() { return "int"; }
          `,
        },
        {
          text: '`if constexpr` choisit une branche à la compilation, selon le type : la branche non retenue n’est même pas compilée pour ce type.',
          code: c`
            template <typename T>
            void info(T x) {
                if constexpr (std::is_integral_v<T>) std::cout << "entier";
                else std::cout << "autre";
            }
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-7-4-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            std::string type() { return "?"; }

            template <>
            std::string type<int>() { return "int"; }

            template <>
            std::string type<double>() { return "double"; }

            int main() {
                std::cout << type<int>() << type<char>() << type<double>();
            }
          `,
          choices: ['int?double', 'intchardouble', '???', 'int?'], answer: 0,
          explain: 'int et double ont leur **spécialisation** ; char n’en a pas et utilise la version générique « ? ».',
          verify: { expect: 'int?double' },
        },
        {
          id: 'cpp-7-4-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            constexpr int fact(int n) {
                return n <= 1 ? 1 : n * fact(n - 1);
            }

            int main() {
                constexpr int f = fact(5);
                int t[fact(3)];
                std::cout << f << ' ' << sizeof(t) / sizeof(int);
            }
          `,
          choices: ['120 6', '120 3', '6 120', 'Ne compile pas'], answer: 0,
          explain: '`fact` est `constexpr` : `fact(5)` = 120 est calculé à la compilation, et `fact(3)` = 6 peut même servir de taille de tableau.',
          verify: { expect: '120 6' },
        },
        {
          id: 'cpp-7-4-c', type: 'bug',
          prompt: 'La compilation échoue sur le `static_assert`. Quelle ligne faut-il corriger pour respecter la règle ?',
          code: c`
            constexpr int TAILLE = 4;
            static_assert(TAILLE % 2 == 1, "TAILLE doit etre impaire");

            int main() {
                int grille[TAILLE];
                std::cout << sizeof(grille) / sizeof(int);
            }
          `,
          answer: 1,
          explain: 'Le `static_assert` exprime la règle (« impaire ») et elle n’est pas respectée : 4 % 2 vaut 0. C’est la valeur de TAILLE qu’il faut changer, par exemple en 5.',
          verify: { compileError: true, fix: 'constexpr int TAILLE = 5;', expect: '5' },
        },
        {
          id: 'cpp-7-4-d', type: 'fill',
          prompt: 'Complète pour choisir la branche à la compilation (affiche « entier autre »).',
          code: c`
            template <typename T>
            std::string decrire(T x) {
                if ___ (std::is_integral_v<T>) return "entier";
                else return "autre";
            }

            int main() {
                std::cout << decrire(3) << ' ' << decrire(2.5);
            }
          `,
          choices: ['constexpr', 'static', 'const', 'template'], answer: 0,
          explain: '`if constexpr` évalue la condition à la compilation. C’est indispensable quand une branche ne compilerait pas pour certains types.',
          verify: { expect: 'entier autre' },
        },
        {
          id: 'cpp-7-4-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <int N>
            struct Puissance2 {
                static constexpr int valeur = 2 * Puissance2<N - 1>::valeur;
            };

            template <>
            struct Puissance2<0> {
                static constexpr int valeur = 1;
            };

            int main() {
                std::cout << Puissance2<5>::valeur;
            }
          `,
          choices: ['32', '10', '25', 'Boucle infinie à la compilation'], answer: 0,
          explain: 'Une récursion… **à la compilation** ! Chaque niveau multiplie par 2, et la spécialisation pour 0 sert de cas de base : 2 × 2 × 2 × 2 × 2 = 32.',
          verify: { expect: '32' },
        },
        {
          id: 'cpp-7-4-f', type: 'choice',
          prompt: 'Avec `constexpr int N = carre(4);` et `carre` déclarée constexpr, quand `carre(4)` est-il calculé ?',
          choices: ['À la compilation', 'Au démarrage du programme', 'À chaque utilisation de N', 'Jamais : N vaut 0'], answer: 0,
          explain: 'Une variable `constexpr` exige une valeur connue à la compilation : le compilateur calcule `carre(4)` lui-même, et N vaut 16 dans le binaire.',
          verify: { program: 'constexpr int carre(int x) { return x * x; }\nconstexpr int N = carre(4);\nstatic_assert(N == 16);\nint main() { std::cout << N; }', expect: '16' },
        },
        {
          id: 'cpp-7-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            template <typename T>
            struct Taille {
                static int get() { return sizeof(T); }
            };

            template <>
            struct Taille<bool> {
                static int get() { return 99; }
            };

            int main() {
                std::cout << Taille<char>::get() << Taille<bool>::get() << Taille<int>::get();
            }
          `,
          answer: ['1994'],
          explain: 'char fait 1 octet, `Taille<bool>` est spécialisé pour renvoyer 99, et int fait 4 octets : 1, 99, 4… **1994** !',
          verify: { expect: '1994' },
        },
      ],
    },
    {
      id: '7-B',
      name: 'Hydre des Templates',
      goal: 6,
      monsters: ['hydra'],
      boss: {
        taunt: [
          'Coupe donc. Celle-là s’appelait `<T>`.',
          'Je suis l’**HYDRE DES TEMPLATES**. `int`, `char`, `vector`, `string`… Donne-moi un type de plus, et je crie trois cents lignes de plus.',
        ],
        defeat: [
          'Tu as lu… la première erreur ? Personne… ne lit la première…',
          'Un `concept`… au ras du cou… Plus rien… ne repousse…',
        ],
      },
      lesson: [
        { text: 'L’Hydre des Templates crache des messages d’erreur de 300 lignes. Le secret : lire la **première** erreur, chercher « required from here » et repérer la ligne de **ton** code.' },
        {
          text: 'Les **concepts** (C++20) expriment les exigences sur T : les erreurs deviennent courtes et claires.',
          code: c`
            template <typename T>
                requires std::integral<T>
            T pgcd(T a, T b) {
                return b == 0 ? a : pgcd(b, a % b);
            }
            // pgcd(2.5, 1.0) -> « contrainte non satisfaite »
          `,
        },
        { text: 'Révise : déduction de T, templates de classes, `auto`, `constexpr`, spécialisation. Coupe-lui toutes ses têtes, coin !' },
      ],
      questions: [
        {
          id: 'cpp-7-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            T zero() { return T{}; }

            template <>
            std::string zero<std::string>() { return "vide"; }

            int main() {
                std::cout << zero<int>() << zero<double>() << zero<std::string>();
            }
          `,
          choices: ['00vide', '0vide', '00', 'Ne compile pas'], answer: 0,
          explain: '`T{}` initialise « à zéro » : 0 pour int et pour double. La spécialisation pour std::string renvoie « vide ».',
          verify: { expect: '00vide' },
        },
        {
          id: 'cpp-7-b-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            struct Sac {
                std::vector<T> items;
                template <typename U>
                int compter(U pred) const {
                    int n = 0;
                    for (const T& x : items) if (pred(x)) n++;
                    return n;
                }
            };

            int main() {
                Sac<int> s{{1, 5, 8, 2, 9}};
                std::cout << s.compter([](int x) { return x > 4; });
            }
          `,
          choices: ['3', '2', '5', 'Ne compile pas'], answer: 0,
          explain: 'Une méthode peut elle-même être un template : ici U est le type de la lambda. Les éléments supérieurs à 4 sont 5, 8 et 9.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-7-b-c', type: 'bug',
          prompt: 'Le programme affiche 1 au lieu de 1.25. Quelle ligne corriger ?',
          code: c`
            template <typename T>
            int somme(const std::vector<T>& v) {
                T total{};
                for (const T& x : v) total += x;
                return total;
            }

            int main() {
                std::vector<double> v = {0.5, 0.25, 0.5};
                std::cout << somme(v);
            }
          `,
          answer: 2,
          explain: 'Le calcul se fait bien en T (double), mais le type de retour `int` **tronque** 1.25 en 1. Il faut renvoyer un `T`.',
          verify: { fix: 'T somme(const std::vector<T>& v) {', expect: '1.25' },
        },
        {
          id: 'cpp-7-b-d', type: 'fill',
          prompt: 'Complète pour renvoyer le nombre de cases (affiche 9).',
          code: c`
            template <typename T, int N>
            struct Grille {
                T cases[N];
                int taille() const { return ___; }
            };

            int main() {
                Grille<char, 9> g;
                std::cout << g.taille();
            }
          `,
          choices: ['N', 'T', 'sizeof(N)', 'cases.size()'], answer: 0,
          explain: 'N est un paramètre template **valeur** : on l’utilise comme une constante. `sizeof(N)` donnerait la taille d’un int (4), et un tableau C n’a pas de méthode `size()`.',
          verify: { expect: '9' },
        },
        {
          id: 'cpp-7-b-e', type: 'choice',
          prompt: 'Face à une erreur de template de 300 lignes, que regarder en premier ?',
          choices: ['La première erreur, et la ligne « required from here » dans TON code', 'La toute dernière ligne du message', 'Le nombre total de lignes', 'Rien : recompiler jusqu’à ce que ça passe'], answer: 0,
          explain: 'La première erreur est la cause, les suivantes en sont souvent des conséquences. « required from here » remonte la chaîne d’instanciation jusqu’à l’appel fautif dans ton code.',
        },
        {
          id: 'cpp-7-b-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            int poids(T x) {
                if constexpr (std::is_same_v<T, std::string>) return x.size();
                else return sizeof(T);
            }

            int main() {
                std::cout << poids(std::string("hydre")) << poids('c') << poids(1);
            }
          `,
          choices: ['514', '5144', '541', 'Ne compile pas'], answer: 0,
          explain: 'Pour std::string, la branche `x.size()` (5). Pour char et int, `sizeof` (1 et 4). Sans `constexpr`, `x.size()` ne compilerait pas pour char !',
          verify: { expect: '514' },
        },
        {
          id: 'cpp-7-b-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            constexpr int somme(int n) {
                int s = 0;
                for (int i = 1; i <= n; i++) s += i;
                return s;
            }

            int main() {
                static_assert(somme(4) == 10);
                std::cout << somme(10);
            }
          `,
          answer: ['55'],
          explain: 'Une fonction `constexpr` peut contenir des boucles (depuis C++14). 1 + 2 + … + 10 = **55**.',
          verify: { expect: '55' },
        },
        {
          id: 'cpp-7-b-h', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            template <typename T>
            void f(T) { std::cout << "T "; }

            void f(int) { std::cout << "int "; }

            int main() {
                f(1);
                f(2.0);
                f<int>(3);
            }
          `,
          choices: ['int T T', 'T T T', 'int T int', 'int int T'], answer: 0,
          explain: 'À égalité, une fonction normale est préférée au template : `f(1)` → int. `f(2.0)` n’a pas de surcharge double : le template. `f<int>(3)` demande **explicitement** le template.',
          verify: { expect: 'int T T' },
        },
      ],
    },
  ],
};
