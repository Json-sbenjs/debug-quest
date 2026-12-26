// Écran titre.
import { director, type Scene } from '../engine/director';
import { audio } from '../engine/audio';
import { bgm } from '../game/theme';
import { el, fmtTime, sleep } from '../engine/util';
import { game } from '../game/state';
import { PACKS } from '../content';
import { MONSTERS } from '../art/monsters';
import { TitleBackdrop } from '../art/backdrops';
import { artImg } from '../art/px';
import { ask, menu, overlay, waitConfirm } from '../ui/widgets';
import { NameScene } from './nameentry';
import { CartridgeScene } from './cartridge';
import { openOptions } from './pause';

/** « Partie de test » au menu : seulement avec `npm run dev:test`, jamais dans le jeu livré. */
const MODE_TEST = import.meta.env.MODE === 'test';

export class TitleScene implements Scene {
  private bd = new TitleBackdrop();
  private wrap!: HTMLElement;

  enter(): void {
    director.skin('titre');
    this.wrap = el('div', { class: 'title-wrap' });
    this.wrap.append(
      el('div', { class: 'logo' }, [artImg('commun/logo', 640, 340)]),
    );
    const press = el('div', { class: 'press blink', text: 'Appuie sur ENTRÉE' });
    this.wrap.append(press);
    this.wrap.append(el('div', { class: 'title-foot', text: '© 2026 · un RPG pour apprendre à coder · cartouches C++, C, Rust, Python et JS' }));
    director.root.append(this.wrap);
    if (audio.ctx) audio.music(bgm('title'));
    void this.run(press);
  }

  private async run(press: HTMLElement): Promise<void> {
    await sleep(500);
    await waitConfirm();
    audio.unlock();
    audio.music(bgm('title'));
    audio.sfx('select');
    press.remove();
    await this.mainMenu();
  }

  private async mainMenu(): Promise<void> {
    for (;;) {
      const has = game.hasSave();
      const box = el('div', { class: 'win title-menu' });
      this.wrap.append(box);
      const m = menu(box, [
        { label: 'NOUVELLE PARTIE' },
        { label: 'CONTINUER', disabled: !has },
        { label: 'OPTIONS' },
        ...(MODE_TEST ? [{ label: 'PARTIE DE TEST' }] : []),
      ], { start: has ? 1 : 0, cls: 'ui' });
      if (has) {
        const s = game.peek();
        if (s) box.append(el('div', { class: 'save-peek', text: `${s.name} · NV ${s.lvl} · ${fmtTime(s.stats.playMs)}` }));
      }
      const k = await m.result;
      box.remove();
      if (k === 0) {
        if (has && !(await ask('Une sauvegarde existe déjà. L’écraser ?', 'ÉCRASER', 'ANNULER'))) continue;
        void director.go(new NameScene());
        return;
      }
      if (k === 1) {
        game.load();
        void director.go(new CartridgeScene(), { mode: 'continue' });
        return;
      }
      if (MODE_TEST && k === 3) {
        const ids = (p: (typeof PACKS)[number]) => p.zones.flatMap((z) => z.levels.map((l) => l.id));
        game.testGame(
          Object.fromEntries(PACKS.map((p) => [p.id, ids(p)])),
          Object.fromEntries(PACKS.map((p) => [p.id, p.zones.length])),
          MONSTERS.map((m) => m.id),
        );
        void director.go(new CartridgeScene(), { mode: 'continue' });
        return;
      }
      if (k === 2) {
        const w = el('div', { class: 'win options-win' });
        overlay().append(w);
        await openOptions(w);
        w.remove();
      }
    }
  }

  update(_dt: number, t: number): void {
    this.bd.draw(director.bgx, t, true);
  }
}
