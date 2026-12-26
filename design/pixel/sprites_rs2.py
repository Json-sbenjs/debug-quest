"""Rust, zone 2 : la Fonderie. Tout ce qui est chaud change de mains : blanc, on l'a ; gris, on l'a donné."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def pic(t, a, l): return max(0, 1-abs(t-a)/l)
# ------------------------------------------------------------------ les bêtes
def creuset(s, cx, cy, th, plein, nom, vide=False, clos=False, dx=0.):
    """Une tête : un creuset à bec. Vidé, il n'a plus que deux croix."""
    T_ = tf(cx, cy, th); P = lambda x, y: T_((x, y))[0]
    s.piece(T_((-32, -30), (32, -30), (26, 21), (16, 31), (-16, 31), (-26, 21)), .62, 15, rouille=.16)
    s.piece(T_((31, -37), (44, -40), (39, -28), (31, -26)), .8, 3); s.piece(T_((-36, -37), (36, -37), (34, -27), (-34, -27)), .78, 3); s.creux(T_((-30, -38), (32, -38), (30, -34), (-29, -34)), .03, plein)
    s.piece(T_((-27, 15), (27, 15), (25, 21), (-25, 21)), .74, 2.5); [s.rivet(*P(x, 18), 1.5) for x in (-19, 0, 19)]
    for k in (-1, 1):
        x, y = P(k*13, -10)
        if vide: s.piece(rond(x, y, 10), .8, 3, mat=LAI); s.creux(rond(x, y, 7.4), .02); [s.piece(s.trait([(x-4*q, y-4), (x+4*q, y+4)], 2.6), 1., 1, trait=1, ombre=False, rouille=0) for q in (-1, 1)]
        else: s.oeil(x, y, 7.6, k, clos, dx, .1, .4 if abs(th) < 8 else None, chaud=.55+.45*plein)
    s.creux(T_((-14, 3), (14, 3), (10, 12), (-10, 12)), .03, .8*plein if plein > .4 else 0); [s.piece(T_((x-3.4, 2), (x+3.4, 2), (x, 8)), .95, 2, trait=.7, ombre=False) for x in (-9, 0, 9)]
def r_moved():
    """Creuset Déplacé : `let b = a;`. La tête a se vide dans la tête b, et il ne lui reste que deux croix."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.86); s.ombre(322, 66); pen = doux((t-.12)/.16)*(1-doux((t-.62)/.13)); a = 1-doux((t-.30)/.32); b = 1-a
        if t > .92: a, b = .8, .5
        ax, ay, th = lerp(262, 282, pen), lerp(196, 160, pen), 66*pen; bx, by = 372, 226+2*pic(t, .5, .2)
        pattes(s, [((296, 262), (278, SOL)), ((350, 262), (366, SOL))], ton=.5); s.tube([(322, 258), (324, SOL-3)], [12, 9], ton=.4, r=5, loin=.3)
        # le cou de a s'étire pour donner ; celui de b ne bouge pas
        g = tf(ax, ay, th)((0, 28))[0]; c = courbe((302, 262), (lerp(272, 250, pen), 254), (lerp(262, 246, pen), lerp(240, 212, pen)), g); s.tube(c, [24, 19, 17], ton=.5, r=8)
        for i in range(2, len(c)-1, 3): (x, y), (u, v) = c[i], c[i+1]; l = math.dist(c[i], c[i+1]) or 1; nx, ny = -(v-y)/l*10, (u-x)/l*10; s.tube([(x+nx, y+ny), (x-nx, y-ny)], 4, ton=.68, r=2)
        s.tube(courbe((336, 264), (360, 270), (bx, by+26)), 22, ton=.5, r=8)
        s.piece(forme((280, 268), (292, 248), (322, 243), (352, 248), (366, 268), (352, 284), (322, 288), (292, 284)), .6, 17); s.piece([(282, 264), (364, 264), (364, 270), (282, 270)], .74, 2.5); [s.rivet(x, 267, 1.6) for x in range(292, 360, 12)]
        creuset(s, bx, by, 0, b, 'b', b < .12, f == 11, -.6 if t < .6 else .1); creuset(s, ax, ay, th, a, 'a', a < .12, f == 1, .6)
        # le métal passe d'une tête à l'autre
        if .24 < t < .62:
            (x, y), = tf(ax, ay, th)((42, -38)); y1 = by-34; u = doux((t-.24)/.1); p = [(lerp(x, bx-4, q), lerp(y, y1, q*q)) for q in np.linspace(0, u, 9)]; s.creux(s.trait(p, [6.5, 5, 4] if t < .54 else [3, 2.4, 2]), .03, 1.)
        s.gerbe(bx-4, by-36, f, n, 22, 5, (-2.4, 2.8), (-4.4, -1.4), .42, .34, .34, 1.)
        # les noms, pendus au col : on sait toujours qui est qui
        for x, y, m in ((ax-31, ay+8, 'a'), (bx+31, by+8, 'b')): s.chaine([(x, y-24), (x, y-4)], .75, 4, 1.3, LAI); s.piece([(x-13, y-6), (x+13, y-6), (x+13, y+22), (x-13, y+22)], .88, 2.5, mat=LAI); s.grave(x, y+8, m, 2, relief=False)
        o.append(s.image())
    return o
def piece5(s, x, y, ch, r=11, k=1): s.piece(rond(x, y, r), .78, 3, chaud=ch, mat=FER); s.grave(x, y, '5', k, ton=.03 if ch > .3 else .02, relief=False)
def r_copie():
    """Presse à Copies : elle frappe un 5, encore un 5, encore un 5. L'original, lui, n'a pas bougé."""
    o = []; n = 14; tas = [(378, 291), (398, 291), (418, 291), (388, 273), (408, 273), (398, 255)]
    for f in range(n):
        t = f/n; s = Bete(.88); x = 306; bas = doux((t-.10)/.12)*(1-doux((t-.34)/.3)); e = 2.4*pic(t, .25, .07); y = 176+e
        s.ombre(x+34, 104)
        # le tas, froid : tout ce qu'elle a copié sans qu'on le demande
        for i, (a, b) in enumerate(tas): piece5(s, a, b, max(0, .98-1.5*((t-.62) % 1)) if i == 5 else 0)
        # bâti en arche
        for k in (-1, 1): s.tube([(x+k*40, y+16), (x+k*42, 284)], 17, ton=.56, r=8); s.piece([(x+k*42-12, 274), (x+k*42+12, 274), (x+k*42+12, 282), (x+k*42-12, 282)], .74, 3, mat=LAI); s.rivet(x+k*42, 278, 1.8, 1)
        s.piece([(x-62, SOL), (x-57, 281), (x+57, 281), (x+62, SOL)], .6, 7); [s.rivet(x+a, 291, 2) for a in (-46, -23, 23, 46)]; s.piece([(x-22, 281), (x-18, 269), (x+18, 269), (x+22, 281)], .74, 4)
        # l'original : chaud, toujours là
        piece5(s, x, 261, .98, 14, 2); s.piece([(x-19, 270), (x+19, 270), (x+22, 281), (x-22, 281)], .74, 4)
        # vis, volant à boules
        vy = y-44+20*bas; s.tube([(x, vy), (x, y+34+27*bas)], 11, ton=.7, r=5, mat=LAI)
        for i in range(7): q = y+22+27*bas-i*6; (q > y+18) and s.creux(s.trait([(x-5, q), (x+5, q-2.5)], 1.2), .1)
        an = T2*(1.25*bas); c, d = math.cos(an), math.sin(an)
        s.tube([(x-46*c, vy-5*d), (x+46*c, vy+5*d)], 6, ton=.72, r=3)
        for k in sorted((-1, 1), key=lambda q: q*d): s.piece(rond(x+k*46*c, vy+k*5*d, 11), .74, 8, mat=LAI)
        s.piece(rond(x, vy, 7), .85, 4, mat=LAI)
        # tête : la traverse, avec les yeux ; la bouche, c'est le coulisseau
        s.piece(forme((x-54, y+14), (x-52, y-12), (x-30, y-24), (x, y-27), (x+30, y-24), (x+52, y-12), (x+54, y+14), (x+30, y+22), (x, y+24), (x-30, y+22)), .62, 13); s.piece([(x-52, y+13), (x+52, y+13), (x+50, y+20), (x-50, y+20)], .76, 3)
        [s.rivet(x+a, y+16.5, 1.7) for a in (-42, -28, -14, 0, 14, 28, 42)]
        for k in (-1, 1): s.oeil(x+k*20, y-5, 10.5, k, f == 4, .5*k*(-1), .7, None)
        yy = y+30+27*bas; s.piece([(x-24, yy), (x+24, yy), (x+20, yy+15), (x-20, yy+15)], .7, 5); s.creux([(x-15, yy+10), (x+15, yy+10), (x+14, yy+14), (x-14, yy+14)], .04, .55+.4*pic(t, .3, .14))
        # la copie saute, retombe en haut du tas, refroidit
        if .30 < t < .62: u = (t-.30)/.32; piece5(s, lerp(x+20, 398, u), lerp(250, 255, u)-72*u*(1-u)*1.6, 1.)
        s.gerbe(x, 250, f, n, 30, 9, (-5, 5), (-3.4, 0), .4, .32, .24, 1., SOL); o.append(s.image())
    return o
def r_rebut():
    """Broyeur à Rebuts : `drop(s)`, il avale s. `drop(s)` encore : ses dents claquent sur du vide."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x, y = 316, 240; j = max(pic(t, .36, .11), pic(t, .72, .11)); ou = 31*(1-min(1, j*1.35))+1.5*math.sin(T2*t); plein = pic(t, .46, .22); e = 2*pic(t, .39, .05)+2*pic(t, .75, .05); y += e
        s.ombre(x, 62); pattes(s, [((x-34, 272), (x-42, SOL)), ((x+34, 272), (x+42, SOL))])
        g = tf(x-52, y-14, -ou)      # la mâchoire du haut tourne autour de la charnière
        # gorge
        s.creux([(x-46, y-12)]+g((8, -4), (98, -2))+[(x+50, y-12)], .03, .46+.5*plein)
        s.creux([(x-30, y-12)]+g((24, 0), (72, 0))+[(x+30, y-12)], .03, .62+.38*plein)
        # ce qu'on lui donne : une fois, pas deux
        # cuve
        s.piece([(x-54, y-14), (x+54, y-14), (x+44, y+34), (x+34, y+42), (x-34, y+42), (x-44, y+34)], .6, 15); s.piece([(x-58, y-19), (x+58, y-19), (x+57, y-9), (x-57, y-9)], .76, 4)
        for i in range(7): a = x-44+i*14.6; s.piece([(a-6.4, y-17), (a+6.4, y-17), (a, y-30)], .95, 2.4, trait=.7, rouille=0)
        s.piece([(x-37, y+2), (x+37, y+2), (x+37, y+24), (x-37, y+24)], .88, 3, mat=LAI); s.grave(x, y+13, 'drop', 2, relief=False); [s.rivet(x+k*45, y-1, 2) for k in (-1, 1)]; [s.rivet(x+k*39, y+30, 1.8) for k in (-1, 1)]
        # mâchoire, yeux dessus
        for i in range(6): a = 22+i*14.6; s.piece(g((a-6.4, -5), (a+6.4, -5), (a, 9)), .95, 2.4, trait=.7, rouille=0)
        s.piece(g(*forme((-6, -4), (-2, -24), (22, -33), (62, -31), (96, -19), (110, -4), (60, -2))), .62, 12); s.piece(g((-4, -9), (110, -9), (110, -2), (-4, -2)), .76, 3); [s.rivet(*g((a, -5.5))[0], 1.6) for a in range(12, 108, 15)]
        for k, a, r_ in ((-1, 36, 10.5), (1, 66, 8.5)): (u, v), = g((a, -30)); s.oeil(u, v, r_, k, j > .8, .9 if t < .34 else 0, -.7 if t < .3 else .5, .1 if t < .5 else -.5)
        if t < .34: u = t/.34; u, v = lerp(x+92, x+26, u), lerp(150, y-29, u*u)-26*u*(1-u); s.piece([(u-15, v+12), (u-12, v-12), (u+12, v-12), (u+15, v+12)], .8, 3, chaud=.98); s.grave(u, v, 's', 2, relief=False)
        # charnière, vérin
        s.piece(rond(x-52, y-14, 10), .8, 5, mat=LAI); s.rivet(x-52, y-14, 3.4); (u, v), = g((-3, -20)); s.tube([(x-50, y+22), (x-64, y+4), (u-6, v+2)], [8, 7, 5], ton=.62, r=3); s.piece(rond(x-49, y+22, 6), .75, 4, mat=LAI)
        s.gerbe(x+8, y-20, f, n, 34, 5, (-5, 5), (-5, -1), .5, .3, .37, 1., SOL); s.gerbe(x+30, y-22, f, n, 9, 7, (-1, 4), (-2.4, -.4), .3, .24, .74, .62, SOL); o.append(s.image())
    return o
def r_utf8():
    """Cisaille d'Octets : elle coupe la barre au milieu d'un « é ». Restent C3 et A9, qui ne veulent rien dire."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 318; chute = doux((t-.24)/.08)*(1-doux((t-.40)/.16)); e = 2.4*pic(t, .34, .06); y = 182+e; ec = 20*doux((t-.32)/.1); hot = max(0, 1-.95*max(0, t-.34)/.62)
        s.ombre(x, 88)
        # montants et banc
        for k in (-1, 1): s.tube([(x+k*45, y+6), (x+k*47, 268)], 15, ton=.56, r=7); s.creux(s.trait([(x+k*40, y+26), (x+k*42, 250)], 1.6), .08); s.tube([(x+k*48, 276), (x+k*62, SOL-3)], [15, 11], ton=.54, r=5); s.piece([(x+k*50, SOL), (x+k*53, SOL-8), (x+k*68, SOL-8), (x+k*76, SOL)], .7, 3)
        s.piece([(x-84, 262), (x+84, 262), (x+80, 278), (x-80, 278)], .62, 5); s.piece([(x-88, 257), (x+88, 257), (x+88, 264), (x-88, 264)], .78, 3); [s.rivet(x+a, 271, 1.8) for a in (-66, -44, -22, 22, 44, 66)]; s.creux([(x-3, 257), (x+3, 257), (x+3, 278), (x-3, 278)], .02)
        # la barre : un seul caractère, deux octets
        if ec < .5: s.piece([(x-37, 257), (x-37, 229), (x+37, 229), (x+37, 257)], .8, 4, chaud=.98 if t < .9 else .9); s.grave(x, 243, 'é', 2, relief=False)
        else:
            for k, m in ((-1, 'C3'), (1, 'A9')): u = x+k*(19+ec); s.piece([(u-18, 257), (u-18, 229), (u+18, 229), (u+18, 257)], .8, 4, chaud=.98*hot if hot > .33 else 0); s.creux([(u-15, 233), (u+15, 233), (u+15, 253), (u-15, 253)], .02, 0) if hot <= .5 else None; s.grave(u, 243, m, 2, chaud=0 if hot > .5 else .62, ton=.03, relief=False)
        # la lame : sa dent de devant
        yb = y+20+46*chute; s.piece([(x-33, yb-26), (x+33, yb-26), (x+33, yb), (x, yb+12), (x-33, yb)], .8, 4, rouille=.05); s.tube([(x-31, yb), (x, yb+11), (x+31, yb)], 2.2, ton=1., r=1.5, trait=1, ombre=False, rouille=0)
        # tête
        s.piece(forme((x-60, y+12), (x-58, y-18), (x-34, y-32), (x, y-35), (x+34, y-32), (x+58, y-18), (x+60, y+12), (x+30, y+18), (x, y+19), (x-30, y+18)), .62, 14); s.piece([(x-58, y+7), (x+58, y+7), (x+56, y+16), (x-56, y+16)], .77, 3); [s.rivet(x+a, y+11.5, 1.8) for a in (-48, -32, -16, 0, 16, 32, 48)]
        for k in (-1, 1): s.oeil(x+k*21, y-11, 11 if k > 0 else 9, k, .30 < t < .40, -.6*k, .6, -.35 if t > .42 else .55)
        # levier à contrepoids
        a = lerp(-34, 16, chute); T_ = tf(x+56, y-8, a); s.tube(T_((0, 0), (32, 0)), [8, 6], ton=.7, r=3); s.piece(T_(*rond(35, 0, 9.5)), .74, 7, mat=LAI); s.piece(rond(x+56, y-8, 8), .8, 4, mat=LAI)
        s.gerbe(x, 246, f, n, 40, 11, (-5.4, 5.4), (-4.4, -.4), .46, .34, .30, 1., SOL); o.append(s.image())
    return o
def r_fondeur():
    """Le Fondeur Déplacé : un manteau vide, pendu à un portique. Ses bras et ses jambes sont partis dans les moules."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 134, 8)
    # portique
    for k in (-1, 1): s.tube([(cx+k*139, sol-4), (cx+k*133, 60)], 9, ton=.44, r=4, loin=.25); s.tube([(cx+k*134, 92), (cx+k*104, 58)], 6, ton=.42, r=3, loin=.25); s.piece([(cx+k*139-9, sol), (cx+k*139-9, sol-8), (cx+k*139+9, sol-8), (cx+k*139+9, sol)], .6, 3)
    s.piece([(20, 48), (304, 48), (304, 59), (20, 59)], .6, 3); s.piece([(20, 48), (304, 48), (304, 51), (20, 51)], .85, 1.5); [s.rivet(x, 55, 1.6) for x in range(30, 300, 18)]
    for k in (-1, 1): s.chaine([(cx+k*52, 58), (cx+k*56, 104)], .75, 6, 3.)
    # doublure : le manteau est creux, une lueur y traîne encore
    s.creux([(92, 150), (232, 150), (242, 268), (82, 268)], .03, .40)
    # pans du manteau de cuir
    s.piece([(cx-66, 116), (cx+66, 116), (cx+74, 170), (cx+82, 226), (cx+90, 268), (cx+62, 262), (cx+40, 273), (cx+16, 263), (cx-12, 274), (cx-38, 263), (cx-64, 273), (cx-90, 264), (cx-82, 226), (cx-74, 170)], .6, 26, mat=CUI, dur=False)
    for a, b in ((-54, -72), (-30, -40), (-4, -6), (28, 36), (54, 70)): s.creux(s.trait([(cx+a, 206), (cx+b, 262)], [1, 2.4]), .12); s.tube([(cx+a+3, 210), (cx+b+4, 258)], [1, 1.6], ton=.95, r=1, mat=CUI, ombre=False, trait=1)
    # manches : vides, elles aussi
    for k, M_ in ((-1, ((cx-78, 130), (cx-112, 160), (cx-116, 192), (cx-108, 222))), (1, ((cx+78, 130), (cx+108, 154), (cx+120, 184), (cx+112, 214)))):
        c = courbe(*M_); s.tube(c, [44, 38, 36, 40], ton=.6, r=15, mat=CUI); x, y = M_[-1]
        for i in (5, 9, 13): 
            if i < len(c)-1: (u, v), (w, z) = c[i], c[i+1]; l = math.dist(c[i], c[i+1]) or 1; nx, ny = -(z-v)/l*15, (w-u)/l*15; s.creux(s.trait([(u+nx, v+ny), (u, v+3), (u-nx*.4, v-ny*.4)], 1.6), .12)
        s.piece(rond(x, y+6, 23, 8), .78, 4, mat=LAI); s.creux(rond(x, y+8, 17, 5), .02, .97)
        # épaulière
        s.piece(forme((cx+k*46, 112), (cx+k*70, 96), (cx+k*100, 108), (cx+k*113, 138), (cx+k*88, 146), (cx+k*56, 140)), .62, 15); s.piece(courbe((cx+k*52, 142), (cx+k*84, 149), (cx+k*113, 140))+courbe((cx+k*111, 132), (cx+k*84, 141), (cx+k*52, 134)), .8, 3); [s.rivet(cx+k*a, b, 2.4) for a, b in ((66, 111), (88, 114), (102, 128))]
    # tablier de fonte : l'acte de donation
    s.piece([(cx-61, 160), (cx+61, 160), (cx+66, 226), (cx+54, 236), (cx-54, 236), (cx-66, 226)], .6, 7); s.creux([(cx-54, 167), (cx+54, 167), (cx+57, 224), (cx-57, 224)], .16); s.grave(cx-32, 182, 'let', 2, 0, .98, False); s.grave(cx+31, 182, 'toi', 2, 1., .03, False); s.grave(cx-37, 208, '=', 2, 0, .98, False)
    m_toi = s.mot(cx+22, 208, 'moi;', 2); [s.rivet(cx+k*59, y, 2) for k in (-1, 1) for y in (166, 222)]
    [s.chaine([(cx+k*56, 162), (cx+k*44, 138)], .8, 6, 2.4) for k in (-1, 1)]
    # col et capuche : personne dedans, sauf deux braises
    s.piece(forme((cx-62, 138), (cx-46, 116), (cx, 108), (cx+46, 116), (cx+62, 138), (cx+30, 152), (cx, 156), (cx-30, 152)), .54, 11, mat=CUI)
    s.piece([(cx-47, 146), (cx-51, 104), (cx-40, 76), (cx-20, 64), (cx+20, 64), (cx+40, 76), (cx+51, 104), (cx+47, 146), (cx+24, 156), (cx-24, 156)], .62, 22); s.piece([(cx-7, 60), (cx+7, 60), (cx+6, 92), (cx-6, 92)], .8, 4, mat=LAI); s.piece(rond(cx, 60, 8), .8, 4, mat=LAI)
    s.piece([(cx-52, 88), (cx-44, 84), (cx, 92), (cx+44, 84), (cx+52, 88), (cx+50, 97), (cx, 103), (cx-50, 97)], .82, 4); [s.rivet(cx+k*a, 94-a*.09, 1.9) for k in (-1, 1) for a in (16, 30, 43)]
    s.creux([(cx-41, 100), (cx, 106), (cx+41, 100), (cx+38, 123), (cx-38, 123)], .02)
    # bottes, assez écartées pour que le héros se tienne entre elles, et les moules où sont ses mains
    for k in (-1, 1):
        x = cx+k*55; s.piece([(x-18, 296), (x+18, 296), (x+17, 322), (x+(20 if k > 0 else 17), 332), (x+(21 if k > 0 else 18), sol), (x-(18 if k > 0 else 21), sol), (x-(17 if k > 0 else 20), 332), (x-17, 322)], .56, 9, mat=CUI, dur=True); s.piece([(x-21, 292), (x+21, 292), (x+20, 301), (x-20, 301)], .78, 3, mat=LAI, dur=True); s.piece([(x-(18 if k > 0 else 22), sol), (x-(18 if k > 0 else 22), sol-5), (x+(22 if k > 0 else 18), sol-5), (x+(22 if k > 0 else 18), sol)], .6, 2, dur=True)
    mains = ((54, 'b'), (274, 'c'))
    for x, m in mains:
        s.piece([(x-29, 306), (x+29, 306), (x+27, sol), (x-27, sol)], .6, 5, dur=True); s.piece([(x-32, 303), (x+32, 303), (x+32, 311), (x-32, 311)], .78, 3, dur=True); s.piece([(x-13, 317), (x+13, 317), (x+13, 337), (x-13, 337)], .9, 3, mat=LAI); s.grave(x, 327, m, 2, relief=False)
    def pre(z):
        z.m[sol:sol+3, 6:318] = 1
        for x, _ in mains: z.m[301:309, x-24:x+24] = 2; z.t[301:309, x-24:x+24] = 1.; z.m[301:303, x-24:x-22] = 4; z.m[301:303, x+22:x+24] = 4
        for x in (cx-55, cx+55): z.m[290:298, x-15:x+15] = 2; z.t[290:298, x-15:x+15] = 1.; z.m[290:292, x-15:x-13] = 4; z.m[290:292, x+13:x+15] = 4
        for x in (14, 90, cx, 236, 308): z.m[sol-2:sol, x:x+3] = 4
        z.m[:, 5] = 4; z.m[:, 318] = 4
    for x, y0, y1, w in ((54, 232, 301, 7), (274, 224, 301, 7), (cx-55, 262, 291, 5), (cx+55, 262, 291, 5)): s.creux(s.trait([(x, y0), (x-.6, lerp(y0, y1, .4)), (x+.6, y1)], [w, w*.7, w*.6]), .03, 1.)
    def jets(l, i):
        l.jet(54, 236, 0, .6, .5, 1.06, 2, 0, 300); l.jet(274, 228, 0, .6, .5, 1.06, 2, 0, 300)
        for x in (cx-55, cx+55): l.jet(x, 268, 0, .5, .3, 1.04, 1, 0, 200)
        if i % 3 == 0: l.jet(54, 300, 0, -1.6, 2.8, 1., 3, 1, 36); l.jet(274, 300, 0, -1.6, 2.8, 1., 3, 1, 36)
    s.simule(jets, 160, .0011, pre); o = []
    for f in range(N):
        [s.avance() for _ in range(2)]; ph = T2*f/N; clos = f == 5
        s.creux([(cx-41, 100), (cx, 106), (cx+41, 100), (cx+38, 123), (cx-38, 123)], .02)
        for k in (-1, 1):
            q = lambda *p: [(cx+k*a, b) for a, b in p]
            if clos: s.creux(s.trait(q((10, 115), (33, 109)), 2.2), .02, .7)
            else: s.creux(q((7, 110), (36, 102), (34, 117), (24, 121), (9, 119)), .02, .72+.05*math.sin(ph)); s.creux(q((11, 111), (32, 105), (30, 116), (22, 118), (12, 117)), .02, 1.); s.creux(rond(cx+k*21+3*math.sin(ph), 112, 2.2, 7), .01)
        # `moi` est donné : la chaleur quitte le mot
        g, y0, x0 = m_toi; S = np.s_[y0:y0+g.shape[0], x0:x0+g.shape[1]]; s.ton[S][g] = .66; s.nor[S][g] = (0, 0, 1)
        s.dents(cx, 128, 33, 20, 7, .72+.12*math.sin(ph)); im, al = s.image(1.15, .95); al[:, :11] = 0; al[:, 314:] = 0; al[:42] = 0; al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); o.append((im, al))
    return o
# ------------------------------------------------------------------ carte
def m_boss2():
    """Le portique du Fondeur, vu de loin : le manteau pend, le métal en tombe."""
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; v = .05*math.sin(T2*f/4); s.ombre(x, 34, 4)
        for k in (-1, 1): s.tube([(x+k*31, y-1), (x+k*28, y-66)], 4, ton=.55, r=2); s.piece([(x+k*31-5, y), (x+k*31-5, y-4), (x+k*31+5, y-4), (x+k*31+5, y)], .65, 2)
        s.piece([(x-33, y-70), (x+33, y-70), (x+33, y-64), (x-33, y-64)], .7, 2); [s.tube([(x+k*10, y-64), (x+k*11, y-52)], 1.6, ton=.8, r=1) for k in (-1, 1)]
        s.piece([(x-13, y-44), (x+13, y-44), (x+20, y-13), (x+11, y-11), (x+3, y-15), (x-6, y-11), (x-19, y-13)], .6, 7, mat=CUI)
        for k in (-1, 1): s.tube([(x+k*15, y-40), (x+k*24, y-30), (x+k*23, y-19)], 8, ton=.6, r=4, mat=CUI); s.piece(rond(x+k*15, y-42, 8, 6), .66, 4); s.creux(s.trait([(x+k*23, y-15), (x+k*23, y-5)], 2.6), .03, .98); s.piece([(x+k*23-7, y), (x+k*23-8, y-6), (x+k*23+8, y-6), (x+k*23+7, y)], .7, 2); s.creux(s.trait([(x+k*23-4, y-6), (x+k*23+4, y-6)], 1.6), .03, .9+v)
        s.piece(forme((x-12, y-40), (x-13, y-52), (x-6, y-60), (x+6, y-60), (x+13, y-52), (x+12, y-40), (x, y-37)), .66, 6); s.creux([(x-9, y-51), (x+9, y-51), (x+8, y-45), (x-8, y-45)], .02); [s.creux([(x+k*2, y-47), (x+k*8, y-50), (x+k*7, y-46)], .02, .98) for k in (-1, 1)]; s.creux(s.trait([(x-6, y-41), (x+6, y-41)], 2), .02, .72+v)
        [s.creux(s.trait([(x+a, y-12), (x+a, y-4)], 2), .03, .95) for a in (-6, 6)]; [s.piece([(x+a-4, y), (x+a-4, y-6), (x+a+4, y-6), (x+a+5, y)], .6, 2, mat=CUI) for a in (-6, 6)]; s.gerbe(x-23, y-6, f, 4, 5, 3, (-2, 2), (-3, -1), .9, .8, None, 1.); s.gerbe(x+23, y-6, f, 4, 5, 4, (-2, 2), (-3, -1), .9, .8, None, 1.); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0:   # moule ouvert, la pièce y est encore orange
            s.piece([(x-15, y), (x-13, y-9), (x+13, y-9), (x+15, y)], .62, 3); s.piece([(x-15, y-11), (x+15, y-11), (x+15, y-7), (x-15, y-7)], .8, 2); s.creux([(x-10, y-11), (x+10, y-11), (x+9, y-9), (x-9, y-9)], .03, .72)
        elif v == 1:   # châssis empilés
            for a, b, w in ((0, 0, 13), (-1, -8, 12), (2, -16, 10)): s.piece([(x+a-w, y+b), (x+a-w, y+b-7), (x+a+w, y+b-7), (x+a+w, y+b)], .55+.06*(b < 0), 2.5); s.rivet(x+a-w+3, y+b-3.5, 1.2); s.rivet(x+a+w-3, y+b-3.5, 1.2)
        elif v == 2:   # wagonnet de coke
            [s.piece(oct__(x+a, y-16-b, 4), .3, 3, mat=ARD) for a, b in ((-8, 0), (0, 2), (8, 0), (-3, 4), (4, 4))]; s.creux(rond(x+1, y-18, 1.6), .04, .7); s.piece([(x-15, y-16), (x+15, y-16), (x+10, y-4), (x-10, y-4)], .62, 4); s.piece([(x-16, y-18), (x+16, y-18), (x+16, y-15), (x-16, y-15)], .8, 1.5); [s.piece(rond(x+a, y-3, 4), .7, 2.5, mat=LAI) for a in (-8, 8)]
        else:   # poche pendue à son trépied
            s.tube([(x, y-36), (x+1, y-1)], 2.4, ton=.45, r=1.5); [s.tube([(x, y-36), (x+k*14, y-1)], 3, ton=.65, r=2) for k in (-1, 1)]; s.tube([(x, y-34), (x, y-24)], 1.4, ton=.9, r=1); s.piece([(x-9, y-23), (x+9, y-23), (x+6, y-10), (x-6, y-10)], .62, 4); s.piece([(x-10, y-25), (x+12, y-25), (x+10, y-21), (x-10, y-21)], .8, 1.5); s.creux([(x-7, y-25), (x+8, y-25), (x+7, y-23.6), (x-7, y-23.6)], .03, .95)
        return [s.image()]
    return g
# ------------------------------------------------------------------ décor de combat
CHAMPS = ('ton', 'nor', 'dur', 't0', 'loin', 'lune', 'mat', 'vu')
def d_fonderie():
    """La halle, la nuit : le cubilot coule à gauche, les moules défilent et refroidissent, blancs, orange, gris."""
    s = Bete(1, froid=FER); r = random.Random(12); hz = 298; s.nor[:] = (0, 0, 1); s.loin[:] = 1
    # mur de tôle ondulée
    s.ton[:] = .22+.10*np.cos(X*T2/9)+(bruit(W, H, (40, 14), 6)-.5)*.16; s.lune[:] = .02+.05*np.clip(1-Y/hz, 0, 1)
    for y in (232, 268): s.ton[(Y >= y) & (Y < y+1.5)] = .05
    # verrières en arc : le ciel, la lune, des toits
    n1 = bruit(W, H, (80, 15), 31, 3)
    for x0, x1, lx in ((112, 316, 196), (372, 576, 470)):
        c = (x0+x1)/2; a = (x1-x0)/2; arc = lambda e: (np.abs(X-c) < a+e) & (((X-c)/(a+e))**2+(np.minimum(Y, 128)-128)**2/(82+e)**2 < 1) & (Y < 214+e)
        cadre = arc(6) & ~arc(0); s.ton[cadre] = .5; s.lune[cadre] = .16; v = arc(0); L = .16+.20*np.clip((Y-60)/150, 0, 1)+.22*np.clip(n1-.5, 0, 1); d = np.hypot(X-lx, Y-108); d = d if lx < 300 else d+999; L += .36*np.exp(-(d/52)**2)
        for _ in range(26): p, q = r.randrange(x0, x1), r.randrange(50, 180); L[q, p] = .9
        L[d < 30] = 1.1-.5*np.clip(bruit(W, H, (13, 11), 4, 2)[d < 30]-.5, 0, 1); q = (n1 > .56) & (d < 44) & (Y > 112); L[q] = .36
        for p in range(x0-10, x1, 34): h = r.randint(182, 200); w = r.randint(20, 40); L[(X > p) & (X < p+w) & (Y > h+np.abs(X-p-w/2)*.35)] = .05
        for p in (x0+38, x1-52): L[(X > p) & (X < p+7) & (Y > 160)] = .05
        # carreaux : chacun sa teinte, quelques-uns cassés
        px_, py_ = np.floor((X-c)/20).astype(int), np.floor((Y-46)/21).astype(int); t = np.random.default_rng(8).random((64, 64))[py_ % 64, px_ % 64]; L = np.where(t > .94, .04, L*(.82+.3*t)); s.ton[v] = .85; s.lune[v] = L[v]
        fer = v & (((X-c) % 20 < 1.6) | ((Y-46) % 21 < 1.6) | (np.abs(X-c) < 2.6) | (np.abs(Y-128) < 2.4)); s.ton[fer] = .10; s.lune[fer] = .03; s.piece(rect(x0-10, 214, x1+10, 221), .42, 2.5, loin=.8)
    # la lune entre par les carreaux et tombe en biais
    for k in range(5): u = 176+k*38+(Y-214)*.55; m = (Y > 221) & (Y < hz) & (X > u) & (X < u+25); s.lune[m] += .10
    # charpente : fermes, poteaux rivetés, rail du pont roulant
    for a in range(0, 17): s.tube([(a*40, 34), (a*40+20, 8)], 3, ton=.26, r=2, loin=.9); s.tube([(a*40+20, 8), (a*40+40, 34)], 3, ton=.22, r=2, loin=.9)
    s.piece(rect(-4, 32, W+4, 41), .32, 2.5, loin=.8); s.piece(rect(-4, 4, W+4, 10), .28, 2, loin=.9)
    for x in (103, 343, 588):
        s.piece(rect(x-8, 30, x+8, hz), .40, 2.5, loin=.55); s.creux(rect(x-3, 42, x+3, hz), .14); s.loin[42:hz, x-3:x+3] = .55
        for y in range(56, hz, 30): [s.rivet(x+k*5.6, y, 1.2, .75) for k in (-1, 1)]
        for y in range(48, hz-24, 30): s.tube([(x-3, y), (x+3, y+24)], 1.6, ton=.42, r=1, loin=.55, ombre=False)
        s.piece(rect(x-13, 286, x+13, hz), .45, 2.5, loin=.5)
    # poche suspendue, pleine : personne ne l'a encore réclamée
    s.piece(rect(276, 41, 306, 49), .55, 2.5, loin=.4)
    for k in (-1, 1): s.chaine([(291+k*3, 48), (291+k*15, 84)], .7, 5, 1.8)
    s.piece([(274, 88), (308, 88), (302, 116), (280, 116)], .6, 8, loin=.2); s.piece([(271, 84), (314, 84), (309, 91), (272, 91)], .76, 3, loin=.2); s.creux([(276, 83), (307, 83), (306, 86), (277, 86)], .03, .98); s.piece(rect(282, 97, 300, 101), .7, 2, loin=.2)
    # châssis et lingotières empilés contre le mur
    for x, L_ in ((366, (30, 28, 24)), (424, (26, 26)), (486, (32, 30, 26, 18)), (548, (28, 24)), (622, (30, 28, 24))):
        for j, w in enumerate(L_): y = hz-1-j*15; q = r.randint(-3, 3); s.piece(rect(x-w+q, y-14, x+w+q, y), .36+r.random()*.12, 3, loin=.4); [s.rivet(x+q+k*(w-5), y-7, 1.4, .8) for k in (-1, 1)]; s.creux(rect(x+q-6, y-9, x+q+6, y-6), .06)
    # cubilot
    s.piece([(-90, -80), (76, -80), (80, 60), (86, 296), (-90, 296)], .46, 46, mat=FER, rouille=.2, loin=.35)
    s.piece([(-30, -2), (80, -2), (81, 62), (-30, 62)], .4, 12, loin=.35)
    for y in (58, 104, 150, 188, 264): s.piece([(-30, y), (82+y*.02, y), (83+y*.02, y+9), (-30, y+9)], .66, 3); [s.rivet(x, y+4.5, 1.6) for x in range(4, 84, 13)]
    for x in (14, 40, 66): s.piece(rond(x, 170, 7.5), .75, 3, mat=LAI); s.creux(rond(x, 170, 4.4), .03, .9)
    s.tube(courbe((-6, 128), (40, 124), (74, 130), (98, 128), (98, 40)), 11, ton=.5, r=5, mat=CUV); s.piece(rect(90, 118, 106, 123), .75, 2.5, mat=LAI); s.piece(rect(90, 66, 106, 71), .75, 2.5, mat=LAI)
    s.piece([(-30, 290), (92, 290), (98, 303), (-30, 303)], .6, 5); s.piece(rond(42, 226, 34), .66, 7, mat=GRE); s.piece(rond(42, 226, 28), .6, 4); [s.rivet(42+31*math.cos(T2*i/12), 226+31*math.sin(T2*i/12), 1.6, .95) for i in range(12)]
    s.piece([(72, 258), (100, 265), (100, 273), (72, 272)], .7, 3, mat=GRE); s.creux([(74, 257), (100, 263.5), (100, 267), (74, 261)], .03, 1.)
    # dalles de fonte, de plus en plus grandes vers nous
    y = hz; j = 0; s.ton[hz:] = .05; s.loin[hz:] = 0; s.mat[hz:] = FER; s.lune[hz:] = 0
    while y < H:
        h = 9+j*3.2; w = h*4.4; x = -((j % 2)*.5+.2)*w
        while x < W: s.piece(rect(x+.7, y+.7, x+w-.7, y+h-.7), .36+r.random()*.14, h*.22, ombre=False, trait=.8, rouille=.18); (h > 11) and [s.rivet(x+a, y+b, 1.3, .8) for a in (4, w-4) for b in (4, h-4)]; x += w
        y += h; j += 1
    for k in range(5): u = 214+k*42+(Y-hz)*.8; m = (Y > hz) & (X > u) & (X < u+27) & (s.ton > .2); s.lune[m] += .13
    # le banc roulant
    s.piece(rect(96, 303, W+4, 311), .6, 3); s.piece(rect(96, 302, W+4, 305), .82, 1.5)
    for x in range(124, W, 62): s.piece(rect(x-4, 309, x+4, 321), .5, 3); s.piece(rect(x-8, 319, x+8, 323), .6, 2)
    base = {c: getattr(s, c).copy() for c in CHAMPS}; o = []; n = 6; pas = 48
    for f in range(n):
        for c in CHAMPS: getattr(s, c)[...] = base[c]
        ph = T2*f/n
        for q, ch, b in ((1, .62, 0), (.76, .80, 1), (.48, .99, 2)): s.creux(forme(*[(42+(25*q+1.6*math.sin(ph+i*2.1+b))*math.cos(T2*i/8), 228+(25*q+1.6*math.cos(ph+i*1.7+b))*math.sin(T2*i/8)-2*b) for i in range(8)]), .03, ch)
        # croisillon de la porte
        for a in (.5, 1.55, 2.6): s.tube([(42-27*math.cos(a), 226-27*math.sin(a)), (42+27*math.cos(a), 226+27*math.sin(a))], 2.4, ton=.4, r=1.5, ombre=False)
        for i in range(-1, 12):
            x = 76+i*pas+f*pas/n; ch = min(1, 1.03-(x-120)/430)
            if x < 66 or x > W+30: continue
            if x < 94: ch = 0
            s.piece([(x-21, 288), (x+21, 288), (x+17, 302), (x-17, 302)], .66, 4); s.piece([(x-23, 286), (x+23, 286), (x+22, 291), (x-22, 291)], .8, 2)
            if ch > .3: s.creux([(x-17, 284.6), (x+17, 284.6), (x+17, 288.4), (x-17, 288.4)], .03, ch)
            elif x >= 94: s.piece([(x-17, 287), (x-14, 282), (x+14, 282), (x+17, 287)], .85, 2)
            [s.rivet(x+k*13, 296, 1.3) for k in (-1, 1)]
        s.creux(s.trait([(100, 265), (105+.6*math.sin(ph), 271), (107, 286)], [5, 4.4, 3.6]), .03, 1.); s.gerbe(107, 285, f, n, 26, 4, (-3.4, 3.8), (-4.4, -1), .8, 1., None, 1., 300); s.gerbe(66, 226, f, n, 8, 6, (1, 4), (-3, 0), .5, .9, None, .95)
        im, _ = s.image(1.7, .86); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_moved', 'r_copie', 'r_rebut', 'r_utf8')}
G.update({'r_fondeur': (r_fondeur, 8, 1), 'm-boss2': (m_boss2, 5, 0), 'm-cor2': (corniche(), 1, 0), 'd-fonderie': (d_fonderie, 7, 0)})
G.update({f'm2-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-fonderie': (0, W, 0, H)}
