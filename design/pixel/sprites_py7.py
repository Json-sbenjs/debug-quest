"""Zone 7 du Python : le Temple des Objets, en plein soleil. Des moules, et les statues qui en sortent."""
from decors_py import *
from sprites_py3 import singe
from sprites_py5 import porte
OCR = pal('6c2c20 a4502c cc7438 eca45c fcdc98'); JADE = pal('0c4c44 1c8468 50bc88 b0ecb0'); PIE = pal('5c4840 8c7460 b8a080 dccca4 fcf4d4')
def py_self():
    """Macaque Sans-Self : def cri(): sans rien entre les parenthèses. Python lui envoie quand même self, sur la tête."""
    A = pal('3c3448 645c74 9c94a4 d0c8cc f8f0e8'); FA = pal('a83c34 e0685c ffa890'); o = []
    for f in range(12):
        s = Dessin(); s.ombre(CX, 62, 5); choc = 0 if f < 5 else 2 if f < 7 else 1; x = CX; t = 3 if f == 5 else 0
        s.vol(rect(CX-52, SOL-36, CX+52, SOL), OCR, 8, 3, .4, mat=1); s.vol(rect(CX-58, SOL-42, CX+58, SOL-34), OCR, 4, 4, .3); plaque(s, CX, SOL-16, 'def cri():', 1)
        mains = ((x-26, SOL-62), (x+26, SOL-62)) if f < 5 else ((x-12, SOL-108+t), (x+12, SOL-108+t)); singe(s, x, SOL-66+t, mains, ((-20, 22-t), (20, 22-t)), choc, A, FACE_=FA)
        if f < 5: y = SOL-168+f*f*3.2; px = x
        elif f == 5: y = SOL-112; px = x
        else: k = f-5; px = x+k*11; y = min(SOL-8, SOL-112-k*16+k*k*6)
        g = Dessin(); plaque(g, px, y, 'self', 1, '#ffffff', '#1c8468', '#0c4c44'); poser(s, g, trame=(0 if f < 10 else f-9))
        if f in (5, 6): eclat(s, x-30, SOL-116, 11); eclat(s, x+31, SOL-120, 9)
        if f >= 7: plaque(s, x-14, SOL-140, 'TypeError', 1, '#5c1020', '#ffffff', '#ff8a70')
        o.append(s.image())
    return o
def py_attr():
    """Spectre d'Attribut : l'objet a un nom et un age. Il demande chat.nmo : ça n'existe pas."""
    A = pal('1c1434 382858 5c4484 8c70b0 c4a8d8'); o = []
    for f in range(12):
        s = Dessin(); ph = T2*f/12; b = math.sin(ph)*3; non = f >= 5 and f < 11; q = tf(CX-36, SOL-8+b); s.ombre(CX-36, 44, 5, k=.35)
        bas = [(-42+i*10.5, -10+(8 if i % 2 else -6)+math.sin(ph+i*1.3)*4) for i in range(9)]; s.vol(forme(*q((-42, -40), (-34, -92), (-20, -122), (4, -140), (20, -118), (32, -90), (42, -40), *bas[::-1]), n=4), A, 24, 4, .3); m = (s.a > 0) & (Y > SOL-28+b) & ((X+Y) % 2 == 0); s.a[m] = 0
        s.plat(forme(*q((-17, -100), (0, -124), (17, -100), (13, -80), (0, -74), (-13, -80))), '#0c0818'); [s.plat(rond(*q((m*7+2, -98))[0], 3.6 if non else 3, 4 if non else 2), '#ff5c3c' if non else '#8cf0c0') for m in (-1, 1)]; s.vol(tb(courbe(*q((-19, -100), (0, -132), (19, -100))), 5), A[2:], 2, 5)
        h = q((58, -84 if f < 2 else -58 if f < 4 else -30))[0]; s.vol(tb(courbe(q((24, -76))[0], ((h[0]+q((24, -76))[0][0])/2, h[1]+16), h), 24, 18, 13), A, 8, 5); [s.vol(tb([h, (h[0]+L, h[1]+d)], 4, 2), pal('a89ca0 dcd0c4 fcf8ec'), 2, 3) for L, d in ((14, 0), (7, 5), (5, 8))]
        s.vol(tb(courbe(*q((-26, -78), (-44, -56), (-34, -40))), 20, 16, 12), A, 8, 6)
        s.vol(rect(CX+42, SOL-114, CX+98, SOL), PIE, 7, 4, .4, mat=1); s.vol(rect(CX+38, SOL-120, CX+102, SOL-111), PIE, 4, 5)
        for i, t in enumerate(('nom', 'age')): plaque(s, CX+70, SOL-93+i*29, t, 1, '#ffdc5c' if f < 4 and f//2 == i else '#ffe9b8', w=21)
        c = '#d8302c' if f % 2 else '#8c1c20'; (s.rect(CX+47, SOL-46, CX+93, SOL-22, '#fff8e4'), vide(s, CX+47, SOL-46, CX+93, SOL-22, c), s.lettre(CX+70, SOL-33, 'nmo', c, 1)) if f >= 4 else vide(s, CX+47, SOL-46, CX+93, SOL-22, '#8c7460')
        if non: plaque(s, CX-20, SOL-160, 'AttributeError', 1, '#5c1020', '#ffffff', '#ff8a70')
        o.append(s.image())
    return o
def py_classvar():
    """Masque Partagé : deux masques, mais un seul sac pour la classe. Une noix tombe à gauche : elle est aussi à droite."""
    o = []
    for f in range(12):
        s = Dessin(); s.ombre(CX, 96, 5); plein = f >= 5; sur = f in (5, 6, 7)
        s.vol(tb([(CX-86, SOL-122), (CX+86, SOL-122)], 7), BOIS, 4, 3); s.vol(tb([(CX, SOL-4), (CX, SOL-126)], 9), BOIS, 5, 4); s.vol(tb([(CX-18, SOL-3), (CX+18, SOL-3)], 7), BOIS, 4, 3)
        for m, P_, t in ((-1, OCR, 'a'), (1, JADE, 'b')):
            x = CX+m*50; b = 2 if sur and f % 2 else 0; q = tf(x, SOL-60+b)
            for i in range(-2, 3): s.vol(q((i*9-5, -72+abs(i)*3), (i*12, -92+abs(i)*7), (i*9+5, -72+abs(i)*3)), (ROU_, OR_, JADE)[abs(i)], 3, i+3)
            s.vol(forme(*q((-34, -56), (-28, -72), (0, -78), (28, -72), (34, -56), (26, -20), (0, -4), (-26, -20))), P_, 18, 4, .32, mat=2)
            for d in (-1, 1): e = q((d*14, -50))[0]; s.plat(rond(*e, 9, 6.5), '#2c1014'); s.plat(rond(e[0]-m*(0 if sur else 1.5), e[1]+(2 if sur else 0), 3), '#ffe078'); s.vol(tb(q((d*5, -58), (d*24, -62)), 4), P_[2:], 2, 3)
            s.vol(q((-4, -52), (4, -52), (8, -34), (-8, -34)), P_, 5, 5, biais=.14); s.plat(rond(*q((0, -22))[0], 10, 5 if sur else 2.5), '#2c1014')
            # le sac
            y = SOL-22; s.vol(forme((x-26, y-20), (x-32, y+6), (x-22, y+20), (x+22, y+20), (x+32, y+6), (x+26, y-20)), pal('7c4c2c b07840 dcb070 f8dca4'), 13, 6, .3); s.plat(rond(x, y-20, 25, 5), '#3c1c18'); s.lettre(x, y+4, '['+('noix' if plein else '')+']', '#5c1020' if sur else '#3c1c18', 1)
            if plein: s.vol(rond(x, y-23-(3 if f == 5 else 0), 9), pal('4c2814 84502c c08c50'), 5, 4)
        if f < 5: s.vol(rond(CX-50, SOL-168+f*f*5 if f < 3 else SOL-148+(f-2)*36, 9), pal('4c2814 84502c c08c50'), 5, 4) if f != 3 else None
        s.plat(tb(courbe((CX-22, SOL-12), (CX, SOL-4), (CX+22, SOL-12)), 3), '#ffdc5c' if sur else '#b07840'); o.append(s.image())
    return o
ROU_ = pal('6c1420 b02c2c e85c3c ffa060')
def py_super():
    """Golem Super : il a oublié super().__init__(). Il ne lui manque que la moitié de lui-même."""
    o = []
    for f in range(12):
        s = Dessin(); g = Dessin(); b = 1 if f % 6 < 3 else 0; q = tf(CX, SOL); s.ombre(CX, 70, 5)
        for m in (-1, 1): z = tf(CX, SOL, 0, 1, m); g.vol(forme(*z((8, -40), (36, -42), (42, 0), (6, 0)), n=5), PIE, 12, 4, .4, mat=1); g.vol(forme(*z((44, -104+b), (70, -98+b), (76, -56+b), (50, -58+b)), n=5), PIE, 12, 5+m, .4, mat=1); g.vol(forme(*z((48, -58+b), (80, -60+b), (84, -24+b), (54, -20+b)), n=5), PIE, 12, 7, .4, mat=1)
        g.vol(forme(*q((-46, -110+b), (46, -110+b), (52, -66+b), (32, -34+b), (-32, -34+b), (-52, -66+b)), n=6), PIE, 24, 6, .4, mat=1); g.vol(forme(*q((-26, -146+b), (26, -146+b), (32, -112+b), (18, -102+b), (-18, -102+b), (-32, -112+b)), n=5), PIE, 14, 7, .4, mat=1)
        for m in (-1, 1): e = q((m*13, -126+b))[0]; g.rect(e[0]-7, e[1]-5, e[0]+7, e[1]+5, '#2c1c1c'); g.rect(e[0]-3, e[1]-3, e[0]+3, e[1]+3, '#ffb040' if f not in (6,) else '#2c1c1c'); g.vol(rond(*q((m*24, -148+b))[0], 9, 4), VERT, 3, 3)
        g.rect(*q((-12, -112+b))[0], *q((12, -109+b))[0], '#2c1c1c'); g.vol(rond(*q((0, -76+b))[0], 14), OCR, 6, 4); g.plat(rond(*q((0, -76+b))[0], 8), '#ffdc5c')
        plein = Dessin(); plein.im, plein.a = g.im.copy(), g.a.copy(); plein.a[X >= CX+3] = 0; poser(s, plein)
        vid = Dessin(); vid.im, vid.a = g.im.copy(), g.a.copy(); vid.a[X < CX+3] = 0; M = vid.a > 0; I = M.copy()
        for ax, d in ((0, 1), (0, -1), (1, 1), (1, -1)): I &= np.roll(M, d, ax)
        I2 = I.copy()
        for ax, d in ((0, 1), (0, -1), (1, 1), (1, -1)): I2 &= np.roll(I, d, ax)
        bord = M & ~I2 & ((X+Y+f//2*2) % 8 < 5) & (X > CX+4); s.im[bord] = hx('#d8302c' if f in (4, 5, 6, 7) else '#5c1c28'); s.a[bord] = 1
        if f in (4, 5): fa = Dessin(); fa.im, fa.a = vid.im, vid.a; poser(s, fa, trame=3)
        [s.lettre(*q((x, y+b))[0], '?', '#d8302c' if f in (4, 5, 6, 7) else '#5c1c28', 2) for x, y in ((26, -72), (66, -78), (24, -18))]
        plaque(s, CX, SOL-164, 'super().__init__()', 1, '#4c4048', '#4c4048', '#8c7460'); s.plat(tb([(CX-62, SOL-164), (CX+62, SOL-164)], 2), '#d8402c'); s.lettre(CX, SOL-163.5, 'super().__init__()', '#fff4d8', 1); o.append(s.image())
    return o
def py_mro():
    """Gardien MRO, façon Primal Planet : trois ancêtres sur le même corps. On cherche d'abord en B, puis en C, puis en A."""
    P_ = pal('2c1018 5c2020 98402c d07c3c f8c070'); O_ = pal('8c5410 d89c28 fcd858 fff8c0'); J = pal('0c3c3c 187060 40b088 a0ecb4'); so = 340; cx = CX; o = []
    for f in range(12):
        s = Dessin(); et = min(f//3, 3); b = math.sin(T2*f/12)*1.5; q = tf(cx, so)
        for m in (-1, 1):
            z = tf(cx, so, 0, 1, m); s.vol(forme(*z((34, -98), (72, -94), (78, -44), (84, 0), (36, 0), (38, -44)), n=5), P_, 18, 5, .36, mat=1); s.vol(z((34, 0), (36, -16), (88, -16), (94, 0)), O_, 6, 6); [s.vol(tb(z((38, -34-i*13), (78, -36-i*13)), 5), (O_, J)[i % 2], 2, i) for i in range(3)]
            s.vol(tb(z((62, -164+b), (104, -138+b), (112, -88+b)), 38, 32, 28), P_, 14, 7); s.vol(rond(*z((110, -76+b))[0], 21, 19), P_, 13, 8, .34); s.vol(tb(z((96, -112+b), (126, -106+b)), 11), O_, 4, 3); s.vol(forme(*z((52, -188+b), (84, -184+b), (96, -156+b), (66, -146+b))), O_, 11, 4)
        s.vol(forme(*q((-64, -178), (64, -178), (66, -120), (44, -80), (-44, -80), (-66, -120)), n=6), P_, 30, 6, .38, mat=1); s.vol(q((-52, -92), (52, -92), (44, -76), (-44, -76)), O_, 6, 5)
        s.vol(tb(q((0, -222), (0, -168)), 44, 54), P_, 16, 4, biais=-.08); s.vol(tb(courbe(*q((-34, -178), (0, -170), (34, -178))), 9), O_, 3, 5)
        def tete(x, y, k, T_, n, sd, genre):
            z = tf(cx+x, so+y+b, 0, k); on = et == n or et == 3; c = '#ffe23c' if on else '#6c3424'
            if genre == 'A': [s.vol(z((i*15-9, -40), (i*20, -70+abs(i)*9), (i*15+9, -40)), (O_, J, O_)[abs(i)], 5, i+4) for i in range(-2, 3)]
            if genre == 'B': [s.vol(tb(courbe(*z((m*18, -40), (m*34, -52), (m*30, -72))), 13*k, 4*k), O_, 4, 3) for m in (-1, 1)]
            if genre == 'C': s.vol(forme(*z((-10, -44), (0, -76), (12, -66), (10, -44))), ROU_, 7, 3)
            s.vol(forme(*z((-32, -34), (-24, -50), (24, -50), (32, -34), (26, 0), (0, 10), (-26, 0)), n=5), T_, 18, sd, .34, mat=2)
            for m in (-1, 1): e = z((m*14, -26))[0]; s.plat(rond(*e, 10*k, 7*k), '#1c0c10'); s.plat(rond(*e, 6*k, 5*k), c); s.plat(rond(*e, 2*k, 4*k), '#1c0c10'); s.vol(tb(z((m*4, -34), (m*25, -40)), 5*k), T_[1:], 2, 4)
            s.vol(z((-5, -26), (5, -26), (9, -12), (-9, -12)), T_, 5, 5, biais=.14); s.plat(z((-17, -7), (17, -7), (13, 4), (-13, 4)), '#1c0c10'); [s.plat(z((i*8-4, -7), (i*8+4, -7), (i*8, 1)), '#fff4d0') for i in (-1, 0, 1)]
        tete(-62, -196, .92, J, 0, 4, 'B'); tete(62, -196, .92, ROU_, 1, 5, 'C'); tete(0, -218, 1.08, P_, 2, 6, 'A')
        for i, (x, t) in enumerate(((-40, 'B'), (0, 'C'), (40, 'A'))): on = et == i or et == 3; plaque(s, cx+x, so-128, t, 2, '#ffdc5c' if on else '#5c2020', '#5c1020' if on else '#f8c070', '#2c1018', w=12)
        [s.lettre(cx+x, so-127, '>', '#fff8c0', 1) for x in (-20, 20)]; s.lettre(cx, so-84, 'mro()', '#5c2020', 1); o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : le temple
def statue(im, x, y, k, tons, sd):
    """Une statue assise, toujours la même : elle sort du moule."""
    q = lambda *p: [(x+a*k, y+b*k) for a, b in p]; relief(im, rect(x-19*k, y-10*k, x+19*k, y), tons, 4, seed=sd); relief(im, forme(*q((-15, -10), (-17, -34), (-9, -42), (9, -42), (17, -34), (15, -10)), n=4), tons, 7*k, seed=sd+1); relief(im, forme(*q((-12, -46), (-13, -64), (0, -70), (13, -64), (12, -46), (0, -40)), n=5), tons, 7*k, seed=sd+2)
    for m in (-1, 1): R(im, x+m*5*k-2, y-58*k, x+m*5*k+2, y-56*k, '#6c2c20'); relief(im, tube(q((m*15, -32), (m*17, -18), (m*7, -14)), [6*k, 5*k, 5*k]), tons, 3*k, seed=sd)
    R(im, x-4*k, y-50*k, x+4*k, y-49*k, '#6c2c20')
def fond7():
    im = ciel('48a4c4 70bcc8 9cd4c8 c8e4c0 f0f0c0 fcf4d0', 200, 23, ((120, 36, 160), (380, 58, 150), (560, 30, 170)), ('#fffff4', '#d8ecd0'))
    p = marches(0, W, [(0, 170), (70, 186), (170, 196), (320, 188), (430, 176), (560, 162)]); falaise(im, p, 262, (pal('98b070 bccc84'), 4), pal('e0b088 ecc49c f4d8b0'), pal('cc9878 d8a484 e0b090'), 6)
    r = rd(5); [feuillage(im, x, 262, 52, 24, pal('4c8c4c 74ac54 a8cc64 dcec90'), x+10, 4) for x in range(-6, 660, 34)]
    # la pyramide à degrés, son escalier et son sanctuaire
    cx = 176
    for i in range(6): w = 150-i*21; y = 266-i*24; relief(im, rect(cx-w, y-24, cx+w, y), pal('a4502c cc7438 e49450 fcd088'), 7, seed=i+2); R(im, cx-w, y-24, cx+w, y-22, '#fce4a8'); R(im, cx-w, y-2, cx+w, y, '#6c2c20'); [R(im, x, y-15, x+7, y-8, '#a4502c') for x in range(int(cx-w+10), int(cx+w-10), 19)]
    F(im, [(cx-30, 266), (cx-17, 122), (cx+17, 122), (cx+30, 266)], '#eca45c')
    for i in range(24): y = 266-i*6; w = 30-i*.55; R(im, cx-w, y-6, cx+w, y-4, '#fce4a8'); R(im, cx-w, y-1, cx+w, y, '#a4502c')
    relief(im, rect(cx-34, 88, cx+34, 122), pal('a4502c cc7438 e49450 fcd088'), 6, seed=9); relief(im, [(cx-42, 90), (cx-34, 78), (cx+34, 78), (cx+42, 90)], pal('0c4c44 1c8468 50bc88 b0ecb0'), 5, seed=4); F(im, rect(cx-10, 98, cx+10, 122), '#4c1c20'); [F(im, rond(cx+d, 104, 4, 3), '#ffdc5c') for d in (-22, 22)]
    m = sol(im, 264, 'c88040 dc9c54 ecb870 f8d898', '#fff0b8', 21, t1='#b06834', t2='#fff0c0')
    yy = [264, 274, 288, 306, 330, 362]; [R(im, 0, y, W, y+1, '#b06834') for y in yy[1:]]
    for j in range(5):
        for i in range(-14, 15): xa = 320+i*(46+j*17)+(j % 2)*24; F(im, tube([(xa, yy[j]), (xa+i*2.4, yy[j+1])], 1.1), '#b06834')
    # les moules et la rangée de statues
    for i, x in enumerate((392, 470, 548, 626)): relief(im, rect(x-34, 176, x+34, 272), pal('8c4428 b4602c d08040 eca45c'), 7, seed=i+3); F(im, [(x-24, 272), (x-24, 200), *[(x-24*math.cos(a), 200-18*math.sin(a)) for a in np.linspace(0, math.pi, 12)], (x+24, 200), (x+24, 272)], '#5c2424'); relief(im, rect(x-38, 166, x+38, 178), pal('a4502c cc7438 eca45c fce4a8'), 4, seed=i+8)
    for i, x in enumerate((392, 470, 626)): statue(im, x, 272, 1.12, pal('8c7460 b8a080 dccca4 fcf4d4') if i != 1 else pal('1c8468 50bc88 8cd8a0 d8fcc8'), i+2)
    relief(im, rect(548-21, 261, 548+21, 272), pal('8c7460 b8a080 dccca4 fcf4d4'), 4, seed=5)
    for x, y in ((370, 168), (508, 168), (60, 220), (292, 246), (130, 122), (590, 168)): feuillage(im, x, y+2, 34, 8, pal('4c8c4c 74ac54 a8cc64 dcec90'), x, 4)
    for x in (344, 24): relief(im, rect(x-9, 262, x+9, 292), pal('6c2c20 a4502c cc7438 eca45c'), 5, seed=x); relief(im, [(x-15, 254), (x+15, 254), (x+9, 264), (x-9, 264)], pal('8c5410 d89c28 fcd858'), 4, seed=x)
    return im
def d_temple():
    F0 = fond7()
    def g(im, f, v):
        for j, x in enumerate((344, 24)):
            for i, c in enumerate(('#d8402c', '#ff9c2c', '#fff0a0')): h = (26, 18, 10)[i]+[0, 4, 2, 5, 1, 3][(f+j*2+i) % 6]; w = 11-i*3.4; d = math.sin(T2*f/6+j+i)*2; F(im, forme((x-w, 254), (x-w*.8, 254-h*.45), (x+d, 254-h), (x+w*.8, 254-h*.4), (x+w, 254), (x, 257)), c)
            for i in range(3): a = ((f/6)+i/3) % 1; R(im, x+math.sin(a*6+i*2)*7, 232-a*40, x+math.sin(a*6+i*2)*7+2, 234-a*40, '#ffdc5c')
        for x, y, h, s in ((70, 300, 9, 1), (300, 296, 9, 2), (430, 316, 10, 3), (588, 306, 9, 4), (520, 344, 11, 5)): touffe(im, x, y, ['#4c8c4c', '#74ac54', '#a8cc64', '#f0f8a8'], s, h, 9, v)
        avant(im, v, '#4c1c2c', '#6c2c30')
    return anime(F0, g)
VT = pal('4c8c4c 74ac54 a8cc64 dcec90')
def m_pyr(s, x, y): s.ombre(x, 20, 4, y, '#5c4478', .5); [(s.vol(rect(x-20+i*5, y-7-i*7, x+20-i*5, y-i*7), OCR, 3, i+2), s.rect(x-20+i*5, y-7-i*7, x+20-i*5, y-6-i*7, '#fcdc98')) for i in range(4)]; s.rect(x-3, y-28, x+3, y, '#fcdc98'); [s.rect(x-3, y-3-i*4, x+3, y-2-i*4, '#a4502c') for i in range(7)]
def m_stat(s, x, y): s.ombre(x, 12, 3, y, '#5c4478', .5); s.vol(rect(x-10, y-6, x+10, y), OCR, 3, 3); s.vol(forme((x-8, y-6), (x-9, y-18), (x, y-22), (x+9, y-18), (x+8, y-6)), PIE, 5, 4); s.vol(rond(x, y-26, 7, 8), PIE, 4, 5); [s.rect(x+m*3-1, y-28, x+m*3+1, y-26, '#5c4840') for m in (-1, 1)]
G, CADRE = zone(7, dict(py_self=(py_self, 8), py_attr=(py_attr, 6), py_classvar=(py_classvar, 7), py_super=(py_super, 6), py_mro=(py_mro, 5)), 'temple', d_temple, py_mro,
 (m_stat, lambda s, x, y: petit_arbre(s, x, y, 36, VT, 5), m_pyr, lambda s, x, y: rocher(s, x, y, 13, 4, OCR), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, 'self'))), pal('a4502c cc7438 eca45c'), pal('d89c3c ecb850 fce08c'))
