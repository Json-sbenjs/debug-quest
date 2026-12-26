// Zone 8 — Cœur du Réacteur : threads, canaux, Arc/Mutex, async, macros, unsafe.
import type { Zone } from '../types';
import { c, lines } from '../dsl';
import { bug, niveau, ordre, out, qcm, tape, trou } from './q';

export const Z8: Zone = {
  id: 8,
  name: 'Cœur du Réacteur',
  short: 'threads & unsafe',
  biome: 'reacteur',
  intro: 'Le **Cœur du Réacteur**. Tout tourne en même temps, et personne ne se marche dessus : le compilateur a vérifié. Sauf derrière la dernière porte. Dessus, il est écrit `unsafe`. Ça veut dire : à partir d’ici, c’est **toi** qui vérifies.',
  levels: [
    niveau('8-1', 'Plusieurs feux : les threads', ['r_fil', 'r_send', 'r_fil'], [
      { text: '`thread::spawn` lance une fermeture dans un autre **fil**. `join` attend la fin et rend le résultat, dans un `Result` : `Err` si le fil a paniqué.', code: c`
        use std::thread;

        fn main() {
            let h = thread::spawn(|| 6 * 7);
            println!("{}", h.join().unwrap());
        }
      `, out: '42' },
      { text: 'Le fil peut vivre plus longtemps que la fonction qui l’a lancé. Il doit donc **posséder** ce qu’il utilise : `move`.', code: c`
        use std::thread;

        fn main() {
            let v = vec![1, 2, 3];
            let h = thread::spawn(move || v.iter().sum::<i32>());
            println!("{}", h.join().unwrap());
        }
      `, out: '6' },
      { text: '`thread::scope` garantit que les fils finissent avant la sortie du bloc. Ils peuvent alors **emprunter**.', code: c`
        use std::thread;

        fn main() {
            let v = vec![1, 2, 3, 4];
            let (g, d) = v.split_at(2);
            let t = thread::scope(|s| {
                let a = s.spawn(|| g.iter().sum::<i32>());
                let b = s.spawn(|| d.iter().sum::<i32>());
                a.join().unwrap() * b.join().unwrap()
            });
            println!("{t}");
        }
      `, out: '21' },
      { text: 'Deux traits gardent la porte : `Send` (peut **changer** de fil) et `Sync` (peut être **regardé** par plusieurs). `Rc` n’a ni l’un ni l’autre.' },
    ], [
      bug('refuse', 'Le fil risque de survivre à `v`. Quelle ligne corriger ?', c`
        use std::thread;

        fn main() {
            let v = vec![5, 6];
            let h = thread::spawn(|| v.len());
            println!("{}", h.join().unwrap());
        }
      `, 5, '    let h = thread::spawn(move || v.len());', '2', '« closure may outlive the current function, but it borrows `v` ». Avec **`move`**, le fil devient propriétaire du vecteur.'),
      out(c`
        use std::thread;

        fn main() {
            let hs: Vec<_> = (1..=3)
                .map(|i| thread::spawn(move || i * i))
                .collect();
            let s: i32 = hs.into_iter().map(|h| h.join().unwrap()).sum();
            println!("{s}");
        }
      `, ['14', '6', '9', 'Ça dépend du lancement'], 'L’ordre d’exécution change, mais on **attend** chaque fil et on additionne : 1 + 4 + 9. Le résultat est fixe.'),
      trou('Complète pour attendre le fil (affiche `fini`).', c`
        use std::thread;

        fn main() {
            let h = thread::spawn(|| print!("fi"));
            h.___.unwrap();
            println!("ni");
        }
      `, ['join()', 'wait()', 'stop()', 'await'], 'fini', '`join` **bloque** jusqu’à la fin du fil. Sans lui, `main` pourrait se terminer avant, et tuer le fil.'),
      qcm('Pourquoi ne peut-on pas envoyer un `Rc` dans un autre fil ?', ['Son compteur n’est pas protégé contre deux modifications en même temps', 'Il est trop gros', 'Il est toujours vide', 'Il faut d’abord le trier'], 'Deux fils qui modifient le compteur en même temps le fausseraient. `Rc` n’est pas **`Send`**, donc ça ne compile pas. On prend `Arc`.', { compileError: true, program: 'use std::rc::Rc; use std::thread; fn main() { let a = Rc::new(1); thread::spawn(move || println!("{a}")).join().unwrap(); }' }),
      out(c`
        use std::thread;

        fn main() {
            let r = thread::spawn(|| {
                if true { panic!("etincelle"); }
                5
            }).join();
            println!("{}", r.is_err());
        }
      `, ['true', 'false', '5', 'Le programme s’arrête'], 'Une panique n’arrête que **son** fil. `join` rend un `Err`, et `main` continue.'),
      tape(c`
        use std::thread;

        fn main() {
            let mut t = [1, 2, 3, 4];
            thread::scope(|s| {
                for m in t.chunks_mut(2) {
                    s.spawn(move || m[0] *= 10);
                }
            });
            println!("{:?}", t);
        }
      `, '[10, 2, 30, 4]', 'Chaque fil reçoit un morceau **différent** : pas de conflit possible. On multiplie la première case de chaque morceau.'),
      out(c`
        use std::thread;

        fn main() {
            let x = 5;
            let h = thread::spawn(move || x + 1);
            println!("{} {}", h.join().unwrap(), x);
        }
      `, ['6 5', '6 6', '5 6', 'Ne compile pas'], '`move` fait entrer `x` dans le fil. Comme `i32` est `Copy`, c’est une **copie**, et l’original reste ici.'),
    ]),
    niveau('8-2', 'Se parler, se partager', ['r_verrou', 'r_send', 'r_verrou'], [
      { text: 'Un **canal** transporte des valeurs d’un fil à l’autre. Envoyer, c’est donner : l’envoyeur ne l’a plus. La boucle `for` s’arrête quand tous les envoyeurs ont disparu.', code: c`
        use std::sync::mpsc;
        use std::thread;

        fn main() {
            let (tx, rx) = mpsc::channel();
            thread::spawn(move || {
                for i in 1..=3 { tx.send(i * 10).unwrap(); }
            });
            for v in rx { print!("{v} "); }
        }
      `, out: '10 20 30' },
      { text: '`Mutex<T>` **contient** la donnée. Impossible d’y toucher sans `lock()`. Le verrou se rouvre tout seul quand la garde meurt.', code: c`
        use std::sync::Mutex;

        fn main() {
            let m = Mutex::new(5);
            { *m.lock().unwrap() += 1; }
            println!("{}", m.lock().unwrap());
        }
      `, out: '6' },
      { text: '`Arc` est un `Rc` au compteur protégé. `Arc<Mutex<T>>` : plusieurs fils, une donnée, un à la fois.', code: c`
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let n = Arc::new(Mutex::new(0));
            let hs: Vec<_> = (0..4).map(|_| {
                let n = Arc::clone(&n);
                thread::spawn(move || for _ in 0..100 { *n.lock().unwrap() += 1; })
            }).collect();
            for h in hs { h.join().unwrap(); }
            println!("{}", n.lock().unwrap());
        }
      `, out: '400' },
    ], [
      out(c`
        use std::sync::mpsc;

        fn main() {
            let (tx, rx) = mpsc::channel();
            let tx2 = tx.clone();
            tx.send(1).unwrap();
            tx2.send(2).unwrap();
            drop(tx);
            drop(tx2);
            println!("{}", rx.iter().sum::<i32>());
        }
      `, ['3', '1', '2', 'Le programme se bloque'], 'Les deux envoyeurs sont **détruits**, donc `rx.iter()` sait que c’est fini. Si l’un restait en vie, on attendrait pour toujours.'),
      bug('refuse', 'La valeur est partie dans le tuyau. Quelle ligne corriger ?', c`
        use std::sync::mpsc;

        fn main() {
            let (tx, rx) = mpsc::channel();
            let s = String::from("signal");
            tx.send(s).unwrap();
            println!("{} {}", rx.recv().unwrap(), s);
        }
      `, 6, '    tx.send(s.clone()).unwrap();', 'signal signal', '« borrow of moved value: `s` ». Envoyer, c’est **donner**. Sinon deux fils auraient la même chaîne.'),
      trou('Complète pour partager entre les fils (affiche `8`).', c`
        use std::sync::Arc;
        use std::thread;

        fn main() {
            let a = Arc::new(4);
            let b = ___;
            let h = thread::spawn(move || *b);
            println!("{}", h.join().unwrap() + *a);
        }
      `, ['Arc::clone(&a)', 'a', '&a', 'Arc::new(&a)'], '8', 'Chaque fil a **son** `Arc`, vers la même valeur. Donner `a` tout court empêcherait `main` de s’en servir.'),
      out(c`
        use std::sync::Mutex;

        fn main() {
            let m = Mutex::new(vec![1]);
            let g = m.lock().unwrap();
            println!("{}", m.try_lock().is_err());
            drop(g);
            m.lock().unwrap().push(2);
            println!("{}", m.lock().unwrap().len());
        }
      `, ['true\n2', 'false\n2', 'true\n1', 'Le programme se bloque'], 'Tant que `g` vit, la porte est **fermée** : `try_lock` échoue. `drop(g)` la rouvre.'),
      qcm('En C++, on peut oublier de verrouiller un `mutex`. Et avec le `Mutex` de Rust ?', ['Impossible : la donnée est dedans, seul `lock()` y donne accès', 'Pareil', 'Le verrou se ferme tout seul au démarrage', 'Il n’y a pas de mutex en Rust'], 'Le `Mutex<T>` **possède** la donnée. Pas de `lock`, pas d’accès. L’oubli ne compile pas.', { compileError: true, program: 'use std::sync::Mutex; fn main() { let m = Mutex::new(1); let x: i32 = *m + 1; println!("{x}"); }' }),
      tape(c`
        use std::sync::atomic::{AtomicU32, Ordering};
        use std::thread;

        static N: AtomicU32 = AtomicU32::new(0);

        fn main() {
            let hs: Vec<_> = (0..5)
                .map(|_| thread::spawn(|| N.fetch_add(2, Ordering::SeqCst)))
                .collect();
            for h in hs { h.join().unwrap(); }
            println!("{}", N.load(Ordering::SeqCst));
        }
      `, '10', 'Un **atomique** s’ajoute d’un seul coup, sans verrou : 5 fils × 2. Rien ne se perd.'),
      out(c`
        use std::sync::RwLock;

        fn main() {
            let r = RwLock::new(3);
            let a = r.read().unwrap();
            let b = r.read().unwrap();
            println!("{} {}", *a + *b, r.try_write().is_err());
        }
      `, ['6 true', '6 false', '3 true', 'Le programme se bloque'], '`RwLock` reprend la règle des prêts : **plusieurs** lecteurs, ou un seul qui écrit.'),
    ]),
    niveau('8-3', 'Le métal qui s’écrit seul : macros et motifs', ['r_macro2', 'r_fil', 'r_macro2'], [
      { text: '`macro_rules!` écrit du code à ta place. `$x:expr` attrape une expression. Une macro **remplace** du code, elle ne calcule pas.', code: c`
        macro_rules! carre {
            ($x:expr) => { $x * $x };
        }

        fn main() {
            println!("{}", carre!(3 + 1));
        }
      `, out: '16' },
      { text: '`$( … ),*` répète pour chaque élément. C’est comme ça que `vec![]` accepte une liste.', code: c`
        macro_rules! somme {
            ($($x:expr),*) => { 0 $(+ $x)* };
        }

        fn main() {
            println!("{} {}", somme!(1, 2, 3), somme!());
        }
      `, out: '6 0' },
      { text: '`const fn` peut être calculée **pendant la compilation**. Le résultat est écrit en dur dans le programme.', code: c`
        const fn cube(n: u32) -> u32 { n * n * n }
        const C: u32 = cube(4);
        static T: [u8; cube(2) as usize] = [0; 8];

        fn main() { println!("{C} {}", T.len()); }
      `, out: '64 8' },
      { text: 'Le **type nouveau** : un struct à un champ. Il ne coûte rien et empêche de mélanger des mètres et des secondes.', code: c`
        struct Metres(f64);
        struct Secondes(f64);

        fn vitesse(d: Metres, t: Secondes) -> f64 { d.0 / t.0 }

        fn main() { println!("{}", vitesse(Metres(10.0), Secondes(4.0))); }
      `, out: '2.5' },
    ], [
      out(c`
        macro_rules! double {
            ($x:expr) => { $x * 2 };
        }

        fn main() { println!("{}", double!(1 + 4)); }
      `, ['10', '9', '14', 'Ne compile pas'], '`$x:expr` garde l’expression **entière**, comme entre parenthèses : 5 × 2. En C, `#define` donnerait 1 + 4 × 2 = 9.'),
      trou('Complète pour répéter (affiche `[2, 4, 6]`).', c`
        macro_rules! dbl {
            ($($x:expr),*) => { [$($x * 2),___] };
        }

        fn main() { println!("{:?}", dbl!(1, 2, 3)); }
      `, ['*', '+?', '...', '&'], '[2, 4, 6]', '`$( … ),*` : répète, avec des virgules entre, **zéro fois ou plus**.'),
      out(c`
        macro_rules! max {
            ($a:expr) => { $a };
            ($a:expr, $($r:expr),+) => {{
                let r = max!($($r),+);
                if $a > r { $a } else { r }
            }};
        }

        fn main() { println!("{}", max!(4, 9, 2)); }
      `, ['9', '4', '2', '15'], 'La macro s’appelle **elle-même** sur le reste de la liste. Dernier cas : une seule valeur.'),
      bug('refuse', 'On a mélangé les mesures. Quelle ligne corriger ?', c`
        struct Kg(f64);
        struct Degres(f64);

        fn fondre(m: Kg, t: Degres) -> f64 { m.0 * t.0 }

        fn main() {
            println!("{}", fondre(Degres(2.0), Kg(3.0)));
        }
      `, 7, '    println!("{}", fondre(Kg(2.0), Degres(3.0)));', '6', 'Avec deux `f64`, l’erreur passerait **inaperçue**. Avec deux types nouveaux, elle ne compile pas.'),
      tape(c`
        const fn fib(n: u32) -> u32 {
            if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
        }

        const F: u32 = fib(10);

        fn main() { println!("{F}"); }
      `, '55', '`F` est calculée par le **compilateur**. À l’exécution, il ne reste que 55.'),
      qcm('Une macro `macro_rules!` crée une variable `x`. Ton code a déjà un `x`. Que se passe-t-il ?', ['Les deux `x` sont séparés', 'Le tien est écrasé', 'Ça ne compile jamais', 'La macro lit le tien'], 'Les macros de Rust sont **hygiéniques** : les variables locales de la macro ne se mélangent pas aux tiennes. C’est un piège classique du préprocesseur C en moins.', { program: 'macro_rules! m { () => { let x = 9; let _ = x; }; } fn main() { let x = 1; m!(); println!("{x}"); }', expect: '1' }),
      out(c`
        struct Ouvert;
        struct Ferme;
        struct Porte<E> { n: u32, _e: E }

        impl Porte<Ferme> {
            fn ouvrir(self) -> Porte<Ouvert> {
                Porte { n: self.n + 1, _e: Ouvert }
            }
        }
        impl Porte<Ouvert> {
            fn fermer(self) -> Porte<Ferme> {
                Porte { n: self.n, _e: Ferme }
            }
        }

        fn main() {
            let p = Porte { n: 0, _e: Ferme }.ouvrir().fermer().ouvrir();
            println!("{}", p.n);
        }
      `, ['2', '1', '3', 'Ne compile pas'], 'L’état est dans le **type** : ouvrir une porte ouverte ne compile pas. On l’a ouverte deux fois.'),
    ]),
    niveau('8-4', 'La dernière porte : unsafe', ['r_brut', 'r_verrou', 'r_brut'], [
      { text: '`unsafe` ouvre cinq droits de plus : suivre un pointeur brut, appeler une fonction `unsafe`, toucher une `static mut`, implémenter un trait `unsafe`, lire une `union`. Rien d’autre ne change.', code: c`
        let mut x = 5;
        let p = &raw mut x;
        unsafe { *p += 1; }
        println!("{x}");
      `, out: '6' },
      { text: '`unsafe` ne désactive **pas** le registre des emprunts. Il dit : « j’ai vérifié ce que le compilateur ne peut pas voir ». Si tu te trompes, c’est un vrai comportement indéfini, comme en C.' },
      { text: 'La bonne façon : un petit bloc `unsafe`, une **vérification** juste avant, un commentaire `SAFETY`, et une fonction sûre autour.', code: c`
        fn case(t: &[i32], i: usize) -> Option<i32> {
            if i >= t.len() { return None; }
            // SAFETY : i est dans les bornes, vérifié juste au-dessus.
            Some(unsafe { *t.get_unchecked(i) })
        }

        fn main() { println!("{:?} {:?}", case(&[7, 8], 1), case(&[7, 8], 5)); }
      `, out: 'Some(8) None' },
      { text: 'Pour chercher les comportements indéfinis dans du code `unsafe`, il y a **Miri** : `cargo miri test`. C’est l’AddressSanitizer des forgerons.' },
    ], [
      bug('refuse', 'La porte est fermée à clé. Quelle ligne corriger ?', c`
        fn main() {
            let x = 7;
            let p = &x as *const i32;
            let y = *p;
            println!("{y}");
        }
      `, 4, '    let y = unsafe { *p };', '7', '« dereference of raw pointer is unsafe ». **Créer** un pointeur brut est permis partout. Le **suivre** demande `unsafe`.'),
      qcm('Que fait vraiment un bloc `unsafe` ?', ['Il autorise quelques opérations en plus, sous ta responsabilité', 'Il désactive toutes les vérifications', 'Il rend le code plus rapide', 'Il ignore les erreurs de compilation'], 'Les types, les emprunts et les durées restent **vérifiés** dedans. Seules cinq opérations précises sont débloquées.', { compileError: true, program: 'fn main() { unsafe { let s = String::new(); let _b = s; println!("{s}"); } }' }),
      out(c`
        let t = [10, 20, 30];
        let p = t.as_ptr();
        // SAFETY : 2 < 3, on reste dans le tableau.
        let v = unsafe { *p.add(2) };
        println!("{v}");
      `, ['30', '20', '10', '12'], '`add(2)` avance de 2 **éléments**, pas de 2 octets. Rust ne vérifie rien ici : c’est toi qui as compté.'),
      trou('Complète pour signaler le danger (affiche `4`).', c`
        ___ fn lire(p: *const i32) -> i32 {
            unsafe { *p }
        }

        fn main() {
            let x = 4;
            println!("{}", unsafe { lire(&x) });
        }
      `, ['unsafe', 'danger', 'raw', 'extern mut'], '4', '`unsafe fn` : « lis ma documentation avant de m’appeler ». L’appelant doit **promettre** que le pointeur est bon.'),
      tape(c`
        #[repr(C)]
        union U { n: u32, o: [u8; 4] }

        fn main() {
            let u = U { n: 0x01020304u32.to_be() };
            println!("{:?}", unsafe { u.o });
        }
      `, '[1, 2, 3, 4]', '`to_be` range l’octet de poids fort **d’abord**. Lire une `union` est `unsafe` : rien ne dit quel champ est le bon.'),
      bug('refuse', 'La fonction est marquée dangereuse. Quelle ligne corriger ?', c`
        fn main() {
            let v = vec![1, 2, 3];
            let i = 1;
            assert!(i < v.len());
            let x = v.get_unchecked(i);
            println!("{x}");
        }
      `, 5, '    let x = unsafe { v.get_unchecked(i) };', '2', '`get_unchecked` saute la vérification de l’indice. Le `assert!` au-dessus **prouve** qu’on est dans les bornes, et le bloc `unsafe` dit qu’on le sait.'),
      out(c`
        let mut t = [1, 2, 3, 4];
        let p = t.as_mut_ptr();
        // SAFETY : deux moitiés séparées, dans les bornes.
        let a = unsafe { std::slice::from_raw_parts_mut(p, 2) };
        let b = unsafe { std::slice::from_raw_parts_mut(p.add(2), 2) };
        a[0] = b[1];
        b[0] = 0;
        println!("{:?}", t);
      `, ['[4, 2, 0, 4]', '[1, 2, 3, 4]', '[4, 2, 3, 4]', '[3, 2, 0, 4]'], 'C’est exactement ce que fait `split_at_mut` à l’intérieur : un peu d’`unsafe` **bien vérifié**, et une fonction sûre autour.'),
    ]),
    niveau('8-B', 'Le Cœur unsafe', ['r_coeur'], [
      { text: 'Voilà le **Cœur**. Toute la forge est bâtie autour. Il chauffe tout, et rien ne le surveille. On ne le détruit pas. On l’enferme dans une fonction sûre, et on vérifie chaque joint.' },
      { text: 'Tout compte ici : possession, prêts, durées, erreurs, traits, fils. Le compilateur t’a appris à poser les bonnes questions. Maintenant, c’est toi qui les poses.', code: c`
        use std::sync::{Arc, Mutex};
        use std::thread;

        fn main() {
            let journal = Arc::new(Mutex::new(Vec::new()));
            thread::scope(|s| {
                for i in [3, 1, 2] {
                    let j = &journal;
                    s.spawn(move || j.lock().unwrap().push(i));
                }
            });
            let mut v = journal.lock().unwrap().clone();
            v.sort();
            println!("{:?}", v);
        }
      `, out: '[1, 2, 3]' },
    ], [
      out(c`
        use std::sync::{Arc, Mutex};

        fn main() {
            let a = Arc::new(Mutex::new(1));
            let b = a.clone();
            *b.lock().unwrap() += 4;
            let n = *a.lock().unwrap();
            println!("{n} {}", Arc::strong_count(&a));
        }
      `, ['5 2', '1 2', '5 1', 'Le programme se bloque'], 'Même donnée, deux propriétaires. Chaque garde meurt à la **fin de sa ligne**, donc aucun blocage.'),
      bug('refuse', 'Ce compteur ne traverse pas les fils. Quelle ligne corriger ?', c`
        use std::{rc::Rc, sync::Arc, thread};

        fn main() {
            let n = Rc::new(9);
            let h = thread::spawn(move || *n + 1);
            println!("{}", h.join().unwrap());
        }
      `, 4, '    let n = Arc::new(9);', '10', '« `Rc<i32>` cannot be sent between threads safely ». **`Arc`** a un compteur atomique. Rust a attrapé une course de données avant qu’elle existe.'),
      out(c`
        fn f(v: &mut Vec<i32>) -> Result<usize, String> {
            let x = v.pop().ok_or("vide")?;
            v.insert(0, x * 2);
            Ok(v.len())
        }

        fn main() {
            let mut v = vec![1, 2, 3];
            let r = f(&mut v);
            println!("{:?} {:?} {}", v, r, f(&mut vec![]).is_err());
        }
      `, ['[6, 1, 2] Ok(3) true', '[1, 2, 6] Ok(3) true', '[6, 1, 2] Ok(4) false', '[3, 1, 2] Ok(3) true'], '`pop` rend 3, on insère 6 devant. Sur un vecteur vide, `ok_or` fait un **`Err`** et `?` sort.'),
      trou('Complète la borne pour envoyer dans un fil (affiche `42`).', c`
        use std::thread;

        fn lancer<F: FnOnce() -> i32 + ___ + 'static>(f: F) -> i32 {
            thread::spawn(f).join().unwrap()
        }

        fn main() { println!("{}", lancer(|| 42)); }
      `, ['Send', 'Copy', 'Clone', 'Thread'], '42', '`spawn` demande `Send` : la fermeture doit pouvoir **changer** de fil. Et `\'static` : elle ne doit rien emprunter qui puisse mourir.'),
      tape(c`
        use std::sync::mpsc;
        use std::thread;

        fn main() {
            let (tx, rx) = mpsc::channel();
            for i in 1..=4 {
                let tx = tx.clone();
                thread::spawn(move || tx.send(i).unwrap());
            }
            drop(tx);
            println!("{}", rx.iter().product::<i32>());
        }
      `, '24', 'L’ordre d’arrivée change, pas le **produit** : 1 × 2 × 3 × 4. Sans `drop(tx)`, la boucle attendrait pour toujours.'),
      out(c`
        struct G<'a>(&'a mut Vec<i32>);

        impl Drop for G<'_> {
            fn drop(&mut self) { self.0.push(9); }
        }

        fn main() {
            let mut v = vec![1];
            {
                let g = G(&mut v);
                g.0.push(5);
            }
            println!("{:?}", v);
        }
      `, ['[1, 5, 9]', '[1, 9, 5]', '[1, 5]', 'Ne compile pas'], 'Une **garde** : elle prête `v`, et range quelque chose en partant. C’est le principe du verrou de `Mutex`.'),
      bug('panique', 'Même le Cœur respecte ça. Quelle ligne fait sauter le programme ?', c`
        use std::cell::RefCell;

        fn main() {
            let c = RefCell::new(vec![1, 2]);
            for x in c.borrow().iter() {
                if *x == 1 { c.borrow_mut().push(3); }
            }
            println!("{}", c.borrow().len());
        }
      `, 5, '    let copie = c.borrow().clone(); for x in &copie {', '3', '`c.borrow()` reste pris pendant **toute** la boucle, et `borrow_mut` panique. Le compilateur ne dit rien : c’est vérifié à l’exécution. On fait une copie **avant** la boucle, pour rendre la clé.'),
      out(c`
        fn compte<T, I>(it: I) -> usize
        where
            I: IntoIterator<Item = T>,
            T: AsRef<str>,
        {
            it.into_iter()
                .filter(|s| s.as_ref().starts_with('f'))
                .count()
        }

        fn main() {
            let v = vec![String::from("feu"), String::from("f")];
            println!("{}{}", compte(["fer", "or"]), compte(v));
        }
      `, ['12', '21', '11', 'Ne compile pas'], '`AsRef<str>` accepte `&str` **et** `String`. Un seul `f` dans le premier, deux dans le second.'),
      ordre('Remets le programme dans l’ordre (affiche `6`).', lines`
        use std::sync::Mutex;
        fn main() {
            let m = Mutex::new(1);
            std::thread::scope(|s| {
                s.spawn(|| *m.lock().unwrap() += 5);
            });
            println!("{}", m.lock().unwrap());
        }
      `, '6', 'On crée le verrou, on lance le fil **dans** le bloc `scope`, et on lit une fois le bloc fini.'),
      out(c`
        let mut v = vec![1, 2, 3];
        let p = v.as_mut_ptr();
        // SAFETY : les indices 0 et 2 existent, v n'est pas touché entre-temps.
        unsafe { std::ptr::swap(p, p.add(2)); }
        println!("{:?} {}", v, v.iter().rev().map(|x| x * 2).last().unwrap());
      `, ['[3, 2, 1] 6', '[3, 2, 1] 2', '[1, 2, 3] 2', '[2, 1, 3] 4'], 'On échange les cases 0 et 2. En sens inverse, la **dernière** visitée est la première case : 3 × 2.'),
    ], {
      taunt: ['Tu as passé toutes les portes. Personne ne t’a demandé si tu étais sûr. Moi non plus.', 'Je suis le **Cœur `unsafe`**. Il y a un morceau de moi dans chaque `Vec`, chaque `Mutex`, chaque pièce que tu as forgée. Tu ne m’as jamais remarqué. C’était le but.', 'Ici, plus de tampon rouge. Plus de message d’erreur. Il n’y a que toi. Vérifie.'],
      defeat: ['Un `assert!`… avant chaque geste. Un commentaire… à chaque joint.', 'Tu ne m’as pas éteint. Tu m’as… entouré.', 'Alors je chauffe. Tranquille. Ferme la porte… en sortant.'],
    }),
  ],
};
