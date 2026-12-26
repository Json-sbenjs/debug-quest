"""Zone 3 du Python : la Canopée des Listes, en plein midi, tout en haut des arbres. Les branches sont numérotées à partir de zéro."""
from decors_py import *
SIN = pal('3c1c18 6c3420 a05c30 d08c4c f0bc78'); FACE_ = pal('b87858 e4ac80 fcd8ac')
def singe(s, x, y, mains, pieds=((-9, 30), (9, 30)), choc=0, pal_=SIN, a=0, FACE_=FACE_):
    q = tf(x, y, a); s.vol(tb(courbe(*q((-6, 12), (-26, 20), (-32, 2), (-22, -6))), 6, 5, 4), pal_, 3, 2)
    for m, (u, v) in zip((-1, 1), pieds): s.vol(tb(q((m*7, 12), (m*13, 20), (u, v)), 9, 7, 6), pal_, 4, 3); s.vol(rond(*q((u, v))[0], 4.6, 3.4), FACE_, 3, 1)
    s.vol(forme(*q((-13, -4), (-15, 10), (0, 19), (15, 10), (13, -4), (0, -10))), pal_, 11, 4); s.vol(forme(*q((-7, 0), (-8, 9), (0, 14), (8, 9), (7, 0))), FACE_, 7, 5)
    for m, h in zip((-1, 1), mains): z = q((m*12, -3))[0]; s.vol(tb(courbe(z, ((z[0]+h[0])/2+m*4, (z[1]+h[1])/2), h), 8, 6, 5), pal_, 3, 6); s.vol(rond(*h, 4.4), FACE_, 3, 2)
    for m in (-1, 1): s.vol(rond(*q((m*17, -20))[0], 6), pal_, 4, 2); s.vol(rond(*q((m*17, -20))[0], 3.4), FACE_, 3, 2)
    s.vol(rond(*q((0, -20))[0], 16, 14.5), pal_, 11, 7); s.vol(forme(*q((-11, -20), (-7, -27), (0, -23), (7, -27), (11, -20), (8, -9), (-8, -9))), FACE_, 9, 8)
    for m in (-1, 1): e = q((m*5, -20))[0]; (s.lettre(*e, 'x', '#3c1c18', 1) if choc == 2 else (s.plat(rond(*e, 3.6 if choc else 2.6), '#ffffff'), s.plat(rond(e[0]+.6, e[1]+.4, 1.5), '#20141c')))
    s.plat(rond(*q((0, -12))[0], 3 if choc else 2.4, 2.6 if choc else 1.2), '#6c1c28')
def py_index():
    """Singe Hors-Index : la liane n'a que les places 0, 1 et 2. Il vise la 3 : rien, et il tombe."""
    o = []; xs = [CX-60+i*41 for i in range(4)]; yr = SOL-140
    for f in range(12):
        s = Dessin(); s.ombre(CX, 98, 5); i = min(f//2, 3)
        for m in (-1, 1): s.vol(tb([(CX+m*96, SOL-2), (CX+m*93, SOL-80), (CX+m*95, yr-10)], 10, 8, 7), BOIS, 5, 3); s.vol(rond(CX+m*95, yr-10, 8, 6), VERT, 5, 4)
        s.vol(tb(courbe((CX-95, yr-4), (CX-30, yr+3), (CX+30, yr+3), (CX+95, yr-4)), 5), VERT, 3, 3)
        for k, x in enumerate(xs):
            if k < 3: s.vol(tb([(x, yr+2), (x, yr+10)], 3), VERT, 2, 2); plaque(s, x, yr+20, str(k), 2)
            else: c = '#ff5c3c' if f in (6, 7, 8, 9) and f % 2 == 0 else '#fff4d8'; vide(s, x-13, yr+6, x+13, yr+35, c); s.lettre(x, yr+21, '3', c, 2)
        yb = yr+40
        if i < 3: singe(s, xs[i]+(3 if f % 2 else -3), yb+42, ((xs[i]-7, yb), (xs[i]+7, yb)), ((-10, 28+f % 2*3), (8, 31-f % 2*3)))
        elif f < 8: singe(s, xs[2]+17, yb+40, ((xs[2]+5, yb), (xs[3]-2, yb+2)), ((-12, 26), (14, 24)), 1)
        elif f < 10: y = yb+(62 if f == 8 else 76); singe(s, xs[3]-6, y, ((xs[3]-32, y-26), (xs[3]+16, y-28)), ((-16, 20), (16, 18)), 1, a=12*(f-7)); [s.rect(xs[3]-26+k*14, y-54, xs[3]-25+k*14, y-40, '#ffffff') for k in range(4)]
        else: singe(s, xs[3]-14, SOL-24, ((xs[3]-42, SOL-6), (xs[3]+14, SOL-6)), ((-22, 19), (22, 19)), 2); [eclat(s, xs[3]-14+math.cos(f*1.2+k*2.1)*24, SOL-66+math.sin(f*1.2+k*2.1)*5, 4) for k in range(3)]
        o.append(s.image())
    return o
def py_alias():
    """Gecko Alias : deux étiquettes, a et b, une seule liste. On ajoute 9 par a : b le voit aussi."""
    A = pal('2c5c1c 4c9c30 84d050 bcf080 ecffc0'); V = pal('3c2478 6440b0 9470dc'); O_ = pal('c85020 f88838 ffc070'); o = []
    for f in range(12):
        s = Dessin(); plein = f >= 5; ph = T2*f/12; s.ombre(CX, 98, 5); [s.vol(tb([(CX+x, SOL-1), (CX+x, SOL-20)], 8), BOIS, 4, 3) for x in (-46, 46)]
        for m, t in ((-1, 'a'), (1, 'b')):
            on = f in (5, 6, 7); tire = 3 if m < 0 and f in (4, 5) else 0; s.plat(tb(courbe((CX+m*60, SOL-34), (CX+m*72, SOL-22+tire), (CX+m*84, SOL-26+tire)), 2.4), '#d8402c'); plaque(s, CX+m*86, SOL-14+tire, t, 2, '#ffdc5c' if on else '#ffe9b8', '#a81c34' if on else '#1c3c5c', m=3)
        s.rect(CX-64, SOL-50, CX+64, SOL-14, '#5c3834'); s.rect(CX-62, SOL-48, CX+62, SOL-16, '#ffffff' if f == 5 else '#ffe9b8'); s.lettre(CX, SOL-31, '[1,2,9]' if plein else '[1,2]', '#1c3c5c', 2)
        if plein: s.lettre(CX+28, SOL-31, '9', '#d8402c', 2)
        q = tf(CX-4, SOL-50); b = math.sin(ph)*1.5
        s.vol(tb(courbe(*q((-30, -18), (-58, -20), (-76, -36), (-66, -54+b), (-52, -46+b))), 16, 13, 9, 6, 3), A, 7, 3)
        for x, d in ((-24, -10), (28, 10)):
            for m in (0, 1): p = (x+d*(1 if m else -.4), -2+m*3); s.vol(tb(q((x, -16), (x+d*.9, -22+m*6), p), 9, 7, 6), A, 4, 4+m, biais=-.12*(1-m)); [s.vol(rond(*q((p[0]+k*5, p[1]+1))[0], 3.2), O_, 2, k+3) for k in (-1, 0, 1)]
        s.vol(forme(*q((-42, -18), (-24, -34+b), (14, -36+b), (40, -26), (34, -10), (-28, -8))), A, 15, 5)
        for x, y, r in ((-30, -24, 5), (-12, -28, 6), (8, -28, 5.5), (24, -26, 4.5), (-60, -26, 4), (-72, -38, 3)): s.vol(rond(*q((x, y))[0], r), V, 4, int(r))
        s.vol(forme(*q((28, -26), (34, -46), (58, -52), (82, -40), (84, -30), (62, -20), (36, -16))), A, 13, 6); s.plat(tb(courbe(*q((50, -26), (68, -29), (83, -33))), 2), '#2c5c1c'); e = q((58, -46))[0]; s.vol(rond(*e, 10), A, 7, 7, biais=.06); s.plat(rond(*e, 7.4), '#ffdc5c'); s.plat(rond(e[0]+(1.5 if f < 6 else -1), e[1]+1, 2, 5.6), '#20141c')
        if f in (8, 9): s.plat(tb(q((83, -33), (94, -36)), 3), '#e8344e')
        o.append(s.image())
    return o
def py_tuple():
    """Coléoptère Tuple : trois valeurs gravées dans la carapace. On lui lance un 9 à la place : il rebondit."""
    A = pal('5c1c10 a03c18 e0742c ffb850 fff0a8'); N_ = pal('2c1420 4c2434 744058'); o = []
    for f in range(12):
        s = Dessin(); q = tf(CX-6, SOL); choc = f == 5; t = 2 if choc else 0; s.ombre(CX-6, 84, 5)
        for i, x in enumerate((-46, -10, 28)): s.vol(tb(q((x, -22), (x-14+i*9, -26), (x-18+i*14, -1)), 9, 7, 5), N_, 4, 3)
        s.vol(forme(*q((50, -14), (48, -44), (66, -54), (84, -40), (82, -18), (66, -10))), N_, 13, 4); s.vol(tb(courbe(*q((72, -46), (88, -58), (90, -78), (80, -90))), 11, 8, 3), A, 5, 4); s.plat(rond(*q((73, -34))[0], 5), '#ffdc5c'); s.plat(rond(*q((74, -34))[0], 2.2), '#20141c'); s.plat(tb(q((66, -42), (80, -39)), 2.4), '#20141c')
        s.vol(forme(*q((-78, -14), (-74, -52+t), (-46, -84+t), (-8, -94+t), (32, -82+t), (56, -48+t), (56, -14), (-10, -8))), A, 34, 5, .3)
        for i, x in enumerate((-44, -8, 28)): y = (-46, -52, -46)[i]+t; s.vol(rect(*q((x-15, y-17))[0], *q((x+15, y+17))[0]), pal('a03c18 c85c20'), 6, 2); s.rect(*q((x-13, y-15))[0], *q((x+13, y+15))[0], '#ffe9b8'); s.lettre(*q((x, y+1))[0], str(i+1), '#5c1c10', 2)
        k = f if f < 6 else f-5; x, y = (CX+94-k*7, SOL-150+k*k*1.6) if f < 6 else (CX+62+k*6, SOL-112-12*k+k*k*4.6); y = min(y, SOL-12); g = Dessin(); plaque(g, x, y, '9', 2, '#ffffff', '#d8402c'); poser(s, g, trame=2 if f == 11 else 0)
        if f in (5, 6): eclat(s, CX+50, SOL-98, 17)
        o.append(s.image())
    return o
def py_sort():
    """Crapaud Sort : il range les pierres sur son dos, là où elles sont, puis il rend None."""
    A = pal('3c3818 6c6428 a0983c d0c860 f0eca0'); V = pal('b89868 e0c890 f8ecc0'); P_ = pal('5c647c 8c98ac c0ccd4 ecf4f0'); o = []
    ORD = [(0, 1, 2)]*3+[(.5, .5, 2)]+[(1, 0, 2)]*2+[(1.5, 0, 1.5)]+[(2, 0, 1)]*5
    for f in range(12):
        s = Dessin(); dit = f >= 8; b = 1 if f % 4 < 2 else 0; q = tf(CX-14, SOL); s.ombre(CX-14, 78, 5)
        for m in (-1, 1): z = tf(CX-14, SOL, 0, 1, m); s.vol(forme(*z((30, -4), (34, -34), (62, -42), (76, -22), (66, -4))), A, 15, 3); s.vol(forme(*z((44, 0), (52, -8), (74, -9), (84, 0))), A, 5, 4)
        s.vol(forme(*q((-58, -8), (-62, -42), (-40, -72+b), (0, -80+b), (40, -72+b), (62, -42), (58, -8), (0, -3))), A, 32, 5, .34); s.vol(forme(*q((-40, -8), (-42, -26), (0, -34), (42, -26), (40, -8), (0, -4))), V, 14, 6, .16)
        for x, y, r in ((-46, -54, 4), (46, -56, 4.5), (-52, -36, 3.5), (54, -38, 3), (-34, -68, 3)): s.vol(rond(*q((x, y+b))[0], r), pal('6c6428 a0983c f0eca0'), 3, int(x) % 7)
        for m in (-1, 1): z = tf(CX-14, SOL, 0, 1, m); s.vol(tb(z((34, -30), (40, -14), (32, -2)), 14, 11, 10), A, 6, 6); e = z((30, -70+b))[0]; s.vol(rond(*e, 14), A, 9, 7, biais=.05); s.plat(rond(*e, 9), '#ffc83c'); s.plat(rond(e[0], e[1]+1, 6.5, 2.2) if f not in (4, 5) else rond(*e, 8, 1), '#20141c')
        s.plat(tb(courbe(*q((-34, -46+b), (0, -39+b), (34, -46+b))), 2.6), '#3c3818')
        if dit: s.plat(forme(*q((-20, -44+b), (0, -46+b), (20, -44+b), (12, -32+b), (-12, -32+b))), '#6c1c3c')
        for v, p in zip((3, 1, 2), ORD[f]): saut = 14 if p % 1 else 0; x, y = CX-14+(p-1)*32, SOL-92+b-(6 if p == 1 else 0)-saut; s.vol(forme((x-15, y+10), (x-13, y-9), (x, y-14), (x+13, y-9), (x+15, y+10), (x, y+13)), P_, 10, v); s.lettre(x, y+1, str(v), '#1c2c4c', 2)
        if dit: x, y = CX+76, SOL-62; s.plat([(x-22, y+6), (x-40, y+22), (x-12, y+10)], '#ffffff'); s.rect(x-30, y-13, x+30, y+13, '#3c3818'); s.rect(x-28, y-11, x+28, y+11, '#ffffff'); s.lettre(x, y+1, 'None', '#d8402c', 2)
        o.append(s.image())
    return o
def py_slice():
    """Dionée Tranchante, façon Primal Planet : [1:4]. Les mâchoires prennent 1, 2, 3 ; le 0 et le 4 restent dehors."""
    V = pal('0c2018 143c28 1f5c34 3c8440 78b850'); R_ = pal('3c0c20 74143c b82850 e85c6c'); so = 340; cx = CX; o = []
    for f in range(12):
        s = Dessin(); ouv = (1, 1, 1, .95, 1.05, .35, 0, 0, 0, 0, .3, .7)[f]; ferme = ouv < .3; b = math.sin(T2*f/12)*1.5; q = tf(cx, so)
        for m in (-1, 1):
            z = tf(cx, so, 0, 1, m); F_ = forme(*z((14, -104), (54, -150+b), (112, -168+b*2), (142, -146+b*2), (118, -128+b), (60, -112))); s.vol(F_, V, 14, 3, .3); s.plat(tb(courbe(*z((20, -108), (70, -134+b), (134, -148+b*2))), 2.4), '#78b850')
            s.vol(tb(courbe(*z((22, -100), (58, -78), (76, -40), (74, -8))), 40, 34, 28, 30), V, 14, 4); [s.vol(tb(z((74, -10), (74+d, -1)), 14, 5), V, 4, 5) for d in (-26, 0, 26)]; [s.plat(z((60+k*4, -70+k*18), (74+k*3, -76+k*18), (66+k*3, -62+k*18)), '#78b850') for k in range(3)]
        s.vol(forme(*q((-46, -84), (-40, -118), (0, -130), (40, -118), (46, -84), (0, -68))), V, 26, 6, .3); s.vol(tb(q((0, -110), (0, -164)), 48, 54), V, 18, 7)
        yc = -212; hy = ouv*30+4; h = lambda y: yc-(y)
        s.vol(forme(*q((-84, yc), (-60, yc-hy-4), (0, yc-hy-14), (60, yc-hy-4), (84, yc), (60, yc+hy+4), (0, yc+hy+12), (-60, yc+hy+4))), R_, 22, 8, .2)
        pos = [-88, -44, 0, 44, 88]; tombe = 0 if f < 6 or f > 9 else (f-5)*16; visible = f < 5 or ferme
        for i in (1, 2, 3):
            if not ferme and f < 5: x = cx+pos[i]; s.rect(x-16, so+yc-16, x+16, so+yc+16, '#5c3834'); s.rect(x-14, so+yc-14, x+14, so+yc+14, '#ffe9b8'); s.lettre(x, so+yc+1, str(i), '#1c3c5c', 3)
        for sg in (1, -1):     # lobe du bas, puis lobe du haut
            Y_ = (lambda v: yc+v) if sg > 0 else (lambda v: yc-v); d = hy
            for k in range(9): x = -72+k*18; L = 26-abs(k-4)*1.5; s.vol(tb(q((x, Y_(d-2+abs(x)*-.1)), (x*1.04+(4 if sg > 0 else -4), Y_(d-L-abs(x)*.1))), 6, 2), pal('a8c858 e4f0a0 fffcd8'), 2, k)
            s.vol(forme(*q((-94, Y_(d*.35)), (-60, Y_(d-3)), (0, Y_(d+3)), (60, Y_(d-3)), (94, Y_(d*.35)), (80, Y_(d+34)), (0, Y_(d+48)), (-80, Y_(d+34)))), V, 26, 9 if sg > 0 else 5, .34, .04)
        if ferme: [s.vol(tb(q((-72+k*18, yc-13), (-68+k*18, yc+15)), 6, 2), pal('a8c858 e4f0a0 fffcd8'), 2, k) for k in range(9)]
        for m in (-1, 1): e = tf(cx, so, 0, 1, m)((38, yc-hy-22))[0]; oeilj(s, *e, 8); s.plat(tb(tf(cx, so, 0, 1, m)((22, yc-hy-27), (54, yc-hy-36)), 5), '#0c2018')
        for i in (0, 4):
            if visible: x = cx+pos[i]*1.24; y = so+yc+tombe; s.rect(x-16, y-16, x+16, y+16, '#5c3834'); s.rect(x-14, y-14, x+14, y+14, '#ffffff' if ferme else '#ffe9b8'); s.lettre(x, y+1, str(i), '#d8402c' if ferme else '#1c3c5c', 3)
        plaque(s, cx, so-100, '[1:4]', 2, '#143c28', '#fff4b0', '#78b850'); o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : la canopée
def fond3():
    im = ciel('6cc8bc 88d4bc a8e0bc c8ecc0 e4f4c4 f8f8cc', 250, 5, ((180, 70, 130), (420, 110, 170)), ('#fffff0', '#dcf4d8'))
    r = rd(3)
    for x, w, c in ((36, 20, '8cc4ac a4d4b4'), (236, 16, '94ccb0 acd8b8'), (330, 24, '84bca8 9cccb0'), (470, 18, '94ccb0 acd8b8'), (600, 26, '84bca8 9cccb0')): relief(im, tube([(x, 330), (x+4, 180), (x-2, -10)], [w*1.3, w, w*.9]), pal(c), w*.5, seed=x); [feuillage(im, x+r.randint(-60, 60), r.randint(60, 230), 60, 14, pal('78b8a0 94ccac b4e0bc'), x+i, 4) for i in range(3)]
    for y in (250, 268, 290): [feuillage(im, x+(y % 3)*13, y+20, 70, 18, pal({250: '7cc0a4 98d0ac b4e0b8', 268: '4ca488 6cbc90 94d49c', 290: '2c8068 44a070 74c480'}[y]), x+y, 5) for x in range(0, 660, 46)]
    # deux géants, et leurs branches numérotées
    B_ = pal('5c2c30 8c4c3c b87450 dca070')
    for x, w, s in ((-6, 74, 1), (520, 88, 1)): relief(im, tube([(x, 340), (x+6, 200), (x-4, 90), (x, -10)], [w*1.2, w*.92, w*.86, w]), B_, 26, seed=int(w)); touches(im, tube([(x, 340), (x+6, 200), (x-4, 90), (x, -10)], [w*1.1, w*.85, w*.8, w*.9]), '#5c2c30', 60, 4, (2, 5), 3)
    for i, (x0, y0, x1, y1) in enumerate(((20, 226, 150, 206), (24, 166, 196, 142), (20, 100, 130, 84), (500, 176, 372, 160), (530, 96, 400, 74), (560, 210, 640, 196))):
        relief(im, tube(courbe((x0, y0), ((x0+x1)/2, (y0+y1)/2+7), (x1, y1)), [17, 11, 5]), B_, 6, seed=i); feuillage(im, x1, y1+4, 62, 18, pal('1c6c44 34944c 6cbc4c b4e05c'), i+4, 8)
        if i < 3: x, y = x0+(x1-x0)*.52, (y0+y1)/2+24; R(im, x-6, y-16, x-5, y-8, '#5c3834'); R(im, x+5, y-16, x+6, y-8, '#5c3834'); tuile(im, x, y, str(i))
    for x in range(-10, 660, 38): feuillage(im, x, 4+abs(math.sin(x*.02))*9, 66, 16, pal('145040 1c6c44 34944c 6cbc4c'), x+90, 6)
    # le ponton de planches : on y marche
    m = Y > 276; T = pal('8c4c34 b87044 d8985c f0bc7c'); n = bruit(W, H, (60, 2), 8, 3); im[m] = T[np.clip((n*5.4-.8).astype(int), 0, 3)][m]
    yy = [276, 290, 306, 325, 347]; [R(im, 0, y, W, y+1, '#5c2c30') for y in yy[1:]]; [R(im, 0, y+1, W, y+2, '#f0bc7c') for y in yy[1:]]; [R(im, x, a, x+1, b, '#5c2c30') for j, (a, b) in enumerate(zip(yy, yy[1:]+[360])) for x in range(j*47 % 110, W, 118)]; [R(im, x+3, a+4, x+5, a+6, '#5c2c30') for j, a in enumerate(yy) for x in range(j*47 % 110, W, 118)]
    R(im, 0, 274, W, 277, '#fce0a0'); [feuillage(im, x, 280, 24, 4, pal('34944c 6cbc4c b4e05c'), x, 3) for x in (4, 60, 214, 300, 356, 452, 560, 628)]
    for x in range(20, 660, 86): relief(im, tube([(x, 286), (x, 246)], [6, 5]), BOIS, 3, seed=x); F(im, tube(courbe((x, 250), (x+43, 262), (x+86, 250)), [2.4, 2.4]), '#e8c078')
    return im
def d_canopee():
    F0 = fond3(); r = rd(9); L = [(r.randrange(W), r.randrange(0, 270), r.randint(0, 5), r.choice(('#b4e05c', '#6cbc4c', '#fff0a0'))) for _ in range(22)]
    def g(im, f, v):
        for x, h, s in ((286, 70, 1), (344, 96, 2), (452, 60, 3), (168, 40, 4)): F(im, tube(courbe((x, 0), (x+v*.6, h*.6), (x+v*1.6, h)), [3, 2.4, 2]), '#1c6c44'); [R(im, x+v*(k/h)*1.4-3+(k % 2)*4, k, x+v*(k/h)*1.4+(k % 2)*4, k+2, '#6cbc4c') for k in range(8, h, 9)]
        for x, y, p, c in L: a = ((f+p) % 6)/6; X_, Y_ = x+a*14+math.sin(a*6.28)*3, y+a*20; R(im, X_, Y_, X_+3, Y_+1+(f+p) % 2, c)
        for x, y, h, s in ((26, 292, 9, 1), (300, 288, 9, 2), (606, 300, 11, 3), (420, 292, 9, 4)): touffe(im, x, y, ['#1c6c44', '#34944c', '#6cbc4c', '#d8f480'], s, h, 9, v)
        avant(im, v, '#0c3c34', '#145040')
    return anime(F0, g)
VC = pal('1c5c3c 2c8444 58ac44 a4d850')
G, CADRE = zone(3, dict(py_index=(py_index, 7), py_alias=(py_alias, 7), py_tuple=(py_tuple, 9), py_sort=(py_sort, 6), py_slice=(py_slice, 7)), 'canopee', d_canopee, py_slice,
 (lambda s, x, y: petit_arbre(s, x, y, 44, VC, 2), lambda s, x, y: petit_arbre(s, x, y, 34, VC, 5), lambda s, x, y: petit_arbre(s, x, y, 52, pal('145040 1c6c44 34944c 6cbc4c'), 8),
  lambda s, x, y: (s.ombre(x, 14, 4, y, '#5c4478', .5), s.vol(rect(x-9, y-11, x+9, y), BOIS, 6, 3, .4, mat=2), s.vol(rond(x, y-11, 10, 4), pal('b07c4c d8ac6c f4d898'), 4, 3), s.plat(rond(x, y-11, 5, 2), '#b07c4c')), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, '[0]'))), pal('6c4c3c 94704c c4a06c'), pal('2c7c50 44984c 84c050'))
