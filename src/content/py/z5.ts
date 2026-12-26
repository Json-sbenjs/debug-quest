// JOUR 5 — Ruines des Fonctions : def, return, arguments, portée, récursion, lambda.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z5: Zone = {
  id: 5,
  name: 'Ruines des Fonctions',
  short: 'fonctions',
  tag: 'JOUR 5',
  biome: 'ruins',
  intro: 'Cinquième étape : les **Ruines des Fonctions**. D’anciens bâtisseurs ont gravé des fonctions dans la pierre : on les appelle, elles travaillent, elles renvoient. Mais méfie-toi des portées oubliées et des récursions sans fond !',
  levels: [
    {
      id: '5-1',
      name: 'Les autels def',
      goal: 4,
      monsters: ['py_none', 'py_scope', 'py_none'],
      lesson: [
        {
          text: 'Une **fonction** se définit avec `def`, son nom, ses paramètres entre parenthèses et les deux-points. Son corps est indenté, et `return` renvoie le résultat à l’appelant.',
          code: py`
            def doubler(x):
                return x * 2


            print(doubler(21))
            print(doubler("ha"))
          `,
          out: '42\nhaha',
        },
        {
          text: 'Une fonction sans `return` (ou avec un `return` tout seul) renvoie `None`. Ne confonds pas **afficher** (`print`) et **renvoyer** (`return`) !',
          code: py`
            def saluer(nom):
                print("Salut", nom)


            resultat = saluer("Ada")
            print(resultat)
          `,
          out: 'Salut Ada\nNone',
        },
        {
          text: '`return` arrête immédiatement la fonction. Une fonction peut renvoyer **plusieurs valeurs** : en réalité, elle renvoie un tuple, qu’on déballe.',
          code: py`
            def min_max(valeurs):
                return min(valeurs), max(valeurs)


            bas, haut = min_max([4, 9, 1])
            print(bas, haut)
          `,
          out: '1 9',
        },
        {
          text: 'Une **docstring**, juste sous le `def`, explique ce que fait la fonction : `help()` l’affiche. Et une fonction doit être définie **avant** d’être appelée. La PEP 8 veut deux lignes vides autour de chaque fonction.',
          code: py`
            def aire(largeur, hauteur):
                """Renvoie l'aire d'un rectangle."""
                return largeur * hauteur


            print(aire(3, 4))
            print(aire.__doc__)
          `,
          out: "12\nRenvoie l'aire d'un rectangle.",
        },
      ],
      questions: [
        {
          id: 'py-5-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def ajouter_un(n):
                return n + 1


            print(ajouter_un(ajouter_un(5)))
          `,
          choices: ['7', '6', '5', '11'], answer: 0,
          explain: 'L’appel intérieur est évalué d’abord : `ajouter_un(5)` vaut 6. Puis `ajouter_un(6)` vaut 7.',
          verify: { expect: '7' },
        },
        {
          id: 'py-5-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def carre(x):
                print(x * x)


            y = carre(3)
            print(y)
          `,
          choices: ['9\nNone', '9\n9', 'None\n9', '9'], answer: 0,
          explain: '`carre` **affiche** 9, mais ne **renvoie** rien : elle renvoie donc `None`, que `y` reçoit et que le second `print` affiche.',
          verify: { expect: '9\nNone' },
        },
        {
          id: 'py-5-1-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            def tripler(x):
                x * 3


            resultat = tripler(4) + 1
            print(resultat)
          `,
          answer: 2,
          explain: 'La ligne 2 calcule `x * 3`… et jette le résultat ! Sans `return`, la fonction renvoie `None`, et `None + 1` lève une `TypeError`. Il fallait `return x * 3`.',
          verify: { raises: "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'", fix: '    return x * 3', expect: '13' },
        },
        {
          id: 'py-5-1-d', type: 'fill',
          prompt: 'Complète pour afficher `5`.',
          code: py`
            def plus_grand(a, b):
                if a > b:
                    ___ a
                return b


            print(plus_grand(5, 2))
          `,
          choices: ['return', 'print', 'yield', 'pass'], answer: 0,
          explain: '`return a` renvoie 5 et **arrête** la fonction. Avec `print`, la fonction afficherait 5… puis continuerait jusqu’au `return b`, et on verrait aussi 2.',
          verify: { expect: '5' },
        },
        {
          id: 'py-5-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def signe(x):
                if x > 0:
                    return "positif"
                return "nul"


            print(signe(0))
          `,
          answer: ['nul'],
          explain: '0 n’est pas strictement positif : on saute le premier `return` et on arrive au second.',
          verify: { expect: 'nul' },
        },
        {
          id: 'py-5-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def compter():
                for i in range(10):
                    if i == 3:
                        return i
                return -1


            print(compter())
          `,
          choices: ['3', '-1', '9', '0'], answer: 0,
          explain: '`return` arrête **toute** la fonction, pas seulement la boucle : dès que `i` vaut 3, on sort avec cette valeur.',
          verify: { expect: '3' },
        },
        {
          id: 'py-5-1-g', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            def accueillir(nom, titre):
                return "Bienvenue, " + titre + " " + nom


            print(accueillir("Ada"))
          `,
          answer: 5,
          explain: 'La fonction attend **deux** arguments, `nom` et `titre`, mais l’appel n’en donne qu’un : `TypeError … missing 1 required positional argument`.',
          verify: { raises: "TypeError: accueillir() missing 1 required positional argument: 'titre'", fix: 'print(accueillir("Ada", "Dr"))', expect: 'Bienvenue, Dr Ada' },
        },
      ],
    },
    {
      id: '5-2',
      name: 'Les arguments',
      goal: 4,
      monsters: ['py_args', 'py_none', 'py_args'],
      lesson: [
        {
          text: 'Un paramètre peut avoir une **valeur par défaut** : on peut alors l’omettre à l’appel. Les paramètres avec défaut se placent **après** les autres.',
          code: py`
            def saluer(nom, salut="Bonjour"):
                return f"{salut}, {nom} !"


            print(saluer("Ada"))
            print(saluer("Coco", "Coucou"))
          `,
          out: 'Bonjour, Ada !\nCoucou, Coco !',
        },
        {
          text: 'À l’appel, on peut **nommer** les arguments : leur ordre n’a alors plus d’importance. Les arguments positionnels passent toujours **avant** les arguments nommés.',
          code: py`
            def expedition(depart, arrivee, jours=1):
                print(depart, "->", arrivee, ":", jours, "j")


            expedition("camp", "temple", jours=8)
            expedition(arrivee="fleuve", depart="camp")
          `,
          out: 'camp -> temple : 8 j\ncamp -> fleuve : 1 j',
        },
        {
          text: '`*args` ramasse les arguments positionnels en trop dans un **tuple**. `**kwargs` ramasse les arguments nommés en trop dans un **dictionnaire**.',
          code: py`
            def total(*nombres):
                return sum(nombres)


            def fiche(**infos):
                print(infos)


            print(total(1, 2, 3))
            fiche(nom="Coco", espece="ara")
          `,
          out: "6\n{'nom': 'Coco', 'espece': 'ara'}",
        },
        {
          text: 'À l’inverse, à l’appel, `*` **déballe** une liste en arguments séparés, et `**` déballe un dictionnaire en arguments nommés.',
          code: py`
            def volume(largeur, hauteur, profondeur):
                return largeur * hauteur * profondeur


            dims = [2, 3, 4]
            print(volume(*dims))
            print(volume(**{"largeur": 1, "hauteur": 2, "profondeur": 5}))
          `,
          out: '24\n10',
        },
      ],
      questions: [
        {
          id: 'py-5-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def puissance(x, n=2):
                return x ** n


            print(puissance(3), puissance(2, 3))
          `,
          choices: ['9 8', '9 9', '6 8', '8 9'], answer: 0,
          explain: 'Sans second argument, `n` vaut 2 : 3² = 9. Avec `n = 3`, on calcule 2³ = 8.',
          verify: { expect: '9 8' },
        },
        {
          id: 'py-5-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def f(a, b, c=0):
                return a - b + c


            print(f(b=1, a=10, c=5))
          `,
          choices: ['14', '4', '-4', '6'], answer: 0,
          explain: 'Les arguments nommés vont à leur paramètre, quel que soit l’ordre : `a = 10`, `b = 1`, `c = 5`. Donc 10 − 1 + 5 = 14.',
          verify: { expect: '14' },
        },
        {
          id: 'py-5-2-c', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            def creer_camp(nom="Camp", taille):
                return nom + " (" + str(taille) + ")"


            print(creer_camp(taille=4))
          `,
          answer: 1,
          explain: 'Un paramètre **sans** valeur par défaut ne peut pas suivre un paramètre **avec** défaut : Python ne saurait pas à qui donner un argument positionnel. On les inverse : `def creer_camp(taille, nom="Camp"):`.',
          verify: { compileError: true, raises: 'SyntaxError', fix: 'def creer_camp(taille, nom="Camp"):', expect: 'Camp (4)' },
        },
        {
          id: 'py-5-2-d', type: 'fill',
          prompt: 'Complète pour afficher `10`.',
          code: py`
            def somme(___):
                return sum(nombres)


            print(somme(1, 2, 3, 4))
          `,
          choices: ['*nombres', 'nombres', '**nombres', 'nombres=[]'], answer: 0,
          explain: '`*nombres` ramasse **tous** les arguments positionnels dans un tuple `(1, 2, 3, 4)`, que `sum` additionne. Avec un simple `nombres`, la fonction n’accepterait qu’un seul argument.',
          verify: { expect: '10' },
        },
        {
          id: 'py-5-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def f(*args, **kwargs):
                print(len(args), len(kwargs))


            f(1, 2, x=3)
          `,
          answer: ['2 1'],
          explain: '`1` et `2` sont positionnels : ils vont dans `args`. `x=3` est nommé : il va dans `kwargs`.',
          verify: { expect: '2 1' },
        },
        {
          id: 'py-5-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def decrire(nom, age):
                return f"{nom}:{age}"


            infos = ("Monty", 120)
            print(decrire(*infos))
          `,
          choices: ['Monty:120', 'nom:age', 'Monty 120', "('Monty', 120)"], answer: 0,
          explain: '`*infos` déballe le tuple : l’appel devient `decrire("Monty", 120)`.',
          verify: { expect: 'Monty:120' },
        },
        {
          id: 'py-5-2-g', type: 'choice',
          prompt: 'Avec `def f(a, *args, b):`, comment donner une valeur à `b` ?',
          choices: [
            'Seulement en le nommant : `f(1, 2, b=3)`',
            'En troisième position : `f(1, 2, 3)`',
            'Impossible : `b` vaut toujours `None`',
            'En première position : `f(3, 1, 2)`',
          ],
          answer: 0,
          explain: 'Après `*args`, tous les arguments positionnels sont ramassés : `b` devient un argument **obligatoirement nommé**. `f(1, 2, 3)` lèverait une `TypeError` (il manquerait `b`).',
          verify: {
            program: py`
              def f(a, *args, b):
                  return a + sum(args) + b


              print(f(1, 2, b=3))
            `,
            expect: '6',
          },
        },
      ],
    },
    {
      id: '5-3',
      name: 'Portée',
      goal: 4,
      monsters: ['py_scope', 'py_lambda', 'py_scope'],
      lesson: [
        {
          text: 'Une variable créée **dans** une fonction est **locale** : elle n’existe que pendant l’appel. Une fonction peut **lire** une variable globale, définie hors de toute fonction.',
          code: py`
            camp = "Clairière"


            def ou_suis_je():
                lieu = "Ruines"
                print(lieu, "loin de", camp)


            ou_suis_je()
            print(camp)
          `,
          out: 'Ruines loin de Clairière\nClairière',
        },
        {
          text: 'Mais dès qu’une fonction **affecte** un nom, ce nom devient local **dans toute la fonction**. La globale du même nom n’est pas touchée, et lire le nom avant de l’affecter lève une `UnboundLocalError`.',
          code: py`
            compteur = 0


            def incrementer():
                compteur = 10
                return compteur


            print(incrementer(), compteur)
          `,
          out: '10 0',
        },
        {
          text: '`global` permet de modifier une variable globale depuis une fonction. C’est rarement une bonne idée : mieux vaut passer des paramètres et renvoyer des résultats.',
          code: py`
            score = 0


            def marquer():
                global score
                score += 1


            marquer()
            marquer()
            print(score)
          `,
          out: '2',
        },
        {
          text: 'Une fonction définie **dans** une autre voit les variables de celle-ci, et `nonlocal` lui permet de les modifier. Si on la renvoie, elle **se souvient** de son environnement : c’est une **fermeture** (closure).',
          code: py`
            def creer_compteur():
                n = 0

                def suivant():
                    nonlocal n
                    n += 1
                    return n
                return suivant


            c = creer_compteur()
            print(c(), c(), c())
          `,
          out: '1 2 3',
        },
      ],
      questions: [
        {
          id: 'py-5-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 5


            def f():
                x = 10
                return x


            print(f(), x)
          `,
          choices: ['10 5', '10 10', '5 5', '5 10'], answer: 0,
          explain: 'Le `x = 10` de la fonction crée une variable **locale**, qui disparaît après l’appel. La globale `x` vaut toujours 5.',
          verify: { expect: '10 5' },
        },
        {
          id: 'py-5-3-b', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            score = 0


            def marquer():
                nonlocal score
                score += 1


            marquer()
            print(score)
          `,
          answer: 5,
          explain: '`nonlocal` désigne une variable d’une fonction **englobante**. Ici, `score` est une globale du module : il faut `global score`. Python le détecte avant même d’exécuter le programme.',
          verify: { compileError: true, raises: "SyntaxError: no binding for nonlocal 'score' found", fix: '    global score', expect: '1' },
        },
        {
          id: 'py-5-3-c', type: 'choice',
          prompt: 'Que se passe-t-il quand on exécute ce code ?',
          code: py`
            total = 0


            def ajouter(n):
                total += n
                return total


            print(ajouter(5))
          `,
          choices: ['Une `UnboundLocalError`', 'Il affiche `5`', 'Il affiche `0`', 'Une `SyntaxError`'], answer: 0,
          explain: '`total += n` **affecte** `total` : Python le considère donc comme local dans toute la fonction. Mais il faut le lire avant de l’affecter… et la variable locale n’existe pas encore : `UnboundLocalError`.',
          verify: { raises: 'UnboundLocalError' },
        },
        {
          id: 'py-5-3-d', type: 'fill',
          prompt: 'Complète pour afficher `1 2`.',
          code: py`
            def creer_compteur():
                n = 0

                def suivant():
                    ___ n
                    n += 1
                    return n
                return suivant


            c = creer_compteur()
            print(c(), c())
          `,
          choices: ['nonlocal', 'global', 'local', 'static'], answer: 0,
          explain: '`n` appartient à la fonction englobante `creer_compteur` : c’est `nonlocal` qui permet de la modifier. `global` chercherait un `n` au niveau du module, qui n’existe pas.',
          verify: { expect: '1 2' },
        },
        {
          id: 'py-5-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            x = 1


            def f():
                return x * 10


            x = 2
            print(f())
          `,
          answer: ['20'],
          explain: 'La fonction lit `x` **au moment de l’appel**, pas au moment de sa définition. Quand on appelle `f()`, `x` vaut déjà 2.',
          verify: { expect: '20' },
        },
        {
          id: 'py-5-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def multiplicateur(k):
                def fois(x):
                    return x * k
                return fois


            double = multiplicateur(2)
            triple = multiplicateur(3)
            print(double(5), triple(5))
          `,
          choices: ['10 15', '15 15', '10 10', '7 8'], answer: 0,
          explain: 'Chaque appel à `multiplicateur` crée une nouvelle fermeture, qui se souvient de **son** `k` : 2 pour `double`, 3 pour `triple`.',
          verify: { expect: '10 15' },
        },
        {
          id: 'py-5-3-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            vies = 3


            def perdre():
                global vies
                vies -= 1


            perdre()
            perdre()
            print(vies)
          `,
          choices: ['1', '3', '2', '-2'], answer: 0,
          explain: 'Grâce à `global`, la fonction modifie bien la variable du module : deux appels, deux vies en moins.',
          verify: { expect: '1' },
        },
      ],
    },
    {
      id: '5-4',
      name: 'Récursion et lambda',
      goal: 4,
      monsters: ['py_lambda', 'py_args', 'py_lambda'],
      lesson: [
        {
          text: 'Une fonction **récursive** s’appelle elle-même, sur un problème plus petit. Il lui faut un **cas de base** qui arrête les appels, sinon c’est la `RecursionError`.',
          code: py`
            def factorielle(n):
                if n <= 1:
                    return 1
                return n * factorielle(n - 1)


            print(factorielle(5))
          `,
          out: '120',
        },
        {
          text: 'En Python, une fonction est une **valeur** comme une autre : on peut la ranger dans une variable, la passer en argument, la renvoyer.',
          code: py`
            def crier(texte):
                return texte.upper() + " !"


            def appliquer(f, valeur):
                return f(valeur)


            print(appliquer(crier, "hou"))
            print(appliquer(len, "hou"))
          `,
          out: 'HOU !\n3',
        },
        {
          text: 'Une **lambda** est une petite fonction anonyme, en une seule expression : `lambda x: x * 2`. On s’en sert surtout comme argument, par exemple comme clé de tri pour `sorted`.',
          code: py`
            animaux = ["toucan", "ara", "jaguar", "kea"]
            print(sorted(animaux, key=len))
            print(sorted(animaux, key=lambda a: a[1]))
          `,
          out: "['ara', 'kea', 'toucan', 'jaguar']\n['jaguar', 'kea', 'toucan', 'ara']",
        },
        {
          text: '`map` applique une fonction à chaque élément, `filter` garde ceux qui passent un test. Ils renvoient des itérateurs, qu’on convertit avec `list()`. Souvent, une compréhension est plus lisible.',
          code: py`
            n = [1, 2, 3, 4]
            print(list(map(lambda x: x * 10, n)))
            print(list(filter(lambda x: x % 2 == 0, n)))
            print([x * 10 for x in n if x % 2 == 0])
          `,
          out: '[10, 20, 30, 40]\n[2, 4]\n[20, 40]',
        },
      ],
      questions: [
        {
          id: 'py-5-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def somme(n):
                if n == 0:
                    return 0
                return n + somme(n - 1)


            print(somme(4))
          `,
          choices: ['10', '4', '0', '24'], answer: 0,
          explain: '`somme(4)` = 4 + `somme(3)` = 4 + 3 + `somme(2)`… jusqu’au cas de base `somme(0)` = 0. Au total : 4 + 3 + 2 + 1 = 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-5-4-b', type: 'bug',
          prompt: 'Ce programme affiche 5, 3, 1… puis des centaines de nombres négatifs avant de planter. Quelle ligne est fautive ?',
          code: py`
            def compte_a_rebours(n):
                if n == 0:
                    return
                print(n)
                compte_a_rebours(n - 2)


            compte_a_rebours(5)
          `,
          answer: 2,
          explain: 'Avec un pas de 2, `n` passe de 1 à −1 **sans jamais valoir 0** : le cas de base n’est jamais atteint, et la pile d’appels déborde (`RecursionError`). Le test `n <= 0` arrête la descente à coup sûr.',
          verify: { raises: 'RecursionError: maximum recursion depth exceeded', fix: '    if n <= 0:', expect: '5\n3\n1' },
        },
        {
          id: 'py-5-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            mots = ["kiwi", "ananas", "fig"]
            print(sorted(mots, key=len))
          `,
          choices: ["['fig', 'kiwi', 'ananas']", "['ananas', 'fig', 'kiwi']", "['ananas', 'kiwi', 'fig']", "['kiwi', 'ananas', 'fig']"], answer: 0,
          explain: '`key=len` trie selon la **longueur** de chaque mot : 3, 4, puis 6 lettres. Sans `key`, le tri aurait été alphabétique.',
          verify: { expect: "['fig', 'kiwi', 'ananas']" },
        },
        {
          id: 'py-5-4-d', type: 'fill',
          prompt: 'Complète pour afficher `[1, 4, 9]`.',
          code: py`
            print(list(map(___, [1, 2, 3])))
          `,
          choices: ['lambda x: x * x', 'lambda x: x * 2', 'lambda: x * x', 'x * x'], answer: 0,
          explain: '`map` appelle la lambda sur chaque élément : 1, 4, 9. Une lambda doit déclarer son paramètre (`lambda x:`), et `x * x` tout seul n’est pas une fonction.',
          verify: { expect: '[1, 4, 9]' },
        },
        {
          id: 'py-5-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def f(n):
                if n < 2:
                    return n
                return f(n - 1) + f(n - 2)


            print(f(7))
          `,
          answer: ['13'],
          explain: 'C’est la suite de **Fibonacci** : 0, 1, 1, 2, 3, 5, 8, 13… `f(7)` vaut 13.',
          verify: { expect: '13' },
        },
        {
          id: 'py-5-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def ajouter(a, b):
                return a + b


            operation = ajouter
            print(operation(2, 3), operation.__name__)
          `,
          choices: ['5 ajouter', '5 operation', 'ajouter 5', '23 ajouter'], answer: 0,
          explain: '`operation = ajouter` (sans parenthèses !) colle une deuxième étiquette sur **la même** fonction. Elle garde donc son nom d’origine, `ajouter`.',
          verify: { expect: '5 ajouter' },
        },
        {
          id: 'py-5-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = [5, 12, 7, 20]
            grands = list(filter(lambda x: x > 6, n))
            print(grands)
          `,
          choices: ['[12, 7, 20]', '[5]', '[True, True, True]', '[False, True, True, True]'], answer: 0,
          explain: '`filter` garde les éléments **pour lesquels** la lambda renvoie vrai. Avec `map`, on aurait obtenu la liste des booléens.',
          verify: { expect: '[12, 7, 20]' },
        },
      ],
    },
    {
      id: '5-B',
      name: 'La Mygale Récursive',
      goal: 6,
      monsters: ['py_recur'],
      boss: {
        taunt: [
          'Tssss… Je suis la **MYGALE RÉCURSIVE** !',
          'Chacune de mes pattes appelle une autre patte, qui en appelle une autre, qui en appelle une autre… Sans cas de base, ma toile n’a pas de fond !',
        ],
        defeat: ['Mes pattes… s’emmêlent… `RecursionError`…', 'Tu as trouvé… mon cas de base… Les cascades t’attendent… et leurs exceptions…'],
      },
      lesson: [
        {
          text: 'La Mygale tisse des appels imbriqués. Pour suivre une récursion, déroule-la à la main : chaque appel attend le résultat du suivant, puis les réponses **remontent**.',
          code: py`
            def puissance(x, n):
                if n == 0:
                    return 1
                return x * puissance(x, n - 1)


            print(puissance(2, 5))
          `,
          out: '32',
        },
        {
          text: 'Python limite la profondeur des appels (environ 1000 par défaut) : au-delà, c’est la `RecursionError`. Pour les très longues répétitions, préfère `for` ou `while`.',
          code: py`
            import sys

            print(sys.getrecursionlimit())
          `,
          out: '1000',
        },
        {
          text: 'Dernier piège : une valeur par défaut est calculée **une seule fois**, quand la fonction est définie. Une liste par défaut est donc **partagée** entre tous les appels ! On utilise `None` à la place.',
          code: py`
            def ajouter(x, sac=None):
                if sac is None:
                    sac = []
                sac.append(x)
                return sac


            print(ajouter(1), ajouter(2))
          `,
          out: '[1] [2]',
        },
      ],
      questions: [
        {
          id: 'py-5-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def f(n):
                if n == 0:
                    return ""
                return f(n - 1) + str(n)


            print(f(4))
          `,
          choices: ['1234', '4321', '10', '4'], answer: 0,
          explain: '`f(4)` vaut `f(3) + "4"`, qui vaut `f(2) + "3" + "4"`… Le cas de base renvoie une chaîne vide, et les chiffres s’ajoutent **en remontant** : `1234`.',
          verify: { expect: '1234' },
        },
        {
          id: 'py-5-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def ajouter(x, sac=[]):
                sac.append(x)
                return sac


            ajouter(1)
            print(ajouter(2))
          `,
          choices: ['[1, 2]', '[2]', '[1]', '[]'], answer: 0,
          explain: 'La liste par défaut est créée **une seule fois**, à la définition : les deux appels remplissent la même. C’est pour ça qu’on écrit `sac=None`, puis `if sac is None: sac = []`.',
          verify: { expect: '[1, 2]' },
        },
        {
          id: 'py-5-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `2`, l’indice de `"c"`, mais il affiche `None`. Quelle ligne est fautive ?',
          code: py`
            def chercher(liste, cible, i=0):
                if i == len(liste):
                    return -1
                if liste[i] == cible:
                    return i
                chercher(liste, cible, i + 1)


            print(chercher(["a", "b", "c"], "c"))
          `,
          answer: 6,
          explain: 'L’appel récursif trouve bien l’indice… mais son résultat n’est pas **renvoyé** : la fonction se termine sans `return`, donc avec `None`. Il faut `return chercher(liste, cible, i + 1)`.',
          verify: { fix: '    return chercher(liste, cible, i + 1)', expect: '2' },
        },
        {
          id: 'py-5-b-d', type: 'fill',
          prompt: 'Complète pour afficher `15`.',
          code: py`
            def somme(*n):
                if not n:
                    return 0
                return n[0] + somme(___)


            print(somme(1, 2, 3, 4, 5))
          `,
          choices: ['*n[1:]', 'n[1:]', 'n', '*n'], answer: 0,
          explain: 'On rappelle `somme` avec **tous les éléments sauf le premier**, déballés comme arguments séparés : `*n[1:]`. Sans l’étoile, on passerait un seul tuple ; avec `n` ou `*n`, le problème ne rétrécirait jamais.',
          verify: { expect: '15' },
        },
        {
          id: 'py-5-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def chiffres(n):
                if n < 10:
                    return n
                return chiffres(n // 10) + n % 10


            print(chiffres(1234))
          `,
          answer: ['10'],
          explain: '`n % 10` donne le dernier chiffre et `n // 10` enlève ce chiffre. La fonction additionne donc tous les chiffres : 1 + 2 + 3 + 4 = 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-5-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            scores = [("Ada", 7), ("Coco", 9), ("Monty", 7)]
            classement = sorted(scores, key=lambda s: (-s[1], s[0]))
            print([nom for nom, _ in classement])
          `,
          choices: ["['Coco', 'Ada', 'Monty']", "['Ada', 'Monty', 'Coco']", "['Coco', 'Monty', 'Ada']", "['Ada', 'Coco', 'Monty']"], answer: 0,
          explain: 'La clé est un tuple : d’abord le score **inversé** (`-s[1]`, pour trier du plus grand au plus petit), puis le nom pour départager les ex æquo. Ada passe avant Monty.',
          verify: { expect: "['Coco', 'Ada', 'Monty']" },
        },
        {
          id: 'py-5-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = 1


            def f():
                n = 2

                def g():
                    return n
                return g()


            print(f(), n)
          `,
          choices: ['2 1', '1 1', '2 2', '1 2'], answer: 0,
          explain: '`g` cherche `n` d’abord chez elle, puis dans la fonction **englobante** `f`, où il vaut 2. La globale `n`, elle, n’a jamais changé.',
          verify: { expect: '2 1' },
        },
        {
          id: 'py-5-b-h', type: 'choice',
          prompt: 'Pourquoi écrit-on `def f(sac=None)` plutôt que `def f(sac=[])` ?',
          choices: [
            'Parce que la liste par défaut serait créée une seule fois et partagée entre tous les appels',
            'Parce que `[]` est interdit comme valeur par défaut',
            'Parce que `None` prend moins de mémoire qu’une liste',
            'Pour que la fonction soit plus rapide',
          ],
          answer: 0,
          explain: 'Les valeurs par défaut sont évaluées **une fois**, quand Python lit le `def`. Une liste modifiée lors d’un appel le reste pour les appels suivants !',
          verify: {
            program: py`
              def f(sac=[]):
                  sac.append(1)
                  return len(sac)


              f()
              print(f())
            `,
            expect: '2',
          },
        },
      ],
    },
  ],
};
