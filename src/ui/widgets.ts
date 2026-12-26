// Composants d'interface : boîtes de dialogue façon machine à écrire, menus, toasts.
import { input, type InputEv } from '../engine/input';
import { audio } from '../engine/audio';
import { el, escapeHtml, frSpaces } from '../engine/util';
import { game } from '../game/state';
import { heroImg, isNpc, npcImg } from '../art/sprites';
import { MONSTER_BY_ID, monsterImage } from '../art/monsters';
import { theme } from '../game/theme';

/** Personnages : 'duck'/'ram' (C++), 'octo'/'crab' (C), 'pince'/'escarbille' (Rust), 'python'/'parrot' (Python), 'owl'/'pigeon' (JavaScript), 'mentor'/'merchant' (ceux de la cartouche), 'hero', ou un id de monstre. */
export type Portrait = 'duck' | 'ram' | 'octo' | 'crab' | 'pince' | 'escarbille' | 'mentor' | 'merchant' | 'hero' | string | null;

/** Résout 'mentor' / 'merchant' vers le personnage de la cartouche en cours. */
function resolvePortrait(p: string): string {
  if (p === 'mentor') return theme().mentor.portrait;
  if (p === 'merchant') return theme().merchant.portrait;
  return p;
}

export interface Line {
  who?: string;
  text: string;
  portrait?: Portrait;
}

export function overlay(): HTMLElement {
  return document.getElementById('overlay')!;
}

/** Personnage ajusté dans une boîte w × h. */
export function portrait(p: Portrait, w: number, h: number): HTMLElement | null {
  if (!p) return null;
  p = resolvePortrait(p);
  if (isNpc(p)) return npcImg(p, w, h);
  if (p === 'hero') return heroImg(w, h);
  const m = MONSTER_BY_ID[p];
  return m ? monsterImage(m, w, h) : null;
}

const WHO: Record<string, string> = { duck: 'Professeur Coin', ram: 'RAMette', octo: 'Capitaine Octet', crab: 'Bernard', pince: 'Maître Pince', escarbille: 'Escarbille', python: 'Monty', parrot: 'Coco', owl: 'Tic-Tac', pigeon: 'Pépin' };

// ---------- Mini-markup : `code` et **gras** ----------
interface Seg { t: string; tag: '' | 'code' | 'b' }
export function parseMarkup(s: string): Seg[] {
  const out: Seg[] = [];
  // une étoile seule reste permise dans le gras : **Canon *mut**
  const re = /`([^`]+)`|\*\*((?:[^*]|\*(?!\*))+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: s.slice(last, m.index), tag: '' });
    if (m[1] !== undefined) out.push({ t: m[1], tag: 'code' });
    // du code au milieu du gras : **Cœur `unsafe`**
    else m[2].split('`').forEach((t, i) => t && out.push({ t, tag: i % 2 ? 'code' : 'b' }));
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: s.slice(last), tag: '' });
  return out;
}
export function markupLength(segs: Seg[]): number {
  return segs.reduce((n, s) => n + s.t.length, 0);
}
export function renderMarkup(segs: Seg[], upTo = Infinity): string {
  let left = upTo;
  let html = '';
  for (const s of segs) {
    if (left <= 0) break;
    // « → » est trop fine dans la police : on la dessine en CSS (classe .arr).
    const raw = s.t.slice(0, left);
    const part = escapeHtml(s.tag === 'code' ? raw : frSpaces(raw)).replace(/→/g, '<i class="arr"></i>');
    left -= s.t.length;
    html += s.tag === 'code' ? `<code>${part}</code>` : s.tag === 'b' ? `<b>${part}</b>` : part;
  }
  return html;
}
export function md(s: string): string {
  return renderMarkup(parseMarkup(s));
}

function cps(): number {
  return [26, 55, 140][game.settings.text] ?? 55;
}

/** Écrit un texte balisé lettre par lettre ; renvoie une fonction pour tout afficher d'un coup. */
export function typewrite(target: HTMLElement, text: string, onDone: () => void): () => void {
  const segs = parseMarkup(text);
  const total = markupLength(segs);
  let n = 0;
  let done = false;
  const start = performance.now();
  const finish = () => {
    if (done) return;
    done = true;
    clearInterval(timer);
    target.innerHTML = renderMarkup(segs);
    onDone();
  };
  const timer = window.setInterval(() => {
    const want = Math.floor(((performance.now() - start) / 1000) * cps());
    if (want > n) {
      n = Math.min(total, want);
      target.innerHTML = renderMarkup(segs, n);
      audio.sfx('text');
    }
    if (n >= total) finish();
  }, 16);
  return finish;
}

/** Boîte de dialogue : affiche les lignes une par une, attend ENTRÉE/clic. */
export function say(lines: (Line | string)[], opts: { portrait?: Portrait; who?: string; parent?: HTMLElement; cls?: string } = {}): Promise<void> {
  return new Promise((resolve) => {
    const parent = opts.parent ?? overlay();
    const box = el('div', { class: `win dialog ${opts.cls ?? ''}` });
    const pWrap = el('div', { class: 'portrait' });
    const who = el('div', { class: 'who' });
    const sayEl = el('div', { class: 'say' });
    const next = el('div', { class: 'next' });
    box.append(pWrap, el('div', { class: 'body' }, [who, sayEl]), next);
    parent.append(box);
    let i = -1;
    let typing = false;
    let skip: (() => void) | null = null;

    const setPortrait = (p: Portrait) => {
      pWrap.innerHTML = '';
      const c = portrait(p, 304, 280);
      pWrap.style.display = c ? '' : 'none';
      if (c) pWrap.append(c);
    };
    const advance = () => {
      if (typing) {
        skip?.();
        return;
      }
      i++;
      if (i >= lines.length) {
        cleanup();
        resolve();
        return;
      }
      const raw = lines[i];
      const line: Line = typeof raw === 'string' ? { text: raw } : raw;
      const p = line.portrait !== undefined ? line.portrait : opts.portrait ?? null;
      setPortrait(p);
      const rp = typeof p === 'string' ? resolvePortrait(p) : null;
      const name = line.who ?? opts.who ?? (rp ? WHO[rp] ?? (rp === 'hero' ? game.save.name : MONSTER_BY_ID[rp]?.name ?? '') : '');
      who.textContent = name;
      who.style.display = name ? '' : 'none';
      box.classList.remove('done');
      typing = true;
      skip = typewrite(sayEl, line.text, () => {
        typing = false;
        box.classList.add('done');
      });
    };
    const pop = input.push((e: InputEv) => {
      if (e.action === 'confirm' || e.action === 'cancel') {
        if (!e.repeat) advance();
      }
    });
    box.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      advance();
    });
    const cleanup = () => {
      pop();
      box.remove();
    };
    advance();
  });
}

export interface MenuOpt {
  label: string;
  disabled?: boolean;
  cls?: string;
}

export interface MenuHandle {
  el: HTMLElement;
  result: Promise<number>;
  close(): void;
  select(i: number): void;
  disable(i: number, cls?: string): void;
}

/** Menu à curseur. Résout l'index choisi (-1 si annulé et `cancel` autorisé). */
export function menu(parent: HTMLElement, opts: MenuOpt[], cfg: {
  start?: number;
  cancel?: boolean;
  horizontal?: boolean;
  /** Réponses en deux colonnes : haut/bas change de rangée, gauche/droite de colonne. */
  grid?: boolean;
  onMove?: (i: number) => void;
  cls?: string;
  shortcuts?: 'digits' | 'letters' | 'none';
  silentFirst?: boolean;
  onOther?: (e: InputEv) => void;
} = {}): MenuHandle {
  const box = el('div', { class: `menu ${cfg.horizontal ? 'horizontal' : ''} ${cfg.cls ?? ''}` });
  const items = opts.map((o, i) => {
    const d = el('div', { class: `opt ${o.disabled ? 'disabled' : ''} ${o.cls ?? ''}`, html: o.label });
    d.addEventListener('pointerenter', () => move(i));
    d.addEventListener('click', (ev) => {
      ev.stopPropagation();
      move(i);
      choose();
    });
    box.append(d);
    return d;
  });
  parent.append(box);
  let sel = Math.max(0, Math.min(opts.length - 1, cfg.start ?? 0));
  let resolveFn!: (n: number) => void;
  let closed = false;
  const result = new Promise<number>((r) => (resolveFn = r));

  function render() {
    items.forEach((d, i) => d.classList.toggle('sel', i === sel));
  }
  function move(i: number) {
    if (closed || i === sel) return;
    sel = (i + opts.length) % opts.length;
    audio.sfx('cursor');
    render();
    cfg.onMove?.(sel);
  }
  function choose() {
    if (closed) return;
    if (opts[sel]?.disabled) {
      audio.sfx('error');
      return;
    }
    audio.sfx('select');
    finish(sel);
  }
  function finish(v: number) {
    closed = true;
    pop();
    resolveFn(v);
  }
  const prevKey = cfg.horizontal ? 'left' : 'up';
  const nextKey = cfg.horizontal ? 'right' : 'down';
  const pop = input.push((e) => {
    if (cfg.grid && (e.action === 'up' || e.action === 'down')) {
      const to = sel + (e.action === 'up' ? -2 : 2);
      if (to >= 0 && to < opts.length) move(to);
    } else if (cfg.grid && (e.action === 'left' || e.action === 'right')) {
      const to = sel ^ 1;
      if (to < opts.length && (to > sel) === (e.action === 'right')) move(to);
    } else if (e.action === prevKey) move(sel - 1);
    else if (e.action === nextKey) move(sel + 1);
    else if (e.action === 'confirm' && !e.repeat) choose();
    else if (e.action === 'cancel' && cfg.cancel && !e.repeat) {
      audio.sfx('cancel');
      finish(-1);
    } else if (e.action === 'key') {
      let idx = -1;
      if (cfg.shortcuts === 'digits' && /^[1-9]$/.test(e.key)) idx = parseInt(e.key, 10) - 1;
      if (cfg.shortcuts === 'letters' && /^[a-hA-H]$/.test(e.key)) idx = e.key.toLowerCase().charCodeAt(0) - 97;
      if (idx >= 0 && idx < opts.length) {
        move(idx);
        choose();
      } else cfg.onOther?.(e);
    } else cfg.onOther?.(e);
  });
  render();
  if (!cfg.silentFirst) cfg.onMove?.(sel);
  return {
    el: box,
    result,
    close: () => {
      if (!closed) finish(-1);
    },
    select: (i: number) => move(i),
    disable: (i: number, cls = '') => {
      if (!opts[i]) return;
      opts[i].disabled = true;
      items[i].classList.add('disabled');
      if (cls) items[i].classList.add(cls);
    },
  };
}

/** Petite fenêtre OUI / NON. */
export async function ask(question: string, yes = 'OUI', no = 'NON'): Promise<boolean> {
  const box = el('div', { class: 'win ask', style: 'left:50%;top:50%;transform:translate(-50%,-50%);z-index:80;min-width:520px;text-align:center' });
  box.append(el('div', { class: 'txt', html: md(question), style: 'margin:6px 0 16px;white-space:pre-line' }));
  overlay().append(box);
  const m = menu(box, [{ label: yes }, { label: no }], { horizontal: true, cancel: true, start: 1, cls: 'ui ask-menu' });
  const r = await m.result;
  box.remove();
  return r === 0;
}

export function toast(html: string, ms = 1800, cls = ''): void {
  // un seul message à la fois : le nouveau remplace l'ancien au lieu de le recouvrir
  document.querySelectorAll('.toast').forEach((o) => o.remove());
  const t = el('div', { class: `win toast ui ${cls}`, html: frSpaces(html) });
  overlay().append(t);
  setTimeout(() => t.remove(), ms);
}

/** Texte qui jaillit (dégâts, +XP…). Coordonnées en pixels de l'écran 1280x720. */
export function popText(x: number, y: number, text: string, color = '#fff', size = 22): void {
  const p = el('div', { class: 'pop', text, style: `left:${x}px;top:${y}px;color:${color};font-size:${size}px` });
  overlay().append(p);
  setTimeout(() => p.remove(), 1200);
}

/** Attend ENTRÉE (ou un clic) ; avec `ms`, passe tout seul au bout de ce délai. */
export function waitConfirm(ms = 0): Promise<void> {
  return new Promise((resolve) => {
    let over = false;
    const timer = ms ? window.setTimeout(() => done(), ms) : 0;
    const done = () => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      pop();
      window.removeEventListener('pointerdown', onPtr);
      resolve();
    };
    const onPtr = () => done();
    const pop = input.push((e) => {
      if ((e.action === 'confirm' || e.action === 'cancel') && !e.repeat) done();
    });
    setTimeout(() => {
      if (!over) window.addEventListener('pointerdown', onPtr);
    }, 50);
  });
}
