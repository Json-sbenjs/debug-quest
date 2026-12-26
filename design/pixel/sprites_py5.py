"""Zone 5 du Python : les Ruines des Fonctions, dans la brume pâle. Des portes dans des portes, à l'infini."""
from decors_py import *
PIE = pal('4c4460 706c84 9890a0 c4bcc0 ece8dc'); BLEU = pal('1c2c5c 2c5090 4c88c4 90c8e8 dcf4fc')
def py_none():
    """Fantôme None : la fonction a tout calculé, mais sans return. Il ouvre les mains : None."""
    A = pal('6c84a4 9cb8cc c8e0e4 ecfcf4 ffffff'); o = []
    for f in range(12):
        s = Dessin(); ph = T2*f/12; b = math.sin(ph)*4; q = tf(CX, SOL-10+b); ouvre = f >= 5; s.ombre(CX, 48, 5, k=.3)
        g = Dessin(); bas = [(-46+i*11.5, -14+(9 if i % 2 else -3)+math.sin(ph+i)*3) for i in range(9)]; g.vol(forme(*q((-44, -56), (-38, -112), (0, -138), (38, -112), (44, -56), *bas[::-1]), n=5), A, 28, 4, .2, .03); [g.vol(tb(courbe(*q((m*16, -40), (m*22, -26), (m*18, -14))), 5, 2), A[:3], 2, 3) for m in (-1, 1)]; poser(s, g); m = (s.a > 0) & (Y > SOL-34+b) & ((X+Y) % 2 == 0); s.a[m] = 0
        for m in (-1, 1): e = q((m*15, -100))[0]; s.plat(rond(*e, 8, 10), '#2c3454'); s.plat(rond(e[0], e[1]+2, 3, 4), '#8cf0f0' if f != 3 else '#2c3454')
        s.plat(rond(*q((0, -78))[0], 6, 8 if ouvre else 4), '#2c3454')
        for m in (-1, 1): h = q((m*(62 if ouvre else 16), -66 if ouvre else -48))[0]; s.vol(tb(courbe(q((m*36, -84))[0], q((m*(54 if ouvre else 44), -58))[0], h), 18, 14, 11), A, 7, 5, biais=.05); [s.vol(tb([h, (h[0]+m*(4+k*3 if ouvre else -4), h[1]-9+k*4)], 5, 3), A, 2, k) for k in range(3)]
        if ouvre:
            c = '#d8402c' if f % 2 else '#ff9c80'; vide(s, CX-36, SOL-62+b, CX+36, SOL-26+b, c); s.lettre(CX+1, SOL-43+b, 'None', '#d8402c', 2)
        plaque(s, CX, SOL-152+b*.5, 'def total():', 1, '#2c3454', '#dcf4fc', '#6c84a4'); o.append(s.image())
    return o
def py_scope():
    """Chauve-Souris Locale : dehors, x vaut 5. Sous ses ailes, dans la fonction, x n'existe pas encore."""
    A = pal('3c1c1c 743028 b85838 e89458 fcc890'); M = pal('4c2030 803444 b45858 dc8c74'); o = []
    for f in range(12):
        s = Dessin(); ou = (0, 0, 0, .3, .8, 1, 1, 1, 1, .9, .5, .1)[f]; s.ombre(CX, 96, 5); y0 = SOL-150
        for m in (-1, 1): s.vol(rect(CX+m*82-11, y0, CX+m*82+11, SOL), PIE, 9, 4+m, .4, mat=1); s.vol(rect(CX+m*82-15, SOL-9, CX+m*82+15, SOL), PIE, 4, 3)
        s.vol(rect(CX-99, y0-14, CX+99, y0+4), PIE, 8, 5, .4, mat=1); [s.vol(rond(CX+x, y0-13, 9, 4), VERT, 3, 3) for x in (-70, -20, 60)]; plaque(s, CX, y0-5, 'def f():', 1, '#ffe9b8', '#1c3c5c', '#4c4460')
        for m in (-1, 1): s.vol(tb([(CX+m*7, y0+4), (CX+m*8, y0+24)], 6), A, 3, 3)
        s.vol(forme(*tf(CX, y0)((-15, 26), (-19, 54), (0, 78), (19, 54), (15, 26), (0, 18))), A, 14, 5)
        for m in (-1, 1):
            z = tf(CX, y0, 0, 1, m); ex = 22+ou*46; s.vol(forme(*z((10, 28), (ex, 22+ou*8), (ex+4, 44+ou*20), (ex*.7, 78-ou*10), (4 if ou < .5 else 18, 92-ou*22), (6 if ou < .5 else 17, 60)), n=5), M, 13, 6, .24); s.vol(tb(z((12, 30), (ex, 22+ou*8), (ex+4, 44+ou*20)), 5, 3), A, 2, 2)
        s.vol(rond(CX, y0+94, 18, 16), A, 12, 7); [s.vol([(CX+m*8, y0+104), (CX+m*21, y0+121), (CX+m*18, y0+98)], A, 5, 3) for m in (-1, 1)]
        for m in (-1, 1): s.oeil(CX+m*7, y0+95, 5, 0, -1, f == 1, '#ffe078', paup='#b85838')
        s.plat([(CX-5, y0+85), (CX-1, y0+85), (CX-3, y0+79)], '#ffffff'); s.plat([(CX+1, y0+85), (CX+5, y0+85), (CX+3, y0+79)], '#ffffff')
        if ou > .5: plaque(s, CX, y0+48, 'x = ?', 1, '#5c1020', '#ffffff', '#ff8a70')
        plaque(s, CX+82, SOL-84, 'x=5', 1, '#ffe9b8', '#1c3c5c'); o.append(s.image())
    return o
def py_args():
    """Scorpion *args : sa queue ramasse 1, puis 2, puis 3, et les range dans un tuple."""
    A = BLEU; O_ = pal('a84818 e8842c ffc05c fff0b0'); o = []
    for f in range(12):
        s = Dessin(); n = min(3, f//3+ (1 if f % 3 == 2 else 0)); q = tf(CX-14, SOL); s.ombre(CX-6, 92, 5)
        for i in range(4): x = -34+i*17; s.vol(tb(q((x, -24), (x-8+i*6, -40), (x-20+i*13, -1)), 7, 6, 3), A, 3, i, biais=-.05)
        for m, y in ((0, 0), (1, 6)): s.vol(tb(courbe(*q((42, -28), (62, -34-y), (74, -22-y))), 11, 10), A, 5, 4); c = q((82, -24-y*2))[0]; s.vol(forme((c[0]-10, c[1]), (c[0]-2, c[1]-13), (c[0]+18, c[1]-12), (c[0]+8, c[1]-3)), A, 6, 5); s.vol(forme((c[0]-8, c[1]+2), (c[0]+8, c[1]+1), (c[0]+19, c[1]+7), (c[0]-2, c[1]+11)), A, 6, 6)
        s.vol(forme(*q((-58, -22), (-40, -42), (10, -44), (46, -36), (54, -22), (40, -10), (-40, -10))), A, 14, 5); [s.plat(tb(courbe(*q((-34+i*18, -41), (-30+i*18, -26), (-34+i*18, -11))), 2), '#1c2c5c') for i in range(4)]; s.lettre(*q((-4, -26))[0], '*args', '#ffffff', 1)
        for k in (0, 1): s.plat(rond(*q((42+k*7, -33+k))[0], 3.4), '#ffe23c'); s.plat(rond(*q((43+k*7, -33+k))[0], 1.4), '#0c1430')
        g_ = f % 3; bout = ((86, -58), (56, -104), (6, -112))[g_] if f < 9 else (6, -116)
        c = courbe(*q((-52, -24), (-88, -52), (-80, -112), (-40, -136), (bout[0]*.4+4, -138+g_*2), bout)); s.vol(tb(c, 19, 17, 15, 13, 9), A, 8, 6); [s.vol(rond(*c[i], 9.5-i*.06), A, 6, i % 7) for i in range(4, len(c)-6, 8)]; e = q(bout)[0]; s.vol(rond(e[0], e[1], 9), O_, 6, 4); s.vol([(e[0]+4, e[1]-5), (e[0]+15, e[1]+7), (e[0]-1, e[1]+7)], O_, 3, 5)
        # le tuple, sur le dos
        w = 40; x, y = q((-6, -66))[0]; s.vol(rect(x-w, y-13, x+w, y+14), O_, 6, 3, .3); s.rect(x-w+3, y-10, x+w-3, y+11, '#ffe9b8'); t = '('+','.join('123'[:n])+(',' if n == 1 else '')+')'; s.lettre(x, y+1, t if n else '()', '#1c3c5c', 1 if len(t) > 5 and False else (2 if len(t) < 6 else 1))
        if f < 9:
            v = str(f//3+1); p = (q((90, -52))[0] if g_ == 0 else (e[0]+4, e[1]+17)); s.vol(rond(*p, 11), pal('5c647c 98a4b4 dce8e8'), 7, 3); s.lettre(p[0], p[1]+1, v, '#1c2c4c', 1)
        [s.vol(rond(CX+96+(k % 2)*1-k*2, SOL-8-k*0, 1), O_, 1, 1) for k in range(0)]
        o.append(s.image())
    return o
def py_lambda():
    """Mante Lambda : une seule expression, un seul coup. n → n*2, et c'est fini."""
    A = pal('1c4c30 2c8444 60bc4c b0e860 f0ffa8'); V = pal('a83c74 e8709c ffb4c0'); o = []
    for f in range(12):
        s = Dessin(); fr = f in (5, 6); arm = f < 5; b = 1 if f % 4 < 2 else 0; q = tf(CX-26+(9 if fr else 0), SOL); s.ombre(CX-26, 62, 5)
        for a, c in (((-14, -44), (-44, -56)), ((-4, -48), (26, -58)), ((-24, -40), (-60, -38))): s.vol(tb(q(a, c, (c[0]*1.25-4, -1)), 5, 5, 3), A, 2, 3)
        s.vol(forme(*q((2, -56), (-24, -58), (-74, -26), (-84, -12), (-50, -16), (-6, -36))), A, 12, 4); s.vol(forme(*q((-6, -60), (-40, -62), (-88, -30), (-56, -32), (-12, -46))), V, 9, 5, biais=.04)
        s.vol(tb(courbe(*q((-6, -46), (6, -72), (8, -104+b), (4, -120+b))), 15, 11, 9), A, 6, 6); [s.vol(tb(courbe(*q((14+m*3, -138+b), (24+m*8, -156), (40+m*10, -158+m*4))), 2, 1.4), A, 1, 2) for m in (0, 1)]
        s.vol(forme(*q((-8, -130+b), (10, -142+b), (30, -132+b), (24, -120+b), (12, -112+b), (0, -118+b))), A, 9, 7); [s.vol(rond(*q((x, -132+b))[0], 6.5, 7.5), V, 5, 3) for x in (0, 24)]; [s.plat(rond(*q((x+1, -131+b))[0], 2), '#2c1030') for x in (0, 24)]
        if fr: br = ((6, -98), (44, -106), (84, -84)); 
        else: br = ((6, -98), (34, -82+b), (26, -116+b)) if arm else ((6, -98), (36, -80), (46, -108))
        for d in (0, 7): p = q(*[(x+d, y+d*.6) for x, y in br]); s.vol(tb(p[:2], 9, 9), A, 4, 3); s.vol(tb(p[1:], 9, 4), A, 4, 4); [s.plat(tb([(p[1][0]+(p[2][0]-p[1][0])*k/5, p[1][1]+(p[2][1]-p[1][1])*k/5), (p[1][0]+(p[2][0]-p[1][0])*k/5+3, p[1][1]+(p[2][1]-p[1][1])*k/5+5)], 1.6), '#f0ffa8') for k in range(1, 5)]
        s.lettre(*q((-38, -42))[0], 'λ', '#ffffff', 2)
        x, y = CX+74, SOL-64; fait = f >= 6
        if fr: s.plat(tb(courbe((x-34, y-44), (x+12, y-30), (x+24, y+14)), 1, 6, 1), '#ffffff')
        s.vol(tb([(x, SOL), (x, y)], 6), BOIS, 3, 3); dx = 3 if f == 6 else 0; plaque(s, x+dx, y, '6' if fait else '3', 2, '#ffffff' if f in (6, 7) else '#ffe9b8', '#2c8444' if fait else '#1c3c5c'); o.append(s.image())
    return o
def py_recur():
    """Mygale Récursive, façon Primal Planet : dans son ventre, une mygale ; dans son ventre, une mygale… Les appels descendent, personne ne revient."""
    P_ = pal('140c20 281834 442848 6c3c5c a06078'); O_ = pal('7c2c14 cc5820 ff9c3c'); so = 340; o = []
    def myg(s, x, y, k, n, act, alarme, sd=3):
        q = tf(x, y, 0, k)
        if k > .3:
            for m in (-1, 1):
                z = tf(x, y, 0, k, m)
                for i in range(4): h, g_, p = (34, -22+i*12), (74+i*13, -92+i*32), ((112, 60), (134, 96), (112, 128), (70, 128))[i]; s.vol(tb(z(h, g_), 24*k, 20*k), P_, 9*k, 3+i, biais=-.03*(3-i)); s.vol(tb(z(g_, ((g_[0]+p[0])/2+10, (g_[1]+p[1])/2-8), p), 20*k, 16*k, 9*k), P_, 8*k, 7+i, biais=-.03*(3-i)); s.vol(rond(*z(g_)[0], 11.5*k), O_, 6*k, i)
        else: [s.plat(tb(tf(x, y, 0, k, m)((30, i*14), (80, -50+i*30), (104, 30+i*22)), max(1.4, 14*k)), '#442848') for m in (-1, 1) for i in range(3)]
        s.vol(forme(*q((-72, -34), (-56, -96), (0, -122), (56, -96), (72, -34), (50, 22), (0, 40), (-50, 22))), P_, 40*k, sd, .34, mat=1); on = act == n or alarme; c = '#ff4030' if alarme else '#ffe23c' if on else '#8c4c2c'
        for ex, ey, r in ((-20, -76, 10), (20, -76, 10), (-42, -66, 6), (42, -66, 6), (-9, -95, 4.5), (9, -95, 4.5)): e = q((ex, ey))[0]; s.plat(rond(*e, max(1, r*k)), c); (s.plat(rond(*e, r*k*.4), '#140c20') if r*k > 3 else None)
        if n < 4:
            s.vol(rond(*q((0, -14))[0], 46*k, 40*k), P_, 14*k, 5, biais=.13); s.plat(rond(*q((0, -14))[0], 41*k, 35*k), '#140c20'); myg(s, *q((0, 0))[0], k*.40, n+1, act, alarme, sd+1)
        if n == 0:
            for m in (-1, 1): z = tf(x, y, 0, k, m); s.vol(tb(z((12, 26), (17, 46), (6, 62)), 18*k, 13*k, 3*k), O_, 6*k, 5)
    for f in range(12):
        s = Dessin(); b = math.sin(T2*f/12)*1.5; al = f >= 9; myg(s, CX+(2 if al and f % 2 else 0), so-134+b, 1.03, 0, f//2 if f < 9 else -1, al)
        plaque(s, CX, so-274+b*0, 'RecursionError' if al else 'patte('+str(f//2)+')', 1 if al else 2, '#5c1020' if al else '#281834', '#ffffff', '#ff8a70' if al else '#a06078'); o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : les ruines
RU = pal('8c8498 aca4b0 ccc4c4 e8e4d8'); OMB = pal('6c6484 78708c 847c98')
def colonne(im, x, y, h, w, sd, casse=False):
    R(im, x-w, y, x+w*1.6, y+3, '#8ca07c'); relief(im, rect(x-w*.5, y-h, x+w*.5, y-4), RU, w*.45, seed=sd); [R(im, x-w*.5+w*k/4, y-h+6, x-w*.5+w*k/4+1, y-6, '#8c8498') for k in (1, 2, 3)]; relief(im, rect(x-w*.72, y-7, x+w*.72, y+1), RU, 4, seed=sd)
    if casse: F(im, [(x-w*.6, y-h-3), (x-w*.2, y-h+5), (x+w*.1, y-h-1), (x+w*.6, y-h+9), (x+w*.6, y-h-4)], im[int(y-h-8), int(x)].tolist() and '#d8e0cc')
    else: relief(im, rect(x-w*.72, y-h-7, x+w*.72, y-h+1), RU, 4, seed=sd)
def porte(im, x, y, k, tons, trou):
    """Une porte de pierre, et dans son ouverture la même, plus petite."""
    relief(im, [(x-62*k, y), (x-62*k, y-112*k), (x-72*k, y-112*k), (x-72*k, y-128*k), (x+72*k, y-128*k), (x+72*k, y-112*k), (x+62*k, y-112*k), (x+62*k, y)], tons, max(2, 9*k), seed=int(k*40)+1); [R(im, x-62*k, y-j*k, x+62*k, y-j*k+1, '#8c8498') for j in (28, 56, 84) if k > .3]; F(im, [(x-38*k, y), (x-38*k, y-90*k), (x+38*k, y-90*k), (x+38*k, y)], trou)
def fond5():
    im = ciel('94b4b4 a8c4bc bcd0c0 d0dcc4 e4e8cc f4f0d8', 210, 14, ((130, 50, 180), (330, 90, 150), (500, 40, 190), (600, 110, 130)), ('#fcfcf0', '#c8d8c8'))
    p = marches(0, W, [(0, 170), (90, 150), (180, 168), (300, 178), (420, 160), (520, 146), (600, 166)]); falaise(im, p, 264, (pal('a4b89c bcccac'), 4), pal('b0bcb8 bcc8c0 c8d0c4'), pal('9ca8b0 a4b0b4 acb8b8'), 5)
    r = rd(4); [feuillage(im, x, p[min(W-1, x)]+3, 32, 9, pal('8ca894 a0b8a0 b8ccb0'), i, 3) for i, x in enumerate(r.randrange(0, 640) for _ in range(22))]
    for x, h in ((40, 60), (300, 70), (470, 64), (610, 74)): relief(im, rect(x-7, 262-h, x+7, 262), pal('a4acb4 b4bcbc c4ccc4'), 5, seed=h)
    # les portes emboîtées : la récursion
    m = sol(im, onde(258, 6), '8ca07c a0b488 b8c89c d4dcb4', '#ecf0cc', 21, t1='#748c70', t2='#e4ecc4'); x, y, k = 178, 266, 1.0; c = ['#6c6484', '#847c98', '#a49cac', '#c4bcc0', '#e4e0d4', '#fcfcec']
    for i in range(6): porte(im, x, y, k, pal('8c8498 aca4b0 ccc4c4 e8e4d8') if i < 2 else pal('a49cac c0b8c0 d8d4d0 f0ecdc'), c[i]); y -= 3*k; k *= .60
    for d in (-1, 1): [feuillage(im, 178+d*r.randint(40, 74), r.choice((142, 140, 200, 262)), 20, 6, pal('4c7c54 74a064 a8c87c'), i, 3) for i in range(5)]
    piste(im, m, 160, 26, 'a89ca0 bcb0ac d0c8bc e4e0d0', t1='#8c8498', t2='#f4f0e0', ev=.9)
    for x, y, h, w, s, q in ((34, 288, 118, 24, 1, 0), (316, 276, 70, 18, 2, 1), (392, 288, 134, 26, 3, 0), (486, 284, 88, 24, 4, 1), (584, 296, 150, 30, 5, 0)): colonne(im, x, y, h, w, s, q)
    relief(im, [(380, 154), (376, 140), (596, 128), (602, 144)], RU, 7, seed=9); relief(im, forme((536, 330), (530, 312), (552, 304), (572, 314), (570, 330)), RU, 9, seed=3); relief(im, tube([(430, 326), (478, 330)], [17, 17]), RU, 8, seed=6); F(im, rond(478, 330, 5, 8), '#8c8498')
    for x, y in ((34, 170), (392, 154), (584, 146), (486, 198), (548, 306), (440, 318), (120, 141)): feuillage(im, x, y+2, 30, 7, pal('4c7c54 74a064 a8c87c d8e8a4'), int(x), 4)
    return im
def d_ruines():
    F0 = fond5()
    def g(im, f, v):
        for i, (x, y, w) in enumerate(((60, 236, 120), (330, 246, 150), (560, 238, 130))):
            for k in range(5): a = ((f/6)+k/5+i*.13) % 1; l = w*(.3+.2*math.sin(k*3+i)); u = x+(k-2)*30+a*22; (R(im, u-l/2, y+k*4, u+l/2, y+k*4+2, '#f4f4e4') if .1 < a < .9 else None)
        for x, h, s in ((392, 40, 1), (584, 54, 2), (120, 34, 3), (44, 46, 4)): y = {392: 154, 584: 146, 120: 142, 44: 172}[x]; F(im, tube(courbe((x, y), (x+v*.4, y+h*.6), (x+v, y+h)), [3, 2.4, 2]), '#4c7c54'); [R(im, x+v*k/h-3+(k % 2)*4, y+k, x+v*k/h+(k % 2)*4, y+k+2, '#a8c87c') for k in range(5, h, 8)]
        for x, y, h, s in ((16, 318, 12, 1), (298, 312, 11, 2), (356, 336, 13, 3), (290, 354, 13, 4), (510, 346, 12, 5), (616, 336, 13, 6), (90, 292, 9, 7)): touffe(im, x, y, ['#4c7c54', '#74a064', '#a8c87c', '#ecf4c4'], s, h, 11, v)
        avant(im, v, '#2c3c4c', '#3c5058')
    return anime(F0, g)
GR = pal('4c7c54 74a064 a8c87c d8e8a4')
def m_porte(s, x, y): s.ombre(x, 17, 4, y, '#5c4478', .5); s.vol([(x-14,y),(x-14,y-22),(x-17,y-22),(x-17,y-28),(x+17,y-28),(x+17,y-22),(x+14,y-22),(x+14,y)], RU, 5, 3); s.rect(x-8, y-18, x+8, y, '#6c6484'); s.vol([(x-6,y),(x-6,y-13),(x+6,y-13),(x+6,y)], RU, 3, 4); s.rect(x-3, y-9, x+3, y, '#6c6484')
def m_col(s, x, y): s.ombre(x, 10, 3, y, '#5c4478', .5); s.vol(rect(x-6, y-30, x+6, y), RU, 4, 3); s.vol(rect(x-9, y-4, x+9, y), RU, 2, 3); s.vol(rect(x-9, y-33, x+9, y-28), RU, 2, 4); s.vol(rond(x-3, y-33, 6, 3), GR, 2, 3)
G, CADRE = zone(5, dict(py_none=(py_none, 6), py_scope=(py_scope, 6), py_args=(py_args, 5), py_lambda=(py_lambda, 9), py_recur=(py_recur, 5)), 'ruines', d_ruines, py_recur,
 (m_col, lambda s, x, y: petit_arbre(s, x, y, 36, GR, 5), m_porte, lambda s, x, y: rocher(s, x, y, 13, 4, RU), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, 'def'))), pal('706c84 9890a0 c8c0c4'), pal('8ca07c a8b890 d0d8b0'), 62)
