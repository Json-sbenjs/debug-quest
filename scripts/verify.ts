// Vérifie chaque question des cartouches avec le vrai compilateur.
//   npm run verify              -> toutes les cartouches
//   npm run verify -- c         -> seulement la cartouche C (gcc)
//   npm run verify -- cpp 3-2   -> cartouche C++, questions dont l'id contient "3-2"
//   npm run verify -- py        -> seulement la cartouche Python (python3)
//   npm run verify -- rs        -> seulement la cartouche Rust (rustc)
//   npm run verify -- js        -> seulement la cartouche JavaScript (node)
// Variables : PYTHON (Python), NODEJS (JavaScript), RUSTC / RSEDITION (Rust), CXX / CXXSTD (C++), CC / CSTD (C).
import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { cpus, tmpdir } from 'node:os';
import { join } from 'node:path';
import { PACKS } from '../src/content/index';
import type { Question, Verify } from '../src/content/types';

interface Toolchain {
  label: string;
  cc: string;
  file: string;
  flags: string[];
  link: string[];
  prelude: string;
  open: string;
  close: string;
  /** Recompile aussi les programmes « corrects » avec les sanitizers : ils ne doivent contenir aucun UB. */
  strict: boolean;
  /** Rust : « sanitize » veut dire que le programme doit paniquer (code 101). */
  panic?: boolean;
  /** Python : pas de compilation, chaque programme est exécuté deux fois, avec deux graines de hachage. */
  script?: boolean;
  /** JavaScript : comme Python, mais avec Node (module ES : mode strict, await au premier niveau). */
  node?: boolean;
}

const CPP_HEADERS = [
  'iostream', 'string', 'vector', 'map', 'set', 'unordered_map', 'unordered_set', 'memory', 'algorithm',
  'numeric', 'utility', 'optional', 'functional', 'array', 'sstream', 'stdexcept', 'tuple', 'variant',
  'string_view', 'type_traits', 'cstring', 'list', 'deque', 'iterator', 'cmath', 'climits', 'cstdint',
  'stack', 'queue', 'cstdlib', 'exception', 'initializer_list', 'limits', 'ranges', 'concepts', 'span', 'compare',
];
const C_HEADERS = [
  'stdio.h', 'stdlib.h', 'string.h', 'stdint.h', 'stdbool.h', 'limits.h', 'ctype.h', 'stddef.h', 'assert.h',
  'stdarg.h', 'math.h', 'errno.h',
];

const cxx = process.env.CXX ?? 'g++';
const cc = process.env.CC ?? 'gcc';
const CHAINS: Record<string, Toolchain> = {
  cpp: {
    label: `${cxx} -std=${process.env.CXXSTD ?? 'c++20'}`,
    cc: cxx,
    file: 'main.cpp',
    flags: [`-std=${process.env.CXXSTD ?? 'c++20'}`],
    link: [],
    prelude: CPP_HEADERS.map((h) => `#include <${h}>`).join('\n') + '\n',
    open: 'int main() {\n',
    close: '\n}\n',
    strict: !!process.env.STRICT,
  },
  c: {
    label: `${cc} -std=${process.env.CSTD ?? 'c17'} (erreurs de gcc 14 activées)`,
    cc,
    file: 'main.c',
    // gcc 14 transforme ces avertissements en erreurs : on reproduit ce comportement moderne.
    flags: [
      `-std=${process.env.CSTD ?? 'c17'}`,
      '-Werror=implicit-function-declaration', '-Werror=int-conversion',
      '-Werror=incompatible-pointer-types', '-Werror=implicit-int',
    ],
    link: ['-lm'],
    prelude: C_HEADERS.map((h) => `#include <${h}>`).join('\n') + '\n',
    open: 'int main(void) {\n',
    close: '\n}\n',
    strict: true,
  },
};

CHAINS.rs = {
  label: `${process.env.RUSTC ?? 'rustc'} --edition ${process.env.RSEDITION ?? '2024'}`,
  cc: process.env.RUSTC ?? 'rustc',
  file: 'main.rs',
  flags: ['--edition', process.env.RSEDITION ?? '2024', '-A', 'warnings', '-C', 'debuginfo=0'],
  link: [],
  prelude: '',
  open: 'fn main() {\n',
  close: '\n}\n',
  strict: false,
  panic: true,
};

CHAINS.py = {
  label: `${process.env.PYTHON ?? 'python3'} (chaque programme est exécuté deux fois, avec deux graines de hachage)`,
  cc: process.env.PYTHON ?? 'python3',
  file: 'main.py',
  flags: [],
  link: [],
  prelude: '',
  open: '',
  close: '',
  strict: false,
  script: true,
};

CHAINS.js = {
  ...CHAINS.py,
  label: `${process.env.NODEJS ?? 'node'} (module ES, chaque programme est exécuté deux fois)`,
  cc: process.env.NODEJS ?? 'node',
  file: 'main.js',
  node: true,
};

let T: Toolchain = CHAINS.cpp;

/** NOSAN=1 : pas de sanitizers (ex. clang sans runtime ASan) ; on ne compare que les sorties. */
const NOSAN = !!process.env.NOSAN;

function program(src: string): string {
  if (T.script) return `${src}\n`;
  return (T.panic ? /\bfn\s+main\s*\(/ : /\bint\s+main\s*\(/).test(src) ? `${T.prelude}${src}\n` : `${T.prelude}${T.open}${src}${T.close}`;
}

interface Build {
  compiled: boolean;
  cerr: string;
  out: string;
  err: string;
  code: number | null;
  timeout: boolean;
}

function run(
  cmd: string, args: string[], cwd: string, timeout: number, leaks = true,
  more: { stdin?: string; env?: Record<string, string> } = {},
): Promise<{ code: number | null; out: string; err: string; timeout: boolean }> {
  return new Promise((resolve) => {
    const env = { ...process.env, ASAN_OPTIONS: `detect_leaks=${leaks ? 1 : 0}:detect_stack_use_after_return=1:abort_on_error=0`, ...more.env };
    const child = execFile(cmd, args, { cwd, timeout, maxBuffer: 1 << 20, env }, (e, stdout, stderr) => {
      const err = e as (NodeJS.ErrnoException & { code?: number | string; killed?: boolean; signal?: string }) | null;
      resolve({
        code: err ? (typeof err.code === 'number' ? err.code : 1) : 0,
        out: String(stdout),
        err: String(stderr),
        timeout: !!err && (err.killed === true || err.signal === 'SIGTERM'),
      });
    });
    // L'entrée standard est toujours fermée : un input() sans texte prévu reçoit EOF au lieu d'attendre.
    child.stdin?.on('error', () => undefined);
    child.stdin?.end(more.stdin ?? '');
  });
}

async function build(src: string, opts: { sanitize?: boolean; exec?: boolean; leaks?: boolean; strictFormat?: boolean; stdin?: string; seed?: string } = {}): Promise<Build> {
  const dir = await mkdtemp(join(tmpdir(), 'dq-'));
  try {
    await writeFile(join(dir, T.file), program(src));
    if (T.script) {
      if (T.node) await writeFile(join(dir, 'package.json'), '{ "type": "module" }\n');
      const env: Record<string, string> = T.node ? { NODE_OPTIONS: '', NO_COLOR: '1' } : { PYTHONIOENCODING: 'utf-8', PYTHONDONTWRITEBYTECODE: '1', PYTHONHASHSEED: opts.seed ?? '0', PYTHONWARNINGS: 'default' };
      const syntax = "import sys; compile(open(sys.argv[1], encoding='utf-8').read(), sys.argv[1], 'exec')";
      const s = await run(T.cc, T.node ? ['--check', T.file] : ['-c', syntax, T.file], dir, 20000, false, { env });
      if (s.code !== 0) return { compiled: false, cerr: s.err, out: '', err: '', code: null, timeout: false };
      if (opts.exec === false) return { compiled: true, cerr: '', out: '', err: '', code: null, timeout: false };
      const p = await run(T.cc, [T.file], dir, 4000, false, { env, stdin: opts.stdin });
      return { compiled: true, cerr: '', out: p.out, err: p.err, code: p.code, timeout: p.timeout };
    }
    const exe = process.platform === 'win32' ? 'prog.exe' : 'prog';
    const flags = [...T.flags, ...(T.panic ? [] : ['-O0']), '-o', exe, T.file, ...T.link];
    if (opts.sanitize && !T.panic) flags.unshift('-fsanitize=address,undefined', '-fno-sanitize-recover=all', '-g');
    // La troncature par snprintf est bien définie (et parfois voulue) : seul le vrai mauvais format est une erreur.
    if (opts.strictFormat && !T.panic) flags.unshift('-Wformat', '-Werror=format', '-Wno-format-truncation');
    const c = await run(T.cc, flags, dir, 60000);
    if (c.code !== 0) return { compiled: false, cerr: c.err, out: '', err: '', code: null, timeout: false };
    if (opts.exec === false) return { compiled: true, cerr: '', out: '', err: '', code: null, timeout: false };
    const r = await run(join(dir, exe), [], dir, 4000, opts.leaks ?? true);
    return { compiled: true, cerr: '', out: r.out, err: r.err, code: r.code, timeout: r.timeout };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

const tidy = (s: string) => s.replace(/\s+$/, '');
const firstLine = (s: string) => s.split('\n').find((l) => l.includes('error')) ?? s.split('\n')[0] ?? '';
// g++ 15 active les assertions de libstdc++ : v[3] hors limites y est arrêté avant même AddressSanitizer
const SAN_RE = /runtime error|AddressSanitizer|LeakSanitizer|UndefinedBehaviorSanitizer|Assertion '[^\n]*' failed/;

/** Mode strict : le programme « correct » ne doit déclencher aucun sanitizer et garder la même sortie. */
async function strictCheck(src: string, label: string, errs: string[], want?: string): Promise<void> {
  if (!T.strict || NOSAN) return;
  const b = await build(src, { sanitize: true, leaks: false, strictFormat: true });
  if (!b.compiled) {
    errs.push(`${label} : avertissement de format ou erreur sous sanitizers : ${firstLine(b.cerr)}`);
    return;
  }
  if (SAN_RE.test(b.err)) errs.push(`${label} : comportement indéfini détecté ! ${b.err.split('\n').find((l) => SAN_RE.test(l)) ?? ''}`);
  else if (want !== undefined && tidy(b.out) !== want) errs.push(`${label} : sortie différente sous sanitizers « ${tidy(b.out)} »`);
}

async function expectRun(src: string, v: Verify, label: string, errs: string[], want?: string): Promise<void> {
  const b = await build(src);
  if (!b.compiled) {
    errs.push(`${label} ne compile pas : ${firstLine(b.cerr)}`);
    return;
  }
  if (T.panic && b.code) errs.push(`${label} s'arrête avec le code ${b.code} : ${firstLine(b.err)}`);
  if (b.timeout) {
    errs.push(`${label} : délai dépassé (boucle infinie ?)`);
    return;
  }
  const out = tidy(b.out);
  const target = want ?? v.expect;
  if (target !== undefined && out !== target) errs.push(`${label} affiche « ${out} » au lieu de « ${target} »`);
  await strictCheck(src, label, errs, target);
}

async function expectFail(src: string, label: string, errs: string[]): Promise<void> {
  const b = await build(src, { exec: false });
  if (b.compiled) errs.push(`${label} compile alors qu'il ne devrait pas`);
}

async function expectSanitizer(src: string, label: string, errs: string[]): Promise<void> {
  if (NOSAN) {
    const c = await build(src, { exec: false });
    if (!c.compiled) errs.push(`${label} ne compile pas : ${firstLine(c.cerr)}`);
    return;
  }
  const b = await build(src, { sanitize: true });
  if (!b.compiled) {
    errs.push(`${label} ne compile pas (sanitize) : ${firstLine(b.cerr)}`);
    return;
  }
  if (T.panic ? b.code !== 101 : !SAN_RE.test(b.err)) errs.push(`${label} : aucun ${T.panic ? 'panic' : 'sanitizer'} déclenché (code ${b.code})`);
}

// ---------------------------------------------------------------- Python (interprété)

/** La ligne qui nomme l'erreur : dernière du traceback Python, « TypeError: … » chez Node. */
const lastLine = (s: string): string => {
  const ls = s.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!T.node) return ls.pop() ?? '';
  return ls.find((l) => /^(\w*Error|Uncaught|\[UnhandledPromiseRejection)\b/.test(l)) ?? ls.find((l) => !/^(file:|\/|at |Node\.js|\^)/.test(l)) ?? '';
};
const crashed = (b: Build): boolean => b.code !== 0 && (T.node ? b.err.trim() !== '' : /Traceback \(most recent call last\)/.test(b.err));
const QUI = (): string => (T.node ? 'Node' : 'Python');

/** Le programme doit tourner sans exception ni avertissement, et afficher `want`, quelle que soit la graine de hachage. */
async function pyRun(src: string, label: string, errs: string[], want: string | undefined, stdin?: string): Promise<void> {
  const b = await build(src, { stdin });
  if (!b.compiled) {
    errs.push(`${label} : erreur de syntaxe « ${lastLine(b.cerr)} »`);
    return;
  }
  if (b.timeout) {
    errs.push(`${label} : délai dépassé (boucle infinie ?)`);
    return;
  }
  if (crashed(b)) {
    errs.push(`${label} s'arrête sur une exception « ${lastLine(b.err)} »`);
    return;
  }
  if (b.err.trim()) errs.push(`${label} écrit sur la sortie d'erreur « ${lastLine(b.err)} »`);
  const out = tidy(b.out);
  if (want !== undefined && out !== want) errs.push(`${label} affiche « ${out} » au lieu de « ${want} »`);
  const again = await build(src, { stdin, seed: '4242' });
  if (tidy(again.out) !== out) errs.push(`${label} : la sortie change d'une exécution à l'autre (ordre d'un set ?)`);
}

/** Le programme doit s'arrêter sur l'exception `raises`. */
async function pyRaises(src: string, label: string, errs: string[], raises: string, stdin?: string): Promise<void> {
  const b = await build(src, { stdin });
  if (!b.compiled) {
    errs.push(`${label} : erreur de syntaxe au lieu de ${raises} : « ${lastLine(b.cerr)} »`);
    return;
  }
  if (b.timeout) {
    errs.push(`${label} : délai dépassé au lieu de ${raises}`);
    return;
  }
  if (!crashed(b)) {
    errs.push(`${label} devrait lever ${raises}, mais il affiche « ${tidy(b.out)} »`);
    return;
  }
  const last = lastLine(b.err);
  if (!last.startsWith(raises)) errs.push(`${label} lève « ${last} » au lieu de « ${raises} »`);
}

/** L'interpréteur doit refuser le programme (erreur de syntaxe), sur la ligne `line` si elle est donnée. */
async function pySyntax(src: string, label: string, errs: string[], raises?: string, line?: number): Promise<void> {
  const b = await build(src, { exec: false });
  if (b.compiled) {
    errs.push(`${label} devrait être refusé par ${QUI()} (erreur de syntaxe)`);
    return;
  }
  const last = lastLine(b.cerr);
  if (raises && !last.startsWith(raises)) errs.push(`${label} : « ${last} » au lieu de « ${raises} »`);
  const at = (T.node ? /main\.js:(\d+)/ : /File "main\.py", line (\d+)/).exec(b.cerr);
  if (line !== undefined && (!at || Number(at[1]) !== line)) errs.push(`${label} : ${QUI()} signale la ligne ${at?.[1] ?? '?'} et non la ligne ${line}`);
}

async function checkPy(q: Question): Promise<string[]> {
  const errs: string[] = [];
  const v = q.verify;
  if ('choices' in q) {
    if (q.answer < 0 || q.answer >= q.choices.length) errs.push('index de réponse invalide');
    if (new Set(q.choices).size !== q.choices.length) errs.push('choix en double');
  }
  if (!v) {
    if (q.type !== 'choice') errs.push('aucune métadonnée verify');
    return errs;
  }
  const stdin = v.stdin;
  switch (q.type) {
    case 'output': {
      const want = q.choices[q.answer];
      if (v.expect !== undefined && v.expect !== want) errs.push('expect ≠ bonne réponse');
      const b = await build(q.code!, { stdin });
      if (b.compiled && !crashed(b)) {
        q.choices.forEach((c, i) => {
          if (i !== q.answer && c === tidy(b.out)) errs.push(`le choix « ${c} » est aussi la vraie sortie`);
        });
      }
      await pyRun(q.code!, 'le code', errs, want, stdin);
      break;
    }
    case 'input': {
      await pyRun(q.code!, 'le code', errs, q.answer[0], stdin);
      break;
    }
    case 'fill': {
      if ((q.code.match(/___/g) ?? []).length !== 1) errs.push('il faut exactement un trou ___');
      await Promise.all(q.choices.map(async (choice, i) => {
        const src = q.code.replace('___', choice);
        if (i === q.answer) {
          if (v.raises) await pyRaises(src, `bonne réponse « ${choice} »`, errs, v.raises, stdin);
          else await pyRun(src, `bonne réponse « ${choice} »`, errs, v.expect, stdin);
          return;
        }
        const b = await build(src, { stdin });
        if (b.compiled && !b.timeout && !crashed(b) && v.expect !== undefined && tidy(b.out) === v.expect) {
          errs.push(`le mauvais choix « ${choice} » donne aussi « ${v.expect} »`);
        }
      }));
      break;
    }
    case 'order': {
      await pyRun(q.lines.join('\n'), 'le programme ordonné', errs, v.expect, stdin);
      break;
    }
    case 'bug': {
      const n = q.code.split('\n').length;
      if (q.answer < 1 || q.answer > n) errs.push('numéro de ligne invalide');
      if (v.compileError) await pySyntax(q.code, 'le code bogué', errs, v.raises, q.answer);
      else if (v.raises) await pyRaises(q.code, 'le code bogué', errs, v.raises, stdin);
      else {
        const b = await build(q.code, { stdin });
        if (!b.compiled) errs.push(`le code bogué devrait être accepté par ${QUI()} : « ${lastLine(b.cerr)} »`);
        else if (crashed(b)) errs.push(`le code bogué lève une exception non annoncée « ${lastLine(b.err)} »`);
        else if (v.expect !== undefined && tidy(b.out) === v.expect) errs.push('le code bogué affiche déjà la sortie attendue');
      }
      if (v.fix === undefined) errs.push('il manque la ligne corrigée (fix)');
      else {
        const ls = q.code.split('\n');
        ls[q.answer - 1] = v.fix;
        await pyRun(ls.join('\n'), 'la version corrigée', errs, v.expect, stdin);
      }
      break;
    }
    case 'choice': {
      const src = v.program ?? q.code;
      if (!src) {
        errs.push('verify sans programme');
        break;
      }
      if (v.compileError) await pySyntax(src, 'le programme', errs, v.raises);
      else if (v.raises) await pyRaises(src, 'le programme', errs, v.raises, stdin);
      else if (v.compileOnly) {
        const b = await build(src, { exec: false });
        if (!b.compiled) errs.push(`le programme devrait être accepté par ${QUI()} : « ${lastLine(b.cerr)} »`);
      } else await pyRun(src, 'le programme', errs, v.expect, stdin);
      break;
    }
  }
  return errs;
}

// ---------------------------------------------------------------- C, C++, Rust

async function check(q: Question): Promise<string[]> {
  const errs: string[] = [];
  const v = q.verify;
  if ('choices' in q) {
    if (q.answer < 0 || q.answer >= q.choices.length) errs.push('index de réponse invalide');
    if (new Set(q.choices).size !== q.choices.length) errs.push('choix en double');
  }
  if (!v) {
    if (q.type !== 'choice') errs.push('aucune métadonnée verify');
    return errs;
  }
  switch (q.type) {
    case 'output': {
      const b = await build(q.code!);
      if (!b.compiled) {
        errs.push(`ne compile pas : ${firstLine(b.cerr)}`);
        break;
      }
      if (T.panic && b.code) errs.push(`s'arrête avec le code ${b.code}`);
      const out = tidy(b.out);
      const want = q.choices[q.answer];
      if (out !== want) errs.push(`sortie réelle « ${out} » ≠ bonne réponse « ${want} »`);
      if (v.expect !== undefined && v.expect !== want) errs.push('expect ≠ bonne réponse');
      q.choices.forEach((c, i) => {
        if (i !== q.answer && c === out) errs.push(`le choix « ${c} » est aussi la vraie sortie`);
      });
      await strictCheck(q.code!, 'le code', errs, want);
      break;
    }
    case 'input': {
      await expectRun(q.code!, v, 'le code', errs, q.answer[0]);
      break;
    }
    case 'fill': {
      if ((q.code.match(/___/g) ?? []).length !== 1) errs.push('il faut exactement un trou ___');
      await Promise.all(q.choices.map(async (choice, i) => {
        const src = q.code.replace('___', choice);
        if (i === q.answer) {
          await expectRun(src, v, `bonne réponse « ${choice} »`, errs);
        } else {
          const b = await build(src);
          if (b.compiled && !b.timeout && v.expect !== undefined && tidy(b.out) === v.expect) {
            // Même sortie : acceptable seulement si ce choix est un comportement indéfini détecté.
            const san = NOSAN ? null : await build(src, { sanitize: true });
            const ub = T.panic ? !!san && san.code === 101 : NOSAN || (!!san && san.compiled && SAN_RE.test(san.err));
            if (!ub) errs.push(`le mauvais choix « ${choice} » donne aussi « ${v.expect} »`);
          }
        }
      }));
      break;
    }
    case 'order': {
      await expectRun(q.lines.join('\n'), v, 'le programme ordonné', errs);
      break;
    }
    case 'bug': {
      const n = q.code.split('\n').length;
      if (q.answer < 1 || q.answer > n) errs.push('numéro de ligne invalide');
      if (v.compileError) await expectFail(q.code, 'le code bogué', errs);
      else if (v.sanitize) await expectSanitizer(q.code, 'le code bogué', errs);
      else {
        const b = await build(q.code, { exec: false });
        if (!b.compiled) errs.push(`le code bogué devrait compiler : ${firstLine(b.cerr)}`);
      }
      if (v.fix !== undefined) {
        const ls = q.code.split('\n');
        ls[q.answer - 1] = v.fix;
        await expectRun(ls.join('\n'), v, 'la version corrigée', errs);
      }
      break;
    }
    case 'choice': {
      const src = v.program ?? q.code;
      if (!src) {
        errs.push('verify sans programme');
        break;
      }
      if (v.compileError) await expectFail(src, 'le programme', errs);
      else if (v.sanitize) await expectSanitizer(src, 'le programme', errs);
      else if (v.compileOnly) {
        const b = await build(src, { exec: false });
        if (!b.compiled) errs.push(`le programme devrait compiler : ${firstLine(b.cerr)}`);
      } else await expectRun(src, v, 'le programme', errs);
      break;
    }
  }
  return errs;
}

async function verifyPack(packId: string, filter: string): Promise<{ ok: number; total: number; failures: string[] }> {
  const pack = PACKS.find((p) => p.id === packId)!;
  T = CHAINS[packId];
  const all: { q: Question; where: string }[] = [];
  for (const z of pack.zones) for (const l of z.levels) for (const q of l.questions) all.push({ q, where: `${l.id}` });
  const ids = new Set<string>();
  for (const { q } of all) {
    if (ids.has(q.id)) console.log(`⚠ id en double : ${q.id}`);
    ids.add(q.id);
  }
  const todo = all.filter(({ q, where }) => !filter || q.id.includes(filter) || where.includes(filter));
  const unverified = todo.filter(({ q }) => !q.verify).length;
  console.log(`DEBUG QUEST · cartouche ${pack.name} · ${todo.length} questions avec ${T.label}${T.strict && !NOSAN ? ' + contrôle UB' : ''}`);
  let ok = 0;
  const failures: string[] = [];
  const workers = Math.max(2, cpus().length);
  let next = 0;
  await Promise.all(Array.from({ length: workers }, async () => {
    while (next < todo.length) {
      const { q } = todo[next++];
      const errs = T.script ? await checkPy(q) : await check(q);
      if (errs.length) {
        failures.push(`✗ ${q.id} (${q.type})\n    ${errs.join('\n    ')}`);
        process.stdout.write('✗');
      } else {
        ok++;
        process.stdout.write('·');
      }
    }
  }));
  console.log('\n');
  // Leçons : un exemple qui montre sa sortie (`out`) doit vraiment afficher ce texte.
  const pages: { id: string; code: string; out: string; err?: string }[] = [];
  for (const z of pack.zones) for (const l of z.levels) l.lesson.forEach((p, i) => {
    if (p.code && (p.out !== undefined || p.err) && (!filter || l.id.includes(filter))) pages.push({ id: `${l.id}#${i + 1}`, code: p.code, out: p.out ?? '', err: p.err });
  });
  let lessonsOk = 0;
  for (const p of pages) {
    const b = await build(p.code);
    if (!b.compiled) failures.push(`✗ leçon ${p.id}\n    ne compile pas : ${firstLine(b.cerr)}`);
    else if (p.err ? !crashed(b) || !lastLine(b.err).startsWith(p.err) : T.script && !!b.err.trim()) failures.push(`✗ leçon ${p.id}\n    erreur « ${lastLine(b.err)} », attendue : « ${p.err ?? 'aucune'} »`);
    else if (tidy(b.out) !== tidy(p.out)) failures.push(`✗ leçon ${p.id}\n    sortie ${JSON.stringify(tidy(b.out))}, la leçon affiche ${JSON.stringify(tidy(p.out))}`);
    else lessonsOk++;
  }
  failures.sort();
  for (const f of failures) console.log(f);
  console.log(`${ok}/${todo.length} questions validées${unverified ? ` (dont ${unverified} QCM conceptuels sans programme)` : ''}.`);
  if (pages.length) console.log(`${lessonsOk}/${pages.length} exemples de leçons affichent bien leur sortie.`);
  console.log('');
  return { ok, total: todo.length, failures };
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const ready = PACKS.filter((p) => p.zones.length && CHAINS[p.id]).map((p) => p.id);
  const packs = args[0] && ready.includes(args[0]) ? [args.shift()!] : ready;
  const filter = args[0] ?? '';
  let bad = 0;
  for (const id of packs) bad += (await verifyPack(id, filter)).failures.length;
  if (bad) process.exit(1);
}

void main();
