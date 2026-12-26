// JOUR 3 — Canopée des Listes : listes, tranches, parcours, tuples.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z3: Zone = {
  id: 3,
  name: 'Canopée des Listes',
  short: 'listes',
  tag: 'JOUR 3',
  biome: 'canopy',
  intro: 'Troisième étape : la **Canopée des Listes**, tout là-haut, de branche en branche. Ici, chaque chose a sa place, numérotée à partir de **zéro**. Un indice de trop… et c’est la chute !',
  levels: [
    {
      id: '3-1',
      name: 'De branche en branche',
      goal: 4,
      monsters: ['py_index', 'py_sort', 'py_index'],
      lesson: [
        {
          text: 'Une **liste** range plusieurs valeurs dans l’ordre, entre crochets. On lit un élément grâce à son **indice**, qui commence à **0**. `len()` donne la longueur.',
          code: py`
            fruits = ["mangue", "papaye", "goyave"]
            print(fruits[0])
            print(fruits[2])
            print(len(fruits))
          `,
          out: 'mangue\ngoyave\n3',
        },
        {
          text: 'Les indices **négatifs** comptent depuis la fin : `[-1]` est le dernier élément. Un indice en dehors de la liste lève une `IndexError`.',
          code: py`
            fruits = ["mangue", "papaye", "goyave"]
            print(fruits[-1])
            print(fruits[-3])
          `,
          out: 'goyave\nmangue',
        },
        {
          text: 'Une liste est **modifiable** : on remplace un élément, on en ajoute un à la fin avec `append`, on en insère avec `insert`, on en retire avec `pop` (qui renvoie l’élément retiré).',
          code: py`
            sac = ["corde", "gourde"]
            sac.append("boussole")
            sac.insert(0, "carte")
            sac[1] = "liane"
            dernier = sac.pop()
            print(sac, dernier)
          `,
          out: "['carte', 'liane', 'gourde'] boussole",
        },
        {
          text: '`remove(x)` retire la **première** occurrence de `x`. `in` teste la présence, `index(x)` donne la position, et `count(x)` compte les occurrences.',
          code: py`
            traces = ["singe", "tapir", "singe"]
            traces.remove("singe")
            print(traces)
            print("tapir" in traces, traces.index("tapir"))
            print(traces.count("singe"))
          `,
          out: "['tapir', 'singe']\nTrue 0\n1",
        },
      ],
      questions: [
        {
          id: 'py-3-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            oiseaux = ["toucan", "ara", "colibri"]
            print(oiseaux[1])
          `,
          choices: ['ara', 'toucan', 'colibri', "['ara']"], answer: 0,
          explain: 'Les indices commencent à **0** : `oiseaux[0]` est `"toucan"`, et `oiseaux[1]` est le **deuxième** élément, `"ara"`.',
          verify: { expect: 'ara' },
        },
        {
          id: 'py-3-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = [10, 20, 30, 40]
            print(n[-2])
          `,
          choices: ['30', '20', '40', '-20'], answer: 0,
          explain: '`n[-1]` est le dernier élément (40), donc `n[-2]` est l’avant-dernier : 30.',
          verify: { expect: '30' },
        },
        {
          id: 'py-3-1-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            camp = ["tente", "feu", "hamac"]
            print(camp[0])
            print(camp[3])
          `,
          answer: 3,
          explain: 'La liste a 3 éléments, donc des indices **de 0 à 2**. `camp[3]` n’existe pas : `IndexError`. Pour le dernier élément, on peut aussi écrire `camp[-1]`.',
          verify: { raises: 'IndexError: list index out of range', fix: 'print(camp[2])', expect: 'tente\nhamac' },
        },
        {
          id: 'py-3-1-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            pile = [1, 2]
            pile.append(3)
            pile.append(4)
            x = pile.pop()
            print(pile, x)
          `,
          choices: ['[1, 2, 3] 4', '[2, 3, 4] 1', '[1, 2, 3, 4] 4', '[1, 2, 3] 3'], answer: 0,
          explain: '`append` ajoute à la fin, et `pop()` sans argument retire **le dernier** élément et le renvoie : `x` vaut 4, et il reste `[1, 2, 3]`.',
          verify: { expect: '[1, 2, 3] 4' },
        },
        {
          id: 'py-3-1-e', type: 'fill',
          prompt: "Complète pour afficher `['a', 'b', 'c']`.",
          code: py`
            lettres = ["a", "b"]
            lettres.___("c")
            print(lettres)
          `,
          choices: ['append', 'add', 'push', 'insert'], answer: 0,
          explain: '`append` ajoute **à la fin**. Les listes n’ont ni `add` (c’est pour les ensembles) ni `push` (c’est le nom en JavaScript), et `insert` demande aussi une position.',
          verify: { expect: "['a', 'b', 'c']" },
        },
        {
          id: 'py-3-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print(len([1, [2, 3], 4]))
          `,
          answer: ['3'],
          explain: 'La liste intérieure `[2, 3]` compte pour **un seul** élément : la liste extérieure contient `1`, `[2, 3]` et `4`.',
          verify: { expect: '3' },
        },
        {
          id: 'py-3-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = [3, 1, 3, 2]
            x.remove(3)
            print(x)
          `,
          choices: ['[1, 3, 2]', '[1, 2]', '[3, 1, 2]', '[1, 3, 3, 2]'], answer: 0,
          explain: '`remove` retire seulement la **première** occurrence de la valeur 3. Le second 3 reste à sa place.',
          verify: { expect: '[1, 3, 2]' },
        },
      ],
    },
    {
      id: '3-2',
      name: 'Tranches de liane',
      goal: 4,
      monsters: ['py_alias', 'py_index', 'py_alias'],
      lesson: [
        {
          text: 'Une **tranche** (slice) `liste[a:b]` extrait les éléments de l’indice `a` **inclus** à l’indice `b` **exclu**. Sans `a`, on part du début ; sans `b`, on va jusqu’à la fin.',
          code: py`
            n = [0, 1, 2, 3, 4, 5]
            print(n[1:4])
            print(n[:2])
            print(n[3:])
          `,
          out: '[1, 2, 3]\n[0, 1]\n[3, 4, 5]',
        },
        {
          text: 'Un troisième nombre donne le **pas** : `[::2]` prend un élément sur deux, et `[::-1]` renverse la liste. Les tranches marchent aussi sur les chaînes !',
          code: py`
            n = [0, 1, 2, 3, 4, 5]
            print(n[::2])
            print(n[::-1])
            print("python"[1:4])
          `,
          out: '[0, 2, 4]\n[5, 4, 3, 2, 1, 0]\nyth',
        },
        {
          text: 'Attention : `b = a` ne copie **pas** la liste ! Ce sont deux étiquettes sur **la même** liste. Pour une vraie copie : `a[:]` ou `a.copy()`.',
          code: py`
            a = [1, 2, 3]
            b = a
            c = a[:]
            a.append(4)
            print(b)
            print(c)
          `,
          out: '[1, 2, 3, 4]\n[1, 2, 3]',
        },
        {
          text: 'Une tranche qui dépasse ne plante pas : elle s’arrête au bord de la liste. On peut même **remplacer** toute une tranche d’un coup.',
          code: py`
            n = [1, 2, 3]
            print(n[1:100])
            n[0:2] = ["a", "b", "c"]
            print(n)
          `,
          out: "[2, 3]\n['a', 'b', 'c', 3]",
        },
      ],
      questions: [
        {
          id: 'py-3-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print([10, 20, 30, 40, 50][1:3])
          `,
          choices: ['[20, 30]', '[20, 30, 40]', '[10, 20, 30]', '[30, 40]'], answer: 0,
          explain: 'La tranche `[1:3]` prend les indices 1 et 2 : l’indice 3 est **exclu**. On obtient `[20, 30]`.',
          verify: { expect: '[20, 30]' },
        },
        {
          id: 'py-3-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("lianes"[::-1])
          `,
          choices: ['senail', 'lianes', 'seanil', 'snail'], answer: 0,
          explain: 'Un pas de −1 parcourt la chaîne **à l’envers** : c’est la façon la plus courte de renverser une chaîne (ou une liste) en Python.',
          verify: { expect: 'senail' },
        },
        {
          id: 'py-3-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = ["x"]
            b = a
            b.append("y")
            print(a)
          `,
          choices: ["['x', 'y']", "['x']", "['y']", "['x', 'y', 'y']"], answer: 0,
          explain: '`b = a` ne copie rien : `a` et `b` sont deux noms pour **la même** liste. Ajouter un élément via `b`, c’est donc modifier `a` aussi.',
          verify: { expect: "['x', 'y']" },
        },
        {
          id: 'py-3-2-d', type: 'fill',
          prompt: 'Complète pour afficher `[3, 4]`.',
          code: py`
            n = [1, 2, 3, 4]
            print(n[___])
          `,
          choices: ['2:', ':2', '3:', '2:3'], answer: 0,
          explain: '`n[2:]` part de l’indice 2 (la valeur 3) et va jusqu’à la fin. `:2` donnerait le début `[1, 2]`, `3:` seulement `[4]`, et `2:3` seulement `[3]`.',
          verify: { expect: '[3, 4]' },
        },
        {
          id: 'py-3-2-e', type: 'bug',
          prompt: 'On voulait garder `original` intact, mais il se retrouve trié lui aussi ! Quelle ligne est fautive ?',
          code: py`
            original = [3, 1, 2]
            trie = original
            trie.sort()
            print(original)
            print(trie)
          `,
          answer: 2,
          explain: '`trie = original` ne copie rien : les deux noms désignent **la même liste**, et `sort()` la trie sur place. Il fallait une copie : `original[:]` ou `original.copy()`.',
          verify: { fix: 'trie = original[:]', expect: '[3, 1, 2]\n[1, 2, 3]' },
        },
        {
          id: 'py-3-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print("canopée"[2:5])
          `,
          answer: ['nop'],
          explain: 'Les indices 2, 3 et 4 de `"canopée"` sont `n`, `o` et `p`. L’indice 5 (`é`) est exclu.',
          verify: { expect: 'nop' },
        },
        {
          id: 'py-3-2-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("abcdefgh"[1::3])
          `,
          choices: ['beh', 'bdfh', 'adg', 'cf'], answer: 0,
          explain: 'On part de l’indice 1 (`b`) et on avance de 3 en 3 : indices 1, 4 et 7, soit `b`, `e` et `h`.',
          verify: { expect: 'beh' },
        },
      ],
    },
    {
      id: '3-3',
      name: 'Parcourir la canopée',
      goal: 4,
      monsters: ['py_sort', 'py_alias', 'py_sort'],
      lesson: [
        {
          text: '`for` parcourt directement les éléments d’une liste. Si on a aussi besoin de l’indice, `enumerate` donne les paires (indice, élément).',
          code: py`
            oiseaux = ["toucan", "ara"]
            for oiseau in oiseaux:
                print(oiseau)
            for i, oiseau in enumerate(oiseaux):
                print(i, oiseau)
          `,
          out: 'toucan\nara\n0 toucan\n1 ara',
        },
        {
          text: '`zip` avance dans plusieurs listes **en même temps**, et s’arrête à la plus courte.',
          code: py`
            noms = ["Ada", "Monty", "Coco"]
            ages = [30, 120]
            for nom, age in zip(noms, ages):
                print(nom, age)
          `,
          out: 'Ada 30\nMonty 120',
        },
        {
          text: '`liste.sort()` trie **sur place** et renvoie `None`. `sorted(liste)` renvoie une **nouvelle** liste triée et laisse l’originale intacte. `reverse=True` trie dans l’autre sens.',
          code: py`
            n = [3, 1, 2]
            print(sorted(n), n)
            n.sort(reverse=True)
            print(n)
          `,
          out: '[1, 2, 3] [3, 1, 2]\n[3, 2, 1]',
        },
        {
          text: 'Quelques fonctions bien utiles : `sum`, `min`, `max`… et `list()`, qui fabrique une liste à partir d’un `range` ou d’une chaîne.',
          code: py`
            n = [4, 8, 15, 16]
            print(sum(n), min(n), max(n))
            print(list(range(3)))
            print(list("abc"))
          `,
          out: "43 4 16\n[0, 1, 2]\n['a', 'b', 'c']",
        },
      ],
      questions: [
        {
          id: 'py-3-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for i, c in enumerate("ab", start=1):
                print(i, c)
          `,
          choices: ['1 a\n2 b', '0 a\n1 b', 'a 1\nb 2', '1 a 2 b'], answer: 0,
          explain: '`enumerate` numérote à partir de 0 par défaut, mais `start=1` change le point de départ. Chaque tour donne une paire (numéro, élément).',
          verify: { expect: '1 a\n2 b' },
        },
        {
          id: 'py-3-3-b', type: 'bug',
          prompt: 'Ce programme affiche `None` au lieu de la liste triée. Quelle ligne est fautive ?',
          code: py`
            scores = [7, 2, 9]
            classement = scores.sort()
            print(classement)
          `,
          answer: 2,
          explain: '`sort()` trie la liste **sur place** et renvoie `None` : `classement` ne reçoit rien d’utile. Pour récupérer une liste triée, on utilise `sorted(scores)`.',
          verify: { fix: 'classement = sorted(scores)', expect: '[2, 7, 9]' },
        },
        {
          id: 'py-3-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = [1, 2, 3]
            b = ["x", "y"]
            for p, q in zip(a, b):
                print(p, q, end=" ")
          `,
          choices: ['1 x 2 y', '1 x 2 y 3', '1 2 3 x y', 'x 1 y 2'], answer: 0,
          explain: '`zip` forme des paires tant que **les deux** listes ont des éléments : (1, x) puis (2, y). Le 3 n’a pas de partenaire, il est ignoré.',
          verify: { expect: '1 x 2 y' },
        },
        {
          id: 'py-3-3-d', type: 'fill',
          prompt: 'Complète pour afficher `[9, 5, 1]`.',
          code: py`
            n = [5, 1, 9]
            print(sorted(n, ___))
          `,
          choices: ['reverse=True', 'reverse=False', 'key=len', 'True'], answer: 0,
          explain: '`reverse=True` trie dans l’ordre **décroissant**. `key=len` planterait (un entier n’a pas de longueur), et `True` seul n’est pas accepté : ce paramètre doit être nommé.',
          verify: { expect: '[9, 5, 1]' },
        },
        {
          id: 'py-3-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print(sum([1, 2, 3]) * max([4, 5]))
          `,
          answer: ['30'],
          explain: '`sum([1, 2, 3])` vaut 6 et `max([4, 5])` vaut 5 : 6 × 5 = 30.',
          verify: { expect: '30' },
        },
        {
          id: 'py-3-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            total = 0
            for i, v in enumerate([10, 20, 30]):
                total += i * v
            print(total)
          `,
          choices: ['80', '60', '140', '0'], answer: 0,
          explain: 'Les indices sont 0, 1 et 2 : 0 × 10 + 1 × 20 + 2 × 30 = 0 + 20 + 60 = 80.',
          verify: { expect: '80' },
        },
        {
          id: 'py-3-3-g', type: 'choice',
          prompt: 'Que vaut `max(["kiwi", "ananas", "figue"])` ?',
          choices: ['`"kiwi"`', '`"ananas"`', '`"figue"`', 'Une `TypeError`'], answer: 0,
          explain: 'Sur des chaînes, `max` compare dans l’ordre **alphabétique** : `"kiwi"` vient après `"figue"` et `"ananas"`. Ce n’est pas la plus longue ! Pour ça, il faudrait `max(…, key=len)`.',
          verify: { program: 'print(max(["kiwi", "ananas", "figue"]))', expect: 'kiwi' },
        },
      ],
    },
    {
      id: '3-4',
      name: 'Les tuples',
      goal: 4,
      monsters: ['py_tuple', 'py_index', 'py_tuple'],
      lesson: [
        {
          text: 'Un **tuple** ressemble à une liste, mais entre parenthèses… et il est **immuable** : impossible de le modifier une fois créé. Parfait pour des coordonnées.',
          code: py`
            position = (12, 7)
            print(position[0])
            print(len(position))
          `,
          out: '12\n2',
        },
        {
          text: 'Modifier un tuple lève une `TypeError`. Et attention au piège : un tuple d’**un seul** élément s’écrit avec une virgule, `(5,)`. Sans elle, `(5)` n’est qu’un nombre entre parenthèses.',
          code: py`
            print(type((5,)))
            print(type((5)))
          `,
          out: "<class 'tuple'>\n<class 'int'>",
        },
        {
          text: 'Le **déballage** (unpacking) répartit les éléments dans plusieurs variables. Avec `*`, une variable ramasse tout le reste, sous forme de liste.',
          code: py`
            x, y = (3, 4)
            print(x + y)
            premier, *reste = [1, 2, 3, 4]
            print(premier, reste)
          `,
          out: '7\n1 [2, 3, 4]',
        },
        {
          text: 'C’est la **virgule** qui fait le tuple, pas les parenthèses : `a, b = b, a` est en fait un déballage de tuple. C’est aussi comme ça qu’une fonction renvoie plusieurs valeurs.',
          code: py`
            t = 1, 2, 3
            print(t)
            a, b, c = t
            print(c, b, a)
          `,
          out: '(1, 2, 3)\n3 2 1',
        },
      ],
      questions: [
        {
          id: 'py-3-4-a', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            coords = (4, 8)
            print(coords)
            coords[0] = 5
            print(coords)
          `,
          answer: 3,
          explain: 'Un tuple est **immuable** : on ne peut pas changer un de ses éléments. Il faut fabriquer un nouveau tuple, par exemple `coords = (5, coords[1])`, ou utiliser une liste.',
          verify: { raises: "TypeError: 'tuple' object does not support item assignment", fix: 'coords = (5, coords[1])', expect: '(4, 8)\n(5, 8)' },
        },
        {
          id: 'py-3-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            t = (7)
            u = (7,)
            print(t * 2, u * 2)
          `,
          choices: ['14 (7, 7)', '(7, 7) (7, 7)', '14 14', '(14,) (7, 7)'], answer: 0,
          explain: '`(7)` n’est qu’un entier entre parenthèses : `t * 2` vaut 14. `(7,)` est un vrai tuple, et multiplier un tuple le **répète** : `(7, 7)`.',
          verify: { expect: '14 (7, 7)' },
        },
        {
          id: 'py-3-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a, *b, c = [1, 2, 3, 4, 5]
            print(b)
          `,
          choices: ['[2, 3, 4]', '(2, 3, 4)', '2', '[2, 3, 4, 5]'], answer: 0,
          explain: '`a` prend le premier élément, `c` le dernier, et `*b` ramasse **tout ce qui reste au milieu**, toujours sous forme de **liste**.',
          verify: { expect: '[2, 3, 4]' },
        },
        {
          id: 'py-3-4-d', type: 'fill',
          prompt: 'Complète pour afficher `3 1`.',
          code: py`
            point = (1, 2, 3)
            x, ___, z = point
            print(z, x)
          `,
          choices: ['_', '*', '...', '0'], answer: 0,
          explain: '`_` est un nom de variable comme un autre, utilisé par convention pour une valeur **qu’on ignore**. Les autres choix ne sont pas des noms : on ne peut rien leur affecter.',
          verify: { expect: '3 1' },
        },
        {
          id: 'py-3-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            t = (1, 2) + (3,)
            print(len(t))
          `,
          answer: ['3'],
          explain: 'On ne peut pas modifier un tuple, mais `+` en fabrique un **nouveau** : `(1, 2, 3)`, de longueur 3.',
          verify: { expect: '3' },
        },
        {
          id: 'py-3-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a, b, c = 1, 2, 3
            a, b, c = c, a, b
            print(a, b, c)
          `,
          choices: ['3 1 2', '3 2 1', '2 3 1', '1 2 3'], answer: 0,
          explain: 'Python évalue d’abord tout le côté droit, avec les **anciennes** valeurs : `(3, 1, 2)`. Puis il le déballe dans `a`, `b` et `c`.',
          verify: { expect: '3 1 2' },
        },
        {
          id: 'py-3-4-g', type: 'choice',
          prompt: 'Lequel de ces objets peut être **modifié** après sa création ?',
          choices: ['Une liste `[1, 2]`', 'Un tuple `(1, 2)`', 'Une chaîne `"12"`', 'Un entier `12`'], answer: 0,
          explain: 'Seule la liste est **mutable**. Les tuples, les chaînes et les nombres sont immuables : toute « modification » fabrique en réalité un nouvel objet.',
          verify: {
            program: py`
              x = [1, 2]
              x[0] = 9
              print(x)
            `,
            expect: '[9, 2]',
          },
        },
      ],
    },
    {
      id: '3-B',
      name: 'La Dionée Tranchante',
      goal: 6,
      monsters: ['py_slice'],
      boss: {
        taunt: [
          'Sssnap ! Je suis la **DIONÉE TRANCHANTE** !',
          'Je croque tes listes en tranches : `[a:b:c]`… et la dernière bouchée n’est jamais incluse. Combien d’éléments reste-t-il dans ma gueule ?',
        ],
        defeat: ['Mes mâchoires… se referment sur… une liste vide…', 'Tu maîtrises les tranches… Le village t’attend… avec ses clés et ses secrets…'],
      },
      lesson: [
        {
          text: 'La Dionée découpe tout. Révisons : `liste[a:b:pas]`, avec `a` inclus et `b` exclu. Un pas négatif parcourt la liste à l’envers, et les bornes par défaut s’adaptent.',
          code: py`
            n = [0, 1, 2, 3, 4, 5]
            print(n[-2:])
            print(n[4:1:-1])
            print(n[::-3])
          `,
          out: '[4, 5]\n[4, 3, 2]\n[5, 2]',
        },
        {
          text: '`del` supprime un élément ou toute une tranche. Et `+` et `*` fabriquent de **nouvelles** listes.',
          code: py`
            n = [0, 1, 2, 3, 4]
            del n[1:3]
            print(n)
            print([1, 2] + [3])
            print([0] * 3)
          `,
          out: '[0, 3, 4]\n[1, 2, 3]\n[0, 0, 0]',
        },
        {
          text: 'Dernier conseil : une liste peut contenir des listes. `grille[1][0]` lit la ligne 1, puis la colonne 0.',
          code: py`
            grille = [[1, 2], [3, 4]]
            print(grille[1][0])
            grille[0].append(9)
            print(grille)
          `,
          out: '3\n[[1, 2, 9], [3, 4]]',
        },
      ],
      questions: [
        {
          id: 'py-3-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print([1, 2, 3, 4, 5][::-2])
          `,
          choices: ['[5, 3, 1]', '[5, 3]', '[4, 2]', '[1, 3, 5]'], answer: 0,
          explain: 'Avec un pas de −2, on part de la **fin** et on recule de 2 en 2 : 5, 3, puis 1.',
          verify: { expect: '[5, 3, 1]' },
        },
        {
          id: 'py-3-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            m = [[1, 2, 3], [4, 5, 6]]
            print(m[1][-1] + m[0][1])
          `,
          choices: ['8', '7', '5', '10'], answer: 0,
          explain: '`m[1]` est la ligne `[4, 5, 6]`, dont le dernier élément est 6. `m[0][1]` vaut 2. Total : 8.',
          verify: { expect: '8' },
        },
        {
          id: 'py-3-b-c', type: 'bug',
          prompt: 'Ce programme affiche les trois graines… puis plante. Quelle ligne est fautive ?',
          code: py`
            graines = ["cacao", "café", "vanille"]
            for i in range(len(graines) + 1):
                print(graines[i])
          `,
          answer: 2,
          explain: '`range(len(graines) + 1)` va de 0 à 3 : un tour de trop ! L’indice 3 n’existe pas. Et le plus simple reste de parcourir directement : `for graine in graines:`.',
          verify: { raises: 'IndexError: list index out of range', fix: 'for i in range(len(graines)):', expect: 'cacao\ncafé\nvanille' },
        },
        {
          id: 'py-3-b-d', type: 'fill',
          prompt: 'Complète pour afficher `[3, 2, 1]`.',
          code: py`
            n = [1, 2, 3]
            print(n[___])
          `,
          choices: ['::-1', ':-1', '-1:', '::1'], answer: 0,
          explain: '`[::-1]` parcourt toute la liste à l’envers. `[:-1]` enlève le dernier élément, `[-1:]` ne garde que lui, et `[::1]` ne change rien.',
          verify: { expect: '[3, 2, 1]' },
        },
        {
          id: 'py-3-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            n = [5, 6, 7, 8, 9]
            del n[::2]
            print(n)
          `,
          answer: ['[6, 8]'],
          explain: '`n[::2]` désigne les indices 0, 2 et 4 (les valeurs 5, 7 et 9). `del` les supprime : il reste `[6, 8]`.',
          verify: { expect: '[6, 8]' },
        },
        {
          id: 'py-3-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = [1, 2]
            b = a + [3]
            b[0] = 9
            print(a, b)
          `,
          choices: ['[1, 2] [9, 2, 3]', '[9, 2] [9, 2, 3]', '[1, 2, 3] [9, 2, 3]', '[9, 2, 3] [9, 2, 3]'], answer: 0,
          explain: '`a + [3]` fabrique une **nouvelle** liste : `b` n’est pas lié à `a`. Modifier `b` ne touche donc pas `a`.',
          verify: { expect: '[1, 2] [9, 2, 3]' },
        },
        {
          id: 'py-3-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = [1, 2, 3, 4]
            n[1:3] = []
            print(n, len(n))
          `,
          choices: ['[1, 4] 2', '[1, [], 4] 3', '[1, 2, 3, 4] 4', '[1, 4] 4'], answer: 0,
          explain: 'Remplacer la tranche `[1:3]` (les valeurs 2 et 3) par une liste **vide** revient à la supprimer. Il reste `[1, 4]`, de longueur 2.',
          verify: { expect: '[1, 4] 2' },
        },
        {
          id: 'py-3-b-h', type: 'choice',
          prompt: 'Que vaut `len("jungle"[10:])` ?',
          choices: ['`0`', 'Une `IndexError`', '`6`', '`None`'], answer: 0,
          explain: 'Une tranche hors limites ne plante jamais : elle donne simplement une chaîne (ou une liste) **vide**. Seul l’accès à un indice précis, comme `"jungle"[10]`, lève une `IndexError`.',
          verify: { program: 'print(len("jungle"[10:]))', expect: '0' },
        },
      ],
    },
  ],
};
