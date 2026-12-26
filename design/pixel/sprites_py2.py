"""Zone 2 du Python : le Fleuve des Conditions, en fin d'après-midi. Falaises corail, eau turquoise, deux gués."""
from sprites_py import *
CAIM = pal('0a1c24 12343a 1c5040 34743c 6ca044'); VENT = pal('8c6c3c c8a058 ecd088 fff0b8'); CORAIL = pal('b4584c cc7058 e08c68 f4b484')
# ------------------------------------------------------------------ les bugs
def py_equal():
    """Rainette Égal-Égal : elle devait comparer x et 3 (`==`). Avec un seul `=`, elle écrase x : 5 devient 3."""
    G = pal('3c6c1c 78a828 b0d838 dcf468 f8ffb0'); B_ = pal('1c3c8c 2c64c4 58a0ec'); O_ = pal('b83c1c f0702c ffac5c'); V = pal('d0c078 f0e8a8 fffcd8'); o = []
    for f in range(12):
        s = Dessin(); q = tf(CX, SOL-8); frappe = f in (5, 6); fait = f >= 6; b = (0, 0, 1, 1)[f % 4]; dy = -10 if f == 4 else 6 if frappe else 0
        s.plat(rond(CX, SOL-5, 78, 10), '#1c5c4c'); s.vol(rond(CX, SOL-8, 76, 9), pal('2c7c50 44a058 74c46c'), 7, 3); s.plat(q((4,2),(70,-7),(76,1)), '#1c5c4c')
        for m in (-1, 1): z = tf(CX, SOL-8, 0, 1, m); s.vol(tb(z((20,-14),(48,-30),(42,-3)), 17, 13, 8), G, 7, 3); s.vol(tb(z((40,-3),(56,-1)), 7), O_, 3, 4); [s.vol(rond(*z((c, -1))[0], 3.4), O_, 3, c) for c in (46, 54, 61)]
        s.vol(forme(*q((-30,-8),(-36,-40),(-24,-62+b),(24,-62+b),(36,-40),(30,-8),(0,-2))), G, 20, 5); s.vol(forme(*q((-20,-8),(-24,-34),(0,-46),(24,-34),(20,-8),(0,-4))), V, 14, 6, .15)
        [s.rect(CX-12, SOL-8-y_, CX+12, SOL-4-y_, '#d8402c' if frappe else '#3c6c1c') for y_ in ((22,) if frappe or fait else (28, 18))]
        s.vol(forme(*q((-44,-66+b),(-34,-88+b),(0,-94+b),(34,-88+b),(44,-66+b),(26,-52+b),(-26,-52+b))), G, 18, 7, biais=.05); s.plat(tb(courbe(*q((-32,-66+b),(0,-58+b),(32,-66+b))), 2.2), '#3c6c1c')
        for m in (-1, 1):
            e = tf(CX, SOL-8, 0, 1, m)((27, -92+b))[0]; s.vol(rond(*e, 14), G, 10, 8); s.oeil(e[0], e[1]-1, 9.5, (-3 if not frappe else -3), 1 if not frappe else 3, f == 9, '#ff9c5c', '#1c1030', '#b0d838'); s.vol(rond(*tf(CX, SOL-8, 0, 1, m)((34, -63+b))[0], 4), O_, 3, 3)
        # les deux ardoises : x à gauche, 3 à droite
        for m, t in ((-1, '3' if fait else '5'), (1, '3')):
            hx_, hy = CX+m*76, SOL-58+(dy if m < 0 else 0); s.vol(tb([(CX+m*28, SOL-50), (CX+m*50, SOL-40), (hx_-m*14, hy+8)], 13, 10, 8), B_, 5, 3); flash = m < 0 and f in (6, 7); s.rect(hx_-19, hy-19, hx_+19, hy+19, '#5c3834'); s.rect(hx_-17, hy-17, hx_+17, hy+17, '#ffffff' if flash else '#ffe9b8'); s.lettre(hx_, hy+1, t, '#d8402c' if m < 0 and fait else '#1c3c5c', 3); [s.vol(rond(hx_-m*19, hy+c, 3.4), O_, 3, c+9) for c in (-6, 1, 8)]
            if m < 0: s.rect(hx_-9, hy-31, hx_+9, hy-18, '#1c3c5c'); s.lettre(hx_, hy-24, 'x', '#ffffff', 1)
        o.append(s.image())
    return o
def py_truthy():
    """Chauve-Souris Booléenne : 0, "" et [] éteignent ses yeux. "0" les allume : un texte non vide est vrai."""
    B_ = pal('2c1450 4c2478 7440a8 a870d8 d8acf4'); A = pal('40185c 6c2c80 a04c9c dc80b4'); o = []; VAL = ('0', '""', '[]', '"0"')
    for f in range(12):
        s = Dessin(); k = f//3; vrai = k == 3; a = math.sin(T2*f/6); y = SOL-86+a*3; w = a*17; s.ombre(CX, 54, 5)
        for m in (-1, 1):
            z = tf(CX, y, 0, 1, m); e, c, p = (46, -34-w*.7), (99, -26-w), (92, 26-w*.2); s.vol(forme(*z((12,-12),e,c,(97,6-w*.6),p,(74,10-w*.3),(62,30),(44,14),(30,30),(12,20)), n=5), A, 16, 3, .2)
            for t in (p, (62,30), (30,30)): s.vol(tb(z(e, ((e[0]+t[0])/2+3, (e[1]+t[1])/2-3), t), 5, 3, 2), B_, 3, 2)
            s.vol(tb(z((14,-8),e,c), 9, 7, 3), B_, 4, 3); s.vol(z((-1+7,-40),(20,-74),(29,-36)), B_, 8, 4); s.plat(z((12,-42),(20,-62),(23,-40)), '#dc80b4'); s.vol(tb(z((8,26),(10,37)), 5, 3), B_, 2, 2)
        s.vol(forme(*tf(CX, y)((-24,-4),(-20,-26),(20,-26),(24,-4),(18,24),(0,32),(-18,24))), B_, 18, 6); s.vol(forme(*tf(CX, y)((-28,-34),(-18,-50),(18,-50),(28,-34),(18,-16),(-18,-16))), B_, 14, 7, biais=.05)
        for m in (-1, 1):
            e = (CX+m*12, y-34); s.plat(rond(*e, 9.5), '#2c1450')
            if vrai: s.plat(rond(*e, 8.5), '#ffe23c'); s.plat(rond(e[0]-1, e[1]-1, 4.6), '#fffbd0'); s.plat(rond(*e, 2.6), '#2c1450')
            else: s.plat(rond(*e, 8), '#4c2478'); s.rect(e[0]-6, e[1], e[0]+6, e[1]+2, '#d8acf4')
        s.plat(tb(courbe(*tf(CX, y)((-9,-21),(0,-19 if vrai else -22),(9,-21))), 2), '#2c1450'); [s.plat(tf(CX, y)((d,-21),(d+4,-21),(d+2,-15)), '#ffffff') for d in (-7, 3)]
        s.rect(CX-25, y-9, CX+25, y+17, '#2c1450'); s.rect(CX-23, y-7, CX+23, y+15, '#ffe9b8' if vrai else '#c8b8d8'); s.lettre(CX, y+(4 if k != 1 else 7), VAL[k], '#d8402c' if vrai else '#4c2478', 2)
        o.append(s.image())
    return o
def py_range():
    """Chenille Range : range(0, 5). Cinq anneaux, de 0 à 4 ; la place du 5 reste vide au bout."""
    A = pal('3c7c1c 6cac2c a4d83c d8f470'); C = pal('b84c1c e87c2c ffb44c ffe08c'); o = []
    for f in range(12):
        s = Dessin(); s.ombre(CX-6, 92, 5); ph = T2*f/12; P_ = [(CX+52-i*29, SOL-19-max(0, math.sin(ph-i*1.1))*13) for i in range(5)]
        for i in range(4, -1, -1):
            x, y = P_[i]; [s.vol(tb([(x+d, y+13), (x+d+(2 if (f//3+i) % 2 else -2), SOL-1)], 6, 5), C, 3, i) for d in (-7, 6)]; s.vol(rond(x, y, 18.5), A if i % 2 == 0 else pal('4c8c24 84c034 bce450 e8fc90'), 14, i+3); s.lettre(x-2, y+1, str(i), '#1c4414', 2)
        x, y = P_[4][0]-32, SOL-19; on = f % 4 < 2
        for k in range(14):
            if k % 2: continue
            a = [(x+17*math.cos(T2*(k+t)/14), y+17*math.sin(T2*(k+t)/14)) for t in (0, .5, 1)]; s.plat(tb(a, 2.6), '#d8402c' if on else '#fff4d8')
        s.lettre(x+1, y+1, '5', '#d8402c' if on else '#fff4d8', 2)
        x, y = P_[0][0]+27, P_[0][1]-9; s.vol(rond(x, y, 21), C, 15, 9)
        for m in (-1, 1): s.vol(tb(courbe((x+m*7, y-17), (x+m*10, y-28), (x+m*16+2*math.sin(ph), y-34)), 4, 3), C, 2, 3); s.vol(rond(x+m*16+2*math.sin(ph), y-35, 4.4), A, 3, 4); s.oeil(x+5+m*7.5, y-4, 6.4, 1.5, 1, f == 7, paup='#ffb44c')
        s.plat(tb(courbe((x-2, y+9), (x+6, y+13), (x+14, y+8)), 2.2), '#6c1c1c'); s.plat(rond(x-8, y+6, 3), '#ff8a70'); o.append(s.image())
    return o
def py_break():
    """Moustique Break : il tourne dans sa boucle… et la casse au mauvais tour."""
    G = pal('3c4060 646c8c 9ca8bc d4e0e0 fcffff'); R_ = pal('8c1428 d8303c ff7c6c'); o = []
    for f in range(12):
        s = Dessin(); casse = f >= 8; a = T2*f/8; ex = (f-8)*5 if casse else 0; x, y = CX-2+(math.cos(a)*7 if not casse else 4+ex*1.1), SOL-84+(math.sin(a)*5 if not casse else -ex*.7); s.ombre(CX, 40, 4)
        # la boucle : une flèche qui tourne, puis se brise
        for k in range(20):
            t = T2*k/20; u = (k/20-f/8) % 1; g = 1+(ex/120 if casse else 0); c = '#d8402c' if casse else ('#fff4d8', '#ffdc5c', '#f0ac38')[min(2, int(u*4))]
            if casse and (k in (18, 19, 0, 1) or (k+f) % 4 == 0): continue
            s.plat(tb([(CX+math.cos(t+d)*94*g, SOL-80+math.sin(t+d)*70*g) for d in (0, .1, .2)], 5, 5), c)
        if not casse: t = a; X_, Y_ = CX+math.cos(t)*94, SOL-80+math.sin(t)*70; d = math.degrees(math.atan2(math.cos(t)*70, -math.sin(t)*94)); s.plat(tf(X_, Y_, d)((-5,-11),(12,0),(-5,11)), '#ffffff')
        q = tf(x, y, -8)
        for m, w in ((-1, .8), (1, 1)): h = 34 if f % 2 else 12; z = tf(*q((-4,-9))[0], -8+(24 if m < 0 else 0)); s.vol(forme(*z((0,0),(-28*w,-14-h*w),(-54*w,-14-h),(-50*w,-1-h*.6),(-16,4))), pal('90c4d4 bce4e8 e8fcfc') if m > 0 else pal('6ca0bc 90c4d4 b0dce4'), 10, 3, biais=.08)
        for d, e in ((-20, -30), (-6, -10), (8, 12)): s.vol(tb(q((d*.6,4),(d*1.3-6,24),(e-4,38),(e-12,54)), 4, 3.5, 3, 2), G, 2, 3, biais=-.15)
        s.vol(forme(*q((4,-6),(-20,-9),(-52,4),(-62,18),(-40,16),(-8,10))), G, 10, 4); [s.vol(tb(q((-18-i*13,-5+i*4),(-14-i*13,11+i*2)), 5), R_, 3, i) for i in range(3)]
        s.vol(rond(*q((6,-3))[0], 16), G, 12, 5); s.vol(rond(*q((25,-6))[0], 12), G, 9, 6); s.vol(tb(q((33,-1),(50,10),(64,21)), 5, 3, 1.6), G, 2, 7, biais=-.15); s.vol(rond(*q((28,-10))[0], 8.5), R_, 7, 3, .1); s.plat(rond(*q((25,-13))[0], 2.4), '#ffffff'); s.plat(q((18,-22),(38,-15),(36,-11),(18,-17)), '#3c4060')
        for m in (0, 1): s.plat(tb(courbe(*q((28,-16),(38+m*4,-28),(48+m*4,-24-m*6))), 1.8), '#646c8c')
        if casse: s.rect(CX-35, SOL-15, CX+35, SOL+1, '#5c1020'); s.lettre(CX+.5, SOL-6, 'break', '#ffffff', 2)
        o.append(s.image())
    return o
def _anneau(cx, cy, rx, ry, a0, a1, n=90): return [(cx+rx*math.cos(math.radians(a0+(a1-a0)*i/n)), cy+ry*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def py_while():
    """Caïman While-True, façon Primal Planet : il s'est refermé en boucle, la queue dans la gueule. Les lueurs de son dos en font le tour sans jamais s'arrêter."""
    so = 340; o = []
    for f in range(12):
        s = Dessin(); ph = T2*f/12; b = math.sin(ph)*1.5; cx, cy = CX+4, so-158+b; rx, ry = 106, 96; mord = 1 if f % 6 < 3 else 0
        P_ = _anneau(cx, cy, rx, ry, -38, 262, 100); n = len(P_); larg = lambda t: 50+22*pic(t, .4, .32) if t < .62 else 60*(1-(t-.62)/.38)**.8+13
        # crête, puis corps du bout de la queue vers le cou
        for i in range(n-3, 3, -4):
            t = i/n; (x, y), (u, v) = P_[i], P_[i+1]; d = math.hypot(u-x, v-y); nx, ny = -(v-y)/d, (u-x)/d; sg = 1 if (x+nx-cx)**2+(y+ny-cy)**2 > (x-cx)**2+(y-cy)**2 else -1; nx, ny = nx*sg, ny*sg; L = larg(t)/2; tx, ty = (u-x)/d, (v-y)/d; h = 11 if t < .62 else 9
            lum = ((t*3-f/12) % 1) < .2; s.vol([(x+nx*(L-5)-tx*7, y+ny*(L-5)-ty*7), (x+nx*(L+h), y+ny*(L+h)), (x+nx*(L-5)+tx*7, y+ny*(L-5)+ty*7)], pal('d87c1c ffc83c fff4b0') if lum else CAIM[1:4], 5, i)
        for m, x in ((-1, cx-66), (1, cx+62)):   # pattes : le passage reste libre entre elles
            s.vol(tb([(x, so-92), (x+m*26, so-52), (x+m*10, so-10)], 40, 32, 24), CAIM, 14, 4); s.vol(forme((x-22,so),(x-18,so-14),(x+6,so-19),(x+30,so-13),(x+36,so)), CAIM, 8, 5); [s.plat([(x-16+c*13, so), (x-10+c*13, so-9), (x-5+c*13, so)], '#ffecb8') for c in range(4)]
        for i in range(n-1, 0, -10): j = max(0, i-11); s.vol(tb(P_[j:i+1], *[larg(k/n) for k in range(j, i+1, 2)]), CAIM, 24, i % 5+1, .32)
        # ventre clair, à l'intérieur de la boucle
        for i in range(8, 74, 5):
            t = i/n; x, y = P_[i]; d = math.hypot(x-cx, y-cy); nx, ny = (cx-x)/d, (cy-y)/d; L = larg(t)/2; x, y = x+nx*(L-7), y+ny*(L-7); s.vol(tb([(x-ny*6, y+nx*6), (x+ny*6, y-nx*6)], 12), VENT, 6, i)
        s.lettre(cx-4, cy+ry+3, 'while True:', '#fff4b0', 2)
        # tête : en haut à droite, tournée vers la gauche, elle mord sa queue
        hx_, hy = cx+66, cy-88; q = tf(hx_, hy, 4)
        s.vol(forme(*q((40,-16),(44,14),(20,34),(-20,30),(-70,24+mord*2),(-86,17+mord*2),(-60,9),(0,6))), CAIM, 14, 6); s.vol(forme(*q((30,26),(-10,29),(-68,24+mord*2),(-78,19+mord*2),(-30,17),(20,16))), VENT, 8, 7)
        q0 = P_[n-14:]; s.vol(tb([(x, y+2) for x, y in q0]+[(hx_-34, hy+8)], 20, 17, 13), CAIM, 8, 8, biais=.12)
        s.vol(forme(*q((48,-6),(40,-28),(16,-37),(-8,-24),(-52,-17),(-84,-20),(-94,-7),(-84,4),(-30,6),(24,10))), CAIM, 18, 9, .34, .04)
        for i in range(9): x = -84+i*10; s.plat(q((x,1),(x+7,2),(x+3,12)), '#fff4dc'); s.plat(q((x+5,20+mord*2),(x+11,20+mord*2),(x+8,11+mord)), '#fff4dc') if i < 7 else None
        s.vol(forme(*q((2,-26),(8,-42),(28,-42),(34,-26))), CAIM, 8, 3, biais=.05); e = q((18,-31))[0]; s.plat(rond(*e, 7.5), '#0a1c24'); s.plat(rond(*e, 6), '#ffe23c'); s.plat(rond(e[0]-1.5, e[1], 1.7, 5), '#0a1c24'); s.plat(tb(q((0,-31),(14,-40),(32,-39)), 4), '#0a1c24'); s.plat(rond(*q((-84,-14))[0], 2.6, 1.8), '#0a1c24')
        o.append(s.image())
    return o
# ------------------------------------------------------------------ carte
def m_boss2():
    o = []
    for f in range(4):
        s = Dessin(); x, y = 320, SOL; s.ombre(x, 32, 5, c='#5c4478', k=.5); s.vol(forme((x-32,y),(x-28,y-9),(x,y-13),(x+28,y-9),(x+32,y)), pal('2c98b0 44b4c0 7cd4d0'), 7, 3); P_ = _anneau(x, y-36, 22, 20, -40, 262, 40)
        for i in range(38, 1, -4):
            (a, b_) = P_[i]; d = math.hypot(a-x, b_-y+36); u, v = (a-x)/d, (b_-y+36)/d; L = 8 if i < 26 else 5; lum = (i//4+f) % 4 == 0; s.plat([(a+u*(L-2)-v*4, b_+v*(L-2)+u*4), (a+u*(L+5), b_+v*(L+5)), (a+u*(L-2)+v*4, b_+v*(L-2)-u*4)], '#ffc83c' if lum else '#1c5040')
        s.vol(tb(P_[::-1], 5, 8, 14, 18, 16, 15), CAIM, 7, 3, .3); s.vol(forme((x+26,y-46),(x+26,y-60),(x+14,y-66),(x-8,y-60),(x-14,y-54),(x-10,y-49),(x+10,y-46)), CAIM, 8, 4, .3, .05); s.rect(x+9, y-63, x+15, y-58, '#ffe23c'); s.rect(x+11, y-63, x+13, y-58, '#0a1c24'); [s.plat([(x-10+i*5, y-51), (x-6+i*5, y-51), (x-8+i*5, y-46)], '#fff4dc') for i in range(4)]; o.append(s.image())
    return o
def palmier(s, x, y, h, sd=1):
    s.ombre(x+3, h*.4, 3, y, '#5c4478', .5); t = courbe((x, y), (x+h*.05, y-h*.4), (x+h*.16, y-h*.78)); s.vol(tb(t, h*.13, h*.08), BOIS, 3, sd); a, b = t[-1]
    for i, g in enumerate((200, 165, 232, -20, 14, -56)): g = math.radians(g); L = h*.46; s.vol(tb(courbe((a, b), (a+math.cos(g)*L*.55, b+math.sin(g)*L*.5-h*.1), (a+math.cos(g)*L, b+math.sin(g)*L*.6+h*.12)), h*.05, h*.16, 1), pal('1c6c54 2c9460 5cbc64 a8e07c'), 3, i+sd)
    s.vol(rond(a, b+2, 3), pal('4c2c28 74483c a4704c'), 2, 2)
def m2_deco(v):
    def g():
        s = Dessin(); x, y = 320, SOL-6
        if v in (0, 1): palmier(s, x, y, (34, 42)[v], v+2)
        elif v == 2:
            r = rd(4); [s.plat(tb([(x+a, y), (x+a*1.3, y-r.randint(10, 20))], 2.2), ('#2c7c54', '#54ac64')[i % 2]) for i, a in enumerate(range(-9, 10, 3))]; [s.vol(tb([(x+a, y-c), (x+a+1, y-c-6)], 4), BOIS[1:], 2, 3) for a, c in ((-8, 17), (1, 21), (8, 15))]
        elif v == 3: rocher(s, x, y, 12, 4, CORAIL)
        else: s.ombre(x, 13, 3, y, '#5c4478', .5); pancarte(s, x, y, 'if', 11)
        return [s.image()]
    return g
def corniche2():
    s = Dessin(); s.vol(rect(191, 184, 449, 192), CORAIL, 5, 3, .5, mat=2); s.vol(rect(191, 180, 449, 185), pal('3c9484 58b090 98d4a4'), 4, 4, .4); r = rd(3); [s.rect(x, 184, x+3, 184+r.randint(1, 4), '#3c9484') for x in range(192, 446, 5)]; return [s.image()]
# ------------------------------------------------------------------ décor : le fleuve et ses deux gués
def fond2():
    im = np.zeros((H, W, 3)); ciel = pal('f08c7c f4a484 f8bc90 fcd0a0 fce0b4 fff0c8'); b = (bruit(W, H, (150, 5), 9, 2)-.5)*14; im[:] = ciel[np.clip((Y+b)/178*6, 0, 5.99).astype(int)]
    F(im, rond(432, 128, 25), '#fff8dc'); im[(Y > 128) & (((X-432)**2+(Y-128)**2) < 625) & ((Y//3) % 3 == 0)] = hx('#fce0b4')
    for x, y, w, s in ((120, 40, 170, 1), (330, 66, 150, 2), (540, 34, 170, 3), (225, 104, 140, 4), (585, 100, 130, 5)): nuage(im, x, y, w, ['#fffaf0', '#ffd4c0'], s)
    p = marches(0, W, [(0, 146), (54, 128), (128, 150), (196, 164), (300, 172), (404, 160), (470, 142), (560, 154)]); falaise(im, p, 214, (pal('d4a0b4 f0c8c0'), 4), pal('b07ca4 c08cac d0a0b4'), pal('9068a0 9c74a8 a880ac'), 4)
    r = rd(6); [feuillage(im, x, p[min(W-1, x)]+3, 28, 8, pal('8c74a4 a484ac bc9cb8'), i, 3) for i, x in enumerate(r.randrange(0, 640) for _ in range(20))]
    for q, sd in (([(0, 146), (46, 168), (112, 186), (170, 202), (232, 240)], 7), ([(0, 400), (430, 196), (490, 178), (560, 160), (604, 140)], 8)):
        p = marches(0, W, q); falaise(im, p, 222, (pal('58b090 a4dca4'), 6), CORAIL[:3], pal('8c4868 9c5470 a8607c'), sd); r = rd(sd)
        for i in range(22):
            x = r.randrange(0, 640)
            if p[x] < 236: feuillage(im, x, p[x]+3, 30, 9, pal('1c6c64 2c9470 58b87c a8e094'), i+sd, 3)
    # l'eau : elle va d'une rive à l'autre, le soleil s'y casse
    m = Y >= 214; eau = pal('1c7c98 2c98ac 4cb8bc 84d8cc'); n = bruit(W, H, (60, 4), 12, 3)+(Y-270)*-.0022; im[m] = eau[np.clip((n*5.4-.7).astype(int), 0, 3)][m]; R(im, 0, 214, W, 215, '#c8f4e4')
    c = m & (np.abs(X-432-(bruit(W, H, (30, 3), 5)-.5)*60) < 15+(Y-214)*.12) & (bruit(W, H, (26, 2), 6) > .47); im[c] = hx('#fff0c8'); touches(im, m, '#c8f4e4', 120, 3, (4, 14)); touches(im, m, '#1c7c98', 120, 4, (5, 16))
    # la rive où l'on se bat
    bo = 268+bruit(W, 1, (50, 1), 5)[0]*8+np.clip((X[0]-330)/9, 0, 60); m = Y > bo[None]; so = pal('3c9484 54ac8c 7cc49c b0e0a8'); n = bruit(W, H, (54, 5), 21, 3)+(Y-300)*-.0016; im[m] = so[np.clip((n*5.6-.9).astype(int), 0, 3)][m]; im[(Y > bo[None]-5) & (Y <= bo[None])] = hx('#a8607c'); im[(Y > bo[None]-7) & (Y <= bo[None]-5)] = hx('#e8fff0'); im[m & (Y < bo[None]+2)] = hx('#d0f4b8')
    ch = m & (np.abs(X-165-(bruit(W, H, (30, 6), 7)-.5)*70) < 74+(Y-268)*1.1); sa = pal('d08c64 e4a878 f4c898 fce4bc'); im[ch] = sa[np.clip((n*5.6-.9).astype(int), 0, 3)][ch]; touches(im, m & ~ch, '#2c7c74', 120, 5, (3, 10)); touches(im, m & ~ch, '#d0f4b8', 90, 6, (3, 9)); touches(im, ch, '#b8705c', 60, 7, (3, 10)); touches(im, ch, '#fff4d8', 50, 8, (3, 9))
    # les deux gués : l'un porte True, l'autre False
    for k, (x0, y0, dx, dy, t, col) in enumerate(((350, 254, 24, -8, 'True', '#2c7c3c'), (480, 268, 26, -9, 'False', '#a82c1c'))):
        for i in range(4):
            if k and i == 2: continue
            x, y = x0+i*dx, y0+i*dy; w = 12-i*1.6; R(im, x-w-2, y+1, x+w+2, y+2, '#e8fff0'); relief(im, [(x-w, y+1), (x-w*.7, y-w*.4), (x+w*.6, y-w*.45), (x+w, y+1)], pal('6c5c84 9c8ca4 ccbcbc f4e8d8'), 5, seed=i+3)
        x, y = x0-14, y0+30+k*12; F(im, tube([(x, y), (x, y-22)], 3), '#84543c'); w = 6+len(t)*4; R(im, x-w-1, y-32, x+w+1, y-16, '#5c3834'); R(im, x-w, y-31, x+w, y-17, '#ffe9b8'); texte(im, x+.5, y-32, t, col, ancre='m')
    relief(im, [(588, 350), (598, 328), (622, 322), (640, 336), (640, 352)], pal('6c5c84 9c8ca4 ccbcbc f4e8d8'), 12, seed=4)
    return im
def d_fleuve():
    F0 = fond2(); o = []; r0 = rd(11); R_ = [(r0.randrange(0, W), r0.randrange(220, 330), r0.randint(8, 30), r0.random()) for _ in range(90)]; bo = 268+bruit(W, 1, (50, 1), 5)[0]*8+np.clip((X[0]-330)/9, 0, 60)
    im1 = np.zeros((H, W, 3))
    for f in range(6):
        im = F0.copy(); v = math.sin(T2*f/6)*2.2
        for x, y, w, p in R_:      # le courant : des traits clairs qui glissent, chacun revient à sa place
            a = (f/6+p) % 1; x1 = int(x+a*26); l = int(w*math.sin(math.pi*a))
            if l > 2 and y < bo[min(W-1, x1)]-9 and y < bo[min(W-1, x1+l)]-9: R(im, x1, y, x1+l, y+1, '#c8f4e4' if p > .35 else '#fffbe8')
        # le radeau, amarré
        x, y = 262, 254+(1 if f in (2, 3, 4) else 0); R(im, x-24, y+3, x+26, y+5, '#1c7c98'); [relief(im, rect(x-24, y-6+k*4, x+24, y-2+k*4), BOIS[1:], 3, seed=k+2) for k in range(2)]; F(im, tube([(x, y-6), (x, y-40)], 2), '#5c3834'); F(im, [(x+2, y-39), (x+23+v, y-24), (x+2, y-12)], '#fff0cc'); F(im, [(x+2, y-24), (x+23+v, y-24), (x+2, y-12)], '#f0c8a0')
        for x, y, h, s in ((22, 318, 13, 1), (300, 300, 12, 2), (96, 296, 10, 3), (286, 352, 13, 4), (402, 352, 13, 5), (520, 348, 13, 6), (54, 350, 12, 7), (460, 338, 10, 8), (560, 356, 12, 9)): touffe(im, x, y, ['#1c6c64', '#2c9470', '#6cc488', '#c8f0a8'], s, h, 11, v)
        for i, (x, y) in enumerate(((284, 292), (290, 295), (297, 292), (12, 284), (18, 286), (420, 296), (426, 299), (574, 312), (580, 314))): h = 26+i % 3*5; F(im, tube(courbe((x, y), (x+1, y-h*.5), (x+1+v, y-h)), [2, 1.5, 1]), '#2c9470'); F(im, tube([(x+1+v*.8, y-h-6), (x+1+v*.9, y-h+3)], 4), '#84543c')
        for x, y, sg, s in ((-4, 362, 1, 1), (644, 362, -1, 2)):
            for i in range(5): a = math.radians(18+i*17); L = 54-i*3; c = ('#1c3c5c', '#24546c')[i % 2]; ex, ey = x+sg*math.cos(a)*L+v*.8, y-math.sin(a)*L; mx, my = x+sg*math.cos(a+.25)*L*.6, y-math.sin(a+.25)*L*.6; F(im, tube(courbe((x, y), (mx, my), (ex, ey)), [6, 10, 1]), c)
        o.append(im)
    return o
G = dict(py_equal=(py_equal, 8, 0), py_truthy=(py_truthy, 8, 0), py_range=(py_range, 8, 0), py_break=(py_break, 8, 0), py_while=(py_while, 8, 0))
G.update({'m-boss2': (m_boss2, 5, 0), 'm-cor2': (corniche2, 1, 0), 'd-fleuve': (d_fleuve, 7, 0)}); G.update({f'm2-deco{v}': (m2_deco(v), 1, 0) for v in range(5)})
CADRE = {'d-fleuve': (0, W, 0, H)}
