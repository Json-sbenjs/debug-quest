# DEBUG QUEST — La quête du code

Un RPG pour **apprendre les langages de programmation**.
Chaque langage est une **cartouche**, avec son propre monde, son histoire, ses personnages, ses bugs et sa musique. Les cinq cartouches sont complètes :

| | **C++ — Le Royaume du C++** | **C — Les Abysses du Malloc** | **Rust — La Forge du Borrow Checker** | **Python — La Jungle de l’Indentation** | **JavaScript — Les Chroniques de l’Async** |
|---|---|---|---|---|---|
| Univers | Aventure terrestre : prairie, forêt, grottes, citadelle, marais, port, neige, volcan | Plongée sous-marine du lagon (−10 m) jusqu’à la Fosse du Noyau (−11 000 m) | Une nuit dans une forge, de la Cour du Forgeron au Cœur du Réacteur | Expédition dans la jungle, de la Clairière des Variables au Sanctuaire du Zen | Un voyage en plein ciel, d’île volante en île volante, des Îlots des Variables à la Grande Horloge |
| Héros | Héraut d’armes | Scaphandrier | Forgeron | Explorateur | Aviateur |
| Mentor | Professeur Coin, canard en plastique | Capitaine Octet, poulpe 8 bits | Maître Pince, crabe forgeron | Monty, python | Tic-Tac, chouette mécanique |
| Boutique | RAMette, barrette de 8 Go | Bernard, bernard-l’ermite | Escarbille | Coco, perroquet | Pépin, pigeon voyageur |
| Programme | bases, fonctions, pointeurs, classes, héritage, STL, templates, C++ moderne | printf et types, fonctions, pointeurs, tableaux et chaînes, malloc/free, structures et unions, bits, préprocesseur et comportements indéfinis | bases, possession, emprunts, structures et `Option`, erreurs et `Result`, traits et itérateurs, durées de vie, concurrence et `unsafe` | variables, conditions et boucles, listes et tuples, dictionnaires et ensembles, fonctions, exceptions et modules, objets, générateurs et décorateurs | variables et types, conditions et boucles, fonctions et fermetures, tableaux, objets, `this` et classes, callbacks et promesses, `async`/`await` et générateurs |
| Vérification | 290 questions compilées avec g++ | 290 questions compilées avec gcc + contrôle d’UB | 290 questions compilées avec rustc (édition 2024) | 290 questions exécutées avec python3 | 290 questions exécutées avec node |
| Style du code | — | **norme Epitech** (Coding Style C) | — | — | — |

Pour chaque cartouche :

- **8 zones**, **40 niveaux** dont 8 boss, avec une **leçon** du mentor avant chaque niveau
- **290 questions**, chacune **vérifiée par un vrai compilateur** (ou par l’interpréteur, pour Python et JavaScript) pour garantir la bonne réponse
- 6 types de défis : QCM, « qu’affiche ce programme ? », chasse au bug (clic sur la ligne),
  code à trous, lignes à remettre dans l’ordre, sortie exacte à taper
- Carte du monde, Bugdex, boutique, objets, combos, coups critiques, étoiles, niveaux d’expérience,
  sauvegarde automatique
- Une musique par monde, des musiques de combat, de boss et de boss final, et des bruitages pour tout :
  attaques, coups critiques, dégâts, apparition des bugs, mort du héros, menus…

Les dessins sont en **pixel art animé**, avec une direction artistique par cartouche : aplats francs en plein soleil pour le C++ (dans l’esprit de *Hyper Light Drifter*), créatures lumineuses dans le noir pour le C (dans l’esprit d’*ANIMAL WELL*), métal en fusion la nuit pour le Rust (dans l’esprit de *Noita*), jungle en plein jour pour le Python (dans l’esprit d’*Arco*, avec des boss à la *Primal Planet*), îles volantes et machines à ressorts pour le JavaScript (dans l’esprit de *Doloc Town*, avec des boss à la *Clockwork Ambrosia* et une carte à la *Cloudwright*). Les règles sont dans `design/CHARTE-CPP.md`, `CHARTE-C.md`, `CHARTE-RUST.md`, `CHARTE-PYTHON.md` et `CHARTE-JS.md`.

**Partie de test** (absente du jeu normal ; `npm run dev:test` l’ajoute au menu titre) : tout est terminé à 3 étoiles, 999 PV, objets au maximum, et les touches 1 à 8 changent de zone sur la carte. Elle est neuve à chaque lancement et ne touche pas à la vraie sauvegarde.

Pour le son, deux bandes-son au choix dans les options :
des **musiques et bruitages libres de droits** (licence CC0, de Juhani Junkala et, pour la forge du Rust et le ciel du JavaScript, d’autres musiciens cités dans `CREDITS-AUDIO.md`), ou le **synthé chiptune maison** généré par TypeScript.

---

## Lancer le jeu

### Option 1 : sans rien installer

Télécharge **[`debug-quest.html`](https://github.com/Json-sbenjs/debug-quest/releases/latest/download/debug-quest.html)** depuis la page des [versions](https://github.com/Json-sbenjs/debug-quest/releases/latest), puis ouvre-le dans ton navigateur (Chrome, Firefox, Edge…). C’est le jeu complet dans un seul fichier (environ 60 Mo, musiques comprises), qui marche même hors-ligne.

### Option 2 : en local avec Node.js (développement)

Il faut Node.js 20.19 ou plus récent (ou 22.12 et plus).

```bash
git clone https://github.com/Json-sbenjs/debug-quest.git
cd debug-quest
npm install
npm start          # ouvre http://localhost:5173
```

Autres commandes :

```bash
npm run dev:test       # le jeu avec la « PARTIE DE TEST » au menu titre (ou npm run start:test)
npm run build          # version de production dans dist/
npm run build:single   # un seul fichier HTML dans dist-single/index.html (à renommer debug-quest.html et à joindre à une Release GitHub)
npm run preview        # sert la version de production
npm run typecheck      # vérification TypeScript
npm run verify         # vérifie les 1 450 questions avec g++, gcc, rustc, python3 et node (voir plus bas)
npm run verify -- rs   # seulement la cartouche Rust
```

> La sauvegarde est stockée dans le navigateur (localStorage). Elle dépend de l’adresse :
> `localhost:5173` et le fichier `debug-quest.html` ont chacun leur propre sauvegarde.
> La progression est gardée séparément pour chaque cartouche (le niveau du héros et les octets sont partagés).

---

## Commandes

| Action | Clavier | Manette |
|---|---|---|
| Se déplacer / choisir | Flèches | Croix ou stick |
| Valider | Entrée ou Espace | A |
| Retour / menu | Échap | B / Start |
| Objets en combat | Tab | X / Y |
| Réponse rapide (QCM) | A, B, C, D | — |

La souris marche partout (clic sur les choix, sur les lignes de code, sur les boutons).

## Règles du combat

- Chaque **bonne réponse** est une attaque ; chaque **erreur**, le bug te mord (et la question reviendra plus tard).
- Réponds vite pour un **coup critique** (bonus d’XP et d’octets) ; enchaîne les bonnes réponses pour un **combo**.
- 0 erreur = ★★★, jusqu’à 2 erreurs = ★★, sinon ★. Rejoue les niveaux pour les 3 étoiles.
- Après chaque question, le mentor explique la réponse et le terminal affiche ce que le programme produit réellement.
- Objets (payés en **octets** à la boutique), avec leur nom dans chaque cartouche :

| Effet | C++ | C | Rust | Python | JavaScript |
|---|---|---|---|---|---|
| +20 PV | Café serré | Bulle d’oxygène | Seau d’eau froide | Noix de coco | Barbe à papa |
| Élimine des mauvaises réponses (ou les lignes innocentes) | Canard en plastique | Canard en plastique | Canard en fonte | Canard en plastique | Canard en plastique |
| Annule la prochaine attaque ennemie | Bloc try/catch | Coque blindée | Tablier de cuir | Bloc try/except | Parachute try/catch |
| Un indice sur la question | Page de doc | Page de man | Page du Livre | Appel à `help()` | `console.log()` |

---

## Son

Dans **Options** (écran titre ou menu pause, touche Échap) :

| Réglage | Effet |
|---|---|
| VOLUME GÉNÉRAL | volume de tout le jeu (10 crans, 0 = coupé) |
| MUSIQUE | volume de la musique de fond |
| EFFETS | volume des bruitages (un son de test joue à chaque cran) |
| BANDE-SON | **MUSIQUES LIBRES** (fichiers enregistrés) ou **SYNTHÉ MAISON** (chiptune générée par le jeu) |

Les réglages sont sauvegardés dans le navigateur.

Ce qu’on entend avec les musiques libres :

- écran titre et choix de la cartouche, puis une musique **par monde** sur la carte (elle change quand on passe d’une zone à l’autre et continue pendant les leçons) ;
- une musique de combat par zone, une musique de boss, et une musique spéciale pour le boss final ;
- la boutique, la victoire, la fin de la cartouche ;
- bruitages : attaque (bonne réponse), coup critique, dégâts subis, mort du héros, GAME OVER, apparition d’un bug, arrivée d’un boss, bug vaincu, soin, protection, pièces, achats, niveau supérieur, menus.

Les fichiers sont dans `src/audio/music/` (MP3) et `src/audio/sfx/` (WAV). Pour changer une musique, remplace le fichier en gardant son nom, ou modifie le choix par zone dans l’habillage de la cartouche (`theme.bgm` dans `src/content/<cartouche>/index.ts`). Si un fichier manque ou ne se lit pas, le jeu retombe tout seul sur le synthé. La liste complète des sons, avec leur origine et leur licence, est dans **`CREDITS-AUDIO.md`**.

---

## Garantie : chaque réponse est vérifiée par un vrai compilateur

`npm run verify` (il faut `g++`, `gcc`, `rustc`, `python3` et `node` : Linux, macOS ou WSL) compile et exécute **toutes** les questions :

- « Qu’affiche ce programme ? » / « Sortie exacte » : la sortie réelle doit être la bonne réponse, et aucune mauvaise réponse ne doit lui être identique.
- Code à trous : la bonne réponse doit compiler et afficher la sortie attendue ; chaque mauvais choix doit soit ne pas compiler, soit afficher autre chose, soit être un comportement indéfini détecté par les sanitizers.
- Chasse au bug : le code bogué doit échouer de la façon annoncée (erreur de compilation, ou AddressSanitizer / UBSan / LeakSanitizer) et la version corrigée doit afficher la sortie attendue.
- Lignes dans l’ordre : le programme reconstitué doit compiler et afficher la sortie attendue.

Pour la cartouche C, le contrôle est plus strict :

- compilation en `-std=c17` avec les erreurs de **gcc 14** (déclaration implicite de fonction, conversion entier ↔ pointeur, types de pointeurs incompatibles…), même avec un gcc plus ancien ;
- chaque programme « correct » est recompilé avec `-fsanitize=address,undefined` et `-Werror=format` : il ne doit contenir **aucun** comportement indéfini, ni aucun format `printf` faux, et doit garder la même sortie.

Pour le **Rust** (`src/content/rs/`) : `rustc --edition 2024`. Une chasse au bug annoncée « refusée » doit vraiment être refusée par le compilateur, et une chasse « panique » doit s’arrêter avec le code 101.

Pour le **Python** (`src/content/py/`) : `python3`. Chaque programme est exécuté deux fois, avec deux graines de hachage, pour qu’aucune réponse ne dépende de l’ordre d’un `set`.

Pour le **JavaScript** (`src/content/js/`) : `node`. Chaque programme est vraiment exécuté et sa sortie comparée à la réponse.

```bash
npm run verify               # les cinq cartouches
npm run verify -- c          # seulement la cartouche C
npm run verify -- cpp 3-2    # cartouche C++, questions du niveau 3-2
CC=clang NOSAN=1 npm run verify -- c      # recoupe les sorties avec clang (sans sanitizers)
STRICT=1 npm run verify -- cpp            # applique aussi le contrôle d’UB au C++
```

Les sorties ont été recoupées avec clang et clang++, et les cartouches C et C++ passent le contrôle d’UB. Quelques questions dépendent volontairement de la plateforme (taille d’un pointeur ou d’un `long`, ordre des octets little-endian, padding de gcc sur x86-64) : l’énoncé le précise toujours.

Les exemples des leçons qui montrent leur sortie dans le petit terminal sont vérifiés de la même façon.

### La cartouche C suit la norme Epitech

Tout le code C du jeu (questions, réponses et leçons) respecte le **Coding Style C d’Epitech** : une déclaration par ligne en tête de fonction puis une ligne vide, une instruction par ligne, pas de commentaire dans les fonctions (les sorties sont montrées dans le terminal des leçons), fonctions de 20 lignes au plus et nommées par un verbe (`calculer_somme`, `echanger`…), fonctions internes en `static`, `typedef` en `_t`, structures passées par pointeur, `(void)` pour les fonctions sans paramètre, `sizeof(x)` toujours parenthésé, directives du préprocesseur indentées.

Exceptions voulues :

- pas d’en-tête Epitech (C-G1) ni de découpage `.c` / `.h` (C-H1) : chaque extrait tient dans un seul fichier ;
- les identifiants restent en français ;
- quelques questions montrent **exprès** une construction interdite par la norme, parce qu’on la croisera dans du code existant (variable globale modifiable, `static` local, structure passée par valeur, opérateur virgule, `i++` au milieu d’une expression…) : l’explication le signale toujours par « hors norme Epitech ».

---

## Ajouter une cartouche (un nouveau langage)

Le moteur ne dépend d’aucun langage. Une cartouche est un objet `LanguagePack` (voir `src/content/types.ts`) :

1. Crée `src/content/go/` (par exemple) avec tes zones (copie la structure de `src/content/c/z1.ts`).
2. Chaque zone a un biome, une étiquette facultative (`tag`, ex. « −300 m »), 4 niveaux et 1 boss. Chaque niveau a une leçon (pages de texte et de code), un objectif (`goal`), des monstres et des questions.
3. Fournis une coloration syntaxique (`HighlightDef`), comme `C_HIGHLIGHT` dans `src/engine/highlight.ts`.
4. Donne-lui un **habillage** (`theme`) pour qu’elle ait sa propre histoire : mentor et marchand (`portrait` : `duck`, `ram`, `octo`, `crab`, `pince`, `escarbille`, `python`, `parrot`, `owl`, `pigeon` ; pour en ajouter un : `NPC_ART` dans `src/art/sprites.ts` et `WHO` dans `src/ui/widgets.ts`), style du héros, musiques (`bgm` : une piste par zone pour la carte et les combats, boss, boss final, boutique ; `music` : pistes du synthé), noms et icônes des objets, couleurs du liquide de la carte, style des châteaux et de la boutique, commande de compilation affichée dans le terminal, crédits et astuces de game over.
5. Ajoute tes monstres dans `src/art/monsters.ts` avec `pack: 'go'`, et leur dessin dans `src/art/px/go/<id>.png` (voir les chartes ; sans planche, un pixel art procédural prend le relais) : le Bugdex n’affiche que ceux de la cartouche en cours. 17 archétypes procéduraux sont disponibles (slime, fantôme, chauve-souris, insecte, ver, golem, crâne, œil, méduse, poisson, crabe, poisson-globe, baudroie, calmar, coquillage, raie, cristal).
6. Ajoute ta cartouche dans `src/content/index.ts`.

Le script `scripts/verify.ts` contient une chaîne de compilation par cartouche (`CHAINS`) : pour un autre langage, ajoute la tienne (par exemple appeler `go run`).

La carte du monde est prévue pour 8 zones de 5 niveaux (`src/game/mapgen.ts`, tableau `LAYOUT`). Chaque biome a son sol, ses décors (`src/art/tiles.ts`, dessinés par `src/game/pixelmap.ts`) et son décor de combat (`src/art/backdrops.ts`).

---

## Structure du projet

```
src/
  main.ts                 point d'entrée (+ outils de debug dans la console : window.dq)
  engine/                 boucle, scènes, entrées clavier/manette, moteur audio (fichiers + synthé), coloration
  audio/                  musiques (music/*.mp3) et bruitages (sfx/*.wav) libres de droits, voir CREDITS-AUDIO.md
  art/                    dessins : px/ (planches animées), px.ts (chargement et tracé), monstres, décors de combat, sols de la carte
  game/                   état et sauvegarde, cartes (pixelmap.ts, junglemap.ts pour Python, skymap.ts pour JavaScript), habillage (theme.ts)
  ui/                     fenêtres, dialogues machine à écrire, menus, vue de code
  scenes/                 titre, nom, cartouches, carte, combat, questions, leçons, boutique, pause, fin
  content/                cartouches : types, aides d'écriture, cpp/, c/, rs/, py/ et js/ (z1.ts … z8.ts dans chacun)
  styles/                 mise en page, et skins.css : l’habillage de chaque cartouche
design/
  CHARTE-*.md             règles graphiques de chaque cartouche
  pixel/                  scripts Python qui dessinent les planches de src/art/px
  tests/                  contrôles du jeu dans Chrome, voir design/tests/README.md
scripts/verify.ts         vérification des questions avec g++, gcc, rustc, python3 et node
dev/gallery.html          galerie de tous les sprites (npm start puis /dev/gallery.html)
```

### Redessiner une planche

Les images de `src/art/px/` sont produites par les scripts de `design/pixel/` (Python 3 ; `gcc` en plus pour la forge du Rust) :

```bash
cd design
python3 -m venv .venv && .venv/bin/pip install pillow numpy scipy fonttools brotli
cd pixel
../.venv/bin/python exporter.py ../../src/art/px js/js_index   # une planche (sans nom : toutes)
```

### Tester le jeu dans Chrome

`design/tests/` joue au vrai jeu dans Chrome : marche sur les cartes, combats, boutique, sauvegarde, débordements. Mode d’emploi : `design/tests/README.md`.

### Outils de debug (console du navigateur)

```js
dq.game.lang = 'c'               // choisit la cartouche : 'cpp', 'c', 'rs', 'py' ou 'js' (après une nouvelle partie)
dq.battle('3-B')                 // lance directement un niveau
dq.battle('1-1', 'c-1-1-d')      // … en commençant par une question précise
dq.unlockAll()                   // débloque tous les niveaux
dq.map()                         // retour à la carte
```

## Licence

Le code et les dessins sont sous licence **MIT**, voir `LICENSE`. Les musiques et bruitages (CC0) et les polices (SIL Open Font License) gardent leur propre licence.

## Crédits

- Code, dessins, synthé chiptune et contenu : Claude (Anthropic)
- Musiques et bruitages : **Juhani Junkala** (https://juhanijunkala.com/), licence CC0
- Musiques de la forge (Rust) : **MintoDog**, **tamesu**, **Spring Spring**, **iamoneabe**, **HydroGene** et **Ruskerdax**, licence CC0
- Musiques du ciel (JavaScript) : **Aureolus_Omicron**, **bertsz**, **KiluaBoy**, **MintoDog**, **HydroGene**, **Emma_MA** et **Juhani Junkala**, licence CC0
- Détail des sons, fichier par fichier : `CREDITS-AUDIO.md`
- Polices : *Departure Mono* (Helena Zhang) et *IBM Plex Mono* (IBM), sous licence SIL Open Font License
- Construit avec TypeScript et Vite
