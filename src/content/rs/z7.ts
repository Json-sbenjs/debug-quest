// Zone 7 — Horloge des Durées : durées de vie, Box, Rc, RefCell, Weak, Cow.
import type { Zone } from '../types';
import { c } from '../dsl';
import { bug, niveau, out, qcm, tape, trou } from './q';

export const Z7: Zone = {
  id: 7,
  name: 'Horloge des Durées',
  short: 'durées de vie',
  biome: 'horloge',
  intro: 'L’**Horloge des Durées**. Chaque prêt a une aiguille. Tu n’allonges pas une vie en écrivant `\'a` : tu dis seulement laquelle tu suis. Au sommet, l’Horloger ne meurt jamais, et il trouve ça normal.',
  levels: [
    niveau('7-1', 'Lire une aiguille', ['r_duree', 'r_pendante', 'r_duree'], [
      { text: '`\'a` donne un **nom** à une durée. Dans une signature, il relie les entrées à la sortie : « ce que je rends vit aussi longtemps que ceci ».', code: c`
        fn premier<'a>(a: &'a str, _b: &str) -> &'a str {
            a
        }

        fn main() {
            let x = String::from("bronze");
            let r;
            {
                let y = String::from("cire");
                r = premier(&x, &y);
            }
            println!("{r}");
        }
      `, out: 'bronze' },
      { text: 'La plupart du temps, tu n’écris rien : Rust **devine**. Une seule référence en entrée ? La sortie en vient. Il y a `&self` ? La sortie vient de lui.', code: c`
        fn mot(s: &str) -> &str {
            s.split(' ').next().unwrap_or("")
        }

        fn main() { println!("{}", mot("fer rouge")); }
      `, out: 'fer' },
      { text: 'Une structure qui **contient** une référence porte aussi une durée. Elle ne peut pas vivre plus longtemps que ce qu’elle regarde.', code: c`
        struct Loupe<'a> { texte: &'a str }

        impl<'a> Loupe<'a> {
            fn debut(&self) -> &'a str { &self.texte[..3] }
        }

        fn main() {
            let s = String::from("poincon");
            println!("{}", Loupe { texte: &s }.debut());
        }
      `, out: 'poi' },
      { text: '`\'static` : valable pendant **tout** le programme. Les textes entre guillemets sont des `&\'static str`, rangés dans l’exécutable.' },
    ], [
      bug('refuse', 'La structure regarde quelque chose, mais ne dit pas combien de temps. Quelle ligne corriger ?', c`
        struct Loupe<'a> { t: &str }

        fn main() {
            let s = String::from("acier");
            let l = Loupe { t: &s };
            println!("{}", l.t);
        }
      `, 1, "struct Loupe<'a> { t: &'a str }", 'acier', '« missing lifetime specifier ». Une référence rangée dans une structure doit **nommer** sa durée.'),
      out(c`
        fn choix<'a>(a: &'a str, b: &'a str, g: bool) -> &'a str {
            if g { a } else { b }
        }

        fn main() {
            let a = String::from("rouge");
            println!("{}", choix(&a, "bleu", a.len() > 5));
        }
      `, ['bleu', 'rouge', 'true', 'Ne compile pas'], '`rouge` a 5 lettres, 5 > 5 est faux : on rend `b`. Les deux entrées portent `\'a`, donc les **deux** peuvent sortir.'),
      qcm('Que fait vraiment `\'a` dans `fn f<\'a>(x: &\'a str) -> &\'a str` ?', ['Il décrit un lien entre l’entrée et la sortie', 'Il prolonge la vie de `x`', 'Il copie `x`', 'Il range `x` sur le tas'], 'Une annotation ne **change** aucune durée. Elle dit au compilateur ce qu’il doit vérifier.', { program: "fn f<'a>(x: &'a str) -> &'a str { x } fn main() { println!(\"{}\", f(\"ok\")); }", expect: 'ok' }),
      bug('refuse', 'La sortie vit moins longtemps qu’on ne l’utilise. Quelle ligne corriger ?', c`
        fn long<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() > b.len() { a } else { b }
        }

        fn main() {
            let a = String::from("cuivre");
            let r;
            {
                let b = String::from("or");
                r = long(&a, &b);
            }
            println!("{r}");
        }
      `, 10, '        r = long(&a, "or");', 'cuivre', '« `b` does not live long enough ». Le résultat **pourrait** être `b`, qui meurt à l’accolade. Rust ne regarde que la signature, pas ce qui se passe à l’exécution.'),
      trou('Complète la durée du texte littéral (affiche `gong`).', c`
        fn cri() -> &___ str { "gong" }

        fn main() { println!("{}", cri()); }
      `, ["'static", "'a", 'mut', "'fin"], 'gong', 'Aucune entrée à suivre : le texte est dans l’exécutable, il vit **toujours**. C’est `\'static`.'),
      tape(c`
        fn queue(s: &str) -> &str {
            match s.find(':') {
                Some(i) => &s[i + 1..],
                None => s,
            }
        }

        fn main() { println!("{}{}", queue("t:90"), queue("k")); }
      `, '90k', 'Une seule référence en entrée : pas besoin d’écrire `\'a`. On rend un **morceau** du texte reçu.'),
      out(c`
        struct Mots<'a> { s: &'a str }

        impl<'a> Iterator for Mots<'a> {
            type Item = &'a str;
            fn next(&mut self) -> Option<&'a str> {
                if self.s.is_empty() { return None; }
                let (g, d) = self.s.split_at(2);
                self.s = d;
                Some(g)
            }
        }

        fn main() { for m in (Mots { s: "abcdef" }) { print!("{m} "); } }
      `, ['ab cd ef', 'abcdef', 'ab bc cd de ef', 'a b c d e f'], 'À chaque tour, on coupe 2 octets devant. Aucun texte n’est **copié** : ce sont des vues sur le même.'),
    ]),
    niveau('7-2', 'La caisse : Box', ['r_taille', 'r_duree', 'r_taille'], [
      { text: '`Box<T>` range une valeur **sur le tas**, avec un seul propriétaire. Quand la `Box` meurt, la valeur aussi. C’est le `unique_ptr` de Rust.', code: c`
        let b = Box::new(41);
        println!("{}", *b + 1);
      `, out: '42' },
      { text: 'Un type récursif aurait une taille infinie. La `Box` a la taille d’une adresse : elle **casse** la boucle.', code: c`
        enum Chaine { Maillon(i32, Box<Chaine>), Fin }
        use Chaine::*;

        fn long(c: &Chaine) -> i32 {
            match c { Maillon(_, s) => 1 + long(s), Fin => 0 }
        }

        fn main() {
            let c = Maillon(1, Box::new(Maillon(2, Box::new(Fin))));
            println!("{}", long(&c));
        }
      `, out: '2' },
      { text: 'Grâce au trait `Deref`, une `Box<T>` s’utilise comme un `T` : les méthodes passent à travers.', code: c`
        fn n(s: &str) -> usize { s.len() }

        fn main() {
            let b = Box::new(String::from("rivet"));
            println!("{} {}", b.len(), n(&b));
        }
      `, out: '5 5' },
    ], [
      bug('refuse', 'Ce maillon contient un maillon entier, qui contient… Quelle ligne corriger ?', c`
        struct M { v: i32, suite: Option<M> }

        fn main() {
            let m = M { v: 3, suite: None };
            println!("{}", m.v);
        }
      `, 1, 'struct M { v: i32, suite: Option<Box<M>> }', '3', '« recursive type `M` has infinite size ». Avec une **`Box`**, le maillon ne contient qu’une adresse.'),
      out(c`
        let a = Box::new(5);
        let b = a.clone();
        let c = *a + *b;
        println!("{c}");
      `, ['10', '5', '25', 'Ne compile pas'], '`clone` sur une `Box` copie **la valeur** dans une nouvelle boîte. On additionne les deux contenus.'),
      out(c`
        let b = Box::new(String::from("fer"));
        let s = *b;
        println!("{s}");
      `, ['fer', 'Box("fer")', '"fer"', 'Ne compile pas'], '`*b` sort la chaîne de la boîte et la **déplace** dans `s`. La boîte est vide, donc inutilisable ensuite.'),
      trou('Complète pour ranger sur le tas (affiche `9`).', c`
        let mut b = ___;
        *b += 1;
        println!("{b}");
      `, ['Box::new(8)', 'Box(8)', 'new Box(8)', '&8'], '9', '`Box::new` place la valeur sur le tas. `*b` y accède, et `{b}` affiche le **contenu**.'),
      qcm('Combien de propriétaires une `Box<T>` a-t-elle ?', ['Un seul', 'Autant qu’on veut', 'Deux', 'Aucun'], 'Exactement **un**, comme une valeur normale. Passer une `Box` la déplace. Pour plusieurs propriétaires, il faut `Rc`.', { compileError: true, program: 'fn main() { let a = Box::new(1); let b = a; println!("{} {}", a, b); }' }),
      tape(c`
        struct N { v: i32, g: Option<Box<N>> }

        fn main() {
            let n = N { v: 1, g: Some(Box::new(N { v: 6, g: None })) };
            println!("{}", n.g.as_ref().map_or(0, |x| x.v) + n.v);
        }
      `, '7', '`as_ref` regarde dans l’Option **sans** vider le champ. `map_or` donne la valeur, ou 0 s’il n’y a rien.'),
      out(c`
        struct L { v: i32, s: Option<Box<L>> }

        fn main() {
            let mut t: Option<Box<L>> = None;
            for v in 1..=3 {
                t = Some(Box::new(L { v, s: t.take() }));
            }
            while let Some(n) = t {
                print!("{} ", n.v);
                t = n.s;
            }
        }
      `, ['3 2 1', '1 2 3', '3', '1'], 'Chaque maillon est posé **devant** les autres. En partant de la tête, on lit donc à l’envers.'),
    ]),
    niveau('7-3', 'Plusieurs propriétaires : Rc', ['r_cycle', 'r_taille', 'r_cycle'], [
      { text: '`Rc<T>` compte ses propriétaires. `Rc::clone` ne copie pas la valeur : il ajoute **1** au compteur. À zéro, la valeur est détruite.', code: c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(String::from("cle"));
            let b = Rc::clone(&a);
            println!("{} {}", Rc::strong_count(&a), b);
            drop(b);
            println!("{}", Rc::strong_count(&a));
        }
      `, out: '2 cle\n1' },
      { text: 'Un `Rc` ne donne que de la **lecture** : plusieurs mains le tiennent. Et il reste dans un seul fil d’exécution.' },
      { text: 'Deux `Rc` qui se tiennent l’un l’autre ne tombent jamais à zéro : ça **fuit**. `Weak` regarde sans compter. `upgrade` dit si la valeur est encore là.', code: c`
        use std::rc::{Rc, Weak};

        fn main() {
            let a = Rc::new(5);
            let w: Weak<i32> = Rc::downgrade(&a);
            println!("{:?}", w.upgrade());
            drop(a);
            println!("{:?}", w.upgrade());
        }
      `, out: 'Some(5)\nNone' },
    ], [
      out(c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(1);
            let b = a.clone();
            {
                let _c = a.clone();
                print!("{} ", Rc::strong_count(&b));
            }
            println!("{}", Rc::strong_count(&b));
        }
      `, ['3 2', '3 3', '2 2', '1 1'], '`a`, `b`, `_c` : 3. À l’accolade, `_c` meurt : **2**.'),
      bug('refuse', 'Plusieurs mains tiennent la pièce, on ne la tord pas. Quelle ligne corriger ?', c`
        use std::rc::Rc;

        fn main() {
            let mut a = Rc::new(5);
            *a += 1;
            println!("{a}");
        }
      `, 5, '    *Rc::make_mut(&mut a) += 1;', '6', '« cannot assign to data in an `Rc` ». Un `Rc` ne prête qu’en lecture. `make_mut` modifie sur place s’il n’y a **qu’un** propriétaire, sinon il clone d’abord.'),
      trou('Complète pour partager sans copier le texte (affiche `2`).', c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(String::from("plan"));
            let _b = ___;
            println!("{}", Rc::strong_count(&a));
        }
      `, ['Rc::clone(&a)', 'Rc::new((*a).clone())', '&a', 'a.to_string()'], '2', '`Rc::clone` ajoute un **propriétaire**. `(*a).clone()` copierait le texte, et `&a` ne serait qu’un emprunt.'),
      out(c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(7);
            let w = Rc::downgrade(&a);
            println!("{} {}", Rc::strong_count(&a), Rc::weak_count(&a));
            drop(a);
            println!("{}", w.upgrade().is_none());
        }
      `, ['1 1\ntrue', '2 1\ntrue', '1 1\nfalse', '2 0\nfalse'], 'Un `Weak` a son **propre** compteur et n’empêche pas la destruction.'),
      qcm('Dans un arbre où l’enfant connaît son parent, comment éviter la fuite ?', ['Le parent tient l’enfant en `Rc`, l’enfant regarde le parent en `Weak`', 'Tout en `Rc`', 'Tout en `Box`', 'Avec `unsafe`'], 'Si les deux se tiennent en `Rc`, aucun compteur n’atteint zéro. Le lien **retour** est un `Weak`.', { program: 'use std::rc::{Rc, Weak}; use std::cell::RefCell; struct N { p: RefCell<Weak<N>>, e: RefCell<Vec<Rc<N>>> } impl Drop for N { fn drop(&mut self) { print!("x"); } } fn main() { let a = Rc::new(N { p: RefCell::new(Weak::new()), e: RefCell::new(vec![]) }); let b = Rc::new(N { p: RefCell::new(Rc::downgrade(&a)), e: RefCell::new(vec![]) }); a.e.borrow_mut().push(b); }', expect: 'xx' }),
      tape(c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(3);
            let v = vec![a.clone(), a.clone(), a];
            println!("{}{}", v.len(), Rc::strong_count(&v[0]));
        }
      `, '33', 'Deux clones, et l’original **déplacé** dans le vecteur : 3 cases, 3 propriétaires, une seule valeur.'),
      out(c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(5);
            let b = Rc::new(5);
            let c = Rc::clone(&a);
            println!("{} {} {}", a == b, Rc::ptr_eq(&a, &b), Rc::ptr_eq(&a, &c));
        }
      `, ['true false true', 'true true true', 'false false true', 'true false false'], '`==` compare les **valeurs**. `ptr_eq` demande si c’est la **même** boîte.'),
    ]),
    niveau('7-4', 'Ouvrir de l’intérieur : RefCell', ['r_refcell', 'r_cycle', 'r_refcell'], [
      { text: '`Cell` et `RefCell` permettent de modifier à travers un simple `&`. Les règles d’emprunt ne disparaissent pas : elles sont vérifiées **à l’exécution**.', code: c`
        use std::cell::RefCell;

        fn main() {
            let c = RefCell::new(vec![1]);
            c.borrow_mut().push(2);
            println!("{:?} {}", c.borrow(), c.borrow().len());
        }
      `, out: '[1, 2] 2' },
      { text: 'Deux `borrow_mut` en même temps ? Le programme **panique**. Avec `try_borrow_mut`, tu reçois une erreur à la place.', code: c`
        use std::cell::RefCell;

        fn main() {
            let c = RefCell::new(1);
            let _a = c.borrow();
            println!("{}", c.try_borrow_mut().is_err());
        }
      `, out: 'true' },
      { text: '`Rc<RefCell<T>>` : plusieurs propriétaires **et** le droit de modifier. Pratique, mais le compilateur ne te protège plus autant. À garder pour quand il n’y a pas mieux.', code: c`
        use std::cell::RefCell;
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(RefCell::new(10));
            let b = Rc::clone(&a);
            *b.borrow_mut() += 5;
            println!("{}", a.borrow());
        }
      `, out: '15' },
    ], [
      out(c`
        use std::cell::Cell;

        fn main() {
            let c = Cell::new(3);
            let r = &c;
            r.set(r.get() * 2);
            println!("{}", c.get());
        }
      `, ['6', '3', '9', 'Ne compile pas'], '`Cell` remplace la valeur entière, à travers un simple `&`. Parfait pour les petits types **`Copy`**.'),
      bug('panique', 'Ça compile, puis ça saute. Quelle ligne demande une clé déjà prise ?', c`
        use std::cell::RefCell;

        fn main() {
            let c = RefCell::new(1);
            let a = c.borrow_mut();
            let b = *c.borrow();
            println!("{} {}", *a, b);
        }
      `, 6, '    let b = *a;', '1 1', '« already mutably borrowed ». Le registre existe toujours, mais il est tenu **pendant** l’exécution. `a` a déjà la clé : on lit à travers lui.'),
      out(c`
        use std::cell::RefCell;
        use std::rc::Rc;

        fn main() {
            let v = Rc::new(RefCell::new(vec![1]));
            let w = v.clone();
            w.borrow_mut().push(2);
            v.borrow_mut().push(3);
            println!("{:?}", w.borrow());
        }
      `, ['[1, 2, 3]', '[1, 2]', '[1, 3]', '[1]'], '`v` et `w` mènent au **même** vecteur. Chaque emprunt se termine à la fin de sa ligne.'),
      trou('Complète pour modifier le contenu (affiche `chaud`).', c`
        use std::cell::RefCell;

        fn main() {
            let s = RefCell::new(String::from("ch"));
            s.___.push_str("aud");
            println!("{}", s.borrow());
        }
      `, ['borrow_mut()', 'borrow()', 'clone()', 'get()'], 'chaud', '`borrow_mut()` donne un accès en **écriture**. `borrow()` ne permet que de lire.'),
      qcm('Quel est le prix de `RefCell` par rapport à un emprunt normal ?', ['Une erreur d’emprunt devient une panique à l’exécution', 'Aucun', 'La mémoire fuit toujours', 'Il faut écrire `unsafe`'], 'La vérification passe de la compilation à l’**exécution** : un petit coût, et un arrêt possible chez la personne qui utilise ton programme.', { sanitize: true, program: 'use std::cell::RefCell; fn main() { let c = RefCell::new(1); let _a = c.borrow_mut(); let _b = c.borrow_mut(); }' }),
      tape(c`
        use std::cell::Cell;

        struct Porte { n: Cell<u32> }

        impl Porte {
            fn ouvrir(&self) { self.n.set(self.n.get() + 1); }
        }

        fn main() {
            let p = Porte { n: Cell::new(0) };
            p.ouvrir();
            p.ouvrir();
            println!("{}", p.n.get());
        }
      `, '2', '`ouvrir` prend `&self`, et `p` n’est même pas `mut`. La `Cell` cache la modification **à l’intérieur**.'),
      out(c`
        use std::borrow::Cow;

        fn net(s: &str) -> Cow<str> {
            if !s.contains(' ') { return Cow::Borrowed(s); }
            Cow::Owned(s.replace(' ', "_"))
        }

        fn main() {
            let a = net("fer");
            println!("{} {}", matches!(a, Cow::Borrowed(_)), net("a b"));
        }
      `, ['true a_b', 'false a_b', 'true a b', 'Ne compile pas'], '`Cow` : **emprunté** tant que c’est possible, possédé seulement s’il a fallu modifier. Pas de copie inutile.'),
    ]),
    niveau('7-B', 'L’Horloger \'static', ['r_horloger'], [
      { text: 'Il a été compilé avec l’exécutable. Il était là avant `main` et il sera là après. Il ne comprend pas que les autres aient une **fin**.' },
      { text: 'Demande-toi toujours : **qui possède ?** (`Box`, un seul ; `Rc`, plusieurs), **qui regarde ?** (`&`, `Weak`), et **jusqu’à quand ?**', code: c`
        static NOM: &str = "horloge";

        fn main() {
            let r: &'static str = NOM;
            println!("{}", &r[..4]);
        }
      `, out: 'horl' },
    ], [
      out(c`
        fn f<'a>(v: &mut Vec<&'a str>, s: &'a str) {
            v.push(&s[1..]);
        }

        fn main() {
            let a = String::from("xor");
            let mut v = vec!["fer"];
            f(&mut v, &a);
            println!("{}", v.concat());
        }
      `, ['feror', 'ferxor', 'or', 'Ne compile pas'], '`\'a` relie le texte et ce que le vecteur contient. On ajoute la **vue** `or`, sans rien copier.'),
      bug('refuse', 'Le vecteur survit à ce qu’il regarde. Quelle ligne corriger ?', c`
        fn main() {
            let mut v: Vec<&str> = Vec::new();
            for i in 0..2 {
                let s = format!("n{i}");
                v.push(&s);
            }
            println!("{:?}", v);
        }
      `, 5, '        v.push(s.leak());', '["n0", "n1"]', '« `s` does not live long enough ». `s` meurt à chaque tour. Ici, `leak` abandonne la chaîne pour en faire un `&\'static str`. Le vrai remède est souvent un `Vec<String>`.'),
      out(c`
        use std::rc::Rc;
        struct D(i32);
        impl Drop for D { fn drop(&mut self) { print!("d{} ", self.0); } }

        fn main() {
            let a = Rc::new(D(1));
            let b = a.clone();
            drop(a);
            print!("m ");
            drop(b);
            print!("f ");
        }
      `, ['m d1 f', 'd1 m f', 'd1 m d1 f', 'm f d1'], 'Le premier `drop` ne fait que **baisser** le compteur. La valeur meurt avec le dernier propriétaire.'),
      trou('Complète pour regarder sans posséder (affiche `true`).', c`
        use std::rc::Rc;

        fn main() {
            let a = Rc::new(1);
            let w = Rc::___(&a);
            drop(a);
            println!("{}", w.upgrade().is_none());
        }
      `, ['downgrade', 'clone', 'new', 'weak'], 'true', '`downgrade` fabrique un **`Weak`**. Il n’empêche pas la destruction, et `upgrade` dit la vérité après coup.'),
      tape(c`
        use std::cell::RefCell;

        fn main() {
            let c = RefCell::new(5);
            { *c.borrow_mut() += 1; }
            let v = c.replace(9);
            println!("{v}{}", c.into_inner());
        }
      `, '69', '`replace` rend l’ancienne valeur, 6, et range 9. `into_inner` **ouvre** la cellule et rend ce qu’elle contient.'),
      out(c`
        const N: usize = 3;
        static T: [i32; N] = [1, 2, 3];

        fn milieu() -> &'static i32 { &T[N / 2] }

        fn main() { println!("{} {}", milieu(), T.len()); }
      `, ['2 3', '1 3', '3 3', 'Ne compile pas'], 'Une `static` vit pendant **tout** le programme : on peut rendre une référence vers elle. 3 / 2 = 1, donc la deuxième case.'),
      out(c`
        use std::cell::RefCell;
        use std::rc::Rc;
        struct N { v: i32, e: Vec<Rc<RefCell<N>>> }

        fn s(n: &Rc<RefCell<N>>) -> i32 {
            let n = n.borrow();
            n.v + n.e.iter().map(s).sum::<i32>()
        }

        fn main() {
            let f = Rc::new(RefCell::new(N { v: 2, e: vec![] }));
            let e = vec![f.clone(), f.clone()];
            f.borrow_mut().v = 10;
            println!("{}", s(&Rc::new(RefCell::new(N { v: 1, e }))));
        }
      `, ['21', '5', '13', '11'], 'Les deux enfants sont **la même** feuille. On la passe à 10 : 1 + 10 + 10.'),
      bug('refuse', 'Deux entrées, une sortie : le lien est faux. Quelle ligne corriger ?', c`
        fn cle<'a, 'b>(m: &'a str, d: &'b str) -> &'a str {
            if m.is_empty() { d } else { m }
        }

        fn main() { println!("{}", cle("", "defaut")); }
      `, 1, "fn cle<'a>(m: &'a str, d: &'a str) -> &'a str {", 'defaut', '« lifetime may not live long enough ». La signature promet que la sortie vient de `m`, mais on rend parfois `d`. Il faut le **même** `\'a` pour les deux.'),
    ], {
      taunt: ['Tu as une fin, toi ? Quelle drôle d’idée. Où la ranges-tu ?', 'Je suis l’**Horloger `\'static`**. J’étais là avant `main`. Pose tes petites durées sur l’établi. Je vais les regarder s’arrêter.'],
      defeat: ['L’aiguille… bouge. C’est la mienne ?', 'Une accolade… fermante. Je n’en avais jamais vu… de ce côté-ci.'],
    }),
  ],
};
