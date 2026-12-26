// Aides d'écriture pour le contenu des cartouches.

/**
 * Bloc de code : garde les antislashs tels quels (String.raw) et retire l'indentation commune.
 *   c`
 *     std::cout << "x\n";
 *   `
 */
export function c(strings: TemplateStringsArray, ...vals: unknown[]): string {
  const raw = String.raw({ raw: strings.raw }, ...vals);
  const lines = raw.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => (/^ */.exec(l) as RegExpExecArray)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join('\n');
}

/** Bloc de code Python (mêmes règles que `c`). */
export const py = c;

/** Même chose, mais renvoie les lignes (questions « remets dans l'ordre »). */
export function lines(strings: TemplateStringsArray, ...vals: unknown[]): string[] {
  return c(strings, ...vals).split('\n');
}

/**
 * Bloc de code JavaScript : comme `c`, mais \` et \${ (obligatoires dans un gabarit TypeScript)
 * redeviennent ` et ${ : on peut écrire des gabarits JS dans le code.
 */
export function js(strings: TemplateStringsArray, ...vals: unknown[]): string {
  return c(strings, ...vals).replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
}

/** Même chose, ligne par ligne (questions « remets dans l'ordre »). */
export function jsLines(strings: TemplateStringsArray, ...vals: unknown[]): string[] {
  return js(strings, ...vals).split('\n');
}
