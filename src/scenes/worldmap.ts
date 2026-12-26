// Carte du monde façon « Super Mario World » : on se déplace de nœud en nœud.
import type { LanguagePack } from '../content/types';
import { enNacelle, skyLife } from '../game/skymap';
import { bgm, theme, zoneLabel } from '../game/theme';
import { director, type Scene } from '../engine/director';
import { input, type InputEv } from '../engine/input';
import { audio } from '../engine/audio';
import { clamp, el, sleep } from '../engine/util';
import { game } from '../game/state';
import { packById } from '../content';
import { buildNodes, MAP_H, MAP_W, type MapNode } from '../game/mapgen';
import { MAP_PX, renderMap } from '../game/pixelmap';
import { TILE } from '../art/tiles';
import { drawArt, hasArt } from '../art/px';
import { md, menu, overlay, say, toast } from '../ui/widgets';
import { showLesson } from './lesson';
import { BattleScene } from './battle';
import { openShop } from './shop';
import { openPause } from './pause';
import { TitleScene } from './title';

/** Chiffres du haut du clavier, avec ou sans Maj (claviers AZERTY français et belge). */
const CHIFFRES = ['1&', '2é', '3"', "4'", '5(', '6-§', '7è', '8_!'];

type HeroDir = 'down' | 'up' | 'left' | 'right';

export class MapScene implements Scene {
  private pack!: LanguagePack;
  private nodes: MapNode[] = [];
  private layer!: HTMLCanvasElement;
  private reach: boolean[] = [];
  private cur = 0;
  private hx = 0;
  private hy = 0;
  private left = false;
  private mv: { to: number; fx: number; fy: number; tx: number; ty: number; t: number; d: number } | null = null;
  private camX = 0;
  private camY = 0;
  private busy = false;
  private pop: (() => void) | null = null;
  private topL!: HTMLElement;
  private topR!: HTMLElement;
  /** Zones dont au moins un niveau est ouvert. */
  private vues = new Set<number>();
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
    this.vues = new Set(this.nodes.filter((m) => this.reach[m.i]).map((m) => m.zone));
    this.layer = renderMap(this.pack, this.nodes, (i) => this.reach[i]);
    director.skin(this.pack.id);
    const n = this.nodes[this.cur];
    this.hx = n.x * TILE + 8;
    this.hy = n.y * TILE + 8;
    [this.camX, this.camY] = this.cible();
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
    this.topL.innerHTML = `<span class="zn">${zoneLabel(n.zone)}</span> ${z.name}`;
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
      title = `${L.boss ? (n.final ? 'BOSS FINAL' : 'BOSS') : L.id} · ${L.name}`;
      stars = [0, 1, 2].map((i) => `<i class="ico ico-${i < st ? 'star' : 'starOff'}"></i>`).join('');
      desc = st ? (st < 3 ? 'Terminé. Rejoue sans faute pour décrocher 3 étoiles !' : 'Parfait : 3 étoiles !') : L.boss ? 'Un boss redoutable garde la sortie de la zone.' : 'Niveau inédit.';
    }
    this.info.innerHTML = `<div class="mi-title"><span>${title}</span><span class="mi-stars">${stars}</span></div><div class="mi-desc">${md(desc)}</div><div class="mi-keys"><span class="key">FLÈCHES</span> se déplacer · <span class="key">ENTRÉE</span> ${n.kind === 'shop' ? 'entrer' : 'jouer'} · <span class="key">ÉCHAP</span> menu${game.test ? ' · <span class="key">1</span> à <span class="key">8</span> changer de zone' : ''}</div>`;
    this.refreshHud();
  }

  // ---------------- Entrées ----------------
  private onInput(e: InputEv): void {
    if (this.busy || this.mv) return;
    if (e.action === 'up' || e.action === 'down' || e.action === 'left' || e.action === 'right') this.tryMove(e.action);
    else if (e.action === 'confirm' && !e.repeat) void this.enterNode();
    else if ((e.action === 'cancel' || e.action === 'items') && !e.repeat) void this.pause();
    else if (game.test && e.action === 'key' && !e.repeat) this.jump(CHIFFRES.findIndex((c) => c.includes(e.key)));
  }

  /** Partie de test : saut direct au premier niveau d'une zone. */
  private jump(z: number): void {
    const i = this.nodes.findIndex((n) => n.zone === z && n.kind === 'level');
    if (z < 0 || i < 0) return;
    const n = this.nodes[i];
    this.cur = i;
    this.hx = n.x * TILE + 8;
    this.hy = n.y * TILE + 8;
    [this.camX, this.camY] = this.cible();
    game.progress().pos = i;
    this.zoneShown = z;
    this.updateInfo();
    this.zoneMusic(z);
    this.banner(z);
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
      if (d === 'left' || d === 'right') this.left = d === 'left';
      return;
    }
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
    const b = el('div', { class: 'banner-big', html: `${zoneLabel(z)}<small>${this.pack.zones[z].name}</small>` });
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
    box.append(el('div', { class: 'lm-name', text: L.name }));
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
        await showLesson(`${L.boss ? 'BOSS' : L.id} · ${L.name}`, L.lesson);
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
  /** Où la caméra veut aller : le héros au milieu de l'écran, sans sortir de la carte. */
  private cible(): [number, number] {
    return [clamp(this.hx - 160, 0, MAP_W * TILE - 320), clamp(this.hy - 90, 0, MAP_H * TILE - 180)];
  }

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
    const [tx, ty] = this.cible();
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
    // caméra calée sur la grille de pixels : la carte et les figurines glissent ensemble
    const cx = Math.round(this.camX * MAP_PX) / MAP_PX;
    const cy = Math.round(this.camY * MAP_PX) / MAP_PX;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.layer, cx * MAP_PX, cy * MAP_PX, 320 * MAP_PX, 180 * MAP_PX, 0, 0, 320, 180);
    const sea = this.pack.id === 'c';
    const forge = this.pack.id === 'rs';
    const jungle = this.pack.id === 'py';
    const ciel = this.pack.id === 'js';
    if (ciel) skyLife(ctx, t, cx, cy, this.vues);
    const prog = game.progress();
    for (const n of this.nodes) {
      const x = n.x * TILE + 8 - cx;
      const y = n.y * TILE + 8 - cy;
      if (x < -30 || y < -30 || x > 350 || y > 215) continue;
      // dans la jungle et dans le ciel, une zone jamais atteinte cache ses portes
      if ((jungle || ciel) && !this.vues.has(n.zone)) continue;
      const alpha = this.reach[n.i] ? 1 : 0.5;
      if (n.kind === 'shop') {
        drawArt(ctx, sea ? 'c/m-coquille' : `${this.pack.id}/m-boutique`, x, y + 8, { alpha, t });
      } else if (n.boss) {
        const own = `${this.pack.id}/m-boss${n.zone + 1}`;
        drawArt(ctx, hasArt(own) ? own : sea ? 'c/m-tour' : forge || jungle || ciel ? `${this.pack.id}/m-boss1` : 'cpp/m-chateau', x, y + 8, { alpha, t });
      } else {
        const st = prog.cleared[n.level!.id] ?? 0;
        const look = !this.reach[n.i] ? 'ferme' : st >= 3 ? 'or' : st ? 'fait' : 'neuf';
        // une borne à faire sautille pour appeler l'œil (dans la forge, elle rougeoie)
        const hop = look === 'neuf' && !sea && !forge && !ciel ? Math.max(0, Math.sin(t * 5)) * 1.5 : 0;
        drawArt(ctx, `${this.pack.id}/m-${look}`, x, y + 5 - hop, { t });
      }
    }
    // héros : quatre temps de marche ; le scaphandre, lui, flotte un peu
    const bob = !this.mv && sea ? Math.round(Math.sin(t * 2)) / 2 + 0.5 : 0;
    // devant une porte, le héros se décale pour ne pas cacher le bâtiment
    const here = this.nodes[this.cur];
    const door = !this.mv && (here?.boss || here?.kind === 'shop');
    const hx = this.hx - cx + (door ? -20 : 0);
    const hy = this.hy - cy + (door ? 8 : 3);
    // d'une île à l'autre, il voyage en nacelle, sans ombre
    const vol = ciel && !!this.mv && enNacelle(this.nodes, this.hx, this.hy);
    ctx.fillStyle = vol ? 'transparent' : sea || forge ? 'rgba(2,3,10,0.7)' : jungle ? 'rgba(60,44,90,0.45)' : 'rgba(26,16,54,0.5)';
    ctx.fillRect(Math.round(hx * 2) / 2 - 5, Math.round(hy * 2) / 2 - 1, 10, 2);
    drawArt(ctx, `${this.pack.id}/heros`, hx, hy - bob, { flip: this.left, frame: this.mv && !vol ? Math.floor(this.walkT * 9) : 0 });
    if (vol) drawArt(ctx, 'js/m-nacelle', hx, hy + 2);
    // effet mosaïque avant combat
    if (this.mosaic > 1) {
      const s = Math.floor(this.mosaic);
      const w = Math.max(1, Math.floor(320 / s));
      const h = Math.max(1, Math.floor(180 / s));
      this.tmp.width = w;
      this.tmp.height = h;
      this.tmp.getContext('2d')!.drawImage(director.bg, 0, 0, w, h);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.tmp, 0, 0, w, h, 0, 0, 320, 180);
    }
  }
}
