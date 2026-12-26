"""Rust, zone 1 : la Cour du Forgeron. Chaque bête rejoue son erreur ; ses yeux sont des trous sur la braise."""
from outils_rs import *
SOL = 300
def pattes(s, L, ton=.55, mat=FER):
    """Petites pattes de fonte : (hanche, pied)."""
    for (x, y), (u, v) in L: k = 1 if u >= x else -1; s.tube([(x, y), ((x+u)/2+k*3, (y+v)/2-1), (u, v-4)], [14, 10, 9], ton=ton, r=5, mat=mat); s.piece([(u-10, v), (u-7, v-8), (u+7, v-8), (u+13 if k > 0 else u+10, v)], ton+.1, 3, mat=mat)
def clair(s, g):
    """Un mot froid qui doit se lire : la lune tombe droit dessus."""
    m, y0, x0 = g; s.lune[y0:y0+m.shape[0], x0:x0+m.shape[1]][m] = .5
def r_macro():
    """Soufflet Muet : il gonfle, il pousse… le « ! » tombe du bec et refroidit. Il ne reste que de l'air."""
    o = []; n = 12
    for f in range(n):
        s = Bete(.86); t = f/n; gonfle = doux(t/.42)*(1-doux((t-.46)/.14)); th = 13+30*gonfle; hx_, hy_ = 352, 236-3*gonfle
        s.ombre(330, 62); pattes(s, [((304, 250), (292, SOL)), ((350, 250), (358, SOL))])
        bas = tf(hx_, hy_+6, -9); haut = tf(hx_, hy_-6, th)
        # cuir plissé, entre les deux planches
        A, B = bas((-100, 0))[0], haut((-100, 0))[0]; plis = 5; bord_ = []
        for i in range(plis*2+1): u = i/(plis*2); r_ = 100+(9 if i % 2 else -3)*(1.1-.5*gonfle); a = math.radians(lerp(-9, th, u)); bord_.append((hx_-r_*math.cos(a), lerp(hy_+6, hy_-6, u)-r_*math.sin(a)))
        s.piece([(hx_, hy_+6)]+bord_+[(hx_, hy_-6)], .62, 14, mat=CUI)
        for i in range(1, plis*2): s.creux(s.trait([(hx_-8, hy_), bord_[i]], .6, 1.8 if i % 2 == 0 else 1.), .12 if i % 2 == 0 else .9)
        # planches et clous
        for T_, q in ((bas, 1), (haut, -1)):
            s.piece(T_((6, -5), (-104, -5), (-112, -3), (-112, 3), (-104, 5), (6, 5)), .62, 4, mat=LAI); s.tube(T_((-110, 0), (-126, 0)), 6, 5, ton=.6, r=3, mat=CUI); s.piece(T_(*rond(-128, 0, 5)), .8, 3, mat=LAI)
            for x in range(-98, 0, 14): s.rivet(*T_((x, 0))[0], 1.5, .95, LAI)
        # tête : bloc de fonte, long bec
        rec = 5*(1-doux((t-.46)/.08)) if .44 < t < .6 else 0
        s.tube([(368, hy_+2), (398, hy_), (424-rec, hy_-4)], [26, 17, 11], ton=.6, r=7); [s.tube([(x, hy_-w), (x, hy_+w)], 4, ton=.75, r=2, mat=LAI) for x, w in ((390, 9), (404, 7))]
        s.piece(tf(428-rec, hy_-4, -5)((-4, -9), (3, -11), (3, 11), (-4, 9)), .78, 3, mat=LAI); s.creux(tf(431-rec, hy_-4)((-1, -7), (1, -7), (1, 7), (-1, 7)), .02, .5 if .44 < t < .6 else 0)
        s.piece(forme((342, hy_-20), (364, hy_-28), (386, hy_-16), (386, hy_+14), (366, hy_+23), (344, hy_+17)), .62, 12); [s.rivet(x, y+hy_, 1.8) for x, y in ((350, 13), (376, 14))]
        g_ = .1 if t > .6 else -.45; b_ = .9 if t > .6 else .1; s.oeil(357, hy_-6, 8, -1, f in (6, 7), .6, b_, g_); s.oeil(377, hy_-7, 6.5, 1, f in (6, 7), .6, b_, g_)
        # le point d'exclamation : craché, tombé, froid
        if t >= .5:
            u = (t-.5)/.32; x = 440+min(u, 1.25)*15; y = hy_-6+min(1, u)**2*(SOL-13-hy_+6); s.glyphe(x, y if u < 1 else SOL-13, '!', 3, max(0, 1.05-1.0*u) if u < .75 else 0, .8)
        s.gerbe(436, hy_-4, f, n, 9, 5, (1, 3.4), (-1.6, .6), .16, .3, .48, .8); o.append(s.image())
    return o
def r_type():
    """Balance Faussée : `i32` d'un côté, `f64` de l'autre. Le fléau ne se pose jamais."""
    o = []
    for f in range(N):
        s = Bete(.9); ph = T2*f/N; a = 7*math.sin(ph)+3*math.sin(2*ph+.6); x, y = 320, 196; s.ombre(x, 52)
        s.piece([(x-40, SOL), (x-32, SOL-9), (x+32, SOL-9), (x+40, SOL)], .6, 5, mat=LAI); [s.piece([(x+k*46, SOL), (x+k*28, SOL), (x+k*30, SOL-7), (x+k*40, SOL-7)], .7, 3, mat=LAI) for k in (-1, 1)]
        s.tube([(x, SOL-8), (x, y)], [17, 9], ton=.62, r=6, mat=LAI); [s.piece([(x-w, v), (x+w, v), (x+w, v+5), (x-w, v+5)], .8, 2, mat=LAI) for w, v in ((11, 274), (8, 250))]
        T_ = tf(x, y, a); s.piece(T_((-76, -3), (-40, -7), (0, -8), (40, -7), (76, -3), (76, 3), (40, 4), (0, 6), (-40, 4), (-76, 3)), .72, 4, mat=LAI)
        for k, mot, ch in ((-1, 'i32', 0), (1, 'f64', .7)):
            (px, py), = T_((k*73, 0)); s.piece(rond(px, py, 5), .85, 3, mat=LAI); qy = py+48; w = 25
            sw = 2.5*math.sin(ph+k)
            for u in (-1, 1): s.chaine([(px, py+4), (px+sw+u*w*.85, qy)], .75, pas=4.4, r=1.3, mat=LAI)
            # plateau et lingot, chacun dans sa matière
            if k < 0: s.piece([(px+sw-17, qy), (px+sw-14, qy-20), (px+sw+14, qy-20), (px+sw+17, qy)], .66, 4); q = s.creux([(px+sw-14, qy-17), (px+sw+14, qy-17), (px+sw+15, qy-3), (px+sw-15, qy-3)], .08); clair(s, s.grave(px+sw, qy-9, mot, 1, ton=1., relief=False))
            else: s.piece(forme((px+sw-18, qy), (px+sw-17, qy-13), (px+sw, qy-23), (px+sw+17, qy-13), (px+sw+18, qy)), .6, 6, chaud=ch); s.grave(px+sw, qy-9, mot, 1, relief=False)
            s.piece([(px+sw-w-3, qy), (px+sw+w+3, qy), (px+sw+w-6, qy+8), (px+sw-w+6, qy+8)], .8, 3, mat=LAI)
        # tête : le cadran, avec « ≠ » pour bouche
        s.piece(rond(x, y-6, 31), .72, 7, mat=LAI); s.piece(rond(x, y-6, 25), .42, 3); [s.rivet(x+28*math.cos(T2*i/8+.39), y-6+28*math.sin(T2*i/8+.39), 1.4, .95, LAI) for i in range(8)]
        d = -a/10; s.oeil(x-12, y-12, 5.5, -1, f == 5, d, .2, .8); s.oeil(x+10, y-14, 9, 1, f == 5, d, .2, None)
        for v in (4, 10): s.creux([(x-10, y+v-1.4), (x+10, y+v-1.4), (x+10, y+v+1.4), (x-10, y+v+1.4)], .02, .9)
        s.creux(s.trait([(x-5, y+14), (x+5, y)], 2.6), .02, .9)
        n_ = tf(x, y-34, -a*2.4); s.piece(n_((-3, 0), (3, 0), (0, -20)), .9, 2, mat=CUV); s.piece(rond(x, y-34, 5), .85, 3, mat=LAI); o.append(s.image())
    return o
def r_immut():
    """Cadenas Trempé : on lui lance un 1, son 0 ne bouge pas."""
    o = []; n = 12
    for f in range(n):
        t = f/n; coup = .42; s = Bete(.92); x = 312; e = max(0, 1-abs(t-coup-.03)/.07); y = 238+2*e; dx = -4*e
        x += dx; s.ombre(x, 48); pattes(s, [((x-26, 270), (x-32, SOL)), ((x+26, 270), (x+32, SOL))])
        arc = courbe((x-26, y-28), (x-27, y-62), (x-14, y-80), (x, y-84), (x+14, y-80), (x+27, y-62), (x+26, y-28)); s.tube(arc, 15, ton=.72, r=7); s.tube(arc[3:-3], 2, ton=1., r=2, trait=1, ombre=False, rouille=0)
        for k in (-1, 1): s.piece([(x+k*26-11, y-40), (x+k*26+11, y-40), (x+k*26+11, y-32), (x+k*26-11, y-32)], .8, 3, mat=LAI)
        s.piece(forme((x-48, y-34), (x, y-39), (x+48, y-34), (x+52, y), (x+45, y+35), (x, y+42), (x-45, y+35), (x-52, y), n=6), .6, 14); s.piece([(x-43, y-31), (x+43, y-31), (x+43, y-25), (x-43, y-25)], .72, 2)
        [s.rivet(x+a, y+b, 2.2) for a, b in ((-42, -18), (42, -18), (-39, 27), (39, 27))]
        for k in (-1, 1): s.oeil(x+k*20, y-10, 8.5, k, f in (5, 6), .7 if t < coup else .2, -.1, .6)
        # la plaque : x = 0, gravée une fois pour toutes
        s.piece([(x-29, y+8), (x+29, y+8), (x+29, y+31), (x-29, y+31)], .86, 3, mat=LAI); s.grave(x, y+20, 'x=0', 2, relief=False)
        X1, Y1 = 312+43, 250
        if t < coup: u = t/coup; s.glyphe(lerp(424, X1, u), lerp(205, Y1, u*u), '1', 3, 1.)
        else: u = (t-coup)/(1-coup); s.glyphe(X1+62*u, Y1-46*math.sin(min(1, u*1.25)*math.pi)*(1-u*.3)+min(1, u*1.1)*34, '1', 3, max(0, .95-1.25*u), .8)
        s.gerbe(X1-4, Y1, f, n, 16, 3, (-1.5, 4), (-4.2, 1), .4, .4, coup, 1.); o.append(s.image())
    return o
def r_boucle():
    """Meule Sans Fin : elle tourne, elle use sa lame jusqu'au manche, elle recommence. `break` pend, oublié."""
    o = []; n = 12
    for f in range(n):
        t = f/n; s = Bete(.86); x, y, R0 = 316, 226, 50; s.ombre(x+6, 78)
        # tréteau, derrière puis devant
        for k in (-1, 1): s.tube([(x+k*4, y), (x+k*50, SOL-3)], 9, 10, ton=.4, r=4, loin=.3)
        s.piece(rond(x, y, R0), .66, 7, mat=GRE); s.creux(rond(x, y, R0-9), .30); s.piece(rond(x, y, R0-10), .6, 5, mat=GRE)
        for i in range(8):   # entailles : un huitième de tour par cycle
            a = T2*(i+t*2)/8; c, d = math.cos(a), math.sin(a); s.creux(s.trait([(x+c*(R0-1), y+d*(R0-1)), (x+c*(R0-8), y+d*(R0-8))], 3), .08)
            if i % 2 == 0: s.creux(s.trait([(x+c*30, y+d*30), (x+c*18, y+d*18)], 3), .12)
        # l'arête chauffe là où la lame touche
        for i in range(12): a = math.radians(-22+i*8); s.creux(s.trait([(x+math.cos(a)*(R0-1), y+math.sin(a)*(R0-1)), (x+math.cos(a+.14)*(R0-1), y+math.sin(a+.14)*(R0-1))], 3.4-.2*i), .1, .98-.055*i)
        for k in (-1, 1): s.tube([(x, y+4), (x+k*40, SOL-3)], 9, 11, ton=.62, r=4); s.piece([(x+k*30, SOL), (x+k*32, SOL-7), (x+k*46, SOL-7), (x+k*52, SOL)], .7, 3)
        s.tube([(x-24, 272), (x+24, 272)], 6, ton=.6, r=3); s.piece(rond(x, y, 10), .85, 5, mat=LAI); s.rivet(x, y, 3)
        # capot : le crâne, les yeux, la mèche
        cap = [(x+math.cos(math.radians(a))*r_, y+math.sin(math.radians(a))*r_) for r_, L in ((R0+13, range(-172, -31, 8)), (R0+2, range(-36, -173, -8))) for a in L]; s.piece(cap, .6, 6); [s.rivet(x+math.cos(math.radians(a))*(R0+7.5), y+math.sin(math.radians(a))*(R0+7.5), 1.7) for a in (-160, -140, -40)]
        s.piece(forme((x-30, y-50), (x-22, y-76), (x+4, y-84), (x+30, y-74), (x+38, y-46), (x+22, y-38), (x-16, y-38)), .62, 11)
        for k, X_ in ((-1, x-9), (1, x+17)): s.oeil(X_, y-60, 9.5 if k < 0 else 7.5, k, False, math.cos(T2*t), math.sin(T2*t), None)
        s.dents(x+5, y-46, 17, 9, 5, .55, False)
        # la main et la lame qui raccourcit
        l = lerp(46, 7, min(1, t*1.12)); bx = x+R0+1; by = y+1
        s.tube([(x+R0+66, 262), (x+R0+70, 240), (bx+l+14, by-1)], [11, 10, 8], ton=.6, r=4); s.piece([(x+R0+52, SOL), (x+R0+58, 262), (x+R0+74, 262), (x+R0+82, SOL)], .6, 6); s.piece(rond(x+R0+66, 260, 8), .7, 5, mat=LAI)
        s.piece([(bx, by-2), (bx+l, by-6), (bx+l, by+5), (bx+4, by+3)], .95, 3, rouille=.03); s.creux([(bx, by-2), (bx+min(l, 14), by-3), (bx+min(l, 14), by+4), (bx+3, by+3)], .1, .86); s.piece([(bx+l-2, by-8), (bx+l+17, by-8), (bx+l+17, by+7), (bx+l-2, by+7)], .66, 4, mat=CUI)
        # break : l'étiquette que personne ne tire
        w = 1.5*math.sin(T2*t); s.chaine([(x-46, 246), (x-50+w, 262)], .7, pas=4, r=1.4); s.piece([(x-76+w, 262), (x-26+w, 262), (x-26+w, 278), (x-76+w, 278)], .8, 2, mat=LAI); s.grave(x-51+w, 270, 'break', 1, relief=False)
        s.gerbe(bx-2, by+2, f, n, 110, 8, (.3, 5.2), (.6, 7.), .5, .7, None, 1.05, SOL); s.gerbe(bx, by, f, n, 34, 4, (.4, 5), (-5, 0), .55, .6, None, 1.05, SOL); o.append(s.image())
    return o
def r_semi():
    """Robinet Point-Virgule : 42 arrive, le « ; » ferme, il ne tombe que ()."""
    o = []; n = 12
    for f in range(n):
        t = f/n; s = Bete(.94); x, y = 300, 226; ferme = doux((t-.34)/.1)*(1-doux((t-.9)/.1)); e = 2*max(0, 1-abs(t-.46)/.08)
        s.ombre(x+6, 48); s.tube([(x, SOL-19), (x, y+20)], 32, 34, ton=.58, r=12, mat=CUV);
        s.piece([(x-34, SOL), (x-30, SOL-9), (x+30, SOL-9), (x+34, SOL)], .66, 4, mat=CUV); [s.rivet(x+a, SOL-4, 1.8, .9, LAI) for a in (-24, -8, 8, 24)]
        s.piece([(x-21, 276), (x+21, 276), (x+21, 284), (x-21, 284)], .75, 3, mat=LAI)
        # coude et bec
        c = courbe((x+20, y-4), (x+56, y-10), (x+80, y+4), (x+83, y+22)); s.tube(c, [31, 28, 24, 23], ton=.6, r=11, mat=CUV); s.piece([(x+68, y+20), (x+98, y+20), (x+98, y+29), (x+68, y+29)], .78, 3, mat=LAI)
        s.piece(tf(x+44, y-8, -6)((-4, -18), (4, -18), (4, 18), (-4, 18)), .78, 3, mat=LAI)
        s.creux(s.trait([(x+73, y+30), (x+93, y+30)], 2.5), .02)
        # la chaleur du 42 avance dans le tuyau, puis bute
        for i, q in enumerate(c[8:-3:4]):
            u = max(0, 1-abs(t*5.2-.6-i*.42)/.9)*(1-ferme)
            s.creux(rond(*q, 3.4), .04, .5+.5*u if u > .05 else .0)
        # corps : la panse, la fenêtre et sa valeur
        s.piece(rond(x, y, 41, 39), .6, 17, mat=CUV); [s.rivet(x+36*math.cos(a), y+34*math.sin(a), 1.7, .9, LAI) for a in (2.2, 2.7, 3.2, 3.7, 5.6)]
        s.piece([(x-24, y+4), (x+24, y+4), (x+24, y+30), (x-24, y+30)], .8, 3, mat=LAI); s.creux([(x-20, y+8), (x+20, y+8), (x+20, y+26), (x-20, y+26)], .02, .52); s.grave(x, y+17, '42', 2, 1. if t < .4 or t > .9 else .86, relief=False)
        for k in (-1, 1): s.oeil(x+k*15, y-12, 9, k, f == 8, .5, .1+.6*ferme, 0, paupiere=.34)
        # le volant : un tour quand il ferme
        s.tube([(x, y-36), (x, y-52)], 9, ton=.65, r=4, mat=LAI); a = T2*.75*ferme; s.piece(rond(x, y-54, 27, 8), .8, 3); s.creux(rond(x, y-54, 20, 4.6), .04); [s.tube([(x-24*math.cos(a+q), y-54-6*math.sin(a+q)), (x+24*math.cos(a+q), y-54+6*math.sin(a+q))], 3.4, ton=.78, r=2) for q in (.4, 1.97)]; s.piece(rond(x+24*math.cos(a+.4), y-55+6*math.sin(a+.4), 3.6), .95, 3, mat=LAI); s.piece(rond(x, y-55, 5), .9, 3, mat=LAI)
        # la vanne en point-virgule, sur le bec
        yy = y-34+8*ferme+e; s.tube([(x+80, y-2), (x+80, yy)], 6, ton=.7, r=3, mat=LAI); s.piece([(x+64, yy-30), (x+96, yy-30), (x+96, yy+2), (x+64, yy+2)], .5, 3); s.creux([(x+68, yy-26), (x+92, yy-26), (x+92, yy-2), (x+68, yy-2)], .06); clair(s, s.grave(x+80, yy-14, ';', 3, .95 if ferme > .3 else 0, 1. if ferme <= .3 else .03, relief=False))
        # ce qui sort : un moule vide
        if .5 <= t: u = (t-.5)/.34; s.glyphe(x+83, min(SOL-9, y+40+u*u*(SOL-9-y-40)), '()', 2, 0, .9)
        s.gerbe(x+83, y+32, f, n, 6, 9, (-1, 1), (.5, 2), .3, .22, .4, .75); o.append(s.image())
    return o
def r_match():
    """Trieuse Trouée : deux goulottes pour trois sortes de lingots. Le 3 tombe à côté."""
    o = []; n = 12
    for f in range(n):
        t = f/n; s = Bete(.88); x, y = 316, 200; tr = 1.2*math.sin(T2*t*2); s.ombre(x-10, 74)
        # goulottes 1 et 2, avec leur bac ; la troisième est arrachée
        for X_, m, T1 in ((x-52, '1', 0), (x+2, '2', .33)):
            s.tube(courbe((x+(X_-x)*.35, y+32), (X_, y+54), (X_, y+74)), [20, 18, 17], ton=.56, r=7); s.piece([(X_-12, y+66), (X_+12, y+66), (X_+12, y+72), (X_-12, y+72)], .75, 3, mat=LAI)
            u = (t-T1) % 1; ch = max(0, 1-abs(u-.3)/.16); s.creux([(X_-5, y+52), (X_+5, y+52), (X_+5, y+62), (X_-5, y+62)], .03, .95*ch if ch > .3 else 0)
            s.piece([(X_-22, y+78), (X_+22, y+78), (X_+18, SOL), (X_-18, SOL)], .6, 4, mat=LAI); s.creux([(X_-18, y+78), (X_+18, y+78), (X_+17, y+82), (X_-17, y+82)], .03, .5+.4*max(0, 1-abs(u-.5)/.2)); s.grave(X_, y+91, m, 1)
        Z = [(x+20, y+30), (x+44, y+40), (x+53, y+50)]; s.tube(Z, [22, 20, 19], ton=.52, r=7); s.piece([(x+43, y+43), (x+66, y+47), (x+61, y+57), (x+56, y+50), (x+52, y+59), (x+47, y+51), (x+41, y+56)], .5, 3); s.creux(rond(x+54, y+53, 6, 3), .02)
        # trémie : la tête
        s.piece([(x-58+tr, y-50), (x+58+tr, y-50), (x+34, y+28), (x+26, y+38), (x-26, y+38), (x-34, y+28)], .6, 15); s.piece([(x-64+tr, y-57), (x+64+tr, y-57), (x+62+tr, y-47), (x-62+tr, y-47)], .76, 4, mat=LAI); s.creux([(x-55+tr, y-57), (x+55+tr, y-57), (x+53+tr, y-54), (x-53+tr, y-54)], .02)
        s.piece([(x-36, y+20), (x+36, y+20), (x+33, y+27), (x-33, y+27)], .74, 3, mat=LAI); [s.rivet(x+a, y+23.5, 1.5, .95, LAI) for a in (-28, -14, 0, 14, 28)]; [s.rivet(x+k*a, b, 1.8) for k in (-1, 1) for a, b in ((47, y-38), (41, y-16), (35, y+6))]
        for k in (-1, 1): s.oeil(x+k*19+tr*.6, y-22, 10 if k < 0 else 8, k, f == 7, .8 if .5 < t < .95 else 0, .7 if .5 < t < .95 else .1, .7 if k < 0 else -.2)
        s.dents(x, y-2, 23, 15, 6, .7)
        # les lingots : 1, 2, et le 3 qui n'a pas de bras
        for i, m in enumerate('123'):
            u = (t-i*.33+.12) % 1
            if u < .2: s.glyphe(x+(-22, 2, 24)[i]+tr, y-86+u*140, m, 2, .95)
        u = (t-.80) % 1
        if u < .3: v = u/.3; s.glyphe(x+58+v*14, y+58+v*v*(SOL-10-y-58), '3', 2, 1.)
        elif u < .75: s.glyphe(x+73, SOL-8, '3', 2, max(0, .95-(u-.3)*2.6), .75)
        s.gerbe(x+72, SOL-3, f, n, 18, 6, (-3, 3.4), (-4.5, -1), .5, .4, (.80+.3) % 1, 1., SOL); s.piece([(x+34, SOL), (x+36, SOL-3), (x+50, SOL-2), (x+52, SOL)], .5, 2); o.append(s.image())
    return o
def r_enclume():
    """L'Enclume Immuable : on verse du métal neuf sur elle ; il coule, il tombe, et `x` vaut toujours 5."""
    s = Bete(1, sol=342); cx, sol = 162, 342; r = random.Random(2)
    s.ombre(cx, 128, 9)
    # la potence qui porte la poche, plantée derrière elle
    s.tube([(238, sol-4), (238, 60)], 9, ton=.4, r=4, loin=.3); s.tube([(238, 92), (206, 62)], 6, ton=.4, r=3, loin=.3); s.piece([(84, 56), (246, 56), (246, 65), (84, 65)], .55, 3, loin=.1); [s.rivet(x, 60.5, 1.5) for x in range(92, 244, 16)]
    # marteaux cassés, plantés autour
    for x, y, a, l in ((46, sol, -16, 44), (280, sol, 14, 50)):
        T_ = tf(x, y, a); s.piece(T_((-3, 0), (3, 0), (2.6, -l), (-2.6, -l)), .55, 3, mat=CUI); s.piece(T_((-15, -l-14), (15, -l-14), (17, -l-11), (17, -l+2), (-13, -l+4), (-16, -l)), .62, 6)
    # pied
    s.piece([(50, sol), (52, 322), (74, 306), (108, 292), (216, 292), (250, 306), (272, 322), (274, sol)], .54, 13, dur=True); s.piece([(46, sol), (48, 330), (276, 330), (278, sol)], .66, 5, dur=True); s.creux(forme((132, sol+2), (134, 328), (cx, 318), (190, 328), (192, sol+2)), .03); [s.rivet(x, 336, 2.4) for x in (58, 76, 98, 226, 248, 266)]
    # taille : le visage
    s.piece([(92, 168), (232, 168), (217, 190), (209, 214), (214, 256), (240, 300), (84, 300), (110, 256), (115, 214), (107, 190)], .56, 24, dur=True)
    for x, y, l in ((120, 268, 9), (204, 262, 11), (126, 226, 7), (198, 288, 8), (108, 290, 8)): s.creux(s.trait([(x, y), (x+l*.6, y+l*.5), (x+l, y+l*1.1)], 1.6, .6), .12)
    # table, corne et talon
    s.piece(courbe((86, 128), (56, 129), (30, 134), (13, 143))+courbe((13, 146), (40, 160), (64, 168), (86, 172)), .62, 13, dur=True); s.piece([(258, 126), (302, 128), (303, 142), (276, 152), (258, 164)], .6, 9, dur=True)
    s.piece([(80, 119), (264, 119), (268, 124), (268, 166), (258, 174), (90, 174), (78, 166), (76, 124)], .6, 9, dur=True); s.piece([(76, 118), (268, 118), (268, 125), (76, 125)], .82, 3, dur=True)
    s.creux([(91, 131), (253, 131), (253, 165), (91, 165)], .24); s.grave(cx+10, 149, 'let x = 5;', 2, .0, .98, False)
    [s.rivet(x, y, 2) for x in (84, 260) for y in (134, 162)]
    # chaînes : scellée au sol
    for k in (-1, 1): s.chaine([(cx+k*102, 170), (cx+k*122, 232), (cx+k*118, 318)], .7, 7, 3.); s.piece(rond(cx+k*118, 326, 7), .7, 4); s.creux(rond(cx+k*118, 326, 3), .03)
    s.chaine([(92, 282), (128, 292), (cx, 294), (196, 292), (232, 282)], .75, 7, 3.2)
    # la poche de coulée
    s.chaine([(97, 64), (92, 78)], .6, 6, 2.6); s.chaine([(126, 64), (131, 84)], .6, 6, 2.6); T_ = tf(111, 95, 16, .82); s.piece(T_((-27, -17), (27, -17), (20, 17), (-20, 17)), .56, 10, dur=True); s.piece(T_((-31, -20), (35, -20), (31, -13), (-29, -13)), .75, 3, dur=True); s.creux(T_((-25, -21), (30, -21), (29, -18), (-25, -18)), .03, 1.)
    s.creux(T_((-13, -4), (13, -4), (10, 8), (-10, 8)), .06, .42)
    lx, ly = T_((36, -17))[0]
    def pre(z):
        z.m[sol:sol+3, 6:314] = 1; z.m[:56] = np.where(z.m[:56] == 1, 1, 0)
        for x in (8, 34, 60, 264, 290, 310): z.m[sol-2:sol, x:x+3] = 4
        z.m[:, 5] = 4; z.m[:, 314] = 4
    def jets(l, i):
        l.jet(lx+1, ly+1, .95, .1, .12, 1.08, 17, 0, 400)
        if i % 3 == 0: l.jet(cx+4, 116, 0, -1.8, 3.6, 1., 4, 1, 40)
        if i % 5 == 0: l.jet(18, 146, 0, .2, .4, .95, 2, 1, 40); l.jet(302, 142, 0, .2, .4, .95, 2, 1, 40)
    s.simule(jets, 260, .0011, pre); o = []
    for f in range(N):
        [s.avance() for _ in range(2)]; ph = T2*f/N; clos = f == 6
        for k in (-1, 1):
            q = lambda *p: [(cx+k*a, b) for a, b in p]; s.creux(q((9, 214), (42, 194), (46, 212), (36, 226), (14, 226)), .02)
            if clos: s.creux(s.trait(q((14, 219), (40, 209)), 2), .02, .7)
            else: s.creux(q((13, 215), (39, 199), (42, 211), (33, 222), (16, 222)), .02, .74+.05*math.sin(ph)); s.creux(q((18, 215), (36, 204), (38, 211), (31, 219), (19, 219)), .02, 1.); px = k*27+2.4*math.cos(ph); s.creux(rond(cx+px, 212, 2.4, 9), .01)
        s.piece([(98, 184), (cx, 207), (226, 184), (228, 172), (96, 172)], .74, 7); s.creux(s.trait([(cx, 176), (cx, 200)], 2, 1), .1); [s.rivet(cx+k*a, b, 2.2) for k in (-1, 1) for a, b in ((22, 192), (46, 183))]
        s.dents(cx, 240+.8*math.sin(ph), 37, 27, 8, .68+.1*math.sin(ph)); s.t[176:284, 88:238] = s.t0[176:284, 88:238]; im, al = s.image(1.15, .95); al[:, :13] = 0; al[:, 311:] = 0; al[:55] = 0; al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); o.append((im, al))
    return o
# ------------------------------------------------------------------ personnages
def yeux_vrais(s, x, y, r, dx, dy, clos):
    """Un vivant a de vrais yeux : blancs."""
    s.piece(rond(x, y, r+2.4), .55, 4, mat=CRA)
    if clos: s.creux(s.trait([(x-r*.7, y+1), (x+r*.7, y+1)], 1.6), .03); return
    s.creux(rond(x, y, r), 1.)
    [(X_, Y_)] = s._pt([(x, y)]); m, y0, x0 = s.poly(rond(x, y, r)); S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]; s.lune[S][m] = .75; s.mat[S][m] = GRE; g = s.creux(rond(x+dx, y+dy, r*.42), .02); s.lune[g[1]:g[1]+g[0].shape[0], g[2]:g[2]+g[0].shape[1]][g[0]] = 0; s.lune[int(Y_+dy*s.k-1), int(X_+dx*s.k-1)] = 1; s.ton[int(Y_+dy*s.k-1), int(X_+dx*s.k-1)] = 1
def pince():
    """Maître Pince : il tape, il regarde, il refuse."""
    o = []
    for f in range(N):
        s = Bete(.84); t = f/N; ph = T2*t; b = math.sin(ph); x, y = 320, 246+b; coup = max(0, 1-abs(t-.5)/.14)
        for k in (-1, 1):
            for i in range(3): s.tube([(x+k*(30+i*7), y+20), (x+k*(52+i*7), y+16+i*4), (x+k*(56+i*8), SOL-2+i)], [9, 7, 4], ton=.5-.05*i, r=4, mat=CRA)
        # bras droit : la pince à feu et sa pièce, encore à lui
        s.tube(courbe((x+38, y+4), (x+58, y-2), (x+64, y-20)), [15, 12, 12], ton=.6, r=6, mat=CRA); s.piece(forme((x+54, y-18), (x+50, y-36), (x+62, y-50), (x+64, y-36), (x+69, y-36), (x+76, y-48), (x+80, y-30), (x+72, y-16)), .68, 8, mat=CRA)
        s.tube([(x+66, y-34), (x+70, y-62)], 3.5, ton=.7, r=2); s.tube([(x+69, y-34), (x+80, y-60)], 3.5, ton=.7, r=2); s.piece([(x+64, y-74), (x+86, y-72), (x+85, y-60), (x+63, y-62)], .7, 3, chaud=.97)
        # carapace et tablier
        s.piece(forme((x-54, y-4), (x-36, y-28), (x, y-36), (x+36, y-28), (x+54, y-4), (x+40, y+22), (x, y+32), (x-40, y+22)), .64, 17, mat=CRA); [s.piece(rond(x+a, y+c, r_), .82, 3, mat=CRA) for a, c, r_ in ((-34, -14, 4), (-22, -23, 3), (30, -18, 3.4), (40, -6, 2.6))]
        s.piece([(x-30, y+6), (x+30, y+6), (x+34, y+33), (x+20, y+42), (x-20, y+42), (x-34, y+33)], .6, 5, mat=CUI); s.piece([(x-33, y+3), (x+33, y+3), (x+33, y+9), (x-33, y+9)], .7, 3, mat=CUI); [s.rivet(x+a, y+6, 2, 1, LAI) for a in (-26, 26)]; s.piece([(x-13, y+19), (x+13, y+19), (x+11, y+33), (x-11, y+33)], .5, 3, mat=CUI)
        # la bouche, en moustache de limaille
        s.creux(forme((x-11, y-4), (x, y-6), (x+11, y-4), (x+7, y+2+(f % 3)), (x-7, y+2+(f % 3))), .03); [s.tube(courbe((x+k*2, y-8), (x+k*13, y-11), (x+k*24, y-4), (x+k*29, y-9)), [7, 8, 5, 2], ton=.95, r=3, mat=GRE) for k in (-1, 1)]
        for k in (-1, 1): s.tube([(x+k*15, y-30), (x+k*17, y-46)], 7, ton=.6, r=3, mat=CRA); yeux_vrais(s, x+k*17, y-52, 9, -2 if t < .5 else 2, 1.5, f == 6); s.tube([(x+k*7, y-62+k*(-2)), (x+k*28, y-66-k*2)], 5, 4, ton=.9, r=2, mat=GRE)
        # bras gauche : le marteau
        a = lerp(-2, 26, doux(coup)); ox, oy = x-62, y-6+5*coup; s.tube(courbe((x-42, y+4), (x-56, y+4), (ox, oy)), [15, 14, 14], ton=.6, r=6, mat=CRA); T_ = tf(ox, oy, a); s.tube(T_((0, 12), (0, -52)), 6, ton=.62, r=3, mat=CUI); s.piece(T_((-17, -68), (15, -68), (18, -64), (18, -52), (-14, -50), (-17, -54)), .72, 6); s.piece(T_((13, -69), (19, -69), (19, -50), (13, -50)), .85, 2)
        s.piece(tf(ox, oy, a+10)(*forme((-16, 10), (-20, -10), (-12, -28), (-5, -14), (5, -14), (14, -26), (19, -8), (13, 12))), .7, 9, mat=CRA); s.ombre(x, 84); o.append(s.image())
    return o
def escarbille():
    """Escarbille : une braise dans son seau à charbon. Tout ce qu'elle vend, elle ne l'a plus."""
    o = []
    for f in range(N):
        s = Bete(.93); ph = T2*f/N; x, y = 320, 246; b = 1.5*math.sin(ph); fl = lambda i, a=4: a*math.sin(ph*(1+i % 2)+i*1.9)
        # l'anse, derrière
        s.tube(courbe((x-46, y-6), (x-40, y-60), (x, y-84), (x+40, y-60), (x+46, y-6)), 4.5, ton=.6, r=2); s.piece([(x-15, y-90), (x+15, y-90), (x+15, y-80), (x-15, y-80)], .7, 4, mat=CUI)
        # la flamme : trois langues, du rouge au blanc
        for q, ch, dy in ((1., .5, 0), (.8, .68, 4), (.58, .84, 9)):
            s.creux(forme((x-32*q, y+2), (x-34*q, y-20+dy), (x-24*q+fl(1), y-46*q+b), (x-15*q, y-34*q), (x-5+fl(2), y-72*q+b), (x+8*q, y-42*q), (x+21*q+fl(3), y-56*q+b), (x+33*q, y-22+dy), (x+31*q, y+2)), .1, ch)
        for k in (-1, 1): s.creux(rond(x+k*12, y-17+b, 4, .8 if f == 5 else 6.5), .02); 
        if f != 5: [s.creux(rond(x+k*12+1.5, y-19.5+b, 1.4), .02, 1.) for k in (-1, 1)]
        s.creux(forme((x-7, y-6+b), (x, y-4+b), (x+7, y-6+b), (x+3, y-1+b+(f % 3)), (x-3, y-1+b+(f % 3))), .02)
        # charbons, puis le seau
        for i, (a, c, r_) in enumerate(((-36, 0, 8), (-24, 2, 9), (-9, 5, 9), (8, 5, 9), (23, 2, 9), (36, 0, 8))): s.piece(oct__(x+a, y+c, r_), .3, 5, chaud=.0); s.creux(s.trait([(x+a-4, y+c+1), (x+a+3, y+c-2)], 1.6), .05, .55+.2*math.sin(ph+i))
        s.piece([(x-48, y+4), (x+48, y+4), (x+35, SOL), (x-35, SOL)], .56, 15); s.piece([(x-52, y+1), (x+52, y+1), (x+51, y+10), (x-51, y+10)], .78, 4); s.piece([(x-42, y+30), (x+42, y+30), (x+41, y+36), (x-41, y+36)], .7, 3); [s.rivet(x+a, y+33, 1.8) for a in (-32, -16, 0, 16, 32)]; [s.piece(rond(x+k*47, y+5, 6), .8, 4) for k in (-1, 1)]
        # petits bras de tison, une étiquette qui pend
        for k in (-1, 1): p = courbe((x+k*30, y-8), (x+k*52, y-14+fl(4, 2)), (x+k*60, y-2+fl(5, 3))); s.tube(p, [6, 5, 4], ton=.3, r=3); s.creux(rond(*p[-1], 3.4), .05, .8)
        s.chaine([(x+60, y+2+fl(5, 3)), (x+61, y+16)], .7, 4, 1.2, LAI); s.piece([(x+46, y+16), (x+76, y+16), (x+76, y+33), (x+46, y+33)], .85, 3, mat=LAI); s.grave(x+61, y+25, '1x', 1, relief=False)
        s.gerbe(x, y-60, f, N, 10, 4, (-1.4, 1.4), (-3.4, -1.4), -.05, .8, None, .9); s.ombre(x, 46); o.append(s.image())
    return o
def oct__(x, y, r): return [(x+r*math.cos(T2*(i+.5)/7), y+r*.82*math.sin(T2*(i+.5)/7)) for i in range(7)]
# ------------------------------------------------------------------ héros, objets
CP_ = dict(h='#6b3a1c', H='#8c5026', d='#43210f', g='#b0803c', y='#ffc850', w='#ffec9c', s='#f0b484', S='#c47c54', k='#17101a', r='#b4c0cc', R='#7e8ea2', l='#a8602c', L='#7a4220', m='#54290f', o='#d8a848', p='#3c4860', P='#262e44', i='#d8e4ec', I='#8ea2b4', b='#6e3c1c', n='#0c0a12')
FORG = ['.......hhhhhh.........', '.....hhHHHHhhh........', '....hhHHhhhhhhh.......', '....hhhhhhhhhhhh......', '....dgggggggggggd.....', '....dgywwggywwggd.....', '....dgyywggyywggd.....', '.....dggggggggg.......', '.....dsssssssss..iiiii', '.....sskkssskks..iiiii', '.....ssknssskns..IIIII', '.....ssssssssss...bb..', '.....SsssSSsss....bb..', '......SssssssS....bb..', '.......SSssS.....bb...', '.....rrrSSSrrr...bb...', '....rrrolllorrr..bb...', '...rrrrllllllrrr.bb...', '..RrrrrlLlllLrrrbb....', '..Rrrr.llllll.rrbb....', '..Rrrr.llllll.rrooo...', '..RRrr.lLLLLl..rooo...', '..Rrr..lLmmLl...bo....', '..ooo..lLLLLl..bb.....', '..oos..llllll..b......', '...ss..llllll.........', '.....mmmmmmmmm........', '.....llllllllll.......', '.....lllllllllL.......', '.....ppp...pppp.......', '.....ppp...pppP.......', '.....ppp...ppp........', '....kkkk..kkkkk.......', '....nnnn..nnnnn.......']
MINI_ = ['...hhhh......', '..hhHHhh.iii', '..hggggh.iii', '..gywgyw..b.', '..kssss...b.', '...sss....b.', '..rrrrr..bb..', '.rlllllr.b...', '.rlllllrob...', '.rlllll.oo...', '.ollLll......', '..lllll......', '..lllll......', '..mmmmm......', '..pp.pp......', '..pp.pp......', '..kk.kkk.....']
def heros():
    from sprites_cpp import marche
    return marche(FORG, CP_, 5, 10)
def dos():
    from sprites_cpp import marche
    return marche(MINI_, CP_, 3, 4)
CRAB_ = [['.rr.......rr.','rr.r.....r.rr','rrrr.....rrrr','.rr..w.w..rr.','..r..k.k..r..','..rrrrrrrrr..','.rrroooooorr.','.rrrrkkkrrrr.','r..rrrrrrr..r','.r.r.r.r.r.r.'], ['..........rr.','.rr......r.rr','rr.r.....rrrr','rrrr.w.w..rr.','.rr..k.k..r..','..rrrrrrrrr..','.rrroooooorr.','.rrrrkkkrrrr.','r..rrrrrrr..r','..r.r.r.r.r.r']]
def crabe():
    """Maître Pince, tout petit, à côté du héros (à la place du canard des autres cartouches)."""
    o = []
    for f in range(4): im = toile(); q = CRAB_[1 if f == 2 else 0]; q = [l.replace('w', 'r').replace('k', 'n') if f == 3 and i in (3, 4) else l for i, l in enumerate(q)]; sprite(im, 300, 200, q, dict(r='#e8482c', o='#ff9a5c', w='#ffffff', k='#1a1014', n='#1a1014')); o.append(im)
    return o
def _objet(rows, pal): im = toile(); sprite(im, 300, 200, rows, pal); return [im]
PO = dict(k='#0c0e14', a='#25394a', b='#3e5a6e', c='#6b8ea0', d='#b4d4da', e='#2484cc', f='#7cdcf0', w='#ffffff', o='#ff7a10', y='#ffc850', l='#a8602c', L='#7a4220', m='#54290f', p='#f4ece0', q='#c8b8a0', r='#c8402c', g='#d8a848')
def o_seau(): return _objet(['.......kkkkkk.......','.....kkc....ckk.....','....kc........ck....','...kc..........ck...','..kc....f..w....ck..','..kcf.wffffff.f.ck..','.kdcccccccccccccdck.','.kbfffwfffffffeefbk.','.kbeefffffeeeeeeebk.','.kdcccccccccccccdck.','..kbbccbbbbbbbbaak..','..kbbccbbbbbbbbaak..','..kabbcbbbbbbbaaak..','...kbbccbbbbbbaak...','...kddcccccccbbbk...','...kabbcbbbbbbaak...','....kbbcbbbbbaak....','....kbbccbbbbaak....','....kabbcbbbaaak....','.....kbbbbbaaak.....','.....kkkkkkkkkk.....'], PO)
def o_canard(): return _objet(['.....kkkkk..........','....kcddbbk.........','...kcdcbbbbk........','...kcbbkwbbk........','...kbbbkkbakkkk.....','...kbbbbbbakyook....','...kabbbbaakkkk.....','....kabbaak.........','.k...kbbak.....kk...','kck.kcbbbakkkkkcbk..','kcbkcdccbbbbbbbbbk..','kbbbcdcccbbbbbbbak..','kbbbbccbbkkkkbbbak..','kabbbbbbbbbbkbbaak..','.kabbbbkkkkkbbbak...','.kaabbbbbbbbbbaak...','..kaaabbbbbbaaak....','...kkaaaaaaaakk.....','.....kkkkkkkk.......'], PO)
def o_tablier(): return _objet(['......kk....kk......','.....kmk....kmk.....','.....kmk....kmk.....','.....kmkkkkkkmk.....','.....kggllllggk.....','.....klllllllLk.....','.....klllllllLk.....','.....klllllllLk.....','....kllllllllLLk....','.kkkmmmmmmmmmmmmkkk.','.kmkllllllllllLLkmk.','.kk.kllllllllLLk.kk.','....klmmmmmmmmLk....','....klmLLLLLLmLk....','....klmLLLLLLmLk....','....klmLLLLLLmLk....','....klmmmmmmmmLk....','....kllllllllLLk....','....klllllllLLLk....','....klllllllLLLk....','.....kkkkkkkkkk.....'], PO)
def o_livre(): return _objet(['..kkkkkkkkkkkkk.....','..kpppppppppppkk....','..kppppppppppppqk...','..kpprrrrrrppppqqk..','..kppppppppppppkkk..','..kppkppkkppkpppqk..','..kpkkkkkkkkkkppqk..','..kppkkoooookkppqk..','..kpkkoykkyookkpqk..','..kppkoykkyookppqk..','..kpkkooooooookpqk..','..kppkkoooookkppqk..','..kpkkkkkkkkkkppqk..','..kppkppkkppkpppqk..','..kppppppppppppqqk..','..kpqqqqqqqqqppqqk..','..kppppppppppppqqk..','..kpqqqqqqqppppqqk..','..kppppppppppppqqk..','..kpqqqqqqqqqppqqk..','..kqqqqqqqqqqqqqqk..','..kkkkkkkkkkkkkkkk..'], PO)
# ------------------------------------------------------------------ carte
def borne(ch, mat=ARD, ton=.6, n=1):
    """Une tête d'enclume ronde : la chaleur dit où l'on en est."""
    def g():
        o = []
        for f in range(n): s = Bete(1); x, y = 300, 296; s.ombre(x, 12, 4); s.piece(forme((x-10, y), (x-9, y-5), (x, y-8), (x+9, y-5), (x+10, y), (x, y+5)), ton*.8, 4, mat=mat); s.piece(rond(x, y-4, 9, 5.4), ton+.15, 3, mat=mat); v = ch+(.16*math.sin(T2*f/n) if n > 1 else 0); s.creux(rond(x, y-4, 6, 3.4), .08 if ch else ton*1.1, v); s.creux(rond(x, y-4.4, 3.4, 1.8), .08 if ch else ton*1.5, min(1.05, v*1.3)); o.append(s.image())
        return o
    return g
def m_boutique():
    """L'échoppe d'Escarbille : un auvent, un feu dessous, un seau pour enseigne."""
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; v = .06*math.sin(T2*f/4); s.ombre(x, 28, 4); s.piece([(x-24, y), (x-24, y-28), (x+24, y-28), (x+24, y)], .4, 3, mat=CUI); [s.creux(s.trait([(x+a, y-27), (x+a, y-1)], 1), .1) for a in (-16, -8, 16)]
        s.creux([(x-13, y), (x-13, y-20), (x+11, y-20), (x+11, y)], .04); s.creux(forme((x-7, y-1), (x-7, y-8), (x-1, y-16+f % 2), (x+5, y-8), (x+5, y-1)), .05, .66+v); s.creux(forme((x-4, y-1), (x-3, y-6), (x-1, y-11+f % 2), (x+2, y-6), (x+2, y-1)), .05, .95)
        s.piece([(x-31, y-24), (x-22, y-42), (x+22, y-42), (x+31, y-24)], .6, 5); [s.creux(s.trait([(x+a*.75, y-41), (x+a, y-25)], 1), .15) for a in (-18, -6, 6, 18)]; s.tube([(x+22, y-38), (x+33, y-40)], 2.5, ton=.7, r=2); s.piece([(x+26, y-34), (x+37, y-34), (x+35, y-24), (x+28, y-24)], .7, 3); s.tube(courbe((x+27, y-34), (x+31, y-40), (x+36, y-34)), 1.5, ton=.8, r=1); s.creux([(x+28, y-35), (x+35, y-35), (x+35, y-33), (x+28, y-33)], .04, .85); o.append(s.image())
    return o
def m_boss1():
    """La forge de l'Enclume, vue de loin."""
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; v = .05*math.sin(T2*f/4); s.ombre(x, 30, 4); s.piece([(x-27, y), (x-24, y-10), (x-11, y-15), (x+11, y-15), (x+24, y-10), (x+27, y)], .56, 5); s.piece([(x-14, y-13), (x-9, y-28), (x-15, y-40), (x+15, y-40), (x+9, y-28), (x+14, y-13)], .56, 7)
        s.piece(courbe((x-17, y-53), (x-34, y-50))+[(x-34, y-48), (x-17, y-41)], .6, 4); s.piece([(x-19, y-56), (x+28, y-56), (x+27, y-46), (x+20, y-40), (x-19, y-40)], .62, 4); s.piece([(x-19, y-57), (x+28, y-57), (x+28, y-53), (x-19, y-53)], .85, 2); s.creux(forme((x-10, y-56), (x-4, y-60), (x+7, y-61), (x+17, y-56)), .05, .85+v)
        for k in (-1, 1): s.creux([(x+k*2, y-30), (x+k*9, y-34), (x+k*9, y-28), (x+k*4, y-27)], .02, .95)
        s.creux([(x-7, y-23), (x+7, y-23), (x+5, y-17), (x-5, y-17)], .02, .7+v); [s.creux(s.trait([(x+a, y-24), (x+a, y-16)], 1), .7) for a in (-3, 1, 4)]; s.gerbe(x+4, y-60, f, 4, 9, 7, (-3, 3), (-4, -1), .9, .8, None, 1.); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 13, 3); q = random.Random(v)
        if v == 0:   # tas de charbon, un tison dedans
            for i, (a, b, r_) in enumerate(((-9, -3, 5), (0, -3, 6), (9, -3, 5), (-5, -9, 5), (5, -9, 5), (0, -14, 4))): s.piece(oct__(x+a, y+b, r_), .4+.08*(i % 3), 4, mat=ARD)
            s.creux(rond(x+2, y-6, 1.8), .04, .7)
        elif v == 1:   # lingots empilés, froids
            for a, b in ((-10, 0), (3, 0), (-4, -7)): s.piece([(x+a-6, y+b), (x+a-4, y+b-7), (x+a+6, y+b-7), (x+a+8, y+b)], .7, 3)
        elif v == 2:   # tonneau de trempe
            s.piece(forme((x-9, y-2), (x-11, y-12), (x-9, y-22), (x+9, y-22), (x+11, y-12), (x+9, y-2), n=5), .6, 6, mat=CUI); [s.piece([(x-11, y-c), (x+11, y-c), (x+11, y-c+3), (x-11, y-c+3)], .75, 2) for c in (18, 8)]; s.creux(rond(x, y-22, 8, 2.6), .3)
        else:   # cheminée isolée
            s.piece([(x-7, y), (x-5, y-30), (x+5, y-30), (x+7, y)], .55, 4, mat=ARD); s.piece([(x-7, y-33), (x+7, y-33), (x+7, y-28), (x-7, y-28)], .7, 2, mat=ARD); s.creux(rond(x, y-32, 4, 1.4), .04, .7); [s.creux(s.trait([(x-6, y-c), (x+6, y-c)], 1), .15) for c in (6, 12, 18, 24)]
        return [s.image()]
    return g
def corniche(z=1, mat=FER):
    def g():
        s = Bete(1); x, y = 320, 180; s.piece(rect(x-129, y, x+129, y+12), .52, 3, mat=mat); s.piece(rect(x-129, y, x+129, y+4), .8, 2, mat=mat); [s.rivet(a, y+8, 1.6, .95) for a in range(x-121, x+126, 22)]; return [s.image()]
    return g
# ------------------------------------------------------------------ décor de combat
def d_cour():
    """La cour, de nuit : le four à gauche, la rigole de métal qui passe entre le bug et le mur."""
    s = Bete(1); r = random.Random(9); s.nor[:] = (0, 0, 1); hz = 298
    # ciel : la lune derrière les fumées
    s.ton[:] = .55; s.loin[:] = 1; n1 = bruit(W, H, (90, 16), 21, 3); s.lune[:] = .02+.20*np.clip(Y/hz, 0, 1)**1.6+.30*np.clip(n1-.53, 0, 1)*np.clip(1.1-Y/260, 0, 1); d = np.hypot(X-226, Y-104); s.lune += .34*np.exp(-(d/62)**2)*(.5+n1)
    for _ in range(90): a, b = r.randrange(W), r.randrange(50, 210); s.lune[b, a] = r.choice((.5, .8, 1.2)); s.ton[b, a] = 1
    m = d < 33; s.ton[m] = 1; s.lune[m] = 1.12-.5*np.clip(bruit(W, H, (13, 11), 4, 2)[m]-.5, 0, 1); s.lune[m & (np.hypot(X-238, Y-114) > 40)] -= .13; v = (n1 > .57) & (d < 46) & (Y > 108); s.lune[v] = .40; s.ton[v] = .6
    # toits de la forge, au loin, cheminées allumées
    def toit(x0, x1, y, h, t): s.piece([(x0, hz), (x0, y), ((x0+x1)/2, y-h), (x1, y), (x1, hz)], t, 3, loin=1, mat=ARD, rouille=.05, trait=.8)
    def fumee(x, y, sd, dx):
        q = random.Random(sd)
        for i in range(13): u = i/12; c = (x+dx*u+q.uniform(-5, 5)*u, y-10-u*86); m = np.hypot((X-c[0]), (Y-c[1])*1.15) < 4+13*u+q.uniform(-1, 2); s.lune[m] = np.maximum(s.lune[m]*.6, .24-.17*u); s.ton[m] = .55
    fumee(130, 200, 1, 46); fumee(300, 186, 2, 40)
    for a in ((96, 158, 214, 20, .20), (150, 214, 226, 14, .24), (208, 292, 208, 24, .20), (284, 352, 222, 16, .25), (346, 440, 206, 26, .2), (430, 520, 220, 18, .24), (510, 600, 204, 24, .2)): toit(*a)
    for x, y in ((130, 196), (252, 190), (300, 184), (392, 182), (556, 180)): s.piece(rect(x-6, y, x+6, 232), .28, 3, loin=.9, mat=ARD); s.piece(rect(x-8, y-3, x+8, y+3), .36, 2, loin=.9, mat=ARD); s.creux(rect(x-4, y-3, x+4, y-1), .05, .62)
    for x, y in ((114, 228), (234, 224), (262, 224), (398, 224), (468, 230), (540, 222)): s.creux(rect(x, y, x+6, y+8), .05, .58); s.creux(rect(x+2.6, y, x+3.6, y+8), .05)
    # mur de la cour, en moellons
    for j, y in enumerate(range(250, hz, 12)):
        x = 84-(j % 2)*13
        while x < W: w = r.randint(20, 32); s.piece(rect(x+.6, y+.6, x+w-.6, y+11.4), .34+r.random()*.14, 4, loin=.45, mat=ARD, trait=.6, ombre=False); x += w
    s.piece(rect(84, 243, W, 251), .5, 3, loin=.4, mat=ARD)
    # râtelier : pinces et marteaux pendus, chacun à sa place, un crochet vide
    s.piece(rect(112, 258, 214, 262), .55, 2, loin=.3, mat=CUI)
    for i, x in enumerate((122, 140, 158, 176, 202)):
        if i in (0, 3): s.tube([(x, 262), (x, 286)], 2.6, ton=.5, r=2, loin=.3, mat=CUI); s.piece(rect(x-6, 281, x+6, 289), .6, 3, loin=.3)
        elif i in (1, 4): s.tube([(x-3, 262), (x+1, 274), (x-4, 290)], 2.2, ton=.6, r=2, loin=.3); s.tube([(x+3, 262), (x-1, 274), (x+4, 290)], 2.2, ton=.6, r=2, loin=.3)
        else: s.rivet(x, 264, 1.8, .7)
    # la règle du lieu, en trois lingots : blanc possédé, orange prêté, gris donné
    s.piece(rect(232, 282, 312, 287), .55, 2, loin=.2, mat=CUI); [s.piece(rect(a, 286, a+5, hz+2), .45, 2, loin=.2, mat=CUI) for a in (237, 302)]
    for x, ch in ((246, .97), (272, .66), (298, 0)): s.piece([(x-10, 282), (x-7, 272), (x+7, 272), (x+10, 282)], .66, 3, chaud=ch)
    # le four, à gauche
    for j, y in enumerate(range(150, hz+6, 11)):
        x = -12-(j % 2)*11
        while x < 90: w = 22; s.piece(rect(x+.5, y+.5, min(92, x+w-.5), y+10.5), .36+r.random()*.16, 3, loin=.1, mat=ARD, trait=.55, ombre=False); x += w
    s.piece([(-6, 152), (-6, 132), (74, 132), (102, 152)], .5, 6, mat=ARD); [s.creux(s.trait([(a, 134), (a+a*.2+4, 151)], 1), .12) for a in range(4, 74, 12)]; s.piece(rect(12, 62, 46, 134), .42, 6, mat=ARD); s.piece(rect(8, 58, 50, 68), .55, 3, mat=ARD); s.creux(rect(14, 58, 44, 61), .05, .7); [s.creux(rect(12, y, 46, y+1), .15) for y in range(76, 132, 9)]
    s.piece([(8, hz+4), (8, 226)]+[(44+36*math.cos(a), 226+34*math.sin(a)) for a in np.linspace(math.pi, 2*math.pi, 18)]+[(80, 226), (80, hz+4)], .56, 5, mat=GRE); s.creux([(17, hz+4), (17, 228)]+[(44+27*math.cos(a), 228+26*math.sin(a)) for a in np.linspace(math.pi, 2*math.pi, 18)]+[(71, 228), (71, hz+4)], .03, .5)
    # pavés, de plus en plus gros vers nous
    y = hz; j = 0; s.ton[hz:] = .05; s.loin[hz:] = 0; s.mat[hz:] = ARD; s.lune[hz:] = 0
    while y < H:
        h = 6+j*1.35; w0 = h*2.5; x = -r.random()*w0
        while x < W: w = w0*r.uniform(.8, 1.25); s.piece(forme((x+1, y+h*.5), (x+w*.16, y+.8), (x+w*.84, y+.8), (x+w-1, y+h*.5), (x+w*.84, y+h-.8), (x+w*.16, y+h-.8), n=4), .4+r.random()*.2, h*.36, mat=ARD, ombre=False, trait=.7); x += w
        y += h; j += 1
    # la rigole de fonte
    s.piece(rect(66, 303, W+4, 317), .56, 3, dur=True); s.creux(rect(68, 306, W, 312), .03); s.dur[304:312, 68:] = 0; s.dur[312:314, 60:] = 1
    for x in range(100, W, 46): s.rivet(x, 314.6, 1.5)
    cire = [(17+27, 0)]
    def pre(z): z.m[306:312, 68:634] = 2; z.t[306:312, 68:634] = np.linspace(1.02, .74, 566)[None]; z.m[304:312, 634:637] = 4; z.m[298:312, 62:66] = 4; z.m[312:314, 60:68] = 1
    def jets(l, i): l.jet(78, 302, 1.4, .3, .2, 1.06, 2, 0, 60); l.jet(30, 57, .1, -1.2, 1.1, .95, 1 if i % 3 == 0 else 0, 1, 70); l.jet(44, 262, 0, -1, 2, .95, 1 if i % 4 == 0 else 0, 1, 40)
    s.simule(jets, 150, .0004, pre); o = []
    for f in range(6):
        [s.avance() for _ in range(2)]; ph = T2*f/6
        for q, ch in ((1, .60), (.74, .78), (.46, .97)): s.creux(forme((44-25*q, 301), (44-24*q, 270+10*(1-q)+2*math.sin(ph)), (44-12*q, 232+34*(1-q)+4*math.sin(ph+1)), (44+2*q, 246+22*(1-q)+4*math.sin(ph*2)), (44+13*q, 226+38*(1-q)+4*math.cos(ph)), (44+24*q, 268+12*(1-q)), (44+25*q, 301), n=8), .03, ch)
        im, _ = s.image(1.05, .92); o.append(im)
    return o
G = {k: (g, 8, b) for k, g, b in ((n, globals()[n], 0) for n in ('r_macro', 'r_type', 'r_immut', 'r_boucle', 'r_semi', 'r_match'))}
G.update(r_enclume=(r_enclume, 8, 8), pince=(pince, 6, 0), escarbille=(escarbille, 7, 0), heros=(heros, 8, 0), dos=(dos, 6, 0), canardo=(crabe, 4, 0))
G.update({'o-cafe': (o_seau, 1, 0), 'o-canard': (o_canard, 1, 0), 'o-trycatch': (o_tablier, 1, 0), 'o-doc': (o_livre, 1, 0), 'm-neuf': (borne(.74, FER, .6, 6), 7, 0), 'm-fait': (borne(0, FER, .7), 1, 0), 'm-or': (borne(0, LAI, .9), 1, 0), 'm-ferme': (borne(0, ARD, .3), 1, 0), 'm-boutique': (m_boutique, 5, 0), 'm-boss1': (m_boss1, 5, 0), 'm-cor1': (corniche(), 1, 0), 'd-cour': (d_cour, 7, 0)})
G.update({f'm1-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-cour': (0, W, 0, H)}
