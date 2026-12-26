// Interfaces des 6 types de questions. Chacune expose une promesse de résultat,
// l'effet du Canard en plastique et l'affichage de la bonne réponse.
import type { Question, ChoiceQ, BugQ, FillQ, OrderQ, InputQ } from '../content/types';
import { theme } from '../game/theme';
import { CodeView } from '../ui/codeview';
import { menu, md, type MenuHandle } from '../ui/widgets';
import { input } from '../engine/input';
import { audio } from '../engine/audio';
import { el, escapeHtml, shuffle } from '../engine/util';

export interface QHosts {
  code: HTMLElement;
  q: HTMLElement;
  onItems: () => Promise<void>;
  onFlee: () => void;
}

export interface QUI {
  readonly hasCode: boolean;
  readonly lines: number;
  /** Fenêtre de code de la question, s'il y en a une. */
  readonly cv?: CodeView;
  result: Promise<boolean>;
  duck(): string | null;
  reveal(correct: boolean): string;
  destroy(): void;
}

const TYPE_LABEL: Record<Question['type'], string> = {
  choice: 'QUESTION',
  output: "QU’AFFICHE CE PROGRAMME ?",
  bug: 'CHASSE AU BUG',
  fill: 'COMPLÈTE LE CODE',
  order: "REMETS DANS L’ORDRE",
  input: 'TAPE LA SORTIE EXACTE',
};

const LETTERS = 'ABCDEFGH';

/** Exception non rattrapée : fin du traceback Python (appels résumés par « … ») ou erreur de Node. */
export function traceback(raises: string): string {
  if (theme().compile.node) return `Uncaught ${raises}`;
  return `Traceback (most recent call last):\n  …\n${raises}`;
}

/** Ce que le petit terminal affiche une fois la réponse donnée. */
function runResult(q: Question): { text: string; kind: 'out' | 'err'; cmd?: string } | null {
  const v = q.verify;
  if (q.type === 'output') return { text: q.choices[q.answer], kind: 'out' };
  if (q.type === 'input') return { text: q.answer[0], kind: 'out' };
  if (q.type === 'bug') {
    if (v?.compileError && theme().compile.node) return { text: `${theme().compile.file}:${q.answer}\n${v.raises ?? 'SyntaxError: Unexpected token'}`, kind: 'err' };
    if (v?.compileError && theme().compile.script) return { text: `  File "${theme().compile.file}", line ${q.answer}\n${v.raises ?? 'SyntaxError: invalid syntax'}`, kind: 'err' };
    if (v?.raises) return { text: traceback(v.raises), kind: 'err' };
    if (v?.compileError) return { text: 'error: la compilation échoue (voir la ligne en rouge)', kind: 'err' };
    if (v?.sanitize) return { text: 'runtime error: le sanitizer a détecté une erreur mémoire ou un comportement indéfini !', kind: 'err', cmd: theme().compile.sanitize };
    if (v?.fix && v.expect !== undefined) return { text: v.expect, kind: 'out', cmd: `${theme().compile.run}   # version corrigée` };
    return null;
  }
  if (!q.code && q.type !== 'order') return null;
  if (v?.compileError) return { text: theme().compile.script ? v.raises ?? 'SyntaxError' : 'error: la compilation échoue', kind: 'err' };
  if (v?.raises) return { text: traceback(v.raises), kind: 'err' };
  if (v?.sanitize) return { text: 'runtime error: comportement indéfini !', kind: 'err' };
  if (v?.expect !== undefined) return { text: v.expect, kind: 'out' };
  return null;
}

function runIn(cv: CodeView | undefined, q: Question): void {
  const r = runResult(q);
  if (!cv || !r) return;
  if (r.cmd) cv.showConsole(r.cmd);
  cv.run(r.text, r.kind);
}

function codeTitle(code: string, extra = ''): string {
  const where = theme().compile.script || /\bint\s+main\s*\(/.test(code) ? '' : ' <span class="dim">· dans main()</span>';
  return `${theme().compile.file}${where}${extra ? ` <span class="dim">· ${extra}</span>` : ''}`;
}

function qWindow(host: HTMLElement, q: Question): HTMLElement {
  host.innerHTML = '';
  const win = el('div', { class: 'win' });
  win.append(el('div', { class: `qtype t-${q.type}`, text: TYPE_LABEL[q.type] }));
  win.append(el('div', { class: 'qprompt', html: md(q.prompt) }));
  host.append(win);
  return win;
}

function foot(html: string, onItems: () => void): HTMLElement {
  const f = el('div', { class: 'qfoot', html: `<span>${html}</span><span class="sp"></span>` });
  const b = el('button', { class: 'btn', html: 'OBJETS <span class="key">TAB</span>' });
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    onItems();
  });
  f.append(b);
  return f;
}

// ---------------- QCM / sortie / trou ----------------
class ChoiceUI implements QUI {
  hasCode: boolean;
  lines = 0;
  result: Promise<boolean>;
  readonly cv?: CodeView;
  private order: number[];
  private m: MenuHandle;
  private picked = -1;
  private struck = new Set<number>();

  constructor(private q: ChoiceQ | FillQ, hosts: QHosts) {
    this.hasCode = !!q.code;
    if (q.code) {
      this.cv = new CodeView(q.code, { title: codeTitle(q.code) });
      hosts.code.append(this.cv.el);
      if (runResult(q)) this.cv.showConsole();
      this.lines = q.code.split('\n').length;
    }
    const win = qWindow(hosts.q, q);
    this.order = shuffle(q.choices.map((_, i) => i));
    const mono = q.type !== 'choice';
    const cv = this.cv;
    const opts = this.order.map((ci, k) => {
      const c = q.choices[ci];
      const body = q.type === 'fill' && cv ? `<span class="mono">${cv.srcHtml(c)}</span>` : mono ? `<span class="mono">${escapeHtml(c)}</span>` : md(c);
      return { label: `<span class="lt">${LETTERS[k]}</span><span class="rep">${body}</span>` };
    });
    const holder = el('div', { class: 'qchoices' });
    win.append(holder);
    win.append(foot('<span class="key">↑↓</span> ou <span class="key">A-D</span> puis <span class="key">ENTRÉE</span>', () => void hosts.onItems()));
    const short = q.choices.every((c) => c.length <= 14) && q.choices.length >= 4;
    this.m = menu(holder, opts, {
      shortcuts: 'letters',
      cls: short ? 'cols' : '',
      grid: short,
      silentFirst: q.type !== 'fill',
      onMove: (k) => {
        if (q.type === 'fill') cv?.setBlank(q.choices[this.order[k]]);
      },
      onOther: (e) => {
        if (e.action === 'items') void hosts.onItems();
        else if (e.action === 'cancel' && !e.repeat) hosts.onFlee();
      },
    });
    if (short) holder.classList.add('ecu');
    this.result = this.m.result.then((k) => {
      this.picked = k;
      return this.order[k] === q.answer;
    });
  }

  duck(): string | null {
    const wrong = this.order
      .map((ci, k) => ({ ci, k }))
      .filter((x) => x.ci !== this.q.answer && !this.struck.has(x.k));
    if (wrong.length <= 1) return null;
    const n = Math.min(2, wrong.length - 1);
    for (const x of shuffle(wrong).slice(0, n)) {
      this.struck.add(x.k);
      this.m.disable(x.k, 'struck');
    }
    return n === 2 ? 'Coin ! Le canard a barré deux mauvaises réponses.' : 'Coin ! Le canard a barré une mauvaise réponse.';
  }

  reveal(correct: boolean): string {
    runIn(this.cv, this.q);
    const items = Array.from(this.m.el.children) as HTMLElement[];
    const good = this.order.indexOf(this.q.answer);
    items[good]?.classList.add('right');
    if (!correct && this.picked >= 0) items[this.picked]?.classList.add('wrong');
    const ans = this.q.choices[this.q.answer];
    if (this.q.type === 'fill') this.cv?.setBlank(ans, correct ? 'good' : 'badv');
    if (!correct && this.q.type === 'fill') setTimeout(() => this.cv?.setBlank(ans, 'good'), 500);
    const shown = this.q.type === 'choice' ? md(ans) : `<span class="mono">${escapeHtml(ans)}</span>`;
    return `Réponse : ${shown}`;
  }

  destroy(): void {
    this.m.close();
  }
}

// ---------------- Chasse au bug ----------------
class BugUI implements QUI {
  hasCode = true;
  lines: number;
  result: Promise<boolean>;
  readonly cv: CodeView;
  private cur = 0;
  private picked = -1;
  private dim = new Set<number>();
  private pop: () => void;
  private resolve!: (v: boolean) => void;
  private closed = false;

  constructor(private q: BugQ, hosts: QHosts) {
    this.cv = new CodeView(q.code, { title: codeTitle(q.code, 'trouve la ligne fautive') });
    hosts.code.append(this.cv.el);
    if (runResult(q)) this.cv.showConsole();
    this.lines = this.cv.rows.length;
    const win = qWindow(hosts.q, q);
    win.append(el('div', { class: 'qchoices txt dim', html: 'Déplace le curseur dans le code puis valide la ligne fautive. Tu peux aussi cliquer dessus.' }));
    win.append(foot('<span class="key">↑↓</span> ligne · <span class="key">ENTRÉE</span> accuser', () => void hosts.onItems()));
    this.cv.rows.forEach((r, i) => {
      if (!this.selectable(i)) return;
      r.classList.add('pick');
      r.addEventListener('pointerenter', () => this.moveTo(i));
      r.addEventListener('click', () => {
        this.moveTo(i);
        this.choose();
      });
    });
    this.cur = this.next(-1, 1);
    this.render();
    this.result = new Promise((r) => (this.resolve = r));
    this.pop = input.push((e) => {
      if (e.action === 'up') this.moveTo(this.next(this.cur, -1));
      else if (e.action === 'down') this.moveTo(this.next(this.cur, 1));
      else if (e.action === 'confirm' && !e.repeat) this.choose();
      else if (e.action === 'items') void hosts.onItems();
      else if (e.action === 'cancel' && !e.repeat) hosts.onFlee();
    });
  }

  private selectable(i: number): boolean {
    const t = this.cv.rows[i]?.textContent ?? '';
    return t.replace(/^\d+/, '').trim().length > 0 && !this.dim.has(i);
  }

  private next(from: number, d: number): number {
    const n = this.cv.rows.length;
    for (let k = 1; k <= n; k++) {
      const i = (((from + d * k) % n) + n) % n;
      if (this.selectable(i)) return i;
    }
    return Math.max(0, from);
  }

  private moveTo(i: number): void {
    if (this.closed || i === this.cur || !this.selectable(i)) return;
    this.cur = i;
    audio.sfx('cursor');
    this.render();
  }

  private render(): void {
    this.cv.clear('sel');
    this.cv.mark(this.cur, 'sel');
    this.cv.scrollTo(this.cur);
  }

  private choose(): void {
    if (this.closed) return;
    this.closed = true;
    audio.sfx('select');
    this.picked = this.cur;
    this.pop();
    this.resolve(this.cur + 1 === this.q.answer);
  }

  duck(): string | null {
    const cands = this.cv.rows.map((_, i) => i).filter((i) => this.selectable(i) && i !== this.q.answer - 1);
    if (cands.length <= 2) return null;
    const keep = new Set(shuffle(cands).slice(0, 2));
    for (const i of cands) if (!keep.has(i)) {
      this.dim.add(i);
      this.cv.mark(i, 'dimmed');
      this.cv.mark(i, 'pick', false);
    }
    if (!this.selectable(this.cur)) this.cur = this.next(this.cur, 1);
    this.render();
    return 'Coin ! Le canard a éliminé les lignes innocentes : il en reste trois.';
  }

  reveal(correct: boolean): string {
    runIn(this.cv, this.q);
    this.cv.clear('sel');
    const bi = this.q.answer - 1;
    this.cv.mark(bi, 'bug');
    if (!correct && this.picked >= 0) this.cv.mark(this.picked, 'sel');
    const fix = this.q.verify?.fix;
    if (fix) {
      const row = el('div', { class: 'ln fixline ok' }, [el('span', { class: 'no' }, [el('span', { class: 'ico ico-check' })]), el('span', { class: 'src', html: this.cv.srcHtml(fix) })]);
      this.cv.rows[bi].after(row);
      requestAnimationFrame(() => this.cv.fit());
      return `Ligne ${this.q.answer}, à corriger en : <span class="mono">${escapeHtml(fix.trim())}</span>`;
    }
    return `Le bug était à la ligne ${this.q.answer}.`;
  }

  destroy(): void {
    if (!this.closed) {
      this.closed = true;
      this.pop();
    }
  }
}

// ---------------- Remettre dans l'ordre ----------------
class OrderUI implements QUI {
  hasCode = true;
  lines: number;
  result: Promise<boolean>;
  readonly cv: CodeView;
  private cur = 0;
  private grabbed = -1;
  private order: string[];
  private btn: HTMLButtonElement;
  private pop: () => void;
  private resolve!: (v: boolean) => void;
  private closed = false;

  /** Lignes à ranger : les lignes vides (séparation des fonctions) ne se déplacent pas, elles reviennent à la correction. */
  private want: string[];

  constructor(private q: OrderQ, hosts: QHosts) {
    const target = q.lines.join('\n');
    this.want = q.lines.filter((l) => l.trim() !== '');
    let o = shuffle(this.want);
    for (let k = 0; k < 8 && o.join('\n') === this.want.join('\n'); k++) o = shuffle(this.want);
    this.order = o;
    this.lines = q.lines.length;
    this.cv = new CodeView(this.order.join('\n'), { title: codeTitle(target, 'à remettre dans l’ordre') });
    hosts.code.append(this.cv.el);
    if (runResult(q)) this.cv.showConsole();
    const win = qWindow(hosts.q, q);
    win.append(el('div', { class: 'qchoices txt dim', html: '<span class="key">ENTRÉE</span> pour prendre une ligne, <span class="key">↑↓</span> pour la déplacer, <span class="key">ENTRÉE</span> pour la poser. Souris : clique une ligne puis sa nouvelle place.' }));
    this.btn = el('button', { class: 'btn', html: 'VALIDER L’ORDRE' });
    this.btn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.submit();
    });
    const f = foot('', () => void hosts.onItems());
    f.prepend(this.btn);
    win.append(f);
    this.result = new Promise((r) => (this.resolve = r));
    this.render();
    this.pop = input.push((e) => {
      if (e.action === 'up') this.move(-1);
      else if (e.action === 'down') this.move(1);
      else if (e.action === 'confirm' && !e.repeat) this.confirm();
      else if (e.action === 'items') void hosts.onItems();
      else if (e.action === 'cancel' && !e.repeat) {
        if (this.grabbed >= 0) {
          this.grabbed = -1;
          this.render();
        } else hosts.onFlee();
      }
    });
  }

  private render(): void {
    this.cv.setCode(this.order.join('\n'));
    this.cv.rows.forEach((r, i) => {
      r.classList.add('pick');
      r.classList.toggle('sel', i === this.cur);
      r.classList.toggle('grab', i === this.grabbed);
      r.addEventListener('click', () => this.click(i));
    });
    this.btn.classList.toggle('sel', this.cur === this.order.length);
  }

  private move(d: number): void {
    if (this.closed) return;
    const n = this.order.length;
    if (this.grabbed >= 0) {
      const j = this.grabbed + d;
      if (j < 0 || j >= n) return;
      [this.order[this.grabbed], this.order[j]] = [this.order[j], this.order[this.grabbed]];
      this.grabbed = j;
      this.cur = j;
    } else {
      this.cur = Math.max(0, Math.min(n, this.cur + d));
    }
    audio.sfx('cursor');
    this.render();
  }

  private confirm(): void {
    if (this.closed) return;
    if (this.cur === this.order.length) return this.submit();
    this.grabbed = this.grabbed === this.cur ? -1 : this.cur;
    audio.sfx(this.grabbed >= 0 ? 'select' : 'thud');
    this.render();
  }

  private click(i: number): void {
    if (this.closed) return;
    if (this.grabbed < 0) {
      this.grabbed = i;
      this.cur = i;
      audio.sfx('select');
    } else {
      const [line] = this.order.splice(this.grabbed, 1);
      this.order.splice(i, 0, line);
      this.grabbed = -1;
      this.cur = i;
      audio.sfx('thud');
    }
    this.render();
  }

  private submit(): void {
    if (this.closed) return;
    this.closed = true;
    audio.sfx('select');
    this.pop();
    this.resolve(this.order.every((l, i) => l === this.want[i]));
  }

  duck(): string | null {
    const i = this.order.findIndex((l, k) => l !== this.want[k]);
    if (i < 0) return null;
    const want = this.want[i];
    const j = this.order.findIndex((l, k) => k > i && l === want);
    if (j < 0) return null;
    const [line] = this.order.splice(j, 1);
    this.order.splice(i, 0, line);
    this.grabbed = -1;
    this.cur = i;
    this.render();
    this.cv.mark(i, 'ok');
    return `Coin ! Le canard a remis la ligne ${i + 1} à sa place.`;
  }

  reveal(correct: boolean): string {
    this.cv.setCode(this.q.lines.join('\n'));
    this.cv.rows.forEach((r) => r.classList.add('ok'));
    runIn(this.cv, this.q);
    return correct ? 'Programme reconstitué !' : 'Voici le bon ordre, à gauche.';
  }

  destroy(): void {
    if (!this.closed) {
      this.closed = true;
      this.pop();
    }
  }
}

// ---------------- Saisie de la sortie ----------------
class InputUI implements QUI {
  hasCode: boolean;
  lines = 0;
  result: Promise<boolean>;
  readonly cv?: CodeView;
  private inp: HTMLInputElement;
  private pop: () => void;
  private resolve!: (v: boolean) => void;
  private closed = false;

  constructor(private q: InputQ, private hosts: QHosts) {
    this.hasCode = !!q.code;
    if (q.code) {
      const cv = new CodeView(q.code, { title: codeTitle(q.code) });
      hosts.code.append(cv.el);
      cv.showConsole();
      this.cv = cv;
      this.lines = q.code.split('\n').length;
    }
    const win = qWindow(hosts.q, q);
    this.inp = el('input', { class: 'qinput', maxlength: '80', spellcheck: 'false', autocomplete: 'off', placeholder: 'sortie…' });
    const wrap = el('div', { class: 'qchoices' }, [this.inp]);
    win.append(wrap);
    const b = el('button', { class: 'btn', html: 'VALIDER' });
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      this.submit();
    });
    const f = foot('<span class="key">ENTRÉE</span> valider', () => this.items());
    f.prepend(b);
    win.append(f);
    win.addEventListener('click', () => this.inp.focus());
    setTimeout(() => this.inp.focus(), 60);
    this.result = new Promise((r) => (this.resolve = r));
    this.pop = input.push((e) => {
      if (e.action === 'confirm' && !e.repeat) {
        if (document.activeElement === this.inp) this.submit();
        else this.inp.focus();
      } else if (e.action === 'items') this.items();
      else if (e.action === 'cancel' && !e.repeat) {
        this.inp.blur();
        hosts.onFlee();
      }
    });
  }

  private items(): void {
    this.inp.blur();
    void this.hosts.onItems().then(() => {
      if (!this.closed) this.inp.focus();
    });
  }

  private norm(s: string): string {
    return s.trim().replace(/\s+/g, ' ');
  }

  private submit(): void {
    if (this.closed) return;
    const v = this.norm(this.inp.value);
    if (!v) {
      audio.sfx('error');
      return;
    }
    this.closed = true;
    this.inp.disabled = true;
    this.inp.blur();
    audio.sfx('select');
    this.pop();
    this.resolve(this.q.answer.some((a) => this.norm(a) === v));
  }

  duck(): string | null {
    const a = this.q.answer[0];
    return `Coin ! La sortie fait ${a.length} caractère${a.length > 1 ? 's' : ''} et commence par « ${a[0]} ».`;
  }

  reveal(): string {
    runIn(this.cv, this.q);
    return `Sortie attendue : <span class="mono">${escapeHtml(this.q.answer[0])}</span>`;
  }

  destroy(): void {
    if (!this.closed) {
      this.closed = true;
      this.pop();
    }
  }
}

export function createQUI(q: Question, hosts: QHosts): QUI {
  hosts.code.innerHTML = '';
  switch (q.type) {
    case 'choice':
    case 'output':
    case 'fill':
      return new ChoiceUI(q, hosts);
    case 'bug':
      return new BugUI(q, hosts);
    case 'order':
      return new OrderUI(q, hosts);
    case 'input':
      return new InputUI(q, hosts);
  }
}

export function questionHasCode(q: Question): boolean {
  return q.type === 'bug' || q.type === 'order' || !!q.code;
}
