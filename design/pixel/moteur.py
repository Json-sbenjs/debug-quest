"""Moteur de rendu pixel art éclairé : chaque pièce écrit relief + rampe de couleurs dans un G-buffer,
la lumière choisit ensuite le ton. Tout est calculé à la résolution finale : 1 pixel dessiné = 1 pixel."""
import math, os, random, io, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
W, H = 640, 360

def hx(c): return np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], float)/255
def rampe(*c, n=7):
    c = [hx(x) for x in c]; o = []
    for i in range(n):
        k = i/(n-1)*(len(c)-1); j = min(int(k), len(c)-2); o.append(c[j]+(c[j+1]-c[j])*(k-j))
    return np.array(o)
def bruit(w, h, pas, seed=0, oct=3):
    r = np.random.default_rng(seed); o = np.zeros((h, w)); a = 1; s = 0; px, py = pas if isinstance(pas, tuple) else (pas, pas)
    for _ in range(oct):
        g = r.random((int(h/py)+4, int(w/px)+4)); y, x = np.mgrid[0:h, 0:w]
        o += a*nd.map_coordinates(g, [y/py+1, x/px+1], order=3, mode='nearest'); s += a; a *= .5; px = max(1, px/2); py = max(1, py/2)
    return o/s
def courbe(*p, n=10):
    """Catmull-Rom ouverte."""
    p = [np.array(q, float) for q in p]; p = [2*p[0]-p[1], *p, 2*p[-1]-p[-2]]; o = []
    for i in range(1, len(p)-2):
        a, b, c, d = p[i-1:i+3]
        for k in range(n):
            t = k/n; o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[tuple(p[-2])]
def forme(*p, n=10):
    p = [np.array(q, float) for q in p]; m = len(p); o = []
    for i in range(m):
        a, b, c, d = p[i-1], p[i], p[(i+1) % m], p[(i+2) % m]
        for k in range(n):
            t = k/n; o.append(tuple(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o
def rond(x, y, r, ry=None, n=40): return [(x+r*math.cos(i*2*math.pi/n), y+(ry or r)*math.sin(i*2*math.pi/n)) for i in range(n)]
def masque(*polys):
    k = 4; im = Image.new('L', (W*k, H*k)); d = ImageDraw.Draw(im)
    for p in polys: d.polygon([(x*k, y*k) for x, y in p], fill=255)
    return np.asarray(im.resize((W, H), Image.BOX)) > 127
def tube(pts, w0, w1=None):
    """Masque d'un trait à largeur variable (liste de largeurs ou deux bornes)."""
    ws = w0 if isinstance(w0, (list, tuple)) else [w0, w1 if w1 is not None else w0]
    k = 4; im = Image.new('L', (W*k, H*k)); d = ImageDraw.Draw(im); n = len(pts)
    for i in range(n-1):
        (x0, y0), (x1, y1) = pts[i], pts[i+1]; m = max(1, int(math.hypot(x1-x0, y1-y0)*2))
        for j in range(m+1):
            t = (i+j/m)/(n-1)*(len(ws)-1); a = min(int(t), len(ws)-2); r = (ws[a]+(ws[a+1]-ws[a])*(t-a))/2
            x, y = x0+(x1-x0)*j/m, y0+(y1-y0)*j/m; d.ellipse([(x-r)*k, (y-r)*k, (x+r)*k, (y+r)*k], fill=255)
    return np.asarray(im.resize((W, H), Image.BOX)) > 110

class Sprite:
    def __init__(s, n=7):
        s.n = n; s.m = np.zeros((H, W), bool); s.nor = np.zeros((H, W, 3)); s.nor[..., 2] = 1
        s.r = np.zeros((H, W, n, 3)); s.ao = np.ones((H, W)); s.emi = np.zeros((H, W, 3)); s.bord = np.zeros((H, W), bool); s.a = np.ones((H, W)); s.spec = np.zeros((H, W))
    def piece(s, m, r, rayon=12, relief=None, force=1., plat=False, trait=True, ao=.62, spec=0, alpha=1., incl=(0, 0)):
        if not isinstance(m, np.ndarray): m = masque(m)
        if not m.any(): return m
        # ombre portée sur ce qui est dessous
        if ao < 1 and s.m.any():
            om = nd.binary_dilation(np.roll(m, (2, 1), (0, 1)), iterations=2) & s.m & ~m; s.ao[om] *= ao
        d = nd.distance_transform_edt(m); t = np.clip(d/rayon, 0, 1); z = np.sqrt(np.clip(1-(1-t)**2, 0, 1))*rayon
        if plat: z = np.minimum(d, 2.)
        if relief is not None: z = z+relief*m
        z = nd.gaussian_filter(z, .8); gy, gx = np.gradient(z); gx = -gx*force+incl[0]; gy = -gy*force+incl[1]
        n = np.dstack([gx, gy, np.ones_like(gx)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
        s.nor[m] = n[m]; s.r[m] = r; s.ao[m] = 1; s.m |= m; s.emi[m] = 0; s.a[m] = alpha; s.spec[m] = spec
        e = m & ~nd.binary_erosion(m); s.bord[m] = False
        if trait: s.bord |= e
        return m
    def lueur(s, m, c, k=1.):
        if not isinstance(m, np.ndarray): m = masque(m)
        s.emi[m] = hx(c)*k; s.m |= m; s.bord[m] = False; s.a[m] = 1; return m
    def rendu(s, cle=(-.5, -.7, .55), amb=.34, force=.8, contre=None, points=()):
        """cle : direction de la lumière. contre : (direction, couleur, force). points : (x, y, z, rayon, couleur, force)."""
        c = np.array(cle)/np.linalg.norm(cle); L = (amb+force*np.clip(s.nor@c, 0, 1))*s.ao
        q = nd.median_filter(np.clip(L*s.n, 0, s.n-1).astype(int), 3)
        q = np.where(s.m, q, 0); yy, xx = np.mgrid[0:H, 0:W]; o = s.r[yy, xx, q].copy(); mid = s.r[:, :, s.n//2+1]
        h = np.clip(s.nor@((c+np.array([0, 0, 1]))/np.linalg.norm(c+np.array([0, 0, 1]))), 0, 1)**28*s.spec; o += (h > .35)[..., None]*.35
        for x, y, z, R, col, k in points:
            v = np.dstack([x-xx, y-yy, np.full((H, W), z, float)]); d = np.linalg.norm(v, axis=2); v /= d[..., None]
            f = np.clip(1-d/R, 0, 1)**1.5*np.clip((v*s.nor).sum(2)*1.1, 0, 1)*k; f = np.round(nd.median_filter(f, 3)*6)/6
            o += f[..., None]*hx(col)*(.25+mid)
        o[s.bord] = o[s.bord]*.18+s.r[s.bord][:, 0]*.62
        if contre:
            u, col, k = contre; u = np.array(u)/np.linalg.norm(u); b = nd.distance_transform_edt(nd.binary_dilation(s.m) & s.m) <= 2.3
            g = b & ((s.nor[..., :2]@u[:2]) > .28); dehors = np.roll(s.m, (-int(np.sign(u[1]))*3, -int(np.sign(u[0]))*3), (0, 1)); g &= ~dehors
            o[g] = o[g]*(1-k)+hx(col)*k
        e = s.emi.sum(2) > 0; o[e] = s.emi[e]
        return np.clip(o, 0, 1.3), s.m, s.a, s.emi

def poser(img, spr, **k):
    o, m, a, e = spr.rendu(**k); al = (m*a)[..., None]; img[:] = img*(1-al)+o*al; return e
def halo(img, emi, r=(3, 9, 22), k=(.2, .17, .16)):
    for a, b in zip(r, k): img += nd.gaussian_filter(emi, (a, a, 0))*b*(1+a*.12)
def degrade(cols, y0=0, y1=H, seed=1, vague=5):
    """Ciel en bandes nettes, légèrement ondulées ; pas de dégradé continu."""
    n = 18; r = rampe(*cols, n=n); y, x = np.mgrid[0:H, 0:W]; b = (bruit(W, H, (120, 18), seed)-.5)*vague*6
    k = np.clip((y+b-y0)/(y1-y0)*n, 0, n-1); j = k.astype(int); f = k-j
    # une seule rangée de points entre deux bandes
    j = np.clip(j+((f > .8) & ((x+y) % 2 == 0)), 0, n-1); return r[j]
def grille(img, n=48): return np.round(np.clip(img, 0, 1)*n)/n

_F = {}
def police(nom, t):
    if (nom, t) not in _F:
        from fontTools.ttLib import TTFont
        p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'polices/departure-mono-latin-400-normal.woff2'); b = io.BytesIO(); g = TTFont(p); g.flavor = None; g.save(b); b.seek(0); _F[nom, t] = ImageFont.truetype(b, t)
    return _F[nom, t]
def texte(img, x, y, t, col, nom='mono', c=11, ombre=None, ancre='l'):
    gras = nom != 'mono'; nom, c = 'mono', 11  # une seule police, titres en double frappe
    f = police(nom, c); im = Image.new('1', (W, H)); d = ImageDraw.Draw(im); d.fontmode = '1'; w = d.textlength(t, font=f); x = round(x-(w/2 if ancre == 'm' else w if ancre == 'r' else 0))
    d.text((x, round(y)), t, fill=1, font=f); m = np.asarray(im)
    if gras:  # double frappe, sauf là où elle boucherait un jour d'un pixel (m, w)
        g = np.roll(m, 1, 1); m = m | (g & ~np.roll(m, -1, 1))
    if ombre: img[np.roll(m, (1, 1), (0, 1))] = hx(ombre); img[np.roll(m, 1, 0)] = hx(ombre)
    img[m] = hx(col); return w
def sauver(img, p):
    Image.fromarray((np.clip(img, 0, 1)*255).astype('uint8')).resize((W*2, H*2), Image.NEAREST).save(p)
