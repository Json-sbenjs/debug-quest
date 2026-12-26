// Coloration syntaxique générique (paramétrée par cartouche).
import type { HighlightDef } from '../content/types';
import { escapeHtml } from './util';

export const BLANK = '___';
const HOLE = '<span class="blank" data-blank="1">???</span>';

/** Renvoie le HTML coloré de chaque ligne du code. */
export function highlight(code: string, def: HighlightDef): string[] {
  const kw = new Set(def.keywords);
  const ty = new Set(def.types);
  const lib = new Set(def.lib);
  const out: string[] = [];
  let line = '';
  const push = (text: string, cls?: string) => {
    const parts = text.split('\n');
    parts.forEach((p, i) => {
      if (i > 0) {
        out.push(line);
        line = '';
      }
      // le trou peut être collé à autre chose : "%___f", operator___
      const html = escapeHtml(p).replace(BLANK, cls === 'c-com' ? BLANK : HOLE);
      if (p) line += cls ? `<span class="${cls}">${html}</span>` : html;
    });
  };
  let i = 0;
  const atLineStart = () => {
    let k = i - 1;
    while (k >= 0 && (code[k] === ' ' || code[k] === '\t')) k--;
    return k < 0 || code[k] === '\n';
  };
  while (i < code.length) {
    const rest = code.slice(i);
    if (rest.startsWith(BLANK)) {
      line += HOLE;
      i += BLANK.length;
      continue;
    }
    if (rest.startsWith(def.lineComment)) {
      const end = code.indexOf('\n', i);
      const s = end < 0 ? rest : code.slice(i, end);
      push(s, 'c-com');
      i += s.length;
      continue;
    }
    if (def.blockComment && rest.startsWith(def.blockComment[0])) {
      const end = code.indexOf(def.blockComment[1], i + def.blockComment[0].length);
      const s = end < 0 ? rest : code.slice(i, end + def.blockComment[1].length);
      push(s, 'c-com');
      i += s.length;
      continue;
    }
    if (def.preprocessor && rest.startsWith(def.preprocessor) && atLineStart()) {
      const end = code.indexOf('\n', i);
      const s = end < 0 ? rest : code.slice(i, end);
      push(s, 'c-pre');
      i += s.length;
      continue;
    }
    if (def.python) {
      if (rest.startsWith('"""') || rest.startsWith("'''")) {
        const end = code.indexOf(rest.slice(0, 3), i + 3);
        const s = end < 0 ? rest : code.slice(i, end + 3);
        push(s, 'c-str');
        i += s.length;
        continue;
      }
      const pre = /^[rRbBfFuU]{1,2}(?=["'])/.exec(rest);
      const num = /^(?:0[xX][0-9a-fA-F_]+|0[bBoO][0-7_]+|\d[\d_]*\.?[\d_]*(?:[eE][+-]?\d+)?)[jJ]?/.exec(rest);
      const hit = /\w/.test(code[i - 1] ?? ' ') ? null : pre ?? num;
      if (hit) {
        push(hit[0], pre ? 'c-str' : 'c-num');
        i += hit[0].length;
        continue;
      }
    }
    if (def.js && rest[0] === '`') {
      // gabarit : le texte en couleur de chaîne, chaque ${expression} colorée comme du code
      let j = 1;
      let seg = '`';
      const flush = () => {
        if (seg) push(seg, 'c-str');
        seg = '';
      };
      while (j < rest.length && rest[j] !== '`') {
        if (rest[j] === '\\') {
          seg += rest.slice(j, j + 2);
          j += 2;
          continue;
        }
        if (rest.startsWith('${', j)) {
          seg += '${';
          flush();
          let depth = 1;
          let k = j + 2;
          while (k < rest.length) {
            if (rest[k] === '{') depth++;
            else if (rest[k] === '}' && --depth === 0) break;
            k++;
          }
          highlight(rest.slice(j + 2, k), def).forEach((h, n) => {
            if (n > 0) {
              out.push(line);
              line = '';
            }
            line += h;
          });
          seg = k < rest.length ? '}' : '';
          j = k + 1;
          continue;
        }
        seg += rest[j];
        j++;
      }
      if (j < rest.length) seg += '`';
      flush();
      i += Math.min(rest.length, j + 1);
      continue;
    }
    if (def.js) {
      const n = /^(?:0[xX][0-9a-fA-F_]+|0[bBoO][0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)n?/.exec(rest);
      if (n && !/[\w$]/.test(code[i - 1] ?? ' ')) {
        push(n[0], 'c-num');
        i += n[0].length;
        continue;
      }
    }
    if (def.rust) {
      const life = /^'[A-Za-z_]\w*(?!')/.exec(rest);
      const mac = /^(?:[A-Za-z_]\w*!(?!=)|#!?\[[^\]]*\])/.exec(rest);
      const range = /^\d+(?=\.\.)/.exec(rest);
      const hit = life ?? mac ?? (range && !/\w/.test(code[i - 1] ?? ' ') ? range : null);
      if (hit) {
        push(hit[0], life ? 'c-type' : mac ? 'c-pre' : 'c-num');
        i += hit[0].length;
        continue;
      }
    }
    const q = rest[0];
    if (q === '"' || q === "'") {
      let j = 1;
      while (j < rest.length && rest[j] !== q && rest[j] !== '\n') j += rest[j] === '\\' ? 2 : 1;
      const s = rest.slice(0, Math.min(rest.length, j + 1));
      push(s, 'c-str');
      i += s.length;
      continue;
    }
    const prev = i > 0 ? code[i - 1] : ' ';
    const num = /^(0[xX][0-9a-fA-F']+|0[bB][01']+|\d[\d']*\.?\d*(?:[eE][+-]?\d+)?)[uUlLfF]*/.exec(rest);
    if (num && !/[A-Za-z_]/.test(prev)) {
      push(num[0], 'c-num');
      i += num[0].length;
      continue;
    }
    const id = /^[A-Za-z_]\w*/.exec(rest);
    if (id) {
      const w = id[0];
      const after = rest.slice(w.length).match(/^\s*(\(|<)/);
      let cls = '';
      if (kw.has(w)) cls = 'c-kw';
      else if (ty.has(w)) cls = 'c-type';
      else if (lib.has(w)) cls = 'c-lib';
      else if (after && after[1] === '(') cls = 'c-fn';
      else if (/^[A-Z]/.test(w)) cls = 'c-type';
      push(w, cls || undefined);
      i += w.length;
      continue;
    }
    push(rest[0]);
    i++;
  }
  out.push(line);
  return out;
}

export const CPP_HIGHLIGHT: HighlightDef = {
  keywords: `alignas alignof and asm auto break case catch class concept const consteval constexpr constinit const_cast
    continue co_await co_return co_yield decltype default delete do dynamic_cast else enum explicit export extern false
    final for friend goto if inline mutable namespace new noexcept not nullptr operator or override private protected
    public register reinterpret_cast requires return sizeof static static_assert static_cast struct switch template this
    thread_local throw true try typedef typeid typename union using virtual volatile while`.split(/\s+/),
  types: `bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t size_t
    int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t`.split(/\s+/),
  lib: `std cout cin cerr endl string vector map set unordered_map unordered_set pair make_pair tuple optional variant
    unique_ptr shared_ptr weak_ptr make_unique make_shared move forward array list deque stack queue priority_queue
    function sort find find_if count count_if accumulate begin end string_view nullopt get swap min max abs boolalpha
    out_of_range exception runtime_error logic_error invalid_argument thread mutex atomic lock_guard reverse transform
    remove remove_if erase distance iota fill to_string stoi getline any_of all_of none_of max_element min_element
    is_same_v is_integral_v numeric_limits holds_alternative visit`.split(/\s+/),
  lineComment: '//',
  blockComment: ['/*', '*/'],
  preprocessor: '#',
};

export const C_HIGHLIGHT: HighlightDef = {
  keywords: `auto break case const continue default do else enum extern for goto if inline register restrict return
    sizeof static struct switch typedef union volatile while _Alignas _Alignof _Atomic _Bool _Generic _Noreturn
    _Static_assert _Thread_local true false`.split(/\s+/),
  types: `char double float int long short signed unsigned void bool size_t ssize_t ptrdiff_t intptr_t uintptr_t
    int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t FILE va_list`.split(/\s+/),
  lib: `printf scanf puts putchar getchar fprintf sprintf snprintf fputs fgets fopen fclose malloc calloc realloc free
    strlen strcpy strncpy strcat strncat strcmp strncmp strchr strrchr strstr strdup memcpy memmove memset memcmp atoi
    strtol abs labs exit qsort bsearch assert NULL EOF stdout stderr stdin isdigit isalpha isalnum isupper islower
    isspace toupper tolower INT_MAX INT_MIN UINT_MAX LONG_MAX CHAR_BIT CHAR_MAX SCHAR_MAX UCHAR_MAX SIZE_MAX sqrt pow
    fabs offsetof va_start va_arg va_end errno rand srand main`.split(/\s+/),
  lineComment: '//',
  blockComment: ['/*', '*/'],
  preprocessor: '#',
};

export const RS_HIGHLIGHT: HighlightDef = {
  keywords: `as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod
    move mut pub ref return self Self static struct super trait true type union unsafe use where while`.split(/\s+/),
  types: `bool char f32 f64 i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize str String Vec Option Result Box Rc Arc
    RefCell Cell Mutex RwLock HashMap HashSet BTreeMap Weak Cow`.split(/\s+/),
  lib: `std Some None Ok Err Default Debug Display Clone Copy Drop PartialEq PartialOrd Iterator From Into Send Sync Fn
    FnMut FnOnce main`.split(/\s+/),
  lineComment: '//',
  blockComment: ['/*', '*/'],
  rust: true,
};

export const PY_HIGHLIGHT: HighlightDef = {
  keywords: `False None True and as assert async await break class continue def del elif else except finally for
    from global if import in is lambda nonlocal not or pass raise return try while with yield match case`.split(/\s+/),
  types: `int float str bool list dict set tuple frozenset bytes bytearray object type range complex`.split(/\s+/),
  lib: `print input len enumerate zip map filter sorted reversed sum min max abs round open isinstance issubclass
    super iter next any all repr id hash ord chr divmod pow callable getattr setattr hasattr delattr vars dir help
    format self cls math random functools itertools collections dataclasses dataclass field copy deepcopy string
    sys os json time wraps reduce partial Counter defaultdict deque namedtuple property staticmethod classmethod
    NotImplemented Ellipsis __name__ __init__ __str__ __repr__ __eq__ __len__ __iter__ __next__ __enter__ __exit__
    __add__ __lt__ __getitem__ __contains__ __call__ __hash__ __bool__`.split(/\s+/),
  lineComment: '#',
  preprocessor: '@',
  python: true,
};

export const JS_HIGHLIGHT: HighlightDef = {
  keywords: `break case catch class const continue debugger default delete do else export extends finally for
    function if import in instanceof let new of return static super switch this throw try typeof var void while
    yield async await true false null undefined NaN Infinity get set`.split(/\s+/),
  types: `Number String Boolean Array Object Map Set WeakMap Promise Symbol BigInt Date Error TypeError RangeError
    SyntaxError ReferenceError JSON Math`.split(/\s+/),
  lib: `console log error warn setTimeout setInterval clearTimeout queueMicrotask structuredClone parseInt
    parseFloat isNaN globalThis length push pop shift unshift slice splice map filter reduce forEach find
    findIndex some every includes indexOf join sort reverse concat keys values entries then catch finally
    resolve reject all race allSettled any bind call apply`.split(/\s+/),
  lineComment: '//',
  blockComment: ['/*', '*/'],
  js: true,
};
