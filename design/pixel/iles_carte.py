"""Carte de JavaScript, façon Cloudwright : îles volantes vues de haut, falaises à glaçons de roche, câbles et nacelles sur une mer de nuages."""
from iles import *
def mer(im):
    """Mer de nuages : rangées de bosses blanches, de plus en plus grosses vers le bas."""
    c = pal('3c8cd4 4c9ce0 64aeea 80c0f0'); im[:] = c[np.clip((Y+(bruit(W, H, (120, 10), 3, 2)-.5)*40)/360*4, 0, 3.99).astype(int)]; r = rd(5)
    for n, y in enumerate(range(10, 400, 30)):
        x = -30; m = np.zeros((H, W), bool); hi = m.copy()
        while x < W+30:
            q = r.uniform(12, 26)*(.7+y/500)
            if r.random() < .8: d = np.hypot((X-x)*.8, (Y-y)*1.5); m |= d < q; hi |= np.hypot((X-x+3)*.8, (Y-y+4)*1.5) < q-3
            x += int(q*r.uniform(.8, 1.7))
        m |= (Y > y) & (Y < y+20) & (bruit(W, H, (50, 9), 20+n, 2) > .5); im[m] = hx('#a4cdf0' if n % 2 else '#b4d8f4'); im[m & hi] = hx('#e4f0fa'); im[m & hi & (bruit(W, H, (18, 5), 40+n, 2) > .56)] = hx('#ffffff'); im[m & ~hi & (Y > y+9)] = hx('#8cbce8')
def ile(im, pts, herbe_, roc, seed, prof=46):
    """Une île : herbe tachetée, lèvre de terre, pierres empilées, pointes qui se perdent dans le bleu."""
    b1, b2 = bruit(W, H, (13, 13), seed, 3)-.5, bruit(W, H, (11, 11), seed+1, 3)-.5; m0 = pts if isinstance(pts, np.ndarray) else masque(forme(*pts)); m = nd.map_coordinates(m0.astype(float), [Y+b1*20, X+b2*20], order=1) > .5; m = nd.binary_fill_holes(nd.binary_opening(m, iterations=2))
    bas = np.where(m.any(0), H-1-np.argmax(m[::-1], 0), -999).astype(float); lar = np.abs(np.arange(W)-np.mean(np.nonzero(m)[1]))/max(1, np.ptp(np.nonzero(m)[1])/2)
    po = np.repeat(np.random.default_rng(seed).random(W//5+2), 5)[:W]; fin = bas+prof*(1.15-lar*.6)*(.55+po*.75); r = np.random.default_rng(seed+3); P_ = r.random((700, 2))*[W/9, H/7]; dd, ii = cKDTree(P_).query(np.dstack([X/9, Y/7]).reshape(-1, 2), k=2); j = (dd[:, 1]-dd[:, 0]).reshape(H, W) < .16; cel = ii[:, 0].reshape(H, W)
    ro = pal(roc); fal = np.zeros((H, W), bool)
    for x in range(W):
        if bas[x] > 0: 
            col = np.nonzero(m[:, x])[0]; y1 = int(min(H, fin[x])); fal[col[0]:y1, x] = 1
    fal &= ~m; h_ = (Y-bas[None])/np.maximum(1, (fin-bas)[None]); k = np.clip(3.4-h_*3.6+(r.random(700)[cel]-.5)*1.7, 0, len(ro)-1).astype(int); im[fal] = ro[k][fal]; hautp = np.roll(cel, 2, 0) != cel; im[fal & hautp & (h_ < .55)] = ro[np.clip(k+1, 0, len(ro)-1)][fal & hautp & (h_ < .55)]; im[fal & j] = hx(roc_ligne := '#2c2444'); br = fal & (h_ > .62) & ((X+Y) % 2 == 0); im[br] = hx('#6c8cd0'); e = fal & ~nd.binary_erosion(fal | m); im[e] = hx('#34305c')
    g = pal(herbe_); n = bruit(W, H, (40, 26), seed+5, 3); im[m] = g[np.clip((n-.28)*len(g)*1.9, 0, len(g)-.01).astype(int)][m]; r2 = rd(seed); ys, xs = np.nonzero(nd.binary_erosion(m, iterations=7))
    for _ in range(len(ys)//140): q = r2.randrange(len(ys)); y, x = ys[q], xs[q]; im[y, x:x+2] = g[-1]; im[y+1, x+1] = g[0]
    d = nd.distance_transform_edt(m); dn = dec(m, -4, 0); im[m & (d <= 5) & ~dn] = hx('#7c5030'); im[m & (d <= 2.2)] = hx('#5c3828'); im[m & (d > 2.2) & (d <= 3.4) & dn] = g[-1]; im[m & (d < 1.2)] = hx('#2c1c28'); return m
def chemin(im, m, pts, w=9, c=('#c89c60', '#b08048', '#e0bc80')):
    t = tube(courbe(*pts), w); b = nd.map_coordinates(t.astype(float), [Y+(bruit(W, H, (7, 7), 1)-.5)*5, X+(bruit(W, H, (7, 7), 2)-.5)*5], order=1) > .5; b &= m; im[b] = hx(c[0]); im[b & ~nd.binary_erosion(b, iterations=1)] = hx(c[1]); touches(im, nd.binary_erosion(b, iterations=2), c[2], int(b.sum()/50), 3, (2, 5))
def arbre(s, x, y, r=9, c=('#3c8c44', '#246038', '#6cbc54')):
    s.ombre(x+3, r+1, 4, y+1, '#1c3c30', .4); s.r(x-1, y-5, x+2, y, '#8c5834'); s.p(rond(x, y-r-2, r, r*1.05), c[0], c[1], c[2], 4, 2, 1); [s.rect(x+a, y-r+b, x+a+2, y-r+b+1, c[2]) for a, b in ((-4,-5),(1,-7),(-2,-1),(3,-3))]
def cerisier(s, x, y, r=9): arbre(s, x, y, r, ('#f08cb0', '#c05c8c', '#ffc4d4'))
def escale(s, x, y, n, etat, f=0):
    """Une escale : plateforme de bois ronde ; lanterne allumée si le niveau est fait, drapeau qui saute s'il est à faire."""
    s.ombre(x+2, 16, 7, y+4, '#1c3c30', .45); s.p(rond(x, y+3, 15, 9), '#7c5030', None, None, 2, 1, 1); s.p(rond(x, y, 15, 9), '#d8a864' if etat != 'ferme' else '#8c8890', '#b07c44' if etat != 'ferme' else '#6c6878', '#f4d49c' if etat != 'ferme' else '#b0acb4', 2, 1, 1); [s.l([(x-12, y+q), (x+12, y+q)], 1, '#a87040' if etat != 'ferme' else '#706c7c') for q in (-3, 2)]
    if etat == 'fait': s.r(x-1, y-16, x+1, y-1, '#5c3828'); s.plat(rond(x, y-19, 8), '#fff0a0'); s.p(rond(x, y-19, 5.5), '#ffd040', '#f09c20', '#fffbe0', 2, 1, 1)
    elif etat == 'neuf': b = (0, 1, 3, 4, 3, 1, 0, 0)[f % 8]; s.r(x-1, y-26-b, x+1, y-2-b, '#f0e4c8'); s.p([(x+1, y-26-b), (x+16, y-22-b+(f//2 % 2)), (x+1, y-15-b)], '#e04c60', '#b03048', None, 2, 1, 1)
    else: s.r(x-3, y-9, x+4, y-2, '#5c5868'); s.l(rond(x+.5, y-10, 3), 1.2, NOIR)
def maison(s, x, y, toit, mur='#ecd8b0'):
    s.ombre(x+4, 20, 5, y+1, '#1c3c30', .4); s.r(x-13, y-15, x+13, y, mur); s.rect(x+6, y-15, x+13, y, '#c8a880'); s.r(x-3, y-9, x+3, y, '#6c4030'); s.r(x+7, y-10, x+11, y-6, '#7cc8e0'); s.r(x-11, y-10, x-7, y-6, '#7cc8e0'); s.p([(x-17, y-13), (x-10, y-27), (x+10, y-27), (x+17, y-13)], toit[0], toit[1], toit[2], 3, 1, 1); [s.l([(x-14+q, y-15-abs(q % 4)), (x-10+q*.75, y-26)], 1, toit[1]) for q in range(4, 28, 6)]
def moulin(s, x, y, a):
    s.ombre(x+5, 18, 5, y+1, '#1c3c30', .4); s.p([(x-11, y), (x-7, y-34), (x+7, y-34), (x+11, y)], '#ecd8b0', '#c0a078', '#fff4d8', 4, 2, 1); s.p([(x-10, y-32), (x, y-46), (x+10, y-32)], '#d84c5c', '#a03048', None, 3, 1, 1); s.r(x-3, y-9, x+3, y, '#6c4030')
    for k in range(4): b = a+k*math.pi/2; c, d = math.cos(b), math.sin(b); f = lambda q, e: (x+c*q-d*e, y-32+d*q+c*e); s.plat([f(6, -1), f(26, -1), f(26, 7), f(6, 6)], NOIR); s.plat([f(7, 0), f(25, 0), f(25, 6), f(7, 5)], '#f8f0dc'); s.l([f(0, 0), f(26, 0)], 1.4, '#7c5030')
    s.p(rond(x, y-32, 3), '#f0c040', None, None, 1, 1, 1)
def ble(s, x0, y0, x1, y1): s.r(x0, y0, x1, y1, '#8c5c2c'); [(s.rect(x, y, x+3, y+5, '#e8b83c'), s.rect(x, y, x+2, y+1, '#ffe07c'), s.rect(x+1, y+5, x+2, y+7, '#b07c28')) for y in range(y0+2, y1-6, 8) for x in range(x0+2, x1-3, 5)]
def ballon(s, x, y, c1='#f0ece0', c2='#d84c64', lab=None):
    s.p(tb([(x-6, y+18), (x+6, y+18)], 3), '#7c5030', t=1); s.l([(x-9, y+4), (x-5, y+17)], 1, NOIR); s.l([(x+9, y+4), (x+5, y+17)], 1, NOIR); s.p(forme((x-16, y-8), (x-11, y-24), (x, y-29), (x+11, y-24), (x+16, y-8), (x+7, y+7), (x-7, y+7)), c1, '#c0b8b8', None, 4, 1, 1); s.p(forme((x-7, y-8), (x-5, y-24), (x, y-28), (x+5, y-24), (x+7, y-8), (x+3, y+6), (x-3, y+6)), c2, None, None, 2, 1, 0); s.r(x-7, y+17, x+7, y+25, '#b07c44'); s.rect(x-7, y+19, x+7, y+20, '#7c5030')
def cable(im, s, a, b, i, nn=3, creux=16):
    """Deux câbles et des nacelles qui glissent dessus."""
    L = courbe(a, ((a[0]+b[0])/2, (a[1]+b[1])/2+creux), b, n=40)
    for d in (0, 7): s.l([(x, y+d) for x, y in L], 1.3, '#3c2c34')
    for k in range(nn):
        q = ((i/16+k)/nn) % 1; x, y = L[int(q*(len(L)-1))]; s.l([(x, y), (x, y+7)], 1, NOIR); s.r(x-5, y+7, x+5, y+14, '#b07c44'); s.rect(x-5, y+7, x+5, y+9, '#e0b070')
def pylone(s, x, y): s.ombre(x+3, 10, 4, y+1, '#1c3c30', .4); s.l([(x-7, y), (x-2, y-24)], 2, '#8c5834', 1); s.l([(x+7, y), (x+2, y-24)], 2, '#8c5834', 1); s.l([(x-5, y-9), (x+5, y-9)], 1.6, '#8c5834', 1); s.p(rond(x, y-25, 6, 4), '#8c98a8', '#5c6880', '#c8d4dc', 2, 1, 1)
def dirigeable(s, x, y):
    s.p(forme((x-34, y), (x-22, y-13), (x+6, y-15), (x+30, y-6), (x+35, y), (x+30, y+6), (x+6, y+13), (x-22, y+11)), '#f0dcc0', '#c89c88', '#fffbe8', 7, 2, 1); [s.l(courbe((x-32, y+q*.3), (x, y+q), (x+33, y+q*.3)), 1, '#c08878') for q in (-7, 0, 7)]
    s.p([(x-26, y-6), (x-44, y-17), (x-40, y), (x-44, y+14), (x-26, y+5)], '#d84c5c', '#a03048', '#f07c80', 3, 1, 1); s.p([(x-14, y+15), (x+16, y+15), (x+11, y+24), (x-10, y+24)], '#b07c44', '#7c5030', '#e0b070', 3, 1, 1); [s.rect(x-8+k*6, y+18, x-5+k*6, y+20, '#ffe07c') for k in range(4)]
def mini_boss():
    import iles_boss as B; s = B.baronne(4); a = (s.a >= .9).astype(float); ys, xs = np.nonzero(a[:319]); y0, y1, x0, x1 = ys.min(), 319, xs.min(), xs.max()+1; h = 74; w = int((x1-x0)*h/(y1-y0)); q = lambda m: np.asarray(Image.fromarray((m*255).astype(np.uint8)).resize((w, h), Image.LANCZOS)).astype(float)/255
    A = q(a[y0:y1, x0:x1]); C = np.dstack([q(s.im[y0:y1, x0:x1, c]*a[y0:y1, x0:x1]) for c in range(3)])/np.maximum(A, .05)[..., None]; return np.round(C*14)/14, A > .5
def fond(cache={}):
    im = np.zeros((H, W, 3)); mer(im)
    m2 = ile(im, [(356,70),(420,30),(520,26),(612,50),(690,120),(650,230),(560,276),(450,262),(374,190)], 'a0ac48 acb850 b8c258 c8cc68', '4c4468 6c5470 90685c b48c60 d0ac78', 12, 58)
    m1 = ile(im, [(26,70),(90,34),(190,28),(284,52),(316,130),(296,214),(224,264),(110,272),(36,218),(14,140)], '4c9850 54a450 60b054 74bc5c', '443c64 60506c 846050 a88058 c8a470', 7, 62)
    for p in (((70,214),(76,160),(92,110)), ((92,110),(140,92),(186,100)), ((186,100),(214,140),(190,186)), ((190,186),(150,206),(128,226)), ((190,186),(236,196),(262,186)), ((262,186),(290,150),(262,96))): chemin(im, m1, p)
    for p in (((400,146),(440,150),(462,196)), ((462,196),(520,220),(560,192)), ((560,192),(590,140),(552,98)), ((552,98),(500,86),(454,92))): chemin(im, m2, p)
    # étang et cascade
    e = m1 & (nd.map_coordinates(masque(rond(140, 152, 30, 17)).astype(float), [Y+(bruit(W, H, (9, 9), 4)-.5)*10, X], order=1) > .5); im[nd.binary_dilation(e, iterations=2)] = hx('#c8b070'); im[e] = hx('#2c70c0'); im[e & ~dec(e, 4, 0)] = hx('#1c4c94'); im[e & ~dec(e, -3, 0)] = hx('#58b0e8'); touches(im, e, '#8cd4f4', 12, 4, (3, 8))
    ri = tube(courbe((126,160),(108,184),(106,216),(98,250),(98,284)), 9) & m1; im[nd.binary_dilation(ri, iterations=1) & m1 & ~e] = hx('#c8b070'); im[ri] = hx('#2c70c0'); im[ri & ~dec(ri, 0, 2)] = hx('#58b0e8')
    s = T()
    for x, y, r in ((44,120,9),(56,132,8),(120,66,9),(136,60,10),(222,70,9),(238,78,8),(286,120,8),(50,196,8),(74,240,8),(232,238,9),(250,230,8),(172,60,7),(38,170,8)): arbre(s, x, y, r)
    cerisier(s, 104, 166, 10); cerisier(s, 212, 160, 9); maison(s, 154, 128, ('#d84c5c', '#a03048', '#f07c80')); maison(s, 226, 116, ('#3c7cc4', '#28589c', '#6ca8e0'))
    caisse(s, 58, 92, 22, 16, 'x', c='#c88c4c'); caisse(s, 40, 98, 22, 16, 'y', c='#c88c4c')
    ble(s, 484, 118, 532, 160); ble(s, 596, 96, 632, 138); ble(s, 398, 196, 438, 228)
    for x, y, r in ((404,82,8),(418,74,9),(510,52,8),(600,70,8),(618,196,9),(500,244,8),(516,250,8),(384,120,8)): arbre(s, x, y, r, ('#c4902c', '#8c5c24', '#ecc458'))
    s.sur(im); return im
def scene(i, cache={}):
    if 'f' not in cache: cache['f'] = fond(); cache['b'] = mini_boss()
    im = cache['f'].copy(); s = T(); a = i*T2/16/4
    dirigeable(s, 336+math.sin(T2*i/16)*5, 282+math.sin(T2*i/16+1)*2); escale(s, 70, 214, 1, 'fait'); escale(s, 92, 110, 2, 'fait'); escale(s, 186, 100, 3, 'neuf', i); escale(s, 190, 186, 4, 'ferme')
    for y in range(262, 346):
        for x in range(93, 104):
            if (x-98.5)**2 < 30-(y > 325)*8 and not (y > 316 and (x+y) % 2) : c = '#eaf8ff' if (y*3-i*12*3+x*x*7) % 48 < 15 else '#7cc8f0' if x % 4 else '#3c8cd4'; s.rect(x, y, x+1, y+1, c)
    ballon(s, 128, 206+math.sin(T2*i/16)*1.6); etiq(s, 128, 240, 'Pépin', '#f0e4c8')
    moulin(s, 454, 90, a); moulin(s, 584, 172, -a+.5); moulin(s, 424, 130, a+.9); escale(s, 462, 196, 1, 'ferme'); escale(s, 552, 98, 3, 'ferme'); escale(s, 560, 200, 2, 'ferme')
    C, A = cache['b']; h, w = A.shape; y0, x0 = 196-h, 262-w//2; s.ombre(262, 32, 6, 194, '#1c3c30', .45); s.im[y0:y0+h, x0:x0+w][A] = C[A]; s.a[y0:y0+h, x0:x0+w][A] = 1
    pylone(s, 292, 92); pylone(s, 392, 156); cable(im, s, (292, 66), (392, 130), i, 2, 14); cable(im, s, (640, 40), (560, -8), i, 1, 4); duo(s, 176, 96, i); s.sur(im)
    # bancs de brume au premier plan : les escales pas encore atteintes
    for x, y, w in ((60, 356, 130), (250, 372, 150), (470, 366, 160), (620, 350, 90)): cumulus(im, (x+i*.0), y, w, 46, x, ('#f4f8fc', '#c4dcf4', '#a4c8ec'))
    fenetre(im, 14, 14, 176, 50, CL, li='#d0c0a4'); R(im, 14, 14, 62, 47, '#d84c64'); texte(im, 38, 16, 'ZONE 1', CL, ancre='m'); texte(im, 38, 30, '+300 M', '#ffe07c', ancre='m'); texte(im, 70, 16, 'Îlots des', NOIR, 'titre'); texte(im, 70, 30, 'Variables', NOIR, 'titre')
    fenetre(im, 170, 324, 470, 348, '#2c2434'); R(im, 170, 324, 206, 348, '#f8d048'); texte(im, 188, 329, '1-3', NOIR, 'titre', ancre='m'); texte(im, 216, 329, 'Les types', CL, 'titre'); texte(im, 460, 329, 'ENTRÉE : atterrir', '#7cdcd4', ancre='r')
    fenetre(im, 540, 14, 626, 32, '#2c2434'); texte(im, 618, 16, '30 octets', '#f8d048', ancre='r'); return im
