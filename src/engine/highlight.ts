// Coloration syntaxique générique (paramétrée par cartouche).
import type { HighlightDef } from '../content/types';
import { escapeHtml } from './util';

export const BLANK = '___';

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
      if (p) line += cls ? `<span class="${cls}">${escapeHtml(p)}</span>` : escapeHtml(p);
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
      line += '<span class="blank" data-blank="1">???</span>';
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
