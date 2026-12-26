// JOUR 7 — Temple des Objets : classes, méthodes spéciales, héritage, propriétés, dataclasses.
import type { Zone } from '../types';
import { py } from '../dsl';

export const Z7: Zone = {
  id: 7,
  name: 'Temple des Objets',
  short: 'objets',
  tag: 'JOUR 7',
  biome: 'temple',
  intro: 'Septième étape : le **Temple des Objets**. Ses statues ont toutes été taillées dans des **moules** : les classes. Chaque statue a ses attributs, ses méthodes… et certaines héritent de leurs ancêtres. Avance prudemment entre les colonnes !',
  levels: [
    {
      id: '7-1',
      name: 'Le moule des classes',
      goal: 4,
      monsters: ['py_self', 'py_attr', 'py_self'],
      lesson: [
        {
          text: 'Une **classe** est un moule, et chaque **objet** (ou instance) fabriqué avec ce moule a ses propres **attributs**. La méthode spéciale `__init__` les initialise à la création, et `self` désigne l’objet lui-même.',
          code: py`
            class Explorateur:
                def __init__(self, nom, energie):
                    self.nom = nom
                    self.energie = energie


            ada = Explorateur("Ada", 10)
            print(ada.nom, ada.energie)
          `,
          out: 'Ada 10',
        },
        {
          text: 'Une **méthode** est une fonction définie dans la classe. Son premier paramètre est toujours `self` : quand on appelle `ada.marcher(3)`, Python passe `ada` comme `self`.',
          code: py`
            class Explorateur:
                def __init__(self, nom):
                    self.nom = nom
                    self.energie = 10

                def marcher(self, km):
                    self.energie -= km
                    return self.energie


            ada = Explorateur("Ada")
            print(ada.marcher(3))
            print(ada.marcher(2))
          `,
          out: '7\n5',
        },
        {
          text: 'Chaque objet a **ses propres** attributs : modifier l’un ne touche pas l’autre.',
          code: py`
            class Gourde:
                def __init__(self):
                    self.eau = 100


            a = Gourde()
            b = Gourde()
            a.eau -= 30
            print(a.eau, b.eau)
          `,
          out: '70 100',
        },
        {
          text: 'Lire un attribut qui n’existe pas lève une `AttributeError`, et `hasattr` permet de tester avant. La PEP 8 veut des noms de classes en **CapWords** (`GrandExplorateur`), et des méthodes et attributs en snake_case.',
          code: py`
            class Gourde:
                def __init__(self):
                    self.eau = 100


            g = Gourde()
            print(hasattr(g, "eau"), hasattr(g, "the"))
            print(type(g).__name__)
          `,
          out: 'True False\nGourde',
        },
      ],
      questions: [
        {
          id: 'py-7-1-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Coffre:
                def __init__(self, pieces):
                    self.pieces = pieces


            c = Coffre(5)
            c.pieces += 3
            print(c.pieces)
          `,
          choices: ['8', '5', '3', 'None'], answer: 0,
          explain: '`Coffre(5)` crée l’objet et appelle `__init__`, qui range 5 dans `c.pieces`. On ajoute ensuite 3 à cet attribut.',
          verify: { expect: '8' },
        },
        {
          id: 'py-7-1-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            class Singe:
                def __init__(self, nom):
                    self.nom = nom

                def crier():
                    return self.nom + " : hou hou !"


            s = Singe("Kiki")
            print(s.crier())
          `,
          answer: 5,
          explain: 'Une méthode reçoit **toujours** l’objet en premier argument. `s.crier()` appelle en réalité `Singe.crier(s)` : la méthode doit donc déclarer `self`, sinon `TypeError`.',
          verify: { raises: 'TypeError: Singe.crier() takes 0 positional arguments but 1 was given', fix: '    def crier(self):', expect: 'Kiki : hou hou !' },
        },
        {
          id: 'py-7-1-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Compteur:
                def __init__(self):
                    self.n = 0

                def plus(self):
                    self.n += 1


            a = Compteur()
            b = Compteur()
            a.plus()
            a.plus()
            b.plus()
            print(a.n, b.n)
          `,
          choices: ['2 1', '3 3', '2 2', '1 2'], answer: 0,
          explain: 'Chaque objet a **son propre** attribut `n`, créé par `__init__`. `a` reçoit deux appels à `plus`, et `b` un seul.',
          verify: { expect: '2 1' },
        },
        {
          id: 'py-7-1-d', type: 'fill',
          prompt: 'Complète pour afficher `Coco`.',
          code: py`
            class Perroquet:
                def __init__(self, nom):
                    ___.nom = nom


            p = Perroquet("Coco")
            print(p.nom)
          `,
          choices: ['self', 'this', 'nom', 'p'], answer: 0,
          explain: 'Dans une méthode, l’objet en cours de construction s’appelle `self`. Python n’a pas de mot-clé `this` (c’est en C++ ou en Java), et `p` n’existe pas encore pendant l’appel à `__init__`.',
          verify: { expect: 'Coco' },
        },
        {
          id: 'py-7-1-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            class Sac:
                def __init__(self):
                    self.objets = []

                def ajouter(self, objet):
                    self.objets.append(objet)
                    return len(self.objets)


            s = Sac()
            s.ajouter("corde")
            print(s.ajouter("carte"))
          `,
          answer: ['2'],
          explain: 'Le premier appel ajoute `"corde"` (et renvoie 1, que personne n’affiche). Le second ajoute `"carte"` et renvoie la nouvelle longueur : 2.',
          verify: { expect: '2' },
        },
        {
          id: 'py-7-1-f', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            class Torche:
                def __init__(self):
                    self.allumee = False

                def allumer(self):
                    self.allumee = True


            t = Torche()
            t.allumer()
            print(t.allume)
          `,
          answer: 11,
          explain: 'L’attribut s’appelle `allumee`, avec deux `e` : `t.allume` n’existe pas, d’où l’`AttributeError`. Les versions récentes de Python suggèrent même le bon nom (« Did you mean »).',
          verify: { raises: "AttributeError: 'Torche' object has no attribute 'allume'", fix: 'print(t.allumee)', expect: 'True' },
        },
        {
          id: 'py-7-1-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Pont:
                def __init__(self, longueur):
                    self.longueur = longueur

                def doubler(self):
                    return Pont(self.longueur * 2)


            p = Pont(3).doubler().doubler()
            print(p.longueur)
          `,
          choices: ['12', '6', '3', '9'], answer: 0,
          explain: 'Chaque appel à `doubler` fabrique un **nouveau** pont deux fois plus long : 3, puis 6, puis 12. On peut enchaîner les appels car chacun renvoie un objet `Pont`.',
          verify: { expect: '12' },
        },
      ],
    },
    {
      id: '7-2',
      name: 'Méthodes spéciales',
      goal: 4,
      monsters: ['py_classvar', 'py_attr', 'py_classvar'],
      lesson: [
        {
          text: 'Les méthodes **spéciales** (ou « dunder », pour *double underscore*) donnent des super-pouvoirs aux objets. `__str__` définit ce qu’affiche `print`, et `__repr__` la version destinée aux développeurs.',
          code: py`
            class Fruit:
                def __init__(self, nom):
                    self.nom = nom

                def __str__(self):
                    return f"un fruit : {self.nom}"

                def __repr__(self):
                    return f"Fruit({self.nom!r})"


            f = Fruit("mangue")
            print(f)
            print([f])
          `,
          out: "un fruit : mangue\n[Fruit('mangue')]",
        },
        {
          text: '`__eq__` définit `==`, `__lt__` définit `<` (et donc le tri), `__len__` définit `len()`, `__add__` définit `+`… Sans `__eq__`, deux objets ne sont égaux que s’ils sont **le même** objet.',
          code: py`
            class Point:
                def __init__(self, x, y):
                    self.x = x
                    self.y = y

                def __eq__(self, autre):
                    return self.x == autre.x and self.y == autre.y

                def __add__(self, autre):
                    return Point(self.x + autre.x, self.y + autre.y)


            p = Point(1, 2) + Point(3, 4)
            print(p.x, p.y, p == Point(4, 6))
          `,
          out: '4 6 True',
        },
        {
          text: 'Un attribut défini **dans la classe**, hors de `__init__`, est un **attribut de classe** : il est partagé par toutes les instances. Pratique pour un compteur ou une constante… dangereux pour une liste !',
          code: py`
            class Tribu:
                membres = 0

                def __init__(self):
                    Tribu.membres += 1


            Tribu()
            Tribu()
            print(Tribu.membres)
          `,
          out: '2',
        },
        {
          text: 'Pour lire `objet.attr`, Python cherche d’abord dans l’objet, puis dans sa classe. Mais une **affectation** `objet.attr = …` crée toujours l’attribut **sur l’objet**, où il masque celui de la classe.',
          code: py`
            class Lampe:
                couleur = "jaune"


            a = Lampe()
            b = Lampe()
            a.couleur = "rouge"
            print(a.couleur, b.couleur, Lampe.couleur)
          `,
          out: 'rouge jaune jaune',
        },
      ],
      questions: [
        {
          id: 'py-7-2-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Totem:
                def __init__(self, visages):
                    self.visages = visages

                def __str__(self):
                    return f"Totem à {self.visages} visages"


            print(Totem(3))
          `,
          choices: ['Totem à 3 visages', '<__main__.Totem object>', 'Totem(3)', '3'], answer: 0,
          explain: '`print` appelle la méthode `__str__` de l’objet pour savoir quoi afficher. Sans elle, on verrait un vilain `<__main__.Totem object at 0x…>`.',
          verify: { expect: 'Totem à 3 visages' },
        },
        {
          id: 'py-7-2-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Pierre:
                def __init__(self, poids):
                    self.poids = poids


            a = Pierre(5)
            b = Pierre(5)
            print(a == b, a == a)
          `,
          choices: ['False True', 'True True', 'False False', 'True False'], answer: 0,
          explain: 'Sans `__eq__`, `==` compare **l’identité** : `a` et `b` sont deux objets distincts, même s’ils ont le même poids. Seul `a == a` est vrai.',
          verify: { expect: 'False True' },
        },
        {
          id: 'py-7-2-c', type: 'bug',
          prompt: 'Les sacs de `a` et de `b` devraient être séparés, mais ils partagent leur contenu ! Quelle ligne est fautive ?',
          code: py`
            class Sac:
                def __init__(self):
                    Sac.objets = []

                def ajouter(self, objet):
                    self.objets.append(objet)


            a = Sac()
            b = Sac()
            a.ajouter("corde")
            print(b.objets, a.objets)
          `,
          answer: 3,
          explain: '`Sac.objets = []` crée un attribut **de classe**, partagé par toutes les instances (et remis à zéro à chaque création !). Chaque sac doit avoir sa propre liste : `self.objets = []`.',
          verify: { fix: '        self.objets = []', expect: "[] ['corde']" },
        },
        {
          id: 'py-7-2-d', type: 'fill',
          prompt: 'Complète pour afficher `3`.',
          code: py`
            class Liane:
                def __init__(self, noeuds):
                    self.noeuds = noeuds

                def ___(self):
                    return len(self.noeuds)


            print(len(Liane(["a", "b", "c"])))
          `,
          choices: ['__len__', 'len', '__size__', 'length'], answer: 0,
          explain: '`len(objet)` appelle la méthode spéciale `__len__` de l’objet. Les autres noms ne sont que des méthodes ordinaires : `len()` ne les connaît pas, et lève une `TypeError`.',
          verify: { expect: '3' },
        },
        {
          id: 'py-7-2-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            class Jaguar:
                nombre = 0

                def __init__(self):
                    Jaguar.nombre += 1


            for _ in range(4):
                Jaguar()
            print(Jaguar.nombre)
          `,
          answer: ['4'],
          explain: '`nombre` est un attribut de **classe**, partagé : chaque création l’incrémente. Quatre jaguars, quatre incréments.',
          verify: { expect: '4' },
        },
        {
          id: 'py-7-2-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Masque:
                yeux = 2


            m = Masque()
            m.yeux = 3
            del m.yeux
            print(m.yeux)
          `,
          choices: ['2', '3', '0', 'None'], answer: 0,
          explain: '`m.yeux = 3` crée un attribut sur **l’objet**, qui masque celui de la classe. `del m.yeux` le supprime… et on retombe sur l’attribut de la classe : 2.',
          verify: { expect: '2' },
        },
        {
          id: 'py-7-2-g', type: 'choice',
          prompt: '`print(objet)` affiche `<__main__.Truc object at 0x7f…>`. Quelle méthode faut-il définir pour un affichage lisible ?',
          choices: ['`__str__`', '`__init__`', '`__print__`', '`__show__`'], answer: 0,
          explain: '`print` utilise `__str__` (et, à défaut, `__repr__`). `__print__` et `__show__` n’existent pas, et `__init__` ne sert qu’à initialiser l’objet.',
          verify: {
            program: py`
              class Truc:
                  def __str__(self):
                      return "joli truc"


              print(Truc())
            `,
            expect: 'joli truc',
          },
        },
      ],
    },
    {
      id: '7-3',
      name: 'Héritage',
      goal: 4,
      monsters: ['py_super', 'py_self', 'py_super'],
      lesson: [
        {
          text: 'Une classe peut **hériter** d’une autre : elle récupère tous ses attributs et méthodes, et peut en ajouter. On écrit la classe parente entre parenthèses.',
          code: py`
            class Animal:
                def __init__(self, nom):
                    self.nom = nom

                def presenter(self):
                    return f"Je suis {self.nom}"


            class Perroquet(Animal):
                def repeter(self, mot):
                    return mot * 2


            coco = Perroquet("Coco")
            print(coco.presenter())
            print(coco.repeter("bonjour "))
          `,
          out: 'Je suis Coco\nbonjour bonjour',
        },
        {
          text: 'Une classe fille peut **redéfinir** une méthode de sa mère : c’est la version la plus précise qui est appelée. `super()` permet d’appeler quand même la version parente.',
          code: py`
            class Animal:
                def cri(self):
                    return "..."


            class Singe(Animal):
                def cri(self):
                    return "Hou hou ! " + super().cri()


            print(Singe().cri())
          `,
          out: 'Hou hou ! ...',
        },
        {
          text: 'Si la fille a son propre `__init__`, elle doit appeler `super().__init__(…)` pour que la mère initialise sa partie. Sinon, les attributs de la mère n’existent pas !',
          code: py`
            class Animal:
                def __init__(self, nom):
                    self.nom = nom


            class Jaguar(Animal):
                def __init__(self, nom, vitesse):
                    super().__init__(nom)
                    self.vitesse = vitesse


            j = Jaguar("Jag", 80)
            print(j.nom, j.vitesse)
          `,
          out: 'Jag 80',
        },
        {
          text: '`isinstance(objet, Classe)` teste si un objet est une instance de la classe **ou d’une de ses filles**. Au fond, toutes les classes héritent de `object`.',
          code: py`
            class Animal:
                pass


            class Toucan(Animal):
                pass


            t = Toucan()
            print(isinstance(t, Toucan), isinstance(t, Animal))
            print(issubclass(Toucan, object))
          `,
          out: 'True True\nTrue',
        },
      ],
      questions: [
        {
          id: 'py-7-3-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Animal:
                def cri(self):
                    return "?"


            class Grenouille(Animal):
                def cri(self):
                    return "croa"


            animaux = [Animal(), Grenouille()]
            print([a.cri() for a in animaux])
          `,
          choices: ["['?', 'croa']", "['?', '?']", "['croa', 'croa']", "['croa', '?']"], answer: 0,
          explain: 'Chaque objet utilise la méthode de **sa propre** classe : `Grenouille` redéfinit `cri`, pas `Animal`. C’est le **polymorphisme** : le même appel, des comportements différents.',
          verify: { expect: "['?', 'croa']" },
        },
        {
          id: 'py-7-3-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            class Animal:
                def __init__(self, nom):
                    self.nom = nom


            class Tapir(Animal):
                def __init__(self, nom, poids):
                    super().__init__()
                    self.poids = poids


            t = Tapir("Tito", 200)
            print(t.nom, t.poids)
          `,
          answer: 8,
          explain: 'Le `__init__` de la classe mère attend un `nom`, mais `super().__init__()` ne le lui passe pas : `TypeError`. Il faut transmettre l’argument : `super().__init__(nom)`.',
          verify: { raises: "TypeError: Animal.__init__() missing 1 required positional argument: 'nom'", fix: '        super().__init__(nom)', expect: 'Tito 200' },
        },
        {
          id: 'py-7-3-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class A:
                pass


            class B(A):
                pass


            print(isinstance(A(), B), isinstance(B(), A))
          `,
          choices: ['False True', 'True True', 'True False', 'False False'], answer: 0,
          explain: 'Un `B` **est** un `A` (il en hérite), donc `isinstance(B(), A)` est vrai. Mais un `A` n’est pas forcément un `B` : l’héritage ne marche que dans un sens.',
          verify: { expect: 'False True' },
        },
        {
          id: 'py-7-3-d', type: 'fill',
          prompt: 'Complète pour afficher `Kiki 3`.',
          code: py`
            class Animal:
                def __init__(self, nom):
                    self.nom = nom


            class Singe(Animal):
                def __init__(self, nom, bananes):
                    ___.__init__(nom)
                    self.bananes = bananes


            s = Singe("Kiki", 3)
            print(s.nom, s.bananes)
          `,
          choices: ['super()', 'self', 'Animal', 'super'], answer: 0,
          explain: '`super()` (avec ses parenthèses !) donne accès aux méthodes de la classe mère, déjà liées à l’objet. `Animal.__init__(nom)` oublierait `self`, et `self.__init__` rappellerait le `__init__` de `Singe` lui-même.',
          verify: { expect: 'Kiki 3' },
        },
        {
          id: 'py-7-3-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            class Forme:
                def aire(self):
                    return 0


            class Carre(Forme):
                def __init__(self, c):
                    self.c = c

                def aire(self):
                    return self.c * self.c


            formes = [Carre(2), Forme(), Carre(3)]
            print(sum(f.aire() for f in formes))
          `,
          answer: ['13'],
          explain: 'Chaque forme répond avec **sa** méthode `aire` : 4 pour le carré de côté 2, 0 pour la forme de base, 9 pour le carré de côté 3. Total : 13.',
          verify: { expect: '13' },
        },
        {
          id: 'py-7-3-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Animal:
                def presenter(self):
                    return "Je dis " + self.cri()

                def cri(self):
                    return "rien"


            class Ara(Animal):
                def cri(self):
                    return "coco"


            print(Ara().presenter())
          `,
          choices: ['Je dis coco', 'Je dis rien', 'coco', 'Je dis None'], answer: 0,
          explain: '`presenter` est héritée d’`Animal`, mais `self` est un `Ara` : `self.cri()` appelle donc la version d’`Ara`. La méthode de la mère utilise sans le savoir celle de la fille.',
          verify: { expect: 'Je dis coco' },
        },
        {
          id: 'py-7-3-g', type: 'choice',
          prompt: 'Que renvoie `issubclass(bool, int)` ?',
          choices: ['`True` : en Python, `bool` hérite de `int`', '`False` : ce sont deux types sans rapport', 'Une `TypeError`', '`None`'], answer: 0,
          explain: 'Surprise : `bool` est une sous-classe de `int` ! `True` vaut 1 et `False` vaut 0, d’où `True + True == 2`.',
          verify: { program: 'print(issubclass(bool, int), True + True)', expect: 'True 2' },
        },
      ],
    },
    {
      id: '7-4',
      name: 'Propriétés et dataclasses',
      goal: 4,
      monsters: ['py_attr', 'py_classvar', 'py_attr'],
      lesson: [
        {
          text: '`@property` transforme une méthode en attribut **calculé** : on le lit sans parenthèses. Pratique pour une valeur qui dépend d’autres attributs.',
          code: py`
            class Rectangle:
                def __init__(self, largeur, hauteur):
                    self.largeur = largeur
                    self.hauteur = hauteur

                @property
                def aire(self):
                    return self.largeur * self.hauteur


            r = Rectangle(3, 4)
            print(r.aire)
            r.largeur = 10
            print(r.aire)
          `,
          out: '12\n40',
        },
        {
          text: 'Avec un **setter**, on contrôle les modifications. Par convention, un attribut qui commence par `_` est **interne** : on ne le touche pas depuis l’extérieur.',
          code: py`
            class Gourde:
                def __init__(self):
                    self._eau = 0

                @property
                def eau(self):
                    return self._eau

                @eau.setter
                def eau(self, valeur):
                    self._eau = max(0, min(valeur, 100))


            g = Gourde()
            g.eau = 150
            print(g.eau)
            g.eau = -5
            print(g.eau)
          `,
          out: '100\n0',
        },
        {
          text: '`@staticmethod` définit une méthode qui n’a besoin ni de l’objet ni de la classe. `@classmethod` reçoit la **classe** (`cls`) au lieu de l’objet : idéal pour des constructeurs alternatifs.',
          code: py`
            class Temperature:
                def __init__(self, celsius):
                    self.celsius = celsius

                @classmethod
                def depuis_fahrenheit(cls, f):
                    return cls((f - 32) * 5 / 9)

                @staticmethod
                def est_chaud(c):
                    return c > 30


            t = Temperature.depuis_fahrenheit(212)
            print(t.celsius, Temperature.est_chaud(t.celsius))
          `,
          out: '100.0 True',
        },
        {
          text: 'Le décorateur `@dataclass` écrit pour toi `__init__`, `__repr__` et `__eq__`, à partir des attributs annotés avec leur type. Beaucoup moins de code pour une simple « fiche » !',
          code: py`
            from dataclasses import dataclass


            @dataclass
            class Tresor:
                nom: str
                valeur: int = 10


            t = Tresor("idole")
            print(t)
            print(t == Tresor("idole", 10))
          `,
          out: "Tresor(nom='idole', valeur=10)\nTrue",
        },
      ],
      questions: [
        {
          id: 'py-7-4-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Cercle:
                def __init__(self, r):
                    self.r = r

                @property
                def diametre(self):
                    return 2 * self.r


            c = Cercle(4)
            c.r = 5
            print(c.diametre)
          `,
          choices: ['10', '8', '5', 'None'], answer: 0,
          explain: 'Une propriété est **recalculée** à chaque lecture : elle utilise la valeur actuelle de `r`, c’est-à-dire 5.',
          verify: { expect: '10' },
        },
        {
          id: 'py-7-4-b', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            class Carre:
                def __init__(self, cote):
                    self.cote = cote

                @property
                def aire(self):
                    return self.cote ** 2


            c = Carre(3)
            print(c.aire())
          `,
          answer: 11,
          explain: 'Avec `@property`, `c.aire` vaut **déjà** 9 : les parenthèses essaient d’appeler l’entier 9 comme une fonction, d’où `TypeError: \'int\' object is not callable`.',
          verify: { raises: "TypeError: 'int' object is not callable", fix: 'print(c.aire)', expect: '9' },
        },
        {
          id: 'py-7-4-c', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            from dataclasses import dataclass


            @dataclass
            class Fruit:
                nom: str
                prix: float


            print(Fruit("kiwi", 1.5))
          `,
          choices: ["Fruit(nom='kiwi', prix=1.5)", "Fruit('kiwi', 1.5)", '<__main__.Fruit object>', 'kiwi 1.5'], answer: 0,
          explain: '`@dataclass` génère un `__repr__` qui affiche le nom de la classe et **chaque champ nommé**, avec les chaînes entre apostrophes.',
          verify: { expect: "Fruit(nom='kiwi', prix=1.5)" },
        },
        {
          id: 'py-7-4-d', type: 'fill',
          prompt: 'Complète pour afficher `0`.',
          code: py`
            class Point:
                def __init__(self, x, y):
                    self.x = x
                    self.y = y

                ___
                def origine(cls):
                    return cls(0, 0)


            print(Point.origine().x)
          `,
          choices: ['@classmethod', '@staticmethod', '@property', '@dataclass'], answer: 0,
          explain: '`@classmethod` fait recevoir la **classe** dans `cls` : `cls(0, 0)` fabrique un `Point`. Une méthode statique ne recevrait rien du tout dans `cls`.',
          verify: { expect: '0' },
        },
        {
          id: 'py-7-4-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            class Jauge:
                def __init__(self):
                    self._v = 0

                @property
                def v(self):
                    return self._v

                @v.setter
                def v(self, x):
                    self._v = min(x, 10)


            j = Jauge()
            j.v = 7
            j.v = j.v + 7
            print(j.v)
          `,
          answer: ['10'],
          explain: 'Chaque affectation passe par le **setter**, qui plafonne la valeur à 10 : 7 est accepté, mais 14 devient 10.',
          verify: { expect: '10' },
        },
        {
          id: 'py-7-4-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Outils:
                @staticmethod
                def double(x):
                    return x * 2


            print(Outils.double(4), Outils().double("a"))
          `,
          choices: ['8 aa', '8 a', '8 None', '4 aa'], answer: 0,
          explain: 'Une méthode statique s’appelle depuis la classe **ou** depuis un objet, et ne reçoit jamais `self`. `"a" * 2` vaut `"aa"`.',
          verify: { expect: '8 aa' },
        },
        {
          id: 'py-7-4-g', type: 'choice',
          prompt: 'Que génère automatiquement `@dataclass` ?',
          choices: ['`__init__`, `__repr__` et `__eq__`', 'Seulement `__init__`', 'Une base de données', 'Une propriété pour chaque méthode'], answer: 0,
          explain: 'À partir des champs annotés, `@dataclass` écrit le constructeur, un affichage lisible et une comparaison champ par champ. Avec `order=True`, il ajoute même `<`, `>`…',
          verify: {
            program: py`
              from dataclasses import dataclass


              @dataclass
              class P:
                  x: int


              print(P(1) == P(1), P(2))
            `,
            expect: 'True P(x=2)',
          },
        },
      ],
    },
    {
      id: '7-B',
      name: 'Le Gardien MRO',
      goal: 6,
      monsters: ['py_mro'],
      boss: {
        taunt: [
          'GRRRONK… Je suis le **GARDIEN MRO** !',
          'J’hérite de trois ancêtres à la fois. Quand tu appelles une de mes méthodes… sais-tu lequel répondra ? L’ordre de résolution est mon labyrinthe !',
        ],
        defeat: ['Mon… ordre de résolution… s’effondre…', 'Tu connais les classes et leurs ancêtres… Le sanctuaire t’attend… et le Verrou Global…'],
      },
      lesson: [
        {
          text: 'Le Gardien hérite de plusieurs classes à la fois : c’est l’**héritage multiple**. Pour trouver une méthode, Python suit l’**ordre de résolution** (MRO) : la classe elle-même, puis ses parents de gauche à droite.',
          code: py`
            class Nageur:
                def bouger(self):
                    return "nage"


            class Grimpeur:
                def bouger(self):
                    return "grimpe"


            class Jaguar(Nageur, Grimpeur):
                pass


            print(Jaguar().bouger())
            print([c.__name__ for c in Jaguar.__mro__])
          `,
          out: "nage\n['Jaguar', 'Nageur', 'Grimpeur', 'object']",
        },
        {
          text: '`__getitem__` rend un objet indexable (et même parcourable avec `for`), `__contains__` gère `in`, `__call__` le rend appelable comme une fonction…',
          code: py`
            class Sac:
                def __init__(self, *objets):
                    self.objets = list(objets)

                def __contains__(self, x):
                    return x in self.objets

                def __getitem__(self, i):
                    return self.objets[i]


            s = Sac("corde", "carte")
            print("carte" in s, s[0])
            for o in s:
                print(o)
          `,
          out: 'True corde\ncorde\ncarte',
        },
        {
          text: 'Dernier conseil : `__eq__` et `__hash__` vont ensemble. Si tu définis `__eq__`, ton objet n’est plus utilisable dans un `set`… sauf si tu définis aussi `__hash__`. Une `@dataclass(frozen=True)` fait tout ça pour toi.',
          code: py`
            from dataclasses import dataclass


            @dataclass(frozen=True)
            class Case:
                x: int
                y: int


            visitees = {Case(0, 0), Case(0, 0), Case(1, 2)}
            print(len(visitees))
          `,
          out: '2',
        },
      ],
      questions: [
        {
          id: 'py-7-b-a', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class A:
                def qui(self):
                    return "A"


            class B(A):
                def qui(self):
                    return "B" + super().qui()


            class C(A):
                def qui(self):
                    return "C" + super().qui()


            class D(B, C):
                pass


            print(D().qui())
          `,
          choices: ['BCA', 'BA', 'BCAA', 'CBA'], answer: 0,
          explain: 'Le MRO de `D` est `D, B, C, A`. `super()` ne veut pas dire « ma mère » mais « **la classe suivante dans le MRO** » : depuis `B`, c’est `C` ! On obtient `B` + `C` + `A`.',
          verify: { expect: 'BCA' },
        },
        {
          id: 'py-7-b-b', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Multiplicateur:
                def __init__(self, k):
                    self.k = k

                def __call__(self, x):
                    return x * self.k


            triple = Multiplicateur(3)
            print(triple(5))
          `,
          choices: ['15', '8', '3', '5'], answer: 0,
          explain: 'Avec `__call__`, l’objet s’utilise comme une fonction : `triple(5)` appelle `triple.__call__(5)`, qui renvoie 5 × 3.',
          verify: { expect: '15' },
        },
        {
          id: 'py-7-b-c', type: 'bug',
          prompt: 'Ce programme plante. Quelle ligne est fautive ?',
          code: py`
            class Idole:
                def __init__(self, poids):
                    self.poids = poids

                def __str__(self):
                    return self.poids


            print(Idole(12))
          `,
          answer: 6,
          explain: '`__str__` doit **obligatoirement** renvoyer une chaîne. Ici, il renvoie l’entier 12 : `TypeError: __str__ returned non-string`. On convertit avec `str(self.poids)`.',
          verify: { raises: 'TypeError: __str__ returned non-string (type int)', fix: '        return str(self.poids)', expect: '12' },
        },
        {
          id: 'py-7-b-d', type: 'fill',
          prompt: 'Complète pour afficher `True`.',
          code: py`
            class Totem:
                def __init__(self, cles):
                    self.cles = cles

                def ___(self, cle):
                    return cle in self.cles


            print("or" in Totem(["or", "jade"]))
          `,
          choices: ['__contains__', '__in__', '__has__', 'contains'], answer: 0,
          explain: 'L’opérateur `in` appelle la méthode spéciale `__contains__`. Les autres noms ne sont pas reconnus par Python : `in` lèverait une `TypeError`, car l’objet n’est pas parcourable.',
          verify: { expect: 'True' },
        },
        {
          id: 'py-7-b-e', type: 'input',
          prompt: 'Tape exactement ce qu’affiche ce code :',
          code: py`
            class Compteur:
                def __init__(self):
                    self.n = 0

                def __call__(self):
                    self.n += 1
                    return self


            c = Compteur()
            c()()()
            print(c.n)
          `,
          answer: ['3'],
          explain: 'Chaque appel incrémente `n` et **renvoie l’objet lui-même**, qu’on peut donc rappeler aussitôt : trois appels enchaînés, `n` vaut 3.',
          verify: { expect: '3' },
        },
        {
          id: 'py-7-b-f', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Tribu:
                chants = []

                def __init__(self, nom):
                    self.nom = nom
                    self.chants.append(nom)


            Tribu("Kiki")
            Tribu("Coco")
            print(len(Tribu.chants))
          `,
          choices: ['2', '1', '0', '4'], answer: 0,
          explain: '`self.chants` ne trouve pas d’attribut sur l’objet : il remonte à la liste **de la classe**, partagée par toutes les tribus. `append` la modifie sur place. Les deux tribus ajoutent donc dans la même liste.',
          verify: { expect: '2' },
        },
        {
          id: 'py-7-b-g', type: 'output',
          prompt: 'Qu’affiche ce code ?',
          code: py`
            class Explorateur:
                def __init__(self, nom, km):
                    self.nom = nom
                    self.km = km

                def __lt__(self, autre):
                    return self.km < autre.km


            equipe = [Explorateur("Ada", 12), Explorateur("Bo", 5)]
            print([e.nom for e in sorted(equipe)])
          `,
          choices: ["['Bo', 'Ada']", "['Ada', 'Bo']", "['Bo']", '[]'], answer: 0,
          explain: '`sorted` compare les objets avec `<`, c’est-à-dire avec `__lt__` : on trie par kilomètres croissants. Bo (5 km) passe devant Ada (12 km).',
          verify: { expect: "['Bo', 'Ada']" },
        },
        {
          id: 'py-7-b-h', type: 'choice',
          prompt: 'Avec `class D(B, C):`, où Python cherche-t-il en premier un attribut absent de `D` ?',
          choices: ['Dans `B`, puis dans `C`', 'Dans `C`, puis dans `B`', 'Directement dans `object`', 'Au hasard'], answer: 0,
          explain: 'L’ordre de résolution suit l’ordre des parents, **de gauche à droite** : `D`, puis `B`, puis `C`, puis `object`. On peut le vérifier avec `D.__mro__`.',
          verify: {
            program: py`
              class B:
                  nom = "B"


              class C:
                  nom = "C"


              class D(B, C):
                  pass


              print(D.nom)
            `,
            expect: 'B',
          },
        },
      ],
    },
  ],
};
