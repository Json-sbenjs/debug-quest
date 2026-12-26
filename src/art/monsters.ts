// Bestiaire des bugs : archétypes générés procéduralement + variations par graine.
// Terrestres (cartouche C++) et marins (cartouche C). Ceux du Rust sont tous dessinés à la main (src/art/px/rs).
import { Grid, tint } from './pixel';
import { hashStr, rng } from '../engine/util';
import { artImg, hasArt } from './px';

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
  /** Ce que le mentor lit sur le bug : sa faute, visible sur la bête (C++) ou son sondage (C). */
  mot?: string;
  /** Bug posé sur le sol (en C : sur le fond, au lieu de nager). */
  floor?: boolean;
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

/** Dessin d'un bug ajusté dans une boîte w × h : nouveau dessin, ou ancien tant que sa zone n'est pas redessinée. */
/** Bug déjà redessiné (les autres gardent leur ancien dessin, plus grossier). */
export const redrawn = (d: MonsterDef): boolean => hasArt(`${d.pack ?? 'cpp'}/${d.id}`);

export function monsterImage(d: MonsterDef, w: number, h: number, max?: number): HTMLElement {
  const key = `${d.pack ?? 'cpp'}/${d.id}`;
  if (hasArt(key)) return artImg(key, w, h, max);
  const size = d.size ?? 32;
  const scale = Math.max(1, Math.floor(Math.min(w, h) / size));
  const src = monsterCanvas(d, scale);
  const c = document.createElement('canvas');
  c.width = src.width;
  c.height = src.height;
  c.className = 'px';
  if (src.width > w) c.style.width = c.style.height = `${Math.min(w, h)}px`;
  c.getContext('2d')!.drawImage(src, 0, 0);
  return c;
}

export const MONSTERS: MonsterDef[] = [
  // Zone 1 — Prairie des Bases
  { id: 'typo', g: 'f', zone: 1, arch: 'worm', c: '#8fd14f', a: '#f8d040', name: 'Typolarve', desc: "Larve née d’une faute de frappe. Elle transforme tes « int » en « itn ».", mot: "Lis ses anneaux dans l’ordre : i, t, n. Elle jure que c’est un type. Le compilateur, lui, ne la connaît pas, coin." },
  { id: 'semicolon', zone: 1, arch: 'slime', c: '#4fb8f0', a: '#ff8ab0', name: 'Gluant-Virgule', desc: "Un slime qui a avalé un point-virgule. Ou pire : qui l’a oublié en fin de ligne.", mot: "Regarde dans son ventre, par transparence : un `;`. Quelqu’un le cherche encore en fin de ligne." },
  { id: 'offbyone', g: 'f', zone: 1, arch: 'bat', c: '#9a6ad8', a: '#ff8ab0', name: 'Chauve-souris Off-by-One', desc: "Elle compte jusqu’à 11 sur 10 doigts. Adore les <= à la place des <.", mot: "Compte ses doigts. Recompte. Onze : elle a mis `<=` là où il fallait `<`." },
  { id: 'infloop', zone: 1, arch: 'worm', c: '#f0904f', a: '#fff27a', eyes: 'angry', name: 'Ouroboucle', desc: 'Un serpent qui se mord la queue depuis while(true).', mot: "Il se mange la queue et il a encore faim. Un `while(true)`, coin. Cherche la sortie." },
  { id: 'overflow', zone: 1, arch: 'golem', c: '#d84a4a', a: '#f8d040', size: 48, crown: true, name: 'Roi Overflow', desc: "Il règne sur INT_MAX. Un pas de plus et c’est le comportement indéfini.", mot: "Sa couronne est un compteur, et il affiche complet. Un `int` plein à ras bord : n’ajoute rien." },
  // Zone 2 — Forêt des Fonctions
  { id: 'shadow', g: 'f', zone: 2, arch: 'ghost', c: '#5a5f9a', a: '#b9a3ff', name: 'Ombre Masquante', desc: "Une variable locale qui porte le même nom que celle d’au-dessus… et la cache.", mot: "Regarde derrière sa cape. Un petit `x` tout pâle, qui vaut encore 1. C’est lui, le vrai. Elle s’est juste mise devant, coin." },
  { id: 'copycat', zone: 2, arch: 'slime', c: '#e86ad0', a: '#ffffff', mouth: 'open', name: 'Copieur Fou', desc: "Passe tout par valeur. Il a déjà copié 3 Go de std::vector aujourd’hui.", mot: "Un seul chat, quatre fois. Chaque copie mange pour de bon. Un `const T&` et il redevient tout seul." },
  { id: 'ambiguous', g: 'f', zone: 2, arch: 'insect', c: '#c8a03a', a: '#5a3a1a', name: 'Surcharge Ambiguë', desc: "f(int) ou f(double) ? Le compilateur hésite, et toi aussi.", mot: "Deux têtes, un seul corps. L’une veut un `int`, l’autre un `double`. Tant qu’elles tirent autant, personne n’avance." },
  { id: 'norecurse', zone: 2, arch: 'eye', c: '#3aa88a', a: '#ff5d5d', name: 'Récursif Sans Fond', desc: "Il s’appelle lui-même encore et encore : il a oublié son cas de base.", mot: "Ne le fixe pas trop longtemps. Au fond de l’œil, il y a l’œil. Au fond de l’œil… Il manque un `if` pour s’arrêter, coin." },
  { id: 'stackoverflow', zone: 2, arch: 'golem', c: '#8a7a6a', a: '#ffa53a', size: 48, horns: true, name: 'Golem Stack Overflow', desc: "Une pile d’appels si haute qu’elle crève le plafond de la mémoire.", mot: "Compte les blocs. Tous dorment, chacun attend la réponse de celui du dessus. Et celui du dessus en appelle un autre." },
  // Zone 3 — Grottes des Pointeurs
  { id: 'nullghost', zone: 3, arch: 'ghost', c: '#cfd6ff', a: '#5a6090', name: 'Spectre Nul', desc: 'Il pointe vers… rien. nullptr en personne. Ne le déréférence surtout pas.', mot: 'Suis la flèche. Elle vise le cœur, et il n’y a pas de cœur : juste un trou marqué `nullptr`. N’y mets pas la main, coin.' },
  { id: 'dangling', g: 'f', zone: 3, arch: 'bat', c: '#6a7a8a', a: '#ffa53a', name: 'Pendouille', desc: 'Il pointe vers une mémoire déjà libérée. Il pend dans le vide.', mot: 'Le bloc où il s’accroche est en pointillés : `delete` est passé. Lui n’a rien senti. Il pend encore.' },
  { id: 'leak', g: 'f', zone: 3, arch: 'slime', c: '#5ec46a', a: '#2f8f4a', mouth: 'open', name: 'Fuite Gluante', desc: 'Un new sans delete. Il grossit à chaque tour de boucle.', mot: 'Compte les étiquettes. Chaque tour de boucle colle un `new` de plus dans son ventre. Et pour les rendre ? Personne.' },
  { id: 'wildptr', zone: 3, arch: 'insect', c: '#d85a3a', a: '#ffe27a', eyes: 'angry', name: 'Pointeur Sauvage', desc: "Jamais initialisé, il pointe n’importe où. Vraiment n’importe où.", mot: 'Regarde son dard tourner. Il ne vise pas : il n’a jamais reçu d’adresse. Donne-lui-en une avant qu’il pique, coin.' },
  { id: 'segfault', zone: 3, arch: 'skull', c: '#e8e0d0', a: '#ff3a5a', size: 48, horns: true, name: 'Segfault', desc: 'Erreur de segmentation (core dumped). Le cauchemar de tout étudiant.', mot: 'Il a voulu lire une adresse qui n’était pas à lui. Vois comme les morceaux du crâne ne s’alignent plus. Et ce trognon qui tombe, c’est le `core`.' },
  // Zone 4 — Citadelle des Classes
  { id: 'uninit', zone: 4, arch: 'ghost', c: '#a0a8c8', a: '#ff8ab0', name: 'Membre Fantôme', desc: 'Un membre non initialisé. Sa valeur ? Ce qui traînait en mémoire.', mot: 'Personne dans l’armure. Il manque une jambe, et le nombre sur la poitrine change tout seul. On a déclaré `int x;`, puis on est parti.' },
  { id: 'shallow', zone: 4, arch: 'slime', c: '#5ad8d8', a: '#1c6e8a', name: 'Jumeau Superficiel', desc: 'Il copie le pointeur, pas la donnée. Deux objets, une seule mémoire.', mot: 'Deux jumeaux, un seul coffre. La copie a recopié le pointeur `p`, pas la donnée. Le jour où l’un le détruit, regarde bien l’autre.' },
  { id: 'private', zone: 4, arch: 'golem', c: '#8a8aa0', a: '#f8d040', name: 'Gardien Privé', desc: "« ‘x’ is private within this context ». Il ne laisse passer personne.", mot: 'Le judas s’ouvre, te regarde, se referme. Tu n’es pas de la classe. Passe par une méthode publique, coin.' },
  { id: 'constbreak', zone: 4, arch: 'insect', c: '#4a6ad8', a: '#ff5d5d', eyes: 'angry', name: 'Briseur de Const', desc: 'Il veut modifier un objet const. Le compilateur le stoppe à chaque fois.', mot: 'Il tape depuis ce matin. Regarde la plaque : pas une rayure. C’est écrit dessus, `const`.' },
  { id: 'doublefree', zone: 4, arch: 'bat', c: '#3aa85a', a: '#ffa53a', size: 48, horns: true, name: 'Dragon Double Free', desc: 'Deux delete pour une seule allocation. Le tas en tremble encore.', mot: 'Suis les deux regards : ils tombent sur la même caisse, `*p`. La première gueule fait `delete`. La seconde aussi. C’est la seconde qui tue.' },
  // Zone 5 — Marais de l'Héritage
  { id: 'slicing', zone: 5, arch: 'worm', c: '#b07a4a', a: '#5ec46a', name: 'Ver Tranché', desc: 'Copié dans sa classe de base, il a perdu toute sa partie dérivée.', mot: 'On l’a rangé dans une boîte à la taille de `Base`. La queue ne rentrait pas. Elle est par terre, marquée `Derived`.' },
  { id: 'hider', zone: 5, arch: 'ghost', c: '#6a8a5a', a: '#d8f0a0', eyes: 'glow', name: 'Masque Non Virtuel', desc: 'Il cache la méthode de base… sans virtual. Le mauvais appel est garanti.', mot: 'Derrière le masque, une grenouille avec sa propre `f()`. On appelle, et c’est le masque qui répond. Il manque `virtual`, coin.' },
  { id: 'diamond', zone: 5, arch: 'golem', c: '#5ad8f0', a: '#ffffff', name: 'Golem Diamant', desc: 'Il hérite deux fois du même ancêtre. Lequel des deux répond ?', mot: 'Suis les traits : D descend de B et de C, et chacun a apporté son A. Deux têtes pour un seul grand-père. Laquelle a le bon `x` ?' },
  { id: 'abstract', zone: 5, arch: 'eye', c: '#8a5ad8', a: '#f8d040', name: 'Œil Abstrait', desc: "Une classe abstraite : impossible à instancier. Elle n’existe qu’en idée.", mot: 'Des formes, un cercle au crayon, et `= 0` en bas. C’est un plan, pas une bête. Une classe dérivée devra la construire.' },
  { id: 'novirtual', g: 'f', zone: 5, arch: 'skull', c: '#9ab08a', a: '#5ef0a0', size: 48, crown: true, name: 'Liche du Destructeur', desc: "delete via un pointeur de base sans destructeur virtuel : la moitié de l’objet survit.", mot: 'À gauche, `~Base()` a fait son travail : poussière. À droite, la moitié dérivée tient encore debout. Personne n’a appelé son destructeur à elle.' },
  // Zone 6 — Port des Conteneurs
  { id: 'outofrange', zone: 6, arch: 'insect', c: '#f06a4a', a: '#ffe27a', name: 'Crabe Out-of-Range', desc: 'v.at(10) sur un vector de 3 ? Il lance std::out_of_range avec ses pinces.', mot: 'Trois casiers sur le ventre : 0, 1, 2. Et il tend la pince vers le 10. Avec `at()`, au moins, il se fait attraper.' },
  { id: 'invaliter', zone: 6, arch: 'bat', c: '#4a8ad8', a: '#f8d040', name: 'Itérateur Invalide', desc: 'Il pointait vers un élément… avant le push_back qui a tout déménagé.', mot: 'Il allait se poser sur l’élément 0. Mais un `push_back` a fait déménager toutes les caisses. Il descend quand même, coin.' },
  { id: 'phantomkey', g: 'f', zone: 6, arch: 'ghost', c: '#f0c84a', a: '#8a5a1a', name: 'Clé Fantôme', desc: 'm[clé] inexistante ? Elle est créée en silence, avec une valeur par défaut.', mot: 'On voit à travers. Tu as juste demandé si elle existait, avec `[]`, et la voilà rangée dans la `map`. Valeur : 0.' },
  { id: 'danglambda', g: 'f', zone: 6, arch: 'worm', c: '#d84a8a', a: '#5fd8ff', eyes: 'angry', name: 'Lambda Pendante', desc: 'Elle capture par référence une variable déjà détruite.', mot: 'Elle a pris `x` par référence : regarde la laisse. Au bout, le cadre est vide. `x` est mort à la fin de la fonction.' },
  { id: 'kraken', zone: 6, arch: 'eye', c: '#3a6ad8', a: '#ff8ab0', size: 48, horns: true, eyes: 'angry', name: 'Kraken des Itérateurs', desc: 'Chacun de ses tentacules invalide un de tes itérateurs.', mot: 'Chaque bras tient une caisse ou un itérateur. Au premier `push_back`, il secoue tout. Les flèches restent, les caisses non.' },
  // Zone 7 — Tour des Templates
  { id: 'errwall', zone: 7, arch: 'golem', c: '#c8d8f0', a: '#ff5d5d', name: 'Mur d’Erreurs', desc: 'Une erreur de template de 300 lignes. La vraie cause est à la ligne 247.', mot: 'N’essaie pas de tout lire. Cherche la ligne rouge : 247. Le reste, c’est de la glace, coin.' },
  { id: 'deducer', zone: 7, arch: 'eye', c: '#5fd8ff', a: '#2443a0', name: 'Déducteur Fou', desc: 'Tu voulais std::string ? Il a déduit const char*. Sans regret.', mot: 'Tu lui tends `"abc"`, il répond `const char*` sans cligner. Il ne se trompe pas. C’est toi qui voulais une `std::string`.' },
  { id: 'autotrap', zone: 7, arch: 'slime', c: '#e8ecff', a: '#5a6090', eyes: 'angry', name: 'Piège Auto', desc: 'auto a mangé ta référence et ton const. Il copie tout sans prévenir.', mot: 'Regarde entre ses dents : un `const` et un `&`. Il les a croqués au passage. `const auto&`, et il les recrache.' },
  { id: 'sfinae', zone: 7, arch: 'ghost', c: '#b9a3ff', a: '#5fd8ff', name: 'Spectre SFINAE', desc: "Substitution Failure Is Not An Error… mais il hante quand même tes surcharges.", mot: 'Lis sa liste. Un candidat ne va pas ? Il le raye et passe au suivant, sans erreur. C’est poli. C’est ce qui fait peur.' },
  { id: 'hydra', g: 'f', zone: 7, arch: 'insect', c: '#4ad8a0', a: '#f8d040', size: 48, horns: true, crown: true, eyes: 'angry', name: 'Hydre des Templates', desc: 'Coupe une tête : deux instanciations repoussent.', mot: 'Au milieu, le cou coupé s’appelle `<T>`. Vois ce qui repousse : une tête par type. Vise le modèle, pas les têtes, coin.' },
  // Zone 8 — Volcan du C++ moderne
  { id: 'useaftermove', zone: 8, arch: 'ghost', c: '#8ac85a', a: '#c83a3a', eyes: 'cute', mouth: 'zigzag', name: 'Zombie Use-After-Move', desc: 'Il utilise un objet après std::move. État valide… mais non spécifié.', mot: 'Regarde le trou dans son ventre. Tout est parti à droite, par `std::move`. Il marche encore. Ne lui demande pas ce qu’il contient.' },
  { id: 'uncaught', g: 'f', zone: 8, arch: 'bat', c: '#ff7a2a', a: '#fff27a', name: 'Exception Errante', desc: 'Lancée, jamais rattrapée. Elle termine le programme avec fracas.', mot: 'Elle est lancée, `throw`. En bas, il y a la place d’un `catch`. Dessinée en pointillés, seulement.' },
  { id: 'datarace', g: 'pl', zone: 8, arch: 'insect', c: '#d8d84a', a: '#3a3aa8', eyes: 'angry', name: 'Jumeaux Data Race', desc: 'Deux threads, une variable, zéro verrou. Le résultat change à chaque exécution.', mot: 'Deux threads, un seul `n`. Regarde le chiffre changer selon qui tire. Un `std::mutex`, et ils font la queue.' },
  { id: 'sharedcycle', zone: 8, arch: 'worm', c: '#5a5aa8', a: '#ff8ab0', name: 'Cycle Éternel', desc: 'Deux shared_ptr qui se tiennent la main : aucun ne sera jamais libéré.', mot: 'Ils se tiennent par la queue. Compteur : 1 chacun. Aucun ne lâchera le premier. Un `weak_ptr`, et le rond s’ouvre, coin.' },
  { id: 'ub', zone: 8, arch: 'skull', c: '#ff3ad8', a: '#3afff0', size: 56, horns: true, crown: true, glitch: true, name: 'Comportement Indéfini', desc: 'Le Démon Nasal. La norme lui permet tout, même de faire sortir des démons de ton nez.', mot: 'Je te le décrirais bien, mais il vient de changer d’yeux. Là, ça marche. Là, ça plante. C’est le même code. Et ce qui lui sort du nez, je l’avais lu dans la norme.' },
  // ================= Cartouche C : les bugs des abysses =================
  // −10 M — Lagon de Printf
  { pack: 'c', id: 'c_format', zone: 1, arch: 'fish', c: '#ffb03a', a: '#3a8ad8', name: 'Poisson-Format', desc: 'Il nage à contre-courant des spécificateurs : %d pour un double, %s pour un int… et printf affiche n’importe quoi.', mot: "Poisson à bâbord. `%d` peint sur le flanc, un `double` dans le ventre." },
  { pack: 'c', id: 'c_semi', g: 'f', zone: 1, arch: 'jelly', c: '#a8e8ff', a: '#ff8ab0', name: 'Méduse Point-Virgule', desc: 'Transparente, on ne la voit jamais… comme le point-virgule oublié après une déclaration de struct.', mot: "Rien au sondeur. C’est elle : on ne la voit qu’à la compilation." },
  { pack: 'c', id: 'c_cast', zone: 1, arch: 'crab', c: '#ff6a4a', a: '#ffd040', name: 'Crabe Conversion', desc: 'Il marche de travers : pour lui, 7 / 2 vaut 3. Un petit (double) l’aurait remis droit.', mot: "Fond de sable, trois mètres et demi. Lui annonce trois. La demie est tombée de sa pince.", floor: true },
  { pack: 'c', id: 'c_loop', zone: 1, arch: 'worm', c: '#e8a0c8', a: '#5ad0ff', name: 'Ver de Boucle', desc: 'Une boucle dont la condition ne devient jamais fausse. Il tourne en rond dans le sable depuis des heures.', mot: "Même écho, même écho, même écho. Personne n’a touché à la condition.", floor: true },
  { pack: 'c', id: 'c_printf', g: 'f', zone: 1, arch: 'jelly', c: '#ff8ad8', a: '#fff27a', size: 48, crown: true, eyes: 'angry', name: 'Méduse Reine Printf', desc: 'Chacun de ses tentacules est un %. Un seul spécificateur de travers et son venin corrompt la sortie.', mot: "Gros écho droit devant. Compte ses `%`, compte tes arguments." },
  // −80 M — Récif des Fonctions
  { pack: 'c', id: 'c_proto', zone: 2, arch: 'golem', c: '#e88a6a', a: '#5ad8d8', name: 'Golem Sans Prototype', desc: 'Appelé avant d’être déclaré, il rugit « implicit declaration of function ». Fait de corail et d’avertissements.', mot: "Silhouette humaine, pas de tête. Il est arrivé avant sa déclaration. Le compilateur devine le reste.", floor: true },
  { pack: 'c', id: 'c_copy', zone: 2, arch: 'fish', c: '#5ad0ff', a: '#ffffff', name: 'Poisson-Copie', desc: 'En C, tout passe par valeur. Il modifie sa copie… et l’original ne bouge pas d’une écaille.', mot: "Deux échos. Le gros s’agite et vaut 2. Derrière, l’original dort et vaut toujours 1." },
  { pack: 'c', id: 'c_static', g: 'f', zone: 2, arch: 'shell', alt: true, c: '#e8d8c0', a: '#c8683a', name: 'Huître Statique', desc: 'Une variable static garde sa valeur d’un appel à l’autre, comme une perle à l’abri dans sa coquille.', mot: "Coquille fermée. Quand elle s’ouvre, compte : sept, puis huit. Elle n’oublie rien entre deux appels.", floor: true },
  { pack: 'c', id: 'c_stack', zone: 2, arch: 'squid', c: '#b86ae0', a: '#ffd040', name: 'Calmar de Pile', desc: 'Il renvoie l’adresse d’une variable locale. Dès que la fonction se termine, son encre s’évapore.', mot: "Il te tend une adresse. Regarde ses bras : ils se défont déjà. La fonction est finie, la case aussi." },
  { pack: 'c', id: 'c_serpent', zone: 2, arch: 'worm', c: '#3aa88a', a: '#f8d040', size: 48, horns: true, eyes: 'angry', name: 'Serpent de Pile', desc: 'Une récursion sans cas de base : ses anneaux s’empilent, s’empilent… jusqu’au stack overflow.', mot: "Cinq anneaux, cinq appels. `n` descend, passe zéro et continue. Rien ne l’a prévu pour s’arrêter." },
  // −300 M — Épave des Pointeurs
  { pack: 'c', id: 'c_null', zone: 3, arch: 'ghost', c: '#cfe8ff', a: '#5a7aa0', name: 'Feu Follet NULL', desc: 'Il flotte au-dessus de l’adresse 0. Le déréférencer, c’est couler à pic : Segmentation fault.', mot: "Lueur bleue au-dessus d’un trou. Lis le fond : `0x0`. Il n’y a rien dessous. On n’y descend pas.", floor: true },
  { pack: 'c', id: 'c_wild', zone: 3, arch: 'puffer', c: '#f0c84a', a: '#d84a3a', eyes: 'angry', name: 'Globe Sauvage', desc: 'Un pointeur jamais initialisé : il gonfle et pointe ses épines n’importe où en mémoire.', mot: "Écho instable. L’adresse change à chaque relevé, la flèche aussi. Personne ne lui a donné de cap au départ." },
  { pack: 'c', id: 'c_deref', zone: 3, arch: 'crab', c: '#d84a4a', a: '#ffe27a', eyes: 'angry', name: 'Crabe Déréférenceur', desc: 'Il confond p et *p : il pince l’adresse au lieu de la valeur pointée.', mot: "Il serre l’étiquette, `0x7F`. La perle est plus bas, elle vaut 42. Pour l’atteindre, il faut une étoile devant `p`.", floor: true },
  { pack: 'c', id: 'c_arith', g: 'f', zone: 3, arch: 'worm', c: '#8a9a3a', a: '#f8d040', name: 'Murène Arithmétique', desc: 'p + 1 n’avance pas d’un octet mais d’un élément entier. Elle, elle avance toujours de travers.', mot: "Regarde la règle sous elle. Quatre cases par pas : c’est la taille d’un `int`. `p + 1` saute l’élément entier.", floor: true },
  { pack: 'c', id: 'c_ghostship', zone: 3, arch: 'ghost', c: '#8ab8a0', a: '#3afff0', size: 48, crown: true, eyes: 'glow', mouth: 'fangs', name: 'Capitaine Fantôme', desc: 'Son navire a été libéré depuis longtemps… mais il pointe toujours dessus. Le roi des pointeurs pendants.', mot: "Il montre un navire du doigt. Je sonde : rien. Des pointillés, et l’étiquette `free`. Il y croit encore.", floor: true },
  // −700 M — Forêt de Varech
  { pack: 'c', id: 'c_nul', g: 'f', zone: 4, arch: 'worm', c: '#5a8a6a', a: '#ffd040', name: 'Anguille Sans-Zéro', desc: 'Une chaîne sans \'\\0\' final. printf la lit, la lit, la lit… bien au-delà du tableau.', mot: "Lis son flanc. `BONJOUR`, puis du bruit. Le mot finit, elle non. Il manque un `\\0` après le R." },
  { pack: 'c', id: 'c_strcpy', zone: 4, arch: 'fish', c: '#a8b8c8', a: '#d84a4a', mouth: 'fangs', name: 'Barracuda strcpy', desc: 'Il copie sans jamais vérifier la taille du tampon. Ses dents débordent du tableau.', mot: "Dix octets avec le zéro final, huit places. La suite déborde à droite du cadre. Il n’a pas mesuré avant de copier." },
  { pack: 'c', id: 'c_offby1', g: 'f', zone: 4, arch: 'squid', c: '#e8906a', a: '#5a3aa8', name: 'Seiche Off-by-One', desc: 'i <= N au lieu de i < N : toujours un tentacule de trop dans le tableau.', mot: "Cinq cases, de 0 à 4. Compte les tentacules : six. Le dernier est posé hors du tableau.", floor: true },
  { pack: 'c', id: 'c_literal', g: 'f', zone: 4, arch: 'jelly', c: '#c8ffb0', a: '#3aa85a', name: 'Méduse Littérale', desc: 'Elle tente de modifier une chaîne littérale. Mémoire en lecture seule : la piqûre est fatale.', mot: "Un mot sous cadenas. Elle y glisse un X, le cadenas tremble. Une chaîne littérale ne s’écrit pas." },
  { pack: 'c', id: 'c_overflow', zone: 4, arch: 'angler', c: '#2a5a8a', a: '#ff5d5d', size: 48, horns: true, name: 'Léviathan Débordement', desc: 'Le buffer overflow incarné : il écrit au-delà de son tableau et dévore la pile voisine.', mot: "Huit cases bleues devant lui. Il en remplit dix. Les deux rouges appartiennent à quelqu’un d’autre." },
  // −1 500 M — Grottes du Tas
  { pack: 'c', id: 'c_leak', g: 'f', zone: 5, arch: 'slime', c: '#7ae0a0', a: '#2f8f4a', mouth: 'open', name: 'Limace Fuyante', desc: 'Un malloc sans free. Elle laisse une traînée de mémoire perdue partout où elle rampe.', mot: "Fond collant. Un bloc de 16, un bloc de 32, laissés derrière elle. Aucun `free` en vue.", floor: true },
  { pack: 'c', id: 'c_dangle', g: 'f', zone: 5, arch: 'manta', c: '#6a7a9a', a: '#ffa53a', name: 'Raie Pendante', desc: 'Elle plane au-dessus d’une zone déjà rendue par free(). Use-after-free garanti.', mot: "Elle tient encore la laisse. Au bout, un contour vide : le bloc est rendu depuis longtemps.", floor: true },
  { pack: 'c', id: 'c_double', zone: 5, arch: 'crab', c: '#c84a8a', a: '#ffd040', horns: true, eyes: 'angry', name: 'Crabe Double-Free', desc: 'Deux pinces, deux free() sur le même pointeur. Le tas s’effondre sous ses pas.', mot: "Deux pinces, deux pancartes identiques. Le même `p`, libéré deux fois. Le fond se fissure déjà.", floor: true },
  { pack: 'c', id: 'c_realloc', zone: 5, arch: 'shell', c: '#c8b0ff', a: '#5a3aa8', name: 'Nautile Realloc', desc: 'Il change de coquille sans prévenir : après realloc, l’ancienne adresse n’est plus valable.', mot: "Nouvelle coquille, nouvelle adresse : `0xF4`. L’ancienne, en bas, n’est plus qu’un contour. Ne note que la dernière." },
  { pack: 'c', id: 'c_heap', g: 'f', zone: 5, arch: 'eye', c: '#8a5ad8', a: '#5ef0a0', size: 48, horns: true, eyes: 'angry', name: 'Gorgone du Tas', desc: 'Chacun de ses serpents est un bloc alloué jamais libéré. Son regard pétrifie la mémoire.', mot: "Une étiquette par serpent, une taille par étiquette. Tous alloués, aucun rendu. Ne fixe pas les yeux.", floor: true },
  // −3 000 M — Cité Engloutie
  { pack: 'c', id: 'c_padding', zone: 6, arch: 'golem', c: '#8aa0b8', a: '#5fd8ff', name: 'Gardien du Padding', desc: 'Il glisse des octets invisibles entre tes champs. sizeof n’est jamais ce que tu crois.', mot: "Un `char`, un `int`. Entre les deux, trois pierres creuses qui te regardent. Elles comptent dans `sizeof`.", floor: true },
  { pack: 'c', id: 'c_union', g: 'f', zone: 6, arch: 'jelly', c: '#ffa0d0', a: '#5a5ad8', eyes: 'glow', name: 'Méduse Union', desc: 'Tous ses membres partagent la même mémoire. Écris dans l’un, et l’autre change de couleur.', mot: "Même méduse, deux relevés : 65, puis `'A'`. L’octet n’a pas bougé. Seule la lecture change." },
  { pack: 'c', id: 'c_arrow', zone: 6, arch: 'fish', c: '#5ad8a0', a: '#2a5a8a', eyes: 'angry', name: 'Poisson-Flèche', desc: 'Il confond . et -> : il nage vers le pointeur au lieu de la structure.', mot: "Taillé en flèche, avec un point sur le flanc. `p` est un pointeur : le point ne suffit pas, il faut `->`." },
  { pack: 'c', id: 'c_list', zone: 6, arch: 'worm', c: '#d8b05a', a: '#8a3a3a', name: 'Serpent de Liste', desc: 'Une liste chaînée dont le dernier maillon ne pointe pas vers NULL. Il ne finit jamais.', mot: "Je suis les maillons. Un, deux… huit, et me revoilà à la tête. Le `NULL` du milieu n’est relié à rien." },
  { pack: 'c', id: 'c_titan', zone: 6, arch: 'golem', c: '#ff7a6a', a: '#f8d040', size: 56, crown: true, name: 'Titan de Corail', desc: 'Une struct colossale bourrée de padding. Il garde la porte de la cité engloutie.', mot: "Lis sa poitrine. Dix octets utiles, quatorze de trous. Range les champs, il rétrécit.", floor: true },
  // −6 000 M — Cheminées des Bits
  { pack: 'c', id: 'c_shift', g: 'f', zone: 7, arch: 'insect', c: '#ff8a6a', a: '#ffd040', name: 'Crevette Décalée', desc: 'Elle décale ses bits d’un cran : x << 1, et sa valeur double. Trop loin, et c’est l’indéfini.', mot: "Un bit par anneau. À chaque battement, tout avance d’un cran vers la tête, et la valeur double." },
  { pack: 'c', id: 'c_mask', zone: 7, arch: 'fish', c: '#3a3a4a', a: '#ff7a2a', eyes: 'glow', name: 'Poisson-Masque', desc: 'Avec & et |, il cache certains bits et en révèle d’autres. Personne n’a vu son vrai visage.', mot: "Quatre bits visibles sur huit. Attends que le masque se lève : les autres sont toujours là." },
  { pack: 'c', id: 'c_sign', zone: 7, arch: 'puffer', c: '#d8d84a', a: '#d84a3a', eyes: 'angry', name: 'Globe Signé', desc: '-1 < 1u ? Faux ! Il gonfle quand un int négatif est converti en unsigned.', mot: "Il vaut `-1`, tout petit. Converti en `unsigned`, il dépasse quatre milliards. Même poisson, mêmes bits." },
  { pack: 'c', id: 'c_hex', g: 'f', zone: 7, arch: 'squid', c: '#5a8ad8', a: '#ff8ab0', name: 'Pieuvre Hexadécimale', desc: 'Elle ne compte qu’en base 16 : pour elle, 0xFF ventouses, c’est 255.', mot: "Six côtés, base seize. Après 9, elle ne passe pas à 10 : elle dit A. Va jusqu’à F avec elle." },
  { pack: 'c', id: 'c_bitflip', g: 'f', zone: 7, arch: 'angler', c: '#ff5d2a', a: '#3afff0', size: 48, crown: true, name: 'Chimère Bit-Flip', desc: 'Elle inverse un bit au hasard dans ta mémoire. Un seul suffit à tout changer.', mot: "Trois têtes, un octet sur le ventre. Un chiffre se soulève, et une tranche du corps change de couleur. Surveille l’octet.", floor: true },
  // −11 000 M — Fosse du Noyau
  { pack: 'c', id: 'c_macro', g: 'f', zone: 8, arch: 'angler', c: '#4a3a6a', a: '#3afff0', name: 'Baudroie Macro', desc: '#define CARRE(x) x*x : son leurre brille, mais CARRE(1+2) donne 5.', mot: "Le leurre annonce `x*x`. Lis ce qu’il a dans le ventre : `1+2*1+2`. Personne n’a mis les parenthèses." },
  { pack: 'c', id: 'c_seqpt', g: 'f', zone: 8, arch: 'jelly', c: '#ff5dd8', a: '#3afff0', eyes: 'angry', mouth: 'zigzag', name: 'Méduse i++ + i++', desc: 'Elle modifie la même variable deux fois sans point de séquence. Résultat : indéfini.', mot: "Deux cloches, un seul `i`. Elles tirent en même temps. Le relevé change à chaque fois, donc je ne note rien." },
  { pack: 'c', id: 'c_fnptr', zone: 8, arch: 'squid', c: '#5ad8f0', a: '#8a3ad8', eyes: 'glow', name: 'Calmar Pointeur de Fonction', desc: 'Chacun de ses tentacules pointe vers une fonction différente. Lequel va-t-il appeler ?', mot: "Quatre bras, quatre fonctions. Suis celui qui s’allume : c’est là que `p` pointe maintenant." },
  { pack: 'c', id: 'c_volatile', zone: 8, arch: 'ghost', c: '#a0a0ff', a: '#ff5d5d', eyes: 'glow', name: 'Spectre Volatile', desc: 'L’optimiseur croit qu’il ne change jamais… il change pourtant sans prévenir.', mot: "Trois. Non, sept. Il a changé entre deux relevés. Relis à chaque fois, ne te fie pas à ta note." },
  { pack: 'c', id: 'c_noyau', zone: 8, arch: 'core', c: '#3a2a8a', a: '#3afff0', size: 56, glitch: true, name: 'Le Noyau Corrompu', desc: 'Le cœur de la fosse, infecté par le comportement indéfini. Il réécrit les lois de la mémoire à sa guise.', mot: "Moins onze mille. Fond du monde. Trois anneaux qui ne tournent plus ensemble, et `i=i++` gravé dedans. C’est de là que vient tout le reste.", floor: true },
  // ---------- cartouche Rust : la forge ----------
  { pack: 'rs', id: 'r_macro', floor: true, zone: 1, arch: 'bat', c: '#884a30', a: '#cb9c4a', name: 'Soufflet Muet', desc: 'Il appelle println sans le « ! ». Sans son point d’exclamation, ce n’est plus une macro : c’est un courant d’air.', mot: "Refusé. Écoute : il souffle, et rien. Son `!` est tombé par terre. `println!` est une **macro**, le `!` en fait partie. Ramasse-le, remets-le." },
  { pack: 'rs', id: 'r_type', floor: true, g: 'f', zone: 1, arch: 'golem', c: '#966c2a', a: '#ff7a10', name: 'Balance Faussée', desc: 'Un i32 sur un plateau, un f64 sur l’autre. Rust ne convertit jamais en silence, alors elle penche sans fin.', mot: "Refusé. Lis les plateaux : `i32` à gauche, `f64` à droite. Ça ne se pèse pas ensemble. Convertis l’un des deux avec `as`, et elle se posera." },
  { pack: 'rs', id: 'r_immut', floor: true, zone: 1, arch: 'golem', c: '#3e5a6e', a: '#cb9c4a', name: 'Cadenas Trempé', desc: 'Déclaré avec let, sans mut. Lance-lui toutes les valeurs que tu veux : elles rebondissent.', mot: "Refusé. Le `1` arrive, il rebondit, et la plaque dit toujours `x=0`. Il fallait le demander avant la trempe : `let mut x`." },
  { pack: 'rs', id: 'r_boucle', floor: true, g: 'f', zone: 1, arch: 'golem', c: '#7b7264', a: '#ffb52c', name: 'Meule Sans Fin', desc: 'Un loop dont personne ne sort. Elle use sa lame jusqu’au manche, puis elle en prend une autre.', mot: "Refusé. Elle a déjà mangé trois lames. L’étiquette `break` pend juste là, à gauche, et personne ne la tire. Une boucle, ça se quitte." },
  { pack: 'rs', id: 'r_semi', floor: true, zone: 1, arch: 'worm', c: '#a24a32', a: '#cb9c4a', name: 'Robinet Point-Virgule', desc: 'Un « ; » de trop à la dernière ligne, et la fonction ne rend plus sa valeur : elle rend ().', mot: "Refusé. Il a `42` dans le ventre et il te sert `()`. C’est le `;` au bout du bec qui ferme tout. Enlève-le de la **dernière ligne**." },
  { pack: 'rs', id: 'r_match', floor: true, g: 'f', zone: 1, arch: 'golem', c: '#3e5a6e', a: '#ffb52c', name: 'Trieuse Trouée', desc: 'Un match qui oublie un cas. Elle a deux goulottes pour trois sortes de lingots.', mot: "Refusé. Un bac pour le `1`, un bac pour le `2`. Et le `3` ? Par terre. Un `match` couvre **tous** les cas : ajoute une goulotte, ou `_`." },
  { pack: 'rs', id: 'r_enclume', floor: true, g: 'f', zone: 1, arch: 'golem', c: '#25394a', a: '#ff7a10', size: 48, crown: true, name: 'L’Enclume Immuable', desc: 'Déclarée une fois, sans mut, il y a très longtemps. On verse du métal neuf sur elle depuis : il coule, et x vaut toujours 5.', mot: "Regarde le métal couler dessus. Il n’en reste rien. `let x = 5;`, c’est gravé." },
  { pack: 'rs', id: 'r_moved', floor: true, zone: 2, arch: 'golem', c: '#3e5a6e', a: '#ffe878', name: 'Creuset Déplacé', desc: 'let b = a; et la tête a se vide dans la tête b. Il continue pourtant de répondre avec a.', mot: "Refusé. Regarde les étiquettes. `a` a tout versé dans `b`, et il n’a plus que deux croix à la place des yeux. Lis `b`. Ou demande un `.clone()` **avant** de verser." },
  { pack: 'rs', id: 'r_copie', floor: true, g: 'f', zone: 2, arch: 'golem', c: '#25394a', a: '#cb9c4a', name: 'Presse à Copies', desc: 'Elle frappe un double de tout ce qui passe. Pour un i32, c’est gratuit. Pour une String, quelqu’un paie le métal.', mot: "Refusé. Compte le tas : des `5`, encore des `5`. Et l’original est toujours sous la presse, bien chaud. Un `i32` est **`Copy`**, il se double tout seul. Une `String`, non : là, chaque copie se paie." },
  { pack: 'rs', id: 'r_rebut', floor: true, zone: 2, arch: 'golem', c: '#3e5a6e', a: '#ff7a10', name: 'Broyeur à Rebuts', desc: 'Il avale ce qui sort de sa portée. Puis il remord, au cas où. Il n’y a jamais rien la deuxième fois.', mot: "Refusé. Il a avalé `s`. Il referme les dents une deuxième fois, sur rien. `drop` **prend** la valeur : tu n’as plus rien à lui donner. Un seul `drop`, et souvent zéro." },
  { pack: 'rs', id: 'r_utf8', floor: true, g: 'f', zone: 2, arch: 'golem', c: '#3e5a6e', a: '#cb9c4a', name: 'Cisaille d’Octets', desc: 'Elle coupe les textes à l’octet près. Le é en fait deux. Elle s’en moque.', mot: "Refusé. C’était un `é`. Elle a coupé au milieu, et il reste `C3` d’un côté, `A9` de l’autre. Ni l’un ni l’autre n’est une lettre. `len()` compte les **octets**. Pour les lettres, `chars()`." },
  { pack: 'rs', id: 'r_fondeur', floor: true, zone: 2, arch: 'golem', c: '#5c2e24', a: '#ffe878', size: 48, crown: true, name: 'Le Fondeur Déplacé', desc: 'Il a donné ses bras à b, puis à c, puis ses jambes, puis son nom. Il reste un manteau pendu à un portique.', mot: "Ne cherche pas ses mains, elles ont coulé dans les moules. Lis son tablier : `let toi = moi;`. `toi` est chaud. `moi` est froid." },
  { pack: 'rs', id: 'r_alias', floor: true, zone: 3, arch: 'golem', c: '#346e5c', a: '#cb9c4a', name: "Cyclope Aliasé", desc: "Une loupe & dans une main, un marteau &mut dans l’autre. Il veut lire et modifier la même pièce, au même instant.", mot: "Refusé. Il regarde avec la loupe `&`, et il tape avec `&mut`, sur la même pièce. C’est l’un **ou** l’autre. Finis de lire, puis modifie." },
  { pack: 'rs', id: 'r_prete', floor: true, zone: 3, arch: 'golem', c: '#3e5a6e', a: '#ff7a10', name: "Lingot Prêté", desc: "On te l’a prêté, il est enchaîné au poteau. Tu peux le regarder tant que tu veux. L’emporter, non.", mot: "Refusé. Tire dessus : la chaîne `&` le retient au poteau. C’est un **prêt**, tu ne peux pas partir avec. Lis-le sur place, ou demande un `.clone()`." },
  { pack: 'rs', id: 'r_double', floor: true, g: 'f', zone: 3, arch: 'golem', c: '#a24a32', a: '#ff7a10', name: "Double Tenaille", desc: "Deux &mut sur le même v. Chacune tire de son côté, et v ne sait plus à qui obéir.", mot: "Refusé. Deux tenailles `&mut`, un seul `v`, et personne ne lâche. Un seul `&mut` **à la fois**. Laisse la première finir, puis prends la deuxième." },
  { pack: 'rs', id: 'r_tranche', floor: true, g: 'f', zone: 3, arch: 'golem', c: '#346e5c', a: '#cb9c4a', name: "Scie à Tranches", desc: "On lui demande [1..9] dans une barre de quatre cases. Elle coupe quand même. La table y passe.", mot: "Refusé. Compte les cases : quatre. Elle veut `[1..9]`, alors elle scie la table. Reste sous `len()`, ou passe par `.get(1..9)`, qui répond `None` au lieu de paniquer." },
  { pack: 'rs', id: 'r_pendante', floor: true, g: 'f', zone: 3, arch: 'golem', c: '#cb9c4a', a: '#ff7a10', name: "Grue Pendante", desc: "Elle tient &x au bout de son câble. x est parti en cendres, et le crochet tient toujours.", mot: "Refusé. Le crochet dit toujours `&x`, et dessous il n’y a que de la cendre. `x` est mort **avant** sa référence. Fais-le vivre plus longtemps, ou rends la valeur elle-même." },
  { pack: 'rs', id: 'r_checker', floor: true, zone: 3, arch: 'golem', c: '#346e5c', a: '#dc3c0c', size: 48, crown: true, name: "Le Borrow Checker", desc: "Il tient le registre des prêts. Il lit chaque ligne, puis il lève son tampon. Il n’a jamais fait d’exception, même pour lui.", mot: "Regarde le tampon. Autant de `&` que tu veux, **ou** un seul `&mut`. Il ne te déteste pas. Il lit." },
  { pack: 'rs', id: 'r_champ', floor: true, zone: 4, arch: 'golem', c: '#7b7264', a: '#ff7a10', name: "Moule Incomplet", desc: "Trois champs, x, y et z. Il en remplit deux et il attend que ça passe.", mot: "Refusé. `x` est plein, `y` est plein, et le trou de `z` est toujours noir. Un `struct` se coule en **entier**. Donne-lui `z`." },
  { pack: 'rs', id: 'r_self', floor: true, g: 'f', zone: 4, arch: 'golem', c: '#bcb2a2', a: '#ffe878', name: "Chandelle de Soi", desc: "Sa méthode prend self. Elle éclaire une fois, et il ne reste d’elle qu’un bougeoir.", mot: "Refusé. Elle a pris `self`, et elle a fondu jusqu’au bougeoir. Pour la lire sans la consommer : **`&self`**. Pour la modifier : `&mut self`." },
  { pack: 'rs', id: 'r_variant', floor: true, zone: 4, arch: 'golem', c: '#786444', a: '#cb9c4a', name: "Bandit des Variantes", desc: "Rond, Carre, Tige… son rouleau s’arrête sur un cas que personne n’a jamais écrit.", mot: "Refusé. Le rouleau est tombé sur `???`. Dans ce rayon il y a `Rond`, `Carre` et `Tige`, rien d’autre. Un `enum` ne connaît que les variantes **écrites**. Choisis-en une, ou ajoute la tienne." },
  { pack: 'rs', id: 'r_none', floor: true, g: 'f', zone: 4, arch: 'golem', c: '#a24a32', a: '#cb9c4a', name: "Boîte à Rien", desc: "Elle a l’air pleine. On l’ouvre, et c’est None qui saute au bout du ressort.", mot: "Refusé. Tu soulèves le couvercle, et `None` te saute au nez. Une `Option` peut être vide, elle le dit dans son type. Regarde avant de prendre : `if let Some(v)`, ou `match`." },
  { pack: 'rs', id: 'r_cle', floor: true, g: 'f', zone: 4, arch: 'golem', c: '#cb9c4a', a: '#ff7a10', name: "Clé Perdue", desc: "Elle essaie \"etain\" sur trois casiers : or, fer, zinc. Puis elle recommence.", mot: "Refusé. Elle cherche `\"etain\"`. Lis les casiers : `or`, `fer`, `zinc`. Avec `[ ]`, une clé absente fait paniquer. Demande avec **`.get()`**, et prévois le `None`." },
  { pack: 'rs', id: 'r_moule', floor: true, zone: 4, arch: 'golem', c: '#7b7264', a: '#ff7a10', size: 48, crown: true, name: "Le Moule Vide", desc: "Un sarcophage de coulée, ouvert. Il a la forme de quelqu’un. On cherche encore qui.", mot: "Ouvre les yeux : il n’y a personne dedans. Et c’est écrit dessus, `None`. Ce n’est pas une panne, c’est une **réponse**. Traite-la." },
  { pack: 'rs', id: 'r_err', floor: true, zone: 5, arch: 'golem', c: '#5c2e24', a: '#cb9c4a', name: "Baril Étiqueté", desc: "Il tend sa pancarte : Ok. Il espère que le vent ne va pas la retourner.", mot: "Refusé. Il te montre `Ok`, et il fuit par en bas. Attends que la pancarte tourne : `Err`. Un `Result` a **deux** faces. Lis-les toutes les deux, avec `match`." },
  { pack: 'rs', id: 'r_unwrap', floor: true, zone: 5, arch: 'golem', c: '#3e5a6e', a: '#ffe878', name: "Colis unwrap()", desc: "Personne n’a regardé ce qu’il contient. La mèche, elle, est déjà allumée.", mot: "Refusé. La mèche a brûlé, et dedans c’était `None`. `unwrap()` parie qu’il y a quelque chose. Ici, le pari saute. Prends `match`, ou `unwrap_or` avec une valeur de secours." },
  { pack: 'rs', id: 'r_question', floor: true, zone: 5, arch: 'golem', c: '#a24a32', a: '#ffb52c', name: "Périscope ?", desc: "L’erreur grimpe dans le tuyau. En haut, la fonction rend (), et elle retombe sur le quai.", mot: "Refusé. Suis la lueur dans le tuyau : elle monte, elle bute sur `()`, et `Err` tombe par terre. Avec `?`, la fonction doit rendre un `Result` ou une `Option`. Change son **type de retour**." },
  { pack: 'rs', id: 'r_debord', floor: true, g: 'f', zone: 5, arch: 'golem', c: '#a24a32', a: '#ffe878', name: "Citerne u8", desc: "253, 254, 255. Elle est pleine à ras bord. On verse encore.", mot: "Refusé. Lis le compteur : `255`, et ça continue de couler. Un `u8` s’arrête là. Prends un type plus **grand**, ou `checked_add`, qui répond `None` au lieu de déborder." },
  { pack: 'rs', id: 'r_from', floor: true, zone: 5, arch: 'golem', c: '#a24a32', a: '#cb9c4a', name: "Raccord Carré", desc: "Une erreur carrée, une sortie ronde. Il prend de l’élan, il cogne, il voit des étoiles, il reprend de l’élan.", mot: "Refusé. Il est carré, le trou est rond, et cogner plus fort n’y change rien. `?` veut bien convertir, si tu lui donnes l’adaptateur : **`impl From<io::Error> for Mon`**." },
  { pack: 'rs', id: 'r_fourneau', floor: true, zone: 5, arch: 'golem', c: '#3e5a6e', a: '#ff7a10', size: 48, crown: true, name: "Le Haut-Fourneau Panique", desc: "Il a avalé tous les unwrap() du quai. Un de ses yeux est un manomètre. L’aiguille est dans le rouge.", mot: "Lis son front : `unwrap()`. Il en a mangé des centaines, et chacun peut sauter. Regarde l’aiguille. Retire-les **un par un**." },
  { pack: 'rs', id: 'r_trait', floor: true, g: 'f', zone: 6, arch: 'golem', c: '#966c2a', a: '#cb9c4a', name: "Roue Édentée", desc: "Il lui manque trois dents, celles de Display. À chaque tour, la petite roue reste en plan.", mot: "Refusé. Regarde la petite roue : elle tourne, puis plus rien. Il manque des dents, celles de `Display`. Ton type ne **sait pas** le faire. Taille-les : `impl fmt::Display for Toi`." },
  { pack: 'rs', id: 'r_orphelin', floor: true, zone: 6, arch: 'golem', c: '#5c2e24', a: '#cb9c4a', name: "impl Orphelin", desc: "Ni le trait ni le type ne sont d’ici. On l’a laissé dans son berceau, avec une étiquette.", mot: "Refusé. Il pleure dans son berceau `impl`, et personne ne vient. Le trait est d’ailleurs, le type aussi. L’un des deux doit être **à toi**. Emballe le type dans ta propre `struct`." },
  { pack: 'rs', id: 'r_borne', floor: true, g: 'f', zone: 6, arch: 'golem', c: '#7b7264', a: '#dc3c0c', name: "Borne Manquante", desc: "Elle soupèse deux T depuis des années. Personne ne lui a dit ce qu’un T sait faire.", mot: "Refusé. `a` monte, `b` descend, et elle ne tranche jamais. Lis son ventre : `T: ?`. Dis-lui ce que `T` **sait faire** : `T: PartialOrd`, et elle pourra comparer." },
  { pack: 'rs', id: 'r_paresse', floor: true, zone: 6, arch: 'golem', c: '#5c2e24', a: '#cb9c4a', name: "Paresseux .map()", desc: "Il a tout prévu, tout enchaîné, et il s’est endormi dessus. Il attend qu’on tire.", mot: "Refusé. Écoute, il ronfle. `.map()` ne fait **rien** tout seul. La chaîne `collect` pend juste à côté de lui, et personne n’y touche. Tire dessus, ou parcours-le avec un `for`." },
  { pack: 'rs', id: 'r_iter', floor: true, g: 'f', zone: 6, arch: 'golem', c: '#966c2a', a: '#a24a32', name: "Chenille next()", desc: "Un wagon, deux wagons, trois wagons. Tu en redemandes un, et elle ouvre de grands yeux.", mot: "Refusé. `Some(1)`, `Some(2)`, `Some(3)`, et puis `None`. Elle n’a plus de wagon, et elle ne repart pas en arrière. Pour refaire un tour, redemande un **`.iter()`**." },
  { pack: 'rs', id: 'r_capture', floor: true, g: 'f', zone: 6, arch: 'golem', c: '#a24a32', a: '#cb9c4a', name: "Cage à Capture", desc: "x passait par là. La fermeture s’est refermée.", mot: "Refusé. `x` est entré tout seul, et la cage est tombée. Elle dit `move` : il est **dedans**, il n’est plus dehors. Clone-le avant. Ou retire `move`, et la cage ne fera que l’emprunter." },
  { pack: 'rs', id: 'r_automate', floor: true, zone: 6, arch: 'golem', c: '#966c2a', a: '#dc3c0c', size: 48, crown: true, name: "L’Automate aux Mille Traits", desc: "Quatre bras, quatre savoir-faire, cent roues bien huilées. Et une poignée qui pend à sa hanche depuis l’inauguration.", mot: "Quatre pinces : `sort`, `fmt`, `clone`, `cmp`. Il sait tout faire. Cherche plutôt la chaîne `next`, contre sa jambe. **Personne ne la tire.**" },
  { pack: 'rs', id: 'r_duree', floor: true, zone: 7, arch: 'golem', c: '#5c2e24', a: '#ffe878', name: "Sablier 'a", desc: "Deux durées, un seul col. Il se retourne, et il ne sait plus laquelle il suivait.", mot: "Refusé. `'a` en haut, `'b` en bas. Il se retourne, et tu ne sais plus lequel tu suis. Le compilateur non plus. Écris-le dans la **signature** : `fn f<'a>(x: &'a str) -> &'a str`." },
  { pack: 'rs', id: 'r_taille', floor: true, g: 'f', zone: 7, arch: 'golem', c: '#a24a32', a: '#cb9c4a', name: "Gigogne Infinie", desc: "Dans la poupée, une poupée. Dans la poupée, une poupée. On lui a demandé son poids, elle compte encore.", mot: "Refusé. Regarde son ventre : une poupée, dans une poupée, dans une poupée. 8 octets, 16, 32… elle n’aura jamais de taille. Range la suivante dans une **`Box`** : une adresse, et c’est tout." },
  { pack: 'rs', id: 'r_cycle', floor: true, g: 'f', zone: 7, arch: 'golem', c: '#966c2a', a: '#3e5a6e', name: "Menottes Rc", desc: "Chacune attend que l’autre lâche. Elles ont très bon caractère toutes les deux, elles peuvent attendre longtemps.", mot: "Refusé. Elles tirent, elles se calment, et les deux compteurs disent toujours `1`. Aucun n’arrivera à `0`, donc rien n’est libéré. Change un des deux liens en **`Weak`**." },
  { pack: 'rs', id: 'r_refcell', floor: true, zone: 7, arch: 'golem', c: '#7b7264', a: '#dc3c0c', name: "Coffre RefCell", desc: "Il ouvre à une main. À la deuxième, il claque la porte et il réveille tout le quartier.", mot: "Refusé. Une main `&mut` entre, il laisse faire. La deuxième arrive, il claque la porte : `panic!`. `RefCell` vérifie la règle **pendant** l’exécution. Lâche le premier `borrow_mut()` avant le deuxième." },
  { pack: 'rs', id: 'r_horloger', floor: true, zone: 7, arch: 'golem', c: '#5c2e24', a: '#cb9c4a', size: 48, crown: true, name: "L’Horloger 'static", desc: "Son balancier bat, ses aiguilles non. Autour de lui les petites montres s’arrêtent, et il en a toujours une neuve dans la main.", mot: "Ses aiguilles n’ont pas bougé. Regarde par terre : les petites montres, elles, s’éteignent. `'static`, c’est **toute** la vie du programme. Personne ne t’en demande autant." },
  { pack: 'rs', id: 'r_fil', floor: true, zone: 8, arch: 'golem', c: '#5c3054', a: '#ff7a10', name: "Fil Perdu", desc: "main a lancé un petit au bout d’un fil, puis il a regardé ailleurs.", mot: "Refusé. Le fil casse, et le petit `spawn` s’éteint en plein travail. Quand `main` finit, **tout** s’arrête avec lui. Garde la poignée, et attends-le : `join()`." },
  { pack: 'rs', id: 'r_send', floor: true, zone: 8, arch: 'golem', c: '#3e5a6e', a: '#dc3c0c', name: "Pigeon !Send", desc: "Facteur entre les fils. On lui a confié un Rc. Il a sa casquette, il a la volonté, il n’a pas décollé.", mot: "Refusé. Il bat des ailes, et le colis `Rc` n’a pas quitté le sol. Un `Rc` compte sans protection, il n’a pas le droit de changer de fil. Donne-lui un **`Arc`** : celui-là voyage." },
  { pack: 'rs', id: 'r_verrou', floor: true, zone: 8, arch: 'golem', c: '#966c2a', a: '#a24a32', name: "Verrous Mutuels", desc: "A garde la clé de B. B garde la clé de A. Chacun tend la main, très poliment.", mot: "Refusé. `A` lève la clé de `B`, `B` lève la clé de `A`, et ils attendent. Personne ne se trompe, et tout est bloqué. Prends tes verrous **toujours dans le même ordre**, partout." },
  { pack: 'rs', id: 'r_macro2', floor: true, g: 'f', zone: 8, arch: 'golem', c: '#5c3054', a: '#dc3c0c', name: "Machine à $x", desc: "Elle recopie ce qu’on lui donne, tel quel, autant de fois que c’est écrit. Elle ne lit pas ce qu’elle tape.", mot: "Refusé. Lis sa feuille : `$x*$x`. Elle a recopié ton morceau **deux fois**, alors il s’exécute deux fois. Range-le d’abord : `let v = $x;`, puis sers-toi de `v`." },
  { pack: 'rs', id: 'r_brut', floor: true, zone: 8, arch: 'golem', c: '#3e5a6e', a: '#cb9c4a', name: "Canon *mut", desc: "Un pointeur brut, un bandeau sur l’œil. Il cherche où viser, il ne trouve pas, il tire.", mot: "Refusé. Un bandeau sur l’œil, un `?` au bout du canon, et il tire. Un `*mut` ne promet **rien**, même pas qu’il y a quelque chose là-bas. Vérifie d’abord, puis écris `unsafe` autour, et dis pourquoi." },
  { pack: 'rs', id: 'r_coeur', floor: true, zone: 8, arch: 'golem', c: '#a24a32', a: '#ffe878', size: 48, crown: true, name: "Le Cœur unsafe", desc: "Il bat entre deux accolades depuis la première ligne. On l’a rapiécé, on l’a boulonné. Personne ne l’a jamais vérifié.", mot: "Il bat entre ses accolades, `{ }`. Il n’est pas méchant. Il n’est pas **vérifié**, c’est tout. À partir d’ici, le compilateur, c’est toi." },
  // ================= Cartouche JavaScript : les îles du ciel (silhouettes provisoires, dessins à faire) =================
  { pack: 'js', id: 'js_undef', zone: 1, arch: 'ghost', c: '#dce6f0', a: '#8aa0c8', eyes: 'hollow', mouth: 'o', name: 'Nuage Undefined', desc: 'Une variable déclarée sans valeur. Il flotte, vide, et répond « undefined » à tous ceux qui le lisent.', mot: 'Lis son étiquette : `let x`. Il a un nom, c’est tout. Dedans, on voit le ciel : personne n’a mis de valeur.' },
  { pack: 'js', id: 'js_concat', g: 'f', zone: 1, arch: 'bat', c: '#3a3a52', a: '#f0c040', name: 'Pie Concaténeuse', desc: 'Elle colle tout ce qu’elle trouve : "1" + 1 donne "11". Une vraie voleuse de types.', floor: true, mot: 'Tic, tac… Elle a pris `"1"` et `1`, un peu de colle, et voilà `"11"`. Un seul texte dans un `+`, et tout devient du texte.' },
  { pack: 'js', id: 'js_const', zone: 1, arch: 'golem', c: '#a8b0c0', a: '#5a8ad8', eyes: 'angry', name: 'Rouage Constant', desc: 'Impossible de le faire tourner : il est déclaré avec const. Réaffecte-le, et c’est la TypeError.', floor: true, mot: 'Vois la barre rouge : c’est `const`. On lui lance un `8`, il ne tourne pas d’un cran. Et le `8` finit en miettes : `TypeError`.' },
  { pack: 'js', id: 'js_typeof', g: 'f', zone: 1, arch: 'jelly', c: '#e86a5a', a: '#f8e080', name: 'Montgolfière Typeof', desc: 'Elle demande le type de tout ce qu’elle survole. Et pour null, elle répond « object » depuis 1995.', mot: 'Elle pêche une valeur, elle annonce son type. `42`, `"a"`, tout va bien. Puis `null`… et elle répond `"object"`. Elle a tort depuis 1995.' },
  { pack: 'js', id: 'js_log', g: 'f', zone: 1, arch: 'bat', alt: true, c: '#3a8ad8', a: '#3ad8a0', size: 48, crown: true, name: 'Baronne Console', desc: 'Elle affiche tout, partout, tout le temps. Sa roue de plumes est couverte de console.log oubliés.', floor: true, mot: 'Chaque plume est un écran, chaque écran un `console.log` oublié. Attention : elle affiche tout, mais elle ne rend rien. Rien qu’`undefined`.' },
  { pack: 'js', id: 'js_eqeq', g: 'f', zone: 2, arch: 'bat', horns: true, c: '#d8a040', a: '#d84a3a', eyes: 'angry', name: 'Girouette Égal-Égal', desc: 'Elle tourne au moindre vent : pour elle, "0" == 0 et 0 == "". Seul === l’arrête.', floor: true, mot: 'Tic, tac… Avec `==`, elle convertit avant de comparer : `"0"` et `0`, pareil ! Avec `===`, elle regarde aussi le type. Et là, `false`.' },
  { pack: 'js', id: 'js_falsy', g: 'f', zone: 2, arch: 'ghost', c: '#b8c8e0', a: '#ff8ab0', name: 'Brume Falsy', desc: '0, "", null, undefined, NaN : tout ce qui est faux se dissout dans sa brume. Mais "0", lui, est bien vrai !', mot: 'Elle avale `0`, `""`, `null`… tout ce qui compte pour faux. Mais `"0"` lui reste en travers : un texte pas vide, c’est vrai.' },
  { pack: 'js', id: 'js_nullish', zone: 2, arch: 'jelly', c: '#5ab8a0', a: '#f8f0d0', name: 'Ballon Nullish', desc: 'Il ne se dégonfle que pour null et undefined. Pour 0 et "", il tient bon : c’est ??, pas ||.', mot: 'Avec `??`, un `0` est une vraie valeur : il la garde. Seuls `null` et `undefined` lui font prendre la valeur de secours.' },
  { pack: 'js', id: 'js_loop', zone: 2, arch: 'eye', c: '#8ab8d8', a: '#e8f0ff', name: 'Tourbillon Infini', desc: 'Une boucle dont la condition ne devient jamais fausse. Il tourne, tourne, tourne… sans fin.', mot: 'Regarde `i` : il vaut toujours 0. Personne n’écrit `i++`, alors `i < 3` reste vrai… et il tourne encore.' },
  { pack: 'js', id: 'js_switch', zone: 2, arch: 'golem', alt: true, c: '#c8a878', a: '#d84a3a', size: 48, name: 'Moulin Fallthrough', desc: 'Aucun de ses case n’a de break : une condition entre, et tout le reste dégringole avec elle.', floor: true, mot: 'La bille entre au `case 1`, et dégringole dans le 2, puis dans le 3. Un `break` l’aurait arrêtée. Il est barré.' },
  { pack: 'js', id: 'js_return', zone: 3, arch: 'bat', c: '#a8a8b8', a: '#ff8a5a', eyes: 'hollow', name: 'Pigeon Sans-Retour', desc: 'Il part livrer une valeur… et ne revient jamais. Sans return, ta fonction renvoie undefined.', mot: 'Il part avec `42`, il le lâche en route. Sans `return`, la fonction rend une place vide : `undefined`.' },
  { pack: 'js', id: 'js_arrow', zone: 3, arch: 'eye', alt: true, c: '#f0d040', a: '#5a8ad8', name: 'Éclair Fléché', desc: 'Rapide, et sans this à lui : la fonction fléchée frappe en une seule expression. Gare aux accolades sans return !', mot: '`x => x * 2` rend 6. Ajoute des accolades, oublie `return`… le calcul est fait, mais personne ne le rend.' },
  { pack: 'js', id: 'js_scope', g: 'f', zone: 3, arch: 'ghost', c: '#8a8ab8', a: '#5ad8d8', eyes: 'angry', mouth: 'zigzag', name: 'Nuée Masquante', desc: 'Elle cache les variables du dehors derrière des variables du même nom. Dans son bloc, plus rien n’est pareil.', mot: 'Son `x = 2` passe devant. Le `x = 1` du dehors est toujours là, derrière : il n’a pas changé d’un poil.' },
  { pack: 'js', id: 'js_closure', zone: 3, arch: 'golem', c: '#c8984a', a: '#5ad8a0', name: 'Coucou Fermeture', desc: 'Il se souvient de tout ce qu’il a vu à sa naissance : chaque appel ressort la même variable, bien gardée.', floor: true, mot: 'Un cousin ! À chaque appel, il ressort le même `n` : 1, puis 2, puis 3. Il le garde bien au chaud, à l’intérieur.' },
  { pack: 'js', id: 'js_hoist', zone: 3, arch: 'golem', c: '#6a9a5a', a: '#d8a040', size: 52, horns: true, eyes: 'angry', mouth: 'fangs', name: 'Troll du Hoisting', desc: 'Il garde le pont et hisse tout en haut : les fonctions, les var… Ce qui est écrit en bas se retrouve en haut.', floor: true, mot: 'Sa grue hisse `var x` tout en haut. Mais `= 5` reste en bas ! Lis `x` trop tôt, et tu trouves `undefined`.' },
  { pack: 'js', id: 'js_index', g: 'f', zone: 4, arch: 'jelly', c: '#d8584a', a: '#f8d040', eyes: 'hollow', name: 'Lanterne Hors-Index', desc: 'Elle éclaire la case numéro length… qui n’existe pas. Elle n’y trouve que undefined.', mot: 'Trois cases : `[0]`, `[1]`, `[2]`. Il éclaire la `[3]`… et n’y voit rien. La dernière, c’est `length - 1`.' },
  { pack: 'js', id: 'js_map', zone: 4, arch: 'bat', c: '#e87a8a', a: '#3a3a52', name: 'Ibis Map', desc: 'Il transforme chaque élément qu’il picore et rend un tableau tout neuf. Confondre map et forEach, c’est perdre son repas.', floor: true, mot: 'Il picore 1, 2, 3 et pose 2, 4, 6 dans un tableau neuf. Celui du haut n’a pas bougé : c’est ça, `map`.' },
  { pack: 'js', id: 'js_sort', zone: 4, arch: 'golem', c: '#5a9ad8', a: '#f8a040', name: 'Automate Trieur', desc: 'Il trie tout… comme du texte : 100 avant 9. Donne-lui une fonction de comparaison !', floor: true, mot: 'Sans consigne, il compare des textes : `"100"` commence par `"1"`, donc il passe avant `"9"`. Donne-lui `(a, b) => a - b`.' },
  { pack: 'js', id: 'js_ref', zone: 4, arch: 'worm', c: '#8a5ad8', a: '#5ad8c8', name: 'Dragon Référence', desc: 'Deux noms, un seul dragon : nourris-le par l’un, l’autre grossit aussi. Pour un second dragon, copie-le avec [...t].', floor: true, mot: 'Deux laisses, `a` et `b`. Un seul dragon ! On nourrit `b`, et `a` a trois cases aussi.' },
  { pack: 'js', id: 'js_mutate', zone: 4, arch: 'jelly', alt: true, c: '#8a3ad8', a: '#f8c040', size: 52, crown: true, eyes: 'angry', mouth: 'fangs', name: 'Grand Mutateur', desc: 'Marchand du Bazar, il trie, retourne et découpe tes tableaux sur place. Et ses copies ? Toutes superficielles.', mot: 'Il trie sur place : ton tableau de départ est changé pour de bon. Et regarde le miroir : la « copie » bouge avec lui.' },
  { pack: 'js', id: 'js_prop', g: 'f', zone: 5, arch: 'bat', c: '#e8eef8', a: '#f8a040', eyes: 'angry', name: 'Mouette Propriété', desc: 'Elle plonge chercher une propriété qui n’existe pas et remonte bredouille : undefined.', mot: 'Elle plonge chercher `mer.poisson`. Il n’y a que `nom` et `port` là-dessous. Pas d’erreur : juste `undefined`.' },
  { pack: 'js', id: 'js_bracket', zone: 5, arch: 'golem', horns: true, c: '#d8b040', a: '#3a6ad8', eyes: 'cute', name: 'Crochet Mécanique', desc: 'Il attrape les propriétés entre crochets. Mais objet.cle cherche la clé « cle », pas le contenu de la variable !', floor: true, mot: '`o.cle` cherche une clé qui s’appelle « cle ». `o[cle]` ouvre la variable, y lit `"nom"`, et ramène `"Ada"`.' },
  { pack: 'js', id: 'js_json', zone: 5, arch: 'ghost', c: '#f0e8d0', a: '#5a8ad8', name: 'Nuage JSON', desc: 'Il transforme tes objets en texte, et retour. Mais undefined et les fonctions se perdent dans ses vapeurs.', mot: 'Tic, tac, ding ! Il imprime ton objet en texte. Mais la fonction et `undefined`… pfuit, envolés.' },
  { pack: 'js', id: 'js_chain', g: 'f', zone: 5, arch: 'golem', c: '#5ab8d8', a: '#f8f0a0', name: 'Chaîne Optionnelle', desc: 'Maillon après maillon, elle s’arrête sans casser au premier null : c’est ?., le chaînage optionnel.', floor: true, mot: '`a`, puis `b`… qui vaut `null`. Avec `?.`, elle s’arrête là, sans rien casser, et te rend `undefined`.' },
  { pack: 'js', id: 'js_null', zone: 5, arch: 'ghost', c: '#c8d8f0', a: '#f8d040', size: 52, horns: true, eyes: 'glow', name: 'Spectre Null', desc: 'Il hante le phare. Lis une propriété sur lui, et ta lumière s’éteint : Cannot read properties of null.', mot: 'Sous le capuchon, personne. Demande `null.nom`, et la lanterne s’éteint : `TypeError`. Vérifie avant de lire.' },
  { pack: 'js', id: 'js_method', zone: 6, arch: 'golem', c: '#b8784a', a: '#5ad8a0', eyes: 'cute', name: 'Robot Méthode', desc: 'Il range ses fonctions dans ses compartiments. Appelle-les avec un point devant, sinon il perd son this.', floor: true, mot: '`robot.dire()` : le point dit qui est `this`. Sors la fonction du tiroir, appelle `f()` toute seule… `this` a disparu.' },
  { pack: 'js', id: 'js_bind', zone: 6, arch: 'golem', horns: true, c: '#c87a3a', a: '#5a5ad8', name: 'Engrenage Bind', desc: 'Il fixe this une bonne fois pour toutes. Détachée, la méthode qu’il a liée tourne toujours rond.', floor: true, mot: 'Vois la chaîne : `bind` attache la méthode à son robot. Emmène-la où tu veux, son `this` ne change plus.' },
  { pack: 'js', id: 'js_class', g: 'f', zone: 6, arch: 'golem', alt: true, c: '#7a8a9a', a: '#f8a040', eyes: 'angry', name: 'Presse à Classes', desc: 'Elle fabrique des objets en série avec new. Oublie le new, et la presse refuse de démarrer.', floor: true, mot: 'Avec `new`, un robot tout neuf à chaque coup. Sans `new`, la vapeur sort par les oreilles : `TypeError`.' },
  { pack: 'js', id: 'js_super', zone: 6, arch: 'bat', horns: true, c: '#8a5a3a', a: '#f8d040', eyes: 'angry', name: 'Aigle Super', desc: 'Il hérite de tout son parent… à condition d’appeler super() avant de toucher à this.', floor: true, mot: 'Tant qu’il n’a pas appelé `super()`, pas de `this`. Il l’appelle, et son parent apparaît derrière lui.' },
  { pack: 'js', id: 'js_automaton', zone: 6, arch: 'golem', horns: true, c: '#c8a040', a: '#d84a3a', size: 52, crown: true, eyes: 'angry', mouth: 'zigzag', name: 'Automate Égaré', desc: 'Démonté pièce par pièce, il ne sait plus à qui appartiennent ses méthodes. this ? undefined.', floor: true, mot: 'Lis sa poitrine : `this`, puis `undefined`. On a détaché sa méthode, et elle ne sait plus à quel roi elle est.' },
  { pack: 'js', id: 'js_throw', zone: 7, arch: 'eye', c: '#f8e05a', a: '#ff5d3a', name: 'Éclair Throw', desc: 'Il frappe sans prévenir : throw ! Seul un try … catch bien placé peut le rattraper.', mot: 'Il lance une `Error`. Le filet `catch` l’attrape au vol. Sans filet, elle traverse tout ton programme.' },
  { pack: 'js', id: 'js_timeout', zone: 7, arch: 'golem', alt: true, c: '#8a6a4a', a: '#f8d080', name: 'Sablier Timeout', desc: 'Il retourne son sablier et te rappelle plus tard. Même à 0 ms, il passe après tout le reste.', floor: true, mot: 'Même avec 0 ms d’attente, ton `2` passe à la fin : il attend que tout le reste soit fini. 1, 3… et 2.' },
  { pack: 'js', id: 'js_promise', g: 'f', zone: 7, arch: 'jelly', c: '#b88ae8', a: '#f8f0ff', eyes: 'cute', mouth: 'o', name: 'Bulle Promesse', desc: 'Elle flotte, en attente : pending. Un jour tenue, un jour rompue… mais jamais tout de suite.', mot: 'Au début, elle est vide : `pending`. Plus tard, la valeur arrive. `then` attend ce moment pour toi.' },
  { pack: 'js', id: 'js_reject', zone: 7, arch: 'ghost', alt: true, c: '#5a5a7a', a: '#5ab8f8', eyes: 'angry', mouth: 'zigzag', name: 'Nuage Rejet', desc: 'Un nuage d’orage qui rompt ses promesses. Si personne ne le rattrape avec catch, Node s’effondre.', mot: 'Crac ! Promesse rompue : `rejected`. Et personne pour ramasser les morceaux… Il manque un `catch`.' },
  { pack: 'js', id: 'js_cyclone', zone: 7, arch: 'eye', c: '#6a7a9a', a: '#f8e05a', size: 52, crown: true, eyes: 'glow', name: 'Cyclone des Callbacks', desc: 'Ses vents s’enroulent en pyramide : un callback dans un callback dans un callback… Et ses promesses ? Rompues.', mot: 'Compte les anneaux : un callback dans un callback dans un callback… En bas, il ne reste que des `});`.' },
  { pack: 'js', id: 'js_await', g: 'f', zone: 8, arch: 'golem', c: '#5a6ad8', a: '#f8d040', eyes: 'hollow', name: 'Pendule Await', desc: 'Elle suspend son balancier jusqu’à ce que la promesse soit tenue. Oublie-la, et tu ne récupères qu’une promesse.', floor: true, mot: 'À `await`, son balancier s’arrête net. Le colis arrive, elle repart avec la valeur. Moi, j’ose à peine respirer.' },
  { pack: 'js', id: 'js_pending', g: 'f', zone: 8, arch: 'eye', alt: true, c: '#3a4a7a', a: '#5ad8f8', name: 'Spirale Pending', desc: 'Une promesse oubliée, jamais attendue : elle tourne en rond, éternellement « en attente ».', mot: 'On a oublié `await`. Alors dans `v`, pas de colis : juste la promesse, `<pending>`, qui tourne en rond.' },
  { pack: 'js', id: 'js_all', g: 'f', zone: 8, arch: 'worm', alt: true, c: '#3aa86a', a: '#f8d040', name: 'Hydre Promise.all', desc: 'Toutes ses têtes attendent ensemble. Qu’une seule échoue, et toute l’hydre est rompue.', floor: true, mot: 'Trois têtes, trois promesses. Deux ont réussi… une seule échoue, et `Promise.all` rejette tout le groupe.' },
  { pack: 'js', id: 'js_yield', zone: 8, arch: 'bat', c: '#c86a3a', a: '#5ad8a0', name: 'Coucou Yield', desc: 'Il sort de son horloge une valeur à la fois, puis se rendort. Et une fois épuisé, il ne ressort plus.', floor: true, mot: 'Un tour de manivelle, `next()`, une valeur. Il attend le suivant. Après la dernière, il dit `done`.' },
  { pack: 'js', id: 'js_lord', zone: 8, arch: 'golem', c: '#4a3a6a', a: '#f8d040', size: 56, crown: true, horns: true, glitch: true, eyes: 'glow', mouth: 'fangs', name: 'LE SEIGNEUR UNDEFINED', desc: 'Il s’est glissé dans les rouages de la Grande Horloge. Valeur jamais rendue, promesse jamais attendue : il est tout ce qu’on oublie.', floor: true, mot: 'Il efface les valeurs et ne laisse que les noms. Le contour, c’est le nom ; la couleur, c’est la valeur. Rends-la-lui !' },
  // ================= Cartouche Python : la jungle (silhouettes provisoires, dessins à faire) =================
  { pack: 'py', id: 'py_indent', g: 'f', zone: 1, arch: 'insect', c: '#8a6a4a', a: '#ff8a3a', name: 'Mygale Indentation', desc: 'Elle tisse sa toile avec des espaces… et des tabulations. Un cran de trop, et c’est l’IndentationError.', floor: true, mot: 'Compte les crans sur son dos. La troisième ligne en a un de trop : rien ne la suit, et tout le corps se décale.' },
  { pack: 'py', id: 'py_quote', g: 'f', zone: 1, arch: 'slime', c: '#5ad85a', a: '#ffd040', name: 'Grenouille Guillemet', desc: 'Elle ouvre ses chaînes avec un guillemet… et oublie de les refermer. SyntaxError garantie.', floor: true, mot: 'Regarde sa langue. Elle ouvre avec `"`, elle écrit `coa`… et la place du dernier `"` reste vide.' },
  { pack: 'py', id: 'py_type', zone: 1, arch: 'worm', c: '#3ab8a0', a: '#ff5d8a', name: 'Caméléon de Type', desc: 'Il change de type comme de couleur : un coup str, un coup int. Et « "3" + 4 » lui donne une TypeError.', floor: true, mot: 'Il est vert, c’est `"3"`, un texte. Il est rose, c’est `3`, un nombre. Même forme, pas le même type.' },
  { pack: 'py', id: 'py_div', zone: 1, arch: 'insect', c: '#4a6ad8', a: '#f8d040', name: 'Scarabée Double-Slash', desc: 'Pour lui, 7 / 2 vaut 3.5 et 7 // 2 vaut 3. Et -7 // 2 ? −4 ! Il adore te faire douter.', floor: true, mot: 'Une corne, `/` : la bille reste `3.5`. Deux cornes, `//` : il tranche, il garde `3`, et le reste tombe.' },
  { pack: 'py', id: 'py_print', zone: 1, arch: 'golem', c: '#c8783a', a: '#ff8a8a', size: 48, crown: true, eyes: 'angry', mouth: 'open', name: 'Roi Ouistiti Print', desc: 'Il répète tout ce que tu affiches… avec un sep de travers et un end oublié. Le roi de la sortie standard.', floor: true, mot: 'Regarde entre ses fruits : le `sep` change à chaque cri. Et le bout de sa liane pend, personne n’a écrit le `end`.' },
  { pack: 'py', id: 'py_equal', g: 'f', zone: 2, arch: 'slime', c: '#c8e84a', a: '#5a5ad8', name: 'Rainette Égal-Égal', desc: 'Elle confond = et == : au lieu de comparer, elle affecte. Python lui répond SyntaxError.', floor: true, mot: 'Regarde son ventre. Avec `==`, elle compare `x` et `3`. Avec un seul `=`, elle écrase : `x` valait `5`, il vaut `3`.' },
  { pack: 'py', id: 'py_truthy', g: 'f', zone: 2, arch: 'bat', c: '#6a4a8a', a: '#ffd040', name: 'Chauve-Souris Booléenne', desc: 'Pour elle, 0, "" et [] sont faux… mais "0" est vrai. Elle voit la vérité là où on ne l’attend pas.', floor: true, mot: 'Ses yeux s’éteignent sur `0`, `""` et `[]`. Mais `"0"` les allume : c’est un texte, et il n’est pas vide.' },
  { pack: 'py', id: 'py_range', g: 'f', zone: 2, arch: 'worm', c: '#9ad83a', a: '#ff8a3a', name: 'Chenille Range', desc: 'range(1, 10) s’arrête à 9 : il manque toujours un anneau au bout de la chenille.', floor: true, mot: 'Compte ses anneaux : `range(0, 5)` va de `0` à `4`. Ça fait bien cinq tours, mais le `5` n’arrive jamais.' },
  { pack: 'py', id: 'py_break', zone: 2, arch: 'insect', c: '#a8b0c0', a: '#ff5d5d', eyes: 'angry', name: 'Moustique Break', desc: 'Il sort de la boucle au mauvais moment… ou n’en sort jamais. Bzzz… while True… bzzz…', floor: true, mot: 'Il suit sa boucle, tour après tour. Au `break`, elle casse net, et il s’en va sans finir le tour.' },
  { pack: 'py', id: 'py_while', zone: 2, arch: 'worm', c: '#4a7a3a', a: '#f8d040', size: 48, horns: true, eyes: 'angry', mouth: 'fangs', name: 'Caïman While-True', desc: 'Il tourne dans le fleuve depuis des siècles : sa condition ne devient jamais fausse. Seul un break l’arrête.', floor: true, mot: 'Il se mord la queue. Les lueurs de son dos font le tour, encore et encore : sa condition est toujours `True`.' },
  { pack: 'py', id: 'py_index', zone: 3, arch: 'golem', c: '#8a5a3a', a: '#ffb070', name: 'Singe Hors-Index', desc: 'Il saute vers la branche n° 3 d’une liane qui n’en a que trois : IndexError, et c’est la chute !', floor: true, mot: 'La liane a trois places : `0`, `1` et `2`. Il tend la main vers la `3` : elle n’existe pas, et il tombe.' },
  { pack: 'py', id: 'py_alias', zone: 3, arch: 'worm', c: '#8ad85a', a: '#5a3aa8', name: 'Gecko Alias', desc: 'Deux noms, une seule liste. Il colle à toutes les étiquettes : modifie l’une, l’autre change aussi.', floor: true, mot: 'Deux étiquettes, `a` et `b`, mais une seule liste. Il ajoute `9` par `a`, et `b` le voit aussi.' },
  { pack: 'py', id: 'py_tuple', zone: 3, arch: 'insect', c: '#d84a3a', a: '#ffd040', name: 'Coléoptère Tuple', desc: 'Sa carapace est immuable : impossible d’en changer un seul élément. TypeError pour qui essaie.', floor: true, mot: 'Les trois valeurs sont gravées dans sa carapace. Le `9` veut prendre une place : il rebondit.' },
  { pack: 'py', id: 'py_sort', zone: 3, arch: 'slime', c: '#b8983a', a: '#5a8a3a', eyes: 'angry', name: 'Crapaud Sort', desc: 'Il trie ta liste sur place… et te rend None. Il fallait demander sorted() !', floor: true, mot: 'Regarde son dos : il range les pierres sur place. Et ce qu’il te rend, c’est `None`.' },
  { pack: 'py', id: 'py_slice', g: 'f', zone: 3, arch: 'worm', c: '#4aa84a', a: '#ff5d5d', size: 48, horns: true, eyes: 'angry', name: 'Dionée Tranchante', desc: 'Elle croque les listes en tranches [a:b:c]. Et la dernière bouchée n’est jamais incluse.', floor: true, mot: 'Regarde ses mâchoires : `[1:4]` prend `1`, `2` et `3`. Le `4` reste dehors, comme le `0`.' },
  { pack: 'py', id: 'py_key', zone: 4, arch: 'skull', c: '#c88a4a', a: '#3ab8a0', name: 'Masque Sans-Clé', desc: 'Il garde une hutte dont personne n’a la clé. Demande-lui une clé absente : KeyError !', floor: true, mot: 'Tends-lui la clé `"bob"` : il ne la connaît pas. Il la recrache, `KeyError`.' },
  { pack: 'py', id: 'py_immut', g: 'f', zone: 4, arch: 'golem', c: '#b8b0a0', a: '#5a8ad8', name: 'Statue Immuable', desc: 'Une chaîne taillée dans la pierre : impossible d’en changer une lettre. Il faut sculpter une nouvelle statue.', floor: true, mot: 'Le ciseau veut graver un `C` à la place du `c`. Il casse, et le mot ne bouge pas.' },
  { pack: 'py', id: 'py_set', zone: 4, arch: 'eye', c: '#8a3ad8', a: '#5ad8a0', name: 'Œil Sans-Doublon', desc: 'Il ne voit chaque chose qu’une seule fois, et dans aucun ordre précis. Un vrai set.', floor: true, mot: 'Compte ce qu’il voit : `1`, `2`, `2`. Le deuxième `2` s’efface, il n’en garde qu’un.' },
  { pack: 'py', id: 'py_compr', g: 'f', zone: 4, arch: 'worm', c: '#3a8a4a', a: '#f8d040', name: 'Liane Compréhension', desc: 'Elle enroule une boucle, un filtre et une liste en une seule ligne. Élégante… tant qu’elle reste lisible.', floor: true, mot: 'Suis les fruits le long de la liane. L’anneau `if` laisse passer les pairs, les impairs tombent.' },
  { pack: 'py', id: 'py_dict', zone: 4, arch: 'skull', c: '#a8683a', a: '#ff5d2a', size: 48, crown: true, name: 'Grand Totem des Clés', desc: 'Chacun de ses visages garde une valeur. Prononce la bonne clé… sinon, KeyError !', floor: true, mot: 'Trois visages, trois clés. On demande `"zoo"` : aucun ne répond, et tous deviennent rouges.' },
  { pack: 'py', id: 'py_none', zone: 5, arch: 'ghost', c: '#d8d8e8', a: '#8a8aa8', name: 'Fantôme None', desc: 'Une fonction sans return. Il flotte, invisible, et renvoie None à tous ceux qui l’appellent.', floor: true, mot: 'Il a tout calculé, puis il ouvre les mains : `None`. Il a oublié le `return`.' },
  { pack: 'py', id: 'py_scope', g: 'f', zone: 5, arch: 'bat', c: '#4a4a6a', a: '#ff8a3a', name: 'Chauve-Souris Locale', desc: 'Elle affecte une variable dans une fonction… qui devient locale partout. UnboundLocalError en plein vol !', floor: true, mot: 'Dehors, `x` vaut `5`. Sous ses ailes, dans la fonction, `x` n’a pas encore de valeur.' },
  { pack: 'py', id: 'py_args', zone: 5, arch: 'insect', c: '#c8a05a', a: '#d84a3a', name: 'Scorpion *args', desc: 'Sa queue ramasse tous les arguments en trop dans un tuple. Ses pinces, elles, saisissent les **kwargs.', floor: true, mot: 'Sa queue ramasse `1`, puis `2`, puis `3`, et les range tous dans un seul tuple.' },
  { pack: 'py', id: 'py_lambda', g: 'f', zone: 5, arch: 'insect', c: '#7ad84a', a: '#d8f0a0', name: 'Mante Lambda', desc: 'Petite, anonyme et rapide : une seule expression, et elle frappe. On la croise surtout dans les sorted(key=…).', floor: true, mot: 'Elle ne frappe qu’une fois : `n` entre, `n*2` sort. Une seule expression, et c’est fini.' },
  { pack: 'py', id: 'py_recur', g: 'f', zone: 5, arch: 'insect', c: '#5a3a7a', a: '#5ef0a0', size: 48, horns: true, eyes: 'glow', name: 'Mygale Récursive', desc: 'Chaque patte appelle une autre patte… Sans cas de base, sa toile déborde : RecursionError.', floor: true, mot: 'Regarde dans son ventre : une mygale, et dans cette mygale, une autre. Les appels descendent, aucun ne remonte.' },
  { pack: 'py', id: 'py_zero', g: 'f', zone: 6, arch: 'slime', c: '#5ad8f0', a: '#ff5d5d', name: 'Grenouille Zéro-Division', desc: 'Elle plonge dans toutes les divisions par zéro. Plouf : ZeroDivisionError.', floor: true, mot: 'Elle saute de `6 / 0` droit dans le zéro. Il n’y a pas de fond : `ZeroDivisionError`.' },
  { pack: 'py', id: 'py_value', zone: 6, arch: 'worm', c: '#8ab83a', a: '#ff8a3a', horns: true, name: 'Iguane ValueError', desc: 'int("douze") ? Ses épines se hérissent : c’est bien une chaîne, mais pas un nombre.', floor: true, mot: 'Il goûte `"douze"`. C’est bien un texte, mais `int()` n’y trouve aucun chiffre : ses épines se dressent.' },
  { pack: 'py', id: 'py_finally', g: 'f', zone: 6, arch: 'slime', c: '#a8e0d8', a: '#3a8a8a', name: 'Limace Finally', desc: 'Quoi qu’il arrive, elle passe toujours en dernier. Même après un return.', floor: true, mot: 'Suis les trois mots : `try`, puis `return`… et `finally` s’allume quand même, en dernier.' },
  { pack: 'py', id: 'py_import', zone: 6, arch: 'skull', c: '#e8e0c8', a: '#3aa86a', name: 'Crâne Import', desc: 'Il cherche un module qui n’existe pas. ModuleNotFoundError, et ses orbites restent vides.', floor: true, mot: 'Il fouille son étagère : `math`, `json`… et une place vide. `numpi` est mal écrit, personne ne le trouve.' },
  { pack: 'py', id: 'py_except', zone: 6, arch: 'insect', c: '#3a3a4e', a: '#ff3a3a', size: 48, crown: true, eyes: 'glow', name: 'Scorpion Except', desc: 'Son dard attrape tout, même les fautes de frappe : le except tout nu incarné.', floor: true, mot: 'Son `except:` est tout nu. Son dard attrape `ValueError`, `KeyError`… et même `Ctrl+C`.' },
  { pack: 'py', id: 'py_self', zone: 7, arch: 'golem', c: '#a8a8b8', a: '#ff8ab0', name: 'Macaque Sans-Self', desc: 'Il oublie toujours self dans ses méthodes. TypeError : « takes 0 positional arguments but 1 was given ».', floor: true, mot: 'Regarde son socle : `def cri():`, rien entre les parenthèses. Python lui envoie `self` quand même, sur la tête.' },
  { pack: 'py', id: 'py_attr', zone: 7, arch: 'ghost', c: '#a8f0e0', a: '#3a5a8a', eyes: 'glow', name: 'Spectre d’Attribut', desc: 'Il cherche un attribut qui n’existe pas : AttributeError. Il hante les fautes de frappe.', floor: true, mot: 'L’objet a un `nom` et un `age`. Le spectre montre `nmo` : cette case n’existe pas.' },
  { pack: 'py', id: 'py_classvar', zone: 7, arch: 'skull', c: '#d8b05a', a: '#8a3a3a', name: 'Masque Partagé', desc: 'Un attribut de classe partagé par toutes les instances : mets un objet dans un sac, il apparaît dans tous les sacs !', floor: true, mot: 'La noix tombe dans le sac de gauche… et elle est aussi dans celui de droite. C’est le même sac, celui de la classe.' },
  { pack: 'py', id: 'py_super', zone: 7, arch: 'golem', c: '#c8a878', a: '#5ad8d8', name: 'Golem Super', desc: 'Il oublie d’appeler super().__init__() : la moitié de ses attributs n’existe pas.', floor: true, mot: '`super().__init__()` est rayé. La moitié de son corps n’a jamais été construite.' },
  { pack: 'py', id: 'py_mro', zone: 7, arch: 'golem', c: '#e8c84a', a: '#3a6ad8', size: 56, crown: true, name: 'Gardien MRO', desc: 'Il hérite de trois ancêtres à la fois. Sais-tu dans quel ordre Python les consulte ?', floor: true, mot: 'Regarde quels yeux s’allument : `B`, puis `C`, puis `A`. C’est l’ordre où Python cherche.' },
  { pack: 'py', id: 'py_default', g: 'f', zone: 8, arch: 'worm', c: '#e868b8', a: '#5ab85a', name: 'Orchidée Mutable', desc: 'Sa liste par défaut est créée une seule fois. Chaque appel y ajoute une fleur… pour toujours.', floor: true, mot: 'Le pot `l=[]` n’est fabriqué qu’une fois. Une fleur de plus à chaque appel, et les anciennes sont toujours là.' },
  { pack: 'py', id: 'py_yield', g: 'f', zone: 8, arch: 'insect', c: '#3a3a4a', a: '#fff27a', eyes: 'glow', name: 'Luciole Yield', desc: 'Elle ne brille qu’une fois par appel à next(). Et quand elle s’éteint : StopIteration.', floor: true, mot: 'Un `next(it)`, une lueur, une valeur, puis elle attend. Après `3`, elle reste éteinte : `StopIteration`.' },
  { pack: 'py', id: 'py_deco', g: 'f', zone: 8, arch: 'insect', c: '#d8d0e8', a: '#8a5ad8', name: 'Tisseuse Décoratrice', desc: 'Elle enveloppe chaque fonction dans sa toile. Sans @wraps, sa proie perd jusqu’à son nom.', floor: true, mot: 'Elle emballe la fonction `salut` dans sa soie. Regarde l’étiquette à la fin : `wrapper`.' },
  { pack: 'py', id: 'py_late', zone: 8, arch: 'ghost', c: '#8a6ad8', a: '#3afff0', eyes: 'glow', name: 'Feu Follet Tardif', desc: 'Ses lambdas lisent la variable trop tard : toutes voient la dernière valeur de la boucle.', floor: true, mot: 'Il allume trois flammes pendant que `i` avance. Mais elles lisent `i` à la fin : `2`, `2`, `2`.' },
  { pack: 'py', id: 'py_gil', zone: 8, arch: 'golem', c: '#8a8aa8', a: '#f8d040', size: 56, glitch: true, name: 'LE VERROU GLOBAL', desc: 'Le GIL incarné : un seul fil à la fois. Il garde la tablette du Zen au sommet du temple.', floor: true, mot: 'Quatre bras, quatre fils. Regarde la serrure : un seul fil est allumé à la fois.' },
];

export const MONSTER_BY_ID: Record<string, MonsterDef> = Object.fromEntries(MONSTERS.map((m) => [m.id, m]));

/** Bestiaire d'une cartouche (pour le Bugdex). */
export function monstersOf(pack: string): MonsterDef[] {
  return MONSTERS.filter((m) => (m.pack ?? 'cpp') === pack);
}
