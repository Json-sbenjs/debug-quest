"""Rust, zone 6 : la Galerie des Engrenages. Un trait, c'est un nombre de dents. Rien ne tourne tant qu'on ne tire pas."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def r_trait():
    """Roue Édentée : il lui manque des dents, celles du trait. À chaque tour, la petite roue décroche."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.9); x, y = 300, 226; a = 12*t; trou = pic(t, .52, .17); e = 3*trou*(f % 2); s.ombre(x+20, 82)
        pattes(s, [((x-18, 262), (x-34, SOL)), ((x+14, 262), (x+22, SOL))], ton=.55, mat=FER)
        # la petite roue, sur son pied, avec l'étiquette du trait
        px, py = 384, 222; s.tube([(px, py), (px, SOL-6)], 9, ton=.56, r=4); s.piece([(px-20, SOL), (px-15, SOL-8), (px+15, SOL-8), (px+20, SOL)], .64, 3); dent = -min(t, .38)*12-max(0, t-.66)*12-.08*12*(t > .38)*0; s.roue(px, py-e, 21, 6, dent+.5, 8, FER, .7, .34); s.plaque(px, 262, 'Display', 1)
        s.roue(x, y, 49, 12, a, 10, LAI, .62, 0, 0, (0, 1, 2)); [s.creux(s.trait([(x+(48)*math.cos(T2*(i+a)/12), y+48*math.sin(T2*(i+a)/12)), (x+(43)*math.cos(T2*(i+a+.4)/12), y+43*math.sin(T2*(i+a+.4)/12))], 2), .08) for i in (0, 1, 2)]
        for i in range(6): q = T2*(i+a/2)/6; s.rivet(x+37*math.cos(q), y+37*math.sin(q), 2.6)
        # le visage ne tourne pas : il est sur l'axe
        s.piece(rond(x, y, 29), .6, 8, mat=CUV); [s.oeil(x+k*12, y-6, 9.5 if k < 0 else 8, k, trou > .8, .9 if trou > .1 else .2, .1, -.8 if trou > .1 else .5) for k in (-1, 1)]; s.dents(x, y+10, 13, 9, 4, .72)
        s.gerbe(px-26, py, f, n, 18, 4, (-3, 3), (-4, 0), .45, .3, .42, .95, SOL); o.append(s.image())
    return o
def r_orphelin():
    """impl Orphelin : ni le trait ni le type ne sont d'ici. Personne ne vient le chercher."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.95); a = 9*math.sin(T2*t); x, y = 316, 250; s.ombre(x, 66); T_ = tf(x, SOL-44, a); P = lambda u, v: T_((u, v-SOL+44))[0]; L = lambda *p: [P(u-x, v) for u, v in p]
        s.piece(L(*courbe((x-62, 279), (x-36, 294), (x, SOL), (x+36, 294), (x+62, 279)))+L(*courbe((x+60, 273), (x+36, 287), (x, 293), (x-36, 287), (x-60, 273))), .72, 4, mat=CUI)
        # capote du berceau
        s.piece(L(*courbe((x-56, 240), (x-58, 196), (x-28, 176), (x+2, 184)), (x+2, 240)), .5, 12, mat=CUI); [s.creux(s.trait(L((x-52+i*3, 236), (x-30+i*13, 184)), 1.4), .15) for i in range(3)]
        # le petit engrenage : ses yeux sont trop grands pour lui
        gx, gy = P(8, 222); gy += 2*math.sin(T2*t*2); s.roue(gx, gy, 27, 10, a/14, 7, LAI, .7, 0); s.piece(rond(gx, gy, 21), .62, 6, mat=LAI)
        for k in (-1, 1): s.oeil(gx+k*10, gy-3, 9.4, k, f in (10,), .3*math.sin(T2*t), -.8, -1.0)
        s.creux(forme((gx-6, gy+12), (gx, gy+9), (gx+6, gy+12), (gx+4, gy+15), (gx-4, gy+15)), .03, .6)
        for k, d in ((-1, 0), (1, .5)): u = (t+d) % 1; s.creux(rond(gx+k*13+k*3*u, min(SOL-4, gy+6+70*u*u), 2.2, 3.4), .03, .98-.35*u)
        # nacelle
        s.piece(L((x-60, 236), (x+58, 236), (x+50, 280), (x-52, 280)), .6, 9, mat=CUI); s.piece(L((x-64, 232), (x+62, 232), (x+61, 241), (x-63, 241)), .8, 3, mat=LAI); u, v = P(0, 260); s.plaque(u, v, 'impl', 2)
        s.rivet(*P(-44, 260), 2, 1, LAI); s.rivet(*P(42, 260), 2, 1, LAI); o.append(s.image())
    return o
def r_borne():
    """Borne Manquante : T, c'est n'importe quoi. Alors comparer deux T… avec quoi ?"""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.95); x = 316; b = math.sin(T2*t); s.ombre(x, 70)
        # la borne, comme au bord des routes
        s.piece([(x-48, SOL), (x-44, SOL-10), (x+44, SOL-10), (x+48, SOL)], .6, 4, mat=GRE); s.piece([(x-37, SOL-8), (x-37, 200), (x-33, 180), (x-20, 166), (x, 161), (x+20, 166), (x+33, 180), (x+37, 200), (x+37, SOL-8)], .74, 11, mat=GRE); s.piece([(x-37, 204), (x-37, 200), (x-33, 180), (x-20, 166), (x, 161), (x+20, 166), (x+33, 180), (x+37, 200), (x+37, 204)], .66, 10, mat=CRA)
        for a, c in (((x-30, 268), (x-22, 278)), ((x+24, 214), (x+31, 224))): s.creux(s.trait([a, c], [1.8, .8]), .2)
        for k in (-1, 1): s.oeil(x+k*14, 190, 10, k, f == 9, .9*b, .3, -.4)
        s.creux(forme((x-9, 212), (x, 210), (x+9, 212), (x+6, 217), (x-6, 217)), .03, .66)
        s.creux([(x-30, 226), (x+30, 226), (x+30, 254), (x-30, 254)], .06); s.clair(s.grave(x-13, 240, 'T:', 2, 0, 1., False)); s.grave(x+16, 240, '?', 2, .98 if f % 4 < 2 else .6, .03, False)
        # deux valeurs, qu'elle soupèse sans fin
        for k, m in ((-1, 'a'), (1, 'b')): y = 232-k*13*b; s.tube(courbe((x+k*35, 236), (x+k*48, 252), (x+k*62, y+22)), [11, 9, 8], ton=.62, r=4, mat=GRE); s.piece([(x+k*66-19, y+18), (x+k*66+19, y+18), (x+k*66+13, y+26), (x+k*66-13, y+26)], .8, 3, mat=LAI); s.lingot(x+k*66, y+6, m, .92, 2, 12, 12)
        o.append(s.image())
    return o
def r_paresse():
    """Paresseux .map() : il est accroché à la chaîne, il dort. Tant que personne ne tire, il ne fait rien."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.88); x = 318; b = 2.4*math.sin(T2*t); rev = doux((t-.56)/.06)*(1-doux((t-.76)/.08)); s.ombre(x, 104)
        for k in (-1, 1): s.tube([(x+k*102, SOL-4), (x+k*98, 160)], 10, ton=.52, r=5); s.piece([(x+k*102-15, SOL), (x+k*102-11, SOL-8), (x+k*102+11, SOL-8), (x+k*102+15, SOL)], .66, 3)
        s.tube([(x-106, 160), (x+106, 160)], 10, ton=.62, r=5, mat=LAI)
        y = 222+b
        # pattes accrochées à la barre
        for q, w in ((-46, -58), (-30, -34), (38, 40), (54, 62)): s.tube(courbe((x+q*.9, y-12), (x+w, 196+b*.5), (x+w, 168)), [15, 12, 9], ton=.55, r=6, mat=CUI); [s.tube(courbe((x+w+d, 168), (x+w+d-1, 155), (x+w+d+5, 153)), 3, ton=.95, r=1.5, mat=GRE) for d in (-4, 0, 4)]
        # le corps, fourrure de limaille
        s.piece(forme((x-58, y-8), (x-30, y-18), (x+20, y-18), (x+58, y-6), (x+62, y+14), (x+34, y+33), (x-20, y+35), (x-56, y+18)), .56, 24, mat=CUI)
        g = random.Random(5)
        for i in range(34): u, v = x+g.uniform(-52, 56), y+g.uniform(-10, 28); (u-x)**2/58**2+(v-y-8)**2/24**2 < 1 and s.creux(s.trait([(u, v), (u-4, v+5)], 1.2), .16)
        s.piece([(x+4, y-19), (x+20, y-18), (x+24, y+34), (x+6, y+36)], .74, 4, mat=LAI); [s.rivet(x+14, y+c, 1.8) for c in (-10, 6, 22)]
        # la tête, qui pend
        hx_, hy_ = x-62, y+18+b*.6; s.piece(forme((hx_-28, hy_-2), (hx_-20, hy_-22), (hx_+4, hy_-27), (hx_+24, hy_-14), (hx_+26, hy_+10), (hx_+6, hy_+24), (hx_-18, hy_+20)), .66, 13, mat=GRE)
        for k in (-1, 1): s.piece(tf(hx_-3+k*13, hy_-5, k*28)(*rond(0, 0, 13, 8)), .42, 4, mat=CUI)
        s.oeil(hx_-16, hy_-5, 7.6, -1, True, colere=None); s.oeil(hx_+10, hy_-5, 7.6, 1, rev < .5, .5, .5, None, paupiere=.45)
        s.piece(rond(hx_-3, hy_+4, 5, 3.4), .3, 2, mat=ARD); s.creux(s.trait(courbe((hx_-13, hy_+10), (hx_-3, hy_+16), (hx_+9, hy_+10)), 1.8), .02, .6)
        # la chaîne que personne ne tire
        s.chaine([(x+74, 165), (x+75, 210), (x+76-b, 240)], .85, 6, 2.4, LAI); s.plaque(x+76-b, 250, 'collect', 1); s.plaque(x+14, y+44, '.map()', 1)
        for i in range(3):
            u = (t+i/3) % 1
            if rev < .3 and u < .9: s.glyphe(hx_-22-14*u+3*math.sin(u*9), hy_-26-44*u, 'z', 2 if u > .45 else 1, 0, .8)
        o.append(s.image())
    return o
def r_iter():
    """Chenille next() : un, deux, trois. Tu en redemandes un. None."""
    o = []; n = 16
    for f in range(n):
        t = f/n; s = Bete(.9); x = 316; act = int(t*4); s.ombre(x, 106)
        P = [(x-84+i*39, 268-abs(math.sin(T2*(t*2)+i*1.1))*9) for i in range(4)]; hx_, hy_ = x+72, 240-3*math.sin(T2*t*2)
        for i in range(3): s.tube([P[i], P[i+1]], 13, ton=.45, r=6)
        s.tube(courbe(P[3], (x+56, 262), (hx_, hy_+8)), [18, 18, 20], ton=.5, r=7)
        for i, (a, b) in enumerate(P):
            for k in (-1, 1): u = 5*math.sin(T2*t*2+i*1.1+k); s.tube([(a+k*8, b+12), (a+k*9+u, SOL-3)], [7, 5], ton=.5, r=2); s.piece([(a+k*9+u-6, SOL), (a+k*9+u-4, SOL-5), (a+k*9+u+5, SOL-5), (a+k*9+u+7, SOL)], .65, 2)
        for i, (a, b) in enumerate(P):
            s.roue(a, b, 20, 11, (t*4+i*.5) % 1, 4, LAI if i < 3 else FER, .62, 0); on = i == act and i < 3; s.piece(rond(a, b, 14.5), .5, 3); s.creux(rond(a, b, 12), .05, .96 if on else 0)
            if i < 3: g = s.grave(a, b, str(i+1), 2, 0, .03 if on else .9, False); on or s.clair(g, .3)
            else: s.creux(s.trait([(a-5, b), (a+5, b)], 3), .03, .7 if act == 3 else 0)
        fin = act == 3; s.piece(rond(hx_, hy_-6, 26, 25), .62, 13, mat=CUV); s.piece(forme((hx_-26, hy_-14), (hx_-14, hy_-32), (hx_+14, hy_-32), (hx_+26, hy_-14), (hx_, hy_-20)), .78, 5, mat=LAI)
        for k in (-1, 1): s.tube(courbe((hx_+k*9, hy_-29), (hx_+k*13, hy_-46), (hx_+k*22, hy_-50+3*math.sin(T2*t*2+k))), [4, 3], ton=.7, r=2); s.creux(rond(hx_+k*23, hy_-51+3*math.sin(T2*t*2+k), 3.6), .03, .9 if not fin else 0); s.oeil(hx_+k*11, hy_-8, 9, k, f == 6, .2, .6 if not fin else -.7, -.8 if fin else .3)
        s.creux(forme((hx_-9, hy_+8), (hx_, hy_+(5 if fin else 9)), (hx_+9, hy_+8), (hx_+5, hy_+13), (hx_-5, hy_+13)), .03, .7)
        s.ecran(x-6, 214, 'None' if fin else f'Some({act+1})', 2 if fin else 1, .97 if fin and f % 2 else 0, mat=LAI) if fin else s.lingot(P[act][0], P[act][1]-38-6*math.sin((t*4 % 1)*math.pi), f'Some({act+1})', .95, 1, 0, 8); o.append(s.image())
    return o
def r_capture():
    """Cage à Capture : une fermeture se referme. x était dehors, il est dedans. Avec move, il n'en sort plus."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.83); x = 316; bas = doux((t-.28)/.09)*(1-doux((t-.86)/.12)); e = 3*pic(t, .39, .05); d = -50*(1-bas)+e; s.ombre(x, 78); ind = doux(t/.22) if t < .86 else 0
        # x arrive de l'extérieur
        ix = lerp(x+92, x, ind) if t < .9 else x+92; s.piece([(x-54, SOL), (x-50, SOL-6), (x+50, SOL-6), (x+54, SOL)], .55, 3, mat=GRE)
        if t < .93: s.lingot(ix, SOL-20-10*abs(math.sin(ind*math.pi*2))*(t < .22), 'x', .98, 2, 15, 13)
        # deux jambes de vérin
        for k in (-1, 1): s.tube([(x+k*66, SOL-5), (x+k*62, 212+d*.5)], 11, ton=.56, r=5); s.tube([(x+k*62, 226+d*.5), (x+k*50, 190+d)], 7, ton=.75, r=3, mat=LAI); s.piece([(x+k*66-14, SOL), (x+k*66-10, SOL-8), (x+k*66+10, SOL-8), (x+k*66+14, SOL)], .68, 3)
        # barreaux et cercles
        for a in (-45, -31, -17, 17, 31, 45): s.tube(courbe((x+a*.72, 206+d), (x+a, 226+d), (x+a, 288+d)), 3.6, ton=.78, r=2, mat=LAI)
        s.piece([(x-50, 284+d), (x+50, 284+d), (x+50, 292+d), (x-50, 292+d)], .8, 3, mat=LAI); s.piece([(x-48, 246+d), (x+48, 246+d), (x+48, 250+d), (x-48, 250+d)], .7, 2, mat=LAI)
        # la tête : la coupole
        s.piece(forme((x-50, 212+d), (x-44, 186+d), (x-24, 168+d), (x, 163+d), (x+24, 168+d), (x+44, 186+d), (x+50, 212+d)), .62, 16, mat=CUV); s.piece([(x-54, 206+d), (x+54, 206+d), (x+54, 215+d), (x-54, 215+d)], .8, 3, mat=LAI); s.piece(rond(x, 158+d, 9), .8, 5, mat=LAI); s.creux(rond(x, 158+d, 4), .03); [s.rivet(x+a, 210.5+d, 1.7) for a in range(-45, 50, 15)]
        for k in (-1, 1): s.oeil(x+k*17, 190+d, 11, k, pic(t, .40, .05) > .3, .8*(1-ind) if t < .28 else 0, .8, .7 if t < .5 else .1)
        s.plaque(x, 232+d, 'move' if bas > .8 else '|x|', 1); s.gerbe(x-46, SOL-6, f, n, 14, 3, (-4, 0), (-3, -.6), .45, .28, .38, .9, SOL); s.gerbe(x+46, SOL-6, f, n, 14, 7, (0, 4), (-3, -.6), .45, .28, .38, .9, SOL); o.append(s.image())
    return o
def r_automate():
    """L'Automate aux Mille Traits : quatre bras, quatre savoir-faire, cent roues. Et une poignée que personne ne tire."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 118, 4); q = lambda k, *P: [(cx+k*a, b) for a, b in P]; s.fixe(); o = []
    for f in range(N):
        s.rend(); u = f/N; ph = T2*u; b = math.sin(ph)
        # l'auréole : la grande roue, derrière
        s.roue(cx, 106, 52, 24, u, 8, OLI, .5, 0, 0, loin=.25); s.piece(rond(cx, 106, 43), .3, 4, mat=OLI, loin=.3)
        # bras : deux en haut, deux en bas
        for k, y0, el, mn, m, a in ((-1, 150, (-104, 138), (-122, 92), 'sort', 3*b), (1, 150, (104, 138), (122, 92), 'fmt', -3*b), (-1, 176, (-100, 206), (-118, 248), 'clone', -3*b), (1, 176, (98, 208), (106, 244), 'cmp', 3*b)):
            s.tube([(cx+k*64, y0), (cx+el[0], el[1])], [21, 16], ton=.58, r=8, mat=CUV); s.tube([(cx+el[0], el[1]), (cx+mn[0], mn[1]+a)], [14, 11], ton=.58, r=6, mat=CUV); s.roue(cx+el[0], el[1], 11, 9, u*k, 4, LAI, .72, .4); X_, Y_ = cx+mn[0], mn[1]+a; s.piece(rond(X_, Y_, 9), .72, 5, mat=FER); c = -1 if Y_ < 150 else 1
            for j in (-1, 1): s.tube(courbe((X_, Y_), (X_+j*13, Y_+c*8), (X_+j*7, Y_+c*22)), [6, 5, 4], ton=.8, r=3)
            s.plaque(X_, Y_+c*30, m, 1)
        # jambes
        for k in (-1, 1):
            s.tube([(cx+k*44, 262), (cx+k*62, 296), (cx+k*58, sol-8)], [26, 20, 18], ton=.56, r=9, mat=CUV); s.roue(cx+k*62, 296, 12, 10, u*k, 4, LAI, .74, .4); s.piece([(cx+k*40, sol), (cx+k*44, sol-13), (cx+k*76, sol-13), (cx+k*88, sol)], .66, 6)
        s.piece([(cx-58, 246), (cx+58, 246), (cx+50, 272), (cx+28, 278), (cx-28, 278), (cx-50, 272)], .62, 9, mat=LAI)
        # torse : une vitrine pleine de roues
        s.piece(forme((cx-72, 142), (cx-40, 130), (cx+40, 130), (cx+72, 142), (cx+70, 200), (cx+56, 250), (cx-56, 250), (cx-70, 200)), .6, 12, mat=LAI); s.creux(forme((cx-60, 150), (cx-36, 141), (cx+36, 141), (cx+60, 150), (cx+58, 198), (cx+47, 240), (cx-47, 240), (cx-58, 198)), .05)
        for x, y, r_, n_, sg, m in ((-24, 172, 22, 14, 1, LAI), (17, 185, 15, 10, -1, FER), (40, 164, 10, 7, 1, CUV), (-37, 208, 11, 8, -1, FER), (-7, 218, 14, 10, 1, CUV), (27, 217, 17, 11, 1, LAI)): s.roue(cx+x, y, r_, n_, u*sg*(2 if n_ < 9 else 1), 4, m, .74, .34, 4 if r_ > 14 else 0)
        s.creux(rond(cx-24, 172, 5), .03, .97)
        for x in (-20, 20): s.tube([(cx+x*1.1, 141), (cx+x, 240)], 3.4, ton=.8, r=2, mat=LAI)
        # tête : un masque, calme
        s.tube([(cx, 134), (cx, 118)], 24, ton=.5, r=8); s.piece(forme((cx-37, 72), (cx-26, 50), (cx, 44), (cx+26, 50), (cx+37, 72), (cx+34, 106), (cx+18, 126), (cx, 130), (cx-18, 126), (cx-34, 106)), .66, 16, mat=LAI); s.piece([(cx-4, 44), (cx+4, 44), (cx+3, 92), (cx, 98), (cx-3, 92)], .85, 3, mat=LAI); s.piece([(cx-39, 66), (cx+39, 66), (cx+38, 74), (cx-38, 74)], .78, 3, mat=CUV); [s.rivet(cx+a, 70, 1.8, 1, LAI) for a in (-30, -15, 15, 30)]
        for k in (-1, 1):
            if f == 4: s.creux(s.trait(q(k, (9, 88), (25, 86)), 2), .02, .7)
            else: s.creux(q(k, (7, 88), (14, 81), (27, 83), (26, 91), (12, 93)), .02, .72); s.creux(q(k, (10, 88), (15, 83.5), (24, 85), (23, 89), (13, 91)), .02, 1.); s.creux(rond(cx+k*17+2*(1 if f < 4 else -1), 87, 1.8, 4.6), .01)
        s.creux([(cx-14, 109), (cx+14, 109), (cx+12, 118+b), (cx-12, 118+b)], .03, .8); [s.creux(s.trait([(cx+a, 108), (cx+a, 119)], 1.4), .02) for a in (-7, 0, 7)]
        # la chaîne : elle pend devant lui, à portée de main
        w = 3*b; s.piece(rond(cx+52, 250, 5), .85, 3, mat=LAI); s.chaine([(cx+52, 254), (cx+52+w*.4, 272), (cx+50+w, 288)], .9, 6, 2.6, LAI); s.piece(rond(cx+50+w, 297, 9, 7), .8, 4, mat=CRA); s.creux(rond(cx+50+w, 297, 4.4, 3), .03); s.plaque(cx+50+w, 313, 'next', 1)
        im, al = s.image(1.2, .95); al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); o.append((im, al))
    return o
def m_boss6():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; u = f/4; b = math.sin(T2*u); s.ombre(x, 28, 4); s.roue(x, y-55, 17, 14, u, 3.6, OLI, .6, 0)
        for k in (-1, 1): s.tube([(x+k*14, y-38), (x+k*26, y-42), (x+k*29, y-54+b)], 5, ton=.6, r=2.5, mat=CUV); s.tube([(x+k*14, y-30), (x+k*25, y-22), (x+k*27, y-12-b)], 5, ton=.6, r=2.5, mat=CUV); s.piece(rond(x+k*29, y-56+b, 3.4), .8, 2, mat=LAI); s.piece(rond(x+k*27, y-10-b, 3.4), .8, 2, mat=LAI); s.tube([(x+k*8, y-15), (x+k*13, y-3)], 7, ton=.6, r=3, mat=CUV); s.piece([(x+k*8, y), (x+k*9, y-4), (x+k*17, y-4), (x+k*20, y)], .66, 2)
        s.piece([(x-17, y-43), (x+17, y-43), (x+13, y-14), (x-13, y-14)], .62, 5, mat=LAI); s.creux([(x-12, y-39), (x+12, y-39), (x+9, y-18), (x-9, y-18)], .05, .4); s.roue(x-4, y-31, 6, 8, u, 2, LAI, .8); s.roue(x+5, y-23, 4.6, 7, -u, 2, FER, .8)
        s.piece(forme((x-10, y-58), (x, y-67), (x+10, y-58), (x+8, y-47), (x, y-43), (x-8, y-47)), .7, 5, mat=LAI); [s.creux([(x+k*2, y-55), (x+k*7, y-57), (x+k*6, y-52)], .02, 1.) for k in (-1, 1)]; o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0: s.roue(x, y-13, 11, 11, .2, 4, LAI, .66, .3, 4)   # roue à terre
        elif v == 1: s.tube([(x, y-1), (x, y-30)], 3, ton=.5, r=2); s.roue(x-3, y-9, 7, 8, 0, 3, FER, .7); s.roue(x+5, y-22, 8, 9, .3, 3, OLI, .75); s.piece([(x-8, y), (x-6, y-3), (x+6, y-3), (x+8, y)], .7, 2)
        elif v == 2: s.piece([(x-10, y), (x-11, y-17), (x+11, y-17), (x+10, y)], .62, 6, mat=CUV); s.piece([(x-12, y-20), (x+12, y-20), (x+12, y-15), (x-12, y-15)], .8, 2, mat=LAI); s.creux(rond(x, y-20, 8, 2), .1); s.tube(courbe((x+9, y-16), (x+18, y-20), (x+18, y-28)), 3, ton=.7, r=2, mat=LAI)   # burette d'huile
        else: s.piece([(x-13, y), (x-10, y-6), (x+10, y-6), (x+13, y)], .6, 3); s.tube([(x-2, y-5), (x+7, y-30)], 3.4, ton=.7, r=2); s.piece(rond(x+8, y-32, 5), .8, 3, mat=CRA)   # levier
        return [s.image()]
    return g
def d_galerie():
    """Un mur de roues : elles tournent toutes, dent contre dent. La lune passe entre les rayons."""
    s = decor(OLI, .2); r = random.Random(4); hz = 296; s.ton += (bruit(W, H, (24, 10), 5)-.5)*.16; s.lune[:] = .02
    for j, y in enumerate(range(0, hz, 26)):   # mur de brique, très sombre
        x = -(j % 2)*24
        while x < W: s.piece(rect(x+1, y+1, x+47, y+25), .20+r.random()*.07, 3, loin=.9, mat=OLI, ombre=False); x += 48
    s.piece(rond(206, 122, 52), .5, 4, loin=.8, mat=OLI); m = np.hypot(X-206, Y-122) < 47; astre(s, m, 206, 118, 27, 7, .14, .3)
    s.piece(rect(-4, 20, W+4, 31), .4, 3, loin=.6, mat=LAI); [s.piece(rect(x-7, 0, x+7, hz), .42, 4, loin=.55, mat=OLI) for x in (104, 356, 604)]
    # arbre de transmission et courroies
    s.tube([(100, 244), (W+4, 244)], 7, ton=.42, r=3, loin=.5); [s.piece(rect(x-5, 234, x+5, 254), .5, 3, loin=.45, mat=LAI) for x in (150, 290, 420, 560)]
    # chaudière
    s.piece(rect(26, -30, 58, 146), .5, 14, loin=.2); s.piece(rect(20, 122, 64, 134), .7, 3, mat=LAI, loin=.2); s.piece([(-30, 134), (84, 134), (90, 142), (90, 304), (-30, 304)], .5, 24, mat=CUV); s.piece(rond(42, 188, 45), .62, 10); [s.rivet(42+40*math.cos(T2*i/18), 188+40*math.sin(T2*i/18), 1.7) for i in range(18)]; s.piece(rond(42, 188, 33), .56, 7); s.piece(rond(42, 178, 17), .82, 5, mat=LAI)
    s.piece([(-30, 292), (94, 292), (100, 306), (-30, 306)], .66, 4); s.piece(rect(8, 236, 78, 292), .74, 4, mat=LAI); s.tube(courbe((88, 160), (104, 160), (108, 130), (108, -4)), 11, ton=.5, r=5, mat=CUV, loin=.2)
    dallage(s, r, hz+4, OLI, 9, 4, 3., .32, True); u = (Y > hz+4) & (((X+2*Y) % 9 < 2.) ^ ((X-2*Y) % 9 < 2.)); s.ton[u] = np.minimum(1, s.ton[u]*1.5); s.piece(rect(92, hz-4, W+4, hz+5), .6, 3, mat=LAI, loin=.1)
    ROUES = [(206, 122, 62, 24, 0, 1, OLI, 6, .5), (300, 74, 36, 14, .5, -1, LAI, 5, .45), (126, 62, 26, 10, .3, -1, CUV, 0, .5), (388, 92, 47, 18, .2, 1, OLI, 6, .5), (470, 154, 47, 18, .6, -1, LAI, 6, .5), (548, 92, 42, 16, .1, 1, CUV, 5, .5), (624, 150, 47, 18, .4, -1, OLI, 6, .5), (282, 206, 31, 12, .2, -1, CUV, 4, .35), (346, 246, 36, 14, .7, 1, LAI, 5, .3), (414, 232, 26, 10, 0, -1, OLI, 0, .3), (516, 238, 36, 14, .3, 1, CUV, 5, .3), (584, 256, 26, 10, .5, -1, LAI, 0, .3)]
    ciel = {c: getattr(s, c).copy() for c in CHAMPS}; s.fixe(); o = []
    for f in range(6):
        s.rend(); ph = T2*f/6; u = f/6
        for x, y, R_, n_, a0, sg, m_, j, lo in ROUES[::-1]:
            s.roue(x, y, R_, n_, a0+sg*u, 5, m_, .5, .22, 0, loin=lo)
            for i in range(j):   # entre les rayons, on voit ce qu'il y a derrière
                c = T2*i/j+(a0+sg*u)*T2/n_; g = T2/j*.34; p = s.poly([(x+q*math.cos(c+v), y+q*math.sin(c+v)) for q, v in ((R_*.36, -g*.7), (R_*.76, -g), (R_*.78, 0), (R_*.76, g), (R_*.36, g*.7))])
                if p: M_, y0, x0 = p; S = np.s_[y0:y0+M_.shape[0], x0:x0+M_.shape[1]]; [getattr(s, k)[S].__setitem__(M_, ciel[k][S][M_]) for k in CHAMPS]
        s.creux(rect(15, 243, 71, 288), .03, .5); s.flammes(43, 288, 26, 40, ph); [s.tube([(x, 243), (x, 288)], 2.4, ton=.5, r=1.5, ombre=False) for x in (29, 43, 57)]
        a = math.radians(230+12*math.sin(ph)); s.creux(rond(42, 178, 12), .03); m2 = s.poly(rond(42, 178, 11)); S = np.s_[m2[1]:m2[1]+m2[0].shape[0], m2[2]:m2[2]+m2[0].shape[1]]; s.ton[S][m2[0]] = .9; s.mat[S][m2[0]] = GRE; s.lune[S][m2[0]] = .2; s.creux(s.trait([(42, 178), (42+9*math.cos(a), 178+9*math.sin(a))], 2), .02, .6)
        # la chaîne, avec sa poignée : personne ne la tire
        w = 4*math.sin(ph); s.chaine([(322, 30), (322+w*.3, 90), (322+w, 148)], .85, 6, 2.2, LAI); s.piece(rond(322+w, 157, 8, 7), .8, 4, mat=CRA); s.creux(rond(322+w, 157, 4, 3), .04)
        s.gerbe(70, 262, f, 6, 9, 4, (.4, 4), (-3, 0), .5, .9, None, .95, 300); im, _ = s.image(1.4, .84); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_trait', 'r_orphelin', 'r_borne', 'r_paresse', 'r_iter', 'r_capture')}
G.update({'r_automate': (r_automate, 8, 1), 'm-boss6': (m_boss6, 5, 0), 'm-cor6': (corniche(1, LAI), 1, 0), 'd-galerie': (d_galerie, 7, 0)})
G.update({f'm6-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-galerie': (0, W, 0, H)}
