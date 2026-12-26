"""Pilotes 2. Royaume : aplats francs, architecture géante, héros minuscule. Abysses : noir, la créature est la lampe.
Chaque zone tient dans une palette courte. Usage : ecrans2.py royaume|abysses sortie.png"""
from moteur import *
Y, X = np.mgrid[0:H, 0:W]
BAYER = np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16+1/32
TR = np.tile(BAYER, (H//4, W//4))
def mk(p): return p if isinstance(p, np.ndarray) else masque(p)
def F(img, p, c): m = mk(p); img[m] = hx(c); return m
def R(img, x0, y0, x1, y1, c): img[max(0,int(y0)):max(0,int(y1)), max(0,int(x0)):max(0,int(x1))] = hx(c)
def touches(img, m, c, n, seed, L=(2, 6), h=1):
    """Petites touches horizontales posées dans une zone : la matière, sans dégradé."""
    r = random.Random(seed); ys, xs = np.nonzero(m)
    if not len(ys): return
    for _ in range(n):
        i = r.randrange(len(ys)); y, x = ys[i], xs[i]; l = r.randint(*L); z = np.zeros((H, W), bool); z[y:y+h, x:x+l] = 1; img[z & m] = hx(c)
def sprite(img, x, y, rows, pal):
    for j, l in enumerate(rows):
        for i, c in enumerate(l):
            if c in pal and 0 <= y+j < H and 0 <= x+i < W: img[y+j, x+i] = hx(pal[c])

def panneau(img, code, q, reps, sel, T):
    x0, x1 = 376, 628; plein = T['style'] == 'plein'
    def bloc(a, y0, b, y1, f, c, al):
        img[y0:y1, a:b] = img[y0:y1, a:b]*(1-al)+hx(f)*al
        if plein: img[y1-3:y1, a:b] = hx(c)
        else:
            img[y0, a:b] = img[y1-1, a:b] = hx(c); img[y0:y1, a] = img[y0:y1, b-1] = hx(c)
            for yy in (y0, y1-1):
                for xx in (a, b-1): img[yy, xx] = hx(T['fond'])
    hc = 28+len(code)*16; bloc(x0, 46, x1, 46+hc, T['fond'], T['bord'], .96)
    if plein: R(img, x0, 46, x1, 64, T['bord'])
    else: img[64, x0+6:x1-6] = hx(T['bord'])
    texte(img, x0+10, 48, T['fich'], T['fichc'], 'titre')
    for i, ln in enumerate(code):
        x = x0+30; y = 68+i*16; texte(img, x0+10, y, str(i+1), T['sec'])
        for t, c in ln: x += texte(img, x, y, t, c)
    y = 46+hc+6; texte(img, x0+2, y+3, q, T['qt'], 'titre', ombre=T['fond']); y += 24
    for i, r in enumerate(reps):
        on = i == sel; a = x0-(10 if on else 0); bloc(a, y, x1, y+32, T['sel'] if on else T['fond'], T['selb'] if on else T['bord'], .97 if on else .92)
        if plein: R(img, a, y, a+22, y+32, T['selb'] if on else T['bord'])
        texte(img, a+8, y+7, 'ABCD'[i], T['selt'] if on and not plein else T['let'], 'titre'); texte(img, a+34, y+7, r, T['selt'] if on else T['txt'], 'titre' if on else 'mono'); y += 38
def bandeau(img, T, pv, foe, reste):
    texte(img, 14, 6, 'Benj', T['clair'], 'titre', ombre=T['fond']); texte(img, 52, 6, 'NV 3', T['fichc2'], ombre=T['fond'])
    R(img, 13, 25, 133, 33, T['fond'])
    for i in range(12): R(img, 15+i*10-(i > 0)*0, 27, 23+i*10, 31, T['pv'] if i < pv else T['vide'])
    texte(img, 138, 20, f'{pv*10}/120', T['clair'], ombre=T['fond']); texte(img, 626, 6, foe, T['clair'], 'titre', ombre=T['fond'], ancre='r')
    for i in range(6): R(img, 548+i*13, 25, 559+i*13, 33, T['fond']); R(img, 550+i*13, 27, 557+i*13, 31, T['foe'] if i < reste else T['vide'])

# ------------------------------------------------------------------ ROYAUME
P = dict(nuit='#1a1036', prune='#43185e', mag='#a01c5c', rouge='#e8344e', corail='#ff7a5c', or_='#ffc23c', creme='#fff0c4', eau='#0b5a72', turq='#14a3a6', ciel='#5fd6c4', vertf='#0f7a63', vert='#2fb16c', vertc='#9be36a')
def royaume(out):
    img = np.zeros((H, W, 3)); r = random.Random(4)
    for y0, y1, c in ((0,54,'#0f8f9c'),(54,104,'#14a3a6'),(104,150,'#35bdb4'),(150,196,'#5fd6c4'),(196,H,'#a8ecc8')): R(img, 0, y0, W, y1, c)
    for y0, a, b in ((54,'#0f8f9c','#14a3a6'),(104,'#14a3a6','#35bdb4'),(150,'#35bdb4','#5fd6c4'),(196,'#5fd6c4','#a8ecc8')):
        for _ in range(46): x = r.randrange(W); l = r.randint(6, 40); k = r.choice([-1, 1])*r.randint(1, 6); R(img, x, min(y0, y0+k), x+l, max(y0, y0+k), a if k > 0 else b)
    d = np.hypot(X-300, Y-92); img[d < 58] = hx(P['creme']); img[(d < 58) & (np.hypot(X-310, Y-98) > 58)] = hx('#ffffff')
    def nuage(x, y, n, s, c, c2):
        q = random.Random(s)
        for i in range(n): a = x+q.randint(0, n*11); h = q.randint(5, 14); l = q.randint(24, 60); R(img, a, y-h, a+l, y, c); R(img, a+3, y-3, a+l-3, y, c2)
    nuage(-20,150,7,1,P['creme'],'#c9f2d2'); nuage(330,122,8,2,P['creme'],'#c9f2d2'); nuage(520,176,7,3,P['creme'],'#c9f2d2')
    # montagnes à facettes et tours lointaines
    for x, h, w in ((20,70,90),(96,104,90),(330,96,100),(420,70,80),(520,110,110),(620,84,90)):
        b = 236; F(img, [(x-w,b),(x,b-h),(x+w*.2,b)], '#2b8f9e'); F(img, [(x,b-h),(x+w,b),(x+w*.2,b)], P['eau']); F(img, [(x-w*.18,b-h*.8),(x,b-h),(x+w*.05,b-h*.72)], P['creme'])
    # sol : prairie en grandes plaques
    sol = Y > 232-(bruit(W,1,(70,1),3)[0]*10); img[sol] = hx(P['vert']); touches(img, sol & (Y < 262), P['vertc'], 420, 5, (3,14)); touches(img, sol, P['vertf'], 700, 6, (3,16)); touches(img, sol, P['vertc'], 380, 8, (2,9))
    # ombre géante portée vers la droite
    F(img, [(120,322),(306,250),(520,258),(640,300),(640,330),(330,336)], P['vertf']); touches(img, masque([(120,322),(306,250),(520,258),(640,300),(640,330),(330,336)]), P['eau'], 260, 9, (3,14))
    cx, cy = 190, 176; T = lambda p: [(cx+x, cy+y) for x, y in p]; M = lambda p: [(cx-x, cy+y) for x, y in p]
    # corps : remparts
    F(img, T([(-116,60),(116,60),(128,148),(-128,148)]), P['prune']); F(img, T([(-116,60),(0,60),(0,148),(-128,148)]), P['mag'])
    for k in range(-112, 113, 16): R(img, cx+k-5, cy+53, cx+k+5, cy+62, P['mag'] if k < 0 else P['prune'])
    # crinière : contreforts en éclats, deux facettes chacun
    n = 19
    for lay, (a0, r0, r1) in enumerate(((.5,60,126),(0,54,106))):
        for i in range(n):
            a = -math.pi/2+(i+a0)/n*2*math.pi
            if math.sin(a) > .82: continue
            w = .2; L = r1*(1+.1*math.sin(i*2.4)); u = lambda t, q: (cx+math.cos(t)*q, cy+math.sin(t)*q*.98)
            lum = -math.cos(a)*.8-math.sin(a)*.5; c = [P['prune'],P['mag'],P['rouge'],P['corail'],P['or_']]; k = int(np.clip(1.6+lum*1.5+lay*.6, 1, 4))
            g = masque([u(a-w,r0),u(a,L),u(a,r0*.8)]); e = masque([u(a+w,r0),u(a,L),u(a,r0*.8)]); 
            if math.cos(a) < 0 and False: g, e = e, g
            img[g] = hx(c[k]); img[e] = hx(c[max(0,k-1)]); touches(img, g, c[max(0,k-1)], 5, i, (2,5)); touches(img, e, c[max(0,k-2)], 5, i+50, (2,5))
            if lay and i % 3 == 1: q = u(a, r0+24); R(img, q[0]-1, q[1]-3, q[0]+2, q[1]+2, P['nuit']); R(img, q[0]-1, q[1]-1, q[0]+1, q[1]+2, P['or_'])
    # tête : un écu à facettes
    F(img, T([(-60,-52),(60,-52),(66,6),(46,52),(0,74),(-46,52),(-66,6)]), P['corail']); F(img, T([(0,-52),(60,-52),(66,6),(46,52),(0,74)]), P['rouge'])
    F(img, T([(-60,-52),(-20,-52),(-34,-6),(-66,6)]), P['or_']); F(img, T([(60,-52),(66,6),(34,-6),(38,-52)]), P['mag']); F(img, T([(-66,6),(-34,14),(-30,58),(-46,52)]), P['or_']); F(img, T([(66,6),(34,14),(30,58),(46,52)]), P['mag'])
    for a, b, c, d2, col in ((-58,-46,6,3,P['corail']),(-62,-20,8,2,P['corail']),(-60,12,9,2,P['corail']),(-52,30,7,3,P['corail']),(44,-30,9,2,P['prune']),(50,-8,8,2,P['prune']),(44,24,9,3,P['prune'])): R(img, cx+a, cy+b, cx+a+c, cy+b+d2, col)
    # nez, joues, porche
    F(img, T([(-15,-22),(0,-26),(0,22),(-13,14)]), P['or_']); F(img, T([(15,-22),(0,-26),(0,22),(13,14)]), P['corail'])
    F(img, T([(-38,18),(0,8),(38,18),(40,44),(-40,44)]), P['creme']); F(img, T([(0,8),(38,18),(40,44),(0,44)]), P['corail']); F(img, T([(0,12),(30,20),(30,30),(0,30)]), '#ffb98a')
    F(img, T([(-13,6),(13,6),(0,20)]), P['nuit']); R(img, cx-10, cy+7, cx-3, cy+9, P['mag'])
    for k in (-26,-18,18,26):
        for j in (24, 30): R(img, cx+k, cy+j, cx+k+2, cy+j+2, P['mag'])
    porte = T([(-32,40),(-20,33),(0,30),(20,33),(32,40),(32,148),(-32,148)]); F(img, porte, P['nuit']); pm = masque(porte); F(img, T([(-32,40),(-26,37),(-26,148),(-32,148)]), P['prune'])
    for k in range(-28, 29, 8): F(img, T([(k-4,36),(k+4,36),(k,54 if abs(k) > 24 else 47)]), P['creme'] if k < 2 else '#ffb98a')
    for k in range(5): R(img, cx-20+k*3, cy+66+k*0, cx-19+k*3, cy+67, P['prune'])
    for s, g in ((-1, P['or_']), (1, P['or_'])): R(img, cx+s*22-2, cy+72, cx+s*22+2, cy+78, g); R(img, cx+s*22-1, cy+78, cx+s*22+1, cy+92, P['mag'])
    # yeux : deux fenêtres allumées
    for S, s in ((T,-1),(M,1)):
        q = lambda p: [(cx+s*x, cy+y) for x, y in p]
        F(img, q([(12,-8),(46,-22),(50,-6),(38,6),(16,4)]), P['nuit']); F(img, q([(17,-5),(44,-16),(46,-7),(36,1),(19,0)]), P['turq']); F(img, q([(20,-4),(42,-13),(43,-8),(35,-2)]), '#e6fff0'); F(img, q([(29,-12),(34,-14),(33,2),(29,2)]), P['nuit'])
        F(img, q([(8,-12),(48,-32),(52,-22),(12,-4)]), P['prune'] if s > 0 else P['mag'])
    # compteur, sous la couronne ; la dernière roue saute
    R(img, cx-58, cy-55, cx+58, cy-31, P['nuit']); R(img, cx-58, cy-57, cx+58, cy-54, P['or_']); R(img, cx-58, cy-33, cx+58, cy-31, P['or_'])
    for i, c in enumerate('2147483647'):
        x = cx-54+i*11
        if i < 9: R(img, x, cy-52, x+10, cy-35, P['prune']); texte(img, x+2, cy-53, c, P['or_'], 'titre')
    x = cx+45; R(img, x, cy-60, x+12, cy-29, P['rouge']); R(img, x+1, cy-59, x+11, cy-45, P['creme']); R(img, x+1, cy-44, x+11, cy-30, P['creme']); texte(img, x+2, cy-61, '7', P['rouge'], 'titre'); texte(img, x+2, cy-46, '8', P['rouge'], 'titre')
    # couronne : cinq donjons
    for x, w, h in ((-46,18,34),(46,18,34),(-24,18,48),(24,18,48),(0,24,64)):
        a, b, y0, y1 = cx+x-w//2, cx+x+w//2, cy-57-h, cy-57; R(img, a, y0, b, y1, P['or_']); R(img, a+w*.62, y0, b, y1, P['corail']); R(img, a, y0+8, b, y0+10, P['rouge']); R(img, a, y1-3, b, y1, P['rouge'])
        for k in range(a-2, b+1, 6): R(img, k, y0-5, k+4, y0+1, P['or_'] if k < a+w*.55 else P['corail'])
        R(img, a-2, y0-1, b+2, y0+2, P['creme']); R(img, cx+x-2, y0+17, cx+x+1, y0+25, P['nuit']); touches(img, masque([(a,y0),(b,y0),(b,y1),(a,y1)]), P['corail'], 5, x, (2,4))
    R(img, cx, cy-146, cx+1, cy-125, P['nuit']); F(img, [(cx+1,cy-146),(cx+22,cy-141),(cx+15,cy-138),(cx+21,cy-133),(cx+1,cy-134)], P['rouge'])
    # pattes : deux bastions
    for s in (-1, 1):
        a, b = sorted((cx+s*52, cx+s*122)); lum, omb, top = (P['corail'],P['rouge'],P['or_']) if s < 0 else (P['rouge'],P['mag'],P['corail'])
        F(img, [(a+8,cy+96),(b-8,cy+96),(b,cy+110),(a,cy+110)], top); R(img, a, cy+110, b, cy+146, lum); R(img, a+46, cy+110, b, cy+146, omb); touches(img, masque([(a,cy+110),(b,cy+110),(b,cy+146),(a,cy+146)]), omb if s < 0 else P['prune'], 26, s+3, (2,6))
        for k in range(4): x = a+9+k*17; F(img, [(x-6,cy+134),(x+6,cy+134),(x+4,cy+152),(x,cy+157),(x-4,cy+152)], P['creme']); F(img, [(x+1,cy+134),(x+6,cy+134),(x+4,cy+152),(x+1,cy+156)], '#ffb98a'); R(img, x+8, cy+122, x+9, cy+146, P['mag'] if s < 0 else P['prune'])
    # herbe qui remonte sur la pierre
    for x in range(56, 328):
        if abs(x-cx) > 34: h = int(3+bruit(W,1,(9,1),12)[0][x]*9) if x == 56 else int(3+4*abs(math.sin(x*.23)+math.sin(x*.61)*.6)); R(img, x, 330-h, x+1, 336, P['vert'] if x % 5 else P['vertc'])
    # la langue : tapis rouge jusqu'au héros
    F(img, [(cx-19,cy+94),(cx+19,cy+94),(cx+46,361),(cx-46,361)], P['rouge']); F(img, [(cx-19,cy+94),(cx-15,cy+94),(cx-37,361),(cx-46,361)], P['or_']); F(img, [(cx+19,cy+94),(cx+15,cy+94),(cx+37,361),(cx+46,361)], P['or_']); F(img, [(cx-1,cy+94),(cx+1,cy+94),(cx+3,361),(cx-3,361)], P['mag'])
    for y in (282, 294, 308): w = 14+(y-270)*.3; R(img, cx-w, y, cx+w, y+2, P['mag'])
    # chiffres échappés du compteur
    for x, y, c, k in ((252,132,'0',0),(268,120,'1',0),(286,126,'0',0),(300,144,'1',1),(312,168,'1',1),(320,196,'0',1),(326,226,'-',1),(333,254,'2',1),(338,284,'1',1)): texte(img, x, y, c, P['creme'] if not k else P['or_'], 'titre', ombre=P['nuit'])
    # héros et canard, tout petits
    hx0, hy0 = cx-7, 322; R(img, hx0-2, 346, hx0+18, 349, P['mag'])
    sprite(img, hx0, hy0, ['....w.........','...ww.........','..wbbbb.......','.bbbbbbbb.....','...kkkk.....s.','...kkkk.....s.','..yyyyyy....s.','..bbbbbbb..s..','.bbtbbbbbb.s..','.bbtbbbbbbgg..','.bbtbbbtbb.g..','.bbtbbbtbb....','bbbtbbbtbbb...','bbbtbbbtbbb...','bb.tbbb.bbb...','...kk.kk......','...kk.kk......'], dict(w=P['creme'],b=P['eau'],t=P['turq'],k=P['nuit'],y=P['or_'],s='#ffffff',g=P['or_']))
    R(img, cx+22, 349, cx+34, 351, P['mag']); sprite(img, cx+22, 337, ['...nnnnn..','.....n....','...yyyy...','...ynyyrr.','...yyyy...','yy.yyyyy..','yyyyyyyyy.','yyoyyyyyy.','.yyooyyyy.','..yyyyyy..','...r..r...'], dict(y=P['or_'],o=P['corail'],n=P['nuit'],r=P['rouge']))
    # bosquets sombres au premier plan
    def bosquet(x, y, n, s, c, c2):
        q = random.Random(s)
        for i in range(n): a = x+q.randint(-34, 34); b = y+q.randint(-26, 14); l, h = q.randint(12, 28), q.randint(8, 20); R(img, a, b, a+l, b+h, c); R(img, a, b, a+l-q.randint(3,10), b+2, c2)
    bosquet(10,340,34,1,P['eau'],P['turq']); bosquet(-4,356,30,2,P['nuit'],P['prune']); bosquet(352,350,30,3,P['eau'],P['turq']); bosquet(440,368,34,5,P['nuit'],P['prune']); bosquet(560,366,36,6,P['nuit'],P['prune']); bosquet(640,350,30,7,P['nuit'],P['prune'])
    for _ in range(46): x, y = r.randrange(W), r.randrange(180, 345); R(img, x, y, x+2, y+2, r.choice([P['creme'],P['vertc'],P['or_']]))
    C = P['creme']; T_ = dict(style='plein', fich='main.cpp', fichc=P['creme'], fichc2=P['or_'], fond=P['nuit'], bord=P['prune'], sec='#9a7ab8', txt=C, let=P['or_'], qt=C, sel=P['or_'], selb=P['rouge'], selt=P['nuit'], clair='#ffffff', pv=P['rouge'], vide='#5a3a78', foe=P['or_'])
    T_['let'] = P['creme']; panneau(img, [[('int',P['corail']),(' n = ',C),('2147483647',P['or_']),(';',C)],[('n = n + ',C),('1',P['or_']),(';',C)],[('std::cout',P['ciel']),(' << n;',C)]], 'Que se passe-t-il ?', ['n vaut 0','2147483648','comportement indéfini','erreur de compilation'], 2, T_)
    bandeau(img, T_, 9, 'Roi Overflow', 4); sauver(img, out)

# ------------------------------------------------------------------ ABYSSES
BLEU = [hx(c) for c in ('#02030a','#060a20','#0b1440','#10276a','#164a9c','#2484cc','#66ccec','#dcfcff')]
ROSE = [hx(c) for c in ('#04030e','#140a36','#331268','#6a1f9c','#b832b0','#f45cb4','#ffa6c8','#fff0e0')]
def tons(v, ramp, k=.55):
    n = len(ramp); q = np.clip(np.floor(np.clip(v, 0, 1)*(n-1)+(TR-.5)*k+.5), 0, n-1).astype(int); return np.array(ramp)[q]
def bord(m, e=1): return m & ~nd.binary_erosion(m, iterations=e)
def abysses(out):
    r = random.Random(12); qx, qy = 198, 127
    lum = 1.25*np.clip(1-np.hypot(X-qx, (Y-qy)*.9)/330, 0, 1)**1.15; mat = np.zeros((H, W))   # mat : ce que la lumière révèle
    # fond : temple englouti, deux plans
    for x, w, v in ((26,30,.42),(92,20,.26),(300,20,.26),(352,32,.42),(470,24,.3),(590,34,.4)):
        haut = 40 if x != 300 else 130; m = np.zeros((H, W), bool); m[haut:318, x-w//2:x+w//2] = 1; m[haut-8:haut, x-w//2-5:x+w//2+5] = 1; m[haut-14:haut-10, x-w//2-8:x+w//2+8] = 1; m[306:318, x-w//2-5:x+w//2+5] = 1
        mat[m] = v*.38; mat[bord(m)] = v*1.5
        for k in range(x-w//2+4, x+w//2-2, 5): mat[haut+3:304, k] = v*.95
        for _ in range(9): a, b = r.randrange(x-w//2, x+w//2-5), r.randrange(haut+4, 300); mat[b:b+r.randint(3,9), a:a+r.randint(4,9)] = v*.12
    for x0, x1 in ((0,108),(286,372),(456,640)):
        m = np.zeros((H, W), bool); m[14:27, x0:x1] = 1; mat[m] = .14; mat[bord(m)] = .6
        for k in range(x0+4, x1-8, 12): mat[17:24, k:k+8] = .34; mat[19:22, k+2:k+6] = .08
        for k in range(x0, x1, 5):
            for j in range(r.randint(3, 26)): mat[27+j, min(W-1, k+int(1.5*math.sin(j*.4+k)))] = .5
    # sol dallé, gradins
    sol = Y >= 318; mat[sol] = .22
    for y, h, dx in ((318,12,0),(330,14,13),(344,16,5)):
        mat[y:y+1, :] = 1.; 
        for x in range(-dx, W, 27): 
            mat[y+1:y+h-1, max(0,x):x+25] = .2+r.random()*.16; mat[y+2, max(0,x+1):x+24] = .5
            if r.random() < .5: a = x+r.randint(3,16); mat[y+5:y+7, max(0,a):a+r.randint(3,8)] = .55
    # algues et gorgones, en traits
    for x, h, n in ((8,70,5),(44,44,4),(136,26,3),(262,34,4),(330,62,5),(366,84,5),(430,50,4),(520,40,5),(626,80,5)):
        for i in range(n):
            x0 = x+i*5-n*2; p = courbe((x0,320),(x0+5*math.sin(i),320-h*.4),(x0-6*math.sin(i*2),320-h*.75),(x0+4,320-h*(.8+.3*r.random()))); mat[tube(p, 2.4, 1)] = .95
            for a, b in p[4::5]: mat[int(b), max(0,int(a)-3):int(a)+4] = .8
    v = mat*(lum*1.1+.1)
    # clair de lune à la surface, eau en suspension
    eau = np.clip(1-Y/150, 0, 1)*.2+.05+lum*.24; ray = sum(np.clip(1-np.abs(X-(a+Y*.32))/(w+Y*.06), 0, 1) for a, w in ((236,9),(300,16),(410,10),(90,12),(520,18),(30,7)))*np.clip(1-Y/280, 0, 1)*.16
    v = np.maximum(v, (eau+ray)*(mat == 0)*(.7+.5*bruit(W,H,(40,14),4))); v[(bruit(W,H,(26,4),7,2) > .56) & (Y < 9)] = .85
    ax, ay = 58, 314; d = np.hypot(X-ax, Y-ay); an = np.arctan2(Y-ay, X-ax); co = (np.abs(an+.8) < .2)*np.clip(1-d/150, 0, 1); v = v+co*.3+co*mat*.8
    img = tons(v, BLEU)
    # ---- la Reine : lanterne vivante
    val = np.zeros((H, W)); mq = np.zeros((H, W), bool)
    def pose(m, x): m = mk(m); mq[m] = True; val[m] = np.maximum(val[m], x[m] if isinstance(x, np.ndarray) else x)
    # bras oraux : rubans froncés
    for i in range(6):
        x = qx-40+i*16; pts = [(x+math.sin(k*.9+i*1.3)*(5+k*.7), qy+44+k*9) for k in range(11)]; m = tube(courbe(*pts, n=5), 13, 2); f = .5+.5*np.sin(X*1.3+Y*.55+i); pose(m, .2+.28*f*np.clip(1.2-(Y-qy-40)/110, 0, 1)); pose(bord(m), np.clip(.85-(Y-qy-40)/190, .25, 1))
    cl = forme((-86,34),(-84,2),(-62,-36),(-28,-58),(0,-62),(28,-58),(62,-36),(84,2),(86,34),(60,44),(0,48),(-60,44)); cl = [(qx+x, qy+y) for x, y in cl]; m = masque(cl); prof = nd.distance_transform_edt(m)
    ang = np.arctan2(Y-(qy+50), (X-qx)); ray2 = np.hypot(X-qx, Y-(qy+50)); cot = np.abs(((ang*7.2) % 1)-.5)*2
    pose(m, .2+.42*np.exp(-prof/5)+.16*(cot > .84)+.12*((ray2 % 17) < 1.5)+.34*np.exp(-(np.hypot((X-qx), (Y-qy+20))/34)**2)); pose(bord(m), .95)
    # taches : trèfle de lumière au cœur
    for a in (-.9, 0, .9): e = rond(qx+math.sin(a)*19, qy-24-math.cos(a)*10, 8, 10); pose(e, .68); pose(bord(masque(e)), 1.)
    for i in range(24): a = math.pi*(1.06+.88*i/23); x, y = qx+math.cos(a)*70, qy+20+math.sin(a)*66; pose(rond(x, y, 1.7), .95)
    for i in range(10): x = qx-81+i*18; m = masque(forme((x-10,qy+32),(x,qy+28),(x+10,qy+32),(x+7,qy+47),(x,qy+52),(x-7,qy+47))); pose(m, .42); pose(bord(m), .82); pose(rond(x, qy+43, 2), 1.)
    # couronne : huit bras, une perle chacun
    for i in range(8):
        a = math.pi*(1.2+.6*i/7); x0, y0 = qx+math.cos(a)*62, qy+8+math.sin(a)*64; x1, y1 = qx+math.cos(a)*88, qy+6+math.sin(a)*(82+8*(i % 2)); p = courbe((x0,y0),((x0+x1)/2+3*math.cos(i*3),(y0+y1)/2),(x1,y1)); pose(tube(p, 5, 2), .6); pose(rond(x1, y1, 3.6), 1.)
    z = tons(val, ROSE, .7); al = np.where(mq, np.clip(.35+val*1.5, 0, 1), 0)[..., None]; img = img*(1-al)+z*al
    # visage : creux noirs, yeux jaunes, sourire de scie
    for s in (-1, 1):
        q = lambda p: [(qx+s*x, qy+y) for x, y in p]
        F(img, q(forme((10,8),(28,-6),(54,-6),(56,10),(36,20),(16,17))), '#04030e'); F(img, q(forme((16,9),(30,-1),(50,-1),(50,9),(35,15),(20,14))), '#ffe14a'); F(img, q(forme((22,8),(32,2),(46,2),(45,8),(34,11))), '#fffbd0'); F(img, rond(qx+s*32, qy+7, 3, 8), '#04030e')
    F(img, forme((qx-38,qy+22),(qx,qy+27),(qx+38,qy+22),(qx+26,qy+35),(qx,qy+39),(qx-26,qy+35)), '#04030e')
    for i in range(9): x = qx-28+i*7; F(img, [(x-3.5,qy+25),(x+3.5,qy+25),(x,qy+33)], '#fff0e0' if i % 2 else '#ffa6c8')
    # tentacules : ils impriment. Chaque maillon est un caractère du format
    emi = np.zeros((H, W, 3))
    for i, (x, L, a, t) in enumerate(((-74,150,-20,'printf("%d\\n",'),(-50,176,10,'%s%c%d%x%p%s%c%d'),(-22,160,-12,'0x7ffe41b0c2'),(26,166,14,'"abc"%d%s\\0%c'),(52,178,-8,'%d%d%d%d%d%d%d%d'),(76,146,20,'\\n%f%u%ld%s\\t%'))):
        p = courbe((qx+x,qy+50),(qx+x+a,qy+50+L*.3),(qx+x-a,qy+50+L*.65),(qx+x+a*1.4,qy+50+L)); D = np.cumsum([0]+[math.hypot(p[k+1][0]-p[k][0], p[k+1][1]-p[k][1]) for k in range(len(p)-1)])
        for k, c in enumerate(t):
            s = 5+k*10.5
            if s > D[-1]: break
            j = int(np.searchsorted(D, s)); q = p[min(j, len(p)-1)]; av = img.copy(); texte(img, q[0]-3, q[1]-8, c, ['#ffa6c8','#f45cb4','#b832b0'][min(2, int(k/6))] if c != '%' else '#ffe14a', 'titre' if k < 9 else 'mono'); g = (img != av).any(2); emi[g] = img[g]*.5
    # scaphandre minuscule, lampe et cordon
    for a, b in courbe((50,303),(38,250),(52,190),(40,120),(54,40),(46,0), n=40): img[min(H-1,int(b)), int(a)] = hx('#2484cc')
    sprite(img, 44, 302, ['...gggg......','..gyyggg.....','.gyybbbbg....','.gyybwcbg....','.ggybccbg....','.dggbbbbg....','..gyyggg.....','.ddooood.....','ddoooooooyw..','ddoodoooooyww','ddooodod.yw..','.doooood.....','.dkkkkkd.....','.doodood.....','.ood.ood.....','.oo..oo......','.ggg.ggg.....'], dict(g='#b8742c',y='#ffd46a',b='#10276a',c='#66ccec',w='#ffffff',d='#4a2430',o='#a0502c',k='#1a0c20'))
    # plancton, petits poissons, bulles
    for _ in range(150): x, y = r.randrange(W), r.randrange(30, 316); k = max(lum[y, x], .15); img[y, x] = hx(r.choice(['#66ccec','#2484cc','#ffa6c8']))*min(1, k*1.5)
    for x, y, s in ((112,214,1),(124,222,1),(108,230,1),(296,92,-1),(310,100,-1),(298,108,-1),(322,92,-1),(28,176,1),(38,184,1)):
        for j, l in enumerate(['..xx..x','.xxxxxx','xoxxxx.','.xxxxxx','..xx..x']):
            for i, c in enumerate(l):
                if c != '.': img[y+j, x+(i if s < 0 else 6-i)] = hx('#ffe14a' if c == 'o' else '#2484cc')
    for x, y, R0 in ((66,282,2),(62,268,3),(70,250,2),(64,232,3),(68,206,2)): e = np.hypot(X-x, Y-y); img[(e < R0+.4) & (e > R0-.8)] = hx('#66ccec')
    halo(img, emi, (2, 6), (.35, .25)); c = np.zeros((H, W, 3)); c[mq] = (z*(val > .8)[..., None])[mq]; halo(img, c, (4, 14), (.22, .3))
    # reflet de la Reine sur les dalles
    for y in range(319, H):
        s = np.roll(z[max(0, qy+48-(y-318)*3)]*mq[max(0, qy+48-(y-318)*3)][:, None], int(2*math.sin(y*1.3)), 0); img[y] += s*(.34 if y % 3 else .12)*(1-(y-318)/60)
    W_ = '#dcfcff'; T_ = dict(style='trait', fich='main.c', fichc='#66ccec', fichc2='#66ccec', fond='#04071a', bord='#16408c', sec='#3a78b8', txt=W_, let='#66ccec', qt=W_, sel='#4a1468', selb='#f45cb4', selt='#fff0e0', clair='#ffffff', pv='#66ccec', vide='#12265a', foe='#f45cb4')
    panneau(img, [[('int','#f45cb4'),(' n = ',W_),('printf','#66ccec'),('(',W_),('"abc"','#ffe14a'),(');',W_)],[],[('printf','#66ccec'),('(',W_),('"%d"','#ffe14a'),(', n);',W_)]], 'Qu’affiche ce code ?', ['abc3','abc','abc0','3abc'], 0, T_)
    bandeau(img, T_, 9, 'Reine Printf', 4); sauver(img, out)
if __name__ == '__main__': globals()[sys.argv[1]](sys.argv[2])
