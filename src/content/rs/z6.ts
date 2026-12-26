// Zone 6 — Galerie des Engrenages : traits, génériques, fermetures, itérateurs.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z6: Zone = {
  id: 6,
  name: 'Galerie des Engrenages',
  short: 'traits & itérateurs',
  biome: 'engrenages',
  intro: 'La **Galerie des Engrenages**. Une roue ne demande pas ton nom, elle demande combien de dents tu as. Un trait, c’est ça : ce que tu **sais faire**. Et rien ne tourne ici tant que personne ne tire sur la chaîne.',
  levels: [
    niveau('6-1', 'Le savoir-faire : les traits', ['r_trait', 'r_orphelin', 'r_trait'], [
      { text: 'Un `trait` liste des méthodes. Un type qui les écrit toutes **implémente** le trait.', code: c`
        trait Outil {
            fn nom(&self) -> String;
        }

        struct Marteau;

        impl Outil for Marteau {
            fn nom(&self) -> String { String::from("marteau") }
        }

        fn main() {
            println!("{}", Marteau.nom());
        }
      `, out: 'marteau' },
      { text: 'Un trait peut donner une version **par défaut**. On la garde, ou on la remplace.', code: c`
        trait Bruit {
            fn son(&self) -> &str { "clang" }
        }

        struct A;
        struct B;
        impl Bruit for A {}
        impl Bruit for B { fn son(&self) -> &str { "pssh" } }

        fn main() {
            println!("{} {}", A.son(), B.son());
        }
      `, out: 'clang pssh' },
      { text: '`&impl Trait` accepte n’importe quel type qui a ce savoir-faire. Le compilateur crée une version par type utilisé.', code: c`
        fn montrer(x: &impl std::fmt::Display) -> String {
            format!("<{x}>")
        }

        fn main() {
            println!("{} {}", montrer(&5), montrer(&"or"));
        }
      `, out: '<5> <or>' },
      { text: '**Règle de l’orphelin** : tu peux implémenter un trait si le trait **ou** le type vient de chez toi. Pas si les deux viennent d’ailleurs.' },
    ], [
      out(c`
        trait Poids {
            fn kg(&self) -> i32;
            fn double(&self) -> i32 { self.kg() * 2 }
        }

        struct Clou;
        struct Enclume;
        impl Poids for Clou { fn kg(&self) -> i32 { 1 } }
        impl Poids for Enclume {
            fn kg(&self) -> i32 { 80 }
            fn double(&self) -> i32 { 100 }
        }

        fn main() { println!("{} {}", Clou.double(), Enclume.double()); }
      `, ['2 100', '2 160', '1 80', '1 100'], '`Clou` garde la version **par défaut** : 1 × 2. `Enclume` l’a remplacée : 100.'),
      bug('refuse', 'Le contrat n’est pas rempli. Quelle ligne corriger ?', c`
        trait Outil { fn nom(&self) -> &str; }

        struct Pince;
        impl Outil for Pince {}

        fn main() {
            println!("{}", Pince.nom());
        }
      `, 4, 'impl Outil for Pince { fn nom(&self) -> &str { "pince" } }', 'pince', '« not all trait items implemented, missing: `nom` ». Une méthode **sans** version par défaut est obligatoire.'),
      trou('Complète pour accepter tout ce qui s’affiche (affiche `[7]`).', c`
        fn cadre(x: ___) -> String { format!("[{x}]") }

        fn main() { println!("{}", cadre(7)); }
      `, ['impl std::fmt::Display', 'std::fmt::Display', 'Display', 'any'], '[7]', '`impl Display` : « n’importe quel type qui sait s’afficher ». Le trait tout seul n’est pas un type.'),
      out(c`
        trait Carre { fn carre(self) -> i32; }

        impl Carre for i32 {
            fn carre(self) -> i32 { self * self }
        }

        fn main() { println!("{}", 7.carre()); }
      `, ['49', '14', '7', 'Ne compile pas'], 'Le trait est **à toi** : tu as le droit de l’implémenter pour `i32`. Le nombre gagne une méthode.'),
      qcm('Pourquoi `impl Display for Vec<i32>` est-il refusé dans ton programme ?', ['Ni le trait ni le type ne viennent de chez toi', '`Vec` ne contient pas de texte', '`Display` est privé', 'Il manque `unsafe`'], 'C’est la **règle de l’orphelin** : sinon deux bibliothèques pourraient se contredire. On enveloppe : `struct Liste(Vec<i32>);`.', { compileError: true, program: 'use std::fmt; impl fmt::Display for Vec<i32> { fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result { Ok(()) } } fn main() {}' }),
      tape(c`
        use std::ops::Add;
        struct P(i32);

        impl Add for P {
            type Output = P;
            fn add(self, o: P) -> P { P(self.0 + o.0) }
        }

        fn main() { println!("{}", (P(2) + P(3) + P(4)).0); }
      `, '9', 'L’opérateur `+` est le trait **`Add`**. En l’implémentant, tes types s’additionnent.'),
      out(c`
        trait A { fn f(&self) -> i32 { 1 } }
        trait B { fn f(&self) -> i32 { 2 } }
        struct S;
        impl A for S {}
        impl B for S {}

        fn main() { println!("{}{}", A::f(&S), B::f(&S)); }
      `, ['12', '21', '11', 'Ne compile pas'], 'Deux traits ont la même méthode : `S.f()` serait **ambigu**. On nomme le trait : `A::f(&S)`.'),
    ]),
    niveau('6-2', 'Une roue pour tous : les génériques', ['r_borne', 'r_trait', 'r_borne'], [
      { text: '`<T>` rend une fonction valable pour plusieurs types. Mais Rust veut savoir ce que `T` **sait faire** : c’est la **borne**.', code: c`
        fn plus_grand<T: PartialOrd>(a: T, b: T) -> T {
            if a > b { a } else { b }
        }

        fn main() {
            println!("{} {}", plus_grand(3, 8), plus_grand('x', 'b'));
        }
      `, out: '8 x' },
      { text: 'Plusieurs bornes : `T: Clone + Debug`. Si c’est long, on les met dans un `where`.', code: c`
        use std::fmt::Debug;

        fn deux_fois<T>(x: T) -> String
        where
            T: Clone + Debug,
        {
            format!("{:?}{:?}", x.clone(), x)
        }

        fn main() { println!("{}", deux_fois(4)); }
      `, out: '44' },
      { text: '`struct` et `enum` aussi peuvent être génériques. `Option<T>` et `Vec<T>` ne sont rien d’autre.', code: c`
        struct Paire<T> { a: T, b: T }

        impl<T: Copy + std::ops::Add<Output = T>> Paire<T> {
            fn somme(&self) -> T { self.a + self.b }
        }

        fn main() {
            println!("{} {}", Paire { a: 1, b: 2 }.somme(), Paire { a: 0.5, b: 1.0 }.somme());
        }
      `, out: '3 1.5' },
      { text: '`dyn Trait` choisit la méthode **à l’exécution**. On peut alors ranger des types différents dans une même liste, derrière une `Box`.', code: c`
        trait Son { fn son(&self) -> &str; }
        struct A;
        struct B;
        impl Son for A { fn son(&self) -> &str { "ding" } }
        impl Son for B { fn son(&self) -> &str { "dong" } }

        fn main() {
            let v: Vec<Box<dyn Son>> = vec![Box::new(A), Box::new(B)];
            for x in &v { print!("{} ", x.son()); }
        }
      `, out: 'ding dong' },
    ], [
      bug('refuse', 'La roue ne sait pas comparer. Quelle ligne corriger ?', c`
        fn max<T: Copy>(v: &[T]) -> T {
            let mut m = v[0];
            for &x in v {
                if x > m { m = x; }
            }
            m
        }

        fn main() { println!("{}", max(&[3, 9, 4])); }
      `, 1, 'fn max<T: Copy + PartialOrd>(v: &[T]) -> T {', '9', '« binary operation `>` cannot be applied to type `T` ». Il faut promettre que `T` se compare : **`PartialOrd`**.'),
      out(c`
        fn echange<A, B>(p: (A, B)) -> (B, A) {
            (p.1, p.0)
        }

        fn main() { println!("{:?}", echange((1, "fer"))); }
      `, ['("fer", 1)', '(1, "fer")', '("fer", "1")', 'Ne compile pas'], '`A` et `B` sont deux types **différents**. Aucune borne : on ne fait que déplacer.'),
      trou('Complète pour ranger des outils différents (affiche `2`).', c`
        trait Outil {}
        struct A;
        struct B;
        impl Outil for A {}
        impl Outil for B {}

        fn main() {
            let v: Vec<___> = vec![Box::new(A), Box::new(B)];
            println!("{}", v.len());
        }
      `, ['Box<dyn Outil>', 'dyn Outil', 'Box<A>', 'Outil'], '2', '`A` et `B` n’ont pas la même taille. La **`Box`** a toujours la même, et `dyn` retrouve la bonne méthode à l’exécution.'),
      qcm('Que fait le compilateur d’une fonction générique appelée avec `i32` et avec `f64` ?', ['Il fabrique deux versions, une par type', 'Il choisit à l’exécution', 'Il convertit tout en `f64`', 'Il en garde une seule'], 'C’est la **monomorphisation**, comme les templates du C++ : aussi rapide qu’une fonction écrite à la main. `dyn` fait l’inverse, avec un choix à l’exécution.', { program: 'fn t<T>(_: T) -> usize { std::mem::size_of::<T>() } fn main() { println!("{} {}", t(1i32), t(1f64)); }', expect: '4 8' }),
      out(c`
        struct Pile<T> { v: Vec<T> }

        impl<T> Pile<T> {
            fn new() -> Self { Pile { v: Vec::new() } }
            fn met(mut self, x: T) -> Self { self.v.push(x); self }
        }

        fn main() {
            let p = Pile::new().met('a').met('b');
            println!("{:?}", p.v);
        }
      `, ["['a', 'b']", "['b', 'a']", '["a", "b"]', 'Ne compile pas'], '`T` est **deviné** au premier `met` : `char`. Chaque appel prend la pile et la rend.'),
      tape(c`
        fn n<T: Default + PartialEq>(v: &[T]) -> usize {
            v.iter().filter(|x| **x == T::default()).count()
        }

        fn main() { println!("{}{}", n(&[0, 1, 0]), n(&["", "a"])); }
      `, '21', '`T::default()` est 0 pour un entier et `""` pour un texte. On compte les valeurs **par défaut** : 2, puis 1.'),
      bug('refuse', 'Les deux morceaux n’ont pas le même type. Quelle ligne corriger ?', c`
        struct Paire<T> { a: T, b: T }

        fn main() {
            let p = Paire { a: 1, b: 2.5 };
            println!("{}", p.a as f64 + p.b);
        }
      `, 1, 'struct Paire<T, U = T> { a: T, b: U }', '3.5', 'Un seul `T` veut dire **un seul** type pour les deux champs. Avec `T` et `U`, chacun a le sien.'),
    ]),
    niveau('6-3', 'La chaîne : les itérateurs', ['r_paresse', 'r_iter', 'r_paresse'], [
      { text: 'Un **itérateur** donne ses valeurs une par une, avec `next()`. `map` et `filter` ne font rien tout seuls : ils sont **paresseux**. Il faut quelqu’un au bout pour tirer.', code: c`
        let v = vec![1, 2, 3, 4];
        let r: Vec<i32> = v.iter().filter(|x| *x % 2 == 0).map(|x| x * 10).collect();
        println!("{:?}", r);
      `, out: '[20, 40]' },
      { text: '`iter()` prête les valeurs. `iter_mut()` les prête en écriture. `into_iter()` les **donne**, et la collection disparaît.', code: c`
        let mut v = vec![1, 2, 3];
        for x in v.iter_mut() { *x += 1; }
        let s: i32 = v.into_iter().sum();
        println!("{s}");
      `, out: '9' },
      { text: 'Au bout de la chaîne : `sum`, `count`, `max`, `any`, `all`, `find`, `fold`, `collect`.', code: c`
        let v = [3, 8, 5];
        println!("{:?} {} {}", v.iter().max(), v.iter().any(|&x| x > 7), v.iter().all(|&x| x > 4));
        println!("{}", v.iter().fold(0, |acc, x| acc * 10 + x));
      `, out: 'Some(8) true false\n385' },
      { text: '`enumerate` ajoute l’indice. `zip` avance deux chaînes ensemble et s’arrête à la **plus courte**.', code: c`
        for (i, l) in "or".chars().enumerate() { print!("{i}{l} "); }
        for (a, b) in [1, 2, 3].iter().zip(["x", "y"]) { print!("{a}{b} "); }
      `, out: '0o 1r 1x 2y' },
    ], [
      out(c`
        let v = [1, 2, 3, 4, 5];
        let s: i32 = v.iter().skip(1).step_by(2).sum();
        println!("{s}");
      `, ['6', '9', '8', '14'], 'On saute le premier : 2, 3, 4, 5. Puis un sur deux : 2 et 4. Somme : **6**.'),
      out(c`
        let v = [1, 2, 3];
        let _ = v.iter().map(|x| { print!("{x}"); x * 2 });
        println!("fin");
      `, ['fin', '123fin', 'fin123', '246fin'], 'Personne ne **tire** sur la chaîne : `map` n’a rien fait. rustc prévient : « iterators are lazy and do nothing unless consumed ».'),
      trou('Complète pour obtenir un `Vec` (affiche `[1, 4, 9]`).', c`
        let v: Vec<i32> = (1..=3).map(|x| x * x).___;
        println!("{:?}", v);
      `, ['collect()', 'sum()', 'list()', 'iter()'], '[1, 4, 9]', '`collect()` tire toute la chaîne et range les valeurs. Le **type** demandé, `Vec<i32>`, lui dit dans quoi.'),
      tape(c`
        let s: String = "forge".chars().rev().filter(|c| *c != 'g').collect();
        println!("{s}");
      `, 'erof', 'On retourne : `egrof`. On enlève le `g`. `collect` sait aussi fabriquer une **`String`**.'),
      bug('refuse', '`collect` ne sait pas quoi fabriquer. Quelle ligne corriger ?', c`
        fn main() {
            let v = [1, 2, 3];
            let d = v.iter().map(|x| x + 1).collect();
            println!("{:?}", d);
        }
      `, 3, '    let d: Vec<i32> = v.iter().map(|x| x + 1).collect();', '[2, 3, 4]', '« type annotations needed ». `collect` peut faire un `Vec`, un `HashSet`, une `String`… Il faut le lui **dire**.'),
      out(c`
        let v = [4, 7, 2, 9];
        println!("{:?} {:?}", v.iter().position(|&x| x == 2), v.iter().min());
      `, ['Some(2) Some(2)', 'Some(3) Some(2)', '2 2', 'Some(2) Some(4)'], '`position` rend l’**indice** : la troisième case, indice 2. Le minimum vaut 2 aussi, par hasard.'),
      out(c`
        let mut it = (1..10).into_iter();
        let a: Vec<i32> = it.by_ref().take_while(|x| x % 4 != 0).collect();
        println!("{:?} {:?}", a, it.next());
      `, ['[1, 2, 3] Some(5)', '[1, 2, 3] Some(4)', '[1, 2, 3, 4] Some(5)', '[1, 2, 3] None'], '`take_while` a dû **lire** le 4 pour savoir qu’il fallait s’arrêter. Il est perdu : la suite commence à 5.'),
    ]),
    niveau('6-4', 'Les fermetures', ['r_capture', 'r_iter', 'r_capture'], [
      { text: 'Une **fermeture** est une petite fonction sans nom : `|x| x + 1`. Elle peut utiliser les variables autour d’elle.', code: c`
        let bonus = 5;
        let f = |x| x + bonus;
        println!("{}", f(10));
      `, out: '15' },
      { text: 'Elle emprunte le moins possible. Trois familles : `Fn` lit, `FnMut` modifie, `FnOnce` consomme et ne sert qu’une fois.', code: c`
        let mut n = 0;
        let mut plus = || n += 1;
        plus();
        plus();
        println!("{n}");
      `, out: '2' },
      { text: '`move` fait **entrer** les variables dans la fermeture. Indispensable pour en rendre une, ou l’envoyer dans un autre fil.', code: c`
        fn ajouteur(n: i32) -> impl Fn(i32) -> i32 {
            move |x| x + n
        }

        fn main() {
            let f = ajouteur(3);
            println!("{} {}", f(1), f(10));
        }
      `, out: '4 13' },
    ], [
      out(c`
        fn deux_fois(f: impl Fn(i32) -> i32, x: i32) -> i32 {
            f(f(x))
        }

        fn main() { println!("{}", deux_fois(|x| x * 3, 2)); }
      `, ['18', '6', '12', '36'], '2 × 3 = 6, puis 6 × 3 = 18. La fonction reçoit une **fermeture** comme n’importe quelle valeur.'),
      bug('refuse', 'La fermeture modifie, il faut l’annoncer. Quelle ligne corriger ?', c`
        fn main() {
            let mut total = 0;
            let ajoute = |x| total += x;
            ajoute(4);
            ajoute(5);
            println!("{total}");
        }
      `, 3, '    let mut ajoute = |x| total += x;', '9', '« cannot borrow `ajoute` as mutable ». Appeler une `FnMut` change son état : la fermeture elle-même doit être **`mut`**.'),
      trou('Complète pour que la fermeture emporte `n` (affiche `12`).', c`
        fn fois(n: i32) -> impl Fn(i32) -> i32 {
            ___ |x| x * n
        }

        fn main() { println!("{}", fois(4)(3)); }
      `, ['move', 'mut', 'static', 'ref'], '12', 'Sans `move`, la fermeture emprunterait `n`, qui meurt avec la fonction. **`move`** le fait entrer dedans.'),
      out(c`
        let mut v = vec!["zinc", "or", "acier"];
        v.sort_by_key(|s| s.len());
        println!("{:?}", v);
      `, ['["or", "zinc", "acier"]', '["acier", "or", "zinc"]', '["acier", "zinc", "or"]', '["zinc", "or", "acier"]'], '`sort_by_key` trie selon ce que rend la fermeture : ici la **longueur**, 2, 4, 5.'),
      tape(c`
        let s = String::from("feu");
        let f = move || s.len();
        println!("{}{}", f(), f());
      `, '33', '`s` est **dans** la fermeture, qui ne fait que la lire. C’est une `Fn` : on l’appelle autant qu’on veut.'),
      qcm('Pourquoi une fermeture qui fait `drop(s)` ne peut-elle être appelée qu’une fois ?', ['Elle consomme `s` : c’est une `FnOnce`', '`drop` est lent', 'Il manque un `mut`', 'Les fermetures ne servent qu’une fois'], 'Au premier appel, `s` est **donnée**. Au second, il n’y a plus rien à donner. Rust le sait et refuse.', { compileError: true, program: 'fn main() { let s = String::new(); let f = move || drop(s); f(); f(); }' }),
      out(c`
        let fs: Vec<Box<dyn Fn(i32) -> i32>> = vec![
            Box::new(|x| x + 1),
            Box::new(|x| x * x),
        ];
        println!("{}", fs.iter().fold(3, |acc, f| f(acc)));
      `, ['16', '10', '12', '13'], 'On passe 3 dans chaque fonction, l’une **après** l’autre : 3 + 1 = 4, puis 4 × 4 = 16.'),
    ]),
    niveau('6-B', 'L’Automate aux Mille Traits', ['r_automate'], [
      { text: 'Chaque roue de l’Automate est un trait. Il sait tout faire, mais il ne fait rien : personne ne tire sur sa chaîne. Lis les **bornes**, puis suis la chaîne jusqu’au bout.' },
      { text: 'Écrire `next`, c’est tout ce qu’il faut pour avoir son propre itérateur. `map`, `filter`, `sum` viennent avec.', code: c`
        struct Rebours(u32);

        impl Iterator for Rebours {
            type Item = u32;
            fn next(&mut self) -> Option<u32> {
                if self.0 == 0 { return None; }
                self.0 -= 1;
                Some(self.0 + 1)
            }
        }

        fn main() {
            let v: Vec<u32> = Rebours(3).collect();
            println!("{:?} {}", v, Rebours(4).sum::<u32>());
        }
      `, out: '[3, 2, 1] 10' },
    ], [
      out(c`
        struct Pairs(i32);

        impl Iterator for Pairs {
            type Item = i32;
            fn next(&mut self) -> Option<i32> {
                self.0 += 2;
                Some(self.0)
            }
        }

        fn main() {
            println!("{:?}", Pairs(0).take(3).collect::<Vec<_>>());
        }
      `, ['[2, 4, 6]', '[0, 2, 4]', '[2, 4]', 'Boucle infinie'], 'L’itérateur est **infini**, mais `take(3)` n’en demande que trois. C’est l’avantage de la paresse.'),
      bug('refuse', '`T` ne sait pas s’afficher. Quelle ligne corriger ?', c`
        fn liste<T>(v: &[T]) -> String {
            let s: Vec<String> = v.iter().map(|x| x.to_string()).collect();
            s.join("-")
        }

        fn main() { println!("{}", liste(&[1, 2, 3])); }
      `, 1, 'fn liste<T: ToString>(v: &[T]) -> String {', '1-2-3', '`to_string` vient du trait **`ToString`**, offert à tout ce qui a `Display`. Il faut le demander dans la borne.'),
      out(c`
        let m = ["fer", "or", "acier"];
        let l = m.iter().map(|s| s.len()).max_by(|a, b| b.cmp(a));
        println!("{:?}", l);
      `, ['Some(2)', 'Some(5)', 'Some(3)', 'None'], 'La comparaison est **inversée** (`b.cmp(a)`) : le maximum devient le minimum. `or` a 2 lettres.'),
      trou('Complète pour aplatir (affiche `[1, 1, 2, 1, 2, 3]`).', c`
        let v: Vec<i32> = (1..=3).___(|n| 1..=n).collect();
        println!("{:?}", v);
      `, ['flat_map', 'map', 'filter', 'fold'], '[1, 1, 2, 1, 2, 3]', '`flat_map` transforme chaque valeur en **plusieurs**, et met tout bout à bout.'),
      tape(c`
        trait Forme { fn cotes(&self) -> u32; }
        struct T;
        struct C;
        impl Forme for T { fn cotes(&self) -> u32 { 3 } }
        impl Forme for C { fn cotes(&self) -> u32 { 4 } }

        fn main() {
            let v: [&dyn Forme; 3] = [&T, &C, &T];
            println!("{}", v.iter().map(|f| f.cotes()).sum::<u32>());
        }
      `, '10', '`dyn` retrouve la bonne méthode **à l’exécution** : 3 + 4 + 3.'),
      out(c`
        let v = [1, 2, 3, 4, 5, 6];
        let (p, i): (Vec<i32>, Vec<i32>) = v.iter().partition(|&&x| x % 2 == 0);
        println!("{}", p.iter().zip(&i).map(|(a, b)| a * b).sum::<i32>());
      `, ['44', '21', '36', '56'], 'Pairs : 2, 4, 6. Impairs : 1, 3, 5. On multiplie deux à deux : 2 + 12 + 30 = **44**.'),
      out(c`
        let mut n = 0;
        let v: Vec<i32> = [5, 6, 7].iter().map(|x| { n += 1; x * n }).collect();
        println!("{:?} {n}", v);
      `, ['[5, 12, 21] 3', '[5, 6, 7] 3', '[15, 18, 21] 3', '[5, 12, 21] 0'], 'La fermeture garde son **état** : `n` vaut 1, 2, puis 3. `collect` a tiré trois fois.'),
      ordre('Remets le programme dans l’ordre (affiche `clang`).', lines`
        trait Son { fn son(&self) -> &str; }
        struct Cloche;
        impl Son for Cloche {
            fn son(&self) -> &str { "clang" }
        }
        fn main() {
            println!("{}", Cloche.son());
        }
      `, 'clang', 'Le contrat, puis le type, puis le type qui **remplit** le contrat, puis l’appel.'),
    ], {
      taunt: ['Tic. Je sais trier. Tac. Je sais compter. Tic. Je sais cloner. Tac.', 'Je suis l’**Automate aux Mille Traits**. Je sais tout faire. Il manque juste quelqu’un pour tirer sur la chaîne. Personne ne tire jamais.'],
      defeat: ['`collect`… Tu as tiré. Tout tourne. Tout… tourne…', 'Tac. C’était donc ça… le bruit que je fais.'],
    }),
  ],
};
