// Zone 2 — Fonderie : possession, déplacement, clone, Copy, Drop, fonctions qui prennent et rendent.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z2: Zone = {
  id: 2,
  name: 'Fonderie',
  short: 'possession',
  biome: 'fonderie',
  intro: 'La **Fonderie**. Règle de la maison : une pièce chaude, une seule pince. Si tu la passes à un autre, tu ne l’as plus. Ne tends pas la main vers un moule vide, tu passerais pour un novice.',
  levels: [
    niveau('2-1', 'Une pièce, une pince', ['r_moved', 'r_copie', 'r_moved'], [
      { text: 'En Rust, chaque valeur a **un seul propriétaire**. Quand le propriétaire sort de son bloc, la valeur est détruite. Pas de `free`, pas de ramasse-miettes.', code: c`
        {
            let s = String::from("acier");
            println!("{s}");
        }
        println!("libere");
      `, out: 'acier\nlibere' },
      { text: 'Donner une `String` à une autre variable la **déplace**. L’ancienne n’est plus utilisable. Le compilateur surveille, à chaque ligne.', code: c`
        let a = String::from("lingot");
        let b = a;
        println!("{b}");
      `, out: 'lingot' },
      { text: 'Les types simples (entiers, flottants, `bool`, `char`, `&str`) sont **`Copy`** : on les copie, et l’original reste valable.', code: c`
        let a = 5;
        let b = a;
        println!("{a} {b}");
      `, out: '5 5' },
      { text: 'Pour dupliquer vraiment une `String` ou un `Vec`, on le demande : `.clone()`. C’est écrit, donc on voit ce que ça coûte.', code: c`
        let a = String::from("lame");
        let b = a.clone();
        println!("{a} {b}");
      `, out: 'lame lame' },
    ], [
      bug('refuse', 'Quelle ligne corriger pour que le programme compile ?', c`
        fn main() {
            let a = String::from("fer");
            let b = a;
            println!("{a} {b}");
        }
      `, 3, '    let b = a.clone();', 'fer fer', '« borrow of moved value: `a` ». La ligne 3 **déplace** la chaîne vers `b`. Si tu veux les deux, il faut un `.clone()`.'),
      out(c`
        let a = 10;
        let mut b = a;
        b += 1;
        println!("{a} {b}");
      `, ['10 11', '11 11', '10 10', 'Ne compile pas'], 'Un `i32` est **`Copy`** : `b` est une copie, `a` ne bouge pas et reste utilisable.'),
      qcm('Lequel de ces types n’est **pas** `Copy` ?', ['`String`', '`i32`', '`bool`', '`char`'], '`String` possède de la mémoire sur le tas. La copier en silence coûterait cher et créerait deux propriétaires. Rust la **déplace** donc.', { compileError: true, program: 'fn c<T: Copy>(_: T) {} fn main() { c(1); c(true); c(\'a\'); c(String::new()); }' }),
      trou('Complète pour garder les deux chaînes (affiche `or or`).', c`
        let a = String::from("or");
        let b = a.___;
        println!("{a} {b}");
      `, ['clone()', 'move()', 'take()', 'dup()'], 'or or', '`.clone()` fabrique une **deuxième** chaîne, avec sa propre mémoire. Les deux variables restent propriétaires.'),
      out(c`
        let s = String::from("feu");
        let s = s + "!";
        println!("{s} {}", s.len());
      `, ['feu! 4', 'feu 3', 'feu! 3', 'Ne compile pas'], '`s + "!"` **consomme** l’ancienne `s` et rend la nouvelle. On la range sous le même nom : 4 octets.'),
      tape(c`
        let t = [1, 2, 3];
        let mut u = t;
        u[0] = 9;
        println!("{} {}", t[0], u[0]);
      `, '1 9', 'Un tableau de valeurs `Copy` est lui-même **`Copy`** : `u` est une copie complète, `t` n’a pas changé.'),
      bug('refuse', 'Le `Vec` a disparu ! Quelle ligne corriger ?', c`
        fn main() {
            let v = vec![1, 2, 3];
            for x in v {
                print!("{x} ");
            }
            println!("{}", v.len());
        }
      `, 3, '    for x in &v {', '1 2 3 3', '`for x in v` **consomme** le vecteur. Pour seulement le lire, on parcourt une référence : `for x in &v`.'),
    ]),
    niveau('2-2', 'Donner et rendre', ['r_moved', 'r_rebut', 'r_moved'], [
      { text: 'Passer une `String` à une fonction la **déplace** dans la fonction. À la fin de la fonction, elle est détruite.', code: c`
        fn fondre(s: String) {
            println!("fondu : {s}");
        }

        fn main() {
            let piece = String::from("clou");
            fondre(piece);
        }
      `, out: 'fondu : clou' },
      { text: 'Une fonction peut aussi **rendre** la possession. On récupère la valeur avec `let`.', code: c`
        fn polir(mut s: String) -> String {
            s.push_str(" poli");
            s
        }

        fn main() {
            let p = polir(String::from("bouclier"));
            println!("{p}");
        }
      `, out: 'bouclier poli' },
      { text: 'Donner puis rendre à chaque fois, c’est lourd. Le plus souvent on **prête** avec `&`. C’est l’atelier suivant.', code: c`
        fn peser(s: &String) -> usize {
            s.len()
        }

        fn main() {
            let p = String::from("enclume");
            println!("{} {}", peser(&p), p);
        }
      `, out: '7 enclume' },
    ], [
      bug('refuse', 'La pièce est partie dans la fonction. Quelle ligne corriger ?', c`
        fn fondre(s: String) -> usize { s.len() }

        fn main() {
            let p = String::from("plomb");
            let n = fondre(p);
            println!("{p} {n}");
        }
      `, 5, '    let n = fondre(p.clone());', 'plomb 5', '`fondre(p)` **prend** la chaîne. Ligne 6, `p` est vide de propriétaire. Ici on envoie un clone. Prêter avec `&` serait encore mieux, mais il faudrait changer la fonction.'),
      out(c`
        fn gravure(mut s: String) -> String {
            s.push('X');
            s
        }

        fn main() {
            let a = gravure(String::from("lame"));
            let a = gravure(a);
            println!("{a}");
        }
      `, ['lameXX', 'lameX', 'lame', 'Ne compile pas'], 'Chaque appel prend la chaîne, ajoute `X` et la **rend**. Deux appels, deux `X`.'),
      out(c`
        fn doubler(mut n: i32) {
            n *= 2;
            print!("{n} ");
        }

        fn main() {
            let n = 4;
            doubler(n);
            println!("{n}");
        }
      `, ['8 4', '8 8', '4 4', 'Ne compile pas'], '`n` est un `i32`, donc **copié** dans la fonction. Le `mut` du paramètre ne concerne que la copie.'),
      trou('Complète le type de retour (affiche `epee!`).', c`
        fn crier(s: String) -> ___ {
            s + "!"
        }

        fn main() {
            println!("{}", crier(String::from("epee")));
        }
      `, ['String', '&str', 'str', 'char'], 'epee!', '`s + "!"` donne une `String` possédée, qu’on **rend** à l’appelant.'),
      qcm('Qui détruit la chaîne passée à `fn f(s: String)` si `f` ne la rend pas ?', ['`f`, à sa dernière accolade', '`main`, à la fin du programme', 'Le ramasse-miettes', 'Personne : elle fuit'], '`f` est devenue propriétaire. La valeur est libérée à la fin de **sa** portée. Rust n’a pas de ramasse-miettes.', { program: 'struct P; impl Drop for P { fn drop(&mut self) { print!("drop "); } } fn f(_p: P) { print!("f "); } fn main() { f(P); println!("main"); }', expect: 'f drop main' }),
      tape(c`
        fn partage(s: String) -> (String, usize) {
            let n = s.len();
            (s, n)
        }

        fn main() {
            let (s, n) = partage(String::from("zinc"));
            println!("{s}{n}");
        }
      `, 'zinc4', 'On rend la chaîne **et** sa longueur dans un tuple. Remarque : `n` est calculé avant de déplacer `s`.'),
      ordre('Remets le programme dans l’ordre (affiche `cle forgee`).', lines`
        fn forger(mut s: String) -> String {
            s.push_str(" forgee");
            s
        }
        fn main() {
            let cle = forger(String::from("cle"));
            println!("{cle}");
        }
      `, 'cle forgee', 'On modifie la chaîne, puis on la **rend** : la ligne `s` sans `;` est la dernière de la fonction.'),
    ]),
    niveau('2-3', 'Le métal en barres : String et Vec', ['r_utf8', 'r_copie', 'r_utf8'], [
      { text: '`String` est une chaîne **possédée**, qui peut grandir. `&str` est une **vue** sur du texte. Un texte entre guillemets dans le code est un `&str`.', code: c`
        let mut s = String::new();
        s.push_str("fer");
        s.push('!');
        s += " chaud";
        println!("{s}");
      `, out: 'fer! chaud' },
      { text: '`len()` compte des **octets**, pas des lettres. En UTF-8, `é` en prend deux. Pour les lettres : `.chars()`.', code: c`
        let s = "épée";
        println!("{} {}", s.len(), s.chars().count());
      `, out: '6 4' },
      { text: '`Vec<T>` est un tableau qui grandit. On le crée avec `vec![]`, on ajoute avec `push`, on retire avec `pop`, qui rend une `Option`.', code: c`
        let mut v = vec![1, 2];
        v.push(3);
        println!("{:?} {:?}", v, v.len());
        println!("{:?} {:?}", v.pop(), v);
      `, out: '[1, 2, 3] 3\nSome(3) [1, 2]' },
      { text: '`v[i]` panique si l’indice est faux. `v.get(i)` rend une `Option` : `None` au lieu d’un arrêt.', code: c`
        let v = vec![10, 20];
        println!("{:?} {:?}", v.get(1), v.get(9));
      `, out: 'Some(20) None' },
    ], [
      out(c`
        let s = "clé";
        println!("{} {}", s.len(), s.chars().count());
      `, ['4 3', '3 3', '4 4', '3 4'], '`é` occupe **2 octets** en UTF-8 : `len()` dit 4. `chars().count()` compte les caractères : 3.'),
      bug('refuse', 'Quelle ligne est refusée ?', c`
        fn main() {
            let s = String::from("bronze");
            let c = s[0];
            println!("{c}");
        }
      `, 3, '    let c = s.chars().next().unwrap();', 'b', '« the type `str` cannot be indexed by `{integer}` ». Une lettre peut tenir sur plusieurs octets : Rust refuse `s[0]`. On demande le premier **caractère**.'),
      out(c`
        let mut v = vec![5, 6, 7];
        v.remove(0);
        v.push(8);
        println!("{:?}", v);
      `, ['[6, 7, 8]', '[5, 6, 8]', '[0, 6, 7, 8]', '[7, 8]'], '`remove(0)` retire la case **d’indice** 0 et décale le reste. Puis 8 va au bout.'),
      trou('Complète pour ne pas paniquer (affiche `None`).', c`
        let v = vec![1, 2, 3];
        println!("{:?}", v___);
      `, ['.get(10)', '[10]', '.pop(10)', '.at(10)'], 'None', '`get` rend une **`Option`** : `Some(&x)` si la case existe, `None` sinon. `v[10]` arrêterait le programme.'),
      tape(c`
        let mut s = String::from("ab");
        s.insert(1, 'x');
        s.push_str("cd");
        println!("{}", s.to_uppercase());
      `, 'AXBCD', '`insert(1, \'x\')` glisse `x` à l’octet 1 : `axb`. Puis `cd` au bout, et tout en capitales.'),
      out(c`
        let mots: Vec<&str> = "fer or zinc".split(' ').collect();
        println!("{} {}", mots.len(), mots[2]);
      `, ['3 zinc', '3 or', '2 zinc', '11 zinc'], '`split` découpe, `collect` range les morceaux dans un `Vec`. La case 2 est la **troisième**.'),
      qcm('Pourquoi une fonction qui lit du texte prend-elle souvent un `&str` plutôt qu’une `&String` ?', ['Elle accepte alors aussi les textes littéraux', 'C’est obligatoire', '`&String` copie le texte', '`&str` est modifiable'], 'Une `&String` se convertit toute seule en `&str`, mais pas l’inverse. Avec `&str`, la fonction accepte **les deux**.', { program: 'fn n(s: &str) -> usize { s.len() } fn main() { let a = String::from("abc"); println!("{}{}", n(&a), n("de")); }', expect: '32' }),
    ]),
    niveau('2-4', 'La fin du métal : Drop', ['r_rebut', 'r_moved', 'r_rebut'], [
      { text: 'Quand une valeur sort de sa portée, Rust appelle son **`drop`**. On peut écrire le nôtre avec le trait `Drop`.', code: c`
        struct Four(&'static str);

        impl Drop for Four {
            fn drop(&mut self) {
                println!("{} eteint", self.0);
            }
        }

        fn main() {
            let _a = Four("A");
            println!("au travail");
        }
      `, out: 'au travail\nA eteint' },
      { text: 'Dans un même bloc, les variables sont détruites dans l’ordre **inverse** de leur création. Dernière arrivée, première partie.' },
      { text: '`drop(x)` détruit tout de suite. C’est une fonction toute bête : elle prend la possession et ne la rend pas.', code: c`
        let s = String::from("cendre");
        drop(s);
        println!("propre");
      `, out: 'propre' },
      { text: 'Le nom `_` ne garde **rien** : `let _ = valeur;` détruit la valeur aussitôt. `let _x = valeur;` la garde jusqu’à la fin du bloc.' },
    ], [
      out(c`
        struct F(i32);
        impl Drop for F {
            fn drop(&mut self) { print!("{} ", self.0); }
        }

        fn main() {
            let _a = F(1);
            let _b = F(2);
            print!("0 ");
        }
      `, ['0 2 1', '0 1 2', '1 2 0', '2 1 0'], 'D’abord le `print!`, puis les destructions en ordre **inverse** de création : 2, puis 1.'),
      out(c`
        struct F(i32);
        impl Drop for F {
            fn drop(&mut self) { print!("{} ", self.0); }
        }

        fn main() {
            let a = F(1);
            let _b = F(2);
            drop(a);
            print!("3 ");
        }
      `, ['1 3 2', '3 2 1', '1 2 3', '3 1 2'], '`drop(a)` détruit `a` **tout de suite**. `_b` attend la fin de `main`.'),
      bug('refuse', 'On ne détruit pas deux fois. Quelle ligne retirer ou corriger ?', c`
        fn main() {
            let s = String::from("braise");
            drop(s);
            drop(s);
            println!("fini");
        }
      `, 4, '', 'fini', '« use of moved value: `s` ». Le premier `drop` a **pris** la chaîne. Une double libération est impossible : elle ne compile même pas.'),
      qcm('Que fait la fonction `drop` de la bibliothèque standard ?', ['Presque rien : elle prend la valeur et la laisse mourir', 'Elle appelle `free` en assembleur', 'Elle remet la variable à zéro', 'Elle prévient le ramasse-miettes'], 'Son code complet est `fn drop<T>(_x: T) {}`. La **possession** fait tout le travail : la valeur meurt à la fin de la fonction.', { program: 'fn jeter<T>(_x: T) {} struct P; impl Drop for P { fn drop(&mut self) { print!("a "); } } fn main() { jeter(P); println!("b"); }', expect: 'a b' }),
      out(c`
        struct F(i32);
        impl Drop for F {
            fn drop(&mut self) { print!("{} ", self.0); }
        }

        fn main() {
            let _ = F(1);
            let _x = F(2);
            print!("3 ");
        }
      `, ['1 3 2', '3 2 1', '3 1 2', '1 2 3'], '`let _ = …` ne garde rien : `F(1)` meurt **immédiatement**. `_x` est un vrai nom, il vit jusqu’à la fin.'),
      tape(c`
        struct F;
        impl Drop for F {
            fn drop(&mut self) { print!("x"); }
        }

        fn main() {
            let v = vec![F, F, F];
            print!("{}", v.len());
        }
      `, '3xxx', 'On affiche 3, puis le vecteur est détruit, et il détruit **chacun** de ses éléments : trois `x`.'),
      trou('Complète pour écrire le destructeur (affiche `ouvert ferme`).', c`
        struct Porte;
        impl ___ for Porte {
            fn drop(&mut self) { print!("ferme"); }
        }

        fn main() {
            let _p = Porte;
            print!("ouvert ");
        }
      `, ['Drop', 'Free', 'Clone', 'Delete'], 'ouvert ferme', 'Le trait s’appelle **`Drop`**, sa méthode `drop`. On ne l’appelle jamais soi-même : Rust s’en charge.'),
    ]),
    niveau('2-B', 'Le Fondeur Déplacé', ['r_fondeur'], [
      { text: 'Le Fondeur a donné ses bras, puis ses jambes, puis son nom. Il ne sait plus à qui il appartient. Suis le métal : **qui possède quoi, à quelle ligne ?**' },
      { text: '`std::mem::take` et `std::mem::replace` sortent une valeur en laissant autre chose à la place. Le propriétaire n’est jamais vide.', code: c`
        let mut moule = String::from("or");
        let sorti = std::mem::take(&mut moule);
        println!("[{sorti}] [{moule}]");
      `, out: '[or] []' },
    ], [
      out(c`
        let a = String::from("x");
        let b = a.clone() + "y";
        let c = a + &b;
        println!("{b} {c}");
      `, ['xy xxy', 'xy xy', 'x xxy', 'Ne compile pas'], '`b` vient d’un clone, donc `a` vit encore. Puis `a + &b` consomme `a` et **lit** `b`.'),
      bug('refuse', 'Quelle ligne corriger ?', c`
        fn main() {
            let v = vec![String::from("fer"), String::from("or")];
            let premier = v[0];
            println!("{premier} {}", v.len());
        }
      `, 3, '    let premier = &v[0];', 'fer 2', '« cannot move out of index of `Vec<String>` ». On ne peut pas arracher une case : il resterait un trou. On **emprunte** la case, ou on la clone.'),
      out(c`
        let mut a = vec![1];
        let b = std::mem::replace(&mut a, vec![7, 8]);
        println!("{} {}", a.len(), b.len());
      `, ['2 1', '1 2', '2 2', '0 1'], '`replace` met la nouvelle valeur dans `a` et rend l’**ancienne** : `a` a 2 cases, `b` en a 1.'),
      tape(c`
        let s = Some(String::from("pic"));
        if let Some(t) = &s {
            print!("{t} ");
        }
        println!("{}", s.is_some());
      `, 'pic true', 'On filtre une **référence** `&s` : la chaîne n’est pas déplacée, et `s` sert encore après.'),
      trou('Complète pour vider l’Option en gardant sa place (affiche `Some(3) None`).', c`
        let mut o = Some(3);
        let p = o.___();
        println!("{:?} {:?}", p, o);
      `, ['take', 'clone', 'drop', 'pop'], 'Some(3) None', '`take()` sort la valeur et laisse **`None`** à la place. Avec `clone`, `o` garderait `Some(3)`.'),
      out(c`
        #[derive(Clone, Copy)]
        struct Clou { l: i32 }

        fn main() {
            let a = Clou { l: 3 };
            let mut b = a;
            b.l = 9;
            println!("{} {}", a.l, b.l);
        }
      `, ['3 9', '9 9', '3 3', 'Ne compile pas'], '`#[derive(Clone, Copy)]` rend la structure **copiable** : `a` reste utilisable et ne change pas.'),
      out(c`
        let x = 5;
        let f = move || x + 1;
        println!("{} {}", f(), x);
      `, ['6 5', '6 6', '5 5', 'Ne compile pas'], '`move` fait entrer `x` dans la fermeture. Mais `x` est un `i32` : il y entre par **copie**, l’original reste.'),
      bug('refuse', 'Le lingot n’est donné que parfois, mais ça suffit. Quelle ligne le donne ?', c`
        fn main() {
            let s = String::from("etain");
            let n = 3;
            if n > 2 {
                drop(s);
            }
            println!("{}", s);
        }
      `, 5, '        drop(s.clone());', 'etain', '« value borrowed here after move ». Si la valeur **peut** avoir été déplacée sur un chemin, Rust refuse de l’utiliser après.'),
    ], {
      taunt: ['Tu cherches le Fondeur ? C’était moi. Je me suis donné. Regarde mes manches.', 'Je suis le **Fondeur Déplacé**. Prends ce marteau. Voilà. Maintenant, essaie de me dire à qui il est.'],
      defeat: ['`clone`… tu en as fait… un pour moi ?', 'J’ai de nouveau… quelque chose. Ça brûle. C’est bien.'],
    }),
  ],
};
