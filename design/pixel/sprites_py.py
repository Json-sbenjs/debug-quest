"""Zone 1 du Python : la Clairière des Variables. Chaque bug est une bête de la jungle, son animation rejoue l'erreur."""
from outils_py import *
CX = 320
# ------------------------------------------------------------------ les bugs
def py_quote():
    """Grenouille Guillemet : sa langue est une chaîne. Le guillemet d'ouverture part, celui de fermeture n'arrive jamais."""
    G = pal('1c5444 2c7c44 4cac48 8cd450 d0f070'); V = pal('c8b464 ece090 fcf8c4'); o = []
    for f in range(12):
        s = Dessin(); L = (0, 26, 62, 84, 84, 84, 84, 84, 84, 84, 46, 12)[f]; b = 1 if 3 <= f <= 8 and f % 2 else 0; q = tf(CX-44, SOL, 0, .92); s.ombre(CX-48, 58)
        s.vol(q((-66,0),(-62,-9),(-40,-12),(-20,-6),(-14,0)), G, 6, 2); s.vol(forme(*q((-60,-8),(-62,-38),(-38,-64),(2,-72+b),(30,-52),(30,-16),(8,-2),(-34,-1))), G, 26, 3); s.vol(forme(*q((2,-46),(28,-50),(32,-18),(14,-3),(-10,-4),(-6,-24))), V, 14, 4, .15)
        s.vol(forme(*q((-60,-14),(-52,-40),(-30,-42),(-14,-24),(-22,-6),(-46,-3))), G, 14, 5, biais=.06); s.vol(q((-52,0),(-46,-10),(-24,-10),(-4,-5),(2,0)), G, 6, 6)
        s.vol(tb(q((12,-32),(22,-16),(20,-3)), 13, 9, 8), G, 6, 7); s.vol(q((10,0),(14,-7),(26,-8),(40,-3),(42,0)), G, 5, 8)
        # deux guillemets sur le dos
        for x, y in ((-44,-52),(-30,-60),(-52,-34)): [s.plat(q((x+d,y),(x+d+5,y-1),(x+d+3,y+9)), '#1c5444') for d in (0, 7)]
        # tête, bouche
        s.vol(forme(*q((-14,-58),(-2,-86),(34,-92),(60,-78),(64,-62),(40,-50),(4,-48))), G, 20, 9, biais=.04); s.vol(forme(*q((6,-52),(36,-58),(63,-63),(58,-50),(34,-43),(10,-45))), V, 8, 10)
        (gx, gy), = q((60,-61))
        if L:
            s.plat(q((22,-60),(62,-68),(63,-56),(30,-53)), '#6c1c3c'); y = gy+1; s.vol(tb([(gx-24, y), (gx+L*.5, y+1), (gx+L, y)], 22, 24, 24), pal('b83c5c d84c68 f07080'), 9, 11, .1)
            for i, c in enumerate('"coa'): s.lettre(gx+8+i*15, y+(4 if i == 0 else 0), c, '#ffffff', 2, gx+L-2)
            if L == 84:   # la place du guillemet manquant
                x0 = gx+63; on = f % 2; [s.rect(x0+k, y-11, x0+k+2, y-10, '#ffffff' if on else '#5c1030') for k in range(0, 14, 4)]; [s.rect(x0+k, y+10, x0+k+2, y+11, '#ffffff' if on else '#5c1030') for k in range(0, 14, 4)]; [s.rect(x0+a, y-11+k, x0+a+1, y-9+k, '#ffffff' if on else '#5c1030') for k in range(0, 21, 4) for a in (0, 14)]
        else: s.plat(tb(q((20,-57),(44,-61),(63,-64)), 2), '#1c5444')
        for x, y, r in ((6,-90,13),(36,-94,13)): s.vol(rond(*q((x, y))[0], r), G, 9, 12); s.oeil(*q((x+2, y-1))[0], 8, 3 if L else 1, 1 if L else 0, f == 0, '#ffd840', paup='#4cac48')
        o.append(s.image())
    return o
def py_indent():
    """Mygale Indentation : trois lignes de code sur le dos ; une tranche glisse d'un cran."""
    P = pal('3a2028 5c3430 8a5438 b87c48 e0b070'); Q = pal('8a3010 d85c1c ff9c3c ffd080'); o = []
    for f in range(12):
        s = Dessin(); dec = (0, 0, 0, 5, 14, 13, 14, 14, 14, 14, 7, 2)[f]; b = math.sin(T2*f/12)*1.2; q = tf(CX, SOL); s.ombre(CX, 96, 6)
        for k in (-1, 1):
            for i in range(4):
                h, g_, p = (k*18, -44-i*4+b), (k*(40+i*13), -92+(i-1)**2*5+b-(4 if (f//3) % 4 == i else 0)), (k*(36+i*20), -1); s.vol(tb(q(h, g_), 11, 9), P, 5, 3+i, biais=-.06*(3-i)); s.vol(tb(q(g_, ((g_[0]+p[0])/2+k*5, -44), p), 9, 6, 4), P, 5, 9+i, biais=-.06*(3-i)); s.vol(rond(*q(g_)[0], 5.5), Q, 4, i+1)
        s.vol(forme(*q((-44,-80+b),(-28,-116+b),(0,-124+b),(28,-116+b),(44,-80+b),(24,-52+b),(-24,-52+b))), P, 30, 20, .4, mat=1)
        for y, x, l in ((-106,-20,34),(-91,-8,34),(-76,-8,30)): s.vol(tb(q((x, y+b), (x+l, y+b)), 7), Q, 4, 2, .1)
        s.vol(forme(*q((-26,-44+b),(-18,-62+b),(18,-62+b),(26,-44+b),(16,-26+b),(-16,-26+b))), P, 16, 21, .35, mat=1)
        for x, y, r in ((-8,-46,6),(8,-46,6),(-18,-50,3),(18,-50,3),(-12,-57,2.4),(12,-57,2.4)): s.plat(rond(*q((x, y+b))[0], r), '#20141c'); s.rect(CX+x-r*.4, SOL+y+b-r*.5, CX+x-r*.4+max(1, r//3), SOL+y+b-r*.5+max(1, r//3), '#ffffff')
        for k in (-1, 1): s.vol(tb(q((k*8,-32+b),(k*10,-20+b),(k*5,-13+b)), 8, 6, 2), Q, 4, 5)
        s.tranche(SOL-83, SOL-68, dec); o.append(s.image())
    return o
def _cameleon(f, C, D, t):
    s = Dessin(); q = tf(CX-4, SOL); v = pic(f % 12, 5, 3)*2
    s.vol(tb(courbe(*q((-52,-56),(-76,-50),(-92,-66),(-84,-86),(-66,-82),(-66,-68),(-76,-68))), 17, 14, 11, 8, 6, 5, 4), C, 7, 3)
    for x, k in ((-28, 0), (26, 0)): s.vol(tb(q((x-6,-46),(x+4,-30),(x-4,-18)), 12, 9, 8), C, 5, 4, biais=-.15)
    s.vol(forme(*q((-58,-52),(-42,-82),(-4,-98-v),(34,-86),(50,-58),(24,-40),(-30,-38))), C, 26, 5)
    for i in range(9): x = -44+i*9; y = -84-14*math.sin(math.pi*(i+.6)/9.5)-v; s.plat(q((x-4,y+6),(x+1,y-3),(x+5,y+5)), D[1])
    for x, y, r in ((-46,-62,5),(38,-68,5),(26,-50,4),(-34,-48,4)): s.plat(rond(*q((x, y))[0], r, r*.8), D[0])
    s.vol(forme(*q((32,-82),(44,-120),(56,-112),(74,-92),(94,-72),(88,-60),(60,-52),(38,-58))), C, 16, 6); s.plat(tb(q((54,-62),(74,-64),(92,-66)), 1.8), D[0]); s.plat(tb(q((44,-114),(52,-96),(72,-92)), 2.2), D[1])
    e = q((64, -84))[0]; s.vol(rond(*e, 11), C, 8, 7, biais=.1); a = f/12*T2; s.plat(rond(e[0]+3*math.cos(a), e[1]+2.4*math.sin(a), 4.2), '#fff4d8'); s.plat(rond(e[0]+4*math.cos(a), e[1]+3.2*math.sin(a), 2.2), '#20141c')
    for x in (-16, 40): s.vol(tb(q((x-4,-48),(x+8,-32),(x-1,-17)), 14, 10, 9), C, 6, 8); s.vol(tb(q((x-7,-15),(x-2,-19),(x+6,-15)), 7), C, 4, 9)
    s.lettre(CX-6, SOL-67-v/2, t, D[2], 3); return s
def py_type():
    """Caméléon de Type : la même valeur, un coup chaîne, un coup nombre. La couleur glisse le long du corps."""
    A = pal('145048 1c7c6c 34b094 74dcac c8f8c8'); B_ = pal('6c1c50 a82c5c e8506c ff9080 ffd0a8'); o = []
    for f in range(12):
        a, b = _cameleon(f, A, ('#145048', '#f0c83c', '#08302c'), '"3"'), _cameleon(f, B_, ('#6c1c50', '#ffd84c', '#4a0c38'), '3'); lim = {4: 420, 5: 330, 6: 250}.get(f) if f < 7 else {10: 300, 11: 380}.get(f); s = Dessin()
        s.ombre(CX, 92, 5); r = [(CX-100, SOL-4), (CX-96, SOL-15), (CX+90, SOL-17), (CX+98, SOL-8), (CX+92, SOL), (CX-92, SOL)]; s.vol(r, BOIS, 9, 3, .4, mat=2); s.vol(rond(CX+92, SOL-8.5, 6, 8.5), pal('b07c4c d8ac6c f4d898'), 5, 2); s.plat(rond(CX+92, SOL-8.5, 2.5, 4), '#84543c')
        m = (X > lim) if (lim and f < 7) else (X < lim) if lim else np.full((H, W), f in (7, 8, 9)); z = np.where(m, b.a, a.a) > 0; c = np.where(m[..., None], b.im, a.im); s.im[z] = c[z]; s.a[z] = 1
        if lim: k = z & (np.abs(X-lim) < 1.5); s.im[k] = hx('#ffffff')
        o.append(s.image())
    return o
def py_div():
    """Scarabée Double-Slash : ses cornes tranchent la bille. 3.5 devient 3, le .5 tombe."""
    B_ = pal('1c1c54 2c3890 4464d0 78a4f0 c8e4ff'); T_t = pal('4c2c20 6c4028 885430 a06c38'); o = []
    for f in range(12):
        s = Dessin(); q = tf(CX-34, SOL); c = (0, -5, -10, -16, 34, 30, 22, 14, 8, 4, 2, 0)[f]; pas = f % 4 < 2; s.ombre(CX, 88, 5)
        for i, x in enumerate((-40, -14, 14)): d = 3 if pas == bool(i % 2) else 0; s.vol(tb(q((x,-20),(x-12+i*6,-22),(x-16+i*12+d,-1)), 8, 6, 5), B_[:3], 4, 3)
        s.vol(forme(*q((-60,-16),(-54,-44),(-26,-62),(8,-58),(22,-36),(18,-14),(-20,-8))), B_, 26, 4); s.plat(tb(courbe(*q((14,-52),(8,-36),(12,-14))), 2), '#1c1c54'); s.plat(tb(courbe(*q((-56,-26),(-20,-32),(8,-30))), 1.6), '#1c1c54')
        for a, b, l in ((-38,-44,8),(-26,-50,8)): s.plat(tb(q((a,b+6),(a+6,b-6)), 3), '#ffd84c')
        s.vol(forme(*q((10,-46),(26,-48),(36,-32),(28,-16),(12,-16))), B_, 11, 5); s.plat(rond(*q((28,-34))[0], 3.4), '#ffd84c'); s.plat(rond(*q((29,-34))[0], 1.6), '#20141c')
        # la bille, poussée devant
        x, y, r = CX+38, SOL-31, 31; m, y0, x0 = poly(rond(x, y, r)); cut = x-3; xs = np.arange(m.shape[1])[None]+x0; e = f-4; tombe = f > 4
        if not tombe: s.vol((m, y0, x0), T_t, 22, 6, .2, mat=1); s.lettre(x-14, y, '3', '#ffe9b8', 3); s.lettre(x+13, y+3, '.5', '#ffe9b8', 2)
        else:
            s.vol((m & (xs < cut), y0, x0), T_t, 22, 6, .2, mat=1); s.rect(cut-2, y-25, cut, y+25, '#c89868'); s.lettre(x-16, y, '3', '#ffe9b8', 3); dx, dy = min(18, e*5), 0; g = Dessin(); g.vol((m & (xs >= cut), y0, x0), T_t, 22, 7, .2, mat=1); g.rect(cut, y-25, cut+2, y+25, '#c89868'); g.lettre(x+14, y+3, '.5', '#ffe9b8', 2); an = min(24, e*7); c_, d_ = math.cos(math.radians(an)), math.sin(math.radians(an)); px, py = x+r*.6, SOL-1
            u, w = X-dx-px, Y-dy-py; sx, sy = np.round(px+u*c_+w*d_).astype(int), np.round(py-u*d_+w*c_).astype(int); ok = (sx >= 0) & (sx < W) & (sy >= 0) & (sy < H) & (Y < SOL); sx, sy = np.clip(sx, 0, W-1), np.clip(sy, 0, H-1); k = ok & (g.a[sy, sx] > 0); fin = f >= 10; k &= ~(fin & ((X+Y) % 2 == 0)); s.im[k] = g.im[sy, sx][k]; s.a[k] = 1
        # la double corne
        for d in (0, 13):
            z = tf(*q((20+d*.7,-44))[0], c); p = z((-4,2),(4,4),(24,-46),(17,-49)); s.vol(p, OR_, 5, 3)
        if f == 4: [s.plat(tb([(cut+d+8, y-46), (cut+d-10, y+26)], 1, 4, 1), '#ffffff') for d in (0, 9)]
        o.append(s.image())
    return o
def py_print():
    """Roi Ouistiti Print, façon Primal Planet : une masse sombre, un œil jaune. Il répète A B C, les séparateurs changent, la guirlande n'a pas de fin."""
    B_ = pal('1e1230 341c46 54285a 7c3c62 ac6070'); S_ = pal('160e26 241638 3a2050'); F_ = pal('9c6c6c d0a08c f4d8b4 fff4dc'); so = 340; o = []
    SEP = ('**', '-;', '?*', ';-')
    for f in range(12):
        s = Dessin(); k_ = f//3; crie = f % 3 == 0; ph = T2*f/12; b = math.sin(ph)*2; q = tf(CX+14, so)
        # queue annelée
        t = courbe(*q((-46,-84),(-96,-60),(-138,-92),(-140,-150),(-118,-192),(-130,-232),(-152,-226+b*2)), n=12); n = len(t)
        for i in range(0, n-6, 6): s.vol(tb(t[i:i+7], 30-i*.2, 29-i*.2), F_ if (i//6) % 2 else B_, 12, i % 9)
        # jambes : le passage reste libre entre elles
        for m in (-1, 1): z = tf(CX+14, so, 0, 1, m); s.vol(forme(*z((26,-84),(66,-104),(96,-76),(94,-38),(70,-20),(48,-38))), B_, 24, 3); s.vol(tb(z((78,-46),(80,-24),(72,-8)), 34, 28, 26), B_, 12, 4); s.vol(forme(*z((46,0),(50,-14),(72,-19),(98,-12),(104,0))), F_[:3], 9, 5); [s.plat(tb(z((x,-1),(x,-8)), 2), '#54285a') for x in (62, 76, 89)]
        s.vol(forme(*q((-54,-74),(-68,-130),(-50,-182),(0,-198+b),(50,-182),(68,-130),(54,-74),(0,-62))), B_, 50, 6); s.vol(forme(*q((-34,-82),(-40,-130),(-18,-168),(18,-168),(40,-130),(34,-82),(0,-72))), B_, 30, 7, biais=.14)
        # tête : touffes blanches, face claire, couronne
        y = -224+b
        for m in (-1, 1):
            for i in range(9): a = math.radians(-62+i*16); L = 40-abs(i-4)*2.5; x0, y0 = m*44, y-4; s.vol(tb(q((x0, y0+(i-4)*3), (x0+m*math.cos(a)*L, y0+math.sin(a)*L+math.sin(ph+i)*1.2)), 13, 9, 3), F_, 5, i)
        s.vol(forme(*q((-56,y),(-44,y-40),(0,y-52),(44,y-40),(56,y),(40,y+36),(0,y+46),(-40,y+36))), B_, 34, 8); s.vol(forme(*q((-38,y+2),(-30,y-22),(-6,y-16),(6,y-16),(30,y-22),(38,y+2),(26,y+32),(0,y+38),(-26,y+32))), F_, 20, 9, .16)
        for m in (-1, 1):
            z = tf(CX+14, so, 0, 1, m); s.plat(forme(*z((8,y-6),(20,y-17),(33,y-9),(28,y+3),(14,y+4))), '#1e1230'); e = z((20, y-5))[0]; s.plat(rond(*e, 6), '#ffe23c'); s.plat(rond(e[0]+1, e[1]+1, 2.6), '#1e1230'); s.plat(z((3,y-8),(34,y-24),(37,y-16),(6,y-1)), '#341c46')
        h = 15 if crie else 5; s.plat([*q((-4,y+6),(4,y+6),(2,y+10),(-2,y+10))], '#7c3c62'); s.plat(forme(*q((-22,y+15),(0,y+12),(22,y+15),(14,y+17+h),(0,y+20+h),(-14,y+17+h))), '#5c1030')
        for x in (-15, 11): s.plat(q((x,y+14.5),(x+5,y+14),(x+2.5,y+22)), '#ffffff')
        cr = q((-34,y-34),(-40,y-64),(-20,y-48),(0,y-68),(20,y-48),(40,y-64),(34,y-34),(0,y-44)); s.vol(cr, OR_, 8, 3, .12); [s.plat(rond(*q((x, y+v))[0], 4), c) for x, v, c in ((0,-52,'#e8344e'),(-24,-45,'#3ce0e4'),(24,-45,'#3ce0e4'))]
        # la guirlande : A ? B ? C, tendue entre les mains
        mg, md = (-86, -126+3*math.sin(ph)), (86, -126-3*math.sin(ph)); g = courbe(*q(mg, (-44,-104), (0,-98+b), (44,-104), md), n=8); s.vol(tb(g, 5), VERT, 3, 2); fin = courbe(*q(md, (98,-104), (92+b*2,-84), (104+b*2,-66))); s.vol(tb(fin, 5, 4, 2), VERT, 3, 4)
        for i, c in enumerate(('A', SEP[k_][0], 'B', SEP[k_][1], 'C')):
            x, yy = g[int((i+.5)/5*(len(g)-1))]
            if i % 2: s.plat(rond(x, yy, 12+(2 if crie else 0)), '#f4fff0' if crie else '#1c5444'); s.lettre(x+(0 if c != ';' else 1), yy+(3 if c == '*' else 1), c, '#1c5444' if crie else '#9cf0a0', 2)
            else: s.plat(rond(x, yy, 16), '#8a3010'); s.vol(rond(x, yy, 15), pal('d0541c ff8c2c ffb84c ffe08c'), 12, 3+i, .1); s.lettre(x+1, yy+1, c, '#4a1010', 2)
        # bras par-dessus
        for m, (hx_, hy) in ((-1, mg), (1, md)): z = tf(CX+14, so, 0, 1, m); H_ = (abs(hx_), hy); s.vol(tb(courbe(*z((50,-176),(88,-168),(102,-146),(H_[0]+2,H_[1]))), 34, 28, 24, 20), B_, 12, 6); s.vol(rond(*z(H_)[0], 12), F_[:3], 8, 5); [s.plat(tb(z((H_[0]-9,H_[1]+v),(H_[0]-2,H_[1]+v)), 2), '#7c3c62') for v in (-4, 1, 6)]
        o.append(s.image())
    return o
# ------------------------------------------------------------------ Monty, Coco, l'explorateur
def monty():
    """Monty, vieux python à lunettes : lové, un carnet dans la queue."""
    A = pal('16305c 24508c 3c7cbc 6cb0e0 b4e4f8'); J = pal('b87828 e8b040 ffdc6c fff4b8'); o = []
    for f in range(8):
        s = Dessin(); ph = T2*f/8; b = math.sin(ph)*1.5; q = tf(CX-4, SOL); s.ombre(CX, 72, 5)
        s.vol(tb(courbe(*q((40,-10),(68,-12),(78,-28),(70,-44),(62,-46))), 14, 12, 8, 4), A, 6, 2); s.vol(q((50,-66),(74,-70),(77,-46),(53,-42)), BOIS, 6, 3); s.plat(q((53,-64),(72,-67),(74,-49),(56,-46)), '#fff4d8'); [s.plat(tb(q((57,-60+i*5),(69-i*3,-62+i*5)), 1.4), '#a87c6c') for i in range(3)]
        for y, rx, w, sd in ((-13, 50, 27, 4), (-34, 38, 25, 5), (-53+b*.4, 26, 22, 6)):
            p = [(CX-4+rx*math.cos(a), SOL+y+rx*.13*math.sin(a)) for a in np.linspace(0, math.pi, 14)]; h = [(CX-4+rx*math.cos(a), SOL+y-rx*.13*math.sin(a)) for a in np.linspace(0, math.pi, 14)]
            s.vol(tb(h, w), A, 11, sd, biais=-.2); s.vol(tb(p, w), A, 11, sd)
            for i in range(6): a = math.pi*(i+.5)/6; x, yy = CX-4+rx*1.12*math.cos(a), SOL+y+rx*.13*math.sin(a)-2; s.plat([(x-7,yy),(x,yy-6),(x+7,yy),(x,yy+6)], '#16305c'); s.plat([(x-4,yy),(x,yy-3.4),(x+4,yy),(x,yy+3.4)], '#ffdc6c')
        c = courbe(*q((-8,-58),(-24,-76),(-18,-96+b),(4,-106+b))); s.vol(tb(c, 24, 21, 20, 20), A, 10, 7); c2 = courbe(*q((-1,-60),(-15,-77),(-9,-94+b),(6,-101+b))); s.vol(tb(c2, 8, 8, 8, 7), J, 4, 8)
        s.vol(tb(courbe(*q((-30,-74),(-20,-68),(-8,-72))), 10), pal('8c1c2c d0343c ff7060'), 5, 2); s.vol(q((-26,-70),(-15,-68),(-20,-50+b),(-30,-53+b)), pal('8c1c2c d0343c ff7060'), 5, 4)
        s.vol(forme(*q((-16,-112+b),(2,-128+b),(28,-126+b),(48,-112+b),(48,-103+b),(24,-96+b),(-8,-98+b))), A, 14, 9); s.vol(forme(*q((-2,-100+b),(26,-103+b),(48,-106+b),(40,-98+b),(16,-94+b))), J, 6, 3); s.plat(tb(q((8,-101+b),(28,-104+b),(47,-107+b)), 1.6), '#16305c'); s.rect(CX+39, SOL-114+b, CX+41, SOL-112+b, '#16305c')
        if f in (2, 3, 6): x, y = q((48,-106+b))[0]; s.plat(tb([(x,y),(x+9,y+1)], 2), '#e8344e'); s.plat(tb([(x+9,y+1),(x+14,y-3)], 1.6), '#e8344e'); s.plat(tb([(x+9,y+1),(x+14,y+4)], 1.6), '#e8344e')
        for x, r in ((8, 9.5), (28, 9)): e = q((x, -115+b))[0]; s.plat(rond(*e, r), '#5c3834'); s.plat(rond(*e, r-1.8), '#dcf4f0'); (s.plat(tb([(e[0]-5, e[1]+1), (e[0]+5, e[1]+1)], 2), '#16305c') if f == 5 else (s.plat(rond(e[0]+2, e[1]+.5, 3.6), '#20141c'), s.rect(e[0], e[1]-2, e[0]+2, e[1], '#ffffff'))); s.plat(tb([(e[0]-5, e[1]-1), (e[0]-1, e[1]-5)], 1.3), '#ffffff')
        s.plat(tb(q((17,-116+b),(20,-116+b)), 2), '#5c3834'); s.plat(tb(q((-1,-116+b),(-12,-113+b)), 2), '#5c3834'); o.append(s.image())
    return o
def coco():
    """Coco, perroquet et marchand : il penche la tête et répète."""
    R_ = pal('6c1030 a81c34 e03c38 ff7850 ffbc88'); B_ = pal('183c78 2468b0 40a4dc 98e0f0'); J = pal('c87820 f0b030 ffe068'); o = []
    for f in range(8):
        s = Dessin(); b = 1 if f in (2, 3, 6, 7) else 0; bec = f in (1, 2, 5, 6); an = (0, 0, 7, 7, 0, 0, -6, -6)[f]; q = tf(CX, SOL); s.ombre(CX, 62, 5)
        s.vol(tb(q((-6,-2),(-6,-46)), 9), BOIS, 5, 2); s.vol(q((-24,0),(-18,-8),(8,-8),(14,0)), BOIS, 5, 3); s.vol(tb(q((-46,-46),(36,-48)), 8), BOIS, 4, 4, .3)
        # panier de noix
        for x, y in ((34,-24),(48,-27),(60,-22)): s.vol(rond(*q((x, y))[0], 9.5), pal('4c2c28 74483c a4704c'), 7, int(x)); [s.rect(CX+x+d-1, SOL+y-3+e, CX+x+d+1, SOL+y-1+e, '#2c1a1e') for d, e in ((-2, 0), (2, 0), (0, 4))]
        s.vol(q((24,-20),(70,-20),(64,0),(30,0)), pal('a06830 d09c50 f0c878'), 8, 5, .4, mat=1); s.vol(tb(q((23,-20),(71,-20)), 5), pal('a06830 d09c50 f0c878'), 3, 6)
        for i, (x, c) in enumerate(((-20, B_), (-10, R_), (0, J))): s.vol(tb(q((-8,-56),(x-4,-30),(x-8,-12-i*3)), 11, 9, 4), c, 5, i+2)
        s.vol(forme(*q((-34,-66),(-28,-98+b),(-4,-112+b),(18,-96+b),(20,-66),(4,-48),(-18,-48))), R_, 24, 7); s.vol(forme(*q((-38,-60),(-34,-94+b),(-16,-100+b),(-4,-80),(-10,-56),(-26,-42))), B_, 14, 8); s.vol(forme(*q((-34,-86+b),(-20,-98+b),(-6,-86+b),(-14,-78),(-28,-76))), J, 8, 9)
        [s.plat(tb(q((x,-49),(x,-43)), 4), '#5c3834') for x in (-10, 4)]
        z = tf(*q((2,-104+b))[0], an); s.vol(forme(*z((-20,2),(-20,-22),(0,-34),(20,-26),(22,-6),(8,8),(-10,10))), R_, 18, 10); s.vol(forme(*z((4,-22),(18,-24),(22,-8),(8,-2),(0,-10))), OS, 8, 11, .1); e = z((9,-14))[0]; s.oeil(*e, 4.4, .8, 0, f == 4, '#ffe068', paup='#d4ac88')
        [s.vol(tb(z((-6+i*4,-30),(-14+i*4,-40-i*2)), 6, 3), c, 3, i) for i, c in enumerate((B_, J, R_))]
        u = 5 if bec else 0; s.vol(forme(*z((14,-4+u),(26,-2+u),(26,6+u),(16,6+u))), pal('20141c 3c2c38 645060'), 5, 3); s.vol(forme(*z((16,-24),(32,-20),(38,-4),(32,4),(28,-6),(16,-5))), pal('3c2c38 645060 9c8c94'), 7, 12)
        if bec: [s.plat(tb(z((44,-14+k*9),(51,-17+k*12)), 2), '#fff4d8') for k in (0, 1)]
        o.append(s.image())
    return o
EXPL = ['......hhhhhhh.......','.....hHHHHHhhh......','.....hHHHHhhhh......','.....rrrrrrrrr......','..hHHHHHHHHHhhhhh...','.hhhhhhhhhhhhhhhhh..','....bbssssssbbb.....','....bsssssssssb.....','....sskkssskkss.....','....sskWssskWss.....','....sssssssssss.....','....Sssssmmsssi.....','.....Ssssssss..i....','......SSssSS...ii...','....rrRRRrrrr...ii..','...lrrrrrrrrrl..ii..','..lLlldrrlllllL.ii..','..lLllddllllllL.ii..','.lLll.lddlllllLLii..','.lLl..llddllll.Ls...','.lLl..lllddlll.ss...','.lll..llllddll.gg...','.sss..lllllddl.g....','.sS...llllllBB......','......dddggdBB......','......lllllllB......','......pppppppp......','......pppPPppp......','......ppp..ppp......','......pPp..ppP......','......ppp..ppp......','.....kkkk..kkkk.....','.....KKKK..KKKK.....']
CE = dict(h='#b8843c', H='#e8bc68', r='#e03a2c', R='#ff7a5c', b='#5a2c1c', s='#f0b080', S='#c87850', k='#20141c', W='#ffffff', m='#a84840', i='#f4f0d8', l='#2a86b0', L='#5cc4dc', d='#6c4028', B='#8a5434', g='#d8ac4c', p='#8c7448', P='#6c5838', K='#3c2430')
CE['k'] = '#20141c'
MINI = ['...hhhhh....','...hHHhh....','...rrrrr....','.hHHHHHhhh..','..bssssb....','..sksksb....','...ssss...i.','...rrrr...i.','..lrRrrl..i.','.lLldlll.ii.','.lLlldlL.i..','.s.lldlLsg..','...ddgdd....','...llll.....','...pppp.....','...p..pp....','...k..kk....']
def heros():
    from sprites_cpp import marche
    return marche(EXPL, CE, 5, 10)
def dos():
    from sprites_cpp import marche
    return marche(MINI, CE, 2, 5)
SERP = [['.....bbbb....','....bbwkbb...','....bbbbbbb..','....BByyyy...','....BBb......','...BBbbb.....','.bbbybbybbb..','BbbbbbbbbbbB.','BybbybbybbyBb','.BBBBBBBBBB..'],['.............','.....bbbb....','....bbwkbb...','....bbbbbbbrr','....BByyyy...','...BBbbb.....','.bbbybbybbb..','BbbbbbbbbbbB.','BybbybbybbyBb','.BBBBBBBBBB..']]
def canardo():
    """Monty, tout petit, à côté du héros."""
    o = []
    for f in range(4): im = toile(); sprite(im, 300, 200, SERP[f in (2, 3)], dict(b='#3c7cbc', B='#1c3c74', w='#ffffff', k='#20141c', y='#ffdc6c', r='#e8344e')); o.append(im)
    return o
# ------------------------------------------------------------------ objets
def _petit(g): return lambda: [(lambda s: (g(s), s.image())[1])(Dessin())]
def _coco(s): s.vol(rond(310, 290, 9.5), pal('4c2c28 74483c a4704c c89868'), 8, 3); s.plat(rond(310, 284, 6.5, 3), '#fff4d8'); s.plat(rond(310, 284.4, 4.4, 1.8), '#b8ecf0'); s.plat(tb([(311, 284), (315, 272)], 2), '#e8344e')
def _canard(s): s.vol(forme((301,290),(303,284),(311,285),(318,280),(320,288),(314,297),(304,297)), OR_, 7, 3); s.vol(rond(306, 281, 6), OR_, 5, 4); s.plat([(299,281),(293,283),(300,285)], '#e86020'); s.rect(303, 279, 305, 281, '#20141c'); s.plat([(301,276),(311,276),(310,272),(303,272)], '#4c9040')
def _feuille(s): s.vol(forme((310,271),(319,279),(318,291),(310,299),(302,291),(301,279)), VERT, 9, 3, .1); s.plat(tb([(310,273),(310,298)], 1.6), '#c4e068'); [s.plat(tb([(310,280+i*5),(310+k*6,277+i*5)], 1.1), '#c4e068') for i in range(3) for k in (-1, 1)]
def _parch(s): s.vol([(302,273),(317,273),(317,297),(302,297)], OS, 5, 3, .1); s.vol(tb([(300,273),(319,273)], 5), OS, 2, 4); s.vol(tb([(300,297),(319,297)], 5), OS, 2, 5); s.lettre(310, 284, '?', '#a81c34', 1); s.rect(305, 291, 315, 292, '#a87c6c')
# ------------------------------------------------------------------ carte : mêmes matières que les décors, en petit
PIER = pal('6c647c 9c94a0 ccc4b8 f0ecd4')
def _case(etat):
    """Borne : une souche ronde ; rouge à faire, verte faite, dorée parfaite, grise fermée."""
    C = dict(neuf='8c1c1c d8402c ff8a5c', fait='1c6444 3ca45c 9ce07c', ferme='4c4460 746c84 9c94a4')
    C['or'] = 'b8701c f8b830 fff0a0'
    def g():
        o = []
        for f in range(6 if etat == 'neuf' else 1):
            s = Dessin(); x, y = 312, 290; s.plat(rond(x, y+2.5, 12, 7.5), '#4c3448'); s.plat(rond(x, y, 11.5, 7), '#fff0c8' if etat != 'ferme' else '#b4acb0'); s.plat(rond(x, y+.6, 9.6, 5.4), '#8a5434' if etat != 'ferme' else '#5c5468'); t = pal(C[etat]); k = .8 if etat == 'neuf' and f < 3 else 0
            s.plat(rond(x, y, 7+k, 4+k*.6), '#%02x%02x%02x' % tuple((t[0]*255).astype(int))); s.plat(rond(x, y-.8, 6+k, 3+k*.6), '#%02x%02x%02x' % tuple((t[1]*255).astype(int))); s.plat(rond(x-1.5, y-1.8, 2.6, 1.1), '#%02x%02x%02x' % tuple((t[2]*255).astype(int))); o.append(s.image())
        return o
    return g
def m_boutique():
    """L'échoppe de Coco : une cabane de planches, un toit de palmes, le perroquet dessus."""
    o = []
    for f in range(4):
        s = Dessin(); x, y = 320, SOL; s.ombre(x, 32, 4, c='#5c4478', k=.5); s.vol(rect(x-24, y-24, x+24, y), BOIS[1:], 9, 3, .4, mat=2); [s.rect(x-24, y-18+k*6, x+24, y-17+k*6, '#5c3834') for k in range(3)]
        for k, (w, h) in enumerate(((33, 20), (28, 28), (21, 35))): s.vol([(x-w, y-h), (x-w+9, y-h-10), (x+w-9, y-h-10), (x+w, y-h), *[(x+w-i*(2*w/9), y-h+(3 if i % 2 else 0)) for i in range(1, 9)]], VERT, 7, k+2, .4, .06*k)
        s.rect(x-9, y-17, x+7, y, '#3c2430'); s.rect(x-7, y-15, x+5, y, '#d8402c'); s.rect(x+2, y-8, x+4, y-6, '#ffdc6c'); s.rect(x+11, y-17, x+20, y-8, '#3c2430'); s.rect(x+12, y-16, x+19, y-9, '#ffdc6c' if f % 2 else '#fff4b8')
        s.vol(rond(x-18, y-3.5, 4), pal('4c2c28 74483c a4704c'), 3, 2); s.vol(rond(x-12, y-3, 3.5), pal('4c2c28 74483c a4704c'), 3, 3); b = f in (1, 2)
        s.sprite(x-4, y-54+b, ['..rrr...', '.rrrwgg.', '.rrrrggg', '.brrr.g.', 'bbbrr...', 'bbyrr...', '.b.rr...', 'b.......'], dict(r='#e03c38', w='#fff4d8', g='#3c2c38', b='#2468b0', y='#f0b030')); o.append(s.image())
    return o
def m_boss1():
    """Le trône du Roi Ouistiti, vu de loin."""
    B_ = pal('1e1230 341c46 54285a 7c3c62'); F_ = pal('9c6c6c d0a08c f4d8b4 fff4dc'); o = []
    for f in range(4):
        s = Dessin(); x, y = 320, SOL; b = (0, 0, 1, 1)[f]; s.ombre(x, 33, 5, c='#5c4478', k=.5); s.vol(forme((x-32,y),(x-30,y-16),(x,y-24),(x+30,y-16),(x+32,y)), PIER, 12, 3, .4)
        for m in (-1, 1): [s.vol(tb([(x+m*17,y-37+b),(x+m*(28+(i % 2)*3),y-49+i*6+b)], 7, 3), F_, 3, i) for i in range(5)]; s.vol(tb([(x+m*14,y-20+b),(x+m*23,y-12+b)], 9, 7), B_, 4, 2)
        s.vol(forme((x-24,y-34+b),(x-19,y-52+b),(x,y-57+b),(x+19,y-52+b),(x+24,y-34+b),(x+14,y-18+b),(x-14,y-18+b)), B_, 15, 4); s.vol(forme((x-15,y-34+b),(x-10,y-43+b),(x+10,y-43+b),(x+15,y-34+b),(x+8,y-22+b),(x-8,y-22+b)), F_, 9, 5, .1)
        for m in (-1, 1): s.plat([(x+m*2,y-36+b),(x+m*13,y-43+b),(x+m*12,y-33+b)], '#1e1230'); s.rect(x+m*7-2, y-38+b, x+m*7+2, y-35+b, '#ffe23c' if f != 3 else '#341c46')
        s.rect(x-6, y-29+b, x+7, y-26+b, '#5c1030'); s.rect(x-5, y-29+b, x-3, y-26+b, '#ffffff'); s.rect(x+4, y-29+b, x+6, y-26+b, '#ffffff'); s.vol([(x-13,y-51+b),(x-16,y-66+b),(x-7,y-58+b),(x,y-68+b),(x+7,y-58+b),(x+16,y-66+b),(x+13,y-51+b),(x,y-54+b)], OR_, 5, 3, .1); s.plat(rond(x, y-57+b, 2), '#e8344e'); o.append(s.image())
    return o
def petit_arbre(s, x, y, h, tons, sd=1, tr=BOIS):
    """Arbre parasol des décors, à la taille de la carte."""
    s.ombre(x+2, h*.42, 3, y, '#5c4478', .5); s.vol(tb([(x, y), (x+1, y-h*.45), (x-1, y-h*.7)], h*.15, h*.1, h*.07), tr[:4], 3, sd)
    for a, b, w in ((-.22, -.62, .26), (.24, -.66, .25), (0, -.84, .32)): s.vol(rond(x+a*h, y+b*h, w*h*1.1, w*h*.62), tons, h*.15, sd+int(a*9)+3, .3)
def pancarte(s, x, y, t, w=None):
    w = w or 5+len(t)*3; s.vol(tb([(x, y), (x, y-14)], 3), BOIS, 2, 2); s.rect(x-w-1, y-23, x+w+1, y-10, '#5c3834'); s.rect(x-w, y-22, x+w, y-11, '#ffe9b8'); s.lettre(x+.5, y-16.5, t, '#5c3834', 1)
def rocher(s, x, y, w, sd=1, tons=PIER): s.ombre(x, w*1.15, 3, y, '#5c4478', .5); s.vol([(x-w,y),(x-w*.75,y-w*.65),(x-w*.1,y-w*.95),(x+w*.6,y-w*.7),(x+w,y)], tons, w*.6, sd, .3)
def m_deco(v):
    def g():
        s = Dessin(); x, y = 320, SOL-6; V = pal('1c6448 30884c 60b050 a4d85c')
        if v < 3: petit_arbre(s, x, y, (30, 38, 24)[v], V, v+3)
        elif v == 3:
            s.ombre(x, 22, 3, y+3, '#5c4478', .5); s.plat([(x-20,y+3),(x-2,y-21),(x+4,y+3)], '#fff0cc'); s.plat([(x-2,y-21),(x+20,y+3),(x+4,y+3)], '#d4ac88'); s.plat([(x-12,y+3),(x-4,y-11),(x-1,y+3)], '#5c3834'); s.plat(tb([(x-4,y-25),(x,y-17)], 1.6), '#84543c')
        else: s.ombre(x, 12, 3, y, '#5c4478', .5); pancarte(s, x, y, 'x=1')
        return [s.image()]
    return g
def corniche():
    s = Dessin(); s.vol(rect(191, 184, 449, 192), pal('8a4a44 b87048 dc9c5c'), 5, 3, .5, mat=2); s.vol(rect(191, 180, 449, 185), VERT[1:], 4, 4, .4); r = rd(3); [s.rect(x, 184, x+3, 184+r.randint(1, 4), '#4c9040') for x in range(192, 446, 5)]; return [s.image()]
def portrait():
    im = toile(); R(im, 300, 200, 327, 227, '#0c1a22'); R(im, 301, 201, 326, 226, '#ffffff'); R(im, 303, 203, 324, 224, '#e8a24c'); q = toile(); sprite(q, 303, 203, [l[:20] for l in EXPL[:21]], CE); z = ~np.isnan(q[..., 0]); im[z] = q[z]; return [im]
# ------------------------------------------------------------------ décor : la clairière, le matin
def feuillage(im, x, y, w, h, tons, seed, n=9):
    r = rd(seed)
    for i in range(n): a, b = x+r.uniform(-.5, .5)*w, y-r.uniform(0, 1)*h; q = r.uniform(.2, .32)*w; relief(im, forme(*[(a+math.cos(t)*q*r.uniform(.85, 1.15), b+math.sin(t)*q*.62*r.uniform(.85, 1.15)) for t in np.arange(0, 6.2, .7)]), tons, q*.6, seed=seed+i % 3)
def grand_arbre(im, x, y, h, tons, tr, seed):
    r = rd(seed); relief(im, tube(courbe((x-6,y),(x+2,y-h*.4),(x-2,y-h*.8)), [h*.13, h*.07, h*.05]), tr, h*.05, seed=seed)
    for k in (-1, 1): relief(im, tube([(x, y-h*.45), (x+k*h*.2, y-h*.68)], [h*.04, h*.02]), tr, 3, seed=seed)
    for dx, dy, q in ((-.24, -.7, .2), (.25, -.74, .2), (0, -.92, .25), (-.12, -.84, .2), (.14, -.86, .2)): relief(im, forme(*[(x+dx*h+math.cos(a)*h*q*r.uniform(.85, 1.15)*1.3, y+dy*h+math.sin(a)*h*q*.62) for a in np.arange(0, 6.2, .7)]), tons, h*.12, seed=seed)
def fond():
    im = np.zeros((H, W, 3)); ciel = pal('58b8d8 74c8dc 94d8dc b8e4d4 dcecc4 f8f0b8'); b = (bruit(W, H, (150, 5), 4, 2)-.5)*14; im[:] = ciel[np.clip((Y+b)/190*6, 0, 5.99).astype(int)]
    for x, y, w, s in ((262,56,150,1),(70,92,120,2),(450,34,170,3),(330,112,150,4),(580,118,160,5)): nuage(im, x, y, w, ['#fffdf0', '#dcf0e4'], s)
    # collines en marches, bleuies ; la forêt les recouvre
    for prof, bs, tons, om, haut, sd, ar in (([(0,150),(60,134),(150,146),(236,160),(330,150),(420,136),(520,150)], 262, pal('6ca4a8 7cb4ac 90c4b0'), pal('5c8ca0 6494a4 6c9ca8'), (pal('8cc49c b4dca8'), 5), 3, pal('5c9c98 74b09c 94c8a4')), ([(0,150),(44,172),(104,194),(176,212),(262,232),(340,400)], 266, pal('b88468 cc9c74 deb488'), pal('8c6478 98707c a47c80'), (pal('88b454 c4dc70'), 6), 8, pal('2c7450 48944c 78b850 b4dc68'))):
        p = marches(0, W, prof); falaise(im, p, bs, haut, tons, om, sd)
        r = rd(sd)
        for i in range(26): x = r.randrange(0, 330 if sd == 8 else 640); feuillage(im, x, p[min(W-1, x)]+3, 30, 9, ar, i+sd, 3) if p[min(W-1, x)] < 300 else None
    # lisière
    for i, x in enumerate(range(318, 650, 34)): feuillage(im, x, 262, 74, 46, pal('1c5c4c 2c7c50 50a050 88c858'), i+20, 7)
    for i, x in enumerate((352, 440, 520, 604)): grand_arbre(im, x, 268, 96+i % 2*22, pal('1c6448 30884c 60b050 a4d85c'), BOIS[:4], i+5)
    # sol de la clairière
    bo = 262+bruit(W, 1, (70, 1), 3)[0]*8; m = Y > bo[None]; so = pal('7ca03c 9cbc44 bcd050 dce468'); n = bruit(W, H, (54, 5), 21, 3)+(Y-300)*-.0016; im[m] = so[np.clip((n*5.6-.9).astype(int), 0, 3)][m]; im[m & (Y < bo[None]+2)] = hx('#ecf088')
    ch = m & (np.abs(X-(150+(Y-262)*1.2)-bruit(W, H, (30, 6), 7)*40+20) < 22+(Y-262)*.95); so = pal('c08850 d8a45c ecc078 f8d894'); im[ch] = so[np.clip((n*5.6-.9).astype(int), 0, 3)][ch]
    touches(im, m & ~ch, '#6c9038', 150, 5, (3, 10)); touches(im, m & ~ch, '#ecf088', 110, 6, (3, 9)); touches(im, ch, '#b07844', 50, 7, (3, 10)); touches(im, ch, '#fce8b0', 50, 8, (3, 9))
    # le camp : tente, caisse
    R(im, 12, 284, 100, 287, '#7c9040'); F(im, [(14,285),(50,232),(64,285)], '#fff0cc'); F(im, [(50,232),(92,285),(64,285)], '#d4ac88'); F(im, [(28,285),(46,250),(50,285)], '#5c3834'); F(im, [(50,232),(56,250),(64,285),(60,285)], '#e8cc9c'); F(im, tube([(46,226),(54,240)], 2), '#84543c'); touches(im, mk([(14,285),(50,232),(64,285)]) & (im[..., 0] > .9), '#f0d4a8', 18, 3, (4, 12))
    relief(im, rect(98, 272, 116, 287), BOIS, 6, seed=3); R(im, 98, 278, 116, 279, '#5c3834')
    for x, y, w, s in ((590,336,30,3),(340,284,14,2),(8,338,22,5),(480,318,18,6)): R(im, x-w*.7, y, x+w*1.2, y+2, '#6c8c3c'); relief(im, [(x-w*.8,y+2),(x-w*.6,y-w*.45),(x-w*.1,y-w*.75),(x+w*.45,y-w*.6),(x+w*.85,y+2)], pal('6c647c 9c94a0 ccc4b8 f0ecd4'), w*.45, seed=s)
    # les étiquettes : trois piquets, trois variables
    for x, y, t in ((392,318,'x'),(440,330,'nom'),(548,326,'pv')): w = 5+len(t)*4; F(im, tube([(x,y),(x,y-22)], 3), '#84543c'); R(im, x-w-1, y-30, x+w+1, y-15, '#5c3834'); R(im, x-w, y-29, x+w, y-16, '#ffe9b8'); texte(im, x+.5, y-31, t, '#5c3834', ancre='m')
    return im
def d_clairiere():
    F0 = fond(); o = []
    for f in range(6):
        im = F0.copy(); v = math.sin(T2*f/6)*2.2
        # cascade, de marche en marche
        for x, y0, y1, w in ((205,212,240,11),(216,238,264,14)):
            z = (np.abs(X-x) < w/2) & (Y >= y0) & (Y < y1); im[z] = hx('#8cdce8'); e = z & (((Y-f*4+(X*7) % 13) % 24) < 9); im[e] = hx('#f4fffc'); R(im, x-w/2-3, y1-2+(f % 2), x+w/2+4, y1+1, '#f4fffc')
        # feu de camp
        x, y = 360, 336; R(im, x-12, y, x+14, y+2, '#8c7c40'); F(im, tube([(x-9,y),(x+9,y-4)], 4), '#5c3834'); F(im, tube([(x-9,y-4),(x+9,y)], 4), '#84543c')
        for c, h, w in (('#e8501c', 19, 7), ('#ff9c2c', 14, 5), ('#ffe878', 8, 3)): F(im, forme((x-w,y-3),(x-w*.6,y-h*.5),(x+math.sin(T2*f/6+h)*3,y-h-2*(f % 2)),(x+w*.7,y-h*.45),(x+w,y-3)), c)
        for i in range(4): a = (f/6+i/4) % 1; R(im, x+math.sin(a*6+i)*5, y-20-a*40, x+math.sin(a*6+i)*5+3-a*2, y-18-a*40, '#e8ecd8' if a < .6 else '#d0e4dc')
        # herbes et fougères
        for x, y, h, s in ((132,300,9,1),(302,306,10,2),(20,318,12,3),(278,352,13,4),(112,352,13,5),(384,350,12,6),(470,344,12,7),(520,352,14,8),(630,350,15,9),(190,356,10,10),(48,346,11,11)): touffe(im, x, y, ['#3c7c40', '#5ca044', '#94c450', '#dcec74'], s, h, 11, v)
        for i, (x, y) in enumerate(((26,306),(122,316),(300,326),(318,346),(456,334),(574,350),(86,336),(250,356))): c = ('#ff5d8a', '#ffffff', '#ffc83c')[i % 3]; d = round(v/2); R(im, x+d-1, y-5, x+d+2, y-4, c); R(im, x+d, y-6, x+d+1, y-3, c); R(im, x, y-3, x+1, y, '#3c7c40')
        # grandes feuilles au premier plan
        for x, y, sg, s in ((-4,362,1,1),(644,362,-1,2)):
            for i in range(5): a = math.radians(18+i*17); L = 54-i*3; c = ('#144038', '#1c5444')[i % 2]; ex, ey = x+sg*math.cos(a)*L+v*.8, y-math.sin(a)*L; mx, my = x+sg*math.cos(a+.25)*L*.6, y-math.sin(a+.25)*L*.6; F(im, tube(courbe((x,y),(mx,my),(ex,ey)), [6, 10, 1]), c)
        o.append(im)
    return o
G = dict(py_quote=(py_quote, 8, 0), py_indent=(py_indent, 8, 0), py_type=(py_type, 7, 0), py_div=(py_div, 8, 0), py_print=(py_print, 7, 0), monty=(monty, 6, 0), coco=(coco, 6, 0), heros=(heros, 8, 0), dos=(dos, 6, 0), canardo=(canardo, 4, 0))
G.update({'o-coco': (_petit(_coco), 1, 0), 'o-canard': (_petit(_canard), 1, 0), 'o-feuille': (_petit(_feuille), 1, 0), 'o-parchemin': (_petit(_parch), 1, 0), 'm-boutique': (m_boutique, 5, 0), 'm-boss1': (m_boss1, 5, 0), 'm-cor1': (corniche, 1, 0), 'portrait': (portrait, 1, 0), 'd-clairiere': (d_clairiere, 7, 0)})
G.update({f'm-{e}': (_case(e), 7 if e == 'neuf' else 1, 0) for e in ('neuf', 'fait', 'or', 'ferme')}); G.update({f'm1-deco{v}': (m_deco(v), 1, 0) for v in range(5)})
CADRE = {'d-clairiere': (0, W, 0, H)}
