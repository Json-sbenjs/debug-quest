// Chef d'orchestre des scènes : transitions, boucle de jeu, mise à l'échelle.
import { input } from './input';
import { sleep } from './util';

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
  game!: HTMLElement;
  private fx!: HTMLElement;
  private last = 0;
  private switching = false;

  init(): void {
    this.game = document.getElementById('game')!;
    this.root = document.getElementById('scene')!;
    this.bg = document.getElementById('bg') as HTMLCanvasElement;
    this.bgx = this.bg.getContext('2d')!;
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
    if (!this.switching) this.current?.update?.(dt, t / 1000);
    requestAnimationFrame((tt) => this.loop(tt));
  }

  async fade(to: number, ms = 260): Promise<void> {
    this.fx.style.background = '#000';
    this.fx.style.transition = `opacity ${ms}ms steps(6)`;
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
