// Chef d'orchestre des scènes : transitions, boucle de jeu, mise à l'échelle.
import { input } from './input';
import { sleep } from './util';
import { tickArt } from '../art/px';

export interface Scene {
  enter(params?: unknown): void | Promise<void>;
  exit?(): void;
  update?(dt: number, t: number): void;
}

class Director {
  current: Scene | null = null;
  root!: HTMLElement;
  bg!: HTMLCanvasElement;
  bgx!: CanvasRenderingContext2D;
  /** Pixels du fond par unité de dessin (le fond mesure 320 × 180 unités). */
  k = 4;
  game!: HTMLElement;
  private fx!: HTMLElement;
  private last = 0;
  private switching = false;

  init(): void {
    this.game = document.getElementById('game')!;
    this.root = document.getElementById('scene')!;
    this.bg = document.getElementById('bg') as HTMLCanvasElement;
    // fond en 1280 × 720, ou une fois et demie plus fin sur un grand écran
    const wide = Math.min(window.innerWidth / 1280, window.innerHeight / 720) * window.devicePixelRatio;
    this.k = wide > 1.15 ? 6 : 4;
    this.bg.width = 320 * this.k;
    this.bg.height = 180 * this.k;
    this.bgx = this.bg.getContext('2d')!;
    this.bgx.setTransform(this.k, 0, 0, this.k, 0, 0);
    this.bgx.imageSmoothingEnabled = false;
    this.fx = document.getElementById('fx')!;
    const fit = () => {
      const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
      this.game.style.setProperty('--scale', String(s));
      document.documentElement.style.setProperty('--scale', String(s));
    };
    window.addEventListener('resize', fit);
    fit();
    requestAnimationFrame((t) => this.loop(t));
  }

  private loop(t: number): void {
    const dt = Math.min(0.05, (t - (this.last || t)) / 1000);
    this.last = t;
    input.pollGamepad(t);
    tickArt(t / 1000);
    if (!this.switching) this.current?.update?.(dt, t / 1000);
    requestAnimationFrame((tt) => this.loop(tt));
  }

  async fade(to: number, ms = 260): Promise<void> {
    this.fx.style.background = '#000';
    this.fx.style.transition = `opacity ${ms}ms ease`;
    this.fx.style.opacity = String(to);
    await sleep(ms + 20);
  }

  async flash(times = 1, color = '#fff'): Promise<void> {
    for (let i = 0; i < times; i++) {
      this.fx.style.transition = 'none';
      this.fx.style.background = color;
      this.fx.style.opacity = '0.9';
      await sleep(60);
      this.fx.style.opacity = '0';
      await sleep(70);
    }
    this.fx.style.background = '#000';
  }

  shake(): void {
    this.game.classList.remove('shake');
    void this.game.offsetWidth;
    this.game.classList.add('shake');
    setTimeout(() => this.game.classList.remove('shake'), 400);
  }

  clearBg(color = '#000'): void {
    this.bgx.fillStyle = color;
    this.bgx.fillRect(0, 0, 320, 180);
  }

  /**
   * Habillage de l'interface : 'titre' (écrans communs), ou l'identifiant de la cartouche.
   * `night` : cartouche C sous 200 m, où il n'y a presque plus de lumière.
   */
  skin(name: string, night = false): void {
    document.body.dataset.skin = name;
    document.body.classList.toggle('nuit', night);
  }

  /** Change de scène avec un fondu au noir. */
  async go(scene: Scene, params?: unknown, opts: { fade?: boolean; ms?: number } = {}): Promise<void> {
    const fade = opts.fade ?? true;
    this.switching = true;
    if (fade) await this.fade(1, opts.ms ?? 260);
    this.current?.exit?.();
    this.root.innerHTML = '';
    document.getElementById('overlay')!.innerHTML = '';
    this.clearBg();
    this.current = scene;
    this.switching = false;
    // enter() ne doit pas être attendu : les scènes lancent leurs propres boucles asynchrones.
    Promise.resolve()
      .then(() => scene.enter(params))
      .catch((e) => console.error('[scene]', e));
    if (fade) {
      await sleep(40);
      await this.fade(0, opts.ms ?? 260);
    }
  }
}

export const director = new Director();
