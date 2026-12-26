"""Jungle du Python, zones 3 à 8 : ce que les décors, les bugs et la carte ont en commun."""
from sprites_py import *
from sprites_py2 import _anneau as anneau, palmier
# ------------------------------------------------------------------ pièces des bugs
def plaque(s, x, y, t, k=1, fond='#ffe9b8', col='#1c3c5c', bord='#5c3834', m=4, w=None):
    w = w or (len(t)*7*k-k)/2+m; h = 5*k+m; s.rect(x-w-2, y-h-2, x+w+2, y+h+2, bord); s.rect(x-w, y-h, x+w, y+h, fond); s.lettre(x, y+k*.5, t, col, k)
def vide(s, x0, y0, x1, y1, c, e=2, p=4):
    """Cadre en tirets : la place de ce qui manque."""
    for i in range(int(x0), int(x1), p*2): s.rect(i, y0, min(i+p, x1), y0+e, c); s.rect(i, y1-e, min(i+p, x1), y1, c)
    for i in range(int(y0), int(y1), p*2): s.rect(x0, i, x0+e, min(i+p, y1), c); s.rect(x1-e, i, x1, min(i+p, y1), c)
def poser(s, g, dx=0, dy=0, trame=0):
    """Pose un autre dessin, décalé ; `trame` 1 à 3 : de plus en plus effacé."""
    a = np.roll(np.roll(g.a, int(dy), 0), int(dx), 1); im = np.roll(np.roll(g.im, int(dy), 0), int(dx), 1); m = a > 0
    if trame: m &= [None, (X+Y*2) % 4 != 0, (X+Y) % 2 == 0, (X % 2 == 0) & (Y % 2 == 0)][trame]
    s.im[m] = im[m]; s.a[m] = np.maximum(s.a[m], a[m])
def eclat(s, x, y, r, c='#ffffff', c2='#ffdc5c'):
    for i in range(8): a = i*math.pi/4; L = r if i % 2 == 0 else r*.6; s.plat(tb([(x+math.cos(a)*r*.3, y+math.sin(a)*r*.3), (x+math.cos(a)*L, y+math.sin(a)*L)], 3, 1), c if i % 2 else c2)
def oeilj(s, x, y, r=7, fente=True, c='#ffe23c', noir='#120c20', ry=None): s.plat(rond(x, y, r+1.8, (ry or r)+1.8), noir); s.plat(rond(x, y, r, ry or r), c); s.plat(rond(x, y, r*.25 if fente else r*.4, (ry or r)*.8 if fente else r*.4), noir)
def mini(fn, h, n=4):
    """Le boss vu de loin, pour la carte : réduit, puis ramené à ses propres couleurs."""
    def g():
        F_ = fn(); o = []; ys, xs = np.nonzero(np.any([a == 1 for _, a in F_], 0)); y0, y1, x0, x1 = ys.min(), ys.max()+1, xs.min(), xs.max()+1; k = h/(y1-y0); w = int((x1-x0)*k)
        for i in range(n):
            im, a = F_[i*len(F_)//n]; a = (a == 1).astype(float); q = lambda m: np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((w, h), Image.BOX)).astype(float)/255
            A = q(a[y0:y1, x0:x1]); C = np.dstack([q(im[y0:y1, x0:x1, c]*a[y0:y1, x0:x1]) for c in range(3)])/np.maximum(A, .01)[..., None]
            u, nb = np.unique((im[a > 0]*255).astype(int), axis=0, return_counts=True); P = u[np.argsort(-nb)[:26]]/255; C = P[np.argmin(((C[:, :, None]-P)**2).sum(-1), -1)]
            s = Dessin(); s.ombre(320, w*.45, 5, c='#5c4478', k=.5); m = A > .45; s.im[SOL-h:SOL, 320-w//2:320-w//2+w][m] = C[m]; s.a[SOL-h:SOL, 320-w//2:320-w//2+w][m] = 1; o.append(s.image())
        return o
    return g
def deco(*fs): return {i: (lambda f: lambda: [(lambda s: (f(s, 320, SOL-6), s.image())[1])(Dessin())])(f) for i, f in enumerate(fs)}
def corni(roc, herbe):
    def g(): s = Dessin(); s.vol(rect(191, 184, 449, 192), roc, 5, 3, .5, mat=2); s.vol(rect(191, 180, 449, 185), herbe, 4, 4, .4); r = rd(3); c = '#%02x%02x%02x' % tuple((herbe[0]*255).astype(int)); [s.rect(x, 184, x+3, 184+r.randint(1, 4), c) for x in range(192, 446, 5)]; return [s.image()]
    return g
def zone(n, bugs, nom, decor, boss, decos, roc, herbe, h=68):
    G = {k: (f, i, 0) for k, (f, i) in bugs.items()}; G.update({f'm-boss{n}': (mini(boss, h), 5, 0), f'm-cor{n}': (corni(roc, herbe), 1, 0), f'd-{nom}': (decor, 7, 0)}); G.update({f'm{n}-deco{i}': (g, 1, 0) for i, g in deco(*decos).items()}); return G, {f'd-{nom}': (0, W, 0, H)}
# ------------------------------------------------------------------ pièces des décors
def ciel(cols, haut, seed, nuages=(), nc=('#fffaf0', '#e8f0e0')):
    im = np.zeros((H, W, 3)); c = pal(cols); b = (bruit(W, H, (150, 5), seed, 2)-.5)*14; im[:] = c[np.clip((Y+b)/haut*len(c), 0, len(c)-.01).astype(int)]
    for i, (x, y, w) in enumerate(nuages): nuage(im, x, y, w, nc, i+1)
    return im
def sol(im, bo, tons, lis=None, seed=21, fort=5.6, t1=None, t2=None):
    """Sol en touches horizontales, sous la ligne `bo` (nombre ou tableau)."""
    bo = np.broadcast_to(np.asarray(bo, float), (W,)); m = Y > bo[None]; T = pal(tons); n = bruit(W, H, (54, 5), seed, 3)+(Y-300)*-.0016; im[m] = T[np.clip((n*fort-.9).astype(int), 0, len(T)-1)][m]
    if lis: im[m & (Y < bo[None]+2)] = hx(lis)
    if t1: touches(im, m, t1, 150, seed+1, (3, 11))
    if t2: touches(im, m, t2, 110, seed+2, (3, 10))
    return m
def onde(y, amp=8, pas=70, seed=3): return y+bruit(W, 1, (pas, 1), seed)[0]*amp
def piste(im, m, cx, l, tons, seed=7, t1=None, t2=None, y0=266, ev=1.05):
    ch = m & (np.abs(X-cx-(bruit(W, H, (30, 6), seed)-.5)*70) < l+(Y-y0)*ev); T = pal(tons); n = bruit(W, H, (54, 5), 21, 3)+(Y-300)*-.0016; im[ch] = T[np.clip((n*5.6-.9).astype(int), 0, 3)][ch]
    if t1: touches(im, ch, t1, 60, seed, (3, 10))
    if t2: touches(im, ch, t2, 55, seed+1, (3, 9))
    return ch
def avant(im, v, c1, c2, cote=(1, -1)):
    """Grandes feuilles sombres dans les coins."""
    for sg in cote:
        x, y = (-4, 362) if sg > 0 else (644, 362)
        for i in range(5): a = math.radians(18+i*17); L = 54-i*3; ex, ey = x+sg*math.cos(a)*L+v*.8, y-math.sin(a)*L; mx, my = x+sg*math.cos(a+.25)*L*.6, y-math.sin(a+.25)*L*.6; F(im, tube(courbe((x, y), (mx, my), (ex, ey)), [6, 10, 1]), (c1, c2)[i % 2])
def anime(F0, g, n=6):
    o = []
    for f in range(n): im = F0.copy(); g(im, f, math.sin(T2*f/n)*2.2); o.append(im)
    return o
def ecriteau(im, x, y, t, col='#5c3834', h=22, fond='#ffe9b8'):
    w = 6+len(t)*4; F(im, tube([(x, y), (x, y-h)], 3), '#84543c'); R(im, x-w-1, y-h-10, x+w+1, y-h+6, '#5c3834'); R(im, x-w, y-h-9, x+w, y-h+5, fond); texte(im, x+.5, y-h-10, t, col, ancre='m')
def tuile(im, x, y, t, col='#5c3834', fond='#ffe9b8', bord='#5c3834'): w = 5+len(t)*4; R(im, x-w-1, y-9, x+w+1, y+9, bord); R(im, x-w, y-8, x+w, y+8, fond); texte(im, x+.5, y-8, t, col, ancre='m')
