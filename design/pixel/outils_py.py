"""Jungle du Python : de quoi dessiner en aplats, sans contour noir (Arco), image par image, sur fond transparent.
Chaque pièce est recadrée : une image se calcule vite. La matière suit la pièce quand elle bouge."""
from soleil import *
from planche import N, T2, toile
SOL = 300
NO = [bruit(W, H, p, 40+i, 2)-.5 for i, p in enumerate(((7, 2), (4, 3), (12, 4)))]
VERT = pal('1c4a3c 2c6c3c 4c9040 84b848 c4e068'); BOIS = pal('3c2430 5c3834 84543c b07c4c d8ac6c'); OS = pal('a87c6c d4ac88 f0d4a8 fff0cc'); OR_ = pal('8a4420 c8782c f0ac38 ffdc6c fff4b8')
def pic(t, a, l): return max(0., 1-abs(t-a)/l)
def doux(t): t = min(1, max(0, t)); return t*t*(3-2*t)
def tf(ox, oy, a=0, k=1., mir=1):
    c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); return lambda *p: [(ox+(x*mir*c-y*d)*k, oy+(x*mir*d+y*c)*k) for x, y in p]
def poly(p):
    xs, ys = zip(*p); x0, x1, y0, y1 = max(0, int(min(xs))-3), min(W, int(max(xs))+4), max(0, int(min(ys))-3), min(H, int(max(ys))+4)
    if x1 <= x0 or y1 <= y0: return np.zeros((1, 1), bool), 0, 0
    im = Image.new('L', ((x1-x0)*4, (y1-y0)*4)); ImageDraw.Draw(im).polygon([((x-x0)*4, (y-y0)*4) for x, y in p], fill=255); return np.asarray(im.resize((x1-x0, y1-y0), Image.BOX)) > 118, y0, x0
def tb(pts, *ws):
    """Tube : une ou plusieurs largeurs, réparties le long du trait."""
    ws = list(ws)*2 if len(ws) == 1 else list(ws); g = max(ws); xs, ys = zip(*pts); x0, x1, y0, y1 = max(0, int(min(xs)-g)), min(W, int(max(xs)+g)+1), max(0, int(min(ys)-g)), min(H, int(max(ys)+g)+1)
    if x1 <= x0 or y1 <= y0: return np.zeros((1, 1), bool), 0, 0
    im = Image.new('L', ((x1-x0)*4, (y1-y0)*4)); d = ImageDraw.Draw(im); n = len(pts)
    for i in range(n-1):
        (a, b), (c, e) = pts[i], pts[i+1]; m = max(1, int(math.hypot(c-a, e-b)*2))
        for j in range(m+1): t = (i+j/m)/(n-1)*(len(ws)-1); u = min(int(t), len(ws)-2); r = (ws[u]+(ws[u+1]-ws[u])*(t-u))/2; x, y = a+(c-a)*j/m-x0, b+(e-b)*j/m-y0; d.ellipse([(x-r)*4, (y-r)*4, (x+r)*4, (y+r)*4], fill=255)
    return np.asarray(im.resize((x1-x0, y1-y0), Image.BOX)) > 112, y0, x0
class Dessin:
    def __init__(s): s.im = np.zeros((H, W, 3)); s.a = np.zeros((H, W))
    def _g(s, p): m, y0, x0 = p if isinstance(p, tuple) else poly(p); h, w = m.shape; return m, np.s_[y0:y0+h, x0:x0+w], h, w
    def vol(s, p, tons, r=12, seed=1, g=.26, biais=0., lum=(-.5, -.75, .45), mat=0):
        """Volume en aplats, frontières en petites dents."""
        m, S, h, w = s._g(p)
        if not m.any(): return S, m
        d = nd.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]; t = np.clip(d/r, 0, 1); z = nd.gaussian_filter(np.sqrt(1-(1-t)**2)*r, 1.1); gy, gx = np.gradient(z) if min(h, w) > 1 else (z*0, z*0)
        n = np.dstack([-gx, -gy, np.full((h, w), .7)]); n /= np.linalg.norm(n, axis=2, keepdims=True); l = np.array(lum)/np.linalg.norm(lum); q = NO[mat][seed*7 % 90:, seed*13 % 200:][:h, :w]
        v = np.clip((n@l)*.72+.2+biais+q*g*2, 0, .999); s.im[S][m] = tons[(v*len(tons)).astype(int)][m]; s.a[S][m] = 1; return S, m
    def plat(s, p, c): m, S, _, _ = s._g(p); s.im[S][m] = hx(c); s.a[S][m] = 1; return S, m
    def rect(s, x0, y0, x1, y1, c): S = np.s_[max(0, int(y0)):max(0, int(y1)), max(0, int(x0)):max(0, int(x1))]; s.im[S] = hx(c); s.a[S] = 1
    def ombre(s, x, w, h=5, y=SOL, c='#1c3028', k=.4):
        m, S, _, _ = s._g(rond(x, y, w, h)); m = m & (s.a[S] == 0); s.im[S][m] = hx(c); s.a[S][m] = k
    def lettre(s, x, y, t, c, k=2, coupe=None):
        f = police('mono', 11); g = Image.new('1', (9*len(t)+4, 20)); d = ImageDraw.Draw(g); d.fontmode = '1'; d.text((1, 0), t, fill=1, font=f); a = np.asarray(g); xs = np.nonzero(a.any(0))[0]; a = np.kron(a[2:15, xs.min():xs.max()+1], np.ones((k, k))) > 0
        h, w = a.shape; y0, x0 = int(round(y-h/2)), int(round(x-w/2)); 
        if coupe is not None: a = a & (np.arange(w)[None]+x0 < coupe)
        s.im[y0:y0+h, x0:x0+w][a] = hx(c); s.a[y0:y0+h, x0:x0+w][a] = 1
    def sprite(s, x, y, rows, pal_):
        for j, l in enumerate(rows):
            for i, c in enumerate(l):
                if c in pal_: s.im[y+j, x+i] = hx(pal_[c]); s.a[y+j, x+i] = 1
    def oeil(s, x, y, r, dx=0, dy=0, clos=False, blanc='#fff4d8', noir='#20141c', paup=None):
        if clos: s.plat(rond(x, y, r), paup or '#5c3834'); s.rect(x-r+1, y, x+r-1, y+1, noir); return
        s.plat(rond(x, y, r), blanc); s.plat(rond(x+dx, y+dy, r*.52), noir); s.rect(x+dx-r*.3, y+dy-r*.4, x+dx-r*.3+max(1, r//5), y+dy-r*.4+max(1, r//5), '#ffffff')
    def tranche(s, y0, y1, dec):
        """L'erreur d'indentation : une tranche du corps glisse ; deux traits cyan, et le fantôme de la place perdue."""
        if not dec: return
        y0, y1 = int(y0), int(y1); vieux = s.a[y0:y1] == 1; s.im[y0:y1] = np.roll(s.im[y0:y1], dec, 1); s.a[y0:y1] = np.roll(s.a[y0:y1], dec, 1)
        for y in (y0, y1-1): r = (s.a[y] == 1); s.im[y, r] = hx('#3ce0e4')
        g = vieux & (s.a[y0:y1] == 0) & ((X[y0:y1]+Y[y0:y1]) % 3 == 0); s.im[y0:y1][g] = hx('#3ce0e4'); s.a[y0:y1][g] = 1
    def image(s): return s.im, s.a
