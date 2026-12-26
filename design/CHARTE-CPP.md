# Charte — C++, Le Royaume du C++

**Idée : des aplats francs en plein soleil.** Tout est taillé en facettes, comme du papier découpé en pixels. Inspiration validée : *Hyper Light Drifter* (couleurs saturées, grandes silhouettes, héros minuscule), palette courte à la *Neverway*.
Pilote : `pilotes/pixel2-royaume.png`.

## Palette de la zone 1
| Rôle | Teintes |
|---|---|
| Ombres et interface | nuit `#1a1036`, prune `#43185e` |
| Danger, boss | magenta `#a01c5c`, rouge `#e8344e`, corail `#ff7a5c` |
| Lumière, choix du joueur | or `#ffc23c`, crème `#fff0c4` |
| Ciel et eau | `#0b5a72`, `#14a3a6`, `#5fd6c4` |
| Herbe | `#0f7a63`, `#2fb16c`, `#9be36a` |

## Palette de la zone 2 — Forêt des Fonctions, au couchant
| Rôle | Teintes |
|---|---|
| Troncs, ombres | nuit `#1c0f2e`, prune `#4a1848`, bordeaux `#8a2058` |
| Feuillage, ciel | rose `#d83c74`, saumon `#ff8878`, pêche `#ffc890`, crème `#fff2cc` |
| Mousse, sol | `#0e6e6c`, `#2cb090`, `#a8f4c8` |
| Portes allumées, étiquettes | jaune `#ffd84a` |

Motif de la zone : chaque tronc est une fonction, avec une porte allumée entre deux accolades. Les bugs prennent les couleurs absentes du décor (indigo, orange, bleu, pierre violette).

## Palettes des zones 3 à 8
Définies dans `design/pixel/outils_cpp.py`. Chaque zone a une heure et un motif ; les bugs prennent des couleurs qui tranchent sur le décor.

| Zone | Décor | Motif | Boss |
|---|---|---|---|
| 3 Grottes des Pointeurs | bleu roche, `#0c0e2c` → `#d0f0ff`, cristaux orange | panneaux qui donnent des adresses, dont `0x00` | Segfault : crâne en segments décalés, trognon (`core`) |
| 4 Citadelle des Classes | pierre lilas `#4a3a8c` → `#ece0ff`, ciel d'or | bannières `public`, `private`, `~` | Dragon Double Free : deux têtes, une caisse `*p` |
| 5 Marais de l'Héritage | brume acide `#24402c` → `#f8f0b0`, eau violette | noms de classes cloués aux arbres | Liche : moitié gauche détruite par `~Base()` |
| 6 Port des Conteneurs | mer turquoise `#0a2050` → `#b8f0f0`, quai sable | caisses numérotées, grue `v[i]` | Kraken : caisses et flèches `it` dans les bras |
| 7 Tour des Templates | nuit bleue `#141440` → `#ffffff`, aurore | tour en forme de T | Hydre : cou `<T>` coupé, une tête par type |
| 8 Volcan du C++ moderne | noir, rouge, or `#140614` → `#ffd444` | orgues de basalte `RAII`, `move` | Comportement Indéfini : magenta et cyan, absents partout ailleurs dans la zone |

## Règles
1. **Pas de contour, pas de dégradé, pas de lueur.** Un volume = 2 à 4 facettes de teintes voisines.
2. La lumière vient d'en haut à gauche ; le côté droit bascule vers le magenta ou la prune, jamais vers le noir.
3. Un sujet chaud sur un décor froid. Un sujet vert (Typolarve) porte des touches rouges et or.
4. Le décor a de petites touches horizontales, jamais d'aplat vide.
5. **Une étiquette porte son propre fond** (`pancarte`), sinon elle disparaît sur certains décors.
6. **Interface** : bloc nuit, barre épaisse en dessous, onglet prune. La réponse choisie devient or, sa lettre rouge, et sort du rang vers la gauche.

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
Le héros a toujours les pieds sur un sol visible : le décor, la butte du boss ou un rocher (`m-solN`). Pendant l'attaque, il avance sans décoller. Un bug réduit en haut à droite est posé sur une corniche (`m-corN`). Ces sols sont dans `design/pixel/sprites_cpp9.py`, un par zone.

## Ajouter ou retoucher un dessin
1. Écrire la fonction dans `design/pixel/sprites_cpp.py` (zone 1) ou `sprites_cppN.py` (zone N, pièces communes dans `outils_cpp.py`) et l'inscrire dans `G` : clé → (fonction, images par seconde, marge en bas). La clé d'un bug est son identifiant.
2. Depuis `design/pixel` : `../.venv/bin/python exporter.py ../../src/art/px cpp/<clé>` (sans clé : tout, en 35 s environ ; jamais deux exports en même temps, ils écrivent le même index). Demande pillow, numpy, scipy, fonttools, brotli.
3. `apercu.py ../../src/art/px planche.png cpp/<clé>` pour relire. Le jeu charge les planches tout seul ; un bug sans planche garde son ancien dessin.

## La voix du Professeur Coin
Il fait regarder la bête, puis nomme la faute : « Compte ses doigts. Recompte. Onze : elle a mis `<=` là où il fallait `<`. » Un seul « coin » par réplique, au plus. Il ne décrit que ce qu'on voit à l'écran.
RAMette oublie tout quand on coupe le courant. Le Roi Overflow est vaniteux et a peur d'un seul chiffre. Le Golem Stack Overflow parle bas pour ne pas réveiller les blocs du dessous.

## État
Les huit zones sont dessinées, animées et intégrées.
