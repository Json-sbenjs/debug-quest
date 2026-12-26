// Zone 8 — Volcan du C++ Moderne : RAII, pointeurs intelligents, move, exceptions, C++17/20.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z8: Zone = {
  id: 8,
  name: 'Volcan du C++ Moderne',
  short: 'Moderne',
  biome: 'volcano',
  intro: 'Le **Volcan du C++ Moderne**. Marche sur les pierres froides. Ici, chaque objet range en partant, et ce qu’on déplace ne revient pas. Au bout, il y a quelqu’un que je n’arrive pas à dessiner.',
  levels: [
    {
      id: '8-1',
      name: 'RAII & pointeurs intelligents',
      goal: 4,
      monsters: ['sharedcycle', 'useaftermove', 'sharedcycle'],
      lesson: [
        {
          text: '**RAII** : une ressource (mémoire, fichier, verrou…) est acquise dans un constructeur et libérée dans le destructeur. Comme le destructeur est **toujours** appelé en fin de portée : plus de fuite !',
          code: c`
            {
                std::vector<int> v(1000);   // mémoire acquise
            }                               // libérée automatiquement
          `,
        },
        {
          text: '`std::unique_ptr<T>` possède **seul** son objet et le détruit automatiquement. On le crée avec `std::make_unique`. Il ne se copie pas : il se **déplace**.',
          code: c`
            auto p = std::make_unique<int>(42);
            std::cout << *p;
            // auto q = p;            erreur : pas de copie
            auto q = std::move(p);    // q possède, p est vide
          `,
        },
        {
          text: '`std::shared_ptr<T>` partage la possession : un compteur de références compte les propriétaires, et l’objet meurt avec le dernier.',
          code: c`
            auto a = std::make_shared<int>(7);
            auto b = a;
            std::cout << a.use_count();   // 2
          `,
        },
        { text: 'Deux `shared_ptr` qui se pointent mutuellement ne meurent jamais : c’est un **cycle**. On le casse avec `std::weak_ptr`, qui observe sans posséder.' },
      ],
      questions: [
        {
          id: 'cpp-8-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Torche {
                ~Torche() { std::cout << "eteinte "; }
            };

            int main() {
                {
                    auto t = std::make_unique<Torche>();
                    std::cout << "allumee ";
                }
                std::cout << "fin";
            }
          `,
          choices: ['allumee eteinte fin', 'allumee fin eteinte', 'allumee fin', 'eteinte allumee fin'], answer: 0,
          explain: 'Le `unique_ptr` détruit la torche dès la sortie du bloc, sans aucun `delete` écrit à la main : c’est RAII.',
          verify: { expect: 'allumee eteinte fin' },
        },
        {
          id: 'cpp-8-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            auto a = std::make_shared<int>(5);
            std::cout << a.use_count();
            {
                auto b = a;
                auto c = b;
                std::cout << a.use_count();
            }
            std::cout << a.use_count();
          `,
          choices: ['131', '123', '133', '111'], answer: 0,
          explain: 'Un propriétaire au départ (1). b et c partagent le même objet (3). En sortant du bloc, b et c disparaissent : retour à 1.',
          verify: { expect: '131' },
        },
        {
          id: 'cpp-8-1-c', type: 'bug',
          prompt: 'Le compilateur refuse ce code. Quelle ligne corriger ?',
          code: c`
            auto p = std::make_unique<int>(10);
            auto q = p;
            std::cout << *q;
          `,
          answer: 2,
          explain: 'Un `unique_ptr` est **seul** propriétaire : sa copie est interdite. On transfère la possession avec `std::move(p)` (p devient vide).',
          verify: { compileError: true, fix: 'auto q = std::move(p);', expect: '10' },
        },
        {
          id: 'cpp-8-1-d', type: 'fill',
          prompt: 'Complète la création du dragon (affiche 500).',
          code: c`
            struct Dragon {
                int pv = 500;
            };

            int main() {
                std::unique_ptr<Dragon> d = std::___<Dragon>();
                std::cout << d->pv;
            }
          `,
          choices: ['make_unique', 'make_shared', 'unique_ptr', 'move'], answer: 0,
          explain: '`std::make_unique<Dragon>()` alloue et construit le dragon en une seule étape sûre. `make_shared` donnerait un shared_ptr, et `std::unique_ptr<Dragon>()` serait un pointeur **vide** (crash au `->`).',
          verify: { expect: '500' },
        },
        {
          id: 'cpp-8-1-e', type: 'choice',
          prompt: 'À quoi sert `std::weak_ptr` ?',
          choices: ['Observer un objet géré par shared_ptr sans le maintenir en vie (casser les cycles)', 'Créer un pointeur plus rapide que unique_ptr', 'Pointer vers une variable locale', 'Libérer la mémoire à la main'], answer: 0,
          explain: 'Un `weak_ptr` ne compte pas dans `use_count` : quand le dernier shared_ptr disparaît, l’objet meurt et le weak_ptr devient « expiré ». Idéal pour les liens retour (de l’enfant vers son parent).',
          verify: { program: 'std::weak_ptr<int> w;\n{\n    auto s = std::make_shared<int>(1);\n    w = s;\n    std::cout << w.expired();\n}\nstd::cout << w.expired();', expect: '01' },
        },
        {
          id: 'cpp-8-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            auto p = std::make_unique<int>(3);
            std::cout << (p ? "plein " : "vide ");
            p.reset();
            std::cout << (p ? "plein" : "vide");
          `,
          choices: ['plein vide', 'plein plein', 'vide vide', 'Crash'], answer: 0,
          explain: 'Un pointeur intelligent se teste comme un booléen. `reset()` détruit l’objet possédé et remet le pointeur à nul.',
          verify: { expect: 'plein vide' },
        },
        {
          id: 'cpp-8-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            struct Pierre {
                ~Pierre() { std::cout << "X"; }
            };

            int main() {
                auto a = std::make_shared<Pierre>();
                auto b = a;
                a.reset();
                std::cout << "1";
                b.reset();
                std::cout << "2";
            }
          `,
          answer: ['1X2'],
          explain: 'Après `a.reset()`, b possède encore la pierre : elle survit. Elle meurt au `b.reset()`, quand le **dernier** propriétaire la lâche : 1, X, 2.',
          verify: { expect: '1X2' },
        },
      ],
    },
    {
      id: '8-2',
      name: 'Sémantique de mouvement',
      goal: 4,
      monsters: ['useaftermove', 'datarace', 'useaftermove'],
      lesson: [
        { text: 'Une **lvalue** a un nom et une adresse (une variable). Une **rvalue** est une valeur temporaire (`42`, `f()`, `a + b`). `T&&` est une référence vers une rvalue.' },
        {
          text: '**Déplacer** un objet, c’est lui voler ses ressources au lieu de les copier : un `std::vector` déplacé transfère son tableau interne en temps constant.',
          code: c`
            std::vector<int> a(1000000, 1);
            std::vector<int> b = std::move(a);   // aucune copie !
          `,
        },
        { text: '`std::move` ne déplace rien tout seul : c’est un simple **cast** vers rvalue, qui autorise le déplacement. Après un move, l’objet source est dans un état **valide mais non spécifié** : ne compte plus sur sa valeur (mais tu peux lui en réaffecter une).' },
        {
          text: 'Pour tes classes : un **constructeur de déplacement** `T(T&& autre) noexcept` vole les ressources d’`autre` et le laisse vide. C’est la **règle de 5** !',
          code: c`
            Tampon(Tampon&& o) noexcept : data(o.data) {
                o.data = nullptr;
            }
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-8-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> a = {1, 2, 3};
            std::vector<int> b = std::move(a);
            std::cout << b.size();
            a = {7};
            std::cout << a.size() << a[0];
          `,
          choices: ['317', '017', '307', 'Comportement indéfini'], answer: 0,
          explain: 'b récupère les 3 éléments. a est dans un état valide mais non spécifié… et on a parfaitement le droit de lui **réaffecter** une valeur : {7}.',
          verify: { expect: '317' },
        },
        {
          id: 'cpp-8-2-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Objet {
                Objet() {}
                Objet(const Objet&) { std::cout << "C"; }
                Objet(Objet&&) noexcept { std::cout << "M"; }
            };

            int main() {
                Objet a;
                Objet b = a;
                Objet c = std::move(a);
                Objet d = Objet();
            }
          `,
          choices: ['CM', 'CMM', 'CC', 'CMC'], answer: 0,
          explain: '`b = a` copie (C), `std::move(a)` déplace (M). Pour `Objet d = Objet();`, C++17 **garantit l’élision** : l’objet est construit directement dans d, sans copie ni déplacement.',
          verify: { expect: 'CM' },
        },
        {
          id: 'cpp-8-2-c', type: 'bug',
          prompt: 'Use-after-move ! Quelle ligne provoque un comportement indéfini ?',
          code: c`
            auto arme = std::make_unique<int>(9);
            auto copie = std::move(arme);
            std::cout << *copie;
            std::cout << *arme;
          `,
          answer: 4,
          explain: 'Après `std::move`, c’est `copie` qui possède l’entier : `arme` est **vide** (nul). Le déréférencer est un comportement indéfini. Un unique_ptr déplacé est garanti nul : on peut le tester.',
          verify: { sanitize: true, fix: 'std::cout << (arme ? " ?" : " vide");', expect: '9 vide' },
        },
        {
          id: 'cpp-8-2-d', type: 'fill',
          prompt: 'Complète pour ranger la gemme dans le sac (affiche 71).',
          code: c`
            std::vector<std::unique_ptr<int>> sac;
            auto gemme = std::make_unique<int>(7);
            sac.push_back(___);
            std::cout << *sac[0] << (gemme == nullptr);
          `,
          choices: ['std::move(gemme)', 'gemme', '*gemme', '&gemme'], answer: 0,
          explain: 'Un unique_ptr ne se copie pas : il faut le **déplacer** dans le vector. Après ça, gemme est vide (d’où le 1).',
          verify: { expect: '71' },
        },
        {
          id: 'cpp-8-2-e', type: 'choice',
          prompt: 'Que fait réellement `std::move(x)` ?',
          choices: ['Un cast de x en rvalue, qui permet de le déplacer', 'Il copie x puis le détruit', 'Il déplace x vers une autre adresse mémoire', 'Il met x à zéro'], answer: 0,
          explain: '`std::move` ne bouge rien : c’est un **cast**. C’est le constructeur (ou l’opérateur) de déplacement qui fait le vrai travail. Pour un `int`, déplacer = copier !',
          verify: { program: 'int x = 5;\nint y = std::move(x);\nstd::cout << x << y;', expect: '55' },
        },
        {
          id: 'cpp-8-2-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Sac {
                std::vector<int> objets;
                Sac(std::vector<int> o) : objets(std::move(o)) {}
                Sac(Sac&& autre) noexcept : objets(std::move(autre.objets)) {
                    autre.objets.clear();
                }
            };

            int main() {
                Sac a({1, 2, 3});
                Sac b(std::move(a));
                std::cout << a.objets.size() << b.objets.size();
            }
          `,
          choices: ['03', '33', '30', 'Ne compile pas'], answer: 0,
          explain: 'Le constructeur de déplacement vole le vector de a, puis le vide explicitement pour laisser a dans un état **connu** : 0 et 3.',
          verify: { expect: '03' },
        },
        {
          id: 'cpp-8-2-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            void f(int&) { std::cout << "L"; }
            void f(int&&) { std::cout << "R"; }

            int main() {
                int x = 1;
                f(x);
                f(2);
                f(std::move(x));
                f(x + 1);
            }
          `,
          answer: ['LRRR'],
          explain: '`x` est une lvalue (L). `2`, `std::move(x)` et `x + 1` sont des rvalues : ils choisissent la surcharge `int&&` (R).',
          verify: { expect: 'LRRR' },
        },
      ],
    },
    {
      id: '8-3',
      name: 'Exceptions',
      goal: 4,
      monsters: ['uncaught', 'useaftermove', 'uncaught'],
      lesson: [
        {
          text: 'Une **exception** signale une erreur qu’on ne peut pas traiter sur place. On la lance avec `throw`, on la rattrape avec `try` / `catch`.',
          code: c`
            int diviser(int a, int b) {
                if (b == 0) throw std::invalid_argument("division par zero");
                return a / b;
            }

            try {
                diviser(1, 0);
            } catch (const std::exception& e) {
                std::cout << e.what();
            }
          `,
        },
        { text: 'Quand une exception est lancée, la pile est **déroulée** : tous les objets locaux sont détruits proprement (merci RAII !) jusqu’au `catch` correspondant.' },
        { text: 'On attrape par **référence constante** (`const std::exception&`) pour éviter la copie tranchée et garder le vrai type. Les `catch` sont testés **dans l’ordre** : du plus précis au plus général !' },
        { text: 'Une exception jamais rattrapée appelle `std::terminate` : le programme s’arrête net. Et `noexcept` promet qu’une fonction ne lance rien.' },
      ],
      questions: [
        {
          id: 'cpp-8-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            try {
                std::cout << "A";
                throw 42;
                std::cout << "B";
            } catch (int e) {
                std::cout << "C" << e;
            }
            std::cout << "D";
          `,
          choices: ['AC42D', 'ABC42D', 'AC42', 'ABD'], answer: 0,
          explain: 'Le `throw` saute immédiatement au `catch` : B n’est jamais affiché. Puis l’exécution reprend normalement après le bloc (D).',
          verify: { expect: 'AC42D' },
        },
        {
          id: 'cpp-8-3-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct Garde {
                char n;
                ~Garde() { std::cout << n; }
            };

            void piege() {
                Garde g{'2'};
                throw std::runtime_error("boum");
            }

            int main() {
                try {
                    Garde g{'1'};
                    piege();
                } catch (const std::exception& e) {
                    std::cout << e.what();
                }
            }
          `,
          choices: ['21boum', '12boum', 'boum21', '2boum1'], answer: 0,
          explain: 'Déroulement de la pile : le Garde de `piege` (2) est détruit, puis celui du bloc try (1), **avant** d’entrer dans le catch (boum).',
          verify: { expect: '21boum' },
        },
        {
          id: 'cpp-8-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            try {
                throw std::out_of_range("trop loin");
            } catch (const std::exception& e) {
                std::cout << "general";
            } catch (const std::out_of_range& e) {
                std::cout << "hors limites";
            }
          `,
          choices: ['general', 'hors limites', 'generalhors limites', 'Ne compile pas'], answer: 0,
          explain: 'Les `catch` sont essayés **dans l’ordre** : `out_of_range` dérive de `std::exception`, donc le premier attrape tout. Mets toujours le plus précis en premier (g++ -Wall prévient).',
          verify: { expect: 'general' },
        },
        {
          id: 'cpp-8-3-d', type: 'fill',
          prompt: 'Complète pour signaler l’erreur (affiche « negatif »).',
          code: c`
            int racine(int x) {
                if (x < 0) ___ std::domain_error("negatif");
                return x;
            }

            int main() {
                try {
                    racine(-4);
                } catch (const std::domain_error& e) {
                    std::cout << e.what();
                }
            }
          `,
          choices: ['throw', 'return', 'catch', 'try'], answer: 0,
          explain: '`throw` lance l’exception, qui remonte jusqu’au `catch` compatible. Un `return` essaierait de convertir l’exception en `int`.',
          verify: { expect: 'negatif' },
        },
        {
          id: 'cpp-8-3-e', type: 'choice',
          prompt: 'Pourquoi écrire `catch (const std::exception& e)` plutôt que `catch (std::exception e)` ?',
          choices: ['Pour éviter une copie qui tranche l’exception et perd son vrai type', 'Parce que le catch par valeur ne compile pas', 'Pour relancer l’exception automatiquement', 'C’est une simple question de style'], answer: 0,
          explain: 'Par valeur, l’exception est **copiée dans un std::exception** : slicing ! `what()` ne renvoie plus le message d’origine. Par référence, le vrai type est conservé.',
          verify: { program: 'struct MonErreur : std::exception { const char* what() const noexcept override { return "precis"; } };\nint main() {\n    try { throw MonErreur(); } catch (std::exception e) { std::cout << (std::string(e.what()) == "precis"); }\n    try { throw MonErreur(); } catch (const std::exception& e) { std::cout << e.what(); }\n}', expect: '0precis' },
        },
        {
          id: 'cpp-8-3-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void niveau2() {
                throw std::runtime_error("bug");
            }

            void niveau1() {
                try {
                    niveau2();
                } catch (...) {
                    std::cout << "vu ";
                    throw;
                }
            }

            int main() {
                try {
                    niveau1();
                } catch (const std::runtime_error& e) {
                    std::cout << "rattrape " << e.what();
                }
            }
          `,
          choices: ['vu rattrape bug', 'vu', 'rattrape bug', 'vu rattrape'], answer: 0,
          explain: '`catch (...)` attrape tout. Le `throw;` seul **relance** la même exception, qui est rattrapée plus haut dans main avec son vrai type.',
          verify: { expect: 'vu rattrape bug' },
        },
        {
          id: 'cpp-8-3-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int total = 0;
            for (int i = 0; i < 5; i++) {
                try {
                    if (i % 2) throw i;
                    total += i;
                } catch (int e) {
                    total -= e;
                }
            }
            std::cout << total;
          `,
          answer: ['2'],
          explain: 'Les pairs sont ajoutés (0 + 2 + 4 = 6), les impairs lancés puis soustraits dans le catch (1 + 3 = 4). 6 − 4 = **2**.',
          verify: { expect: '2' },
        },
      ],
    },
    {
      id: '8-4',
      name: 'C++17 & C++20',
      goal: 4,
      monsters: ['datarace', 'sharedcycle', 'datarace'],
      lesson: [
        {
          text: '**Liaisons structurées** (C++17) : on décompose une paire, un tuple ou une struct en plusieurs variables.',
          code: c`
            std::pair<std::string, int> p{"slime", 10};
            auto [nom, pv] = p;

            std::map<std::string, int> m = {{"a", 1}};
            for (const auto& [k, v] : m) std::cout << k << v;
          `,
        },
        {
          text: '`std::optional<T>` représente une valeur **qui peut manquer**, sans pointeur ni valeur magique comme −1.',
          code: c`
            std::optional<int> chercher(bool ok) {
                if (ok) return 42;
                return std::nullopt;
            }
            auto r = chercher(false);
            std::cout << r.value_or(0);   // 0
          `,
        },
        { text: '`if` avec initialisation (C++17) limite la portée d’une variable au `if` : `if (auto it = m.find(k); it != m.end()) { ... }`.' },
        { text: 'C++20 apporte les **concepts**, les **ranges**, l’opérateur `<=>`… et le langage évolue tous les 3 ans. Le C++ moderne est bien plus sûr que le C avec des classes !' },
      ],
      questions: [
        {
          id: 'cpp-8-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::pair<int, std::string> p{7, "boss"};
            auto [n, s] = p;
            n++;
            std::cout << n << s << p.first;
          `,
          choices: ['8boss7', '8boss8', '7boss7', 'Ne compile pas'], answer: 0,
          explain: '`auto [n, s] = p` décompose une **copie** de p : incrémenter n ne touche pas `p.first`, qui reste 7.',
          verify: { expect: '8boss7' },
        },
        {
          id: 'cpp-8-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::optional<int> a;
            std::optional<int> b = 5;
            std::cout << a.has_value() << b.value() << a.value_or(9);
          `,
          choices: ['059', '159', '05', 'Comportement indéfini'], answer: 0,
          explain: 'a est vide (0), b contient 5, et `value_or(9)` fournit une valeur de repli quand l’optional est vide : 9.',
          verify: { expect: '059' },
        },
        {
          id: 'cpp-8-4-c', type: 'bug',
          prompt: 'Le programme s’arrête avec `bad_optional_access`. Quelle ligne corriger ?',
          code: c`
            std::optional<std::string> trouver(int id) {
                if (id == 1) return "Coin";
                return std::nullopt;
            }

            int main() {
                auto nom = trouver(2);
                std::cout << nom.value();
            }
          `,
          answer: 8,
          explain: '`trouver(2)` renvoie un optional **vide** : `value()` lance `std::bad_optional_access`, jamais rattrapée, et le programme s’arrête. Il faut tester (`if (nom)`) ou utiliser `value_or`.',
          verify: { fix: '    std::cout << nom.value_or("inconnu");', expect: 'inconnu' },
        },
        {
          id: 'cpp-8-4-d', type: 'fill',
          prompt: 'Complète la condition du `if` avec initialisation (affiche 3).',
          code: c`
            std::map<std::string, int> m = {{"cle", 3}};
            if (auto it = m.find("cle"); ___) {
                std::cout << it->second;
            } else {
                std::cout << "absent";
            }
          `,
          choices: ['it != m.end()', 'it == m.end()', 'it', 'm.end()'], answer: 0,
          explain: '`find` renvoie `end()` quand la clé est absente. On teste donc `it != m.end()` avant de lire `it->second`. Et `it` n’existe que dans ce if/else.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-8-4-e', type: 'output',
          prompt: 'Qu’affiche ce code (C++20) ?',
          code: c`
            std::vector<int> v = {1, 2, 3, 4, 5, 6};
            auto pairs = v | std::views::filter([](int x) { return x % 2 == 0; })
                           | std::views::transform([](int x) { return x * 10; });
            for (int x : pairs) std::cout << x << ' ';
          `,
          choices: ['20 40 60', '2 4 6', '10 30 50', '20 40'], answer: 0,
          explain: 'Les **ranges** s’enchaînent avec `|` : on garde les pairs (2, 4, 6) puis on les multiplie par 10. Rien n’est copié : les vues sont calculées à la demande.',
          verify: { expect: '20 40 60' },
        },
        {
          id: 'cpp-8-4-f', type: 'choice',
          prompt: 'Que permet `auto operator<=>(const Carte&) const = default;` dans une classe ?',
          choices: ['Générer toutes les comparaisons (<, <=, >, >=, et == avec = default)', 'Échanger deux objets', 'Copier un objet', 'Déplacer un objet'], answer: 0,
          explain: 'L’opérateur « vaisseau spatial » `<=>` (C++20), mis à `= default`, compare membre par membre et donne d’un coup tous les opérateurs de comparaison.',
          verify: { program: 'struct Carte { int v; auto operator<=>(const Carte&) const = default; };\nint main() { Carte a{1}, b{2}; std::cout << (a < b) << (a == b) << (b >= a); }', expect: '101' },
        },
        {
          id: 'cpp-8-4-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            struct Score {
                std::string nom;
                int pts;
            };

            int main() {
                std::vector<Score> v = {{"ana", 3}, {"bob", 7}};
                int total = 0;
                for (const auto& [nom, pts] : v) total += pts * nom.size();
                std::cout << total;
            }
          `,
          answer: ['30'],
          explain: 'Les liaisons structurées marchent aussi sur une struct : 3 × 3 + 7 × 3 = **30**.',
          verify: { expect: '30' },
        },
      ],
    },
    {
      id: '8-B',
      name: 'Comportement Indéfini',
      goal: 8,
      monsters: ['ub'],
      boss: {
        taunt: [
          'Bonjour. Ou pas. Ça dépend de l’optimisation.',
          'Je suis le **COMPORTEMENT INDÉFINI**. Hier, ton programme marchait. C’était moi aussi.',
          'La norme n’exige rien de moi. Pas même de rester dans mon nez.',
        ],
        defeat: [
          'Tes sanitizers… tes warnings… tu les as lus ?',
          'Attends… si tu me définis… je n’ai plus qu’une seule forme…',
          'Et je n’aime pas… celle-là…',
        ],
      },
      lesson: [
        { text: 'Voici le maître de tous les bugs : le **COMPORTEMENT INDÉFINI**. Quand ton code viole les règles du langage, la norme ne promet plus **rien** : ça peut marcher, planter, ou faire n’importe quoi.' },
        { text: 'Ses formes : déborder d’un tableau, déréférencer nullptr ou un pointeur pendant, dépasser un entier signé, lire une variable non initialisée, utiliser un objet après sa destruction…' },
        { text: 'Pire : l’optimiseur suppose que l’UB n’arrive **jamais**, et peut transformer ton code de façon surprenante. D’où la légende des « démons nasaux » !' },
        {
          text: 'Tes armes : les avertissements, les sanitizers, la STL, les pointeurs intelligents et RAII. Tu as tout appris pour ce combat. Courage, coin coin !',
          code: c`
            // g++ -std=c++20 -Wall -Wextra -g -fsanitize=address,undefined main.cpp
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-8-b-a', type: 'choice',
          prompt: 'Lequel de ces codes a un comportement **défini** ?',
          choices: ['`unsigned u = 0; u--;`', '`int i = INT_MAX; i++;`', '`int t[3]; t[3] = 0;`', '`int* p = nullptr; *p = 1;`'], answer: 0,
          explain: 'Les non signés suivent l’arithmétique modulo 2^N : `u--` donne 4 294 967 295, c’est garanti. Les trois autres sont des UB : dépassement signé, écriture hors limites, déréférencement de nullptr.',
          verify: { program: 'unsigned u = 0;\nu--;\nstd::cout << u;', expect: '4294967295' },
        },
        {
          id: 'cpp-8-b-b', type: 'choice',
          prompt: 'Qu’y a-t-il de mal dans ce code ?',
          code: c`
            int x;
            if (x > 0) std::cout << "positif";
          `,
          choices: ['x n’est pas initialisé : lire sa valeur est un comportement indéfini', 'Il manque un else', '`>` ne s’applique pas aux int', 'Rien du tout'], answer: 0,
          explain: 'Une variable locale non initialisée contient « ce qui traînait » en mémoire, et la lire est un UB. `-Wall` le signale souvent (-Wuninitialized). Initialise toujours : `int x = 0;`.',
          verify: { compileOnly: true },
        },
        {
          id: 'cpp-8-b-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int t[4] = {1, 2, 3, 4};
            int* fin = t + 4;
            int s = 0;
            for (int* p = t; p != fin; ++p) s += *p;
            std::cout << s;
          `,
          choices: ['10', 'Comportement indéfini : t + 4 sort du tableau', '6', 'Ne compile pas'], answer: 0,
          explain: 'Former un pointeur **juste après** le dernier élément est permis (c’est ce que fait `end()`). Seul le **déréférencer** serait un UB. La somme vaut bien 10.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-8-b-d', type: 'choice',
          prompt: 'Pourquoi ce code est-il un nid à comportements indéfinis ?',
          code: c`
            std::vector<int> v = {1, 2, 3, 4};
            for (auto it = v.begin(); it != v.end(); ++it) {
                if (*it % 2 == 0) v.erase(it);
            }
          `,
          choices: ['`erase` invalide `it` : l’incrémenter ensuite est un UB', '`%` ne marche pas sur un itérateur', '`v.begin()` est constant', 'Il n’y a aucun problème'], answer: 0,
          explain: 'Après `erase(it)`, l’itérateur ne désigne plus rien de valide : `++it` est un UB. Il faut écrire `it = v.erase(it);` sans incrémenter dans ce cas… ou simplement `std::erase_if(v, ...)`.',
          verify: { compileOnly: true },
        },
        {
          id: 'cpp-8-b-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v;
            if (v.size() - 1 > 10) std::cout << "enorme";
            else std::cout << "petit";
          `,
          choices: ['enorme', 'petit', 'Comportement indéfini', 'Ne compile pas'], answer: 0,
          explain: '`size()` renvoie un `size_t`, **non signé** : 0 − 1 donne le plus grand nombre représentable (bien défini, mais piégeux !). Le test est donc vrai.',
          verify: { expect: 'enorme' },
        },
        {
          id: 'cpp-8-b-f', type: 'fill',
          prompt: 'Complète pour que le boss soit libéré automatiquement (affiche 999).',
          code: c`
            struct Boss { int pv = 999; };

            int main() {
                ___ b = std::make_unique<Boss>();
                std::cout << b->pv;
            }
          `,
          choices: ['auto', 'Boss*', 'Boss', 'Boss&'], answer: 0,
          explain: '`auto` déduit `std::unique_ptr<Boss>` : la mémoire sera libérée en fin de portée, sans `delete`. Un `unique_ptr` ne se convertit pas implicitement en pointeur brut.',
          verify: { expect: '999' },
        },
        {
          id: 'cpp-8-b-g', type: 'choice',
          prompt: 'Que se passe-t-il ici ?',
          code: c`
            std::string_view nom() {
                std::string s = "Demon";
                return s;
            }

            int main() {
                std::cout << nom();
            }
          `,
          choices: ['Comportement indéfini : la string_view pointe vers une chaîne détruite', 'Le programme affiche toujours « Demon »', 'Erreur de compilation', 'Une exception est lancée'], answer: 0,
          explain: 'Un `std::string_view` ne **possède** pas ses caractères : il regarde ceux de `s`, détruite à la fin de `nom()`. La vue pend dans le vide. Il faut renvoyer un `std::string`.',
          verify: { sanitize: true },
        },
        {
          id: 'cpp-8-b-h', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            struct R {
                std::string n;
                R(std::string s) : n(std::move(s)) { std::cout << "+" << n; }
                ~R() { std::cout << "-" << n; }
            };

            int main() {
                try {
                    R a("a");
                    auto b = std::make_unique<R>("b");
                    throw 1;
                } catch (int) {
                    std::cout << "!";
                }
            }
          `,
          choices: ['+a+b-b-a!', '+a+b!-b-a', '+a+b-a-b!', '+a+b!'], answer: 0,
          explain: 'RAII + exceptions : en déroulant la pile, b (le unique_ptr) puis a sont détruits dans l’ordre inverse, **avant** le catch. Aucune fuite, même avec une exception !',
          verify: { expect: '+a+b-b-a!' },
        },
        {
          id: 'cpp-8-b-i', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int a = 2'000'000'000;
            long long b = static_cast<long long>(a) * 2;
            std::cout << b;
          `,
          answer: ['4000000000'],
          explain: 'On convertit **avant** de multiplier : le calcul se fait en `long long`, sans dépassement. `a * 2` en int aurait été un UB ! (Les apostrophes sont des séparateurs de chiffres.)',
          verify: { expect: '4000000000' },
        },
        {
          id: 'cpp-8-b-j', type: 'choice',
          prompt: 'Quel réflexe adopter pour traquer le comportement indéfini pendant les tests ?',
          choices: ['Compiler avec `-Wall -Wextra -fsanitize=address,undefined`', 'Compiler en `-O3` pour aller plus vite', 'Ajouter des `std::cout` partout et espérer', 'Désactiver les avertissements avec `-w`'], answer: 0,
          explain: 'Les avertissements repèrent beaucoup d’erreurs à la compilation, et les sanitizers attrapent les UB à l’exécution en indiquant la ligne fautive. Ton meilleur bouclier contre le démon !',
        },
      ],
    },
  ],
};
