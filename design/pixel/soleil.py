"""Cartouche Python : trois écrans d'essai. Arco pour le décor et les personnages (plein jour, aplats, aucun contour noir),
Primal Planet pour le boss (bête géante presque en silhouette devant un ciel saturé), Everdeep Aurora pour la carte (trait clair, 4 couleurs par zone).
Usage : soleil.py combat|boss|carte sortie.png [nombre d'images pour le .gif]"""
from ecrans2 import *
rd = random.Random
def rect(x0, y0, x1, y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def pal(s): return np.array([hx('#'+c) for c in s.split()])
def relief(im, m, tons, r=14, lum=(-.55, -.75, .45), seed=1, g=.16, biais=0.):
    """Volume en aplats : la lumière choisit l'un des tons, les frontières sont en petites dents horizontales."""
    m = mk(m)
    if not m.any(): return m
    d = nd.distance_transform_edt(m); t = np.clip(d/r, 0, 1); z = nd.gaussian_filter(np.sqrt(1-(1-t)**2)*r, 1.2); gy, gx = np.gradient(z)
    n = np.dstack([-gx, -gy, np.full((H, W), .7)]); n /= np.linalg.norm(n, axis=2, keepdims=True); l = np.array(lum)/np.linalg.norm(lum)
    v = np.clip((n@l)*.72+.2+biais+(bruit(W, H, (7, 2), seed, 2)-.5)*g*2, 0, .999); im[m] = tons[(v*len(tons)).astype(int)][m]; return m
def marches(x0, x1, pts):
    """Profil en escalier : liste (x de début, y)."""
    y = np.zeros(W)
    for x, v in pts: y[max(0, x):] = v
    return y
def falaise(im, prof, base, haut, tons, ombre, seed, larg=(5, 15), herbe=None):
    """Paroi en facettes verticales, dessus éclairé, chaque marche jette une ombre de couleur."""
    r = rd(seed); x = 0; ton = np.zeros((H, W), int); fis = np.zeros((H, W), bool)
    while x < W:
        w = r.randint(*larg); y = 0
        while y < H: h = r.randint(16, 60); ton[y:y+h, x:x+w] = r.choice((0, 1, 1, 1, 2)); fis[y:y+1, x:x+w] = r.random() < .6; y += h
        x += w
    dent = (bruit(W, H, (6, 2), seed, 2)-.5)*5; col = np.clip((X+dent).astype(int), 0, W-1); ton = ton[Y, col]
    p = prof[None, :]; m = (Y >= p) & (Y < base); im[m] = tons[ton][m]; im[m & fis] = tons[0]
    d = np.diff(prof, append=prof[-1]); bords = [i for i in range(W) if d[i] > 6]
    for i in bords:                                       # côté droit de la marche : dans l'ombre
        larg_ = 12+dent; o = (X <= i) & (X > i-larg_) & (Y > prof[i]+5) & (Y < base); im[o] = ombre[ton][o]
        o = (X > i) & (X < i+26-(Y-prof[min(W-1, i+1)])*1.6) & (Y >= prof[min(W-1, i+1)]) & (Y < prof[min(W-1, i+1)]+16); im[o] = ombre[1]
    t = m & (Y < p+haut[1]+dent*.6); im[t] = haut[0][0]; im[m & (Y < p+2)] = haut[0][1]; return m
def touffe(im, x, y, cols, seed, h=9, n=9, vent=0.):
    r = rd(seed)
    for i in range(n):
        a = (i-(n-1)/2)/n*1.9+r.uniform(-.1, .1); L = h*r.uniform(.6, 1.1); c = hx(cols[min(len(cols)-1, int((i/n)*len(cols)))])
        for k in range(int(L)):
            u = int(round(x+math.sin(a)*k*(.5+k/L*.6)+vent*(k/L)**2)); v = int(round(y-math.cos(a*.8)*k))
            if 0 <= u < W and 0 <= v < H: im[v, u] = c
def arbre(im, x, y, h, feuil, tronc, seed):
    r = rd(seed); F(im, tube([(x, y), (x+2, y-h*.5), (x-1, y-h*.8)], [4, 3, 2]), tronc)
    for dx, dy, q in ((-.25, -.72, .22), (.26, -.78, .2), (0, -.95, .27)): relief(im, forme(*[(x+dx*h+math.cos(a)*h*q*r.uniform(.8, 1.15)*1.25, y+dy*h+math.sin(a)*h*q*.7) for a in np.arange(0, 6.2, .8)]), feuil, h*.16, seed=seed)
def nuage(im, x, y, w, cols, seed):
    r = rd(seed)
    for k in range(int(w/7)):
        a = x+r.uniform(-.5, .5)*w; l = r.uniform(.12, .4)*w; j = int(y+r.gauss(0, 3.2)); R(im, a-l/2, j, a+l/2, j+r.choice((1, 2, 2, 3)), cols[0 if j < y else -1])
# ------------------------------------------------------------ interface : panneaux bleu pétrole, choix en bulle blanche
class T_: pass
JOUR = T_(); JOUR.f, JOUR.b, JOUR.l, JOUR.n, JOUR.sec = '#1b4654', '#12323e', '#48d8dc', '#0c1a22', '#7fb0b4'
SOIR = T_(); SOIR.f, SOIR.b, SOIR.l, SOIR.n, SOIR.sec = '#1c1836', '#141028', '#f28a1c', '#08060f', '#8a80b4'
BL, K_, ST, FN, NB = '#ffffff', '#ff9a5c', '#ffd873', '#6fe4e0', '#c8f07a'
def boite(im, x0, y0, x1, y1, t, choisi=False):
    R(im, x0+1, y0-1, x1-1, y1+3, t.n); R(im, x0-1, y0+1, x1+1, y1+1, t.n); R(im, x0, y0, x1, y1, BL if choisi else t.f)
    if choisi: R(im, x0, y1-2, x1, y1, '#b8c8cc')
    else: R(im, x0, y1-5, x1, y1-2, t.b); R(im, x0, y1-2, x1, y1, t.l); R(im, x0, y1-5, x0+1, y1, t.l); R(im, x1-1, y1-5, x1, y1, t.l)
def interface(im, code, q, reps, sel, pv, foe, reste, t, nv=1):
    x0, x1 = 376, 628; hc = 26+len(code)*16; boite(im, x0, 46, x1, 46+hc, t); R(im, x0, 46, x1, 62, t.b); texte(im, x0+10, 46, 'main.py', BL, 'titre')
    for i, ln in enumerate(code):
        y = 64+i*16; texte(im, x0+9, y, str(i+1), t.sec); x = x0+28
        for s, c in ln:
            if s.strip() == '':                                  # les espaces comptent : un point chacun
                for k in range(len(s)): R(im, x+k*7+3, y+8, x+k*7+4, y+9, t.sec)
                x += 7*len(s)
            else: x += texte(im, x, y, s, c)
    y = 46+hc+7; boite(im, x0, y, x1, y+22, t, True); texte(im, x0+10, y+2, q, '#14262e', 'titre'); [R(im, x0-1-k, y+8+k//2, x0+1, y+14-k//2, BL) for k in range(7)]; y += 30
    for i, r in enumerate(reps):
        on = i == sel; a = x0-8 if on else x0+6; boite(im, a, y, x1, y+28, t, on)
        texte(im, a+9, y+5, '>' if on else 'ABCD'[i], '#d8402c' if on else t.l, 'titre'); texte(im, a+26, y+5, r, '#14262e' if on else BL, 'titre' if on else 'mono'); y += 34
    R(im, 11, 5, 37, 31, t.n); R(im, 12, 6, 36, 30, BL); R(im, 14, 8, 34, 28, '#e8a24c'); sprite(im, 16, 9, TETE, CP)
    texte(im, 44, 1, 'Benj', BL, 'titre', ombre=t.n); texte(im, 82, 1, f'NV {nv}', ST, ombre=t.n); R(im, 43, 19, 165, 30, t.n); R(im, 44, 20, 164, 29, BL)
    for i in range(12): R(im, 45+i*10, 21, 54+i*10, 28, '#e8402c' if i < pv else '#5a2a2c'); R(im, 47+i*10, 23, 50+i*10, 25, '#ff9a80' if i < pv else '#5a2a2c')
    texte(im, 170, 15, f'{pv*10}/120', BL, ombre=t.n); texte(im, 626, 3, foe, BL, 'titre', ombre=t.n, ancre='r'); n = reste[1]
    for i in range(n): a = 626-13*(n-i); R(im, a-1, 23, a+12, 34, t.n); R(im, a, 24, a+11, 33, BL); R(im, a+1, 25, a+10, 32, '#f0a020' if i < reste[0] else '#4a3a34')
TETE = ['.....hhhhh......','...hhhhhhhhh....','..hhhhhhhhhhh...','..hhhhhhhhhhh...','.hhhhsssshhhh...','.hhssssssssh....','.hhskksskksh....','.hsskWsskWss....','..ssssssssss....','..sssssmssss....','..sssssssss.....','...ssskkss......','....sssss.......','..rrrrrrrrr.....','.rrRRRrrrrrr....','.lllrrrrrlll....','llllllllllll....','llllllllllll....','llllllllllll....']
HEROS = ['...hhhhh....','..hhhhhhh...','..hhssssh...','..hsskskh...','...sssss....','..rrrrrr....','.rrRrrrr....','r.lllllll...','r.llLllll.i.','..llLllls.i.','..slLlll..i.','...lllll..i.','...bbbbb..i.','...pp.pp....','...pp.pp....','...kk.kkk...']
CP = dict(h='#5a2c1c', s='#e8a070', k='#20141c', r='#e03a2c', R='#ff7a5c', l='#2a86b0', L='#4cb4d0', b='#ead8a8', p='#4a3a5a', i='#f4f0d8', W='#ffffff', m='#c87850')
MANG = ['..ff.ff.....','..fffff.....','.ffkfkff....','.ffffffn....','..fcccc.....','..ffcf......','.fffccf.....','.ffccccf....','.ffccccf...t','.ffcccff..tt','..ffcff..tt.','..fffffttt..','..ff.ff.....']
CM = dict(f='#a8683c', c='#f0cc94', k='#20141c', n='#5a2c1c', t='#8a4e2c')
def duo(im, x, sol, cx, om):
    for a, w in ((x+1, 15), (cx+1, 14)): R(im, a, sol, a+w, sol+1, om); R(im, a+2, sol+1, a+w+3, sol+2, om)
    sprite(im, x, sol-16, HEROS, CP); sprite(im, cx, sol-13, MANG, CM)
# ------------------------------------------------------------ 1. COMBAT : une tranche de la bête est décalée d'une espace
def terrasses():
    im = np.zeros((H, W, 3)); ciel = pal('5cb4dc 74c2e0 8ed0e4 aadce4 c8e8e0 e4eeda f6f0d4'); b = (bruit(W, H, (150, 5), 4, 2)-.5)*16; k = np.clip((Y+b)/196*7, 0, 6.99).astype(int); im[:] = ciel[k]
    for x, y, w, s in ((250,52,150,1),(60,84,120,2),(420,34,170,3),(330,104,170,4),(560,120,190,5),(200,128,130,6)): nuage(im, x, y, w, ['#fffdf0', '#e2eeea'], s)
    # montagnes au loin, bleuies par l'air
    for base, amp, pas, sd, tons in ((176, 66, 70, 5, pal('88a8c4 a0bccc b8ccd0')), (196, 52, 44, 11, pal('6c8cac 84a4b8 a4bcc0'))):
        c = base-np.abs(bruit(W, 1, (pas, 1), sd, 3)[0]-.35)*amp*1.9; m = Y > c[None]; v = bruit(W, H, (13, 22), sd+1, 2); g = np.gradient(nd.gaussian_filter1d(c, 3))[None]*.5; im[m] = tons[np.clip(((v-.5)*3+1.3-g*2).astype(int), 0, 2)][m]
    # plaine : bandes d'ocre et de vert, une rivière
    m = Y > 200+bruit(W, 1, (60, 1), 8)[0][None]*7; pl = pal('b89a5c d0ac60 e4bc6c f0cc80'); n = bruit(W, H, (60, 4), 9, 3); im[m] = pl[np.clip((n*5.4-.7).astype(int), 0, 3)][m]
    riv = m & (np.abs(Y-216-np.sin(X/38)*3-(X-300)*.03) < 2.2) & (X > 250); im[riv] = hx('#8cc8d4'); touches(im, riv, '#e4f4ec', 30, 2, (6, 18))
    for i in range(46):
        r = rd(i); x, y = r.randrange(210, 640), r.randrange(206, 246); s = 2+(y-200)*.09; relief(im, rond(x, y, s*1.7, s), pal('6c7c3c 88984a a8b058'), 3, seed=i); R(im, x-s, y+s-1, x+s*2.2, y+s, '#a88a58')
    # la montagne en terrasses : chaque marche descend d'un cran et avance de quatre
    p2 = marches(0, W, [(0, 60), (52, 92), (112, 124), (176, 156), (238, 186), (290, 212), (330, 400)]); falaise(im, p2, 262, (pal('e4cc84 faeab0'), 5), pal('dc9c80 e8b090 f2c4a0'), pal('a87c90 b48894 c0949a'), 6)
    for x, y, s in ((20,60,1),(38,60,2),(76,92,3),(134,124,4),(156,124,5),(206,156,6),(258,186,7),(312,212,8)): arbre(im, x, y+1, 15+s % 3*4, pal('3c6a44 548848 7ca850 a8c464'), '#6a4038', s)
    # deuxième gradin, plus près
    p1 = marches(0, W, [(0, 206), (44, 232), (92, 256), (134, 400)]); falaise(im, p1, 300, (pal('a8b04c dcd470'), 6), pal('cc7c5c dc9068 eaa67c'), pal('8c5870 9a6474 a8707c'), 9, (7, 19))
    # sol de l'arène
    bo = 270+bruit(W, 1, (80, 1), 3)[0]*10; m = Y > bo[None]; so = pal('cc8c4c e0a458 ecb868 f6cc80'); n = bruit(W, H, (52, 5), 21, 3)+(Y-300)*-.0016; im[m] = so[np.clip((n*5.6-.9).astype(int), 0, 3)][m]; im[m & (Y < bo[None]+2)] = hx('#fae09c')
    touches(im, m, '#c07c44', 90, 5, (4, 14)); touches(im, m, '#fbe2a4', 80, 6, (3, 11))
    he = m & (bruit(W, H, (46, 7), 31, 3) > .60); im[he] = hx('#a8aa4c'); touches(im, he, '#c8c45c', 160, 8, (3, 9)); touches(im, he, '#84903c', 120, 9, (3, 8))
    for x, y, w, s in ((24,300,24,1),(352,286,16,2),(608,330,34,3),(566,342,22,4),(6,352,30,5)):
        R(im, x-w*.7, y, x+w*1.25, y+3, '#b47448'); relief(im, [(x-w*.8,y+2),(x-w*.6,y-w*.45),(x-w*.1,y-w*.75),(x+w*.45,y-w*.6),(x+w*.85,y+2)], pal('8a5a68 b08078 d0a890 ecd0a8'), w*.45, seed=s)
    return im
COUPES = ((-112, 0), (-74, 1), (-44, 0))
def bouquetin(cx, sol, dec, tete=0, patte=0):
    """dec : décalage en pixels de la tranche du milieu (une espace = 14 pixels affichés, 7 dans le code)."""
    im = np.zeros((H, W, 3)); tot = np.zeros((H, W), bool); q = lambda *p: [(cx+x*.91, sol+y*.91) for x, y in p]; e = lambda *w: [a*.91 for a in w]
    P = pal('4c2440 74303c a04434 c8643c ec9c5c'); L = pal('3a1c38 4c2440 62303e'); C = pal('4a4668 6c6c88 98a0a8 ccd0c4'); V = pal('d0a08c ecccaa fcecd0'); th = tete
    def z(m, t, r=14, s=1, **k): nonlocal tot; m = relief(im, m, t, r, seed=s, **k); tot |= m; return m
    for p, w in (([(24,-62),(30,-34),(24,-18),(27,0)], (15, 8, 6, 7)), ([(-26,-64),(-32,-38),(-19,-20),(-23,0)], (22, 10, 6, 7))): z(tube(q(*p), e(*w)), L, 6)
    z(tube(q((-48,-84),(-60,-88),(-64,-78)), e(8, 6, 3)), P, 4)
    z(tube(q((-38,-66),(-47,-38),(-34,-20),(-38,0)), e(26, 12, 7, 8)), P, 9, 2)
    z(forme(*q((-48,-90),(-20,-96),(16,-100),(44,-94),(52,-74),(38,-52),(0,-47),(-36,-51),(-55,-68))), P, 24, 3)
    z(tube(q((38,-66),(42-patte,-36),(37-patte,-18),(40-patte,-patte*.4)), e(20, 10, 7, 8)), P, 8, 4)
    b = mk(forme(*q((-34,-56),(0,-55),(36,-58),(28,-49),(0,-45),(-30,-48)))); z(b, V, 6, 5)
    z(tube(q((36,-82),(52,-104),(62+th,-122)), e(40, 30, 21)), P, 14, 6); z(tube(q((52,-76),(62,-96),(70+th,-110)), e(9, 10, 7)), V, 5, 7)
    z(tube(q((64+th,-133),(60+th,-160),(34,-174),(6,-164),(-8,-140)), e(9, 9, 7, 5, 2)), C[:3], 4, 8)
    z(forme(*q((52+th,-132),(64+th,-139),(80+th,-130),(94+th,-114),(92+th,-106),(78+th,-106),(60+th,-111))), P, 11, 9)
    z(forme(*q((82+th,-116),(94+th,-114),(92+th,-106),(80+th,-106))), V, 4, 10); z(q((74+th,-107),(83+th,-107),(76+th,-88)), V, 4, 11); z(q((58+th,-128),(40+th,-130),(47+th,-119)), P, 4, 12)
    co = tube(q((60+th,-134),(52+th,-164),(24,-180),(-6,-170),(-20,-142)), e(12, 12, 10, 7, 2)); z(co, C, 5, 13)
    cr = courbe(*q((60+th,-134),(52+th,-164),(24,-180),(-6,-170),(-20,-142)))
    for i in range(2, len(cr)-6, 3): (a, b_), (c, d) = cr[i], cr[i+1]; l = math.hypot(c-a, d-b_) or 1; im[mk(tube([(a+(d-b_)/l*6, b_-(c-a)/l*6), (a-(d-b_)/l*6, b_+(c-a)/l*6)], 1.6)) & co] = C[0]
    (ex, ey), = q((73+th, -124)); R(im, ex-2, ey-1, ex+3, ey+2, '#fcecd0'); R(im, ex, ey-1, ex+2, ey+2, '#20141c')
    for x in (27, -23, 40-patte, -38): (a, b_), = q((x, 0)); s_ = (Y > b_-5) & (np.abs(X-a) < 7) & tot; im[s_] = hx('#4a3048')
    # les tranches : celle du milieu a une espace de trop
    out = np.zeros_like(im); om = np.zeros_like(tot); lim = [0]+[int(sol+y*.91) for y, _ in COUPES]+[H]
    for i in range(4):
        d = dec if i == 1 else 0; a, b_ = lim[i], lim[i+1]; out[a:b_] = np.roll(im[a:b_], d, 1); om[a:b_] = np.roll(tot[a:b_], d, 1)
    if dec:
        for i in (1, 2): y = lim[i]; r_ = om[y-1] | om[y]; out[y-1:y+1, r_] = hx('#3ce0e4'); om[y-1:y+1, r_] = 1
        a, b_ = lim[1], lim[2]; tr = tot & ~om; tr[:a] = 0; tr[b_:] = 0; g = tr & ((X+Y) % 3 == 0); out[g] = hx('#3ce0e4'); om |= g
    return out, om
def combat(i, fond={}):
    if 'f' not in fond: fond['f'] = terrasses()
    im = fond['f'].copy(); t = i % 12; dec = (0, 0, 0, 5, 14, 13, 14, 14, 14, 14, 7, 2)[t]; cx, sol = 166, 322
    if i < 0: dec = 14
    o = ((X-cx-14)/88)**2+((Y-sol-1)/7)**2 < 1; im[o] = hx('#a4684c'); b, m = bouquetin(cx, sol, dec, (0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0)[t], 0); im[m] = b[m]
    if dec > 2:
        for k in range(9): r = rd(k+40); x, y = cx+62+r.randrange(26)+(t % 4), sol-104+r.randrange(34); R(im, x, y, x+2, y+2, r.choice(['#3ce0e4', '#ffffff']))
    v = math.sin(i*math.pi/3)*2
    for x, y, h, s in ((40,322,12,1),(58,330,9,2),(288,300,9,3),(300,344,13,4),(96,348,14,5),(232,350,11,6),(362,338,12,7),(470,334,12,8),(536,350,14,9),(12,330,10,10),(420,350,10,11)): R(im, x-5, y, x+9, y+1, '#b47c4c'); touffe(im, x, y, ['#6c8440', '#8ca048', '#b8bc58', '#dcd878'], s, h, 11, v)
    duo(im, 306, 330, 336, '#a4684c')
    interface(im, [[('for', K_), (' i ', BL), ('in', K_), (' range', FN), ('(', BL), ('2', NB), ('):', BL)], [('    ', 0), ('print', FN), ('(i)', BL)], [('     ', 0), ('print', FN), ('(', BL), ('"fin"', ST), (')', BL)]], 'Que répond Python ?', ['0 1 fin', 'IndentationError', '0 fin 1 fin', 'NameError'], 1, 9, 'Bouquetin Décalé', (2, 3), JOUR); return im
# ------------------------------------------------------------ 2. BOSS : le ventre par défaut n'est jamais vidé
def dents(y0, amp, seed, h=16, dens=1.):
    """Lisière de feuilles noires : des lames de tailles diverses."""
    r = rd(seed); c = y0+(bruit(W, 1, (50, 1), seed, 2)[0]-.5)*amp
    for _ in range(int(150*dens)):
        x = r.randrange(W); L = r.uniform(.4, 1)*h; p = r.uniform(-.8, .8)
        for k in range(int(L)): u = int(x+p*k); w = max(0, int((1-k/L)*3)); s = slice(max(0, u-w), max(0, u+w+1)); c[s] = np.minimum(c[s], c[min(W-1, max(0, x))]*0+y0-k+2)
    return c
def soir():
    im = np.zeros((H, W, 3)); ci = pal('f27a10 f89414 ffae1c ffc432 ffd850 ffe878'); b = (bruit(W, H, (170, 4), 14, 2)-.5)*40; im[:] = ci[np.clip((Y+b)/240*6, 0, 5.99).astype(int)]
    d = np.hypot(X-262, Y-112); im[d < 66] = hx('#fff6cc'); im[(d < 66) & (Y > 128) & (((Y-128) % 9) < (Y-126)/9)] = hx('#ffd850')
    for x, y, w, s in ((90,52,190,1),(330,78,150,2),(560,60,190,3),(470,150,200,4),(40,140,150,5),(330,168,120,6)): nuage(im, x, y, w, ['#e8650c', '#ffdc64'], s)
    p = marches(0, W, [(0, 142), (34, 160), (74, 180), (330, 216), (380, 200), (430, 184), (520, 168), (590, 150)]); m = Y > p[None]+(bruit(W, H, (8, 8), 3)-.5)*4; im[m] = hx('#c4480e'); im[m & (Y < p[None]+3)] = hx('#e8700f'); touches(im, m, '#a83a10', 200, 4, (4, 18))
    for y0, a, s, h, c in ((236, 14, 3, 14, '#8a2c12'), (264, 12, 5, 20, '#4c1a18'), (296, 12, 8, 26, '#241018')): im[Y > dents(y0, a, s, h)[None]] = hx(c)
    return im
def chiffre(im, x, y, t, c, k=2):
    f = police('mono', 11); g = Image.new('1', (30, 20)); d = ImageDraw.Draw(g); d.fontmode = '1'; d.text((2, 0), t, fill=1, font=f); a = np.asarray(g); ys, xs = np.nonzero(a); a = np.kron(a[ys.min():ys.max()+1, xs.min():xs.max()+1], np.ones((k, k))) > 0
    h, w = a.shape; y0, x0 = int(y-h/2), int(x-w/2); im[y0:y0+h, x0:x0+w][a] = hx(c)
def fruit(im, x, y, t, r=15):
    for q, c in ((r+3, '#b8480c'), (r, '#ff9a1c'), (r-3, '#ffc23c')): F(im, rond(x, y, q), c)
    F(im, rond(x-r*.35, y-r*.45, r*.3, r*.2), '#fff2b0'); chiffre(im, x+1, y+1, t, '#5a1408', 2 if r > 11 else 1)
COU = [(296, 96), (280, 112), (264, 136), (246, 164), (222, 188), (190, 206)]
def glouton(im, i):
    """i : 0 à 23. Le 2 descend dans le cou et rejoint le 1, qui n'est jamais parti."""
    B = pal('120e2a 1c1740 2b245c 40367c 5c50a0'); S = pal('0c0a1e 14102e 1e1842'); so = 342; t = i/24; u = math.sin(t*2*math.pi)*1.5; lu = (.55, -.75, .3); z = lambda m, p=B, r=26, s=1, b=0.: relief(im, m, p, r, lu, s, .10, b)
    # queue, pattes du fond
    z(tube(courbe((66,190),(34,206),(26,250),(36,296),(26+u,322)), [54, 40, 24, 14, 5]), S, 14)
    for a, b in ((86, 100), (222, 212)): z(tube([(a,240),(b,296),(b-2,so-6)], [42, 30, 26]), S, 12)
    # corps, cou, tête
    z(forme((44,206),(62,150),(112,120),(172,122),(226,146),(248,190),(236,244),(196,276),(146,284),(92,274),(54,248)), B, 60, 2)
    g = max(0., min(1., (i-2)/15)); pc = courbe(*COU); k = pc[min(len(pc)-1, int(g*(len(pc)-1)))]; dedans = i >= 18
    z(tube(courbe((222,196),(250,160),(262,122),(268,92)), [96, 66, 50, 46]), B, 26, 3)
    if not dedans and g > .15: z(rond(k[0], k[1], 25), B, 20, 4)
    z(forme((236,84),(244,58),(268,44),(292,50),(307,66),(308,78),(290,84),(262,96)), B, 22, 5); ma = 6 if i < 4 else 0; z(forme((246,92),(270,92),(296,90+ma),(306,94+ma),(296,108+ma),(268,114+ma*.5),(248,108)), B, 12, 6, -.08)
    F(im, [(264,89),(309,81),(305,93+ma),(268,95+ma*.4)], '#5a1030'); [F(im, [(a,b),(a+5,b-.8),(a+2.5,b+5)], '#f0e4c4') for a, b in ((276,88),(285,86.5),(294,85),(302,83.5))]
    F(im, [(276,59),(291,63),(290,69),(279,69)], '#120e2a'); F(im, [(279,62),(289,64.5),(288,68),(281,68)], '#ffe23c'); R(im, 285, 63, 287, 68, '#120e2a'); F(im, rond(303, 69, 1.6), '#120e2a')
    # pattes de devant
    for a, b in ((72, 78), (238, 236)):
        z(tube([(a,232),(b+(4 if a < 100 else 2),288),(b,so-7)], [58, 38, 34]), B, 16, 7); z(forme((b-20,so),(b-17,so-13),(b,so-18),(b+18,so-13),(b+25,so)), B, 9, 8); [F(im, rond(b+w, so-3, 4, 3), '#8a7cc0') for w in (6, 14, 21)]
    # taches
    r = rd(6)
    for x, y, q in ((78,160,7),(98,144,5),(124,134,8),(150,138,4),(186,136,6),(210,150,4),(234,142,5),(246,122,4),(254,104,3),(60,186,5),(256,70,3),(262,60,2)): F(im, rond(x, y, q, q*.75), '#5c50a0'); F(im, rond(x-1, y+1, q*.55, q*.4), '#2b245c')
    # le ventre : une peau fine, on voit tout ce qui y est resté
    v = mk(forme((92,226),(112,194),(156,182),(198,196),(214,226),(196,260),(152,272),(110,260))); w = nd.distance_transform_edt(v); im[v] = hx('#5a1c4c'); im[w > 3] = hx('#8a2a44'); im[w > 9] = hx('#c04a2c'); im[(w > 17) & (bruit(W, H, (9, 3), 5) > .42)] = hx('#dc6a24'); touches(im, w > 5, '#f08a30', 26, 3, (3, 8))
    fruit(im, 132, 238+u, '1'); 
    if dedans: fruit(im, 172, 236-u, '2')
    elif g > 0:
        x, y = k; 
        if x < 292 or 1: F(im, rond(x, y, 17), '#8a2a44'); fruit(im, x, y, '2', 12)
    # ce qui a poussé sur son dos depuis qu'elle n'a plus été remise à zéro
    for x, y, h, s in ((112,122,34,3),(80,140,24,5),(186,126,27,8)): arbre(im, x, y+2, h, pal('0c2a2c 14423a 24604a 3c8458'), '#1a1420', s)
    for j in range(17): x = 66+j*10; touffe(im, x, 122+((x-140)/84)**2*30+3, ['#14423a', '#24604a', '#4c9458'], j, 8, 7, u)
def boss(i, fond={}):
    if 'f' not in fond: fond['f'] = soir()
    im = fond['f'].copy(); so = 342; i = 9 if i < 0 else i % 24; m = Y > so-3; im[(Y > so-14+(bruit(W, 1, (30, 1), 3)[0][None]-.5)*12)] = hx('#140c1c'); glouton(im, i); im[Y >= so] = hx('#0c0914')
    r = rd(4)
    for x in range(0, W, 3): h = r.randint(1, 5); R(im, x, so-h+1, x+1, so+1, r.choice(['#1c5a48', '#2c7c50', '#58a854'])); R(im, x+1, so, x+3, so+2, '#1c4a44'); R(im, x+r.randint(0, 2), so+3+r.randint(0, 4), x+2, so+5+r.randint(0, 3), '#2a1e48')
    v = math.sin(i*math.pi/12*2)*2
    for x, h, s in ((4,40,1),(338,30,2),(362,46,3),(404,34,4),(500,30,5),(628,52,6),(590,34,7)): touffe(im, x, so+2, ['#0c2a2c', '#14423a', '#1c5a48', '#2c7c50'], s, h, 15, v)
    sprite(im, 146, so-15, HEROS, CP); sprite(im, 170, so-12, MANG, CM)
    interface(im, [[('def', K_), (' avale', FN), ('(x, ventre=[]):', BL)], [('    ', 0), ('ventre.', BL), ('append', FN), ('(x)', BL)], [('    ', 0), ('return', K_), (' ventre', BL)], [('avale', FN), ('(', BL), ('1', NB), (')', BL)], [('print', FN), ('(', BL), ('avale', FN), ('(', BL), ('2', NB), ('))', BL)]], "Qu'affiche Python ?", ['[2]', '[1, 2]', '[1]', 'TypeError'], 1, 7, 'Le Glouton par Défaut', (4, 6), SOIR, 4); return im
# ------------------------------------------------------------ 3. CARTE : quatre couleurs par zone, trait clair
class Zone:
    def __init__(s, n, t, c, a): s.n, s.t, s.c, s.a = n, t, c, a      # nuit, teinte, clair, accent
Z1, Z2 = Zone('#2c1a1e', '#4a7c48', '#f4dcb4', '#f0503c'), Zone('#0a1638', '#d8782c', '#ffd8a0', '#f0503c')
VX0, VY0, VX1, VY1 = 122, 12, 518, 348
def cadre(im, x0, y0, x1, y1, z, vis=5):
    """Cadre mécanique : double filet, coins vissés."""
    for e, c in ((3, z.c), (2, z.n), (1, z.n), (0, z.c)): im[y0-e:y0-e+1, x0-e:x1+e] = im[y1+e-1:y1+e, x0-e:x1+e] = hx(c); im[y0-e:y1+e, x0-e:x0-e+1] = im[y0-e:y1+e, x1+e-1:x1+e] = hx(c)
    for a, b in ((x0-2, y0-2), (x1+1, y0-2), (x0-2, y1+1), (x1+1, y1+1)): F(im, rond(a+.5, b+.5, vis), z.n); F(im, rond(a+.5, b+.5, vis-1), z.c); F(im, rond(a+.5, b+.5, vis-2.4), z.n); [R(im, a-1+k, b+1-k, a+k, b+2-k, z.c) for k in range(3)]
    for a in range(x0+22, x1-22, 58): R(im, a, y0-4, a+16, y0, z.c); R(im, a+2, y0-3, a+14, y0-1, z.t); R(im, a, y1, a+16, y1+4, z.c); R(im, a+2, y1+1, a+14, y1+3, z.t)
def pierres(im, m, z2, seed, h=8):
    """Mur de pierres arrondies, claires, joints sombres. z2(x) donne la zone."""
    r = rd(seed); ys, xs = np.nonzero(m)
    if not len(ys): return
    lab, n = nd.label(m)
    for k, s in enumerate(nd.find_objects(lab)):
        y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop
        z_ = z2((x0+x1)/2); im[lab == k+1] = hx(z_.n)
        for j, y in enumerate(range(y0+1, y1-h+3, h)):
            x = x0+1-r.randrange(5)
            while x < x1:
                w = r.randrange(8, 16); q = mk([(x+2,y),(x+w-2,y),(x+w,y+2),(x+w,y+h-3),(x+w-2,y+h-1),(x+2,y+h-1),(x,y+h-3),(x,y+2)]) & (lab == k+1); z = z2(x+w/2); g = r.random(); im[q] = hx(z.t if g < .13 else z.c)
                if g > .6: e = q & (Y > y+h-4) & ((X+Y) % 2 == 0); im[e] = hx(z.n)
                x += w+1
def buisson(im, x, y, r_, z, seed):
    r = rd(seed); m = mk(forme(*[(x+math.cos(a)*r_*r.uniform(.8, 1.2)*1.1, y-r_*.8+math.sin(a)*r_*.85*r.uniform(.85, 1.15)) for a in np.arange(0, 6.2, .7)])); F(im, rect(x-2, y-3, x+2, y+3), z.c); im[nd.binary_dilation(m)] = hx(z.n); im[m] = hx(z.c)
    v = (bruit(W, H, (2.4, 2), seed, 1)-.5)*.9+((X-x)*.6+(Y-y+r_*.8)*.8)/r_; im[m & (v > .30)] = hx(z.t); im[m & (v > .62)] = hx(z.n); F(im, rect(x-1.5, y-1, x+2, y+5), z.c); R(im, x-5, y+5, x+7, y+6, z.t)
def P(tx, ty): return 122+(tx-1)*31+8, 12+(ty-1)*31+18
def carte(i):
    i = max(i, 0); im = np.zeros((H, W, 3)); im[:] = hx(Z1.n); fr = 409+(bruit(1, H, (1, 30), 5)[:, 0]-.5)*0+np.repeat(np.array([rd(k).randrange(-10, 11) for k in range(H//12+1)]), 12)[:H]; est = X >= fr[:, None]; z_ = lambda x: Z2 if x >= 409 else Z1
    vue = (X >= VX0) & (X < VX1) & (Y >= VY0) & (Y < VY1); im[vue & est] = hx(Z2.n)
    # sols teintés : grandes taches nettes
    n = bruit(W, H, (110, 46), 12, 2); s = vue & (n > .54); im[s & ~est] = hx(Z1.t); im[s & est] = hx('#8a4424'); b = s & ~nd.binary_erosion(s); im[b & ((X+Y) % 2 == 0)] = hx(Z1.n)
    r = rd(9)
    for _ in range(60): x, y = r.randrange(VX0+6, VX1-8), r.randrange(VY0+6, VY1-6); c = hx(Z1.n if s[y, x] and not est[y, x] else Z2.n if s[y, x] else '#8a4424' if est[y, x] else Z1.t); im[y, x:x+3] = c; im[y-1, x-1] = c; im[y+1, x+3] = c
    # terrasses : chaque bord recule d'un cran, le mur se voit de face
    murs = np.zeros((H, W), bool); aretes = np.zeros((H, W), bool)
    for pts, hm in (([(0,118),(180,134),(243,150),(308,166),(372,118),(436,134),(500,150)], 25), ([(0,216),(150,232),(212,232),(276,248),(340,216),(404,232),(470,248)], 25), ([(0,312),(160,324),(300,312),(430,324)], 25)):
        p = marches(0, W, pts); murs |= vue & (Y >= p[None]) & (Y < p[None]+hm); aretes |= vue & (Y >= p[None]-3) & (Y < p[None])
    pierres(im, murs, z_, 3); o = np.roll(murs, 6, 0) & ~murs & vue; im[o & ((X+Y) % 2 == 0)] = hx('#160c10'); im[aretes & ~est] = hx(Z1.c); im[aretes & est] = hx(Z2.c); im[np.roll(aretes, 2, 0) & murs] = hx(Z1.n)
    # chemins : dalles claires bordées de nuit, escaliers dans les murs
    N = [(2,9),(2,5),(5,5),(5,9),(8,9),(8,3),(12,3),(12,8)]; fait = 3
    for k in range(len(N)-1):
        (a, b_), (c, d) = P(*N[k]), P(*N[k+1]); L = int(abs(a-c)+abs(b_-d)); sx, sy = np.sign(c-a), np.sign(d-b_); z = z_((a+c)/2); ok = k < fait
        for t in range(0, L, 1):
            x, y = int(a+sx*t), int(b_+sy*t)
            if not (VX0 <= x < VX1 and VY0 <= y < VY1): continue
            z = Z2 if est[y, x] else Z1
            if ok or murs[y, x]:
                if sx: R(im, x, y-6, x+1, y+7, z.n); 
                else: R(im, x-8, y, x+9, y+1, z.n)
        for t in range(0, L, 8):
            x, y = int(a+sx*(t+4)), int(b_+sy*(t+4))
            if not (VX0+6 <= x < VX1-6 and VY0+6 <= y < VY1-6): continue
            z = Z2 if est[y, x] else Z1; esc = murs[y, x]
            if esc and sy: R(im, x-7, y-3, x+8, y+1, z.c); R(im, x-7, y+1, x+8, y+3, z.t)
            elif ok: R(im, x-3, y-4, x+4, y+5, z.c) if sx else R(im, x-6, y-3, x+7, y+4, z.c); R(im, x-1, y, x+2, y+1, z.n)
            else: R(im, x-1, y-1, x+2, y+2, z.c)
    r = rd(2); lib = lambda x, y: all(min(abs(x-a), abs(x-c))*(a != c)+abs(x-a)*(a == c) > -1 and (abs(x-a) > 22 if a == c and min(b_, d)-20 < y < max(b_, d)+26 else abs(y-b_) > 22 if b_ == d and min(a, c)-20 < x < max(a, c)+20 else True) for (a, b_), (c, d) in zip(map(lambda q: P(*q), N), map(lambda q: P(*q), N[1:])))
    A = []
    for _ in range(900):
        x, y, q = r.randrange(VX0+18, VX1-18), r.randrange(VY0+34, VY1-8), r.randrange(8, 15)
        if lib(x, y) and not murs[max(0, y-4):y+5, x-8:x+8].any() and all(math.hypot(x-a, (y-b_)*1.3) > 27 for a, b_, _ in A) and len(A) < 26 and abs(x-409) > 24 and not (x < 262 and y < 46): A.append((x, y, q))
    for k, (x, y, q) in enumerate(sorted(A, key=lambda a: a[1])): buisson(im, x, y, q, z_(x), k)
    for k, q in enumerate(N):
        x, y = P(*q); z = z_(x); F(im, rond(x, y+2, 14, 9), z.n); F(im, rond(x, y+1, 12, 7), z.c); F(im, rond(x, y, 9, 5), z.n)
        if k < fait: F(im, [(x,y-4),(x+5,y),(x,y+4),(x-5,y)], z.a); R(im, x-1, y-2, x+1, y, '#ffb0a0')
        else: F(im, rond(x, y, 6, 3), z.t)
    # boutique : une cabane ; boss : la bête endormie, deux yeux rouges
    x, y = P(5, 9); y -= 2; F(im, rect(x-19, y-25, x+19, y+8), Z1.n); F(im, rect(x-17, y-14, x+17, y+6), Z1.c); [R(im, x-17, y-14+k*4, x+17, y-13+k*4, Z1.n) for k in range(1, 5)]; F(im, [(x-23,y-13),(x-15,y-28),(x+15,y-28),(x+23,y-13)], Z1.t); [R(im, x-20+k*2, y-16-k*4, x+20-k*2, y-15-k*4, Z1.c) for k in range(3)]; R(im, x-6, y-9, x+6, y+6, Z1.n); R(im, x-4, y-7, x+4, y+6, Z1.a); R(im, x+10, y-10, x+15, y-5, Z1.n)
    x, y = P(8, 3); y += 6; b = mk(forme((x-29,y+2),(x-27,y-20),(x-10,y-36),(x+10,y-36),(x+27,y-20),(x+29,y+2),(x+12,y+6),(x-12,y+6))); im[nd.binary_dilation(b, iterations=3)] = hx(Z1.n); im[nd.binary_dilation(b)] = hx(Z1.c); im[b] = hx(Z1.n); v = b & (bruit(W, H, (4, 3), 8) > .52) & (Y < y-14); im[v] = hx(Z1.t); 
    for u in (-1, 1): F(im, mk(tube(courbe((x+u*10,y-34),(x+u*20,y-50),(x+u*34,y-46),(x+u*34,y-34)), [7, 6, 4, 2])), Z1.c); F(im, [(x+u*5,y-13),(x+u*16,y-18),(x+u*15,y-11)], Z1.a if i % 12 not in (5,) else Z1.n)
    F(im, tube(courbe((x-14,y-3),(x,y-6),(x+14,y-3)), 1.6), Z1.c); [F(im, [(x+k,y-5),(x+k+4,y-5),(x+k+2,y)], Z1.c) for k in (-9, -2, 5)]
    # héros au troisième point
    x, y = P(5, 5); y -= (0, 0, 0, 1, 1, 1)[i % 6]; sprite(im, x-10, y-27, PERSO, dict(n=Z1.n, c=Z1.c, r=Z1.a, t=Z1.t))
    if i % 12 < 8: a, b_ = P(5, 9); R(im, a-2, b_-46, a+3, b_-40, Z1.a); F(im, [(a-6,b_-41),(a+7,b_-41),(a+.5,b_-34)], Z1.a)
    # autour : le reste de l'écran est la machine
    for m in (~vue,): im[m] = hx(Z1.n)
    cadre(im, VX0, VY0, VX1, VY1, Z1, 6); c = Z1.c
    cadre(im, 10, 12, 108, 62, Z1, 4); sprite(im, 16, 18, TETE, dict(h=Z1.t, s=c, k=Z1.n, r=Z1.a, R=Z1.a, l=Z1.t, W=c, m=Z1.t)); texte(im, 38, 15, 'Benj', c, 'titre'); texte(im, 74, 15, 'NV 1', Z1.a)
    for k in range(5): a = 42+k*13; F(im, [(a,38),(a+5,33),(a+10,38),(a+5,43)], c); F(im, [(a+2,38),(a+5,35),(a+8,38),(a+5,41)], Z1.a if k < 4 else Z1.n)
    texte(im, 38, 44, '40/50', c); cadre(im, 10, 78, 108, 190, Z1, 4); texte(im, 18, 81, 'ZONE 1', Z1.a, 'titre')
    for k, t in enumerate(('Les Marches', 'de l’Aube', '', 'indentation', 'boucles', 'print')): texte(im, 18, 97+k*14-(6 if k > 2 else 0), t, c if k < 2 else '#8cb878')
    cadre(im, 10, 206, 108, 300, Z1, 4); texte(im, 18, 209, 'SAC', c, 'titre')
    for k in range(6):
        a, b_ = 18+(k % 3)*29, 228+(k//3)*34; R(im, a, b_, a+24, b_+26, c); R(im, a+1, b_+1, a+23, b_+25, Z1.n)
        if k < 4: sprite(im, a+5, b_+5, OBJ[k], dict(c=c, r=Z1.a, t=Z1.t))
    texte(im, 18, 318, '30 pièces', c); F(im, rond(12, 326, 4), Z1.a)
    # la montagne entière, en blocs ; on n'en voit que ce qu'on a gravi
    a0, b0 = 534, 34; cadre(im, 532, 12, 630, 232, Z1, 4); texte(im, 581, 13, 'MONTAGNE', c, 'titre', ancre='m')
    for z in range(8):
        for u in range(0, 92, 4):
            for v in range(0, 24, 4):
                if u < 8+z*5 or u > 40+z*7+hash((z, v)) % 3*4: continue
                h = rd(z*999+u*31+v).random(); y = b0+z*24+v
                if z < 1: R(im, a0+u, y, a0+u+4, y+4, c if h < .62 else Z1.n)
                elif z == 1: R(im, a0+u, y, a0+u+4, y+4, Z1.t if h < .5 else Z1.n)
                elif h < .5: R(im, a0+u, y, a0+u+4, y+4, '#432a2c')
    if i % 6 < 4: R(im, 556, 42, 562, 48, Z1.n); R(im, 557, 43, 561, 47, Z1.a)
    cadre(im, 532, 250, 630, 346, Z1, 4); texte(im, 540, 253, 'ENSUITE', Z1.a, 'titre')
    for k, t in enumerate(('Boutique', 'niveau 1-4', 'BOSS')): texte(im, 552, 271+k*18, t, c); F(im, [(543,275+k*18),(547,279+k*18),(543,283+k*18)] if k == 0 else rond(544, 279+k*18, 2), Z1.a if k == 0 else Z1.t)
    texte(im, 540, 327, 'Entrée : ok', '#8cb878'); return im
PERSO = ['....nnnnnnnnnn....','...ncccccccccccn..','..ncccccccccccccn.','..ncccnnnnnnncccn.','..nccnnnnnnnnnccn.','..nccnccnnnccnccn.','..nccnccnnnccnccn.','..nccnnnnnnnnnccn.','...nccnnnnnnnccn..','....nrrrrrrrrrn...','...nrrrrrrrrrrrn..','..nrrnccccccnrrn..','..nr.ncnnnncn.nn..','..nn.ncnnnncn.....','.....ncccccccn....','.....ncnncnncn....','.....nccn.nccn....','.....nccn.nccn....','.....nnnn.nnnn....']
OBJ = [['.....rr.......','....rrrr......','.....cc.......','....cccc......','...cc..cc.....','..cc....cc....','..c.rrrr.c....','..crrrrrrc....','..crrrrrrc....','..cc.rr.cc....','...cccccc.....'], ['..cccccccccc..','..c........c..','..c.tttttt.c..','..c........c..','..c.tttt...c..','..c........c..','..c.rrrrr..c..','..c........c..','..cccccccccc..'], ['...ccc........','..c...c.......','..c...c.......','...ccc........','....c.........','....c.........','....ccc.......','....c.........','....cccc......','....c.........'], ['......c.......','.....ccc......','....cctcc.....','...ccttt.cc...','..cc.ttt..cc..','...ccttt.cc...','....cctcc.....','.....ccc......','......c.......']]
def rendre(nom, sortie, n=0):
    f = globals()[nom]; sauver(f(-1), sortie)
    if n:
        L = [Image.fromarray((np.clip(f(i), 0, 1)*255).astype('uint8')).resize((W*2, H*2), Image.NEAREST) for i in range(n)]
        p = L[0].quantize(200, dither=Image.Dither.NONE); L = [a.quantize(palette=p, dither=Image.Dither.NONE) for a in L]; L[0].save(sortie[:-4]+'.gif', save_all=True, append_images=L[1:], duration=130, loop=0, optimize=False)
if __name__ == '__main__': rendre(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 0)
