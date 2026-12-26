// Dessins en pixel art (src/art/px, produits par design/pixel/exporter.py) :
// planches animées, insérées dans la page ou tracées sur le canevas de fond.
// Un pixel de dessin vaut toujours 2 pixels de l'écran 1280 × 720, soit une demi-unité du fond.
import index from './px/index.json';

const ANIM = index as Record<string, { n: number; fps: number }>;
const URLS: Record<string, string> = {};
for (const [path, url] of Object.entries(import.meta.glob('./px/**/*.png', { eager: true, query: '?url', import: 'default' }))) {
  URLS[path.replace(/^\.\/px\//, '').replace(/\.png$/, '')] = url as string;
}
const IMGS = new Map<string, HTMLImageElement>();

/** Charge tous les dessins avant le premier écran. */
export async function loadArt(): Promise<void> {
  await Promise.all(Object.entries(URLS).map(async ([k, url]) => {
    const im = new Image();
    im.src = url;
    try {
      await im.decode();
      IMGS.set(k, im);
    } catch (e) {
      console.error(`[dessin] ${k}`, e);
    }
  }));
}

export const hasArt = (k: string): boolean => k in URLS;
export const artURL = (k: string): string => URLS[k] ?? '';

function frameAt(k: string, t: number): number {
  const a = ANIM[k];
  return a && a.n > 1 ? Math.floor(t * a.fps) % a.n : 0;
}

interface Live { cv: HTMLCanvasElement; k: string; f: number; seen: boolean }
let live: Live[] = [];

function paint(l: Live, f: number): void {
  const im = IMGS.get(l.k);
  if (!im) return;
  const c = l.cv.getContext('2d')!;
  c.clearRect(0, 0, l.cv.width, l.cv.height);
  c.drawImage(im, -f * l.cv.width, 0);
  l.f = f;
}

/** Fait avancer les planches présentes dans la page (appelé à chaque image par le chef d'orchestre). */
export function tickArt(t: number): void {
  live = live.filter((l) => {
    if (!l.cv.isConnected) return !l.seen;
    l.seen = true;
    const f = frameAt(l.k, t);
    if (f !== l.f) paint(l, f);
    return true;
  });
}

/** Dessin animé à insérer dans la page : agrandi d'un facteur entier (`max` au plus), ou réduit pour tenir dans la boîte w × h. */
export function artImg(k: string, w: number, h: number, max = Infinity): HTMLCanvasElement {
  const cv = document.createElement('canvas');
  const im = IMGS.get(k);
  if (!im) return cv;
  cv.width = im.naturalWidth / (ANIM[k]?.n ?? 1);
  cv.height = im.naturalHeight;
  const fit = Math.min(w / cv.width, h / cv.height);
  const s = fit >= 1 ? Math.min(max, Math.floor(fit)) : fit;
  cv.className = s < 1 ? '' : 'px';
  cv.style.width = `${Math.round(cv.width * s)}px`;
  cv.style.height = `${Math.round(cv.height * s)}px`;
  const l: Live = { cv, k, f: 0, seen: false };
  paint(l, 0);
  if ((ANIM[k]?.n ?? 1) > 1) {
    live.push(l);
    if (live.length > 200) live = live.filter((q) => q.cv.isConnected);
  }
  return cv;
}

export interface DrawOpts {
  /** Point d'ancrage : pieds au centre (défaut) ou coin haut gauche. */
  anchor?: 'feet' | 'corner';
  flip?: boolean;
  alpha?: number;
  /** Horloge de l'animation, en secondes. */
  t?: number;
  /** Image imposée (sinon, celle de l'horloge). */
  frame?: number;
}

/** Trace un dessin à sa taille naturelle, calé sur la grille de pixels. Coordonnées en unités du fond (320 × 180). */
export function drawArt(ctx: CanvasRenderingContext2D, k: string, x: number, y: number, o: DrawOpts = {}): void {
  const im = IMGS.get(k);
  if (!im) return;
  const n = ANIM[k]?.n ?? 1;
  const w = im.naturalWidth / n;
  const h = im.naturalHeight;
  const f = (o.frame ?? frameAt(k, o.t ?? 0)) % n;
  const snap = (v: number): number => Math.round(v * 2) / 2;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
  const corner = o.anchor === 'corner';
  ctx.translate(snap(corner ? x : x - w / 4), snap(corner ? y : y - h / 2));
  if (o.flip) {
    ctx.translate(w / 2, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(im, f * w, 0, w, h, 0, 0, w / 2, h / 2);
  ctx.restore();
}
