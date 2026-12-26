// Zone 5 — Quai des Rebuts : panic!, Result, ?, erreurs personnalisées, conversions, tests.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z5: Zone = {
  id: 5,
  name: 'Quai des Rebuts',
  short: 'erreurs',
  biome: 'quai',
  intro: 'Le **Quai des Rebuts**. Une pièce ratée ne se cache pas : on l’étiquette, `Err`, et on dit pourquoi. Celui qui jette la pièce sans lire l’étiquette, c’est lui qui fait exploser le haut-fourneau.',
  levels: [
    niveau('5-1', 'L’étiquette : Result', ['r_err', 'r_unwrap', 'r_err'], [
      { text: 'Une opération qui peut rater rend un `Result<T, E>` : `Ok(valeur)` ou `Err(raison)`. Il n’y a pas d’exception en Rust.', code: c`
        let a: Result<i32, _> = "42".parse::<i32>();
        let b = "feu".parse::<i32>();
        println!("{:?} {}", a, b.is_err());
      `, out: 'Ok(42) true' },
      { text: 'On traite les deux cas avec `match`. On peut écrire ses propres fonctions qui échouent proprement.', code: c`
        fn diviser(a: i32, b: i32) -> Result<i32, String> {
            if b == 0 { return Err(String::from("division par zero")); }
            Ok(a / b)
        }

        fn main() {
            for b in [2, 0] {
                match diviser(10, b) {
                    Ok(r) => println!("ok {r}"),
                    Err(e) => println!("rate : {e}"),
                }
            }
        }
      `, out: 'ok 5\nrate : division par zero' },
      { text: '`unwrap_or`, `map`, `and_then` marchent comme sur `Option`. `ok()` transforme un `Result` en `Option`.', code: c`
        println!("{}", "x".parse::<i32>().unwrap_or(-1));
        println!("{:?}", "7".parse::<i32>().map(|n| n * 2).ok());
      `, out: '-1\nSome(14)' },
    ], [
      out(c`
        fn age(s: &str) -> i32 {
            match s.parse::<i32>() {
                Ok(n) => n,
                Err(_) => -1,
            }
        }

        fn main() {
            println!("{} {}", age("12"), age("douze"));
        }
      `, ['12 -1', '12 0', '12 12', 'Le programme panique'], '`parse` rend un `Result`. `"douze"` n’est pas un nombre : on passe dans le bras **`Err`**.'),
      trou('Complète le type de retour (affiche `Err("froid")`).', c`
        fn souder(t: i32) -> ___ {
            if t < 900 { Err("froid") } else { Ok(t) }
        }

        fn main() { println!("{:?}", souder(20)); }
      `, ['Result<i32, &\'static str>', 'Result<&\'static str, i32>', 'Option<i32>', 'i32'], 'Err("froid")', 'D’abord le type du **succès**, puis celui de l’**erreur** : `Result<T, E>`.'),
      bug('refuse', 'L’étiquette n’est pas ouverte. Quelle ligne corriger ?', c`
        fn main() {
            let s = "15";
            let n: i32 = s.parse();
            println!("{}", n + 1);
        }
      `, 3, '    let n: i32 = s.parse().unwrap_or(0);', '16', '« expected `i32`, found `Result` ». `parse` peut rater, donc il rend un `Result`. Il faut décider quoi faire de l’**échec**.'),
      out(c`
        let v: Result<Vec<i32>, _> =
            "1 2 x 4".split(' ').map(|s| s.parse::<i32>()).collect();
        println!("{}", v.is_ok());
      `, ['false', 'true', '3', 'Ne compile pas'], '`collect` peut fabriquer un `Result<Vec<_>, _>` : **une seule** erreur suffit pour que tout soit `Err`.'),
      tape(c`
        let r: Result<i32, String> = Ok(5);
        println!("{:?}", r.map(|x| x * x));
      `, 'Ok(25)', '`map` transforme le contenu de `Ok` et le laisse **emballé**. Un `Err` passerait sans changer.'),
      qcm('Que fait rustc si tu ignores un `Result` rendu par une fonction ?', ['Il affiche un avertissement', 'Rien', 'Il refuse toujours de compiler', 'Il ajoute un `unwrap`'], '`Result` est marqué `#[must_use]` : « unused `Result` that must be used ». Un échec ignoré est un **avertissement**, pas un silence.', { compileError: true, program: '#![deny(unused_must_use)] fn f() -> Result<(), ()> { Err(()) } fn main() { f(); }' }),
      out(c`
        let a = "8".parse::<i32>().ok();
        let b = "?".parse::<i32>().ok();
        println!("{:?} {:?}", a, b);
      `, ['Some(8) None', 'Ok(8) None', 'Some(8) Err', '8 None'], '`ok()` jette la **raison** de l’erreur et rend une simple `Option`.'),
    ]),
    niveau('5-2', 'Faire remonter : l’opérateur ?', ['r_question', 'r_err', 'r_question'], [
      { text: '`?` ouvre un `Ok` et continue. Sur un `Err`, il **sort** de la fonction et rend l’erreur à l’appelant.', code: c`
        fn somme(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
            let x: i32 = a.parse()?;
            let y: i32 = b.parse()?;
            Ok(x + y)
        }

        fn main() {
            println!("{:?} {}", somme("2", "3"), somme("2", "z").is_err());
        }
      `, out: 'Ok(5) true' },
      { text: '`?` marche aussi sur `Option`, dans une fonction qui rend une `Option`.', code: c`
        fn deuxieme(s: &str) -> Option<char> {
            let mot = s.split(' ').nth(1)?;
            mot.chars().next()
        }

        fn main() {
            println!("{:?} {:?}", deuxieme("fer or"), deuxieme("fer"));
        }
      `, out: "Some('o') None" },
      { text: '`main` peut rendre un `Result`. Et `Box<dyn Error>` accepte **toutes** les erreurs : `?` convertit au passage.', code: c`
        use std::error::Error;

        fn main() -> Result<(), Box<dyn Error>> {
            let n: i32 = "12".parse()?;
            let f: f64 = "0.5".parse()?;
            println!("{}", n as f64 * f);
            Ok(())
        }
      `, out: '6' },
    ], [
      out(c`
        fn f(s: &str) -> Result<i32, std::num::ParseIntError> {
            let n = s.parse::<i32>()?;
            print!("lu ");
            Ok(n + 1)
        }

        fn main() {
            println!("{}", f("a").is_ok());
        }
      `, ['false', 'lu false', 'lu true', 'true'], 'Sur une erreur, `?` sort **aussitôt** : `lu` ne s’affiche jamais.'),
      bug('refuse', '`?` n’a nulle part où renvoyer l’erreur. Quelle ligne corriger ?', c`
        fn lire(s: &str) -> i32 {
            let n: i32 = s.parse()?;
            n * 2
        }

        fn main() {
            println!("{}", lire("21"));
        }
      `, 2, '    let n: i32 = s.parse().unwrap_or(0);', '42', '« the `?` operator can only be used in a function that returns `Result` or `Option` ». Ici on traite l’erreur sur place. L’autre solution : changer le type de retour.'),
      trou('Complète pour faire remonter l’erreur (affiche `Ok(9)`).', c`
        fn carre(s: &str) -> Result<i32, std::num::ParseIntError> {
            let n: i32 = s.parse()___;
            Ok(n * n)
        }

        fn main() { println!("{:?}", carre("3")); }
      `, ['?', '!', '.ok()', '.err()'], 'Ok(9)', '`?` ouvre le `Ok` ou **rend** le `Err`. Un seul caractère, mais visible : on sait où la fonction peut sortir.'),
      out(c`
        fn f(v: &[i32]) -> Option<i32> {
            let a = v.first()?;
            let b = v.get(1)?;
            Some(a - b)
        }

        fn main() {
            println!("{:?} {:?}", f(&[9, 4]), f(&[9]));
        }
      `, ['Some(5) None', 'Some(5) Some(9)', 'None None', 'Some(5) Some(0)'], 'Avec une seule case, `get(1)` donne `None`, et `?` le rend **immédiatement**.'),
      tape(c`
        fn f(n: i32) -> Result<i32, String> {
            if n > 2 { Err(format!("trop:{n}")) } else { Ok(n) }
        }

        fn main() {
            if let Err(e) = f(3) { println!("{e}"); }
        }
      `, 'trop:3', '`format!` fabrique une `String` sans l’afficher. On la range dans `Err`, puis on la lit.'),
      qcm('Dans une fonction qui rend `Result<T, Box<dyn Error>>`, que fait `?` sur une erreur d’un autre type ?', ['Il la convertit avec `From`', 'Il refuse de compiler', 'Il la jette', 'Il panique'], '`?` appelle **`From::from`** sur l’erreur. C’est ce qui permet de mélanger plusieurs sortes d’erreurs dans une même fonction.', { program: 'use std::error::Error; fn f() -> Result<i32, Box<dyn Error>> { let a: i32 = "3".parse()?; let b: f64 = "x".parse()?; Ok(a + b as i32) } fn main() { println!("{}", f().is_err()); }', expect: 'true' }),
      ordre('Remets la fonction dans l’ordre (affiche `Ok(6)`).', lines`
        fn double(s: &str) -> Result<i32, std::num::ParseIntError> {
            let n: i32 = s.parse()?;
            Ok(n * 2)
        }
        fn main() {
            println!("{:?}", double("3"));
        }
      `, 'Ok(6)', 'On lit le nombre avec `?`, puis on **réemballe** le résultat dans `Ok`.'),
    ]),
    niveau('5-3', 'Couper le courant : panic!', ['r_unwrap', 'r_debord', 'r_unwrap'], [
      { text: '`panic!` arrête le programme : une situation qui ne devait **jamais** arriver. En partant, Rust détruit les valeurs, dans l’ordre.', code: c`
        fn racine(n: i32) -> i32 {
            assert!(n >= 0, "negatif : {n}");
            (n as f64).sqrt() as i32
        }

        fn main() {
            println!("{}", racine(49));
        }
      `, out: '7' },
      { text: '`Result` pour ce qui peut **arriver** : un fichier absent, une saisie fausse. `panic!` pour ce qui est un **bug** : un indice faux, une règle cassée.' },
      { text: '`expect("…")` est un `unwrap` avec une explication. Écris pourquoi ça ne peut pas rater : celui qui lira le message te remerciera.', code: c`
        let v = [3, 1, 2];
        let m = v.iter().max().expect("la liste n'est jamais vide");
        println!("{m}");
      `, out: '3' },
      { text: 'Les calculs qui débordent paniquent en debug. `checked_`, `saturating_` et `wrapping_` disent ce que tu veux.', code: c`
        println!("{:?}", 5u8.checked_sub(6));
        println!("{}", 5u8.saturating_sub(6));
        println!("{}", 5u8.wrapping_sub(6));
      `, out: 'None\n0\n255' },
    ], [
      bug('panique', 'Le calcul passe sous zéro et tout s’arrête. Quelle ligne ?', c`
        fn main() {
            let v: Vec<i32> = Vec::new();
            let dernier = v.len() - 1;
            println!("{dernier}");
        }
      `, 3, '    let dernier = v.len().saturating_sub(1);', '0', '`len()` est un `usize`, **sans signe** : 0 − 1 déborde, et ça panique en debug. `saturating_sub` s’arrête à 0.'),
      out(c`
        let a: u8 = 200;
        println!("{} {:?}", a.saturating_add(100), a.checked_add(100));
      `, ['255 None', '44 None', '300 Some(300)', '255 Some(44)'], '`saturating_add` se bloque au **maximum**, 255. `checked_add` dit `None` quand ça déborde.'),
      qcm('Ton programme lit un fichier choisi par la personne. Le fichier n’existe pas. Que faire ?', ['Rendre un `Err` et l’expliquer', '`panic!`', '`unwrap()`', 'Une boucle infinie'], 'Un fichier absent n’est pas un bug, c’est une situation **normale**. On rend une erreur, et l’appelant choisit : réessayer, prévenir, abandonner.', { program: 'fn main() { println!("{}", std::fs::read_to_string("/n/existe/pas").is_err()); }', expect: 'true' }),
      trou('Complète pour expliquer l’échec possible (affiche `8`).', c`
        let n: i32 = "8".parse().___;
        println!("{n}");
      `, ['expect("nombre ecrit en dur")', 'panic("nombre")', 'assert("nombre")', 'message("nombre")'], '8', '`expect` ouvre le `Ok`, ou panique avec **ton** message.'),
      out(c`
        struct P;
        impl Drop for P {
            fn drop(&mut self) { print!("range "); }
        }

        fn main() {
            let r = std::panic::catch_unwind(|| {
                let _p = P;
                if true { panic!("boum"); }
            });
            println!("{}", r.is_err());
        }
      `, ['range true', 'true', 'range false', 'boum true'], 'Pendant une panique, Rust **détruit** quand même les valeurs : `range`. Le message `boum` part sur la sortie d’erreur, pas ici. `catch_unwind` est réservé aux cas rares.'),
      tape(c`
        let t = [1, 2, 3];
        let i = 3;
        println!("{}", t.get(i).is_none());
      `, 'true', 'Les indices vont de 0 à 2. `get(3)` rend `None` au lieu de **paniquer**.'),
      bug('panique', 'Une division fait tout sauter. Quelle ligne protéger ?', c`
        fn moyenne(v: &[i32]) -> i32 {
            let s: i32 = v.iter().sum();
            s / v.len() as i32
        }

        fn main() {
            println!("{}", moyenne(&[]));
        }
      `, 3, '    s.checked_div(v.len() as i32).unwrap_or(0)', '0', '« attempt to divide by zero ». En C, c’est un comportement indéfini. Ici, un arrêt net. `checked_div` rend `None` quand le diviseur est nul.'),
    ]),
    niveau('5-4', 'Ses propres étiquettes', ['r_from', 'r_question', 'r_from'], [
      { text: 'Un `enum` fait une excellente erreur : chaque cas dit **ce qui** a raté. `Display` écrit le message pour les humains.', code: c`
        use std::fmt;

        enum Rate { Froid(i32), Vide }

        impl fmt::Display for Rate {
            fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
                match self {
                    Rate::Froid(t) => write!(f, "trop froid : {t}"),
                    Rate::Vide => write!(f, "moule vide"),
                }
            }
        }

        fn main() {
            println!("{} / {}", Rate::Froid(20), Rate::Vide);
        }
      `, out: 'trop froid : 20 / moule vide' },
      { text: '`impl From<A> for B` apprend à convertir. On gagne `.into()` gratuitement, et `?` s’en sert pour les erreurs.', code: c`
        struct Kg(f64);

        impl From<i32> for Kg {
            fn from(g: i32) -> Self { Kg(g as f64 / 1000.0) }
        }

        fn main() {
            let k: Kg = 2500.into();
            println!("{}", k.0);
        }
      `, out: '2.5' },
      { text: '`TryFrom` est pour les conversions qui peuvent rater. `map_err` change seulement l’erreur.', code: c`
        let a = u8::try_from(300);
        let b = "x".parse::<i32>().map_err(|_| "pas un nombre");
        println!("{} {:?}", a.is_err(), b);
      `, out: 'true Err("pas un nombre")' },
    ], [
      out(c`
        #[derive(Debug)]
        enum E { Petit, Grand(i32) }

        fn f(n: i32) -> Result<i32, E> {
            match n {
                ..=0 => Err(E::Petit),
                100.. => Err(E::Grand(n)),
                _ => Ok(n),
            }
        }

        fn main() { println!("{:?} {:?}", f(0), f(150)); }
      `, ['Err(Petit) Err(Grand(150))', 'Ok(0) Err(Grand(150))', 'Err(Petit) Ok(150)', 'Petit Grand'], '`..=0` attrape 0 et moins, `100..` attrape 100 et plus. `Debug` montre le cas **et** sa donnée.'),
      trou('Complète pour que `.into()` marche (affiche `7`).', c`
        struct Clou(i32);

        impl ___ for Clou {
            fn from(n: i32) -> Self { Clou(n) }
        }

        fn main() {
            let c: Clou = 7.into();
            println!("{}", c.0);
        }
      `, ['From<i32>', 'Into<i32>', 'From<Clou>', 'As<i32>'], '7', 'On écrit **`From`**, et Rust fournit `Into` tout seul dans l’autre sens.'),
      out(c`
        use std::num::ParseIntError;
        #[derive(Debug)]
        struct Mien;
        impl From<ParseIntError> for Mien {
            fn from(_: ParseIntError) -> Self { Mien }
        }

        fn f(s: &str) -> Result<i32, Mien> { Ok(s.parse::<i32>()?) }

        fn main() { println!("{:?} {:?}", f("4"), f("q")); }
      `, ['Ok(4) Err(Mien)', 'Ok(4) Err(ParseIntError)', '4 Mien', 'Ne compile pas'], '`?` appelle **`From`** pour transformer l’erreur de `parse` en `Mien`.'),
      bug('refuse', '`{}` ne sait pas afficher ce moule. Quelle ligne corriger ?', c`
        #[derive(Debug)]
        struct Clou { l: i32 }

        fn main() {
            let c = Clou { l: 3 };
            println!("{}", c);
        }
      `, 6, '    println!("{:?}", c);', 'Clou { l: 3 }', '« `Clou` doesn’t implement `Display` ». `derive(Debug)` ne donne que `{:?}`. Pour `{}`, il faut écrire **`Display`** soi-même.'),
      tape(c`
        let r = i8::try_from(200).unwrap_or(i8::MAX);
        println!("{r}");
      `, '127', '200 ne tient pas dans un `i8`, dont le maximum est **127**. `try_from` rate, on prend la valeur de secours.'),
      out(c`
        fn f(s: &str) -> Result<i32, String> {
            s.parse::<i32>().map_err(|e| format!("[{s}] {e}"))
        }

        fn main() {
            println!("{}", f("").unwrap_err());
        }
      `, ['[] cannot parse integer from empty string', '[] invalid digit found in string', 'Err("[]")', '[] None'], '`map_err` ajoute du **contexte** au message d’origine. Une erreur qui dit sur quoi elle a buté fait gagner des heures.'),
      qcm('Que fait `cargo test` avec une fonction marquée `#[test]` qui panique ?', ['Le test est compté comme raté, les autres continuent', 'Il efface la fonction', 'Tout s’arrête au premier échec', 'Le test est réussi'], 'Un test **réussit** s’il ne panique pas. `assert_eq!(a, b)` panique si `a` et `b` diffèrent, et montre les deux valeurs.', { sanitize: true, program: 'fn main() { let a = 2 + 2; assert_eq!(a, 5); }' }),
    ]),
    niveau('5-B', 'Le Haut-Fourneau Panique', ['r_fourneau'], [
      { text: 'On a mis des `unwrap()` partout pour aller plus vite. Il les a tous avalés. Il siffle, il tremble, et il attend le prochain `None`.' },
      { text: 'Pour chaque échec : est-ce que ça **peut** arriver ? Alors `Result`. Est-ce un bug ? Alors `panic!`, avec un message.', code: c`
        fn lire(s: &str) -> Result<u32, String> {
            let n: u32 = s.trim().parse().map_err(|_| format!("{s:?} ?"))?;
            if n > 1600 { return Err(format!("{n} : trop chaud")); }
            Ok(n)
        }

        fn main() {
            println!("{:?} {:?}", lire(" 900 "), lire("2000"));
        }
      `, out: 'Ok(900) Err("2000 : trop chaud")' },
    ], [
      bug('panique', 'La pression monte. Quelle ligne fait sauter le fourneau ?', c`
        fn main() {
            let mesures = ["12", "7", "?"];
            let mut s = 0;
            for m in mesures {
                s += m.parse::<i32>().unwrap();
            }
            println!("{s}");
        }
      `, 5, '        s += m.parse::<i32>().unwrap_or(0);', '19', '`"?"` n’est pas un nombre, et `unwrap` **panique**. Une donnée venue de l’extérieur peut toujours être fausse.'),
      out(c`
        let s: i32 = ["1", "b", "3"]
            .iter()
            .filter_map(|x| x.parse::<i32>().ok())
            .sum();
        println!("{s}");
      `, ['4', '1', '0', 'Le programme panique'], '`filter_map` garde les `Some` et **jette** les `None` : 1 + 3.'),
      out(c`
        fn f(n: i32) -> Result<i32, i32> {
            if n < 3 { Ok(n + 1) } else { Err(n) }
        }

        fn main() {
            let r = f(1).and_then(f).and_then(f);
            println!("{:?}", r);
        }
      `, ['Err(3)', 'Ok(4)', 'Ok(3)', 'Err(4)'], '1 → `Ok(2)` → `Ok(3)` → 3 n’est pas < 3 : **`Err(3)`**.'),
      trou('Complète pour une valeur de secours calculée (affiche `4`).', c`
        let r: Result<usize, String> = Err(String::from("vide"));
        println!("{}", r.___);
      `, ['unwrap_or_else(|e| e.len())', 'unwrap_or(|e| e.len())', 'unwrap()', 'map(|e| e)'], '4', '`unwrap_or_else` reçoit une **fonction**, qui voit l’erreur. `"vide"` a 4 octets.'),
      bug('refuse', '`main` veut utiliser `?`. Quelle ligne corriger ?', c`
        fn main() {
            let n: i32 = "5".parse()?;
            println!("{n}");
            std::process::exit(0);
        }
      `, 1, 'fn main() -> Result<(), std::num::ParseIntError> {', '5', '`?` doit pouvoir **rendre** l’erreur. `main` a le droit de renvoyer un `Result` : sur un `Err`, le programme affiche l’erreur et sort avec le code 1.'),
      tape(c`
        fn f(a: i32, b: i32) -> Option<i32> {
            a.checked_div(b)?.checked_mul(10)
        }

        fn main() {
            println!("{:?}{:?}", f(9, 3), f(1, 0));
        }
      `, 'Some(30)None', '9 / 3 = 3, puis × 10. Pour 1 / 0, `checked_div` rend `None` et `?` **sort**.'),
      out(c`
        let v: Vec<Result<i32, &str>> = vec![Ok(1), Err("a"), Ok(2)];
        let (ok, ko): (Vec<_>, Vec<_>) = v.into_iter().partition(|r| r.is_ok());
        println!("{} {}", ok.len(), ko.len());
      `, ['2 1', '1 2', '3 0', '2 2'], '`partition` sépare en **deux** collections : ceux qui répondent vrai, et les autres.'),
      out(c`
        fn etape(n: i32) -> Result<(), String> {
            print!("{n} ");
            if n == 2 { Err("stop".into()) } else { Ok(()) }
        }

        fn tout() -> Result<(), String> {
            for i in 1..5 { etape(i)?; }
            Ok(())
        }

        fn main() { println!("{:?}", tout()); }
      `, ['1 2 Err("stop")', '1 2 3 4 Ok(())', '1 Err("stop")', '1 2 3 4 Err("stop")'], 'À l’étape 2, `?` sort de `tout`, donc **aussi** de la boucle.'),
    ], {
      taunt: ['Pssssh. Quelqu’un a encore écrit `unwrap`. Je le sens. Ça monte.', 'Je suis le **Haut-Fourneau Panique**. Donne-moi un `None`. Un seul. Un tout petit. Et on n’aura plus à s’inquiéter de rien.'],
      defeat: ['La vanne… Tu as mis… une vanne. `unwrap_or`…', 'Pssh… Je redescends… On peut rater… sans tout casser. Tiens.'],
    }),
  ],
};
