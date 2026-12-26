// Zone 6 — Port des Conteneurs : vector, string, map, set, itérateurs, algorithmes, lambdas.
import type { Zone } from '../types';
import { c } from '../dsl';

export const Z6: Zone = {
  id: 6,
  name: 'Port des Conteneurs',
  short: 'STL',
  biome: 'harbor',
  intro: 'Le **Port des Conteneurs**. Tout est rangé dans des caisses, et la grue tient `v[i]`. Avant de poser la main sur une caisse, vérifie qu’elle n’a pas bougé, coin.',
  levels: [
    {
      id: '6-1',
      name: 'vector & string',
      goal: 4,
      monsters: ['outofrange', 'invaliter', 'outofrange'],
      lesson: [
        {
          text: '`std::vector<T>` est un tableau **dynamique** : il grandit avec `push_back`, connaît sa taille avec `size()` et libère sa mémoire tout seul.',
          code: c`
            std::vector<int> v = {3, 1, 4};
            v.push_back(1);
            std::cout << v.size();   // 4
            std::cout << v[0];       // 3
          `,
        },
        {
          text: '`v[i]` ne vérifie pas les bornes (UB si i est hors limites). `v.at(i)` vérifie et lance `std::out_of_range`.',
          code: c`
            v.at(10);   // exception std::out_of_range
            v[10];      // comportement indéfini !
          `,
        },
        {
          text: '`std::string` est un conteneur de `char` avec des outils pratiques : `+`, `size()`, `substr(pos, n)`, `find(...)`.',
          code: c`
            std::string s = "Debug";
            s += " Quest";
            std::cout << s.size();          // 11
            std::cout << s.substr(0, 3);    // Deb
            std::cout << s.find("Quest");   // 6
          `,
        },
        { text: 'La boucle **range-for** parcourt un conteneur facilement : `for (int x : v)` travaille sur des copies, `for (int& x : v)` permet de modifier.' },
      ],
      questions: [
        {
          id: 'cpp-6-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {5, 6, 7};
            v.push_back(8);
            v[0] = v.back() + v.size();
            std::cout << v[0] << ' ' << v.size();
          `,
          choices: ['12 4', '11 4', '12 3', '8 4'], answer: 0,
          explain: 'Après le `push_back`, v = {5, 6, 7, 8} : `back()` vaut 8 et `size()` vaut 4. Donc v[0] = 12, et la taille reste 4.',
          verify: { expect: '12 4' },
        },
        {
          id: 'cpp-6-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::string s = "chasse";
            s += "-bug";
            std::cout << s.size() << ' ' << s.substr(7) << ' ' << s.find('s');
          `,
          choices: ['10 bug 3', '10 -bug 3', '9 bug 3', '10 bug 4'], answer: 0,
          explain: '« chasse-bug » fait 10 caractères. `substr(7)` part de l’indice 7 jusqu’au bout : « bug ». Le premier « s » est à l’indice 3 (c-h-a-s).',
          verify: { expect: '10 bug 3' },
        },
        {
          id: 'cpp-6-1-c', type: 'bug',
          prompt: 'Ce code lit au-delà du vector. Quelle ligne est fautive ?',
          code: c`
            std::vector<int> scores = {10, 20, 30};
            int total = 0;
            for (size_t i = 0; i <= scores.size(); i++) {
                total += scores[i];
            }
            std::cout << total;
          `,
          answer: 3,
          explain: 'Les indices valides vont de 0 à `size() - 1`. Avec `<=`, on lit `scores[3]` : comportement indéfini (`operator[]` ne vérifie rien). Il faut `i < scores.size()`.',
          verify: { sanitize: true, fix: 'for (size_t i = 0; i < scores.size(); i++) {', expect: '60' },
        },
        {
          id: 'cpp-6-1-d', type: 'fill',
          prompt: 'Complète pour que l’erreur soit rattrapée (affiche « hors limites »).',
          code: c`
            std::vector<int> v = {1, 2, 3};
            try {
                std::cout << v.___(5);
            } catch (const std::out_of_range&) {
                std::cout << "hors limites";
            }
          `,
          choices: ['at', 'operator[]', 'get', 'find'], answer: 0,
          explain: '`at()` vérifie l’indice et lance `std::out_of_range` s’il est invalide. `operator[]` (c’est-à-dire `v[5]`) ne vérifie rien : comportement indéfini, pas d’exception.',
          verify: { expect: 'hors limites' },
        },
        {
          id: 'cpp-6-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {1, 2, 3};
            for (int x : v) x *= 2;
            for (int& x : v) x += 1;
            std::cout << v[0] << v[1] << v[2];
          `,
          choices: ['234', '357', '246', '123'], answer: 0,
          explain: 'La première boucle double des **copies** : v ne change pas. La seconde, par référence, ajoute vraiment 1 à chaque élément : 2 3 4.',
          verify: { expect: '234' },
        },
        {
          id: 'cpp-6-1-f', type: 'choice',
          prompt: 'Que fait `v.clear()` sur un `std::vector` ?',
          choices: ['Supprime tous les éléments : `size()` devient 0', 'Met tous les éléments à 0', 'Détruit le vector, qui devient inutilisable', 'Supprime le dernier élément'], answer: 0,
          explain: '`clear()` vide le vector (taille 0), qui reste parfaitement utilisable : on peut y refaire des `push_back`. Pour retirer le dernier élément, c’est `pop_back()`.',
          verify: { program: 'std::vector<int> v = {1, 2, 3};\nv.clear();\nstd::cout << v.size() << v.empty();\nv.push_back(7);\nstd::cout << v[0];', expect: '017' },
        },
        {
          id: 'cpp-6-1-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::string a = "bug";
            std::string b = a + "s";
            std::cout << b << (a < b) << b.size();
          `,
          answer: ['bugs14'],
          explain: '`b` vaut « bugs ». « bug » < « bugs » est vrai (préfixe plus court) : 1. Puis la taille de b : 4. Résultat : **bugs14**.',
          verify: { expect: 'bugs14' },
        },
      ],
    },
    {
      id: '6-2',
      name: 'map & set',
      goal: 4,
      monsters: ['phantomkey', 'outofrange', 'phantomkey'],
      lesson: [
        {
          text: '`std::map<Clé, Valeur>` associe des clés à des valeurs, **triées par clé**. On accède avec `m[clé]`.',
          code: c`
            std::map<std::string, int> pv;
            pv["slime"] = 10;
            pv["boss"] = 99;
            for (auto& [nom, val] : pv)
                std::cout << nom << '=' << val << ' ';   // boss=99 slime=10
          `,
        },
        {
          text: 'Piège : `m[clé]` **crée** l’entrée (avec une valeur par défaut) si elle n’existe pas ! Pour tester sans créer : `count`, `find` ou `contains` (C++20).',
          code: c`
            if (pv.count("dragon")) { /* ... */ }   // ne crée rien
            std::cout << pv["dragon"];              // crée dragon = 0 !
          `,
        },
        {
          text: '`std::set<T>` stocke des valeurs **uniques et triées**. Insérer un doublon ne fait rien.',
          code: c`
            std::set<int> s = {3, 1, 3, 2};
            for (int x : s) std::cout << x;   // 123
          `,
        },
        { text: '`std::unordered_map` et `std::unordered_set` font pareil avec une table de hachage : plus rapides en moyenne, mais **sans ordre** garanti.' },
      ],
      questions: [
        {
          id: 'cpp-6-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::map<std::string, int> m;
            m["zeta"] = 1;
            m["alpha"] = 2;
            m["mu"] = 3;
            for (auto& [k, v] : m) std::cout << k[0] << v;
          `,
          choices: ['a2m3z1', 'z1a2m3', 'a2z1m3', 'm3a2z1'], answer: 0,
          explain: 'Une `std::map` parcourt ses clés dans l’**ordre trié** (alphabétique pour des chaînes), pas dans l’ordre d’insertion : alpha, mu, zeta.',
          verify: { expect: 'a2m3z1' },
        },
        {
          id: 'cpp-6-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::map<std::string, int> stock = {{"cafe", 3}};
            if (stock["the"] == 0) std::cout << "vide ";
            std::cout << stock.size();
          `,
          choices: ['vide 2', 'vide 1', '1', '2'], answer: 0,
          explain: '`stock["the"]` **crée** l’entrée « the » avec la valeur 0 ! La condition est vraie, et la map contient désormais 2 éléments.',
          verify: { expect: 'vide 2' },
        },
        {
          id: 'cpp-6-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::set<int> s = {5, 1, 5, 3, 1};
            s.insert(4);
            s.insert(3);
            for (int x : s) std::cout << x;
            std::cout << ' ' << s.size();
          `,
          choices: ['1345 4', '513413 6', '1345 6', '51343 5'], answer: 0,
          explain: 'Un set garde des valeurs **uniques** et **triées** : les doublons (5, 1, puis 3) sont ignorés. Il reste {1, 3, 4, 5} : 4 éléments.',
          verify: { expect: '1345 4' },
        },
        {
          id: 'cpp-6-2-d', type: 'bug',
          prompt: 'Refus de compiler ! Quelle ligne corriger ?',
          code: c`
            int prix(const std::map<std::string, int>& tarifs) {
                return tarifs["cafe"];
            }

            int main() {
                std::map<std::string, int> t = {{"cafe", 2}};
                std::cout << prix(t);
            }
          `,
          answer: 2,
          explain: '`operator[]` peut **insérer** une clé : il est donc interdit sur une map `const`. Pour lire sans modifier, on utilise `at()` (exception si la clé manque) ou `find()`.',
          verify: { compileError: true, fix: '    return tarifs.at("cafe");', expect: '2' },
        },
        {
          id: 'cpp-6-2-e', type: 'fill',
          prompt: 'Complète pour tester la présence de la clé **sans** la créer (affiche « absente 1 »).',
          code: c`
            std::map<std::string, int> inventaire = {{"potion", 2}};
            if (inventaire.___("epee")) std::cout << "trouvee";
            else std::cout << "absente";
            std::cout << ' ' << inventaire.size();
          `,
          choices: ['count', 'operator[]', 'at', 'insert'], answer: 0,
          explain: '`count` renvoie 0 ou 1 sans rien modifier. `operator[]` aurait créé « epee » (taille 2), et `at` aurait lancé une exception.',
          verify: { expect: 'absente 1' },
        },
        {
          id: 'cpp-6-2-f', type: 'choice',
          prompt: 'Quelle différence entre `std::map` et `std::unordered_map` ?',
          choices: ['map garde les clés triées ; unordered_map non, mais est souvent plus rapide', 'unordered_map n’accepte pas les chaînes comme clés', 'map n’accepte qu’un élément par clé, pas unordered_map', 'Aucune, ce sont des synonymes'], answer: 0,
          explain: '`std::map` est un arbre équilibré : parcours trié, accès en O(log n). `std::unordered_map` est une table de hachage : accès en O(1) en moyenne, ordre de parcours imprévisible. Les deux ont des clés uniques.',
          verify: { program: "std::map<int, char> m = {{3, 'c'}, {1, 'a'}, {2, 'b'}};\nfor (auto& [k, v] : m) std::cout << v;", expect: 'abc' },
        },
        {
          id: 'cpp-6-2-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::map<char, int> freq;
            for (char c : std::string("abracadabra")) freq[c]++;
            std::cout << freq['a'] << freq['b'] << freq.size();
          `,
          answer: ['525'],
          explain: 'Ici, `freq[c]++` crée volontairement chaque lettre à 0 puis l’incrémente. « abracadabra » : 5 a, 2 b, et 5 lettres différentes (a, b, r, c, d).',
          verify: { expect: '525' },
        },
      ],
    },
    {
      id: '6-3',
      name: 'Itérateurs & algorithmes',
      goal: 4,
      monsters: ['invaliter', 'danglambda', 'invaliter'],
      lesson: [
        {
          text: 'Un **itérateur** désigne une position dans un conteneur. `begin()` pointe le premier élément, `end()` la case **après** le dernier.',
          code: c`
            std::vector<int> v = {4, 2, 7};
            for (auto it = v.begin(); it != v.end(); ++it)
                std::cout << *it;
          `,
        },
        {
          text: '`<algorithm>` regorge d’outils : `std::sort`, `std::find`, `std::count`, `std::reverse`, `std::max_element`… et `<numeric>` offre `std::accumulate`.',
          code: c`
            std::sort(v.begin(), v.end());                    // 2 4 7
            auto it = std::find(v.begin(), v.end(), 4);       // itérateur vers 4
            int s = std::accumulate(v.begin(), v.end(), 0);   // 13
          `,
        },
        {
          text: 'Modifier un vector (ajout, suppression) peut **invalider** ses itérateurs et références : `push_back` peut déplacer tout le tableau en mémoire !',
          code: c`
            int& premier = v[0];
            v.push_back(9);      // réallocation possible
            // premier pend peut-être dans le vide !
          `,
        },
        {
          text: 'Pour supprimer des éléments selon une condition : l’idiome **erase-remove**, ou `std::erase_if` en C++20.',
          code: c`
            std::erase_if(v, [](int x) { return x % 2 == 0; });
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-6-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {3, 1, 4, 1, 5};
            std::sort(v.begin(), v.end());
            std::reverse(v.begin(), v.end());
            for (int x : v) std::cout << x;
          `,
          choices: ['54311', '11345', '51413', '5431'], answer: 0,
          explain: '`sort` range dans l’ordre croissant (1 1 3 4 5), puis `reverse` inverse : 5 4 3 1 1. Les doublons sont conservés.',
          verify: { expect: '54311' },
        },
        {
          id: 'cpp-6-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {10, 20, 30, 40};
            auto it = std::find(v.begin(), v.end(), 30);
            std::cout << (it - v.begin()) << ' ' << *(it + 1);
            auto it2 = std::find(v.begin(), v.end(), 99);
            std::cout << ' ' << (it2 == v.end());
          `,
          choices: ['2 40 1', '3 40 0', '2 30 1', '2 40 0'], answer: 0,
          explain: '30 est à l’indice 2 ; l’élément suivant est 40. Quand `find` ne trouve rien, il renvoie `end()` : la comparaison vaut 1.',
          verify: { expect: '2 40 1' },
        },
        {
          id: 'cpp-6-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {2, 3, 2, 5, 2};
            int s = std::accumulate(v.begin(), v.end(), 10);
            int n = std::count(v.begin(), v.end(), 2);
            std::cout << s << ' ' << n;
          `,
          choices: ['24 3', '14 3', '24 2', '14 2'], answer: 0,
          explain: '`accumulate` part de la valeur initiale 10 et ajoute 2 + 3 + 2 + 5 + 2 = 14 : total 24. `count` compte les 2 : trois.',
          verify: { expect: '24 3' },
        },
        {
          id: 'cpp-6-3-d', type: 'choice',
          prompt: 'Pourquoi ce code est-il dangereux ?',
          code: c`
            std::vector<int> v = {1, 2, 3};
            for (auto it = v.begin(); it != v.end(); ++it) {
                if (*it == 2) v.push_back(4);
            }
            std::cout << v.size();
          `,
          choices: ['`push_back` peut réallouer le vector : `it` devient invalide', 'On ne peut pas comparer `*it` à un entier', '`v.end()` n’existe pas', 'Il n’y a aucun problème'], answer: 0,
          explain: 'Si le vector est plein, `push_back` alloue un nouveau tableau et libère l’ancien : `it` pointe alors dans une mémoire libérée (use-after-free). Ne modifie pas la taille d’un vector pendant que tu le parcours avec des itérateurs.',
          verify: { sanitize: true },
        },
        {
          id: 'cpp-6-3-e', type: 'fill',
          prompt: 'Complète pour trouver le plus grand élément (affiche « 45 en position 1 »).',
          code: c`
            std::vector<int> pv = {12, 45, 7, 30};
            auto it = std::___(pv.begin(), pv.end());
            std::cout << *it << " en position " << (it - pv.begin());
          `,
          choices: ['max_element', 'min_element', 'find', 'sort'], answer: 0,
          explain: '`std::max_element` renvoie un **itérateur** vers le plus grand élément. En le soustrayant à `begin()`, on obtient sa position.',
          verify: { expect: '45 en position 1' },
        },
        {
          id: 'cpp-6-3-f', type: 'choice',
          prompt: 'Que désigne `v.end()` ?',
          choices: ['La position juste après le dernier élément', 'Le dernier élément', 'Le premier élément', 'La fin de la mémoire du programme'], answer: 0,
          explain: '`end()` est une sentinelle : on peut la comparer, mais pas la déréférencer. Le dernier élément est `*(v.end() - 1)`, ou `v.back()`.',
          verify: { program: 'std::vector<int> v = {1, 2, 3};\nstd::cout << *(v.end() - 1) << (v.end() - v.begin());', expect: '33' },
        },
        {
          id: 'cpp-6-3-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::vector<int> v = {1, 2, 3, 4, 5, 6};
            std::erase_if(v, [](int x) { return x % 3 == 0; });
            for (int x : v) std::cout << x;
          `,
          answer: ['1245'],
          explain: '`std::erase_if` (C++20) supprime les éléments pour lesquels la condition est vraie : 3 et 6. Il reste 1 2 4 5.',
          verify: { expect: '1245' },
        },
      ],
    },
    {
      id: '6-4',
      name: 'Lambdas',
      goal: 4,
      monsters: ['danglambda', 'phantomkey', 'danglambda'],
      lesson: [
        {
          text: 'Une **lambda** est une fonction anonyme écrite sur place : `[capture](paramètres) { corps }`.',
          code: c`
            auto carre = [](int x) { return x * x; };
            std::cout << carre(4);   // 16
          `,
        },
        {
          text: 'La **capture** indique quelles variables extérieures la lambda peut utiliser : `[x]` par copie (valeur figée à la création), `[&x]` par référence, `[=]` tout par copie, `[&]` tout par référence.',
          code: c`
            int bonus = 10;
            auto a = [bonus](int x) { return x + bonus; };
            auto b = [&bonus](int x) { return x + bonus; };
            bonus = 100;
            // a(1) == 11, b(1) == 101
          `,
        },
        {
          text: 'Les lambdas sont parfaites pour les algorithmes : critère de tri, condition de recherche…',
          code: c`
            std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });   // décroissant
            int n = std::count_if(v.begin(), v.end(), [](int x) { return x > 3; });
          `,
        },
        { text: 'Danger : capturer une variable locale par référence, puis utiliser la lambda après la fin de sa portée → **référence pendante** ! Et une capture par copie est en lecture seule, sauf avec `mutable`.' },
      ],
      questions: [
        {
          id: 'cpp-6-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int n = 1;
            auto parCopie = [n]() { return n; };
            auto parRef = [&n]() { return n; };
            n = 5;
            std::cout << parCopie() << parRef();
          `,
          choices: ['15', '55', '11', '51'], answer: 0,
          explain: '`[n]` copie n **au moment de la création** de la lambda (1). `[&n]` lit la variable au moment de l’appel (5).',
          verify: { expect: '15' },
        },
        {
          id: 'cpp-6-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<std::string> v = {"ccc", "a", "bb"};
            std::sort(v.begin(), v.end(), [](const std::string& x, const std::string& y) {
                return x.size() > y.size();
            });
            for (auto& s : v) std::cout << s << ' ';
          `,
          choices: ['ccc bb a', 'a bb ccc', 'bb ccc a', 'ccc a bb'], answer: 0,
          explain: 'Le comparateur dit « x passe avant y si x est plus **long** » : on trie par longueur décroissante.',
          verify: { expect: 'ccc bb a' },
        },
        {
          id: 'cpp-6-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {3, 8, 1, 9, 4};
            int seuil = 3;
            int n = std::count_if(v.begin(), v.end(), [seuil](int x) { return x > seuil; });
            std::cout << n;
          `,
          choices: ['3', '4', '2', '5'], answer: 0,
          explain: 'On compte les éléments strictement supérieurs à 3 : 8, 9 et 4. Le 3 lui-même ne compte pas : **3**.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-6-4-d', type: 'bug',
          prompt: 'Le compilateur refuse `compteur++`. Quelle ligne corriger ?',
          code: c`
            int compteur = 0;
            auto inc = [compteur]() {
                compteur++;
                return compteur;
            };
            inc();
            std::cout << inc();
          `,
          answer: 2,
          explain: 'Une variable capturée par copie est **en lecture seule** dans la lambda. Pour modifier sa copie interne, il faut `mutable`. (Capturer par référence `[&compteur]` modifierait l’original.)',
          verify: { compileError: true, fix: 'auto inc = [compteur]() mutable {', expect: '2' },
        },
        {
          id: 'cpp-6-4-e', type: 'fill',
          prompt: 'Complète la capture pour accumuler dans `total` (affiche 10).',
          code: c`
            int total = 0;
            std::vector<int> v = {1, 2, 3, 4};
            std::for_each(v.begin(), v.end(), [___](int x) { total += x; });
            std::cout << total;
          `,
          choices: ['&total', 'total', '=', 'this'], answer: 0,
          explain: 'Pour modifier la variable extérieure, il faut la capturer **par référence** : `[&total]`. Par copie, elle serait en lecture seule.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-6-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            auto fabrique = [](int k) {
                return [k](int x) { return x * k; };
            };
            auto triple = fabrique(3);
            auto dbl = fabrique(2);
            std::cout << triple(5) + dbl(4);
          `,
          choices: ['23', '15', '8', '35'], answer: 0,
          explain: 'Une lambda peut **renvoyer** une lambda qui capture k par copie : triple multiplie par 3 (15), dbl par 2 (8). 15 + 8 = **23**.',
          verify: { expect: '23' },
        },
        {
          id: 'cpp-6-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::vector<int> v = {1, 2, 3};
            std::transform(v.begin(), v.end(), v.begin(), [](int x) { return x * x + 1; });
            for (int x : v) std::cout << x << '-';
          `,
          answer: ['2-5-10-'],
          explain: '`std::transform` applique la lambda à chaque élément et écrit le résultat en place : 1→2, 2→5, 3→10. Chacun est suivi d’un tiret.',
          verify: { expect: '2-5-10-' },
        },
      ],
    },
    {
      id: '6-B',
      name: 'Kraken des Itérateurs',
      goal: 6,
      monsters: ['kraken'],
      boss: {
        taunt: [
          'Tu avais noté où était ta caisse ? Bien. Regarde.',
          'Je suis le **KRAKEN DES ITÉRATEURS**. Un `push_back`, et je déménage tout le quai. Garde tes flèches, elles ne montrent plus rien.',
        ],
        defeat: [
          '`erase_if`… tu ne les as pas… touchés un par un…',
          'Et tu as cherché la clé… avant de l’ouvrir… Je lâche tout…',
        ],
      },
      lesson: [
        { text: 'Le Kraken des Itérateurs a un tentacule pour chaque conteneur du port. Son arme : invalider tes itérateurs au pire moment.' },
        {
          text: 'Survie : ne change pas la taille d’un vector pendant que tu le parcours ; utilise `erase_if` ; vérifie tes clés avec `find` ou `count` avant d’utiliser `[]`.',
          code: c`
            auto it = m.find("cle");
            if (it != m.end()) std::cout << it->second;
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-6-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::map<int, std::string> m = {{3, "c"}, {1, "a"}, {2, "b"}};
            auto it = m.find(2);
            std::cout << it->second;
            ++it;
            std::cout << it->first << m.begin()->second;
          `,
          choices: ['b3a', 'b1a', 'b3c', 'c3a'], answer: 0,
          explain: '`find(2)` pointe sur {2, "b"}. La map est triée : l’élément suivant est {3, "c"}, de clé 3. Et `begin()` est la plus petite clé : {1, "a"}.',
          verify: { expect: 'b3a' },
        },
        {
          id: 'cpp-6-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {10, 20, 30, 40};
            v.erase(v.begin() + 1);
            v.insert(v.begin(), 5);
            for (int x : v) std::cout << x << ' ';
          `,
          choices: ['5 10 30 40', '5 20 30 40', '10 5 30 40', '5 10 20 40'], answer: 0,
          explain: '`erase(begin() + 1)` supprime 20, puis `insert(begin(), 5)` ajoute 5 en tête : 5 10 30 40.',
          verify: { expect: '5 10 30 40' },
        },
        {
          id: 'cpp-6-b-c', type: 'bug',
          prompt: 'AddressSanitizer détecte un heap-use-after-free. Quelle ligne est fautive ?',
          code: c`
            std::vector<int> v = {1, 2, 3};
            int& premier = v[0];
            v.push_back(4);
            premier = 100;
            std::cout << v[0];
          `,
          answer: 4,
          explain: '`push_back` a dû **réallouer** le tableau : `premier` désigne l’ancienne mémoire, libérée. L’utiliser ensuite est un use-after-free ! Il faut repasser par `v[0]`.',
          verify: { sanitize: true, fix: 'v[0] = 100;', expect: '100' },
        },
        {
          id: 'cpp-6-b-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::vector<int> v = {1, 2, 3, 4, 5};
            int limite = 2;
            auto grand = [&limite](int x) { return x > limite; };
            limite = 3;
            std::cout << std::count_if(v.begin(), v.end(), grand);
          `,
          choices: ['2', '3', '5', '0'], answer: 0,
          explain: 'La capture par **référence** lit `limite` au moment de l’appel : 3. Seuls 4 et 5 dépassent : **2**.',
          verify: { expect: '2' },
        },
        {
          id: 'cpp-6-b-e', type: 'choice',
          prompt: 'Quel conteneur choisir pour vérifier très vite si un mot a déjà été vu, sans besoin d’ordre ?',
          choices: ['`std::unordered_set<std::string>`', '`std::vector<std::string>`', '`std::map<std::string, std::string>`', '`std::string`'], answer: 0,
          explain: 'Un `unordered_set` répond à « est-ce présent ? » en temps constant en moyenne. Un vector imposerait une recherche linéaire.',
          verify: { program: 'std::unordered_set<std::string> vus;\nvus.insert("bug");\nstd::cout << vus.count("bug") << vus.count("ok");', expect: '10' },
        },
        {
          id: 'cpp-6-b-f', type: 'fill',
          prompt: 'Complète l’idiome erase-remove pour supprimer les 0 (affiche 3).',
          code: c`
            std::vector<int> v = {1, 0, 2, 0, 3};
            v.erase(std::remove(v.begin(), v.end(), 0), ___);
            std::cout << v.size();
          `,
          choices: ['v.end()', 'v.begin()', '0', 'v.size()'], answer: 0,
          explain: '`std::remove` ne supprime rien : il **tasse** les éléments à garder au début et renvoie la nouvelle fin logique. `erase(nouvelleFin, v.end())` coupe ensuite le surplus. (En C++20 : `std::erase(v, 0)`.)',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-6-b-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: c`
            std::set<std::string> s = {"pomme", "kiwi", "banane", "kiwi"};
            for (const auto& f : s) std::cout << f[0];
            std::cout << s.size();
          `,
          answer: ['bkp3'],
          explain: 'Le set trie et dédoublonne : banane, kiwi, pomme. On affiche leurs initiales, puis la taille : **bkp3**.',
          verify: { expect: 'bkp3' },
        },
        {
          id: 'cpp-6-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            std::map<std::string, std::vector<int>> notes;
            notes["ana"].push_back(12);
            notes["ana"].push_back(15);
            notes["bob"].push_back(9);
            std::cout << notes.size() << notes["ana"].size() << notes["ana"][1];
          `,
          choices: ['2215', '3215', '2115', '2212'], answer: 0,
          explain: '`notes["ana"]` crée un vector vide la première fois, puis on y ajoute. Deux clés (ana, bob), ana a 2 notes, et sa 2e note vaut 15.',
          verify: { expect: '2215' },
        },
      ],
    },
  ],
};
