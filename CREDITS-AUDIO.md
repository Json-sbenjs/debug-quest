# Crédits audio

Sauf les dix musiques de la forge (cartouche Rust) et sept des treize musiques du ciel (cartouche JavaScript), voir plus bas, toutes les musiques et tous les bruitages enregistrés du jeu sont de **Juhani Junkala** (https://juhanijunkala.com/), publiés sous licence **CC0 1.0** (domaine public : utilisation libre, y compris commerciale, sans obligation de citer l’auteur — on le cite quand même, avec plaisir).

Le texte de licence fourni par l’auteur avec chaque pack (fichier `INFO.txt`) dit : *« These music tracks have been released under CC0 creative commons license. You can do anything you want with these tunes. »* (et *« These sound effects have been released under CC0 creative commons license. »* pour les bruitages).

Packs d’origine (publiés par l’auteur sur OpenGameArt.org, récupérés depuis des dépôts GitHub publics qui les redistribuent avec leur `INFO.txt`) :

| Pack | Source utilisée |
|---|---|
| JRPG Music Pack #1 [Exploration] | github.com/PacktPublishing/Game-Development-Patterns-with-Godot-4 |
| JRPG Music Pack #3 [Evil] | github.com/PacktPublishing/Game-Development-Patterns-with-Godot-4 |
| 4 Chiptunes (Adventure) — fichiers « Chiptune Adventures » | github.com/PacktPublishing/Game-Development-Patterns-with-Godot-4 |
| 5 Chiptunes (Action) — fichiers « Retro Game Music Pack » | github.com/excaliburjs/sample-tactics |
| The Essential Retro Video Game Sound Effects Collection [512 sounds] | github.com/Janitus/LUTProject |

Les fichiers ont été convertis pour le jeu : volume harmonisé (-17 LUFS pour les musiques), MP3 80 kb/s pour les musiques, WAV mono 22 kHz pour les bruitages (certains bruitages sont le mélange de deux ou trois sons du pack).

## Musiques (`src/audio/music/`)

| Fichier | Morceau d’origine | Utilisation |
|---|---|---|
| `title.mp3` | Juhani Junkala [Retro Game Music Pack] Title Screen | écran titre, nom du héros, choix de la cartouche |
| `victory.mp3` | Juhani Junkala [Retro Game Music Pack] Ending | écran de victoire, fin de la cartouche et crédits |
| `battle1.mp3` | Juhani Junkala [Retro Game Music Pack] Level 1 | combats (C++ zone 1 · C zone 2 · Python zones 1 et 6) |
| `battle2.mp3` | Juhani Junkala [Chiptune Adventures] 1. Stage 1 | combats (C++ zones 2 et 6 · C zones 1 et 6 · Python zone 2) |
| `battle3.mp3` | Juhani Junkala [Retro Game Music Pack] Level 2 | combats (C++ zones 3 et 7 · C zone 4 · Python zones 3 et 7) |
| `battle4.mp3` | Juhani Junkala [Chiptune Adventures] 2. Stage 2 | combats (C++ zone 4 · C zones 3 et 7 · Python zone 4) |
| `battle5.mp3` | Juhani Junkala [Retro Game Music Pack] Level 3 | combats (C++ zones 5 et 8 · C zones 5 et 8 · Python zones 5 et 8) |
| `boss.mp3` | Juhani Junkala [Chiptune Adventures] 3. Boss Fight | boss de zone (C++, C et Python) |
| `shop.mp3` | Juhani Junkala [Chiptune Adventures] 4. Stage Select | boutique des cinq cartouches |
| `grasslands.mp3` | Exploration1 - Grasslands | carte : Prairie des Bases (C++) · Récif des Fonctions (C) · Fleuve des Conditions (Python) |
| `military.mp3` | Exploration2 - Military Base | carte : Citadelle des Classes (C++) |
| `mines.mp3` | Exploration3 - Tha'el Mines | carte : Grottes des Pointeurs (C++) · Grottes du Tas (C) · Cascades des Exceptions (Python) · Salle des Moules (Rust) |
| `nights.mp3` | Exploration4 - Prairie Nights | carte : Forêt des Fonctions (C++) · Forêt de Varech (C) · Canopée des Listes (Python) |
| `sneaking.mp3` | Exploration5 - Sneaking Around | carte : Tour des Templates (C++) · Cité Engloutie (C) · Village des Dictionnaires (Python) |
| `tropical.mp3` | Exploration6 - Tropical Island | carte : Port des Conteneurs (C++) · Lagon de Printf (C) · Clairière des Variables (Python) |
| `evil.mp3` | Evil1 - Ancient Evil Awakens | carte : Volcan du C++ Moderne (C++) · Cheminées des Bits (C) |
| `catacombs.mp3` | Evil2 - Catacombs | carte : Épave des Pointeurs (C) · Ruines des Fonctions (Python) |
| `apocalypse.mp3` | Evil3 - Apocalypse | boss final (C++, C et Python) |
| `witch.mp3` | Evil4 - Witch's Lair | carte : Marais de l’Héritage (C++) · Temple des Objets (Python) |
| `whispers.mp3` | Evil5 - Whispers From Beyond | carte : Fosse du Noyau (C) · Sanctuaire du Zen (Python) |

### Musiques de la forge (cartouche Rust)

Dix morceaux publiés sur OpenGameArt.org sous licence **CC0 1.0** (licence lue sur chaque page le 26 décembre 2026). Même traitement que les autres (environ -17 LUFS, MP3 80 kb/s) ; « coupé » : la boucle a été recoupée sur un nombre entier de mesures.

| Fichier | Morceau d’origine | Auteur | Page | Utilisation (Rust) |
|---|---|---|---|---|
| `workshop.mp3` | Factory (coupé) | tamesu | https://opengameart.org/content/factory-0 | carte : Cour du Forgeron, Quai des Rebuts |
| `steelmill.mp3` | Abandoned Steel Mill (coupé) | Spring Spring | https://opengameart.org/content/abandoned-steel-mill | carte : Fonderie |
| `diamonds.mp3` | Mechanical Diamonds (coupé) | iamoneabe | https://opengameart.org/content/mechanical-diamonds | carte : Atelier des Prêts, Horloge des Durées |
| `gears.mp3` | 8-bit Mechanical Complex (coupé) | HydroGene | https://opengameart.org/content/8-bit-mechanical-complex | carte : Galerie des Engrenages |
| `terminal.mp3` | Bleak Terminal (coupé) | Ruskerdax | https://opengameart.org/content/bleak-terminal | carte : Cœur du Réacteur |
| `forge1.mp3` | Strange Factory | MintoDog | https://opengameart.org/content/strange-factory | combats : zones 1, 3 et 6 |
| `forge2.mp3` | Heavy Dungeon | MintoDog | https://opengameart.org/content/heavy-dungeon | combats : zones 2, 5 et 7 |
| `forge3.mp3` | Strange Factory (Climax) | MintoDog | https://opengameart.org/content/strange-factory | combats : zones 4 et 8 |
| `forgeboss.mp3` | Heavy Boss Battle 2 | MintoDog | https://opengameart.org/content/heavy-boss-battle-2 | boss de zone |
| `forgefinal.mp3` | Heavy Boss Battle 1 | MintoDog | https://opengameart.org/content/heavy-boss-battle-1 | boss final |

La Salle des Moules garde `mines.mp3`, et la boutique `shop.mp3`.

### Musiques du ciel (cartouche JavaScript)

Treize morceaux publiés sur OpenGameArt.org sous licence **CC0 1.0** (licence lue sur chaque page le 26 décembre 2026), préparés comme ceux de la forge.

| Fichier | Morceau d’origine | Auteur | Page | Utilisation (JavaScript) |
|---|---|---|---|---|
| `sunshine.mp3` | Town3 - Sunshine Coast | Juhani Junkala | https://opengameart.org/content/jrpg-pack-2-towns | carte : Îlots des Variables, et l’introduction |
| `hometown.mp3` | Town1 - Home Town | Juhani Junkala | https://opengameart.org/content/jrpg-pack-2-towns | carte : Moulins des Conditions |
| `airship.mp3` | Airship (15 Melodic RPG Chiptunes, n° 11) | Aureolus_Omicron | https://opengameart.org/content/15-melodic-rpg-chiptunes | carte : Ponts des Fonctions |
| `bazaar.mp3` | Town4 - Bazaar | Juhani Junkala | https://opengameart.org/content/jrpg-pack-2-towns | carte : Bazar des Tableaux |
| `childhood.mp3` | Calm2 - Childhood Friends | Juhani Junkala | https://opengameart.org/content/jrpg-pack-4-calm | carte : Phare des Objets |
| `steampunk.mp3` | Steampunk music (coupé) | bertsz | https://opengameart.org/content/steampunk-music | carte : Atelier des Prototypes |
| `army.mp3` | Action2 - Army Approaching | Juhani Junkala | https://opengameart.org/content/jrpg-pack-5-action | carte : Tempête des Callbacks |
| `clocktower.mp3` | Clocktower / Clockwise / Clockwork / Time Passing / Loop | KiluaBoy | https://opengameart.org/content/clocktower-clockwise-clockwork-time-passing-loop | carte : La Grande Horloge |
| `sky1.mp3` | Sky Blue Street | MintoDog | https://opengameart.org/content/sky-blue-street | combats : zones 1, 3 et 5 |
| `sky2.mp3` | 16-bit - Battle Theme I | HydroGene | https://opengameart.org/content/16-bit-battle-theme-i | combats : zones 2, 4 et 6 |
| `sky3.mp3` | Determined Pursuit | Emma_MA | https://opengameart.org/content/determined-pursuit-epic-orchestra-loop | combats : zones 7 et 8 |
| `skyboss.mp3` | Battle 1 (15 Melodic RPG Chiptunes, n° 13) | Aureolus_Omicron | https://opengameart.org/content/15-melodic-rpg-chiptunes | boss de zone |
| `skyfinal.mp3` | Epic Boss Battle | Juhani Junkala | https://opengameart.org/content/boss-battle-music | boss final |

La boutique garde `shop.mp3`.

## Bruitages (`src/audio/sfx/`)

| Fichier | Son(s) d’origine | Utilisation |
|---|---|---|
| `cursor.wav` | sfx_menu_move1.wav | déplacement dans les menus |
| `select.wav` | sfx_menu_select1.wav | validation |
| `cancel.wav` | sfx_sounds_pause1_out.wav | retour |
| `open.wav` | sfx_sounds_pause1_in.wav | ouverture d’une fenêtre |
| `error.wav` | sfx_sounds_error3.wav | action impossible |
| `hit.wav` | sfx_wpn_sword1.wav + sfx_damage_hit1.wav | attaque (bonne réponse) |
| `hit2.wav` | sfx_wpn_sword2.wav + sfx_damage_hit7.wav | attaque, variante |
| `crit.wav` | sfx_wpn_sword3.wav + sfx_sounds_impact11.wav + sfx_exp_short_hard12.wav | coup critique |
| `hurt.wav` | sfx_sounds_damage3.wav + sfx_damage_hit5.wav | le héros prend des dégâts |
| `heal.wav` | sfx_sounds_powerup2.wav | soin |
| `coin.wav` | sfx_coin_single2.wav | étoile gagnée |
| `buy.wav` | sfx_coin_double3.wav | achat |
| `levelup.wav` | sfx_sounds_fanfare1.wav | niveau supérieur |
| `victory.wav` | sfx_sounds_fanfare3.wav | victoire |
| `bosswin.wav` | sfx_sounds_fanfare2.wav + sfx_sounds_powerup12.wav | boss vaincu |
| `shield.wav` | sfx_sounds_interaction11.wav | protection |
| `appear.wav` | sfx_movement_portal1.wav | apparition d’un bug |
| `defeat.wav` | sfx_exp_short_soft1.wav | bug vaincu |
| `roar.wav` | sfx_exp_short_hard11.wav | arrivée d’un boss |
| `warp.wav` | sfx_movement_portal2.wav | entrée dans un niveau |
| `combo.wav` | sfx_sounds_powerup5.wav | combo |
| `thud.wav` | sfx_sounds_impact1.wav | ligne posée / cartouche insérée |
| `unlock.wav` | sfx_sounds_powerup9.wav | nouveau chemin ouvert |
| `death.wav` | sfx_deathscream_human2.wav + sfx_sound_shutdown1.wav | mort du héros |
| `gameover.wav` | sfx_sounds_negative1.wav | écran GAME OVER |

Le texte qui défile (lettre par lettre) et les pas sur la carte gardent le petit bruit du synthé maison, plus discret.

Dans les options, **BANDE-SON → SYNTHÉ MAISON** remet la musique chiptune et les bruitages générés par le jeu (code dans `src/engine/audio.ts` et `src/engine/music.ts`).
