# DEBUG QUEST — La quête du code

Un RPG rétro façon 16-bit pour **apprendre les langages de programmation**.
Chaque langage est une **cartouche**, avec son propre monde, son histoire, ses personnages, ses bugs et sa musique. Deux cartouches sont complètes :

| | **C++ — Le Royaume du C++** | **C — Les Abysses du Malloc** |
|---|---|---|
| Univers | Aventure terrestre : prairie, forêt, grottes, citadelle, marais, port, neige, volcan | Plongée sous-marine du lagon (−10 m) jusqu’à la Fosse du Noyau (−11 000 m) |
| Héros | Aventurier | Scaphandrier |
| Mentor | Professeur Coin, canard en plastique | Capitaine Octet, poulpe 8 bits |
| Boutique | RAMette, barrette de 8 Go | Bernard, bernard-l’ermite |
| Programme | bases, fonctions, pointeurs, classes, héritage, STL, templates, C++ moderne | printf et types, fonctions, pointeurs, tableaux et chaînes, malloc/free, structures et unions, bits, préprocesseur et comportements indéfinis |
| Bugs | 40 monstres terrestres | 40 créatures des abysses (méduses, poissons, crabes, baudroies…) |
| Vérification | 290 questions compilées avec g++ | 290 questions compilées avec gcc + contrôle d’UB |
| Style du code | — | **norme Epitech** (Coding Style C) |

Pour chaque cartouche :

- **8 zones**, **40 niveaux** dont 8 boss, avec une **leçon** du mentor avant chaque niveau
- **290 questions**, chacune **compilée et exécutée par un vrai compilateur** pour garantir la bonne réponse
- 6 types de défis : QCM, « qu’affiche ce programme ? », chasse au bug (clic sur la ligne),
  code à trous, lignes à remettre dans l’ordre, sortie exacte à taper
- Carte du monde, Bugdex, boutique, objets, combos, coups critiques, étoiles, niveaux d’expérience,
  sauvegarde automatique
- Une musique par monde, des musiques de combat, de boss et de boss final, et des bruitages pour tout :
  attaques, coups critiques, dégâts, apparition des bugs, mort du héros, menus…

Le pixel art est entièrement généré en code. Pour le son, deux bandes-son au choix dans les options :
des **musiques et bruitages libres de droits** (licence CC0, de Juhani Junkala), ou le **synthé chiptune maison** généré par TypeScript.

---

## Lancer le jeu

### Option 1 : sans rien installer

Ouvre **`debug-quest.html`** (à la racine de ce dossier) dans ton navigateur (Chrome, Firefox, Edge…). C’est le jeu complet dans un seul fichier, qui marche même hors-ligne.

### Option 2 : en local avec Node.js (développement)

Il faut Node.js 18 ou plus récent.

```bash
cd debug-quest
npm install
npm start          # ouvre http://localhost:5173
```

Autres commandes :

```bash
npm run build          # version de production dans dist/
npm run build:single   # un seul fichier HTML dans dist-single/index.html
npm run preview        # sert la version de production
npm run typecheck      # vérification TypeScript
npm run verify         # vérifie les 580 questions avec g++ et gcc (voir plus bas)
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

| Effet | C++ | C |
|---|---|---|
| +20 PV | Café serré | Bulle d’oxygène |
| Élimine des mauvaises réponses (ou les lignes innocentes) | Canard en plastique | Canard en plastique |
| Annule la prochaine attaque ennemie | Bloc try/catch | Coque blindée |
| Un indice sur la question | Page de doc | Page de man |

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

Les fichiers sont dans `src/audio/music/` (MP3) et `src/audio/sfx/` (WAV). Pour changer une musique, remplace le fichier en gardant son nom, ou modifie le choix par zone dans l’habillage de la cartouche (`theme.bgm` dans `src/content/cpp/index.ts` et `src/content/c/index.ts`). Si un fichier manque ou ne se lit pas, le jeu retombe tout seul sur le synthé. La liste complète des sons, avec leur origine et leur licence, est dans **`CREDITS-AUDIO.md`**.

---

## Garantie : chaque réponse est vérifiée par un vrai compilateur

`npm run verify` (il faut `g++` et `gcc` : Linux, macOS ou WSL) compile et exécute **toutes** les questions :

- « Qu’affiche ce programme ? » / « Sortie exacte » : la sortie réelle doit être la bonne réponse, et aucune mauvaise réponse ne doit lui être identique.
- Code à trous : la bonne réponse doit compiler et afficher la sortie attendue ; chaque mauvais choix doit soit ne pas compiler, soit afficher autre chose, soit être un comportement indéfini détecté par les sanitizers.
- Chasse au bug : le code bogué doit échouer de la façon annoncée (erreur de compilation, ou AddressSanitizer / UBSan / LeakSanitizer) et la version corrigée doit afficher la sortie attendue.
- Lignes dans l’ordre : le programme reconstitué doit compiler et afficher la sortie attendue.

Pour la cartouche C, le contrôle est plus strict :

- compilation en `-std=c17` avec les erreurs de **gcc 14** (déclaration implicite de fonction, conversion entier ↔ pointeur, types de pointeurs incompatibles…), même avec un gcc plus ancien ;
- chaque programme « correct » est recompilé avec `-fsanitize=address,undefined` et `-Werror=format` : il ne doit contenir **aucun** comportement indéfini, ni aucun format `printf` faux, et doit garder la même sortie.

```bash
npm run verify               # les deux cartouches
npm run verify -- c          # seulement la cartouche C
npm run verify -- cpp 3-2    # cartouche C++, questions du niveau 3-2
CC=clang NOSAN=1 npm run verify -- c      # recoupe les sorties avec clang (sans sanitizers)
STRICT=1 npm run verify -- cpp            # applique aussi le contrôle d’UB au C++
```

Les sorties ont été recoupées avec clang et clang++, et les deux cartouches passent le contrôle d’UB. Quelques questions dépendent volontairement de la plateforme (taille d’un pointeur ou d’un `long`, ordre des octets little-endian, padding de gcc sur x86-64) : l’énoncé le précise toujours.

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

1. Crée `src/content/python/` avec tes zones (copie la structure de `src/content/c/z1.ts`).
2. Chaque zone a un biome, une étiquette facultative (`tag`, ex. « -300 M »), 4 niveaux et 1 boss. Chaque niveau a une leçon (pages de texte et de code), un objectif (`goal`), des monstres et des questions.
3. Fournis une coloration syntaxique (`HighlightDef`), comme `C_HIGHLIGHT` dans `src/engine/highlight.ts`.
4. Donne-lui un **habillage** (`theme`) pour qu’elle ait sa propre histoire : mentor et marchand (`portrait` : `duck`, `ram`, `octo`, `crab`), style du héros, musiques (`bgm` : une piste par zone pour la carte et les combats, boss, boss final, boutique ; `music` : pistes du synthé), noms et icônes des objets, couleurs du liquide de la carte, style des châteaux et de la boutique, commande de compilation affichée dans le terminal, crédits et astuces de game over.
5. Ajoute tes monstres dans `src/art/monsters.ts` avec `pack: 'python'` : le Bugdex n’affiche que ceux de la cartouche en cours. 17 archétypes procéduraux sont disponibles (slime, fantôme, chauve-souris, insecte, ver, golem, crâne, œil, méduse, poisson, crabe, poisson-globe, baudroie, calmar, coquillage, raie, cristal).
6. Ajoute ta cartouche dans `src/content/index.ts` à la place de la cartouche « bientôt ».

Le script `scripts/verify.ts` contient une chaîne de compilation par cartouche (`CHAINS`) : pour un autre langage, ajoute la tienne (par exemple appeler `python3`).

La carte du monde est prévue pour 8 zones de 5 niveaux (`src/game/mapgen.ts`, tableau `LAYOUT`). Chaque biome a son sol, ses décors (`src/art/tiles.ts`) et son décor de combat (`src/art/backdrops.ts`).

---

## Structure du projet

```
src/
  main.ts                 point d'entrée (+ outils de debug dans la console : window.dq)
  engine/                 boucle, scènes, entrées clavier/manette, moteur audio (fichiers + synthé), coloration
  audio/                  musiques (music/*.mp3) et bruitages (sfx/*.wav) libres de droits, voir CREDITS-AUDIO.md
  art/                    pixel art en code : héros, mentors, monstres procéduraux, tuiles, décors
  game/                   état et sauvegarde, génération de la carte, habillage de la cartouche (theme.ts)
  ui/                     fenêtres, dialogues machine à écrire, menus, vue de code
  scenes/                 titre, nom, cartouches, carte, combat, questions, leçons, boutique, pause, fin
  content/                cartouches : types, aides d'écriture, C++ (cpp/z1.ts … z8.ts), C (c/z1.ts … z8.ts)
  styles/                 CSS rétro (fenêtres 9-slice, CRT, combat, carte)
  fonts/                  majuscules accentuées pleine hauteur pour Press Start 2P (À, É, Ê…)
scripts/verify.ts         vérification des questions avec g++ et gcc
scripts/make-accent-font.py  régénère src/fonts/ps2p-accents.woff (Python + fontTools)
dev/gallery.html          galerie de tous les sprites (npm start puis /dev/gallery.html)
```

### Outils de debug (console du navigateur)

```js
dq.game.lang = 'c'               // choisit la cartouche (après une nouvelle partie)
dq.battle('3-B')                 // lance directement un niveau
dq.battle('1-1', 'c-1-1-d')      // … en commençant par une question précise
dq.unlockAll()                   // débloque tous les niveaux
dq.map()                         // retour à la carte
```

## Crédits

- Code, pixel art, synthé chiptune et contenu : Claude (Anthropic)
- Musiques et bruitages : **Juhani Junkala** (https://juhanijunkala.com/), licence CC0 — détail fichier par fichier dans `CREDITS-AUDIO.md`
- Polices : *Press Start 2P* (CodeMan38) et *VT323* (Peter Hull), sous licence SIL Open Font License
- Construit avec TypeScript et Vite
