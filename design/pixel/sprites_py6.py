"""Zone 6 du Python : les Cascades des Exceptions, dans l'air mouillé du matin. Tout ce qui tombe finit par être rattrapé, ou pas."""
from decors_py import *
ROC = pal('2c4460 4c6890 6c8cb0 a4c4d8 dcf0f0'); EAU = pal('2c9494 44b0a4 90dcc4 e0fcec')
def py_zero():
    """Grenouille Zéro-Division : 6 / 0. Elle saute dans le zéro : plouf, il n'y a pas de fond."""
    A = pal('6c1010 b42418 ec4c24 ff8c40 ffd080'); B = pal('142c6c 2454a8 4c8ce0'); o = []
    for f in range(12):
        s = Dessin(); s.ombre(CX, 98, 5)
        s.vol(forme((CX-98, SOL), (CX-92, SOL-34), (CX-66, SOL-44), (CX-34, SOL-38), (CX-26, SOL)), ROC, 12, 3); plaque(s, CX-60, SOL-16, '6 / 0', 1)
        s.vol(rond(CX+42, SOL-10, 56, 13), ROC, 6, 5); s.plat(rond(CX+42, SOL-12, 47, 9), '#0c2c44'); s.plat(rond(CX+42, SOL-11, 44, 7), '#1c7484'); s.lettre(CX+42, SOL-10, '0', '#90dcc4', 1)
        if f < 4 or f == 11: x, y, a, tire = CX-62, SOL-42+(3 if f == 3 else 0), 0, 0
        elif f < 7: t = (f-3)/4; x, y, a, tire = CX-62+t*104, SOL-42-math.sin(t*3.14)*78+t*20, -28+t*80, 1
        else: x = None
        if x is not None:
            q = tf(x, y, a)
            for d in (3, 0): s.vol(tb(q(*(((-14, -8), (-34, -4), (-52, 8)) if tire else ((-12, -8), (4, -14+d), (-20, -1)))), 10, 8, 5), B, 5, 3+d); s.vol(tb(q((12, -12), *(((26, -6), (38, -2)) if tire else ((18, -4), (24, 0)))), 6, 5, 4), B, 3, 5+d)
            s.vol(forme(*q((-22, -4), (-18, -22), (6, -36), (28, -32), (32, -20), (14, -6))), A, 13, 4, .3); [s.plat(rond(*q(p)[0], 2.6), '#2c0c14') for p in ((-8, -20), (2, -28), (-14, -11), (6, -16))]; e = q((17, -33))[0]; s.vol(rond(*e, 7), A, 4, 5); s.plat(rond(*e, 4.6), '#fff4b0'); s.plat(rond(e[0]+1, e[1], 2.2), '#140c14'); s.plat(tb(q((20, -20), (31, -22)), 1.8), '#6c1010')
        if f in (7, 8, 9):
            k = f-7
            for i in range(9): a = math.radians(-160+i*17.5); r = (24, 42, 50)[k]; X_, Y_ = CX+42+math.cos(a)*r*.9, SOL-14+math.sin(a)*r+k*k*7; s.vol(tb([(CX+42+math.cos(a)*r*.4, SOL-14+math.sin(a)*r*.4+k*k*5), (X_, Y_)], 6-k, 3), EAU, 3, i) if k < 2 else s.plat(rond(X_, Y_, 2.4), '#90dcc4')
        if 7 <= f < 11: s.vol(tb(anneau(CX+42, SOL-12, 14+(f-7)*9, 3+(f-7)*1.4, 0, 360, 30), 2), EAU[2:], 1, 3); plaque(s, CX+10, SOL-108, 'ZeroDivisionError', 1, '#5c1020', '#ffffff', '#ff8a70')
        o.append(s.image())
    return o
def py_value():
    """Iguane ValueError : int("douze"). Il goûte le mot : ce n'est pas un nombre. Toutes ses épines se dressent."""
    A = pal('24402c 40703c 7ca848 bcd868 f0f4a0'); E_ = pal('a83814 f07028 ffc060'); o = []
    for f in range(12):
        s = Dessin(); fache = 6 <= f < 11; q = tf(CX-16+(2 if fache and f % 2 else 0), SOL); s.ombre(CX-10, 92, 5)
        s.vol(tb(courbe(*q((-34, -26), (-64, -20), (-80, -4), (-60, -3), (-30, -4))), 22, 15, 9, 6, 3), A, 8, 3)
        for x, d in ((-28, -8), (30, 8)): s.vol(tb(q((x, -28), (x+d*1.6, -22), (x+d, -4)), 14, 11, 9), A, 5, 4); [s.vol(tb(q((x+d+k*4, -4), (x+d+k*8+2, 0)), 4, 2), E_, 2, 3) for k in (-1, 0, 1)]
        n = 11; L = 26 if fache else 12
        for i in range(n): t = i/(n-1); x = -52+t*98; y = -44-math.sin(t*2.6)*15; s.vol(q((x-6, y+6), (x-4-(0 if fache else 6), y-L*(.6+.4*math.sin(t*3.1))), (x+6, y+5)), E_, 3, i)
        s.vol(forme(*q((-50, -26), (-36, -50), (4, -60), (38, -54), (46, -34), (30, -16), (-34, -14))), A, 17, 5, .3)
        s.vol(forme(*q((30, -44), (36, -70), (60, -76), (84, -62), (86, -50), (64, -40), (40, -34))), A, 14, 6); s.vol(forme(*q((44, -40), (62, -40), (66, -24), (54, -14), (46, -26))), E_, 7, 7); e = q((60, -64))[0]; s.plat(rond(*e, 6), '#ff4030' if fache else '#ffdc5c'); s.plat(rond(*e, 1.8, 5), '#140c14'); s.plat(tb(q((52, -73), (70, -70)), 2.6), '#24402c'); s.plat(tb(courbe(*q((60, -47), (74, -49), (85, -54))), 2), '#24402c')
        mx, my = q((85, -53))[0]
        if f in (3, 4, 5): s.plat(tb([(mx-2, my), (mx+(4, 10, 6)[f-3], my+3)], 3), '#e8344e')
        d = (22, 20, 18, 14, 10, 8, 14, 22, 28, 28, 28, 24)[f]; plaque(s, CX+74+d*.5, my-14-(0 if f < 6 else (10, 18, 20, 12, 4, 0)[f-6])+30 if f < 3 else my+18, '"douze"', 1, '#ffffff' if fache else '#ffe9b8', '#d8402c' if fache else '#1c3c5c')
        plaque(s, CX-40, SOL-112, 'ValueError' if fache else 'int( )', 1, '#5c1020' if fache else '#24402c', '#ffffff', '#ff8a70' if fache else '#7ca848'); o.append(s.image())
    return o
def py_finally():
    """Limace Finally : try, puis return… et elle passe quand même, la dernière, à chaque fois."""
    A = pal('4c2450 804078 c06c98 f0a4a8 ffdcc4'); V = pal('8c6410 d8a02c ffdc6c'); o = []
    for f in range(12):
        s = Dessin(); et = 0 if f < 3 else 1 if f < 6 else 2; b = math.sin(T2*f/6); dx = -10+f*1.6 if f < 11 else 0; q = tf(CX-4+dx, SOL); s.ombre(CX, 92, 4)
        s.vol(tb([(CX-98, SOL-2), (CX-40+dx, SOL-2)], 4), EAU[1:], 2, 3)
        s.vol(forme(*q((-84, -2), (-70, -14-b), (-38, -30+b*2), (0, -40-b*2), (32, -40+b), (46, -20), (66, -4), (60, 0), (-60, 1))), A, 16, 4, .34); s.vol(tb(courbe(*q((26, -22), (46, -42), (56, -62), (58, -72))), 34, 28, 24), A, 13, 5)
        for x, r in ((-44, 4), (-24, 5), (-4, 6), (16, 5)): s.vol(rond(*q((x, -24-r))[0], r, r*.8), V, 3, int(abs(x)))
        for m, x in ((0, 50), (1, 68)): p = q((x, -78), (x+4+m*5, -98+b*2), (x+6+m*7, -106+b*2)); s.vol(tb(p, 6, 4), A, 3, 3); s.oeil(*p[2], 6, 1.5, 0, f == 8, paup='#c06c98')
        s.plat(tb(courbe(*q((55, -63), (62, -60), (68, -64))), 2.2), '#4c2450')
        for i, (t, x) in enumerate((('try', -72), ('return', -14), ('finally', 56))): on = et == i; plaque(s, CX+x, SOL-134-(4 if on else 0), t, 1, '#ffdc5c' if on else '#4c5c74', '#4c2450' if on else '#a4c4d8', '#ffffff' if on else '#2c4460')
        for i, x in enumerate((-46, 22)): s.lettre(CX+x, SOL-133, '>', '#ffffff', 1)
        o.append(s.image())
    return o
def py_import():
    """Crâne Import : import numpi. Il fouille son étagère : math, json… la troisième place est vide."""
    A = pal('5c4c44 98846c d0bc94 f0e4c0 fffcec'); o = []
    for f in range(12):
        s = Dessin(); non = f >= 6 and f < 11; mach = 7 if f in (6, 8, 10) else 3 if f in (7, 9) else 0; reg = (-1, -1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0)[f]; q = tf(CX+(1 if non and f % 2 else 0), SOL-40); s.ombre(CX, 88, 5)
        s.vol(rect(CX-82, SOL-6, CX+82, SOL), BOIS, 3, 3, .4, mat=2); s.vol(rect(CX-82, SOL-42, CX+82, SOL-36), BOIS, 3, 4, .4, mat=2); [s.vol(rect(CX+x-3, SOL-40, CX+x+3, SOL-4), BOIS, 3, 5) for x in (-79, -27, 27, 79)]
        for i, t in enumerate(('math', 'json')): x = CX-53+i*53; on = reg == i-1 and f < 4; s.vol(rect(x-20, SOL-33, x+20, SOL-7), (pal('24587c 3c88a8 80c8d0'), pal('7c3430 c05c40 f09c64'))[i], 4, i+3); s.lettre(x, SOL-19, t, '#ffffff', 1)
        c = '#ff5c3c' if non and f % 2 == 0 else '#fff4d8'; vide(s, CX+34, SOL-33, CX+72, SOL-7, c); s.lettre(CX+53, SOL-19, '?', c, 2)
        s.vol(forme(*q((-30, -18+mach), (-24, 0+mach*.4), (0, 3+mach*.4), (24, 0+mach*.4), (30, -18+mach))), A, 8, 4); [s.rect(*q((x-3, -17+mach))[0], *q((x+3, -9+mach))[0], '#fffcec') for x in (-16, -8, 0, 8, 16)]
        s.vol(forme(*q((-34, -28), (-48, -56), (-40, -94), (0, -108), (40, -94), (48, -56), (34, -28), (24, -16), (-24, -16))), A, 26, 5, .3); s.plat(q((-24, -20), (24, -20), (22, -15), (-22, -15)), '#5c4c44') if mach else None; [s.rect(*q((x-3, -24))[0], *q((x+3, -15))[0], '#fffcec') for x in (-20, -12, -4, 4, 12, 20)]
        for m in (-1, 1): e = q((m*19, -56))[0]; s.plat(rond(*e, 13, 14), '#1c2434'); s.plat(rond(e[0]+reg*5, e[1]+3, 3.4), '#ff5c3c' if non else '#8cf0e0')
        s.plat(q((0, -44), (6, -32), (-6, -32)), '#1c2434'); s.plat(tb(q((14, -106), (8, -92), (16, -84), (12, -76)), 1.8), '#5c4c44'); [s.vol(rond(*q((x, y))[0], 10, 4), VERT, 3, 3) for x, y in ((-26, -100), (-12, -106), (36, -90))]; s.vol(tb(courbe(*q((-34, -98), (-46, -80), (-42, -64))), 4, 2), VERT, 2, 2)
        plaque(s, CX, SOL-164, 'ModuleNotFoundError' if non else 'import numpi', 1, '#5c1020' if non else '#2c4460', '#ffffff', '#ff8a70' if non else '#6c8cb0'); o.append(s.image())
    return o
def py_except():
    """Scorpion Except, façon Primal Planet : un except tout nu. Son dard attrape tout : ValueError, KeyError… et même Ctrl+C."""
    A = pal('1c0814 480c1c 881c24 cc4028 ff8c50'); O_ = pal('8c4c10 d89020 ffd050 fff4b0'); so = 340; cx = CX; o = []
    for f in range(12):
        s = Dessin(); b = math.sin(T2*f/12)*1.5; k = f//4; ph = f % 4; q = tf(cx, so); cote = (-1, 1, -1)[k]
        # la queue, derrière, qui revient par-dessus la tête
        bout = {0: (cote*52, -206), 1: (cote*22, -196), 2: (0, -190), 3: (0, -198)}[ph]; c = courbe(*q((0, -130), (cote*-54, -168), (cote*-74, -234), (cote*-26, -282), (cote*34, -268), (bout[0], bout[1]-26)), n=12); s.vol(tb(c, 42, 38, 34, 30, 26, 20), A, 15, 3); [s.vol(rond(*c[i], 19-i*.13), A, 11, i % 9, .3) for i in range(5, len(c)-3, 8)]
        for m in (-1, 1):
            z = tf(cx, so, 0, 1, m)
            for i in range(3): g_ = (82+i*17, -132+i*20); s.vol(tb(z((36, -104+i*6), g_, (92+i*20, -60), (74+i*30, -1)), 17, 15, 11, 5), A, 7, 4+i, biais=-.04*(2-i)); s.vol(rond(*z(g_)[0], 8.5), O_, 4, i)
            ou = 9 if ph in (0, 1) else 2; s.vol(tb(courbe(*z((44, -128), (86, -150+b), (108, -184+b))), 24, 22), A, 11, 7); s.vol(forme(*z((92, -184+b), (88, -214+b), (100+ou*.4, -250+b), (116-ou*.3, -258+b), (112, -222+b), (122, -188+b))), A, 14, 8); s.vol(forme(*z((112, -186+b), (122+ou*.5, -216+b), (120+ou, -248+b), (140+ou*.6, -224+b), (138, -192+b))), A, 11, 9); [s.plat(z((112, -228+j*11+b), (119, -224+j*11+b), (112, -220+j*11+b)), '#fff4b0') for j in range(3)]
        s.vol(forme(*q((-60, -104), (-58, -146), (-30, -168), (30, -168), (58, -146), (60, -104), (38, -76), (-38, -76))), A, 28, 5, .34, mat=1); [s.plat(tb(courbe(*q((-54+i*4, -98+i*9), (0, -90+i*9), (54-i*4, -98+i*9))), 2), '#1c0814') for i in range(2)]
        for x, y, r in ((-20, -146, 9), (20, -146, 9), (-40, -136, 5), (40, -136, 5), (-7, -160, 4), (7, -160, 4)): e = q((x, y))[0]; s.plat(rond(*e, r+1.6), '#1c0814'); s.plat(rond(*e, r), '#ffe23c'); s.plat(rond(*e, r*.3, r*.75), '#1c0814')
        for m in (-1, 1): z = tf(cx, so, 0, 1, m); s.vol(tb(courbe(*z((13, -86), (22, -72), (8, -62))), 13, 10, 3), O_, 5, 4)
        plaque(s, cx, so-112, 'except:', 2, '#1c0814', '#ffe9b8', '#ff8c50')
        x, y = q(bout)[0]; s.vol(forme((x-15, y-28), (x-17, y-16), (x-4, y+2), (x+4, y+2), (x+17, y-16), (x+15, y-28), (x, y-36)), O_, 11, 6); s.vol([(x-6, y-4), (x+6, y-4), (x+cote*-3, y+20)], O_, 3, 7)
        t = ('ValueError', 'KeyError', 'Ctrl+C')[k]; px = cx+cote*(58 if ph == 0 else 24 if ph == 1 else 0); plaque(s, px if ph < 2 else x, y+25, t, 1, '#ffffff' if ph == 2 else '#ffe9b8', '#d8402c' if k < 2 else '#1c5ca8')
        if ph == 2: eclat(s, x+22, y+12, 10)
        o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : les cascades
_R = np.random.RandomState(4); _PH = np.repeat(_R.rand(330)*T2, 2); _KK = np.repeat(_R.randint(1, 3, 330), 2)
def chute(im, x, y0, y1, w, f, tons, ev=0):
    """Rideau d'eau qui boucle en 6 images."""
    T = pal(tons); a, b = int(x-w/2-ev), int(x+w/2+ev); yy = np.arange(int(y0), int(y1))[:, None]; xx = np.arange(max(0, a), min(W, b))[None]; v = np.sin(T2*(_KK[xx]*yy/48-f/6)+_PH[xx])*.5+.5; m = np.abs(xx-x) < w/2+ev*(yy-y0)/(y1-y0)+np.sin(yy*.4+x)*1; z = im[int(y0):int(y1), max(0, a):min(W, b)]; z[m] = T[np.clip((v*len(T)).astype(int), 0, len(T)-1)][m]
def ecume(im, x, y, w, f, c=('#90dcc4', '#d8f8ec', '#ffffff')):
    r = rd(int(x))
    for i in range(int(w/3.2)): a = r.uniform(-.62, .62); p = r.randint(0, 5); h = ((f+p) % 6)/6; F(im, rond(x+a*w, y-h*7+abs(a)*4, 5-h*3, 3.4-h*2), c[i % 3])
def fond6():
    im = ciel('78c4dc 94d4e0 b0e0dc ccecdc e4f4e0 f8fcec', 200, 17, ((90, 40, 150), (330, 26, 180), (560, 64, 150)), ('#ffffff', '#d8f0ec'))
    for i, c in enumerate(('#f4b0a4', '#f8dca0', '#bce4a8', '#98d4e4', '#b4b4e0')): d = np.hypot(X-300, (Y-262)*1.1); m = (d > 206-i*6) & (d < 212-i*6) & ((X+Y) % 2 == 0) & (Y < 240); im[m] = hx(c)
    p = marches(0, W, [(0, 92), (60, 112), (150, 136), (250, 150), (350, 140), (440, 118), (540, 96)]); falaise(im, p, 262, (pal('70b8a4 94d0ac'), 4), pal('88b4c8 9cc4d0 b0d4d8'), pal('7ca4bc 88b0c4 94bccc'), 6)
    r = rd(5); [feuillage(im, x, p[min(W-1, x)]+3, 30, 9, pal('58a094 78bca0 9cd4ac'), i, 3) for i, x in enumerate(r.randrange(0, 640) for _ in range(20))]
    p = marches(0, W, [(0, 150), (56, 166), (120, 214), (176, 400), (400, 218), (450, 172), (520, 140), (600, 158)]); falaise(im, p, 268, (pal('2c8468 58b47c'), 6), pal('4c6890 6484a8 88a8c4'), pal('34507c 405c88 4c6890'), 9)
    [feuillage(im, x, p[x]+3, 34, 11, pal('1c6458 2c8468 58b47c a0dc90'), i+3, 5) for i, x in enumerate(x for x in (r.randrange(0, 640) for _ in range(44)) if p[x] < 300)]
    # le bassin, puis la dalle moussue où l'on marche
    m = (Y > 256) & (Y < 300); T = pal('2c9494 44b0a4 6cc8b4 a4e4cc'); n = bruit(W, H, (60, 3), 31, 3); im[m] = T[np.clip((n*5.4-.8).astype(int), 0, 3)][m]
    bo = onde(286, 10, 90, 5); m = sol(im, bo, '58748c 7490a4 94b0b8 bcd4d0', '#e8fcf0', 21, t1='#4c6484', t2='#dcecdc'); n = bruit(W, H, (80, 14), 41, 3); g = m & (n > .56); im[g] = pal('2c8468 48a070 78c080')[np.clip(((bruit(W, H, (34, 4), 9, 2)-.2)*5).astype(int), 0, 2)][g]
    r = rd(6); [F(im, tube([(x, y), (x+r.randint(-20, 20), y+r.randint(10, 20)), (x+r.randint(-34, 34), y+30)], 1.2), '#4c6484') for x, y in ((60, 312), (200, 304), (330, 318), (450, 310), (580, 322))]
    for x, y, w in ((226, 284, 26), (290, 292, 34), (368, 282, 22), (30, 292, 30)): relief(im, forme((x-w, y), (x-w*.8, y-w*.5), (x, y-w*.7), (x+w*.8, y-w*.45), (x+w, y)), ROC, w*.35, seed=w)
    return im
def d_cascades():
    F0 = fond6()
    def g(im, f, v):
        chute(im, 262, 150, 262, 40, f, 'a4d4dc bce4e4 d8f4f0 f4fffc', 3); chute(im, 330, 146, 262, 18, f, 'a4d4dc bce4e4 d8f4f0 f4fffc', 2)
        chute(im, 90, 170, 272, 46, f, '6cc4c8 90dcd4 c4f4e8 ffffff', 5); chute(im, 486, 176, 272, 54, f, '6cc4c8 90dcd4 c4f4e8 ffffff', 6); chute(im, 612, 160, 274, 34, f, '6cc4c8 90dcd4 c4f4e8 ffffff', 4)
        for x, y, w in ((262, 262, 44), (330, 262, 20), (90, 273, 52), (486, 274, 62), (612, 276, 40)): ecume(im, x, y, w, f)
        r = rd(12)
        for i in range(34): x, y, w, p = r.randrange(130, 450), r.randrange(262, 284), r.randint(6, 18), r.randint(0, 5); (R(im, x+((f+p) % 6), y, x+((f+p) % 6)+w, y+1, '#e0fcec') if (f+p) % 6 < 4 and (im[min(H-1, y), x] != hx('#e8fcf0')).any() and y < 278 else None)
        for x, y, h, s in ((18, 322, 12, 1), (146, 306, 10, 2), (306, 336, 12, 3), (420, 330, 12, 4), (548, 316, 11, 5), (610, 340, 13, 6)): touffe(im, x, y, ['#1c6458', '#2c8468', '#58b47c', '#d0f4a8'], s, h, 11, v)
        avant(im, v, '#143c54', '#1c5460')
    return anime(F0, g)
def m_chute(s, x, y): s.ombre(x, 17, 4, y, '#5c4478', .5); s.vol(forme((x-17, y), (x-16, y-22), (x-8, y-32), (x+9, y-32), (x+16, y-20), (x+17, y)), ROC, 7, 3); s.rect(x-5, y-30, x+5, y-1, '#90dcd4'); [s.rect(x-4+i*3, y-28+i*5, x-3+i*3, y-12+i*4, '#ffffff') for i in range(3)]; s.plat(rond(x, y-1, 10, 3), '#ffffff')
FA = pal('1c6458 2c8468 58b47c a0dc90')
G, CADRE = zone(6, dict(py_zero=(py_zero, 7), py_value=(py_value, 6), py_finally=(py_finally, 6), py_import=(py_import, 6), py_except=(py_except, 6)), 'cascades', d_cascades, py_except,
 (lambda s, x, y: petit_arbre(s, x, y, 42, FA, 2), lambda s, x, y: petit_arbre(s, x, y, 34, FA, 5), m_chute, lambda s, x, y: rocher(s, x, y, 13, 4, ROC), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, 'try'))), pal('4c6890 6c8cb0 a4c4d8'), pal('2c9494 44b0a4 90dcc4'))
