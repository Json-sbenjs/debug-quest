// Combat au tour par tour : chaque bonne réponse est une attaque, chaque erreur une morsure.
import type { LanguagePack, Level, Question, Zone } from '../content/types';
import { director, type Scene } from '../engine/director';
import { audio } from '../engine/audio';
import { el, frSpaces, pick, shuffle, sleep } from '../engine/util';
import { Backdrop } from '../art/backdrops';
import { MONSTER_BY_ID, monsterImage, redrawn, type MonsterDef } from '../art/monsters';
import { itemURL } from '../art/sprites';
import { artImg, hasArt } from '../art/px';
import { bgm, itemArt, itemDesc, itemName, theme } from '../game/theme';
import { game, ITEM_ORDER, type ItemId } from '../game/state';
import type { MapNode } from '../game/mapgen';
import { createQUI, questionHasCode, type QUI } from './questions';
import { ask, md, menu, overlay, popText, portrait, say, toast, waitConfirm } from '../ui/widgets';
import { MapScene } from './worldmap';
import { EndingScene } from './ending';

export interface BattleParams {
  pack: LanguagePack;
  node: MapNode;
}

const HINTS: Record<Question['type'], string> = {
  choice: "Élimine d’abord les réponses impossibles, puis compare les deux dernières.",
  output: 'Exécute le code ligne par ligne dans ta tête en notant la valeur de chaque variable.',
  bug: 'Cherche ce qui compile mais se comporte mal : bornes de boucle, mémoire, types, portée…',
  fill: 'Essaie chaque proposition dans le trou : le programme doit compiler ET faire ce qui est demandé.',
  order: "Commence par les déclarations, puis l’initialisation, la boucle ou les appels, et le return à la fin.",
  input: 'Attention aux espaces : seule la sortie exacte compte.',
};

function distribute(goal: number, n: number): number[] {
  const base = Math.floor(goal / n);
  const out = Array.from({ length: n }, () => Math.max(1, base));
  let rest = goal - out.reduce((a, b) => a + b, 0);
  for (let i = n - 1; rest > 0; i = (i - 1 + n) % n, rest--) out[i]++;
  return out;
}

export class BattleScene implements Scene {
  /** Débogage : identifiant de question à poser en premier. */
  static debugFirst: string | null = null;
  private p!: BattleParams;
  private level!: Level;
  private zone!: Zone;
  private z = 1;
  private bd!: Backdrop;
  private root!: HTMLElement;
  private hero!: HTMLElement;
  private mid!: HTMLElement;
  private foe!: HTMLElement;
  private monArea!: HTMLElement;
  private codeHost!: HTMLElement;
  private qHost!: HTMLElement;
  private monEl: HTMLElement | null = null;
  private qui: QUI | null = null;
  private curQ: Question | null = null;
  private done = false;
  private combo = 0;
  private bestCombo = 0;
  private mistakes = 0;
  private rights = 0;
  private crits = 0;
  private xp = 0;
  private gold = 0;
  private shield = false;
  private itemsOpen = false;
  private fleeing = false;
  private monIndex = 0;
  private monCount = 1;

  enter(params: unknown): void {
    this.p = params as BattleParams;
    this.level = this.p.node.level!;
    this.zone = this.p.pack.zones[this.p.node.zone];
    this.z = this.p.node.zone + 1;
    this.bd = new Backdrop(this.zone.biome, !!this.level.boss);
    director.skin(this.p.pack.id, this.p.pack.id === 'c' && this.p.node.zone >= 2);
    this.build();
    audio.music(bgm(this.level.boss ? (this.p.node.final ? 'final' : 'boss') : 'battle', this.p.node.zone));
    void this.run().catch((e) => console.error(e));
  }

  update(dt: number, t: number): void {
    this.bd.draw(director.bgx, dt, t);
  }

  exit(): void {
    this.done = true;
    this.qui?.destroy();
  }

  // ---------------- Interface ----------------
  private build(): void {
    const b = el('div', { class: 'battle' });
    this.hero = el('div', { class: 'win hud hero' });
    this.hero.innerHTML = '<div class="row"><span class="nm"></span><span class="status"></span><span class="lv"></span></div><div class="row"><div class="bar"><i></i></div><span class="num"></span></div>';
    if (hasArt(`${this.p.pack.id}/portrait`)) this.hero.prepend(artImg(`${this.p.pack.id}/portrait`, 54, 54));
    this.mid = el('div', { class: 'win hud mid' }, [el('div', { class: 'lvl-name' }), el('div', { class: 'wave' })]);
    this.foe = el('div', { class: 'win hud foe' });
    this.foe.innerHTML = '<div class="row"><span class="nm"></span></div><div class="pips"></div>';
    this.monArea = el('div', { class: 'mon-area nocode' });
    this.codeHost = el('div', { class: 'code-host' });
    this.qHost = el('div', { class: 'q-host nocode' });
    this.root = b;
    // le héros, tout petit, face au bug, toujours sur un vrai sol
    const c = this.p.pack.id;
    const z = this.z;
    const boss = this.level.boss;
    // en Rust, le sol de la forge porte tout le monde : pas de rocher
    const rocher = c === 'c' ? !!boss || z === 8 : c === 'cpp' && !boss && (z === 5 || z === 8);
    // le Léviathan garde sa rangée de cases au-dessus du rocher
    if (boss && c === 'c' && z === 4) this.monArea.classList.add('haut');
    // la largeur commande : les brins d'herbe qui dépassent ne doivent pas rétrécir la corniche
    const corniche = artImg(`${c}/m-cor${z}`, 516, 60);
    corniche.classList.add('corniche');
    const duo = el('div', { class: `figurants ${boss ? 'boss' : ''} ${rocher ? 'pose' : ''}` });
    if (rocher) {
      const sol = artImg(`${c}/m-sol${z}`, 184, 44);
      sol.classList.add('sol');
      duo.append(sol);
    }
    duo.append(artImg(`${c}/dos`, 40, 40), artImg(`${c}/canardo`, 30, 26));
    this.monArea.append(corniche, duo);
    b.append(this.hero, this.mid, this.foe, this.monArea, this.codeHost, this.qHost);
    director.root.append(b);
    this.updateHud();
  }

  private updateHud(): void {
    const s = game.save;
    this.hero.querySelector('.nm')!.textContent = s.name;
    this.hero.querySelector('.lv')!.textContent = `NV ${s.lvl}`;
    const pct = Math.max(0, s.hp) / s.maxHp;
    const bar = this.hero.querySelector('.bar') as HTMLElement;
    bar.className = `bar ${pct < 0.25 ? 'low' : pct < 0.5 ? 'mid' : ''}`;
    (bar.firstElementChild as HTMLElement).style.width = `calc(${pct * 100}%)`;
    this.hero.querySelector('.num')!.textContent = `PV ${Math.max(0, s.hp)}/${s.maxHp}`;
    const st = this.hero.querySelector('.status')!;
    st.innerHTML = '';
    if (this.shield) st.append(el('span', { class: 'badge shield', text: theme().items?.trycatch?.badge ?? 'TRY/CATCH' }));
    if (this.combo >= 2) st.append(el('span', { class: 'badge combo', text: `COMBO x${this.combo}` }));
    this.mid.querySelector('.lvl-name')!.textContent = `${this.level.boss ? 'BOSS' : this.level.id} · ${this.level.name}`;
    this.mid.querySelector('.wave')!.textContent = this.level.boss
      ? `Réponses ${this.rights}/${this.level.goal}`
      : `Bug ${Math.min(this.monIndex + 1, this.monCount)}/${this.monCount} · réponses ${this.rights}/${this.level.goal}`;
  }

  private setFoe(def: MonsterDef, hp: number, max: number): void {
    this.foe.querySelector('.nm')!.textContent = def.name;
    const pips = this.foe.querySelector('.pips')!;
    pips.innerHTML = '';
    for (let i = 0; i < max; i++) pips.append(el('span', { class: `pip ${i < hp ? '' : 'off'}` }));
    // nom long : on réduit le corps plutôt que de le couper
    const nm = this.foe.querySelector('.nm') as HTMLElement;
    nm.style.fontSize = '';
    for (let fs = parseFloat(getComputedStyle(nm).fontSize); fs > 13 && nm.scrollWidth > nm.clientWidth; fs--) nm.style.fontSize = `${fs}px`;
  }

  private setLayout(code: boolean): void {
    this.qHost.innerHTML = '';
    if (!code) this.codeHost.innerHTML = '';
    this.codeHost.style.display = code ? '' : 'none';
    this.mode(code, 'duo', '');
  }

  /**
   * 'duo' : le bug à gauche en grand, code et réponses dans la colonne de droite.
   * 'wide' : programmes longs, le code prend la gauche et le bug se serre au-dessus de la question.
   * Renvoie false si le code ne tient pas dans ce mode.
   */
  private mode(code: boolean, m: 'duo' | 'wide', cls: string, top = 336, corps = 22): boolean {
    this.root.dataset.mode = m;
    this.qHost.className = `q-host ${code ? 'code' : 'nocode'} ${cls}`;
    this.codeHost.style.height = this.qHost.style.top = this.monArea.style.height = '';
    let ok = true;
    if (code && m === 'duo') {
      // fenêtre provisoirement haute : on mesure l'habillage sans que le code soit écrasé
      this.codeHost.style.height = '640px';
      const h = this.qui?.cv?.natural(15, corps) ?? null;
      if (h === null || h > 420) ok = false;
      else {
        this.codeHost.style.height = `${h}px`;
        this.qHost.style.top = `${this.codeHost.offsetTop + h + 8}px`;
      }
    } else if (m === 'wide') {
      if (code) {
        // la fenêtre s'arrête sous la dernière ligne au lieu de laisser un grand vide
        this.codeHost.style.height = '608px';
        const h = this.qui?.cv?.natural(0) ?? 608;
        this.codeHost.style.height = `${Math.min(608, h)}px`;
      }
      this.qHost.style.top = `${top}px`;
      this.monArea.style.height = `${top - 100}px`;
    }
    this.qui?.cv?.fit();
    this.fitMon();
    return ok;
  }

  /** Le bug rapetisse pour tenir dans sa zone. */
  private fitMon(): void {
    const pic = this.monEl?.firstElementChild as HTMLElement | null | undefined;
    if (!pic?.offsetHeight) return;
    const h = this.monArea.clientHeight - (this.level.boss ? 0 : 24);
    const s = Math.min(1, Math.max(0, h) / pic.offsetHeight, this.monArea.clientWidth / pic.offsetWidth);
    // à mi-taille, un pixel de dessin vaut un pixel d'écran : le dessin reste net
    this.monArea.style.setProperty('--mon-scale', String(s < 1 && s >= 0.5 ? 0.5 : s));
  }

  /** Essaie les dispositions de la plus confortable à la plus serrée : rien ne doit défiler. */
  private fitQ(): void {
    const code = this.codeHost.style.display !== 'none';
    const over = (): boolean =>
      ['.win', '.qchoices', '.qexplain'].some((s) => {
        const e = this.qHost.querySelector(s) as HTMLElement | null;
        return !!e && e.scrollHeight > e.clientHeight + 1;
      }) || Array.from(this.qHost.querySelectorAll('.ecu .rep')).some((r) => (r as HTMLElement).scrollWidth > (r as HTMLElement).clientWidth + 1);
    for (const [cls, corps] of [['', 22], ['', 16.5], ['dense', 22], ['dense', 16.5]] as const) if (this.mode(code, 'duo', cls, 336, corps) && !over()) return;
    if (code) for (const cls of ['', 'dense']) for (const top of [336, 270, 210, 150, 92]) {
      this.mode(true, 'wide', cls, top);
      if (!over()) return;
    }
    this.mode(code, code ? 'wide' : 'duo', 'dense tiny', 92);
  }

  private posOf(e: HTMLElement): { x: number; y: number } {
    const g = director.game.getBoundingClientRect();
    const r = e.getBoundingClientRect();
    const s = g.width / 1280;
    return { x: (r.left + r.width / 2 - g.left) / s, y: (r.top - g.top) / s };
  }

  private async banner(text: string, note = '', ms = note ? 2600 : 1100): Promise<void> {
    this.setLayout(false);
    const w = el('div', { class: 'win annonce' }, [el('div', { class: 'qprompt', html: md(text) })]);
    if (note) w.append(el('div', { class: 'mot', html: md(note) }));
    this.qHost.append(w);
    // la réplique se lit à son rythme : ENTRÉE ou un clic la passe
    await waitConfirm(ms);
  }

  // ---------------- Déroulé ----------------
  private async run(): Promise<void> {
    const L = this.level;
    game.save.hp = game.save.maxHp;
    let queue = shuffle(L.questions);
    const forced = BattleScene.debugFirst;
    if (forced) {
      const fq = queue.find((q) => q.id === forced);
      if (fq) queue = [fq, ...queue.filter((q) => q !== fq)];
    }
    const mons = L.monsters.length ? L.monsters : ['typo'];
    const hps = L.boss ? [L.goal] : distribute(L.goal, mons.length);
    this.monCount = mons.length;
    this.updateHud();
    await sleep(350);

    for (let mi = 0; mi < mons.length; mi++) {
      if (this.done) return;
      this.monIndex = mi;
      const def = MONSTER_BY_ID[mons[mi]] ?? MONSTER_BY_ID.typo;
      let hp = hps[mi];
      this.spawn(def, hp);
      if (L.boss && mi === 0) {
        audio.sfx('roar');
        director.shake();
        this.setLayout(false);
        await sleep(600);
        await say(L.boss.taunt.map((t) => ({ text: t, who: def.name })));
      } else {
        const art = def.g === 'pl' ? ['Des', 'Attention, des', 'Oh non ! Des'] : def.g === 'f' ? ['Une', 'Attention, une', 'Oh non ! Une'] : ['Un', 'Attention, un', 'Oh non ! Un'];
        await this.banner(`${pick(art)} **${def.name}** ${def.g === 'pl' ? 'apparaissent' : 'apparaît'} !`, def.mot);
      }
      while (hp > 0) {
        if (this.done) return;
        if (queue.length === 0) queue = shuffle(L.questions);
        const q = queue.shift()!;
        this.curQ = q;
        this.setLayout(questionHasCode(q));
        const t0 = performance.now();
        const qui = createQUI(q, {
          code: this.codeHost,
          q: this.qHost,
          onItems: () => this.openItems(),
          onFlee: () => void this.flee(),
        });
        this.qui = qui;
        this.fitQ();
        if (qui.cv) qui.cv.onGrow = () => this.fitQ();
        const correct = await qui.result;
        if (this.done) return;
        const ms = performance.now() - t0;
        const answer = qui.reveal(correct);
        const limit = 6000 + 650 * qui.lines + (q.type === 'order' ? 1500 * qui.lines : 0);
        const crit = correct && ms < limit;
        if (correct) {
          this.rights++;
          this.combo++;
          this.bestCombo = Math.max(this.bestCombo, this.combo);
          game.save.stats.correct++;
          const gx = Math.round((6 + 2 * this.z) * (crit ? 1.5 : 1) * (1 + Math.min(this.combo - 1, 4) * 0.1));
          this.xp += gx;
          this.gold += 1 + this.z + (crit ? this.z : 0);
          if (crit) {
            this.crits++;
            game.save.stats.crits++;
          }
          if (this.combo >= 2) audio.sfx('combo');
          await this.heroAttack(crit);
          hp--;
          this.setFoe(def, hp, hps[mi]);
        } else {
          this.combo = 0;
          this.mistakes++;
          game.save.stats.wrong++;
          queue.push(q);
          await this.monsterAttack();
        }
        game.save.stats.bestCombo = Math.max(game.save.stats.bestCombo, this.bestCombo);
        this.updateHud();
        await this.explain(q, correct, answer, crit);
        qui.destroy();
        this.qui = null;
        if (this.done) return;
        if (game.save.hp <= 0) {
          const retry = await this.gameOver();
          game.save.hp = game.save.maxHp;
          game.persist();
          if (retry) void director.go(new BattleScene(), this.p);
          else void director.go(new MapScene(), {});
          return;
        }
      }
      if (L.boss) {
        this.setLayout(false);
        await say(L.boss.defeat.map((t) => ({ text: t, who: def.name })));
      }
      await this.defeat(def);
    }
    await this.victory();
  }

  private spawn(def: MonsterDef, hp: number): void {
    this.monEl?.remove();
    const swim = def.pack === 'c' && !def.floor;
    const m = el('div', { class: `mon appear ${def.glitch ? 'glitch' : ''} ${swim ? 'swim' : ''} ${redrawn(def) ? 'neuf' : ''} ${this.level.boss ? 'boss' : ''}` });
    // Rust, Python et JavaScript : jamais plus de deux pixels d'écran par pixel de dessin, un petit bug reste petit face à un boss
    m.append(monsterImage(def, 620, 620, def.pack === 'rs' || def.pack === 'py' || def.pack === 'js' ? 2 : undefined));
    if (!swim && !redrawn(def)) m.append(el('div', { class: 'shadow' }));
    this.monArea.append(m);
    this.monEl = m;
    this.fitMon();
    setTimeout(() => m.classList.remove('appear'), 520);
    audio.sfx('appear');
    if (game.save.bugdex[def.id] === undefined) game.save.bugdex[def.id] = 0;
    this.setFoe(def, hp, hp);
    this.updateHud();
  }

  private async heroAttack(crit: boolean): Promise<void> {
    const m = this.monEl;
    if (!m) return;
    const slash = el('div', { class: `slash ${crit ? 'crit' : ''}` }, [el('i'), el('i'), el('i')]);
    m.append(slash);
    const me = this.monArea.querySelector('.figurants');
    me?.classList.add('go');
    setTimeout(() => me?.classList.remove('go'), 420);
    audio.sfx(crit ? 'crit' : 'hit');
    m.classList.remove('hit');
    void m.offsetWidth;
    m.classList.add('hit');
    const p = this.posOf(m);
    popText(p.x, p.y + 40, crit ? 'CRITIQUE !' : pick(['TOUCHÉ !', 'BIEN VU !', 'PAF !']), crit ? '#ffd23f' : '#ffffff', crit ? 34 : 27);
    if (this.combo >= 2) popText(p.x, p.y + 90, `COMBO x${this.combo}`, '#5fd8ff', 16);
    if (crit) director.shake();
    await sleep(520);
    slash.remove();
    m.classList.remove('hit');
  }

  private async monsterAttack(): Promise<void> {
    const m = this.monEl;
    if (m) {
      m.classList.remove('lunge');
      void m.offsetWidth;
      m.classList.add('lunge');
    }
    await sleep(220);
    const hp = this.posOf(this.hero);
    if (this.shield) {
      this.shield = false;
      audio.sfx('shield');
      popText(hp.x, hp.y + 70, 'BLOQUÉ !', '#5fd8ff', 22);
    } else {
      const dmg = Math.round((5 + 2 * this.z) * (this.level.boss ? 1.4 : 1));
      game.save.hp -= dmg;
      // le coup de trop : le héros tombe
      audio.sfx(game.save.hp <= 0 ? 'death' : 'hurt');
      director.shake();
      const f = el('div', { class: 'redflash' });
      director.root.append(f);
      setTimeout(() => f.remove(), 400);
      popText(hp.x, hp.y + 70, `-${dmg} PV`, '#ff5d5d', 24);
    }
    this.updateHud();
    await sleep(480);
    m?.classList.remove('lunge');
  }

  private async explain(q: Question, ok: boolean, answer: string, crit: boolean): Promise<void> {
    this.qHost.innerHTML = '';
    const title = ok
      ? (crit ? 'RAPIDE ET JUSTE !' : pick(['EXACT !', 'BIEN VU !', 'PARFAIT !', 'BRAVO !']))
      : pick(['RATÉ…', 'PAS TOUT À FAIT…', 'AÏE !']);
    const win = el('div', { class: 'win' });
    win.append(el('div', { class: `verdict ${ok ? 'ok' : 'ko'}`, html: `<i class="ico x2 ico-${ok ? 'check' : 'cross'}"></i>${title}` }));
    win.append(el('div', { class: 'qanswer', html: answer }));
    const ex = el('div', { class: 'qexplain duck' });
    const d = el('div', { class: 'mini-duck' });
    const mentor = portrait('mentor', 160, 150);
    if (mentor) d.append(mentor);
    ex.append(d, el('div', { html: md(q.explain) }));
    win.append(ex, el('div', { class: 'qcont', html: '<span class="key">ENTRÉE</span> continuer' }));
    this.qHost.append(win);
    this.fitQ();
    await sleep(250);
    await waitConfirm();
    audio.sfx('cursor');
  }

  private async defeat(def: MonsterDef): Promise<void> {
    const m = this.monEl;
    if (!m) return;
    m.classList.add('dying');
    audio.sfx('defeat');
    const g = (3 + 2 * this.z) * (this.level.boss ? 4 : 1);
    this.gold += g;
    game.save.bugdex[def.id] = (game.save.bugdex[def.id] ?? 0) + 1;
    const p = this.posOf(m);
    popText(p.x, p.y + 60, `+${g} octets`, '#f8d838', 20);
    if (this.level.boss) {
      await director.flash(3);
      director.shake();
    }
    await sleep(950);
    m.remove();
    this.monEl = null;
  }

  private async victory(): Promise<void> {
    const L = this.level;
    const boss = !!L.boss;
    const stars = this.mistakes === 0 ? 3 : this.mistakes <= 2 ? 2 : 1;
    this.xp += (boss ? 30 : 10) * this.z;
    this.gold += (boss ? 20 : 5) * this.z;
    const prog = game.progress(this.p.pack.id);
    const prev = prog.cleared[L.id] ?? 0;
    const first = !prev;
    prog.cleared[L.id] = Math.max(prev, stars);
    prog.pos = this.p.node.i;
    game.save.gold += this.gold;
    game.save.stats.wins++;
    const ups = game.addXp(this.xp);
    game.save.hp = game.save.maxHp;
    const isFinal = !!this.p.node.final;
    if (isFinal && first) prog.finished = true;
    game.persist();

    this.setLayout(false);
    audio.music(bgm(boss ? 'bossvictory' : 'victory'));
    audio.sfx(boss ? 'bosswin' : 'victory');
    const w = el('div', { class: 'win gold results' });
    w.append(el('h2', { text: boss ? 'BOSS VAINCU !' : 'VICTOIRE !' }));
    const st = el('div', { class: 'stars' });
    w.append(st);
    const rows: [string, string][] = [
      ['Bonnes réponses', `${this.rights}`],
      ['Erreurs', `${this.mistakes}`],
      ['Meilleur combo', `x${this.bestCombo}`],
      ['Coups critiques', `${this.crits}`],
      ['Expérience', `+${this.xp} XP`],
      ['Octets', `+${this.gold}`],
    ];
    const tb = el('table');
    for (const [a, b] of rows) tb.append(el('tr', {}, [el('td', { text: a }), el('td', { text: b })]));
    w.append(tb);
    if (ups) w.append(el('div', { class: 'lvup', text: `NIVEAU SUPÉRIEUR ! NV ${game.save.lvl} · PV MAX ${game.save.maxHp}` }));
    w.append(el('div', { class: 'cont', html: '<span class="key">ENTRÉE</span> retour à la carte' }));
    overlay().append(w);
    for (let i = 0; i < 3; i++) {
      await sleep(260);
      const s = el('i', { class: `ico x3 ico-${i < stars ? 'star' : 'starOff'} pop-in` });
      st.append(s);
      if (i < stars) audio.sfx('coin');
    }
    if (ups) {
      await sleep(300);
      audio.sfx('levelup');
    }
    await sleep(300);
    await waitConfirm();
    w.remove();
    if (isFinal && (first || game.test)) void director.go(new EndingScene(), { pack: this.p.pack });
    else void director.go(new MapScene(), { unlocked: first, from: this.p.node.i });
  }

  private async gameOver(): Promise<boolean> {
    audio.music(bgm('gameover'));
    audio.sfx('gameover');
    const ov = el('div', { class: 'gameover' });
    const tips = theme().tips;
    ov.append(el('h1', { text: 'GAME OVER' }), el('div', { class: 'tip', text: frSpaces(pick(tips)) }), el('div', { class: 'cont', text: 'CONTINUER ?' }));
    const count = el('div', { class: 'count', text: '9' });
    ov.append(count);
    overlay().append(ov);
    const m = menu(ov, [{ label: 'OUI' }, { label: 'NON' }], { horizontal: true, cls: 'ui' });
    let n = 9;
    const timer = setInterval(() => {
      n--;
      if (n < 0) {
        m.close();
        return;
      }
      count.textContent = String(n);
      audio.sfx('cursor');
    }, 1000);
    const r = await m.result;
    clearInterval(timer);
    ov.remove();
    return r === 0;
  }

  private async flee(): Promise<void> {
    if (this.fleeing || this.itemsOpen) return;
    this.fleeing = true;
    const yes = await ask('Fuir le combat ? Le niveau sera à refaire.', 'FUIR', 'RESTER');
    this.fleeing = false;
    if (!yes || this.done) return;
    this.done = true;
    this.qui?.destroy();
    game.save.hp = game.save.maxHp;
    game.persist();
    void director.go(new MapScene(), {});
  }

  // ---------------- Objets ----------------
  private async openItems(): Promise<void> {
    if (this.itemsOpen || this.fleeing) return;
    this.itemsOpen = true;
    audio.sfx('open');
    const box = el('div', { class: 'win itempop' });
    box.append(el('h4', { text: 'OBJETS' }));
    overlay().append(box);
    const owned = ITEM_ORDER.filter((id) => game.save.items[id] > 0);
    if (!owned.length) {
      box.append(el('div', { class: 'item-desc', text: `Ton sac est vide… ${theme().merchant.name} vend de quoi le remplir.` }));
      await sleep(200);
      await waitConfirm();
      box.remove();
      this.itemsOpen = false;
      return;
    }
    const desc = el('div', { class: 'item-desc' });
    const opts = owned.map((id) => ({
      label: `<div class="item-opt"><img src="${itemURL(itemArt(id))}"><span>${itemName(id)}</span><span class="cnt">x${game.save.items[id]}</span></div>`,
    }));
    const m = menu(box, opts, { cancel: true, onMove: (i) => (desc.textContent = itemDesc(owned[i])) });
    box.append(desc);
    const k = await m.result;
    box.remove();
    if (k >= 0) await this.useItem(owned[k]);
    this.itemsOpen = false;
  }

  private async useItem(id: ItemId): Promise<void> {
    const s = game.save;
    const hp = this.posOf(this.hero);
    switch (id) {
      case 'cafe': {
        if (s.hp >= s.maxHp) {
          toast('Tes PV sont déjà au maximum.');
          return;
        }
        const h = game.heal(20);
        audio.sfx('heal');
        popText(hp.x, hp.y + 70, `+${h} PV`, '#5ee36a', 24);
        break;
      }
      case 'canard': {
        const msg = this.qui?.duck() ?? null;
        if (!msg) {
          toast('Le canard réfléchit… mais ne peut rien faire de plus ici.');
          return;
        }
        audio.sfx('shield');
        toast(msg, 2600);
        break;
      }
      case 'trycatch': {
        if (this.shield) {
          toast('Ta protection est déjà active.');
          return;
        }
        this.shield = true;
        audio.sfx('shield');
        toast('La prochaine attaque sera bloquée !');
        break;
      }
      case 'doc': {
        const q = this.curQ;
        if (!q) return;
        s.items.doc--;
        this.updateHud();
        await say([{ text: q.hint ?? HINTS[q.type], portrait: 'mentor' }]);
        return;
      }
    }
    s.items[id]--;
    this.updateHud();
  }
}
