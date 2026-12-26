"""Rust, zone 4 : la Salle des Moules. Un creux, c'est une promesse : quelqu'un doit le remplir, ou écrire None."""
from outils_rs import *
from sprites_rs import pattes, oct__, corniche, SOL
def r_champ():
    """Moule Incomplet : trois champs, x, y, z. Il en remplit deux et attend."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x, y = 318, 232; vib = 1.6*math.sin(t*70)*(.55 < t < .85); x += vib; s.ombre(x, 72); fin = 1-doux((t-.92)/.08); pattes(s, [((x-40, 274), (x-48, SOL)), ((x+40, 274), (x+48, SOL))])
        s.piece([(x-66, y-34), (x+66, y-34), (x+70, y+36), (x+60, y+48), (x-60, y+48), (x-70, y+36)], .62, 9, mat=GRE); s.piece([(x-70, y-38), (x+70, y-38), (x+70, y-28), (x-70, y-28)], .78, 3, mat=LAI); [s.rivet(x+k*62, y+b, 2, 1, LAI) for k in (-1, 1) for b in (-16, 38)]
        for i, m in enumerate('xyz'):
            X_ = x-42+i*42; ch = [min(1, max(0, (t-.08)/.1)), min(1, max(0, (t-.28)/.1)), 0][i]*fin*.98; s.piece([(X_-19, y-6), (X_+19, y-6), (X_+19, y+38), (X_-19, y+38)], .74, 3, mat=GRE); s.creux([(X_-15, y-2), (X_+15, y-2), (X_+15, y+20), (X_-15, y+20)], .03)
            if ch > .3: h = 22*min(1, ch); s.creux([(X_-15, y+20-h), (X_+15, y+20-h), (X_+15, y+20), (X_-15, y+20)], .03, ch)
            s.plaque(X_, y+29, m, 1, w=9, h=7)
            if i == 2 and .5 < t < .9 and f % 2: s.creux(s.trait([(X_-15, y-2), (X_+15, y-2), (X_+15, y+20), (X_-15, y+20), (X_-15, y-2)], 1.6), .03, .6)
        # tête : l'entonnoir de coulée
        s.piece([(x-40, y-62), (x+40, y-62), (x+28, y-34), (x-28, y-34)], .62, 11); s.piece([(x-46, y-69), (x+46, y-69), (x+42, y-59), (x-42, y-59)], .78, 3); s.creux([(x-38, y-69), (x+38, y-69), (x+36, y-66), (x-36, y-66)], .03, .95*(t < .42))
        for k in (-1, 1): s.oeil(x+k*15, y-47, 9.5, k, f == 12, .8 if t > .45 else -.6+t*3, .8, -.8 if t > .5 else 0)
        for a, i in ((.08, 0), (.28, 1)):
            if a-.06 < t < a+.12: X_ = x-42+i*42; s.creux(s.trait([(lerp(x, X_, .35), y-29), (X_, y-16), (X_, y+4)], 4.4), .03, 1.)
        s.gerbe(x+42, y+18, f, n, 7, 5, (-1, 1), (-1.6, -.4), .1, .3, .6, .55); o.append(s.image())
    return o
def r_self():
    """Chandelle de Soi : sa méthode prend self. Elle s'allume, elle se consomme, il n'y a plus personne."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); x = 318; r_ = doux((t-.90)/.10); fond = doux(t/.78)*(1-r_); h = lerp(98, 14, fond); y = 276-h; vit = h > 34; ph = T2*t*4; s.ombre(x, 52)
        # bougeoir
        pattes(s, [((x-26, 284), (x-34, SOL)), ((x+26, 284), (x+34, SOL))], ton=.55, mat=LAI); s.piece(forme((x-50, 278), (x, 274), (x+50, 278), (x+38, 290), (x, 293), (x-38, 290)), .7, 7, mat=LAI); s.tube(courbe((x+46, 281), (x+64, 276), (x+62, 262), (x+48, 266)), 5, ton=.8, r=3, mat=LAI); s.plaque(x, 285, 'self', 1)
        # cire
        s.piece([(x-25, 277), (x-24, y+6), (x-19, y), (x+19, y), (x+24, y+6), (x+25, 277)], .88, 12, mat=GRE); s.piece(forme((x-34, 277), (x-20, 270-4*fond), (x, 272), (x+20, 270-4*fond), (x+35, 277)), .85, 3, mat=GRE)
        for a, b, w in ((-20, .5, 7), (-8, .22, 6), (13, .38, 7), (22, .7, 5)):
            if h > 24: s.tube([(x+a, y+3), (x+a+1, y+6+h*b*.8)], [w, w+2], ton=.95, r=3, mat=GRE, ombre=False)
        s.creux(rond(x, y+1, 17, 2.6), .1, .8 if h > 6 else .5)
        # la flamme : c'est elle, la tête
        fl = 1 if vit else max(.25, h/40); vac = 3*math.sin(ph)
        s.tube([(x, y+1), (x+1, y-6)], 2.6, ton=.2, r=1); [s.creux(forme((x-17*q*fl, y-10*fl), (x-13*q*fl, y-26*q*fl), (x-3+vac*.4, y-42*q*fl), (x+3+vac, y-62*q*fl), (x+9*q*fl, y-36*q*fl), (x+17*q*fl, y-15*fl), (x+8*q*fl, y-3), (x-8*q*fl, y-3)), .03, ch) for q, ch in ((1, .62), (.76, .82), (.5, 1.))]
        # les yeux, dans la cire
        if vit:
            for k in (-1, 1): s.oeil(x+k*11, y+20, 7.6, k, f in (8,), 0, -.5+1.2*fond, -.9*fond)
            s.creux(forme((x-6, y+36), (x, y+33), (x+6, y+36), (x+4, y+39+3*fond), (x-4, y+39+3*fond)), .04)
        s.gerbe(x, y-50*fl, f, n, 8, 9, (-.8, .8), (-3, -1.4), -.03, .5, None, .8); o.append(s.image())
    return o
def r_variant():
    """Bandit des Variantes : le rouleau tourne, Rond, Carre… et s'arrête sur un cas que personne n'a prévu."""
    o = []; n = 14; mots = ('Rond', 'Carre', 'Tige', '???')
    for f in range(n):
        t = f/n; s = Bete(.9); x, y = 310, 232; tir = pic(t, .1, .12); tourne = .12 < t < .52; stop = .52 <= t < .95; e = 2.4*pic(t, .54, .06); y += e; s.ombre(x+4, 62)
        s.piece([(x-56, SOL), (x-52, SOL-12), (x+52, SOL-12), (x+56, SOL)], .6, 5); s.piece([(x-48, SOL-10), (x-50, y-20), (x-40, y-62), (x-22, y-78), (x+22, y-78), (x+40, y-62), (x+50, y-20), (x+48, SOL-10)], .6, 17, mat=CUV)
        s.piece([(x-52, y-12), (x+52, y-12), (x+52, y-5), (x-52, y-5)], .8, 3, mat=LAI); s.piece([(x-51, y+34), (x+51, y+34), (x+51, y+41), (x-51, y+41)], .8, 3, mat=LAI); [s.rivet(x+k*44, y+b, 2, 1, LAI) for k in (-1, 1) for b in (-24, 48)]
        # le rouleau
        s.piece([(x-43, y-3), (x+43, y-3), (x+43, y+32), (x-43, y+32)], .82, 4, mat=LAI); s.creux([(x-37, y+2), (x+37, y+2), (x+37, y+27), (x-37, y+27)], .05, 0)
        if tourne: d = (f*.62) % 1; s.clair(s.grave(x, y+14, mots[f % 3], 2, 0, 1., False), .28); [s.creux([(x-37, y+2+26*u), (x+37, y+2+26*u), (x+37, y+4+26*u), (x-37, y+4+26*u)], .3) for u in (d*.9, (d+.5) % 1*.9)]
        elif stop: s.grave(x, y+14, '???', 2, .98 if f % 2 else .72, .03, False)
        else: s.clair(s.grave(x, y+14, 'Rond', 2, 0, 1., False))
        s.piece([(x-48, y+11), (x-38, y+14.5), (x-48, y+18)], 1., 2, mat=LAI); s.piece([(x+48, y+11), (x+38, y+14.5), (x+48, y+18)], 1., 2, mat=LAI)
        # tête
        for k in (-1, 1): s.oeil(x+k*18, y-41, 11, k, tir > .7, math.cos(f*2.2) if tourne else 0, math.sin(f*2.2) if tourne else .8, .6 if not stop else -.7)
        s.creux(rond(x, y-66, 7, 6), .04, .95 if stop and f % 2 else .45); s.dents(x, y-24, 17, 8, 5, .7, False)
        # bac à pièces : vide
        s.creux([(x-24, y+48), (x+24, y+48), (x+20, y+57), (x-20, y+57)], .03, 0)
        # levier
        a = lerp(-6, 62, tir if t < .1 else tir); T_ = tf(x+55, y+14, a); s.piece(rond(x+53, y+14, 9), .75, 5, mat=LAI); s.tube(T_((0, 0), (3, -52)), [7, 5], ton=.72, r=3); s.piece(T_(*rond(3, -56, 9)), .78, 7, mat=CRA)
        s.gerbe(x, y+14, f, n, 18, 3, (-4, 4), (-4, -1), .45, .36, .53, .95, SOL); o.append(s.image())
    return o
def r_none():
    """Boîte à Rien : elle s'ouvre en fanfare. Au bout du ressort, une étiquette : None."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.92); x, y = 312, 252; ou = doux((t-.24)/.10)*(1-doux((t-.82)/.12)); reb = 1+.22*math.sin((t-.3)*34)*math.exp(-(t-.3)*8)*(t > .3); h = 66*ou*reb; tr = 2*math.sin(t*100)*(t < .24)*t*4; x += tr; s.ombre(x, 60)
        pattes(s, [((x-36, 280), (x-44, SOL)), ((x+36, 280), (x+44, SOL))])
        # couvercle, derrière
        T_ = tf(x-50, y-22, -104*ou); s.piece(T_((-4, -4), (0, -22), (20, -34), (80, -34), (100, -22), (104, -4)), .6, 11, mat=CUI); [s.piece(T_((a-5, -4), (a-5, -32), (a+5, -32), (a+5, -4)), .8, 3, mat=LAI) for a in (22, 78)]; s.piece(T_((-6, -7), (106, -7), (106, 1), (-6, 1)), .8, 3, mat=LAI)
        if ou > .1:
            s.creux([(x-48, y-22), (x+48, y-22), (x+44, y-15), (x-44, y-15)], .02, .34)
            # ressort et son étiquette
            p = [(x+(13 if i % 2 else -13)*(1-.03*i), y-18-h*i/9) for i in range(10)]; s.tube(p, 3.6, ton=.9, r=2); s.piece([(x-14, y-h-22), (x+14, y-h-22), (x+14, y-h-17), (x-14, y-h-17)], .8, 2, mat=LAI); w = 4*math.sin(t*30)*ou; s.ecran(x+w, y-h-38, 'None', 2)
        # coffre : la face
        s.piece([(x-52, y-20), (x+52, y-20), (x+46, y+36), (x-46, y+36)], .6, 9, mat=CUI); s.piece([(x-55, y-24), (x+55, y-24), (x+54, y-14), (x-54, y-14)], .8, 3, mat=LAI); s.piece([(x-50, y+28), (x+50, y+28), (x+49, y+37), (x-49, y+37)], .78, 3, mat=LAI); [s.piece([(x+k*44-6, y-14), (x+k*44+6, y-14), (x+k*41+6, y+28), (x+k*41-6, y+28)], .74, 3, mat=LAI) for k in (-1, 1)]; [s.rivet(x+k*43, y+b, 1.8) for k in (-1, 1) for b in (-6, 8, 20)]
        for k in (-1, 1): s.oeil(x+k*18, y+3, 11, k, f == 11, 0, -.9 if ou > .3 else .1, -.9 if ou > .5 else .4)
        s.piece([(x-6, y-26), (x+6, y-26), (x+7, y-10), (x, y-5), (x-7, y-10)], .9, 3, mat=LAI); s.creux(rond(x, y-17, 2, 3), .02); s.creux(forme((x-10, y+22), (x, y+(18 if ou > .5 else 21)), (x+10, y+22), (x+6, y+25), (x-6, y+25)), .03, .62)
        s.gerbe(x, y-24, f, n, 14, 6, (-3, 3), (-4.4, -1.6), .3, .34, .27, .7); o.append(s.image())
    return o
def r_cle():
    """Clé Perdue : elle essaie la serrure. Ce n'est pas la bonne. Elle recule, et elle réessaie la même."""
    o = []; n = 14
    for f in range(n):
        t = f/n; s = Bete(.9); av = doux((t-.08)/.2)*(1-doux((t-.62)/.2)); non = math.sin(t*75)*(.32 < t < .6); x = lerp(262, 281, av); y = 214-4*abs(math.sin(T2*t*2))*(t < .3 or t > .62); a = 9*non; T_ = tf(x, y, a); s.ombre(x, 34); s.ombre(382, 50)
        # le casier : trois tiroirs, trois noms, aucun à elle
        s.piece([(342, SOL), (342, 176), (424, 176), (424, SOL)], .56, 8, mat=GRE); s.piece([(337, 170), (429, 170), (429, 180), (337, 180)], .78, 3, mat=GRE); s.piece([(338, SOL), (338, SOL-8), (428, SOL-8), (428, SOL)], .7, 3, mat=GRE)
        for i, m in enumerate(('or', 'fer', 'zinc')): b = 187+i*35; s.piece([(349, b), (417, b), (417, b+30), (349, b+30)], .66, 4, mat=CUI); s.plaque(391, b+15, m, 1, w=20, h=8); s.piece(rond(359, b+15, 6), .85, 3, mat=LAI); s.creux(rond(359, b+14, 2), .02, .9 if i == 1 and abs(non) > .3 else 0); s.creux([(358, b+14), (360, b+14), (361, b+20), (357, b+20)], .02, .9 if i == 1 and abs(non) > .3 else 0)
        # la clé : anneau, tige, panneton tourné vers la serrure
        ph = T2*t*3; go = t < .3 or t > .62
        for k in (-1, 1): u = 9*math.sin(ph+(k > 0)*math.pi)*go; s.tube([(x+k*4, 262), (x+k*9+u*.5, 280), (x+k*10+u, SOL-5)], [8, 7, 6], ton=.55, r=3, mat=LAI); s.piece([(x+k*10+u-7, SOL), (x+k*10+u-5, SOL-7), (x+k*10+u+6, SOL-7), (x+k*10+u+12, SOL)], .7, 3, mat=LAI)
        s.tube(T_((0, 20), (0, 54)), 16, ton=.66, r=7, mat=LAI); s.piece(T_((4, 24), (46, 24), (46, 30), (38, 30), (38, 36), (46, 36), (46, 42), (30, 42), (30, 36), (22, 36), (22, 42), (4, 42)), .74, 4, mat=LAI); [s.piece(T_((-12, b), (12, b), (12, b+6), (-12, b+6)), .85, 3, mat=LAI) for b in (17, 48)]
        s.piece(T_(*rond(0, -14, 41, 36)), .62, 11, mat=LAI); s.creux(T_(*rond(0, -14, 27, 22)), .02); [s.rivet(*T_((34*math.cos(q), -14+29*math.sin(q)))[0], 2) for q in (.3, 1.2, 1.95, 2.85, 3.5, 5.9)]
        for k in (-1, 1): (u, v), = T_((k*12, -16)); s.oeil(u, v, 9.6, k, abs(non) > .85, .8, .5, -.6 if .3 < t < .8 else .3)
        s.plaque(x-2, y-62, '"etain"', 1); s.gerbe(334, 246, f, n, 22, 5, (-4, 1), (-4, 0), .45, .3, .34, .85, SOL); o.append(s.image())
    return o
def silhouette(cx, d=0):
    """Le creux d'un homme, bras écartés, jambes ouvertes."""
    P = [(0, 66-d), (24+d, 74), (31+d, 98), (24+d, 124), (16+d, 134), (42, 140-d), (72+d, 154-d), (88+d, 200), (92+d, 240+d), (70-d, 244+d), (62-d, 206), (52+d, 186), (50+d, 228), (56+d, 280), (60+d, 345), (30-d, 345), (22-d, 292), (0, 262+d)]
    return forme(*[(cx+a, b) for a, b in P], *[(cx-a, b) for a, b in P[-2:0:-1]], n=5)
def r_moule():
    """Le Moule Vide : un sarcophage de coulée, ouvert. Il a la forme de quelqu'un. Il n'y a personne."""
    s = Bete(1, sol=342); cx, sol = 162, 342; s.ombre(cx, 146, 4)
    # bâti et chapeau de coulée
    s.piece([(cx-112, sol), (cx-116, 90), (cx-86, 54), (cx+86, 54), (cx+116, 90), (cx+112, sol)], .52, 13, mat=SAB); s.piece([(cx-105, sol), (cx-108, 94), (cx-82, 63), (cx+82, 63), (cx+108, 94), (cx+105, sol)], .62, 5, mat=GRE); s.piece([(cx-40, 45), (cx+40, 45), (cx+26, 64), (cx-26, 64)], .62, 9); s.piece([(cx-48, 43), (cx+48, 43), (cx+44, 51), (cx-44, 51)], .8, 3, mat=LAI); s.creux([(cx-36, 43), (cx+36, 43), (cx+35, 46), (cx-35, 46)], .03, 0)
    for k in (-1, 1): [s.rivet(cx+k*a, b, 3, 1, LAI) for a, b in ((98, 104), (99, 290), (76, 72))]; s.tube([(cx+k*90, 128), (cx+k*98, 128)], 6, ton=.4, r=3)
    # le creux : le bord garde une lueur, le fond n'a rien
    s.creux(silhouette(cx, 7), .5); s.creux(silhouette(cx, 5), .05, .56); s.creux(silhouette(cx, 1), .02); p = s.poly(silhouette(cx, -3)); s.creux(p, .015)
    # les deux battants, avec la moitié d'un homme en relief
    for k in (-1, 1):
        q = lambda *P: [(cx+k*a, b) for a, b in P]; s.piece(q((112, 82), (147, 68), (150, 336), (112, sol)), .6, 6, mat=SAB); s.piece(q((118, 92), (142, 82), (144, 322), (118, 330)), .74, 3, mat=GRE); s.piece(q((118, 118), (131, 108), (137, 128), (128, 146), (138, 160), (138, 238), (129, 236), (130, 322), (118, 326)), .84, 6, mat=GRE); [s.piece(q((106, y), (120, y-3), (120, y+11), (106, y+13)), .8, 4, mat=LAI) for y in (110, 208, 300)]
    s.fixe(); o = []
    for f in range(N):
        s.rend(); ph = T2*f/N; b = math.sin(ph)
        # une chaleur fait le tour du bord : elle cherche où entrer
        bordure = silhouette(cx, 5)[:-1]; L_ = len(bordure)
        for j in range(26): u = int((f/N+j/26*.22)*L_) % L_; s.creux(rond(*bordure[u], 1.2+j*.07), .03, .45+.55*j/26)
        if f != 5:
            for k in (-1, 1): s.creux([(cx+k*a, y+b) for a, y in ((6, 100), (21, 92), (22, 103), (15, 108), (7, 106))], .02, .74); s.creux([(cx+k*a, y+b) for a, y in ((8, 101), (19, 95), (20, 102), (14, 106), (8, 105))], .02, 1.); s.creux(rond(cx+k*14+2*math.cos(ph), 101+b, 1.6, 6), .01)
        else: [s.creux(s.trait([(cx+k*7, 103), (cx+k*20, 98)], 2), .02, .7) for k in (-1, 1)]
        s.creux(forme((cx-13, 116+b), (cx, 113+b), (cx+13, 116+b), (cx+8, 122+2*b), (cx-8, 122+2*b)), .02, .66+.1*b)
        s.chaine([(cx-30, 142), (cx-22+2*b, 166), (cx-14+2*b, 178)], .85, 5, 2, LAI); s.chaine([(cx+30, 142), (cx+22+2*b, 166), (cx+14+2*b, 178)], .85, 5, 2, LAI); s.ecran(cx+2*b, 194, 'None', 2, mat=LAI)
        s.gerbe(cx-60, 330, f, 8, 14, 5, (-.6, .6), (-3, -1), -.05, .9, None, .7); s.gerbe(cx+60, 330, f, 8, 14, 8, (-.6, .6), (-3, -1), -.05, .9, None, .7); im, al = s.image(1.2, .95); al[sol+3:] = np.where(al[sol+3:] == .6, .6, 0); o.append((im, al))
    return o
def m_boss4():
    o = []
    for f in range(4):
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 34, 4); v = .08*math.sin(T2*f/4)
        s.piece([(x-23, y), (x-24, y-54), (x-17, y-63), (x+17, y-63), (x+24, y-54), (x+23, y)], .62, 5, mat=SAB); s.piece([(x-9, y-68), (x+9, y-68), (x+6, y-61), (x-6, y-61)], .75, 2)
        for d, c in ((1.4, .62+v), (0, 0)): s.creux(forme((x, y-57-d), (x+7+d, y-50), (x+4+d, y-43), (x+15+d, y-38), (x+18+d, y-20+d), (x+11, y-20+d), (x+12+d, y), (x+4-d, y), (x, y-13), (x-4+d, y), (x-12-d, y), (x-11, y-20+d), (x-18-d, y-20+d), (x-15-d, y-38), (x-4-d, y-43), (x-7-d, y-50), n=4), .02, c)
        [s.creux([(x+k*1.5, y-49), (x+k*5, y-52), (x+k*5, y-48)], .02, 1.) for k in (-1, 1)]; [s.piece([(x+k*24, y-56), (x+k*33, y-60), (x+k*33, y-2), (x+k*24, y)], .7, 3, mat=GRE) for k in (-1, 1)]; s.piece([(x-8, y-36), (x+8, y-36), (x+8, y-28), (x-8, y-28)], .9, 2, mat=LAI); o.append(s.image())
    return o
def m_deco(v):
    def g():
        s = Bete(1); x, y = 300, SOL; s.ombre(x, 14, 3)
        if v == 0:   # demi-moule d'épée, dressé
            s.piece([(x-11, y), (x-11, y-34), (x+11, y-34), (x+11, y)], .62, 3, mat=GRE); s.creux([(x-2.5, y-8), (x-2.5, y-26), (x, y-31), (x+2.5, y-26), (x+2.5, y-8)], .05); s.creux([(x-7, y-10), (x+7, y-10), (x+7, y-7), (x-7, y-7)], .05); s.creux([(x-1.5, y-7), (x+1.5, y-7), (x+1.5, y-2), (x-1.5, y-2)], .05)
        elif v == 1:  # sac de sable
            s.piece(forme((x-12, y), (x-14, y-10), (x-6, y-19), (x+6, y-19), (x+14, y-10), (x+12, y)), .7, 7, mat=SAB); s.tube([(x-6, y-19), (x+6, y-19)], 4, ton=.5, r=2, mat=CUI)
        elif v == 2:  # moules étoile et rond, l'un plein
            s.piece([(x-17, y), (x-15, y-12), (x+15, y-12), (x+17, y)], .6, 3, mat=GRE); s.creux(rond(x-7, y-6, 4.5, 3.6), .04); s.creux(rond(x+7, y-6, 4.5, 3.6), .04, .85)
        else:         # étagère à accolades
            s.piece([(x-14, y), (x-14, y-26), (x+14, y-26), (x+14, y)], .5, 3, mat=SAB); [s.creux([(x-11, y-b), (x+11, y-b), (x+11, y-b+9), (x-11, y-b+9)], .05) for b in (23, 12)]; [s.piece([(x+a-3, y-b), (x+a-2, y-b-5), (x+a+2, y-b-5), (x+a+3, y-b)], .85, 1.5, mat=GRE) for a, b in ((-6, 14), (2, 14), (6, 3))]
        return [s.image()]
    return g
def d_moules():
    """Des niches jusqu'au plafond : épée, clé, étoile, cloche… Celles qui sont pleines éclairent. Une est étiquetée None."""
    s = decor(SAB, .24); r = random.Random(3); hz = 296; s.ton += (bruit(W, H, (22, 9), 9)-.5)*.2; s.lune[:] = .03
    # lucarne ronde, tout en haut
    formes = {'epee': [(0, -17), (3, -11), (3, 5), (9, 5), (9, 9), (2, 9), (2, 17), (-2, 17), (-2, 9), (-9, 9), (-9, 5), (-3, 5), (-3, -11)], 'etoile': [(13*(1 if i % 2 == 0 else .45)*math.sin(T2*i/10), -14*(1 if i % 2 == 0 else .45)*math.cos(T2*i/10)) for i in range(10)], 'cloche': [(-3, -15), (3, -15), (9, -6), (10, 8), (14, 13), (-14, 13), (-10, 8), (-9, -6)], 'fer': [(-11, 14), (-12, -4), (-6, -14), (6, -14), (12, -4), (11, 14), (5, 14), (6, -3), (0, -8), (-6, -3), (-5, 14)], 'marteau': [(-13, -14), (13, -14), (13, -4), (3, -4), (3, 16), (-3, 16), (-3, -4), (-13, -4)], 'coeur': [(0, 14), (-13, 0), (-13, -9), (-6, -14), (0, -8), (6, -14), (13, -9), (13, 0)]}; noms = list(formes); chauds = []
    for j in range(4):
        for i in range(11):
            x, y = 118+i*50, 62+j*55
            if i in (2, 3) and j in (0, 1): continue
            s.piece([(x-21, y+25), (x-21, y-12)]+[(x+21*math.cos(a), y-12-13*math.sin(a)) for a in np.linspace(math.pi, 0, 9)]+[(x+21, y-12), (x+21, y+25)], .46, 4, loin=.6, mat=SAB); s.piece([(x-16, y+21), (x-16, y-10)]+[(x+16*math.cos(a), y-10-11*math.sin(a)) for a in np.linspace(math.pi, 0, 9)]+[(x+16, y-10), (x+16, y+21)], .60, 3, loin=.55, mat=GRE)
            m = noms[(i*5+j*7) % 6]; p = [(x+a*.92, y+3+b*.92) for a, b in formes[m]]; s.creux(p, .05); s.loin[max(0, y-28):y+28, max(0, x-22):min(W, x+22)] = .5
            if (i, j) in ((0, 1), (7, 0), (3, 3), (6, 2), (8, 1), (9, 3)): chauds.append((p, (.62, .9, .74, .97, .7, .66)[len(chauds)]))
            elif (i, j) == (3, 2): s.creux(rect(x-14, y-10, x+14, y+20), .04); s.loin[y-12:y+16, x-18:x+18] = 0; s.plaque(x, y+4, 'None', 1)
        s.piece(rect(92, 92+j*55, W+4, 97+j*55), .5, 2.5, loin=.5, mat=CUI)
    ocx, ocy = 243, 92; s.piece(rond(ocx, ocy, 48), .5, 6, loin=.6, mat=GRE); m = np.hypot(X-ocx, Y-ocy) < 39; astre(s, m, ocx+6, ocy, 20, 6, .1, .16)
    for a in range(3): d = np.abs((X-ocx)*math.cos(a*math.pi/3)+(Y-ocy)*math.sin(a*math.pi/3)) < 1.5; s.ton[m & d] = .1; s.lune[m & d] = .02
    s.piece(rect(-4, 18, W+4, 30), .4, 4, loin=.6, mat=CUI); [s.piece(rect(x-7, 0, x+7, hz), .42, 4, loin=.5, mat=SAB) for x in (92, 393)]
    # le grand moule à trois champs, fermé, plein à craquer
    s.piece([(-20, 304), (-20, 96), (76, 96), (84, 104), (84, 304)], .55, 12, mat=GRE); s.piece([(-20, 90), (88, 90), (88, 102), (-20, 102)], .7, 4, mat=LAI); s.piece([(10, 62), (72, 62), (58, 92), (24, 92)], .6, 9); s.piece([(4, 57), (78, 57), (74, 67), (8, 67)], .78, 3); s.piece([(-20, 294), (92, 294), (96, 306), (-20, 306)], .66, 4, mat=LAI); [s.piece([(-20, y), (87, y), (87, y+8), (-20, y+8)], .74, 3, mat=LAI) for y in (160, 226)]; [s.rivet(x, y+4, 2, 1) for y in (160, 226) for x in range(4, 84, 15)]
    # sol : sable de moulage, ratissé
    s.ton[hz:] = .55; s.loin[hz:] = 0; s.mat[hz:] = SAB; s.t0[hz:] = 0; s.nor[hz:] = (0, -.35, .93); on = np.sin((Y-hz+3*np.sin(X/46)+2*np.sin(X/17+1))*T2/(3+np.maximum(0, Y-hz)*.09)); u = Y >= hz; s.ton[u] = np.clip(.42+.16*on+(bruit(W, H, (5, 3), 4)-.5)*.3, .05, 1)[u]; s.lune[u] = 0; s.piece(rect(84, hz-5, W+4, hz+3), .5, 3, loin=.2, mat=GRE)
    for x, y, a in ((344, 316, 0), (428, 322, 1), (520, 314, 0), (596, 324, 1)): s.piece(rond(x, y, 17, 5), .3, 3, mat=SAB); s.creux(rond(x, y, 11, 3), .05, .0)
    s.fixe(); o = []
    for f in range(6):
        s.rend(); ph = T2*f/6
        for i, (p, c) in enumerate(chauds): s.creux(p, .03, c+.03*math.sin(ph+i*2))
        for i, (y0, y1, ch) in enumerate(((112, 154, .70), (174, 220, .88), (240, 288, .99))): s.creux([(14, y0), (70, y0), (70, y1), (14, y1)], .03, ch+.02*math.sin(ph+i)); [s.piece(rect(x, y0-1, x+3, y1+1), .5, 1.5, ombre=False) for x in (31, 50)]
        s.creux(rect(16, 57, 66, 61), .03, .97); s.creux(s.trait([(84, 104), (85, 292)], 1.8), .03, .62+.2*math.sin(ph)); s.gerbe(86, 200, f, 6, 9, 3, (.4, 3), (-2, 1), .6, .9, None, .9, 312); s.gerbe(40, 56, f, 6, 6, 7, (-1.4, 1.4), (-4, -1), .3, .9, None, .9); im, _ = s.image(1.1, .84); o.append(im)
    return o
G = {k: (globals()[k], 8, 0) for k in ('r_champ', 'r_self', 'r_variant', 'r_none', 'r_cle')}
G.update({'r_moule': (r_moule, 8, 1), 'm-boss4': (m_boss4, 5, 0), 'm-cor4': (corniche(1, SAB), 1, 0), 'd-moules': (d_moules, 7, 0)})
G.update({f'm4-deco{v}': (m_deco(v), 1, 0) for v in range(4)})
CADRE = {'d-moules': (0, W, 0, H)}
