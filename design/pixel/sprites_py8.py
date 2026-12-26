"""Zone 8 du Python : le Sanctuaire du Zen, à l'heure violette, au-dessus des nuages. Rien de cassé en apparence : tout est dans le moment où on lit."""
from decors_py import *
VIO = pal('2c2460 443c80 6058a4 9088d0 ccc4f4'); SOIE = pal('8c7cac b8a8d0 dcd0ec f8f4ff'); BRZ = pal('2c1418 5c3020 98602c d8a040 ffe078')
def flamme(s, x, y, w, h, cols, d=0):
    for i, c in enumerate(cols): k = 1-i*.27; s.plat(forme((x-w*k, y), (x-w*.8*k, y-h*.42*k), (x+d*k, y-h*k), (x+w*.8*k, y-h*.38*k), (x+w*k, y), (x, y+w*.45*k)), c)
def py_default():
    """Orchidée Mutable : le pot l=[] n'est fabriqué qu'une fois. Un appel, une fleur… et les anciennes sont toujours là."""
    R_ = pal('7c1454 c02c7c f060a8 ffa0d0 ffe0f0'); L_ = pal('8c4410 e08820 ffd050'); POT = pal('1c3c6c 2c64a0 4c9cd0 a0e0f0'); o = []
    def fleur(s, x, y, r, sd, visage=0, joie=0):
        for a in (-90, -18, 198, 40, 140): c, d = math.cos(math.radians(a)), math.sin(math.radians(a)); n = (-d, c); s.vol(forme((x+c*r*.2, y+d*r*.2), (x+c*r*.65+n[0]*r*.42, y+d*r*.65+n[1]*r*.42), (x+c*r*1.12, y+d*r*1.12), (x+c*r*.65-n[0]*r*.42, y+d*r*.65-n[1]*r*.42)), R_, r*.36, sd+int(a) % 5)
        s.vol(forme((x-r*.34, y+r*.1), (x, y+r*.62), (x+r*.34, y+r*.1), (x, y-r*.1)), L_, r*.25, sd)
        if visage:
            s.vol(rond(x, y-r*.1, r*.42, r*.36), R_[2:], 6, sd, .1)
            for m in (-1, 1): s.plat(rond(x+m*r*.18, y-r*.16, 2.6, 1.4 if joie else 3.2), '#4c0c38')
            s.plat(rond(x, y+r*.12, 3.4 if joie else 2.2, 2.6 if joie else 1), '#4c0c38')
    P_ = ((0, -118, 30), (54, -92, 21), (-54, -86, 21))
    for f in range(12):
        s = Dessin(); k = f//4; neuf = f % 4 == 0; b = math.sin(T2*f/12)*2; s.ombre(CX, 60, 5)
        for x, y, w in ((-70, -46, 9), (72, -50, 9), (-46, -62, 7), (48, -64, 7)): s.vol(tb(courbe((CX+x*.1, SOL-36), (CX+x*.6, SOL+y-8), (CX+x, SOL+y+12)), 6, w*1.7, 3), VERT, 5, w)
        for i, (x, y, r) in enumerate(P_): (s.vol(tb(courbe((CX+x*.08, SOL-38), (CX+x*.5+(5 if i == 0 else 0), SOL+y*.62), (CX+x+b*.6, SOL+y)), 5, 4, 3), VERT, 3, i) if i <= k else None)
        s.vol(forme((CX-36, SOL-38), (CX-32, SOL-14), (CX-22, SOL), (CX+22, SOL), (CX+32, SOL-14), (CX+36, SOL-38), n=4), POT, 13, 3); s.vol(rect(CX-42, SOL-45, CX+42, SOL-35), POT, 4, 5); plaque(s, CX, SOL-18, 'l=[]', 1)
        for i, (x, y, r) in enumerate(P_):
            if i <= k: fleur(s, CX+x+b*.6, SOL+y, r*(.7 if neuf and i == k else 1), 3+i, i == 0, neuf)
            else: vide(s, CX+x-9, SOL+y-9, CX+x+9, SOL+y+9, '#ccc4f4', 1, 3)
        if neuf: x, y, r = P_[k]; eclat(s, CX+x+r, SOL+y-r, 9)
        t = '['+', '.join('1'*(k+1))+']'; plaque(s, CX, SOL-170, t, 1, '#ffe9b8' if k == 0 else '#5c1020', '#1c3c5c' if k == 0 else '#ffffff', '#5c3834' if k == 0 else '#ff8a70', w=36); o.append(s.image())
    return o
def py_yield():
    """Luciole Yield : un next(), une lueur, une valeur, puis pause. Au quatrième, plus rien : StopIteration."""
    A = pal('1c1430 342454 5c4080 8c68b0'); L1 = pal('d8a020 ffdc3c fff490 fffff0'); L0 = pal('2c2c48 444468 686890'); AI = pal('6c9cc8 a4d0e8 e0f8fc'); o = []
    for f in range(12):
        s = Dessin(); k, ph = f//3, f % 3; lit = k < 3 and ph > 0; fin = k == 3; b = 0 if fin else math.sin(T2*f/6)*2; q = tf(CX, SOL-46+b); s.ombre(CX, 78, 5)
        for x in (-62, 62): s.vol(tb([(CX+x, SOL-1), (CX+x, SOL-48)], 8), BOIS, 4, 3)
        s.vol(tb([(CX-74, SOL-44), (CX+74, SOL-44)], 7), BOIS, 4, 4)
        if lit:
            for i in range(12): a = i*T2/12+ph*.2; r = 46+(i % 2)*7; e = q((26, -34))[0]; s.plat(tb([(e[0]+math.cos(a)*40, e[1]+math.sin(a)*38), (e[0]+math.cos(a)*r, e[1]+math.sin(a)*r)], 3, 1), '#ffdc3c' if i % 2 else '#fff490')
        w = 0 if fin else (8 if f % 2 else -4)
        for dx, h, L in ((-8, 74, 0), (12, 66, 1)): s.vol(forme(*q((-16, -44), (dx-22, -h+w), (dx+2, -h-12+w), (dx+16, -h+14+w), (-4, -42))), AI, 9, 3+L, .3)
        for x in (-34, -20, -6): s.vol(tb(q((x, -28), (x-7, -14), (x-3, 0-b)), 5, 4, 3), A, 2, 3)
        s.vol(rond(*q((26, -34))[0], 36, 30), L1 if lit else L0, 26, 4, .16, .1); [s.plat(tb(courbe(*q((x, -61+abs(x-26)*.25), (x-5, -34), (x, -8-abs(x-26)*.25))), 2), '#c88c18' if lit else '#1c1430') for x in (6, 48)]
        s.vol(forme(*q((-34, -44), (-20, -56), (2, -52), (6, -34), (-6, -18), (-28, -24))), A, 12, 5); s.vol(rond(*q((-44, -46))[0], 17, 16), A, 11, 6)
        for m, p in ((0, (-50, -76)), (1, (-68, -72))): s.vol(tb(courbe(q((-46-m*5, -58))[0], q((p[0]+6, p[1]+8))[0], q(p)[0]), 3, 2), A, 2, 3); s.plat(rond(*q(p)[0], 3), '#ffdc3c' if lit else '#686890')
        s.oeil(*q((-50, -47))[0], 7, -1.5, 1, fin, paup='#5c4080'); s.plat(tb(courbe(*q((-57, -36), (-50, -34 if not fin else -38), (-44, -37))), 1.8), '#1c1430')
        if not fin: s.lettre(*q((27, -34))[0], str(k+1) if lit else '…', '#5c2c08' if lit else '#a8a8d0', 3 if lit else 2)
        plaque(s, CX, SOL-158, 'StopIteration' if fin and ph else 'next(it)', 1, '#5c1020' if fin and ph else '#ffdc5c' if ph == 0 else '#ffe9b8', '#ffffff' if fin and ph else '#1c3c5c', '#ff8a70' if fin and ph else '#5c3834'); o.append(s.image())
    return o
def py_deco():
    """Tisseuse Décoratrice : elle emballe la fonction salut. Une fois dans la soie, elle ne s'appelle plus que wrapper."""
    A = pal('5c2410 a84c18 e88430 ffbc60 ffe8b0'); N_ = pal('3c1438 6c2458 a04080'); PR = pal('14504c 28887c 58c4a8 b0f0d4'); o = []
    for f in range(12):
        s = Dessin(); n = max(0, min(5, f-2)); clos = n == 5; b = math.sin(T2*f/6)*2; q = tf(CX, SOL-106+b); s.ombre(CX, 92, 5); s.plat(tb([(CX, SOL-152), q((0, -26))[0]], 2), '#f8f4ff')
        for m in (-1, 1):
            for i, (gx, gy, px) in enumerate(((58, -26, 60), (78, -14, 88), (72, 6, 74))): s.vol(tb([q((m*18, i*5-6))[0], q((m*gx, gy))[0], (CX+m*px, SOL-1-i*2)], 8, 7, 3), A if i != 1 else N_, 3, 3+i)
        s.vol(rond(*q((0, -16))[0], 34, 27), A, 24, 4, .3); s.vol(forme(*q((0, -40), (12, -24), (0, -8), (-12, -24))), N_, 6, 3); [s.plat(rond(*q((m*21, -20))[0], 4, 5), '#6c2458') for m in (-1, 1)]
        # la proie : une petite fonction
        cy = SOL-32; s.vol(forme((CX-36, cy-20), (CX+36, cy-20), (CX+40, cy+4), (CX+30, cy+31), (CX-30, cy+31), (CX-40, cy+4), n=4), PR, 14, 4)
        if not clos: [s.oeil(CX+m*13, cy-7, 6, 0, -1 if n else 0) for m in (-1, 1)]; plaque(s, CX, cy+15, 'salut', 1)
        for i in range(n): y = cy-19+i*9.6; s.vol(tb(courbe((CX-42, y+3), (CX, y+(2 if i % 2 else 5)), (CX+42, y+1)), 15), SOIE, 6, i+2, .3)
        s.vol(rond(*q((0, 12))[0], 19, 15), A, 11, 6)
        for x, y, r in ((-7, 10, 5), (7, 10, 5), (-14, 4, 2.6), (14, 4, 2.6)): e = q((x, y))[0]; s.plat(rond(*e, r), '#fffbe0'); s.plat(rond(e[0], e[1]+1.5, r*.5), '#2c0c20')
        for m in (-1, 1): h = (CX+m*(26 if (f+(m > 0)) % 2 else 34), cy-22+min(n, 4)*9); s.vol(tb([q((m*12, 18))[0], (CX+m*46, SOL-76), h], 6, 5, 3), A, 3, 5); (s.plat(tb([h, (CX-m*10, h[1]+3)], 1.6), '#ffffff') if 0 < n < 5 else None)
        if clos: plaque(s, CX, cy+12, 'wrapper', 1, '#5c1020', '#ffffff', '#ff8a70')
        plaque(s, CX, SOL-162, '@deco', 1, '#3c1438', '#ffdcf0', '#a04080'); o.append(s.image())
    return o
def py_late():
    """Feu Follet Tardif : il allume trois lambdas pendant que i passe à 0, 1, 2. Il ne les lit qu'après : elles disent toutes 2."""
    C = ('#1c6cc0', '#3cc0f0', '#b0fcf4'); G_ = ('#5c3cb0', '#a07cf0', '#ece0ff'); K = ('#c8303c', '#ff8a3c', '#fff0a0'); o = []
    for f in range(12):
        s = Dessin(); lu = f >= 7; i = min(f//2, 2); d = math.sin(T2*f/6)*4; y = SOL-104+math.sin(T2*f/12)*3; s.ombre(CX, 96, 5)
        for j, x in enumerate((-62, 0, 62)):
            X_ = CX+x; s.vol(rect(X_-9, SOL-18, X_+9, SOL), VIO, 4, 3); s.vol([(X_-20, SOL-28), (X_+20, SOL-28), (X_+12, SOL-16), (X_-12, SOL-16)], VIO, 5, 4)
            if j <= i: flamme(s, X_, SOL-28, 12, 27+(f+j) % 3*2, (K if j < 2 else C) if lu else G_, math.sin(f*2.1+j)*3)
            plaque(s, X_, SOL-9, '2' if lu else 'i', 1, '#5c1020' if lu and j < 2 else '#ffe9b8', '#ffffff' if lu and j < 2 else '#1c3c5c', '#ff8a70' if lu and j < 2 else '#5c3834', w=10)
        flamme(s, CX, y+20, 32, 78, C, d); [flamme(s, CX+m*38, y+14+(f+m) % 3*3, 6, 15, C[:2], m*4) for m in (-1, 1)]
        for m in (-1, 1): s.plat(rond(CX+m*11, y+4, 5, 2 if f == 6 else 7), '#0c1c4c'); s.plat(rond(CX+m*11-1, y+1, 1.6), '#ffffff') if f != 6 else None
        s.plat(rond(CX, y+17, 5 if lu else 3, 3.6 if lu else 1.6), '#0c1c4c'); plaque(s, CX, SOL-172, f'i = {i}', 1, '#ffdc5c' if f < 6 and f % 2 == 0 else '#ffe9b8', w=24); o.append(s.image())
    return o
FILS = ('#ff6c3c', '#3ce0e4', '#a0f05c', '#ff94dc')
def py_gil():
    """Le Verrou Global, façon Primal Planet : un gardien-cadenas à quatre bras. Quatre fils entrent, un seul passe par la serrure à la fois."""
    P_ = pal('100a28 241a50 40347c 6c5cb4 a89cec'); so = 340; cx = CX; o = []
    for f in range(12):
        s = Dessin(); k, ph = f//3, f % 3; b = math.sin(T2*f/12)*1.5; q = tf(cx, so); on = FILS[k]
        for m in (-1, 1):
            z = tf(cx, so, 0, 1, m); s.vol(forme(*z((28, -96), (66, -92), (74, -44), (84, 0), (34, 0), (34, -44)), n=5), P_, 18, 5, .36, mat=2); s.vol(z((30, 0), (34, -15), (86, -15), (94, 0)), BRZ, 6, 6); s.vol(tb(z((34, -42), (75, -44)), 8), BRZ, 3, 4)
            for p, w in ((((66, -188+b), (108, -196+b), (116, -238+b)), 30), (((68, -124+b), (110, -138+b), (118, -98+b)), 27)): s.vol(tb(z(*p), w, w-5, w-10), P_, 11, 7); s.vol(tb(z((p[1][0]-8, p[1][1]+9), (p[1][0]+7, p[1][1]-12)), 7), BRZ, 3, 3)
        # l'anse, puis la tête dedans
        s.vol(tb(courbe(*q((-50, -196+b), (-52, -244+b), (-32, -275+b), (0, -284+b), (32, -275+b), (52, -244+b), (50, -196+b))), 19), BRZ, 9, 5, .34)
        s.vol(forme(*q((-28, -206+b), (-33, -240+b), (-20, -264+b), (20, -264+b), (33, -240+b), (28, -206+b)), n=5), P_, 17, 4, .34, mat=2)
        for m in (-1, 1): z = tf(cx, so, 0, 1, m); s.vol(z((14, -262+b), (29, -271+b), (27, -250+b)), P_, 4, 3); oeilj(s, *z((13, -239+b))[0], 6.5); s.vol(tb(z((3, -245+b), (25, -253+b)), 6), P_[1:], 3, 4)
        s.plat(q((-17, -224+b), (17, -224+b), (13, -214+b), (-13, -214+b)), '#0c0618'); [s.plat(q((i*8-4, -224+b), (i*8+4, -224+b), (i*8, -216+b)), '#fff4d0') for i in (-1, 0, 1)]
        # le corps : un cadenas
        s.vol(forme(*q((-72, -202+b), (72, -202+b), (78, -190+b), (74, -100+b), (58, -84+b), (-58, -84+b), (-74, -100+b), (-78, -190+b)), n=4), BRZ, 26, 6, .36, mat=2); [s.vol(rond(*q((x, y+b))[0], 5), BRZ[1:], 3, 3) for x in (-62, 62) for y in (-188, -102)]
        ky = -152+b; s.plat(rond(*q((0, ky))[0], 33), '#100a28'); s.plat(tb(anneau(*q((0, ky))[0], 31, 31, 0, 360, 60), 3), on); s.vol(rond(*q((0, ky))[0], 25), P_, 12, 4); s.plat(rond(*q((0, ky-5))[0], 9), on if ph else '#ffffff'); s.plat(q((-5, ky), (5, ky), (9, ky+17), (-9, ky+17)), on if ph else '#ffffff')
        # les fils : tenus par les mains, un seul est vivant
        H_ = ((-116, -248+b), (116, -248+b), (-118, -90+b), (118, -90+b)); E_ = ((-24, ky-20), (24, ky-20), (-24, ky+20), (24, ky+20))
        for i, (h, e) in enumerate(zip(H_, E_)):
            sg = -1 if h[0] < 0 else 1; haut = i < 2; c = courbe(*q(h, (sg*88, (-214 if haut else -76)+b), (sg*56, (-180 if haut else -112)+b), e), n=10); vif = i == k; s.plat(tb(c, 7), '#100a28'); s.plat(tb(c, 4), FILS[i] if vif else '#6c6484')
            if vif: s.plat(rond(*c[min(len(c)-1, 6+ph*10)], 6), '#ffffff')
            x, y = q(h)[0]; s.vol(rond(x, y, 15, 14), P_, 9, 8, .32); plaque(s, x, y, str(i+1), 1, FILS[i] if vif else '#403868', '#100a28' if vif else '#a89cec', '#100a28', w=8)
        plaque(s, cx, so-103+b, 'GIL', 2, '#100a28', '#ffe078', '#d8a040'); o.append(s.image())
    return o
# ------------------------------------------------------------------ décor : le sanctuaire
PV = pal('3c3478 5c50a0 8478c4 b4a8e4'); PL = pal('5c3c84 8458a4 b480bc e4b0cc'); JV = pal('3c2c70 6c449c a868b8 e8a0cc')
def lanterne(im, x, y, sd=1):
    relief(im, rect(x-5, y-30, x+5, y), PV, 4, seed=sd); relief(im, rect(x-13, y-5, x+13, y+1), PV, 3, seed=sd+1); relief(im, rect(x-12, y-34, x+12, y-29), PV, 3, seed=sd+2); R(im, x-9, y-50, x+9, y-34, '#3c3478'); relief(im, [(x-19, y-49), (x-8, y-60), (x+8, y-60), (x+19, y-49)], PV, 5, seed=sd+3); relief(im, rond(x, y-63, 4), PV, 3, seed=sd)
def fond8():
    im = ciel('342c78 4c3c94 7450ac a868b4 dc88b0 f8b4a8 fcdcb4', 238, 31, ((110, 44, 150), (330, 78, 130), (590, 52, 120)), ('#f0b8d0', '#8c5cb4')); r = rd(8)
    for _ in range(46): x, y = r.randrange(640), r.randrange(0, 96); R(im, x, y, x+1, y+1, r.choice(('#fff8d8', '#c8b8f0', '#f8c8e0')))
    lx, ly = 478, 176; F(im, rond(lx, ly, 46), '#e8a8bc'); F(im, rond(lx, ly, 40), '#fff4d4'); n = bruit(W, H, (26, 6), 12, 2); m = (np.hypot(X-lx, Y-ly) < 39) & (n > .6); im[m] = hx('#f8dcc0')
    # des pitons au loin, puis la mer de nuages
    for i, (x, w, h) in enumerate(((36, 30, 118), (96, 20, 78), (296, 26, 104), (352, 16, 60), (612, 26, 96))): relief(im, forme((x-w, 270), (x-w*.8, 262-h*.7), (x-w*.2, 262-h), (x+w*.6, 262-h*.85), (x+w, 270)), pal('6c4ca4 8c60b0 b07cbc'), 14, seed=i+2, g=.3); feuillage(im, x, 266-h, w*1.5, 9, pal('4c3c94 6c4ca4 a868b4'), i+3, 4)
    for j, (y, cs) in enumerate(((226, '#d890b8'), (238, '#f0b4c4'), (250, '#fcd8d4'))):
        for i in range(17): F(im, rond(i*42+j*17-8, y+r.randint(-4, 4)+14, r.randint(24, 38), r.randint(9, 15)), cs)
        R(im, 0, y+16, W, 268, cs)
    # la porte ronde, qui encadre la lune
    d = np.hypot(X-lx, Y-ly-8); mu = rect(lx-104, 112, lx+104, 270); fo = im.copy(); relief(im, mu, PL, 9, seed=5); im[d < 66] = fo[d < 66]; a = (d >= 58) & (d < 71); a2 = (d >= 60) & (d < 69); an = np.arctan2(Y-ly-8, X-lx); im[a] = hx('#3c2c70'); T = pal('8478c4 b4a8e4 dcd0fc'); im[a2] = T[np.clip(((np.sin(an+.8)*-1+1)*1.45).astype(int), 0, 2)][a2]; im[a2 & (np.abs((an*24/T2*1.0) % 1) < .08)] = hx('#3c2c70')
    R(im, lx-60, 246, lx+60, 252, '#dcd0fc'); R(im, lx-60, 252, lx+60, 270, '#8478c4'); R(im, lx-70, 258, lx+70, 270, '#b4a8e4'); R(im, lx-70, 264, lx+70, 270, '#8478c4')
    relief(im, [(lx-126, 114), (lx-108, 96), (lx+108, 96), (lx+126, 114)], JV, 8, seed=7); R(im, lx-126, 113, lx+126, 116, '#3c2c70'); relief(im, rect(lx-112, 89, lx+112, 97), JV, 4, seed=8); [relief(im, [(lx+m*112, 97), (lx+m*138, 106), (lx+m*126, 116)], JV, 4, seed=9) for m in (-1, 1)]
    # la tablette du Zen : dix-neuf lignes gravées, et la vingtième, que personne n'a jamais écrite
    tx = 184; relief(im, rect(tx-74, 244, tx+74, 270), PV, 6, seed=3); relief(im, rect(tx-64, 230, tx+64, 246), PV, 5, seed=4); relief(im, forme((tx-52, 232), (tx-52, 104), (tx-30, 82), (tx+30, 82), (tx+52, 104), (tx+52, 232), n=3), pal('443c80 6058a4 8478c4 b4a8e4'), 12, seed=6); R(im, tx-42, 110, tx+42, 222, '#342c68'); texte(im, tx+.5, 88, 'import this', '#ffdc6c', ancre='m')
    for i in range(20):
        y = 114+i*5.3; L = (30, 34, 31, 36, 27, 32, 25, 37, 34, 29, 22, 36, 37, 35, 26, 30, 34, 36, 38, 38)[i]
        if i < 19: x = tx-38; [(lambda w: R(im, x+a0, y, min(x+a0+w, x+L*2), y+2, '#ffdc6c' if i % 5 else '#fff4c0'))(r.randint(5, 12)) for a0 in range(0, L*2-4, 14)]
        else: [R(im, tx-38+a0, y, tx-34+a0, y+1, '#8478c4') for a0 in range(0, 76, 8)]
    for x, y, w in ((tx-70, 246, 34), (tx+68, 248, 30), (lx-112, 268, 40), (lx+116, 268, 40), (8, 268, 60), (300, 268, 46), (lx-70, 92, 30), (lx+84, 92, 26), (tx+34, 86, 20)): feuillage(im, x, y, w, 9, JV, int(x)+3, 5)
    # le sable ratissé : des vagues autour des pierres
    m = sol(im, 268, '9478bc a890cc c0a8dc dcc8ec', '#f8e4f8', 21, t1='#8468b0', t2='#ecdcf8'); dy = Y-268; t = np.sqrt(np.maximum(dy, 0))*2.1+np.sin(X/46+dy/30)*.32; lg = m & (t % 1 < .2) & (dy > 5); C = ((96, 318, 26), (330, 296, 18), (566, 326, 28)); ds = np.min([np.hypot(X-x, (Y-y)*2.7)-w for x, y, w in C], 0); pr = m & (ds < 46); im[lg & ~pr] = hx('#8468b0'); im[pr & (ds % 11 < 2.4)] = hx('#8468b0'); im[pr & (ds % 11 >= 2.4) & (ds % 11 < 4.6)] = hx('#ecdcf8')
    for x, y, w in C: relief(im, forme((x-w, y+3), (x-w*.8, y-w*.35), (x-w*.1, y-w*.62), (x+w*.7, y-w*.4), (x+w, y+3), (x, y+w*.24)), PV, w*.4, seed=w); feuillage(im, x-w*.4, y-w*.3, w*.8, 4, JV, w, 3)
    lanterne(im, 270, 286, 2); lanterne(im, 372, 286, 5); return im
def d_sanctuaire():
    F0 = fond8()
    def g(im, f, v):
        for j, x in enumerate((270, 372)): k = [0, 1, 2, 1, 0, 1][(f+j*3) % 6]; F(im, rect(x-7, 238, x+7, 250), '#f08838'); F(im, rond(x+math.sin(f+j)*.8, 245, 5, 4+k), '#ffdc6c'); F(im, rond(x, 246, 2.6, 2.4+k*.4), '#fffbe0'); m = (np.hypot(X-x, (Y-292)*2.6) < 30+k*3) & (Y > 288) & ((X+Y) % 2 == 0); im[m] = im[m]*.45+hx('#ffdc9c')*.55
        i = f*3 % 19; y = 114+i*5.3; R(im, 146, y, 146+44, y+2, '#ffffff')
        for i in range(9): a = (f/6+i/9*2) % 1; p = 330+i*37; R(im, p-a*22+math.sin(a*6+i)*4, 120+(i*43 % 90)+a*30, p-a*22+math.sin(a*6+i)*4+2, 121+(i*43 % 90)+a*30, '#ffc0dc')
        for x, y, h, sd in ((30, 300, 9, 1), (214, 330, 10, 2), (438, 304, 9, 3), (470, 344, 11, 4), (622, 300, 9, 5)): touffe(im, x, y, ['#5c3c94', '#8458b4', '#b480cc', '#f8c8e8'], sd, h, 9, v)
        avant(im, v, '#241a50', '#342c78')
    return anime(F0, g)
def m_lant(s, x, y): s.ombre(x, 11, 3, y, '#5c4478', .5); s.vol(rect(x-3, y-16, x+3, y), VIO, 2, 3); s.vol(rect(x-8, y-3, x+8, y), VIO, 2, 4); s.rect(x-6, y-26, x+6, y-16, '#443c80'); s.rect(x-4, y-25, x+4, y-17, '#ffb03c'); s.rect(x-2, y-23, x+2, y-18, '#fff4b0'); s.vol([(x-12, y-25), (x-5, y-32), (x+5, y-32), (x+12, y-25)], VIO, 3, 5)
def m_stele(s, x, y): s.ombre(x, 15, 3, y, '#5c4478', .5); s.vol(rect(x-13, y-5, x+13, y), VIO, 3, 3); s.vol(forme((x-10, y-5), (x-10, y-28), (x-5, y-34), (x+5, y-34), (x+10, y-28), (x+10, y-5), n=3), VIO, 5, 4); [s.rect(x-6, y-28+i*4, x-6+(12, 9, 11, 7, 10)[i], y-27+i*4, '#ffdc6c') for i in range(5)]
G, CADRE = zone(8, dict(py_default=(py_default, 5), py_yield=(py_yield, 5), py_deco=(py_deco, 6), py_late=(py_late, 5), py_gil=(py_gil, 6)), 'sanctuaire', d_sanctuaire, py_gil,
 (m_lant, lambda s, x, y: petit_arbre(s, x, y, 38, JV, 4), m_stele, lambda s, x, y: rocher(s, x, y, 13, 4, VIO), lambda s, x, y: (s.ombre(x, 14, 3, y, '#5c4478', .5), pancarte(s, x, y, 'zen'))), pal('443c80 6058a4 9088d0'), pal('7c64b4 9880cc c8b4ec'))
