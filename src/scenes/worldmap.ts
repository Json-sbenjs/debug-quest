// Carte du monde façon « Super Mario World » : on se déplace de nœud en nœud.
import type { LanguagePack } from '../content/types';
import { bgm, theme, zoneLabel } from '../game/theme';
import { director, type Scene } from '../engine/director';
import { input, type InputEv } from '../engine/input';
import { audio } from '../engine/audio';
import { clamp, el, sleep } from '../engine/util';
import { game } from '../game/state';
import { packById } from '../content';
import { buildNodes, renderMap, MAP_H, MAP_W, type MapLayers, type MapNode } from '../game/mapgen';
import { BIOMES, TILE, castleCanvas, shellShopCanvas, shopCanvas } from '../art/tiles';
import { Grid } from '../art/pixel';
import { heroSprite, type HeroDir } from '../art/sprites';
import { md, menu, overlay, say, toast } from '../ui/widgets';
import { showLesson } from './lesson';
import { BattleScene } from './battle';
import { openShop } from './shop';
import { openPause } from './pause';
import { TitleScene } from './title';

const DOTS = new Map<string, HTMLCanvasElement>();
function dot(color: string, big: boolean): HTMLCanvasElement {
  const key = color + big;
  let c = DOTS.get(key);
  if (c) return c;
  const g = new Grid(14, 12);
  g.ellipse(7, 6, big ? 6 : 5, big ? 5 : 4, 2);
  g.outline(1);
  g.shade(2, 3, 4, 1);
  const dark = '#140c1c';
  c = g.toCanvas(['', dark, color, shadeOf(color, 0.6), '#ffffff']);
  DOTS.set(key, c);
  return c;
}
function shadeOf(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export class MapScene implements Scene {
  private pack!: LanguagePack;
  private nodes: MapNode[] = [];
  private layers!: MapLayers;
  private reach: boolean[] = [];
  private cur = 0;
  private hx = 0;
  private hy = 0;
  private dir: HeroDir = 'down';
  private mv: { to: number; fx: number; fy: number; tx: number; ty: number; t: number; d: number } | null = null;
  private camX = 0;
  private camY = 0;
  private busy = false;
  private pop: (() => void) | null = null;
  private topL!: HTMLElement;
  private topR!: HTMLElement;
  private info!: HTMLElement;
  private zoneShown = -1;
  private walkT = 0;
  private mosaic = 0;
  private tmp = document.createElement('canvas');

  enter(params: unknown): void {
    const p = (params ?? {}) as { unlocked?: boolean; from?: number };
    this.pack = packById(game.lang);
    this.nodes = buildNodes(this.pack);
    this.computeReach();
    const prog = game.progress();
    this.cur = clamp(prog.pos, 0, this.nodes.length - 1);
    if (!this.reach[this.cur]) this.cur = 0;
    this.layers = renderMap(this.pack, this.nodes, (i) => this.reach[i]);
    const n = this.nodes[this.cur];
    this.hx = n.x * TILE + 8;
    this.hy = n.y * TILE + 8;
    this.camX = clamp(this.hx - 160, 0, MAP_W * TILE - 320);
    this.camY = clamp(this.hy - 90, 0, MAP_H * TILE - 180);
    this.buildUi();
    this.zoneShown = n.zone;
    this.updateInfo();
    this.zoneMusic(n.zone);
    this.pop = input.push((e) => this.onInput(e));
    if (p.unlocked) {
      setTimeout(() => {
        audio.sfx('unlock');
        toast('Nouveau chemin ouvert !');
      }, 600);
    }
    void this.zoneIntro();
  }

  exit(): void {
    this.pop?.();
  }

  /** Musique de la zone (chaque monde a la sienne) ; on prépare aussi celle de ses combats. */
  private zoneMusic(z: number): void {
    audio.music(bgm('map', z));
    audio.prefetch(bgm('battle', z));
  }

  private computeReach(): void {
    const prog = game.progress();
    this.reach = [];
    this.nodes.forEach((n, i) => {
      if (i === 0) {
        this.reach.push(true);
        return;
      }
      const prev = this.nodes[i - 1];
      const prevDone = prev.kind === 'shop' ? this.reach[i - 1] : !!prog.cleared[prev.level!.id];
      this.reach.push(this.reach[i - 1] && prevDone);
    });
  }

  // ---------------- Interface ----------------
  private buildUi(): void {
    this.topL = el('div', { class: 'win ui map-hud left' });
    this.topR = el('div', { class: 'win ui map-hud right' });
    this.info = el('div', { class: 'win map-info' });
    director.root.append(this.topL, this.topR, this.info);
    this.refreshHud();
  }

  private refreshHud(): void {
    const n = this.nodes[this.cur];
    const z = this.pack.zones[n.zone];
    this.topL.innerHTML = `<span class="zn">${zoneLabel(n.zone)}</span> ${z.name.toUpperCase()}`;
    const s = game.save;
    this.topR.innerHTML = `${s.name} <span class="cyan-t">NV ${s.lvl}</span> <i class="ico ico-heart"></i> ${s.hp}/${s.maxHp} <i class="ico ico-coin"></i> ${s.gold}`;
  }

  private updateInfo(): void {
    const n = this.nodes[this.cur];
    const prog = game.progress();
    let title: string;
    let desc: string;
    let stars = '';
    if (n.kind === 'shop') {
      title = theme().merchant.shop;
      desc = theme().merchant.shopDesc;
    } else {
      const L = n.level!;
      const st = prog.cleared[L.id] ?? 0;
      title = `${L.boss ? (n.final ? 'BOSS FINAL' : 'BOSS') : L.id} · ${L.name.toUpperCase()}`;
      stars = [0, 1, 2].map((i) => `<i class="ico ico-${i < st ? 'star' : 'starOff'}"></i>`).join('');
      desc = st ? (st < 3 ? 'Terminé. Rejoue sans faute pour décrocher 3 étoiles !' : 'Parfait : 3 étoiles !') : L.boss ? 'Un boss redoutable garde la sortie de la zone.' : 'Niveau inédit.';
    }
    this.info.innerHTML = `<div class="mi-title"><span>${title}</span><span class="mi-stars">${stars}</span></div><div class="mi-desc">${md(desc)}</div><div class="mi-keys"><span class="key">FLÈCHES</span> se déplacer · <span class="key">ENTRÉE</span> ${n.kind === 'shop' ? 'entrer' : 'jouer'} · <span class="key">ÉCHAP</span> menu</div>`;
    this.refreshHud();
  }

  // ---------------- Entrées ----------------
  private onInput(e: InputEv): void {
    if (this.busy || this.mv) return;
    if (e.action === 'up' || e.action === 'down' || e.action === 'left' || e.action === 'right') this.tryMove(e.action);
    else if (e.action === 'confirm' && !e.repeat) void this.enterNode();
    else if ((e.action === 'cancel' || e.action === 'items') && !e.repeat) void this.pause();
  }

  private tryMove(d: HeroDir): void {
    const c = this.nodes[this.cur];
    for (const j of [this.cur - 1, this.cur + 1]) {
      const n = this.nodes[j];
      if (!n) continue;
      const dd: HeroDir = n.x > c.x ? 'right' : n.x < c.x ? 'left' : n.y > c.y ? 'down' : 'up';
      if (dd !== d) continue;
      if (!this.reach[j]) {
        audio.sfx('error');
        toast('Bats ce niveau pour ouvrir le chemin !', 1400);
        return;
      }
      const tx = n.x * TILE + 8;
      const ty = n.y * TILE + 8;
      const dist = Math.abs(tx - this.hx) + Math.abs(ty - this.hy);
      this.mv = { to: j, fx: this.hx, fy: this.hy, tx, ty, t: 0, d: dist / 92 };
      this.dir = d;
      return;
    }
    this.dir = d;
  }

  private async zoneIntro(): Promise<void> {
    const n = this.nodes[this.cur];
    const prog = game.progress();
    const key = `zone:${n.zone}`;
    if (prog.lessons.includes(key)) return;
    this.busy = true;
    await sleep(500);
    this.banner(n.zone);
    await sleep(1300);
    await say([{ text: this.pack.zones[n.zone].intro, portrait: 'mentor' }]);
    prog.lessons.push(key);
    game.persist();
    this.busy = false;
  }

  private banner(z: number): void {
    const b = el('div', { class: 'banner-big', html: `${zoneLabel(z)}<small>${this.pack.zones[z].name.toUpperCase()}</small>` });
    overlay().append(b);
    audio.sfx('open');
    setTimeout(() => b.remove(), 1700);
  }

  private async enterNode(): Promise<void> {
    const n = this.nodes[this.cur];
    this.busy = true;
    if (n.kind === 'shop') {
      await openShop(n.zone);
      this.refreshHud();
      this.busy = false;
      return;
    }
    const L = n.level!;
    const prog = game.progress();
    const st = prog.cleared[L.id] ?? 0;
    const box = el('div', { class: 'win level-menu' });
    box.append(el('div', { class: 'lm-id ui', text: L.boss ? (n.final ? 'BOSS FINAL' : 'BOSS DE ZONE') : `NIVEAU ${L.id}` }));
    box.append(el('div', { class: 'lm-name ui', text: L.name.toUpperCase() }));
    box.append(el('div', { class: 'lm-stars', html: [0, 1, 2].map((i) => `<i class="ico x2 ico-${i < st ? 'star' : 'starOff'}"></i>`).join('') }));
    box.append(el('div', { class: 'lm-desc txt', html: `Objectif : <span class="gold-t">${L.goal} bonnes réponses</span><br><span class="dim">${L.questions.length} questions en réserve</span>` }));
    overlay().append(box);
    audio.sfx('open');
    const seen = prog.lessons.includes(L.id);
    const m = menu(box, [{ label: 'COMBATTRE' }, { label: seen ? 'REVOIR LA LEÇON' : 'LIRE LA LEÇON' }, { label: 'RETOUR' }], { cancel: true, cls: 'ui' });
    const k = await m.result;
    box.remove();
    if (k === 0 || k === 1) {
      if (k === 1 || !seen) {
        audio.music(bgm('lesson', n.zone));
        await showLesson(`${L.boss ? 'BOSS' : L.id} · ${L.name.toUpperCase()}`, L.lesson);
        if (!prog.lessons.includes(L.id)) prog.lessons.push(L.id);
        game.persist();
        audio.music(bgm('map', n.zone));
      }
      if (k === 0) {
        await this.toBattle(n);
        return;
      }
    }
    this.busy = false;
  }

  private async toBattle(n: MapNode): Promise<void> {
    audio.music(null);
    audio.sfx('warp');
    await director.flash(2);
    const t0 = performance.now();
    while (performance.now() - t0 < 420) {
      this.mosaic = 1 + ((performance.now() - t0) / 420) * 14;
      await sleep(16);
    }
    void director.go(new BattleScene(), { pack: this.pack, node: n }, { ms: 200 });
  }

  private async pause(): Promise<void> {
    this.busy = true;
    audio.sfx('open');
    const r = await openPause();
    this.refreshHud();
    this.busy = false;
    if (r === 'title') void director.go(new TitleScene());
  }

  // ---------------- Rendu ----------------
  update(dt: number, t: number): void {
    if (this.mv) {
      const m = this.mv;
      m.t += dt;
      const k = Math.min(1, m.t / Math.max(0.01, m.d));
      this.hx = m.fx + (m.tx - m.fx) * k;
      this.hy = m.fy + (m.ty - m.fy) * k;
      this.walkT += dt;
      if (k >= 1) {
        this.mv = null;
        this.cur = m.to;
        game.progress().pos = this.cur;
        this.updateInfo();
        const z = this.nodes[this.cur].zone;
        if (z !== this.zoneShown) {
          this.zoneShown = z;
          this.zoneMusic(z);
          void this.zoneIntroOrBanner();
        }
        audio.sfx('step');
      }
    }
    const tx = clamp(this.hx - 160, 0, MAP_W * TILE - 320);
    const ty = clamp(this.hy - 90, 0, MAP_H * TILE - 180);
    this.camX += (tx - this.camX) * Math.min(1, dt * 7);
    this.camY += (ty - this.camY) * Math.min(1, dt * 7);
    this.draw(t);
  }

  private async zoneIntroOrBanner(): Promise<void> {
    const prog = game.progress();
    const n = this.nodes[this.cur];
    if (!prog.lessons.includes(`zone:${n.zone}`)) await this.zoneIntro();
    else this.banner(n.zone);
  }

  private draw(t: number): void {
    const ctx = director.bgx;
    const cx = Math.round(this.camX);
    const cy = Math.round(this.camY);
    const f = Math.floor(t * 1.6) % 2;
    ctx.fillStyle = theme().map.water[0];
    ctx.fillRect(0, 0, 320, 180);
    ctx.drawImage(this.layers.liquid[f], -cx, -cy);
    ctx.drawImage(this.layers.ground, -cx, -cy);
    const prog = game.progress();
    for (const n of this.nodes) {
      const x = n.x * TILE - cx;
      const y = n.y * TILE - cy;
      if (x < -30 || y < -30 || x > 340 || y > 200) continue;
      const reach = this.reach[n.i];
      ctx.globalAlpha = reach ? 1 : 0.55;
      if (n.kind === 'shop') {
        ctx.drawImage(theme().map.shop === 'shell' ? shellShopCanvas() : shopCanvas(), x - 1, y - 6);
      } else if (n.boss) {
        const cleared = !!prog.cleared[n.level!.id];
        const color = cleared ? '#f8d040' : BIOMES[this.pack.zones[n.zone].biome].accent;
        ctx.drawImage(castleCanvas(color, n.final, theme().map.castle), x - 1, y - 11);
      } else {
        const st = prog.cleared[n.level!.id] ?? 0;
        const color = !reach ? '#7a7a92' : st >= 3 ? '#f8d040' : st ? '#3a9af0' : '#f04848';
        const big = reach && !st && Math.floor(t * 3) % 2 === 0;
        ctx.drawImage(dot(color, big), x + 1, y + 3);
      }
      ctx.globalAlpha = 1;
    }
    // héros
    const frame = this.mv ? (Math.floor(this.walkT * 8) % 2) + 1 : 0;
    const bob = this.mv ? 0 : Math.floor(t * 2) % 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(Math.round(this.hx - 5 - cx), Math.round(this.hy + 1 - cy), 10, 2);
    // devant la porte des châteaux, le héros descend un peu pour ne pas cacher le donjon
    const onCastle = !this.mv && this.nodes[this.cur]?.boss ? 5 : 0;
    ctx.drawImage(heroSprite(this.dir, frame, 1, theme().hero), Math.round(this.hx - 8 - cx), Math.round(this.hy - 14 - cy - bob + onCastle));
    // effet mosaïque avant combat
    if (this.mosaic > 1) {
      const s = Math.floor(this.mosaic);
      const w = Math.max(1, Math.floor(320 / s));
      const h = Math.max(1, Math.floor(180 / s));
      this.tmp.width = w;
      this.tmp.height = h;
      const tc = this.tmp.getContext('2d')!;
      tc.imageSmoothingEnabled = false;
      tc.drawImage(director.bg, 0, 0, w, h);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.tmp, 0, 0, w, h, 0, 0, 320, 180);
    }
  }
}
