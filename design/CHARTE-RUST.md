# Charte — Rust, La Forge du Borrow Checker

**Idée : la chaleur montre la possession.** Il fait nuit, tout est en fonte froide ; seul ce qui est chaud éclaire. Blanc = possédé, orange = prêté, gris = donné. Inspirations : *Noita* (métal simulé grain par grain), *Dome Keeper*.
Pilotes validés le 23 décembre 2026 : `pilotes/pilote-rust-combat.gif`, `pilotes/pilote-rust-boss.gif`.

## Rampes (de l'ombre à la lumière)
| Usage | Teintes |
|---|---|
| Métal chaud, yeux, feu (`CHAUD`) | `#5c0f12 #9c1c10 #dc3c0c #ff7a10 #ffb52c #ffe878 #ffffec` |
| Matière éclairée par le feu (`TIEDE`) | `#07060a #1c0c10 #3a1514 #662414 #a04218 #dc7c2c #ffc878` |
| Fonte des bêtes (`FER`) | `#06080e #0d141e #172430 #25394a #3e5a6e #6b8ea0 #b4d4da` |
| Laiton, cuir, grès, cuivre, carapace | `LAITON`, `CUIR`, `GRES`, `CUIVRE`, `CARAPACE` dans `outils_rs.py` |

Chaque zone a **sa** matière froide pour le décor ; les deux rampes chaudes ne changent jamais.

| Zone | Décor | État |
|---|---|---|
| 1, Cour du Forgeron | ardoise violette sous la lune, `ARDOISE` (`#07070e` → `#d0cce0`) | validée |
| 2, Fonderie | acier bleu, `ACIER` | faite, à valider |
| 3, Atelier des Prêts | vert-de-gris, `VERDET` : casiers, comptoir de prêts enchaînés | faite, à valider |
| 4, Salle des Moules | sable, `SABLE` : niches à moules, une étiquetée `None` | faite, à valider |
| 5, Quai des Rebuts | bleu marine, `MARINE` : scories à la mer, phare, chaland de ferraille | faite, à valider |
| 6, Galerie des Engrenages | vert olive, `OLIVE` : mur de roues qui s'engrènent, chaîne que personne ne tire | faite, à valider |
| 7, Horloge des Durées | gris argent, `ARGENT` : cadran vu de dos, neige, trois poids blanc, orange, gris | faite, à valider |
| 8, Cœur du Réacteur | prune, `PRUNE_` : colonne de plasma, porte ronde `unsafe` | faite, à valider |

## Les bêtes de la zone 1
Chacune est un **outil de forge**, et son animation rejoue l'erreur.

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Soufflet Muet `r_macro` | soufflet à bec | il gonfle, crache son `!`, qui tombe et refroidit |
| Balance Faussée `r_type` | balance de laiton | `i32` contre `f64`, le fléau ne se pose jamais ; bouche en `≠` |
| Cadenas Trempé `r_immut` | cadenas sur pattes | un `1` brûlant rebondit sur `x=0` |
| Meule Sans Fin `r_boucle` | meule sur tréteau | elle use sa lame, `break` pend à côté |
| Robinet Point-Virgule `r_semi` | robinet de cuivre | `42` dans le ventre, `;` ferme, il tombe `()` |
| Trieuse Trouée `r_match` | trémie à goulottes | deux bacs pour `1` et `2`, le `3` tombe par terre |
| L'Enclume Immuable `r_enclume` | enclume géante | on verse du métal neuf, il coule ; `let x = 5;` reste |

## Les bêtes de la zone 2
Le décor aussi parle de possession : les moules défilent et passent du blanc à l'orange, puis au gris.

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Creuset Déplacé `r_moved` | deux têtes de creuset, `a` et `b` | `a` se vide dans `b`, il lui reste deux croix |
| Presse à Copies `r_copie` | presse à vis | l'original `5` reste chaud, les copies s'entassent et refroidissent |
| Broyeur à Rebuts `r_rebut` | benne à mâchoire, plaque `drop` | il avale `s`, puis claque des dents sur du vide |
| Cisaille d'Octets `r_utf8` | cisaille, la lame est sa dent | la barre `é` devient `C3` et `A9` |
| Le Fondeur Déplacé `r_fondeur` | manteau vide pendu à un portique | bras et jambes coulent dans les moules ; `let toi = moi;`, `toi` chaud, `moi` gris |

## Les bêtes de la zone 3

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Cyclope Aliasé `r_alias` | loupe `&`, marteau `&mut` | il lit et tape la même pièce en même temps |
| Lingot Prêté `r_prete` | lingot enchaîné | il tire, le poteau `&` le retient |
| Double Tenaille `r_double` | deux pinces `&mut` | elles tirent toutes les deux sur `v` |
| Scie à Tranches `r_tranche` | scie sur portique | `[1..9]` sur 4 cases : elle scie la table |
| Grue Pendante `r_pendante` | grue à chenilles | `x` tombe en cendres, le crochet `&x` reste |
| Le Borrow Checker `r_checker` | guichetier à casquette | tampon `REFUSÉ` |

## Les bêtes de la zone 4

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Moule Incomplet `r_champ` | moule à trois trous | `x` et `y` pleins, `z` vide |
| Chandelle de Soi `r_self` | bougie | elle prend `self` et fond |
| Bandit des Variantes `r_variant` | machine à sous | le rouleau s'arrête sur `???` |
| Boîte à Rien `r_none` | coffre à ressort | `None` saute |
| Clé Perdue `r_cle` | clé sur pattes | `"etain"` devant `or`, `fer`, `zinc` |
| Le Moule Vide `r_moule` | sarcophage de coulée | silhouette vide, pancarte `None` |

## Les bêtes de la zone 5

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Baril Étiqueté `r_err` | baril qui fuit | la pancarte `Ok` se retourne : `Err` |
| Colis unwrap() `r_unwrap` | bombe à mèche | elle explose, dedans c'était `None` |
| Périscope ? `r_question` | tuyau en `?` | l'erreur monte et bute sur `()` |
| Citerne u8 `r_debord` | cuve à compteur | 253, 254, 255, déborde |
| Raccord Carré `r_from` | raccord sur pattes | `io::Err` carré, trou rond `Mon` |
| Le Haut-Fourneau Panique `r_fourneau` | haut-fourneau, un œil manomètre | plein de `unwrap()`, aiguille dans le rouge |

## Les bêtes de la zone 6

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Roue Édentée `r_trait` | roue sans trois dents | la roue `Display` décroche |
| impl Orphelin `r_orphelin` | petite roue au berceau | il pleure du métal |
| Borne Manquante `r_borne` | borne de route `T: ?` | elle soupèse `a` et `b` sans fin |
| Paresseux .map() `r_paresse` | paresseux pendu | il dort, `collect` pend à côté |
| Chenille next() `r_iter` | wagons 1, 2, 3 | `Some(3)`, puis `None` |
| Cage à Capture `r_capture` | cage à vérins | `x` entre, elle tombe : `move` |
| L'Automate aux Mille Traits `r_automate` | quatre bras, ventre de roues | chaîne `next` que personne ne tire |

## Les bêtes de la zone 7

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Sablier 'a `r_duree` | sablier sur axe | `'a` et `'b`, il se retourne |
| Gigogne Infinie `r_taille` | poupée à hublot | une poupée dans une poupée, sans fin |
| Menottes Rc `r_cycle` | deux menottes sur pattes | elles tirent, compteurs à `1` |
| Coffre RefCell `r_refcell` | coffre-fort | deuxième main `&mut` : `panic!` |
| L'Horloger 'static `r_horloger` | horloge comtoise à moustache | aiguilles figées, petites montres qui s'éteignent |

## Les bêtes de la zone 8

| Bug | Forme | Ce qu'on voit |
|---|---|---|
| Fil Perdu `r_fil` | araignée-bobine `main` | le fil casse, `spawn` s'éteint |
| Pigeon !Send `r_send` | pigeon facteur | le colis `Rc` ne décolle pas |
| Verrous Mutuels `r_verrou` | deux cadenas | chacun garde la clé de l'autre |
| Machine à $x `r_macro2` | machine à écrire | elle recopie `$x*$x` |
| Canon *mut `r_brut` | canon aux yeux bandés | il vise `?` et tire |
| Le Cœur unsafe `r_coeur` | cœur de fer entre `{ }` | il bat, rapiécé |

## Règles
1. **Les yeux d'un bug sont des trous sur la braise.** Les personnages vivants (Maître Pince) ont de vrais yeux blancs. Chaque bug a son regard : inquiet, las, fou, louche.
2. **La couleur chaude a un sens** : elle marque une valeur vivante, un œil ou un feu. Jamais un simple ornement.
3. **Un petit bug fait la moitié d'un boss** : 210 × 170 pixels de dessin au plus. Un boss tient dans 300 × 304, **ombre et marge du bas (3e valeur de `G`) comprises**, sinon le jeu le réduit de moitié. Vérifier avec `taille.mjs`.
4. Le grain est fixe à l'écran, la texture suit la pièce. Pas de dégradé lisse.
5. Une ombre sous chaque bête (`ombre`), les pieds sur les pavés. En Rust, le sol du décor porte tout le monde : pas de rocher, seulement la corniche `m-corN`.
6. **Interface** : plaques de fonte, filet clair en haut et sombre en bas. La réponse choisie est chauffée au jaune.
7. **Carte** : dalles de fonte entre deux coulées de métal qui rougissent leurs bords ; une borne à faire rougeoie, une borne faite est froide, trois étoiles la dorent.

Les règles communes (pixel de 2 px, Departure Mono, lisibilité du code, personne dans le vide) sont dans `CHARTE-C.md`.

## Ajouter une zone
1. Écrire `design/pixel/sprites_rs2.py` (puis `rs3`…) avec `from outils_rs import *`, et ses dictionnaires `G` et `CADRE`. Le nom du bug est sa clé.
2. Une bête : `s = Bete(échelle)`, puis `piece` (volume), `tube`, `creux` (trou, `chaud=` de 0 à 1), `grave`, `glyphe` (lettre libre), `oeil`, `dents`, `gerbe` (étincelles qui bouclent), et `s.image()` à chaque image.
3. Métal simulé (boss, décors) : marquer les pièces solides `dur=True`, puis `simule(jets, chauffe, froid, puits)`. Voir `r_enclume` et `d_cour`.
   Un boss laisse un passage d'environ 70 pixels au milieu, à ses pieds : le héros et Pince s'y tiennent.
   Un mot froid se lit clair sur un fond creusé (`creux`, puis `clair(s, s.grave(…))`), jamais gris sur gris.
4. Relire avec `planche_test(fonction, 'sortie.png')`, puis `../.venv/bin/python exporter.py ../../src/art/px rs2` depuis `design/pixel`.
5. Brancher : biome dans `types.ts`, `tiles.ts` et `backdrops.ts` (`SCENES` et `NEUFS`), bugs dans `monsters.ts` (`pack: 'rs'`, `floor: true`), `biome` de la zone, `m-bossN` et `m-corN`.
6. Aperçu animé : `apercu_zone.py rs d-fonderie r_fondeur ../pilotes/zone2-rust.gif r_moved r_copie r_rebut r_utf8`.

## La voix de Maître Pince
Il commence par « Refusé. », décrit ce qu'on voit, puis donne la réparation. Phrases courtes, aucune félicitation. Escarbille vend chaque chose une seule fois et ne se souvient plus de ce qui est vendu. L'Enclume dit « Pousse. ».
