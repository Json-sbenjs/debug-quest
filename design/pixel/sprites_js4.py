"""Zone 4 : le Bazar des Tableaux. Auvents rayés, lanternes, fin de journée."""
from outils_js import *
def lanterne(i, n=24):
    """Lanterne Hors-Index : elle éclaire t[0], t[1], t[2]… puis t[3], qui n'existe pas."""
    s = T(); t = i % n; k = t//6; r = t % 6; so = 300; X0 = [46, 106, 166, 232]; cx = X0[k]+(0 if r > 1 else (r-2)*(20 if k else 0)); cy = 150+math.sin(T2*i/12)*4; s.ombre(140, 120, 5, so+2, NOIR, .35)
    s.r(16, 276, 200, 284, '#a87c50', 2); [s.r(x, 284, x+7, so, '#7c5840', 2) for x in (18, 191)]
    if r > 1: z = np.zeros((H, W), bool); z[:] = mk([(cx-20, cy+44), (cx+20, cy+44), (cx+36, 272), (cx-36, 272)]); z &= (s.a == 0) & ((X+Y) % 2 == 0); s.im[z] = hx('#ffe88c'); s.a[z] = .8
    for j in range(3): tuile(s, X0[j], 258, 'abc'[j], 't' if j == k and r > 1 else 'c'); etiq(s, X0[j], 237, f'[{j}]', '#f0e4c8')
    trou(s, X0[3], 258, 13, 13); etiq(s, X0[3], 237, '[3]', '#e04c60', '#fff4dc')
    s.l(courbe((cx, cy-92), (cx+3, cy-76), (cx, cy-56)), 2, NOIR); s.p([(cx-22,cy-44),(cx-14,cy-56),(cx+14,cy-56),(cx+22,cy-44)], '#8c4c30', '#5c3028', '#c07c4c', 3, 2)
    s.p(forme((cx-50,cy),(cx-38,cy-36),(cx,cy-46),(cx+38,cy-36),(cx+50,cy),(cx+38,cy+34),(cx,cy+44),(cx-38,cy+34)), '#e0584a', '#a83840', '#ff947c', 9, 3); [s.l(courbe((cx+q*14, cy-42), (cx+q*21, cy), (cx+q*14, cy+40)), 1.6, '#a83840') for q in (-1.6, -.6, .6, 1.6)]
    s.p(rond(cx, cy+1, 27, 25), '#ffd868' if r > 1 else '#f0b048', None, '#fff4b8', 2, 3, 0); yeux(s, cx, cy-5, 13, 9, 1, 4, t == 4, '#ffffff'); bouche(s, cx, cy+12, 8, 6 if k == 3 and r > 1 else 0); s.p([(cx-20,cy+40),(cx+20,cy+40),(cx+14,cy+50),(cx-14,cy+50)], '#8c4c30', '#5c3028', None, 3, 2); [s.l([(cx+q*7, cy+52), (cx+q*7+math.sin(T2*i/12+q)*2, cy+64)], 2, '#f8d048') for q in (-1, 0, 1)]
    if k == 3 and r > 1: etiq(s, 232, 216, 'undefined', '#e04c60', '#fff4dc')
    return s
def ibis(i, n=24):
    """Ibis Map : il picore chaque élément, le double, et range le résultat dans un tableau tout neuf."""
    s = T(); t = i % n; k = min(3, t//6); r = t % 6; so = 300; b = 1 if i % 6 < 3 else 0; act = k < 3; s.ombre(96, 52, 5, so+2, NOIR, .45)
    for g, x in ((0, 82), (1, 102)): s.l([(x, 236), (x+4, 266), (x-2, so-3)], 3, '#e07c8c', 2); s.l([(x-9, so-2), (x+9, so-2)], 3, '#e07c8c', 1)
    s.p(forme((30,214+b),(46,186+b),(86,172+b),(124,184+b),(134,212+b),(110,240+b),(62,240+b)), '#f490a0', '#c45c78', '#ffc4cc', 7, 3); s.p(forme((16,216+b),(40,192+b),(88,188+b),(106,206+b),(82,226+b),(44,232+b)), '#e8788c', '#b04c6c', '#ffa8b4', 5, 2); s.p([(44,230+b),(14,214+b),(4,232+b),(18,238+b),(36,240+b)], '#3c3450', '#2c2440', '#645c7c', 3, 2); [s.l([(50+q*14, 204+b+q), (40+q*14, 222+b)], 1.8, '#b04c6c') for q in range(3)]
    X0 = (196, 236, 276); pic = act and r in (2, 3); hx_, hy = (X0[k]-66, 150) if pic else (136, 128+b)
    s.l(courbe((118, 192+b), (146, 176), (118, 152), (hx_-6, hy+4)), 15, '#f490a0', 3); s.l(courbe((116, 192+b), (143, 175), (115, 152), (hx_-8, hy+2)), 4, '#ffc4cc'); s.p(rond(hx_, hy, 18, 16), '#f490a0', '#c45c78', '#ffc4cc', 4, 3); bec = courbe((hx_+14, hy), (hx_+42, hy+6), (hx_+66, hy+34 if pic else hy+44), n=12); s.l(bec, 8, '#3c3450', 2); s.l(bec, 2, '#847c9c'); s.oeil(hx_+5, hy-3, 6.5, 2, 1, t == 20, noir=NOIR)
    # le tableau de départ ne bouge pas ; le nouveau se remplit
    s.lettre(170, 206, '[', NOIR, 3); s.lettre(299, 206, ']', NOIR, 3); s.lettre(170, 264, '[', '#c04058', 3); s.lettre(299, 264, ']', '#c04058', 3)
    for j in range(3):
        tuile(s, X0[j], 206+(3 if pic and j == k else 0), str(j+1), 'n')
        if j < k or (j == k and r > 3): tuile(s, X0[j], 264, str(2*j+2), 't')
        else: trou(s, X0[j], 264, 12, 13)
    etiq(s, 236, 236, 'x => x * 2', '#2c2434', '#f8d048'); return s
def trieur(i, n=24):
    """Automate Trieur : sans fonction de comparaison, il trie comme du texte : 100 passe avant 9."""
    s = T(); t = i % n; so = 300; cx = 150; q = max(0, min(1, (t-6)/8)); q = q*q*(3-2*q); s.ombre(cx, 60, 6, so+2, NOIR, .45); b = 1 if i % 8 < 4 else 0
    for g in (-1, 1): s.r(cx+g*22-9, 262, cx+g*22+9, so-8, '#4c70b4', 2); s.r(cx+g*24-15, so-10, cx+g*24+15, so, '#3c5488', 2)
    s.r(cx-46, 176+b, cx+46, 266, '#5a9ad8', 3); s.rect(cx+34, 176+b, cx+46, 266, '#3c70b0'); s.rect(cx-46, 176+b, cx-41, 266, '#a0d0f4'); [s.p(rond(cx+x, y, 2.5), '#f0c848', None, None, 1, 1, 1) for x in (-38, 38) for y in (184, 258)]
    s.r(cx-8, 164, cx+8, 178, '#6c7c90', 2); s.r(cx-38, 110+b, cx+38, 166+b, '#5a9ad8', 3); s.rect(cx+27, 110+b, cx+38, 166+b, '#3c70b0'); s.rect(cx-38, 110+b, cx-34, 166+b, '#a0d0f4'); s.r(cx-28, 122+b, cx+28, 146+b, '#2c2434', 2)
    for g in (-1, 1): s.plat(rond(cx+g*14, 134+b, 8), '#f8a040' if t != 5 else '#7c5030'); s.plat(rond(cx+g*14+math.sin(T2*i/12)*3, 134+b, 3.5), NOIR)
    [s.rect(cx-16+j*9, 153+b, cx-9+j*9, 159+b, NOIR) for j in range(4)]; s.l([(cx, 110+b), (cx, 94)], 2, '#6c7c90', 1); s.p(rond(cx, 90, 6), '#e04c60' if t % 4 < 2 else '#ff9cac', None, None, 1, 1)
    # tapis et tuiles : 9, 100, 1 deviennent 1, 100, 9
    s.r(26, 238, 274, 246, '#6c7c90', 2); [s.p(rond(x, 247, 6), '#8c9cac', '#5c6880', None, 2, 1) for x in range(38, 270, 38)]
    pos = {'9': (74+q*154, 220-math.sin(q*math.pi)*34), '100': (150, 220), '1': (226-q*154, 220+math.sin(q*math.pi)*2)}
    for v in ('100', '1', '9'): tuile(s, *pos[v], v, 'n')
    for g, v in ((-1, '1' if q > .5 else '9'), (1, '9' if q > .5 else '1')): x, y = pos[v]; s.l(courbe((cx+g*48, 190+b), (cx+g*82, 178), (x, y-16)), 7, '#8c9cac', 2); s.p(rond(x, y-16, 6), '#f8a040', '#b86c20', None, 2, 1)
    etiq(s, 246, 150, '.sort()', '#2c2434', '#f8d048', 1, 4)
    if t > 14: etiq(s, 238, 180, '"1" < "9"', '#f0c848'); etiq(s, 62, 180, 'comme du texte', '#e04c60', '#fff4dc') if t > 16 else None
    return s
def dragon(i, n=24):
    """Dragon Référence : a et b tiennent le même dragon. On nourrit b… et a grossit aussi."""
    s = T(); t = i % n; so = 300; nour = t >= 9; k = 1+.08*(1 if nour else 0)*(1-abs(t-11)/14 if t < 20 else .4); cx, cy = 150, 226; s.ombre(cx, 74, 6, so+2, NOIR, .45); u = math.sin(T2*i/12)*2; q = lambda *p: [(cx+x*k, so+(y-so+cy)*k) for x, y in p]
    s.p(q((-44,40),(-84,34),(-112,8),(-106,-22),(-88,-34),(-92,-8),(-74,10),(-36,4)), '#8a5ad8', '#5c38a0', '#b894f4', 5, 3); s.p(q((-96,-30),(-86,-56),(-74,-30)), '#5ad8c8', '#30948c', None, 2, 2)
    for g in (-1, 1): s.p(forme(*q((g*22,50),(g*46,48),(g*52,72),(g*14,73))), '#7448bc', '#50308c', '#a07ce0', 4, 2); [s.p([(cx+g*28*k+e-3, so-1), (cx+g*28*k+e+3, so-1), (cx+g*28*k+e, so-7)], '#f8f0dc', None, None, 1, 1, 1) for e in (-10, 0, 10)]
    s.p(forme(*q((-54,26),(-44,-18),(0,-34),(44,-18),(54,26),(34,62),(-34,62))), '#8a5ad8', '#5c38a0', '#b894f4', 9, 3); s.p(forme(*q((-36,26),(-28,-8),(0,-18),(28,-8),(36,26),(22,54),(-22,54))), '#f0e4c8', '#c8b49c', None, 5, 2)
    etiq(s, cx, cy+22, '[1, 2, 3]' if nour and t > 11 else '[1, 2]', '#2c2434', '#7cdcd4', 1, 4)
    for x, y in ((-46, -14), (-56, 8), (50, -10)): s.p(q((x-5,y),(x-14 if x < 0 else x+14,y-9),(x+5,y-8)), '#5ad8c8', '#30948c', None, 1, 1)
    y = -66+u; s.p(q((-26,y+36),(26,y+36),(22,y+14),(-22,y+14)), '#8a5ad8', '#5c38a0', None, 3, 2); s.p(forme(*q((-44,y-2),(-34,y-32),(0,y-42),(34,y-32),(46,y-2),(38,y+20),(0,y+28),(-36,y+20))), '#8a5ad8', '#5c38a0', '#b894f4', 7, 3); [s.p(q((g*18,y-36),(g*30,y-62),(g*34,y-28)), '#f8d048', '#c88c20', None, 2, 2) for g in (-1, 1)]; s.p(forme(*q((-26,y+8),(0,y),(26,y+8),(20,y+24),(-20,y+24))), '#b894f4', None, None, 2, 2, 1); [s.plat(rond(*q((g*8, y+8))[0], 2), NOIR) for g in (-1, 1)]
    e = q((0, y-14))[0]; yeux(s, *e, 19, 10, 3 if t < 9 else 0, 2, t == 17, '#fff4d8'); m = 8 if t in (7, 8, 9) else 0; bouche(s, *q((0, y+18))[0], 10, m)
    # deux laisses, un seul collier
    c = q((0, y+34))[0]
    for g, l in ((-1, 'a'), (1, 'b')): s.l(courbe(c, (cx+g*70, c[1]+22), (cx+g*112, 156)), 2.4, '#e04c60' if g < 0 else '#f0c848', 1); tuile(s, cx+g*116, 148, l, 'c'); t > 12 and etiq(s, cx+g*112, 180, '3 cases', '#8cc860')
    s.l([(c[0]-22, c[1]-2), (c[0]+22, c[1]-2)], 5, '#f0c848', 2)
    if t < 9: p = max(0, (t-2)/6); tuile(s, 262-p*96, 112+p*52, '3', 'n') if t > 1 else tuile(s, 262, 112, '3', 'n')
    return s
def mutateur(i, n=20):
    """Grand Mutateur : il trie et retourne ton tableau sur place ; dans le miroir, la « copie » change aussi."""
    s = M(); t = i % n; so = 318; cx = 154; u = math.sin(T2*i/n)*3; s.ombre(cx, 92, 6, so+2, '#08081c', .7); VI = pal('1c0838 3c1468 6c2ca4 a860e0 e4b8ff'); q = max(0, min(1, (t-4)/5)); q = q*q*(3-2*q); BR = pal('4c1c08 8c3c0c cc7020 f4b048 ffe8a8')
    # toupie : il ne marche pas, il tournoie
    s.v([(cx-9,so-2),(cx+9,so-2),(cx+15,so-20),(cx-15,so-20)], OR, 6)
    for k, (y, w) in enumerate(((290, 26), (274, 42), (256, 56))): s.v(rond(cx+math.sin(T2*i/n*2+k)*3, y, w, 13), VI if k % 2 else OR, 9)
    # bras arrière
    B4 = ((-1, 96, 112), (1, 100, 104), (-1, 118, 176), (1, 118, 172))
    for j, (g, dx, y) in enumerate(B4[:2]): e = (cx+g*(dx-24), y+44); s.v(tb([(cx+g*42, 176+u), e], 17, 14), ACIER, 8); s.v(rond(*e, 11), OR, 6); s.v(tb([e, (cx+g*dx, y+12+u*g)], 14, 11), ACIER, 7); s.v(rond(cx+g*dx, y+6+u*g, 12), BR, 7); tuile(s, cx+g*dx, y-16+u*g, ('shift', 'push')[j], 'e', 1)
    s.v(forme((cx-60,196+u),(cx-48,158+u),(cx,146+u),(cx+48,158+u),(cx+60,196+u),(cx+44,252),(cx-44,252)), VI, 26); s.v([(cx-30,156+u),(cx,186+u),(cx+30,156+u),(cx+18,250),(cx-18,250)], OR, 8); [s.rivet(cx, 200+k*16, 3) for k in range(3)]
    # tête : illusionniste mécanique, haut-de-forme et masque d'émail
    y = 112+u; s.v(forme((cx-34,y+2),(cx-30,y-24),(cx+30,y-24),(cx+34,y+2),(cx+20,y+34),(cx-20,y+34)), pal('5c6484 98a4c4 d0dcf0 f4f8ff ffffff'), 14); s.v([(cx-20,y+20),(cx+20,y+20),(cx+14,y+36),(cx-14,y+36)], OR, 5); [s.rect(cx+q, y+23, cx+q+3, y+32, NB) for q in (-9, -2, 5)]
    for g in (-1, 1): s.plat([(cx+g*3,y+2),(cx+g*27,y-14),(cx+g*29,y+3),(cx+g*15,y+10)], NB); t != 14 and (s.plat([(cx+g*8,y+1),(cx+g*24,y-9),(cx+g*25,y+2),(cx+g*15,y+7)], '#ffe24c'), s.plat(rond(cx+g*17+math.sin(T2*i/n)*3, y, 2.6), NB)); s.plat([(cx+g*14,y+13),(cx+g*18,y+13),(cx+g*16,y+20)], '#a860e0')
    s.v(rond(cx, y-24, 56, 9), VI, 6); s.v([(cx-32,y-26),(cx-38,y-76),(cx+38,y-76),(cx+32,y-26)], VI, 16); s.v(rond(cx, y-76, 38, 7), VI, 5); s.v([(cx-33,y-30),(cx-35,y-44),(cx+35,y-44),(cx+33,y-30)], OR, 6); s.v(rond(cx+18, y-37, 9), ROUGE, 6); s.r(cx-26, int(y-58), cx+2, int(y-46), '#0c3028', 1, NB); s.lettre(cx-12, y-52, 'let', '#7cffb0', 1)
    # le plateau, et son reflet
    L0, L1 = (3, 1, 2), (1, 2, 3); X0 = {v: (cx+(L0.index(v)-1)*44, cx+(L1.index(v)-1)*44) for v in L0}
    s.v(rect(cx-76, 238, cx+76, 246), OR, 4); s.r(cx-70, 262, cx+70, 294, '#141838', 2, '#96b4d8'); s.lettre(cx, 303, 'copie', '#96b4d8', 1) if 0 else None
    for v in (3, 2, 1): x = X0[v][0]+(X0[v][1]-X0[v][0])*q; h = math.sin(q*math.pi)*(20 if v == 3 else 6); s.v(rect(x-15, 210-h, x+15, 238-h), OR, 5); s.r(int(x-11), int(214-h), int(x+11), int(234-h), '#0c3028', 1, NB); s.lettre(x, 224-h, str(v), '#7cffb0', 2); s.r(int(x-11), 267, int(x+11), 287, '#1c3488', 1, NB); s.lettre(x, 277, str(v), '#96b4d8', 2)
    for g, dx, y in B4[2:]: v = 3 if g < 0 else 2; x = X0[v][0]+(X0[v][1]-X0[v][0])*q; e = (cx+g*(dx-26), 212); s.v(tb([(cx+g*50, 184+u), e], 18, 14), ACIER, 8); s.v(rond(*e, 11), OR, 6); s.v(tb([e, (cx+g*82, 240)], 14, 11), ACIER, 7); s.v(rond(cx+g*80, 242, 12), BR, 7)
    etiq(s, cx+(112 if 0 else 104), 280, 'copie', '#1c3488', '#c0f0ff'); return s
def auvent(s, x0, x1, y, h, c1, c2, w=14, v=0):
    n = int((x1-x0)/w)
    for k in range(n): a = x0+k*w; s.p([(a, y), (a+w, y), (a+w+(k-n/2)*1.2+1, y+h), (a+w*.5+(k-n/2)*1.2, y+h+6+math.sin(v+k)*1), (a+(k-n/2)*1.2, y+h)], c1 if k % 2 else c2, None, None, 1, 1, 1)
def lampion(s, x, y, c, on=True): s.l([(x, y-9), (x, y-5)], 1, NOIR); s.p(rond(x, y, 6, 6.5), c if on else '#a85c50', None, '#fff4c8', 2, 2, 1); s.rect(x-3, y-7, x+3, y-5, NOIR); s.rect(x-2, y+6, x+2, y+8, NOIR)
def decor(f, n):
    im = ciel('7c5c8c 9c6890 bc7890 d88c88 ec a87c'.replace('ec a87c', 'eca87c')+' f8c888 fce0a4', 7); cu = ('#f8d4b0', '#e8a898', '#c88498'); cumulus(im, 250, 226, 200, 120, 41, cu); cumulus(im, 520, 250, 240, 110, 43, cu); ile_loin(im, 420, 160, 46, '#c88490', '#b0708c', 5); [R(im, x, y, x+10, 158, '#c88490') for x, y in ((396, 140), (412, 124), (430, 134))]; F(im, [(408,126),(417,112),(426,126)], '#b0708c')
    # toits du bazar au loin
    for x, w, h, c in ((90, 60, 70, '#a86488'), (170, 70, 52, '#b87088'), (268, 58, 84, '#a86488'), (360, 80, 48, '#b87088'), (470, 70, 76, '#a86488'), (580, 80, 60, '#b87088')):
        R(im, x-w/2, 330-h, x+w/2, 332, c); F(im, forme((x-w*.42,331-h),(x-w*.3,331-h-w*.34),(x,331-h-w*.6),(x+w*.3,331-h-w*.34),(x+w*.42,331-h)), '#945c84' if c[1] == 'b' else c); [R(im, x+q, 330-h+14, x+q+6, 330-h+24, '#fcd48c') for q in (-14, 6)]
    s = T(); so = 331; terrain(s, so, '#3c2438', ('#c08860', '#b07c58', '#cc946c'), '#ecc090', 9, 660, '#7c4c48', '#4c3044', '#a86c5c')
    # étal de gauche, comptoir à cases numérotées
    s.r(-4, 236, 4, so, '#8c5834'); s.r(92, 236, 99, so, '#8c5834'); s.r(-6, 292, 104, so, '#a86c44'); s.rect(-6, 292, 104, 296, '#dca468'); [s.rect(-6, y, 104, y+1, '#7c4c34') for y in (308, 320)]; auvent(s, -20, 120, 214, 24, '#e04c60', '#f8ecd4', 14, T2*f/n); s.r(-20, 209, 120, 214, '#a83048')
    for k, (t, c) in enumerate((('[0]', '#f8a040'), ('[1]', '#8cc860'), ('[2]', '#b87cd8'))): x = 18+k*30; [s.p(rond(x+a, 286+b, 5.5), c, None, '#fff0c8', 2, 1, 1) for a, b in ((-6, 2), (6, 2), (0, -5))]; etiq(s, x, 303, t)
    # étal de droite, tapis
    s.r(228, 270, 234, so, '#8c5834'); s.r(304, 270, 310, so, '#8c5834'); s.r(222, 304, 316, so, '#a86c44'); s.rect(222, 304, 316, 308, '#dca468'); auvent(s, 214, 326, 250, 20, '#3c8c8c', '#f8ecd4', 14, T2*f/n+2); s.r(214, 246, 326, 250, '#286468'); [s.p([(x,304),(x+3,290),(x+13,290),(x+16,304)], c, None, '#fff0c8', 2, 1, 1) for x, c in ((232, '#e8a848'), (254, '#6cb0d8'), (280, '#e07c8c'))]
    for x, h in ((410, 40), (560, 52)): s.r(x, so-h, x+60, so, '#b87850'); [s.rect(x, so-h+q, x+60, so-h+q+1, '#7c4c34') for q in range(10, h, 11)]; etiq(s, x+30, so-h/2, '[...t]')
    g = courbe((104,190),(180,226),(270,214),(340,176),(470,216),(640,170), n=9); s.l(courbe((-4,176),(50,196),*g[:1]), 1.4, NOIR); s.l(g, 1.4, NOIR); [lampion(s, x, y+10+math.sin(T2*f/n+k)*1, ('#f8c048', '#f08060', '#f8e08c')[k % 3], (k+f) % 7 > 0) for k, (x, y) in enumerate(g[::5])]
    s.sur(im); return im
def hall():
    o = []; fen = rond_(168, 160, 132); im0, s0 = salle(('#200c24', '#341434', '#3c183c', '#2c1030', '#582450', '#7c3c68'), fen, '241c58 342878 543c94 8454a8 bc78b0 eca4b4', ('#a85c2c', '#6c3020', '#7c3458', '#b85c84', '#4c1c3c'), ('#7c3c4c', '#8c4850', '#6c3044'), '#dc9464', 22, ('#e8b0c8', '#b880b8', '#8c5ca4'), False)
    for f in range(6):
        im = im0.copy(); s = M(); s.im, s.a = s0.im.copy(), s0.a.copy(); v = fen < 0; e = v & (np.hypot(X-226, Y-96) < 20) & (np.hypot(X-218, Y-90) > 17); im[e] = hx('#fff0c0')
        for g, x0 in ((1, -10), (-1, 350)):  # tentures
            for k in range(5): a = x0+g*k*16; s.p(forme((a,-20),(a+g*18,-20),(a+g*(16-k*2),60),(a+g*(4-k*5),180),(a-g*(4+k*3),346),(a-g*14,346)), '#a8284c' if k % 2 else '#c83c5c', '#7c1c40', None, 5, 1, 1, NB)
        s.r(-4, -4, 356, 10, '#e08810', 2, NB)
        for k, (x, y) in enumerate(((400, 70), (450, 110), (520, 64), (590, 120), (556, 220), (420, 230))): s.l([(x, 0), (x, y-12)], 1.4, '#7c3c68'); s.p(rond(x, y, 13, 15), ('#f0a040', '#c83c5c', '#8454a8')[k % 3] if (k+f) % 6 else '#fff0a0', None, '#fff0c0', 3, 2, 1, NB); s.r(x-6, y-17, x+6, y-13, '#e08810', 1, NB)
        s.sur(im); o.append(im)
    return o
def etal(c): 
    def f(s, x, y): s.ombre(x+3, 20, 4, y+1, '#1c3c30', .4); [s.r(x+g*15-1, y-18, x+g*15+1, y, '#8c5834') for g in (-1, 1)]; s.r(x-16, y-9, x+16, y, '#a86c44'); auvent(s, x-20, x+20, y-28, 9, c, '#f8ecd4', 8); [s.p(rond(x-9+q*9, y-11, 3), ('#f8a040', '#8cc860', '#e04c60')[q], None, None, 1, 1, 1) for q in range(3)]
    return f
def palmier(s, x, y): s.ombre(x+3, 9, 3, y+1, '#1c3c30', .4); s.l(courbe((x, y), (x+3, y-10), (x-1, y-22)), 3, '#a87850', 1); [s.p(forme((x-1,y-22),(x-1+a*.6,y-28+b*.4),(x-1+a,y-22+b),(x-1+a*.5,y-21+b*.5)), '#4c9c5c', '#2c6c4c', None, 2, 1, 1) for a, b in ((-15, 2), (15, 2), (-10, -8), (10, -8), (-6, 9), (7, 9))]
def garnir(im, m, s): semer(s, m, 3, [(etal('#e04c60'), 21, 2), (etal('#3c8c8c'), 21, 2), (lambda s, x, y: caisse(s, x-13, y, 26, 16, '[0]', c='#c88c4c'), 14, 2), (palmier, 11, 9), (roc('#d09c74', '#9c6858', '#f0c898'), 9, 4)], 12)
def mini(s, x, y, f, n):
    q = (0, 0, .5, 1, 1, .5)[f]; [s.p(rond(x+math.sin(f+k)*1, y-3-k*5, w, 4), c, None, None, 1, 1, 1, NB) for k, (w, c) in enumerate(((6, '#ffc02c'), (12, '#6c2ca4'), (16, '#e08810')))]
    for g in (-1, 1): s.l([(x+g*10, y-34), (x+g*24, y-30), (x+g*(27), y-48+g*q*4)], 3, '#96b4d8', 1); s.p(rond(x+g*27, y-50+g*q*4, 4), '#cc7020', None, '#f4b048', 1, 1, 1, NB); s.l([(x+g*11, y-29), (x+g*23, y-18)], 3, '#96b4d8', 1)
    s.p(forme((x-14,y-28),(x-10,y-40),(x+10,y-40),(x+14,y-28),(x+10,y-16),(x-10,y-16)), '#6c2ca4', '#3c1468', '#a860e0', 3, 1, 1, NB); s.p([(x-6,y-39),(x,y-32),(x+6,y-39),(x+4,y-17),(x-4,y-17)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
    s.p([(x-9,y-56),(x+9,y-56),(x+7,y-43),(x-7,y-43)], '#d0dcf0', '#98a4c4', '#ffffff', 2, 1, 1, NB); s.p([(x-9,y-57),(x-10,y-71),(x+10,y-71),(x+9,y-57)], '#6c2ca4', '#3c1468', '#a860e0', 3, 1, 1, NB); s.p(rond(x, y-57, 15, 3), '#6c2ca4', '#3c1468', '#a860e0', 1, 1, 1, NB); s.rect(x-9, y-62, x+9, y-59, '#ffc02c')
    for g in (-1, 1): s.rect(x+g*4-2, y-53, x+g*4+2, y-49, NB); s.rect(x+g*4-1, y-52, x+g*4+1, y-50, '#ffe24c')
    s.r(x-22, y-17, x+22, y-15, '#ffc02c', 1, NB); [(s.r(int(a-5), y-27, int(a+5), y-17, '#0c3028', 1, NB), s.lettre(a, y-22, str(v), '#7cffb0', 1)) for v, a in zip((3, 1, 2), (x-14+q*28, x-q*14, x+14-q*14))]
G, CADRE = zone(4, dict(js_index=(lanterne, 24, 8), js_map=(ibis, 24, 8), js_sort=(trieur, 24, 8), js_ref=(dragon, 24, 8)), ('js_mutate', mutateur, 20, 8), decor, hall, garnir, mini, coin_sol('#c08860', '#7c4c48', '#ecc090'))
