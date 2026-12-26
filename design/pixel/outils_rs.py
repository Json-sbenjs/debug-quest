"""Forge du Rust : de quoi dessiner une bête de métal image par image, sur fond transparent.
Même lumière que forge.py (la lune est froide, seul ce qui est chaud éclaire), mais plusieurs matières,
et des pièces recadrées : une image se calcule en une fraction de seconde."""
from forge import *
from forge import _h, _charge
from planche import N, T2, toile, lettre, mouv
ARDOISE = _h('07070e 11111c 1e1e30 32314a 514d6b 8581a0 d0cce0')          # la cour, sous la lune (zone 1)
FONTE = ACIER                                                              # fer froid des bêtes
LAITON = _h('0b0805 1d1409 3a270f 634418 966c2a cb9c4a f4dc98')
CUIR = _h('0b0608 1d0e10 381b18 5c2e24 884a30 b4744e e0ac80')
GRES = _h('0a090a 1b1917 322d29 514a42 7b7264 aba18f e0d6bc')
CUIVRE = _h('0c0508 220d10 44191a 702c22 a24a32 ce7c52 f4bc94')
CARAPACE = _h('12060a 2c0c12 5a1518 96261f d0452f f47c50 ffc6a0')
SABLE = _h('0b0907 1b1610 32291c 4f412c 786444 ac9468 e8d6a8')            # zone 4 : plâtre et sable de moulage
MARINE = _h('05060f 0b1024 171e40 283262 435294 7a8dcc c8d6f6')           # zone 5 : la mer, la nuit
OLIVE = _h('070803 12150a 232912 3a431e 5e6932 929c58 d8dea0')            # zone 6 : huile et laiton
ARGENT = _h('08080d 141620 282b3a 43475a 6c7188 a4aabc eef2f6')           # zone 7 : la neige
PRUNE_ = _h('050306 110910 22121f 391d34 5c3054 905a82 dcb0cc')           # zone 8 : le réacteur
MAT = np.stack([FONTE, LAITON, CUIR, GRES, CUIVRE, ARDOISE, CARAPACE, VERDET, SABLE, MARINE, OLIVE, ARGENT, PRUNE_]); FER, LAI, CUI, GRE, CUV, ARD, CRA, VER, SAB, MAR, OLI, ARG, PRU = range(13)
CHAMPS = ('ton', 'nor', 'dur', 't0', 'loin', 'lune', 'mat', 'vu')
def pic(t, a, l): return max(0, 1-abs(t-a)/l)
def tf(ox, oy, a=0, sx=1, sy=None):
    """Repère local : renvoie une fonction qui place une liste de points."""
    c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); sy = sx if sy is None else sy
    return lambda *p: [(ox+x*sx*c-y*sy*d, oy+x*sx*d+y*sy*c) for x, y in p]
def lerp(a, b, t): return a+(b-a)*t
def doux(t): t = min(1, max(0, t)); return t*t*(3-2*t)
class Bete(Forge):
    """k : échelle, autour des pieds (320, sol)."""
    def __init__(s, k=1., sol=300, cx=320, froid=None):
        super().__init__(FONTE); s.k, s.sol, s.cx = k, sol, cx; s.mat = np.full((H, W), 5 if froid is None else froid); s.vu = np.zeros((H, W), bool); s.ton[:] = 0
        s.m = None; s.l = None; s.bruts = []
    # ---- masques recadrés : (masque, y0, x0)
    def _pt(s, p): return [((x-s.cx)*s.k+s.cx, (y-s.sol)*s.k+s.sol) for x, y in p]
    def _coupe(s, xs, ys, marge=5):
        x0, x1 = max(0, int(min(xs))-marge), min(W, int(max(xs))+marge+1); y0, y1 = max(0, int(min(ys))-marge), min(H, int(max(ys))+marge+1); return x0, x1, y0, y1
    def poly(s, p):
        p = s._pt(p); x0, x1, y0, y1 = s._coupe(*zip(*p))
        if x1 <= x0 or y1 <= y0: return None
        q = 4; im = Image.new('L', ((x1-x0)*q, (y1-y0)*q)); ImageDraw.Draw(im).polygon([((x-x0)*q, (y-y0)*q) for x, y in p], fill=255); return np.asarray(im.resize((x1-x0, y1-y0), Image.BOX)) > 110, y0, x0
    def trait(s, p, w0, w1=None):
        """Tube : largeur constante, deux bornes, ou liste de largeurs."""
        ws = [w*s.k for w in (w0 if isinstance(w0, (list, tuple)) else [w0, w1 if w1 is not None else w0])]; p = s._pt(p); g = max(ws); xs, ys = zip(*p); x0, x1, y0, y1 = s._coupe([min(xs)-g, max(xs)+g], [min(ys)-g, max(ys)+g], 4)
        if x1 <= x0 or y1 <= y0: return None
        q = 4; im = Image.new('L', ((x1-x0)*q, (y1-y0)*q)); d = ImageDraw.Draw(im); n = len(p)
        for i in range(n-1):
            (a, b), (c, e) = p[i], p[i+1]; m = max(1, int(math.hypot(c-a, e-b)*2))
            for j in range(m+1):
                t = (i+j/m)/(n-1)*(len(ws)-1); u = min(int(t), len(ws)-2); r = (ws[u]+(ws[u+1]-ws[u])*(t-u))/2; x, y = a+(c-a)*j/m-x0, b+(e-b)*j/m-y0; d.ellipse([(x-r)*q, (y-r)*q, (x+r)*q, (y+r)*q], fill=255)
        return np.asarray(im.resize((x1-x0, y1-y0), Image.BOX)) > 110, y0, x0
    def _m(s, p): return p if isinstance(p, tuple) or p is None else s.poly(p)
    # ---- matière
    def piece(s, p, ton=.6, r=8, plat=0, loin=0, dur=False, chaud=0, trait=.35, rouille=.12, mat=FER, ombre=True):
        g = s._m(p)
        if g is None or not g[0].any(): return None
        m, y0, x0 = g; h, w = m.shape; S = np.s_[y0:y0+h, x0:x0+w]; R_ = (plat or r)*(s.k if not plat else 1)
        d = nd.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]; k = np.clip(d/R_, 0, 1); z = nd.gaussian_filter(np.sqrt(np.clip(1-(1-k)**2, 0, 1))*R_, .7); gy, gx = np.gradient(z); n = np.dstack([-gx, -gy, np.full((h, w), .55)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
        s.nor[S][m] = n[m]; cr = CROUTE[40:40+h, 60:60+w] if h < 300 and w < 560 else CROUTE[S]; s.ton[S][m] = np.clip(ton+cr[m]*rouille*2, .03, 1); s.loin[S][m] = loin; s.t0[S][m] = chaud; s.mat[S][m] = mat; s.lune[S][m] = 0; s.vu[S] |= m
        e = m & ~nd.binary_erosion(np.pad(m, 1))[1:-1, 1:-1]; s.ton[S][e] = ton*trait
        if dur: s.dur[S][m] = 1
        if ombre: o = nd.binary_dilation(m, iterations=2) & ~m; s.ton[S][o] *= .5
        return g
    def creux(s, p, ton=.05, chaud=0, dedans=False):
        g = s._m(p)
        if g is None: return None
        m, y0, x0 = g; S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]
        if dedans: m = m & s.vu[S]
        s.ton[S][m] = ton; s.t0[S][m] = chaud; s.nor[S][m] = (0, 0, 1); s.lune[S][m] = 0; s.vu[S] |= m; return g
    def tube(s, p, w, w1=None, **k): return s.piece(s.trait(p, w, w1), **k)
    def chaine(s, pts, ton=.7, pas=5, r=2., mat=FER, **k):
        p = courbe(*pts, n=12) if len(pts) > 2 else pts; D = np.cumsum([0]+[math.dist(p[i], p[i+1]) for i in range(len(p)-1)])
        for i in range(int(D[-1]/pas)+1):
            j = min(max(1, int(np.searchsorted(D, i*pas))), len(p)-1); u = (i*pas-D[j-1])/max(1e-6, D[j]-D[j-1]); x, y = lerp(p[j-1][0], p[j][0], u), lerp(p[j-1][1], p[j][1], u); s.piece(rond(x, y, r+(i % 2)*.7, r+.2-(i % 2)*.5), ton*(1.2 if i % 2 else .7), 2, mat=mat, rouille=0, trait=.7, **k)
    def ombre(s, x, w, h=4): s.sombre = getattr(s, 'sombre', [])+[(s.poly(rond(x, s.sol, w, h)))]
    def rivet(s, x, y, r=1.7, ton=.9, mat=FER): s.piece(rond(x, y, r), ton, 2, trait=.8, mat=mat, rouille=0)
    def mot(s, x, y, t, k=1):
        """Masque d'un mot, police du jeu agrandie k fois, centré sur (x, y)."""
        f = police('mono', 11); im = Image.new('1', (12*len(t)+4, 22)); d = ImageDraw.Draw(im); d.fontmode = '1'; d.text((1, 1), t, fill=1, font=f); a = np.asarray(im); ys, xs = np.nonzero(a); a = np.kron(a[ys.min():ys.max()+1, xs.min():xs.max()+1], np.ones((k, k), bool)); a = np.pad(a, 3)
        [(x, y)] = s._pt([(x, y)]); y0, x0 = int(round(y-a.shape[0]/2)), int(round(x-a.shape[1]/2)); a = a[max(0, -y0):, max(0, -x0):]; y0, x0 = max(0, y0), max(0, x0); return a[:max(0, H-y0), :max(0, W-x0)], y0, x0
    def grave(s, x, y, t, k=1, chaud=0, ton=.03, relief=True, **_):
        m, y0, x0 = g = s.mot(x, y, t, k); S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]
        if relief: q = np.roll(m, (1, 1), (0, 1)) & ~m; s.ton[S][q] = np.minimum(1, s.ton[S][q]*1.9+.05)
        s.ton[S][m] = ton; s.t0[S][m] = chaud; s.nor[S][m] = (0, 0, 1); s.vu[S] |= m; return g
    def glyphe(s, x, y, t, k=3, chaud=0., ton=.95, mat=FER):
        """Lettre libre, en métal : chaude, elle brille ; froide, elle garde un cerne noir."""
        m, y0, x0 = s.mot(x, y, t, k); S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]; o = nd.binary_dilation(m, iterations=2) & ~m; s.ton[S][o] = .02; s.t0[S][o] = 0; s.mat[S][o] = 0; s.vu[S] |= o
        s.ton[S][m] = ton; s.t0[S][m] = chaud; s.nor[S][m] = (0, -.35, .93); s.mat[S][m] = mat; s.vu[S] |= m; b = m & ~np.roll(m, -1, 0); s.ton[S][b] = ton*.55
    def grain(s, x, y, t, r=1):
        [(x, y)] = s._pt([(x, y)]); x, y = int(round(x)), int(round(y))
        if t > .32 and 0 <= x < W-r and 0 <= y < H-r: S = np.s_[y:y+r, x:x+r]; s.t0[S] = np.maximum(s.t0[S], t); s.vu[S] = True
    def gerbe(s, x, y, f, n, nb=10, seed=1, vx=(-2, 2), vy=(-4, -1), g=.32, vie=1., debut=0., chaleur=1., sol=None, r=1):
        """Étincelles qui bouclent : chacune part à son heure et retombe. debut : None = en continu."""
        q = random.Random(seed)
        for i in range(nb):
            a, b, p, l = q.uniform(*vx), q.uniform(*vy), q.random(), q.uniform(.6, 1)*vie; t = ((f/n-(p if debut is None else debut)) % 1)/l
            if t > 1: continue
            u = t*l*n; X_, Y_ = x+a*u, y+b*u+g*u*u/2
            if sol is not None and Y_ > sol: Y_ = sol-abs(Y_-sol)*.35
            s.grain(X_, Y_, chaleur*(1-.62*t), r)
            if t < .6: s.grain(X_-a*.5, Y_-(b+g*u)*.5, chaleur*(.8-.6*t))
    def oeil(s, x, y, r, k=1, clos=False, dx=0., dy=0., colere=.5, chaud=1., bague=LAI, paupiere=0.):
        """Œil de braise au fond d'un hublot. k : -1 à gauche du nez, 1 à droite. colere : pente du sourcil."""
        s.piece(rond(x, y, r+3), .8, 3, mat=bague); s.creux(rond(x, y, r+.4), .02)
        if clos: s.creux(s.trait([(x-r*.8, y+1), (x+r*.8, y+1)], 1.6), .02, .62)
        else:
            s.creux(rond(x, y, r*.86), .03, .72*chaud); s.creux(rond(x, y, r*.62), .03, chaud); s.creux(rond(x+dx*r*.4, y+dy*r*.4, max(1.3, r*.2), r*.52), .02)
            if paupiere: s.piece(s.poly([(x-r-1, y-r-1), (x+r+1, y-r-1), (x+r+1, y-r+2*r*paupiere), (x-r-1, y-r+2*r*paupiere)]), .5, 2, mat=bague)
        if colere is not None: s.piece([(x-k*(r+4), y-r*.35+colere*r*.55), (x+k*(r+5), y-r*.95-colere*r*.45), (x+k*(r+5), y-r*1.5-colere*r*.45), (x-k*(r+3), y-r*1.0+colere*r*.45)], .85, 2.5, mat=bague)
    def dents(s, x, y, w, h, n, chaud=.8, bas=True, ton=.95, mat=FER, vide=.03):
        """Gueule de fournaise : le fond brûle, les dents sont froides."""
        s.creux([(x-w, y), (x+w, y), (x+w*.78, y+h), (x-w*.78, y+h)], vide, chaud); p = 2*w/n
        for i in range(n): a = x-w+p*(i+.5); s.piece([(a-p*.44, y-1), (a+p*.44, y-1), (a, y+h*.5)], ton, 2, trait=.7, mat=mat, rouille=0, ombre=False)
        if bas:
            for i in range(n-1): a = x-w*.7+1.4*w*(i+.5)/(n-1); s.piece([(a-p*.36, y+h+1), (a+p*.36, y+h+1), (a, y+h*.55)], ton*.85, 2, trait=.7, mat=mat, rouille=0, ombre=False)
    # ---- pièces toutes faites
    def clair(s, g, v=.5): m, y0, x0 = g; s.lune[y0:y0+m.shape[0], x0:x0+m.shape[1]][m] = v; return g
    def boite(s, x, y, t, k, w=0, h=0): w = w or (7*len(t)*k+7)/s.k/2; h = h or (10*k+5)/s.k/2; return w, h, [(x-w, y-h), (x+w, y-h), (x+w, y+h), (x-w, y+h)]
    def plaque(s, x, y, t, k=1, mat=LAI, w=0, h=0, bout=None):
        """Étiquette de laiton, mot gravé en noir. bout : point où elle est pendue."""
        w, h, p = s.boite(x, y, t, k, w, h)
        if bout: s.chaine([bout, (x, y-h)], .75, 4, 1.3, LAI)
        s.piece(p, .88, 2.5, mat=mat); s.grave(x, y, t, k, relief=False)
    def ecran(s, x, y, t, k=1, chaud=0, w=0, h=0, mat=FER):
        """Fenêtre creuse : mot clair, ou chaud."""
        w, h, p = s.boite(x, y, t, k, w, h); s.piece([(x-w-3, y-h-3), (x+w+3, y-h-3), (x+w+3, y+h+3), (x-w-3, y+h+3)], .74, 3, mat=mat); s.creux(p, .06)
        if t.strip(): g = s.grave(x, y, t, k, chaud, .03 if chaud else 1., False); chaud or s.clair(g)
    def lingot(s, x, y, t='', ch=.98, k=1, w=0, h=0, biais=.12):
        """Lingot : chaud, le mot est noir ; froid, le mot est clair au fond d'un creux."""
        w, h, _ = s.boite(x, y, t or 'x', k, w, h); b = 2*h*biais; s.piece([(x-w-b, y+h), (x-w+b, y-h), (x+w-b, y-h), (x+w+b, y+h)], .78, 3, chaud=ch if ch > .3 else 0)
        if not t: return
        if ch > .45: s.grave(x, y, t, k, relief=False)
        else: s.creux([(x-w+b+1, y-h+3), (x+w-b-1, y-h+3), (x+w-1, y+h-3), (x-w+1, y+h-3)], .06); s.clair(s.grave(x, y, t, k, 0, 1., False))
    def roue(s, x, y, r, n, a=0., h=6, mat=LAI, ton=.62, moyeu=.3, jours=0, manque=(), **kw):
        """Roue dentée. a : angle en tours de dent (1 = une dent). manque : dents cassées. jours : rayons."""
        p = []; q = T2/n
        for i in range(n):
            c = (i+a)*q; e = r if i in manque else r+h
            for d, u in ((-.32, r), (-.2, e), (.2, e), (.32, r)): p.append((x+u*math.cos(c+d*q), y+u*math.sin(c+d*q)))
        s.piece(p, ton, 4, mat=mat, **kw); s.piece(rond(x, y, r*.84), ton*.86, 4, mat=mat, **kw)
        if jours:
            for i in range(jours):
                c = T2*i/jours+a*q; f0, f1 = r*(moyeu+.12), r*.72; g = T2/jours*.32; s.creux([(x+u*math.cos(c+v), y+u*math.sin(c+v)) for u, v in ((f0, -g*.8), (f1, -g), (f1, 0), (f1, g), (f0, g*.8))], .05)
        if moyeu: s.piece(rond(x, y, r*moyeu), ton*1.2, 4, mat=mat, **kw); s.creux(rond(x, y, r*moyeu*.4), .05)
    def flammes(s, x, y, w, h, ph, coupe=None):
        for q, ch in ((1, .60), (.74, .78), (.46, .97)): s.creux(forme((x-w*q, y), (x-.96*w*q, y-h*.42*q+2*math.sin(ph)), (x-.48*w*q, y-h*(.92*q)+4*math.sin(ph+1)), (x+.08*w*q, y-h*.62*q+4*math.sin(ph*2)), (x+.52*w*q, y-h*q+4*math.cos(ph)), (x+.96*w*q, y-h*.44*q), (x+w*q, y), n=8), .03, ch)
    def bouffee(s, x, y, r, ton=.55): s.piece(forme((x-r, y), (x-r*.6, y-r*.75), (x+r*.1, y-r), (x+r*.8, y-r*.6), (x+r, y+r*.1), (x+r*.5, y+r*.75), (x-r*.5, y+r*.7), n=4), ton, r*.8, mat=ARG, trait=.85, rouille=.05, ombre=False)
    def fixe(s): s._f = {c: getattr(s, c).copy() for c in CHAMPS}
    def rend(s): [getattr(s, c).__setitem__(Ellipsis, v) for c, v in s._f.items()]
    # ---- rendu
    def image(s, expo=1.25, lune=.9, dirl=(.5, -.75, .5), halo=False):
        """Renvoie (couleurs, opacité)."""
        if s.l is not None:
            T = np.maximum(np.where(s.m > 0, s.t, 0), np.where(s.dur == 0, s.t0, 0)).astype(float); q = np.zeros((4000, 4), np.float32); n = s.l.lire(q.ctypes.data)
            for x, y, t, _ in q[:n]:
                if 0 <= int(y) < H and 0 <= int(x) < W and t > .2: T[int(y), int(x)] = max(T[int(y), int(x)], t)
            nu = (s.m == 2) | (s.m == 3)
        else: T = s.t0; nu = np.zeros((H, W), bool)
        em = np.clip(T-.34, 0, 1)**1.3; L = sum(nd.gaussian_filter(em, r, truncate=3)*w for r, w in ((3, 1.2), (10, 2.8), (30, 6.)))+nd.zoom(nd.gaussian_filter(em[::4, ::4], 22), 4, order=1)*11.
        g = nd.gaussian_filter(L, 3); gy, gx = np.gradient(g); nn = np.hypot(gx, gy)+1e-6; D = np.dstack([gx/nn, gy/nn, np.full((H, W), .45)])/1.1; ton = s.ton.copy(); ton[nu] = .7
        feu = np.clip(1-np.exp(-L*2.1*expo*(1-.5*s.loin)), 0, 1)*(.22+.95*np.clip((s.nor*D).sum(2), 0, 1))*(.25+ton); dl = np.array(dirl)/np.linalg.norm(dirl); lu = (lune*(.32+.9*np.clip(s.nor@dl, 0, 1))*(1-.62*s.loin)+s.lune)*(.12+ton)
        a = np.clip(np.round(feu*6.4+GR*.75), 0, 6).astype(int); b = np.clip(np.round(lu*6.4+GR*.6), 0, 6).astype(int); im = np.where((a >= b)[..., None], TIEDE[a], MAT[s.mat, b]); c = T > .30; im[c] = CHAUD[np.clip(np.floor((T-.30)/.70*6.6+GR*.7+.3), 0, 6).astype(int)[c]]
        al = (s.vu | c | nu).astype(float)
        for m, y0, x0 in getattr(s, 'sombre', []): S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]; q = m & (al[S] == 0); im[S][q] = hx('#04040a'); al[S][q] = .6
        return im, al
def decor(mat, ton=.5):
    """Toile de fond : tout est au loin, éteint, dans la matière de la zone."""
    s = Bete(1, froid=mat); s.nor[:] = (0, 0, 1); s.loin[:] = 1; s.ton[:] = ton; return s
def astre(s, m, x, y, r, sd=4, fond=.16, halo=.36):
    """Ciel dans le masque m : dégradé, étoiles, lune, nuages."""
    q = random.Random(sd); n1 = bruit(W, H, (80, 15), 27+sd, 3); L = fond+.20*np.clip((Y-60)/170, 0, 1)+.22*np.clip(n1-.5, 0, 1); d = np.hypot(X-x, Y-y); L += halo*np.exp(-(d/max(1, r*1.75))**2)
    for _ in range(80): L[q.randrange(40, 230), q.randrange(W)] = q.choice((.5, .9))
    if r: L[d < r] = 1.1-.5*np.clip(bruit(W, H, (13, 11), 4, 2)[d < r]-.5, 0, 1); v = (n1 > .56) & (d < r*1.45) & (Y > y+4); L[v] = .36
    s.ton[m] = .85; s.lune[m] = L[m]; s.t0[m] = 0; s.nor[m] = (0, 0, 1)
def dallage(s, r, hz, mat, h0=9, dh=3.2, ratio=4.4, ton=.36, rivets=True, rond_=False):
    """Sol en rangées, de plus en plus grandes vers nous."""
    y = hz; j = 0; s.ton[hz:] = .05; s.loin[hz:] = 0; s.mat[hz:] = mat; s.lune[hz:] = 0; s.t0[hz:] = 0; s.nor[hz:] = (0, 0, 1)
    while y < H:
        h = h0+j*dh; w = h*ratio; x = -((j % 2)*.5+.2)*w
        while x < W:
            v = w*r.uniform(.85, 1.2) if rond_ else w; p = forme((x+1, y+h*.5), (x+v*.12, y+.8), (x+v*.88, y+.8), (x+v-1, y+h*.5), (x+v*.88, y+h-.8), (x+v*.12, y+h-.8), n=4) if rond_ else rect(x+.7, y+.7, x+v-.7, y+h-.7)
            s.piece(p, ton+r.random()*.14, h*(.34 if rond_ else .22), ombre=False, trait=.8, rouille=.16, mat=mat)
            if rivets and h > 11: [s.rivet(x+a, y+b, 1.3, .8, mat) for a in (4, v-4) for b in (4, h-4)]
            x += v
        y += h; j += 1
def planche_test(fn, sortie, fond='#15151f'):
    """Relecture : toutes les images d'un dessin, côte à côte, ×2."""
    L = [i if isinstance(i, tuple) else (np.nan_to_num(i), (~np.isnan(i[..., 0])).astype(float)) for i in fn()]; u = np.any([a > 0 for _, a in L], axis=0); ys, xs = np.nonzero(u); x0, x1, y0, y1 = xs.min()-4, xs.max()+5, ys.min()-4, ys.max()+5; c = max(1, 1500//((x1-x0)*2)); L = L[::max(1, len(L)//(c*2) or 1)]; r = -(-len(L)//c); o = np.zeros((r*(y1-y0), c*(x1-x0), 3)); o[:] = hx(fond)
    for i, (im, a) in enumerate(L): j, k = divmod(i, c); z = o[j*(y1-y0):(j+1)*(y1-y0), k*(x1-x0):(k+1)*(x1-x0)]; m = a[y0:y1, x0:x1] > 0; z[m] = im[y0:y1, x0:x1][m]
    Image.fromarray((np.clip(o, 0, 1)*255).astype('uint8')).resize((o.shape[1]*2, o.shape[0]*2), Image.NEAREST).save(sortie); return x1-x0-9, y1-y0-9
