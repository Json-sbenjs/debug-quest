// Vérifie chaque question des cartouches avec le vrai compilateur.
//   npm run verify              -> toutes les cartouches
//   npm run verify -- c         -> seulement la cartouche C (gcc)
//   npm run verify -- cpp 3-2   -> cartouche C++, questions dont l'id contient "3-2"
// Variables : CXX / CXXSTD (C++), CC / CSTD (C).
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

let T: Toolchain = CHAINS.cpp;

/** NOSAN=1 : pas de sanitizers (ex. clang sans runtime ASan) ; on ne compare que les sorties. */
const NOSAN = !!process.env.NOSAN;

function program(src: string): string {
  return /\bint\s+main\s*\(/.test(src) ? `${T.prelude}${src}\n` : `${T.prelude}${T.open}${src}${T.close}`;
}

interface Build {
  compiled: boolean;
  cerr: string;
  out: string;
  err: string;
  code: number | null;
  timeout: boolean;
}

function run(cmd: string, args: string[], cwd: string, timeout: number, leaks = true): Promise<{ code: number | null; out: string; err: string; timeout: boolean }> {
  return new Promise((resolve) => {
    const env = { ...process.env, ASAN_OPTIONS: `detect_leaks=${leaks ? 1 : 0}:detect_stack_use_after_return=1:abort_on_error=0` };
    execFile(cmd, args, { cwd, timeout, maxBuffer: 1 << 20, env }, (e, stdout, stderr) => {
      const err = e as (NodeJS.ErrnoException & { code?: number | string; killed?: boolean; signal?: string }) | null;
      resolve({
        code: err ? (typeof err.code === 'number' ? err.code : 1) : 0,
        out: String(stdout),
        err: String(stderr),
        timeout: !!err && (err.killed === true || err.signal === 'SIGTERM'),
      });
    });
  });
}

async function build(src: string, opts: { sanitize?: boolean; exec?: boolean; leaks?: boolean; strictFormat?: boolean } = {}): Promise<Build> {
  const dir = await mkdtemp(join(tmpdir(), 'dq-'));
  try {
    await writeFile(join(dir, T.file), program(src));
    const exe = process.platform === 'win32' ? 'prog.exe' : 'prog';
    const flags = [...T.flags, '-O0', '-o', exe, T.file, ...T.link];
    if (opts.sanitize) flags.unshift('-fsanitize=address,undefined', '-fno-sanitize-recover=all', '-g');
    // La troncature par snprintf est bien définie (et parfois voulue) : seul le vrai mauvais format est une erreur.
    if (opts.strictFormat) flags.unshift('-Wformat', '-Werror=format', '-Wno-format-truncation');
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
const SAN_RE = /runtime error|AddressSanitizer|LeakSanitizer|UndefinedBehaviorSanitizer/;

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
  if (!SAN_RE.test(b.err)) errs.push(`${label} : aucun sanitizer déclenché (code ${b.code})`);
}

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
            const ub = NOSAN || (!!san && san.compiled && SAN_RE.test(san.err));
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
      const errs = await check(q);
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
  const pages: { id: string; code: string; out: string }[] = [];
  for (const z of pack.zones) for (const l of z.levels) l.lesson.forEach((p, i) => {
    if (p.code && p.out !== undefined && (!filter || l.id.includes(filter))) pages.push({ id: `${l.id}#${i + 1}`, code: p.code, out: p.out });
  });
  let lessonsOk = 0;
  for (const p of pages) {
    const b = await build(p.code);
    if (!b.compiled) failures.push(`✗ leçon ${p.id}\n    ne compile pas : ${firstLine(b.cerr)}`);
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
  const ready = PACKS.filter((p) => p.available && CHAINS[p.id]).map((p) => p.id);
  const packs = args[0] && ready.includes(args[0]) ? [args.shift()!] : ready;
  const filter = args[0] ?? '';
  let bad = 0;
  for (const id of packs) bad += (await verifyPack(id, filter)).failures.length;
  if (bad) process.exit(1);
}

void main();
