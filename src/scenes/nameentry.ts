// Saisie du nom du héros, comme sur les cartouches d'antan.
import { director, type Scene } from '../engine/director';
import { input } from '../engine/input';
import { audio } from '../engine/audio';
import { el } from '../engine/util';
import { game } from '../game/state';
import { TitleBackdrop } from '../art/backdrops';
import { CartridgeScene } from './cartridge';

const MAX = 8;
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._'.split('');
const SPECIAL = ['ESPACE', 'EFFACER', 'OK'];

export class NameScene implements Scene {
  private bd = new TitleBackdrop();
  private name = '';
  private sel = 0;
  private keys: HTMLElement[] = [];
  private field!: HTMLElement;
  private pop: (() => void) | null = null;

  enter(): void {
    director.skin('titre');
    const w = el('div', { class: 'win name-win' });
    w.append(el('h2', { text: 'COMMENT T’APPELLES-TU, HÉROS ?' }));
    this.field = el('div', { class: 'name-field' });
    w.append(this.field);
    const grid = el('div', { class: 'letters' });
    const all = [...CHARS, ...SPECIAL];
    all.forEach((c, i) => {
      const k = el('div', { class: `k ${i >= CHARS.length ? 'wide' : ''}`, text: c });
      k.addEventListener('pointerenter', () => this.move(i));
      k.addEventListener('click', () => {
        this.move(i);
        this.press();
      });
      grid.append(k);
      this.keys.push(k);
    });
    w.append(grid);
    w.append(el('div', { class: 'name-help', text: 'Clavier ou flèches · 8 caractères maximum' }));
    director.root.append(w);
    this.render();
    this.pop = input.push((e) => {
      const cols = 13;
      const n = this.keys.length;
      if (e.action === 'left') this.move((this.sel - 1 + n) % n);
      else if (e.action === 'right') this.move((this.sel + 1) % n);
      else if (e.action === 'up') this.move(this.sel >= cols ? this.sel - cols : this.sel);
      else if (e.action === 'down') this.move(Math.min(n - 1, this.sel + cols));
      else if (e.action === 'confirm' && !e.repeat) this.press();
      else if (e.action === 'cancel') this.del();
      else if (e.action === 'key' && e.key.length === 1) {
        const c = e.key.toUpperCase();
        if (CHARS.includes(c) || c === ' ') {
          this.add(c);
          this.move(this.keys.length - 1, true);
        }
      }
    });
  }

  exit(): void {
    this.pop?.();
  }

  private move(i: number, silent = false): void {
    if (i === this.sel) return;
    this.sel = i;
    if (!silent) audio.sfx('cursor');
    this.render();
  }

  private add(c: string): void {
    if (this.name.length >= MAX) {
      audio.sfx('error');
      return;
    }
    if (c === ' ' && (!this.name || this.name.endsWith(' '))) return;
    this.name += c;
    audio.sfx('text');
    this.render();
  }

  private del(): void {
    if (!this.name) return;
    this.name = this.name.slice(0, -1);
    audio.sfx('cancel');
    this.render();
  }

  private press(): void {
    const k = this.keys[this.sel].textContent!;
    if (k === 'OK') return this.finish();
    if (k === 'EFFACER') return this.del();
    if (k === 'ESPACE') return this.add(' ');
    this.add(k);
  }

  private finish(): void {
    const name = this.name.trim() || 'HÉROS';
    audio.sfx('select');
    this.pop?.();
    this.pop = null;
    game.newGame(name);
    void director.go(new CartridgeScene(), { mode: 'new' });
  }

  private render(): void {
    this.field.innerHTML = '';
    for (let i = 0; i < MAX; i++) {
      this.field.append(el('span', { class: i === this.name.length ? 'cur' : '', text: this.name[i] ?? '' }));
    }
    this.keys.forEach((k, i) => k.classList.toggle('sel', i === this.sel));
  }

  update(_dt: number, t: number): void {
    this.bd.draw(director.bgx, t);
  }
}
