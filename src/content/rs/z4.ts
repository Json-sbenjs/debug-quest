// Zone 4 — Salle des Moules : struct, impl, enum, Option, if let, HashMap.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z4: Zone = {
  id: 4,
  name: 'Salle des Moules',
  short: 'struct & enum',
  biome: 'moules',
  intro: 'La **Salle des Moules**. Un `struct`, c’est un moule où tout se remplit. Un `enum`, c’est un rayon de moules : on n’en prend qu’un à la fois. Certains sont vides. Ici, un moule vide porte une étiquette.',
  levels: [
    niveau('4-1', 'Couler un struct', ['r_champ', 'r_self', 'r_champ'], [
      { text: 'Un `struct` groupe des champs nommés. Pour en créer un, il faut remplir **tous** les champs. Il n’y a pas de champ oublié.', code: c`
        struct Lame { nom: String, longueur: u32 }

        fn main() {
            let l = Lame { nom: String::from("dague"), longueur: 30 };
            println!("{} {}", l.nom, l.longueur);
        }
      `, out: 'dague 30' },
      { text: 'Les méthodes vont dans `impl`. `&self` lit, `&mut self` modifie, `self` consomme. Sans `self`, c’est une **fonction associée**, appelée avec `::`.', code: c`
        struct Four { t: i32 }

        impl Four {
            fn new() -> Self { Four { t: 20 } }
            fn chauffer(&mut self) { self.t += 100; }
            fn chaud(&self) -> bool { self.t > 50 }
        }

        fn main() {
            let mut f = Four::new();
            f.chauffer();
            println!("{} {}", f.t, f.chaud());
        }
      `, out: '120 true' },
      { text: '`#[derive(...)]` écrit du code pour toi : `Debug` pour `{:?}`, `Clone`, `PartialEq` pour `==`, `Default` pour des valeurs de départ.', code: c`
        #[derive(Debug, Clone, PartialEq, Default)]
        struct Clou { l: u8, tordu: bool }

        fn main() {
            let a = Clou::default();
            println!("{:?} {}", a, a == a.clone());
        }
      `, out: 'Clou { l: 0, tordu: false } true' },
      { text: '`..base` reprend les champs restants d’une autre valeur.', code: c`
        #[derive(Debug, Default)]
        struct R { a: i32, b: i32, c: i32 }

        fn main() {
            println!("{:?}", R { b: 5, ..Default::default() });
        }
      `, out: 'R { a: 0, b: 5, c: 0 }' },
    ], [
      bug('refuse', 'Le moule n’est pas rempli. Quelle ligne corriger ?', c`
        struct Vis { l: u32, d: u32 }

        fn main() {
            let v = Vis { l: 20 };
            println!("{}", v.l * v.d);
        }
      `, 4, '    let v = Vis { l: 20, d: 4 };', '80', '« missing field `d` ». Rust ne laisse **aucun** champ sans valeur : pas de membre non initialisé, donc pas de valeur au hasard.'),
      out(c`
        struct C { n: i32 }

        impl C {
            fn plus(&mut self) -> &mut Self {
                self.n += 1;
                self
            }
        }

        fn main() {
            let mut c = C { n: 0 };
            c.plus().plus().plus();
            println!("{}", c.n);
        }
      `, ['3', '1', '0', 'Ne compile pas'], '`plus` rend `&mut Self` : on peut **enchaîner** les appels sur la même valeur.'),
      trou('Complète pour que la méthode puisse modifier (affiche `15`).', c`
        struct F { t: i32 }

        impl F {
            fn ajoute(___, n: i32) { self.t += n; }
        }

        fn main() {
            let mut f = F { t: 10 };
            f.ajoute(5);
            println!("{}", f.t);
        }
      `, ['&mut self', '&self', 'self', 'mut self'], '15', '`&mut self` prête la structure **en écriture**. `&self` interdit la modification. `self` prendrait la structure, qui ne servirait plus après.'),
      out(c`
        #[derive(Debug)]
        struct P { x: i32, y: i32 }

        fn main() {
            let p = P { x: 1, y: 2 };
            let P { x, .. } = p;
            println!("{x} {:?}", p);
        }
      `, ['1 P { x: 1, y: 2 }', '1 P(1, 2)', '1 {x: 1, y: 2}', 'Ne compile pas'], 'On démonte la structure avec un motif, et `..` ignore le reste. `{:?}` montre le nom et les champs.'),
      qcm('Comment appelle-t-on `new` si elle est écrite `fn new() -> Self` dans `impl Four` ?', ['`Four::new()`', '`new Four()`', '`four.new()`', '`Four.new()`'], 'Sans `self`, c’est une **fonction associée** : on passe par le type, avec `::`. `new` n’est pas un mot spécial en Rust, juste une habitude.', { program: 'struct Four(i32); impl Four { fn new() -> Self { Four(3) } } fn main() { println!("{}", Four::new().0); }', expect: '3' }),
      tape(c`
        struct M(i32, i32);

        impl M {
            fn aire(&self) -> i32 { self.0 * self.1 }
        }

        fn main() {
            println!("{}", M(6, 7).aire());
        }
      `, '42', '`M` est un **struct-tuple** : ses champs n’ont pas de nom, on les lit avec `.0` et `.1`.'),
      bug('refuse', '`==` ne marche pas sur ce moule. Quelle ligne corriger ?', c`
        #[derive(Debug)]
        struct Clou(u32);

        fn main() {
            println!("{}", Clou(3) == Clou(3));
        }
      `, 1, '#[derive(Debug, PartialEq)]', 'true', '« binary operation `==` cannot be applied ». La comparaison n’est pas offerte d’office : on dérive **`PartialEq`**.'),
    ]),
    niveau('4-2', 'Le rayon des enum', ['r_variant', 'r_champ', 'r_variant'], [
      { text: 'Un `enum` est **un** cas parmi plusieurs. Chaque cas peut transporter ses propres données.', code: c`
        enum Ordre { Stop, Chauffer(i32), Bouger { x: i32, y: i32 } }

        fn lire(o: Ordre) -> i32 {
            match o {
                Ordre::Stop => 0,
                Ordre::Chauffer(t) => t,
                Ordre::Bouger { x, y } => x + y,
            }
        }

        fn main() {
            let b = Ordre::Bouger { x: 2, y: 3 };
            println!("{} {} {}", lire(Ordre::Stop), lire(Ordre::Chauffer(90)), lire(b));
        }
      `, out: '0 90 5' },
      { text: 'Si tu ajoutes un cas à l’`enum`, tous les `match` incomplets **refusent de compiler**. Le compilateur te donne la liste des endroits à revoir.' },
      { text: '`matches!` répond vrai ou faux. Un `enum` peut aussi avoir un `impl`.', code: c`
        enum Etat { Froid, Chaud(u32) }

        impl Etat {
            fn pret(&self) -> bool { matches!(self, Etat::Chaud(t) if *t > 800) }
        }

        fn main() {
            println!("{} {}", Etat::Froid.pret(), Etat::Chaud(900).pret());
        }
      `, out: 'false true' },
    ], [
      out(c`
        enum F { Rond(i32), Carre(i32) }

        fn aire(f: &F) -> i32 {
            match f {
                F::Rond(r) => 3 * r * r,
                F::Carre(c) => c * c,
            }
        }

        fn main() {
            println!("{} {}", aire(&F::Rond(2)), aire(&F::Carre(5)));
        }
      `, ['12 25', '6 25', '12 10', '4 25'], 'Chaque bras **sort la donnée** du cas : r = 2 donne 3 × 4 = 12, c = 5 donne 25.'),
      bug('refuse', 'Un cas a été ajouté, le `match` ne suit pas. Quelle ligne corriger ?', c`
        enum Feu { Vert, Orange, Rouge }

        fn main() {
            let f = Feu::Rouge;
            match f {
                Feu::Vert => println!("va"),
                Feu::Orange => println!("stop"),
            }
        }
      `, 7, '        Feu::Orange | Feu::Rouge => println!("stop"),', 'stop', '« pattern `Feu::Rouge` not covered ». Le `|` réunit deux cas dans un bras.'),
      trou('Complète pour construire le bon cas (affiche `Some feu a 700`).', c`
        enum Four { Eteint, Feu { t: i32 } }

        fn main() {
            let f = Four::___;
            if let Four::Feu { t } = f { println!("Some feu a {t}"); }
        }
      `, ['Feu { t: 700 }', 'Feu(700)', 'Feu', 'Eteint'], 'Some feu a 700', 'Ce cas a un champ **nommé** : on le construit avec des accolades, comme un struct.'),
      out(c`
        #[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
        enum N { Bas = 1, Moyen = 5, Haut = 10 }

        fn main() {
            println!("{} {}", N::Moyen as i32, N::Bas < N::Haut);
        }
      `, ['5 true', '1 true', '2 true', '5 false'], 'Un `enum` sans données peut avoir des valeurs, lues avec `as`. `PartialOrd` suit l’**ordre** de déclaration.'),
      tape(c`
        enum E { A(i32, i32), B }

        fn main() {
            let v = [E::A(1, 2), E::B, E::A(3, 4)];
            let mut s = 0;
            for e in &v {
                if let E::A(_, y) = e { s += y; }
            }
            println!("{s}");
        }
      `, '6', '`if let` ne regarde qu’**un** cas et ignore les autres. On additionne les seconds champs : 2 + 4.'),
      qcm('Quelle est la taille d’un `enum` dont un cas porte un `u8` et un autre un `u32` ?', ['Assez pour le plus grand cas, plus une étiquette', 'La somme de tous les cas', 'Toujours 1 octet', 'Celle du premier cas'], 'Un seul cas est présent à la fois. La mémoire doit contenir le **plus grand**, plus de quoi savoir lequel est là. C’est une `union` avec une étiquette obligatoire.', { program: 'enum E { A(u8), B(u32) } fn main() { println!("{}", std::mem::size_of::<E>()); }', expect: '8' }),
      out(c`
        enum L { Fin, Maillon(i32, Box<L>) }

        fn somme(l: &L) -> i32 {
            match l {
                L::Fin => 0,
                L::Maillon(v, suite) => v + somme(suite),
            }
        }

        fn main() {
            let l = L::Maillon(4, Box::new(L::Maillon(5, Box::new(L::Fin))));
            println!("{}", somme(&l));
        }
      `, ['9', '4', '5', '20'], 'Un `enum` peut se contenir lui-même, à travers une **`Box`**. On descend la chaîne : 4 + 5 + 0.'),
    ]),
    niveau('4-3', 'Le moule vide : Option', ['r_none', 'r_variant', 'r_none'], [
      { text: 'Rust n’a **pas** de `null`. Une valeur qui peut manquer s’écrit `Option<T>` : soit `Some(x)`, soit `None`. Impossible d’oublier de vérifier : le type te l’impose.', code: c`
        fn trouver(t: &[i32], x: i32) -> Option<usize> {
            for (i, v) in t.iter().enumerate() {
                if *v == x { return Some(i); }
            }
            None
        }

        fn main() {
            println!("{:?} {:?}", trouver(&[5, 7], 7), trouver(&[5, 7], 9));
        }
      `, out: 'Some(1) None' },
      { text: 'Pour ouvrir : `match`, `if let`, ou `let … else` qui sort si c’est vide.', code: c`
        fn lire(o: Option<i32>) -> i32 {
            let Some(n) = o else { return -1; };
            n * 2
        }

        fn main() {
            println!("{} {}", lire(Some(4)), lire(None));
        }
      `, out: '8 -1' },
      { text: '`unwrap()` ouvre de force et **panique** sur `None`. `unwrap_or(v)` donne une valeur de secours. `map` transforme ce qu’il y a dedans.', code: c`
        let a: Option<i32> = Some(3);
        let b: Option<i32> = None;
        println!("{:?} {}", a.map(|x| x + 1), b.unwrap_or(0));
      `, out: 'Some(4) 0' },
    ], [
      out(c`
        let v = vec![3, 6, 9];
        let a = v.get(1).copied().unwrap_or(0);
        let b = v.get(7).copied().unwrap_or(0);
        println!("{a} {b}");
      `, ['6 0', '6 9', '3 0', 'Le programme panique'], '`get(7)` donne `None`, et `unwrap_or(0)` met **0** à la place. Pas d’arrêt.'),
      bug('panique', 'Ce programme s’arrête brutalement. Quelle ligne ouvre un moule vide ?', c`
        fn main() {
            let v: Vec<i32> = Vec::new();
            let n = v.len();
            let d = v.last().copied().unwrap();
            println!("{n} {d}");
        }
      `, 4, '    let d = v.last().copied().unwrap_or(-1);', '0 -1', '« called `Option::unwrap()` on a `None` value ». Un vecteur vide n’a pas de dernier. `unwrap` sert quand tu es **certain**.'),
      trou('Complète pour ouvrir l’Option (affiche `5`).', c`
        let o = Some(5);
        if ___ = o {
            println!("{x}");
        }
      `, ['let Some(x)', 'Some(x)', 'let x', 'x'], '5', '`if let Some(x) = o` ouvre **et** nomme le contenu. `let x = o` ne l’ouvrirait pas : `x` serait encore une `Option`.'),
      out(c`
        let a: Option<i32> = Some(4);
        let r = a.filter(|x| x % 2 == 1).or(Some(9));
        println!("{:?}", r);
      `, ['Some(9)', 'Some(4)', 'None', 'Some(13)'], '4 est pair : `filter` rend `None`. Puis `or` fournit le **remplaçant**, `Some(9)`.'),
      tape(c`
        let s = "forge";
        println!("{:?} {:?}", s.find('r'), s.find('z'));
      `, 'Some(2) None', '`find` rend la **position en octets**, ou `None`. Pas de −1 magique comme ailleurs.'),
      qcm('Combien de place prend une `Option<&i32>` par rapport à une `&i32` ?', ['La même', 'Un octet de plus', 'Le double', 'Ça dépend de la valeur'], 'Une référence n’est jamais nulle. Rust utilise donc l’adresse 0 pour coder **`None`**. La sécurité ne coûte rien ici.', { program: 'use std::mem::size_of; fn main() { println!("{}", size_of::<Option<&i32>>() == size_of::<&i32>()); }', expect: 'true' }),
      out(c`
        fn moitie(n: i32) -> Option<i32> {
            if n % 2 == 0 { Some(n / 2) } else { None }
        }

        fn main() {
            let r = moitie(12).and_then(moitie).and_then(moitie);
            println!("{:?}", r);
        }
      `, ['None', 'Some(3)', 'Some(1)', 'Some(6)'], '12 → 6 → 3, et 3 est impair : `None`. `and_then` **enchaîne** tant qu’il reste quelque chose.'),
    ]),
    niveau('4-4', 'Les casiers : HashMap et modules', ['r_cle', 'r_self', 'r_cle'], [
      { text: '`HashMap<K, V>` associe une clé à une valeur. `insert` ajoute ou remplace, `get` rend une `Option`.', code: c`
        use std::collections::HashMap;

        fn main() {
            let mut stock = HashMap::new();
            stock.insert("clou", 40);
            stock.insert("vis", 12);
            println!("{:?} {:?}", stock.get("vis"), stock.get("ecrou"));
        }
      `, out: 'Some(12) None' },
      { text: '`entry(clé).or_insert(v)` rend la case, et la crée si besoin. C’est la façon normale de **compter**.', code: c`
        use std::collections::HashMap;

        fn main() {
            let mut n = HashMap::new();
            for m in ["fer", "or", "fer"] {
                *n.entry(m).or_insert(0) += 1;
            }
            println!("{} {}", n["fer"], n["or"]);
        }
      `, out: '2 1' },
      { text: 'L’ordre d’un `HashMap` n’est **pas** garanti. Pour des clés triées, prends un `BTreeMap`.', code: c`
        use std::collections::BTreeMap;

        fn main() {
            let m = BTreeMap::from([("z", 1), ("a", 2)]);
            println!("{:?}", m);
        }
      `, out: '{"a": 2, "z": 1}' },
      { text: '`mod` range le code. Tout y est **privé** par défaut : `pub` ouvre la porte, champ par champ.', code: c`
        mod coffre {
            pub fn code() -> u32 { secret() + 1 }
            fn secret() -> u32 { 41 }
        }

        fn main() {
            println!("{}", coffre::code());
        }
      `, out: '42' },
    ], [
      out(c`
        use std::collections::HashMap;

        fn main() {
            let mut m = HashMap::new();
            m.insert("fer", 1);
            let vieux = m.insert("fer", 5);
            println!("{:?} {}", vieux, m.len());
        }
      `, ['Some(1) 1', 'None 2', 'Some(5) 1', 'Some(1) 2'], '`insert` sur une clé existante **remplace** et rend l’ancienne valeur. Il n’y a toujours qu’une clé.'),
      bug('panique', 'Un casier manque et tout s’arrête. Quelle ligne ?', c`
        use std::collections::HashMap;

        fn main() {
            let m = HashMap::from([("or", 3)]);
            let n = m["argent"];
            println!("{n}");
        }
      `, 5, '    let n = m.get("argent").copied().unwrap_or(0);', '0', '`m[clé]` **panique** si la clé manque. Contrairement au C++, il ne crée rien en silence. Avec `get`, tu décides.'),
      trou('Complète pour compter les lettres (affiche `2`).', c`
        use std::collections::HashMap;

        fn main() {
            let mut n = HashMap::new();
            for l in "foret".chars().chain("or".chars()) {
                *n.entry(l).___ += 1;
            }
            println!("{}", n[&'o']);
        }
      `, ['or_insert(0)', 'or_insert(1)', 'insert(0)', 'unwrap()'], '2', '`or_insert(0)` crée la case à 0 si besoin et rend un `&mut` dessus. En partant de 1, on compterait **un de trop**.'),
      bug('refuse', 'La porte est fermée. Quelle ligne ouvrir ?', c`
        mod forge {
            fn feu() -> &'static str { "allume" }
        }

        fn main() {
            println!("{}", forge::feu());
        }
      `, 2, '    pub fn feu() -> &\'static str { "allume" }', 'allume', '« function `feu` is private ». Dans un module, tout est privé par défaut. **`pub`** l’ouvre.'),
      tape(c`
        use std::collections::BTreeMap;

        fn main() {
            let mut m = BTreeMap::new();
            for (i, l) in "cab".chars().enumerate() {
                m.insert(l, i);
            }
            for (k, v) in &m { print!("{k}{v}"); }
        }
      `, 'a1b2c0', 'Un `BTreeMap` se parcourt par clé **triée**, quel que soit l’ordre d’insertion.'),
      out(c`
        use std::collections::HashSet;

        fn main() {
            let s: HashSet<i32> = [1, 2, 2, 3, 3, 3].into_iter().collect();
            println!("{} {}", s.len(), s.contains(&2));
        }
      `, ['3 true', '6 true', '3 false', '1 true'], 'Un `HashSet` ne garde chaque valeur qu’**une fois** : 1, 2, 3.'),
      qcm('Pourquoi ne faut-il pas compter sur l’ordre d’un `HashMap` ?', ['Il n’est pas garanti et peut changer à chaque lancement', 'Il est trié par valeur', 'Il est toujours inversé', 'Il suit l’ordre alphabétique'], 'Le hachage de la bibliothèque standard est **tiré au hasard** à chaque lancement, pour résister aux attaques. Pour un ordre fixe : `BTreeMap`, ou un tri.', { compileOnly: true, program: 'use std::collections::HashMap; fn main() { let m = HashMap::from([(1, 2), (3, 4)]); for k in m.keys() { print!("{k}"); } }' }),
    ]),
    niveau('4-B', 'Le Moule Vide', ['r_moule'], [
      { text: 'Il a la forme de tout et le contenu de rien. Chaque fois que tu l’ouvres, il espère que tu n’as pas vérifié. **Vérifie.**' },
      { text: 'Pas de `null` : `Option`. Pas de cas oublié : `match`. Pas de champ vide : le compilateur compte.', code: c`
        #[derive(Debug)]
        enum Moule { Vide, Plein { metal: &'static str, kg: u32 } }

        fn main() {
            let m = [Moule::Vide, Moule::Plein { metal: "or", kg: 2 }];
            println!("{:?}", m);
        }
      `, out: '[Vide, Plein { metal: "or", kg: 2 }]' },
    ], [
      out(c`
        struct Pile { v: Vec<i32> }

        impl Pile {
            fn sommet(&self) -> Option<&i32> { self.v.last() }
        }

        fn main() {
            let mut p = Pile { v: vec![1, 2] };
            p.v.pop();
            println!("{:?}", p.sommet());
        }
      `, ['Some(1)', 'Some(2)', 'None', '1'], 'Après `pop`, il reste `[1]`. `last` rend une **Option** vers la dernière case.'),
      out(c`
        let v = [Some(1), None, Some(3)];
        let s: i32 = v.iter().flatten().sum();
        println!("{s}");
      `, ['4', '1', '3', 'None'], '`flatten` ouvre les `Some` et **saute** les `None` : 1 + 3.'),
      bug('refuse', 'On ne calcule pas avec un moule fermé. Quelle ligne corriger ?', c`
        fn main() {
            let v = vec![4, 5];
            let n = v.get(0);
            let r = n + 1;
            println!("{r}");
        }
      `, 3, '    let n = v.get(0).copied().unwrap_or(0);', '5', '« cannot add `{integer}` to `Option<&{integer}>` ». L’Option n’est pas le nombre : il faut l’**ouvrir** d’abord.'),
      trou('Complète pour sortir si c’est vide (affiche `vide`).', c`
        fn lire(o: Option<i32>) {
            let Some(n) = o ___ { println!("vide"); return; };
            println!("{n}");
        }

        fn main() { lire(None); }
      `, ['else', 'or', 'if', '=>'], 'vide', '`let … else` : si le motif ne convient pas, le bloc `else` doit **sortir** (`return`, `break`, `panic!`…).'),
      out(c`
        #[derive(Clone, Default, Debug)]
        struct S { a: i32, b: String }

        fn main() {
            let x = S { a: 7, ..Default::default() };
            let y = S { b: "k".into(), ..x.clone() };
            println!("{} {:?} {}", y.a, x.b, y.b);
        }
      `, ['7 "" k', '0 "" k', '7 "k" k', 'Ne compile pas'], '`y` reprend `a` de `x`. `x.b` vaut la valeur par défaut d’une `String` : **vide**.'),
      tape(c`
        let mut o = Some(1);
        while let Some(n) = o {
            print!("{n}");
            o = if n < 4 { Some(n + 1) } else { None };
        }
      `, '1234', '`while let` tourne tant que le motif convient. Quand `o` devient `None`, on **sort**.'),
      out(c`
        enum T { Feuille(i32), Noeud(Box<T>, Box<T>) }

        fn f(t: &T) -> i32 {
            match t {
                T::Feuille(n) => *n,
                T::Noeud(g, d) => f(g).max(f(d)),
            }
        }

        fn main() {
            let n = |x| Box::new(T::Feuille(x));
            println!("{}", f(&T::Noeud(n(3), Box::new(T::Noeud(n(8), n(5))))));
        }
      `, ['8', '3', '16', '5'], 'La fonction descend l’arbre et garde le **plus grand** des deux côtés : max(3, max(8, 5)).'),
      ordre('Remets le programme dans l’ordre (affiche `3`).', lines`
        struct Seau { n: u32 }
        impl Seau {
            fn new() -> Self { Seau { n: 0 } }
            fn verser(&mut self, k: u32) { self.n += k; }
        }
        fn main() {
            let mut s = Seau::new();
            s.verser(3);
            println!("{}", s.n);
        }
      `, '3', 'La structure d’abord, puis son `impl`, puis `main`. On crée, on verse, on affiche.'),
    ], {
      taunt: ['Ouvre-moi. Il y a sûrement quelque chose. Il y a toujours quelque chose, non ?', 'Je suis le **Moule Vide**. Ailleurs, on m’appelle `null`, et j’ai fait tomber des banques. Ici, on m’oblige à porter une étiquette.'],
      defeat: ['Tu as écrit… `else`. Tu avais prévu… que je serais vide.', '`None`… C’est donc mon nom. C’est mieux… que rien.'],
    }),
  ],
};
