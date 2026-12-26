// Zone 3 — Atelier des Prêts : &, &mut, règles d'emprunt, slices, chaînes.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z3: Zone = {
  id: 3,
  name: 'Atelier des Prêts',
  short: 'emprunts',
  biome: 'prets',
  intro: 'L’**Atelier des Prêts**. Au mur, un registre. Autant de lecteurs que tu veux, **ou** un seul qui modifie. Jamais les deux. Quelqu’un tient ce registre au fond de l’atelier. Il n’a jamais fait d’exception.',
  levels: [
    niveau('3-1', 'Prêter sans donner', ['r_alias', 'r_prete', 'r_alias'], [
      { text: '`&x` crée une **référence** : on prête la valeur, on ne la donne pas. Le propriétaire la garde.', code: c`
        fn longueur(s: &String) -> usize {
            s.len()
        }

        fn main() {
            let s = String::from("tenaille");
            println!("{} {}", longueur(&s), s);
        }
      `, out: '8 tenaille' },
      { text: '`*r` suit la référence jusqu’à la valeur. Souvent, Rust le fait tout seul : `r.len()` marche directement.', code: c`
        let x = 5;
        let r = &x;
        println!("{} {}", *r + 1, r);
      `, out: '6 5' },
      { text: 'On peut avoir **autant** de références `&` qu’on veut en même temps. Tout le monde lit, personne ne modifie.', code: c`
        let v = vec![1, 2, 3];
        let a = &v;
        let b = &v;
        println!("{} {}", a.len(), b[0]);
      `, out: '3 1' },
    ], [
      out(c`
        fn total(v: &Vec<i32>) -> i32 {
            v.iter().sum()
        }

        fn main() {
            let v = vec![4, 5, 6];
            println!("{} {}", total(&v), v.len());
        }
      `, ['15 3', '15 0', '3 15', 'Ne compile pas'], 'La fonction **emprunte** le vecteur. Au retour, `v` appartient toujours à `main` et a gardé ses 3 cases.'),
      bug('refuse', 'Quelle ligne corriger pour garder `nom` ?', c`
        fn saluer(s: &str) { print!("Salut {s} "); }

        fn main() {
            let nom = String::from("Pince");
            let copie = nom;
            saluer(&copie);
            println!("{nom}");
        }
      `, 5, '    let copie = &nom;', 'Salut Pince Pince', '`let copie = nom` **déplace** la chaîne. Avec `&nom`, on la prête : `nom` reste valable.'),
      out(c`
        let x = 10;
        let r = &x;
        let s = &r;
        println!("{}", **s + *r);
      `, ['20', '10', '100', 'Ne compile pas'], '`s` est une référence vers une référence. `**s` descend deux étages : 10. Plus `*r` : 20.'),
      trou('Complète pour prêter le texte (affiche `4 clou`).', c`
        fn taille(s: &str) -> usize { s.len() }

        fn main() {
            let t = String::from("clou");
            println!("{} {}", taille(___), t);
        }
      `, ['&t', 't', '*t', 'mut t'], '4 clou', '`&t` est une `&String`, que Rust convertit en `&str`. `t` tout seul serait un déplacement, et le mauvais type.'),
      qcm('Que se passe-t-il pour la valeur quand une référence `&x` sort de sa portée ?', ['Rien : la référence ne possède pas la valeur', 'Elle est détruite', 'Elle est copiée', 'Elle passe à `None`'], 'Une référence **n’est pas** propriétaire. Quand elle disparaît, la valeur prêtée reste chez son propriétaire.', { program: 'struct P; impl Drop for P { fn drop(&mut self) { print!("fin"); } } fn main() { let p = P; { let _r = &p; } print!("vivant "); }', expect: 'vivant fin' }),
      tape(c`
        let a = 3;
        let b = 3;
        println!("{}", &a == &b);
      `, 'true', '`==` entre références compare les **valeurs**, pas les adresses. Pour comparer les adresses : `std::ptr::eq`.'),
      out(c`
        let v = vec![1, 2, 3, 4];
        let mut n = 0;
        for x in &v {
            if *x % 2 == 0 { n += x; }
        }
        println!("{n} {}", v.len());
      `, ['6 4', '6 0', '4 4', '10 4'], '`for x in &v` donne des `&i32`. On ajoute les pairs : 2 + 4 = 6. Le vecteur est intact.'),
    ]),
    niveau('3-2', 'Prêter pour modifier : &mut', ['r_double', 'r_prete', 'r_double'], [
      { text: '`&mut x` prête le droit de **modifier**. Il faut que `x` soit déclarée `mut`, et on écrit à travers avec `*`.', code: c`
        fn chauffer(t: &mut i32) {
            *t += 100;
        }

        fn main() {
            let mut t = 20;
            chauffer(&mut t);
            println!("{t}");
        }
      `, out: '120' },
      { text: 'La règle : **un seul** `&mut` à la fois, et aucune autre référence en même temps. C’est ce qui empêche deux mains de tordre la même pièce.' },
      { text: 'Un emprunt s’arrête à sa **dernière utilisation**, pas à l’accolade. Après, on peut emprunter à nouveau.', code: c`
        let mut v = vec![1];
        let r = &v;
        println!("{}", r.len());
        v.push(2);
        println!("{}", v.len());
      `, out: '1\n2' },
    ], [
      out(c`
        fn ajoute(v: &mut Vec<i32>) {
            v.push(v.len() as i32);
        }

        fn main() {
            let mut v = vec![9];
            ajoute(&mut v);
            ajoute(&mut v);
            println!("{:?}", v);
        }
      `, ['[9, 1, 2]', '[9, 0, 1]', '[9]', '[9, 2, 3]'], 'La longueur vaut 1 au premier appel, 2 au second. La fonction modifie **le** vecteur de `main`.'),
      bug('refuse', 'Le registre refuse. Quelle ligne corriger ?', c`
        fn main() {
            let mut v = vec![1, 2, 3];
            let premier = &v[0];
            v.push(4);
            println!("{premier}");
        }
      `, 3, '    let premier = v[0];', '1', '« cannot borrow `v` as mutable because it is also borrowed as immutable ». `push` peut déplacer tout le vecteur : `premier` viserait une case vide. On **copie** la valeur.'),
      trou('Complète l’appel (affiche `6`).', c`
        fn doubler(n: &mut i32) { *n *= 2; }

        fn main() {
            let mut x = 3;
            doubler(___);
            println!("{x}");
        }
      `, ['&mut x', '&x', 'x', 'mut x'], '6', 'On écrit `&mut` **aussi à l’appel** : en lisant la ligne, on sait que `x` peut changer.'),
      bug('refuse', 'Deux mains sur la même pièce. Quelle ligne poser autrement ?', c`
        fn main() {
            let mut s = String::from("a");
            let r1 = &mut s;
            let r2 = &mut s;
            r1.push('b');
            println!("{s}");
        }
      `, 4, '', 'ab', '« cannot borrow `s` as mutable more than once at a time ». Un seul `&mut` actif : `r2` doit disparaître, ou attendre que `r1` ait fini.'),
      out(c`
        let mut x = 1;
        {
            let r = &mut x;
            *r += 1;
            *r *= 5;
        }
        println!("{x}");
      `, ['10', '6', '1', '2'], '`*r` modifie `x` à travers la référence : 1 + 1 = 2, puis 2 × 5 = 10.'),
      tape(c`
        let mut v = vec![1, 2, 3];
        for x in &mut v {
            *x *= 10;
        }
        println!("{:?}", v);
      `, '[10, 20, 30]', '`&mut v` donne une référence modifiable vers **chaque** case. `*x` écrit dedans.'),
      qcm('Pourquoi Rust interdit-il un `&mut` en même temps qu’un `&` ?', ['Le lecteur verrait la valeur changer sous ses yeux', 'Pour économiser la mémoire', 'Parce que `&mut` copie la valeur', 'C’est seulement un avertissement'], 'Celui qui lit compte sur une valeur **stable**. Une modification pourrait même déplacer les données ailleurs. La règle supprime d’un coup les itérateurs invalides et les courses de données.', { compileError: true, program: 'fn main() { let mut x = 1; let a = &x; let b = &mut x; *b += 1; println!("{a}"); }' }),
    ]),
    niveau('3-3', 'Couper une tranche : les slices', ['r_tranche', 'r_utf8', 'r_tranche'], [
      { text: 'Une **slice** `&[T]` est une vue sur une partie d’un tableau ou d’un `Vec`. Rien n’est copié : c’est une adresse et une longueur.', code: c`
        let v = vec![10, 20, 30, 40];
        let milieu = &v[1..3];
        println!("{:?} {}", milieu, milieu.len());
      `, out: '[20, 30] 2' },
      { text: '`&v[..2]` : depuis le début. `&v[2..]` : jusqu’à la fin. `&v[..]` : tout. Une borne trop grande **panique**.', code: c`
        let t = [1, 2, 3, 4, 5];
        println!("{:?} {:?}", &t[..2], &t[3..]);
      `, out: '[1, 2] [4, 5]' },
      { text: 'Une fonction qui prend `&[T]` accepte un tableau, un `Vec`, ou un morceau. C’est le bon choix par défaut.', code: c`
        fn somme(t: &[i32]) -> i32 {
            t.iter().sum()
        }

        fn main() {
            let v = vec![1, 2, 3];
            println!("{} {}", somme(&v), somme(&[5, 5]));
        }
      `, out: '6 10' },
      { text: '`&str` est une slice de texte. Attention : ses bornes sont en **octets**, et couper au milieu d’une lettre panique.', code: c`
        let s = "forgeron";
        println!("{} {}", &s[..5], &s[5..]);
      `, out: 'forge ron' },
    ], [
      out(c`
        let t = [1, 2, 3, 4, 5, 6];
        let a = &t[2..5];
        println!("{} {}", a[0], a.len());
      `, ['3 3', '2 3', '3 4', '1 3'], '`2..5` prend les indices 2, 3, 4. Dans la slice, on **recompte à partir de 0** : `a[0]` est `t[2]`, donc 3.'),
      out(c`
        let s = String::from("marteau");
        println!("{} {}", &s[0..3], &s[3..]);
      `, ['mar teau', 'mart eau', 'mar eau', 'ma rteau'], '`0..3` prend 3 octets : `mar`. Le reste commence à l’octet 3.'),
      bug('panique', 'Ce programme compile, puis s’arrête net. Quelle ligne ?', c`
        fn main() {
            let s = String::from("épée");
            let n = s.chars().count();
            let debut = &s[0..1];
            println!("{debut} {n}");
        }
      `, 4, '    let debut = &s[0..2];', 'é 4', '« byte index 1 is not a char boundary ». `é` occupe les octets 0 et 1 : couper à 1 fend la lettre. Il faut `0..2`.'),
      trou('Complète pour accepter un `Vec` **et** un tableau (affiche `3 2`).', c`
        fn n(t: ___) -> usize { t.len() }

        fn main() {
            println!("{} {}", n(&vec![1, 2, 3]), n(&[4, 5]));
        }
      `, ['&[i32]', '&Vec<i32>', '[i32]', 'Vec<i32>'], '3 2', '`&[i32]` accepte les deux : une `&Vec<i32>` se convertit seule en slice. L’inverse est faux.'),
      tape(c`
        let mut t = [5, 3, 9, 1];
        t[1..].sort();
        println!("{:?}", t);
      `, '[5, 1, 3, 9]', 'On trie **seulement** la tranche `1..`. Le 5 ne bouge pas.'),
      out(c`
        let v = [1, 2, 3, 4, 5];
        for w in v.windows(2) {
            print!("{} ", w[0] * w[1]);
        }
      `, ['2 6 12 20', '2 12', '1 4 9 16', '2 6 12 20 5'], '`windows(2)` glisse une fenêtre de 2 cases : (1,2) (2,3) (3,4) (4,5).'),
      out(c`
        let v = [1, 2, 3, 4, 5];
        for m in v.chunks(2) {
            print!("{} ", m.len());
        }
      `, ['2 2 1', '2 2', '2 2 2', '1 2 2'], '`chunks(2)` coupe en morceaux **séparés**. Le dernier prend ce qui reste : une seule case.'),
    ]),
    niveau('3-4', 'Le registre des emprunts', ['r_pendante', 'r_double', 'r_pendante'], [
      { text: 'Une référence ne peut **jamais** vivre plus longtemps que la valeur prêtée. Rust le vérifie avant de lancer le programme : pas de pointeur pendant.' },
      { text: 'Une fonction ne peut pas rendre une référence vers sa propre variable : elle meurt à l’accolade. On rend la valeur elle-même.', code: c`
        fn creer() -> String {
            let s = String::from("neuf");
            s
        }

        fn main() {
            println!("{}", creer());
        }
      `, out: 'neuf' },
      { text: 'Le compilateur suit chaque champ séparément. On peut prêter en `&mut` **deux champs différents** d’une même structure.', code: c`
        let mut p = (1, 2);
        let a = &mut p.0;
        let b = &mut p.1;
        *a += 10;
        *b += 20;
        println!("{:?}", p);
      `, out: '(11, 22)' },
      { text: 'Pour deux cases d’un même tableau, il ne sait pas prouver qu’elles sont différentes. On coupe d’abord : `split_at_mut`.', code: c`
        let mut t = [1, 2, 3, 4];
        let (g, d) = t.split_at_mut(2);
        g[0] = d[1];
        println!("{:?}", t);
      `, out: '[4, 2, 3, 4]' },
    ], [
      bug('refuse', 'La valeur meurt avant sa référence. Quelle ligne corriger ?', c`
        fn main() {
            let r;
            {
                let x = 5;
                r = &x;
            }
            println!("{r}");
        }
      `, 5, '        r = x;', '5', '« `x` does not live long enough ». `x` meurt à l’accolade, `r` viserait du vide. En copiant la **valeur**, plus de problème.'),
      qcm('Pourquoi `fn f() -> &String { let s = String::new(); &s }` est-elle refusée ?', ['`s` est détruite à la fin de `f`', '`String::new()` est vide', 'Il manque un `mut`', 'Une fonction ne rend jamais de référence'], 'La référence viserait une chaîne **déjà détruite**. En C, ça compile et ça plante plus tard. Ici, on rend la `String` elle-même.', { compileError: true, program: 'fn f() -> &String { let s = String::new(); &s } fn main() { println!("{}", f()); }' }),
      out(c`
        let mut s = String::from("a");
        let r = &mut s;
        r.push('b');
        let q = &s;
        println!("{q}{}", s.len());
      `, ['ab2', 'a1', 'ab1', 'Ne compile pas'], '`r` ne sert plus après `push` : son emprunt est **terminé**. On peut donc prêter `s` en lecture ensuite.'),
      out(c`
        let mut t = [1, 2, 3];
        t.swap(0, 2);
        let (a, b) = t.split_at(1);
        println!("{:?} {:?}", a, b);
      `, ['[3] [2, 1]', '[1] [2, 3]', '[3, 2] [1]', '[1] [2, 1]'], '`swap` échange deux cases sans double emprunt. Puis `split_at(1)` coupe : 1 case à gauche, 2 à droite.'),
      bug('refuse', 'On ne vide pas la caisse qu’on est en train de parcourir. Quelle ligne corriger ?', c`
        fn main() {
            let mut v = vec![1, 2, 3];
            for x in &v {
                if *x == 2 { v.clear(); }
            }
            println!("{}", v.len());
        }
      `, 3, '    for x in &v.clone() {', '0', 'La boucle tient un `&v`, et `clear` veut un `&mut v`. En C++, c’est l’itérateur invalide. Ici ça ne compile pas. Le plus propre reste souvent `v.retain(...)`.'),
      tape(c`
        let mut v = vec![1, 2, 3, 4, 5, 6];
        v.retain(|x| x % 3 != 0);
        println!("{:?}", v);
      `, '[1, 2, 4, 5]', '`retain` garde les cases pour lesquelles la condition est **vraie** : on perd 3 et 6.'),
      ordre('Remets le programme dans l’ordre (affiche `7`).', lines`
        fn main() {
            let mut n = 5;
            let r = &mut n;
            *r += 2;
            println!("{n}");
        }
      `, '7', 'On déclare, on prête en `&mut`, on modifie à travers `r`, puis on relit `n` quand le prêt est fini.'),
    ]),
    niveau('3-B', 'Le Borrow Checker', ['r_checker'], [
      { text: 'Il tient le registre. Il ne se met pas en colère et ne se trompe pas. Il compare deux lignes, et il tamponne : **REFUSÉ**.' },
      { text: 'Ses trois règles : des `&` autant que tu veux, **ou** un seul `&mut`. Un prêt s’arrête à sa dernière utilisation. Aucun prêt ne survit à son propriétaire.', code: c`
        let mut v = vec![3, 1, 2];
        let max = *v.iter().max().unwrap();
        v.push(max + 1);
        println!("{:?}", v);
      `, out: '[3, 1, 2, 4]' },
    ], [
      bug('refuse', 'Tampon REFUSÉ. Quelle ligne corriger ?', c`
        fn main() {
            let s = String::from("fer");
            let r = &mut s;
            r.push('!');
            println!("{s}");
        }
      `, 2, '    let mut s = String::from("fer");', 'fer!', 'On ne prête pas en `&mut` ce qui n’est pas **`mut`** soi-même. rustc montre la déclaration à changer.'),
      out(c`
        fn plus_long<'a>(a: &'a str, b: &'a str) -> &'a str {
            if a.len() >= b.len() { a } else { b }
        }

        fn main() {
            println!("{}", plus_long("fer", "acier"));
        }
      `, ['acier', 'fer', 'feracier', '5'], '`acier` a 5 octets, `fer` en a 3. Le `\'a` dit que le résultat vient de **l’un des deux** arguments.'),
      bug('refuse', 'Quelle ligne empêche la modification ?', c`
        fn main() {
            let mut p = (1, 2);
            let vue = &p;
            p.0 = 10;
            println!("{} {}", vue.1, p.0);
        }
      `, 3, '    let vue = p;', '2 10', '`vue` est encore lue à la ligne 5, donc le prêt est **actif** à la ligne 4. Ici le tuple est `Copy` : une copie suffit.'),
      out(c`
        fn vider(v: &mut Vec<i32>) -> usize {
            let n = v.len();
            v.clear();
            n
        }

        fn main() {
            let mut v = vec![1, 2, 3];
            println!("{} {}", vider(&mut v), v.len());
        }
      `, ['3 0', '3 3', '0 0', 'Ne compile pas'], 'Le `&mut` finit avec l’appel. Les arguments sont évalués dans l’ordre : d’abord on vide, puis on lit la longueur, 0.'),
      trou('Complète pour modifier la première case (affiche `[9, 2]`).', c`
        let mut v = vec![1, 2];
        if let Some(x) = v.___ {
            *x = 9;
        }
        println!("{:?}", v);
      `, ['first_mut()', 'first()', 'get(0)', 'iter()'], '[9, 2]', '`first_mut()` rend une `Option<&mut T>`. `first()` et `get(0)` ne prêtent qu’en **lecture**.'),
      tape(c`
        let s = "un deux trois";
        let m = s.split(' ').nth(1).unwrap();
        println!("{m}{}", s.len());
      `, 'deux13', '`m` est une slice **de** `s` : rien n’est copié. `nth(1)` est le deuxième morceau, et `s` fait 13 octets.'),
      out(c`
        let mut a = [1, 2, 3, 4];
        let (g, d) = a.split_at_mut(2);
        std::mem::swap(&mut g[0], &mut d[0]);
        println!("{:?}", a);
      `, ['[3, 2, 1, 4]', '[1, 2, 3, 4]', '[3, 4, 1, 2]', '[2, 1, 3, 4]'], 'Deux `&mut` en même temps, mais sur des moitiés **séparées** : le registre accepte. On échange les cases 0 et 2.'),
      bug('refuse', 'Il manque une information dans la signature. Quelle ligne ?', c`
        fn choisir(a: &str, b: &str) -> &str {
            if a < b { a } else { b }
        }

        fn main() {
            println!("{}", choisir("zinc", "or"));
        }
      `, 1, 'fn choisir<\'a>(a: &\'a str, b: &\'a str) -> &\'a str {', 'or', '« missing lifetime specifier ». Avec **deux** références en entrée, Rust ne sait pas de laquelle vient le résultat. `\'a` le dit. On y revient à l’Horloge des Durées.'),
    ], {
      taunt: ['Nom. Durée. Lecture ou écriture. Posez la pièce sur le comptoir.', 'Je suis le **Borrow Checker**. J’ai lu votre code avant vous. Ligne 4, vous modifiez ce que vous avez prêté ligne 3.'],
      defeat: ['Prêt rendu. Prêt rendu. Prêt… rendu.', 'Rien à signaler. C’est la première fois… que je tamponne en vert.'],
    }),
  ],
};
