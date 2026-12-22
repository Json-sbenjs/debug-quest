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
    this.rows = highlight(code, this.def).map((html, i) => {
      const r = el('div', { class: 'ln' }, [
        el('span', { class: 'no', text: numbers ? String(i + 1) : '' }),
        el('span', { class: 'src', html: html || ' ' }),
      ]);
      this.body.append(r);
      return r;
    });
    requestAnimationFrame(() => this.fit());
  }

  /** Réduit la police (et au besoin le terminal) pour que tout le code tienne sans défiler. */
  fit(): void {
    // toutes les lignes affichées, y compris une éventuelle ligne corrigée ajoutée après coup
    const lines = Array.from(this.body.children) as HTMLElement[];
    const n = Math.max(1, lines.length);
    this.el.classList.remove('compact');
    let avail = this.body.clientHeight - 4; // moins le padding vertical
    if (avail <= 0) return;
    const MIN = 14;
    if (this.term && n * 18 > avail) {
      this.el.classList.add('compact');
      avail = this.body.clientHeight - 4;
    }
    let fs = 26;
    while (fs > MIN && n * (fs + 1) > avail) fs--;
    // lignes trop longues : on réduit encore un peu
    const longest = Math.max(...lines.map((r) => r.textContent?.length ?? 0));
    const width = this.body.clientWidth - 50;
    while (fs > MIN && longest * fs * 0.42 > width) fs--;
    this.body.style.fontSize = `${fs}px`;
    this.body.style.lineHeight = `${fs + 1}px`;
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

  /** « Exécute » le programme : affiche la sortie lettre par lettre. */
  run(text: string, kind: 'out' | 'err' = 'out'): void {
    if (!this.term) this.showConsole();
    clearInterval(this.termTimer);
    const head = `<span class="pr">$</span> ${escapeHtml(this.cmd)}\n`;
    let n = 0;
    this.termTimer = window.setInterval(() => {
      n = Math.min(text.length, n + 2);
      if (!this.term) return;
      this.term.innerHTML = `${head}<span class="${kind}">${escapeHtml(text.slice(0, n))}</span>${n >= text.length ? '<span class="nl">\n<span class="pr">$</span> </span><span class="cur"></span>' : ''}`;
      if (n >= text.length) {
        clearInterval(this.termTimer);
        // le terminal a grandi : on recalcule la taille du code
        requestAnimationFrame(() => this.fit());
      }
    }, 24);
  }
}
