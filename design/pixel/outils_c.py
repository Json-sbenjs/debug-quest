"""Abysses : rampes des zones 3 à 8 et corps communs (crabe, globe, dents, étiquettes, décor)."""
from sprites_c import *
from sprites_c2 import RECIF, CITRON, LILAS
_r = lambda s: [hx('#'+c) for c in s.split()]
EPAVE = _r('03040c 0a1024 18203a 343850 6a5048 b0743c ecbc58 fff2c0')
VARECH = _r('020604 061408 0d2c12 1a4c1c 3a7820 7cac28 c8e054 fafcc4')
TAS = _r('04020a 0e0620 20103e 3c1c68 6830a0 a454d0 dc94f0 fce8ff')
CITE = _r('03050a 0a101c 162234 2a3e58 4a6a88 80a0b8 bcd8e0 f4ffff')
BRAISE = _r('050203 16060a 340a10 681610 ac320e ec6e14 ffb83c fff4c0')
FOSSE = _r('010103 05050a 0c0c16 1a1a2a 34384c 5c7084 9cc0cc f0ffff')
ACIER = _r('04060c 101828 24344c 3c5878 6488a8 98bcd0 d0ecf0 ffffff')
SPECTRE = _r('020a0c 06242a 0c4848 147c70 24b89c 60ecc4 b4ffe4 ffffff')
EMER = _r('020a06 06281a 0a4c2c 128444 28bc58 74ec7c c4ffb0 ffffff')
CYA, RO, VI = '#3af0f0', '#ff4a9c', '#c8baff'
def mot(im, x, y, t, c='#ffffff', k=2): lettre(im, x, y, t, c, k, NOIR)
def pancarte(im, x, y, t, c=OJ, k=1, w=None):
    w = w or len(t)*7*k/2+5; h = 7*k+1; R(im, x-w-1, y-h-1, x+w+1, y+h+1, c); R(im, x-w+1, y-h+1, x+w-1, y+h-1, NOIR); lettre(im, x, y, t, c, k)
def pointille(im, p, c, f=0, e=2): im[bord(mk(p), e) & (((X+Y+f) % 8) < 5)] = hx(c)
def rect(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def gueule(im, x, y, w, h, n, c='#fff0e0', bas=True):
    F(im, [(x-w, y), (x+w, y), (x+w*.72, y+h), (x-w*.72, y+h)], NOIR); p = 2*w/n
    for i in range(n): a = x-w+p*(i+.5); F(im, [(a-p*.42, y), (a+p*.42, y), (a, y+h*.55)], c)
    if bas:
        for i in range(n-1): a = x-w*.7+1.4*w*(i+.5)/(n-1); F(im, [(a-p*.3, y+h), (a+p*.3, y+h), (a, y+h*.6)], c)
def sur(a, b):
    """b par-dessus a, tous deux (couleur, opacité)."""
    c = a[0].copy(); h = b[1] > 0; c[h] = b[0][h]; return c, np.where(h, np.maximum(b[1], np.where(a[1] > 0, .9, 0)), a[1])
def colere(im, x, y, r, k, c=OJ, clos=False):
    F(im, [(x-k*(r+3), y+r*.1), (x+k*(r+5), y-r*1.15), (x+k*(r+5), y+r*.7), (x-k*r*.2, y+r)], NOIR)
    if not clos: F(im, [(x-k*r*.75, y+r*.1), (x+k*(r+1), y-r*.75), (x+k*(r+1), y+r*.4), (x, y+r*.62)], c); F(im, [(x+k*r*.2-1.5, y-r*.4), (x+k*r*.2+1.5, y-r*.45), (x+k*r*.2+1.5, y+r*.5), (x+k*r*.2-1.5, y+r*.5)], NOIR)
def crabe(L, x, y, ph, g, d, sol=300):
    """g, d : (dx, dy, taille, ouverture) des deux pinces."""
    for k in (-1, 1):
        for i in range(3): a = 4*math.sin(ph+i*2.1+(k > 0)*3); p = [(x+k*(34+i*8), y+20), (x+k*(64+i*13), y+8-i*3+a*.6), (x+k*(72+i*15+a*.5), sol-i*3)]; m = L.pose(tube(p, [8, 6, 2]), .4); L.pose(bord(m), .75)
    for k, (dx, dy, r, o) in ((-1, g), (1, d)):
        x0, y0 = x+dx, y+dy; L.pose(tube(courbe((x+k*42, y-2), (x+k*68, y-10), (x0, y0+r*.9)), 11), .45)
        L.corps(forme((x0-r*.8,y0+r), (x0-r*1.05,y0), (x0-r*.95-o*.4,y0-r*1.3), (x0-r*.1-o*.3,y0-r*1.8), (x0-r*.15,y0-r*.6), (x0+r*.15,y0-r*.6), (x0+r*.1+o*.3,y0-r*1.8), (x0+r*.95+o*.4,y0-r*1.3), (x0+r*1.05,y0), (x0+r*.8,y0+r)), .3, 1., 7, .32)
    L.corps(forme((x-60,y), (x-42,y-32), (x,y-42), (x+42,y-32), (x+60,y), (x+44,y+28), (x,y+37), (x-44,y+28)), .28, 1., 9, .32, plus=.14*(np.hypot(X-x, (Y-y-34)*1.3) % 13 < 1.6)+.12*(bruit(W, H, 5, 7, 2) > .62))
def globe(L, x, y, r, n, ph, pic=20):
    for i in range(n):
        a = T2*i/n+.1; q = r+pic*(.8+.2*math.sin(ph+i*2)); u = lambda t, z: (x+math.cos(t)*z, y+math.sin(t)*z*.94); m = L.pose([u(a-.1, r-4), u(a, q), u(a+.1, r-4)], .7); L.pose(rond(*u(a, q), 1.6), 1.)
    for k in (-1, 1): L.corps(forme((x+k*(r-4), y-12), (x+k*(r+28), y-24+4*math.sin(ph*2)), (x+k*(r+30), y+12+4*math.sin(ph*2)), (x+k*(r-4), y+10)), .35, .95, 4, .3, plus=.2*(np.sin(Y*.9) > .5))
    return L.corps(rond(x, y, r, r*.94), .27, 1., 10, .36, plus=.14*(np.hypot((X-x) % 12-6, (Y-y) % 12-6) < 1.7)*(Y < y+r*.2))
# ---- décors
class Mat:
    """Carte de matière : 0 = eau. On y dessine ce que la lampe révélera."""
    def __init__(s, f): s.m = np.zeros((H, W)); s.f = f; s.ph = T2*f/4; s.r = random.Random(5)
    def roche(s, p, v=.8, k=.36): m = mk(p); s.m[m] = v*k; s.m[bord(m)] = v*1.3; return m
    def pose(s, p, v): m = mk(p); s.m[m] = v; return m
    def sable(s, y=318, v=.9, motif=True):
        m = Y > y+4*np.sin(X*.02+1)+2*np.sin(X*.09); s.m[m] = .24
        if motif: s.m[m & (np.sin((Y-y)*.75+2.4*np.sin(X*.035)) > .72)] = .5
        s.m[bord(m)] = v; return m
def scene(ramp, dessine, lampes, haut=.2, base=.05, rayons=0, amb=.14, apres=None, houle=.48):
    o = []
    for f in range(4):
        M = Mat(f); dessine(M); lum = np.zeros((H, W))
        for i, (x, y, r, k) in enumerate(lampes): lum = np.maximum(lum, k*(1+.08*math.sin(M.ph+i*1.7))*np.clip(1-np.hypot(X-x, (Y-y)*.9)/r, 0, 1)**1.15)
        ray = sum(np.clip(1-np.abs(X-(a+Y*.26+6*math.sin(M.ph+a)))/(w+Y*.07), 0, 1) for a, w in ((60,16),(150,10),(260,22),(380,12),(500,18)))*np.clip(1-Y/310, 0, 1)*rayons
        eau = (np.clip(1-Y/210, 0, 1)*haut+base+lum*.2+ray)*(1-houle/2+houle*bruit(W, H, (44, 16), 4)); im = tons(np.where(M.m > 0, np.maximum(M.m*(lum*1.05+amb), .02), eau), ramp)
        if apres: apres(im, M, lum)
        o.append(np.clip(im, 0, 1))
    return o
def lampe(im, x, y, c, r=14, k=.5): g = np.exp(-((X-x)**2+(Y-y)**2)/(2*r*r)); im += np.where(g > TR*.9, g*k, 0)[..., None]*hx(c)
