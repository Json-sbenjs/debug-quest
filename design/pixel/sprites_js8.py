"""Zone 8 : la Grande Horloge. Aube violette, cadran géant, le temps qui attend."""
from outils_js import *
def attente(i, n=24):
    """Pendule Await : elle s'arrête net à await, puis repart quand la valeur arrive."""
    s = T(); t = i % n; arr = 6 <= t < 17; so = 300; cx = 126; ph = t if t < 6 else 6 if arr else t-17+6; a = math.sin(T2*ph/6)*.42 if not arr else 0; s.ombre(cx, 54, 6, so+2, '#1c1030', .45)
    s.r(cx-46, 274, cx+46, so, '#7c4c74', 3); s.rect(cx-46, 293, cx+46, so, '#54305c'); s.r(cx-36, 176, cx+36, 274, '#94608c', 3); s.r(cx-26, 184, cx+26, 268, '#2c1c40', 2); bx, by = cx+math.sin(a)*62, 178+math.cos(a)*62; s.l([(cx, 180), (bx, by)], 3, '#f0c848', 1); s.p(rond(bx, by, 13), '#f0c848', '#c08820', '#fff0a0', 4, 2)
    s.p(forme((cx-58,186),(cx-54,132),(cx-30,104),(cx,92),(cx+30,104),(cx+54,132),(cx+58,186)), '#94608c', '#643c68', '#d098c0', 8, 3); s.p(rond(cx, 144, 40), '#fff4dc', '#d8c0b0', None, 4, 2); [s.l([(cx+math.cos(b)*33, 144+math.sin(b)*33), (cx+math.cos(b)*37, 144+math.sin(b)*37)], 2, NOIR) for b in np.arange(12)*T2/12]
    yeux(s, cx, 138, 14, 9, 4 if arr else 0, 2, arr and t % 8 < 4, '#ffffff'); bouche(s, cx, 158, 8, 4 if t in (17, 18) else 0); [s.p([(cx+g*40,112),(cx+g*56,84),(cx+g*60,126)], '#f0c848', '#c08820', None, 2, 2) for g in (-1, 1)]
    etiq(s, 238, 122, 'await colis()', '#2c2434', '#7cdcd4', 1, 4)
    x = 290-max(0, t-10)*7 if t < 17 else 241
    if t < 17: s.p([(228,166),(238,166),(238,190),(228,190)], '#f0ece0', None, None, 1, 2) if arr else None; s.p([(244,166),(254,166),(254,190),(244,190)], '#f0ece0', None, None, 1, 2) if arr else None; trou(s, 241, 230, 20, 15)
    if t >= 11: tuile(s, max(241, x), 230-(abs(math.sin(t*1.2))*7 if t < 17 else 0), '42', 'n')
    etiq(s, 241, 264, 'en pause' if arr else 'ça repart' if t >= 17 else 'tic tac', '#d8ccd8' if arr else '#8cc860'); return s
def spirale(i, n=20):
    """Spirale Pending : on a oublié await : on n'a pas la valeur, seulement Promise { <pending> }."""
    s = T(); t = i % n; so = 300; cx, cy = 150, 182+math.sin(T2*i/n)*5; s.ombre(cx, 58, 5, so+2, '#1c1030', .35); a0 = T2*i/n; P = []
    for k in range(120): a = k*.17; r = 84-k*.46; P.append((cx+math.cos(a+a0)*r, cy+math.sin(a+a0)*r*.94))
    s.l(P, 21, '#7c58c8', 2); s.l(P, 14, '#a084e8'); s.l([(x-3, y-4) for x, y in P], 4, '#d8c8ff'); [s.plat(rond(P[(k*17+i*3) % 118][0], P[(k*17+i*3) % 118][1], 3), '#fff0a0') for k in range(6)]
    s.p(rond(cx, cy, 40, 37), '#c8b4f8', '#8c6cd0', '#f0e8ff', 6, 3); q = T2*i/10; [(s.p(rond(cx+g*16, cy-6, 12), '#ffffff', None, None, 1, 2), s.l([(cx+g*16+math.cos(q+k*.6)*(8-k*.8), cy-6+math.sin(q+k*.6)*(8-k*.8)) for k in range(9)], 2, NOIR)) for g in (-1, 1)]; bouche(s, cx, cy+17, 8, 5 if t % 10 < 5 else 0)
    etiq(s, 98, 92, 'v = colis()', '#2c2434', '#f8d048', 1, 4); etiq(s, 128, 284, 'Promise { <pending> }', '#d8ccd8'); etiq(s, 46, 258, 'await ?', '#e04c60', '#fff4dc'); return s
def hydre(i, n=24):
    """Hydre Promise.all : trois têtes, trois promesses. Une seule échoue, et tout le groupe est rejeté."""
    s = T(); t = i % n; so = 300; cx = 150; s.ombre(cx, 84, 6, so+2, '#1c1030', .45); E_ = ('ok' if t >= 4 else '', 'ko' if t >= 13 else '', 'ok' if t >= 8 else ''); tot = t >= 16
    s.p(forme((cx+40,280),(cx+84,286),(cx+116,266),(cx+122,240),(cx+134,262),(cx+122,292),(cx+60,so)), '#4ca888', '#2c7068', '#8ce0b8', 4, 3)
    for j in (0, 2, 1):
        g = j-1; hx0 = cx+g*88; hy = (138, 118, 138)[j]+math.sin(T2*i/12+j*2)*4+(14 if tot else 0); c = ('#e06078', '#a03858', '#ffa8b4') if E_[j] == 'ko' else ('#7c98a0', '#506878', '#b0c8c8') if tot else ('#58c098', '#2c7868', '#a0f0c8')
        s.l(courbe((cx+g*24, 262), (cx+g*52, 230), (cx+g*66, 196), (hx0, hy+14)), 25, c[0], 3); s.l(courbe((cx+g*24-6, 260), (cx+g*52-6, 230), (cx+g*66-6, 196), (hx0-6, hy+16)), 5, c[2])
        s.p(forme((hx0-32,hy+4),(hx0-26,hy-22),(hx0,hy-32),(hx0+26,hy-22),(hx0+32,hy+4),(hx0+20,hy+22),(hx0-20,hy+22)), *c, 6, 3); [s.p([(hx0+q*14-5,hy-26),(hx0+q*16,hy-44),(hx0+q*14+5,hy-24)], '#f0c848', '#c08820', None, 1, 2) for q in (-1, 0, 1)]
        ko = E_[j] == 'ko'
        if ko: [s.l([(hx0+q*13-5, hy-8+w*5), (hx0+q*13+5, hy-8-w*5)], 3, NOIR) for q in (-1, 1) for w in (-1, 1)]
        else: yeux(s, hx0, hy-8, 13, 8.5, -g*2 if t > 13 else 0, 1, t == 10+j, '#fff4d8')
        bouche(s, hx0, hy+9, 8, 5 if ko else 0)
    s.p(forme((cx-60,so-3),(cx-58,262),(cx-30,240),(cx+30,240),(cx+58,262),(cx+60,so-3)), '#7c98a0' if tot else '#58c098', '#506878' if tot else '#2c7868', '#b0c8c8' if tot else '#a0f0c8', 8, 3); s.r(cx-46, 262, cx+46, 280, '#e04c60' if tot else '#2c2434', 2); s.lettre(cx, 271, 'rejected' if tot else 'Promise.all', '#fff4dc' if tot else '#7cdcd4', 1)
    for j in range(3): x = cx+(j-1)*98; E_[j] and etiq(s, x, (202, 172, 202)[j]+(8 if tot else 0), 'ok' if E_[j] == 'ok' else 'échec', '#8cc860' if E_[j] == 'ok' else '#e04c60', NOIR if E_[j] == 'ok' else '#fff4dc')
    return s
def ressort(i, n=24):
    """Coucou Yield : chaque next() le fait sortir d'un cran, il rend une valeur, puis attend."""
    s = T(); t = i % n; k = t//6; r = t % 6; so = 300; cx = 118; h = (34, 58, 82, 14)[k]*(.55 if r == 0 else 1.12 if r == 1 else 1); s.ombre(cx, 60, 6, so+2, '#1c1030', .45); top = 226-h
    s.p([(cx-50,226),(cx+50,226),(cx+44,212),(cx-44,212)], '#54305c', None, None, 1, 2); N = 9; P = [(cx+(-1 if q % 2 else 1)*20, 230-(230-top-18)*q/N) for q in range(N+1)]; s.l(P, 6, '#c4d0d4', 2)
    y = top; s.p(forme((cx-42,y+10),(cx-40,y-24),(cx-14,y-46),(cx+18,y-46),(cx+42,y-22),(cx+40,y+12),(cx+16,y+26),(cx-18,y+26)), '#f07c58', '#b04840', '#ffc09c', 7, 3); [s.p([(cx-8+q*10,y-42),(cx-14+q*13,y-66+abs(q)*7),(cx+q*10,y-44)], '#f0c848', '#c08820', None, 2, 2) for q in (-1, 0, 1)]; s.p(forme((cx-48,y-4),(cx-30,y-10),(cx-22,y+6),(cx-38,y+16)), '#b04840', None, None, 2, 2)
    yeux(s, cx+6, y-16, 14, 10, 3, 1, k == 3 and r > 2, '#ffffff'); o = 5 if r in (1, 2, 3) else 0; s.p([(cx+20,y-6),(cx+50,y+1-o*.6),(cx+22,y+6)], '#f0c848', '#c08820', None, 1, 2); o and s.p([(cx+20,y+6),(cx+42,y+8+o),(cx+18,y+14)], '#c08820', None, None, 1, 2)
    s.r(cx-54, 226, cx+54, so, '#5a70c8', 3); s.rect(cx+42, 226, cx+54, so, '#3c4c98'); s.rect(cx-54, 226, cx-49, so, '#98acf4'); s.r(cx-38, 246, cx+38, 270, '#2c2434', 2); s.lettre(cx, 258, 'function*', '#7cdcd4', 1); s.l([(cx+54, 262), (cx+72, 262), (cx+72, 246+(r < 2)*18)], 5, '#8c9cac', 2); s.p(rond(cx+72, 244+(r < 2)*18, 7), '#e04c60', '#a03050', None, 2, 2)
    etiq(s, 246, 128, 'next()', '#2c2434', '#f8d048', 1, 4)
    if r > 0: tuile(s, 246, 162, 'done' if k == 3 else str(k+1), 'v' if k == 3 else 'n')
    else: trou(s, 246, 162, 13, 13)
    for j in range(min(k, 3)): tuile(s, 218+j*28, 204, str(j+1), 'c')
    return s
def roi_async(i, n=20):
    """Seigneur Asynchrone : une armure vide couronnée d'une horloge ; il efface les valeurs, il ne reste que les noms."""
    s = M(); t = i % n; so = 318; cx = 146; f = T2*i/n; u = math.sin(f)*2.5; s.ombre(cx, 104, 6, so+2, '#08081c', .75); AR = pal('100c24 28204c 483c80 7868b8 c0b0f0'); VO = pal('040410 0c0a20 141030')
    ef = max(0, min(1, (t-6)/7)) if t < 17 else 1-(t-16)/4
    # cape
    s.v(forme((cx-74,140+u),(cx+74,140+u),(cx+96,250),(cx+112,so-4),(cx+70,so-14),(cx+36,so-2),(cx,so-12),(cx-36,so-2),(cx-70,so-14),(cx-112,so-4),(cx-96,250)), pal('28041c 580c34 98204c d04c68 ff9c9c'), 26)
    # jambes, bas du corps
    for g in (-1, 1): s.v([(cx+g*8,244),(cx+g*42,244),(cx+g*46,296),(cx+g*12,296)], AR, 11); s.v([(cx+g*4,so),(cx+g*8,294),(cx+g*50,294),(cx+g*62,so)], OR, 9); s.v(rond(cx+g*28, 266, 12), OR, 7)
    s.v([(cx-52,220+u),(cx+52,220+u),(cx+44,254+u),(cx,264+u),(cx-44,254+u)], AR, 11); s.v([(cx-52,214+u),(cx+52,214+u),(cx+50,226+u),(cx-50,226+u)], OR, 6)
    s.v(forme((cx-70,158+u),(cx-54,132+u),(cx+54,132+u),(cx+70,158+u),(cx+50,220+u),(cx-50,220+u)), AR, 24); s.v(rond(cx, 178+u, 31), OR, 8); s.plat(rond(cx, 178+u, 24), '#0c0a20'); a = -f*2; [s.l([(cx, 178+u), (cx+math.cos(a+k*T2/6)*21*(1-k*.1), 178+u+math.sin(a+k*T2/6)*21*(1-k*.1))], 3, ('#7cffb0', '#5cd898', '#40a878', '#2c7860', '#1c5048', '#143438')[k]) for k in range(6)]
    for g in (-1, 1):  # épaules et bras
        s.v(forme((cx+g*52,152+u),(cx+g*62,124+u),(cx+g*92,126+u),(cx+g*108,154+u),(cx+g*88,168+u)), OR, 13); s.v([(cx+g*78,130+u),(cx+g*100,98+u),(cx+g*98,140+u)], AR, 7); s.v(tb([(cx+g*88, 166+u), (cx+g*104, 206+u)], 24, 19), AR, 10); s.v(rond(cx+g*105, 208+u, 11), OR, 6)
    s.v(tb([(cx-105, 212+u), (cx-100, 252+u)], 20, 26), AR, 10); s.v(rond(cx-99, 264+u, 14), OR, 8); s.l([(cx-104, 262+u), (cx-128, 262+u)], 1, NB) if 0 else None
    # main droite tendue : elle efface « x = 42 »
    s.v(tb([(cx+105, 212+u), (cx+112, 240+u)], 20, 24), AR, 10); s.v(rond(cx+114, 250+u, 14), OR, 8); [s.v(tb([(cx+114+q, 258+u), (cx+114+q*1.6, 272+u)], 7, 4), OR, 3) for q in (-8, 0, 8)]
    # heaume vide, couronne-horloge
    y = 96+u; s.v(rond(cx, 130+u, 26, 9), OR, 5); s.v(forme((cx-42,y+14),(cx-40,y-20),(cx,y-38),(cx+40,y-20),(cx+42,y+14),(cx+24,y+38),(cx-24,y+38)), AR, 20); s.v(forme((cx-30,y+8),(cx-28,y-10),(cx+28,y-10),(cx+30,y+8),(cx+12,y+28),(cx-12,y+28)), VO, 5)
    for g in (-1, 1): t != 15 and (s.plat([(cx+g*6,y+4),(cx+g*25,y-6),(cx+g*23,y+5),(cx+g*12,y+9)], '#ff5c50'), s.plat(rond(cx+g*16, y+2, 2.5), '#fff4c0')); s.v([(cx+g*38,y-14),(cx+g*64,y-28),(cx+g*72,y-58),(cx+g*54,y-44),(cx+g*34,y-28)], OR, 8)
    [s.l([(cx-9+k*9, y+15), (cx-7+k*7, y+25)], 2, '#483c80') for k in range(3)]; s.v([(cx-36,y-20),(cx-40,y-42),(cx-18,y-34),(cx+18,y-34),(cx+40,y-42),(cx+36,y-20)], OR, 7); cy = y-44; s.v(rond(cx, cy, 25), OR, 7); s.plat(rond(cx, cy, 18.5), '#f4ecff'); [s.plat(rond(cx+math.cos(b)*15, cy+math.sin(b)*15, 1.2), NB) for b in np.arange(12)*T2/12]; s.l([(cx, cy), (cx+math.sin(f)*13, cy-math.cos(f)*13)], 2.4, NB); s.l([(cx, cy), (cx+math.sin(f/6+2)*8, cy-math.cos(f/6+2)*8)], 3, '#d04c68')
    # la tuile : la couleur (la valeur) part, le nom reste
    x0, y0 = cx+104, 296; o = T(); o.r(x0-32, y0-12, x0+32, y0+12, '#f0c848', 2, NB); o.lettre(x0, y0, 'x = 42', NB, 1); fond_dans(s, o, 1-ef)
    if ef > .3: trou(s, x0, y0, 32, 12); s.lettre(x0-14, y0, 'x', '#f4ecff', 1)
    return s
def cadran(im, x, y, r, f, n, c, o, t, a=None):
    im[np.hypot(X-x, Y-y) < r] = hx(o); im[np.hypot(X-x, Y-y) < r-7] = hx(c)
    for k in range(12): b = k*T2/12; F(im, tube([(x+math.cos(b)*(r-20), y+math.sin(b)*(r-20)), (x+math.cos(b)*(r-12), y+math.sin(b)*(r-12))], 4 if k % 3 == 0 else 2), o)
    b = (f/n if a is None else a)*T2; F(im, tube([(x, y), (x+math.sin(b)*(r-26), y-math.cos(b)*(r-26))], 3), t); F(im, tube([(x, y), (x+math.sin(2.2)*(r*.5), y-math.cos(2.2)*(r*.5))], 5), t); im[np.hypot(X-x, Y-y) < 6] = hx(t)
def decor(f, n):
    im = ciel('4c3c7c 64488c 84589c a86ca8 cc84a8 eca4a8 fccca8', 15); cu = ('#f8d0c0', '#dca0b0', '#ac78a4'); cumulus(im, 90, 190, 200, 80, 81, cu); cumulus(im, 590, 210, 220, 100, 82, cu)
    # la tour de l'horloge, loin
    R(im, 296, 150, 424, 340, '#8c5c94'); R(im, 404, 150, 424, 340, '#784c84'); [R(im, x, 236, x+8, 262, '#fcd498') for x in (316, 340, 372, 396)]; F(im, [(284,152),(300,70),(330,40),(360,6),(390,40),(420,70),(436,152)], '#784c84'); R(im, 280, 150, 440, 158, '#5c3c70'); cadran(im, 360, 122, 50, f, n, '#fff0d4', '#5c3c70', '#4c2c5c')
    for x, h in ((210, 90), (500, 110)): R(im, x-18, 330-h, x+18, 340, '#a0689c'); F(im, [(x-24,332-h),(x,290-h),(x+24,332-h)], '#8c5c94'); R(im, x-4, 344-h, x+4, 358-h, '#fcd498')
    cumulus(im, 240, 320, 260, 50, 84, cu); cumulus(im, 470, 326, 240, 40, 85, cu)
    s = T(); so = 331; terrain(s, so, '#2c1c40', ('#9c84a8', '#90789c', '#a890b0'), '#d4b8d0', 17, 660, '#644c78', '#40305c', '#b89cbc')
    # colonne et horloge de rue à gauche, aiguille plantée à droite
    s.r(10, 176, 18, so, '#4c3860'); s.r(2, so-12, 26, so, '#4c3860'); s.p(rond(14, 158, 24), '#f0c848', '#b88420', '#fff0a0', 4, 1, 1); s.p(rond(14, 158, 18), '#fff4e0', None, None, 1, 1, 1); b = T2*f/n; s.l([(14, 158), (14+math.sin(b)*13, 158-math.cos(b)*13)], 2, NOIR); s.l([(14, 158), (21, 163)], 3, NOIR)
    for x in (62, 100): s.r(x, so-46, x+10, so, '#b8a0c0'); s.rect(x+7, so-46, x+10, so, '#80688c'); s.r(x-3, so-51, x+13, so-46, '#d4c0d8')
    s.r(56, so-60, 116, so-51, '#b8a0c0'); etiq(s, 86, so-26, 'await')
    s.p([(250,so),(256,so-86),(246,so-90),(262,so-118),(278,so-90),(268,so-86),(274,so)], '#6c5488', '#4c3868', '#9c84b8', 3, 1, 1)
    B_ = B.roue(320, so-6, 24, 9, f*T2/9/n, 8); s.p(poly(B_), '#f0c848', '#b88420', '#fff0a0', 4, 1, 1); s.p(rond(320, so-6, 12), '#644c78', None, None, 1, 1, 1); s.im[so:so+3, 290:350] = hx('#d4b8d0'); s.a[so:so+3, 290:350] = 1; m = (Y > so+3) & (np.hypot(X-320, Y-so+6) < 36); s.im[m] = hx('#9c84a8'); s.im[m & (Y > so+12)] = hx('#40305c')
    touffes(s, so, ('#7c6ca0', '#a898c8', '#54487c'), ((30, 54), (128, 160), (208, 240), (390, 440), (540, 590)), 7); s.sur(im); return im
def hall():
    o = []; fen = rond_(168, 166, 142); im0, s0 = salle(('#100820', '#1c1030', '#24143c', '#180c28', '#382050', '#5c3c78'), fen, 'e8b8a0 ecc4a4 f0d0ac f4dcb8 f8e4c4 fcf0d8', ('#c08830', '#704418', '#5c3c78', '#8c64a8', '#30184c'), ('#4c3464', '#54406c', '#40285c'), '#c09ce0', 22, ('#fcf0d8', '#f8e4c4', '#f0d0ac'), False)
    for f in range(6):
        im = im0.copy(); s = M(); s.im, s.a = s0.im.copy(), s0.a.copy(); v = fen < 0; fo = im.copy(); cadran(fo, 168, 166, 141, f, 6, '#ecc8b0', '#8c5c80', '#8c5c80', .62+math.sin(f*T2/6)*.004); im[v] = fo[v]
        for x, y, r, d, g, c in ((430, 100, 52, 12, 1, 0), (530, 170, 64, 14, -1, 1), (420, 232, 48, 11, 1, 1), (610, 70, 40, 9, 1, 0)): b = g*f*T2/d/6; s.p(poly(B.roue(x, y, r, d, b, 9)), *(('#5c3c78', '#382050', '#8c64a8') if c else ('#a87428', '#64400c', '#e8b850')), 4, 2, 2, NB); s.p(rond(x, y, r*.55), '#1c1030', None, None, 1, 1, 2, NB); [s.l([(x, y), (x+math.cos(b+k*T2/4)*r*.7, y+math.sin(b+k*T2/4)*r*.7)], 6, '#a87428' if not c else '#5c3c78', 1) for k in range(4)]; s.rivet(x, y, 6)
        a = math.sin(T2*f/6)*.3; s.l([(580, 0), (580+math.sin(a)*250, math.cos(a)*250)], 5, '#e8b850', 2); s.v(rond(580+math.sin(a)*262, math.cos(a)*262, 24), OR, 12); s.sur(im); o.append(im)
    return o
def horl(s, x, y): s.ombre(x+3, 10, 3, y+1, '#2c1c40', .4); s.r(x-1, y-22, x+1, y, '#4c3860'); s.p(rond(x, y-27, 7), '#f0c848', '#b88420', None, 2, 1, 1); s.p(rond(x, y-27, 4.5), '#fff4e0', None, None, 1, 1, 0); s.l([(x, y-27), (x, y-30)], 1, NOIR); s.l([(x, y-27), (x+2, y-26)], 1, NOIR)
def m_horloge():
    o = []
    for f in range(8):
        s = T(); x, y = 320, 300; s.ombre(x+6, 22, 5, y+1, '#2c1c40', .4); s.r(x-14, y-52, x+14, y, '#a07cb0'); s.rect(x+8, y-52, x+14, y, '#70508c'); s.rect(x-14, y-52, x-12, y, '#d0b0dc'); s.p([(x-18,y-52),(x-8,y-72),(x,y-86),(x+8,y-72),(x+18,y-52)], '#5c4c98', '#3c3070', '#8c7cc8', 4, 1, 1); s.p(rond(x, y-38, 11), '#f0c848', '#b88420', None, 2, 1, 1); s.p(rond(x, y-38, 8), '#fff4e0', None, None, 1, 1, 0); b = T2*f/8; s.l([(x, y-38), (x+math.sin(b)*6, y-38-math.cos(b)*6)], 1.4, NOIR); s.l([(x, y-38), (x+3, y-36)], 1.6, NOIR); s.r(x-4, y-12, x+4, y, '#4c3860'); [s.r(x+g*8-1, y-22, x+g*8+1, y-17, '#ffe08c') for g in (-1, 1)]; o.append(s.image())
    return o
def garnir(im, m, s): semer(s, m, 7, [(horl, 10, 5), (arb('#a07cc8', '#64488c', '#d0b0e8'), 9, 10), (pancarte('await'), 16, 1), (roc('#a890b0', '#684c78', '#d8c4dc'), 9, 6)], 6, [(352, 210, 44)])
def mini(s, x, y, f, n):
    u = (0, 0, 1, 1, 1, 0)[f]; s.p([(x-15,y-40+u),(x+15,y-40+u),(x+24,y-2),(x+12,y-5),(x,y-2),(x-12,y-5),(x-24,y-2)], '#98204c', '#580c34', '#d04c68', 4, 1, 1, NB)
    for g in (-1, 1): s.p([(x+g*2,y-16),(x+g*10,y-16),(x+g*13,y),(x+g*2,y)], '#483c80', '#28204c', None, 2, 1, 1, NB); s.p([(x+g*2,y-5),(x+g*11,y-5),(x+g*14,y),(x+g*2,y)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
    s.p(forme((x-15,y-36+u),(x-12,y-42+u),(x+12,y-42+u),(x+15,y-36+u),(x+10,y-17+u),(x-10,y-17+u)), '#483c80', '#28204c', '#7868b8', 3, 1, 1, NB); s.p(rond(x, y-30+u, 6), '#ffc02c', '#e08810', None, 1, 1, 1, NB); s.plat(rond(x, y-30+u, 4), '#7cffb0' if f % 2 else '#40a878')
    for g in (-1, 1): s.p(rond(x+g*18, y-38+u, 6), '#ffc02c', '#e08810', '#ffe070', 2, 1, 1, NB); s.l([(x+g*20, y-32+u), (x+g*22, y-20+u)], 5, '#483c80', 1); s.p(rond(x+g*22, y-17+u, 3.5), '#ffc02c', None, None, 1, 1, 1, NB); s.p([(x+g*8,y-56+u),(x+g*16,y-66+u),(x+g*11,y-50+u)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
    s.p(forme((x-10,y-46+u),(x-9,y-57+u),(x,y-61+u),(x+9,y-57+u),(x+10,y-46+u),(x+5,y-40+u),(x-5,y-40+u)), '#483c80', '#28204c', '#7868b8', 2, 1, 1, NB); s.rect(x-7, y-53+u, x+8, y-47+u, '#0c0a20'); [s.rect(x+g*4-1, y-51+u, x+g*4+2, y-49+u, '#ff5c50') for g in (-1, 1)]; s.p(rond(x, y-65+u, 7), '#ffc02c', '#e08810', None, 1, 1, 1, NB); s.plat(rond(x, y-65+u, 5), '#f4ecff'); a = T2*f/n; s.l([(x, y-65+u), (x+math.sin(a)*4, y-65+u-math.cos(a)*4)], 1, NB)
G, CADRE = zone(8, dict(js_await=(attente, 24, 8), js_pending=(spirale, 20, 9), js_all=(hydre, 24, 7), js_yield=(ressort, 24, 7)), ('js_lord', roi_async, 20, 8), decor, hall, garnir, mini, coin_sol('#9c84a8', '#644c78', '#d4b8d0', brins=('#7c6ca0', '#a898c8', '#54487c')), plus={'m-horloge': (m_horloge, 6, 0)})
