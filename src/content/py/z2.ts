// JOUR 2 — Fleuve des Conditions : if/elif/else, booléens, while, for et range.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z2: Zone = {
  id: 2,
  name: 'Fleuve des Conditions',
  short: 'contrôle',
  tag: 'JOUR 2',
  biome: 'river',
  intro: 'Deuxième étape : le **Fleuve des Conditions**. Pour le traverser, il faut choisir le bon gué : `if`, `elif`, `else`… et ne pas se laisser emporter par les remous des boucles !',
  levels: [
    {
      id: '2-1',
      name: 'Le gué du if',
      goal: 4,
      monsters: ['py_equal', 'py_truthy', 'py_equal'],
      lesson: [
        {
          text: 'Le `if` exécute un bloc **seulement si** sa condition est vraie. Le bloc, ce sont les lignes **indentées** de 4 espaces sous le `if`, après les deux-points `:`.',
          code: py`
            eau = 80
            if eau > 50:
                print("Le fleuve est haut")
                print("On attend")
            print("Fin du rapport")
          `,
          out: 'Le fleuve est haut\nOn attend\nFin du rapport',
        },
        {
          text: '`elif` (contraction de « else if ») teste une autre condition, et `else` attrape tout le reste. Python s’arrête au **premier** bloc dont la condition est vraie.',
          code: py`
            profondeur = 120
            if profondeur < 50:
                print("À gué")
            elif profondeur < 150:
                print("En radeau")
            else:
                print("Trop profond")
          `,
          out: 'En radeau',
        },
        {
          text: 'Les comparaisons : `==` (égal), `!=` (différent), `<`, `>`, `<=`, `>=`. Attention : `=` **affecte**, `==` **compare** ! Et Python sait enchaîner les comparaisons, comme en maths.',
          code: py`
            x = 7
            print(x == 7)
            print(x != 7)
            print(1 < x < 10)
          `,
          out: 'True\nFalse\nTrue',
        },
        {
          text: 'Les chaînes se comparent aussi, dans l’ordre des codes de caractères : les majuscules passent **avant** les minuscules. Et une condition peut tenir dans une expression : `a if condition else b`.',
          code: py`
            print("abc" < "abd")
            print("Zèbre" < "ara")
            niveau = 5
            print("expert" if niveau > 3 else "débutant")
          `,
          out: 'True\nTrue\nexpert',
        },
      ],
      questions: [
        {
          id: 'py-2-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 15
            if x > 10:
                print("grand")
            if x > 5:
                print("moyen")
          `,
          choices: ['grand\nmoyen', 'grand', 'moyen', 'grand moyen'], answer: 0,
          explain: 'Ce sont **deux `if` indépendants** : chacun est testé. 15 > 10 et 15 > 5, donc les deux blocs s’exécutent. Avec un `elif`, seul le premier aurait été affiché.',
          verify: { expect: 'grand\nmoyen' },
        },
        {
          id: 'py-2-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            x = 15
            if x > 10:
                print("grand")
            elif x > 5:
                print("moyen")
            else:
                print("petit")
          `,
          choices: ['grand', 'grand\nmoyen', 'moyen', 'petit'], answer: 0,
          explain: 'Dans une chaîne `if` / `elif` / `else`, **un seul** bloc s’exécute : le premier dont la condition est vraie. `x > 10` est vrai, Python n’en teste pas plus.',
          verify: { expect: 'grand' },
        },
        {
          id: 'py-2-1-c', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            mot = "liane"
            if mot = "liane":
                print("Trouvé !")
          `,
          answer: 2,
          explain: 'Dans une condition, on **compare** avec `==`. Un seul `=` est une affectation, interdite à cet endroit : erreur de syntaxe. Python devine même ce que tu voulais dire (« Maybe you meant \'==\' »).',
          verify: { compileError: true, raises: 'SyntaxError: invalid syntax', fix: 'if mot == "liane":', expect: 'Trouvé !' },
        },
        {
          id: 'py-2-1-d', type: 'bug',
          prompt: 'Python refuse ce programme. Quelle ligne est fautive ?',
          code: py`
            temperature = 31
            if temperature > 30
                print("Chaud !")
            print("Mesure faite")
          `,
          answer: 2,
          explain: 'Il manque les **deux-points** à la fin du `if`. En Python, chaque ligne qui ouvre un bloc (`if`, `elif`, `else`, `while`, `for`, `def`…) se termine par `:`.',
          verify: { compileError: true, raises: "SyntaxError: expected ':'", fix: 'if temperature > 30:', expect: 'Chaud !\nMesure faite' },
        },
        {
          id: 'py-2-1-e', type: 'fill',
          prompt: 'Complète pour afficher `mineur`.',
          code: py`
            age = 17
            if age ___ 18:
                print("mineur")
            else:
                print("majeur")
          `,
          choices: ['<', '>=', '==', '>'], answer: 0,
          explain: '17 < 18 est vrai : c’est le bloc du `if` qui s’exécute. Avec `>=`, `==` ou `>`, la condition serait fausse et on passerait dans le `else`.',
          verify: { expect: 'mineur' },
        },
        {
          id: 'py-2-1-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            x = 5
            print(1 < x < 4)
          `,
          answer: ['False'],
          explain: '`1 < x < 4` se lit comme en maths : `1 < x and x < 4`. 1 < 5 est vrai, mais 5 < 4 est faux : le tout vaut `False`.',
          verify: { expect: 'False' },
        },
        {
          id: 'py-2-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            pv = 0
            etat = "vivant" if pv > 0 else "K.O."
            print(etat)
          `,
          choices: ['K.O.', 'vivant', 'False', 'vivant K.O.'], answer: 0,
          explain: 'L’expression `a if condition else b` vaut `a` si la condition est vraie, sinon `b`. Ici `pv > 0` est faux : `etat` vaut `"K.O."`.',
          verify: { expect: 'K.O.' },
        },
      ],
    },
    {
      id: '2-2',
      name: 'Vrai ou faux ?',
      goal: 4,
      monsters: ['py_truthy', 'py_equal', 'py_truthy'],
      lesson: [
        {
          text: '`and` est vrai si **les deux** côtés le sont, `or` si **au moins un** l’est, et `not` inverse. `not` passe avant `and`, qui passe avant `or`.',
          code: py`
            soleil = True
            pluie = False
            print(soleil and pluie)
            print(soleil or pluie)
            print(not pluie)
          `,
          out: 'False\nTrue\nTrue',
        },
        {
          text: 'Toute valeur a une **valeur de vérité**. Sont fausses : `False`, `None`, `0`, `0.0`, la chaîne vide `""` et les conteneurs vides (`[]`, `{}`…). Tout le reste est vrai.',
          code: py`
            print(bool(0), bool(42))
            print(bool(""), bool("non"))
            print(bool([]), bool([0]))
          `,
          out: 'False True\nFalse True\nFalse True',
        },
        {
          text: '`and` et `or` sont **paresseux** : ils s’arrêtent dès que le résultat est connu, et renvoient l’une des deux valeurs (pas forcément `True` ou `False`). D’où l’astuce `nom or "inconnu"`.',
          code: py`
            nom = ""
            print(nom or "inconnu")
            print(0 and 1 / 0)
            print(3 and "oui")
          `,
          out: 'inconnu\n0\noui',
        },
        {
          text: '`in` teste l’appartenance : une lettre dans une chaîne, un élément dans une liste, et `not in` fait l’inverse. Pour comparer à `None`, la PEP 8 veut `is` : on écrit `x is None`, pas `x == None`.',
          code: py`
            print("y" in "python")
            print("z" not in "python")
            x = None
            print(x is None)
          `,
          out: 'True\nTrue\nTrue',
        },
      ],
      questions: [
        {
          id: 'py-2-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            a = True
            b = False
            print(a and b or not b)
          `,
          choices: ['True', 'False', 'None', 'b'], answer: 0,
          explain: '`and` passe avant `or` : `(a and b) or (not b)`. `a and b` vaut `False`, mais `not b` vaut `True`, donc le `or` donne `True`.',
          verify: { expect: 'True' },
        },
        {
          id: 'py-2-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            print(bool("0"), bool(0))
          `,
          choices: ['True False', 'False False', 'True True', 'False True'], answer: 0,
          explain: '`"0"` est une chaîne **non vide** (elle contient un caractère) : elle est vraie. Le nombre `0`, lui, est faux.',
          verify: { expect: 'True False' },
        },
        {
          id: 'py-2-2-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            pseudo = ""
            print(pseudo or "Explorateur")
          `,
          choices: ['Explorateur', 'True', 'False', 'pseudo'], answer: 0,
          explain: '`or` renvoie la **première valeur vraie** qu’il rencontre (ou la dernière s’il n’y en a pas). La chaîne vide est fausse : on obtient `"Explorateur"`. C’est l’astuce des valeurs par défaut.',
          verify: { expect: 'Explorateur' },
        },
        {
          id: 'py-2-2-d', type: 'fill',
          prompt: 'Complète pour afficher `Il manque la carte`.',
          code: py`
            sac = "corde, gourde, boussole"
            if "carte" ___ sac:
                print("Il manque la carte")
          `,
          choices: ['not in', 'in', '==', 'is'], answer: 0,
          explain: '`"carte" not in sac` est vrai : le mot n’apparaît nulle part dans la chaîne. `in` serait faux, et `==` compare la chaîne **entière** : faux aussi.',
          verify: { expect: 'Il manque la carte' },
        },
        {
          id: 'py-2-2-e', type: 'bug',
          prompt: 'La réponse est `"non"`, et pourtant ce programme affiche `On part !`. Quelle ligne est fautive ?',
          code: py`
            reponse = "non"
            if reponse == "o" or "oui":
                print("On part !")
            else:
                print("On reste.")
          `,
          answer: 2,
          explain: '`or` ne répète pas la comparaison : Python lit `(reponse == "o") or "oui"`. La chaîne `"oui"` n’est pas vide, donc elle est **vraie**… et la condition aussi, toujours ! Il faut écrire `reponse == "o" or reponse == "oui"`.',
          verify: { fix: 'if reponse == "o" or reponse == "oui":', expect: 'On reste.' },
        },
        {
          id: 'py-2-2-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            print(0 or None or "fin")
          `,
          answer: ['fin'],
          explain: '`or` cherche la première valeur vraie : `0` est faux, `None` aussi, `"fin"` est vraie. S’il n’y en avait aucune, il renverrait la dernière.',
          verify: { expect: 'fin' },
        },
        {
          id: 'py-2-2-g', type: 'choice',
          prompt: 'Laquelle de ces valeurs est **vraie** ?',
          choices: ['`" "` (un espace)', '`0.0`', '`[]`', '`None`'], answer: 0,
          explain: 'Une chaîne qui contient un espace n’est **pas vide** : elle est vraie. `0.0`, la liste vide et `None` sont faux.',
          verify: { program: 'print(bool(" "), bool(0.0), bool([]), bool(None))', expect: 'True False False False' },
        },
      ],
    },
    {
      id: '2-3',
      name: 'Les remous du while',
      goal: 4,
      monsters: ['py_break', 'py_truthy', 'py_break'],
      lesson: [
        {
          text: '`while` répète son bloc **tant que** la condition est vraie. Il faut que quelque chose change dans la boucle, sinon elle tourne pour toujours !',
          code: py`
            rames = 3
            while rames > 0:
                print("Coup de rame", rames)
                rames -= 1
            print("Arrivé !")
          `,
          out: 'Coup de rame 3\nCoup de rame 2\nCoup de rame 1\nArrivé !',
        },
        {
          text: '`break` sort immédiatement de la boucle. `continue` saute la fin du tour en cours et passe au suivant.',
          code: py`
            n = 0
            while n < 10:
                n += 1
                if n % 2 == 0:
                    continue
                if n > 7:
                    break
                print(n)
          `,
          out: '1\n3\n5\n7',
        },
        {
          text: 'Un motif courant : `while True`, avec un `break` à l’intérieur. Pratique pour redemander une saisie jusqu’à ce qu’elle soit correcte.',
          code: py`
            essais = 0
            while True:
                essais += 1
                if essais == 3:
                    break
            print("Essais :", essais)
          `,
          out: 'Essais : 3',
        },
        {
          text: 'Une boucle peut avoir un `else` : il s’exécute si la boucle se termine **normalement**, sans `break`. C’est rare, mais utile pour les recherches.',
          code: py`
            n = 5
            while n > 0:
                n -= 2
            else:
                print("Fini sans break, n =", n)
          `,
          out: 'Fini sans break, n = -1',
        },
      ],
      questions: [
        {
          id: 'py-2-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            i = 0
            while i < 3:
                print(i, end=" ")
                i += 1
          `,
          choices: ['0 1 2', '1 2 3', '0 1 2 3', '0'], answer: 0,
          explain: '`i` vaut 0, 1, puis 2 : à chaque tour, la condition `i < 3` est vraie. Quand `i` atteint 3, elle devient fausse et la boucle s’arrête, sans afficher 3.',
          verify: { expect: '0 1 2' },
        },
        {
          id: 'py-2-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = 0
            while n < 6:
                n += 1
                if n == 2:
                    continue
                if n == 5:
                    break
                print(n)
          `,
          choices: ['1\n3\n4', '1\n2\n3\n4', '1\n3\n4\n5', '1\n3\n4\n6'], answer: 0,
          explain: 'Quand `n` vaut 2, `continue` saute le `print`. Quand `n` vaut 5, `break` sort de la boucle avant d’afficher. Restent 1, 3 et 4.',
          verify: { expect: '1\n3\n4' },
        },
        {
          id: 'py-2-3-c', type: 'bug',
          prompt: 'Ce programme devrait afficher `10` (1 + 2 + 3 + 4), mais il ne s’arrête jamais. Quelle ligne est fautive ?',
          code: py`
            total = 0
            n = 1
            while n <= 4:
                total += n
                n -= 1
            print(total)
          `,
          answer: 5,
          explain: '`n` **diminue** au lieu d’augmenter : il reste toujours inférieur ou égal à 4, et la condition ne devient jamais fausse. Avec `n += 1`, la boucle s’arrête après 4 tours.',
          verify: { fix: '    n += 1', expect: '10' },
        },
        {
          id: 'py-2-3-d', type: 'fill',
          prompt: 'Complète pour afficher `0`.',
          code: py`
            n = 9
            while n ___ 3:
                n -= 3
            print(n)
          `,
          choices: ['>=', '>', '!=', '<'], answer: 0,
          explain: 'Avec `>=`, la boucle tourne pour 9, 6 et 3 : `n` descend jusqu’à 0. Avec `>` ou `!=`, elle s’arrêterait à 3, et avec `<`, elle ne tournerait même pas.',
          verify: { expect: '0' },
        },
        {
          id: 'py-2-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            x = 1
            while x < 50:
                x *= 3
            print(x)
          `,
          answer: ['81'],
          explain: '`x` vaut 1, 3, 9, 27… Comme 27 < 50, la boucle fait encore un tour : `x` devient 81. La condition n’est testée qu’au **début** de chaque tour.',
          verify: { expect: '81' },
        },
        {
          id: 'py-2-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = 0
            while n < 5:
                if n == 3:
                    break
                n += 1
            else:
                print("complet")
            print(n)
          `,
          choices: ['3', 'complet\n3', 'complet\n5', '5'], answer: 0,
          explain: 'La boucle est interrompue par `break` quand `n` vaut 3. Le `else` d’une boucle ne s’exécute **que** si elle se termine sans `break` : il est donc sauté.',
          verify: { expect: '3' },
        },
        {
          id: 'py-2-3-g', type: 'choice',
          prompt: 'Que fait `continue` dans une boucle `while` ?',
          choices: [
            'Il passe directement au tour suivant (la condition est testée à nouveau)',
            'Il sort de la boucle',
            'Il relance le programme depuis le début',
            'Il met la boucle en pause jusqu’à un appui sur Entrée',
          ],
          answer: 0,
          explain: '`continue` abandonne la fin du tour en cours et remonte à la condition du `while`. C’est `break` qui sort de la boucle.',
          verify: {
            program: py`
              n = 0
              vus = 0
              while n < 4:
                  n += 1
                  if n == 2:
                      continue
                  vus += 1
              print(vus)
            `,
            expect: '3',
          },
        },
      ],
    },
    {
      id: '2-4',
      name: 'Le radeau for',
      goal: 4,
      monsters: ['py_range', 'py_break', 'py_range'],
      lesson: [
        {
          text: '`for` parcourt une séquence, élément par élément. Sur une chaîne, il donne chaque **caractère**.',
          code: py`
            for lettre in "Sss":
                print(lettre)
          `,
          out: 'S\ns\ns',
        },
        {
          text: '`range(n)` produit les entiers de **0 à n − 1** : `range(3)` donne 0, 1, 2. Avec deux arguments, `range(a, b)` va de `a` à `b − 1`. La borne de fin n’est **jamais** incluse.',
          code: py`
            for i in range(3):
                print(i, end=" ")
            print()
            for i in range(2, 5):
                print(i, end=" ")
          `,
          out: '0 1 2 \n2 3 4',
        },
        {
          text: 'Un troisième argument fixe le **pas** : `range(0, 10, 3)` donne 0, 3, 6, 9. Avec un pas négatif, on compte à rebours.',
          code: py`
            for i in range(0, 10, 3):
                print(i, end=" ")
            print()
            for i in range(3, 0, -1):
                print(i, end=" ")
          `,
          out: '0 3 6 9 \n3 2 1',
        },
        {
          text: 'Les boucles s’imbriquent : pour chaque tour de la boucle extérieure, la boucle intérieure fait **tous** ses tours. Un `break` ne sort que de la boucle la plus proche.',
          code: py`
            for x in range(1, 3):
                for y in range(1, 4):
                    print(x * y, end=" ")
                print()
          `,
          out: '1 2 3 \n2 4 6',
        },
      ],
      questions: [
        {
          id: 'py-2-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for i in range(4):
                print(i, end="")
          `,
          choices: ['0123', '1234', '01234', '123'], answer: 0,
          explain: '`range(4)` donne 4 valeurs, de 0 à 3. La borne 4 n’est jamais atteinte.',
          verify: { expect: '0123' },
        },
        {
          id: 'py-2-4-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for i in range(10, 0, -3):
                print(i, end=" ")
          `,
          choices: ['10 7 4 1', '10 7 4 1 0', '10 7 4', '9 6 3'], answer: 0,
          explain: 'On part de 10 et on retire 3 à chaque fois : 10, 7, 4, 1. La valeur suivante, −2, dépasse la borne 0 (exclue) : la boucle s’arrête.',
          verify: { expect: '10 7 4 1' },
        },
        {
          id: 'py-2-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            total = 0
            for n in range(1, 5):
                total += n
            print(total)
          `,
          choices: ['10', '15', '6', '4'], answer: 0,
          explain: '`range(1, 5)` donne 1, 2, 3 et 4 (5 est exclu) : 1 + 2 + 3 + 4 = 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-2-4-d', type: 'bug',
          prompt: 'Ce programme devrait compter de 1 à 5, mais il s’arrête à 4. Quelle ligne est fautive ?',
          code: py`
            nombre = 5
            print("Compte :")
            for i in range(1, nombre):
                print(i, end=" ")
          `,
          answer: 3,
          explain: 'La borne de fin de `range` est **exclue** : `range(1, 5)` s’arrête à 4. Pour inclure 5, il faut `range(1, nombre + 1)`.',
          verify: { fix: 'for i in range(1, nombre + 1):', expect: 'Compte :\n1 2 3 4 5' },
        },
        {
          id: 'py-2-4-e', type: 'fill',
          prompt: 'Complète pour afficher `0 2 4 6 8`.',
          code: py`
            for i in range(0, 10, ___):
                print(i, end=" ")
          `,
          choices: ['2', '1', '3', '10'], answer: 0,
          explain: 'Le troisième argument est le **pas** : de 2 en 2, on obtient 0, 2, 4, 6, 8. Le 10 est exclu.',
          verify: { expect: '0 2 4 6 8' },
        },
        {
          id: 'py-2-4-f', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            n = 0
            for c in "banane":
                if c == "a":
                    n += 1
            print(n)
          `,
          answer: ['2'],
          explain: 'La boucle passe sur chaque lettre de `"banane"` : b, a, n, a, n, e. Le `a` apparaît deux fois.',
          verify: { expect: '2' },
        },
        {
          id: 'py-2-4-g', type: 'order',
          prompt: 'Remets les lignes dans l’ordre pour afficher `3 2 1 Partez !`',
          lines: [
            'compte = 3',
            'while compte > 0:',
            '    print(compte, end=" ")',
            '    compte -= 1',
            'print("Partez !")',
          ],
          explain: 'On initialise le compteur, puis la boucle affiche et décrémente tant qu’il est positif. Le `print("Partez !")` n’est pas indenté : il s’exécute une seule fois, après la boucle.',
          verify: { expect: '3 2 1 Partez !' },
        },
      ],
    },
    {
      id: '2-B',
      name: 'Le Caïman While-True',
      goal: 6,
      monsters: ['py_while'],
      boss: {
        taunt: [
          'Crrrr… Je suis le **CAÏMAN WHILE-TRUE** !',
          'Je tourne dans ce fleuve depuis des siècles : ma condition ne devient **jamais** fausse. Entre dans ma boucle… et tu n’en sortiras plus !',
        ],
        defeat: ['Crrr… un `break`… je n’en avais jamais vu…', 'Va… La canopée t’attend… avec ses listes interminables…'],
      },
      lesson: [
        {
          text: 'Le Caïman connaît toutes les boucles. Retiens bien : `for` quand on sait **sur quoi** on boucle (une séquence, un `range`), `while` quand on boucle **tant qu’**une condition tient.',
          code: py`
            for i in range(3):
                print("for", i)
            k = 0
            while k < 2:
                print("while", k)
                k += 1
          `,
          out: 'for 0\nfor 1\nfor 2\nwhile 0\nwhile 1',
        },
        {
          text: 'Le `else` d’une boucle `for` s’exécute si on n’a jamais fait `break`. Idéal pour dire « je n’ai rien trouvé ».',
          code: py`
            for n in range(2, 5):
                if 7 % n == 0:
                    print("diviseur", n)
                    break
            else:
                print("7 est premier")
          `,
          out: '7 est premier',
        },
        {
          text: 'Dernier conseil : modifier la variable d’un `for` ne change pas le nombre de tours. `range` a déjà prévu toutes ses valeurs !',
          code: py`
            for i in range(3):
                print(i)
                i = 10
          `,
          out: '0\n1\n2',
        },
      ],
      questions: [
        {
          id: 'py-2-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for x in range(3):
                for y in range(3):
                    if y == x:
                        break
                    print(x, y)
          `,
          choices: ['1 0\n2 0\n2 1', '0 0\n1 1\n2 2', '1 0\n2 1', '0 1\n0 2\n1 2'], answer: 0,
          explain: 'Le `break` ne sort que de la boucle sur `y`. Pour `x = 0`, on sort tout de suite ; pour `x = 1`, on affiche `1 0` ; pour `x = 2`, on affiche `2 0` et `2 1` avant de sortir.',
          verify: { expect: '1 0\n2 0\n2 1' },
        },
        {
          id: 'py-2-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for c in "jungle":
                if c == "z":
                    print("trouvé")
                    break
            else:
                print("pas de z")
          `,
          choices: ['pas de z', 'trouvé', 'trouvé\npas de z', 'jungle'], answer: 0,
          explain: 'Aucune lettre de `"jungle"` n’est un `z` : la boucle va jusqu’au bout sans `break`, et son `else` s’exécute.',
          verify: { expect: 'pas de z' },
        },
        {
          id: 'py-2-b-c', type: 'bug',
          prompt: 'Ce programme devrait afficher 14 (1 + 4 + 9), mais il affiche 9. Quelle ligne est fautive ?',
          code: py`
            total = 0
            for i in range(1, 4):
                carre = i * i
            total += carre
            print(total)
          `,
          answer: 4,
          explain: 'La ligne 4 n’est **pas indentée** : elle se trouve donc **après** la boucle, et ne s’exécute qu’une fois, avec le dernier carré (9). En Python, c’est l’indentation qui décide de ce qui est dans la boucle !',
          verify: { fix: '    total += carre', expect: '14' },
        },
        {
          id: 'py-2-b-d', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            n = 100
            etapes = 0
            while n > 1:
                n //= 2
                etapes += 1
            print(etapes)
          `,
          answer: ['6'],
          explain: '`n` passe par 50, 25, 12, 6, 3 puis 1 : six divisions entières par 2 avant que la condition `n > 1` devienne fausse.',
          verify: { expect: '6' },
        },
        {
          id: 'py-2-b-e', type: 'fill',
          prompt: 'Complète pour afficher `1 2 4 8`.',
          code: py`
            x = 1
            while x ___ 8:
                print(x, end=" ")
                x *= 2
          `,
          choices: ['<=', '<', '!=', '>'], answer: 0,
          explain: 'Avec `<=`, le tour où `x` vaut 8 est encore exécuté, puis `x` passe à 16 et la boucle s’arrête. Avec `<` ou `!=`, on s’arrêterait avant d’afficher 8.',
          verify: { expect: '1 2 4 8' },
        },
        {
          id: 'py-2-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for i in range(5):
                if i % 2:
                    continue
                print(i, end="")
          `,
          choices: ['024', '13', '01234', '0'], answer: 0,
          explain: '`i % 2` vaut 1 (vrai) pour les nombres impairs : `continue` saute alors le `print`. Seuls les nombres pairs 0, 2 et 4 sont affichés.',
          verify: { expect: '024' },
        },
        {
          id: 'py-2-b-g', type: 'choice',
          prompt: 'Combien de fois `print` est-il appelé ?',
          code: py`
            for i in range(2, 10, 2):
                for j in range(i):
                    print(j)
          `,
          choices: ['20', '8', '4', '40'], answer: 0,
          explain: '`i` prend les valeurs 2, 4, 6 et 8, et la boucle intérieure fait `i` tours à chaque fois : 2 + 4 + 6 + 8 = 20.',
          verify: {
            program: py`
              n = 0
              for i in range(2, 10, 2):
                  for j in range(i):
                      n += 1
              print(n)
            `,
            expect: '20',
          },
        },
        {
          id: 'py-2-b-h', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            n = 10
            while n > 0:
                n -= 4
                if n == 2:
                    break
            else:
                print("sorti normalement")
            print(n)
          `,
          choices: ['2', 'sorti normalement\n-2', '-2', 'sorti normalement\n2'], answer: 0,
          explain: '`n` passe de 10 à 6, puis à 2 : le `break` s’exécute. Comme la boucle a été interrompue, son `else` est sauté.',
          verify: { expect: '2' },
        },
      ],
    },
  ],
};
