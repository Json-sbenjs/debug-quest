// Zone 2 — Forêt des Fonctions : fonctions, passage de paramètres, surcharge, portée, récursion.
import type { Zone } from '../types';
import { c, lines } from '../dsl';

export const Z2: Zone = {
  id: 2,
  name: 'Forêt des Fonctions',
  short: 'Fonctions',
  biome: 'forest',
  intro: '**Forêt des Fonctions**. Chaque tronc a sa porte, entre deux accolades : on y entre avec des paramètres, on en ressort avec un résultat. Certaines portes donnent sur la même porte. Compte tes pas, coin.',
  levels: [
    {
      id: '2-1',
      name: 'Fonctions',
      goal: 4,
      monsters: ['shadow', 'copycat', 'ambiguous'],
      lesson: [
        {
          text: 'Une fonction a un **type de retour**, un nom et des paramètres. `return` renvoie la valeur et quitte la fonction **immédiatement**.',
          code: c`
            int carre(int x) {
                return x * x;
            }

            int main() {
                std::cout << carre(5);   // 25
            }
          `,
        },
        {
          text: 'Une fonction `void` ne renvoie rien. On peut **déclarer** une fonction (son prototype) avant de la **définir** plus bas : le compilateur lit le fichier de haut en bas.',
          code: c`
            void saluer(std::string nom);   // déclaration

            int main() {
                saluer("Coin");
            }

            void saluer(std::string nom) {  // définition
                std::cout << "Salut " << nom << '\n';
            }
          `,
        },
        { text: 'Les arguments sont évalués **avant** l’appel, puis la fonction s’exécute entièrement avant de rendre la main à l’appelant. Une fonction non-`void` doit **toujours** finir par un `return`.' },
      ],
      questions: [
        {
          id: 'cpp-2-1-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int doubler(int x) {
                return x * 2;
            }

            int main() {
                int a = doubler(3);
                std::cout << doubler(a) + 1;
            }
          `,
          choices: ['13', '7', '12', '14'], answer: 0,
          explain: '`doubler(3)` vaut 6, puis `doubler(6)` vaut 12, et on ajoute 1 : **13**.',
          verify: { expect: '13' },
        },
        {
          id: 'cpp-2-1-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int test(int n) {
                if (n > 0) return 1;
                std::cout << "X";
                return 0;
            }

            int main() {
                int a = test(5);
                int b = test(-2);
                std::cout << a << b;
            }
          `,
          choices: ['X10', '10', '1X0', 'X01'], answer: 0,
          explain: '`return` quitte la fonction tout de suite : `test(5)` renvoie 1 sans rien afficher. `test(-2)` affiche X puis renvoie 0. Enfin on affiche a puis b : **X10**.',
          verify: { expect: 'X10' },
        },
        {
          id: 'cpp-2-1-c', type: 'bug',
          prompt: 'Cette fonction a un comportement indéfini. Quelle ligne est fautive ?',
          code: c`
            int somme(int a, int b) {
                int s = a + b;
            }

            int main() {
                std::cout << somme(2, 3);
            }
          `,
          answer: 2,
          explain: 'La fonction promet un `int`, mais n’a **aucun** `return` ! Sortir d’une fonction non-void sans valeur est un comportement indéfini. `-Wall` le signale (-Wreturn-type).',
          verify: { sanitize: true, fix: '    return a + b;', expect: '5' },
        },
        {
          id: 'cpp-2-1-d', type: 'fill',
          prompt: 'Complète le type de retour pour afficher 3.5.',
          code: c`
            ___ moyenne(int a, int b) {
                return (a + b) / 2.0;
            }

            int main() {
                std::cout << moyenne(3, 4);
            }
          `,
          choices: ['double', 'int', 'void', 'bool'], answer: 0,
          explain: '`(a + b) / 2.0` est un `double` (3.5). Avec `int`, la valeur serait tronquée en 3 ; avec `void`, impossible de renvoyer une valeur ; avec `bool`, on afficherait 1.',
          verify: { expect: '3.5' },
        },
        {
          id: 'cpp-2-1-e', type: 'choice',
          prompt: 'Que se passe-t-il si `main` appelle `triple(4)` alors que `triple` n’est définie (et déclarée) que **plus bas** dans le fichier ?',
          choices: ['Erreur de compilation : identifiant inconnu', 'Le compilateur la trouve plus bas, tout va bien', 'Erreur à l’exécution', 'La fonction renvoie 0'], answer: 0,
          explain: 'Le compilateur lit le fichier de **haut en bas** : il doit connaître la fonction, au moins son prototype `int triple(int);`, avant son premier appel.',
          verify: { program: 'int main() { std::cout << triple(4); }\nint triple(int x) { return 3 * x; }', compileError: true },
        },
        {
          id: 'cpp-2-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            void ligne(int n) {
                for (int i = 0; i < n; i++) std::cout << '*';
                std::cout << '|';
            }

            int main() {
                ligne(2);
                ligne(0);
                ligne(3);
            }
          `,
          answer: ['**||***|'],
          explain: 'Chaque appel affiche n étoiles puis une barre : `**|`, puis `|` (zéro étoile), puis `***|`. Collés : `**||***|`.',
          verify: { expect: '**||***|' },
        },
        {
          id: 'cpp-2-1-g', type: 'order',
          prompt: 'Remets ce programme dans l’ordre pour qu’il affiche 9.',
          lines: lines`
            int max2(int a, int b) {
                return a > b ? a : b;
            }
            int main() {
                std::cout << max2(4, 9);
            }
          `,
          explain: 'La fonction `max2` doit être définie **avant** `main`, qui l’appelle. Sinon : identifiant inconnu !',
          verify: { expect: '9' },
        },
      ],
    },
    {
      id: '2-2',
      name: 'Passage de paramètres',
      goal: 4,
      monsters: ['copycat', 'shadow', 'copycat'],
      lesson: [
        {
          text: 'Par défaut, les arguments sont passés **par valeur** : la fonction reçoit une **copie**. La modifier ne change pas l’original.',
          code: c`
            void plusUn(int x) { x++; }

            int n = 5;
            plusUn(n);   // n vaut toujours 5
          `,
        },
        {
          text: 'Avec `&`, on passe **par référence** : le paramètre devient un autre nom pour la variable d’origine.',
          code: c`
            void plusUn(int& x) { x++; }

            int n = 5;
            plusUn(n);   // n vaut 6
          `,
        },
        {
          text: 'Pour un gros objet qu’on ne modifie pas (`std::string`, `std::vector`…), on passe par **référence constante** `const T&` : pas de copie, et aucune modification possible.',
          code: c`
            int longueur(const std::string& s) {
                return s.size();
            }
          `,
        },
        { text: 'Une référence non-const ne peut pas se lier à une valeur **temporaire** : avec `void plusUn(int& x)`, l’appel `plusUn(5)` ne compile pas. Une `const int&`, elle, l’accepte.' },
      ],
      questions: [
        {
          id: 'cpp-2-2-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void f(int x) { x = 10; }
            void g(int& x) { x = 20; }

            int main() {
                int a = 1, b = 1;
                f(a);
                g(b);
                std::cout << a << ' ' << b;
            }
          `,
          choices: ['1 20', '10 20', '1 1', '10 1'], answer: 0,
          explain: '`f` reçoit une **copie** de a : l’original reste à 1. `g` reçoit une **référence** : elle modifie vraiment b, qui passe à 20.',
          verify: { expect: '1 20' },
        },
        {
          id: 'cpp-2-2-b', type: 'bug',
          prompt: 'L’échange ne fonctionne pas : le programme affiche 12 au lieu de 21. Quelle ligne corriger ?',
          code: c`
            void echanger(int a, int b) {
                int t = a;
                a = b;
                b = t;
            }

            int main() {
                int x = 1, y = 2;
                echanger(x, y);
                std::cout << x << y;
            }
          `,
          answer: 1,
          explain: 'Passés par valeur, `a` et `b` sont des **copies** : on échange les copies, pas x et y. Avec `int& a, int& b`, la fonction travaille sur les originaux.',
          verify: { fix: 'void echanger(int& a, int& b) {', expect: '21' },
        },
        {
          id: 'cpp-2-2-c', type: 'fill',
          prompt: 'Complète pour que la fonction vide vraiment la chaîne de l’appelant (affiche « [] »).',
          code: c`
            void vider(___ s) {
                s = "";
            }

            int main() {
                std::string nom = "Coin";
                vider(nom);
                std::cout << "[" << nom << "]";
            }
          `,
          choices: ['std::string&', 'std::string', 'const std::string&', 'std::string*'], answer: 0,
          explain: 'Pour modifier la variable de l’appelant, il faut une **référence non constante**. Par valeur, on viderait une copie (« [Coin] ») ; avec `const`, l’affectation est interdite.',
          verify: { expect: '[]' },
        },
        {
          id: 'cpp-2-2-d', type: 'choice',
          prompt: 'Quelle signature convient le mieux à une fonction qui **lit** un gros vecteur sans le modifier ?',
          choices: ['`void f(const std::vector<int>& v)`', '`void f(std::vector<int> v)`', '`void f(std::vector<int>& v)`', '`void f(std::vector<int>* v)`'], answer: 0,
          explain: '`const&` évite la copie (rapide) **et** garantit qu’on ne modifie rien. Par valeur, tout le vecteur serait copié ; par `&` simple, on autoriserait des modifications.',
        },
        {
          id: 'cpp-2-2-e', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int ajoute(int& total, int n) {
                total += n;
                return total;
            }

            int main() {
                int t = 0;
                ajoute(t, 5);
                int r = ajoute(t, 3);
                std::cout << t << ' ' << r;
            }
          `,
          choices: ['8 8', '0 3', '5 8', '8 3'], answer: 0,
          explain: '`total` est une référence vers t : le premier appel le met à 5, le second à 8, et renvoie 8. Donc t = 8 et r = 8.',
          verify: { expect: '8 8' },
        },
        {
          id: 'cpp-2-2-f', type: 'choice',
          prompt: 'Avec `void plusUn(int& x)`, quel appel ne compile **pas** ?',
          choices: ['`plusUn(5);`', '`int a = 1; plusUn(a);`', '`int t[2] = {0, 0}; plusUn(t[1]);`', '`int a = 1; int& r = a; plusUn(r);`'], answer: 0,
          explain: 'Une référence non constante ne peut pas se lier au **temporaire** `5` : il n’y a aucune variable à modifier ! Les trois autres passent une vraie variable.',
          verify: { program: 'void plusUn(int& x) { x++; }\nint main() { plusUn(5); }', compileError: true },
        },
        {
          id: 'cpp-2-2-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            void f(int a, int& b) {
                a *= 2;
                b *= 2;
            }

            int main() {
                int x = 3, y = 3;
                f(x, y);
                f(x, y);
                std::cout << x + y;
            }
          `,
          answer: ['15'],
          explain: 'x est passé par valeur : il reste à 3. y est passé par référence : 3 → 6 → 12. Total : 3 + 12 = **15**.',
          verify: { expect: '15' },
        },
      ],
    },
    {
      id: '2-3',
      name: 'Surcharge & défauts',
      goal: 4,
      monsters: ['ambiguous', 'norecurse', 'ambiguous'],
      lesson: [
        {
          text: '**Surcharger** une fonction, c’est définir plusieurs fonctions de même nom avec des paramètres différents. Le compilateur choisit selon les arguments.',
          code: c`
            void afficher(int n)         { std::cout << "entier\n"; }
            void afficher(double d)      { std::cout << "reel\n"; }
            void afficher(std::string s) { std::cout << "texte\n"; }
          `,
        },
        {
          text: 'Un paramètre peut avoir une **valeur par défaut**. Ces paramètres doivent se trouver **à la fin** de la liste.',
          code: c`
            int puissance(int base, int exp = 2);

            puissance(3);     // exp = 2
            puissance(3, 3);  // exp = 3
          `,
        },
        {
          text: 'Une variable locale `static` est créée **une seule fois** et garde sa valeur d’un appel à l’autre.',
          code: c`
            int compteur() {
                static int n = 0;
                return ++n;
            }
            // compteur() -> 1, puis 2, puis 3…
          `,
        },
        { text: 'Les littéraux ont un type : `\'A\'` est un `char`, `3.0` un `double`, `5L` un `long`. Le compilateur choisit la surcharge la plus proche… et refuse si c’est **ambigu**.' },
      ],
      questions: [
        {
          id: 'cpp-2-3-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void f(int)    { std::cout << "I"; }
            void f(double) { std::cout << "D"; }
            void f(char)   { std::cout << "C"; }

            int main() {
                f(1);
                f(1.5);
                f('x');
            }
          `,
          choices: ['IDC', 'IID', 'DDC', 'ICC'], answer: 0,
          explain: '`1` est un `int`, `1.5` un `double` et `\'x\'` un `char` : chaque appel trouve une surcharge **exacte**. Résultat : **IDC**.',
          verify: { expect: 'IDC' },
        },
        {
          id: 'cpp-2-3-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int calc(int a, int b = 10, int c = 100) {
                return a + b + c;
            }

            int main() {
                std::cout << calc(1) << ' ' << calc(1, 2) << ' ' << calc(1, 2, 3);
            }
          `,
          choices: ['111 103 6', '1 3 6', '111 112 6', '111 103 103'], answer: 0,
          explain: 'Les paramètres manquants prennent leur valeur par défaut : 1+10+100 = 111, 1+2+100 = 103, puis 1+2+3 = 6.',
          verify: { expect: '111 103 6' },
        },
        {
          id: 'cpp-2-3-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int compteur() {
                static int n = 0;
                n++;
                return n;
            }

            int main() {
                compteur();
                compteur();
                std::cout << compteur();
            }
          `,
          choices: ['3', '1', '0', '2'], answer: 0,
          explain: 'La variable `static` n’est initialisée qu’**une fois** et survit entre les appels : 1, 2, puis **3** au troisième appel.',
          verify: { expect: '3' },
        },
        {
          id: 'cpp-2-3-d', type: 'bug',
          prompt: 'Ce code ne compile pas. Quelle ligne est fautive ?',
          code: c`
            int aire(int largeur = 1, int hauteur) {
                return largeur * hauteur;
            }

            int main() {
                std::cout << aire(3, 4);
            }
          `,
          answer: 1,
          explain: 'Dès qu’un paramètre a une valeur par défaut, **tous ceux qui suivent** doivent en avoir une. Les valeurs par défaut se placent à la fin : `int largeur, int hauteur = 1`.',
          verify: { compileError: true, fix: 'int aire(int largeur, int hauteur = 1) {', expect: '12' },
        },
        {
          id: 'cpp-2-3-e', type: 'choice',
          prompt: 'Avec `void f(int);` et `void f(double);`, que se passe-t-il pour l’appel `f(5L)` (un `long`) ?',
          choices: ['Erreur : appel ambigu', 'Appelle f(int)', 'Appelle f(double)', 'Appelle les deux'], answer: 0,
          explain: '`long → int` et `long → double` sont deux **conversions** de même rang : aucune n’est meilleure, le compilateur refuse l’appel. Avec `f(5)`, f(int) correspondrait exactement.',
          verify: { program: 'void f(int) {}\nvoid f(double) {}\nint main() { f(5L); }', compileError: true },
        },
        {
          id: 'cpp-2-3-f', type: 'fill',
          prompt: 'Complète pour que le programme affiche 101.',
          code: c`
            int suivant() {
                ___ int id = 100;
                return id++;
            }

            int main() {
                suivant();
                std::cout << suivant();
            }
          `,
          choices: ['static', 'const', 'auto', 'extern'], answer: 0,
          explain: '`static` garde `id` en vie entre les appels : le premier appel renvoie 100 (et id passe à 101), le second renvoie **101**. Sans static, on aurait 100 à chaque fois.',
          verify: { expect: '101' },
        },
        {
          id: 'cpp-2-3-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            std::string accorde(int n, std::string mot = "bug") {
                return std::to_string(n) + " " + mot + (n > 1 ? "s" : "");
            }

            int main() {
                std::cout << accorde(3) << ", " << accorde(1, "boss");
            }
          `,
          answer: ['3 bugs, 1 boss'],
          explain: '`accorde(3)` utilise le mot par défaut « bug » et ajoute un s : **3 bugs**. `accorde(1, "boss")` : pas de s pour 1. Résultat : **3 bugs, 1 boss**.',
          verify: { expect: '3 bugs, 1 boss' },
        },
      ],
    },
    {
      id: '2-4',
      name: 'Portée & récursion',
      goal: 4,
      monsters: ['norecurse', 'shadow', 'norecurse'],
      lesson: [
        {
          text: 'Une variable n’existe que dans le **bloc** `{ }` où elle est déclarée : c’est sa portée. Une variable intérieure de même nom **masque** celle de l’extérieur (shadowing).',
          code: c`
            int x = 1;
            {
                int x = 2;          // masque le x extérieur
                std::cout << x;     // 2
            }
            std::cout << x;         // 1
          `,
        },
        {
          text: 'Une fonction **récursive** s’appelle elle-même. Il lui faut un **cas de base** qui arrête la récursion, sinon c’est le Stack Overflow !',
          code: c`
            int fact(int n) {
                if (n <= 1) return 1;       // cas de base
                return n * fact(n - 1);     // appel récursif
            }
          `,
        },
        {
          text: 'Chaque appel a ses propres variables locales, empilées sur la **pile d’appels**. L’appel le plus profond se termine en premier.',
          code: c`
            void compte(int n) {
                if (n == 0) return;
                compte(n - 1);
                std::cout << n;   // 123 pour compte(3)
            }
          `,
        },
      ],
      questions: [
        {
          id: 'cpp-2-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: c`
            int x = 5;
            if (x > 0) {
                int x = 10;
                x++;
            }
            std::cout << x;
          `,
          choices: ['5', '11', '10', '6'], answer: 0,
          explain: 'Le `int x = 10` du bloc est une **nouvelle** variable qui masque l’autre, et meurt à la fin du bloc. Le x extérieur n’a jamais changé : **5**.',
          verify: { expect: '5' },
        },
        {
          id: 'cpp-2-4-b', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int f(int n) {
                if (n == 0) return 0;
                return n + f(n - 1);
            }

            int main() {
                std::cout << f(4);
            }
          `,
          choices: ['10', '4', '24', '0'], answer: 0,
          explain: 'f(4) = 4 + f(3) = 4 + 3 + f(2) = … = 4 + 3 + 2 + 1 + 0 = **10**.',
          verify: { expect: '10' },
        },
        {
          id: 'cpp-2-4-c', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void p(int n) {
                if (n == 0) return;
                std::cout << n;
                p(n - 1);
                std::cout << n;
            }

            int main() {
                p(3);
            }
          `,
          choices: ['321123', '321', '123321', '332211'], answer: 0,
          explain: 'En descendant, chaque appel affiche n **avant** l’appel récursif (3, 2, 1). En remontant, chacun affiche n **après** (1, 2, 3). Résultat : **321123**.',
          verify: { expect: '321123' },
        },
        {
          id: 'cpp-2-4-d', type: 'bug',
          prompt: 'Ce programme finit en Stack Overflow. Quelle ligne corriger ?',
          code: c`
            int puissance2(int n) {
                return 2 * puissance2(n - 1);
            }

            int main() {
                std::cout << puissance2(5);
            }
          `,
          answer: 2,
          explain: 'Sans **cas de base**, la fonction s’appelle à l’infini jusqu’à faire déborder la pile. Il faut s’arrêter quand `n == 0` en renvoyant 1.',
          verify: { sanitize: true, fix: '    return n == 0 ? 1 : 2 * puissance2(n - 1);', expect: '32' },
        },
        {
          id: 'cpp-2-4-e', type: 'choice',
          prompt: 'Dans `fact` (voir la leçon), pourquoi la récursion finit-elle par s’arrêter ?',
          choices: ['Parce que n diminue jusqu’au cas de base `n <= 1`', 'Parce que le compilateur limite la récursion à 100 appels', 'Parce que `return` arrête toutes les fonctions en cours', 'Elle ne s’arrête jamais'], answer: 0,
          explain: 'À chaque appel, n diminue de 1 : on atteint le **cas de base**, qui renvoie 1 sans se rappeler. Les appels en attente se terminent alors un par un.',
          verify: { program: 'int fact(int n) { if (n <= 1) return 1; return n * fact(n - 1); }\nint main() { std::cout << fact(5); }', expect: '120' },
        },
        {
          id: 'cpp-2-4-f', type: 'fill',
          prompt: 'Complète pour afficher 6.',
          code: c`
            int total = 0;
            for (int i = 1; i <= 3; i++) {
                ___ += i;
            }
            std::cout << total;
          `,
          choices: ['total', 'int total', 'i', 'auto total'], answer: 0,
          explain: 'On veut modifier le `total` déclaré **avant** la boucle. Redéclarer un `int total` dans la boucle créerait une autre variable (et ici ne compile même pas).',
          verify: { expect: '6' },
        },
        {
          id: 'cpp-2-4-g', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce programme :',
          code: c`
            int fib(int n) {
                if (n < 2) return n;
                return fib(n - 1) + fib(n - 2);
            }

            int main() {
                for (int i = 0; i < 7; i++) std::cout << fib(i) << ' ';
            }
          `,
          answer: ['0 1 1 2 3 5 8'],
          explain: 'La suite de Fibonacci : chaque terme est la somme des deux précédents. 0 1 1 2 3 5 8.',
          verify: { expect: '0 1 1 2 3 5 8' },
        },
      ],
    },
    {
      id: '2-B',
      name: 'Golem Stack Overflow',
      goal: 6,
      monsters: ['stackoverflow'],
      boss: {
        taunt: ['Chut. Les blocs du dessous dorment. Ils attendent tous **ma** réponse.', 'Et moi, j’attends celle du suivant. Encore un étage… **encore un**… le plafond finira bien par céder.'],
        defeat: ['Un `return`… quelqu’un a dit `return` ?', 'Réveillez-vous, en bas. On rentre. **Un par un.**'],
      },
      lesson: [
        { text: 'Le Golem Stack Overflow se nourrit d’appels qui ne reviennent jamais. Chaque appel occupe un peu de **pile** : trop d’appels imbriqués et… boum.' },
        {
          text: 'Révise les pièges de la forêt : copie ou référence ? Quelle surcharge ? Où est le cas de base ? Qui masque qui ?',
          code: c`
            void maj(int& n)  { n++; }        // modifie l'original
            void lit(int n)   { n++; }        // modifie une copie
            int f(int n, int k = 2);          // défaut à la fin
            int r(int n) { return n == 0 ? 0 : r(n - 1); }   // cas de base
          `,
        },
        { text: 'Astuce de canard : pour suivre une récursion, dessine la pile d’appels sur une feuille. Courage, coin !' },
      ],
      questions: [
        {
          id: 'cpp-2-b-a', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            void maj(int& n)    { n += 1; }
            void maj(double& d) { d *= 2; }

            int main() {
                int a = 5;
                double b = 5;
                maj(a);
                maj(b);
                std::cout << a << ' ' << b;
            }
          `,
          choices: ['6 10', '6 6', '10 10', '5 5'], answer: 0,
          explain: 'La surcharge est choisie selon le type : `maj(a)` (int) ajoute 1, `maj(b)` (double) multiplie par 2. Les deux par référence : **6 10**.',
          verify: { expect: '6 10' },
        },
        {
          id: 'cpp-2-b-b', type: 'output',
          prompt: 'Combien d’appels à `compte` au total ? (valeur affichée)',
          code: c`
            void compte(int n, int& appels) {
                appels++;
                if (n > 1) {
                    compte(n / 2, appels);
                    compte(n / 2, appels);
                }
            }

            int main() {
                int c = 0;
                compte(4, c);
                std::cout << c;
            }
          `,
          choices: ['7', '3', '4', '8'], answer: 0,
          explain: 'compte(4) appelle deux fois compte(2), qui appellent chacun deux fois compte(1). Total : 1 + 2 + 4 = **7** appels.',
          verify: { expect: '7' },
        },
        {
          id: 'cpp-2-b-c', type: 'bug',
          prompt: 'La pile déborde ! Quelle ligne corriger ?',
          code: c`
            int somme(int n) {
                if (n == 0) return 0;
                return n + somme(n + 1);
            }

            int main() {
                std::cout << somme(3);
            }
          `,
          answer: 3,
          explain: 'La récursion doit **se rapprocher du cas de base**. Avec `n + 1`, n s’éloigne de 0 à chaque appel et la pile déborde. Il faut `somme(n - 1)`.',
          verify: { sanitize: true, fix: '    return n + somme(n - 1);', expect: '6' },
        },
        {
          id: 'cpp-2-b-d', type: 'choice',
          prompt: 'Avec la version naïve `fib(n) = fib(n-1) + fib(n-2)` (cas de base n < 2), combien d’appels en tout pour calculer `fib(4)` ?',
          choices: ['9', '4', '5', '16'], answer: 0,
          explain: 'fib(4) appelle fib(3) (5 appels en tout) et fib(2) (3 appels) : 1 + 5 + 3 = **9**. La version naïve recalcule plein de fois les mêmes valeurs !',
          verify: { program: 'int appels = 0;\nint fib(int n) { appels++; if (n < 2) return n; return fib(n - 1) + fib(n - 2); }\nint main() { fib(4); std::cout << appels; }', expect: '9' },
        },
        {
          id: 'cpp-2-b-e', type: 'fill',
          prompt: 'Complète le type du paramètre (le programme doit afficher 4).',
          code: c`
            int compteVoyelles(___ s) {
                int n = 0;
                for (char c : s)
                    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') n++;
                return n;
            }

            int main() {
                std::cout << compteVoyelles("debogage");
            }
          `,
          choices: ['const std::string&', 'std::string&', 'char', 'int'], answer: 0,
          explain: 'Une chaîne littérale crée un `std::string` **temporaire** : seule une référence `const` (ou une copie) peut s’y lier. `const std::string&` évite en plus la copie.',
          verify: { expect: '4' },
        },
        {
          id: 'cpp-2-b-f', type: 'output',
          prompt: 'Qu’affiche ce programme ?',
          code: c`
            int x = 1;

            void f(int x) {
                x = x + 10;
                std::cout << x << ' ';
            }

            int main() {
                f(x);
                std::cout << x;
            }
          `,
          choices: ['11 1', '11 11', '1 1', '10 1'], answer: 0,
          explain: 'Le paramètre `x` masque la variable globale, et c’est une **copie** : on affiche 11, mais le x global reste à 1.',
          verify: { expect: '11 1' },
        },
        {
          id: 'cpp-2-b-g', type: 'input',
          prompt: 'Tape la valeur affichée :',
          code: c`
            int tick(int pas = 1) {
                static int t = 0;
                t += pas;
                return t;
            }

            int main() {
                tick();
                tick(5);
                std::cout << tick();
            }
          `,
          answer: ['7'],
          explain: '`t` est statique : 0 + 1 = 1, puis + 5 = 6, puis + 1 (défaut) = **7**.',
          verify: { expect: '7' },
        },
        {
          id: 'cpp-2-b-h', type: 'order',
          prompt: 'Remets ce programme dans l’ordre : il doit afficher 120.',
          lines: lines`
            int fact(int n) {
                if (n <= 1)
                    return 1;
                return n * fact(n - 1);
            }
            int main() {
                std::cout << fact(5);
            }
          `,
          explain: 'La fonction récursive d’abord : le **cas de base** (`if … return 1`), puis l’appel récursif. Ensuite `main` qui l’utilise.',
          verify: { expect: '120' },
        },
      ],
    },
  ],
};
