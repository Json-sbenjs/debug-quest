// Fabrique de questions de la cartouche Rust. La bonne réponse est toujours écrite en premier : le jeu mélange.
import type { LessonPage, Level, Question, Verify } from '../types';

type Draft = Question extends infer Q ? (Q extends Question ? Omit<Q, 'id'> : never) : never;

/** « Qu'affiche ce programme ? » */
export const out = (code: string, choices: string[], explain: string, prompt = 'Qu’affiche ce programme ?'): Draft =>
  ({ type: 'output', prompt, code, choices, answer: 0, explain, verify: { expect: choices[0] } });

/** Taper la sortie exacte. */
export const tape = (code: string, answer: string, explain: string, prompt = 'Tape exactement ce qu’affiche ce programme :'): Draft =>
  ({ type: 'input', prompt, code, answer: [answer], explain, verify: { expect: answer } });

/** Compléter le trou `___`. */
export const trou = (prompt: string, code: string, choices: string[], expect: string, explain: string): Draft =>
  ({ type: 'fill', prompt, code, choices, answer: 0, explain, verify: { expect } });

/** Trouver la ligne fautive. `refuse` : ne compile pas ; `panique` : s'arrête en pleine exécution ; `faux` : mauvais résultat. */
export const bug = (kind: 'refuse' | 'panique' | 'faux', prompt: string, code: string, answer: number, fix: string, expect: string, explain: string): Draft =>
  ({ type: 'bug', prompt, code, answer, explain, verify: { fix, expect, ...(kind === 'refuse' ? { compileError: true } : kind === 'panique' ? { sanitize: true } : {}) } });

/** QCM ; `verify.program` contient la preuve à compiler. */
export const qcm = (prompt: string, choices: string[], explain: string, verify: Verify, code?: string): Draft =>
  ({ type: 'choice', prompt, choices, answer: 0, explain, verify, ...(code ? { code } : {}) });

/** Remettre les lignes dans l'ordre. */
export const ordre = (prompt: string, lines: string[], expect: string, explain: string): Draft =>
  ({ type: 'order', prompt, lines, explain, verify: { expect } });

export function niveau(id: string, name: string, monsters: string[], lesson: LessonPage[], drafts: Draft[], boss?: Level['boss']): Level {
  const questions = drafts.map((q, i) => ({ ...q, id: `rs-${id.toLowerCase()}-${'abcdefghijkl'[i]}` }) as Question);
  return { id, name, goal: boss ? (id === '8-B' ? 8 : 6) : 4, monsters, lesson, questions, ...(boss ? { boss } : {}) };
}
