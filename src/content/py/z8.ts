// JOUR 8 — Sanctuaire du Zen : itérateurs, générateurs, décorateurs, références, pièges.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z8: Zone = {
  id: 8,
  name: 'Sanctuaire du Zen',
  short: 'zen',
  tag: 'JOUR 8',
  biome: 'sanctum',
  intro: 'Dernière étape : le **Sanctuaire du Zen**, au sommet du temple. Le **Verrou Global** y garde la tablette sacrée. Ici, plus de bugs grossiers : des itérateurs qui s’épuisent, des décorateurs, des références partagées… les pièges les plus subtils de l’interpréteur.',
  levels: [
    {
      id: '8-1',
      name: 'Itérateurs et générateurs',
      goal: 4,
      monsters: ['py_yield', 'py_late', 'py_yield'],
      lesson: [
        {
          text: 'Tout ce qu’on peut parcourir avec `for` est **itérable**. `iter()` en tire un **itérateur**, et `next()` donne l’élément suivant. Quand il n’y en a plus : `StopIteration`. C’est exactement ce que fait `for` en coulisses.',
          code: py`
            it = iter(["a", "b"])
            print(next(it))
            print(next(it))
            print(next(it, "fini"))
          `,
          out: 'a\nb\nfini',
        },
        {
          text: 'Une fonction qui contient `yield` est un **générateur** : chaque `yield` produit une valeur, puis la fonction se met **en pause** jusqu’à la demande suivante.',
          code: py`
            def compte_a_rebours(n):
                while n > 0:
                    yield n
                    n -= 1


            for x in compte_a_rebours(3):
                print(x)
            print(list(compte_a_rebours(2)))
          `,
          out: '3\n2\n1\n[2, 1]',
        },
        {
          text: 'Un générateur est **paresseux** : il ne calcule rien tant qu’on ne lui demande rien. Une **expression génératrice** s’écrit comme une compréhension, mais entre parenthèses.',
          code: py`
            carres = (x * x for x in range(10 ** 9))
            print(next(carres), next(carres), next(carres))
            print(sum(x * x for x in range(4)))
          `,
          out: '0 1 4\n14',
        },
        {
          text: 'Attention : un itérateur s’**épuise**. Une fois parcouru, il est vide, et un second parcours ne donne plus rien. Une liste, elle, se parcourt autant de fois qu’on veut.',
          code: py`
            gen = (c.upper() for c in "abc")
            print(list(gen))
            print(list(gen))
          `,
          out: "['A', 'B', 'C']\n[]",
        },
      ],
      questions: [
        {
          id: 'py-8-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def gen():
                yield 1
                yield 2
                yield 3


            g = gen()
            print(next(g) + next(g))
          `,
          choices: ['3', '2', '6', '1'], answer: 0,
          explain: 'Chaque `next` reprend le générateur là où il s’était arrêté : le premier donne 1, le second 2. Le troisième `yield` n’est jamais atteint.',
          verify: { expect: '3' },
        },
        {
          id: 'py-8-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            nombres = (n * 2 for n in [1, 2, 3])
            print(sum(nombres), sum(nombres))
          `,
          choices: ['12 0', '12 12', '6 6', '0 12'], answer: 0,
          explain: 'Le premier `sum` parcourt le générateur jusqu’au bout : 2 + 4 + 6 = 12. Il est alors **épuisé** : le second `sum` ne reçoit plus rien et vaut 0.',
          verify: { expect: '12 0' },
        },
        {
          id: 'py-8-1-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            it = iter([10, 20])
            print(next(it))
            print(next(it))
            print(next(it))
          `,
          answer: 4,
          explain: 'La liste n’a que deux éléments : le troisième `next` lève `StopIteration`. On peut donner une valeur de secours en second argument : `next(it, 0)`.',
          verify: { raises: 'StopIteration', fix: 'print(next(it, 0))', expect: '10\n20\n0' },
        },
        {
          id: 'py-8-1-d', type: 'fill',
          prompt: 'Complète pour afficher `[0, 2, 4]`.',
          code: py`
            def pairs(n):
                for i in range(n):
                    if i % 2 == 0:
                        ___ i


            print(list(pairs(5)))
          `,
          choices: ['yield', 'return', 'print', 'pass'], answer: 0,
          explain: '`yield` fait de la fonction un générateur : elle produit 0, 2 et 4 un par un, que `list()` rassemble. Avec `return`, la fonction s’arrêterait dès la première valeur.',
          verify: { expect: '[0, 2, 4]' },
        },
        {
          id: 'py-8-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def fib():
                a, b = 0, 1
                while True:
                    yield a
                    a, b = b, a + b


            g = fib()
            for _ in range(6):
                x = next(g)
            print(x)
          `,
          answer: ['5'],
          explain: 'Le générateur est **infini**, mais ce n’est pas un problème : il ne calcule que ce qu’on lui demande. Les six premières valeurs sont 0, 1, 1, 2, 3, 5.',
          verify: { expect: '5' },
        },
        {
          id: 'py-8-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def g():
                print("début")
                yield 1
                print("milieu")
                yield 2


            it = g()
            print("créé")
            print(next(it))
          `,
          choices: ['créé\ndébut\n1', 'début\ncréé\n1', 'début\nmilieu\ncréé\n1', 'créé\n1'], answer: 0,
          explain: 'Appeler `g()` n’exécute **rien** : ça crée juste le générateur. Le code ne démarre qu’au premier `next`, et s’arrête au premier `yield` : `milieu` n’est jamais affiché.',
          verify: { expect: 'créé\ndébut\n1' },
        },
        {
          id: 'py-8-1-g', type: 'choice',
          prompt: 'Pourquoi `sum(x * x for x in range(10 ** 8))` ne remplit-il pas la mémoire ?',
          choices: [
            'Parce que l’expression génératrice produit les valeurs une par une, sans les stocker',
            'Parce que Python compresse automatiquement les listes',
            'Parce que `sum` s’arrête au bout de 1000 valeurs',
            'Parce que `range` est limité à 65 535 éléments',
          ],
          answer: 0,
          explain: 'Avec des parenthèses, pas de liste de cent millions d’éléments : chaque carré est calculé, ajouté, puis oublié. C’est toute la force des générateurs.',
          verify: {
            program: py`
              carres = (x * x for x in range(10 ** 8))
              print(next(carres), type(carres).__name__)
            `,
            expect: '0 generator',
          },
        },
      ],
    },
    {
      id: '8-2',
      name: 'Décorateurs',
      goal: 4,
      monsters: ['py_deco', 'py_default', 'py_deco'],
      lesson: [
        {
          text: 'Un **décorateur** est une fonction qui prend une fonction et en renvoie une nouvelle, « enveloppée ». La syntaxe `@decorateur`, au-dessus d’un `def`, est un raccourci pour `f = decorateur(f)`.',
          code: py`
            def crier(fonction):
                def enveloppe():
                    return fonction().upper() + " !"
                return enveloppe


            @crier
            def saluer():
                return "bonjour"


            print(saluer())
          `,
          out: 'BONJOUR !',
        },
        {
          text: 'Pour décorer n’importe quelle fonction, l’enveloppe accepte `*args` et `**kwargs` et les transmet. On ajoute ainsi un comportement **avant** et **après** l’appel.',
          code: py`
            def tracer(fonction):
                def enveloppe(*args, **kwargs):
                    print("appel de", fonction.__name__, args)
                    resultat = fonction(*args, **kwargs)
                    print("résultat :", resultat)
                    return resultat
                return enveloppe


            @tracer
            def ajouter(a, b):
                return a + b


            ajouter(2, 3)
          `,
          out: 'appel de ajouter (2, 3)\nrésultat : 5',
        },
        {
          text: 'Un décorateur peut garder un **état** grâce à sa fermeture : ici, un cache qui se souvient des résultats déjà calculés. (Le module `functools` fournit `@cache`, qui fait la même chose.)',
          code: py`
            def memoriser(fonction):
                deja_vu = {}

                def enveloppe(n):
                    if n not in deja_vu:
                        deja_vu[n] = fonction(n)
                    return deja_vu[n]
                return enveloppe


            @memoriser
            def fib(n):
                return n if n < 2 else fib(n - 1) + fib(n - 2)


            print(fib(80))
          `,
          out: '23416728348467685',
        },
        {
          text: 'Problème : l’enveloppe remplace la fonction, qui perd son nom et sa docstring. `@functools.wraps` recopie ces informations. Prends l’habitude de l’utiliser !',
          code: py`
            from functools import wraps


            def poli(fonction):
                @wraps(fonction)
                def enveloppe(*args):
                    return "S'il vous plaît, " + fonction(*args)
                return enveloppe


            @poli
            def ouvrir(porte):
                return "ouvre la " + porte


            print(ouvrir("grille"))
            print(ouvrir.__name__)
          `,
          out: "S'il vous plaît, ouvre la grille\nouvrir",
        },
      ],
      questions: [
        {
          id: 'py-8-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def doubler(f):
                def enveloppe(x):
                    return f(x) * 2
                return enveloppe


            @doubler
            def plus_un(x):
                return x + 1


            print(plus_un(4))
          `,
          choices: ['10', '9', '5', '8'], answer: 0,
          explain: '`plus_un` est remplacée par l’enveloppe : elle appelle la vraie fonction (4 + 1 = 5), puis double le résultat : 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-8-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def a(f):
                def env():
                    return "a(" + f() + ")"
                return env


            def b(f):
                def env():
                    return "b(" + f() + ")"
                return env


            @a
            @b
            def x():
                return "x"


            print(x())
          `,
          choices: ['a(b(x))', 'b(a(x))', 'a(x)', 'x'], answer: 0,
          explain: 'Les décorateurs s’appliquent **de bas en haut** : `x = a(b(x))`. Le plus proche du `def` enveloppe en premier, le plus haut se retrouve à l’extérieur.',
          verify: { expect: 'a(b(x))' },
        },
        {
          id: 'py-8-2-c', type: 'bug',
          prompt: 'Ce programme affiche `Attention !` dès le départ… puis plante. Quelle ligne est fautive ?',
          code: py`
            def annoncer(f):
                def enveloppe():
                    print("Attention !")
                    return f()
                return enveloppe()


            @annoncer
            def ouvrir():
                return "porte ouverte"


            print(ouvrir())
          `,
          answer: 5,
          explain: 'Le décorateur doit renvoyer **la fonction** `enveloppe`, pas le résultat de son appel. Avec `enveloppe()`, il l’exécute tout de suite, et `ouvrir` devient la chaîne `"porte ouverte"`… impossible à appeler.',
          verify: { raises: "TypeError: 'str' object is not callable", fix: '    return enveloppe', expect: 'Attention !\nporte ouverte' },
        },
        {
          id: 'py-8-2-d', type: 'fill',
          prompt: 'Complète pour afficher `ajouter`.',
          code: py`
            from functools import wraps


            def tracer(f):
                @___(f)
                def enveloppe(*args):
                    return f(*args)
                return enveloppe


            @tracer
            def ajouter(a, b):
                return a + b


            print(ajouter.__name__)
          `,
          choices: ['wraps', 'tracer', 'enveloppe', 'property'], answer: 0,
          explain: '`@wraps(f)` recopie le nom, la docstring et d’autres informations de `f` sur l’enveloppe. Sans lui, `ajouter.__name__` vaudrait `"enveloppe"`.',
          verify: { expect: 'ajouter' },
        },
        {
          id: 'py-8-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def compter(f):
                def enveloppe(*args):
                    enveloppe.appels += 1
                    return f(*args)
                enveloppe.appels = 0
                return enveloppe


            @compter
            def bonjour():
                return "salut"


            bonjour()
            bonjour()
            bonjour()
            print(bonjour.appels)
          `,
          answer: ['3'],
          explain: 'Une fonction est un objet : on peut lui accrocher un attribut. Ici, `appels` vit sur l’enveloppe, qui a remplacé `bonjour`, et chaque appel l’incrémente.',
          verify: { expect: '3' },
        },
        {
          id: 'py-8-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def enregistrer(f):
                print("enregistré :", f.__name__)
                return f


            @enregistrer
            def danser():
                print("je danse")


            print("début")
            danser()
          `,
          choices: ['enregistré : danser\ndébut\nje danse', 'début\nenregistré : danser\nje danse', 'début\nje danse', 'début\nenregistré : danser'], answer: 0,
          explain: 'Un décorateur s’exécute **au moment de la définition** de la fonction, pas à chaque appel. Ce décorateur-là renvoie la fonction intacte : l’appel affiche simplement `je danse`.',
          verify: { expect: 'enregistré : danser\ndébut\nje danse' },
        },
        {
          id: 'py-8-2-g', type: 'choice',
          prompt: '`@deco` placé au-dessus de `def f(): …` est équivalent à…',
          choices: ['`f = deco(f)`', '`deco = f(deco)`', '`f = deco`', '`f = f(deco)`'], answer: 0,
          explain: 'Python définit d’abord `f`, puis la passe au décorateur et recolle l’étiquette `f` sur ce qu’il renvoie. Le `@` n’est qu’un raccourci d’écriture.',
          verify: {
            program: py`
              def deco(f):
                  return lambda: "décoré"


              def f():
                  return "brut"


              f = deco(f)
              print(f())
            `,
            expect: 'décoré',
          },
        },
      ],
    },
    {
      id: '8-3',
      name: 'Références et mutabilité',
      goal: 4,
      monsters: ['py_default', 'py_late', 'py_default'],
      lesson: [
        {
          text: 'En Python, une variable est une **étiquette** sur un objet. `==` compare les **valeurs**, `is` vérifie qu’il s’agit du **même objet**. `id()` donne l’identité d’un objet.',
          code: py`
            a = [1, 2]
            b = [1, 2]
            c = a
            print(a == b, a is b)
            print(a is c, id(a) == id(c))
          `,
          out: 'True False\nTrue True',
        },
        {
          text: 'Passer une liste à une fonction ne la copie pas : la fonction reçoit **une étiquette de plus** sur le même objet. Si elle le modifie, l’appelant le voit.',
          code: py`
            def ajouter_banane(panier):
                panier.append("banane")


            mon_panier = ["kiwi"]
            ajouter_banane(mon_panier)
            print(mon_panier)
          `,
          out: "['kiwi', 'banane']",
        },
        {
          text: 'Le piège de la grille : `[[0] * 3] * 3` répète **trois fois la même** ligne ! Modifier une case modifie toute la colonne. Une compréhension, elle, crée de vraies lignes distinctes.',
          code: py`
            grille = [[0] * 3] * 3
            grille[0][0] = 9
            print(grille)
            bonne = [[0] * 3 for _ in range(3)]
            bonne[0][0] = 9
            print(bonne)
          `,
          out: '[[9, 0, 0], [9, 0, 0], [9, 0, 0]]\n[[9, 0, 0], [0, 0, 0], [0, 0, 0]]',
        },
        {
          text: '`copy()` ou `[:]` font une copie **superficielle** : les listes imbriquées restent partagées. `copy.deepcopy` copie tout, en profondeur.',
          code: py`
            import copy

            sac = [["corde"], ["carte"]]
            surface = sac.copy()
            profond = copy.deepcopy(sac)
            sac[0].append("noeud")
            print(surface[0], profond[0])
          `,
          out: "['corde', 'noeud'] ['corde']",
        },
      ],
      questions: [
        {
          id: 'py-8-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = [1, 2, 3]
            y = x
            y += [4]
            print(x)
          `,
          choices: ['[1, 2, 3, 4]', '[1, 2, 3]', '[4]', '[1, 2, 3, [4]]'], answer: 0,
          explain: 'Sur une liste, `+=` modifie l’objet **sur place** (comme `extend`). `x` et `y` désignent la même liste : `x` voit l’ajout.',
          verify: { expect: '[1, 2, 3, 4]' },
        },
        {
          id: 'py-8-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = (1, 2)
            b = a
            b += (3,)
            print(a, b)
          `,
          choices: ['(1, 2) (1, 2, 3)', '(1, 2, 3) (1, 2, 3)', '(1, 2) (1, 2)', '(1, 2, 3) (1, 2)'], answer: 0,
          explain: 'Un tuple est immuable : `b += (3,)` ne peut pas le modifier, il fabrique un **nouveau** tuple et recolle l’étiquette `b` dessus. `a` n’a pas bougé. Compare avec la liste de la question précédente !',
          verify: { expect: '(1, 2) (1, 2, 3)' },
        },
        {
          id: 'py-8-3-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `.X` puis `..`, mais il affiche deux fois `.X`. Quelle ligne est fautive ?',
          code: py`
            plateau = [["."] * 2] * 2
            plateau[0][1] = "X"
            for ligne in plateau:
                print("".join(ligne))
          `,
          answer: 1,
          explain: '`[ligne] * 2` répète **la même** liste deux fois : les deux lignes du plateau sont un seul et même objet. Une compréhension crée des lignes distinctes : `[["."] * 2 for _ in range(2)]`.',
          verify: { fix: 'plateau = [["."] * 2 for _ in range(2)]', expect: '.X\n..' },
        },
        {
          id: 'py-8-3-d', type: 'fill',
          prompt: 'Complète pour afficher `[1] [1, 2]`.',
          code: py`
            import copy

            a = [[1]]
            b = copy.___(a)
            a[0].append(2)
            print(b[0], a[0])
          `,
          choices: ['deepcopy', 'copy', 'replace', 'clone'], answer: 0,
          explain: 'Seule la copie **profonde** duplique aussi la liste intérieure. Avec `copy.copy`, `b[0]` et `a[0]` resteraient le même objet, et on verrait `[1, 2]` deux fois.',
          verify: { expect: '[1] [1, 2]' },
        },
        {
          id: 'py-8-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def vider(liste):
                liste = []


            nombres = [1, 2, 3]
            vider(nombres)
            print(len(nombres))
          `,
          answer: ['3'],
          explain: '`liste = []` recolle seulement l’étiquette **locale** `liste` sur une nouvelle liste vide. L’objet d’origine n’est pas touché. Pour le vider vraiment : `liste.clear()`.',
          verify: { expect: '3' },
        },
        {
          id: 'py-8-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def f(liste):
                liste.append(0)
                liste = [9]
                liste.append(1)


            n = [5]
            f(n)
            print(n)
          `,
          choices: ['[5, 0]', '[9, 1]', '[5]', '[5, 0, 1]'], answer: 0,
          explain: 'Le premier `append` modifie la liste de l’appelant. Puis `liste = [9]` décolle l’étiquette locale vers une nouvelle liste : le second `append` ne concerne plus `n`.',
          verify: { expect: '[5, 0]' },
        },
        {
          id: 'py-8-3-g', type: 'choice',
          prompt: 'Quelle est la différence entre `a == b` et `a is b` ?',
          choices: [
            '`==` compare les valeurs, `is` vérifie que c’est le même objet',
            'Aucune : ce sont deux façons d’écrire la même chose',
            '`is` compare les valeurs, `==` vérifie que c’est le même objet',
            '`is` ne marche que sur les nombres',
          ],
          answer: 0,
          explain: 'Deux listes peuvent avoir le même contenu (`==` vrai) tout en étant deux objets distincts (`is` faux). On réserve `is` aux singletons comme `None`.',
          verify: { program: 'a = [1]\nb = [1]\nprint(a == b, a is b)', expect: 'True False' },
        },
      ],
    },
    {
      id: '8-4',
      name: 'Les pièges de l’interpréteur',
      goal: 4,
      monsters: ['py_late', 'py_deco', 'py_late'],
      lesson: [
        {
          text: 'Premier piège : les nombres à virgule sont stockés en **binaire**, où `0.1` ne tombe pas juste. On ne compare donc jamais deux `float` avec `==`, mais avec une tolérance (`math.isclose`).',
          code: py`
            import math

            print(0.1 + 0.2)
            print(0.1 + 0.2 == 0.3)
            print(math.isclose(0.1 + 0.2, 0.3))
          `,
          out: '0.30000000000000004\nFalse\nTrue',
        },
        {
          text: 'Deuxième piège : `round` arrondit les « .5 » vers le nombre **pair** le plus proche (l’arrondi du banquier). Ça évite d’accumuler des erreurs… mais ça surprend !',
          code: py`
            print(round(0.5), round(1.5), round(2.5))
          `,
          out: '0 2 2',
        },
        {
          text: 'Troisième piège : une fermeture capture la **variable**, pas sa valeur. Des fonctions créées dans une boucle voient toutes sa **dernière** valeur… sauf si on la fige avec un paramètre par défaut.',
          code: py`
            fonctions = [lambda: i for i in range(3)]
            print([f() for f in fonctions])
            figees = [lambda i=i: i for i in range(3)]
            print([f() for f in figees])
          `,
          out: '[2, 2, 2]\n[0, 1, 2]',
        },
        {
          text: 'Quatrième piège : retirer des éléments d’une liste **pendant** qu’on la parcourt fait sauter des éléments. On parcourt une copie, ou on construit une nouvelle liste.',
          code: py`
            n = [1, 2, 2, 3]
            for x in n:
                if x == 2:
                    n.remove(x)
            print(n)
            print([x for x in [1, 2, 2, 3] if x != 2])
          `,
          out: '[1, 2, 3]\n[1, 3]',
        },
      ],
      questions: [
        {
          id: 'py-8-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(round(3.5), round(4.5))
          `,
          choices: ['4 4', '4 5', '3 4', '3 5'], answer: 0,
          explain: 'Arrondi du banquier : un « .5 » part vers le nombre **pair**. 3,5 devient 4… et 4,5 devient aussi 4 !',
          verify: { expect: '4 4' },
        },
        {
          id: 'py-8-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            actions = []
            for nom in ["Ada", "Bo"]:
                actions.append(lambda: "Salut " + nom)
            print(actions[0]())
          `,
          choices: ['Salut Bo', 'Salut Ada', 'Salut nom', 'Salut Ada Bo'], answer: 0,
          explain: 'La lambda ne lit `nom` qu’au moment **où on l’appelle**. À ce moment-là, la boucle est finie et `nom` vaut `"Bo"`. C’est le piège de la liaison tardive.',
          verify: { expect: 'Salut Bo' },
        },
        {
          id: 'py-8-4-c', type: 'bug',
          prompt: 'Ce programme devrait compter 10 pas de 0.1… mais il ne s’arrête jamais. Quelle ligne est fautive ?',
          code: py`
            x = 0.0
            pas = 0
            while x != 1.0:
                x += 0.1
                pas += 1
            print(pas)
          `,
          answer: 3,
          explain: 'Après dix ajouts de 0.1, `x` vaut 0.9999999999999999, pas exactement 1.0 : la condition `x != 1.0` reste vraie pour toujours. Avec des `float`, on compare avec `<` (ou `math.isclose`), jamais avec `==` ou `!=`.',
          verify: { fix: 'while x < 0.99:', expect: '10' },
        },
        {
          id: 'py-8-4-d', type: 'fill',
          prompt: 'Complète pour afficher `[0, 1, 2]`.',
          code: py`
            f = [lambda ___: i for i in range(3)]
            print([g() for g in f])
          `,
          choices: ['i=i', 'i', 'x=0', '*args'], answer: 0,
          explain: 'Un paramètre par défaut est évalué **à la création** de la lambda : `i=i` fige la valeur de `i` à ce moment-là. Sans ça, les trois lambdas liraient la dernière valeur, 2.',
          verify: { expect: '[0, 1, 2]' },
        },
        {
          id: 'py-8-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            n = [1, 2, 3, 4]
            for x in n:
                n.remove(x)
            print(n)
          `,
          answer: ['[2, 4]'],
          explain: 'La boucle avance d’un indice à chaque tour, mais chaque `remove` décale la liste vers la gauche : un élément sur deux est **sauté**. On retire 1 et 3, il reste `[2, 4]`.',
          verify: { expect: '[2, 4]' },
        },
        {
          id: 'py-8-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(True == False is False)
            print((True == False) is False)
          `,
          choices: ['False\nTrue', 'True\nTrue', 'False\nFalse', 'True\nFalse'], answer: 0,
          explain: '`is` est un opérateur de comparaison, donc il **s’enchaîne** comme `<` : la première ligne signifie `True == False and False is False`, ce qui est faux. Avec les parenthèses, on obtient `False is False` : vrai. (Comparer à `True` avec `==` est d’ailleurs **hors PEP 8**.)',
          verify: { expect: 'False\nTrue' },
        },
        {
          id: 'py-8-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(-7 % 3, int(-3.7))
          `,
          choices: ['2 -3', '-1 -3', '-1 -4', '2 -4'], answer: 0,
          explain: 'En Python, le reste `%` a toujours le signe du **diviseur** : −7 = 3 × (−3) + 2, donc 2 (en C, ce serait −1). Et `int()` tronque vers zéro : −3,7 devient −3.',
          verify: { expect: '2 -3' },
        },
      ],
    },
    {
      id: '8-B',
      name: 'Le Verrou Global',
      goal: 8,
      monsters: ['py_gil'],
      boss: {
        taunt: [
          '… CLIC. … CLAC. … Je suis **LE VERROU GLOBAL**.',
          'Je ne laisse passer **qu’un seul fil à la fois**. Tous les pièges de l’interpréteur m’obéissent : références partagées, itérateurs épuisés, fermetures tardives… Jamais tu n’atteindras la tablette du Zen !',
        ],
        defeat: ['Impossible… mon verrou… se déverrouille…', 'La tablette… est à toi… « Simple vaut mieux que compliqué »… CLIC.'],
      },
      lesson: [
        {
          text: 'Le Verrou Global, c’est le **GIL** : dans CPython, l’interpréteur officiel, un seul fil d’exécution fait tourner du code Python à la fois. Pour calculer vraiment en parallèle, on lance plutôt plusieurs **processus**. (Les versions récentes proposent même un mode expérimental sans GIL !)',
          code: py`
            import threading

            resultats = []


            def travailler(n):
                resultats.append(n * n)


            fils = [threading.Thread(target=travailler, args=(i,)) for i in range(3)]
            for f in fils:
                f.start()
            for f in fils:
                f.join()
            print(sorted(resultats))
          `,
          out: '[0, 1, 4]',
        },
        {
          text: 'Révisons les grands pièges : itérateurs épuisés, valeurs par défaut mutables, fermetures tardives, références partagées. À chaque fois, la question est la même : **quel objet** est réellement manipulé, et **quand** ?',
          code: py`
            def piege(x, liste=[]):
                liste.append(x)
                return liste


            print(piege(1), piege(2))
          `,
          out: '[1, 2] [1, 2]',
        },
        {
          text: 'Et pour finir, la sagesse gravée sur la tablette : tape `import this` dans un interpréteur Python. « Beau vaut mieux que laid. Explicite vaut mieux qu’implicite. Simple vaut mieux que compliqué. » Courage, explorateur : c’est le dernier combat !',
          code: py`
            import this
          `,
        },
      ],
      questions: [
        {
          id: 'py-8-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def ajouter(x, sac=[]):
                sac.append(x)
                return sac


            a = ajouter(1)
            b = ajouter(2)
            print(a is b, a)
          `,
          choices: ['True [1, 2]', 'False [1]', 'True [1]', 'False [1, 2]'], answer: 0,
          explain: 'Les deux appels renvoient **la même** liste par défaut : `a` et `b` sont un seul objet, qui contient maintenant 1 et 2.',
          verify: { expect: 'True [1, 2]' },
        },
        {
          id: 'py-8-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            g = (n for n in range(5))
            print(3 in g, 2 in g)
          `,
          choices: ['True False', 'True True', 'False False', 'False True'], answer: 0,
          explain: 'Pour répondre à `3 in g`, Python **consomme** le générateur jusqu’à trouver 3 : 0, 1, 2 et 3 sont partis. Il ne reste que 4, donc `2 in g` est faux.',
          verify: { expect: 'True False' },
        },
        {
          id: 'py-8-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `[0, 10, 20]`, mais il affiche `[20, 20, 20]`. Quelle ligne est fautive ?',
          code: py`
            boutons = []
            for i in range(3):
                boutons.append(lambda: i * 10)
            print([b() for b in boutons])
          `,
          answer: 3,
          explain: 'Liaison tardive : les trois lambdas lisent `i` au moment de l’appel, quand il vaut 2. On fige la valeur avec un paramètre par défaut : `lambda i=i: i * 10`.',
          verify: { fix: '    boutons.append(lambda i=i: i * 10)', expect: '[0, 10, 20]' },
        },
        {
          id: 'py-8-b-d', type: 'fill',
          prompt: 'Complète pour afficher `True`.',
          code: py`
            a = [1, 2]
            b = a
            print(a ___ b)
          `,
          choices: ['is', 'is not', '!=', 'in'], answer: 0,
          explain: '`b = a` ne copie rien : les deux noms désignent **le même** objet, donc `a is b` est vrai. `a in b` chercherait la liste `[1, 2]` **parmi** les éléments de `b` : faux.',
          verify: { expect: 'True' },
        },
        {
          id: 'py-8-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            x = [[]] * 3
            x[0].append(1)
            print(sum(len(ligne) for ligne in x))
          `,
          answer: ['3'],
          explain: 'Les trois cases de `x` sont **la même** liste vide. Y ajouter 1 une seule fois la fait apparaître trois fois : 1 + 1 + 1 = 3.',
          verify: { expect: '3' },
        },
        {
          id: 'py-8-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def compteur():
                n = 0

                def suivant():
                    nonlocal n
                    n += 1
                    return n
                return suivant


            a = compteur()
            b = compteur()
            a()
            a()
            print(a(), b())
          `,
          choices: ['3 1', '3 3', '1 1', '4 2'], answer: 0,
          explain: 'Chaque appel à `compteur()` crée un **nouveau** `n`, capturé par sa propre fermeture. `a` en est à 3, `b` démarre à 1.',
          verify: { expect: '3 1' },
        },
        {
          id: 'py-8-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            original = {"sac": ["corde"]}
            copie = original.copy()
            copie["sac"].append("carte")
            copie["eau"] = 2
            print(len(original["sac"]), len(original))
          `,
          choices: ['2 1', '1 1', '2 2', '1 2'], answer: 0,
          explain: 'Copie **superficielle** : `copie` est un nouveau dictionnaire (ajouter `"eau"` ne touche pas `original`), mais la liste rangée sous `"sac"` est partagée par les deux.',
          verify: { expect: '2 1' },
        },
        {
          id: 'py-8-b-h', type: 'bug',
          prompt: 'On voulait garder seulement les notes ≥ 10, `[15]`, mais le programme affiche `[8, 15]`. Quelle ligne est fautive ?',
          code: py`
            notes = [4, 8, 15, 3]
            for n in notes:
                if n < 10:
                    notes.remove(n)
            print(notes)
          `,
          answer: 2,
          explain: 'Retirer `4` décale toute la liste : la boucle saute `8` et passe directement à `15`. On parcourt une **copie** (`notes[:]`) pendant qu’on modifie l’original… ou mieux : `notes = [n for n in notes if n >= 10]`.',
          verify: { fix: 'for n in notes[:]:', expect: '[15]' },
        },
        {
          id: 'py-8-b-i', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            total = 0.0
            for _ in range(10):
                total += 0.1
            print(total == 1.0, round(total, 2) == 1.0)
          `,
          choices: ['False True', 'True True', 'False False', 'True False'], answer: 0,
          explain: 'Dix ajouts de 0.1 en binaire donnent 0.9999999999999999 : pas exactement 1.0. Arrondi à deux décimales, en revanche, on retombe bien sur 1.0. (Depuis Python 3.12, `sum()` compense ces petites erreurs… mais pas une simple boucle !)',
          verify: { expect: 'False True' },
        },
        {
          id: 'py-8-b-j', type: 'choice',
          prompt: 'Que garantit le GIL (le Verrou Global) de CPython ?',
          choices: [
            'Qu’un seul fil d’exécution fait tourner du code Python à la fois',
            'Que les programmes Python ne plantent jamais',
            'Que les variables globales sont protégées en écriture',
            'Que les boucles s’exécutent en parallèle sur tous les cœurs',
          ],
          answer: 0,
          explain: 'Le GIL protège l’interpréteur lui-même : même avec plusieurs fils, un seul exécute du code Python à un instant donné. C’est pourquoi on utilise des **processus** pour accélérer les calculs lourds.',
        },
      ],
    },
  ],
};
