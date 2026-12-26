# Charte de la cartouche JavaScript

Choix de Benj (2026-12-26) : **Doloc Town** pour les décors de combat et les personnages, **Clockwork Ambrosia** pour les boss, **Cloudwright** pour la carte. Les bugs de base suivent aussi Doloc Town (proposition de Claude, à valider avec les pilotes).

**Idée proposée : le contour, c'est le nom ; la couleur, c'est la valeur.** `undefined` = contour vide en tirets ; promesse en attente = pointillés, tenue = remplie, rejetée = fissurée ; le Seigneur Undefined efface les couleurs.

- **Décors, bugs, personnages (Doloc)** : aplats, une ombre en bas à droite, un liseré clair, contour prune `#2a2030` (2 px pour les bugs, 1 px pour le décor) ; ciel turquoise passé, gros nuages gris-crème, tôle rouillée, herbe citron en lames, terre prune.
- **Boss (Clockwork Ambrosia)** : métal brillant à cinq tons, cerclé d'or, contour nuit `#141022`, salle bleu nuit ; nettement plus grands que les bugs, 300 px de haut au plus.
- **Carte (Cloudwright)** : une île volante par zone, vue de haut, falaise de pierres qui se perd en bleu, câbles et nacelles entre les îles, mer de nuages.
- **Interface** : code sur fond prune à onglet jaune ; question et réponses sur plaques crème rivetées ; réponse choisie rose grange `#d84c64`.
- Chaque animation rejoue l'erreur du bug.

Pilotes : `design/pixel/iles.py` (outils, décor, bugs, interface), `iles_boss.py`, `iles_carte.py` ; images `design/pilotes/pilote-js-{pie,nuage,boss,carte}` (.png et .gif).

## Dans le jeu (zone 1 faite le 2026-12-26)

- **Validé par Benj** : style des bugs, du boss et de la carte (« parfait, c'est magnifique »).
- Dessins : `design/pixel/sprites_js.py` (zone 1, personnages, objets, carte), puis un `sprites_jsN.py` par zone. Export : `exporter.py ../../src/art/px js/<clé>…`.
- **Sol** : les bugs ont les pieds à y = 300 dans la toile ; le décor est décalé pour un sol à 331, la salle du boss à 340 (`B.salle(22)`, `decor_ilots(f, 31)`).
- **Tailles** : un bug ou un boss fait 300 px de large au plus, un boss 300 px de haut au plus (sinon il s'affiche à moitié taille) ; un personnage de dialogue 140 px de haut au plus.
- **Deux décors par zone** : `d-…` pour les bugs, une salle à part pour le boss (`NEUFS` reçoit `boss`, dans `src/art/backdrops.ts`).
- **Boss sur la carte** : dessiné exprès en petit (`m_bossN`), jamais le grand dessin rétréci : Benj l’a trouvé flou.
- **Menu** : cartouches de 112 px de large (cinq tiennent) ; sous-titre du langage sur deux lignes au plus. Contrôle : `design/tests/menu.mjs`.
- **Carte** : `src/game/skymap.ts`. Une image `js/ileN` par île ; décor de l'île dans `garnirN(im, m, s)` ; détails animés dans `VIE`, ruisseaux à franchir dans `PONTS`. Entre deux îles, le héros voyage en nacelle.

## Zones 2 à 8 (faites le 2026-12-26)
| Zone | Lieu | Bugs | Boss et sa salle |
|---|---|---|---|
| 2 | champs de blé, moulins | girouette, brume, ballon, tourbillon | moulin aux trappes `case`, grande lucarne ronde |
| 3 | viaducs, cascades | pigeon, éclair, nuée, coucou | troll-grue, ogive et crochets |
| 4 | bazar au crépuscule | lanterne, ibis, automate, dragon | illusionniste à quatre bras, tentures et lune |
| 5 | phare au matin | mouette, crochet, nuage JSON, chaîne | gardien sans visage, optique du phare |
| 6 | usines de cuivre | robot, engrenage, presse, aigle | roi démonté, engrenages |
| 7 | nuit d'orage | éclair, sablier, bulle, nuage | cyclone d'anneaux, bobines |
| 8 | Grande Horloge à l'aube | pendule, spirale, hydre, coucou | armure couronnée d'une horloge, dos du cadran |

- **Taille** : boss ≤ 300 px de large et **≤ 302 px de haut**, bugs ≤ 280 px de haut ; au-delà, le jeu les affiche à moitié. Contrôle : `taillel.mjs js 1 … 8`, `ech` doit valoir 1.
- **Place vide** (`trou`) : fond prune à demi transparent sous les tirets, sinon elle se perd sur les ciels clairs.
- Les étiquettes ne passent jamais devant un visage.
- `exporter.py` a un verrou : plusieurs exports peuvent tourner en même temps.
