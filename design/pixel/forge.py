"""Cartouche Rust. La chaleur est la lumière : le métal est simulé grain par grain (coulee.c), il chauffe ce qu'il touche,
et seul ce qui est chaud éclaire. Blanc = possédé, orange = prêté, gris = donné.
Usage : forge.py fonderie|checker sortie.png [nombre d'images pour l'animation .gif]"""
from ecrans2 import *
import ctypes, subprocess, tempfile
_ici = os.path.dirname(os.path.abspath(__file__))
def _charge():
    so = os.path.join(tempfile.gettempdir(), f'coulee-{os.getuid()}-{os.getpid()}.so'); subprocess.run(['gcc', '-O2', '-shared', '-fPIC', '-o', so, f'{_ici}/coulee.c'], check=True); l = ctypes.CDLL(so); os.remove(so)
    f = ctypes.c_float; l.jet.argtypes = [f]*6+[ctypes.c_int]*3; l.pas.argtypes = [ctypes.c_void_p]*3+[f, ctypes.c_int]; l.lire.argtypes = [ctypes.c_void_p]; return l
_h = lambda s: np.array([hx('#'+c) for c in s.split()])
CHAUD = _h('5c0f12 9c1c10 dc3c0c ff7a10 ffb52c ffe878 ffffec')            # émission, du rouge sombre au blanc
TIEDE = _h('07060a 1c0c10 3a1514 662414 a04218 dc7c2c ffc878')            # fer éclairé par le feu
ACIER = _h('06080e 0d141e 172430 25394a 3e5a6e 6b8ea0 b4d4da')            # fer sous la lune : fonderie
VERDET = _h('040b0b 0a1918 132c29 1f473f 346e5c 62a688 bce4c4')           # cuivre vert-de-gris : atelier des prêts
GR = np.random.default_rng(3).random((H, W))-.5                            # le grain, fixe : chaque pixel est un grain de matière
CROUTE = bruit(W, H, (7, 5), 11, 2)-.5
def rect(x0, y0, x1, y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
class Forge:
    def __init__(s, froid):
        s.froid = froid; s.ton = np.zeros((H, W)); s.nor = np.zeros((H, W, 3)); s.nor[..., 2] = 1; s.dur = np.zeros((H, W), np.uint8); s.t0 = np.zeros((H, W)); s.loin = np.zeros((H, W)); s.lune = np.zeros((H, W)); s.gr = []
    def piece(s, p, ton=.6, r=8, plat=0, loin=0, dur=False, chaud=0, trait=.35, rouille=.12):
        """Volume de fonte. plat : biseau étroit. loin : 0 devant, 1 au fond (la chaleur y arrive moins)."""
        m = mk(p)
        if not m.any(): return m
        d = nd.distance_transform_edt(m); k = np.clip(d/(plat or r), 0, 1); z = np.sqrt(np.clip(1-(1-k)**2, 0, 1))*(plat or r); z = nd.gaussian_filter(z, .7); gy, gx = np.gradient(z)
        n = np.dstack([-gx, -gy, np.full((H, W), .55)]); n /= np.linalg.norm(n, axis=2, keepdims=True); s.nor[m] = n[m]
        s.ton[m] = np.clip(ton+CROUTE[m]*rouille*2, .03, 1); s.loin[m] = loin; s.t0[m] = chaud; e = m & ~nd.binary_erosion(m); s.ton[e] = ton*trait; s.dur[m] = 1 if dur else s.dur[m]
        # ombre portée sur ce qui est derrière
        o = nd.binary_dilation(m, iterations=2) & ~m; s.ton[o] *= .55; return m
    def creux(s, p, ton=.05, chaud=0): m = mk(p); s.ton[m] = ton; s.t0[m] = chaud; s.nor[m] = (0, 0, 1); return m
    def grave(s, x, y, t, k=1, chaud=0, ton=.05, relief=True):
        f = police('mono', 11); im = Image.new('1', (12*len(t), 20)); d = ImageDraw.Draw(im); d.fontmode = '1'; d.text((1, 0), t, fill=1, font=f); a = np.asarray(im); ys, xs = np.nonzero(a); a = np.kron(a[ys.min():ys.max()+1, xs.min():xs.max()+1], np.ones((k, k), bool)); z = np.zeros((H, W), bool); y0, x0 = int(y-a.shape[0]/2), int(x-a.shape[1]/2); z[y0:y0+a.shape[0], x0:x0+a.shape[1]] = a
        if relief: q = np.roll(z, (1, 1), (0, 1)) & ~z; s.ton[q] = np.minimum(1, s.ton[q]*1.9)
        s.ton[z] = ton; s.t0[z] = chaud; s.nor[z] = (0, 0, 1); return z
    def rivet(s, x, y, r=1.6, ton=.9): s.piece(rond(x, y, r), ton, 2, trait=.8)
    def chaine(s, pts, ton=.6, chaud=0, pas=5, loin=0, r=2.4):
        p = courbe(*pts, n=12); D = np.cumsum([0]+[math.dist(p[i], p[i+1]) for i in range(len(p)-1)])
        for i in range(int(D[-1]/pas)+1):
            j = min(int(np.searchsorted(D, i*pas)), len(p)-1); x, y = p[j]; m = masque(rond(x, y, r+(i % 2)*.5, r-.2)); s.ton[m] = ton*(1 if i % 2 else .6); s.nor[m] = (0, -.5, .8); s.loin[m] = loin; s.t0[m] = chaud
            if i % 2: s.ton[int(y), int(x)] = .05
    def simule(s, jets, chauffe, froid=.0035, pre=None):
        """Laisse couler avant la première image. jets : fonction(l, i) appelée à chaque image."""
        s.l = _charge(); s.l.graine(77); s.m = s.dur.copy(); s.t = np.where(s.dur == 1, s.t0, 0).astype(np.float32); s.tmp = np.zeros((H, W), np.float32); s.jets = jets; s.fr = froid; s.i = 0
        if pre: pre(s)
        for _ in range(chauffe): s.avance()
    def avance(s):
        s.jets(s.l, s.i); s.i += 1; fixe = (s.t0 > 0) & (s.dur == 1); s.t[fixe] = np.maximum(s.t[fixe], s.t0[fixe]); s.l.pas(s.m.ctypes.data, s.t.ctypes.data, s.tmp.ctypes.data, s.fr, 2)
    def image(s, expo=1., lune=.42, dirl=(.55, -.75, .5)):
        T = np.maximum(np.where(s.m > 0, s.t, 0), np.where(s.dur == 0, s.t0, 0)).astype(float); q = np.zeros((4000, 4), np.float32); n = s.l.lire(q.ctypes.data)
        for x, y, t, ty in q[:n]:
            if 0 <= int(y) < H and 0 <= int(x) < W and t > .2: T[int(y), int(x)] = max(T[int(y), int(x)], t)
        T[:300][s.m[:300] == 4] = .9; nu = (s.m == 2) | ((s.m == 3)); em = np.clip(T-.34, 0, 1)**1.3
        L = sum(nd.gaussian_filter(em, r)*w for r, w in ((3, 1.2), (10, 2.8), (30, 6.), (90, 11.))); g = nd.gaussian_filter(L, 3); gy, gx = np.gradient(g); nn = np.hypot(gx, gy)+1e-6; D = np.dstack([gx/nn, gy/nn, np.full((H, W), .45)])/1.1
        ton = s.ton.copy(); nor = s.nor; ton[nu] = .7
        feu = np.clip(1-np.exp(-L*2.1*expo*(1-.5*s.loin)), 0, 1)*(.22+.95*np.clip((nor*D).sum(2), 0, 1))*(.25+ton)
        dl = np.array(dirl)/np.linalg.norm(dirl); lu = (lune*(.32+.9*np.clip(nor@dl, 0, 1))*(1-.62*s.loin)+s.lune)*(.12+ton)
        a = np.clip(np.round(feu*6.4+GR*.75), 0, 6).astype(int); b = np.clip(np.round(lu*6.4+GR*.6), 0, 6).astype(int); im = np.where((a >= b)[..., None], TIEDE[a], s.froid[b])
        c = T > .30; k = np.clip(np.floor((T-.30)/.70*6.6+GR*.7+.3), 0, 6).astype(int); im[c] = CHAUD[k[c]]
        return im
# ---- plaque de fonte : l'interface. Ce qui est choisi est porté au rouge.
def plaque(im, x0, y0, x1, y1, ch=0, seed=0):
    m = mk([(x0+3,y0),(x1-3,y0),(x1,y0+3),(x1,y1-3),(x1-3,y1),(x0+3,y1),(x0,y1-3),(x0,y0+3)])
    if ch:
        k = np.clip((Y-y0)/(y1-y0), 0, 1); im[m] = CHAUD[np.clip(np.round(4.6-1.1*k+GR*.5), 0, 6).astype(int)][m]; im[bord(m)] = CHAUD[6]; im[bord(m) & (Y > (y0+y1)/2)] = CHAUD[3]
    else: im[m] = hx('#0c0e14'); im[bord(m)] = hx('#4a5866'); im[bord(m) & (Y > (y0+y1)/2)] = hx('#262e3a')
    return m
def rivet(im, x, y): R(im, x, y, x+2, y+2, '#8094a0'); R(im, x+1, y+1, x+2, y+2, '#262e3a')
def interface(im, code, q, reps, sel, pv, foe, reste, nv=3):
    x0, x1 = 376, 628; C, S = '#f4ece0', '#7d8b98'; hc = 26+len(code)*16
    plaque(im, x0, 46, x1, 46+hc); R(im, x0+1, 49, x1-1, 64, '#262e3a'); R(im, x0+1, 64, x1-1, 65, '#ff7a10'); texte(im, x0+12, 48, 'main.rs', C, 'titre'); [rivet(im, a, 55) for a in (x0+4, x1-6)]
    for i, ln in enumerate(code):
        x = x0+28; y = 67+i*16; texte(im, x0+9, y, str(i+1), S)
        for t, c in ln: x += texte(im, x, y, t, c)
    y = 46+hc+5; plaque(im, x0, y, x1, y+22); texte(im, x0+10, y+3, q, '#ffb52c', 'titre'); y += 27
    for i, r in enumerate(reps):
        on = i == sel; a = x0-8 if on else x0+6; plaque(im, a, y, x1, y+30, on); 
        if on: R(im, a+3, y+3, a+23, y+27, '#1c0c10'); texte(im, a+9, y+7, 'ABCD'[i], '#ffe878', 'titre'); texte(im, a+34, y+7, r, '#1c0c10', 'titre')
        else: texte(im, a+9, y+7, 'ABCD'[i], '#ff7a10', 'titre'); R(im, a+22, y+5, a+23, y+25, '#262e3a'); texte(im, a+32, y+7, r, C)
        y += 34
    texte(im, 14, 5, 'Benj', C, 'titre', ombre='#07060a'); texte(im, 52, 5, f'NV {nv}', '#ffb52c', ombre='#07060a'); R(im, 13, 24, 135, 34, '#07060a')
    for i in range(12): R(im, 15+i*10, 26, 23+i*10, 32, '#ff7a10' if i < pv else '#25394a'); R(im, 15+i*10, 26, 23+i*10, 28, '#ffe878' if i < pv else '#3e5a6e')
    texte(im, 140, 20, f'{pv*10}/120', C, ombre='#07060a'); texte(im, 626, 5, foe, C, 'titre', ombre='#07060a', ancre='r'); n = reste[1]
    for i in range(n): a = 626-13*(n-i); R(im, a-1, 24, a+12, 34, '#07060a'); R(im, a+1, 26, a+10, 32, '#ffe878' if i < reste[0] else '#25394a')
O, B, G_, C_, J = '#ff7a10', '#9cc4cc', '#7d8b98', '#f4ece0', '#ffc850'
HEROS = ['...hhhh......','..hhhhhh.....','..hoohoo...ii','..kvvkvv...i.','..kssss...ii.','...sss....i..','..rrrrr..ii..','.rlllllr.i...','.rlllllrgg...','.rlllll.gg...','.glllll......','..lllll......','..lllll......','..pp.pp......','..pp.pp......','..kk.kkk.....']
CP = dict(h='#6b3a1c', o='#d8b060', v='#ffe878', s='#e8a070', k='#1a1014', r='#a8b8c0', l='#8a4a20', g='#d8b060', p='#3e4a5a', i='#d4e4e8')
CRABE = ['.rr.......rr.','rr.r.....r.rr','rrrr.....rrrr','.rr..w.w..rr.','..r..k.k..r..','..rrrrrrrrr..','.rrroooooorr.','.rrrrkkkrrrr.','r..rrrrrrr..r','.r.r.r.r.r.r.']
CC = dict(r='#e8482c', o='#ff9a5c', w='#ffffff', k='#1a1014')
def duo(im, x, sol, cx):
    R(im, x-1, sol, x+13, sol+1, '#07060a'); sprite(im, x, sol-16, HEROS, CP); R(im, cx, sol, cx+13, sol+1, '#07060a'); sprite(im, cx, sol-10, CRABE, CC)
# ------------------------------------------------------------------ 1. LA FONDERIE : `let b = a;`
def halle(s, r, sol):
    """Halle : ciel de lune par la verrière, fermes, piliers, poches suspendues au loin."""
    s.ton[:] = .10; s.loin[:] = 1; s.nor[:] = (0, 0, 1); s.ton += (bruit(W, H, (30, 12), 5)-.5)*.10
    for x0 in (222, 296, 470, 544):   # verrières
        for i in range(3):
            for j in range(5): a, b = x0+i*17, 34+j*17; s.lune[b:b+15, a:a+15] = .62-.06*j-.05*((i+j) % 2)+(.2 if (i*3+j) % 7 == 0 else 0); s.ton[b:b+15, a:a+15] = .8
    d = np.hypot(X-262, Y-70); z = (d < 17) & (s.lune > 0); s.lune[z] = 1.15; s.ton[z] = 1.
    for a in (30, 215, 366, 452, 612): s.piece(rect(a-8, 0, a+8, sol), .34, 4, plat=2, loin=.8); [s.piece(rect(a-11, y, a+11, y+5), .4, 2, plat=2, loin=.8) for y in (60, 150, 240)]; [s.rivet(a+k, y+2.5, 1.2, .6) for y in (60, 150, 240) for k in (-8, 8)]
    s.piece(rect(0, 12, W, 22), .4, 3, plat=2, loin=.6)
    for i in range(0, 17): s.piece(tube([(i*40, 12), (i*40+20, 0)], 4), .36, 2, loin=.6); s.piece(tube([(i*40+20, 0), (i*40+40, 12)], 4), .3, 2, loin=.6)
def seau(cx, cy, th, w0=36, w1=25, h=34):
    c, d = math.cos(th), math.sin(th); return lambda x, y: (cx+x*c-y*d, cy+x*d+y*c)
def fonderie():
    s = Forge(ACIER); r = random.Random(4); sol = 322; halle(s, r, sol)
    # poche lointaine et sa coulée
    s.chaine([(336,20),(336,96)], .4, loin=.7); s.piece([(320,98),(352,98),(347,124),(325,124)], .4, 6, loin=.7)
    # sol : plaques de fonte, rigole, tas de sable de moulage
    s.piece(rect(-4, sol, W+4, H+4), .5, 6, plat=2, dur=True)
    for x in range(-10, W, 46): s.creux(rect(x, sol+2, x+1, sol+16), .08); s.rivet(x+5, sol+6); s.rivet(x+41, sol+6)
    s.creux(rect(0, sol+16, W, sol+18), .06); s.ton[sol+18:] *= .55
    # corps : chaudière basse sur quatre pattes articulées
    for k, x, f in ((-1,132,.35),(1,196,.35),(-1,120,0),(1,208,0)):
        g = [(x-k*6, 262), (x+k*22, 250-(f > 0)*6), (x+k*34, 288), (x+k*30, sol-3)]; s.piece(tube(g, [14, 12, 9, 7]), .55-f*.6, 6, loin=f, dur=not f); s.piece(rond(*g[1], 8), .62-f*.6, 6, loin=f); s.piece([(x+k*22,sol),(x+k*25,sol-7),(x+k*36,sol-7),(x+k*46,sol)], .6-f*.6, 4, loin=f, dur=not f); s.rivet(*g[1], 2.4, .8-f*.5)
    # cou de a : tuyau annelé, froid
    ca = courbe((138,256),(84,246),(46,196),(56,142),(84,116)); s.piece(tube(ca, [26, 20, 18, 17]), .5, 10)
    for i in range(2, len(ca)-2, 3): (x, y), (u, v) = ca[i], ca[i+1]; l = math.dist(ca[i], ca[i+1]) or 1; nx, ny = -(v-y)/l, (u-x)/l; q = 14-4*i/len(ca); s.piece(tube([(x+nx*q, y+ny*q), (x-nx*q, y-ny*q)], 4), .62, 3)
    s.piece(forme((106,272),(120,246),(164,238),(208,246),(222,272),(206,296),(164,302),(122,296)), .6, 24, dur=True)
    s.piece(tube([(112,270),(216,270)], 5), .55, 3); [s.rivet(x, 270, 2) for x in range(118, 214, 12)]
    s.creux(rond(140, 284, 8), .06); 
    # foyer du ventre : grille, à peine tiède
    s.creux(forme((148,280),(166,276),(184,280),(182,293),(166,296),(150,293)), .1, .42); [s.piece(rect(x, 276, x+3, 297), .5, 2) for x in (155, 163, 171, 179)]; s.piece(rond(140, 284, 6), .7, 5); s.creux(tube([(140,284),(143,280)], 1.4), .1)
    # cou de b : court, serré comme un col
    s.piece(tube(courbe((196,258),(222,268),(246,262)), 24), .5, 10); s.piece(tube([(214,252),(210,276)], 5), .65, 3); s.piece(tube([(228,256),(226,280)], 5), .65, 3)
    # ---- tête b : elle vient de tout recevoir. Fonte chauffée, gueule pleine
    q = seau(252, 220, 0); T = lambda *p: [q(*a) for a in p]
    s.piece(T((-38,-30),(-31,-30),(-29,-20),(29,-20),(31,-30),(38,-30),(27,34),(18,40),(-18,40),(-27,34)), .62, 18, dur=True, rouille=.16)
    s.piece(T((-41,-34),(-31,-34),(-31,-26),(-39,-26)), .7, 3, dur=True); s.piece(T((41,-34),(31,-34),(31,-26),(39,-26)), .7, 3, dur=True)
    s.piece(T((-31,-19),(31,-19),(30,-13),(-30,-13)), .66, 3, dur=True)
    for k in (-1, 1):
        s.creux(T((k*5,-3),(k*22,-11),(k*24,-1),(k*17,5),(k*7,4)), .04); s.creux(T((k*8,-1.5),(k*20,-7.5),(k*21.5,-1.5),(k*16,2.5),(k*9,2)), .04, 1.); s.creux(T((k*13,-6),(k*16,-6),(k*16,3),(k*13,3)), .02); s.piece(T((k*3,-8),(k*25,-17),(k*26,-12),(k*5,-3)), .75, 3)
        s.piece(rond(*q(k*35, -8), 5), .6, 4); s.rivet(*q(k*35, -8), 2)
    s.creux(T((-22,11),(22,11),(17,28),(8,32),(-8,32),(-17,28)), .04, .74); 
    for i in range(6): x = -18.5+i*7.4; s.piece(T((x-3.6,10),(x+3.6,10),(x,20)), .85, 2, trait=.7)
    for i in range(5): x = -13.5+i*6.8; s.piece(T((x-3.2,31),(x+3.2,31),(x,23)), .8, 2, trait=.7)
    # ---- tête a : vidée. Couchée, orbites creuses, langue pendante de métal refroidi
    th = math.radians(64); q = seau(98, 104, th); T = lambda *p: [q(*a) for a in p]
    s.piece(T((-38,-34),(38,-34),(27,34),(18,41),(-18,41),(-27,34)), .55, 18)
    s.creux(T((-34,-36),(34,-36),(32,-28),(-32,-28)), .05); s.piece(T((-41,-38),(-33,-38),(-32,-26),(-39,-26)), .7, 3); s.piece(T((41,-38),(33,-38),(32,-26),(39,-26)), .7, 3); s.piece(T((-39,-28),(39,-28),(38,-22),(-38,-22)), .68, 3)
    for k in (-1, 1): s.piece(rond(*q(k*15, -6), 11.5), .95, 4); s.creux(rond(*q(k*15, -6), 8), .02); s.ton[tube([q(k*15-4, -10), q(k*15+4, -2)], 2.2)] = .9; s.ton[tube([q(k*15+4, -10), q(k*15-4, -2)], 2.2)] = .9
    s.creux(T((-13,14),(15,10),(17,17),(9,24),(-8,24)), .03); [s.piece(T((x-3,12.5-x*.1),(x+3,12-x*.1),(x,18)), .7, 2) for x in (-7, 3, 11)]
    lx, ly = q(39, -36)
    # étiquettes : une ardoise chacun
    for x, y, t, ch in ((54,66,'a',0),(312,206,'b',0)): s.piece(rect(x-10, y-11, x+10, y+11), .12, 2, plat=2, trait=2.6); s.rivet(x, y-8, 1.2)
    s.chaine([(64,72),(74,78)], .6, pas=4, r=1.8); s.chaine([(302,204),(290,208)], .6, pas=4, r=1.8)
    # moules vides, au premier plan
    s.piece([(8,sol),(12,sol-14),(56,sol-14),(60,sol)], .42, 5, dur=True); s.creux(rect(18, sol-14, 50, sol-9), .04); pass
    s.dur[sol-9:sol, 18:50] = 1
    # étiquettes et héros viennent par-dessus ; le métal, lui, coule
    def pre(z): z.m[191:201, 223:281] = np.where(z.m[191:201, 223:281] == 0, 2, z.m[191:201, 223:281]); z.t[191:201, 223:281] = np.where(z.m[191:201, 223:281] == 2, 1.0, z.t[191:201, 223:281]); z.m[H-2:, :] = 4; z.m[199:200, 249:255] = 4; z.m[sol-1:sol, 372:380] = 4; z.m[sol-3:sol-1, 0:2] = 4
    def jets(l, i):
        l.jet(lx+3, ly+3, 2.42, -.2, .16, 1.06, 30, 0, 400); l.jet(252, 188, 0, -1.7, 2.6, .95, 1 if i % 2 else 0, 1, 60); l.jet(336, 126, 0, .5, .1, .8, 2, 1, 46)
    s.simule(jets, 170, .0030, pre)
    def finir(im):
        texte(im, 51, 58, 'a', '#b4d4da', 'titre'); texte(im, 309, 198, 'b', '#ffe878', 'titre'); duo(im, 318, sol, 344)
        interface(im, [[('let',O),(' a = ',C_),('String',B),('::from(',C_),('"fer"',J),(');',C_)],[('let',O),(' b = a;',C_)],[('println!',B),('(',C_),('"{a}"',J),(');',C_)]], 'Que répond le compilateur ?', ['fer','refusé : a est déplacé','une chaîne vide','fer fer'], 1, 9, 'Creuset Déplacé', (3, 4))
    return s, finir, dict(expo=1.25, lune=.86)
# ------------------------------------------------------------------ 2. LE BORROW CHECKER
def checker():
    s = Forge(VERDET); sol = 326; cx = 186
    s.ton[:] = .12; s.loin[:] = 1; s.nor[:] = (0, 0, 1); s.ton += (bruit(W, H, (24, 10), 8)-.5)*.10
    # mur du registre : casiers, chaque outil prêté laisse un crochet vide
    for j in range(5):
        for i in range(17):
            x, y = 8+i*38, 40+j*54; s.piece(rect(x, y, x+34, y+48), .22, 3, plat=2, loin=.85); s.creux(rect(x+3, y+3, x+31, y+45), .10); s.loin[y:y+48, x:x+34] = .85
            k = (i*7+j*5) % 6; s.piece(rond(x+17, y+7, 1.6), .5, 2, loin=.8)
            if k in (0, 3): s.piece(rect(x+15, y+9, x+19, y+38), .34, 2, loin=.8); s.piece(rect(x+9, y+28, x+25, y+38), .38, 3, loin=.8)
            elif k == 1: s.piece(tube(courbe((x+13,y+10),(x+20,y+24),(x+12,y+40)), 3), .36, 2, loin=.8); s.piece(tube(courbe((x+21,y+10),(x+14,y+24),(x+22,y+40)), 3), .36, 2, loin=.8)
            elif k == 4: s.piece([(x+17,y+9),(x+25,y+18),(x+25,y+32),(x+9,y+32),(x+9,y+18)], .24, 3, loin=.8); s.grave(x+17, y+25, '&', 1, .0, .04, False)
    for a in (0, 1): pass
    # sol
    s.piece(rect(-4, sol, W+4, H+4), .5, 6, plat=2, dur=True)
    for x in range(-20, W, 58): s.creux(rect(x, sol+2, x+1, sol+14), .08); s.rivet(x+5, sol+6); s.rivet(x+53, sol+6)
    s.creux(rect(0, sol+14, W, sol+16), .06); s.ton[sol+16:] *= .55
    M = lambda p, k: [(cx+k*x, y) for x, y in p]
    # bâti : deux jambes cintrées de marteau-pilon
    for k in (-1, 1):
        s.piece(M(courbe((44,112),(92,130),(112,190),(118,262),(140,sol))+courbe((92,sol),(84,262),(76,200),(62,160),(40,146)), k), .56, 14, dur=False)
        s.piece(M([(78,sol),(84,sol-12),(146,sol-12),(152,sol)], k), .62, 5, dur=True); [s.rivet(cx+k*x, sol-6, 2) for x in (92, 116, 138)]
        for x, y in ((78,140),(94,176),(101,214),(103,252),(110,288)): s.rivet(cx+k*x, y, 2.4)
        # glissières du mouton
        s.piece(rect(cx+k*30-4, 140, cx+k*30+4, 214), .44, 3)
        # trop-plein d'épaule : le métal s'en va par là
        s.piece(M([(90,112),(150,104),(152,116),(92,128)], k), .6, 5, dur=True); s.piece(M([(146,96),(153,96),(153,117),(147,117)], k), .64, 3, dur=False)
    # tête : cylindre à vapeur, casquette de contrôleur
    s.piece(rect(cx-62, 66, cx+62, 142), .6, 22); s.piece(rect(cx-67, 132, cx+67, 144), .66, 5); [s.rivet(cx+x, 138, 2) for x in range(-60, 61, 15)]
    for k in (-1, 1): s.piece(rect(*sorted((cx+k*62, cx+k*76))[:1], 86, max(cx+k*62, cx+k*76), 118), .55, 6); s.rivet(cx+k*69, 92, 2); s.rivet(cx+k*69, 112, 2)
    for k in (-1, 1):   # yeux : hublots, regard en biais
        s.piece(rond(cx+k*28, 92, 19), .72, 6); s.creux(rond(cx+k*28, 92, 14), .03); s.creux(rond(cx+k*28, 93, 10), .03, .66); s.creux(rect(cx+k*28-10, 80, cx+k*28+11, 88), .03); s.creux(rond(cx+k*28-3, 95, 3.6, 5), .02); s.creux(rect(cx+k*28+2, 90, cx+k*28+4, 92), .1, 1.)
        [s.rivet(cx+k*28+17*math.cos(a), 92+17*math.sin(a), 1.1) for a in (.3, 1.2, 2., 2.9)]
    # moustache : la bielle de commande
    for k in (-1, 1): s.piece(tube([(cx+k*u, v) for u, v in courbe((3,116),(22,113),(42,120),(56,132),(70,128))], [9, 12, 9, 4]), .82, 5)
    s.piece(rond(cx, 116, 7), .8, 5); s.rivet(cx, 116, 3, 1.)
    # casquette
    s.piece([(cx-66,66),(cx-60,40),(cx-34,33),(cx+34,33),(cx+60,40),(cx+66,66)], .5, 12); s.piece([(cx-74,76),(cx-66,62),(cx+66,62),(cx+74,76),(cx+40,81),(cx-40,81)], .74, 6); s.piece([(cx-15,40),(cx+15,40),(cx+15,54),(cx,61),(cx-15,54)], .88, 4); s.grave(cx, 49, '&', 1, 0, .04)
    # mouton et matrice : le tampon
    s.piece(rect(cx-22, 142, cx+22, 206), .66, 14); [s.piece(rect(cx-25, y, cx+25, y+6), .74, 3) for y in (150, 188)]
    s.piece([(cx-52,204),(cx+52,204),(cx+58,210),(cx+58,238),(cx+54,243),(cx-54,243),(cx-58,238),(cx-58,210)], .62, 7, dur=True); s.creux(rect(cx-50, 211, cx+50, 236), .10); s.grave(cx, 223, 'REFUSÉ', 2, .97, .05, False); s.piece(rect(cx-48, 243, cx+48, 249), .7, 3, dur=True)
    # enclume, et dessus la valeur v, chauffée à blanc : elle, on la possède
    s.piece([(cx-62,278),(cx-44,274),(cx+44,274),(cx+44,286),(cx+22,294),(cx+20,308),(cx+34,sol),(cx-34,sol),(cx-20,308),(cx-22,294),(cx-40,288)], .6, 9, dur=True)
    s.piece(rect(cx-25, 260, cx+25, 274), .8, 4, dur=True, chaud=.97)
    # bras : tuyaux articulés, pinces ; chacune tient un prêt, orange, enchaîné à v
    for k, (ex, ey), (hx_, hy), t in ((-1,(-132,204),(-120,246),'&v'),(1,(132,196),(116,238),'&mut')):
        s.piece(tube([(cx+k*98,150),(cx+ex,ey)], [18, 13]), .55, 7); s.piece(rond(cx+k*98, 150, 13), .66, 9); s.rivet(cx+k*98, 150, 4); s.piece(tube([(cx+ex,ey),(cx+hx_,hy)], [12, 10]), .55, 6); s.piece(rond(cx+ex, ey, 9), .66, 7); s.rivet(cx+ex, ey, 3)
        w = 15 if k < 0 else 21; x, y = cx+hx_, hy+22; s.chaine([(x-k*w*.8, y+7), (cx+k*78, 288+4), (cx+k*27, 268)], .75, .0, 5)
        s.piece(rect(x-w, y-9, x+w, y+9), .7, 4, chaud=.66); s.dur[int(y-9):int(y+9), int(x-w):int(x+w)] = 1; z = s.grave(x, y, t, 1, .0, .02, False); s.fige = getattr(s, 'fige', [])+[z]
        for u in (-1, 1): s.piece(forme((x+u*3,y-22),(x+u*(w*.8),y-18),(x+u*(w+3),y-6),(x+u*(w-4),y-3),(x+u*(w-7),y-9),(x+u*4,y-14)), .8, 4)
    def pre(z): z.m[H-2:, :] = 4; z.m[sol-2:sol, 0:3] = 4; z.m[sol-2:sol, 372:378] = 4; z.m[sol-1, 30:32] = 4; z.m[sol-1, 340:342] = 4
    def jets(l, i):
        for k in (-1, 1): l.jet(cx+k*155, 112, k*.03, .3, .07, 1.0, 15, 0, 500)
        if i % 9 < 2: l.jet(cx-26, 258, -1.6, -1.4, 2.2, .98, 5, 1, 60); l.jet(cx+26, 258, 1.6, -1.4, 2.2, .98, 5, 1, 60)
        l.jet(cx+40*math.sin(i*2.1), 249, 0, .2, .5, .9, 1, 1, 30)
    s.simule(jets, 190, .0040, pre)
    def finir(im):
        for z in s.fige: im[nd.binary_dilation(z) & ~z] = CHAUD[5]; im[z] = hx('#1c0c10')
        x, y = cx, 267; lettre_(im, x, y, 'v', '#5c0f12'); duo(im, cx-64, sol, cx+46)
        interface(im, [[('let mut',O),(' v = ',C_),('vec!',B),('[1, 2];',C_)],[('let',O),(' r = ',C_),('&',J),('v;',C_)],[('v.',C_),('push',B),('(3);',C_)],[('println!',B),('(',C_),('"{r:?}"',J),(');',C_)]], 'Que répond le compilateur ?', ['[1, 2, 3]','[1, 2]','il panique, ligne 3','refusé : v est prêté'], 3, 7, 'Le Borrow Checker', (5, 6), 5)
    return s, finir, dict(expo=1.1, lune=.72, dirl=(-.45, -.8, .5))
def lettre_(im, x, y, t, c): texte(im, x-3, y-8, t, c, 'titre')
def rendre(nom, sortie, n=0):
    s, finir, k = globals()[nom](); im = s.image(**k); finir(im); sauver(im, sortie)
    if n:
        L = []
        for _ in range(n): [s.avance() for _ in range(2)]; im = s.image(**k); finir(im); L.append(Image.fromarray((np.clip(im, 0, 1)*255).astype('uint8')).resize((W*2, H*2), Image.NEAREST))
        pal = L[0].quantize(128, dither=Image.Dither.NONE); L = [i.quantize(palette=pal, dither=Image.Dither.NONE) for i in L]; L[0].save(sortie[:-4]+'.gif', save_all=True, append_images=L[1:], duration=70, loop=0, optimize=False)
if __name__ == '__main__': rendre(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 0)
