# Crédits audio

Toutes les musiques et tous les bruitages enregistrés du jeu sont de **Juhani Junkala** (https://juhanijunkala.com/), publiés sous licence **CC0 1.0** (domaine public : utilisation libre, y compris commerciale, sans obligation de citer l’auteur — on le cite quand même, avec plaisir).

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
| `battle1.mp3` | Juhani Junkala [Retro Game Music Pack] Level 1 | combats (C++ zone 1 · C zone 2) |
| `battle2.mp3` | Juhani Junkala [Chiptune Adventures] 1. Stage 1 | combats (C++ zones 2 et 6 · C zones 1 et 6) |
| `battle3.mp3` | Juhani Junkala [Retro Game Music Pack] Level 2 | combats (C++ zones 3 et 7 · C zone 4) |
| `battle4.mp3` | Juhani Junkala [Chiptune Adventures] 2. Stage 2 | combats (C++ zone 4 · C zones 3 et 7) |
| `battle5.mp3` | Juhani Junkala [Retro Game Music Pack] Level 3 | combats (C++ zones 5 et 8 · C zones 5 et 8) |
| `boss.mp3` | Juhani Junkala [Chiptune Adventures] 3. Boss Fight | boss de zone |
| `shop.mp3` | Juhani Junkala [Chiptune Adventures] 4. Stage Select | boutique |
| `grasslands.mp3` | Exploration1 - Grasslands | carte : Prairie des Bases (C++) · Récif des Fonctions (C) |
| `military.mp3` | Exploration2 - Military Base | carte : Citadelle des Classes (C++) |
| `mines.mp3` | Exploration3 - Tha'el Mines | carte : Grottes des Pointeurs (C++) · Grottes du Tas (C) |
| `nights.mp3` | Exploration4 - Prairie Nights | carte : Forêt des Fonctions (C++) · Forêt de Varech (C) |
| `sneaking.mp3` | Exploration5 - Sneaking Around | carte : Tour des Templates (C++) · Cité Engloutie (C) |
| `tropical.mp3` | Exploration6 - Tropical Island | carte : Port des Conteneurs (C++) · Lagon de Printf (C) |
| `evil.mp3` | Evil1 - Ancient Evil Awakens | carte : Volcan du C++ Moderne (C++) · Cheminées des Bits (C) |
| `catacombs.mp3` | Evil2 - Catacombs | carte : Épave des Pointeurs (C) |
| `apocalypse.mp3` | Evil3 - Apocalypse | boss final des deux cartouches |
| `witch.mp3` | Evil4 - Witch's Lair | carte : Marais de l’Héritage (C++) |
| `whispers.mp3` | Evil5 - Whispers From Beyond | carte : Fosse du Noyau (C) |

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
