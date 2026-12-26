// Zone 1 — Cour du Forgeron : println!, variables et mut, types, contrôle du flux, match.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z1: Zone = {
  id: 1,
  name: 'Cour du Forgeron',
  short: 'bases',
  biome: 'cour',
  intro: 'La **Cour du Forgeron**. Ici, on pèse chaque pièce avant de l’allumer. Une variable ne bouge pas, sauf si tu l’as demandé. Un type ne se devine pas, il se vérifie. Pose ta pièce sur l’enclume, je regarde.',
  levels: [
    niveau('1-1', 'Première étincelle', ['r_macro', 'r_type', 'r_macro'], [
      { text: 'Un programme Rust commence dans `fn main()`. On affiche avec `println!`. Le `!` dit que c’est une **macro** : elle écrit du code pour toi à la compilation. Chaque `{}` reçoit une valeur.', code: c`
        fn main() {
            println!("Forge : {} degres", 1200);
            println!("{} + {} = {}", 2, 3, 2 + 3);
        }
      `, out: 'Forge : 1200 degres\n2 + 3 = 5' },
      { text: 'On peut mettre le **nom** d’une variable directement entre les accolades. `print!` fait la même chose sans retour à la ligne.', code: c`
        let metal = "fer";
        let poids = 12;
        print!("{metal} ");
        println!("{poids} kg");
      `, out: 'fer 12 kg' },
      { text: 'Après `:`, on règle l’affichage : `{:.2}` garde 2 décimales, `{:5}` réserve 5 caractères, `{:05}` complète avec des zéros, `{:x}` passe en hexadécimal, `{:?}` montre la version de débogage.', code: c`
        println!("[{:5}]", 42);
        println!("[{:05}]", 42);
        println!("{:.2}", 3.14159);
        println!("{:?}", "fer");
      `, out: '[   42]\n[00042]\n3.14\n"fer"' },
      { text: 'Le compilateur, `rustc`, est sévère. Il refuse beaucoup, mais il dit toujours **où** et souvent **comment réparer**. Lis son message en entier. Il est de ton côté.' },
    ], [
      out(c`
        let marteaux = 3;
        println!("{}{}", marteaux, marteaux * 2);
      `, ['36', '3 6', '33', '{}{}'], '`println!` remplace chaque `{}` dans l’ordre et n’ajoute **aucun** espace : `3` puis `6`, collés.'),
      trou('Complète pour afficher `3.14`.', c`
        println!("{___}", 3.14159);
      `, [':.2', ':2', ':.3', ':02'], '3.14', '`{:.2}` garde **2 décimales**. `{:2}` et `{:02}` règlent la largeur, pas la précision, et `{:.3}` donnerait 3.142.'),
      bug('refuse', 'Ce programme ne compile pas. Quelle ligne est fautive ?', c`
        fn main() {
            let metal = "cuivre";
            println("{}", metal);
        }
      `, 3, '    println!("{}", metal);', 'cuivre', 'Il manque le `!`. `println!` est une **macro**, pas une fonction. rustc le dit : « cannot find function `println` », et propose d’ajouter `!`.'),
      out(c`
        println!("[{:4}]", 7);
      `, ['[   7]', '[7   ]', '[0007]', '[47]'], '`{:4}` réserve 4 caractères. Un **nombre** s’aligne à droite. Un texte, lui, s’alignerait à gauche.'),
      tape(c`
        let x = 5;
        println!("{{{x}}}");
      `, '{5}', 'Pour afficher une vraie accolade, on la **double** : `{{` donne `{` et `}}` donne `}`. Au milieu, `{x}` donne 5.'),
      qcm('Pourquoi y a-t-il un `!` dans `println!` ?', ['C’est une macro, développée à la compilation', 'Pour afficher plus fort', 'C’est une négation', 'La fonction peut échouer'], 'Le `!` marque l’appel d’une **macro**. C’est ce qui permet un nombre variable d’arguments et la vérification du format dès la compilation.', { program: 'println!("ok");', expect: 'ok' }),
      out(c`
        let nom = "Pince";
        println!("{:?} {}", nom, nom);
      `, ['"Pince" Pince', 'Pince Pince', '"Pince" "Pince"', 'Pince "Pince"'], '`{:?}` est l’affichage de **débogage** : une chaîne garde ses guillemets. `{}` est l’affichage normal.'),
    ]),
    niveau('1-2', 'Variables trempées', ['r_immut', 'r_type', 'r_immut'], [
      { text: 'Une variable créée avec `let` est **immuable** : une fois trempée, elle ne change plus. Pour pouvoir la modifier, il faut le dire avec `let mut`.', code: c`
        let mut chaleur = 20;
        chaleur += 5;
        println!("{chaleur}");
      `, out: '25' },
      { text: 'Rust devine souvent le type, mais tu peux l’écrire : `let n: u8 = 5;`. Entiers signés : `i8` à `i128`. Non signés : `u8` à `u128`. Taille d’adresse : `usize`. À virgule : `f32`, `f64`. Par défaut : `i32` et `f64`.', code: c`
        let a: u8 = 255;
        let b = 7 / 2;
        let c = 7.0 / 2.0;
        println!("{a} {b} {c}");
      `, out: '255 3 3.5' },
      { text: 'On peut **redéclarer** un nom avec un nouveau `let`. C’est le **masquage** (*shadowing*). Ce n’est pas une modification : c’est une nouvelle variable, qui peut changer de type.', code: c`
        let lame = "42";
        let lame = lame.len();
        println!("{lame}");
      `, out: '2' },
      { text: 'Rust ne convertit **jamais** un nombre en silence. On écrit la conversion avec `as`. Attention : `as` coupe ce qui dépasse, sans prévenir.', code: c`
        let n: i32 = 300;
        println!("{}", n as f64 / 8.0);
        println!("{}", n as u8);
      `, out: '37.5\n44' },
    ], [
      bug('refuse', 'Le compilateur refuse. Quelle ligne faut-il corriger ?', c`
        fn main() {
            let coups = 0;
            coups += 1;
            println!("{coups}");
        }
      `, 2, '    let mut coups = 0;', '1', '« cannot assign twice to immutable variable ». L’erreur est signalée à la ligne 3, mais c’est la **déclaration** qu’il faut réparer : `let mut coups`.'),
      out(c`
        let x = 5;
        let x = x * 2;
        {
            let x = 100;
            print!("{x} ");
        }
        println!("{x}");
      `, ['100 10', '100 100', '10 10', '100 5'], 'Le `x` du bloc **masque** celui de dehors, puis disparaît à l’accolade. Dehors, `x` vaut toujours 5 × 2 = 10.'),
      out(c`
        let a = 7;
        let b = 2;
        println!("{} {}", a / b, a % b);
      `, ['3 1', '3.5 1', '3.5 0', '4 1'], 'Entre deux entiers, `/` est la **division entière** : 3. Le reste `%` vaut 1.'),
      trou('Complète pour diviser un `i32` par un `f64` (affiche 2.5).', c`
        let n: i32 = 5;
        println!("{}", n ___ / 2.0);
      `, ['as f64', 'as i32', 'as u8', 'to f64'], '2.5', 'Rust ne mélange pas les types. Il faut convertir **explicitement** avec `as f64`. Pas de conversion cachée dans cette forge.'),
      tape(c`
        let n: i32 = 260;
        println!("{}", n as u8);
      `, '4', '`as u8` garde les 8 bits de poids faible : 260 − 256 = **4**. Pour une conversion qui vérifie, on utilise `u8::try_from(n)`.'),
      qcm('Quel est le type de `x` dans `let x = 3.0;` ?', ['`f64`', '`f32`', '`i32`', '`double`'], 'Un nombre à virgule est un **`f64`** par défaut. Un entier est un `i32` par défaut.', { program: 'let x = 3.0; println!("{}", std::mem::size_of_val(&x));', expect: '8' }),
      qcm('Dans un programme compilé en mode debug, que fait `x + 1` si `x` est un `u8` qui vaut 255 ?', ['Le programme panique', 'Il donne 0', 'Il donne 256', 'Comportement indéfini'], 'En debug, un dépassement d’entier **panique** : « attempt to add with overflow ». En release, il repasse à 0 par défaut. Ce n’est jamais un comportement indéfini. Pour choisir : `wrapping_add`, `checked_add`, `saturating_add`.', { sanitize: true, program: 'let x: u8 = std::env::args().count() as u8 + 254; println!("{}", x + 1);' }),
    ]),
    niveau('1-3', 'Le feu et la boucle', ['r_boucle', 'r_semi', 'r_boucle'], [
      { text: '`if` n’a pas besoin de parenthèses, mais la condition doit être un vrai `bool`. Et `if` est une **expression** : il renvoie une valeur.', code: c`
        let t = 900;
        let etat = if t > 800 { "rouge" } else { "noir" };
        println!("{etat}");
      `, out: 'rouge' },
      { text: '`for` parcourt un **intervalle**. `0..3` s’arrête avant 3. `0..=3` va jusqu’à 3 inclus.', code: c`
        for i in 0..3 { print!("{i} "); }
        for i in 0..=3 { print!("{i} "); }
        println!();
      `, out: '0 1 2 0 1 2 3' },
      { text: '`while` tourne tant que c’est vrai. `loop` tourne sans fin, jusqu’à `break`. Et `break` peut **rapporter une valeur**.', code: c`
        let mut n = 1;
        let r = loop {
            n *= 2;
            if n > 50 { break n; }
        };
        println!("{r}");
      `, out: '64' },
      { text: 'Une fonction indique ses types. Sa dernière ligne, **sans point-virgule**, est la valeur renvoyée. Avec un `;`, elle ne renvoie plus rien.', code: c`
        fn double(x: i32) -> i32 {
            x * 2
        }

        fn main() {
            println!("{}", double(21));
        }
      `, out: '42' },
    ], [
      out(c`
        let mut s = 0;
        for i in 1..5 {
            s += i;
        }
        println!("{s}");
      `, ['10', '15', '6', '14'], '`1..5` donne 1, 2, 3, 4 : la borne de droite est **exclue**. Somme : 10.'),
      bug('refuse', 'La fonction ne renvoie rien ! Quelle ligne corriger ?', c`
        fn carre(x: i32) -> i32 {
            x * x;
        }

        fn main() {
            println!("{}", carre(6));
        }
      `, 2, '    x * x', '36', 'Le `;` transforme l’expression en **instruction** : la fonction renvoie `()` au lieu d’un `i32`. rustc propose : « remove this semicolon to return this value ».'),
      trou('Complète pour afficher `0123`.', c`
        for i in 0___3 {
            print!("{i}");
        }
      `, ['..=', '..', '...', '=>'], '0123', '`..=` **inclut** la borne de droite. `0..3` s’arrêterait à 2.'),
      out(c`
        let mut n = 0;
        let r = loop {
            n += 3;
            if n > 10 {
                break n * 10;
            }
        };
        println!("{r}");
      `, ['120', '90', '100', '12'], '`n` vaut 3, 6, 9, puis 12. `break n * 10` fait de 120 la **valeur** de la boucle.'),
      tape(c`
        let x = 7;
        let s = if x % 2 == 0 { "pair" } else { "impair" };
        println!("{s}");
      `, 'impair', '`if` est une **expression** : les deux branches donnent le même type, et le résultat va dans `s`. 7 est impair.'),
      out(c`
        'forge: for i in 0..3 {
            for j in 0..3 {
                if j == 1 { continue 'forge; }
                print!("{i}{j} ");
            }
        }
      `, ['00 10 20', '00 01 02', '00', '00 02 10 12 20 22'], 'L’**étiquette** `\'forge` désigne la boucle extérieure. Dès que `j` vaut 1, on passe au `i` suivant : seuls les `j = 0` s’affichent.'),
      bug('refuse', 'Le compilateur refuse cette condition. Quelle ligne ?', c`
        fn main() {
            let charbon = 5;
            if charbon {
                println!("allume");
            }
        }
      `, 3, '    if charbon > 0 {', 'allume', 'En Rust, un entier n’est **pas** un booléen : « expected `bool`, found integer ». Il faut écrire la comparaison.'),
    ]),
    niveau('1-4', 'Le tri du métal : match', ['r_match', 'r_semi', 'r_match'], [
      { text: '`match` compare une valeur à des **motifs**. Il doit couvrir **tous** les cas. `_` attrape tout ce qui reste.', code: c`
        let n = 2;
        let mot = match n {
            1 => "un",
            2 | 3 => "peu",
            _ => "beaucoup",
        };
        println!("{mot}");
      `, out: 'peu' },
      { text: 'Un motif peut être un **intervalle**, et il peut porter une condition en plus, la **garde** `if`. Les bras sont essayés de haut en bas.', code: c`
        let t = 850;
        match t {
            0..=499 => println!("froid"),
            x if x > 1500 => println!("fondu"),
            _ => println!("chaud"),
        }
      `, out: 'chaud' },
      { text: 'Un **tuple** groupe des valeurs de types différents. On le démonte avec un motif, ou on lit `.0`, `.1`…', code: c`
        let piece = ("clou", 12);
        let (nom, poids) = piece;
        println!("{nom} {poids} {}", piece.1);
      `, out: 'clou 12 12' },
      { text: 'Un **tableau** `[i32; 3]` a une taille fixe. Lire hors du tableau ne lit jamais n’importe quoi : le programme **panique** et s’arrête.', code: c`
        let t = [10, 20, 30];
        println!("{} {}", t[1], t.len());
      `, out: '20 3' },
    ], [
      out(c`
        let n = 5;
        match n {
            1..=5 => println!("A"),
            5 => println!("B"),
            _ => println!("C"),
        }
      `, ['A', 'B', 'C', 'AB'], 'Les bras sont lus de haut en bas, et le **premier** qui convient gagne. `1..=5` contient 5.'),
      bug('refuse', 'Le `match` est refusé. Quelle ligne corriger ?', c`
        fn main() {
            let b = true;
            let n = match b {
                true => 1,
                true => 0,
            };
            println!("{n}");
        }
      `, 5, '        false => 0,', '1', '« non-exhaustive patterns: `false` not covered ». Un `match` doit traiter **tous** les cas possibles. Ici, `false` manque.'),
      trou('Complète pour attraper tous les autres cas (affiche `autre`).', c`
        let n = 42;
        match n {
            0 => println!("zero"),
            ___ => println!("autre"),
        }
      `, ['_', '*', 'else', '?'], 'autre', '`_` est le motif qui accepte **tout** sans garder la valeur. Un simple nom, comme `n`, attraperait tout aussi, mais en gardant la valeur.'),
      out(c`
        let p = (3, -3);
        let s = match p {
            (x, y) if x + y == 0 => "oppose",
            (3, _) => "trois",
            _ => "rien",
        };
        println!("{s}");
      `, ['oppose', 'trois', 'rien', '3'], 'Le premier bras prend n’importe quel couple, mais sa **garde** exige `x + y == 0`. 3 + (−3) = 0 : c’est lui.'),
      tape(c`
        let t = (1, 2.5, 'z');
        println!("{} {}", t.2, t.0);
      `, 'z 1', 'On lit un tuple par **position**, à partir de 0 : `t.2` est `z`, `t.0` est 1.'),
      qcm('Que se passe-t-il si on lit `t[i]` avec `i` trop grand, connu seulement à l’exécution ?', ['Le programme panique', 'On lit la mémoire d’à côté', 'On obtient 0', 'Le compilateur ajoute une case'], 'Rust **vérifie** chaque indice : « index out of bounds ». Le programme s’arrête proprement, il ne lit jamais la mémoire du voisin.', { sanitize: true, program: 'let t = [1, 2, 3]; let i = std::env::args().count() + 5; println!("{}", t[i]);' }),
      out(c`
        let [a, .., z] = [4, 5, 6, 7];
        println!("{}", a * z);
      `, ['28', '20', '42', '24'], 'Le motif `[a, .., z]` prend la **première** et la **dernière** case, et saute le milieu : 4 × 7 = 28.'),
    ]),
    niveau('1-B', 'L’Enclume Immuable', ['r_enclume'], [
      { text: 'L’Enclume ne bouge pas. Elle a été déclarée sans `mut`, et elle en est fière. Frappe-la juste : une expression, un type, un motif complet.' },
      { text: 'Rappels : `let` fige, `let mut` libère, un nouveau `let` masque. Pas de `;` sur la valeur renvoyée. `match` couvre tout.', code: c`
        let mut total = 0;
        for i in (1..=3).rev() {
            total = total * 10 + i;
        }
        println!("{total}");
      `, out: '321' },
    ], [
      out(c`
        let x = 1;
        let x = { let x = x + 1; x * 3 };
        println!("{x}");
      `, ['6', '3', '1', '4'], 'Un **bloc** est une expression : sa dernière ligne sans `;` est sa valeur. Dedans, `x` vaut 2, et 2 × 3 = 6.'),
      out(c`
        let mut a = 1;
        let mut b = 2;
        (a, b) = (b, a + b);
        println!("{a} {b}");
      `, ['2 3', '2 4', '2 1', '1 3'], 'Le tuple de droite est calculé **en entier** avant d’affecter : `(2, 3)`.'),
      bug('refuse', 'Quelle ligne le compilateur refuse-t-il ?', c`
        fn main() {
            let prix: u32 = 10;
            let remise: i32 = 3;
            let total = prix - remise;
            println!("{total}");
        }
      `, 4, '    let total = prix as i32 - remise;', '7', '« mismatched types: expected `u32`, found `i32` ». Deux types d’entiers différents ne se mélangent pas. On convertit avec `as`.'),
      trou('Complète pour compter à l’envers (affiche `321`).', c`
        for i in (1..4)___ {
            print!("{i}");
        }
      `, ['.rev()', '.sort()', '.back()', '--'], '321', '`.rev()` parcourt l’intervalle **à l’envers**. `3..1` ne donnerait rien du tout : l’intervalle serait vide.'),
      tape(c`
        fn f(n: u32) -> u32 {
            if n == 0 { 1 } else { n * f(n - 1) }
        }

        fn main() {
            println!("{}", f(4));
        }
      `, '24', '`f` est la factorielle : 4 × 3 × 2 × 1 × 1 = 24. Chaque branche du `if` donne la valeur renvoyée.'),
      out(c`
        let t = [3, 8, 5];
        let mut m = t[0];
        for v in t {
            if v > m { m = v; }
        }
        println!("{m}");
      `, ['8', '3', '5', '16'], 'On garde le plus grand vu jusque-là. `for v in t` donne les **valeurs** du tableau, pas les indices.'),
      ordre('Remets le programme dans l’ordre pour afficher `10`.', lines`
        fn main() {
            let mut s = 0;
            for i in 1..=4 {
                s += i;
            }
            println!("{s}");
        }
      `, '10', 'On déclare `s` en `mut` avant la boucle, on ajoute 1 à 4 dedans, et on affiche **après**.'),
      out(c`
        let n: u8 = 250;
        println!("{:?} {}", n.checked_add(10), n.wrapping_add(10));
      `, ['None 4', 'Some(260) 260', 'None 255', 'Some(4) 4'], '`checked_add` renvoie `None` quand ça déborde. `wrapping_add` fait le tour : 260 − 256 = 4. Tu **choisis** ce qui se passe.'),
    ], {
      taunt: ['Pousse. Vas-y. Pousse encore.', 'Je suis l’**Enclume Immuable**. On m’a déclarée une fois, sans `mut`. Depuis, personne ne m’a changée, et toi non plus.'],
      defeat: ['Une fissure… Tu as écrit… `let mut` ?', 'Tu l’as demandé… au moins. Les autres… oubliaient de demander.'],
    }),
  ],
};
