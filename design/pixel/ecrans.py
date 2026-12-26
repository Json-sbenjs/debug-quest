"""Écrans pilotes, pixel art éclairé (640 x 360, affiché x2). Usage : ecrans.py royaume|abysses sortie.png"""
from moteur import *
OR = rampe('#3a1030','#7a2a2e','#c05a24','#f09a2c','#ffd257','#fff3b0'); FAUVE = rampe('#35123a','#702a3e','#b04c34','#e0833c','#f7b85c','#ffe3a0')
CRIN = rampe('#2a0c30','#5e1a3a','#a02c34','#d9502e','#f58a3a','#ffc565'); ACIER = rampe('#1a1638','#34305e','#56588c','#8488b4','#b9bfd8','#f2f3f8')
ROUGE = rampe('#26092e','#570f3c','#96183e','#cf2f3e','#ee5f4a','#ffa070'); NOIR = rampe('#0d0820','#1a1032','#2a1a46','#3c2a5c','#54407a','#7a64a0')
IVOIRE = rampe('#5a3a4c','#94695e','#cda078','#eed3a2','#fff2d0','#ffffff'); BLEU = rampe('#101040','#1c2468','#2a4698','#3f76c8','#6db0ea','#c0ecff')
PEAU = rampe('#5a2338','#96423e','#cf7850','#f0a878','#ffd0a0','#ffeccc'); CUIR = rampe('#1e0f22','#44202c','#743c30','#a4643c','#d09450','#f4c880')
def mir(p, cx): return [(2*cx-x, y) for x, y in p]

def roi(cx=222, by=322):
    s = Sprite(); T = lambda p: [(cx+x, by+y) for x, y in p]; M = lambda p: [(cx-x, by+y) for x, y in p]
    fil = bruit(W, H, (3, 16), 4, 2)*7
    # cape : grands plis
    s.piece(T(forme((-70,-150),(0,-168),(70,-150),(104,-70),(112,-6),(84,2),(60,-6),(30,2),(0,-4),(-30,3),(-62,-5),(-88,3),(-112,-6),(-104,-70))), ROUGE, 26, relief=np.sin((np.mgrid[0:H,0:W][1]-cx)*.33+bruit(W,H,60,2)*5)*5)
    # queue
    q = courbe((cx+78,by-26),(cx+118,by-30),(cx+136,by-62),(cx+120,by-88),(cx+134,by-108)); s.piece(tube(q, 9, 6), FAUVE, 5)
    s.piece(T(forme((126,-104),(142,-112),(146,-134),(134,-146),(130,-132),(120,-126),(118,-110))), CRIN, 8, relief=fil)
    # jambes
    for P in (T, M):
        s.piece(P(forme((14,-62),(54,-66),(62,-30),(56,-8),(18,-8))), ACIER, 14, spec=.8); s.piece(P(forme((8,-14),(40,-20),(68,-12),(72,1),(8,1))), ACIER, 9, spec=.8)
        s.piece(P(forme((24,-44),(40,-52),(56,-42),(48,-28),(32,-28))), OR, 9, spec=1)
        for x in (24, 42, 58): s.piece(P(forme((x-6,-4),(x,-10),(x+6,-4),(x+3,3),(x-3,3))), IVOIRE, 4)
    # torse
    s.piece(T(forme((-62,-132),(0,-140),(62,-132),(66,-96),(50,-54),(0,-46),(-50,-54),(-66,-96))), ACIER, 26, spec=.8)
    s.piece(T(forme((-54,-62),(0,-52),(54,-62),(56,-48),(0,-34),(-56,-48))), OR, 7, spec=1)
    for x in (-30, 0, 30): s.piece(T(forme((x-13,-46),(x+13,-46),(x+10,-20),(x,-10),(x-10,-20))), CUIR if x else ROUGE, 8)
    # compteur mécanique sur le plastron : la dernière roue tourne
    s.piece(T([(-57,-102),(57,-102),(57,-74),(-57,-74)]), OR, 5, plat=True, spec=.6)
    s.lueur(T([(-53,-98),(53,-98),(53,-78),(-53,-78)]), '#150a24')
    ch = '2147483647'; im = np.zeros((H, W, 3))
    for i, c in enumerate(ch):
        x = cx-50+i*10; last = i == 9
        s.lueur([(x-1,by-97),(x+8,by-97),(x+8,by-79),(x-1,by-79)], '#ffe9a0' if last else '#35203e'); s._t = getattr(s, '_t', [])+[(x+1, by-(97 if not last else 101), c, '#c02030' if last else '#ffcf5a')]
    s._t += [(cx+41, by-87, '8', '#c02030')]
    # bras
    for P, lev in ((T, 0), (M, 1)):
        b = courbe(*( [(78,-126),(100,-98),(98,-66),(88,-52)] if not lev else [(78,-126),(110,-108),(118,-80),(104,-62)])); s.piece(tube(P(b), [30,28,24,26]), FAUVE, 13)
        ex, ey = b[-1]
        s.piece(P(forme((ex-19,ey-22),(ex+2,ey-30),(ex+21,ey-20),(ex+18,ey+4),(ex-15,ey+4))), ACIER, 12, spec=.9); s.piece(P(forme((ex-20,ey-1),(ex,ey+3),(ex+20,ey-1),(ex+17,ey+7),(ex-16,ey+7))), OR, 5, spec=1)
        s.piece(P(forme((ex-19,ey+5),(ex,ey),(ex+19,ey+6),(ex+18,ey+24),(ex,ey+29),(ex-18,ey+24))), FAUVE, 12)
        for k in (-12, 0, 12):
            s.piece(P(forme((ex+k-7,ey+16),(ex+k,ey+11),(ex+k+7,ey+16),(ex+k+6,ey+28),(ex+k-6,ey+28))), FAUVE, 6); s.piece(P([(ex+k-4,ey+25),(ex+k+4,ey+25),(ex+k+1,ey+37),(ex+k-1,ey+37)]), IVOIRE, 3)
        s.piece(P(forme((48,-150),(80,-158),(106,-138),(110,-114),(88,-108),(58,-114))), ACIER, 18, spec=1); s.piece(P(forme((46,-124),(80,-118),(112,-120),(110,-109),(82,-105),(52,-112))), OR, 5, spec=1)
        for x, y in ((74,-154),(94,-146)): s.piece(P([(x-6,y+4),(x+8,y+6),(x+10,y-15)]), IVOIRE, 5)
    # crinière : trois couronnes de mèches
    r = random.Random(5); c = (0, -168)
    for R0, L, n, k in ((44, 34, 17, .0), (36, 30, 15, .5), (28, 26, 13, .2)):
        for i in range(n):
            a = (i+k)/n*2*math.pi+r.uniform(-.06,.06); l = L*r.uniform(.85,1.2)*(1.12 if math.sin(a) > .2 else .95); u = (math.cos(a), math.sin(a)); v = (-u[1], u[0]); w = 9.5
            p = lambda d, e: (c[0]+u[0]*d+v[0]*e, c[1]+u[1]*d*.96+v[1]*e)
            s.piece(T(forme(p(R0-16,-w),p(R0+l*.45,-w*.95),p(R0+l,w*.6),p(R0+l*.4,w),p(R0-16,w), n=6)), CRIN, 8, relief=fil*.6, ao=.7)
    # oreilles, tête
    for P in (T, M): s.piece(P(forme((26,-198),(40,-208),(48,-194),(38,-182))), FAUVE, 7); s.piece(P(forme((31,-196),(39,-202),(43,-193),(37,-187))), ROUGE, 5, trait=False)
    s.piece(T(forme((-36,-190),(-18,-204),(18,-204),(36,-190),(38,-166),(28,-146),(0,-138),(-28,-146),(-38,-166))), FAUVE, 24)
    s.piece(T(forme((-11,-196),(11,-196),(12,-172),(17,-160),(-17,-160),(-12,-172))), FAUVE, 11, trait=False, ao=.9)
    # gueule ouverte
    s.piece(T(forme((-24,-156),(0,-150),(24,-156),(22,-132),(0,-124),(-22,-132))), NOIR, 8); s.piece(T(forme((-11,-138),(0,-144),(11,-138),(9,-128),(0,-126),(-9,-128))), ROUGE, 7)
    for x in (-17, 17): s.piece(T([(x-4,-156),(x+4,-156),(x+(1 if x>0 else -1),-141)]), IVOIRE, 3)
    for x in (-13, 13): s.piece(T([(x-3,-127),(x+3,-127),(x,-137)]), IVOIRE, 3)
    for P in (T, M): s.piece(P(forme((0,-166),(14,-170),(27,-162),(24,-151),(10,-149),(0,-154))), IVOIRE, 11)
    s.piece(T(forme((-11,-173),(0,-176),(11,-173),(5,-164),(0,-161),(-5,-164))), ROUGE, 6, spec=1)
    s.piece(T(forme((-15,-130),(0,-126),(15,-130),(9,-112),(0,-102),(-9,-112))), CRIN, 8, relief=fil)
    for P in (T, M):
        s.piece(P(forme((9,-184),(27,-190),(30,-180),(12,-176))), NOIR, 4, trait=False); s.lueur(P([(13,-183),(26,-187),(25,-180),(14,-178)]), '#ffe45c', 1.1); s.lueur(P([(18,-186),(21,-187),(20,-179),(18,-179)]), '#7a1020')
        s.piece(P(forme((5,-190),(16,-192),(33,-201),(33,-194),(16,-184),(6,-183))), CRIN, 5)
    # couronne
    s.piece(T(forme((-31,-206),(0,-200),(31,-206),(32,-217),(0,-211),(-32,-217))), OR, 7, spec=1)
    for x, h in ((-28,20),(-14,27),(0,34),(14,27),(28,20)): s.piece(T([(x-7,-213),(x+7,-213),(x+x*.12,-213-h)]), OR, 5, spec=1); s.piece(T(rond(x+x*.12,-214-h,3.6)), ROUGE, 4, spec=1)
    for x in (-20, 0, 20): s.lueur(T([(x-3,-208+abs(x)*-.1),(x,-212+abs(x)*-.1),(x+3,-208+abs(x)*-.1),(x,-204+abs(x)*-.1)]), '#7fe8ff')
    return s

def heros_epee(cx, by):
    """Vu de dos, trois quarts : cape bleue, chapeau à plume, lame allumée."""
    s = Sprite(); T = lambda p: [(cx+x, by+y) for x, y in p]
    for x in (-9, 7): s.piece(T(forme((x-6,-22),(x+6,-22),(x+6,-2),(x+9,1),(x-6,1))), CUIR, 6)
    s.piece(T(forme((-17,-50),(0,-56),(15,-50),(22,-24),(26,-10),(12,-12),(2,-7),(-10,-12),(-24,-9),(-21,-26))), BLEU, 12, relief=np.sin((np.mgrid[0:H,0:W][1]-cx)*.7)*2)
    s.piece(tube(T(courbe((13,-46),(23,-40),(30,-47))), 8, 7), BLEU, 5); s.piece(T(rond(31,-49,4.4)), PEAU, 4)
    s.piece(T([(24,-54),(38,-49),(37,-46),(23,-51)]), OR, 3); s.lueur(T([(29,-53),(33,-52),(46,-88),(43,-90)]), '#eaffff', 1.2)
    s.piece(T(forme((-14,-52),(0,-47),(14,-52),(13,-58),(0,-61),(-13,-58))), ROUGE, 6)
    s.piece(T(rond(0,-65,11.5,11)), CUIR, 10, relief=bruit(W,H,(3,8),3,2)*4)
    s.piece(T(forme((-21,-68),(0,-65),(21,-70),(17,-76),(0,-75),(-17,-74))), BLEU, 5); s.piece(T(forme((-13,-74),(-9,-86),(5,-89),(14,-77))), BLEU, 9)
    s.piece(T(courbe((-8,-80),(-20,-94),(-35,-95),(-41,-84))+courbe((-38,-83),(-29,-88),(-16,-84),(-6,-76))), IVOIRE, 5)
    return s

def panneau(img, code, q, reps, sel, T):
    """Cadre d'interface dans la même grille de pixels que la scène."""
    X0, X1 = 376, 628
    def boite(x0, y0, x1, y1, f, b, h=None, al=.9):
        img[y0:y1, x0:x1] = img[y0:y1, x0:x1]*(1-al)+hx(f)*al
        for a in ((y0,y0+1,x0+2,x1-2),(y1-1,y1,x0+2,x1-2),(y0+2,y1-2,x0,x0+1),(y0+2,y1-2,x1-1,x1)): img[a[0]:a[1],a[2]:a[3]] = hx(b)
        for x, y in ((x0+1,y0+1),(x1-2,y0+1),(x0+1,y1-2),(x1-2,y1-2)): img[y, x] = hx(b)
        if h: img[y0+1, x0+3:x1-3] = hx(h)
    hc = 26+len(code)*16; boite(X0, 46, X1, 46+hc, T['fond'], T['bord'], T['haut'])
    texte(img, X0+10, 50, T['fich'], T['sec']); img[63, X0+8:X1-8] = hx(T['bord'])
    for i, ln in enumerate(code):
        x = X0+30; y = 69+i*16; texte(img, X0+10, y, str(i+1), T['sec'])
        for t, c in ln: x += texte(img, x, y, t, c)
    y = 46+hc+6; boite(X0, y, X1, y+24, T['qf'], T['bord'], T['haut'], .96); texte(img, (X0+X1)/2, y+3, q, T['qt'], 'texte', 16, ancre='m'); y += 30
    hr = min(34, (346-y)//len(reps)-4)
    for i, r in enumerate(reps):
        on = i == sel; boite(X0+(0 if on else 8), y, X1, y+hr, T['sel'] if on else T['fond'], T['selb'] if on else T['bord'], T['selh'] if on else None, .97 if on else .84)
        texte(img, X0+(12 if on else 20), y+hr//2-8, 'ABCD'[i], T['let'] if not on else T['selt'], 'titre', 16); texte(img, X0+(34 if on else 42), y+hr//2-8, r, T['selt'] if on else T['txt'], c=11 if hr < 24 else 11)
        if on:
            for k in range(5): img[y+hr//2-4+k:y+hr//2+5-k, X0-10+k] = hx(T['selh'])
        y += hr+4
def bandeau(img, T, nom, niv, pv, foe, n, reste):
    texte(img, 14, 8, nom, '#ffffff', 'titre', 16, T['omb']); texte(img, 62, 10, niv, T['clair'], ombre=T['omb'])
    img[27:35, 13:135] = hx(T['omb']); img[29:33, 15:133] = hx(T['vide']); L = int(118*pv); img[29:33, 15:15+L] = hx(T['pv']); img[29:30, 15:15+L] = hx(T['pvh']); texte(img, 140, 23, f'{int(pv*120)}/120', '#ffffff', ombre=T['omb'])
    texte(img, 628, 8, foe, '#ffffff', 'titre', 16, T['omb'], 'r')
    for i in range(n):
        x = 619-(n-1-i)*13; img[28:37, x:x+9] = hx(T['omb']); img[30:35, x+2:x+7] = hx(T['foe'] if i < reste else T['vide']); 
        if i < reste: img[30:31, x+2:x+7] = hx(T['foeh'])

def nuages(img, seed, y0, y1, cols, dens, etir=(90, 22)):
    n = bruit(W, H, etir, seed, 4); y, x = np.mgrid[0:H, 0:W]; e = np.clip(1-abs((y-(y0+y1)/2)/((y1-y0)/2)), 0, 1)**.6; v = n*e; m = v > dens
    g = np.roll(nd.gaussian_filter(v, 2), (-5, -5), (0, 1))-nd.gaussian_filter(v, 2); k = np.clip(((-g)*26+.5)*len(cols), 0, len(cols)-1).astype(int); C = np.array([hx(c) for c in cols]); k = nd.median_filter(k, 5)
    img[m] = C[k[m]]
def herbe(img, base, cols, seed, dens=1., hmax=9, vent=2):
    """Brins posés un par un, du fond vers l'avant ; la couleur suit de grandes plaques de lumière."""
    r = random.Random(seed); pl = bruit(W, H, (46, 9), seed, 3); C = [hx(c) for c in cols]
    for y in range(int(min(base)), H+hmax):
        for _ in range(int(150*dens)):
            x = r.randrange(W); 
            if y < base[x]: continue
            t = (y-base[x])/max(1, H-base[x]); h = int(2+t*hmax*r.random()+1); p = pl[min(y, H-1), x]; k = int(np.clip((p-.28)*2.3*len(C)+r.uniform(-.7,.7), 0, len(C)-1))
            for j in range(h):
                yy = y-j; xx = x+int(vent*(j/hmax)**1.5+.3)
                if 0 <= yy < H and 0 <= xx < W: img[yy, xx] = C[min(len(C)-1, k+(1 if j >= h-1 else 0))]

def royaume(out):
    img = degrade(['#2b2a6b','#4b3f8f','#8a5aa0','#d9788e','#f9a876','#ffd98a','#fff0b4'], 0, 214, 3); y, x = np.mgrid[0:H, 0:W]; sx, sy = 316, 150
    d = np.hypot(x-sx, (y-sy)*1.05)
    for R, c, k in ((120,'#ffc27a',.18),(84,'#ffd690',.25),(56,'#ffe7ac',.4)): img[d < R+bruit(W,H,20,R)*6] = img[d < R+bruit(W,H,20,R)*6]*(1-k)+hx(c)*k
    nuages(img, 11, 4, 120, ['#5a4a94','#8d5f9e','#cf7690','#f79c80','#ffc890'], .5); nuages(img, 23, 96, 176, ['#b46a96','#e08088','#ffae82','#ffd79a'], .53, (120, 12))
    img[np.hypot(x-sx, y-sy) < 24] = hx('#fffbe0')
    # lointains : plus on s'éloigne, plus la teinte rejoint le ciel
    def crete(base, amp, pas, seed): return base-bruit(W, 1, (pas, 1), seed, 4)[0]*amp
    c = crete(206, 62, 90, 5); img[y > c] = hx('#a86c9a'); img[(y > c) & (y < c+2)] = hx('#e79a94')
    # château sur la crête, à contre-jour
    for a, b, e in ((52,150,16),(72,126,20),(96,140,15),(114,132,13)): 
        img[b:200, a:a+e] = hx('#6f4a88'); img[b:200, a+e-2:a+e] = hx('#f0a08c'); img[b-4:b, a:a+e:4] = hx('#6f4a88'); img[b-4:b, a+1:a+e:4] = hx('#6f4a88')
        for f in (b+12, b+26): img[f:f+4, a+e//2-1:a+e//2+1] = hx('#ffd98a')
    for a, b in ((82,122),(103,136)): img[b-20:b, a] = hx('#6f4a88'); img[b-20:b-13, a+1:a+10] = hx('#d8455a')
    c = crete(222, 40, 60, 9); m = y > c; img[m] = hx('#5a5a8e'); img[m & (y < c+3)] = hx('#c98e8c')
    def arbre(X, Y, k, cols, s):
        img[int(Y-20*k):Y, X-int(2*k):X+int(2*k)+1] = hx(cols[0]); n = bruit(W, H, 7*k, s, 3)
        for j, (dx, dy, R) in enumerate(((0,-40,20),(-14,-30,15),(15,-28,15),(0,-24,17))):
            e = np.hypot(x-X-dx*k, (y-Y-dy*k)*1.1); mm = e < R*k*(.78+n*.42); l = ((x-X-dx*k)*(.6 if X < sx else -.6)-(y-Y-dy*k)*.75)/(R*k)+(n-.5)*2.2
            q = np.clip(((l+1)/2*len(cols)).astype(int), 0, len(cols)-1); img[mm] = np.array([hx(c) for c in cols])[q[mm]]
    for X, Y, k in ((10,214,.8),(34,212,.6),(352,214,.7),(384,212,.9),(430,212,.7),(560,214,.9),(610,216,1.1)): arbre(X, Y, k, ['#38386e','#4c5684','#6f7e92','#b5a08c','#ffc890'], X)
    b1 = crete(236, 16, 110, 2); img[y > b1] = hx('#3f7a64'); herbe(img, b1, ['#2b4f62','#34685f','#4a8a5c','#7bad58','#c0cf62','#ffe98a'], 3, 1.3, 7)
    # chemin de lumière du soleil sur le pré
    e = np.exp(-((x-sx+(y-236)*.55)/(24+(y-236)*.5))**2)*(y > b1); g = (e+bruit(W,H,(9,3),8)*.45) > .92; img[g] = img[g]*.55+hx('#ffe07a')*.5
    s = roi(); emi = np.zeros((H, W, 3))
    ombre = (((x-222+(318-y)*-.4)/128)**2+((y-324)/13)**2) < 1; img[ombre] = img[ombre]*.36+hx('#1b1846')*.35
    emi += poser(img, s, cle=(.55, -.55, .62), amb=.2, force=.78, contre=((.9, -.45), '#ffe9a6', .85), points=((263, 236, 26, 60, '#ffb545', .5), (92, 262, 40, 90, '#7fd4ff', .4)))
    for X, Y, c, col in s._t:
        im = img.copy(); texte(im, X, Y-1, c, col); z = np.zeros((H, W), bool); z[225:243, 172:273] = 1; img[z] = im[z]
    # la roue qui déborde crache des chiffres
    r = random.Random(3)
    for i in range(26):
        t = r.random(); X = 268+t*84+r.uniform(-10,10); Y = 232-math.sin(t*2.6)*66+t*44+r.uniform(-14,14)
        if i % 3 == 0: texte(img, X, Y-8, r.choice('01248-'), ['#fff6c8','#ffd257','#ff8a3c'][int(t*2.9)], ombre='#7a2a2e')
        else: Y, X = int(Y), int(X); img[Y:Y+2, X:X+2] = hx('#ffe9a0'); emi[Y:Y+2, X:X+2] = hx('#ffb040')
    h = heros_epee(46, 338); ombre = (((x-48)/34)**2+((y-339)/5)**2) < 1; img[ombre] = img[ombre]*.45
    emi += poser(img, h, cle=(.6, -.5, .6), amb=.24, force=.72, contre=((.9, -.4), '#ffe0a0', .9), points=((90, 268, 20, 60, '#8fe4ff', .6),))
    # premier plan sombre, fleurs, graines dans la lumière
    b2 = np.full(W, 346.)-bruit(W,1,(40,1),7)[0]*8; herbe(img, b2, ['#14183c','#1b2a4c','#24425a','#356a58'], 9, 1.5, 22, 4)
    for i in range(44):
        X, Y = r.randrange(4, 636), r.randrange(262, 350); c = r.choice(['#ff7a8c','#ffd257','#ffffff']); img[Y-1:Y+2, X] = hx(c); img[Y, X-1:X+2] = hx(c); img[Y, X] = hx('#ffb040')
    img += (np.clip(1-abs(((x-sx)+(y-sy)*1.25)/(60+(y-sy)*.4)), 0, 1)*(y > sy)*.09)[..., None]*hx('#ffd080')
    for i in range(60): X, Y = r.randrange(W-2), r.randrange(110, 330); img[Y, X] = hx('#fff2b8'); emi[Y, X] = hx('#ffcf70')*.8
    halo(img, emi); u = np.exp(-(d/150)**2)[..., None]; img += np.round(u*8)/8*hx('#ff9a50')*.13; img = grille(img, 40)
    W_ = '#f4ecff'; T = dict(fich='main.cpp', fond='#1d1438', bord='#7a4a7c', haut='#e79a94', sec='#9c84b8', txt=W_, let='#ffb35c', qf='#2c1c4e', qt='#ffe9b0', sel='#f2a13c', selb='#5a1f3a', selh='#fff0a8', selt='#2a0c30', omb='#1d1438', clair='#ffd98a', pv='#ef4d5a', pvh='#ff9a8c', vide='#4a3568', foe='#ffc23c', foeh='#fff0a8')
    panneau(img, [[('int','#ff9a8c'),(' n = ',W_),('2147483647','#ffd257'),(';',W_)],[('n = n + ',W_),('1','#ffd257'),(';',W_)],[('std::cout','#8fd8ff'),(' << n;',W_)]], 'Que se passe-t-il ?', ['n vaut 0','2147483648','comportement indéfini','erreur de compilation'], 2, T)
    bandeau(img, T, 'Benj', 'NV 3', .8, 'Roi Overflow', 6, 4); sauver(img, out)

ROSE = rampe('#1c0a48','#43126e','#7e1f96','#c23cae','#f470b8','#ffc0dc'); VIOLET = rampe('#120838','#28105e','#481c8a','#7434b8','#a860dc','#e0a8ff'); LAITON = rampe('#1a1238','#4a2440','#8c4a34','#cc8436','#f4c050','#fff0a8')
SABLEC = rampe('#0a2050','#14406e','#23688a','#46988e','#8cc48c','#e4e8a0'); ROCHE = rampe('#061238','#0b2152','#12386e','#1c5688','#2f82a0','#66c0b8'); CORAIL = rampe('#2a0a4c','#64125e','#aa2464','#ee4a62','#ff8a6c','#ffd09c')
def reine(cx=214, ty=66):
    s = Sprite(); T = lambda p: [(cx+x, ty+y) for x, y in p]; r = random.Random(4); pct = []
    for i, (x, L, a) in enumerate(((-58,140,-22),(58,146,20),(-38,162,12),(40,166,-14),(-14,178,-10),(16,172,12))):
        p = courbe((x*.8,92),(x+a,92+L*.28),(x-a*.9,92+L*.55),(x+a*1.2,92+L*.8),(x+a*.3,92+L)); s.piece(tube(T(p), [11,9,7,5]), VIOLET, 5); pct.append((cx+x+a*.3, ty+92+L))
        for k in range(8, len(p)-2, 5): s.lueur(T(rond(p[k][0], p[k][1], 1.4)), '#ff9ae0', .9)
    for i in range(7):
        x = -48+i*16; L = 78+r.uniform(-12,22); w = 11; pt = []
        for k in range(9): yy = 88+L*k/8; pt.append((x+math.sin(k*1.5+i)*7-w*(1-k/9), yy))
        for k in range(8, -1, -1): yy = 88+L*k/8; pt.append((x+math.sin(k*1.5+i+.9)*7+w*(1-k/9), yy))
        s.piece(T(forme(*pt, n=4)), ROSE, 7, relief=bruit(W,H,(5,9),i,2)*6)
    # couronne : huit vrais tentacules dressés
    for x, h, k in ((-74,-2,-1),(-54,-16,-1),(-30,-26,-.6),(30,-26,.6),(54,-16,1),(74,-2,1)):
        p = courbe((x*.72,34),(x*1.0,10),(x*1.16+k*6,h+16),(x*1.06,h)); s.piece(tube(T(p), [11,8,6]), LAITON, 5, spec=.7); s.piece(T(rond(x*1.06,h-3,6.5)), LAITON, 6); s.lueur(T(rond(x*1.06,h-3,4)), '#fff6b0', 1.2)
    s.piece(T(forme((-84,72),(-78,36),(-50,6),(0,-8),(50,6),(78,36),(84,72),(70,88),(0,96),(-70,88))), ROSE, 44, spec=.7, relief=bruit(W,H,26,6)*7)
    s.piece(T(forme((-34,40),(-22,14),(0,6),(22,14),(34,40),(18,50),(-18,50))), CORAIL, 18, trait=False, ao=1); s.lueur(T(forme((-13,36),(-8,22),(0,17),(8,22),(13,36),(0,41))), '#ffe27a', 1.15)
    for a in (-60,-40,40,60): s.piece(tube(T(courbe((a*.55,8),(a*.98,30),(a*1.18,64))), 3), VIOLET, 2, trait=False, ao=1)
    for i in range(9):
        x = -80+i*20; s.piece(T(forme((x-12,78),(x,72),(x+12,78),(x+10,96),(x,103),(x-10,96))), ROSE, 10)
        s.lueur(T(rond(x,93,1.8)), '#ffd0f0')
    for k in (-1, 1):
        s.piece(T(forme((k*12,60),(k*30,46),(k*56,48),(k*52,66),(k*32,74),(k*16,71))), VIOLET, 5, ao=1); s.lueur(T(forme((k*16,61),(k*31,52),(k*51,52),(k*47,64),(k*32,69),(k*19,67))), '#fff07a', 1.1); s.lueur(T(rond(k*33,60,3.4,7)), '#3a0a4c')
        s.piece(T(forme((k*8,57),(k*28,42),(k*62,38),(k*60,46),(k*30,51),(k*12,64))), VIOLET, 5)
    s.piece(T(forme((-24,80),(0,76),(24,80),(18,94),(0,98),(-18,94))), NOIR, 6)
    for i in range(6): x = -18+i*7.2; s.piece(T([(x-3,79),(x+3,79),(x,87)]), IVOIRE, 3)
    return s, pct
def scaph(cx, by):
    s = Sprite(); T = lambda p: [(cx+x, by+y) for x, y in p]
    s.piece(T(forme((-20,-50),(-8,-54),(-6,-24),(-20,-22))), ACIER, 7, spec=1)
    for x in (-9, 9): s.piece(T(forme((x-7,-24),(x+7,-24),(x+7,-6),(x-7,-6))), CUIR, 7); s.piece(T(forme((x-8,-8),(x+8,-8),(x+11,1),(x-8,1))), LAITON, 5, spec=.8)
    s.piece(T(forme((-17,-50),(0,-54),(17,-50),(19,-24),(0,-19),(-19,-24))), CUIR, 13, relief=bruit(W,H,(20,4),2)*5); s.piece(T(forme((-18,-31),(0,-27),(18,-31),(18,-25),(0,-21),(-18,-25))), NOIR, 4)
    s.piece(tube(T(courbe((14,-46),(26,-36),(36,-42))), 11, 9), CUIR, 6); s.piece(T(forme((32,-52),(46,-54),(48,-38),(34,-36))), LAITON, 6, spec=1); s.lueur(T([(47,-55),(51,-56),(52,-36),(48,-36)]), '#ffffe0', 1.3)
    s.piece(T(forme((-20,-52),(0,-46),(20,-52),(17,-60),(-17,-60))), LAITON, 6, spec=1); s.piece(T(rond(0,-73,18,17)), LAITON, 16, spec=1)
    s.piece(T(rond(12,-73,8,10)), NOIR, 5); s.lueur(T(rond(13,-73,5.4,7.4)), '#5fe0e8', .75); s.lueur(T(rond(15,-76,1.8,2.4)), '#ffffff'); s.piece(T(rond(-9,-77,5)), LAITON, 4); s.piece(T(rond(-9,-77,3)), NOIR, 3, trait=False)
    s.piece(tube(T(courbe((-8,-88),(-22,-104),(-18,-130),(-34,-160))), 4), ACIER, 2); return s
def abysses(out):
    y, x = np.mgrid[0:H, 0:W]; r = random.Random(8); img = degrade(['#c8fff0','#6be8e0','#2cb8d4','#1686c0','#125ca0','#123c82','#0f2560'], -20, 330, 4, 7)
    # rais de surface, brisés par la houle
    for i in range(9):
        a = 60+i*66+r.uniform(-18,18); w = r.uniform(9,26); k = np.abs(x-(a+(y+20)*.34+np.sin(y*.05+i)*2)) < w*(.5+y/300); img[k] += hx('#7ff0e0')*(np.clip(1-y/250, 0, 1)*.17)[k][:, None]
    n = bruit(W, H, (34, 5), 5, 3); s0 = (n > .62-y*.0) & (y < 16); img[s0] = hx('#f4ffef')
    def fond(base, amp, pas, seed, c, lis):
        b = base-bruit(W, 1, (pas, 1), seed, 4)[0]*amp; m = y > b; g = bruit(W, H, (12, 9), seed, 3); img[m] = hx(c); img[m & (y < b+3+g*5)] = hx(lis); img[m & (g > .62)] = img[m & (g > .62)]*1.12; return b
    fond(262, 150, 80, 3, '#1a6aa4', '#3fa6c4')
    # épave à demi enfouie : on devine les membrures
    for i in range(8): p = tube(courbe((420+i*22,252),(414+i*23,214-i*2),(432+i*23,182+i*5)), 5, 3); img[p] = hx('#124e88')
    p = tube(courbe((398,238),(480,250),(610,222)), 9, 6); img[p] = hx('#124e88'); img[p & ~np.roll(p, 2, 0)] = hx('#3fa6c4')
    fond(286, 90, 60, 12, '#134a88', '#2b84ae'); 
    for i in range(7):
        X = r.choice([r.randrange(0,90), r.randrange(300,640)]); Y = r.randrange(60,190); q = r.choice([-1,1])
        for j in range(9): a, b = int(X+r.gauss(0,18)), int(Y+r.gauss(0,7)); img[b:b+2, a:a+5] = hx('#0f4a8c'); img[b-1:b+3, (a-2 if q > 0 else a+6)] = hx('#0f4a8c'); img[b, a+1:a+4] = hx('#58c4d0')
    b = 300-bruit(W, 1, (90, 1), 6, 3)[0]*26; m = y > b; g = bruit(W, H, (30, 5), 3, 3)+np.sin((y-b)*.55+bruit(W,H,50,2)*9)*.09; k = np.clip(((g-.3)*2.2+(.45-(y-b)/150))*7, 0, 6).astype(int); img[m] = SABLEC[k[m]]
    # caustiques : lignes de lumière du lagon
    a, c = bruit(W, H, (22, 7), 31, 2), bruit(W, H, (18, 6), 57, 2); ca = (np.abs(a-c) < .022) & m & (y < b+48); img[ca] = hx('#f6f6b0')
    def corail(X, Y, k, R, s, seed):
        q = random.Random(seed)
        def br(x0, y0, a, l, w):
            x1, y1 = x0+math.cos(a)*l, y0+math.sin(a)*l; s.piece(tube([(x0,y0),((x0+x1)/2+q.uniform(-2,2),(y0+y1)/2),(x1,y1)], w, w*.72), R, w/2, ao=.85)
            if l > 8*k:
                for d in (-.55, .5): br(x1, y1, a+d+q.uniform(-.2,.2), l*.72, w*.74)
            else: s.lueur(rond(x1, y1, 1.6), '#ffe9c0', .7)
        br(X, Y, -1.57, 24*k, 9*k)
    s = Sprite(); corail(20, 330, 1.25, CORAIL, s, 2); corail(330, 322, 1.0, VIOLET, s, 5)
    for X, Y, R0 in ((352,330,17),(306,336,12),(4,338,20)): s.piece(rond(X, Y, R0, R0*.8), CORAIL if X != 306 else LAITON, R0, relief=np.sin(x*.9+np.sin(y*.5)*2)*1.6)
    emi = poser(img, s, cle=(-.2, -.9, .4), amb=.22, force=.66, contre=((-.4, -.9), '#8ff0e0', .55), points=((196, 210, 70, 210, '#ff6ad0', .7),))
    for X in (110, 150, 205, 262): e = (((x-X)/34)**2+((y-328)/6)**2) < 1; img[e] = img[e]*.72
    q, pct = reine(); u = np.exp(-(np.hypot(x-214, (y-134)*.9)/120)**2); img += (np.round(u*7)/7)[..., None]*hx('#d050d8')*.2
    emi += poser(img, q, cle=(-.25, -.85, .5), amb=.24, force=.7, contre=((-.3, -.95), '#a8fff0', .75), points=((214, 98, 40, 70, '#ffc060', .4), (92, 290, 60, 150, '#fff0b0', .45)))
    for X, Y in pct:
        t = Sprite(); 
        for dx, dy in ((-7,-6),(7,7)): t.piece(rond(X+dx, Y+dy, 5.4), LAITON, 5, spec=1); t.lueur(rond(X+dx, Y+dy, 2.3), '#fff6b0', 1.2)
        t.piece(tube([(X+7,Y-9),(X-7,Y+10)], 4.4), LAITON, 3, spec=1); emi += poser(img, t, cle=(-.25,-.85,.5), amb=.4, force=.7)
    # faisceau de la lampe
    ax, ay = 116, 291; d = np.hypot(x-ax, y-ay); an = np.arctan2(y-ay, x-ax); co = (np.abs(an+.62) < .2) & (d < 190); img[co] += (hx('#fff2b0')*(np.round((1-d/190)*7)/7*.3)[..., None])[co]
    h = scaph(64, 338); e = (((x-66)/30)**2+((y-339)/5)**2) < 1; img[e] = img[e]*.5; emi += poser(img, h, cle=(.1, -.85, .5), amb=.24, force=.72, contre=((-.3, -.9), '#a8fff0', .7), points=((190, 170, 80, 190, '#ff7ad8', .5),))
    for X, Y, R0 in [(46,190,3),(40,176,2),(52,160,4),(44,140,2),(50,118,3)]+[(r.randrange(8,366), r.randrange(40,300), r.choice([1.5,2,3,4])) for _ in range(26)]:
        e = np.hypot(x-X, y-Y); img[(e < R0+.5) & (e > R0-.8)] = hx('#d8fff4'); img[int(Y-R0*.4), int(X-R0*.4)] = hx('#ffffff')
    for i in range(110): X, Y = r.randrange(W), r.randrange(30, 340); img[Y, X] = img[Y, X]*.4+hx('#c8fff0')*.55
    # premier plan : laminaires en silhouette
    for X in (0, 12, 352, 366): 
        for j in range(3): p = tube(courbe((X+j*5,364),(X+j*5+6,330-j*9),(X+j*5-5,300-j*13),(X+j*5+4,272-j*15)), [9,7,2]); img[p] = hx('#0a1c50'); img[p & ~np.roll(p, 1, 1)] = hx('#1c5688')
    halo(img, emi); img = grille(img, 40)
    W_ = '#e6fbff'; T = dict(fich='main.c', fond='#0a1c4c', bord='#2b84ae', haut='#7ff0e0', sec='#6aa8cc', txt=W_, let='#7ff0e0', qf='#0d2a66', qt='#e4fff4', sel='#f05aa8', selb='#43126e', selh='#ffd0ec', selt='#ffffff', omb='#0a1c4c', clair='#a8fff0', pv='#3fd8d0', pvh='#c8fff0', vide='#1c4a80', foe='#f470b8', foeh='#ffd0ec')
    panneau(img, [[('int','#ff9ad0'),(' n = ',W_),('printf','#7ff0e0'),('(',W_),('"abc"','#ffe27a'),(');',W_)],[],[('printf','#7ff0e0'),('(',W_),('"%d"','#ffe27a'),(', n);',W_)]], 'Qu’affiche ce code ?', ['abc3','abc','abc0','3abc'], 0, T)
    bandeau(img, T, 'Benj', 'NV 3', .8, 'Reine Printf', 6, 4); sauver(img, out)
if __name__ == '__main__': globals()[sys.argv[1]](sys.argv[2])
