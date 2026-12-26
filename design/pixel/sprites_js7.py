"""Zone 7 : la Tempête asynchrone. Nuit d'orage, pluie, paratonnerres."""
from outils_js import *
def lanceur(i, n=20):
    """Éclair Throw : il lance une Error ; le filet catch l'attrape avant qu'elle ne casse tout."""
    s = T(); t = i % n; so = 300; cx = 104; cy = 188+math.sin(T2*i/n*2)*3; s.ombre(cx, 50, 5, so+2, '#101028', .4); tir = 5 <= t < 11; q = tf(cx+(6 if tir else 0), cy, 8 if tir else -4 if t in (3, 4) else 0)
    s.p(q((-6,-84),(44,-84),(20,-30),(56,-30),(-24,90),(-2,8),(-44,8)), '#ffe04c', '#e0a020', '#fffac8', 9, 3); s.p(q((4,-74),(28,-74),(6,-22),(34,-20),(-6,42),(8,-2),(-26,-2)), '#fffac8', None, None, 1, 1, 0)
    for g in (-1, 1): s.oeil(*q((4+g*13, -26))[0], 9.5, 3, 0, t == 15, noir=NOIR, blanc='#ffffff')
    s.l(q((-20,-42), (-2,-34)), 3, NOIR); s.l(q((12,-34), (30,-42)), 3, NOIR); bouche(s, *q((4,-7))[0], 9, 5 if tir else 0)
    a = q((34, -10))[0]; m = (a[0]+34, a[1]-(20 if t in (2, 3, 4) else -4)); s.l(courbe(a, (a[0]+20, a[1]+14), m), 7, '#ffe04c', 2); s.p(rond(*m, 7), '#ffe04c', '#e0a020', None, 2, 2)
    # le filet catch
    fx, fy = 250, 216; pr = t >= 10; e = 6 if t in (10, 11) else 0; s.r(fx+30, 168, fx+36, so, '#a87c50', 2)
    s.p(forme((fx-4,166),(fx+30,170),(fx+32+e,216),(fx+26+e,252),(fx-4,262),(fx+8+e,214)), '#5cb0a0', '#30746c', None, 3, 2); [s.l([(fx-2, 172+k*14), (fx+29, 178+k*12)], 1.4, '#c0f0e0') for k in range(6)]; [s.l(courbe((fx+4+k*9, 168), (fx+14+k*8+e, 214), (fx+2+k*9, 258)), 1.4, '#c0f0e0') for k in range(3)]; s.l([(fx-4, 162), (fx-4, 266)], 4, '#f0c848', 2)
    if t < 5: tuile(s, m[0]+4, m[1]-18, 'Error', 'e', 1)
    elif t < 10: p = (t-5)/5; tuile(s, m[0]+20+p*56, m[1]+p*30-math.sin(p*math.pi)*22, 'Error', 'e', 1)
    elif t < 18: tuile(s, 256+e, 216, 'Error', 'e', 1)
    etiq(s, 60, 280, 'throw', '#e04c60', '#fff4dc'); etiq(s, 250, 270, 'catch (e)', '#8cc860'); t >= 11 and etiq(s, 248, 146, 'attrapée', '#f0ece0'); return s
def sablier(i, n=24):
    """Sablier Timeout : setTimeout à 0 passe quand même après le reste : 1, 3, puis 2."""
    s = T(); t = i % n; so = 300; cx = 112; s.ombre(cx, 58, 6, so+2, '#101028', .45); q = min(1, t/15); a = math.sin(T2*i/12)*.02
    for y, h in ((106, 16), (278, 18)): s.r(cx-54, y, cx+54, y+h, '#a86c44', 3); s.rect(cx-54, y+h-5, cx+54, y+h, '#744430'); s.rect(cx-54, y, cx+54, y+2, '#e0a878')
    for g in (-1, 1): s.r(cx+g*46-4, 122, cx+g*46+4, 278, '#c88c50', 2)
    v = forme((cx-36,124),(cx+36,124),(cx+36,160),(cx+8,196),(cx+8,206),(cx+36,242),(cx+36,276),(cx-36,276),(cx-36,242),(cx-8,206),(cx-8,196),(cx-36,160)); s.p(v, '#a8d8e8', '#6ca4c0', '#e8fcff', 6, 3)
    h = 34*(1-q); h > 2 and s.plat([(cx-30*min(1, h/20), 190-h), (cx+30*min(1, h/20), 190-h), (cx+4, 194), (cx-4, 194)], '#f0c060'); b = 32*q; s.plat([(cx-32, 274), (cx-20, 274-b*.6), (cx, 272-b), (cx+20, 274-b*.6), (cx+32, 274)], '#f0c060'); s.plat([(cx-32, 275), (cx+32, 275), (cx+30, 271), (cx-30, 271)], '#d09838'); q < 1 and s.l([(cx, 194), (cx, 272-b)], 2, '#f0c060')
    yeux(s, cx, 146, 14, 9, 3, 2 if t < 15 else 0, t == 6, '#ffffff'); bouche(s, cx, 164, 8, 4 if t >= 15 else 0)
    for k, (tx, c, t0) in enumerate((('log(1)', 'n', 2), ('setTimeout(deux)', 't', 5), ('log(3)', 'n', 8))):
        y = 122+k*20; act = t0 <= t < t0+3 or (k == 1 and t >= 16); etiq(s, 236, y, tx, '#f0c848' if act else '#d8d4e0', NOIR)
    s.r(184, 206, 290, 248, '#2c2434', 2); s.lettre(212, 199, 'console', '#f0ece0', 1) if 0 else None
    for k, (v_, t0) in enumerate((('1', 3), ('3', 9), ('2', 17))): t >= t0 and tuile(s, 205+k*32, 226, v_, 't' if k == 2 else 'n')
    3 <= t < 17 and etiq(s, 238, 266, '2 attend son tour', '#f0ece0'); return s
def bulle(i, n=24):
    """Bulle Promesse : d'abord vide (pending), puis remplie : .then reçoit 42."""
    s = T(); t = i % n; ok = t >= 12; so = 300; cx = 150; cy = 186+math.sin(T2*i/n)*7; R_ = 78+math.sin(T2*i/12)*2; s.ombre(cx, 58, 5, so+2, '#101028', .35); C = [(cx+math.cos(a)*R_, cy+math.sin(a)*R_) for a in np.linspace(0, T2, 49)]
    m = mk(C); d = m & ((X+Y) % 2 == 0)
    if ok: s.p(C, '#8ce0d8', '#4ca8b4', '#dcfff8', 10, 4); s.l([(cx+math.cos(b)*(R_-9), cy+math.sin(b)*(R_-9)) for b in np.linspace(1.9, 2.9, 12)], 4, '#f0a8e0')
    else: s.im[d] = hx('#a8c8f0'); s.a[d] = 1; o = i % 4; [s.l([C[k], C[k+1], C[k+2]], 3.4, '#e8f4ff') for k in range(o, 46, 4)]
    s.p(forme((cx-52,cy-34),(cx-40,cy-54),(cx-22,cy-62),(cx-30,cy-48),(cx-44,cy-30)), '#ffffff', None, None, 1, 1, 0); yeux(s, cx, cy-20, 22, 12, 0, 1 if ok else -4+(t//4 % 2)*4, t == 7, '#ffffff'); bouche(s, cx, cy+2, 11, 6 if 12 <= t < 16 else 0)
    if ok: tuile(s, cx, cy+32, '42', 'n')
    else: trou(s, cx, cy+32, 20, 14); [s.plat(rond(cx-9+k*9, cy+32, 2.6), '#e8f4ff' if t//2 % 3 == k else '#6c84b0') for k in range(3)]
    12 <= t < 14 and eclat(s, cx+62, cy-58, 12, '#ffffff', '#f0c848')
    etiq(s, 44, 284, 'fulfilled' if ok else 'pending', '#8cc860' if ok else '#d8ccd8'); etiq(s, 226, 268, '.then(v => 42)' if 0 else ('v = 42' if ok else '.then(v => …)'), '#2c2434', '#7cdcd4', 1, 4); return s
def rejet(i, n=20):
    """Nuage du Rejet : la promesse se fissure et éclate ; sans .catch, personne ne ramasse les morceaux."""
    s = T(); t = i % n; so = 300; cx, cy = 140, 156+math.sin(T2*i/n)*4; s.ombre(cx, 74, 5, so+2, '#101028', .4); zap = t in (6, 7, 8); cas = t >= 7
    s.p(forme((cx-98,cy+22),(cx-94,cy-8),(cx-66,cy-26),(cx-48,cy-54),(cx-8,cy-64),(cx+30,cy-52),(cx+54,cy-30),(cx+86,cy-18),(cx+98,cy+14),(cx+76,cy+38),(cx-76,cy+38)), '#706890', '#48406c', '#a49cc4', 10, 3); [s.l(courbe((cx+a, cy+b), (cx+a+12, cy+b-8), (cx+a+24, cy+b)), 2, '#48406c') for a, b in ((-78, 14), (52, 8), (-20, -44))]
    yeux(s, cx, cy-10, 25, 12, 0, 3, t == 14, '#fff0a0', 4); s.l([(cx-20+k*8, cy+16+(5 if k % 2 else 0)) for k in range(6)], 3.4, NOIR)
    if zap: s.p([(cx+10,cy+34),(cx+30,cy+34),(cx+18,cy+58),(cx+34,cy+58),(cx+4,cy+98),(cx+12,cy+68),(cx-4,cy+68)], '#ffe04c', '#e0a020', '#fffac8', 3, 2)
    px, py = cx+6, 268; e = min(14, max(0, t-7)*3) if cas else 0; G_ = [(px+math.cos(a)*27, py+math.sin(a)*27) for a in np.linspace(0, T2, 25)]
    if not cas: s.p(G_, '#a8d8f0', '#6c9cc4', '#f0fcff', 5, 2); s.lettre(px, py, 'vol()', NOIR, 1); t > 3 and s.l([(px-4, py-26), (px+3, py-14), (px-5, py-8)], 2, NOIR)
    else:
        for k, a in enumerate(np.arange(5)*T2/5+.3):
            dx, dy = math.cos(a)*(8+e), math.sin(a)*(5+e*.35); s.p([(px+dx, py+dy), (px+dx+math.cos(a-.5)*22, py+dy+math.sin(a-.5)*20), (px+dx+math.cos(a+.5)*22, py+dy+math.sin(a+.5)*20)], '#e88ca0', '#a84c6c', '#ffd0dc', 3, 2)
    if cas and t > 9: etiq(s, 240, 226, 'rejected', '#e04c60', '#fff4dc'); trou(s, 250, 268, 30, 12); s.lettre(250, 268, '.catch ?', '#f0e4c8', 1)
    return s
def cyclone(i, n=20):
    """Cyclone Callback : chaque anneau contient le suivant ; la pyramide }); }); }); ne finit plus."""
    s = M(); t = i % n; so = 318; cx = 150; f = T2*i/n; s.ombre(cx, 66, 6, so+2, '#08081c', .7); C1 = pal('0c1438 1c3470 3468b0 6cace0 d0f0ff'); C2 = pal('200c3c 442070 7440a8 a878dc e8d0ff')
    AN = [(292, 26, 12), (268, 42, 14), (240, 60, 16), (208, 78, 18), (172, 96, 20)]; tx = ('});', '});', 'd(() =>', 'c(() =>', 'b(() =>')
    for k, (y, w, h) in enumerate(AN):
        x = cx+math.sin(f+k*.9)*(9-k*1.2); s.v(rond(x, y, w, h), C1 if k % 2 else C2, 13); s.v(rond(x, y-h*.35, w*.72, h*.36), pal('060818 0c1030 141c48'), 4)
        for j in range(3): a = f*2+j*T2/3+k; math.sin(a) > -.2 and abs(math.cos(a)) > .75 and s.plat(rond(x+math.cos(a)*w*.84, y+math.sin(a)*h*.5+3, 5, 2), '#d0f0ff')
        lx = x+math.sin(f+k*1.3)*w*.25; s.lettre(lx, y+h*.5, tx[k], '#fff0a0' if t//2 % 5 == 4-k else '#96b4d8', 1)
    # bras de vent
    for g in (-1, 1): u = math.sin(f+g)*8; s.v(tb([(cx+g*76, 156), (cx+g*110, 170+u), (cx+g*122, 134+u)], 26, 20, 14), C1, 10); s.v(rond(cx+g*122, 130+u, 14), OR, 7); [s.v(tb([(cx+g*122+q, 122+u), (cx+g*122+q*1.7, 104+u)], 7, 3), ACIER, 3) for q in (-9, 0, 9)]
    # tête et couronne d'éclairs
    y = 116+math.sin(f)*3; s.v(forme((cx-66,y+8),(cx-54,y-34),(cx,y-54),(cx+54,y-34),(cx+66,y+8),(cx+44,y+38),(cx-44,y+38)), C2, 26); s.v([(cx-58,y-18),(cx-10,y-8),(cx+10,y-8),(cx+58,y-18),(cx+54,y-32),(cx,y-24),(cx-54,y-32)], OR, 8)
    for k in range(5): a = -math.pi/2+(k-2)*.42; bx, by = cx+math.cos(a)*50, y+4+math.sin(a)*54; L = 32+(4 if (t+k) % 3 == 0 else 0)-abs(k-2)*4; c, d = math.cos(a), math.sin(a); s.v([(bx-d*9,by+c*9),(bx+c*L*.45-d*8,by+d*L*.45+c*8),(bx+c*L*.4-d*2,by+d*L*.4+c*2),(bx+c*L,by+d*L),(bx+c*L*.5+d*7,by+d*L*.5-c*7),(bx+c*L*.55+d*2,by+d*L*.55-c*2),(bx+d*9,by-c*9)], pal('a04c08 e8a018 ffe04c fffac8'), 5)
    for g in (-1, 1): s.plat([(cx+g*10,y+2),(cx+g*42,y-12),(cx+g*40,y+8),(cx+g*20,y+12)], NB); t != 16 and (s.plat([(cx+g*15,y+2),(cx+g*37,y-7),(cx+g*36,y+6),(cx+g*21,y+9)], '#fff4a0'), s.plat(rond(cx+g*27, y+1, 3.5), '#3468b0'))
    o = 4 if t % 10 < 5 else 0; s.plat([(cx-32,y+16),(cx+32,y+16),(cx+22,y+31+o),(cx-22,y+31+o)], NB); [s.plat([(cx+k*11-5,y+16),(cx+k*11+5,y+16),(cx+k*11,y+24)], '#e0f0ff') for k in range(-2, 3)]
    if t in (4, 5, 12): s.l([(cx-96, 92), (cx-110, 70), (cx-98, 66), (cx-114, 44)], 3, '#fffac8')
    return s
def pluie(im, f, n, c, k=90, seed=3, y1=331):
    r = rd(seed)
    for _ in range(k): x0, y0, L = r.randrange(W+60), r.randrange(H), r.randint(6, 12); y = (y0+f*H//n) % H; x = (x0-(y*.25)) % (W+20); y+L < y1 and F(im, tube([(x, y), (x-L*.25, y+L)], 1), c)
def decor(f, n):
    ec = f == 2; im = ciel('1c2044 242a54 303668 40467c 545890 7070a4' if not ec else '3c4478 4c5488 6068a0 7880b4 949cc8 b4b8dc', 13); cu = ('#6c6c98', '#4c4c7c', '#383864') if not ec else ('#b0b0d4', '#7c7cb0', '#5c5c94')
    if ec: F(im, tube([(470, 60), (454, 104), (474, 110), (448, 168), (462, 172), (440, 226)], 4), '#fffce0'); F(im, tube([(474, 110), (500, 140), (494, 160)], 2), '#fffce0')
    [cumulus(im, x, y, w, h, sd, cu) for x, y, w, h, sd in ((120, 110, 260, 90, 71), (400, 90, 320, 84, 72), (600, 130, 220, 100, 73), (260, 290, 260, 70, 74), (540, 300, 260, 80, 75))]; ile_loin(im, 330, 214, 40, '#40406c', '#343460', 5); R(im, 327, 178, 330, 208, '#40406c')
    s = T(); so = 331; terrain(s, so, '#1c1c38', ('#5c6080', '#545878', '#666a8a'), '#8c90b0', 15, 640, '#34385c', '#282848', '#6c6c8c')
    # paratonnerres à bobines
    for x, h in ((44, 176), (274, 116), (520, 140)):
        s.p([(x-18,so),(x-12,so-20),(x+12,so-20),(x+18,so)], '#4c5478', '#343a5c', '#7c84a8', 3, 1, 1); s.r(x-3, so-h, x+3, so-20, '#7c88ac'); s.rect(x+1, so-h, x+3, so-20, '#545e84'); [s.p(rond(x, so-36-k*13, 13-k*1.2, 5), '#d08848', '#94542c', '#f8bc80', 2, 1, 1) for k in range(5)]; s.p(rond(x, so-h-7, 9), '#c8d4f0' if not ec else '#fffce0', '#7c88ac', '#ffffff', 3, 1, 1); s.l([(x, so-h-16), (x, so-h-30)], 2, '#7c88ac', 1)
        if (f+x) % 3 == 0: s.l([(x+8, so-h-8), (x+18, so-h-16), (x+16, so-h-6), (x+28, so-h-12)], 2, '#a0f0ff')
    s.l(courbe((50, 160), (160, 214), (274, 208)), 1.6, '#14142c'); s.l(courbe((274, 208), (400, 236), (520, 184)), 1.6, '#14142c')
    caisse(s, 92, so, 50, 26, 'catch', c='#8c7868'); caisse(s, 400, so, 58, 30, 'finally', c='#8c7868'); pancarte('async')(s, 210, so)
    [s.p(rond(x, so+3, w, 2.5), '#a0b4dc', None, None, 1, 1, 0) for x, w in ((160, 16), (330, 22), (470, 14))]; touffes(s, so, ('#44707c', '#6c98a0', '#2c5060'), ((18, 34), (246, 262), (352, 384), (544, 580)), 7); s.sur(im); pluie(im, f, n, '#8c9ccc'); return im
def hall():
    o = []; fen = np.minimum(rond_(168, 170, 136), rect_(26, 180, 310, 326)); a = [salle(('#080c20', '#101630', '#141c3c', '#0c1228', '#202c58', '#3c4c84'), fen, c, ('#4c5c94', '#283460', '#343c74', '#6478b8', '#182044'), ('#343c64', '#3c4670', '#2c3458'), '#6c7cb4', 22, cu, False) for c, cu in (('0c1030 141a44 20285c 303a78 485494 6c78b4', ('#5c689c', '#3c4878', '#2c3460')), ('3c4888 505ca0 6874b4 8490cc a4b0e0 c8d4f8', ('#c0c8ec', '#8c98cc', '#6470a8')))]
    for f in range(6):
        ec = f == 3; im = a[ec][0].copy(); s0 = a[ec][1]; s = M(); s.im, s.a = s0.im.copy(), s0.a.copy(); v = fen < 0; fo = im.copy(); pluie(fo, f, 6, '#8c9cdc', 130, 9, 345)
        if ec: F(fo, tube([(80, 30), (66, 90), (86, 96), (58, 170), (72, 174), (54, 260)], 5), '#fffce0')
        im[v] = fo[v]
        for x, y in ((420, 110), (520, 86), (600, 130)):
            s.r(x-5, y, x+5, 338, '#28305c', 1, NB); [s.p(rond(x, y+20+k*18, 24-k, 8), '#c07838', '#7c4420', '#f0b070', 3, 1, 1, NB) for k in range(7)]; s.v(rond(x, y-6, 18), ACIER, 9); s.r(x-26, 300, x+26, 338, '#28305c', 2, NB); s.rect(x-26, 300, x+26, 304, '#4c5c94')
        x0, y0, x1, y1 = ((420, 104, 520, 80), (520, 80, 600, 124))[f % 2]; s.l([(x0+14, y0)]+[(x0+(x1-x0)*q+0, y0+(y1-y0)*q+(-14 if j % 2 else 12)) for j, q in enumerate((.3, .45, .6, .75))]+[(x1-14, y1)], 3, '#a0f0ff'); s.sur(im); o.append(im)
    return o
def tour_(s, x, y): s.ombre(x+3, 12, 4, y+1, '#1c2c40', .4); s.p([(x-9,y),(x-5,y-8),(x+5,y-8),(x+9,y)], '#4c5478', None, '#7c84a8', 2, 1, 1); s.r(x-1, y-40, x+1, y-8, '#7c88ac'); [s.p(rond(x, y-13-k*6, 7, 3), '#d08848', None, '#f8bc80', 1, 1, 1) for k in range(3)]; s.p(rond(x, y-42, 4), '#c8d4f0', None, '#ffffff', 1, 1, 1)
def m_orage():
    o = []
    for f in range(8):
        s = T(); s.ombre(320, 34, 5, 302, '#1c2c40', .35)
        if f in (2, 4): s.p([(318,264),(328,264),(321,279),(330,279),(314,302),(319,284),(311,284)], '#ffe04c', '#e0a020', None, 2, 1, 1)
        s.p(forme((284,258),(288,244),(302,238),(314,226),(330,228),(342,240),(354,246),(356,260),(344,266),(294,266)), '#8c8cb8' if f in (2, 4) else '#5c5c88', '#3c3c64', '#a8a8d0', 4, 2, 1); r = rd(f+2)
        for k in range(7): x = 292+k*9; y = 270+(k*13+f*9) % 28; s.l([(x, y), (x-1, y+5)], 1, '#a0c0f0')
        o.append(s.image())
    return o
def garnir(im, m, s): semer(s, m, 6, [(tour_, 10, 4), (sapin('#3c6478', '#243c5c', '#6c98a0'), 10, 10), (pancarte('try'), 12, 1), (roc('#7078a0', '#444870', '#a0a8c8'), 9, 7)], 5, [(354, 256, 46)])
def mini(s, x, y, f, n):
    a = T2*f/n; [s.p(rond(x+math.sin(a+k)*2, y-4-k*7, w, 4), c, d, h, 2, 1, 1, NB) for k, (w, c, d, h) in enumerate(((6, '#7440a8', '#442070', '#a878dc'), (10, '#3468b0', '#1c3470', '#6cace0'), (14, '#7440a8', '#442070', '#a878dc'), (18, '#3468b0', '#1c3470', '#6cace0')))]
    for g in (-1, 1): s.l([(x+g*15, y-29), (x+g*24, y-27), (x+g*26, y-38+g*math.sin(a)*2)], 4, '#6cace0', 1); s.p(rond(x+g*26, y-40+g*math.sin(a)*2, 3.5), '#ffc02c', None, None, 1, 1, 1, NB)
    for k in range(3): s.p([(x-12+k*12-4,y-52),(x-12+k*12,y-68-(k == 1)*5-(f+k) % 2*2),(x-12+k*12+4,y-52)], '#ffe04c', '#e8a018', None, 1, 1, 1, NB)
    s.p(forme((x-16,y-40),(x-12,y-53),(x,y-57),(x+12,y-53),(x+16,y-40),(x+9,y-31),(x-9,y-31)), '#7440a8', '#442070', '#a878dc', 3, 1, 1, NB)
    for g in (-1, 1): s.p([(x+g*3,y-44),(x+g*11,y-49),(x+g*10,y-43)], '#fff4a0', None, None, 1, 1, 1, NB)
    s.rect(x-7, y-39, x+8, y-35, NB); [s.rect(x-6+k*5, y-39, x-4+k*5, y-37, '#e0f0ff') for k in range(3)]
G, CADRE = zone(7, dict(js_throw=(lanceur, 20, 9), js_timeout=(sablier, 24, 6), js_promise=(bulle, 24, 7), js_reject=(rejet, 20, 8)), ('js_cyclone', cyclone, 20, 9), decor, hall, garnir, mini, coin_sol('#5c6080', '#34385c', '#8c90b0', brins=('#44707c', '#6c98a0', '#2c5060')), plus={'m-orage': (m_orage, 7, 0)})
