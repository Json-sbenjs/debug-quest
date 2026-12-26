// JOUR 1 — Clairière des Variables : print, variables, types, opérateurs, conversions.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z1: Zone = {
  id: 1,
  name: 'Clairière des Variables',
  short: 'bases',
  tag: 'JOUR 1',
  biome: 'clearing',
  intro: 'Première étape : la **Clairière des Variables**, à l’orée de la jungle. On y monte le camp… et les premiers bugs rôdent déjà : guillemets mal fermés, espaces de trop, types qui changent de couleur. Ouvre l’œil !',
  levels: [
    {
      id: '1-1',
      name: 'Premiers sifflements',
      goal: 4,
      monsters: ['py_quote', 'py_indent', 'py_quote'],
      lesson: [
        {
          text: 'Bienvenue au camp ! En Python, on affiche avec la fonction `print`. Pas de `main()`, pas de point-virgule : le programme s’exécute de haut en bas, ligne par ligne.',
          code: py`
            print("Bienvenue dans la jungle !")
            print("Jour", 1)
          `,
          out: 'Bienvenue dans la jungle !\nJour 1',
        },
        {
          text: '`print` accepte plusieurs valeurs : il les sépare par **un espace** et termine par un **retour à la ligne**. Les paramètres `sep` et `end` changent ce comportement.',
          code: py`
            print("a", "b", "c")
            print("a", "b", "c", sep="-")
            print("sans retour", end="")
            print(" !")
          `,
          out: 'a b c\na-b-c\nsans retour !',
        },
        {
          text: 'Une chaîne s’écrit entre guillemets `"…"` ou entre apostrophes `\'…\'` : les deux se valent, mais on referme avec le même signe. `\\n` passe à la ligne, et `*` répète une chaîne.',
          code: py`
            print('Il a dit "ssss"')
            print("ligne 1\nligne 2")
            print("ah" * 3)
          `,
          out: 'Il a dit "ssss"\nligne 1\nligne 2\nahahah',
        },
        {
          text: 'Le `#` commence un **commentaire** : Python l’ignore jusqu’au bout de la ligne. Et attention : en Python, les espaces en **début de ligne** comptent ! Une ligne indentée sans raison, et c’est l’`IndentationError`.',
          code: py`
            # Le camp est prêt.
            print("Monty")  # le guide
          `,
          out: 'Monty',
        },
      ],
      questions: [
        {
          id: 'py-1-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("Jour", 1, "!")
          `,
          choices: ['Jour 1 !', 'Jour1!', 'Jour, 1, !', 'Jour 1!'], answer: 0,
          explain: '`print` sépare ses valeurs par **un espace** (son `sep` vaut `" "` par défaut) : on obtient `Jour 1 !`.',
          verify: { expect: 'Jour 1 !' },
        },
        {
          id: 'py-1-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("A", "B", sep="")
            print("C")
          `,
          choices: ['AB\nC', 'A B\nC', 'ABC', 'A\nB\nC'], answer: 0,
          explain: '`sep=""` colle les valeurs : `AB`. Puis `print` passe à la ligne (son `end` vaut `"\\n"`), donc `C` s’affiche en dessous.',
          verify: { expect: 'AB\nC' },
        },
        {
          id: 'py-1-1-c', type: 'fill',
          prompt: 'Complète pour afficher `1, 2, 3`.',
          code: py`
            print(1, 2, 3, sep=___)
          `,
          choices: ['", "', '","', '" , "', '"; "'], answer: 0,
          explain: '`sep` est la chaîne placée **entre** les valeurs. Avec `", "`, on obtient `1, 2, 3`. Avec `","`, tout serait collé : `1,2,3`.',
          verify: { expect: '1, 2, 3' },
        },
        {
          id: 'py-1-1-d', type: 'bug',
          prompt: 'Python refuse de lancer ce programme. Quelle ligne est fautive ?',
          code: py`
            print("Bienvenue")
            print("au camp)
            print("de base")
          `,
          answer: 2,
          explain: 'La chaîne de la ligne 2 n’est jamais refermée : il manque le `"` final. Python lit tout le fichier **avant** de l’exécuter : voilà pourquoi même la ligne 1 ne s’affiche pas.',
          verify: { compileError: true, raises: 'SyntaxError: unterminated string literal', fix: 'print("au camp")', expect: 'Bienvenue\nau camp\nde base' },
        },
        {
          id: 'py-1-1-e', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("Sss", end="")
            print("ssalut")
          `,
          choices: ['Sssssalut', 'Sss\nssalut', 'Sss ssalut', 'Sssalut'], answer: 0,
          explain: '`end=""` remplace le retour à la ligne final par… rien. Le deuxième `print` continue donc sur la même ligne : `Sss` puis `ssalut`.',
          verify: { expect: 'Sssssalut' },
        },
        {
          id: 'py-1-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print("ha" * 3 + "!")
          `,
          answer: ['hahaha!'],
          explain: '`*` répète une chaîne : `"ha" * 3` vaut `"hahaha"`. Puis `+` colle `"!"` au bout.',
          verify: { expect: 'hahaha!' },
        },
        {
          id: 'py-1-1-g', type: 'bug',
          prompt: 'Ce programme ne démarre même pas. Quelle ligne est fautive ?',
          code: py`
            print("Monty")
                print("le python")
            print("te salue")
          `,
          answer: 2,
          explain: 'La ligne 2 est **indentée sans raison**. En Python, les espaces en début de ligne ont un sens : ils ouvrent un bloc. Ici, aucun `if` ni aucune boucle ne justifie un bloc, d’où l’`IndentationError: unexpected indent`.',
          verify: { compileError: true, raises: 'IndentationError: unexpected indent', fix: 'print("le python")', expect: 'Monty\nle python\nte salue' },
        },
      ],
    },
    {
      id: '1-2',
      name: 'Les étiquettes',
      goal: 4,
      monsters: ['py_type', 'py_quote', 'py_indent'],
      lesson: [
        {
          text: 'Une variable est une **étiquette** collée sur une valeur : `=` l’y attache. Pas besoin de déclarer un type, Python le connaît. La fonction `type()` le révèle.',
          code: py`
            explorateur = "Ada"
            jour = 1
            poids_sac = 12.5
            print(type(jour))
            print(type(poids_sac))
          `,
          out: "<class 'int'>\n<class 'float'>",
        },
        {
          text: 'Les types de base : `int` (entier), `float` (nombre à virgule, écrit avec un **point**), `str` (texte) et `bool` (`True` ou `False`, avec une majuscule). Une étiquette peut être recollée sur une valeur d’un autre type.',
          code: py`
            x = 42
            print(type(x))
            x = "quarante-deux"
            print(type(x))
            print(type(True))
          `,
          out: "<class 'int'>\n<class 'str'>\n<class 'bool'>",
        },
        {
          text: 'Python sait affecter **plusieurs variables d’un coup**, et même échanger deux valeurs sans variable temporaire.',
          code: py`
            a, b = 1, 2
            a, b = b, a
            print(a, b)
            x = y = 0
            print(x, y)
          `,
          out: '2 1\n0 0',
        },
        {
          text: 'Un nom de variable contient des lettres, des chiffres et des `_`, sans commencer par un chiffre, et la casse compte (`Jour` n’est pas `jour`). La **PEP 8**, le guide de style officiel de Python, veut du **snake_case** : `poids_du_sac`, pas `PoidsDuSac`.',
          code: py`
            poids_du_sac = 12
            Poids_du_sac = 99
            print(poids_du_sac)
          `,
          out: '12',
        },
      ],
      questions: [
        {
          id: 'py-1-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 5
            x = x + 2
            print(x)
          `,
          choices: ['7', '5', '52', 'x + 2'], answer: 0,
          explain: '`=` n’est pas l’égalité des maths : Python calcule d’abord la partie droite (`5 + 2`), puis recolle l’étiquette `x` sur le résultat, 7.',
          verify: { expect: '7' },
        },
        {
          id: 'py-1-2-b', type: 'choice',
          prompt: 'Que renvoie `type(3.0)` ?',
          choices: ["`<class 'float'>`", "`<class 'int'>`", "`<class 'str'>`", "`<class 'double'>`"], answer: 0,
          explain: 'Le point décimal suffit : `3.0` est un `float`, même si sa valeur est entière. Python n’a pas de type `double` : son `float` est déjà en double précision.',
          verify: { program: 'print(type(3.0))', expect: "<class 'float'>" },
        },
        {
          id: 'py-1-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = "liane"
            b = "racine"
            a, b = b, a
            print(a)
          `,
          choices: ['racine', 'liane', 'racine liane', 'a'], answer: 0,
          explain: '`a, b = b, a` échange les deux valeurs : Python évalue d’abord tout le côté droit (`"racine", "liane"`), puis affecte. `a` vaut donc `"racine"`.',
          verify: { expect: 'racine' },
        },
        {
          id: 'py-1-2-d', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            camp = "Clairière"
            nombre_de_jours = 3
            print(camp)
            print(nombre_de_jour)
          `,
          answer: 4,
          explain: 'Il manque un `s` : `nombre_de_jour` n’a jamais été défini, d’où la `NameError`. Python ne vérifie les noms qu’**à l’exécution** : la ligne 3 a déjà affiché `Clairière` avant le plantage.',
          verify: { raises: "NameError: name 'nombre_de_jour' is not defined", fix: 'print(nombre_de_jours)', expect: 'Clairière\n3' },
        },
        {
          id: 'py-1-2-e', type: 'fill',
          prompt: 'Complète pour afficher `True`.',
          code: py`
            pluie = ___
            print(pluie)
          `,
          choices: ['True', 'true', '"true"', 'TRUE'], answer: 0,
          explain: 'Les booléens s’écrivent `True` et `False`, **avec une majuscule**. `true` serait un nom de variable inconnu (`NameError`), et `"true"` une simple chaîne, affichée en minuscules.',
          verify: { expect: 'True' },
        },
        {
          id: 'py-1-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            x = 3
            y = x
            x = 10
            print(y)
          `,
          answer: ['3'],
          explain: '`y = x` colle l’étiquette `y` sur **la même valeur** que `x`, c’est-à-dire 3. Recoller ensuite `x` sur 10 ne déplace pas `y`.',
          verify: { expect: '3' },
        },
        {
          id: 'py-1-2-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 7
            x = "sept"
            print(x * 2)
          `,
          choices: ['septsept', '14', 'sept sept', '7sept'], answer: 0,
          explain: 'L’étiquette `x` a été recollée sur la chaîne `"sept"`, et une chaîne multipliée par 2 est répétée : `septsept`. En Python, une variable n’a pas de type fixe : c’est la **valeur** qui a un type.',
          verify: { expect: 'septsept' },
        },
      ],
    },
    {
      id: '1-3',
      name: 'Calculs de campement',
      goal: 4,
      monsters: ['py_div', 'py_type', 'py_div'],
      lesson: [
        {
          text: 'Les opérateurs de base : `+`, `-`, `*`… et deux divisions ! `/` donne **toujours** un `float`, même entre deux entiers. `//` donne la division **entière** (arrondie vers le bas) et `%` le reste.',
          code: py`
            print(7 / 2)
            print(7 // 2)
            print(7 % 2)
            print(6 / 3)
          `,
          out: '3.5\n3\n1\n2.0',
        },
        {
          text: '`**` est la puissance. Les priorités sont celles des maths : `**` d’abord, puis `*`, `/`, `//` et `%`, puis `+` et `-`. Dans le doute, des parenthèses !',
          code: py`
            print(2 ** 3)
            print(2 + 3 * 4)
            print((2 + 3) * 4)
            print(-2 ** 2)
          `,
          out: '8\n14\n20\n-4',
        },
        {
          text: 'Mélanger un `int` et un `float` donne un `float`. Et les entiers Python n’ont **pas de limite** de taille : aucun débordement comme en C !',
          code: py`
            print(3 + 0.5)
            print(2 ** 100)
          `,
          out: '3.5\n1267650600228229401496703205376',
        },
        {
          text: 'Les opérateurs combinés raccourcissent les mises à jour : `x += 1`, `x -= 2`, `x *= 3`… Mais il n’y a **pas** de `x++` en Python !',
          code: py`
            eau = 10
            eau -= 3
            eau *= 2
            print(eau)
          `,
          out: '14',
        },
      ],
      questions: [
        {
          id: 'py-1-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(17 // 5, 17 % 5)
          `,
          choices: ['3 2', '3.4 2', '3 2.0', '2 3'], answer: 0,
          explain: '17 = 5 × 3 + 2 : la division entière `//` donne 3 et le reste `%` donne 2. Entre deux `int`, les deux résultats sont des `int`.',
          verify: { expect: '3 2' },
        },
        {
          id: 'py-1-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(10 / 5)
          `,
          choices: ['2.0', '2', '2.5', '0.5'], answer: 0,
          explain: '`/` renvoie **toujours** un `float`, même quand la division tombe juste : `2.0`, et non `2`. Pour un entier, il faut `//`.',
          verify: { expect: '2.0' },
        },
        {
          id: 'py-1-3-c', type: 'fill',
          prompt: 'Complète pour afficher `8`.',
          code: py`
            print(2 ___ 3)
          `,
          choices: ['**', '*', '^', '//'], answer: 0,
          explain: '`**` est la puissance : 2 × 2 × 2 = 8. Attention : `^` existe aussi, mais c’est le **ou exclusif** bit à bit (`2 ^ 3` vaut 1) !',
          verify: { expect: '8' },
        },
        {
          id: 'py-1-3-d', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 2 + 3 * 2 ** 2
            print(x)
          `,
          choices: ['14', '100', '50', '36'], answer: 0,
          explain: 'La puissance passe en premier (`2 ** 2` = 4), puis la multiplication (`3 * 4` = 12), puis l’addition : 2 + 12 = 14.',
          verify: { expect: '14' },
        },
        {
          id: 'py-1-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            caisses = 3
            caisses += 2
            caisses *= 2
            print(caisses)
          `,
          answer: ['10'],
          explain: '`caisses += 2` donne 5, puis `caisses *= 2` donne 10. Ces opérateurs combinés sont des raccourcis pour `caisses = caisses + 2`, etc.',
          verify: { expect: '10' },
        },
        {
          id: 'py-1-3-f', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            compteur = 0
            compteur++
            print(compteur)
          `,
          answer: 2,
          explain: 'Python n’a pas d’opérateur `++` (ni `--`) : la ligne 2 est une erreur de syntaxe. On écrit `compteur += 1`.',
          verify: { compileError: true, raises: 'SyntaxError: invalid syntax', fix: 'compteur += 1', expect: '1' },
        },
        {
          id: 'py-1-3-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(-7 // 2)
          `,
          choices: ['-4', '-3', '-3.5', '3'], answer: 0,
          explain: '`//` arrondit **vers le bas** (vers moins l’infini), pas vers zéro : −3,5 devient −4. En C, `-7 / 2` vaut −3 : attention en changeant de langage !',
          verify: { expect: '-4' },
        },
      ],
    },
    {
      id: '1-4',
      name: 'Conversions',
      goal: 4,
      monsters: ['py_type', 'py_quote', 'py_type'],
      lesson: [
        {
          text: 'On ne mélange pas les types n’importe comment : `"3" + 4` lève une `TypeError`. Il faut **convertir** : `int()` et `float()` transforment du texte en nombre, `str()` fait l’inverse.',
          code: py`
            print(int("3") + 4)
            print("3" + str(4))
            print(float("2.5") * 2)
          `,
          out: '7\n34\n5.0',
        },
        {
          text: '`int()` sur un `float` **tronque** : il coupe la partie décimale. `round()`, lui, arrondit. Et `int("abc")` lève une `ValueError` : ce texte n’est pas un nombre.',
          code: py`
            print(int(3.9))
            print(round(3.9))
            print(round(2.567, 2))
          `,
          out: '3\n4\n2.57',
        },
        {
          text: '`input()` lit ce que tape l’utilisateur… et renvoie **toujours** une chaîne. Pour calculer avec, il faut la convertir.',
          code: py`
            age = input("Ton âge ? ")
            age = int(age)
            print(age + 1)
          `,
        },
        {
          text: 'Pour fabriquer du texte, rien ne vaut les **f-strings** : un `f` devant les guillemets, et chaque `{expression}` est remplacée par sa valeur.',
          code: py`
            nom = "Monty"
            age = 120
            print(f"{nom} a {age} ans")
            print(f"Dans 10 ans : {age + 10}")
          `,
          out: 'Monty a 120 ans\nDans 10 ans : 130',
        },
      ],
      questions: [
        {
          id: 'py-1-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("5" + "5")
            print(int("5") + 5)
          `,
          choices: ['55\n10', '10\n10', '55\n55', '10\n55'], answer: 0,
          explain: 'Entre deux chaînes, `+` **colle** : `"55"`. Une fois convertie avec `int()`, la chaîne devient le nombre 5, et `5 + 5` vaut 10.',
          verify: { expect: '55\n10' },
        },
        {
          id: 'py-1-4-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            camp = "Clairière"
            jours = 3
            print("Camp : " + camp)
            print("Jour " + jours)
          `,
          answer: 4,
          explain: 'On ne peut pas coller un `int` à un `str` avec `+` : Python refuse de deviner ce que tu veux. On convertit avec `str(jours)`, ou on écrit une f-string : `f"Jour {jours}"`.',
          verify: { raises: 'TypeError: can only concatenate str (not "int") to str', fix: 'print("Jour " + str(jours))', expect: 'Camp : Clairière\nJour 3' },
        },
        {
          id: 'py-1-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(int(7.99))
          `,
          choices: ['7', '8', '7.99', '8.0'], answer: 0,
          explain: '`int()` **tronque** : il coupe la partie décimale sans arrondir. Pour arrondir au plus proche, c’est `round(7.99)`, qui vaut 8.',
          verify: { expect: '7' },
        },
        {
          id: 'py-1-4-d', type: 'fill',
          prompt: "Complète pour afficher `J'ai 12 fruits`.",
          code: py`
            fruits = 12
            print(___"J'ai {fruits} fruits")
          `,
          choices: ['f', 'r', 'u', 's'], answer: 0,
          explain: 'Le préfixe `f` fait de la chaîne une **f-string** : `{fruits}` est remplacé par 12. Avec `r` ou `u`, les accolades restent telles quelles, et `s` n’est pas un préfixe valide.',
          verify: { expect: "J'ai 12 fruits" },
        },
        {
          id: 'py-1-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print(f"{7 // 2}-{7 % 2}")
          `,
          answer: ['3-1'],
          explain: 'Dans une f-string, chaque `{…}` contient une vraie expression Python : `7 // 2` vaut 3 et `7 % 2` vaut 1. Le tiret entre les deux reste tel quel.',
          verify: { expect: '3-1' },
        },
        {
          id: 'py-1-4-f', type: 'choice',
          prompt: 'L’utilisateur tape `12` puis Entrée. Qu’affiche `print(type(input()))` ?',
          choices: ["`<class 'str'>`", "`<class 'int'>`", "`<class 'float'>`", '`None`'], answer: 0,
          explain: '`input()` renvoie **toujours** une chaîne, même si l’utilisateur tape un nombre. Pour calculer avec, il faut écrire `int(input())`.',
          verify: { program: 'print(type(input()))', stdin: '12\n', expect: "<class 'str'>" },
        },
        {
          id: 'py-1-4-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = "4"
            y = 2
            print(x * y)
            print(int(x) * y)
          `,
          choices: ['44\n8', '8\n8', '44\n44', '8\n44'], answer: 0,
          explain: '`"4" * 2` répète la chaîne : `44`. Une fois convertie avec `int()`, c’est une vraie multiplication : 4 × 2 = 8.',
          verify: { expect: '44\n8' },
        },
      ],
    },
    {
      id: '1-B',
      name: 'Le Roi Ouistiti Print',
      goal: 6,
      monsters: ['py_print'],
      boss: {
        taunt: [
          'Hou hou ha ha ! Je suis le **ROI OUISTITI PRINT** !',
          'Je répète tout ce que tu affiches… mais à ma façon : un `sep` par-ci, un `end` par-là. Devine ce qui sortira de ma bouche !',
        ],
        defeat: ['Hou… hou… mes `print` se taisent…', 'Tu sais lire une sortie… Le fleuve t’attend, si tu oses le traverser…'],
      },
      lesson: [
        {
          text: 'Le Roi Ouistiti règne sur la sortie de la clairière. Révisons ses tours : `sep` entre les valeurs, `end` à la fin, et `print()` tout seul, qui affiche une ligne vide.',
          code: py`
            print(1, 2, sep="")
            print("a", end="|")
            print("b")
            print()
            print("fin")
          `,
          out: '12\na|b\n\nfin',
        },
        {
          text: 'Les f-strings savent aussi **formater** : `{x:.2f}` garde 2 décimales, `{n:5}` réserve 5 caractères, `{n:05}` complète avec des zéros.',
          code: py`
            pi = 3.14159
            print(f"{pi:.2f}")
            print(f"[{42:5}]")
            print(f"[{42:05}]")
          `,
          out: '3.14\n[   42]\n[00042]',
        },
        {
          text: 'Dernier conseil : `print` affiche les chaînes **sans** leurs guillemets, mais `repr()` les montre. Pratique pour repérer les espaces cachés !',
          code: py`
            print("ok ")
            print(repr("ok "))
          `,
          out: "ok \n'ok '",
        },
      ],
      questions: [
        {
          id: 'py-1-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print("x", "y", sep="", end="!")
            print("z")
          `,
          choices: ['xy!z', 'x y!z', 'xy!\nz', 'x y !z'], answer: 0,
          explain: '`sep=""` colle `x` et `y`, puis `end="!"` remplace le retour à la ligne par `!`. Le `print` suivant continue sur la même ligne : `xy!z`.',
          verify: { expect: 'xy!z' },
        },
        {
          id: 'py-1-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(f"{2 / 3:.3f}")
          `,
          choices: ['0.667', '0.666', '0.67', '.667'], answer: 0,
          explain: '`:.3f` affiche 3 décimales en **arrondissant** : 0,6666… devient `0.667`. Le zéro avant le point est toujours écrit.',
          verify: { expect: '0.667' },
        },
        {
          id: 'py-1-b-c', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            nom = "Ouistiti"
            print "Hou hou"
            print(nom)
          `,
          answer: 2,
          explain: 'En Python 3, `print` est une **fonction** : il faut des parenthèses. `print "…"` était la syntaxe de Python 2, abandonné depuis 2020. Python le reconnaît et le dit clairement.',
          verify: { compileError: true, raises: "SyntaxError: Missing parentheses in call to 'print'", fix: 'print("Hou hou")', expect: 'Hou hou\nOuistiti' },
        },
        {
          id: 'py-1-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print("ab" * 2, "c", sep="-")
          `,
          answer: ['abab-c'],
          explain: '`"ab" * 2` vaut `"abab"`. Puis `sep="-"` place un tiret **entre** les deux valeurs : `abab-c`.',
          verify: { expect: 'abab-c' },
        },
        {
          id: 'py-1-b-e', type: 'fill',
          prompt: 'Complète pour afficher `[007]`.',
          code: py`
            agent = 7
            print(f"[{agent:___}]")
          `,
          choices: ['03', '3', '<3', '>4'], answer: 0,
          explain: '`03` : une largeur de 3, complétée avec des **zéros**. Sans le `0`, Python complète avec des espaces (`[  7]`), et `<` aligne à gauche (`[7  ]`).',
          verify: { expect: '[007]' },
        },
        {
          id: 'py-1-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = "10"
            b = 3
            print(int(a) // b, a * b)
          `,
          choices: ['3 101010', '3.33 30', '3 30', '3.3333333333333335 101010'], answer: 0,
          explain: '`int(a) // b` est une division entière : 10 // 3 = 3. Mais `a` est resté une **chaîne** : `a * b` la répète 3 fois, `101010`.',
          verify: { expect: '3 101010' },
        },
        {
          id: 'py-1-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 5
            x = x * 2 + 1
            x //= 3
            print(x)
          `,
          choices: ['3', '3.67', '4', '11'], answer: 0,
          explain: '`x * 2 + 1` vaut 11. Puis `x //= 3` remplace `x` par `11 // 3`, la division entière : 3.',
          verify: { expect: '3' },
        },
        {
          id: 'py-1-b-h', type: 'choice',
          prompt: 'Quelle ligne affiche `Jour 2` ?',
          choices: ['`print(f"Jour {1 + 1}")`', '`print("Jour {1 + 1}")`', '`print("Jour" + 2)`', '`print("Jour", "1 + 1")`'], answer: 0,
          explain: 'Seule la f-string calcule `{1 + 1}`. Sans le `f`, les accolades restent du texte ; `"Jour" + 2` lève une `TypeError` ; et `"1 + 1"` entre guillemets n’est qu’une chaîne.',
          verify: { program: 'print(f"Jour {1 + 1}")', expect: 'Jour 2' },
        },
      ],
    },
  ],
};
