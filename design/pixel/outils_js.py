"""Outils communs aux zones 2 à 8 du JavaScript."""
from sprites_js import *
from iles_boss import M, ACIER, OR, ROUGE, VERT_, BLEU, roue
COUL = dict(t=('#f0c848', '#c88c20', NOIR), n=('#7cd0c8', '#3c9490', NOIR), u=('#d8ccd8', '#988ca0', NOIR), e=('#e04c60', '#a83048', '#fff4dc'), v=('#8cc860', '#508c3c', NOIR), c=('#f0e4c8', '#c0ac88', NOIR), b=('#8cb4f0', '#4c70b4', NOIR))
GRAIN = np.random.default_rng(3).random((H, W))
def tuile(s, x, y, t, g='n', k=2, w=None):
    """Une valeur : texte jaune, nombre turquoise, vide mauve, erreur rose, vrai vert, nom crème."""
    f, o, c = COUL[g]; w = w or len(t)*7*k/2+4; h = 5.5*k+2; s.r(int(x-w), int(y-h), int(x+w), int(y+h), f, 2 if k > 1 else 1); s.rect(int(x-w), int(y+h-(3 if k > 1 else 2)), int(x+w), int(y+h), o); s.lettre(x, y-1, t, c, k)
def trou(s, x, y, w, h, c='#f0e4c8'):
    """La place d'une valeur qui n'existe pas."""
    z = np.zeros((H, W), bool); z[max(0, int(y-h)):int(y+h)+1, max(0, int(x-w)):int(x+w)+1] = 1; s.im[z] = hx('#3c3450'); s.a[z] = np.maximum(s.a[z], .72)
    for q, cc in ((1, NOIR), (0, c)): vide(s, int(x-w)+q, int(y-h)+q, int(x+w)+q, int(y+h)+q, cc, 2, 5)
def fond_dans(s, o, q=1.):
    """Pose la couche o sur s ; q < 1 : elle se dissout."""
    m = (o.a > 0) & (GRAIN < q); s.im[m] = o.im[m]; s.a[m] = o.a[m]
def bras(s, pts, w, c, h=None): s.l(pts, w, c, 2); h and s.l([(x-w*.2, y-w*.2) for x, y in pts], w*.3, h)
def yeux(s, x, y, e, r, dx=0, dy=0, clos=False, blanc='#fff4d8', fache=0):
    for g in (-1, 1):
        s.oeil(x+g*e, y, r, dx, dy, clos, noir=NOIR, blanc=blanc)
        if fache: s.plat([(x+g*(e-r-2), y-r*.35+fache), (x+g*(e+r+2), y-r-2), (x+g*(e+r+2), y-r-6), (x+g*(e-r-2), y-r*.35-4+fache)], NOIR)
def bouche(s, x, y, w, h=0, tr=3):
    if h: s.p(rond(x, y, w, h), '#5c2030', None, None, 1, 1); s.plat(rond(x, y+h*.45, w*.55, h*.4), '#e04c60')
    else: s.l(courbe((x-w, y-2), (x, y+3), (x+w, y-2)), tr, NOIR)
# ------------------------------------------------------------------ décors
def ciel(cols, seed=3, bas=250, amp=16): im = np.zeros((H, W, 3)); c = pal(cols); im[:] = c[np.clip((Y+(bruit(W, H, (200, 6), seed, 2)-.5)*amp)/bas*len(c), 0, len(c)-.01).astype(int)]; return im
def terrain(s, so, terre, croute, lis, seed=4, bord=600, joint='#5c3c40', tache=None, brique='#905c50'):
    """Sol vu de profil : une croûte de dalles, la terre dessous, le bord cassé à droite."""
    br = bord+(bruit(1, H, (1, 12), 5, 2)[:, 0]-.5)*30-np.maximum(0, np.arange(H)-so)*.9; m = (Y > so) & (X < br[:, None]); s.im[m] = hx(terre); s.a[m] = 1
    if tache: g = m & (bruit(W, H, (40, 16), 7+seed, 2) > .6) & (Y > so+14); s.im[g] = hx(tache)
    r = rd(seed); x = 0
    while x < bord: w = min(r.randint(14, 38), int(bord)-x); s.rect(x, so, x+w, so+12, r.choice(croute)); s.rect(x, so, x+w, so+2, lis); s.plat(tb([(x+4, so), (x, so+13)], 1.2), joint); x += w
    s.rect(0, so+12, bord, so+14, NOIR)
    for x, y, w in ((70,17,22),(94,18,14),(250,17,18),(420,17,24),(446,18,12)): s.r(x, so+y, x+w, so+y+7, brique)
def touffes(s, so, c, xs, haut=8, seed=5):
    for i, (a, b) in enumerate(xs): herbe(s, a, b, so, seed+i, c, haut)
def salle(tons, fen, vue, metal=('#3c4678', '#262a50', '#28407c', '#4470b8', '#1c2a58'), sol=('#5c4048', '#6c4844', '#54404c'), solh='#a87458', d=22, nuages=('#dcf0dc', '#a8dcd4', '#84c8cc'), croix=True, seed=2):
    """Salle de boss : murs de plaques, une ouverture `fen` (distance signée, négative dedans) sur le ciel `vue`."""
    so = 318+d; im = np.zeros((H, W, 3)); im[:] = hx(tons[0]); r = rd(seed)
    for y in range(0, so, 40):
        for x in range(-20+(y//40 % 2)*36, W, 72): R(im, x, y, x+71, y+39, r.choice(tons[1:4])); R(im, x, y, x+71, y+1, tons[4]); R(im, x+3, y+4, x+5, y+6, tons[5]); R(im, x+66, y+4, x+68, y+6, tons[5])
    v = fen < 0; fo = ciel(vue, seed+4, 330, 22); [cumulus(fo, x, y+d, w, h, sd+seed, nuages) for x, y, w, h, sd in ((60, 250, 130, 70, 3), (280, 230, 120, 90, 7))]; im[v] = fo[v]; s = M()
    for a, b, c in ((0, 14, NB), (0, 12, metal[0]), (0, 9, metal[1]), (0, 3, NB)): z = (fen >= a) & (fen < b); s.im[z] = hx(c); s.a[z] = 1
    if croix: g = v & ((np.abs(X-168) < 2) | (np.abs(Y-178-d) < 2)); s.im[g] = hx(metal[1]); s.a[g] = 1
    for x in (352, 626):
        s.r(x, 0, x+16, so, metal[2], 2, NB); s.rect(x, 0, x+3, so, metal[3]); s.rect(x+13, 0, x+16, so, metal[4])
        for y in range(4, so, 26): s.l([(x+3, y), (x+13, y+22)], 2, metal[4]); s.l([(x+13, y), (x+3, y+22)], 2, metal[3])
    s.rect(0, so-2, W, H, NB)
    for x in range(-10, W, 46): s.rect(x, so, x+45, so+18, r.choice(sol)); s.rect(x, so, x+45, so+2, solh); s.rect(x+2, so+6, x+4, so+8, solh); s.rect(x+41, so+6, x+43, so+8, solh)
    return im, s
def rond_(cx, cy, r): return np.hypot(X-cx, Y-cy)-r
def rect_(x0, y0, x1, y1): return np.maximum(np.maximum(x0-X, X-x1), np.maximum(y0-Y, Y-y1))
def ogive(cx, y0, y1, w): h = np.where(Y < y0+w*1.2, np.maximum(np.hypot(X-cx+w*.6, (Y-y0-w*1.2))-w*1.6, np.hypot(X-cx-w*.6, (Y-y0-w*1.2))-w*1.6), np.abs(X-cx)-w); return np.maximum(h, Y-y1)
# ------------------------------------------------------------------ îles de la carte
def loin(z, x, y):
    """Distance au sentier ; les portes (boss, boutique) prennent toute leur hauteur."""
    q = [ici(z, *a) for a in POS[z]]; d = 1e9
    for a, b in zip(q, q[1:]):
        L = max(1, (b[0]-a[0])**2+(b[1]-a[1])**2); k = min(1, max(0, ((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/L)); d = min(d, math.hypot(x-a[0]-(b[0]-a[0])*k, y-a[1]-(b[1]-a[1])*k))
    return d
def semer(s, m, z, objets, seed=1, pris=()):
    """objets : [(dessin(s, x, y), rayon, nombre)…], du plus gros au plus petit ; pris : [(x, y, rayon)…] déjà occupé."""
    r = rd(seed); boss = ici(z, *POS[z][-1]); sh = {0: 3, 2: 3, 4: 2, 6: 2}.get(z); portes = [boss]+([ici(z, *POS[z][sh])] if sh is not None else []); D = nd.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]; L = []; occ = list(pris)
    for f, q, n in objets:
        for _ in range(500):
            if n <= 0: break
            x, y = r.randrange(150, 490), r.randrange(24, 330)
            if D[y, x] < min(q, 16)*.9+3 or loin(z, x, y-q*.4) < q+8 or any(math.hypot(x-a, y-b) < q+c for a, b, c in occ) or any(abs(x-a) < q+40 and b-88 < y < b+q*2+14 for a, b in portes): continue
            occ.append((x, y, q)); L.append((y, x, f)); n -= 1
    for y, x, f in sorted(L, key=lambda a: (getattr(a[2], 'devant', 0), *a[:2])): f(s, x, y)  # les pancartes passent devant : elles se lisent
def sapin(c, c2, c3):
    def f(s, x, y): s.ombre(x+2, 9, 3, y+1, '#1c3c30', .4); s.r(x-1, y-5, x+2, y, '#6c4838'); [s.p([(x-w, y-b), (x, y-b-h), (x+w, y-b)], c, c2, c3, 2, 1, 1) for w, b, h in ((9, 4, 12), (7, 11, 11), (5, 18, 10))]
    return f
def arb(*c, r=8): return lambda s, x, y: I.arbre(s, x, y, r, c)
def roc(c='#8c8498', o='#605870', h='#b4acbc'): return lambda s, x, y: (s.ombre(x+2, 8, 3, y+1, '#1c3c30', .4), s.p([(x-8, y), (x-6, y-7), (x, y-10), (x+6, y-6), (x+8, y)], c, o, h, 2, 1, 1))
def pancarte(t):
    f = lambda s, x, y: (s.r(x-1, y-8, x+1, y, '#6c4838'), etiq(s, x, y-13, t)); f.devant = 1; return f
def petit_boss(f, L=26, n=6):
    def g():
        o = []
        for i in range(n): s = T(); s.ombre(320, L, 5, 299, '#1c3c30', .5); f(s, 320, 300, i, n); o.append(s.image())
        return o
    return g
def coin_sol(c, o, h, joint=NOIR, brins=None):
    def g(): s = T(); s.r(192, 184, 448, 191, c, 1); s.rect(192, 184, 448, 186, h); [s.l([(x, 184), (x-3, 191)], 1.2, o) for x in range(210, 448, 24)]; brins and [herbe(s, a, b, 184, 5+a % 7, brins, 5, 5) for a, b in ((194, 240), (400, 446))]; return [s.image()]
    return g
def zone(n, bugs, boss, decor, salle_, garnir, mini, corn, fps=9, plus={}, ims=6):
    """Le tableau G et les cadres d'une zone."""
    G = {k: (anime(f, q), v, 0) for k, (f, q, v) in bugs.items()}; G[boss[0]] = (anime(boss[1], boss[2]), boss[3], 0)
    G.update({f'd-z{n}': (lambda: [decor(f, ims) for f in range(ims)], 6, 0), f'd-b{n}': (salle_, 6, 0), f'ile{n}': (ile_(n-1, garnir), 1, 0), f'm-boss{n}': (petit_boss(mini), 5, 0), f'm-cor{n}': (corn, 1, 0), **plus})
    return G, {f'd-z{n}': (0, W, 0, H), f'd-b{n}': (0, W, 0, H), f'ile{n}': (0, W, 0, H)}
