// Bestiaire des bugs : archétypes générés procéduralement + variations par graine.
// Terrestres (cartouche C++) et marins (cartouche C).
import { Grid, tint } from './pixel';
import { hashStr, rng } from '../engine/util';

export type Arch = 'slime' | 'ghost' | 'bat' | 'insect' | 'worm' | 'golem' | 'skull' | 'eye'
  | 'jelly' | 'fish' | 'crab' | 'puffer' | 'angler' | 'squid' | 'shell' | 'manta' | 'core';
type EyeStyle = 'cute' | 'angry' | 'hollow' | 'glow';
type MouthStyle = 'smile' | 'open' | 'fangs' | 'zigzag' | 'o' | 'none';

export interface MonsterDef {
  id: string;
  name: string;
  desc: string;
  arch: Arch;
  c: string;
  a: string;
  zone: number;
  eyes?: EyeStyle;
  mouth?: MouthStyle;
  size?: number;
  crown?: boolean;
  horns?: boolean;
  glitch?: boolean;
  /** Variante de l'archétype (ex. coquillage : huître au lieu du nautile). */
  alt?: boolean;
  /** Cartouche d'origine (défaut : 'cpp'). */
  pack?: string;
  /** Genre grammatical du nom : féminin ou pluriel (défaut : masculin singulier). */
  g?: 'f' | 'pl';
}

// Indices de palette des monstres
const O = 1, B = 2, SH = 3, LI = 4, W = 5, P = 6, AC = 7, A2 = 8, AD = 9, GL = 10;

function palette(d: MonsterDef): string[] {
  return ['', '#140c1c', d.c, tint(d.c, -0.38), tint(d.c, 0.42), '#ffffff', '#140c1c', d.a, '#fff6e0', tint(d.a, -0.4), '#fff27a'];
}

function eyes(g: Grid, cx: number, cy: number, sp: number, r: number, style: EyeStyle): void {
  for (const s of [-1, 1]) {
    const x = cx + s * sp;
    if (style === 'hollow') {
      g.ellipse(x, cy, r * 0.8, r * 1.15, P);
      g.set(x - r * 0.3, cy - r * 0.5, W);
    } else if (style === 'glow') {
      g.ellipse(x, cy, r, r * 0.9, P);
      g.rect(Math.round(x - 1), Math.round(cy - 1), 2, 2, GL);
    } else {
      g.circle(x, cy, r, W);
      const px = Math.round(x + s * -0.5 * Math.max(1, r * 0.3) - 0.5);
      g.rect(px, Math.round(cy - r * 0.2), Math.max(1, Math.round(r * 0.75)), Math.max(2, Math.round(r * 0.95)), P);
      g.set(px, Math.round(cy - r * 0.3), W);
      if (style === 'angry') {
        // sourcils froncés (vers le centre)
        g.line(x - s * r * 1.2, cy - r * 1.5, x + s * r * 0.9, cy - r * 0.6, O);
        g.line(x - s * r * 1.2, cy - r * 1.3, x + s * r * 0.9, cy - r * 0.4, O);
      }
    }
  }
}

function mouth(g: Grid, cx: number, cy: number, w: number, style: MouthStyle): void {
  const x0 = Math.round(cx - w);
  const x1 = Math.round(cx + w) - 1;
  switch (style) {
    case 'smile':
      g.line(x0, cy, x0 + 1, cy + 1, P);
      g.line(x0 + 1, cy + 1, x1 - 1, cy + 1, P);
      g.line(x1 - 1, cy + 1, x1, cy, P);
      break;
    case 'open':
      g.ellipse(cx, cy + 1, w * 0.8, w * 0.55, P);
      g.ellipse(cx, cy + 1 + w * 0.25, w * 0.5, w * 0.25, AC);
      break;
    case 'fangs':
      g.line(x0, cy, x1, cy, P);
      g.poly([[cx - w * 0.6, cy + 0.5], [cx - w * 0.3, cy + 0.5], [cx - w * 0.45, cy + 3]], A2);
      g.poly([[cx + w * 0.3, cy + 0.5], [cx + w * 0.6, cy + 0.5], [cx + w * 0.45, cy + 3]], A2);
      break;
    case 'zigzag':
      for (let x = x0; x <= x1; x++) g.set(x, cy + ((x - x0) % 2), P);
      break;
    case 'o':
      g.ellipse(cx, cy + 1, w * 0.4, w * 0.5, P);
      break;
    case 'none':
      break;
  }
}

/** Un seul œil (poissons vus de profil). `dir` = côté où regarde la pupille. */
function oneEye(g: Grid, x: number, y: number, r: number, style: EyeStyle, dir = -1): void {
  if (style === 'glow') {
    g.ellipse(x, y, r, r * 0.9, P);
    g.rect(Math.round(x - 1), Math.round(y - 1), 2, 2, GL);
    return;
  }
  if (style === 'hollow') {
    g.ellipse(x, y, r * 0.8, r * 1.1, P);
    g.set(x - r * 0.3, y - r * 0.5, W);
    return;
  }
  g.circle(x, y, r, W);
  const px = Math.round(x + dir * r * 0.3 - 0.5);
  g.rect(px, Math.round(y - r * 0.4), Math.max(1, Math.round(r * 0.8)), Math.max(2, Math.round(r)), P);
  g.set(px, Math.round(y - r * 0.4), W);
  if (style === 'angry') g.line(x - r * 1.2, y - r * 1.6, x + r * 1.1, y - r * 0.9, O);
}

/** Tentacule ondulant vertical. */
function tentacle(g: Grid, x: number, y0: number, y1: number, w: number, c: number, ph: number, amp = 0.55): number {
  for (let y = y0; y < y1; y++) {
    x += Math.sin(y * 0.42 + ph) * amp;
    g.rect(x, y, w, 1, c);
  }
  return x;
}

function crown(g: Grid, cx: number, top: number, w: number): void {
  const h = Math.max(4, Math.round(w * 0.55));
  const pts: [number, number][] = [[cx - w, top + h], [cx - w, top], [cx - w * 0.5, top + h * 0.5], [cx, top - 1], [cx + w * 0.5, top + h * 0.5], [cx + w, top], [cx + w, top + h]];
  const c = new Grid(g.w, g.h);
  c.poly(pts, GL);
  c.outline(O);
  g.stamp(c, 0, 0);
  g.set(cx, top + h * 0.55, AC);
}

function draw(d: MonsterDef): Grid {
  const S = d.size ?? 32;
  const g = new Grid(S, S);
  const R = rng(hashStr(d.id));
  const cx = S / 2;
  const e = d.eyes;
  const m = d.mouth;
  switch (d.arch) {
    case 'slime': {
      const base = Math.round(S * 0.9);
      g.ellipse(cx, S * 0.6, S * 0.43, S * 0.39, B);
      for (let y = base; y < S; y++) for (let x = 0; x < S; x++) g.set(x, y, 0);
      for (let i = 0; i < 3; i++) g.ellipse(cx + (R() - 0.5) * S * 0.62, base - 1, 1.2 + R() * 1.4, 2 + R() * 2.4, B);
      if (d.horns) g.poly([[cx - 2, S * 0.24], [cx, S * 0.06], [cx + 2, S * 0.24]], B);
      g.outline(O);
      g.shade(B, SH, LI);
      g.ellipse(cx - S * 0.21, S * 0.42, S * 0.05, S * 0.08, LI);
      g.set(cx - S * 0.16, S * 0.33, W);
      eyes(g, cx, S * 0.57, S * 0.14, S * 0.075, e ?? 'cute');
      mouth(g, cx, Math.round(S * 0.7), S * 0.12, m ?? 'smile');
      break;
    }
    case 'ghost': {
      const rx = S * 0.31;
      g.ellipse(cx, S * 0.4, rx, S * 0.29, B);
      g.rect(cx - rx, S * 0.4, rx * 2, S * 0.36, B);
      const phase = R() * 3;
      for (let x = Math.floor(cx - rx); x < cx + rx; x++) {
        const wave = Math.sin(((x - (cx - rx)) / (rx * 2)) * Math.PI * 4 + phase) * S * 0.045;
        for (let y = S * 0.76; y < S * 0.83 + wave; y++) g.set(x, y, B);
      }
      g.ellipse(cx - rx - 1, S * 0.56, S * 0.08, S * 0.05, B);
      g.ellipse(cx + rx + 1, S * 0.5, S * 0.08, S * 0.05, B);
      if (d.horns) {
        g.poly([[cx - rx * 0.7, S * 0.2], [cx - rx * 0.9, S * 0.02], [cx - rx * 0.3, S * 0.14]], AC);
        g.poly([[cx + rx * 0.7, S * 0.2], [cx + rx * 0.9, S * 0.02], [cx + rx * 0.3, S * 0.14]], AC);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      eyes(g, cx, S * 0.4, S * 0.12, S * 0.07, e ?? 'hollow');
      mouth(g, cx, Math.round(S * 0.54), S * 0.08, m ?? 'o');
      break;
    }
    case 'bat': {
      const cy = S * 0.48;
      g.poly([
        [cx, cy - S * 0.1], [cx - S * 0.47, cy - S * 0.24], [cx - S * 0.44, cy + S * 0.08], [cx - S * 0.33, cy + S * 0.01],
        [cx - S * 0.25, cy + S * 0.14], [cx - S * 0.14, cy + S * 0.05], [cx, cy + S * 0.14],
      ], AC);
      g.line(cx - S * 0.45, cy - S * 0.22, cx - S * 0.12, cy, AD);
      g.mirrorX();
      g.circle(cx, cy, S * 0.21, B);
      g.poly([[cx - S * 0.17, cy - S * 0.1], [cx - S * 0.13, cy - S * 0.34], [cx - S * 0.03, cy - S * 0.17]], B);
      g.poly([[cx + S * 0.17, cy - S * 0.1], [cx + S * 0.13, cy - S * 0.34], [cx + S * 0.03, cy - S * 0.17]], B);
      g.rect(cx - S * 0.12, cy + S * 0.18, 2, S * 0.08, B);
      g.rect(cx + S * 0.12 - 2, cy + S * 0.18, 2, S * 0.08, B);
      if (d.horns) {
        g.poly([[cx - S * 0.1, cy - S * 0.18], [cx - S * 0.26, cy - S * 0.44], [cx - S * 0.02, cy - S * 0.24]], A2);
        g.poly([[cx + S * 0.1, cy - S * 0.18], [cx + S * 0.26, cy - S * 0.44], [cx + S * 0.02, cy - S * 0.24]], A2);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      eyes(g, cx, cy - S * 0.03, S * 0.09, S * 0.065, e ?? 'angry');
      mouth(g, cx, Math.round(cy + S * 0.1), S * 0.09, m ?? 'fangs');
      break;
    }
    case 'insect': {
      for (let i = 0; i < 3; i++) {
        const y = S * 0.44 + i * S * 0.08;
        const kx = cx - S * 0.3 - (i === 1 ? S * 0.04 : 0);
        const ky = y - S * 0.07 + i * S * 0.04;
        g.line(cx - S * 0.08, y, kx, ky, O);
        g.line(kx, ky, cx - S * 0.36 + i * S * 0.03, y + S * 0.14, O);
      }
      g.line(cx - S * 0.05, S * 0.17, cx - S * 0.2, S * 0.04, O);
      g.mirrorX();
      if (R() > 0.35 || d.size) {
        g.ellipse(cx - S * 0.19, S * 0.5, S * 0.14, S * 0.2, A2);
        g.ellipse(cx + S * 0.19, S * 0.5, S * 0.14, S * 0.2, A2);
      }
      g.ellipse(cx, S * 0.68, S * 0.2, S * 0.22, B);
      for (let y = Math.round(S * 0.58); y < S * 0.88; y += 3) for (let x = 0; x < S; x++) if (g.get(x, y) === B) g.set(x, y, AC);
      g.ellipse(cx, S * 0.45, S * 0.14, S * 0.1, B);
      g.circle(cx, S * 0.28, S * 0.15, B);
      if (d.horns) {
        g.poly([[cx - S * 0.1, S * 0.18], [cx - S * 0.18, S * 0.02], [cx - S * 0.02, S * 0.15]], A2);
        g.poly([[cx + S * 0.1, S * 0.18], [cx + S * 0.18, S * 0.02], [cx + S * 0.02, S * 0.15]], A2);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.circle(cx - S * 0.2, S * 0.05, Math.max(1.2, S * 0.04), AC);
      g.circle(cx + S * 0.2, S * 0.05, Math.max(1.2, S * 0.04), AC);
      eyes(g, cx, S * 0.27, S * 0.075, S * 0.06, e ?? 'cute');
      mouth(g, cx, Math.round(S * 0.36), S * 0.06, m ?? 'smile');
      break;
    }
    case 'worm': {
      const n = 6 + Math.floor(R() * 3);
      const amp = S * (0.06 + R() * 0.05);
      let hx = 0, hy = 0, hr = 0;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = S * 0.16 + t * S * 0.56;
        const y = S * 0.82 - t * S * 0.42 + Math.sin(t * Math.PI * 2) * amp;
        const r = S * (0.09 + t * 0.07);
        g.circle(x, y, r, i % 2 ? B : AC);
        hx = x; hy = y; hr = r;
      }
      g.circle(hx, hy, hr * 1.15, B);
      if (d.horns) g.poly([[hx - 2, hy - hr], [hx + 1, hy - hr * 2.2], [hx + 3, hy - hr * 0.9]], A2);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      eyes(g, hx + hr * 0.15, hy - hr * 0.2, hr * 0.42, Math.max(1.6, hr * 0.3), e ?? 'cute');
      mouth(g, hx + hr * 0.15, Math.round(hy + hr * 0.4), hr * 0.35, m ?? 'smile');
      break;
    }
    case 'golem': {
      g.rect(cx - S * 0.26, S * 0.38, S * 0.52, S * 0.36, B);
      g.rect(cx - S * 0.19, S * 0.1, S * 0.38, S * 0.27, B);
      g.rect(cx - S * 0.45, S * 0.38, S * 0.17, S * 0.3, B);
      g.rect(cx + S * 0.28, S * 0.38, S * 0.17, S * 0.3, B);
      g.rect(cx - S * 0.47, S * 0.62, S * 0.21, S * 0.14, B);
      g.rect(cx + S * 0.26, S * 0.62, S * 0.21, S * 0.14, B);
      g.rect(cx - S * 0.22, S * 0.74, S * 0.17, S * 0.18, B);
      g.rect(cx + S * 0.05, S * 0.74, S * 0.17, S * 0.18, B);
      if (d.horns) {
        g.poly([[cx - S * 0.14, S * 0.16], [cx - S * 0.3, S * 0.0], [cx - S * 0.08, S * 0.14]], A2);
        g.poly([[cx + S * 0.14, S * 0.16], [cx + S * 0.3, S * 0.0], [cx + S * 0.08, S * 0.14]], A2);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.line(cx - S * 0.12, S * 0.42, cx - S * 0.04, S * 0.52, SH);
      g.line(cx - S * 0.04, S * 0.52, cx - S * 0.1, S * 0.62, SH);
      g.line(cx + S * 0.18, S * 0.4, cx + S * 0.12, S * 0.48, SH);
      g.rect(cx - S * 0.07, S * 0.5, S * 0.14, S * 0.1, AC);
      g.rect(cx - S * 0.04, S * 0.53, S * 0.08, S * 0.04, A2);
      g.line(cx - S * 0.19, S * 0.37, cx + S * 0.19 - 1, S * 0.37, O);
      eyes(g, cx, S * 0.21, S * 0.1, S * 0.065, e ?? 'glow');
      mouth(g, cx, Math.round(S * 0.3), S * 0.1, m ?? 'zigzag');
      break;
    }
    case 'skull': {
      g.ellipse(cx, S * 0.42, S * 0.34, S * 0.32, B);
      g.rect(cx - S * 0.2, S * 0.6, S * 0.4, S * 0.2, B);
      if (d.horns) {
        g.poly([[cx - S * 0.24, S * 0.22], [cx - S * 0.46, S * 0.0], [cx - S * 0.38, S * 0.2], [cx - S * 0.3, S * 0.3]], AC);
        g.poly([[cx + S * 0.24, S * 0.22], [cx + S * 0.46, S * 0.0], [cx + S * 0.38, S * 0.2], [cx + S * 0.3, S * 0.3]], AC);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      g.ellipse(cx - S * 0.13, S * 0.44, S * 0.09, S * 0.1, P);
      g.ellipse(cx + S * 0.13, S * 0.44, S * 0.09, S * 0.1, P);
      g.rect(Math.round(cx - S * 0.13) - 1, Math.round(S * 0.45) - 1, 2, 2, GL);
      g.rect(Math.round(cx + S * 0.13) - 1, Math.round(S * 0.45) - 1, 2, 2, GL);
      g.poly([[cx, S * 0.54], [cx - S * 0.045, S * 0.62], [cx + S * 0.045, S * 0.62]], P);
      for (let x = Math.round(cx - S * 0.16); x <= cx + S * 0.16; x += 2) g.set(x, Math.round(S * 0.7), P);
      g.line(cx - S * 0.17, S * 0.73, cx + S * 0.17, S * 0.73, P);
      g.line(cx + S * 0.08, S * 0.18, cx + S * 0.14, S * 0.28, SH);
      break;
    }
    case 'eye': {
      const cy = S * 0.4;
      for (let i = 0; i < 4; i++) {
        let x = cx - S * 0.21 + i * S * 0.14;
        for (let y = cy + S * 0.15; y < S * 0.92; y++) {
          x += Math.sin(y * 0.5 + i * 1.7) * 0.6;
          g.rect(x - 1, y, 2.5, 1, i % 2 ? B : AC);
        }
      }
      g.circle(cx, cy, S * 0.31, B);
      if (d.horns) {
        g.poly([[cx - S * 0.18, cy - S * 0.24], [cx - S * 0.3, cy - S * 0.42], [cx - S * 0.06, cy - S * 0.3]], A2);
        g.poly([[cx + S * 0.18, cy - S * 0.24], [cx + S * 0.3, cy - S * 0.42], [cx + S * 0.06, cy - S * 0.3]], A2);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      g.ellipse(cx, cy, S * 0.22, S * 0.16, W);
      g.circle(cx + S * 0.03, cy + S * 0.01, S * 0.1, AC);
      g.circle(cx + S * 0.03, cy + S * 0.01, S * 0.05, P);
      g.set(cx - S * 0.02, cy - S * 0.05, W);
      g.line(cx - S * 0.2, cy, cx - S * 0.12, cy + S * 0.03, AD);
      if ((e ?? 'cute') === 'angry') g.rect(cx - S * 0.22, cy - S * 0.17, S * 0.44, S * 0.07, B);
      break;
    }
  }
  drawSea(g, d, R, S, cx);
  if (d.crown) {
    let top = 0;
    outer: for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (g.get(x, y)) { top = y; break outer; }
    crown(g, cx, Math.max(1, top - Math.round(S * 0.12)), S * 0.13);
  }
  return g;
}

/** Archétypes marins (cartouche C). */
function drawSea(g: Grid, d: MonsterDef, R: () => number, S: number, cx: number): void {
  const e = d.eyes;
  const m = d.mouth;
  switch (d.arch) {
    case 'jelly': {
      const cy = S * 0.4;
      g.ellipse(cx, cy, S * 0.34, S * 0.3, B);
      for (let y = Math.round(cy + S * 0.06); y < S; y++) for (let x = 0; x < S; x++) g.set(x, y, 0);
      for (let i = 0; i < 6; i++) g.circle(cx - S * 0.29 + i * S * 0.116, cy + S * 0.06, S * 0.058, B);
      for (let i = 0; i < 5; i++) {
        const thin = i % 2 === 1;
        tentacle(g, cx - S * 0.22 + i * S * 0.11, Math.round(cy + S * 0.12), Math.round(S * (0.8 + R() * 0.16)), thin ? 1 : 2, thin ? AC : B, R() * 6);
      }
      if (d.horns) {
        g.poly([[cx - S * 0.2, cy - S * 0.18], [cx - S * 0.3, cy - S * 0.38], [cx - S * 0.1, cy - S * 0.26]], A2);
        g.poly([[cx + S * 0.2, cy - S * 0.18], [cx + S * 0.3, cy - S * 0.38], [cx + S * 0.1, cy - S * 0.26]], A2);
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      g.ellipse(cx - S * 0.15, cy - S * 0.15, S * 0.05, S * 0.07, LI);
      for (let i = 0; i < 4; i++) g.set(cx + (R() - 0.5) * S * 0.4, cy - S * 0.2 + R() * S * 0.1, AC);
      eyes(g, cx, cy - S * 0.04, S * 0.11, S * 0.065, e ?? 'cute');
      mouth(g, cx, Math.round(cy + S * 0.04), S * 0.06, m ?? 'smile');
      break;
    }
    case 'fish': {
      const cy = S * 0.52;
      g.poly([[S * 0.96, cy - S * 0.24], [S * 0.68, cy], [S * 0.96, cy + S * 0.24]], AC);
      g.poly([[S * 0.34, cy - S * 0.16], [S * 0.52, cy - S * 0.4], [S * 0.66, cy - S * 0.12]], AC);
      g.poly([[S * 0.4, cy + S * 0.16], [S * 0.5, cy + S * 0.34], [S * 0.6, cy + S * 0.14]], AC);
      g.ellipse(S * 0.44, cy, S * 0.36, S * 0.25, B);
      if (d.horns) {
        for (let i = 0; i < 4; i++) {
          const x = S * (0.24 + i * 0.1);
          g.poly([[x, cy - S * 0.2], [x + S * 0.04, cy - S * 0.38], [x + S * 0.08, cy - S * 0.2]], A2);
        }
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      for (const k of [0.46, 0.6]) {
        const x = Math.round(S * k);
        for (let y = Math.round(cy - S * 0.24); y <= cy + S * 0.24; y++) {
          for (const xx of [x, x + 1]) if (g.get(xx, y) === B || g.get(xx, y) === LI) g.set(xx, y, AC);
        }
      }
      g.line(S * 0.31, cy - S * 0.12, S * 0.33, cy + S * 0.1, SH);
      oneEye(g, S * 0.2, cy - S * 0.06, Math.max(1.8, S * 0.075), e ?? 'cute', -1);
      const mx = Math.round(S * 0.1);
      const my = Math.round(cy + S * 0.08);
      const mm = m ?? 'smile';
      if (mm === 'fangs') {
        g.line(mx, my, mx + S * 0.12, my, P);
        g.set(mx + 1, my + 1, A2);
        g.set(mx + 3, my + 1, A2);
      } else if (mm === 'o') g.ellipse(mx + 1.5, my, 1.4, 1.6, P);
      else if (mm !== 'none') g.line(mx, my, mx + S * 0.08, my + 1, P);
      break;
    }
    case 'crab': {
      const cy = S * 0.62;
      for (let i = 0; i < 3; i++) {
        const y = cy + i * S * 0.06;
        g.line(cx - S * 0.18, y, cx - S * 0.36, y + S * 0.06, AC);
        g.line(cx - S * 0.36, y + S * 0.06, cx - S * 0.41, y + S * 0.19, AC);
      }
      g.line(cx - S * 0.22, cy - S * 0.06, cx - S * 0.34, cy - S * 0.22, B);
      g.line(cx - S * 0.21, cy - S * 0.04, cx - S * 0.33, cy - S * 0.2, B);
      g.ellipse(cx - S * 0.35, cy - S * 0.33, S * 0.12, S * 0.13, B);
      g.poly([[cx - S * 0.35, cy - S * 0.32], [cx - S * 0.31, cy - S * 0.5], [cx - S * 0.2, cy - S * 0.42]], 0);
      const lx = Math.round(cx - S * 0.1);
      g.rect(lx, cy - S * 0.34, 2, S * 0.18, B);
      if (d.horns) g.poly([[cx - S * 0.22, cy - S * 0.12], [cx - S * 0.17, cy - S * 0.3], [cx - S * 0.12, cy - S * 0.12]], A2);
      g.mirrorX();
      g.ellipse(cx, cy, S * 0.28, S * 0.17, B);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      for (const x of [lx + 1, S - lx - 1]) {
        g.circle(x, cy - S * 0.36, Math.max(1.6, S * 0.06), W);
        g.rect(Math.round(x - 0.5), Math.round(cy - S * 0.37), 1, 2, P);
        if ((e ?? 'cute') === 'angry') g.line(x - S * 0.07, cy - S * 0.46, x + S * 0.05, cy - S * 0.42, O);
      }
      mouth(g, cx, Math.round(cy + S * 0.02), S * 0.08, m ?? 'zigzag');
      break;
    }
    case 'puffer': {
      const cy = S * 0.52;
      const r = S * 0.29;
      for (let a = 0; a < 18; a++) {
        const t = (a / 18) * Math.PI * 2;
        g.line(cx + Math.cos(t) * r * 0.8, cy + Math.sin(t) * r * 0.8, cx + Math.cos(t) * r * 1.38, cy + Math.sin(t) * r * 1.38, A2);
      }
      g.ellipse(cx - r - S * 0.02, cy + S * 0.06, S * 0.07, S * 0.1, AC);
      g.ellipse(cx + r + S * 0.02, cy + S * 0.06, S * 0.07, S * 0.1, AC);
      g.circle(cx, cy, r, B);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      g.ellipse(cx, cy + r * 0.5, r * 0.62, r * 0.34, A2);
      for (let i = 0; i < 6; i++) g.set(cx + (R() - 0.5) * r * 1.3, cy - r * 0.2 - R() * r * 0.5, SH);
      eyes(g, cx, cy - S * 0.07, S * 0.12, S * 0.075, e ?? 'cute');
      mouth(g, cx, Math.round(cy + S * 0.09), S * 0.07, m ?? 'o');
      break;
    }
    case 'angler': {
      const cy = S * 0.58;
      g.poly([[S * 0.97, cy - S * 0.2], [S * 0.76, cy], [S * 0.97, cy + S * 0.2]], AC);
      g.poly([[S * 0.48, cy - S * 0.24], [S * 0.62, cy - S * 0.42], [S * 0.72, cy - S * 0.18]], AC);
      g.ellipse(S * 0.5, cy, S * 0.34, S * 0.3, B);
      g.poly([[S * 0.12, cy - S * 0.1], [S * 0.44, cy + S * 0.02], [S * 0.14, cy + S * 0.24]], P);
      if (d.horns) {
        for (let i = 0; i < 3; i++) {
          const x = S * (0.3 + i * 0.12);
          g.poly([[x, cy - S * 0.24], [x + S * 0.05, cy - S * 0.4], [x + S * 0.09, cy - S * 0.22]], A2);
        }
      }
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      for (let i = 0; i < 4; i++) {
        const x = S * 0.15 + i * S * 0.07;
        const yt = cy - S * 0.09 + i * S * 0.026;
        g.poly([[x, yt], [x + S * 0.05, yt + S * 0.01], [x + S * 0.02, yt + S * 0.08]], A2);
        const yb = cy + S * 0.23 - i * S * 0.051;
        g.poly([[x, yb], [x + S * 0.05, yb - S * 0.01], [x + S * 0.025, yb - S * 0.08]], A2);
      }
      g.line(S * 0.42, cy - S * 0.27, S * 0.34, cy - S * 0.44, AD);
      g.line(S * 0.34, cy - S * 0.44, S * 0.2, cy - S * 0.5, AD);
      g.line(S * 0.2, cy - S * 0.5, S * 0.14, cy - S * 0.42, AD);
      g.circle(S * 0.13, cy - S * 0.36, Math.max(1.8, S * 0.06), GL);
      g.set(S * 0.12, cy - S * 0.38, W);
      oneEye(g, S * 0.44, cy - S * 0.13, Math.max(1.8, S * 0.07), e ?? 'angry', -1);
      break;
    }
    case 'squid': {
      for (let i = 0; i < 6; i++) {
        const long = i === 1 || i === 4;
        const x = tentacle(g, cx - S * 0.2 + i * S * 0.08, Math.round(S * 0.58), Math.round(S * (long ? 0.94 : 0.84)), long ? 1 : 2, i % 2 ? AC : B, i * 1.3 + R());
        if (long) g.ellipse(x + 0.5, S * 0.93, 1.6, 1.3, AC);
      }
      g.poly([[cx, S * 0.03], [cx + S * 0.21, S * 0.34], [cx + S * 0.19, S * 0.62], [cx - S * 0.19, S * 0.62], [cx - S * 0.21, S * 0.34]], B);
      g.poly([[cx - S * 0.12, S * 0.1], [cx - S * 0.34, S * 0.24], [cx - S * 0.18, S * 0.34]], AC);
      g.poly([[cx + S * 0.12, S * 0.1], [cx + S * 0.34, S * 0.24], [cx + S * 0.18, S * 0.34]], AC);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      for (let i = 0; i < 5; i++) g.set(cx + (R() - 0.5) * S * 0.24, S * (0.16 + R() * 0.2), AC);
      eyes(g, cx, S * 0.47, S * 0.1, S * 0.075, e ?? 'cute');
      mouth(g, cx, Math.round(S * 0.56), S * 0.05, m ?? 'none');
      break;
    }
    case 'shell': {
      const cy = S * 0.54;
      if (d.alt) {
        // huître entrouverte, une perle à l'intérieur
        const up = new Grid(S, S).ellipse(cx, cy - S * 0.04, S * 0.4, S * 0.28, B);
        const lo = new Grid(S, S).ellipse(cx, cy + S * 0.06, S * 0.4, S * 0.22, B);
        for (let y = 0; y < S; y++) {
          for (let x = 0; x < S; x++) {
            if (y >= cy - S * 0.04) up.set(x, y, 0);
            if (y < cy + S * 0.06) lo.set(x, y, 0);
          }
        }
        g.stamp(up, 0, 0).stamp(lo, 0, 0);
        g.ellipse(cx, cy + S * 0.01, S * 0.33, S * 0.06, P);
        g.outline(O);
        g.shade(B, SH, LI);
        for (let k = -3; k <= 3; k++) {
          g.line(cx + k * S * 0.05, cy - S * 0.07, cx + k * S * 0.1, cy - S * 0.27 + Math.abs(k) * S * 0.04, SH);
          g.line(cx + k * S * 0.05, cy + S * 0.1, cx + k * S * 0.1, cy + S * 0.24 - Math.abs(k) * S * 0.03, SH);
        }
        g.circle(cx, cy + S * 0.02, Math.max(2, S * 0.07), W);
        g.set(cx - 1, cy, LI);
        eyes(g, cx, cy - S * 0.16, S * 0.12, S * 0.06, e ?? 'cute');
        break;
      }
      // nautile : coquille spiralée, petite tête et tentacules
      const sx = cx + S * 0.08;
      g.circle(sx, cy, S * 0.32, B);
      for (let i = 0; i < 4; i++) {
        const y = cy + S * 0.08 + i * S * 0.05;
        g.line(cx - S * 0.2, y, cx - S * 0.42, y + S * 0.06 + i * S * 0.02, A2);
      }
      g.ellipse(cx - S * 0.17, cy + S * 0.06, S * 0.14, S * 0.15, A2);
      g.outline(O);
      g.shade(B, SH, LI);
      for (let k = 0; k < 6; k++) {
        const t = -Math.PI * 0.85 + k * 0.42;
        g.line(sx + Math.cos(t) * S * 0.15, cy + Math.sin(t) * S * 0.15, sx + Math.cos(t) * S * 0.3, cy + Math.sin(t) * S * 0.3, AC);
      }
      g.ring(sx, cy, S * 0.12, AD);
      g.circle(sx, cy, S * 0.05, AC);
      eyes(g, cx - S * 0.17, cy + S * 0.03, S * 0.065, S * 0.05, e ?? 'cute');
      mouth(g, cx - S * 0.17, Math.round(cy + S * 0.12), S * 0.04, m ?? 'o');
      break;
    }
    case 'manta': {
      const cy = S * 0.44;
      g.poly([[cx, cy - S * 0.14], [cx - S * 0.48, cy + S * 0.02], [cx - S * 0.34, cy + S * 0.1], [cx - S * 0.12, cy + S * 0.16], [cx, cy + S * 0.22]], B);
      g.poly([[cx - S * 0.08, cy - S * 0.1], [cx - S * 0.15, cy - S * 0.28], [cx - S * 0.02, cy - S * 0.13]], B);
      if (d.horns) g.poly([[cx - S * 0.2, cy - S * 0.04], [cx - S * 0.28, cy - S * 0.2], [cx - S * 0.14, cy - S * 0.08]], A2);
      g.mirrorX();
      g.line(cx, cy + S * 0.22, cx + S * 0.05, cy + S * 0.5, AC);
      g.line(cx - 1, cy + S * 0.22, cx + S * 0.04, cy + S * 0.5, AC);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      for (const sg of [-1, 1]) {
        g.set(cx + sg * S * 0.26, cy + S * 0.02, LI);
        g.set(cx + sg * S * 0.3, cy + S * 0.04, LI);
        g.set(cx + sg * S * 0.22, cy + S * 0.06, LI);
      }
      eyes(g, cx, cy, S * 0.12, S * 0.06, e ?? 'angry');
      mouth(g, cx, Math.round(cy + S * 0.09), S * 0.08, m ?? 'smile');
      break;
    }
    case 'core': {
      const cy = S * 0.44;
      for (let i = 0; i < 6; i++) {
        const t = (i / 6) * Math.PI * 2 + 0.3;
        const x = cx + Math.cos(t) * S * 0.42;
        const y = cy + Math.sin(t) * S * 0.34;
        g.poly([[x, y - S * 0.06], [x + S * 0.035, y], [x, y + S * 0.06], [x - S * 0.035, y]], AC);
      }
      for (let i = 0; i < 5; i++) tentacle(g, cx - S * 0.17 + i * S * 0.08, Math.round(cy + S * 0.2), Math.round(S * 0.97), 2, i % 2 ? AC : B, i * 1.9, 0.7);
      g.poly([[cx, cy - S * 0.42], [cx + S * 0.27, cy - S * 0.08], [cx + S * 0.18, cy + S * 0.27], [cx - S * 0.18, cy + S * 0.27], [cx - S * 0.27, cy - S * 0.08]], B);
      g.outline(O);
      g.shade(B, SH, LI);
      g.shade(AC, AD, 0, 1);
      g.line(cx, cy - S * 0.4, cx - S * 0.12, cy - S * 0.1, LI);
      g.line(cx, cy - S * 0.4, cx + S * 0.12, cy - S * 0.1, SH);
      g.ellipse(cx, cy + S * 0.05, S * 0.14, S * 0.095, W);
      g.circle(cx, cy + S * 0.05, S * 0.07, AC);
      g.circle(cx, cy + S * 0.05, S * 0.032, P);
      g.set(cx - S * 0.03, cy + S * 0.02, W);
      for (let i = 0; i < 5; i++) {
        const y = Math.round(cy - S * 0.3 + R() * S * 0.52);
        const x = Math.round(cx - S * 0.22 + R() * S * 0.3);
        g.rect(x, y, Math.round(S * 0.09), 1, GL);
      }
      break;
    }
  }
}

const cache = new Map<string, HTMLCanvasElement>();
export function monsterCanvas(d: MonsterDef, scale = 1): HTMLCanvasElement {
  const key = `${d.id}:${scale}`;
  let c = cache.get(key);
  if (!c) {
    c = draw(d).toCanvas(palette(d), scale);
    cache.set(key, c);
  }
  return c;
}

/** Copie indépendante (pour pouvoir l'insérer plusieurs fois dans le DOM). */
export function monsterImage(d: MonsterDef, scale = 1): HTMLCanvasElement {
  const src = monsterCanvas(d, scale);
  const c = document.createElement('canvas');
  c.width = src.width;
  c.height = src.height;
  c.className = 'px';
  c.getContext('2d')!.drawImage(src, 0, 0);
  return c;
}

export const MONSTERS: MonsterDef[] = [
  // Zone 1 — Prairie des Bases
  { id: 'typo', g: 'f', zone: 1, arch: 'worm', c: '#8fd14f', a: '#f8d040', name: 'Typolarve', desc: "Larve née d’une faute de frappe. Elle transforme tes « int » en « itn »." },
  { id: 'semicolon', zone: 1, arch: 'slime', c: '#4fb8f0', a: '#ff8ab0', name: 'Gluant-Virgule', desc: "Un slime qui a avalé un point-virgule. Ou pire : qui l’a oublié en fin de ligne." },
  { id: 'offbyone', g: 'f', zone: 1, arch: 'bat', c: '#9a6ad8', a: '#ff8ab0', name: 'Chauve-souris Off-by-One', desc: "Elle compte jusqu’à 11 sur 10 doigts. Adore les <= à la place des <." },
  { id: 'infloop', zone: 1, arch: 'worm', c: '#f0904f', a: '#fff27a', eyes: 'angry', name: 'Ouroboucle', desc: 'Un serpent qui se mord la queue depuis while(true).' },
  { id: 'overflow', zone: 1, arch: 'golem', c: '#d84a4a', a: '#f8d040', size: 48, crown: true, name: 'Roi Overflow', desc: "Il règne sur INT_MAX. Un pas de plus et c’est le comportement indéfini." },
  // Zone 2 — Forêt des Fonctions
  { id: 'shadow', g: 'f', zone: 2, arch: 'ghost', c: '#5a5f9a', a: '#b9a3ff', name: 'Ombre Masquante', desc: "Une variable locale qui porte le même nom que celle d’au-dessus… et la cache." },
  { id: 'copycat', zone: 2, arch: 'slime', c: '#e86ad0', a: '#ffffff', mouth: 'open', name: 'Copieur Fou', desc: "Passe tout par valeur. Il a déjà copié 3 Go de std::vector aujourd’hui." },
  { id: 'ambiguous', g: 'f', zone: 2, arch: 'insect', c: '#c8a03a', a: '#5a3a1a', name: 'Surcharge Ambiguë', desc: "f(int) ou f(double) ? Le compilateur hésite, et toi aussi." },
  { id: 'norecurse', zone: 2, arch: 'eye', c: '#3aa88a', a: '#ff5d5d', name: 'Récursif Sans Fond', desc: "Il s’appelle lui-même encore et encore : il a oublié son cas de base." },
  { id: 'stackoverflow', zone: 2, arch: 'golem', c: '#8a7a6a', a: '#ffa53a', size: 48, horns: true, name: 'Golem Stack Overflow', desc: "Une pile d’appels si haute qu’elle crève le plafond de la mémoire." },
  // Zone 3 — Grottes des Pointeurs
  { id: 'nullghost', zone: 3, arch: 'ghost', c: '#cfd6ff', a: '#5a6090', name: 'Spectre Nul', desc: 'Il pointe vers… rien. nullptr en personne. Ne le déréférence surtout pas.' },
  { id: 'dangling', g: 'f', zone: 3, arch: 'bat', c: '#6a7a8a', a: '#ffa53a', name: 'Pendouille', desc: 'Il pointe vers une mémoire déjà libérée. Il pend dans le vide.' },
  { id: 'leak', g: 'f', zone: 3, arch: 'slime', c: '#5ec46a', a: '#2f8f4a', mouth: 'open', name: 'Fuite Gluante', desc: 'Un new sans delete. Il grossit à chaque tour de boucle.' },
  { id: 'wildptr', zone: 3, arch: 'insect', c: '#d85a3a', a: '#ffe27a', eyes: 'angry', name: 'Pointeur Sauvage', desc: "Jamais initialisé, il pointe n’importe où. Vraiment n’importe où." },
  { id: 'segfault', zone: 3, arch: 'skull', c: '#e8e0d0', a: '#ff3a5a', size: 48, horns: true, name: 'SEGFAULT', desc: 'Erreur de segmentation (core dumped). Le cauchemar de tout étudiant.' },
  // Zone 4 — Citadelle des Classes
  { id: 'uninit', zone: 4, arch: 'ghost', c: '#a0a8c8', a: '#ff8ab0', name: 'Membre Fantôme', desc: 'Un membre non initialisé. Sa valeur ? Ce qui traînait en mémoire.' },
  { id: 'shallow', zone: 4, arch: 'slime', c: '#5ad8d8', a: '#1c6e8a', name: 'Jumeau Superficiel', desc: 'Il copie le pointeur, pas la donnée. Deux objets, une seule mémoire.' },
  { id: 'private', zone: 4, arch: 'golem', c: '#8a8aa0', a: '#f8d040', name: 'Gardien Privé', desc: "« ‘x’ is private within this context ». Il ne laisse passer personne." },
  { id: 'constbreak', zone: 4, arch: 'insect', c: '#4a6ad8', a: '#ff5d5d', eyes: 'angry', name: 'Briseur de Const', desc: 'Il veut modifier un objet const. Le compilateur le stoppe à chaque fois.' },
  { id: 'doublefree', zone: 4, arch: 'bat', c: '#3aa85a', a: '#ffa53a', size: 48, horns: true, name: 'Dragon Double Free', desc: 'Deux delete pour une seule allocation. Le tas en tremble encore.' },
  // Zone 5 — Marais de l'Héritage
  { id: 'slicing', zone: 5, arch: 'worm', c: '#b07a4a', a: '#5ec46a', name: 'Ver Tranché', desc: 'Copié dans sa classe de base, il a perdu toute sa partie dérivée.' },
  { id: 'hider', zone: 5, arch: 'ghost', c: '#6a8a5a', a: '#d8f0a0', eyes: 'glow', name: 'Masque Non Virtuel', desc: 'Il cache la méthode de base… sans virtual. Le mauvais appel est garanti.' },
  { id: 'diamond', zone: 5, arch: 'golem', c: '#5ad8f0', a: '#ffffff', name: 'Golem Diamant', desc: 'Il hérite deux fois du même ancêtre. Lequel des deux répond ?' },
  { id: 'abstract', zone: 5, arch: 'eye', c: '#8a5ad8', a: '#f8d040', name: 'Œil Abstrait', desc: "Une classe abstraite : impossible à instancier. Elle n’existe qu’en idée." },
  { id: 'novirtual', g: 'f', zone: 5, arch: 'skull', c: '#9ab08a', a: '#5ef0a0', size: 48, crown: true, name: 'Liche du Destructeur', desc: "delete via un pointeur de base sans destructeur virtuel : la moitié de l’objet survit." },
  // Zone 6 — Port des Conteneurs
  { id: 'outofrange', zone: 6, arch: 'insect', c: '#f06a4a', a: '#ffe27a', name: 'Crabe Out-of-Range', desc: 'v.at(10) sur un vector de 3 ? Il lance std::out_of_range avec ses pinces.' },
  { id: 'invaliter', zone: 6, arch: 'bat', c: '#4a8ad8', a: '#f8d040', name: 'Itérateur Invalide', desc: 'Il pointait vers un élément… avant le push_back qui a tout déménagé.' },
  { id: 'phantomkey', g: 'f', zone: 6, arch: 'ghost', c: '#f0c84a', a: '#8a5a1a', name: 'Clé Fantôme', desc: 'm[clé] inexistante ? Elle est créée en silence, avec une valeur par défaut.' },
  { id: 'danglambda', g: 'f', zone: 6, arch: 'worm', c: '#d84a8a', a: '#5fd8ff', eyes: 'angry', name: 'Lambda Pendante', desc: 'Elle capture par référence une variable déjà détruite.' },
  { id: 'kraken', zone: 6, arch: 'eye', c: '#3a6ad8', a: '#ff8ab0', size: 48, horns: true, eyes: 'angry', name: 'Kraken des Itérateurs', desc: 'Chacun de ses tentacules invalide un de tes itérateurs.' },
  // Zone 7 — Tour des Templates
  { id: 'errwall', zone: 7, arch: 'golem', c: '#c8d8f0', a: '#ff5d5d', name: 'Mur d’Erreurs', desc: 'Une erreur de template de 300 lignes. La vraie cause est à la ligne 247.' },
  { id: 'deducer', zone: 7, arch: 'eye', c: '#5fd8ff', a: '#2443a0', name: 'Déducteur Fou', desc: 'Tu voulais std::string ? Il a déduit const char*. Sans regret.' },
  { id: 'autotrap', zone: 7, arch: 'slime', c: '#e8ecff', a: '#5a6090', eyes: 'angry', name: 'Piège Auto', desc: 'auto a mangé ta référence et ton const. Il copie tout sans prévenir.' },
  { id: 'sfinae', zone: 7, arch: 'ghost', c: '#b9a3ff', a: '#5fd8ff', name: 'Spectre SFINAE', desc: "Substitution Failure Is Not An Error… mais il hante quand même tes surcharges." },
  { id: 'hydra', g: 'f', zone: 7, arch: 'insect', c: '#4ad8a0', a: '#f8d040', size: 48, horns: true, crown: true, eyes: 'angry', name: 'Hydre des Templates', desc: 'Coupe une tête : deux instanciations repoussent.' },
  // Zone 8 — Volcan du C++ moderne
  { id: 'useaftermove', zone: 8, arch: 'ghost', c: '#8ac85a', a: '#c83a3a', eyes: 'cute', mouth: 'zigzag', name: 'Zombie Use-After-Move', desc: 'Il utilise un objet après std::move. État valide… mais non spécifié.' },
  { id: 'uncaught', g: 'f', zone: 8, arch: 'bat', c: '#ff7a2a', a: '#fff27a', name: 'Exception Errante', desc: 'Lancée, jamais rattrapée. Elle termine le programme avec fracas.' },
  { id: 'datarace', g: 'pl', zone: 8, arch: 'insect', c: '#d8d84a', a: '#3a3aa8', eyes: 'angry', name: 'Jumeaux Data Race', desc: 'Deux threads, une variable, zéro verrou. Le résultat change à chaque exécution.' },
  { id: 'sharedcycle', zone: 8, arch: 'worm', c: '#5a5aa8', a: '#ff8ab0', name: 'Cycle Éternel', desc: 'Deux shared_ptr qui se tiennent la main : aucun ne sera jamais libéré.' },
  { id: 'ub', zone: 8, arch: 'skull', c: '#ff3ad8', a: '#3afff0', size: 56, horns: true, crown: true, glitch: true, name: 'COMPORTEMENT INDÉFINI', desc: 'Le Démon Nasal. La norme lui permet tout, même de faire sortir des démons de ton nez.' },
  // ================= Cartouche C : les bugs des abysses =================
  // −10 M — Lagon de Printf
  { pack: 'c', id: 'c_format', zone: 1, arch: 'fish', c: '#ffb03a', a: '#3a8ad8', name: 'Poisson-Format', desc: 'Il nage à contre-courant des spécificateurs : %d pour un double, %s pour un int… et printf affiche n’importe quoi.' },
  { pack: 'c', id: 'c_semi', g: 'f', zone: 1, arch: 'jelly', c: '#a8e8ff', a: '#ff8ab0', name: 'Méduse Point-Virgule', desc: 'Transparente, on ne la voit jamais… comme le point-virgule oublié après une déclaration de struct.' },
  { pack: 'c', id: 'c_cast', zone: 1, arch: 'crab', c: '#ff6a4a', a: '#ffd040', name: 'Crabe Conversion', desc: 'Il marche de travers : pour lui, 7 / 2 vaut 3. Un petit (double) l’aurait remis droit.' },
  { pack: 'c', id: 'c_loop', zone: 1, arch: 'worm', c: '#e8a0c8', a: '#5ad0ff', name: 'Ver de Boucle', desc: 'Une boucle dont la condition ne devient jamais fausse. Il tourne en rond dans le sable depuis des heures.' },
  { pack: 'c', id: 'c_printf', g: 'f', zone: 1, arch: 'jelly', c: '#ff8ad8', a: '#fff27a', size: 48, crown: true, eyes: 'angry', name: 'Méduse Reine Printf', desc: 'Chacun de ses tentacules est un %. Un seul spécificateur de travers et son venin corrompt la sortie.' },
  // −80 M — Récif des Fonctions
  { pack: 'c', id: 'c_proto', zone: 2, arch: 'golem', c: '#e88a6a', a: '#5ad8d8', name: 'Golem Sans Prototype', desc: 'Appelé avant d’être déclaré, il rugit « implicit declaration of function ». Fait de corail et d’avertissements.' },
  { pack: 'c', id: 'c_copy', zone: 2, arch: 'fish', c: '#5ad0ff', a: '#ffffff', name: 'Poisson-Copie', desc: 'En C, tout passe par valeur. Il modifie sa copie… et l’original ne bouge pas d’une écaille.' },
  { pack: 'c', id: 'c_static', g: 'f', zone: 2, arch: 'shell', alt: true, c: '#e8d8c0', a: '#c8683a', name: 'Huître Statique', desc: 'Une variable static garde sa valeur d’un appel à l’autre, comme une perle à l’abri dans sa coquille.' },
  { pack: 'c', id: 'c_stack', zone: 2, arch: 'squid', c: '#b86ae0', a: '#ffd040', name: 'Calmar de Pile', desc: 'Il renvoie l’adresse d’une variable locale. Dès que la fonction se termine, son encre s’évapore.' },
  { pack: 'c', id: 'c_serpent', zone: 2, arch: 'worm', c: '#3aa88a', a: '#f8d040', size: 48, horns: true, eyes: 'angry', name: 'Serpent de Pile', desc: 'Une récursion sans cas de base : ses anneaux s’empilent, s’empilent… jusqu’au stack overflow.' },
  // −300 M — Épave des Pointeurs
  { pack: 'c', id: 'c_null', zone: 3, arch: 'ghost', c: '#cfe8ff', a: '#5a7aa0', name: 'Feu Follet NULL', desc: 'Il flotte au-dessus de l’adresse 0. Le déréférencer, c’est couler à pic : Segmentation fault.' },
  { pack: 'c', id: 'c_wild', zone: 3, arch: 'puffer', c: '#f0c84a', a: '#d84a3a', eyes: 'angry', name: 'Globe Sauvage', desc: 'Un pointeur jamais initialisé : il gonfle et pointe ses épines n’importe où en mémoire.' },
  { pack: 'c', id: 'c_deref', zone: 3, arch: 'crab', c: '#d84a4a', a: '#ffe27a', eyes: 'angry', name: 'Crabe Déréférenceur', desc: 'Il confond p et *p : il pince l’adresse au lieu de la valeur pointée.' },
  { pack: 'c', id: 'c_arith', g: 'f', zone: 3, arch: 'worm', c: '#8a9a3a', a: '#f8d040', name: 'Murène Arithmétique', desc: 'p + 1 n’avance pas d’un octet mais d’un élément entier. Elle, elle avance toujours de travers.' },
  { pack: 'c', id: 'c_ghostship', zone: 3, arch: 'ghost', c: '#8ab8a0', a: '#3afff0', size: 48, crown: true, eyes: 'glow', mouth: 'fangs', name: 'Capitaine Fantôme', desc: 'Son navire a été libéré depuis longtemps… mais il pointe toujours dessus. Le roi des pointeurs pendants.' },
  // −700 M — Forêt de Varech
  { pack: 'c', id: 'c_nul', g: 'f', zone: 4, arch: 'worm', c: '#5a8a6a', a: '#ffd040', name: 'Anguille Sans-Zéro', desc: 'Une chaîne sans \'\\0\' final. printf la lit, la lit, la lit… bien au-delà du tableau.' },
  { pack: 'c', id: 'c_strcpy', zone: 4, arch: 'fish', c: '#a8b8c8', a: '#d84a4a', mouth: 'fangs', name: 'Barracuda strcpy', desc: 'Il copie sans jamais vérifier la taille du tampon. Ses dents débordent du tableau.' },
  { pack: 'c', id: 'c_offby1', g: 'f', zone: 4, arch: 'squid', c: '#e8906a', a: '#5a3aa8', name: 'Seiche Off-by-One', desc: 'i <= N au lieu de i < N : toujours un tentacule de trop dans le tableau.' },
  { pack: 'c', id: 'c_literal', g: 'f', zone: 4, arch: 'jelly', c: '#c8ffb0', a: '#3aa85a', name: 'Méduse Littérale', desc: 'Elle tente de modifier une chaîne littérale. Mémoire en lecture seule : la piqûre est fatale.' },
  { pack: 'c', id: 'c_overflow', zone: 4, arch: 'angler', c: '#2a5a8a', a: '#ff5d5d', size: 48, horns: true, name: 'Léviathan Débordement', desc: 'Le buffer overflow incarné : il écrit au-delà de son tableau et dévore la pile voisine.' },
  // −1 500 M — Grottes du Tas
  { pack: 'c', id: 'c_leak', g: 'f', zone: 5, arch: 'slime', c: '#7ae0a0', a: '#2f8f4a', mouth: 'open', name: 'Limace Fuyante', desc: 'Un malloc sans free. Elle laisse une traînée de mémoire perdue partout où elle rampe.' },
  { pack: 'c', id: 'c_dangle', g: 'f', zone: 5, arch: 'manta', c: '#6a7a9a', a: '#ffa53a', name: 'Raie Pendante', desc: 'Elle plane au-dessus d’une zone déjà rendue par free(). Use-after-free garanti.' },
  { pack: 'c', id: 'c_double', zone: 5, arch: 'crab', c: '#c84a8a', a: '#ffd040', horns: true, eyes: 'angry', name: 'Crabe Double-Free', desc: 'Deux pinces, deux free() sur le même pointeur. Le tas s’effondre sous ses pas.' },
  { pack: 'c', id: 'c_realloc', zone: 5, arch: 'shell', c: '#c8b0ff', a: '#5a3aa8', name: 'Nautile Realloc', desc: 'Il change de coquille sans prévenir : après realloc, l’ancienne adresse n’est plus valable.' },
  { pack: 'c', id: 'c_heap', g: 'f', zone: 5, arch: 'eye', c: '#8a5ad8', a: '#5ef0a0', size: 48, horns: true, eyes: 'angry', name: 'Gorgone du Tas', desc: 'Chacun de ses serpents est un bloc alloué jamais libéré. Son regard pétrifie la mémoire.' },
  // −3 000 M — Cité Engloutie
  { pack: 'c', id: 'c_padding', zone: 6, arch: 'golem', c: '#8aa0b8', a: '#5fd8ff', name: 'Gardien du Padding', desc: 'Il glisse des octets invisibles entre tes champs. sizeof n’est jamais ce que tu crois.' },
  { pack: 'c', id: 'c_union', g: 'f', zone: 6, arch: 'jelly', c: '#ffa0d0', a: '#5a5ad8', eyes: 'glow', name: 'Méduse Union', desc: 'Tous ses membres partagent la même mémoire. Écris dans l’un, et l’autre change de couleur.' },
  { pack: 'c', id: 'c_arrow', zone: 6, arch: 'fish', c: '#5ad8a0', a: '#2a5a8a', eyes: 'angry', name: 'Poisson-Flèche', desc: 'Il confond . et -> : il nage vers le pointeur au lieu de la structure.' },
  { pack: 'c', id: 'c_list', zone: 6, arch: 'worm', c: '#d8b05a', a: '#8a3a3a', name: 'Serpent de Liste', desc: 'Une liste chaînée dont le dernier maillon ne pointe pas vers NULL. Il ne finit jamais.' },
  { pack: 'c', id: 'c_titan', zone: 6, arch: 'golem', c: '#ff7a6a', a: '#f8d040', size: 56, crown: true, name: 'Titan de Corail', desc: 'Une struct colossale bourrée de padding. Il garde la porte de la cité engloutie.' },
  // −6 000 M — Cheminées des Bits
  { pack: 'c', id: 'c_shift', g: 'f', zone: 7, arch: 'insect', c: '#ff8a6a', a: '#ffd040', name: 'Crevette Décalée', desc: 'Elle décale ses bits d’un cran : x << 1, et sa valeur double. Trop loin, et c’est l’indéfini.' },
  { pack: 'c', id: 'c_mask', zone: 7, arch: 'fish', c: '#3a3a4a', a: '#ff7a2a', eyes: 'glow', name: 'Poisson-Masque', desc: 'Avec & et |, il cache certains bits et en révèle d’autres. Personne n’a vu son vrai visage.' },
  { pack: 'c', id: 'c_sign', zone: 7, arch: 'puffer', c: '#d8d84a', a: '#d84a3a', eyes: 'angry', name: 'Globe Signé', desc: '-1 < 1u ? Faux ! Il gonfle quand un int négatif est converti en unsigned.' },
  { pack: 'c', id: 'c_hex', g: 'f', zone: 7, arch: 'squid', c: '#5a8ad8', a: '#ff8ab0', name: 'Pieuvre Hexadécimale', desc: 'Elle ne compte qu’en base 16 : pour elle, 0xFF ventouses, c’est 255.' },
  { pack: 'c', id: 'c_bitflip', g: 'f', zone: 7, arch: 'angler', c: '#ff5d2a', a: '#3afff0', size: 48, crown: true, name: 'Chimère Bit-Flip', desc: 'Elle inverse un bit au hasard dans ta mémoire. Un seul suffit à tout changer.' },
  // −11 000 M — Fosse du Noyau
  { pack: 'c', id: 'c_macro', g: 'f', zone: 8, arch: 'angler', c: '#4a3a6a', a: '#3afff0', name: 'Baudroie Macro', desc: '#define CARRE(x) x*x : son leurre brille, mais CARRE(1+2) donne 5.' },
  { pack: 'c', id: 'c_seqpt', g: 'f', zone: 8, arch: 'jelly', c: '#ff5dd8', a: '#3afff0', eyes: 'angry', mouth: 'zigzag', name: 'Méduse i++ + i++', desc: 'Elle modifie la même variable deux fois sans point de séquence. Résultat : indéfini.' },
  { pack: 'c', id: 'c_fnptr', zone: 8, arch: 'squid', c: '#5ad8f0', a: '#8a3ad8', eyes: 'glow', name: 'Calmar Pointeur de Fonction', desc: 'Chacun de ses tentacules pointe vers une fonction différente. Lequel va-t-il appeler ?' },
  { pack: 'c', id: 'c_volatile', zone: 8, arch: 'ghost', c: '#a0a0ff', a: '#ff5d5d', eyes: 'glow', name: 'Spectre Volatile', desc: 'L’optimiseur croit qu’il ne change jamais… il change pourtant sans prévenir.' },
  { pack: 'c', id: 'c_noyau', zone: 8, arch: 'core', c: '#3a2a8a', a: '#3afff0', size: 56, glitch: true, name: 'LE NOYAU CORROMPU', desc: 'Le cœur de la fosse, infecté par le comportement indéfini. Il réécrit les lois de la mémoire à sa guise.' },
];

export const MONSTER_BY_ID: Record<string, MonsterDef> = Object.fromEntries(MONSTERS.map((m) => [m.id, m]));

/** Bestiaire d'une cartouche (pour le Bugdex). */
export function monstersOf(pack: string): MonsterDef[] {
  return MONSTERS.filter((m) => (m.pack ?? 'cpp') === pack);
}
