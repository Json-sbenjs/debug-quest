// JOUR 6 — Cascades des Exceptions : try/except, else/finally, raise, fichiers, modules.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z6: Zone = {
  id: 6,
  name: 'Cascades des Exceptions',
  short: 'exceptions',
  tag: 'JOUR 6',
  biome: 'falls',
  intro: 'Sixième étape : les **Cascades des Exceptions**. Les erreurs tombent de partout, comme l’eau : division par zéro, clé absente, fichier introuvable… Ici, on apprend à les **rattraper** avant qu’elles n’emportent le programme !',
  levels: [
    {
      id: '6-1',
      name: 'Rattraper les erreurs',
      goal: 4,
      monsters: ['py_zero', 'py_value', 'py_zero'],
      lesson: [
        {
          text: 'Quand une erreur survient, Python lève une **exception** : si personne ne la rattrape, le programme s’arrête et affiche un **traceback**. Un bloc `try` / `except` permet de la rattraper.',
          code: py`
            try:
                print(10 / 0)
            except ZeroDivisionError:
                print("Division par zéro !")
            print("Le programme continue")
          `,
          out: 'Division par zéro !\nLe programme continue',
        },
        {
          text: 'Dès qu’une ligne du `try` lève une exception, la fin du `try` est **sautée** : Python file directement au `except` correspondant.',
          code: py`
            try:
                n = int("douze")
                print("Converti !")
            except ValueError:
                print("Ce n'est pas un nombre")
          `,
          out: "Ce n'est pas un nombre",
        },
        {
          text: 'Les exceptions les plus courantes : `ValueError` (mauvaise valeur), `TypeError` (mauvais type), `KeyError`, `IndexError`, `ZeroDivisionError`, `NameError`… Un `except` peut en rattraper plusieurs, et `as` récupère l’objet exception.',
          code: py`
            for valeur in ["3", "zéro", None]:
                try:
                    print(10 // int(valeur))
                except (ValueError, TypeError) as e:
                    print("Erreur :", type(e).__name__)
          `,
          out: '3\nErreur : ValueError\nErreur : TypeError',
        },
        {
          text: 'Les `except` sont testés **dans l’ordre**, et `Exception` attrape presque tout. Un `except:` tout nu attrape même ce qu’il ne faut pas (comme Ctrl+C) : la PEP 8 l’interdit. Sois précis !',
          code: py`
            try:
                [1, 2][5]
            except IndexError:
                print("Indice hors liste")
            except Exception:
                print("Autre erreur")
          `,
          out: 'Indice hors liste',
        },
      ],
      questions: [
        {
          id: 'py-6-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                print("A")
                x = 1 / 0
                print("B")
            except ZeroDivisionError:
                print("C")
            print("D")
          `,
          choices: ['A\nC\nD', 'A\nB\nC\nD', 'C\nD', 'A\nD'], answer: 0,
          explain: '`A` s’affiche, puis la division lève l’exception : le reste du `try` (`B`) est sauté. Le `except` affiche `C`, et le programme continue normalement avec `D`.',
          verify: { expect: 'A\nC\nD' },
        },
        {
          id: 'py-6-1-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                n = int("4.5")
            except ValueError:
                n = -1
            print(n)
          `,
          choices: ['-1', '4', '4.5', '5'], answer: 0,
          explain: '`int()` n’accepte qu’un texte d’**entier** : `"4.5"` lève une `ValueError`. (Il faudrait passer par `float("4.5")`, puis `int()`.) Le `except` met donc `n` à −1.',
          verify: { expect: '-1' },
        },
        {
          id: 'py-6-1-c', type: 'bug',
          prompt: 'Ce programme plante malgré le `try`. Quelle ligne est fautive ?',
          code: py`
            stock = {"kiwi": 3}
            try:
                print(stock["mangue"])
            except IndexError:
                print("Pas de mangue")
          `,
          answer: 4,
          explain: 'Une clé absente lève une `KeyError`, pas une `IndexError` (qui concerne les listes). Un `except` ne rattrape que le type indiqué : l’exception passe au travers et le programme plante.',
          verify: { raises: "KeyError: 'mangue'", fix: 'except KeyError:', expect: 'Pas de mangue' },
        },
        {
          id: 'py-6-1-d', type: 'fill',
          prompt: 'Complète pour afficher `oups`.',
          code: py`
            try:
                print([1, 2, 3][3])
            except ___:
                print("oups")
          `,
          choices: ['IndexError', 'KeyError', 'ValueError', 'ZeroDivisionError'], answer: 0,
          explain: 'L’indice 3 n’existe pas dans une liste de 3 éléments : c’est une `IndexError`. Avec un autre type, l’exception ne serait pas rattrapée.',
          verify: { expect: 'oups' },
        },
        {
          id: 'py-6-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            total = 0
            for v in ["1", "x", "2"]:
                try:
                    total += int(v)
                except ValueError:
                    total += 10
            print(total)
          `,
          answer: ['13'],
          explain: '`"1"` et `"2"` se convertissent, mais `"x"` lève une `ValueError` : on ajoute 10 à la place. Total : 1 + 10 + 2 = 13.',
          verify: { expect: '13' },
        },
        {
          id: 'py-6-1-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                int("abc")
            except ValueError as e:
                print(type(e).__name__)
          `,
          choices: ['ValueError', 'TypeError', 'abc', 'e'], answer: 0,
          explain: '`as e` donne accès à l’objet exception. `type(e).__name__` est le nom de sa classe : `ValueError`, car `"abc"` est bien une chaîne… mais pas un nombre.',
          verify: { expect: 'ValueError' },
        },
        {
          id: 'py-6-1-g', type: 'choice',
          prompt: 'Que se passe-t-il si une exception n’est rattrapée par **aucun** `except` ?',
          choices: [
            'Le programme s’arrête et affiche un traceback',
            'Python ignore la ligne et continue',
            'Python relance le `try` depuis le début',
            'La variable concernée vaut `None`',
          ],
          answer: 0,
          explain: 'L’exception remonte jusqu’en haut du programme. Si personne ne la rattrape, Python affiche le **traceback** (le chemin des appels et le type d’erreur) et s’arrête.',
          verify: {
            program: py`
              try:
                  1 / 0
              except KeyError:
                  print("rattrapé")
            `,
            raises: 'ZeroDivisionError',
          },
        },
      ],
    },
    {
      id: '6-2',
      name: 'else, finally, raise',
      goal: 4,
      monsters: ['py_finally', 'py_zero', 'py_finally'],
      lesson: [
        {
          text: 'Un `try` peut avoir un `else` (exécuté seulement s’il n’y a **pas** eu d’exception) et un `finally` (exécuté **toujours**, exception ou pas). `finally` sert à ranger : fermer un fichier, libérer une ressource.',
          code: py`
            for d in [2, 0]:
                try:
                    r = 10 / d
                except ZeroDivisionError:
                    print("Échec")
                else:
                    print("Résultat :", r)
                finally:
                    print("Fin du calcul")
          `,
          out: 'Résultat : 5.0\nFin du calcul\nÉchec\nFin du calcul',
        },
        {
          text: '`raise` lève une exception soi-même, avec un message. C’est la façon propre de signaler qu’une fonction ne peut pas faire son travail.',
          code: py`
            def boire(eau):
                if eau < 0:
                    raise ValueError("quantité négative")
                return eau


            try:
                boire(-1)
            except ValueError as e:
                print("Refusé :", e)
          `,
          out: 'Refusé : quantité négative',
        },
        {
          text: 'On peut créer ses **propres** exceptions en héritant de `Exception` (on reverra l’héritage au temple). Un simple `pass` suffit comme corps de classe, et la PEP 8 veut un nom qui finit par `Error`, comme `ValueError`.',
          code: py`
            class SacTropLourdError(Exception):
                pass


            try:
                raise SacTropLourdError("32 kg !")
            except SacTropLourdError as e:
                print("Attention :", e)
          `,
          out: 'Attention : 32 kg !',
        },
        {
          text: 'Un `raise` tout seul, dans un `except`, **relance** l’exception en cours : on peut noter le problème… puis laisser quelqu’un d’autre le gérer.',
          code: py`
            def charger():
                try:
                    return int("dix")
                except ValueError:
                    print("Journal : échec du chargement")
                    raise


            try:
                charger()
            except ValueError:
                print("Gestion au niveau supérieur")
          `,
          out: 'Journal : échec du chargement\nGestion au niveau supérieur',
        },
      ],
      questions: [
        {
          id: 'py-6-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                print("essai")
            except ValueError:
                print("erreur")
            else:
                print("succès")
            finally:
                print("fin")
          `,
          choices: ['essai\nsuccès\nfin', 'essai\nfin', 'essai\nerreur\nfin', 'essai\nsuccès'], answer: 0,
          explain: 'Aucune exception : le `except` est sauté, le `else` s’exécute, et le `finally` s’exécute dans tous les cas.',
          verify: { expect: 'essai\nsuccès\nfin' },
        },
        {
          id: 'py-6-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def f():
                try:
                    return "try"
                finally:
                    print("finally")


            print(f())
          `,
          choices: ['finally\ntry', 'try\nfinally', 'try', 'finally'], answer: 0,
          explain: 'Même un `return` ne court-circuite pas le `finally` : il s’exécute **juste avant** que la fonction ne rende la main. `finally` est donc affiché en premier, puis le `print` extérieur affiche la valeur renvoyée.',
          verify: { expect: 'finally\ntry' },
        },
        {
          id: 'py-6-2-c', type: 'bug',
          prompt: 'Ce programme plante au lieu d’afficher `Erreur : âge négatif`. Quelle ligne est fautive ?',
          code: py`
            def verifier(age):
                if age < 0:
                    raise "âge négatif"
                return age


            try:
                verifier(-5)
            except ValueError as e:
                print("Erreur :", e)
          `,
          answer: 3,
          explain: 'On ne peut lever qu’un **objet exception**, pas une simple chaîne : `raise "…"` provoque une `TypeError`, que le `except ValueError` ne rattrape pas. Il faut `raise ValueError("âge négatif")`.',
          verify: { raises: 'TypeError: exceptions must derive from BaseException', fix: '        raise ValueError("âge négatif")', expect: 'Erreur : âge négatif' },
        },
        {
          id: 'py-6-2-d', type: 'fill',
          prompt: 'Complète pour afficher `erreur` puis `fin`.',
          code: py`
            try:
                x = 1 / 0
            except ZeroDivisionError:
                print("erreur")
            ___:
                print("fin")
          `,
          choices: ['finally', 'else', 'except', 'then'], answer: 0,
          explain: '`finally` s’exécute toujours, même après une exception. Le `else`, lui, ne s’exécute que s’il n’y a **pas** eu d’exception, et un second `except` ne servirait à rien ici.',
          verify: { expect: 'erreur\nfin' },
        },
        {
          id: 'py-6-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            n = 0
            for x in [1, 0, 2]:
                try:
                    n += 10 // x
                except ZeroDivisionError:
                    n -= 1
                finally:
                    n += 1
            print(n)
          `,
          answer: ['17'],
          explain: 'Avec 1 : +10 puis +1 (finally), `n` vaut 11. Avec 0 : −1 puis +1, `n` reste à 11. Avec 2 : +5 puis +1, `n` vaut 17.',
          verify: { expect: '17' },
        },
        {
          id: 'py-6-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class PiegeError(Exception):
                pass


            try:
                raise PiegeError("liane")
            except Exception as e:
                print(type(e).__name__, e)
          `,
          choices: ['PiegeError liane', 'Exception liane', 'PiegeError', 'liane'], answer: 0,
          explain: '`except Exception` rattrape aussi les exceptions **dérivées** d’`Exception`, comme `PiegeError`. L’objet garde son vrai type, et l’afficher donne son message : `liane`.',
          verify: { expect: 'PiegeError liane' },
        },
        {
          id: 'py-6-2-g', type: 'choice',
          prompt: 'Quand le bloc `else` d’un `try` s’exécute-t-il ?',
          choices: [
            'Quand aucune exception n’a été levée dans le `try`',
            'Toujours, comme `finally`',
            'Quand une exception a été rattrapée',
            'Quand aucun `except` ne correspond à l’exception',
          ],
          answer: 0,
          explain: 'Le `else` contient le code à exécuter **seulement si tout s’est bien passé**. Ça évite de mettre trop de lignes dans le `try`, et donc de rattraper des erreurs par accident.',
          verify: {
            program: py`
              try:
                  x = 1
              except ValueError:
                  print("erreur")
              else:
                  print("else")
            `,
            expect: 'else',
          },
        },
      ],
    },
    {
      id: '6-3',
      name: 'Fichiers et with',
      goal: 4,
      monsters: ['py_finally', 'py_value', 'py_finally'],
      lesson: [
        {
          text: '`open(nom, "w")` ouvre un fichier en **écriture** (il est créé, ou vidé s’il existait), et `open(nom)` l’ouvre en **lecture**. `with` ferme le fichier **automatiquement** à la fin du bloc, même en cas d’erreur. Précise toujours l’encodage : `encoding="utf-8"`.',
          code: py`
            with open("carnet.txt", "w", encoding="utf-8") as f:
                f.write("Jour 1 : clairière\n")
                f.write("Jour 2 : fleuve\n")
            with open("carnet.txt", encoding="utf-8") as f:
                print(f.read())
          `,
          out: 'Jour 1 : clairière\nJour 2 : fleuve',
        },
        {
          text: 'Un fichier se lit d’un bloc avec `read()`, ou **ligne par ligne** avec une boucle `for`. Chaque ligne garde son `\\n` final : `strip()` l’enlève.',
          code: py`
            with open("carnet.txt", "w", encoding="utf-8") as f:
                f.write("singe\ntoucan\n")
            with open("carnet.txt", encoding="utf-8") as f:
                for ligne in f:
                    print(ligne.strip().upper())
          `,
          out: 'SINGE\nTOUCAN',
        },
        {
          text: 'Ouvrir en lecture un fichier qui n’existe pas lève une `FileNotFoundError`. On la rattrape comme n’importe quelle exception.',
          code: py`
            try:
                with open("tresor.txt", encoding="utf-8") as f:
                    print(f.read())
            except FileNotFoundError:
                print("Pas de trésor ici")
          `,
          out: 'Pas de trésor ici',
        },
        {
          text: 'Le mode `"a"` (append) **ajoute** à la fin du fichier sans l’effacer. Et `readlines()` renvoie la liste de toutes les lignes.',
          code: py`
            with open("log.txt", "w", encoding="utf-8") as f:
                f.write("a\n")
            with open("log.txt", "a", encoding="utf-8") as f:
                f.write("b\n")
            with open("log.txt", encoding="utf-8") as f:
                print(f.readlines())
          `,
          out: "['a\\n', 'b\\n']",
        },
      ],
      questions: [
        {
          id: 'py-6-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            with open("f.txt", "w", encoding="utf-8") as f:
                f.write("ara")
                f.write("kea")
            with open("f.txt", encoding="utf-8") as f:
                print(f.read())
          `,
          choices: ['arakea', 'ara\nkea', 'kea', 'ara kea'], answer: 0,
          explain: 'Contrairement à `print`, `write` n’ajoute **rien** : ni espace, ni retour à la ligne. Les deux textes sont collés dans le fichier.',
          verify: { expect: 'arakea' },
        },
        {
          id: 'py-6-3-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            for mot in ["un", "deux"]:
                with open("f.txt", "w", encoding="utf-8") as f:
                    f.write(mot)
            with open("f.txt", encoding="utf-8") as f:
                print(f.read())
          `,
          choices: ['deux', 'undeux', 'un', 'un\ndeux'], answer: 0,
          explain: 'Le mode `"w"` **vide** le fichier à chaque ouverture : le second tour efface `un` avant d’écrire `deux`. Pour ajouter à la suite, il faut le mode `"a"`.',
          verify: { expect: 'deux' },
        },
        {
          id: 'py-6-3-c', type: 'bug',
          prompt: 'Ce programme plante au moment de relire le carnet. Quelle ligne est fautive ?',
          code: py`
            with open("notes.txt", "w", encoding="utf-8") as f:
                f.write("jaguar")
            with open("notes.txt", "w", encoding="utf-8") as f:
                print(f.read())
          `,
          answer: 3,
          explain: 'Le fichier est rouvert en mode `"w"` (écriture) : impossible de le lire (`io.UnsupportedOperation: not readable`), et en plus il vient d’être vidé ! Pour lire, on l’ouvre sans mode (ou avec `"r"`).',
          verify: { raises: 'io.UnsupportedOperation: not readable', fix: 'with open("notes.txt", encoding="utf-8") as f:', expect: 'jaguar' },
        },
        {
          id: 'py-6-3-d', type: 'fill',
          prompt: "Complète pour afficher `['a', 'b']`.",
          code: py`
            with open("l.txt", "w", encoding="utf-8") as f:
                f.write("a\n")
            with open("l.txt", "___", encoding="utf-8") as f:
                f.write("b\n")
            with open("l.txt", encoding="utf-8") as f:
                print(f.read().split())
          `,
          choices: ['a', 'w', 'r', 'x'], answer: 0,
          explain: 'Le mode `"a"` ajoute à la fin. `"w"` effacerait le `a`, `"r"` ne permet pas d’écrire, et `"x"` refuse d’ouvrir un fichier qui existe déjà.',
          verify: { expect: "['a', 'b']" },
        },
        {
          id: 'py-6-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            with open("f.txt", "w", encoding="utf-8") as f:
                f.write("1\n2\n3\n")
            with open("f.txt", encoding="utf-8") as f:
                print(len(f.readlines()))
          `,
          answer: ['3'],
          explain: 'Le fichier contient trois lignes, chacune terminée par `\\n` : `readlines()` renvoie `["1\\n", "2\\n", "3\\n"]`.',
          verify: { expect: '3' },
        },
        {
          id: 'py-6-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                f = open("absent.txt", encoding="utf-8")
            except FileNotFoundError:
                print("introuvable")
            else:
                print("ouvert")
                f.close()
          `,
          choices: ['introuvable', 'ouvert', 'introuvable\nouvert', 'None'], answer: 0,
          explain: 'Le fichier n’existe pas : `open` lève une `FileNotFoundError`, rattrapée par le `except`. Le `else` ne s’exécute pas, puisqu’il y a eu une exception.',
          verify: { expect: 'introuvable' },
        },
        {
          id: 'py-6-3-g', type: 'choice',
          prompt: 'Quel est le principal avantage de `with open(…) as f:` ?',
          choices: [
            'Le fichier est fermé automatiquement à la sortie du bloc, même en cas d’erreur',
            'Le fichier est lu plus vite',
            'Le fichier est créé s’il n’existe pas, quel que soit le mode',
            'Le fichier ne peut plus lever d’exception',
          ],
          answer: 0,
          explain: '`with` garantit la fermeture du fichier dès qu’on quitte le bloc, quoi qu’il arrive. Plus besoin d’appeler `f.close()` soi-même, ni de penser au `finally`.',
          verify: {
            program: py`
              with open("f.txt", "w", encoding="utf-8") as f:
                  f.write("x")
              print(f.closed)
            `,
            expect: 'True',
          },
        },
      ],
    },
    {
      id: '6-4',
      name: 'Modules',
      goal: 4,
      monsters: ['py_import', 'py_zero', 'py_import'],
      lesson: [
        {
          text: 'Un **module** est un fichier de code réutilisable. `import math` charge le module de maths, et on utilise ses fonctions avec un point : `math.sqrt`. La PEP 8 veut les imports **tout en haut** du fichier.',
          code: py`
            import math

            print(math.sqrt(16))
            print(math.floor(3.7), math.ceil(3.2))
            print(math.pi > 3)
          `,
          out: '4.0\n3 4\nTrue',
        },
        {
          text: '`from module import nom` importe directement un nom, et `as` lui donne un alias. Évite `from module import *` : on ne sait plus d’où viennent les noms.',
          code: py`
            from math import gcd
            from collections import Counter as Compteur

            print(gcd(12, 18))
            print(Compteur("banane").most_common(1))
          `,
          out: "6\n[('a', 2)]",
        },
        {
          text: 'La bibliothèque standard est immense : `random`, `datetime`, `json`, `os`, `itertools`… « Piles incluses », disent les pythonistes. Un module introuvable lève une `ModuleNotFoundError`.',
          code: py`
            import json

            donnees = {"camp": "fleuve", "jour": 2}
            texte = json.dumps(donnees)
            print(texte)
            print(json.loads(texte)["jour"])
          `,
          out: '{"camp": "fleuve", "jour": 2}\n2',
        },
        {
          text: 'Quand un fichier est lancé directement, sa variable `__name__` vaut `"__main__"` ; quand il est importé, elle vaut le nom du module. D’où le célèbre `if __name__ == "__main__":`, qui n’exécute le programme principal que si on lance le fichier.',
          code: py`
            def main():
                print("Expédition lancée")


            if __name__ == "__main__":
                main()
          `,
          out: 'Expédition lancée',
        },
      ],
      questions: [
        {
          id: 'py-6-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            import math

            print(math.floor(-2.5), math.ceil(-2.5))
          `,
          choices: ['-3 -2', '-2 -3', '-2 -2', '-3 -3'], answer: 0,
          explain: '`floor` arrondit **vers le bas** (vers moins l’infini) : −3. `ceil` arrondit **vers le haut** : −2. Avec les nombres négatifs, « vers le bas » éloigne de zéro !',
          verify: { expect: '-3 -2' },
        },
        {
          id: 'py-6-4-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            from math import sqrt

            print(sqrt(25))
            print(math.sqrt(36))
          `,
          answer: 4,
          explain: '`from math import sqrt` importe **seulement** le nom `sqrt`, pas le module `math` lui-même : `math` n’est pas défini. On écrit donc `sqrt(36)`, ou alors `import math`.',
          verify: { raises: "NameError: name 'math' is not defined", fix: 'print(sqrt(36))', expect: '5.0\n6.0' },
        },
        {
          id: 'py-6-4-c', type: 'output',
          prompt: 'Ce fichier est lancé directement avec `python3 main.py`. Qu’affiche-t-il ?',
          code: py`
            print(__name__)
          `,
          choices: ['__main__', 'main', 'main.py', '__name__'], answer: 0,
          explain: 'Le fichier lancé directement s’appelle toujours `"__main__"` pour Python. S’il était importé par un autre fichier, `__name__` vaudrait `"main"`, le nom du module.',
          verify: { expect: '__main__' },
        },
        {
          id: 'py-6-4-d', type: 'fill',
          prompt: 'Complète pour afficher `3.0`.',
          code: py`
            ___ math import sqrt

            print(sqrt(9))
          `,
          choices: ['from', 'import', 'use', 'include'], answer: 0,
          explain: 'La syntaxe est `from module import nom`. `use` et `include` n’existent pas en Python (ce sont des mots d’autres langages).',
          verify: { expect: '3.0' },
        },
        {
          id: 'py-6-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            from collections import Counter

            c = Counter("tapir")
            print(c["p"] + c["z"])
          `,
          answer: ['1'],
          explain: '`Counter` compte les lettres : `p` apparaît une fois. Contrairement à un dictionnaire normal, une clé absente comme `"z"` vaut simplement 0, sans `KeyError`.',
          verify: { expect: '1' },
        },
        {
          id: 'py-6-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            import math as m

            print(m.gcd(8, 12), m.factorial(4))
          `,
          choices: ['4 24', '24 4', '4 16', '2 24'], answer: 0,
          explain: '`as m` donne au module un nom plus court. `gcd(8, 12)` est le plus grand diviseur commun, 4, et `factorial(4)` vaut 1 × 2 × 3 × 4 = 24.',
          verify: { expect: '4 24' },
        },
        {
          id: 'py-6-4-g', type: 'choice',
          prompt: 'Que se passe-t-il avec `import jungle_secrete` si ce module n’existe pas ?',
          choices: ['Une `ModuleNotFoundError`', 'Une `NameError`', 'Une `FileNotFoundError`', 'Rien : un module vide est créé'], answer: 0,
          explain: 'Python cherche le module dans la bibliothèque standard, les paquets installés et le dossier du programme. S’il ne le trouve nulle part : `ModuleNotFoundError: No module named \'jungle_secrete\'`.',
          verify: { program: 'import jungle_secrete', raises: "ModuleNotFoundError: No module named 'jungle_secrete'" },
        },
      ],
    },
    {
      id: '6-B',
      name: 'Le Scorpion Except',
      goal: 6,
      monsters: ['py_except'],
      boss: {
        taunt: [
          'Clic clac ! Je suis le **SCORPION EXCEPT** !',
          'Mon dard attrape **tout** : les erreurs, les fautes de frappe, même tes Ctrl+C. Un `except` tout nu, et plus personne ne sait ce qui a planté !',
        ],
        defeat: ['Mon dard… attrapé… par une exception plus précise…', 'Tu sais rattraper les erreurs… Le temple t’attend… avec ses classes et ses objets…'],
      },
      lesson: [
        {
          text: 'Le Scorpion avale toutes les erreurs. Pour le battre, suis le chemin d’une exception : elle **remonte** les appels de fonction, jusqu’au premier `try` qui sait la rattraper.',
          code: py`
            def niveau_3():
                return 1 / 0


            def niveau_2():
                return niveau_3()


            try:
                niveau_2()
            except ZeroDivisionError:
                print("Rattrapée tout en haut")
          `,
          out: 'Rattrapée tout en haut',
        },
        {
          text: 'Les exceptions forment une **hiérarchie** : `ZeroDivisionError` est une sorte d’`ArithmeticError`, elle-même une sorte d’`Exception`. Un `except` rattrape aussi les **sous-types** : place donc les plus précis en premier.',
          code: py`
            try:
                1 / 0
            except ArithmeticError:
                print("Erreur de calcul")
            except ZeroDivisionError:
                print("Jamais atteint")
          `,
          out: 'Erreur de calcul',
        },
        {
          text: 'Dernier conseil : `assert condition, message` vérifie une hypothèse, et lève une `AssertionError` si elle est fausse. Pratique pour attraper les bugs tôt.',
          code: py`
            def vitesse(distance, temps):
                assert temps > 0, "le temps doit être positif"
                return distance / temps


            try:
                vitesse(10, 0)
            except AssertionError as e:
                print("Hypothèse fausse :", e)
          `,
          out: 'Hypothèse fausse : le temps doit être positif',
        },
      ],
      questions: [
        {
          id: 'py-6-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            def lire(d, cle):
                return d[cle]


            try:
                print(lire({"a": 1}, "a"))
                print(lire({"a": 1}, "b"))
            except KeyError as e:
                print("clé manquante :", e)
          `,
          choices: ["1\nclé manquante : 'b'", '1\nclé manquante : b', "clé manquante : 'b'", '1\nNone'], answer: 0,
          explain: 'Le premier appel affiche 1. Le second lève une `KeyError` **dans** la fonction ; elle remonte jusqu’au `try`. Afficher une `KeyError` montre la clé avec ses guillemets : `\'b\'`.',
          verify: { expect: "1\nclé manquante : 'b'" },
        },
        {
          id: 'py-6-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                int("x")
            except Exception:
                print("général")
            except ValueError:
                print("précis")
          `,
          choices: ['général', 'précis', 'général\nprécis', 'x'], answer: 0,
          explain: 'Les `except` sont testés dans l’ordre, et `ValueError` **est** une sorte d’`Exception` : le premier bloc la rattrape. Le second ne sera jamais atteint. Mets toujours les exceptions précises en premier !',
          verify: { expect: 'général' },
        },
        {
          id: 'py-6-b-c', type: 'bug',
          prompt: 'Ce programme affiche `0` au lieu de la moyenne, `13.0`. Quelle ligne est fautive ?',
          code: py`
            def moyenne(notes):
                try:
                    return sum(notes) / len(note)
                except:
                    return 0


            print(moyenne([12, 14]))
          `,
          answer: 3,
          explain: 'La faute de frappe `len(note)` lève une `NameError`… aussitôt avalée par le `except:` tout nu, qui renvoie 0 sans rien dire ! Corrige la ligne 3, et ne rattrape que ce que tu attends : `except ZeroDivisionError:`. (Le `except:` nu est d’ailleurs **hors PEP 8**.)',
          verify: { fix: '        return sum(notes) / len(notes)', expect: '13.0' },
        },
        {
          id: 'py-6-b-d', type: 'fill',
          prompt: 'Complète pour afficher `noté` puis `rattrapée dehors`.',
          code: py`
            try:
                try:
                    1 / 0
                except ZeroDivisionError:
                    print("noté")
                    ___
            except ZeroDivisionError:
                print("rattrapée dehors")
          `,
          choices: ['raise', 'pass', 'return', 'continue'], answer: 0,
          explain: 'Un `raise` seul **relance** l’exception en cours : le `try` extérieur la rattrape à son tour. Avec `pass`, elle s’arrêterait au premier `except` ; `return` et `continue` n’ont pas de sens hors d’une fonction ou d’une boucle.',
          verify: { expect: 'noté\nrattrapée dehors' },
        },
        {
          id: 'py-6-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            def f(x):
                try:
                    return 10 // x
                except ZeroDivisionError:
                    return -1
                finally:
                    print("F", end="")


            print(f(0))
          `,
          answer: ['F-1'],
          explain: 'Le `except` prépare le `return -1`, mais le `finally` s’exécute **avant** que la fonction ne rende la main : il affiche `F` sans retour à la ligne. Puis le `print` extérieur affiche −1 juste derrière.',
          verify: { expect: 'F-1' },
        },
        {
          id: 'py-6-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            try:
                assert 2 + 2 == 5, "maths cassées"
            except AssertionError as e:
                print(e)
          `,
          choices: ['maths cassées', 'AssertionError', 'False', '2 + 2 == 5'], answer: 0,
          explain: 'La condition est fausse : `assert` lève une `AssertionError` avec le message donné après la virgule. Afficher l’exception affiche ce message.',
          verify: { expect: 'maths cassées' },
        },
        {
          id: 'py-6-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            resultats = []
            for x in ["1", "a"]:
                try:
                    n = int(x)
                except ValueError:
                    resultats.append("E")
                else:
                    resultats.append("OK")
                finally:
                    resultats.append("F")
            print(resultats)
          `,
          choices: ["['OK', 'F', 'E', 'F']", "['OK', 'E']", "['OK', 'F', 'E']", "['F', 'OK', 'F', 'E']"], answer: 0,
          explain: 'Pour `"1"`, pas d’exception : `else` puis `finally`. Pour `"a"`, `ValueError` : `except` puis `finally`. Le `finally` passe à **chaque** tour, toujours en dernier.',
          verify: { expect: "['OK', 'F', 'E', 'F']" },
        },
        {
          id: 'py-6-b-h', type: 'choice',
          prompt: 'Pourquoi la PEP 8 interdit-elle le `except:` tout nu ?',
          choices: [
            'Parce qu’il rattrape absolument tout, fautes de frappe et Ctrl+C compris, et cache les vrais bugs',
            'Parce qu’il est plus lent qu’un `except` précis',
            'Parce qu’il ne rattrape aucune exception',
            'Parce qu’il est interdit depuis Python 3',
          ],
          answer: 0,
          explain: 'Un `except:` nu rattrape même une `NameError` due à une faute de frappe : le bug devient invisible. Il faut nommer les exceptions attendues, ou au pire écrire `except Exception:`.',
          verify: {
            program: py`
              try:
                  pirnt("x")
              except:
                  print("tout est rattrapé")
            `,
            expect: 'tout est rattrapé',
          },
        },
      ],
    },
  ],
};
