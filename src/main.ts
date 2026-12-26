// Point d'entrée de DEBUG QUEST.
import '@fontsource/departure-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './styles/base.css';
import './styles/scenes.css';
import './styles/battle.css';
import './styles/map.css';
import './styles/skins.css';
import { loadArt } from './art/px';
import { installIcons } from './art/sprites';
import { director } from './engine/director';
import { input } from './engine/input';
import { audio } from './engine/audio';
import { game } from './game/state';
import { TitleScene } from './scenes/title';
import { BattleScene } from './scenes/battle';
import { MapScene } from './scenes/worldmap';
import { packById } from './content';
import { buildNodes } from './game/mapgen';

game.loadSettings();
audio.setVolumes(game.settings.music, game.settings.sfx, game.settings.master);
audio.setSoundtrack(game.settings.soundtrack !== 'synth');
installIcons();
input.init();
input.onAnyInput = () => audio.unlock();
director.init();
document.getElementById('crt')!.classList.toggle('off', !game.settings.crt);
// Empêche le menu contextuel et la sélection accidentelle pendant le jeu.
window.addEventListener('contextmenu', (e) => e.preventDefault());

const start = () => void director.go(new TitleScene(), undefined, { fade: false });
// Polices et dessins sont chargés avant le premier écran : aucun saut de mise en page.
const FACES = ['22px "Departure Mono"', '16px "IBM Plex Mono"'];
void Promise.allSettled([loadArt(), ...FACES.map((f) => document.fonts.load(f, 'Éa'))]).then(start);

// Accès de débogage depuis la console : window.dq
(window as unknown as { dq: unknown }).dq = {
  game,
  director,
  audio,
  /** dq.battle('1-2') : saute directement dans un niveau. */
  battle(id: string, firstQuestion?: string) {
    const pack = packById(game.lang);
    const node = buildNodes(pack).find((n) => n.level?.id === id);
    BattleScene.debugFirst = firstQuestion ?? null;
    if (node) void director.go(new BattleScene(), { pack, node });
  },
  map() {
    void director.go(new MapScene(), {});
  },
  /** dq.unlockAll() : marque tous les niveaux comme terminés (1 étoile). */
  unlockAll() {
    const pack = packById(game.lang);
    const p = game.progress();
    for (const z of pack.zones) for (const l of z.levels) p.cleared[l.id] = p.cleared[l.id] ?? 1;
    game.persist();
  },
};
