// Outils de pixel art : une grille d'indices de palette + primitives de dessin.
// Tous les sprites du jeu sont dessinés par du code (aucune image externe).

export class Grid {
  d: Uint8Array;
  constructor(public w: number, public h: number) {
    this.d = new Uint8Array(w * h);
  }

  get(x: number, y: number): number {
    x = Math.floor(x);
    y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return 0;
    return this.d[y * this.w + x];
  }

  set(x: number, y: number, c: number): void {
    x = Math.floor(x);
    y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.d[y * this.w + x] = c;
  }

  rect(x: number, y: number, w: number, h: number, c: number): this {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
    return this;
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, c: number): this {
    for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) {
      for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
        const dx = (x + 0.5 - cx) / rx;
        const dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.set(x, y, c);
      }
    }
    return this;
  }

  circle(cx: number, cy: number, r: number, c: number): this {
    return this.ellipse(cx, cy, r, r, c);
  }

  /** Remplit un polygone (test du centre de chaque pixel). */
  poly(pts: [number, number][], c: number): this {
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
      for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        let inside = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const [xi, yi] = pts[i];
          const [xj, yj] = pts[j];
          if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
        }
        if (inside) this.set(x, y, c);
      }
    }
    return this;
  }

  line(x0: number, y0: number, x1: number, y1: number, c: number): this {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      this.set(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
    return this;
  }

  ring(cx: number, cy: number, r: number, c: number): this {
    for (let a = 0; a < 64; a++) {
      const t = (a / 64) * Math.PI * 2;
      this.set(cx + Math.cos(t) * r, cy + Math.sin(t) * r, c);
    }
    return this;
  }

  /** Copie la moitié gauche sur la droite (sprites symétriques). */
  mirrorX(): this {
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < Math.floor(this.w / 2); x++) this.set(this.w - 1 - x, y, this.get(x, y));
    }
    return this;
  }

  replace(a: number, b: number): this {
    for (let i = 0; i < this.d.length; i++) if (this.d[i] === a) this.d[i] = b;
    return this;
  }

  /** Contour extérieur : chaque pixel vide qui touche un pixel plein devient `c`. */
  outline(c: number, diagonal = false): this {
    const out = this.d.slice();
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (this.get(x, y) !== 0) continue;
        let n = this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1);
        if (!n && diagonal) n = this.get(x - 1, y - 1) || this.get(x + 1, y - 1) || this.get(x - 1, y + 1) || this.get(x + 1, y + 1);
        if (n && n !== c) out[y * this.w + x] = c;
      }
    }
    this.d = out;
    return this;
  }

  /**
   * Ombrage simple : les pixels `base` au bord bas/droit deviennent `dark`,
   * ceux au bord haut/gauche deviennent `light`.
   */
  shade(base: number, dark: number, light: number, depth = 2): this {
    const out = this.d.slice();
    const solid = (x: number, y: number) => {
      const v = this.get(x, y);
      return v !== 0 && v !== 1;
    };
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (this.get(x, y) !== base) continue;
        let edgeDark = false;
        for (let k = 1; k <= depth; k++) if (!solid(x + k, y + k) || !solid(x, y + k)) edgeDark = true;
        const edgeLight = light && (!solid(x - 1, y - 1) || !solid(x, y - 1)) && solid(x + 1, y + 1);
        if (edgeDark) out[y * this.w + x] = dark;
        else if (edgeLight) out[y * this.w + x] = light;
      }
    }
    this.d = out;
    return this;
  }

  /** Copie une autre grille par-dessus (pixels non nuls). */
  stamp(g: Grid, ox: number, oy: number): this {
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      const v = g.get(x, y);
      if (v) this.set(ox + x, oy + y, v);
    }
    return this;
  }

  toCanvas(pal: readonly string[], scale = 1, flip = false): HTMLCanvasElement {
    const cv = document.createElement('canvas');
    cv.width = this.w * scale;
    cv.height = this.h * scale;
    cv.className = 'px';
    const ctx = cv.getContext('2d')!;
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const v = this.get(flip ? this.w - 1 - x : x, y);
        if (!v || !pal[v]) continue;
        ctx.fillStyle = pal[v];
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return cv;
  }
}

/** Sprite dessiné à la main : lignes de caractères + table caractère -> index. */
export function fromRows(rows: string[], keys: string): Grid {
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const g = new Grid(w, h);
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const i = keys.indexOf(row[x]);
      if (i > 0) g.set(x, y, i);
    }
  });
  return g;
}

// ---------- Couleurs ----------
function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`;
}
/** Assombrit (k < 0) ou éclaircit (k > 0) une couleur en gardant une teinte vivante. */
export function tint(hex: string, k: number): string {
  const [r, g, b] = hexToRgb(hex);
  if (k >= 0) return rgbToHex(r + (255 - r) * k, g + (255 - g) * k, b + (255 - b) * k);
  const f = 1 + k;
  // Les ombres glissent légèrement vers le violet, comme dans les jeux 16-bit.
  return rgbToHex(r * f * 0.95, g * f * 0.9, b * f + 18 * -k);
}

const urlCache = new Map<string, string>();
export function gridURL(key: string, make: () => HTMLCanvasElement): string {
  let u = urlCache.get(key);
  if (!u) {
    u = make().toDataURL();
    urlCache.set(key, u);
  }
  return u;
}
