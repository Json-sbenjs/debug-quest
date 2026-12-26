"""Rust, zone 8 : le Cœur du Réacteur. Tout ce que le compilateur ne peut plus vérifier est derrière une porte ronde."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def r_fil():
    """Fil Perdu : une araignée-bobine. Elle lance un fil d'exécution, n'attend pas join(), et il casse."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.83); x, y = 274, 232+2*math.sin(T2*t*2); q = doux(t/.46); cas = t > .5; vie = 1 if t < .52 else max(0, 1-(t-.52)/.26); px = lerp(x+66, x+136, q); s.ombre(x, 74); s.ombre(px, 20)
        for k in (-1, 1):
            for i, (a, b) in enumerate(((34, 40), (52, 62), (66, 82))): u = 3*math.sin(T2*t*2+i*2+k); s.tube(courbe((x+k*22, y+8), (x+k*(a+8), y-26+i*12), (x+k*b+u, SOL-3)), [8, 6, 5], ton=.58, r=3); s.piece([(x+k*b+u-6, SOL), (x+k*b+u-3, SOL-6), (x+k*b+u+3, SOL-6), (x+k*b+u+6, SOL)], .7, 2)
        # la bobine : le fil est chaud, il vient d'être lancé
        s.piece([(x-27, y-28), (x+27, y-28), (x+27, y+30), (x-27, y+30)], .7, 12, chaud=.62); [s.creux(s.trait([(x-27, y+b), (x+27, y+b+3)], 1.2), .1) for b in range(-24, 28, 5)]
        for b in (-36, 30): s.piece(forme((x-40, y+b+5), (x-34, y+b), (x+34, y+b), (x+40, y+b+5), (x+34, y+b+11), (x-34, y+b+11), n=4), .74, 5, mat=CUI)
        s.piece(rond(x, y-2, 31, 23), .62, 11, mat=PRU)
        for k in (-1, 1): s.oeil(x+k*13, y-6, 10.5, k, False, .9, .3 if not cas else .7, .2 if not cas else -.8); s.creux(rond(x+k*24, y-17, 2.4), .03, .95)
        s.dents(x, y+9, 11, 7, 4, .8); s.plaque(x, y+36, 'main', 1)
        # le fil, puis les deux bouts
        a, b = (x+30, y-14), (px-10, 262)
        if t < .5: s.creux(s.trait(courbe(a, ((a[0]+b[0])/2, lerp(286, (a[1]+b[1])/2, q)), b), 2.2), .03, .97)
        elif t < .94: u = min(1, (t-.5)/.12); s.creux(s.trait(courbe(a, (a[0]+18-5*u, a[1]+6+18*u), (a[0]+lerp(34, 9, u), a[1]+lerp(12, 50, u))), 2.2), .03, .9-.5*(t-.5)); vie > .3 and s.creux(s.trait(courbe(b, (b[0]-8, b[1]+12), (b[0]-lerp(20, 6, u), SOL-3)), 2.2), .03, .85*vie)
        # la petite bobine : le travailleur ; il refroidit et s'arrête
        if t < .94:
            chute = 9*doux((t-.58)/.14); s.piece(tf(px, 276+chute, 24*doux((t-.58)/.14))((-12, -14), (12, -14), (12, 13), (-12, 13)), .7, 5, chaud=.9*vie if vie > .3 else 0); [s.piece(tf(px, 276+chute, 24*doux((t-.58)/.14))((-16, v-3), (16, v-3), (16, v+3), (-16, v+3)), .75, 2, mat=CUI) for v in (-15, 14)]
            [s.creux(rond(px+k*5, 274+chute, 2.6, 3 if vie > .3 else 1), .01) for k in (-1, 1)]; s.plaque(px, 244+chute, 'spawn', 1)
        s.gerbe((a[0]+b[0])/2, (a[1]+b[1])/2, f, n, 26, 6, (-4, 4), (-4, 1), .4, .34, .48, 1., SOL); o.append(s.image())
    return o
def r_send():
    """Pigeon !Send : on lui confie un Rc. Il bat des ailes, il décolle de trois pouces, et le colis le ramène."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.86); x = 312; eff = doux((t-.12)/.12)*(1-doux((t-.62)/.08)); h = 19*eff+2*math.sin(t*50)*(eff > .8); y = 214-h; bat = math.sin(T2*t*7/1.4)*eff; ch = 4*pic(t, .72, .05); s.ombre(x, 66-20*eff)
        T_ = tf(x, y, -7*eff)
        # queue, aile du fond
        s.piece(T_((-34, 2), (-78, -4), (-82, 6), (-76, 15), (-34, 18)), .52, 5); [s.creux(s.trait(T_((-40, 6+j*4), (-78, 0+j*6)), 1.2), .12) for j in range(3)]
        s.piece(tf(*T_((8, -8))[0], -20-58*bat*.9)((-8, 6), (-14, -34), (-6, -62), (8, -66), (16, -30), (12, 6)), .42, 5, loin=.15)
        # corps
        s.piece(T_(*forme((-44, 4), (-30, -18), (0, -26), (28, -22), (42, -2), (34, 20), (6, 32), (-26, 24))), .62, 18, mat=FER); s.piece(T_(*forme((14, -14), (36, -20), (44, 0), (34, 20), (16, 22), (22, 4))), .72, 8, mat=PRU)
        # cou, tête, casquette de facteur
        s.tube(T_((28, -10), (38, -32), (42, -48)), [30, 24, 24], ton=.6, r=10, mat=PRU); hx, hy = T_((44, -54))[0]; s.piece(rond(hx, hy, 21, 20), .66, 11); s.piece([(hx+17, hy-1), (hx+36, hy+6), (hx+18, hy+11)], .8, 3, mat=LAI)
        s.piece([(hx-19, hy-12), (hx-15, hy-26), (hx+13, hy-27), (hx+18, hy-13)], .62, 5, mat=CRA); s.piece([(hx-20, hy-14), (hx+27, hy-14), (hx+25, hy-9), (hx-20, hy-9)], .8, 2, mat=LAI)
        s.oeil(hx+5, hy+1, 9.5, 1, pic(t, .72, .06) > .4, .3, .7 if eff > .3 else .1, -.9 if eff > .3 else .2)
        # pattes et colis : trop lourd, il reste au sol
        by = SOL-23; bx = x+8
        if h < 10: [(s.tube([T_((k*11, 26))[0], (x+k*12, SOL-4)], 6, ton=.75, r=2, mat=LAI), s.piece([(x+k*12-5, SOL), (x+k*12-3, SOL-5), (x+k*12+6, SOL-5), (x+k*12+11, SOL)], .75, 2, mat=LAI)) for k in (-1, 1)] if eff < .1 else None
        [s.tube([T_((k*9, 27))[0], (bx+k*15, by-18+ch*.4)], 3, ton=.9, r=1.5, mat=GRE) for k in (-1, 1)]
        if eff < .1: pass
        s.piece([(bx-31, by-18+ch), (bx+31, by-18+ch), (bx+31, SOL), (bx-31, SOL)], .66, 6, mat=CUI); s.piece([(bx-4, by-18+ch), (bx+4, by-18+ch), (bx+4, SOL), (bx-4, SOL)], .6, 2, mat=CRA); s.ecran(bx, by+2+ch*.5, 'Rc', 2, .97, mat=LAI)
        # aile de devant
        s.piece(tf(*T_((-2, -6))[0], 8-74*bat)((12, 4), (14, -14), (2, -44), (-14, -66), (-26, -60), (-24, -30), (-14, 2)) if eff > .1 else T_((14, -8), (6, -18), (-22, -14), (-58, 4), (-54, 14), (-12, 14)), .74, 6); s.rivet(*T_((0, -7))[0], 4, 1, LAI)
        if eff > .5:
            for i in range(3): u = (t*4+i/3) % 1; s.creux(rond(hx-20-9*u, hy-14-12*u+i*5, 1.8), .03, .9-.4*u)
        s.gerbe(bx, SOL-3, f, n, 14, 5, (-5, 5), (-2, 0), .4, .25, .70, .8, SOL); o.append(s.image())
    return o
def cle(s, x, y, k, m, t):
    """Une clé, tenue par l'anneau ; k : le côté où va le panneton."""
    s.piece(rond(x, y, 8), .85, 4, mat=m); s.creux(rond(x, y, 3.4), .03); s.tube([(x+k*7, y), (x+k*30, y)], 4.4, ton=.85, r=2, mat=m); [s.piece([(x+k*a-2, y), (x+k*a+2, y), (x+k*a+2, y+8), (x+k*a-2, y+8)], .85, 1.5, mat=m) for a in (22, 28)]; s.plaque(x, y-15, t, 1)
def r_verrou():
    """Verrous Mutuels : A garde la clé de B, B garde la clé de A. Chacun tend la main. Personne ne donne."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.88); x = 316; d = doux((t-.08)/.18)*(1-doux((t-.62)/.2)); s.ombre(x, 104)
        for k, m, nom, autre in ((-1, LAI, 'A', 'B'), (1, CUV, 'B', 'A')):
            X_ = x+k*(58-5*d); y = 244; tr = 1.2*math.sin(t*70+k)*(d > .9); X_ += tr
            pattes(s, [((X_-15, 274), (X_-20, SOL)), ((X_+15, 274), (X_+20, SOL))])
            s.tube(courbe((X_-23, y-22), (X_-23, y-54), (X_, y-69), (X_+23, y-54), (X_+23, y-22)), 10, ton=.75, r=5, mat=FER)
            s.piece(forme((X_-37, y-24), (X_, y-28), (X_+37, y-24), (X_+39, y+8), (X_+30, y+34), (X_, y+38), (X_-30, y+34), (X_-39, y+8), n=6), .64, 11, mat=m); [s.rivet(X_+a, y+b, 2) for a, b in ((-29, -17), (29, -17), (-24, 28), (24, 28))]
            for j in (-1, 1): s.oeil(X_+j*13, y-7, 9.5, j, f == 1 and k < 0 or f == 12 and k > 0, -k*.9, .1, .9 if d > .5 else .2)
            s.creux(rond(X_, y+13, 5), .02, .62); s.creux([(X_-3, y+14), (X_+3, y+14), (X_+5, y+26), (X_-5, y+26)], .02, .62); s.plaque(X_, y+40, nom, 1)
            # derrière lui, la clé de l'autre, bien haut
            ky = y-34-10*d; kx = X_+k*47; s.tube(courbe((X_+k*36, y+2), (X_+k*50, y-6), (kx, ky+8)), [9, 8, 7], ton=.6, r=4, mat=m); cle(s, kx, ky, -k, CUV if m == LAI else LAI, autre)
            # devant lui, la main vide
            if d > .1: s.tube([(X_-k*35, y+4), (X_-k*(35+12*d), y+4-k*5)], 7, ton=.7, r=3, mat=m); [s.tube([(X_-k*(35+12*d), y+4-k*5), (X_-k*(35+17*d), y+4-k*5+j*4)], 3, ton=.85, r=1.5) for j in (-1, 1)]
        if .3 < t < .64: s.ecran(x, 176, '.lock()', 1, .98 if f % 2 else .7, mat=FER)
        o.append(s.image())
    return o
def r_macro2():
    """Machine à $x : elle recopie ce qu'on lui donne, tel quel, autant de fois qu'elle veut."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.92); x, y = 312, 244; fr = f % 2; ret = doux((t-.82)/.12); cx_ = lerp(-15, 15, min(1, t/.8))*(1-ret)-15*ret; lig = min(3, int(t*4.6)); s.ombre(x, 74); pattes(s, [((x-40, 280), (x-48, SOL)), ((x+40, 280), (x+48, SOL))])
        # feuille
        hf = 40+10*lig; s.piece([(x+cx_-28, y-42-hf*.8), (x+cx_+28, y-42-hf*.8), (x+cx_+28, y-36), (x+cx_-28, y-36)], .95, 2, mat=GRE)
        for i in range(lig+1): (yy := y-50-(lig-i)*12) > y-42-hf*.8+4 and s.grave(x+cx_, yy, ('$x*$x', '$x', '$x+$x', '$x;$x')[i], 1, 0, .06, False)
        # chariot
        s.tube([(x+cx_-54, y-38), (x+cx_+54, y-38)], 14, ton=.5, r=7, mat=ARD); [s.piece(rond(x+cx_+k*57, y-38, 6, 9), .8, 4, mat=LAI) for k in (-1, 1)]; s.tube([(x+cx_-57, y-44), (x+cx_-66, y-58)], 4, ton=.75, r=2)
        # corps
        s.piece([(x-48, y-30), (x+48, y-30), (x+60, y+18), (x+56, y+38), (x-56, y+38), (x-60, y+18)], .6, 11, mat=PRU); s.piece([(x-52, y-33), (x+52, y-33), (x+53, y-26), (x-53, y-26)], .78, 3, mat=LAI)
        for k in (-1, 1): s.oeil(x+k*20, y-9, 12, k, f == 8, cx_/18, -.6 if fr else -.2, .5)
        # marteaux : ils frappent
        a = (-26, 10, 24, -8)[f % 4]; fr and t < .8 and s.tube([(x, y-24), (x+a*.2+cx_*.3, y-46)], 3, ton=.95, r=1, mat=GRE)
        # clavier : ses dents
        s.creux([(x-46, y+9), (x+46, y+9), (x+52, y+33), (x-52, y+33)], .03, .5)
        for j in range(3):
            for i in range(8-j % 2): u = x-42+i*12+(j % 2)*6; e = 2*(fr and (i*3+j*5+f) % 7 == 0); s.piece(rond(u, y+13+j*8+e, 4.4, 3.4), .9, 2, mat=GRE)
        # ce qu'elle recrache
        for i in range(3):
            u = (t+i/3) % 1; X_, Y_ = x+50+56*u, y-20-54*math.sin(u*2.5)*(1-u*.2)+72*u*u
            if .04 < u < .92: s.lingot(X_, min(SOL-7, Y_), '$x', .97-.3*u, 1, 0, 8)
        s.plaque(x-24, y+45, 'macro!', 1); o.append(s.image())
    return o
def r_brut():
    """Canon *mut : un pointeur brut. Les yeux bandés, il vise n'importe où, et il tire quand même."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.88); x = 294; vis = [-10, -38, -52, -30, 2, 10, -14, -34][min(7, int(t*16))] if t < .5 else -34; a = vis if t < .5 else lerp(-34, -10, doux((t-.72)/.26)); tir = .5 <= t < .60; rec = 14*pic(t, .54, .07); X_ = x-rec; s.ombre(x, 78); y = 244
        # affût
        s.piece([(X_-62, SOL-4), (X_-20, y+2), (X_+18, y+2), (X_+30, y+26), (X_-10, y+32), (X_-52, SOL)], .58, 6, mat=CUI)
        T_ = tf(X_, y-12, a)
        # tube
        s.piece(T_((-36, -25), (6, -27), (60, -20), (60, 20), (6, 27), (-36, 25)), .6, 18, mat=FER); s.piece(T_(*rond(-36, 0, 17, 25)), .62, 12, mat=FER); s.piece(T_(*rond(-56, 0, 8)), .75, 5, mat=LAI)
        for b in (-14, 34): s.piece(T_((b, -28), (b+8, -28), (b+8, 28), (b, 28)), .8, 4, mat=LAI)
        s.piece(T_((58, -25), (70, -25), (70, 25), (58, 25)), .74, 5, mat=LAI); s.creux(T_(*rond(70, 0, 6, 18)), .02, 1. if tir else .55 if .6 <= t < .8 else 0)
        # bandeau : un œil dépasse
        (u, v), = T_((14, -7)); s.oeil(u, v, 11, 1, tir, .8*math.cos(f*2.1), .8*math.sin(f*1.7), .7); s.piece(T_((-12, -17), (35, -23), (35, -8), (-12, -2)), .92, 3, mat=GRE); s.tube(courbe(*T_((-10, -9), (-26, -26), (-40, -24+4*math.sin(T2*t*2)))), [5, 4, 3], ton=.9, r=1.5, mat=GRE); s.tube(courbe(*T_((-10, -9), (-24, -14), (-36, -8+4*math.sin(T2*t*2+1)))), [5, 4, 3], ton=.9, r=1.5, mat=GRE)
        s.creux(T_((16, 10), (32, 8), (32, 14), (16, 16)), .03, .75)
        # roue
        s.roue(X_, SOL-28, 25, 12, -rec/14, 3, LAI, .62, .3, 5); s.plaque(X_-44, y+18, '*mut', 1)
        if tir: u = (t-.5)/.10; c, d = T_((70, 0))[0]; g = random.Random(f); s.creux([(c+(44 if i % 2 else 20)*(.8+.3*g.random())*math.cos(T2*i/16)*.8, d+(40 if i % 2 else 18)*(.8+.3*g.random())*math.sin(T2*i/16)*.8) for i in range(16)], .03, 1.-.25*u)
        if .60 <= t < .86: c, d = T_((74, 0))[0]; [s.bouffee(c+8*i+16*(t-.6), d-5*i-46*(t-.6), (9-2*i)*(1.35-t)*1.5+2, .55) for i in range(3)]
        # la cible : il n'y en a pas
        if t < .5: c, d = T_((104, 0))[0]; s.glyphe(c, max(150, d), '?', 2, 0, .9)
        s.gerbe(*tf(x, y-12, -34)((74, 0))[0], f, n, 34, 7, (0, 7), (-6, 1), .4, .34, .5, 1., SOL); o.append(s.image())
    return o
def accolade(cx, k, d, y0, y1, z=1):
    """Une moitié de { } : k = -1 à gauche, 1 à droite, à la distance d."""
    m = (y0+y1)/2; e = cx+k*d; return courbe((e-k*20*z, y0), (e-k*3*z, y0+5*z), (e, y0+24*z), (e, m-22*z), (e+k*4*z, m-7*z), (e+k*15*z, m))+courbe((e+k*15*z, m), (e+k*4*z, m+7*z), (e, m+22*z), (e, y1-24*z), (e-k*3*z, y1-5*z), (e-k*20*z, y1))
def r_coeur():
    """Le Cœur unsafe : il bat depuis toujours, entre deux accolades. Il n'est pas méchant. Il n'est pas vérifié."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 122, 4)
    # socle en arche
    for k in (-1, 1): s.piece([(cx+k*44, 280), (cx+k*88, 280), (cx+k*96, sol), (cx+k*50, sol)], .56, 11, mat=PRU); s.piece([(cx+k*42, sol), (cx+k*45, sol-12), (cx+k*100, sol-12), (cx+k*106, sol)], .7, 5, mat=FER); s.piece([(cx+k*56, 296), (cx+k*80, 296), (cx+k*83, 322), (cx+k*59, 322)], .7, 4, mat=LAI)
    s.piece([(cx-104, 268), (cx+104, 268), (cx+96, 288), (cx-96, 288)], .68, 7, mat=FER); [s.rivet(cx+a, 278, 2.2, 1, LAI) for a in range(-88, 90, 22)]
    # accolades
    for k in (-1, 1): s.tube(accolade(cx, k, 116, 58, 268), 15, ton=.72, r=7, mat=LAI); [s.rivet(cx+k*116, y, 2.2) for y in (100, 124, 202, 226)]
    # grosses artères, derrière
    for k, p in ((-1, ((-30, 92), (-38, 64), (-64, 56), (-92, 70))), (1, ((30, 92), (40, 62), (66, 56), (92, 70)))): s.tube(courbe(*[(cx+a, b) for a, b in p]), [25, 22, 20, 18], ton=.58, r=9, mat=CUV)
    s.tube([(cx, 104), (cx, 62)], 28, ton=.6, r=10, mat=FER); s.piece([(cx-18, 56), (cx+18, 56), (cx+18, 66), (cx-18, 66)], .8, 3, mat=LAI)
    for k in (-1, 1): s.tube(courbe((cx+k*30, 236), (cx+k*52, 250), (cx+k*60, 270)), [18, 15], ton=.55, r=7, mat=CUV)
    s.fixe(); o = []
    for f in range(N):
        s.rend(); ph = T2*f/N; b = (0, .7, 1., .45, .15, .55, .3, .08)[f]; z = 1+.055*b; cy = 164; P = lambda *p: [(cx+a*z, cy+c*z) for a, c in p]
        moitie = [(0, -46), (22, -70), (54, -74), (80, -52), (86, -16), (70, 26), (38, 64), (0, 96)]
        s.piece(P(*forme(*moitie, *[(-a, c) for a, c in moitie[-2:0:-1]])), .62, 32, mat=CRA)
        # plaques et rivets : il a été réparé souvent
        s.piece(P((-78, -34), (-58, -58), (-48, -48), (-68, -24)), .74, 4, mat=FER); s.piece(P((52, 20), (68, 4), (76, 12), (58, 34)), .74, 4, mat=FER); [s.rivet(*P(p)[0], 1.8, 1, LAI) for p in ((-72, -34), (-57, -51), (56, 21), (70, 11), (0, 84), (-24, 66), (24, 66))]
        # fissures : la chaleur suit le battement
        for i, p in enumerate((((-66, 4), (-56, 14), (-60, 26), (-46, 40)), ((40, -66), (46, -54), (40, -44)), ((-14, 62), (-6, 72), (-10, 82)), ((72, -30), (62, -20), (68, -8)))): s.creux(s.trait(P(*p), [1.8, 3.2, 1.6]), .03, .62+.38*b)
        # visage
        for k in (-1, 1):
            x, y = P((k*28, -16))[0]; s.piece(rond(x, y, 21), .8, 6, mat=LAI); s.creux(rond(x, y, 16), .02)
            if f == 5: s.creux(s.trait([(x-12, y+1), (x+12, y+1)], 2.4), .02, .75)
            else: s.creux(rond(x, y, 14), .03, .72); s.creux(rond(x, y, 10+b), .03, 1.); s.creux(rond(x-k*1.5, y+1, 2.6, 7.5), .01)
            s.piece(P((k*8, -31), (k*50, -45), (k*52, -38), (k*11, -23)), .5, 4, mat=ARD)
        s.creux(P(*forme((-32, 18), (0, 24), (32, 18), (26, 38+6*b), (0, 46+6*b), (-26, 38+6*b))), .02, .72+.2*b); s.dents(cx, cy+22*z, 24, 11, 6, 1.); 
        # jauges d'artères
        for k in (-1, 1): s.creux(rond(cx+k*62, 57, 4.5), .03, .6+.4*b); s.flammes(cx+k*70, 268, 9, 9+6*b, ph+k)
        s.ecran(cx, 278, 'unsafe', 2, .72+.26*b, mat=LAI); s.gerbe(cx, 58, f, N, 16, 5, (-4, 4), (-2.4, -.4), .5, .7, None, 1.)
        im, al = s.image(1.15, .95); al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); al[:44] = 0; al[:, :14] = 0; al[:, 311:] = 0; o.append((im, al))
    return o
def m_boss8():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; b = (0, 1, .4, .1)[f]; z = 1+.09*b; s.ombre(x, 28, 4); P = lambda *p: [(x+a*z, y-38+c*z) for a, c in p]
        for k in (-1, 1): s.piece([(x+k*6, y-12), (x+k*17, y-12), (x+k*19, y), (x+k*8, y)], .6, 3, mat=PRU); s.tube(accolade(x, k, 28, y-66, y-12, .36), 4, ton=.75, r=2, mat=LAI)
        s.piece([(x-20, y-15), (x+20, y-15), (x+18, y-9), (x-18, y-9)], .7, 2); s.tube([(x, y-52), (x, y-66)], 6, ton=.6, r=3, mat=FER)
        m = [(0, -11), (6, -18), (14, -19), (21, -12), (21, -2), (12, 12), (0, 23)]; s.piece(P(*forme(*m, *[(-a, c) for a, c in m[-2:0:-1]])), .64, 9, mat=CRA)
        for k in (-1, 1): X_, Y_ = P((k*7.4, -4))[0]; s.piece(rond(X_, Y_, 5.4), .8, 2, mat=LAI); s.creux(rond(X_, Y_, 3.4), .02, 1.)
        s.creux(P((-7, 6), (7, 6), (4, 11), (-4, 11)), .02, .7+.28*b); s.gerbe(x, y-67, f, 4, 7, 3, (-3, 3), (-3, -1), .7, .8, None, 1.); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0: s.piece([(x-11, y), (x-9, y-5), (x+9, y-5), (x+11, y)], .66, 2); s.piece([(x-6, y-27), (x+6, y-27), (x+6, y-5), (x-6, y-5)], .5, 3, mat=PRU); s.creux([(x-4, y-25), (x+4, y-25), (x+4, y-7), (x-4, y-7)], .03, .97); s.piece([(x-9, y-31), (x+9, y-31), (x+8, y-26), (x-8, y-26)], .78, 2, mat=LAI)   # pile à plasma
        elif v == 1: [s.tube(rond(x, y-4-i*4, 12-i, 4), 3.4, ton=.6, r=1.6, mat=(CUV, PRU)[i % 2]) for i in range(3)]; s.tube(courbe((x+11, y-10), (x+19, y-16), (x+15, y-24)), 3, ton=.6, r=1.5, mat=CUV); s.creux(rond(x+15, y-25, 2), .03, .95)   # câble
        elif v == 2: [s.tube(accolade(x, k, 11, y-30, y-2, .28), 3.4, ton=.78, r=1.6, mat=LAI) for k in (-1, 1)]; s.creux(rond(x, y-15, 4), .03, .95)   # une valeur entre accolades
        else: s.piece([(x-2, y), (x-2, y-20), (x+2, y-20), (x+2, y)], .55, 1.5); s.piece([(x, y-42), (x+14, y-18), (x-14, y-18)], .8, 3, mat=LAI); s.creux([(x-1.6, y-34), (x+1.6, y-34), (x+1.2, y-26), (x-1.2, y-26)], .03, .7); s.creux(rond(x, y-22.5, 1.7), .03, .7)   # panneau
        return [s.image()]
    return g
def d_reacteur():
    """La salle du réacteur : la colonne de plasma à gauche ; au fond, la porte ronde que personne n'ouvre sans écrire pourquoi."""
    s = decor(PRU, .2); r = random.Random(9); hz = 296; s.lune[:] = .02; ox, oy, R0 = 206, 132, 76
    for j, y in enumerate(range(0, hz, 58)):
        x = 90-(j % 2)*44
        while x < W: s.piece(rect(x+1, y+1, x+87, y+57), .22+r.random()*.08, 5, loin=.8, mat=PRU, ombre=False, trait=.6); [s.rivet(x+a, y+b, 1.2) for a in (7, 81) for b in (7, 51)]; x += 88
    # la porte
    s.piece(rond(ox, oy, R0+16), .42, 7, loin=.6, mat=FER); s.piece(rond(ox, oy, R0), .36, 12, loin=.5, mat=PRU); s.piece(rond(ox, oy, R0-20), .42, 6, loin=.5, mat=PRU)
    for i in range(12): a = T2*(i+.5)/12; s.piece(tf(ox+(R0-9)*math.cos(a), oy+(R0-9)*math.sin(a), math.degrees(a))((-11, -5), (9, -5), (9, 5), (-11, 5)), .5, 3, loin=.4, mat=LAI)
    for i in range(3): a = T2*i/3+.5; s.tube([(ox, oy), (ox+34*math.cos(a), oy+34*math.sin(a))], 6, ton=.5, r=3, loin=.35, mat=LAI)
    s.piece(rond(ox, oy, 11), .55, 6, loin=.35, mat=LAI); s.piece(rect(ox-R0-30, 246, ox+R0+30, 256), .44, 4, loin=.4, mat=FER)
    # câbles et tuyaux
    for x0, x1, y0, d, m in ((96, 330, 22, 34, CUV), (300, 520, 16, 46, PRU), (380, 660, 26, 30, CUV), (470, 660, 14, 62, PRU)): s.tube(courbe((x0, y0), ((x0+x1)/2, y0+d*1.6), (x1, y0)), 5, ton=.4, r=2.5, loin=.45, mat=m)
    for x in (344, 372, 612): s.piece(rect(x-6, 0, x+6, hz), .4, 5, loin=.5, mat=CUV); [s.piece(rect(x-9, y, x+9, y+7), .5, 3, loin=.45, mat=LAI) for y in (70, 176, 262)]
    # pupitres
    for x in (440, 530): s.piece([(x-34, hz), (x-34, 236), (x-26, 216), (x+26, 216), (x+34, 236), (x+34, hz)], .4, 6, loin=.35, mat=FER); s.creux(rect(x-24, 222, x+24, 238), .05)
    dallage(s, r, hz+3, PRU, 9, 4, 3.6, .34, True); s.piece(rect(-4, hz-4, W+4, hz+4), .5, 3, loin=.1, mat=LAI)
    # la colonne : socle et chapeau
    s.piece([(-10, -4), (92, -4), (86, 34), (-10, 34)], .55, 10, mat=FER); s.piece(rect(-10, 32, 90, 42), .75, 4, mat=LAI); s.piece([(-10, 262), (88, 262), (98, hz+8), (-10, hz+8)], .6, 9, mat=FER); s.piece(rect(-10, 254, 92, 264), .78, 4, mat=LAI)
    s.fixe(); o = []; yy = np.arange(42, 254)
    for f in range(6):
        s.rend(); ph = T2*f/6
        s.creux(rect(8, 42, 76, 254), .03, .5)
        for w, c, a in ((27, .72, 5), (19, .86, 6), (10, 1., 5)):
            m = 42+a*np.sin(yy/19+ph)+a*.5*np.sin(yy/8-2*ph); l = w+2.5*np.sin(yy/11-ph); s.creux([(u-v, y) for u, v, y in zip(m, l, yy)][::4]+[(u+v, y) for u, v, y in zip(m, l, yy)][::-4], .03, c)
        for y in (92, 148, 204): s.piece(rect(4, y-4, 80, y+4), .7, 4, mat=LAI)
        [s.tube([(x, 42), (x, 254)], 4, ton=.55, r=2, ombre=False) for x in (6, 78)]
        # couronne de lumière : elle tourne autour de la porte
        for i in range(24): a = T2*(i+.5)/24; c = .46+.26*max(0, math.cos(a*2-ph)); s.creux(rond(ox+(R0+8)*math.cos(a), oy+(R0+8)*math.sin(a), 2.4), .04, c)
        s.ecran(ox, oy-36, 'unsafe', 2, .66+.1*math.sin(ph), mat=LAI)
        for x in (440, 530): [s.creux(rect(x-21+i*7, 235-(3+4*(1+math.sin(ph+i*1.7+x))), x-17+i*7, 236), .04, .6) for i in range(6)]
        s.gerbe(80, 254, f, 6, 9, 4, (0, 4), (-3, 0), .5, .9, None, .95, 300); im, _ = s.image(1.15, .86); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_fil', 'r_send', 'r_verrou', 'r_macro2', 'r_brut')}
G.update({'r_coeur': (r_coeur, 9, 1), 'm-boss8': (m_boss8, 6, 0), 'm-cor8': (corniche(1, PRU), 1, 0), 'd-reacteur': (d_reacteur, 7, 0)})
G.update({f'm8-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-reacteur': (0, W, 0, H)}
