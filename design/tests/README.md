# Tests dans Chrome

Ils ouvrent le vrai jeu dans Chrome, sans fenêtre, et jouent au clavier ou à la souris. Il faut Google Chrome et Node.js.

```bash
npm run build:single            # à la racine : construit dist-single/index.html, le fichier testé
cd design/tests
npm install                     # une seule fois
node fumee.mjs
```

- Autre fichier à tester : `GAME=file:///chemin/debug-quest.html node fumee.mjs` (les espaces s'écrivent `%20`).
- Chrome installé ailleurs : `CHROME=/chemin/vers/chrome node fumee.mjs`.
- Les captures et les mesures vont dans `design/tests/sorties/`, que git ignore.

Les cartouches s'appellent `cpp`, `c`, `rs`, `py` et `js`.

| Commande | Ce qu'elle contrôle |
|---|---|
| `node fumee.mjs` | un boss et la carte s'affichent dans chaque cartouche (rapide) |
| `node menu.mjs` | le choix des cartouches tient dans l'écran |
| `node marche.mjs` | les 44 étapes de chaque carte au clavier, et la musique de chaque zone |
| `node actions.mjs` | boutique, pause, objets, fuite, défaite, sauvegarde |
| `node souris.mjs` | menus et réponses à la souris, corniche des programmes longs |
| `node partie.mjs js:1-1 c:8-B` | joue ces niveaux jusqu'à la victoire |
| `node fin.mjs` | épilogue et générique de chaque cartouche |
| `node musique.mjs js` | les musiques se chargent et tournent en boucle |
| `node questions.mjs js` | aucune question ni explication ne déborde |
| `node questions-reste.mjs` | les questions que `questions.mjs` n'a pas vues (à lancer après lui, pour les cinq cartouches) |
| `node sols.mjs` | photographie chaque bug et chaque boss sur son sol |
| `node boss.mjs` | photographie chaque boss pendant sa première question |
| `node cartes.mjs` | image entière de chaque carte |
| `node tailles.mjs js 1 2 3` | taille des boss de ces zones : `ech` doit valoir 1 |

Pour un nouveau test, entrer dans le jeu avec `entrer()` de `lib.mjs`, qui passe par l'écran titre comme un joueur. Si on lance `dq.battle()` depuis l'écran titre, le menu titre reçoit encore les touches.
