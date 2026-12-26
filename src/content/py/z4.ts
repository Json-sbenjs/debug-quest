// JOUR 4 — Village des Dictionnaires : chaînes, dictionnaires, ensembles, compréhensions.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z4: Zone = {
  id: 4,
  name: 'Village des Dictionnaires',
  short: 'dicos',
  tag: 'JOUR 4',
  biome: 'village',
  intro: 'Quatrième étape : le **Village des Dictionnaires**, perché dans les arbres. Chaque hutte a son nom, chaque nom a sa valeur. Demande la bonne **clé**… sinon, gare à la `KeyError` !',
  levels: [
    {
      id: '4-1',
      name: 'Les chaînes du village',
      goal: 4,
      monsters: ['py_immut', 'py_key', 'py_immut'],
      lesson: [
        {
          text: 'Une chaîne a plein de **méthodes** : `upper()`, `lower()`, `strip()` (qui enlève les espaces aux bords), `replace()`… Toutes renvoient une **nouvelle** chaîne : une chaîne est **immuable**.',
          code: py`
            cri = "  Hou Hou  "
            print(cri.strip())
            print(cri.upper().strip())
            print(cri.replace("Hou", "Ha"))
            print(cri)
          `,
          out: 'Hou Hou\nHOU HOU\n  Ha Ha  \n  Hou Hou',
        },
        {
          text: '`split()` découpe une chaîne en liste (sur les espaces, par défaut), et `"sep".join(liste)` fait l’inverse : il recolle les morceaux avec un séparateur.',
          code: py`
            mots = "singe toucan jaguar".split()
            print(mots)
            print(" - ".join(mots))
            print("a,b,c".split(","))
          `,
          out: "['singe', 'toucan', 'jaguar']\nsinge - toucan - jaguar\n['a', 'b', 'c']",
        },
        {
          text: 'Pour chercher : `find` donne la position (ou −1), `count` compte, `startswith` et `endswith` testent le début et la fin. Et comme une chaîne est immuable, `s[0] = "X"` lève une `TypeError`.',
          code: py`
            s = "bananier"
            print(s.find("na"), s.find("z"))
            print(s.count("a"))
            print(s.startswith("ban"), s.endswith("x"))
          `,
          out: '2 -1\n2\nTrue False',
        },
        {
          text: 'Les f-strings savent aussi aligner : `<` à gauche, `>` à droite, `^` au centre, avec le caractère de remplissage de ton choix.',
          code: py`
            nom = "ara"
            print(f"[{nom:<6}]")
            print(f"[{nom:>6}]")
            print(f"[{nom:*^7}]")
          `,
          out: '[ara   ]\n[   ara]\n[**ara**]',
        },
      ],
      questions: [
        {
          id: 'py-4-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            s = "Jungle"
            print(s.upper(), s.lower())
          `,
          choices: ['JUNGLE jungle', 'Jungle jungle', 'JUNGLE JUNGLE', 'jUNGLE jungle'], answer: 0,
          explain: '`upper()` met tout en majuscules, `lower()` tout en minuscules. Chacune renvoie une nouvelle chaîne : `s` lui-même ne change pas.',
          verify: { expect: 'JUNGLE jungle' },
        },
        {
          id: 'py-4-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            phrase = "le jaguar dort sous la lune"
            print(len(phrase.split()))
          `,
          choices: ['6', '27', '5', '1'], answer: 0,
          explain: '`split()` découpe sur les espaces et renvoie une liste de **mots** : `le`, `jaguar`, `dort`, `sous`, `la`, `lune`. `len` compte donc 6 éléments, pas 27 caractères.',
          verify: { expect: '6' },
        },
        {
          id: 'py-4-1-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            mot = "jaguar"
            mot[0] = "J"
            print(mot)
          `,
          answer: 2,
          explain: 'Une chaîne est **immuable** : on ne peut pas changer une de ses lettres. On fabrique une nouvelle chaîne : `"J" + mot[1:]`, ou plus simplement `mot.capitalize()`.',
          verify: { raises: "TypeError: 'str' object does not support item assignment", fix: 'mot = "J" + mot[1:]', expect: 'Jaguar' },
        },
        {
          id: 'py-4-1-d', type: 'fill',
          prompt: 'Complète pour afficher `a-b-c`.',
          code: py`
            lettres = ["a", "b", "c"]
            print(___.join(lettres))
          `,
          choices: ['"-"', '" - "', '""', '"a-b-c"'], answer: 0,
          explain: 'C’est le **séparateur** qui appelle `join` : `"-".join(lettres)` colle les éléments avec un tiret entre chacun. Avec `""`, on obtiendrait `abc`.',
          verify: { expect: 'a-b-c' },
        },
        {
          id: 'py-4-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print("  ara  ".strip() + "!")
          `,
          answer: ['ara!'],
          explain: '`strip()` enlève les espaces au **début** et à la **fin** de la chaîne (pas au milieu). Il reste `ara`, auquel on colle `!`.',
          verify: { expect: 'ara!' },
        },
        {
          id: 'py-4-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            cri = "hou"
            cri.upper()
            print(cri)
          `,
          choices: ['hou', 'HOU', 'Hou', 'None'], answer: 0,
          explain: '`upper()` ne modifie pas `cri` (une chaîne est immuable) : elle **renvoie** une nouvelle chaîne… que personne ne garde ici. Il faudrait écrire `cri = cri.upper()`.',
          verify: { expect: 'hou' },
        },
        {
          id: 'py-4-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            s = "cacao"
            print(s.find("a"), s.count("ca"))
          `,
          choices: ['1 2', '1 1', '2 2', '0 2'], answer: 0,
          explain: 'Le premier `a` est à l’indice 1. Et `"ca"` apparaît deux fois : au début (`ca`cao) et au milieu (ca`ca`o).',
          verify: { expect: '1 2' },
        },
      ],
    },
    {
      id: '4-2',
      name: 'Le dictionnaire du chef',
      goal: 4,
      monsters: ['py_key', 'py_set', 'py_key'],
      lesson: [
        {
          text: 'Un **dictionnaire** associe des **clés** à des **valeurs**, entre accolades. On lit une valeur grâce à sa clé, et on ajoute une entrée en affectant une nouvelle clé.',
          code: py`
            huttes = {"Coco": 3, "Monty": 7}
            print(huttes["Monty"])
            huttes["Ada"] = 12
            huttes["Coco"] = 4
            print(huttes)
          `,
          out: "7\n{'Coco': 4, 'Monty': 7, 'Ada': 12}",
        },
        {
          text: 'Une clé absente lève une `KeyError`. Pour l’éviter : tester avec `in`, ou utiliser `get`, qui renvoie `None` (ou la valeur par défaut qu’on lui donne) si la clé n’existe pas.',
          code: py`
            stock = {"mangue": 5}
            print("kiwi" in stock)
            print(stock.get("kiwi"))
            print(stock.get("kiwi", 0))
          `,
          out: 'False\nNone\n0',
        },
        {
          text: 'On parcourt un dictionnaire avec `keys()`, `values()` ou `items()` (les paires clé-valeur). Un dictionnaire garde l’**ordre d’insertion** de ses clés.',
          code: py`
            ages = {"Ada": 30, "Monty": 120}
            for nom, age in ages.items():
                print(nom, "a", age, "ans")
            print(list(ages.keys()))
            print(sum(ages.values()))
          `,
          out: "Ada a 30 ans\nMonty a 120 ans\n['Ada', 'Monty']\n150",
        },
        {
          text: '`del d[cle]` supprime une entrée, `pop(cle)` la supprime et renvoie sa valeur, `len()` compte les entrées. Les clés doivent être **immuables** : nombres, chaînes, tuples… mais pas des listes !',
          code: py`
            d = {"a": 1, "b": 2, "c": 3}
            del d["a"]
            x = d.pop("b")
            print(d, x, len(d))
          `,
          out: "{'c': 3} 2 1",
        },
      ],
      questions: [
        {
          id: 'py-4-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            fruits = {"mangue": 3, "kiwi": 5}
            fruits["mangue"] += 2
            print(fruits["mangue"])
          `,
          choices: ['5', '3', '2', 'mangue'], answer: 0,
          explain: '`fruits["mangue"]` vaut 3 ; `+= 2` remplace la valeur associée à cette clé par 5.',
          verify: { expect: '5' },
        },
        {
          id: 'py-4-2-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            stock = {"corde": 2, "gourde": 1}
            print(stock["corde"])
            print(stock["machette"])
          `,
          answer: 3,
          explain: 'La clé `"machette"` n’existe pas : `KeyError`. Pour une valeur par défaut, on utilise `stock.get("machette", 0)`, ou on teste d’abord avec `in`.',
          verify: { raises: "KeyError: 'machette'", fix: 'print(stock.get("machette", 0))', expect: '2\n0' },
        },
        {
          id: 'py-4-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            d = {"a": 1}
            print(d.get("b", "?"), d.get("a", "?"))
          `,
          choices: ['? 1', 'None 1', '? ?', '1 ?'], answer: 0,
          explain: '`get` renvoie la valeur par défaut (`"?"`) seulement si la clé **manque**. La clé `"a"` existe : on obtient sa vraie valeur, 1.',
          verify: { expect: '? 1' },
        },
        {
          id: 'py-4-2-d', type: 'fill',
          prompt: 'Complète pour afficher `Ada 30` puis `Monty 120`.',
          code: py`
            ages = {"Ada": 30, "Monty": 120}
            for nom, age in ages.___():
                print(nom, age)
          `,
          choices: ['items', 'keys', 'values', 'pairs'], answer: 0,
          explain: '`items()` donne les paires `(clé, valeur)`, qu’on déballe dans `nom` et `age`. `keys()` ou `values()` ne donnent qu’un élément par tour, et `pairs` n’existe pas.',
          verify: { expect: 'Ada 30\nMonty 120' },
        },
        {
          id: 'py-4-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            d = {"x": 1, "y": 2, "x": 3}
            print(len(d))
          `,
          answer: ['2'],
          explain: 'Une clé ne peut apparaître **qu’une fois** : le deuxième `"x"` remplace la valeur du premier. Le dictionnaire vaut `{"x": 3, "y": 2}`, il a 2 entrées.',
          verify: { expect: '2' },
        },
        {
          id: 'py-4-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            d = {"b": 1, "a": 2}
            d["c"] = 3
            d["b"] = 4
            print(list(d))
          `,
          choices: ["['b', 'a', 'c']", "['a', 'b', 'c']", "['a', 'c', 'b']", "['c', 'b', 'a']"], answer: 0,
          explain: 'Un dictionnaire garde l’**ordre d’insertion**, il ne trie rien. Changer la valeur de `"b"` ne le déplace pas. Et `list(d)` donne les clés.',
          verify: { expect: "['b', 'a', 'c']" },
        },
        {
          id: 'py-4-2-g', type: 'choice',
          prompt: 'Laquelle de ces valeurs est **interdite** comme clé de dictionnaire ?',
          choices: ['`[1, 2]`', '`(1, 2)`', '`"12"`', '`12`'], answer: 0,
          explain: 'Une clé doit être **hachable**, c’est-à-dire immuable. Une liste peut changer : Python la refuse (`TypeError: unhashable type: \'list\'`). Le tuple `(1, 2)`, lui, est accepté.',
          verify: { program: 'd = {[1, 2]: "x"}', raises: 'TypeError' },
        },
      ],
    },
    {
      id: '4-3',
      name: 'Les ensembles',
      goal: 4,
      monsters: ['py_set', 'py_compr', 'py_set'],
      lesson: [
        {
          text: 'Un **ensemble** (`set`) est une collection **sans doublons** et **sans ordre**. Idéal pour éliminer les répétitions, ou pour tester très vite si un élément est présent.',
          code: py`
            traces = ["singe", "tapir", "singe", "ara"]
            especes = set(traces)
            print(len(especes))
            print("tapir" in especes)
          `,
          out: '3\nTrue',
        },
        {
          text: 'On ajoute avec `add`, on retire avec `remove` (erreur si l’élément manque) ou `discard` (jamais d’erreur). Attention : `{}` crée un **dictionnaire** vide ! Un ensemble vide s’écrit `set()`.',
          code: py`
            s = {1, 2}
            s.add(3)
            s.add(2)
            s.discard(10)
            print(sorted(s))
            print(type({}), type(set()))
          `,
          out: "[1, 2, 3]\n<class 'dict'> <class 'set'>",
        },
        {
          text: 'Les opérations des maths : `|` (union), `&` (intersection), `-` (différence) et `^` (différence symétrique : dans l’un **ou** dans l’autre, mais pas dans les deux).',
          code: py`
            a = {1, 2, 3}
            b = {2, 3, 4}
            print(sorted(a | b))
            print(sorted(a & b))
            print(sorted(a - b), sorted(a ^ b))
          `,
          out: '[1, 2, 3, 4]\n[2, 3]\n[1] [1, 4]',
        },
        {
          text: 'Comme un ensemble n’a pas d’ordre, on n’y accède pas par indice : `s[0]` lève une `TypeError`. Pour un affichage stable, on le trie avec `sorted()`.',
          code: py`
            voyelles = set("jungle") & set("aeiouy")
            print(sorted(voyelles))
          `,
          out: "['e', 'u']",
        },
      ],
      questions: [
        {
          id: 'py-4-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(len(set("banana")))
          `,
          choices: ['3', '6', '2', '1'], answer: 0,
          explain: '`set("banana")` garde chaque lettre **une seule fois** : `b`, `a` et `n`. Il a donc 3 éléments.',
          verify: { expect: '3' },
        },
        {
          id: 'py-4-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = {1, 2, 3}
            b = {3, 4}
            print(sorted(a & b), sorted(a | b))
          `,
          choices: ['[3] [1, 2, 3, 4]', '[1, 2, 3, 4] [3]', '[3] [1, 2, 3, 3, 4]', '[] [1, 2, 3, 4]'], answer: 0,
          explain: '`&` garde les éléments **communs** (seulement 3), `|` réunit tout, **sans doublon** : 1, 2, 3, 4.',
          verify: { expect: '[3] [1, 2, 3, 4]' },
        },
        {
          id: 'py-4-3-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            vus = {}
            vus.add("ara")
            print(len(vus))
          `,
          answer: 1,
          explain: '`{}` ne crée pas un ensemble vide mais un **dictionnaire** vide, qui n’a pas de méthode `add`. Un ensemble vide s’écrit `set()`.',
          verify: { raises: "AttributeError: 'dict' object has no attribute 'add'", fix: 'vus = set()', expect: '1' },
        },
        {
          id: 'py-4-3-d', type: 'fill',
          prompt: 'Complète pour afficher `[1, 4]`, les éléments qui sont dans un seul des deux ensembles.',
          code: py`
            a = {1, 2, 3}
            b = {2, 3, 4}
            print(sorted(a ___ b))
          `,
          choices: ['^', '&', '|', '-'], answer: 0,
          explain: '`^` est la **différence symétrique** : ce qui est dans `a` ou dans `b`, mais pas dans les deux. `-` ne garderait que ce qui est dans `a` seulement : `[1]`.',
          verify: { expect: '[1, 4]' },
        },
        {
          id: 'py-4-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            s = {3, 1, 2}
            s.add(1)
            s.add(4)
            print(sum(s))
          `,
          answer: ['10'],
          explain: 'Ajouter 1 ne change rien : il y est déjà. Après l’ajout de 4, l’ensemble contient 1, 2, 3 et 4 : leur somme vaut 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-4-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            notes = [5, 3, 5, 1, 3]
            print(sorted(set(notes)))
          `,
          choices: ['[1, 3, 5]', '[1, 3, 3, 5, 5]', '[5, 3, 1]', '{1, 3, 5}'], answer: 0,
          explain: '`set` élimine les doublons, puis `sorted` renvoie une **liste** triée. C’est la façon classique de dédoublonner une liste.',
          verify: { expect: '[1, 3, 5]' },
        },
        {
          id: 'py-4-3-g', type: 'choice',
          prompt: 'Avec `s = {1, 2}`, que se passe-t-il quand on appelle `s.remove(5)` ?',
          choices: ['Une `KeyError`', 'Rien : 5 n’y était pas', 'Une `IndexError`', 'L’ensemble devient vide'], answer: 0,
          explain: '`remove` exige que l’élément soit présent, sinon il lève une `KeyError`. Pour retirer sans risque, on utilise `discard`, qui ne dit rien si l’élément manque.',
          verify: { program: 's = {1, 2}\ns.remove(5)', raises: 'KeyError: 5' },
        },
      ],
    },
    {
      id: '4-4',
      name: 'Compréhensions',
      goal: 4,
      monsters: ['py_compr', 'py_key', 'py_compr'],
      lesson: [
        {
          text: 'Une **compréhension de liste** fabrique une liste en une ligne : `[expression for x in séquence]`. C’est une boucle avec `append`, en plus court.',
          code: py`
            carres = [x * x for x in range(5)]
            print(carres)
            cris = [c.upper() for c in "ouh"]
            print(cris)
          `,
          out: "[0, 1, 4, 9, 16]\n['O', 'U', 'H']",
        },
        {
          text: 'On peut **filtrer** avec un `if` à la fin : seuls les éléments qui passent le test sont gardés.',
          code: py`
            pairs = [n for n in range(10) if n % 2 == 0]
            print(pairs)
            longs = [m for m in ["ara", "toucan", "kea"] if len(m) > 3]
            print(longs)
          `,
          out: "[0, 2, 4, 6, 8]\n['toucan']",
        },
        {
          text: 'Même principe pour les dictionnaires, `{cle: valeur for …}`, et pour les ensembles, `{expression for …}`.',
          code: py`
            tailles = {m: len(m) for m in ["ara", "toucan"]}
            print(tailles)
            initiales = {m[0] for m in ["ara", "aigle", "toucan"]}
            print(sorted(initiales))
          `,
          out: "{'ara': 3, 'toucan': 6}\n['a', 't']",
        },
        {
          text: 'Les compréhensions s’imbriquent, dans l’ordre des boucles qu’on écrirait. Mais si ça devient illisible, une vraie boucle vaut mieux : « La lisibilité compte », dit le Zen de Python.',
          code: py`
            paires = [(x, y) for x in range(2) for y in "ab"]
            print(paires)
          `,
          out: "[(0, 'a'), (0, 'b'), (1, 'a'), (1, 'b')]",
        },
      ],
      questions: [
        {
          id: 'py-4-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print([n * 2 for n in [1, 2, 3]])
          `,
          choices: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '[1, 2, 3]', '12'], answer: 0,
          explain: 'La compréhension applique `n * 2` à **chaque** élément et range les résultats dans une nouvelle liste.',
          verify: { expect: '[2, 4, 6]' },
        },
        {
          id: 'py-4-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print([x for x in range(10) if x % 3 == 0])
          `,
          choices: ['[0, 3, 6, 9]', '[3, 6, 9]', '[0, 3, 6]', '[1, 4, 7]'], answer: 0,
          explain: 'Le filtre garde les multiples de 3 entre 0 et 9. N’oublie pas 0 : `0 % 3` vaut 0 !',
          verify: { expect: '[0, 3, 6, 9]' },
        },
        {
          id: 'py-4-4-c', type: 'fill',
          prompt: "Complète pour afficher `{'a': 1, 'b': 2}`.",
          code: py`
            lettres = ["a", "b"]
            print({c: i + 1 for i, c in ___(lettres)})
          `,
          choices: ['enumerate', 'zip', 'range', 'list'], answer: 0,
          explain: '`enumerate` donne les paires `(indice, lettre)` : (0, a) puis (1, b). La compréhension de dictionnaire associe chaque lettre à `i + 1`.',
          verify: { expect: "{'a': 1, 'b': 2}" },
        },
        {
          id: 'py-4-4-d', type: 'bug',
          prompt: 'Ce programme devrait afficher les carrés des nombres **pairs**, `[4, 16]`. Quelle ligne est fautive ?',
          code: py`
            nombres = [1, 2, 3, 4]
            carres = [n * n for n in nombres if n % 2 == 1]
            print(carres)
          `,
          answer: 2,
          explain: '`n % 2 == 1` sélectionne les nombres **impairs** : on obtient `[1, 9]`. Un nombre pair a un reste nul : `n % 2 == 0`.',
          verify: { fix: 'carres = [n * n for n in nombres if n % 2 == 0]', expect: '[4, 16]' },
        },
        {
          id: 'py-4-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print(sum([len(m) for m in ["ara", "kea", "toucan"]]))
          `,
          answer: ['12'],
          explain: 'La compréhension donne les longueurs `[3, 3, 6]`, et `sum` les additionne : 12.',
          verify: { expect: '12' },
        },
        {
          id: 'py-4-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            s = {x % 3 for x in range(10)}
            print(sorted(s))
          `,
          choices: ['[0, 1, 2]', '[0, 1, 2, 0, 1, 2, 0, 1, 2, 0]', '[0, 3, 6, 9]', '[1, 2]'], answer: 0,
          explain: 'Avec des accolades, c’est une compréhension d’**ensemble** : les restes 0, 1 et 2 reviennent plusieurs fois, mais ne sont gardés qu’une fois chacun.',
          verify: { expect: '[0, 1, 2]' },
        },
        {
          id: 'py-4-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            m = [[1, 2], [3, 4]]
            print([x for ligne in m for x in ligne])
          `,
          choices: ['[1, 2, 3, 4]', '[[1, 2], [3, 4]]', '[1, 3, 2, 4]', '[4, 3, 2, 1]'], answer: 0,
          explain: 'Les deux `for` se lisent dans l’ordre des boucles imbriquées : pour chaque ligne, puis pour chaque élément de la ligne. On « aplatit » ainsi la grille.',
          verify: { expect: '[1, 2, 3, 4]' },
        },
      ],
    },
    {
      id: '4-B',
      name: 'Le Totem des Clés',
      goal: 6,
      monsters: ['py_dict'],
      boss: {
        taunt: [
          'Ohé, étranger ! Je suis le **GRAND TOTEM DES CLÉS** !',
          'Chacun de mes visages garde un secret. Prononce la bonne clé et il te répondra… Demande une clé qui n’existe pas, et c’est la `KeyError` !',
        ],
        defeat: ['Mes visages… se fissurent… toutes mes clés… tombent…', 'Tu connais les clés et les valeurs… Les ruines t’attendent… et leurs fonctions oubliées…'],
      },
      lesson: [
        {
          text: 'Le Totem garde des dictionnaires imbriqués : on enchaîne les crochets pour descendre, `d["a"]["b"]`. Et `setdefault` crée une entrée seulement si elle manque.',
          code: py`
            village = {"huttes": {"Coco": 3}}
            print(village["huttes"]["Coco"])
            village.setdefault("puits", 1)
            village.setdefault("puits", 5)
            print(village["puits"])
          `,
          out: '3\n1',
        },
        {
          text: 'Pour **compter** des éléments, le motif classique : `d[x] = d.get(x, 0) + 1`.',
          code: py`
            compte = {}
            for fruit in ["kiwi", "mangue", "kiwi"]:
                compte[fruit] = compte.get(fruit, 0) + 1
            print(compte)
          `,
          out: "{'kiwi': 2, 'mangue': 1}",
        },
        {
          text: 'Dernier conseil : on ne change pas la **taille** d’un dictionnaire pendant qu’on le parcourt (`RuntimeError`). On parcourt plutôt une copie de ses clés : `for k in list(d):`.',
          code: py`
            d = {"a": 1, "b": 0, "c": 2}
            for k in list(d):
                if d[k] == 0:
                    del d[k]
            print(d)
          `,
          out: "{'a': 1, 'c': 2}",
        },
      ],
      questions: [
        {
          id: 'py-4-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            d = {"x": [1, 2], "y": [3]}
            d["x"].append(9)
            print(len(d["x"]) + len(d))
          `,
          choices: ['5', '4', '3', '6'], answer: 0,
          explain: 'La liste rangée sous `"x"` passe à 3 éléments. Le dictionnaire, lui, a toujours 2 clés : 3 + 2 = 5.',
          verify: { expect: '5' },
        },
        {
          id: 'py-4-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            mots = "le singe et le toucan".split()
            compte = {}
            for m in mots:
                compte[m] = compte.get(m, 0) + 1
            print(compte["le"], len(compte))
          `,
          choices: ['2 4', '2 5', '1 4', '2 3'], answer: 0,
          explain: '`"le"` apparaît deux fois. Il y a 5 mots, mais seulement 4 **différents** (`le`, `singe`, `et`, `toucan`) : le dictionnaire a 4 clés.',
          verify: { expect: '2 4' },
        },
        {
          id: 'py-4-b-c', type: 'bug',
          prompt: 'Ce programme plante pendant le nettoyage du stock. Quelle ligne faut-il corriger ?',
          code: py`
            stock = {"kiwi": 0, "mangue": 4, "goyave": 0}
            for fruit in stock:
                if stock[fruit] == 0:
                    del stock[fruit]
            print(stock)
          `,
          answer: 2,
          explain: 'On ne peut pas supprimer des clés d’un dictionnaire **pendant** qu’on le parcourt : `RuntimeError`. La solution : parcourir une copie des clés, `for fruit in list(stock):`.',
          verify: { raises: 'RuntimeError: dictionary changed size during iteration', fix: 'for fruit in list(stock):', expect: "{'mangue': 4}" },
        },
        {
          id: 'py-4-b-d', type: 'fill',
          prompt: "Complète pour afficher `{'kiwi': 3}`.",
          code: py`
            prix = {"kiwi": 2, "mangue": 5}
            moins_chers = {f: p + 1 for f, p in prix.items() if p ___ 3}
            print(moins_chers)
          `,
          choices: ['<', '>', '==', '>='], answer: 0,
          explain: 'Seul le kiwi (2) passe le filtre `p < 3`, et la compréhension lui associe `p + 1`, soit 3.',
          verify: { expect: "{'kiwi': 3}" },
        },
        {
          id: 'py-4-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            d = {1: "a", 2: "b"}
            inverse = {v: k for k, v in d.items()}
            print(inverse["b"])
          `,
          answer: ['2'],
          explain: 'La compréhension échange clés et valeurs : `inverse` vaut `{"a": 1, "b": 2}`. La clé `"b"` donne donc 2.',
          verify: { expect: '2' },
        },
        {
          id: 'py-4-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            s = "ara"
            print(s * 2 == "araara", s[::-1] == s)
          `,
          choices: ['True True', 'True False', 'False True', 'False False'], answer: 0,
          explain: '`"ara" * 2` vaut bien `"araara"`. Et `"ara"` se lit pareil dans les deux sens : c’est un **palindrome**, donc `s[::-1] == s`.',
          verify: { expect: 'True True' },
        },
        {
          id: 'py-4-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = {"x": 1, "y": 2}
            b = {"y": 3, "z": 4}
            a.update(b)
            print(a)
          `,
          choices: ["{'x': 1, 'y': 3, 'z': 4}", "{'x': 1, 'y': 2, 'z': 4}", "{'x': 1, 'y': 2, 'y': 3, 'z': 4}", "{'y': 3, 'z': 4}"], answer: 0,
          explain: '`update` ajoute les entrées de `b` dans `a`. Pour une clé commune (`"y"`), c’est la valeur de `b` qui gagne. Et une clé n’apparaît jamais deux fois.',
          verify: { expect: "{'x': 1, 'y': 3, 'z': 4}" },
        },
        {
          id: 'py-4-b-h', type: 'choice',
          prompt: 'Que renvoie `{"a": 1}.get("b")` ?',
          choices: ['`None`', 'Une `KeyError`', '`0`', '`""`'], answer: 0,
          explain: 'Sans valeur par défaut, `get` renvoie `None` quand la clé manque. C’est justement son intérêt : il ne lève jamais de `KeyError`.',
          verify: { program: 'print({"a": 1}.get("b"))', expect: 'None' },
        },
      ],
    },
  ],
};
