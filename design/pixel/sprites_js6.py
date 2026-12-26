"""Zone 6 : l'Atelier des Prototypes. Cuivre, engrenages et fumée."""
from outils_js import *
def mini_robot(s, x, y, c='#c8783c', o='#8c4c28', h='#f0a868', vivant=True, k=1.):
    q = lambda *p: [(x+a*k, y+b*k) for a, b in p]; s.p(q((-9,-18),(9,-18),(9,-3),(-9,-3)), c, o, h, 2, 1); s.p(q((-8,-32),(8,-32),(8,-20),(-8,-20)), c, o, h, 2, 1); [s.p(q((g*6-3,-3),(g*6+3,-3),(g*6+4,0),(g*6-4,0)), o, None, None, 1, 1, 1) for g in (-1, 1)]; [s.plat(rond(*q((g*4, -26))[0], 2.2*k), '#fff0a0' if vivant else NOIR) for g in (-1, 1)]; s.l(q((0, -32), (0, -37)), 1.4, NOIR)
def methode(i, n=24):
    """Robot Méthode : robot.dire() ouvre le bon tiroir ; sortie sans le point, la méthode ne sait plus qui est this."""
    s = T(); t = i % n; nu = t >= 12; r = t % 12; so = 300; cx = 124; b = 1 if i % 8 < 4 else 0; s.ombre(cx, 66, 6, so+2, NOIR, .45)
    for g in (-1, 1): s.r(cx+g*24-10, 268, cx+g*24+10, so-9, '#8c5834', 2); s.p([(cx+g*26-18,so),(cx+g*26-14,so-12),(cx+g*26+14,so-12),(cx+g*26+18,so)], '#5c4c50', None, '#8c7c80', 2, 2)
    s.r(cx-52, 172+b, cx+52, 270, '#b8784a', 3); s.rect(cx+40, 172+b, cx+52, 270, '#7c4c30'); s.rect(cx-52, 172+b, cx-47, 270, '#e8a878')
    for g in (-1, 1): s.l(courbe((cx+g*54, 188+b), (cx+g*80, 206), (cx+g*72, 238)), 9, '#8c9cac', 2); s.p(rond(cx+g*72, 244, 9), '#5ad8a0', '#30946c', None, 3, 2)
    s.p(forme((cx-44,164+b),(cx-42,120+b),(cx-22,102+b),(cx+22,102+b),(cx+42,120+b),(cx+44,164+b)), '#b8784a', '#7c4c30', '#e8a878', 7, 3); s.r(cx-32, 122+b, cx+32, 146+b, '#2c2434', 2); [s.p(rond(cx+g*16, 134+b, 10), '#5ad8a0' if not (nu and r > 5) else '#d8ccd8', None, '#c8ffe0', 1, 2, 0) for g in (-1, 1)]; [s.plat(rond(cx+g*16+2, 135+b, 4), NOIR) for g in (-1, 1)]; bouche(s, cx, 155+b, 9, 4 if 4 < r < 10 else 0); s.l([(cx, 102+b), (cx, 90+b)], 2, '#8c9cac', 1); s.p(rond(cx, 86+b, 6), '#f0c848', '#c88c20', None, 2, 1)
    for k, nm in enumerate(('nom', 'dire()', 'dort()')):
        y = 180+k*29; ou = k == 1 and r > 2; w = min(1, (r-2)/3)*26 if ou else 0; s.r(cx-38, y, cx+38, y+22, '#2c2434' if ou else '#d89c64', 2)
        if ou: s.r(int(cx-38+w), y+4, int(cx+38+w), y+26, '#e8b47c', 2); s.lettre(cx+w, y+15, nm, NOIR, 1); s.rect(cx+w-5, y+22, cx+w+5, y+24, '#7c4c30')
        else: s.lettre(cx, y+9, nm, NOIR, 1); s.rect(cx-5, y+17, cx+5, y+19, '#7c4c30')
    etiq(s, 236, 124, 'f()' if nu else 'robot.dire()', '#2c2434', '#7cdcd4', 1, 5)
    if nu and r > 4: trou(s, 246, 168, 24, 13); s.lettre(246, 168, 'this ?', '#f0e4c8', 1); etiq(s, 240, 196, 'TypeError', '#e04c60', '#fff4dc') if r > 6 else None
    elif not nu and r > 4: tuile(s, 246, 168, 'this', 'v'); s.l([(214, 168), (190, 150)], 2, '#508c3c', 1); s.p([(190,144),(180,142),(188,154)], '#8cc860', None, None, 1, 1, 1)
    return s
def engrenage(i, n=20):
    """Engrenage Bind : une chaîne rivée relie la méthode à son robot. Même détachée, elle garde son this."""
    s = T(); t = i % n; so = 300; cx = 186+math.sin(T2*i/n)*22; cy = 196-abs(math.sin(T2*i/n*2))*10; a = math.sin(T2*i/n)*.9; s.ombre(cx, 60, 5, so+2, NOIR, .4); s.ombre(50, 24, 4, so+2, NOIR, .4); BR = ('#c87a3a', '#8c4c24', '#f0b070')
    s.p(poly(B.roue(cx, cy, 58, 9, a, 15)), *BR, 8, 3); s.p(rond(cx, cy, 44), '#e09850', '#a86430', '#ffc890', 5, 2); [s.p(rond(cx+math.cos(a+k*T2/6)*36, cy+math.sin(a+k*T2/6)*36, 3), '#5a5ad8', None, None, 1, 1, 1) for k in range(6)]
    yeux(s, cx, cy-12, 15, 10, -4, 3, t == 13, '#ffffff'); bouche(s, cx-2, cy+7, 9); [s.p([(cx+g*22,cy-52),(cx+g*40,cy-86),(cx+g*46,cy-42)], '#5a5ad8', '#38389c', '#9090f0', 3, 2) for g in (-1, 1)]
    s.r(int(cx-20), int(cy+18), int(cx+20), int(cy+34), '#f0c848', 2); s.lettre(cx, cy+26, 'dire', NOIR, 1)
    # la chaîne, le robot
    c = courbe((cx-54, cy+20), ((cx-54+62)/2, 288), (64, 262), n=10); [s.p(rond(x, y, 4.5, 3.5), '#8c9cac' if k % 2 else '#c4d0d4', '#5c6880', None, 1, 1, 1) for k, (x, y) in enumerate(c[::2])]
    mini_robot(s, 46, so, k=1.7); s.p(rond(62, 262, 6), '#5a5ad8', '#38389c', '#9090f0', 2, 2); etiq(s, 46, 222, 'robot', '#f0e4c8')
    etiq(s, 74, 92, 'f = dire.bind(robot)', '#2c2434', '#f8d048', 1, 4)
    if t % 10 > 4: etiq(s, 156, 284, 'this = robot', '#8cc860')
    return s
def presse(i, n=24):
    """Presse à Classes : new Robot() sort un robot tout neuf ; sans new, elle se bloque."""
    s = T(); t = i % n; bl = t >= 14; so = 300; cx = 130; r = t % 7; p = 0 if bl and t > 16 else (0, .3, .8, 1, .6, .2, 0)[r]; tr = (t % 2)*2-1 if bl and t < 22 else 0; s.ombre(cx+20, 108, 6, so+2, NOIR, .45)
    s.r(26, 262, 288, 274, '#6c7c90', 2); [s.p(rond(x+((i*4) % 32 if not bl else 0), 274, 7), '#8c9cac', '#5c6880', None, 2, 1) for x in range(38, 260, 32)]; [s.r(x, 282, x+8, so, '#4c5870', 2) for x in (40, 262)]
    for g in (-1, 1): s.r(cx+g*62-9, 116, cx+g*62+9, 262, '#7a8a9a', 3); s.rect(cx+g*62-9, 116, cx+g*62-5, 262, '#b4c4cc'); [s.p(rond(cx+g*62, y, 3), '#f8a040', None, None, 1, 1, 1) for y in (176, 206, 236)]
    y = 182+p*44; s.r(cx-12, 158, cx+12, int(y), '#c4d0d4', 2); s.rect(cx+5, 158, cx+12, int(y), '#8c9cac'); s.r(cx-38, int(y), cx+38, int(y+18), '#f8a040', 3); s.rect(cx-38, int(y+12), cx+38, int(y+18), '#b86c20'); s.plat([(cx-28,y+18),(cx+28,y+18),(cx+20,y+26),(cx-20,y+26)], NOIR)
    X_ = cx+tr*2; s.r(X_-80, 86, X_+80, 160, '#7a8a9a', 3); s.rect(X_-80, 146, X_+80, 160, '#546474'); s.rect(X_-80, 86, X_+80, 91, '#b4c4cc'); yeux(s, X_, 114, 24, 12, 0, 4 if not bl else 0, t == 5, '#ffffff', 3); s.r(X_-26, 134, X_+26, 144, '#2c2434', 1); [s.rect(X_-22+k*9, 134, X_-16+k*9, 144, '#f0e4c8') for k in range(5)]
    for g in (-1, 1): s.r(X_+g*64-6, 66, X_+g*64+6, 86, '#546474', 2); q = (i % 6)/6; [s.plat(rond(X_+g*64+math.sin(k+i)*3, 60-k*9-q*7, 6-k*1.4), '#d8e0dc' if not bl else '#e8a0a0') for k in range(3)]
    if not bl: k = t//7; [mini_robot(s, cx+j*52+max(0, r-3)*13, 262) for j in range(0, 3) if j or r > 3]; p < .9 and r <= 3 and s.r(cx-13, 250, cx+13, 261, '#d8b48c', 1)
    else: s.r(cx-13, 250, cx+13, 261, '#d8b48c', 1); [mini_robot(s, cx+52*j+39, 262) for j in (1, 2)]
    etiq(s, 250, 122, 'Robot()' if bl else 'new Robot()', '#2c2434', '#7cdcd4', 1, 4); bl and t > 15 and etiq(s, 250, 146, 'TypeError', '#e04c60', '#fff4dc'); return s
def aigle_forme(q): return forme(*q((-46,40),(-52,-8),(-30,-46),(0,-54),(30,-46),(52,-8),(46,40),(20,66),(-20,66)))
def aigle(i, n=24):
    """Aigle Super : tant qu'il n'a pas appelé super(), il n'a pas de this. Ensuite, le parent s'allume derrière lui."""
    s = T(); t = i % n; ok = t >= 12; r = t % 12; so = 300; cx = 144; u = math.sin(T2*i/12)*2; s.ombre(cx, 70, 6, so+2, NOIR, .45); h = math.sin(T2*i/8)*6 if ok else 0
    # le parent, en grand, derrière : contour seul, puis plein
    k = 1.5; P1 = [forme(*[(cx+x*k, 176+y*k) for x, y in q]) for q in (((-40,-10),(-86,-50),(-94,-10),(-84,30),(-44,34)), ((40,-10),(86,-50),(94,-10),(84,30),(44,34)), ((-30,-30),(-22,-62),(0,-72),(22,-62),(30,-30),(20,0),(-20,0)))]
    for q in P1:
        if ok and r > 1: s.p(q, '#f8d890', '#e0b058', '#fff4d0', 6, 3, 1, '#c08830')
        else: [s.l([q[a], q[(a+1) % len(q)]], 2.2, '#f0e4c8') for a in range(0, len(q), 2)]
    # l'aigle
    for g in (-1, 1): s.p(forme((cx+g*38,196+u),(cx+g*72,176+u-h*2),(cx+g*104,190+u-h*4),(cx+g*96,226+u-h*2),(cx+g*82,252+u-h),(cx+g*50,256+u)), '#8a5a3a', '#5c3828', '#b88058', 5, 3); [s.l([(cx+g*(62+e*12), 216+u-h), (cx+g*(58+e*12), 244-e*4+u-h)], 1.8, '#5c3828') for e in range(3)]
    s.p([(cx-20,284),(cx+20,284),(cx+28,so),(cx-28,so)], '#5c3828', None, None, 2, 2); [s.p([(cx+g*18+e-4,so),(cx+g*18+e,so-14),(cx+g*18+e+4,so)], '#f0b030', '#c07c18', None, 1, 1) for g in (-1, 1) for e in (-8, 0, 8)]
    s.p(aigle_forme(lambda *p: [(cx+x, 226+u+y) for x, y in p]), '#8a5a3a', '#5c3828', '#b88058', 8, 3); [s.l(courbe((cx-26+a*17+(b % 2)*8, 224+b*14+u), (cx-18+a*17+(b % 2)*8, 231+b*14+u), (cx-10+a*17+(b % 2)*8, 224+b*14+u)), 2, '#5c3828') for b in range(3) for a in range(3)]
    y = 166+u; s.p(forme((cx-36,y+30),(cx-34,y-12),(cx,y-34),(cx+34,y-12),(cx+36,y+30),(cx+18,y+42),(cx,y+34),(cx-18,y+42)), '#fff4dc', '#d0c0a0', None, 6, 3); [s.p([(cx+g*22,y-22),(cx+g*46,y-44),(cx+g*34,y-6)], '#fff4dc', '#d0c0a0', None, 2, 2) for g in (-1, 1)]
    yeux(s, cx, y-2, 16, 9, 0, 2, t == 8, '#ffe060', 3); s.p([(cx-10,y+6),(cx+10,y+6),(cx+8,y+18),(cx,y+30),(cx-8,y+18)], '#f0a828', '#c07818', '#ffd868', 3, 2); s.r(int(cx-22), int(240+u), int(cx+22), int(258+u), '#8cc860' if ok and r > 3 else '#d8ccd8', 2); s.lettre(cx, 249+u, 'this' if ok and r > 3 else 'this ?', NOIR, 1)
    etiq(s, 246, 251, 'super()' if ok else 'this.nom = …', '#2c2434', '#f8d048' if ok else '#ff8ca0', 1, 4); not ok and r > 4 and etiq(s, 246, 271, 'ReferenceError', '#e04c60', '#fff4dc'); ok and r > 3 and etiq(s, 246, 271, 'this est prêt', '#8cc860'); return s
def egare(i, n=20):
    """Automate Égaré : ses méthodes se détachent une à une ; chacune cherche son this et ne trouve rien."""
    s = M(); t = i % n; so = 318; cx = 152; e = (1-math.cos(T2*i/n))/2; s.ombre(cx, 100, 6, so+2, '#08081c', .7); CU = pal('2c0c08 6c2410 b0502c e08c50 ffd0a0'); w = lambda k, a=5: (math.sin(T2*i/n+k)*a*e, math.cos(T2*i/n*2+k)*a*e*.7)
    def fil(a, b): s.l(courbe(a, ((a[0]+b[0])/2+6*e, (a[1]+b[1])/2+8*e), b), 2.4, '#f04438', 1)
    # jambes, bassin
    for g in (-1, 1): dx, dy = w(g+2, 5); fil((cx+g*18, 238+e*4), (cx+g*34+dx, 262)); s.v([(cx+g*20+dx,258+e*3),(cx+g*48+dx,258+e*3),(cx+g*50+dx,298),(cx+g*22+dx,298)], CU, 9); s.v([(cx+g*14+dx,so),(cx+g*18+dx,300),(cx+g*56+dx,300),(cx+g*66+dx,so)], OR, 7); s.v(rond(cx+g*34+dx, 278, 8), ACIER, 5)
    dx, dy = w(1, 3); s.v([(cx-40+dx,232+e*6),(cx+40+dx,232+e*6),(cx+30+dx,252+e*4),(cx-30+dx,252+e*4)], OR, 7)
    # bras : l'épaule, l'avant-bras et la main s'écartent
    for g in (-1, 1):
        a, b = w(g*2, 6); c, d = w(g*2+1, 9); fil((cx+g*50, 164), (cx+g*(80+e*8)+a, 176+b)); s.v(rond(cx+g*(74+e*8)+a, 164+b, 21, 19), CU, 12); s.v(tb([(cx+g*(82+e*9)+a, 184+b), (cx+g*(92+e*10)+a, 212+b)], 19, 16), ACIER, 8); fil((cx+g*(92+e*10)+a, 212+b), (cx+g*(100+e*12)+c, 236+e*8+d)); s.v(tb([(cx+g*(97+e*12)+c, 228+e*8+d), (cx+g*(99+e*12)+c, 254+e*8+d)], 21, 25), OR, 8); s.v(rond(cx+g*(100+e*12)+c, 268+e*8+d, 14), CU, 8); [s.v(tb([(cx+g*(100+e*12)+c+q, 274+e*8+d), (cx+g*(100+e*12)+c+q*1.3, 288+e*8+d)], 6, 4), ACIER, 3) for q in (-9, 0, 9)]
    # torse : la plaque this
    s.v(forme((cx-58,166),(cx-48,140),(cx+48,140),(cx+58,166),(cx+42,226),(cx-42,226)), CU, 24); s.v([(cx-40,150),(cx+40,150),(cx+32,216),(cx-32,216)], OR, 8); s.r(cx-31, 160, cx+31, 188, '#0c3028', 2, NB); fig = 'this' if t < 6 else 'this ?' if t < 9 else 'undefined'; s.lettre(cx, 174, fig, '#7cffb0' if t < 6 else '#ffa880', 1); [s.plat(rond(cx-16+k*16, 201, 5), NB) or s.plat(rond(cx-16+k*16, 201, 3.5), '#f04438' if (t+k) % 3 == 0 else '#5c2408') for k in range(3)]
    # tête couronnée qui se dévisse
    hy = 104-e*12; dx, dy = w(4, 4); x = cx+dx; [s.v(rond(cx+dx*k/3, 136-k*(5+e*4), 12, 4), ACIER, 3) for k in range(3)]; s.v([(x-36,hy+22),(x-40,hy-14),(x-26,hy-30),(x+26,hy-30),(x+40,hy-14),(x+36,hy+22),(x+24,hy+30),(x-24,hy+30)], CU, 16); s.r(int(x-30), int(hy-14), int(x+30), int(hy+6), '#141022', 2, NB); [s.v(rond(x+g*44, hy, 9, 13), OR, 5) for g in (-1, 1)]
    for g in (-1, 1): s.plat(rond(x+g*15, hy-4, 8), '#ffe24c' if (t+g) % 11 else '#5c2408'); s.plat(rond(x+g*15+(4*e*g), hy-4, 3), NB)
    s.l([(x-22+k*9, hy+16+(5 if k % 2 else 0)) for k in range(6)], 3, NB); s.v([(x-28,hy-28),(x-34,hy-56),(x-15,hy-42),(x,hy-64),(x+15,hy-42),(x+34,hy-56),(x+28,hy-28)], OR, 8); [s.v(rond(x+a, hy+b, 4.5), ROUGE, 3, 1) for a, b in ((-34, -57), (0, -65), (34, -57))]
    etiq(s, 252, 126, 'const f = roi.dit', '#1c2448', '#c0f0ff') if 5 < t < 17 else None; return s
def decor(f, n):
    im = ciel('6c7484 848484 a0948c bca48c d4b88c e8cc98 f4dcac', 11); cu = ('#d8c4a4', '#bca48c', '#9c8878'); cumulus(im, 300, 210, 180, 80, 61, cu); cumulus(im, 540, 220, 200, 90, 63, cu)
    # toits d'usine
    for x, w, h, c in ((150, 90, 96, '#9c8478'), (250, 80, 74, '#ac9080'), (360, 110, 108, '#9c8478'), (480, 90, 80, '#ac9080'), (600, 110, 100, '#9c8478')):
        F(im, [(x-w/2,340),(x-w/2,332-h),(x-w/6,332-h-18),(x-w/6,332-h),(x+w/6,332-h-18),(x+w/6,332-h),(x+w/2,332-h-18),(x+w/2,340)], c); [R(im, x+q, 344-h, x+q+8, 358-h, '#f0cc84') for q in (-w/3, -4, w/3-8)]
    for x, y in ((186, 180), (430, 190)):
        R(im, x, y, x+12, 330, '#8c7468'); R(im, x-2, y, x+14, y+6, '#74605c')
        for k in range(5): q = (f/n+k)/5; d = np.hypot(X-x-6-q*46, Y-y+q*90) < 7+q*17; im[d] = hx('#d0c0ac' if k % 2 else '#c4b09c')
    s = T(); so = 331; terrain(s, so, '#302c38', ('#7c7078', '#88787c', '#706870'), '#b0a09c', 13, 660, '#48404c', '#3c3644', '#a86c44')
    # mur d'atelier et engrenages
    s.r(-4, 176, 96, so, '#a86048'); r = rd(4); [s.rect(x, y, x+12, y+5, r.choice(('#b87058', '#985440', '#a86048'))) for y in range(178, so, 7) for x in range(-4+(y % 2)*7, 92, 15)]; s.p([(-10,176),(-10,160),(100,160),(106,176)], '#5c5460', '#443c4c', '#84788c', 3, 1, 1)
    for x, y, q, d, g in ((30, 232, 34, 12, 1), (74, 268, 20, 8, -1)): b = g*f*T2/d/n; s.p(poly(B.roue(x, y, q, d, b, 7)), '#d89048', '#a05c28', '#f8c080', 4, 2, 1); s.p(rond(x, y, q*.55), '#5c3c34', None, None, 1, 1, 1); [s.l([(x, y), (x+math.cos(b+k*T2/4)*q*.7, y+math.sin(b+k*T2/4)*q*.7)], 4, '#d89048') for k in range(4)]; s.p(rond(x, y, 5), '#f0c848', None, None, 1, 1, 1)
    s.r(4, 288, 50, so, '#4c3c40'); s.rect(4, 288, 50, 291, '#7c6064'); etiq(s, 48, 168, 'class', '#f0c848')
    # établi, plan bleu
    s.r(226, 292, 316, 299, '#a87c50'); [s.r(x, 299, x+7, so, '#7c5840') for x in (232, 304)]; s.r(236, 242, 306, 286, '#3c6cac'); s.rect(236, 242, 306, 244, '#80acdc'); [s.l(rond(262, 264, q)+[rond(262, 264, q)[0]], 1.2, '#d0e4f8') for q in (13, 6)]; [s.l([(284, y), (300, y)], 1.4, '#d0e4f8') for y in (256, 264, 272)]; s.r(268, 286, 272, 292, '#7c5840'); s.r(282, 282, 300, 292, '#8c9cac')
    for x in (400, 520): s.r(x, so-40, x+54, so, '#7c8890'); [s.rect(x, so-40+q, x+54, so-39+q, '#546068') for q in (12, 26)]; etiq(s, x+27, so-22, 'proto')
    s.r(-4, 126, 640, 131, '#8c7468'); [s.r(x, 122, x+6, 135, '#a86c44') for x in range(40, 640, 110)]; s.sur(im); return im
def hall():
    o = []; fen = np.minimum(np.minimum(ogive(74, 70, 326, 36), ogive(168, 30, 326, 40)), ogive(262, 70, 326, 36)); im0, s0 = salle(('#1c1410', '#2c1e18', '#34241c', '#261a14', '#4c342c', '#70503c'), fen, '1c4c54 2c686c 448884 6cac9c 9cccb0 cce4c0', ('#7c4c30', '#4c2c20', '#7c4c2c', '#c07c44', '#442818'), ('#5c4438', '#6c5040', '#503c34'), '#b08058', 22, ('#c8e0c8', '#98c4b0', '#70a89c'), False)
    for f in range(6):
        im = im0.copy(); s = M(); s.im, s.a = s0.im.copy(), s0.a.copy()
        for x, y, r, d, g in ((440, 110, 70, 14, 1), (560, 168, 54, 11, -1), (470, 240, 46, 10, -1), (590, 270, 34, 8, 1)): b = g*f*T2/d/6; s.p(poly(B.roue(x, y, r, d, b, 10)), '#6c4430', '#442818', '#9c6844', 5, 2, 2, NB); s.p(rond(x, y, r*.6), '#2c1e18', None, None, 1, 1, 2, NB); [s.l([(x, y), (x+math.cos(b+k*T2/5)*r*.8, y+math.sin(b+k*T2/5)*r*.8)], 7, '#6c4430', 1) for k in range(5)]; s.rivet(x, y, 7)
        for x in (20, 318): s.v(rect(x-7, 1, x+7, 338), pal('241410 4c2818 88502c c08048'), 7, 1); [s.r(x-9, y, x+9, y+7, '#2c6c60', 1, NB) for y in (90, 230)]
        s.sur(im); o.append(im)
    return o
def usine(s, x, y): s.ombre(x+4, 24, 5, y+1, '#1c3c30', .4); s.r(x+8, y-36, x+14, y-16, '#8c5c4c'); s.r(x-18, y-18, x+18, y, '#b87058'); s.p([(x-20,y-18),(x-20,y-27),(x-8,y-18),(x-8,y-27),(x+4,y-18),(x+4,y-27),(x+20,y-18)], '#5c5460', None, '#84788c', 2, 1, 1); [s.r(x-14+k*11, y-13, x-8+k*11, y-7, '#ffe08c') for k in range(3)]
def m_roue():
    o = []
    for f in range(6): s = T(); b = f*T2/8/6; s.ombre(322, 17, 4, 301, '#1c3c30', .4); s.p(poly(B.roue(320, 282, 14, 8, b, 5)), '#d89048', '#a05c28', '#f8c080', 3, 1, 1); s.p(rond(320, 282, 7), '#7c4c30', None, None, 1, 1, 1); s.p(rond(320, 282, 3), '#f0c848', None, None, 1, 1, 1); s.r(313, 297, 327, 301, '#5c4c50'); o.append(s.image())
    return o
def garnir(im, m, s): semer(s, m, 5, [(usine, 24, 3), (lambda s, x, y: caisse(s, x-15, y, 30, 16, 'proto', c='#a89070'), 15, 2), (arb('#a87c44', '#6c4c34', '#d0a868'), 9, 9), (roc('#9c8478', '#64504c', '#c4ac98'), 9, 6)], 4, [(352, 200, 24), (256, 132, 22)])
def mini(s, x, y, f, n):
    e = (0, 1, 2, 3, 2, 1)[f]
    for g in (-1, 1): s.p([(x+g*4,y-15+e*.5),(x+g*12,y-15+e*.5),(x+g*14,y),(x+g*4,y)], '#b0502c', '#6c2410', '#e08c50', 2, 1, 1, NB); s.p(rond(x+g*(18+e), y-34, 6), '#b0502c', '#6c2410', '#e08c50', 2, 1, 1, NB); s.l([(x+g*(20+e), y-28+e), (x+g*(22+e), y-17+e)], 5, '#ffc02c', 1); s.p(rond(x+g*(22+e*1.4), y-12+e, 4), '#5e74a8', None, '#96b4d8', 1, 1, 1, NB)
    s.p([(x-15,y-40),(x+15,y-40),(x+10,y-19),(x-10,y-19)], '#b0502c', '#6c2410', '#e08c50', 3, 1, 1, NB); s.r(x-9, y-36, x+9, y-27, '#0c3028', 1, NB); s.rect(x-6, y-33, x+(6 if e < 2 else -2), y-31, '#7cffb0' if e < 2 else '#f04438')
    h = y-46-e*1.5; s.p([(x-11,h),(x-12,h-13),(x-8,h-17),(x+8,h-17),(x+12,h-13),(x+11,h)], '#b0502c', '#6c2410', '#e08c50', 2, 1, 1, NB); s.rect(x-8, h-12, x+8, h-6, NB); [s.rect(x+g*4-1, h-11, x+g*4+2, h-7, '#ffe24c') for g in (-1, 1)]; s.p([(x-9,h-16),(x-11,h-25),(x-5,h-20),(x,h-27),(x+5,h-20),(x+11,h-25),(x+9,h-16)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
G, CADRE = zone(6, dict(js_method=(methode, 24, 8), js_bind=(engrenage, 20, 8), js_class=(presse, 24, 9), js_super=(aigle, 24, 8)), ('js_automaton', egare, 20, 8), decor, hall, garnir, mini, coin_sol('#7c7078', '#48404c', '#b0a09c'), plus={'m-roue': (m_roue, 8, 0)})
