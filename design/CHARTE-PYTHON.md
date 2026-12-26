# Charte de la cartouche Python

Choix de Benj (2026-12-23) : **Arco** pour les décors et les personnages, **Primal Planet** pour les boss, **Everdeep Aurora** pour la carte. Le même jour, après l'essai de la zone 1, il a demandé la carte « comme pour les autres » : plein écran, dans le style des décors. Le cadre Everdeep est abandonné (copie dans `design/src-python-zone1.tar.gz`).

- **Décors et bugs (Arco)** : plein jour, aplats sans contour noir, falaises en marches, ciel en bandes, ombres colorées, touches horizontales.
- **Boss (Primal Planet)** : une bête géante et sombre, un petit œil jaune, du clair seulement là où il faut lire (visage, mains, accessoire). Planche de 300 px de haut au plus, sinon le jeu l'affiche à moitié taille (à mesurer avec `taillel.mjs` : `ech` doit valoir 1). Un panneau de carte (`mN-deco4`) n'est jamais retourné. Passage libre entre les jambes.
- **Carte (même style que les décors)** : plateau de jungle en plein jour, trois teintes de sol (`tones`) et trois de roche (`roc`) par zone dans `src/art/tiles.ts` ; falaises en facettes, chemins ocre, marches de bois, pont de planches ; une zone jamais atteinte est sous la brume, portes cachées.
- **Une heure du jour par zone** : zone 1 matin bleu et vert, zone 2 soir corail et eau turquoise, zone 3 midi vert, zone 4 fin de journée dorée, zone 5 brume pâle, zone 6 matin mouillé, zone 7 plein soleil, zone 8 crépuscule violet.
- **Interface** : bleu pétrole à filet cyan ; la question et la réponse choisie sont blanches ; le rouge montre où on est. Les espaces du début de ligne sont montrés par des points.
- **Chaque animation rejoue l'erreur** du bug, et `mot` (dans `src/art/monsters.ts`) dit au joueur ce qu'il faut regarder.

Fichiers : outils `design/pixel/outils_py.py`, zone 1 `design/pixel/sprites_py.py`, zones 2 à 8 `sprites_py2.py` à `sprites_py8.py`, pièces communes `decors_py.py`, aperçu d'une zone `voir.sh`, carte `src/game/junglemap.ts`, habillage `body[data-skin='py']` dans `src/styles/skins.css`.

Essai : `design/tests/essai-python.sh`, puis `GAME=file:///tmp/dq-test/jeu/index.html node zpy.mjs 1` (captures), `playpy.mjs py 1-B` (partie jouée), `taillel.mjs py 1` (taille du boss), `sweep.mjs py` (débordements ; la première tâche de chaque page cale, prévoir une zone de chauffe).
