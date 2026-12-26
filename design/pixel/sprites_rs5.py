"""Rust, zone 5 : le Quai des Rebuts. Une pièce ratée porte une étiquette. Ce qui explose, c'est qu'on ne l'a pas lue."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def r_err():
    """Baril Étiqueté : il te montre Ok. Le vent retourne l'étiquette une seconde : Err."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.92); x, y = 304, 240; a = math.pi*(doux((t-.34)/.14)-doux((t-.70)/.10)); c = math.cos(a); err = c < 0; pris = .42 < t < .78; s.ombre(x+8, 62)
        pattes(s, [((x-22, 280), (x-28, SOL)), ((x+22, 280), (x+28, SOL))])
        s.piece(forme((x-34, y-54), (x, y-57), (x+34, y-54), (x+45, y), (x+36, y+46), (x, y+49), (x-36, y+46), (x-45, y), n=8), .62, 20, mat=CUI)
        for a_ in (-26, -12, 2, 17, 30): s.creux(courbe_(x, y, a_, 54), .14)
        for b, w in ((-44, 38), (-20, 44), (20, 44), (40, 39)): s.piece(courbe((x-w, y+b-1), (x, y+b+2), (x+w, y+b-1))+courbe((x+w, y+b+6), (x, y+b+9), (x-w, y+b+6)), .74, 3, mat=LAI); [s.rivet(x+w*q, y+b+4.5, 1.5) for q in (-.7, .7)]
        s.piece(rond(x, y-55, 33, 6), .7, 4, mat=CUI); s.creux(rond(x, y-55.5, 26, 3.6), .08)
        for k in (-1, 1): s.oeil(x+k*16, y-3, 11.5, k, f == 11, (-.9 if pris else .7), -.2, -.8 if pris else .1)
        s.creux(forme((x-10, y+15), (x, y+(12 if pris else 14)), (x+10, y+15), (x+6, y+(20 if pris else 17)), (x-6, y+(20 if pris else 17))), .03, .6)
        # fuite, qu'il cache avec son pied
        s.creux(rond(x-31, y+32, 3), .03, .9); s.creux(s.trait([(x-31, y+33), (x-34, y+44), (x-35, SOL-1)], 2.4), .03, .82); s.creux(rond(x-36, SOL-1, 9, 2), .03, .66)
        # le bras et la pancarte
        s.tube(courbe((x+42, y+6), (x+60, y+14), (x+72, y+2)), [10, 8, 8], ton=.6, r=4); s.tube([(x+72, y+16), (x+72, y-34)], 5, ton=.7, r=2, mat=CUI); w = max(2.5, 27*abs(c)); X_ = x+72; s.piece([(X_-w-3, y-68), (X_+w+3, y-68), (X_+w+3, y-34), (X_-w-3, y-34)], .82, 3, mat=LAI)
        if w > 18: s.creux([(X_-w+2, y-63), (X_+w-2, y-63), (X_+w-2, y-39), (X_-w+2, y-39)], .05); g = s.grave(X_, y-51, 'Err' if err else 'Ok', 2, .97 if err else 0, .03 if err else 1., False); err or s.clair(g)
        s.piece(rond(X_, y+2, 6.5), .72, 4); s.gerbe(x-35, SOL-3, f, n, 6, 4, (-1.6, 1.6), (-2, -.5), .3, .3, None, .8, SOL); o.append(s.image())
    return o
def courbe_(x, y, a, h):
    """Douelle : une ligne qui suit le ventre du baril."""
    p = courbe((x+a*.78, y-h+4), (x+a, y), (x+a*.82, y+h-10)); return p+[(u+1.3, v) for u, v in p[::-1]]
def r_unwrap():
    """Colis unwrap() : la mèche est courte. S'il n'y a rien dedans, il emporte tout le quai."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.92); x, y = 316, 240; m = min(1, t/.56); gros = 1+.10*doux((t-.48)/.10); boum = .58 < t < .80; s.ombre(x, 48)
        if not boum:
            re = doux((t-.80)/.12) if t >= .80 else 1; r_ = 45*gros*max(.35, re); y0 = SOL-14-r_
            pattes(s, [((x-20, y0+r_*.8), (x-26, SOL)), ((x+20, y0+r_*.8), (x+26, SOL))]); s.piece(rond(x, y0, r_), .56, r_*.8); s.piece([(x-14, y0-r_-9), (x+14, y0-r_-9), (x+16, y0-r_+6), (x-16, y0-r_+6)], .74, 4, mat=LAI)
            if re > .9:
                [s.tube([(x-r_*.99, y0+r_*.16+d), (x, y0+r_*.32+d), (x+r_*.99, y0+r_*.16+d)], 3, ton=.75, r=2, mat=LAI, ombre=False) for d in (0,)]
                for k in (-1, 1): s.oeil(x+k*17, y0-9, 11*gros+(2 if t > .46 else 0), k, False, 0, -.9 if t > .2 else -.4, -.9 if t > .36 else 0)
                s.creux(forme((x-8, y0+9), (x, y0+7), (x+8, y0+9), (x+6, y0+9+3+7*(t > .4)), (x-6, y0+9+3+7*(t > .4))), .03, .7 if t < .4 else .95)
                s.plaque(x, y0+29, 'unwrap()', 1)
                p = courbe((x, y0-r_-8), (x+8, y0-r_-24), (x+28, y0-r_-26), (x+42, y0-r_-12), (x+56, y0-r_-16)); q = p[:max(2, int(len(p)*(1-m*.9)))] if t < .58 else p; s.tube(q, 3.6, ton=.9, r=2, mat=GRE); u, v = q[-1]
                if t < .58: s.creux(rond(u, v, 4.5), .03, 1.); s.gerbe(u, v, f, n, 26, int(t*100), (-3, 3), (-3.4, 1), .3, .3, None, 1.)
        if boum:
            k = (t-.58)/.22; R_ = lerp(56, 98, doux(k*1.4)); c = 1-.55*k
            for q, ch in ((1, .62*c+.1), (.78, .85*c+.1), (.52, 1.05*c)): s.creux([(x+R_*q*(1 if i % 2 else .62)*math.cos(T2*i/22+.1*q), max(SOL-150, min(SOL, y-4+R_*q*(.92 if i % 2 else .55)*math.sin(T2*i/22+.1*q)))) for i in range(22)], .03, ch)
            g = random.Random(4)
            for i in range(9): b = T2*i/9+.3; d = R_*(.5+.5*k); u, v = x+d*1.02*math.cos(b), min(SOL-4, y-4+d*.85*math.sin(b)); s.piece(tf(u, v, g.random()*360+k*200)((-7, -4), (5, -6), (8, 3), (-3, 6)), .7, 3, mat=(FER, LAI)[i % 2])
            s.glyphe(x, y-6, 'None', 3, .0, .95) if k > .45 else None
        s.gerbe(x, y, f, n, 60, 9, (-7, 7), (-7, 0), .5, .3, .58, 1., SOL)
        if .78 < t < .99: [s.bouffee(x+a*(1+t), SOL-10-b-60*(t-.78), 13*(1.25-t)*2.4, .5) for a, b in ((-34, 0), (-8, 6), (20, 2), (40, 0))]
        o.append(s.image())
    return o
def r_question():
    """Périscope ? : l'erreur remonte par le tuyau. En haut, la fonction rend (), et elle retombe."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 308; bl = pic(t, .50, .07); s.ombre(x, 48)
        pattes(s, [((x-20, 280), (x-32, SOL)), ((x+20, 280), (x+32, SOL))])
        c = courbe((x, 246), (x, 216), (x+18, 200), (x+42, 182), (x+44, 154), (x+22, 134), (x-10, 132), (x-32, 148), (x-36, 166)); s.tube(c, [25, 25, 24, 24, 24], ton=.62, r=10, mat=CUV)
        for i in range(4, len(c)-3, 7): (a, b), (u, v) = c[i], c[i+1]; l = math.dist(c[i], c[i+1]) or 1; nx, ny = -(v-b)/l*14, (u-a)/l*14; s.tube([(a+nx, b+ny), (a-nx, b-ny)], 6, ton=.8, r=3, mat=LAI)
        s.piece([(x-54, 166), (x-18, 166), (x-18, 175), (x-54, 175)], .82, 3, mat=LAI)
        # l'erreur dans le tuyau : trois lucarnes s'allument l'une après l'autre
        for i in range(2, len(c)-2, 3): u = i/len(c); v = max(0, 1-abs(t/.46-u)/.10)*(t < .5); s.creux(rond(*c[i], 4.2), .04, v if v > .32 else 0)
        # le point du ? : la chaudière, et sa tête
        s.piece(rond(x, 264, 31, 27), .6, 15); s.piece([(x-15, 236), (x+15, 236), (x+15, 245), (x-15, 245)], .8, 3, mat=LAI); [s.rivet(x+26*math.cos(a), 264+22*math.sin(a), 1.7) for a in (.5, 1.1, 2.05, 2.65)]
        for k in (-1, 1): s.oeil(x+k*13, 259, 9, k, False, -.7 if t > .4 else .4*math.cos(T2*t), -.9 if t < .5 else .8, -.6 if t > .5 else .3)
        s.creux(forme((x-8, 277), (x, 275), (x+8, 277), (x+5, 281), (x-5, 281)), .03, .7)
        # la sortie : bouchée par ()
        X_ = x-36; s.ecran(X_-2+2*bl, 190+2*bl, '()', 2, mat=LAI)
        if .5 < t < .93: u = (t-.5)/.24; v = min(1, u); s.lingot(X_-22-22*v, min(SOL-8, 188-20*math.sin(min(1, u*1.1)*math.pi)*.8+(SOL-8-188)*v*v), 'Err', max(.35, .98-.9*max(0, t-.6)), 1, 0, 8)
        s.gerbe(X_, 180, f, n, 24, 5, (-4, 3), (-3, 0), .45, .34, .48, 1., SOL); o.append(s.image())
    return o
def r_debord():
    """Citerne u8 : elle va jusqu'à 255. On verse encore."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 316; niv = min(1, .55+t*.95) if t < .86 else lerp(1, .55, doux((t-.86)/.13)); d = .46 < t < .88; num = '253' if t < .16 else '254' if t < .32 else '255' if t < .47 else '256'; vib = 1.5*math.sin(t*88)*d; x += vib; s.ombre(x, 70); pattes(s, [((x-34, 278), (x-44, SOL)), ((x+34, 278), (x+44, SOL))])
        # cuve de verre
        s.piece([(x-44, 178), (x+44, 178), (x+44, 246), (x-44, 246)], .5, 8); s.creux([(x-37, 180), (x+37, 180), (x+37, 244), (x-37, 244)], .05); y0 = 244-64*niv; s.creux([(x-37, 244)]+[(x+a, y0+1.6*math.sin(T2*t*2+a*.16)) for a in range(-37, 38, 4)]+[(x+37, 244)], .03, .94); s.creux([(x-37, 244), (x-37, y0+16), (x+37, y0+16), (x+37, 244)], .03, .78); s.creux([(x-37, 244), (x-37, y0+36), (x+37, y0+36), (x+37, 244)], .03, .64)
        for i in range(5): b = 190+i*12; s.piece([(x+26, b), (x+37, b), (x+37, b+2), (x+26, b+2)], 1., 1, mat=LAI, ombre=False)
        [s.tube([(x+a, 180), (x+a, 246)], 4, ton=.7, r=2) for a in (-41, -13, 14, 41)]
        # socle, compteur
        s.piece([(x-52, 244), (x+52, 244), (x+47, 284), (x-47, 284)], .6, 9, mat=CUV); s.piece([(x-55, 240), (x+55, 240), (x+55, 249), (x-55, 249)], .8, 3, mat=LAI)
        for i, c in enumerate(num): s.piece([(x-29+i*20, 254), (x-11+i*20, 254), (x-11+i*20, 277), (x-29+i*20, 277)], .85, 3, mat=LAI); s.creux([(x-26+i*20, 257), (x-14+i*20, 257), (x-14+i*20, 274), (x-26+i*20, 274)], .05); g = s.grave(x-20+i*20, 265.5, c, 2, 0 if not d else (.98 if f % 2 else .7), 1. if not d else .03, False); d or s.clair(g)
        # tête : le couvercle, soulevé par le trop-plein
        e = 9*doux((t-.44)/.08)*(1-doux((t-.86)/.1)); a = 5*math.sin(t*60)*d; T_ = tf(x, 178-e, a); s.piece(T_(*forme((-50, 0), (-44, -22), (-22, -38), (0, -41), (22, -38), (44, -22), (50, 0))), .62, 14); s.piece(T_((-54, -5), (54, -5), (54, 4), (-54, 4)), .78, 3, mat=LAI); s.piece(T_((-8, -50), (8, -50), (10, -37), (-10, -37)), .8, 3, mat=LAI)
        for k in (-1, 1): (u, v), = T_((k*18, -19)); s.oeil(u, v, 11, k, f == 2, 0, .9 if t < .45 else -.6, -.8 if t > .4 else .3)
        if d:
            for k in (-1, 1): s.creux(s.trait(courbe((x+k*38, 176), (x+k*52, 178), (x+k*58, 210), (x+k*60, SOL-1)), [7, 6, 5]), .03, .97); s.creux(rond(x+k*62, SOL-1, 17, 2.4), .03, .8)
        s.gerbe(x-60, SOL-4, f, n, 14, 3, (-3, 3), (-3.6, -1), .4, .3, .56, 1., SOL); s.gerbe(x+60, SOL-4, f, n, 14, 6, (-3, 3), (-3.6, -1), .4, .3, .56, 1., SOL); o.append(s.image())
    return o
def r_from():
    """Raccord Carré : une erreur carrée, un trou rond. Il prend de l'élan."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); el = doux((t-.06)/.26)-doux((t-.36)/.10)*2.05+doux((t-.60)/.34)*1.05; choc = pic(t, .47, .07); x = 292-30*el; x = min(x, 322); y = 246; ph = T2*t*4; court = t < .45 or t > .6; w = 384; s.ombre(x, 44); s.ombre(w+10, 34)
        # la bride : ronde
        s.piece([(w-14, SOL), (w-14, 168), (w+30, 168), (w+30, SOL)], .56, 10, mat=GRE); s.piece([(w-20, SOL), (w-18, SOL-10), (w+34, SOL-10), (w+36, SOL)], .66, 4, mat=GRE); s.piece(rond(w-12, 236, 13, 34), .75, 6, mat=LAI); s.creux(rond(w-13, 236, 8, 24), .02, .34); [s.rivet(w-12+10.4*math.cos(q), 236+29*math.sin(q), 1.6, 1) for q in (.6, 1.57, 2.5, 3.8, 4.71, 5.6)]; s.plaque(w+8, 184, 'Mon', 1)
        for k in (-1, 1):
            u = 12*math.sin(ph+(k > 0)*math.pi)*court; v = max(0, 6*math.cos(ph+(k > 0)*math.pi))*court; s.tube([(x+k*14, y+20), (x+k*15+u*.6, 282), (x+k*15+u, SOL-5-v)], [12, 9, 8], ton=.55, r=4); s.piece([(x+k*15+u-8, SOL-v), (x+k*15+u-6, SOL-8-v), (x+k*15+u+8, SOL-8-v), (x+k*15+u+14, SOL-v)], .7, 3)
        # le corps : carré, franchement carré
        T_ = tf(x, y, -7*choc+4*el*(t < .4)); e = 6*choc; s.piece(T_((26, -22), (52-e, -22), (52-e, 18), (26, 18)), .72, 4, mat=LAI); s.piece(T_((-36, -34), (32-e, -34), (32-e, 28), (-36, 28)), .62, 9, mat=CUV); s.piece(T_((-40, -38), (36-e, -38), (36-e, -29), (-40, -29)), .8, 3, mat=LAI); [s.rivet(*T_(p)[0], 1.9, 1, LAI) for p in ((-30, 21), (25, 21))]
        for k in (-1, 1): (u, v), = T_((k*14-2, -13)); s.oeil(u, v, 10, k, choc > .4, .9 if t < .5 else math.cos(f*2), 0 if t < .5 else math.sin(f*2), .9 if t < .45 else -.5)
        (u, v), = T_((-3, 14)); s.plaque(u, v, 'io::Err', 1)
        if .5 < t < .8: [s.piece([(x+20*math.cos(T2*(t*2+i/3))+j*0, y-50+6*math.sin(T2*(t*2+i/3))-4), (x+20*math.cos(T2*(t*2+i/3))+4, y-50+6*math.sin(T2*(t*2+i/3))), (x+20*math.cos(T2*(t*2+i/3)), y-46+6*math.sin(T2*(t*2+i/3))), (x+20*math.cos(T2*(t*2+i/3))-4, y-50+6*math.sin(T2*(t*2+i/3)))], .9, 2, chaud=.9) for i in range(3) for j in (0,)]
        s.gerbe(w-18, 238, f, n, 30, 5, (-6, 1), (-4, 2), .4, .32, .45, 1., SOL); o.append(s.image())
    return o
def r_fourneau():
    """Le Haut-Fourneau Panique : il a mangé tous les unwrap(). Un œil est un manomètre, et l'aiguille est dans le rouge."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 128, 4); Mi = lambda p: [(cx+a, b) for a, b in p]+[(cx-a, b) for a, b in p[::-1]]
    # sifflets, derrière
    for k in (-1, 1): s.tube(courbe((cx+k*70, 214), (cx+k*118, 214), (cx+k*128, 180), (cx+k*122, 112)), [22, 20, 18, 17], ton=.52, r=8, mat=CUV); [s.piece([(cx+k*122-13+k*b, y), (cx+k*122+13+k*b, y), (cx+k*122+13+k*b, y+8), (cx+k*122-13+k*b, y+8)], .8, 3, mat=LAI) for y, b in ((106, 0), (152, 4))]; s.piece([(cx+k*122-9, 82), (cx+k*122+9, 82), (cx+k*122+11, 106), (cx+k*122-11, 106)], .7, 5, mat=LAI); s.creux([(cx+k*122-7, 90), (cx+k*122+7, 90), (cx+k*122+7, 95), (cx+k*122-7, 95)], .03, .7)
    # quatre pieds, une arche
    for k in (-1, 1): s.piece([(cx+k*42, 262), (cx+k*88, 262), (cx+k*94, sol), (cx+k*46, sol)], .54, 11, mat=GRE); s.piece([(cx+k*40, sol), (cx+k*42, sol-11), (cx+k*96, sol-11), (cx+k*100, sol)], .7, 4); [s.creux(s.trait([(cx+k*44, y), (cx+k*92, y)], 1.3), .12) for y in (286, 302, 318)]
    s.creux([(cx-42, 270), (cx+42, 270), (cx+42, 280), (cx-42, 280)], .04)
    # la tour
    s.piece(Mi([(34, 72), (40, 104), (62, 142), (90, 186), (94, 222), (80, 252), (72, 276)]), .58, 34); s.piece(Mi([(46, 59), (40, 75)]), .7, 5, mat=LAI)
    for a, y, h in ((43, 98, 8), (92, 200, 0), (86, 242, 9), (75, 268, 9)):
        if h: s.piece([(cx-a, y), (cx+a, y), (cx+a-1, y+h), (cx-a+1, y+h)], .78, 3, mat=CUV); [s.rivet(cx+u, y+h/2, 1.8, 1, LAI) for u in range(-a+8, a-4, 14)]
    s.ecran(cx, 88, 'unwrap()', 1, .98, mat=LAI)
    # avaloirs de laiton : tout ce qu'il a déjà avalé
    for x, y, a in ((cx-58, 180, -14), (cx+60, 184, 12)): T_ = tf(x, y, a); s.piece(T_((-17, -8), (17, -8), (17, 8), (-17, 8)), .85, 3, mat=LAI); s.grave(x, y, '?', 1, relief=False)
    fentes = [[(cx-76, 206), (cx-66, 218), (cx-72, 228), (cx-60, 240)], [(cx+78, 200), (cx+68, 212), (cx+76, 224), (cx+66, 236)], [(cx-30, 108), (cx-38, 120), (cx-32, 130), (cx-46, 142)], [(cx+34, 110), (cx+42, 122), (cx+38, 134)], [(cx-52, 258), (cx-44, 266)], [(cx+50, 256), (cx+56, 266)]]
    s.fixe(); o = []
    for f in range(N):
        s.rend(); ph = T2*f/N; b = math.sin(ph); v = (1, -1)[f % 2]
        [s.creux(s.trait(p, [2, 3, 1.6]), .03, .78+.2*math.sin(ph*2+i)) for i, p in enumerate(fentes)]
        # gueulard
        s.flammes(cx, 61, 36, 17, ph); s.gerbe(cx, 57, f, N, 26, 4, (-4, 4), (-5, -1.6), .45, .9, None, 1.)
        # œil gauche ouvert, œil droit en manomètre
        x = cx-30; s.piece(rond(x, 152, 21), .8, 6, mat=LAI); s.creux(rond(x, 152, 16), .02); s.creux(rond(x, 152, 14), .03, .72); s.creux(rond(x, 152, 11), .03, 1.); s.creux(rond(x+2*v, 152+v, 3, 5), .01)
        x = cx+30; s.piece(rond(x, 152, 23), .82, 6, mat=LAI); s.creux(rond(x, 152, 18), .02); m, y0, x0 = s.poly(rond(x, 152, 17)); S = np.s_[y0:y0+m.shape[0], x0:x0+m.shape[1]]; s.ton[S][m] = 1.; s.lune[S][m] = .35; s.mat[S][m] = GRE
        for i in range(9): a = math.radians(140+i*32.5); q = i > 5; s.creux(s.trait([(x+15*math.cos(a), 152+15*math.sin(a)), (x+11*math.cos(a), 152+11*math.sin(a))], 2.4 if q else 1.6), .03, .66 if q else 0); g = s.lune
        a = math.radians(385+9*v+5*b); s.creux(s.trait([(x-4*math.cos(a), 152-4*math.sin(a)), (x+13*math.cos(a), 152+13*math.sin(a))], [3.4, 1.6]), .02, .60); s.creux(rond(x, 152, 3), .02); m2 = s.poly(rond(x, 152, 3)); s.lune[m2[1]:m2[1]+m2[0].shape[0], m2[2]:m2[2]+m2[0].shape[1]][m2[0]] = 0
        for k in (-1, 1): s.piece([(cx+k*8, 138), (cx+k*52, 122+3*v), (cx+k*54, 128+3*v), (cx+k*10, 147)], .85, 4)
        s.piece(rond(cx, 176, 9, 6), .75, 4, mat=LAI)
        # la gueule : porte de four, ouverte
        s.piece(Mi([(46, 188), (54, 200), (50, 236), (40, 246)]), .74, 5, mat=GRE); s.dents(cx, 196, 43, 42, 8, .84+.12*b); s.flammes(cx, 238, 20, 26, ph)
        # vapeur
        for k in (-1, 1): [s.bouffee(cx+k*(122+4*i)+2*math.sin(ph+i), 74-((f/N+i/3) % 1)*24-i*2, 5+9*((f/N+i/3) % 1), .62-.25*((f/N+i/3) % 1)) for i in range(3)]
        im, al = s.image(1.05, .95); 
        if f % 2: im = np.roll(im, 1, 1); al = np.roll(al, 1, 1)
        al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); al[:43] = 0; o.append((im, al))
    return o
def m_boss5():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; ph = T2*f/4; s.ombre(x, 30, 4)
        for k in (-1, 1): s.piece([(x+k*9, y-18), (x+k*20, y-18), (x+k*22, y), (x+k*11, y)], .55, 3, mat=GRE); s.tube(courbe((x+k*16, y-30), (x+k*28, y-32), (x+k*29, y-50)), 6, ton=.6, r=3, mat=CUV); s.bouffee(x+k*29, y-55-f*2, 3+f, .6)
        s.piece([(x-8, y-64), (x+8, y-64), (x+11, y-50), (x+23, y-34), (x+19, y-16), (x-19, y-16), (x-23, y-34), (x-11, y-50)], .6, 9); s.piece([(x-11, y-68), (x+11, y-68), (x+9, y-62), (x-9, y-62)], .8, 2, mat=LAI); s.flammes(x, y-67, 8, 9+f % 2*2, ph)
        for k in (-1, 1): s.piece(rond(x+k*7, y-42, 5.4), .8, 2, mat=LAI); s.creux(rond(x+k*7, y-42, 3.2), .02, 1.)
        s.creux([(x-10, y-31), (x+10, y-31), (x+8, y-21), (x-8, y-21)], .02, .8); [s.creux(s.trait([(x+a, y-32), (x+a, y-20)], 1), .7) for a in (-5, 0, 5)]; s.gerbe(x, y-70, f, 4, 9, 3, (-3, 3), (-4, -1), .9, .8, None, 1.); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0:   # caisse étiquetée Err
            s.piece([(x-14, y), (x-14, y-23), (x+14, y-23), (x+14, y)], .6, 3, mat=CUI); [s.creux(s.trait([(x-13, y-b), (x+13, y-b)], 1), .12) for b in (8, 16)]; [s.piece([(x+a-2, y), (x+a-2, y-23), (x+a+2, y-23), (x+a+2, y)], .7, 2, mat=CUI) for a in (-12, 12)]; s.piece([(x-6, y-15), (x+7, y-16), (x+7, y-8), (x-6, y-7)], .95, 1.5, chaud=.7)
        elif v == 1:  # bitte d'amarrage et cordage
            s.piece([(x-9, y), (x-6, y-5), (x-5, y-15), (x+5, y-15), (x+6, y-5), (x+9, y)], .62, 4); s.piece(rond(x, y-17, 9, 4), .78, 3); s.tube(courbe((x-6, y-8), (x+3, y-5), (x+12, y-3), (x+17, y-1)), 2.4, ton=.9, r=1.5, mat=GRE); s.tube([(x-6, y-10), (x+6, y-10)], 2.4, ton=.9, r=1.5, mat=GRE)
        elif v == 2:  # tas de rebuts
            for i, (a, b, m) in enumerate(((-9, -3, FER), (7, -3, CUV), (-2, -8, LAI), (0, -2, FER), (4, -13, FER))): s.piece(tf(x+a, y+b, i*50)((-7, -4), (6, -5), (8, 4), (-5, 5)), .65, 3, mat=m)
            s.roue(x-7, y-13, 5, 7, 0, 2.4, LAI, .7); s.tube([(x+6, y-10), (x+14, y-22)], 2.4, ton=.7, r=1.5)
        else:         # balise
            [s.tube([(x+k*8, y-1), (x+k*3, y-26)], 2.4, ton=.65, r=1.5) for k in (-1, 1)]; s.tube([(x-6, y-12), (x+6, y-12)], 2, ton=.6, r=1); s.creux(rond(x, y-31, 4), .04, .8); s.piece([(x-6, y-35), (x, y-41), (x+6, y-35)], .75, 2, mat=CRA); s.piece([(x-6, y-28), (x+6, y-28), (x+5, y-25), (x-5, y-25)], .75, 1.5, mat=LAI)
        return [s.image()]
    return g
def fumee(s, x, y, n=11, dx=34):
    for i in range(n): u = i/n; m = np.hypot(X-x-dx*u*u-2*math.sin(i*1.7), (Y-y+u*46)*1.2) < 2.5+8*u; s.lune[m] = np.minimum(s.lune[m], .17-.05*u); s.ton[m] = .5
def d_quai():
    """Le quai, la nuit : les scories tombent à la mer. Au bout de la jetée, le phare lit les étiquettes."""
    s = decor(MAR, .5); r = random.Random(8); hm, hz = 224, 292
    astre(s, Y < hm, 206, 96, 29, 5, .10, .30)
    # l'autre rive : cheminées, grues, fenêtres
    s.piece([(84, hm)]+[(x, hm-r.randint(6, 26)) for x in range(84, W+20, 17)]+[(W+10, hm)], .26, 3, loin=1, mat=MAR, rouille=.05)
    for x, h in ((128, 44), (158, 30), (330, 50), (362, 36), (470, 46), (590, 40)): s.piece(rect(x-4, hm-h, x+4, hm), .28, 2, loin=.9, mat=MAR); s.creux(rect(x-3, hm-h, x+3, hm-h+2), .05, .62); fumee(s, x, hm-h-3)
    for x in (246, 418, 540): s.tube([(x, hm), (x, hm-66)], 3, ton=.3, r=2, loin=.9, mat=MAR); s.tube([(x-14, hm-60), (x+36, hm-66)], 2.6, ton=.3, r=2, loin=.9, mat=MAR); s.tube([(x, hm-78), (x+34, hm-66)], 1.2, ton=.3, r=1, loin=.9, mat=MAR); s.tube([(x+30, hm-66), (x+30, hm-40)], 1, ton=.3, r=1, loin=.9, mat=MAR)
    for x in range(100, W, 23): s.creux(rect(x, hm-6, x+2, hm-4), .05, .5+.1*(x % 3))
    # le phare
    s.piece([(286, hm+8), (290, 156), (304, 156), (308, hm+8)], .5, 6, loin=.6, mat=GRE); [s.piece([(289-(y-156)*.06, y), (305+(y-156)*.06, y), (305+(y-156)*.06, y+9), (289-(y-156)*.06, y+9)], .42, 3, loin=.6, mat=CRA) for y in (170, 192, 212)]; s.piece(rect(285, 152, 309, 157), .6, 2, loin=.5, mat=LAI); s.piece([(289, 138), (297, 128), (305, 138)], .55, 2, loin=.5, mat=CRA); s.piece([(270, hm+12), (278, hm+2), (318, hm+2), (326, hm+12)], .4, 3, loin=.7, mat=MAR)
    # chaland de ferraille
    s.piece([(372, 244), (392, 250), (560, 250), (586, 238), (572, 276), (388, 276)], .46, 6, loin=.4, mat=CUV); 
    for i in range(38): x = r.randint(398, 556); y = 250-r.randint(0, int(18*(1-abs(x-477)/84)+1)); s.piece(tf(x, y, r.random()*180)((-8, -3), (7, -5), (8, 3), (-6, 5)), .4+r.random()*.2, 2, loin=.5, mat=r.choice((FER, CUV, LAI)))
    # tour à scories
    for x in (6, 34, 66, 88): s.piece(rect(x-4, 96, x+4, hz+8), .5, 3); [s.rivet(x, y, 1.3) for y in range(104, hz, 18)]
    for y in (150, 214, 262): s.piece(rect(-4, y, 94, y+7), .62, 3)
    for x0, x1 in ((6, 34), (66, 88)): [s.tube([(x0, y), (x1, y+50)], 3, ton=.44, r=2) for y in (160, 222)]
    s.piece([(-12, 62), (100, 62), (84, 150), (8, 150)], .58, 16); s.piece([(-16, 54), (104, 54), (100, 66), (-12, 66)], .78, 4, mat=LAI); s.piece([(16, 90), (72, 90), (68, 132), (20, 132)], .72, 4, mat=LAI)
    s.piece([(30, 146), (62, 146), (62, 172), (118, 262), (104, 270), (30, 190)], .6, 6); s.creux([(37, 150), (55, 150), (55, 175), (112, 262), (106, 265), (37, 188)], .03, .6)
    # quai
    dallage(s, r, 302, MAR, 9, 4, 3.4, .36, False); s.piece(rect(-4, hz-2, W+4, 304), .58, 5, mat=CUI); [s.creux(rect(x, hz, x+1, 303), .1) for x in range(20, W, 58)]; s.piece(rect(-4, hz-5, W+4, hz+1), .74, 2, mat=CUI)
    for x in (336, 520): s.piece([(x-10, 304), (x-7, 292), (x-6, 280), (x+6, 280), (x+7, 292), (x+10, 304)], .56, 5); s.piece(rond(x, 278, 11, 4), .75, 3)
    s.tube(courbe((342, 290), (400, 306), (470, 306), (514, 290)), 3, ton=.8, r=2, mat=GRE)
    # masque de la mer, calculé une fois
    eau = (Y >= hm) & (Y < hz-5) & (s.lune >= 0) & (s.ton == .5) & (s.loin == 1); s.fixe(); o = []; n1 = bruit(W, H, (26, 3), 14, 2)
    for f in range(6):
        s.rend(); ph = T2*f/6; k = (Y-hm)/(hz-hm); vague = np.sin(Y*T2/(3+5*np.clip(k, 0, 1))+n1*13+ph); L = .05+.07*k+.05*(vague > .55); d = np.abs(X-206-5*np.sin(Y*.7+ph)); L += np.where((d < 15+22*k) & (vague > -.15+d/60), .62, 0); s.ton[eau] = .75; s.lune[eau] = L[eau]
        d = np.abs(X-112+3*np.sin(Y*.9-ph)); m = eau & (Y > 262) & (d < 30) & (vague > .1+d/50); s.t0[m] = .58
        s.creux(rect(290, 140, 304, 151), .04, .62+.36*max(0, math.sin(ph))); s.tube([(297, 139), (297, 152)], 1.4, ton=.4, r=1, ombre=False)
        [s.creux(s.trait([(21, 131-6*i), (67, 131-6*i)], 7), .03, c) for i, c in enumerate((.98, .9, .8, .72, .62))]
        for j in range(5): u = ((j+f/6)/5) % 1; q = courbe((46, 152), (47, 182), (76, 222), (109, 264)); a = q[int(u*(len(q)-1))]; s.creux(rond(a[0], a[1], 5.4, 5), .03, .97-.2*u)
        s.creux(s.trait([(109, 264), (114, 272), (115, 285)], [8, 6, 5]), .03, .92); s.creux(rond(115, 285, 13, 2.4), .03, .8); [s.bouffee(116+7*math.sin(i*2+ph)+i*4, 280-((f/6+i/4) % 1)*46, 4+9*((f/6+i/4) % 1), .5-.34*((f/6+i/4) % 1)) for i in range(4)]
        s.gerbe(114, 283, f, 6, 14, 3, (-3, 3), (-4, -1), .7, .9, None, 1., 288); im, _ = s.image(1.3, .86); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_err', 'r_unwrap', 'r_question', 'r_debord', 'r_from')}
G.update({'r_fourneau': (r_fourneau, 9, 1), 'm-boss5': (m_boss5, 5, 0), 'm-cor5': (corniche(1, CUI), 1, 0), 'd-quai': (d_quai, 7, 0)})
G.update({f'm5-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-quai': (0, W, 0, H)}
