# Charte de la cartouche Python

Inspirations : **Arco** pour les décors et les personnages, **Primal Planet** pour les boss. La carte est en plein écran, dans le style des décors.

- **Décors et bugs (Arco)** : plein jour, aplats sans contour noir, falaises en marches, ciel en bandes, ombres colorées, touches horizontales.
- **Boss (Primal Planet)** : une bête géante et sombre, un petit œil jaune, du clair seulement là où il faut lire (visage, mains, accessoire). Planche de 300 px de haut au plus, sinon le jeu l'affiche à moitié taille (à mesurer avec `design/tests/tailles.mjs` : `ech` doit valoir 1). Un panneau de carte (`mN-deco4`) n'est jamais retourné. Passage libre entre les jambes.
- **Carte (même style que les décors)** : plateau de jungle en plein jour, trois teintes de sol (`tones`) et trois de roche (`roc`) par zone dans `src/art/tiles.ts` ; falaises en facettes, chemins ocre, marches de bois, pont de planches ; une zone jamais atteinte est sous la brume, portes cachées.
- **Une heure du jour par zone** : zone 1 matin bleu et vert, zone 2 soir corail et eau turquoise, zone 3 midi vert, zone 4 fin de journée dorée, zone 5 brume pâle, zone 6 matin mouillé, zone 7 plein soleil, zone 8 crépuscule violet.
- **Interface** : bleu pétrole à filet cyan ; la question et la réponse choisie sont blanches ; le rouge montre où on est. Les espaces du début de ligne sont montrés par des points.
- **Chaque animation rejoue l'erreur** du bug, et `mot` (dans `src/art/monsters.ts`) dit au joueur ce qu'il faut regarder.

Fichiers : outils `design/pixel/outils_py.py`, zone 1 `design/pixel/sprites_py.py`, zones 2 à 8 `sprites_py2.py` à `sprites_py8.py`, pièces communes `decors_py.py`, aperçu d'une zone `voir.sh`, carte `src/game/junglemap.ts`, habillage `body[data-skin='py']` dans `src/styles/skins.css`.

Contrôles : `design/tests/README.md` (`sols.mjs py`, `partie.mjs py:1-B`, `tailles.mjs py 1`, `questions.mjs py`).
