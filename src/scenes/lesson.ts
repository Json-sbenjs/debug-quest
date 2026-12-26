// Leçons du mentor de la cartouche : pages de texte + exemples de code.
import type { LessonPage } from '../content/types';
import { currentPack } from '../game/theme';
import { CodeView } from '../ui/codeview';
import { overlay, say } from '../ui/widgets';
import { el } from '../engine/util';
import { audio } from '../engine/audio';
import { traceback } from './questions';

export async function showLesson(title: string, pages: LessonPage[]): Promise<void> {
  const ov = overlay();
  audio.sfx('open');
  const banner = el('div', { class: 'lesson-banner', text: `LEÇON · ${title}` });
  const counter = el('div', { class: 'lesson-page' });
  ov.append(banner, counter);
  let codeWin: HTMLElement | null = null;
  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    counter.textContent = `PAGE ${i + 1}/${pages.length}`;
    codeWin?.remove();
    codeWin = null;
    if (p.code) {
      const n = p.code.split('\n').length;
      const cv = new CodeView(p.code, { title: `exemple.${currentPack().ext}`, cls: `lesson-code ${n < 12 ? 'short' : ''}` });
      cv.el.style.position = 'absolute';
      codeWin = cv.el;
      ov.append(codeWin);
      if (p.out !== undefined || p.err) cv.run(p.out ?? '', 'out', p.err ? traceback(p.err) : '');
      // hauteur juste nécessaire pour lire le code à la taille nette
      const h = cv.natural(15);
      if (h !== null && h <= 384) cv.el.style.height = `${h}px`;
      requestAnimationFrame(() => cv.fit());
    }
    await say([{ text: p.text, portrait: 'mentor' }]);
  }
  codeWin?.remove();
  banner.remove();
  counter.remove();
}
