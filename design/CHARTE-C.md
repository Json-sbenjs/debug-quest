# Charte — C, Les Abysses du Malloc

**Idée : le noir d'abord, la créature est la lampe.** On ne voit que ce que la lumière touche. Inspiration validée : *ANIMAL WELL* (obscurité, lueurs, tramage).
Pilote : `pilotes/pixel2-abysses.png`.

## Rampes de lumière (du noir à la lumière)
| Usage | Teintes |
|---|---|
| Eau, ruines, carte | `#02030a #060a20 #0b1440 #10276a #164a9c #2484cc #66ccec #dcfcff` |
| Reine, ver, chemin ouvert | de `#04030e` à `#fff0e0`, en passant par le violet et le rose |
| Octet, crabe, Bernard | `CORAIL_` dans `sprites_c.py` |
| Poisson, coquille | `AMBRE` dans `sprites_c.py` |
| Méduse Point-Virgule | `VERRE` dans `sprites_c.py` |

**Zone 2, Récif des Fonctions (−80 m)** : l'eau passe au vert d'eau, `RECIF` (`#010806 #03151a #062a34 #0a4650 #12706e #2cb098 #86ecc0 #eafff0`), avec des points orange `#ff8a5c` et citron `#e8f86c`. Créatures : `CITRON` (poisson, calmar), `LILAS` (huître), `ROSE` (golem), `CORAIL_` (serpent). Rampes dans `sprites_c2.py`.

## Zones 3 à 8 : une eau par palier
Les rampes sont dans `outils_c.py`, et recopiées dans `src/art/tiles.ts` (`ramp`) pour la carte.

| Zone | Rampe du décor | Motif |
|---|---|---|
| 3, Épave (−300 m) | `EPAVE`, encre et laiton | hublots allumés, ancre, coffre |
| 4, Varech (−700 m) | `VARECH`, vert bouteille | tiges à flotteurs, cases numérotées jusqu'au `\0` |
| 5, Tas (−1 500 m) | `TAS`, violet | cristaux, blocs étiquetés par taille |
| 6, Cité (−3 000 m) | `CITE`, pierre froide | temple `struct { }`, tête de statue |
| 7, Cheminées (−6 000 m) | `BRAISE`, rouge et or | lave, fumeurs noirs, bits sur la roche |
| 8, Fosse (−11 000 m) | `FOSSE`, presque sans couleur | monolithes à diodes, anneaux éteints |

**Le bug prend toujours une couleur absente du décor.** Le cyan et le magenta vifs ensemble sont réservés au Noyau et à la zone 8.

## Règles
1. **On dessine une intensité, pas une couleur** (`Lueur`) : la rampe et le tramage font le reste.
2. Corps sombre au centre, **bord lumineux** d'un pixel, points brillants (photophores).
3. Des yeux jaunes à fente, toujours cernés de noir : c'est ce qu'on voit en premier.
4. **Plus on descend, moins il y a de lumière**, dans le décor et sur la carte. Jamais dans les panneaux : le code reste clair.
5. Le caractère fait partie du corps : tentacules en `printf`, `3` sur la grosse pince, `0x7F` sur l'étiquette.
6. **Interface** : bloc noir, filet bleu `#16408c` de 2 px. La réponse choisie est violette, cernée de rose.

## Règles communes aux deux cartouches
- **Un pixel de dessin = 2 px à l'écran** (grille de 640 × 360). Jamais d'agrandissement non entier, sauf pour les vignettes du Bugdex.
- **Police : Departure Mono**, nette à 11, 22, 33, 44 px (16,5 px pour les textes longs). Pas de gras : on accentue par la couleur. Sous 16,5 px, le code passe en IBM Plex Mono.
- **Le code et les réponses restent toujours lisibles** : blocs presque opaques, texte clair.
- **Une palette courte par zone.** Changer de zone, c'est changer de palette.
- **Chaque bug raconte son erreur par sa forme**, et son animation la rejoue (la demie qui tombe, la roue du compteur qui hésite).
- Les petits bugs sont plus petits que les boss. Le boss touche le bas de l'écran ou remplit la hauteur.

## Mise en page
- **Duo** : le bug à gauche, code et réponses à droite. **Large** : programme long à gauche, bug réduit en haut à droite. Le choix est automatique (`fitQ` dans `src/scenes/battle.ts`).
- Couleurs et tailles : `src/styles/skins.css`, un bloc de variables par cartouche.

## Personne ne marche dans le vide
Le héros a toujours les pieds sur un sol visible : le décor, la butte du boss ou un rocher (`m-solN`). Pendant l'attaque, il avance sans décoller. Un bug réduit en haut à droite est posé sur une corniche (`m-corN`). Ces sols sont dans `design/pixel/sprites_c9.py`, un par zone.

## Ajouter ou retoucher un dessin
1. Écrire la fonction dans `design/pixel/sprites_c.py` (zone 1) ou `sprites_c2.py` à `sprites_c8.py` (une par zone) et l'inscrire dans `G` : clé → (fonction, images par seconde, marge en bas). La clé d'un bug est son identifiant.
2. Depuis `design/pixel` : `../.venv/bin/python exporter.py ../../src/art/px c/<clé>` (sans clé : tout, en 10 s environ). Demande pillow, numpy, scipy, fonttools, brotli.
3. `apercu.py ../../src/art/px planche.png c/<clé>` pour relire. Le jeu charge les planches tout seul ; un bug sans planche garde son ancien dessin.

## La voix du Capitaine Octet
Il parle comme un sondeur : profondeur, nature du fond, puis le danger. Phrases courtes, aucune exclamation. Il ne félicite pas, il constate.
Bernard loue des coquilles et parle d'adresses. La Reine Printf affiche tout, même ce qu'on ne lui a pas donné. Le Serpent de Pile compte ses anneaux et traîne les « s ». Le Capitaine Fantôme croit encore à son navire. Le Léviathan parle de son voisin. La Gorgone réclame ses `free`. Le Titan est las de porter du vide. La Chimère ne sait pas quelle tête mordra. Le Noyau parle en capitales, sauf quand il est réparé.

## État
Les huit zones sont dessinées, animées et intégrées : bugs, boss, décors de combat, carte et répliques.
