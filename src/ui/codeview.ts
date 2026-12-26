// Fenêtre de code façon terminal : numéros de ligne, coloration, sélection de lignes.
import { highlight, CPP_HIGHLIGHT } from '../engine/highlight';
import { currentPack, theme } from '../game/theme';
import type { HighlightDef } from '../content/types';
import { el, escapeHtml } from '../engine/util';

export class CodeView {
  el: HTMLElement;
  body: HTMLElement;
  rows: HTMLElement[] = [];
  private def: HighlightDef;
  /** Appelé quand la sortie du terminal change la hauteur de la fenêtre. */
  onGrow: (() => void) | null = null;

  constructor(code: string, opts: { def?: HighlightDef; title?: string; cls?: string; numbers?: boolean } = {}) {
    this.def = opts.def ?? currentPack().highlight ?? CPP_HIGHLIGHT;
    this.el = el('div', { class: `win dark codewin ${opts.cls ?? ''}` });
    this.el.append(el('div', { class: 'code-tab ui', html: opts.title ?? theme().compile.file }));
    this.body = el('div', { class: 'code-body' });
    this.el.append(this.body);
    this.setCode(code, opts.numbers ?? true);
  }

  setCode(code: string, numbers = true): void {
    this.body.innerHTML = '';
    // Python : les espaces du début de ligne comptent, on les montre par des points (dessinés, le texte reste intact)
    const ind = (h: string): string => (this.def.python ? h.replace(/^( +)(?=\S)/, '<span class="ind">$1</span>') : h);
    this.rows = highlight(code, this.def).map((html, i) => {
      const r = el('div', { class: 'ln' }, [
        el('span', { class: 'no', text: numbers ? String(i + 1) : '' }),
        el('span', { class: 'src', html: ind(html) || ' ' }),
      ]);
      this.body.append(r);
      return r;
    });
    requestAnimationFrame(() => this.fit());
  }

  /** Largeur d'un caractère et interligne de Departure Mono, en fraction du corps. */
  private static readonly CH = 0.6364;
  private static readonly LH = 1.32;
  static readonly MAX = 22;

  /** Corps nets de la police pixel (22 et 16,5) ; en dessous, une police classique reste plus lisible. */
  private static snap(fs: number): number {
    return fs >= 22 ? 22 : fs >= 16.5 ? 16.5 : Math.min(16, Math.floor(fs * 2) / 2);
  }

  private lines(): HTMLElement[] {
    // toutes les lignes affichées, y compris une éventuelle ligne corrigée ajoutée après coup
    return Array.from(this.body.children) as HTMLElement[];
  }

  /** Corps le plus grand qui fait tenir la ligne la plus longue. */
  private byWidth(): number {
    const longest = Math.max(1, ...this.lines().map((r) => r.querySelector('.src')?.textContent?.length ?? 0));
    return (this.body.clientWidth - 74) / (longest * CodeView.CH);
  }

  /** Hauteur voulue pour lire le code sans le serrer ; null si les lignes sont trop longues pour la largeur. */
  natural(min: number, max = CodeView.MAX): number | null {
    const fs = CodeView.snap(Math.min(max, this.byWidth()));
    if (fs < min) return null;
    return Math.ceil(this.lines().length * fs * CodeView.LH) + 8 + (this.el.offsetHeight - this.body.clientHeight);
  }

  /** Ajuste le corps (et au besoin le terminal) pour que tout le code tienne sans défiler. */
  fit(): void {
    const n = Math.max(1, this.lines().length);
    this.el.classList.remove('compact');
    let avail = this.body.clientHeight - 6; // moins le padding vertical
    if (avail <= 0) return;
    if (this.term && n * 15 * CodeView.LH > avail) {
      this.el.classList.add('compact');
      avail = this.body.clientHeight - 6;
    }
    const fs = Math.max(11, Math.min(CodeView.MAX, this.byWidth(), avail / (n * CodeView.LH)));
    const c = CodeView.snap(fs);
    this.body.style.fontSize = `${c}px`;
    this.body.classList.toggle('petit', c < 16.5);
    this.body.style.lineHeight = String(CodeView.LH);
  }

  srcHtml(line: string): string {
    return highlight(line, this.def)[0] || ' ';
  }

  mark(i: number, cls: string, on = true): void {
    this.rows[i]?.classList.toggle(cls, on);
  }

  clear(cls: string): void {
    for (const r of this.rows) r.classList.remove(cls);
  }

  blank(): HTMLElement | null {
    return this.body.querySelector('.blank');
  }

  setBlank(text: string | null, state: '' | 'good' | 'badv' = ''): void {
    const b = this.blank();
    if (!b) return;
    b.className = `blank ${text ? 'filled' : ''} ${state}`;
    b.innerHTML = text ? this.srcHtml(text) : '???';
  }

  scrollTo(i: number): void {
    this.rows[i]?.scrollIntoView({ block: 'nearest' });
  }

  // ---------- Petit terminal sous le code ----------
  private term: HTMLElement | null = null;
  private termTimer = 0;
  private cmd = theme().compile.run;

  showConsole(cmd?: string): void {
    if (cmd) this.cmd = cmd;
    if (!this.term) {
      this.term = el('div', { class: 'code-console' });
      this.el.append(this.term);
    }
    this.term.innerHTML = `<span class="pr">$</span> ${escapeHtml(this.cmd)}<span class="nl">\n</span><span class="cur"></span>`;
    requestAnimationFrame(() => this.fit());
  }

  /** « Exécute » le programme : affiche la sortie lettre par lettre ; `err` (facultatif) suit en rouge. */
  run(text: string, kind: 'out' | 'err' = 'out', err = ''): void {
    if (!this.term) this.showConsole();
    clearInterval(this.termTimer);
    const head = `<span class="pr">$</span> ${escapeHtml(this.cmd)}\n`;
    const cut = err ? text.length : Infinity;
    if (err) text = text ? `${text}\n${err}` : err;
    const part = (a: number, b: number): string => {
      const x = `<span class="${kind}">${escapeHtml(text.slice(a, Math.min(b, cut)))}</span>`;
      return b > cut ? `${x}<span class="err">${escapeHtml(text.slice(Math.max(a, cut), b))}</span>` : x;
    };
    let n = 0;
    // la suite est déjà là, invisible : la fenêtre prend tout de suite sa taille finale
    const paint = (): void => {
      if (!this.term) return;
      const end = n >= text.length;
      this.term.innerHTML = `${head}${part(0, n)}<span style="${end ? '' : 'visibility:hidden'}">${part(n, text.length)}<span class="nl">\n<span class="pr">$</span> </span><span class="cur"></span></span>`;
    };
    paint();
    if (this.onGrow) this.onGrow();
    else this.fit();
    this.termTimer = window.setInterval(() => {
      n = Math.min(text.length, n + 2);
      paint();
      if (n >= text.length) clearInterval(this.termTimer);
    }, 24);
  }
}
