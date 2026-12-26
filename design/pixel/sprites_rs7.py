"""Rust, zone 7 : l'Horloge des Durées. Chaque prêt a une aiguille ; une seule ne bouge jamais."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def dans(s, g, zone):
    """Coupe un masque à l'intérieur d'une fenêtre (masque plein écran)."""
    if g is None: return None
    m, y0, x0 = g; m = m & zone[y0:y0+m.shape[0], x0:x0+m.shape[1]]; return (m, y0, x0) if m.any() else None
def r_duree():
    """Sablier 'a : deux durées, un seul col. Il se retourne et ne sait plus laquelle il suivait."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.94); x, y = 316, 222; tour = doux((t-.76)/.22); a = 180*tour; q = min(1, t/.72); T_ = tf(x, y, a); s.ombre(x, 62)
        for k in (-1, 1): s.tube([(x+k*50, y), (x+k*56, SOL-5)], [12, 13], ton=.56, r=6, mat=CUI); s.piece([(x+k*56-20, SOL), (x+k*56-14, SOL-9), (x+k*56+14, SOL-9), (x+k*56+20, SOL)], .66, 4, mat=LAI)
        s.tube([(x-50, y), (x+50, y)], 9, ton=.6, r=4, mat=LAI)
        # verre
        haut = [(-33, -58), (33, -58), (33, -36), (22, -16), (5, -4), (-5, -4), (-22, -16), (-33, -36)]; bas = [(u, -v) for u, v in haut]
        for p in (haut, bas): s.piece(T_(*p), .5, 5, mat=ARG); s.creux(T_(*[(u*.86, v*.93 if abs(v) > 10 else v) for u, v in p]), .05)
        # sable : de haut en bas, tant qu'on ne tourne pas
        h = 1-q
        if h > .04: b = lerp(-6, -50, h); w = lerp(6, 28, min(1, h*1.3)); s.creux(T_((-w, b), (w, b), (min(w, 19), max(b, -16)), (4, -4), (-4, -4), (-min(w, 19), max(b, -16))), .03, .96)
        if q > .04: b = lerp(54, 20, q); s.creux(T_((-28, 54), (28, 54), (28*(1-.2*q), min(53, b+14)), (6, b), (-6, b), (-28*(1-.2*q), min(53, b+14))), .03, .84)
        if q < 1 and tour == 0: s.creux(s.trait([(x, y-5), (x, y+52)], 2), .03, 1.)
        for v in (-62, 62): s.piece(T_((-41, v-5), (41, v-5), (41, v+5), (-41, v+5)), .72, 4, mat=LAI)
        [s.tube(T_((k*38, -58), (k*38, 58)), 5, ton=.62, r=2, mat=CUI) for k in (-1, 1)]
        # visage : sur l'axe
        s.piece(rond(x, y, 27, 17), .68, 8, mat=CUV); [s.oeil(x+k*11, y-1, 8.6, k, False, math.cos(T2*tour*2) if tour else 0, (math.sin(T2*tour*2) if tour else (.8 if q > .5 else -.8)), .2 if not tour else -.8, bague=LAI) for k in (-1, 1)]
        s.plaque(x+66, y-44, "'a", 2, bout=(x+52, y-2)) if False else None
        s.plaque(x+62, y-34, "'a", 2); s.plaque(x+66, y+36, "'b", 2); s.tube([(x+48, y-6), (x+52, y-22)], 2.4, ton=.7, r=1, mat=LAI)
        s.gerbe(x, y+44, f, n, 9, 5, (-2, 2), (-1.6, 0), .3, .5, None, .8) if q < 1 else None; o.append(s.image())
    return o
def poupee(s, x, y, k, zone=None, mat=CUV, visage=True, oeil_=True, pupille=0):
    """Une poupée gigogne posée en (x, y), à l'échelle k."""
    P = lambda *p: [(x+a*k, y+b*k) for a, b in p]; g = s.poly(forme(*P((-40, 0), (-47, -30), (-42, -62), (-27, -82), (-29, -104), (-18, -124), (0, -130), (18, -124), (29, -104), (27, -82), (42, -62), (47, -30), (40, 0)), n=5)); g = dans(s, g, zone) if zone is not None else g
    s.piece(g, .62, 16*k+1, mat=mat)
    h = s.poly(rond(x, y-103*k, 20*k, 18*k)); h = dans(s, h, zone) if zone is not None else h
    if h: s.piece(h, .8, 6*k+1, mat=GRE)
    if oeil_ and k < .7:
        for d in (-1, 1): e = s.poly(rond(x+d*8*k, y-104*k, max(1.2, 4.4*k), max(1.2, 5.4*k))); e = dans(s, e, zone) if zone is not None else e; e and s.creux(e, .02, 1.)
def r_taille():
    """Gigogne Infinie : dans la poupée, une poupée. Dans la poupée, une poupée. Combien d'octets ?"""
    o = []; n = 12
    for f in range(n):
        t = f/n; s = Bete(.98); x = 312; b = 2.5*math.sin(T2*t); s.ombre(x, 48); y = SOL-4
        s.piece([(x-44, SOL), (x-41, SOL-7), (x+41, SOL-7), (x+44, SOL)], .66, 3, mat=LAI); poupee(s, x, y, 1.14, None, CUV, True, False)
        for k in (-1, 1): s.oeil(x+k*11, y-119, 8.4, k, f == 9, .1*b, .8, -.6, bague=LAI)
        s.creux(forme((x-5, y-103), (x, y-105), (x+5, y-103), (x+3, y-100), (x-3, y-100)), .03, .7); s.piece(s.trait(courbe((x-37, y-90), (x, y-83), (x+37, y-90)), 7), .75, 3, mat=LAI)
        # la fenêtre du ventre : les poupées grandissent sans fin
        s.piece(rond(x, y-44, 42, 38), .82, 5, mat=LAI); s.creux(rond(x, y-44, 36, 32), .03); [s.rivet(x+39*math.cos(a), y-44+35*math.sin(a), 1.6) for a in np.linspace(0, T2, 12, endpoint=False)]
        m, y0, x0 = s.poly(rond(x, y-44, 35, 31)); zone = np.zeros((H, W), bool); zone[y0:y0+m.shape[0], x0:x0+m.shape[1]] = m
        for i in range(7): k = 1.5*4**t*2.**-i; k < 3 and poupee(s, x, y-44+42*k*1.12, k, zone, (FER, LAI)[i % 2])
        s.ecran(x+76, y-104, ('8 o', '16 o', '32 o', '64 o', '...')[min(4, int(t*5))], 1, 0, 19, 9, mat=LAI); s.tube([(x+34, y-92), (x+55, y-100)], 3, ton=.7, r=2, mat=LAI); s.plaque(x+66, SOL-14, 'List', 1); o.append(s.image())
    return o
def r_cycle():
    """Menottes Rc : chacune attend que l'autre lâche. Leur compteur reste à 1."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.92); x = 316; e = 11*doux((t-.1)/.25)*(1-doux((t-.52)/.12)); tr = 1.5*math.sin(t*80)*(.34 < t < .54); s.ombre(x, 92); T3 = .34 < t < .54
        for k, m in ((-1, LAI), (1, FER)):
            X_ = x+k*(50+e)+tr*k; y = 222; ph = T2*t*2
            for j in (-1, 1): u = 5*math.sin(ph+j)*(t < .34 or t > .7)-k*(-6)*T3; s.tube([(X_+j*13, y+34), (X_+j*15+u*.4, 276), (X_+j*16+u, SOL-5)], [10, 8, 7], ton=.55, r=4, mat=m); s.piece([(X_+j*16+u-8, SOL), (X_+j*16+u-6, SOL-7), (X_+j*16+u+7, SOL-7), (X_+j*16+u+10, SOL)], .7, 3, mat=m)
            s.piece(rond(X_, y, 41), .62, 9, mat=m); s.creux(rond(X_, y, 27), .02); [s.rivet(X_+34*math.cos(a), y+34*math.sin(a), 2.1, 1, FER if m == LAI else LAI) for a in (.8, 1.57, 2.34, 3.9, 4.71, 5.5)]
            for j in (-1, 1): s.oeil(X_+j*12, y-3, 9.6, j, T3 and f % 2, k*(.9 if t < .55 else -.9), 0 if t < .55 else .4, .8 if t < .55 else -.8)
            s.creux(s.trait([(X_-7, y+15), (X_+7, y+15+(2 if T3 else 0))], 2.4), .02, .7)
            s.piece([(X_-13, y-60), (X_+13, y-60), (X_+13, y-38), (X_-13, y-38)], .8, 3, mat=LAI if m == FER else FER); s.creux([(X_-10, y-57), (X_+10, y-57), (X_+10, y-41), (X_-10, y-41)], .05); s.grave(X_, y-49, '1', 2, .97, .03, False); s.plaque(X_, y+52, 'Rc', 1)
        d = 14*(1-e/11)+1; s.chaine([(x-50-e+38, 214), (x, 214+d), (x+50+e-38, 214)], .95, 7, 3.4)
        s.gerbe(x, 216, f, n, 16, 5, (-3, 3), (-4, 0), .45, .3, .36, .95, SOL); o.append(s.image())
    return o
def r_refcell():
    """Coffre RefCell : il ouvre à une main, il ouvre à deux… et là, il claque la porte et sonne."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.9); x, y = 316, 238; ouv = doux((t-.06)/.14)*(1-doux((t-.56)/.05)); al = .56 < t < .92; vib = 1.6*math.sin(t*90)*(.56 < t < .78); x += vib; s.ombre(x, 78); pattes(s, [((x-36, 280), (x-46, SOL)), ((x+36, 280), (x+46, SOL))])
        m1 = doux((t-.18)/.12)*(1-doux((t-.55)/.1)); m2 = doux((t-.38)/.14)*(1-doux((t-.55)/.1))
        s.piece([(x-54, y-44), (x+54, y-44), (x+54, y+46), (x-54, y+46)], .56, 10, mat=GRE); [s.piece([(x+k*48-7, y-46), (x+k*48+7, y-46), (x+k*48+7, y+48), (x+k*48-7, y+48)], .7, 4, mat=FER) for k in (-1, 1)]; [s.rivet(x+k*48, y+b, 2, 1, LAI) for k in (-1, 1) for b in (-34, -10, 14, 38)]
        # tête, avec sa cloche d'alarme
        s.piece(forme((x-46, y-42), (x-42, y-64), (x-20, y-76), (x+20, y-76), (x+42, y-64), (x+46, y-42)), .62, 12, mat=GRE)
        for k in (-1, 1): s.oeil(x+k*18, y-58, 10.5, k, f == 4, (-.9 if m1 > m2 else .6) if t < .56 else 0, .5 if t < .56 else 0, -.8 if al else (.9 if m2 > .3 else .2))
        s.piece([(x-8, y-84), (x+8, y-84), (x+10, y-74), (x-10, y-74)], .8, 3, mat=LAI); s.creux(rond(x, y-88, 8, 7), .04, (1. if f % 2 else .6) if al else 0) if al else s.piece(rond(x, y-88, 8, 7), .5, 4, mat=CRA)
        # l'intérieur
        s.piece(rond(x, y+6, 38), .8, 6, mat=LAI); s.creux(rond(x, y+6, 31), .03, .0)
        if ouv > .15: s.lingot(x, y+12, '5', .98, 2, 13, 12)
        # les deux mains
        for k, q, m in ((-1, m1, LAI), (1, m2, CUV)):
            if q > .03: X_, Y_ = lerp(x+k*96, x+k*17, q), lerp(y-34, y+8, q); s.tube(courbe((x+k*104, y-46), (x+k*92, y-30), (X_+k*20, Y_-7), (X_, Y_)), [10, 9, 8], ton=.62, r=4, mat=m); [s.tube([(X_, Y_), (X_-k*8, Y_+j*6)], 4, ton=.85, r=2) for j in (-1, 1)]; s.plaque(x+k*80, y-52, '&mut', 1)
        # la porte
        w = lerp(33, 7, ouv); X_ = x-lerp(0, 40, ouv); s.piece(rond(X_, y+6, w, 33), .66, 8, mat=FER)
        if ouv < .4: a = T2*t*(t < .1)+T2*.5*max(0, .1-t); [s.tube([(X_-20*math.cos(a+q)*(1-ouv), y+6-20*math.sin(a+q)), (X_+20*math.cos(a+q)*(1-ouv), y+6+20*math.sin(a+q))], 4.4, ton=.8, r=2, mat=LAI) for q in (0, 1.05, 2.1)]; s.piece(rond(X_, y+6, 7*(1-ouv)+1, 7), .85, 4, mat=LAI)
        if al: s.ecran(x, y+34, 'panic!', 1, .98 if f % 2 else .7, mat=FER)
        s.gerbe(x, y+6, f, n, 28, 5, (-5, 5), (-4, 1), .45, .3, .57, 1., SOL); o.append(s.image())
    return o
def r_horloger():
    """L'Horloger 'static : son balancier bat, ses aiguilles non. Il regarde les petites montres s'arrêter."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 134, 4); q = lambda k, *P: [(cx+k*a, b) for a, b in P]
    # pieds : l'horloge est ouverte en bas
    for k in (-1, 1): s.piece(q(k, (38, 262), (78, 262), (80, sol-10), (42, sol-10)), .56, 9, mat=CUI); s.piece(q(k, (45, 272), (71, 272), (72, 322), (48, 322)), .7, 4, mat=CUI); s.piece(q(k, (36, sol), (39, sol-13), (84, sol-13), (92, sol)), .66, 5, mat=LAI)
    # caisse
    s.piece([(cx-74, 150), (cx+74, 150), (cx+80, 262), (cx-80, 262)], .58, 14, mat=CUI); s.piece([(cx-88, 254), (cx+88, 254), (cx+84, 270), (cx-84, 270)], .74, 5, mat=LAI); s.piece([(cx-82, 146), (cx+82, 146), (cx+78, 158), (cx-78, 158)], .74, 4, mat=LAI)
    s.piece([(cx-46, 186), (cx+46, 186), (cx+49, 250), (cx-49, 250)], .78, 4, mat=LAI)
    # chapeau et tête : le cadran
    s.piece(forme((cx-72, 60), (cx-52, 46), (cx-20, 51), (cx, 46), (cx+20, 51), (cx+52, 46), (cx+72, 60), (cx+60, 72), (cx-60, 72)), .62, 8, mat=CUI); [s.piece(rond(cx+k*62, 50, 7), .8, 5, mat=LAI) for k in (-1, 1)]
    s.piece(rond(cx, 104, 58, 54), .7, 9, mat=LAI); g = s.piece(rond(cx, 104, 48, 45), .82, 5, mat=GRE); [s.rivet(cx+53*math.cos(a), 104+49.5*math.sin(a), 1.8) for a in np.linspace(0, T2, 16, endpoint=False)]
    for i in range(12): a = T2*i/12; r0, r1 = (.78, .94) if i % 3 == 0 else (.84, .94); s.creux(s.trait([(cx+46*r0*math.cos(a), 104+43*r0*math.sin(a)), (cx+46*r1*math.cos(a), 104+43*r1*math.sin(a))], 4 if i % 3 == 0 else 2), .03)
    # la neige s'est posée sur lui
    for p in (forme((cx-68, 55), (cx-52, 45), (cx-24, 47), (cx-22, 51), (cx-50, 50)), forme((cx+16, 50), (cx+40, 45), (cx+60, 47), (cx+44, 51)), forme((cx-86, 148), (cx-74, 140), (cx-60, 144), (cx-58, 150)), forme((cx+56, 150), (cx+68, 141), (cx+86, 147), (cx+84, 151))): s.piece(p, 1., 4, mat=ARG, trait=.9, ombre=False)
    # bras
    for k, el, mn in ((-1, (-118, 196), (-120, 150)), (1, (116, 206), (112, 252))): s.tube([(cx+k*72, 168), (cx+el[0], el[1])], [22, 17], ton=.56, r=8, mat=CUI); s.piece(rond(cx+k*76, 167, 14), .72, 8, mat=LAI); s.tube([(cx+el[0], el[1]), (cx+mn[0], mn[1])], [15, 12], ton=.56, r=6, mat=CUI); s.piece(rond(cx+el[0], el[1], 10), .74, 6, mat=LAI)
    s.fixe(); o = []
    for f in range(N):
        s.rend(); ph = T2*f/N; b = math.sin(ph)
        # vitrine : balancier et poids chauds
        s.creux([(cx-41, 191), (cx+41, 191), (cx+43, 245), (cx-43, 245)], .04)
        for x, y, c in ((-31, 214, .95), (31, 228, .68)): s.tube([(cx+x, 191), (cx+x, y)], 1.4, ton=.8, r=1, mat=LAI); s.piece([(cx+x-5, y), (cx+x+5, y), (cx+x+5, y+13), (cx+x-5, y+13)], .8, 2, chaud=c)
        a = 20*b; T_ = tf(cx, 178, a); s.tube(T_((0, 12), (0, 46)), 2.6, ton=.9, r=1, mat=LAI); s.piece(T_(*rond(0, 52, 10)), .85, 6, mat=LAI); s.creux(T_(*rond(0, 52, 4)), .03, .9)
        s.ecran(cx, 172, "'static", 2, mat=LAI)
        # yeux : l'un porte la loupe
        for k in (-1, 1):
            r_ = 15 if k > 0 else 11; x, y = cx+k*19, 94; s.piece(rond(x, y, r_+4), .8, 5, mat=LAI); s.creux(rond(x, y, r_), .02)
            if f == 6: s.creux(s.trait([(x-r_*.7, y+1), (x+r_*.7, y+1)], 2.2), .02, .7)
            else: s.creux(rond(x, y, r_*.84), .03, .72); s.creux(rond(x, y, r_*.6), .03, 1.); s.creux(rond(x-3+1.5*b, y+3, 2.2, r_*.46), .01)
        s.tube([(cx+34, 82), (cx+50, 66)], 3.4, ton=.8, r=2, mat=LAI); s.piece(q(-1, (6, 80), (32, 74), (33, 79), (8, 87)), .5, 2, mat=CUI)
        # les aiguilles : sa moustache, à huit heures vingt, pour toujours
        for k in (-1, 1): s.piece([(cx, 108), (cx+k*16, 113), (cx+k*36, 125), (cx+k*17, 121), (cx, 116)], .16, 3, mat=ARD)
        s.piece(rond(cx, 112, 5.4), .8, 4, mat=LAI); s.creux(forme((cx-9, 126), (cx, 124), (cx+9, 126), (cx+5, 131), (cx-5, 131)), .03, .66)
        # dans sa main, une montre 'a ; elle ralentit
        X_, Y_ = cx-120, 150; w = 9*math.sin(ph); s.piece(forme((X_-11, Y_-10), (X_, Y_-15), (X_+12, Y_-9), (X_+10, Y_+7), (X_-9, Y_+7)), .72, 6, mat=GRE); s.chaine([(X_, Y_-12), (X_-2, Y_-30), (X_+2+w*.0, Y_-46)], .9, 5, 1.8, LAI) if False else s.chaine([(X_, Y_+6), (X_+w*.4, Y_+22), (X_+w, Y_+34)], .9, 5, 1.8, LAI); s.piece(rond(X_+w, Y_+49, 14), .8, 5, mat=LAI); s.creux(rond(X_+w, Y_+49, 10), .03, .97-.09*f); s.creux(s.trait([(X_+w, Y_+49), (X_+w+7*math.cos(f*.8), Y_+49+7*math.sin(f*.8))], 1.8), .01); s.plaque(X_-2, Y_-24, "'a", 1)
        # l'autre main : une clé de remontoir
        X_, Y_ = cx+112, 254; s.piece(forme((X_-10, Y_-9), (X_, Y_-12), (X_+11, Y_-7), (X_+9, Y_+9), (X_-8, Y_+9)), .72, 6, mat=GRE); s.tube([(X_, Y_+8), (X_+1, Y_+38)], 5, ton=.78, r=2, mat=LAI); [s.piece(rond(X_+1+k*9, Y_+44, 9, 7), .8, 4, mat=LAI) for k in (-1, 1)]; [s.creux(rond(X_+1+k*9, Y_+44, 4, 3), .03) for k in (-1, 1)]
        # les petites montres, par terre : elles s'éteignent l'une après l'autre
        for i, (x, y) in enumerate(((36, sol-9), (62, sol-8), (262, sol-9), (288, sol-8))): c = 1-(((f/N)+i*.25) % 1)*.9; s.piece(rond(x, y, 11, 10), .8, 4, mat=LAI); s.creux(rond(x, y, 7.4, 6.6), .06, c if c > .34 else 0); s.creux(s.trait([(x, y), (x+3, y-4)], 1.6), .01) if c > .34 else s.piece(s.trait([(x, y), (x+3, y-4)], 1.6), 1., 1, ombre=False)
        im, al = s.image(1.2, .95); al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); al[:, :10] = 0; al[:, 314:] = 0; o.append((im, al))
    return o
def m_boss7():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; b = math.sin(T2*f/4); s.ombre(x, 26, 4)
        for k in (-1, 1): s.piece([(x+k*7, y-14), (x+k*16, y-14), (x+k*17, y), (x+k*8, y)], .6, 3, mat=CUI); s.tube([(x+k*14, y-36), (x+k*25, y-28), (x+k*26, y-(42 if k < 0 else 14))], 5, ton=.6, r=2.5, mat=CUI)
        s.piece([(x-15, y-42), (x+15, y-42), (x+17, y-12), (x-17, y-12)], .6, 5, mat=CUI); s.piece([(x-9, y-35), (x+9, y-35), (x+10, y-15), (x-10, y-15)], .8, 2, mat=LAI); s.creux([(x-7, y-33), (x+7, y-33), (x+8, y-17), (x-8, y-17)], .04); s.tube([(x, y-34), (x+3*b, y-24)], 1.4, ton=.9, r=1, mat=LAI); s.creux(rond(x+3*b, y-22, 2.6), .03, .95)
        s.piece([(x-17, y-67), (x, y-75), (x+17, y-67), (x+14, y-62), (x-14, y-62)], .66, 3, mat=CUI); s.piece(rond(x, y-54, 14), .75, 3, mat=LAI); s.piece(rond(x, y-54, 11), .9, 2, mat=GRE); [s.creux(rond(x+k*4.6, y-56, 3), .02, 1.) for k in (-1, 1)]; [s.creux(s.trait([(x, y-51), (x+k*7, y-48)], [2.4, 1]), .03) for k in (-1, 1)]; s.piece([(x-13, y-70), (x, y-76), (x+9, y-72), (x, y-73)], 1., 2, mat=ARG); s.piece(rond(x-26, y-34, 4), .8, 2, mat=LAI); s.creux(rond(x-26, y-34, 2.4), .03, .9-.12*f); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0: s.piece(rond(x, y-12, 12), .72, 4, mat=LAI); s.piece(rond(x, y-12, 9), .9, 3, mat=GRE); s.creux(s.trait([(x, y-12), (x, y-19)], 1.8), .03); s.creux(s.trait([(x, y-12), (x+5, y-10)], 1.8), .03); s.piece([(x-3, y-28), (x+3, y-28), (x+3, y-23), (x-3, y-23)], .8, 2, mat=LAI)
        elif v == 1: s.piece([(x-8, y), (x+8, y), (x+8, y-3), (x-8, y-3)], .7, 1.5, mat=CUI); s.piece([(x-8, y-24), (x+8, y-24), (x+8, y-21), (x-8, y-21)], .7, 1.5, mat=CUI); s.piece([(x-6, y-21), (x+6, y-21), (x+1.5, y-12), (x+6, y-3), (x-6, y-3), (x-1.5, y-12)], .7, 2, mat=ARG); s.creux([(x-4, y-3), (x+4, y-3), (x, y-8)], .03, .85); s.creux([(x-3, y-18), (x+3, y-18), (x, y-13)], .03, .95)
        elif v == 2: s.piece(forme((x-16, y), (x-10, y-8), (x, y-12), (x+9, y-7), (x+16, y)), .85, 6, mat=ARG, trait=.8); s.tube([(x+2, y-8), (x+5, y-24)], 2.4, ton=.6, r=1.5, mat=CUI)   # congère
        else: s.piece([(x-6, y), (x-4, y-4), (x+4, y-4), (x+6, y)], .66, 2); s.tube([(x, y-3), (x, y-28)], 2.6, ton=.55, r=1.5); s.piece([(x-6, y-40), (x+6, y-40), (x+5, y-27), (x-5, y-27)], .7, 2, mat=LAI); s.creux([(x-3.6, y-38), (x+3.6, y-38), (x+3, y-29), (x-3, y-29)], .03, .86); s.piece([(x-8, y-40), (x, y-46), (x+8, y-40)], .95, 2, mat=ARG)
        return [s.image()]
    return g
def d_horloge():
    """Derrière le grand cadran : la lune éclaire les chiffres à l'envers, la neige tombe dehors, trois poids descendent."""
    s = decor(ARG, .22); r = random.Random(6); hz = 296; s.lune[:] = .02; ox, oy, R0 = 206, 122, 84
    for j, y in enumerate(range(0, hz, 18)):
        x = -(j % 2)*17
        while x < W: w = r.randint(28, 40); s.piece(rect(x+.6, y+.6, x+w-.6, y+17.4), .24+r.random()*.10, 4, loin=.75, mat=ARG, ombre=False, trait=.6); x += w
    # le cadran
    s.piece(rond(ox, oy, R0+13), .5, 6, loin=.6, mat=ARG); s.piece(rond(ox, oy, R0+6), .5, 4, loin=.6, mat=LAI); m = np.hypot(X-ox, Y-oy) < R0; astre(s, m, ox-20, oy-18, 26, 9, .22, .30); ciel = m.copy(); verre = s.lune.copy()
    fer = []
    for i in range(12):
        a = T2*i/12; c, d = math.cos(a), math.sin(a)
        for e in ((-3, 3) if i % 3 == 0 else (0,)): fer.append(([(ox+c*u-d*e, oy+d*u+c*e) for u in (R0-20, R0-6)], 3))
        fer.append(([(ox+c*(R0-24), oy+d*(R0-24)), (ox+c*(R0+2), oy+d*(R0+2))], 1) if i % 3 else ([(ox, oy), (ox+c*R0, oy+d*R0)], 1.6))
    s.piece(rect(-4, 18, W+4, 30), .42, 4, loin=.55, mat=CUI)
    for x in (100, 344, 596): s.piece(rect(x-8, 0, x+8, hz), .44, 4, loin=.45, mat=CUI)
    for x0, x1 in ((344, 470), (596, 470)): s.tube([(x0, 240), (x1, 40)], 11, ton=.38, r=5, loin=.5, mat=CUI)
    s.piece(rect(92, 244, W+4, 254), .46, 4, loin=.4, mat=CUI)
    # la neige entre par les fentes
    for x, w in ((206, 70), (420, 60), (540, 80)): s.piece(forme((x-w, 245), (x-w*.5, 240), (x, 237), (x+w*.5, 241), (x+w, 245)), .9, 3, loin=.2, mat=ARG, trait=.8, ombre=False)
    # brasero
    [s.tube([(42+k*22, 262), (42+k*34, hz+6)], 5, ton=.55, r=3) for k in (-1, 0, 1)]; s.piece([(4, 244), (80, 244), (66, 270), (18, 270)], .6, 9); s.piece([(0, 239), (84, 239), (82, 248), (2, 248)], .78, 3, mat=LAI)
    dallage(s, r, hz+2, ARG, 9, 4, 4.6, .36, False); s.piece(rect(-4, hz-5, W+4, hz+3), .5, 3, loin=.1, mat=CUI)
    for x, w, y in ((330, 46, 304), (452, 60, 312), (590, 60, 302)): s.piece(forme((x-w, y), (x-w*.4, y-6), (x+w*.2, y-8), (x+w*.7, y-4), (x+w, y), (x+w*.3, y+4), (x-w*.5, y+3)), .85, 6, mat=ARG, trait=.8)
    s.fixe(); o = []; flo = [(r.uniform(ox-R0, ox+R0), r.random(), r.choice((1, 1, 2)), r.randint(1, 2)) for _ in range(90)]
    for f in range(6):
        s.rend(); ph = T2*f/6; u = f/6
        for x, a, t, v in flo:
            y = oy-R0+((a+u*v/2.) % 1 if v == 2 else (a+u) % 1)*2*R0; X_ = int(x+4*math.sin(y/14+a*9)); Y_ = int(y)
            if math.hypot(X_-ox, Y_-oy) < R0-3: s.lune[Y_:Y_+t, X_:X_+t] = 1.15; s.ton[Y_:Y_+t, X_:X_+t] = 1
        for p, w in fer: g = s.trait(p, w); s.creux(g, .06)
        # aiguilles : elles sautent, et reviennent
        a = math.radians(-60+(3 if f in (1, 2) else 0)); s.piece(s.trait([(ox, oy), (ox+66*math.cos(a), oy+66*math.sin(a))], [7, 3]), .12, 2, mat=ARD); s.piece(s.trait([(ox, oy), (ox+40*math.cos(2.6), oy+40*math.sin(2.6))], [8, 4]), .12, 2, mat=ARD); s.piece(rond(ox, oy, 8), .6, 5, mat=LAI)
        # le balancier
        a = 9*math.sin(ph); T_ = tf(316, 22, a); s.tube(T_((0, 0), (0, 190)), 3.4, ton=.6, r=2, mat=LAI, loin=.1); s.piece(T_(*rond(0, 200, 18)), .72, 9, mat=LAI); s.piece(T_(*rond(0, 200, 9)), .85, 5, mat=LAI)
        # trois poids, trois durées
        for i, (x, y, c) in enumerate(((16, 70, .99), (44, 104, .68), (72, 138, 0))): y += 1.5*math.sin(ph+i); s.chaine([(x, 26), (x, y)], .7, 5, 1.8, LAI); s.piece([(x-10, y), (x+10, y), (x+10, y+38), (x-10, y+38)], .7, 5, chaud=c); s.piece([(x-11, y-4), (x+11, y-4), (x+9, y+3), (x-9, y+3)], .8, 2, mat=LAI)
        s.flammes(42, 243, 34, 46, ph); s.gerbe(42, 222, f, 6, 10, 4, (-1.6, 1.8), (-5, -1), .2, .9, None, .95); im, _ = s.image(1.25, .86); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_duree', 'r_taille', 'r_cycle', 'r_refcell')}
G.update({'r_horloger': (r_horloger, 7, 1), 'm-boss7': (m_boss7, 5, 0), 'm-cor7': (corniche(1, CUI), 1, 0), 'd-horloge': (d_horloge, 7, 0)})
G.update({f'm7-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-horloge': (0, W, 0, H)}
