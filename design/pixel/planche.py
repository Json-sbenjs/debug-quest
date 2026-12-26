"""Planches animées : chaque dessin est une liste d'images (toiles 640 x 360, NaN = transparent) recadrées ensemble."""
from ecrans2 import *
import json
N = 8
T2 = 2*math.pi
def toile(): return np.full((H, W, 3), np.nan)
def mouv(m, dx, dy): return np.roll(m, (int(dy), int(dx)), (0, 1))
def pave(img, p, cols, d=(-.6, -.8), s=(.36, .66)):
    """Pièce à facettes : deux coupes franches perpendiculaires à la lumière, du clair au sombre."""
    m = mk(p)
    if not m.any(): return m
    v = X*d[0]+Y*d[1]; a, b = v[m].min(), v[m].max(); k = (v-a)/max(1e-6, b-a)
    img[m] = hx(cols[-1]); 
    for i, t in enumerate(s[:len(cols)-1]): img[m & (k > t)] = hx(cols[-2-i])
    return m
def oct_(x, y, r, ry=None): return [(x+r*math.cos(T2*(i+.5)/8), y+(ry or r)*math.sin(T2*(i+.5)/8)) for i in range(8)]
def oeil(img, x, y, r, dx=0, dy=0, clos=False, fond=None, iris='#1a1036', colere=0):
    if clos: R(img, x-r, y-1, x+r+1, y+2, iris); return
    F(img, oct_(x, y, r+2), P['nuit']); F(img, oct_(x, y, r), fond or P['creme']); F(img, oct_(x+dx, y+dy, r*.55), iris); R(img, x+dx-r*.4, y+dy-r*.5, x+dx-r*.4+2, y+dy-r*.5+2, '#ffffff')
    if colere: F(img, [(x-r-3, y-r-3 if colere > 0 else y-2), (x+r+3, y-2 if colere > 0 else y-r-3), (x+r+3, y-r-5), (x-r-3, y-r-5)], P['nuit'])
def ligne(img, p, w, c): return F(img, tube(p, w), c)
def lettre(img, x, y, c, col, k=1, ombre=None):
    """Caractère de la police agrandi k fois, centré sur (x, y)."""
    f = police('mono', 11); im = Image.new('1', (12*len(c), 18)); d = ImageDraw.Draw(im); d.fontmode = '1'; d.text((1, 0), c, fill=1, font=f); a = np.asarray(im); ys, xs = np.nonzero(a); a = a[ys.min():ys.max()+1, xs.min():xs.max()+1]; a = np.kron(a, np.ones((k, k), bool))
    y0, x0 = int(round(y-a.shape[0]/2)), int(round(x-a.shape[1]/2)); z = np.zeros((H, W), bool)
    h, w = a.shape; ya, xa = max(0, y0), max(0, x0); z[ya:y0+h, xa:x0+w] = a[ya-y0:ya-y0+max(0, min(h-(ya-y0), H-ya)), xa-x0:xa-x0+max(0, min(w-(xa-x0), W-xa))]
    if ombre: img[np.roll(z, (k, k), (0, 1))] = hx(ombre)
    img[z] = hx(col); return z

class Lueur:
    """Créature qui éclaire : on dépose des intensités, la rampe et la trame font les couleurs."""
    def __init__(s): s.v = np.zeros((H, W)); s.m = np.zeros((H, W), bool); s.op = np.zeros((H, W)); s.sur = toile()
    def pose(s, m, x, op=None, max_=True):
        m = mk(m); s.m |= m; xx = x[m] if isinstance(x, np.ndarray) else x; s.v[m] = np.maximum(s.v[m], xx) if max_ else xx
        if op is not None: s.op[m] = np.maximum(s.op[m], op)
        return m
    def corps(s, p, base=.2, bord_=.95, prof=5, k=.4, plus=0, op=None):
        m = mk(p); d = nd.distance_transform_edt(m); s.pose(m, base+k*np.exp(-d/prof)+plus, op, max_=False); s.pose(bord(m), bord_); return m
    def image(s, ramp, trame=.7, opac=1.6):
        im = tons(s.v, ramp, trame); al = np.where(s.m, np.clip(np.maximum(.35+s.v*opac, s.op), 0, 1), 0); q = ~np.isnan(s.sur[..., 0]); im[q] = s.sur[q]; al[q] = 1
        return im, np.round(al*5)/5
def feuille(sortie, cle, imgs, fps=8, bas=0, cadre=None, marge=0):
    """Recadre toutes les images sur la même boîte et les range côte à côte. bas : vide conservé sous les pieds."""
    L = [(i if isinstance(i, tuple) else (np.nan_to_num(i), (~np.isnan(i[..., 0])).astype(float))) for i in imgs]
    u = np.any([a > 0 for _, a in L], axis=0); ys, xs = np.nonzero(u); x0, x1, y0, y1 = cadre or (xs.min()-marge, xs.max()+1+marge, ys.min()-marge, ys.max()+1+marge)
    out = np.zeros((y1-y0+bas, (x1-x0)*len(L), 4))
    for i, (c, a) in enumerate(L): out[:y1-y0, i*(x1-x0):(i+1)*(x1-x0), :3] = c[y0:y1, x0:x1]; out[:y1-y0, i*(x1-x0):(i+1)*(x1-x0), 3] = a[y0:y1, x0:x1]
    out[out[..., 3] == 0] = 0; im = Image.fromarray((np.clip(out, 0, 1)*255+.5).astype('uint8'))
    if len(im.getcolors(1 << 24)) <= 256: im = im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    p = f'{sortie}/{cle}.png'; os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, optimize=True)
    return cle, dict(n=len(L), fps=fps)
