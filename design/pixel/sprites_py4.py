"""Zone 4 du Python : le Village des Dictionnaires, à l'heure dorée. Chaque hutte a son nom, chaque nom a sa valeur."""
from decors_py import *
PIE = pal('4c3c54 78687c a89ca0 d4ccbc f8f4dc'); ROU = pal('6c1420 b02c2c e85c3c ffa060'); TUR = pal('144c5c 1c7c80 3cb4a4 8ce4c4'); MAS = pal('4c1c1c 843424 bc5c30 e49450 fcc880')
def cle(s, x, y, a=0, c=OR_, k=1.):
    q = tf(x, y, a, k); s.vol(tb(q((4, 0), (38, 0)), 6*k), c, 3, 2); [s.vol(tb(q((u, 0), (u, 9)), 5*k), c, 3, 3) for u in (29, 37)]; s.vol(rond(*q((-6, 0))[0], 11*k), c, 7, 4); s.plat(rond(*q((-6, 0))[0], 5*k), '#5c3014')
def py_key():
    """Masque Sans-Clé : on lui tend la clé "bob". Il ne la connaît pas : KeyError, il la recrache."""
    o = []
    for f in range(12):
        s = Dessin(); non = f in (6, 7, 8, 9); q = tf(CX-28+(2 if non and f % 2 else 0), SOL); s.ombre(CX-20, 74, 5); [s.vol(tb(q((x, -40), (x*1.5, -1)), 8), BOIS, 4, 3) for x in (-26, 26)]; s.vol(tb(q((-40, -10), (40, -10)), 6), BOIS, 3, 4)
        for i, x in enumerate(range(-44, 45, 11)): s.vol(q((x-6, -128+abs(x)*.3), (x*1.3, -160+abs(x)*.55), (x+6, -128+abs(x)*.3)), (ROU, TUR, OR_)[i % 3], 4, i)
        s.vol(forme(*q((-50, -118), (-40, -138), (0, -146), (40, -138), (50, -118), (44, -62), (24, -32), (0, -24), (-24, -32), (-44, -62))), MAS, 26, 5, .34, mat=2)
        for m in (-1, 1): z = tf(CX-28, SOL, 0, 1, m); [s.vol(tb(z((26+i*6, -78+i*13), (42+i*1, -84+i*13)), 4), (TUR, OR_, ROU)[i], 2, i) for i in range(3)]; s.plat(forme(*z((8, -104), (24, -116), (40, -106), (26, -96))), '#2c1014'); e = z((25, -106))[0]; s.plat(rond(*e, 5.5 if non else 4), '#ff3c2c' if non else '#ffe078'); s.vol(tb(z((6, -118), (24, -127), (42, -118)), 6), MAS, 3, 4, biais=.12)
        s.vol(q((-6, -112), (6, -112), (11, -80), (-11, -80)), MAS, 7, 6, biais=.12); s.plat(rond(*q((0, -62))[0], 12), '#2c1014'); s.plat(q((-6, -58), (6, -58), (10, -38), (-10, -38)), '#2c1014'); s.vol(tb(q((-15, -72), (0, -77), (15, -72)), 4), OR_, 2, 3)
        d = (62, 50, 36, 22, 12, 10, 14, 30, 48, 60, 64, 64)[f]; a = (0, 0, 0, 0, 0, 0, 12, 40, 80, 120, 160, 178)[f]; y = -62+(0 if f < 7 else min(54, (f-6)**2*5)); x, y = CX-28+d+20, SOL+y; g = Dessin(); cle(g, x+22 if f < 7 else x+14, y, 180+a, k=.9); poser(s, g)
        plaque(s, min(CX+72, x+34), y-22 if f < 9 else SOL-34, '"bob"', 1, '#ffffff' if non else '#ffe9b8', '#d8402c' if non else '#1c3c5c')
        if non: plaque(s, CX+48, SOL-132, 'KeyError', 1, '#5c1020', '#ffffff', '#ff8a70')
        o.append(s.image())
    return o
def py_immut():
    """Statue Immuable : on veut graver un C à la place du c. Le ciseau casse, le mot ne bouge pas."""
    o = []
    for f in range(12):
        s = Dessin(); choc = f in (4, 5); q = tf(CX-14+(1 if choc else 0), SOL); s.ombre(CX-14, 72, 5)
        s.vol(rect(*q((-62, -44))[0], *q((62, 0))[0]), PIE, 9, 3, .4, mat=1); s.vol(rect(*q((-68, -50))[0], *q((68, -42))[0]), PIE, 4, 4, .3)
        s.vol(forme(*q((-36, -50), (-42, -104), (-34, -152), (0, -164), (34, -152), (42, -104), (36, -50)), n=6), PIE, 24, 5, .4, mat=1); s.vol(q((-40, -134), (40, -134), (36, -120), (-36, -120)), PIE, 6, 6, biais=.14)
        for m in (-1, 1): z = tf(CX-14, SOL, 0, 1, m); s.plat(z((9, -118), (33, -120), (30, -104), (12, -104)), '#34243c'); s.rect(*(lambda e: (e[0]-3, e[1]-3, e[0]+3, e[1]+2))(z((21, -110))[0]), '#ffe078' if choc else '#a89ca0'); s.vol(forme(*z((40, -122), (50, -118), (48, -82), (40, -80))), PIE, 5, 7)
        s.vol(q((-7, -120), (7, -120), (14, -82), (-14, -82)), PIE, 8, 8, biais=.12); s.vol(q((-20, -74), (20, -74), (18, -64), (-18, -64)), PIE, 5, 9, biais=.1); s.rect(*q((-16, -70))[0], *q((16, -68))[0], '#34243c')
        for x, y in ((-34, -146), (30, -60), (-28, -56), (50, -6), (-56, -4)): s.vol(rond(*q((x, y))[0], 7, 3), VERT, 3, int(abs(x)) % 5)
        for i, c in enumerate('chat'): x = CX-14+(i-1.5)*27; on = i == 0 and choc; s.rect(x-11, SOL-37, x+11, SOL-7, '#34243c'); s.rect(x-10, SOL-36, x+10, SOL-8, '#ffffff' if on else '#e0d8c4'); s.lettre(x, SOL-21, c, '#34243c', 3 if False else 2)
        # le ciseau, et le C qu'il voudrait écrire
        x0 = CX-54; d = (46, 34, 20, 8, 0, 0, 10, 20, 28, 34, 38, 40)[f]; z = tf(x0-6-d*.55, SOL-24-d*.25, -8)
        if f < 6: s.vol(tb(z((-32, 0), (-12, 0)), 9), BOIS, 4, 3); s.vol(z((-12, -4), (4, -4), (10, 0), (4, 4), (-12, 4)), pal('5c6c84 98acbc e0f0f4'), 4, 3)
        else: y = min(SOL-5, SOL-24+(f-5)**2*4); s.vol(tb([(x0-26-d*.4, y), (x0-8-d*.4, y-4)], 9), BOIS, 4, 3); s.vol([(x0-d*.2, y-4), (x0+10-d*.2, y), (x0-2-d*.2, y+3)], pal('5c6c84 98acbc e0f0f4'), 3, 3)
        if choc: eclat(s, x0-4, SOL-24, 15)
        if f < 10: x, y = CX+68, SOL-126+(0 if f < 5 else (f-5)*4); g = Dessin(); plaque(g, x, y, 'C', 2, '#ffffff', '#d8402c'); poser(s, g, trame=0 if f < 5 else min(3, f-5))
        o.append(s.image())
    return o
def py_set():
    """Œil Sans-Doublon : 1, 2, 2. Il ne voit chaque valeur qu'une fois : le deuxième 2 s'efface."""
    B_ = pal('5c1c4c 943068 d05c80 f49ca0 ffd4c4'); o = []
    for f in range(12):
        s = Dessin(); ph = T2*f/12; b = math.sin(ph)*2; q = tf(CX, SOL); cib = (-1, -1, -1, 0, 0, 0, 1, 1, 1, 1, 0, -1)[f]; s.ombre(CX, 90, 5)
        s.vol(tb(q((0, -52), (0, -80)), 26, 34), B_, 12, 3); [s.vol(tb(courbe(*q((m*8, -56), (m*26, -48), (m*36, -58+b*m), (m*48, -52))), 11, 8, 4), B_, 4, 4) for m in (-1, 1)]
        for i in range(9): a = math.radians(-166+i*19); s.vol(tb(courbe(*q((math.cos(a)*44, -108+math.sin(a)*38), (math.cos(a)*58, -108+math.sin(a)*52), (math.cos(a+.1*math.sin(ph+i))*70, -108+math.sin(a)*60))), 7, 5, 2), B_, 3, i); s.vol(rond(*q((math.cos(a+.1*math.sin(ph+i))*70, -108+math.sin(a)*60))[0], 4), OR_, 3, i)
        s.vol(rond(*q((0, -106+b*.4))[0], 52, 44), B_, 24, 5); s.vol(rond(*q((0, -104+b*.4))[0], 42, 34), pal('d0b8a8 f4e8d0 fffdf0'), 22, 6, .1)
        x, y = q((cib*13, -98+b*.4))[0]; s.vol(rond(x, y, 24), pal('0c5c6c 1c94a0 5cd0c8'), 10, 7); s.plat(rond(x, y, 17), '#0c1c34'); s.lettre(x, y+1, '{1,2}' if f >= 9 else '{1}' if f < 3 else '{1,2}', '#ffffff', 1); s.rect(x-13, y-17, x-8, y-13, '#ffffff')
        # trois galets posés devant lui
        s.vol(rect(CX-80, SOL-12, CX+80, SOL), BOIS, 6, 3, .4, mat=2)
        for i, v in enumerate((1, 2, 2)):
            x = CX+(i-1)*52; vu = f >= i*3; g = Dessin(); g.vol(rond(x, SOL-28, 19, 17), (TUR, OR_, OR_)[i], 12, i+3, .2); g.lettre(x, SOL-27, str(v), '#2c1430', 2)
            if i == 2 and f >= 6: tr = (1, 2, 3, 3, 0, 0)[f-6]; (poser(s, g, trame=tr) if tr else None); vide(s, x-18, SOL-46, x+18, SOL-12, '#d8402c') if f < 11 else None
            else: poser(s, g)
        o.append(s.image())
    return o
def py_compr():
    """Liane Compréhension : [n for n in … if pair]. Les fruits passent dans l'anneau `if` ; les impairs tombent."""
    o = []; N = 24
    for f in range(12):
        s = Dessin(); s.ombre(CX, 92, 5); pl = tf(CX, SOL); ch = courbe(*pl((-86, -4), (-90, -60), (-66, -112), (-20, -124), (30, -112), (62, -84), (78, -52)), n=14)
        [s.vol(tb(pl((-86, -6), (-86+d, 0)), 9, 3), VERT, 3, 3) for d in (-16, 0, 16)]; s.vol(tb(ch, 15, 13, 11, 8), VERT, 7, 4); [s.vol(forme(ch[i], (ch[i][0]+d, ch[i][1]-14), (ch[i][0]+d*2.2, ch[i][1]-8), (ch[i][0]+d*1.2, ch[i][1]+2)), VERT, 5, i, biais=.05) for i, d in ((16, -9), (34, -8), (56, 8), (74, 9))]
        # tête de fleur
        x, y = pl((-62, -112))[0]; [s.vol(rond(x+math.cos(k*T2/8)*21, y+math.sin(k*T2/8)*21, 11), pal('b02c5c e85c80 ffa0a8 ffd8cc'), 7, k) for k in range(8)]; s.vol(rond(x, y, 17), OR_, 11, 5); [s.oeil(x+m*7, y-3, 5, 1.5, 0, f == 6, paup='#f0ac38') for m in (-1, 1)]; s.plat(tb(courbe((x-6, y+7), (x, y+10), (x+6, y+7)), 2), '#8a4420')
        # l'anneau if
        x, y = pl((2, -82))[0]; s.vol(tb(anneau(x, y, 19, 24, 0, 360, 40), 7), TUR, 3, 5); plaque(s, x, y-34, 'if', 1, '#1c7c80', '#ffffff', '#144c5c')
        # le panier : la liste
        X_, Y_ = pl((62, -4))[0]; s.vol([(X_-30, Y_-30), (X_+30, Y_-30), (X_+22, Y_+4), (X_-22, Y_+4)], pal('a06830 d09c50 f0c878'), 8, 5, .4, mat=1); s.vol(tb([(X_-31, Y_-30), (X_+31, Y_-30)], 6), pal('a06830 d09c50 f0c878'), 3, 6)
        for k, v in enumerate((1, 2, 3, 4)):
            t = ((f/12)+(3-k)/4) % 1; u = -44+t*150; pair = v % 2 == 0; bx = CX-10+u if u > -30 else CX-40; 
            if t < .3: bx, by = CX-44+t/.3*42, SOL-82+math.sin(t*10)*2
            elif pair: w = (t-.3)/.7; bx, by = CX-2+w*64, SOL-82-math.sin(w*3.14)*18+w*w*44
            else: w = (t-.3)/.7; bx, by = CX-2+w*10, min(SOL-9, SOL-82+w*w*150)
            if pair and t > .93: continue
            g = Dessin(); g.vol(rond(bx, by, 11), ROU if pair else pal('5c5468 84788c b0a4b0'), 7, k+2); g.lettre(bx, by+1, str(v), '#ffffff', 1); poser(s, g, trame=2 if not pair and t > .85 else 0)
        s.lettre(X_, Y_-12, '[2,4]', '#5c3014', 1); s.vol(tb(anneau(x, y, 19, 24, 95, 265, 20), 7), TUR, 3, 5) if False else None
        o.append(s.image())
    return o
def py_dict():
    """Grand Totem des Clés, façon Primal Planet : trois visages, trois clés. On demande "zoo" : tous rougissent, KeyError."""
    B_ = pal('1c0c20 38182c 602838 943c40 cc6c50'); T_ = pal('0c2c34 145058 2c8480 6cc4a4'); so = 340; o = []; cx = CX
    for f in range(12):
        s = Dessin(); k_ = f//3; b = math.sin(T2*f/12)*1; q = tf(cx, so)
        for m in (-1, 1):   # ailes, puis jambes
            z = tf(cx, so, 0, 1, m); s.vol(z((40, -172), (96, -204+b*2), (142, -214+b*3), (136, -186+b*2), (146, -176+b*2), (128, -160+b), (134, -146+b), (108, -140), (40, -134)), B_, 16, 4, .3)
            for i in range(4): s.vol(z((62+i*20, -188-i*5+b), (74+i*20, -192-i*5+b), (72+i*18, -146+i*2), (62+i*18, -144)), (T_, pal('8c5018 d08c2c f8c850'), T_, pal('8c1c28 d04030 f88050'))[i], 5, i+2)
            s.vol(forme(*z((22, -84), (62, -86), (70, -40), (76, 0), (34, 0), (34, -40)), n=5), B_, 18, 5, .36, mat=2); [s.vol(tb(z((36, -50+i*15), (70, -50+i*15)), 5), (T_, pal('8c5018 d08c2c f8c850'))[i % 2], 2, i) for i in range(2)]; s.vol(z((28, 0), (30, -13), (78, -13), (86, 0)), B_, 6, 7)
        s.vol(rect(cx-60, so-150, cx+60, so-76), B_, 26, 6, .4, mat=2); s.vol(rect(cx-52, so-222, cx+52, so-148), B_, 24, 7, .4, mat=2); s.vol(forme(*q((-46, -220), (-44, -272), (0, -284), (44, -272), (46, -220)), n=5), B_, 22, 8, .4, mat=2)
        for i in range(-2, 3): s.vol(q((i*17-8, -272+abs(i)*4), (i*22, -298+abs(i)*9), (i*17+8, -272+abs(i)*4)), (ROU, T_, OR_)[abs(i)], 5, i+4)
        for i, (y, w, nom) in enumerate(((-118, 26, 'nom'), (-190, 23, 'age'), (-250, 19, 'clan'))):
            lit = k_ == i; mal = k_ == 3; c = '#ff4030' if mal else '#ffe23c' if lit else '#8c5838'
            for m in (-1, 1): z = tf(cx, so, 0, 1, m); e = z((w, y-6))[0]; s.plat(rond(e[0], e[1], 13, 11), '#1c0c20'); s.vol(tb(anneau(e[0], e[1], 13, 11, 180, 360, 14), 4), T_ if i != 1 else pal('8c5018 d08c2c f8c850'), 2, i); s.plat(rond(*e, 8 if lit or mal else 6, 7 if lit or mal else 4), c); s.plat(rond(*e, 2, 6 if lit or mal else 3), '#1c0c20')
            if i == 0: s.plat(q((-34, y+12), (34, y+12), (28, y+28), (-28, y+28)), '#1c0c20'); [s.plat(q((-30+j*12, y+12), (-20+j*12, y+12), (-25+j*12, y+21)), '#fff0c8') for j in range(6)]; [s.plat(q((-24+j*12, y+28), (-14+j*12, y+28), (-19+j*12, y+21)), '#fff0c8') for j in range(4)]; s.vol(q((-7, y-4), (7, y-4), (11, y+9), (-11, y+9)), B_, 5, 3, biais=.16)
            elif i == 1: s.vol(forme(*q((-15, y-2), (15, y-2), (9, y+18), (0, y+32), (-9, y+18))), pal('8c5018 d08c2c f8c850 fff0a0'), 9, 5); s.plat(tb(q((-10, y+12), (10, y+12)), 2), '#5c2c10')
            else: s.vol(q((-5, y-4), (5, y-4), (8, y+8), (-8, y+8)), B_, 4, 3, biais=.16); s.plat(rond(*q((0, y+18))[0], 15, 6), '#1c0c20'); s.rect(cx-9, so+y+13, cx-3, so+y+18, '#fff0c8'); s.rect(cx+3, so+y+13, cx+9, so+y+18, '#fff0c8')
        t = ('"nom"', '"age"', '"clan"', '"zoo"')[k_]; mal = k_ == 3; plaque(s, cx, so-72, t, 2, '#5c1020' if mal else '#ffe9b8', '#ffffff' if mal else '#1c3c5c', '#ff8a70' if mal else '#1c0c20', w=50); o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : le village
CHA = pal('9c5c30 cc8c3c ecb850 fce08c')
def hutte(im, x, y, l, h, t, sd):
    R(im, x-l*.62, y, x+l*1.0, y+3, '#b07c44'); relief(im, [(x-l*.5, y+1), (x-l*.46, y-h*.5), (x+l*.46, y-h*.5), (x+l*.5, y+1)], pal('a4604c d08c64 f0b888 fcdcac'), l*.3, seed=sd); [R(im, x-l*.46+i*l*.115, y-h*.44, x-l*.46+i*l*.115+1, y, '#a4604c') for i in range(1, 8)]
    F(im, forme((x-l*.13, y+1), (x-l*.13, y-h*.24), (x, y-h*.33), (x+l*.13, y-h*.24), (x+l*.13, y+1)), '#4c2438'); r = rd(sd)
    m = relief(im, [(x-l*.68, y-h*.4), (x-l*.3, y-h*.8), (x, y-h), (x+l*.3, y-h*.8), (x+l*.68, y-h*.4), *[(x+l*.68-i*l*.136, y-h*.4+(5 if i % 2 else 0)) for i in range(1, 10)]], CHA, l*.34, seed=sd)
    for i in range(26): a = r.uniform(-.6, .6); F(im, tube([(x+a*l*.4, y-h*(.92-abs(a)*.5)), (x+a*l*.9, y-h*(.72-abs(a)*.42))], 1), r.choice(('#9c5c30', '#fce08c'))) if i % 2 else None
    relief(im, rond(x, y-h, 6, 4), CHA, 4, seed=2)
    if t: tuile(im, x, y-h*.46, t, '#a81c34')
def fond4():
    im = ciel('f0a868 f8bc70 fcd080 fce098 fcecb4 fff8d8', 190, 12, ((160, 44, 170), (400, 26, 150), (520, 78, 170), (290, 92, 120)), ('#fffdf0', '#fcdca4'))
    p = marches(0, W, [(0, 120), (70, 138), (150, 158), (270, 168), (390, 158), (470, 136), (560, 116)]); falaise(im, p, 262, (pal('b8a070 dcc488'), 4), pal('c494a0 d4a8a8 e0bcb4'), pal('a47898 ac84a0 b890a8'), 6)
    r = rd(8); [feuillage(im, x, p[min(W-1, x)]+3, 30, 8, pal('a09468 b8ac74 d4c888'), i, 3) for i, x in enumerate(r.randrange(0, 640) for _ in range(20))]
    p = marches(0, W, [(0, 176), (60, 196), (150, 214), (250, 228), (330, 400), (500, 214), (560, 190), (610, 172)]); falaise(im, p, 266, (pal('c89c3c f4d870'), 6), pal('8c5470 a86880 c08894'), pal('64406c 704878 7c5480'), 9)
    [feuillage(im, x, min(p[min(W-1, x)], 262)+3, 34, 11, pal('5c6c34 8c9438 c0b848 ecdc70'), i+3, 4) for i, x in enumerate(r.randrange(0, 640) for _ in range(26))]
    for x in range(320, 520, 26): feuillage(im, x, 264, 52, 30, pal('5c6c34 8c9438 c0b848 ecdc70'), x, 5)
    m = sol(im, onde(262, 8), 'c89840 dcb04c ecc864 f8e08c', '#fff0a8', 21, t1='#b07c38', t2='#fff0b0'); piste(im, m, 150, 34, 'c07c50 d89864 ecb47c f8d09c', t1='#a86444', t2='#fce4b8')
    hutte(im, 70, 280, 86, 92, 'nom', 3); hutte(im, 236, 274, 66, 72, 'age', 4); hutte(im, 420, 282, 92, 96, 'clan', 5); hutte(im, 572, 288, 100, 108, 'chef', 6)
    F(im, tube(courbe((90, 192), (165, 214), (232, 204)), [1.6, 1.6]), '#5c3834'); F(im, tube(courbe((236, 204), (330, 220), (420, 188)), [1.6, 1.6]), '#5c3834')
    for i, (x, y) in enumerate(((118, 200), (146, 207), (174, 210), (202, 208), (270, 211), (306, 214), (342, 213), (378, 205))): F(im, [(x-5, y), (x+5, y), (x, y+10)], ('#d8402c', '#1c8c88', '#f8f0d0')[i % 3])
    for x, y, h in ((344, 316, 20), (366, 322, 17)): relief(im, forme((x-h*.5, y), (x-h*.62, y-h*.5), (x-h*.25, y-h), (x+h*.25, y-h), (x+h*.62, y-h*.5), (x+h*.5, y)), pal('843424 bc5c30 e49450'), 6, seed=h); R(im, x-h*.5, y-h*.6, x+h*.5, y-h*.6+2, '#fce08c')
    return im
def d_village():
    F0 = fond4()
    def g(im, f, v):
        for i, (x, y) in enumerate(((118, 200), (306, 214), (464, 214))): F(im, rond(x+v*.4, y+16, 5, 6), '#ff9c2c'); F(im, rond(x+v*.4, y+16, 3, 4), '#fff4b8' if (f+i) % 3 else '#ffdc5c')
        for j, (x, y) in enumerate(((70, 188), (572, 180))):
            for i in range(5): a = (f/6+i/5+j*.1) % 1; R(im, x+math.sin(a*5+i)*6+a*12, y-8-a*46, x+math.sin(a*5+i)*6+a*12+6-a*4, y-5-a*46, '#fff4dc' if a < .6 else '#fce8c0')
        for x, y, h, s in ((14, 312, 12, 1), (300, 304, 11, 2), (292, 350, 13, 3), (404, 346, 13, 4), (510, 334, 12, 5), (130, 292, 9, 6), (620, 330, 12, 7)): touffe(im, x, y, ['#8c7c30', '#b8a03c', '#dcc850', '#fff0a0'], s, h, 11, v)
        avant(im, v, '#4c2844', '#643450')
    return anime(F0, g)
JA = pal('5c6c34 8c9438 c0b848 ecdc70')
def m_hutte(s, x, y): s.ombre(x, 17, 4, y, '#5c4478', .5); s.vol(rect(x-12, y-13, x+12, y), pal('a4604c d08c64 f0b888'), 6, 3); s.rect(x-4, y-10, x+4, y, '#4c2438'); s.vol([(x-18, y-11), (x-8, y-23), (x, y-30), (x+8, y-23), (x+18, y-11), (x+9, y-9), (x, y-11), (x-9, y-9)], CHA, 8, 4, .3)
G, CADRE = zone(4, dict(py_key=(py_key, 7), py_immut=(py_immut, 8), py_set=(py_set, 6), py_compr=(py_compr, 7), py_dict=(py_dict, 6)), 'village', d_village, py_dict,
 (m_hutte, lambda s, x, y: petit_arbre(s, x, y, 34, JA, 5), lambda s, x, y: petit_arbre(s, x, y, 42, JA, 2), lambda s, x, y: (s.ombre(x, 11, 3, y, '#5c4478', .5), s.vol(forme((x-7,y),(x-10,y-8),(x-4,y-16),(x+4,y-16),(x+10,y-8),(x+7,y)), pal('843424 bc5c30 e49450'), 6, 3), s.rect(x-8, y-10, x+9, y-8, '#fce08c')), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, '{k:v}'))), pal('8c5470 b47888 dca8a4'), pal('d0a048 e4bc60 f8e094'))
