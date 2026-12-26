// Choix de la cartouche (le langage à apprendre) + introduction de l'histoire.
import { director, type Scene } from '../engine/director';
import { bgm } from '../game/theme';
import { input } from '../engine/input';
import { audio } from '../engine/audio';
import { el, sleep } from '../engine/util';
import { game } from '../game/state';
import { PACKS } from '../content';
import { artImg } from '../art/px';
import { TitleBackdrop } from '../art/backdrops';
import { md, say, toast } from '../ui/widgets';
import { MapScene } from './worldmap';
import { TitleScene } from './title';

export class CartridgeScene implements Scene {
  private bd = new TitleBackdrop();
  private sel = 0;
  private carts: HTMLElement[] = [];
  private info!: HTMLElement;
  private pop: (() => void) | null = null;
  private mode: 'new' | 'continue' = 'new';
  private busy = false;

  enter(params: unknown): void {
    director.skin('titre');
    this.mode = ((params ?? {}) as { mode?: 'new' | 'continue' }).mode ?? 'new';
    const root = director.root;
    root.append(el('div', { class: 'cart-title', text: 'Choisis ta cartouche' }));
    root.append(el('div', { class: 'cart-sub txt', text: 'Chaque cartouche est un langage, avec son monde, son histoire, ses bugs et ses boss.' }));
    const row = el('div', { class: 'cart-row' });
    PACKS.forEach((p, i) => {
      const c = el('div', { class: `cart ${p.available ? '' : 'locked'}`, style: `--c:${p.color}` });
      c.append(p.available ? artImg(`commun/cart-${p.id}`, 260, 340) : artImg('commun/cart-vide', 130, 190), el('div', { class: 'cart-name', text: p.available ? p.title : `${p.name} · bientôt` }));
      c.addEventListener('pointerenter', () => this.move(i));
      c.addEventListener('click', () => {
        this.move(i);
        void this.choose();
      });
      row.append(c);
      this.carts.push(c);
    });
    root.append(row);
    this.info = el('div', { class: 'win cart-info' });
    root.append(this.info);
    this.render();
    audio.music(bgm('title'));
    this.pop = input.push((e) => {
      if (this.busy) return;
      if (e.action === 'left') this.move((this.sel - 1 + PACKS.length) % PACKS.length);
      else if (e.action === 'right') this.move((this.sel + 1) % PACKS.length);
      else if (e.action === 'confirm' && !e.repeat) void this.choose();
      else if (e.action === 'cancel' && !e.repeat) {
        audio.sfx('cancel');
        void director.go(new TitleScene());
      }
    });
  }

  exit(): void {
    this.pop?.();
  }

  private move(i: number): void {
    if (this.busy || i === this.sel) return;
    this.sel = i;
    audio.sfx('cursor');
    this.render();
  }

  private render(): void {
    this.carts.forEach((c, i) => c.classList.toggle('sel', i === this.sel));
    const p = PACKS[this.sel];
    const prog = game.save.langs[p.id];
    const levels = p.zones.flatMap((z) => z.levels);
    const done = prog ? levels.filter((l) => prog.cleared[l.id]).length : 0;
    this.info.innerHTML = `<h3>${p.name} · ${p.title}</h3><div class="txt">${md(p.subtitle)}</div>` +
      (p.available ? `<div class="txt dim" style="margin-top:8px">${p.zones.length} zones · ${levels.length} niveaux · progression ${done}/${levels.length}</div>` : '<div class="txt dim" style="margin-top:8px">Cette cartouche est encore en fabrication.</div>') +
      '<div class="txt dim" style="margin-top:10px"><span class="key">FLÈCHES</span> choisir · <span class="key">ENTRÉE</span> insérer · <span class="key">ÉCHAP</span> retour</div>';
  }

  private async choose(): Promise<void> {
    if (this.busy) return;
    const p = PACKS[this.sel];
    if (!p.available) {
      audio.sfx('error');
      toast('Cette cartouche arrive bientôt !');
      return;
    }
    this.busy = true;
    audio.sfx('select');
    const c = this.carts[this.sel];
    c.classList.add('insert');
    await sleep(650);
    audio.sfx('thud');
    director.shake();
    document.getElementById('crt')!.classList.add('flicker');
    await sleep(400);
    document.getElementById('crt')!.classList.remove('flicker');
    game.lang = p.id;
    const fresh = !game.save.langs[p.id];
    game.progress(p.id);
    game.persist();
    if (fresh || this.mode === 'new') {
      director.root.innerHTML = '';
      director.skin(p.id);
      audio.music(bgm('intro'));
      await sleep(300);
      await say(p.intro.map((t) => ({ text: t.replace('{name}', game.save.name), portrait: 'mentor' })));
    }
    void director.go(new MapScene(), {});
  }

  update(_dt: number, t: number): void {
    this.bd.draw(director.bgx, t);
  }
}
