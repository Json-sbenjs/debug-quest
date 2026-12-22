// Écran titre.
import { director, type Scene } from '../engine/director';
import { audio } from '../engine/audio';
import { bgm } from '../game/theme';
import { el, fmtTime, sleep } from '../engine/util';
import { game } from '../game/state';
import { TitleBackdrop } from '../art/backdrops';
import { heroSprite } from '../art/sprites';
import { MONSTER_BY_ID, monsterCanvas } from '../art/monsters';
import { ask, menu, overlay, waitConfirm } from '../ui/widgets';
import { NameScene } from './nameentry';
import { CartridgeScene } from './cartridge';
import { openOptions } from './pause';

const PARADE = ['typo', 'semicolon', 'offbyone', 'nullghost'];

export class TitleScene implements Scene {
  private bd = new TitleBackdrop();
  private wrap!: HTMLElement;

  enter(): void {
    this.wrap = el('div', { class: 'title-wrap' });
    this.wrap.append(
      el('div', { class: 'logo' }, [el('span', { class: 'l1', text: 'DEBUG' }), el('span', { class: 'l2', text: 'QUEST' })]),
      el('div', { class: 'tagline', text: '~ LA QUÊTE DU CODE ~' }),
    );
    const press = el('div', { class: 'press blink', text: 'APPUIE SUR ENTRÉE' });
    this.wrap.append(press);
    this.wrap.append(el('div', { class: 'title-foot', text: '© 2026 · UN RPG POUR APPRENDRE À CODER · CARTOUCHES : C++ ET C' }));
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
      if (k === 2) {
        const w = el('div', { class: 'win options-win' });
        overlay().append(w);
        await openOptions(w);
        w.remove();
      }
    }
  }

  update(_dt: number, t: number): void {
    const ctx = director.bgx;
    this.bd.draw(ctx, t);
    // Petite parade : les bugs poursuivent le héros… puis l'inverse (comme dans les vieux jeux d'arcade).
    const period = 16;
    const ph = t % period;
    const chase = ph < period / 2;
    const k = (ph % (period / 2)) / (period / 2);
    const span = 320 + 220;
    const bob = (i: number) => Math.round(Math.abs(Math.sin(t * 6 + i)) * -3);
    if (chase) {
      const hx = 320 + 20 - k * span;
      ctx.drawImage(heroSprite('left', Math.floor(t * 8) % 2 ? 1 : 0), Math.round(hx), 145 + bob(0));
      PARADE.forEach((id, i) => {
        const c = monsterCanvas(MONSTER_BY_ID[id]);
        ctx.drawImage(c, Math.round(hx + 30 + i * 36), 130 + bob(i + 1));
      });
    } else {
      const hx = -40 - 4 * 36 + k * span;
      PARADE.forEach((id, i) => {
        const c = monsterCanvas(MONSTER_BY_ID[id]);
        ctx.globalAlpha = Math.floor(t * 6) % 2 ? 1 : 0.75;
        ctx.drawImage(c, Math.round(hx + 40 + i * 36), 130 + bob(i + 1));
        ctx.globalAlpha = 1;
      });
      ctx.drawImage(heroSprite('right', Math.floor(t * 8) % 2 ? 1 : 0), Math.round(hx), 145 + bob(0));
    }
  }
}
