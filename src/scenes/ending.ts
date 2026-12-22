// Fin de la cartouche : discours final et générique façon années 90.
import type { LanguagePack } from '../content/types';
import { bgm, theme } from '../game/theme';
import { PACKS } from '../content';
import { director, type Scene } from '../engine/director';
import { audio } from '../engine/audio';
import { el, fmtTime, sleep } from '../engine/util';
import { game } from '../game/state';
import { TitleBackdrop } from '../art/backdrops';
import { say, waitConfirm } from '../ui/widgets';
import { MapScene } from './worldmap';

export class EndingScene implements Scene {
  private bd = new TitleBackdrop();

  enter(params: unknown): void {
    const pack = (params as { pack: LanguagePack }).pack;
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
      ['CONCEPTION, CODE, PIXEL ART & SYNTHÉ', 'dim'],
      ['Claude', ''],
      ['', ''],
      ['MUSIQUES ET BRUITAGES', 'dim'],
      ['Juhani Junkala (licence CC0)', ''],
      ['', ''],
      ...theme().credits.flatMap(([a, b]) => [[a, 'dim'], [b, ''], ['', '']]),
    ];
    const soon = PACKS.filter((p) => !p.available).map((p) => p.name);
    if (soon.length) lines.push(['PROCHAINES CARTOUCHES', 'dim'], [soon.join(' · '), 'gold'], ['', '']);
    lines.push(['MERCI D’AVOIR JOUÉ !', 'big']);
    const roll = el('div', { class: 'credits' });
    for (const [t, c] of lines) roll.append(el('div', { class: `cr ${c}`, text: t || ' ' }));
    director.root.append(roll);
    await sleep(200);
    roll.classList.add('go');
    await sleep(23000);
    await waitConfirm();
    void director.go(new MapScene(), {});
  }

  update(_dt: number, t: number): void {
    this.bd.draw(director.bgx, t);
  }
}
