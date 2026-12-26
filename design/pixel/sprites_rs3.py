"""Rust, zone 3 : l'Atelier des Prêts. Tout y est orange, donc prêté, donc enchaîné."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def r_alias():
    """Cyclope Aliasé : une main lit la pièce à la loupe, l'autre tape dessus. En même temps."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 296; c = doux((t-.34)/.1)*(1-doux((t-.52)/.3)); b = pic(t, .46, .09); ix, iy = 394, 262; s.ombre(x+34, 104)
        s.piece([(ix-26, SOL), (ix-18, SOL-7), (ix-14, 276), (ix+14, 276), (ix+18, SOL-7), (ix+26, SOL)], .6, 6); s.piece([(ix-28, 270), (ix+28, 270), (ix+25, 279), (ix-25, 279)], .78, 3)
        # corps : une borne de cuivre, un seul œil
        s.piece([(x-46, SOL), (x-42, SOL-11), (x+42, SOL-11), (x+46, SOL)], .6, 5); s.piece(forme((x-40, SOL-9), (x-43, 246), (x-36, 204), (x, 184), (x+36, 204), (x+43, 246), (x+40, SOL-9)), .6, 22, mat=CUV); [s.piece([(x-w, y), (x+w, y), (x+w, y+7), (x-w, y+7)], .76, 3, mat=LAI) for w, y in ((43, 252), (42, 281))]; [s.rivet(x+a, 255.5, 1.6, 1, LAI) for a in range(-36, 40, 12)]
        s.oeil(x+4, 220, 17, 1, b > .5, .8, .55, None); s.dents(x+2, 262, 24, 13, 6, .74)
        # la pièce prêtée
        s.lingot(ix, iy+5*b, 'v', .70, 2, 15+7*b, 13-5*b)
        # lecture : une loupe, le & au manche
        s.tube(courbe((x+38, 240), (x+54, 268), (ix-40, iy+8-4*b)), [13, 9, 8], ton=.6, r=5, mat=CUV); lx, ly = ix-24, iy-8-5*b; s.piece(rond(lx, ly, 15), .85, 4, mat=LAI); s.creux(rond(lx, ly, 10.5), .10, .5); s.creux(s.trait([(lx-5, ly-3), (lx-1, ly-6)], 2), .1, .95); s.plaque(ix-52, iy+22, '&', 2)
        # écriture : le marteau, &mut
        a = lerp(-46, 31, c); px, py = x+44, 192; T_ = tf(px+18, py-22, a); s.tube(courbe((x+30, 214), (px+2, py+4), (px+18, py-22)), [15, 12, 11], ton=.6, r=5, mat=CUV); (hx_, hy_), = T_((62, 38)); s.tube([(px+18, py-22), (hx_, hy_)], 6, ton=.6, r=3, mat=CUI)
        T_ = tf(hx_, hy_, a-31); s.piece(T_((-15, -11), (15, -11), (17, -7), (17, 15), (-17, 15), (-17, -7)), .74, 5); s.piece(T_((-18, 10), (18, 10), (18, 17), (-18, 17)), .88, 2); s.plaque(px+12, py-30, '&mut', 1); s.gerbe(ix, iy-10, f, n, 30, 5, (-5, 5), (-4.5, -1), .5, .34, .45, .95, SOL); o.append(s.image())
    return o
def r_prete():
    """Lingot Prêté : il veut partir. La chaîne du prêt se tend, et il revient sur les fesses."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.95); go = doux(t/.42)*(1-doux((t-.46)/.16)); x = lerp(300, 366, go); choc = pic(t, .47, .08); assis = doux((t-.5)/.08)*(1-doux((t-.84)/.12)); y = 254+9*assis; px = 232
        s.ombre(x, 46); s.ombre(px, 24); course = t < .42 or t > .92; ph = T2*t*3.5
        # le poteau du prêteur
        s.piece([(px-24, SOL), (px-20, SOL-10), (px+20, SOL-10), (px+24, SOL)], .62, 4); s.tube([(px, SOL-8), (px, 200)], 13, ton=.58, r=6); s.piece(rond(px, 197, 11), .78, 6, mat=LAI); s.piece(rond(px+8, 246, 8), .8, 4, mat=LAI); s.creux(rond(px+8, 246, 4), .03); s.plaque(px, 222, '&', 2)
        bx = x-38; d = 20*(1-go)+1; s.chaine([(px+12, 248), ((px+bx)/2, 252+d), (bx, y+6)], .82, 6, 2.8, LAI)
        # pattes
        for k in (-1, 1):
            u = 13*math.sin(ph+(k > 0)*math.pi) if course else 8*k; v = max(0, 7*math.cos(ph+(k > 0)*math.pi)) if course else 0
            s.tube([(x+k*17, y+18), (x+k*18+u*.6, (y+18+SOL)/2), (x+k*19+u, SOL-5-v)], [12, 9, 8], ton=.55, r=4); s.piece([(x+k*19+u-9, SOL-v), (x+k*19+u-7, SOL-8-v), (x+k*19+u+8, SOL-8-v), (x+k*19+u+14, SOL-v)], .7, 3)
        # le lingot : orange, il n'est pas à lui
        T_ = tf(x, y, 12*go-16*choc-6*assis); s.piece(T_((-46, 24), (-36, -26), (36, -26), (46, 24)), .8, 7, chaud=.66); s.creux(T_((-34, -23), (34, -23), (36, -18), (-36, -18)), .1, .82); s.creux(T_((-41, 17), (41, 17), (43, 22), (-43, 22)), .1, .52)
        s.piece(rond(bx+3, y+6, 8), .8, 4, mat=LAI); s.creux(rond(bx+3, y+6, 3.6), .03)
        for k in (-1, 1): (u, v), = T_((k*15+4, -6)); s.oeil(u, v, 10, k, choc > .5, .8 if t < .45 else -.7, 0 if t < .45 else .5, -.5 if t > .42 else .2)
        (u, v), = T_((4, 13)); s.creux(forme((u-9, v), (u, v-4 if assis > .4 else v-1), (u+9, v), (u+5, v+(2 if assis > .4 else 6)), (u-5, v+(2 if assis > .4 else 6))), .02)
        s.gerbe(bx, y+6, f, n, 14, 8, (-3, 3), (-4, 0), .5, .26, .46, .9, SOL); o.append(s.image())
    return o
def r_double():
    """Double Tenaille : deux &mut sur la même pièce. Chacune tire de son côté, la pièce n'avance pas."""
    o = []; n = 12
    for f in range(n):
        t = f/n; s = Bete(.82); x = 318; d = 15*math.sin(T2*t); q = 1.6*math.sin(T2*t*3); s.ombre(x, 108)
        s.piece([(x-28, SOL), (x-22, SOL-9), (x+22, SOL-9), (x+28, SOL)], .6, 4); s.tube([(x, SOL-8), (x, 268)], 14, ton=.56, r=6); s.piece([(x-36, 262), (x+36, 262), (x+32, 270), (x-32, 270)], .78, 3)
        s.lingot(x+d, 249, 'v', .70, 2, 21+abs(d)*.35, 13)
        for k, m in ((-1, CUV), (1, FER)):
            hx_, hy_ = x+d+k*(47+(6 if d*k > 0 else 0)), 236+q*k; c = courbe((x+k*92, SOL-6), (x+k*(112-d*k*.3), 246), (x+k*(100+d*k*.3), 196), (x+k*76+d*.5, 190), (hx_+k*8, hy_-14)); s.piece([(x+k*92-23, SOL), (x+k*92-18, SOL-11), (x+k*92+18, SOL-11), (x+k*92+23, SOL)], .62, 4); s.tube(c, [23, 21, 19, 18], ton=.56, r=8, mat=m)
            for i in range(3, len(c)-2, 4): (a, b), (u, v) = c[i], c[i+1]; l = math.dist(c[i], c[i+1]) or 1; nx, ny = -(v-b)/l*11, (u-a)/l*11; s.tube([(a+nx, b+ny), (a-nx, b-ny)], 4.5, ton=.76, r=2, mat=LAI)
            # tête de clé : deux mâchoires qui serrent la pièce
            T_ = tf(hx_, hy_, 0, -k, 1); s.piece(T_(*forme((-24, 0), (-18, -20), (4, -25), (20, -17), (32, -13), (31, -5), (15, -4), (12, 6), (18, 14), (34, 15), (33, 24), (14, 26), (-8, 20))), .66, 9, mat=m); (u, v), = T_((-3, -9)); s.oeil(u, v, 9, -k, f == (2 if k < 0 else 8), -k*.7, .5, .9)
            [s.rivet(*T_(p)[0], 1.8, 1, LAI) for p in ((-15, 6), (4, 15))]; s.plaque(x+k*84, 246, '&mut', 1, bout=(x+k*92, 224))
        s.gerbe(x+d-22, 246, f, n, 10, 4, (-3, 0), (-3, 1), .4, .3, .2, .8, SOL); s.gerbe(x+d+22, 246, f, n, 10, 6, (0, 3), (-3, 1), .4, .3, .7, .8, SOL); o.append(s.image())
    return o
def r_tranche():
    """Scie à Tranches : la barre a quatre cases. Elle en veut neuf, alors elle scie la table."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.84); x = 318; u = doux(t/.66)*(1-doux((t-.76)/.22)); sx = lerp(x-88, x+76, u); fou = .42 < t < .78; e = 2*math.sin(t*90)*fou; s.ombre(x, 112)
        for k in (-1, 1): s.tube([(x+k*104, SOL-4), (x+k*104, 172)], 11, ton=.52, r=5); s.piece([(x+k*104-15, SOL), (x+k*104-11, SOL-8), (x+k*104+11, SOL-8), (x+k*104+15, SOL)], .66, 3)
        s.piece([(x-112, 166), (x+112, 166), (x+112, 177), (x-112, 177)], .66, 4); [s.rivet(x+a, 171.5, 1.6) for a in range(-104, 110, 16)]
        s.piece([(x-106, 270), (x+106, 270), (x+103, 281), (x-103, 281)], .74, 4, mat=LAI)
        # la barre : quatre cases, pas une de plus
        for i in range(4): a = x-84+i*25; s.piece([(a-12, 270), (a-12, 246), (a+12, 246), (a+12, 270)], .8, 3, chaud=.68); s.grave(a, 258, str(i), 2, relief=False)
        if fou: s.creux([(x+22, 269), (sx, 269), (sx, 274), (x+22, 274)], .02, .5)
        # le chariot et sa lame
        s.tube([(sx, 184), (sx, 216)], 15, ton=.6, r=6); s.roue(sx+e, 233, 33, 18, t*n*.5+f*.3, 6, FER, .8, .34, 0); s.creux(rond(sx+e, 233, 20), .3); s.piece(rond(sx+e, 233, 10), .8, 5, mat=LAI); s.rivet(sx+e, 233, 3)
        s.piece(forme((sx-37, 222), (sx-39, 196), (sx-24, 180), (sx, 176), (sx+24, 180), (sx+39, 196), (sx+37, 222), (sx, 211)), .62, 12, mat=CUV); s.piece([(sx-20, 164), (sx+20, 164), (sx+20, 180), (sx-20, 180)], .72, 4)
        for k in (-1, 1): s.oeil(sx+k*15, 196, 9.5, k, False, .8 if u < .99 else -.8, .8 if fou else .2, -.7 if fou else .5)
        s.plaque(sx+2, 153, '[1..9]', 1)
        s.gerbe(sx+4, 266, f, n, 34 if fou else 16, 7, (-5, 2), (-4, 0), .5, .5, None, 1. if fou else .8, SOL); o.append(s.image())
    return o
def r_pendante():
    """Grue Pendante : la pièce est morte à la fin de son bloc. Le crochet montre toujours l'endroit."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 284; mort = doux((t-.26)/.3); re = doux((t-.90)/.1); ch = max(.98*(1-mort)*(t < .6), .9*re*(t > .9)); w = 9*math.sin(T2*t*2)*(mort > .7)*(1-re); s.ombre(x, 48); s.ombre(x+92, 26)
        # chenilles, cabine
        s.piece(forme((x-44, SOL-10), (x-36, SOL-21), (x+36, SOL-21), (x+44, SOL-10), (x+36, SOL), (x-36, SOL)), .5, 7); [s.piece(rond(x+a, SOL-10, 7.5), .74, 4, mat=LAI) for a in (-31, -10, 11, 32)]
        s.tube([(x+16, 236), (x+92, 156)], [13, 7], ton=.66, r=4, mat=LAI); s.tube([(x-22, 222), (x-4, 162), (x+88, 154)], [4, 3, 3], ton=.7, r=2); s.tube([(x-6, 226), (x-4, 162)], 7, ton=.6, r=3); [s.tube([(x+16+76*q, 236-80*q-3), (x+16+76*q+7, 236-80*q-12)], 2, ton=.4, r=1) for q in (.2, .4, .6, .8)]
        s.piece(forme((x-44, 278), (x-46, 238), (x-34, 218), (x, 212), (x+30, 220), (x+38, 246), (x+36, 278)), .62, 14, mat=CUV); s.piece([(x-46, 270), (x+40, 270), (x+40, 279), (x-46, 279)], .75, 3, mat=LAI)
        for k in (-1, 1): s.oeil(x+2+k*16, 240, 10.5, k, f == 11, .8, .3 if t < .3 else -.1, -.8 if mort > .5 and not re else .1)
        s.creux(forme((x-8, 262), (x+4, 256 if mort > .5 else 260), (x+16, 262), (x+10, 265), (x-2, 265)), .02, .6)
        # le crochet, son étiquette : &x, encore orange
        gx = x+92; s.chaine([(gx, 157), (gx+w*.4, 184), (gx+w, 206)], .8, 5, 1.9); s.piece(rond(gx+w, 211, 6), .8, 3, mat=LAI); s.tube(courbe((gx+w, 214), (gx+w+1, 226), (gx+w+9, 232), (gx+w+3, 240), (gx+w-8, 236)), [6, 6, 5, 3], ton=.8, r=3)
        s.lingot(gx+w+27, 212, '&x', .68, 1)
        # la pièce : elle tombe en cendre
        s.piece([(gx-24, SOL), (gx-20, 283), (gx+20, 283), (gx+24, SOL)], .56, 5); s.piece([(gx-27, 279), (gx+27, 279), (gx+27, 286), (gx-27, 286)], .74, 3, mat=LAI)
        if t < .3 or t > .92: s.lingot(gx, 266, 'x', ch if ch > .35 else .4, 2, 17, 13)
        elif t < .56: h = 13*(1-mort); s.piece([(gx-19, 279), (gx-14, 279-2*h), (gx-4, 279-1.5*h), (gx+4, 279-2.1*h), (gx+15, 279-1.4*h), (gx+20, 279)], .5, 3, chaud=.8*(1-mort)); s.gerbe(gx, 270, f, n, 26, 5, (-2, 2), (-2.4, 0), .3, .3, .26, .7, 283)
        else: s.piece(forme((gx-20, 280), (gx-9, 275), (gx+3, 277), (gx+12, 275), (gx+21, 280)), .42, 2, mat=ARD)
        o.append(s.image())
    return o
def r_checker():
    """Le Borrow Checker : un marteau-pilon en casquette. Il compare deux lignes, et il tamponne."""
    s = Bete(.93, sol=342, cx=162); cx, sol = 162, 342; Mi = lambda p, k: [(cx+k*x, y+16) for x, y in p]; s.ombre(cx, 150, 8)
    # bâti
    for k in (-1, 1):
        s.piece(Mi(courbe((44, 112), (92, 130), (112, 190), (118, 262), (140, 326))+courbe((92, 326), (84, 262), (76, 200), (62, 160), (40, 146)), k), .56, 14, mat=VER); s.piece(Mi([(78, 326), (84, 314), (146, 314), (152, 326)], k), .62, 5, dur=True); [s.rivet(cx+k*x, sol-6, 2) for x in (92, 116, 138)]; [s.rivet(cx+k*x, y+16, 2.4, 1, LAI) for x, y in ((78, 140), (94, 176), (101, 214), (103, 252), (110, 288))]
        s.piece(Mi(rect(26, 128, 34, 214), k), .44, 3)
    # tête : cylindre à vapeur, casquette de contrôleur
    s.piece(rect(cx-62, 82, cx+62, 158), .6, 22, mat=VER); s.piece(rect(cx-67, 148, cx+67, 160), .7, 5, mat=LAI); [s.rivet(cx+x, 154, 2) for x in range(-60, 61, 15)]
    for k in (-1, 1): a, b = sorted((cx+k*62, cx+k*76)); s.piece(rect(a, 102, b, 134), .55, 6, mat=CUV); s.rivet(cx+k*69, 108, 2); s.rivet(cx+k*69, 128, 2)
    s.piece([(cx-66, 82), (cx-60, 56), (cx-34, 49), (cx+34, 49), (cx+60, 56), (cx+66, 82)], .5, 12); s.piece([(cx-74, 92), (cx-66, 78), (cx+66, 78), (cx+74, 92), (cx+40, 97), (cx-40, 97)], .76, 6); s.piece([(cx-15, 55), (cx+15, 55), (cx+15, 71), (cx, 79), (cx-15, 71)], .9, 4, mat=LAI); s.grave(cx, 65, '&', 2, relief=False)
    # l'enclume, sur une arche : le héros passe dessous
    s.piece([(cx-66, sol), (cx-60, 312), (cx-50, 300), (cx+50, 300), (cx+60, 312), (cx+66, sol)], .56, 9, dur=True); s.creux(forme((cx-39, sol+2), (cx-37, 322), (cx, 309), (cx+37, 322), (cx+39, sol+2)), .03); s.piece([(cx-66, 292), (cx+66, 292), (cx+60, 303), (cx-60, 303)], .76, 4, dur=True)
    s.lingot(cx, 283, 'v', .98, 2, 24, 10)
    # deux bras, deux prêts, enchaînés à v
    for k, (ex, ey), (hx_, hy), t in ((-1, (-130, 220), (-118, 258), '&v'), (1, (130, 212), (116, 252), '&mut')):
        s.tube([(cx+k*98, 166), (cx+ex, ey)], [18, 13], ton=.58, r=7, mat=CUV); s.piece(rond(cx+k*98, 166, 13), .7, 9, mat=LAI); s.rivet(cx+k*98, 166, 4); s.tube([(cx+ex, ey), (cx+hx_, hy)], [12, 10], ton=.58, r=6, mat=CUV); s.piece(rond(cx+ex, ey, 9), .7, 7, mat=LAI); s.rivet(cx+ex, ey, 3)
        x, y = cx+hx_, hy+22; s.chaine([(x-k*14, y+7), (cx+k*80, 304), (cx+k*28, 285)], .8, 5, 2.2, LAI); s.lingot(x, y, t, .67, 1, 0, 10)
        for u in (-1, 1): s.piece(forme((x+u*3, y-26), (x+u*15, y-21), (x+u*21, y-8), (x+u*14, y-4), (x+u*11, y-11), (x+u*4, y-17)), .8, 4)
    s.fixe(); o = []
    for f, dy in enumerate((0, 0, -10, -24, -30, -30, -22, 0)):
        s.rend(); ph = T2*f/8; clos = f == 7
        for k in (-1, 1):
            x = cx+k*28; s.piece(rond(x, 108, 19), .8, 6, mat=LAI); s.creux(rond(x, 108, 14), .02)
            if clos: s.creux(s.trait([(x-9, 110), (x+9, 110)], 2.4), .02, .7)
            else: s.creux(rond(x, 109, 12), .03, .72); s.creux(rond(x, 109, 9), .03, 1.); s.creux(rond(x-3+3*math.sin(ph), 111, 2.6, 7), .01); s.piece(rect(x-17, 91, x+17, 103), .6, 3, mat=LAI)
            [s.rivet(x+17*math.cos(a), 108+17*math.sin(a), 1.2) for a in (.3, 1.2, 2., 2.9)]
            s.tube([(cx+k*u, v+16) for u, v in courbe((3, 116), (22, 113), (42, 120), (56, 132), (70, 127+dy*.12))], [10, 13, 10, 4], ton=.9, r=5, mat=GRE)
        s.piece(rond(cx, 132, 7), .85, 5, mat=LAI)
        # le tampon
        s.piece(rect(cx-22, 156, cx+22, 226+dy), .7, 14); [s.piece(rect(cx-25, y, cx+25, y+6), .8, 3, mat=LAI) for y in (166, 206+dy)]
        y = 240+dy; s.piece([(cx-56, y-20), (cx+56, y-20), (cx+62, y-14), (cx+62, y+14), (cx+58, y+19), (cx-58, y+19), (cx-62, y+14), (cx-62, y-14)], .66, 7); s.creux(rect(cx-53, y-13, cx+53, y+13), .06); s.grave(cx, y, 'REFUSÉ', 2, .97, .05, False); s.piece(rect(cx-50, y+19, cx+50, y+26), .8, 3); s.creux(rect(cx-46, y+25, cx+46, y+28), .05, .75)
        s.gerbe(cx-24, 270, f, 8, 24, 3, (-6, -1), (-5, -1), .7, .5, 0., 1., sol); s.gerbe(cx+24, 270, f, 8, 24, 4, (1, 6), (-5, -1), .7, .5, 0., 1., sol); im, al = s.image(1.15, .95); al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); o.append((im, al))
    return o
def m_boss3():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; b = (0, 0, 6, 8)[f]; s.ombre(x, 32, 4)
        for k in (-1, 1): s.piece([(x+k*12, y-44), (x+k*25, y-38), (x+k*30, y), (x+k*18, y), (x+k*16, y-28)], .58, 4, mat=VER)
        s.piece([(x-20, y), (x-16, y-9), (x+16, y-9), (x+20, y)], .6, 3); s.creux(rond(x, y-1, 7, 5), .03); s.creux([(x-7, y-13), (x+7, y-13), (x+8, y-9), (x-8, y-9)], .03, .98); s.piece([(x-5, y-40), (x+5, y-40), (x+5, y-22-b), (x-5, y-22-b)], .75, 3); s.piece([(x-13, y-24-b), (x+13, y-24-b), (x+13, y-15-b), (x-13, y-15-b)], .7, 3); s.creux([(x-10, y-21-b), (x+10, y-21-b), (x+10, y-18-b), (x-10, y-18-b)], .04, .95)
        s.piece([(x-16, y-60), (x+16, y-60), (x+16, y-40), (x-16, y-40)], .62, 7, mat=VER); s.piece([(x-16, y-60), (x-13, y-68), (x+13, y-68), (x+16, y-60)], .5, 4); s.piece([(x-20, y-57), (x-16, y-62), (x+16, y-62), (x+20, y-57)], .8, 2); s.piece(rond(x, y-65, 3), .95, 2, mat=LAI)
        for k in (-1, 1): s.piece(rond(x+k*7, y-52, 5), .8, 2, mat=LAI); s.creux(rond(x+k*7, y-52, 3), .02, .98)
        s.tube([(x-11, y-43), (x, y-46), (x+11, y-43)], 3.4, ton=.95, r=2, mat=GRE); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0:   # outil prêté, enchaîné à son piton
            s.tube([(x-10, y-1), (x-10, y-16)], 3.4, ton=.6, r=2, mat=VER); s.chaine([(x-10, y-14), (x-3, y-5), (x+5, y-6)], .9, 3, 1.1, LAI); s.piece([(x+3, y-1), (x+5, y-9), (x+15, y-9), (x+17, y-1)], .8, 2, chaud=.67)
        elif v == 1:  # casier à registre
            s.piece([(x-13, y), (x-13, y-30), (x+13, y-30), (x+13, y)], .55, 4, mat=VER); [s.creux([(x+a, y-b), (x+a+10, y-b), (x+a+10, y-b+7), (x+a, y-b+7)], .06) for a in (-11, 1) for b in (27, 18, 9)]; [s.piece([(x+a, y-b), (x+a+w, y-b), (x+a+w, y-b+5), (x+a, y-b+5)], .8, 1.5, mat=m) for a, b, w, m in ((-10, 25, 7, CUI), (2, 16, 8, LAI), (-9, 7, 6, CUI))]
        elif v == 2:  # guichet
            s.piece([(x-15, y), (x-13, y-13), (x+13, y-13), (x+15, y)], .55, 4, mat=CUI); s.piece([(x-17, y-16), (x+17, y-16), (x+17, y-12), (x-17, y-12)], .8, 2, mat=VER); s.piece(rond(x-7, y-18, 4, 3), .85, 2, mat=LAI); s.piece([(x+2, y-16), (x+3, y-20), (x+12, y-20), (x+13, y-16)], .9, 1.5, mat=GRE)
        else:         # lampe d'atelier
            s.tube([(x, y-1), (x, y-30)], 3, ton=.6, r=2, mat=VER); s.piece([(x-6, y), (x-4, y-4), (x+4, y-4), (x+6, y)], .7, 2, mat=VER); s.creux(rond(x, y-33, 4.5), .04, .8); s.piece([(x-9, y-36), (x-4, y-42), (x+4, y-42), (x+9, y-36)], .8, 2, mat=LAI)
        return [s.image()]
    return g
def d_prets():
    """Le mur du registre : un casier par outil, un crochet vide par prêt. Au comptoir, tout est orange et enchaîné."""
    s = decor(VER, .2); r = random.Random(5); hz = 298; ocx, ocy = 212, 108
    for j in range(5):
        for i in range(16):
            x, y = 92+i*36, 32+j*46
            if math.hypot(x+17-ocx, y+20-ocy) < 62: s.piece(rect(x, y, x+34, y+42), .24, 3, loin=.8, mat=VER); continue
            s.piece(rect(x, y, x+34, y+42), .32, 3, loin=.7, mat=VER); s.creux(rect(x+3, y+3, x+31, y+39), .09); s.loin[y:y+42, x:min(W, x+34)] = .7; k = (i*7+j*5) % 6; s.rivet(x+17, y+7, 1.6, .7, LAI)
            if k in (0, 3): s.tube([(x+17, y+9), (x+17, y+33)], 3, ton=.5, r=2, loin=.6, mat=CUI); s.piece(rect(x+9, y+25, x+25, y+34), .5, 3, loin=.6)
            elif k == 1: [s.tube(courbe((x+17-u*4, y+9), (x+17+u*3, y+21), (x+17-u*5, y+35)), 2.6, ton=.5, r=2, loin=.6) for u in (-1, 1)]
            elif k == 4: s.piece([(x+17, y+9), (x+25, y+16), (x+25, y+30), (x+9, y+30), (x+9, y+16)], .5, 2, loin=.6, mat=LAI); s.grave(x+17, y+22, '&', 1, relief=False)
    # œil-de-bœuf : la lune
    s.piece(rond(ocx, ocy, 50), .5, 6, loin=.6, mat=VER); [s.rivet(ocx+46*math.cos(T2*i/16), ocy+46*math.sin(T2*i/16), 1.6, .9, LAI) for i in range(16)]; m = np.hypot(X-ocx, Y-ocy) < 41; astre(s, m, ocx-6, ocy-2, 24, 3, .08, .14)
    for a in (0, 1): v = m & (np.abs((X-ocx) if a else (Y-ocy)) < 1.6); s.ton[v] = .1; s.lune[v] = .02
    # poutres, lampes à abat-jour
    s.piece(rect(-4, 22, W+4, 32), .36, 3, loin=.7, mat=CUI); [s.piece(rect(x-6, 0, x+6, hz), .4, 3, loin=.55, mat=VER) for x in (92, 346, 600)]
    for x in (300, 470): s.tube([(x, 30), (x, 62)], 1.6, ton=.5, r=1, loin=.3); s.creux(rond(x, 77, 6, 5), .04, .84); s.piece([(x-17, 76), (x-7, 62), (x+7, 62), (x+17, 76)], .6, 4, loin=.2, mat=LAI)
    s.piece(rect(84, 250, W+4, 268), .34, 4, loin=.4, mat=VER)
    # comptoir
    s.piece(rect(96, 274, W+4, 306), .42, 5, mat=CUI, loin=.1); [s.piece(rect(x, 280, x+44, 301), .5, 3, mat=CUI, loin=.1) for x in range(102, W, 52)]; s.piece(rect(92, 267, W+4, 275), .78, 3, mat=VER); s.piece(rect(92, 304, W+4, 310), .5, 2, mat=VER)
    # poêle
    s.piece(rect(30, -4, 54, 150), .5, 11, mat=FER, loin=.2); [s.piece(rect(26, y, 58, y+8), .66, 3, loin=.2) for y in (40, 92, 142)]; s.tube([(42, 118), (-10, 118)], 18, ton=.48, r=8, loin=.2)
    s.piece(forme((2, 300), (-4, 262), (0, 206), (20, 168), (42, 160), (64, 168), (84, 206), (88, 262), (82, 300)), .56, 30); s.piece(forme((6, 178), (42, 168), (78, 178), (76, 188), (42, 180), (8, 188)), .75, 3); s.piece([(-6, 292), (90, 292), (96, 305), (-12, 305)], .62, 5); [s.piece([(-6, y), (88, y), (88, y+7), (-6, y+7)], .7, 3) for y in (272,)]; [s.rivet(x, 275.5, 1.7) for x in range(2, 88, 12)]
    s.piece([(12, 268), (12, 218)]+[(42+30*math.cos(a), 218+26*math.sin(a)) for a in np.linspace(math.pi, 2*math.pi, 14)]+[(72, 218), (72, 268)], .74, 4, mat=LAI); porte = [(18, 263), (18, 218)]+[(42+24*math.cos(a), 218+20*math.sin(a)) for a in np.linspace(math.pi, 2*math.pi, 14)]+[(66, 218), (66, 263)]
    dallage(s, r, 310, VER, 10, 4, 2.2, .34, False); s.ton[298:310, :92] = np.maximum(s.ton[298:310, :92], .3); damier = ((np.floor((X-320)/np.maximum(6, 14+(Y-310)*.5))+np.floor((Y-310)/9)) % 2 > 0) & (Y > 310); s.ton[damier] *= .72
    s.fixe(); o = []
    for f in range(6):
        s.rend(); ph = T2*f/6; s.creux(porte, .03, .52); s.flammes(42, 262, 22, 56, ph); [s.tube([(x, 200), (x, 264)], 2.4, ton=.5, r=1.5, ombre=False) for x in (30, 42, 54)]; s.tube([(17, 236), (67, 236)], 2.4, ton=.5, r=1.5, ombre=False)
        # les prêts : orange, tenus par une chaîne
        for i, x in enumerate((150, 226, 306, 392, 470, 556)):
            if i == 3: s.piece(rond(x, 262, 9, 6), .6, 3, mat=LAI)
            else: s.lingot(x, 260, '', .67+.02*math.sin(ph+i), 1, 11+i % 2*3, 7)
            s.chaine([(x+15, 264), (x+24, 272+math.sin(ph+i)), (x+24, 286)], .8, 4, 1.4, LAI)
        s.gerbe(60, 244, f, 6, 6, 3, (.5, 3.5), (-3, 0), .5, .9, None, .9); im, _ = s.image(1.35, .84); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_alias', 'r_prete', 'r_double', 'r_tranche', 'r_pendante')}
G.update({'r_checker': (r_checker, 8, 8), 'm-boss3': (m_boss3, 5, 0), 'm-cor3': (corniche(1, VER), 1, 0), 'd-prets': (d_prets, 7, 0)})
G.update({f'm3-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-prets': (0, W, 0, H)}
