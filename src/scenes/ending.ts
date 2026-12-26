// Fin de la cartouche : discours final et générique façon années 90.
import type { LanguagePack } from '../content/types';
import { bgm, theme } from '../game/theme';
import { PACKS } from '../content';
import { director, type Scene } from '../engine/director';
import { audio } from '../engine/audio';
import { el, fmtTime, sleep } from '../engine/util';
import { game } from '../game/state';
import { Backdrop } from '../art/backdrops';
import { say, waitConfirm } from '../ui/widgets';
import { MapScene } from './worldmap';

export class EndingScene implements Scene {
  private bd!: Backdrop;

  enter(params: unknown): void {
    const pack = (params as { pack: LanguagePack }).pack;
    director.skin(pack.id);
    // l'épilogue se joue là où l'aventure s'achève : le décor de la dernière zone, sans son boss
    this.bd = new Backdrop(pack.zones[pack.zones.length - 1].biome);
    void this.run(pack);
  }

  private async run(pack: LanguagePack): Promise<void> {
    audio.music(bgm('ending'));
    await sleep(600);
    await say(pack.ending.map((t) => ({ text: t.replace('{name}', game.save.name), portrait: 'mentor' })));
    const s = game.save;
    const total = s.stats.correct + s.stats.wrong;
    const acc = total ? Math.round((s.stats.correct / total) * 100) : 0;
    const lines = [
      ['DEBUG QUEST', 'big'],
      [`CARTOUCHE ${pack.name} TERMINÉE`, 'gold'],
      ['', ''],
      [`HÉROS : ${s.name} · NIVEAU ${s.lvl}`, ''],
      [`RÉPONSES JUSTES : ${s.stats.correct} / ${total} (${acc} %)`, ''],
      [`MEILLEUR COMBO : x${s.stats.bestCombo}`, ''],
      [`TEMPS DE JEU : ${fmtTime(game.playTime())}`, ''],
      ['', ''],
      ['CONCEPTION, CODE, DESSINS & SYNTHÉ', 'dim'],
      ['Claude', ''],
      ['', ''],
      ['MUSIQUES ET BRUITAGES', 'dim'],
      ['Juhani Junkala (licence CC0)', ''],
      ['', ''],
      ['CARACTÈRES', 'dim'],
      ['Departure Mono (Helena Zhang) · IBM Plex Mono', ''],
      ['', ''],
      ...theme().credits.flatMap(([a, b]) => [[a, 'dim'], [b, ''], ['', '']]),
    ];
    const soon = PACKS.filter((p) => !p.available).map((p) => p.name);
    if (soon.length) lines.push(['PROCHAINES CARTOUCHES', 'dim'], [soon.join(' · '), 'gold'], ['', '']);
    lines.push(['MERCI D’AVOIR JOUÉ !', 'big']);
    // un voile sombre : le générique se lit sur tous les décors
    director.root.append(el('div', { class: 'voile' }));
    const roll = el('div', { class: 'credits' });
    for (const [t, c] of lines) roll.append(el('div', { class: `cr ${c}`, text: t || ' ' }));
    director.root.append(roll);
    await sleep(200);
    roll.classList.add('go');
    await sleep(23000);
    await waitConfirm();
    void director.go(new MapScene(), {});
  }

  update(dt: number, t: number): void {
    this.bd?.draw(director.bgx, dt, t);
  }
}
