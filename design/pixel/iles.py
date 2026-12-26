"""Cartouche JavaScript : trois écrans d'essai. Doloc Town pour les décors, les personnages et les bugs (aplats, contour prune),
Clockwork Ambrosia pour les boss (métal brillant cerclé d'or), Cloudwright pour la carte (îles volantes, câbles, mer de nuages).
Règle : le contour, c'est le nom ; la couleur, c'est la valeur. Usage : iles.py pie|nuage|boss|carte sortie.png [images du .gif]"""
from decors_py import *
from scipy.spatial import cKDTree
NOIR = '#2a2030'; NB = '#141022'
def dec(m, dy, dx):
    """Décale un masque sans qu'il réapparaisse de l'autre côté."""
    o = np.zeros_like(m); h, w = m.shape; o[max(0, dy):h+min(0, dy), max(0, dx):w+min(0, dx)] = m[max(0, -dy):h+min(0, -dy), max(0, -dx):w+min(0, -dx)]; return o
class T(Dessin):
    def p(s, p, c, o=None, h=None, k=4, kh=2, t=2, noir=NOIR):
        """Pièce en aplat : une ombre en bas à droite, un liseré clair en haut à gauche, un contour prune de t pixels."""
        m, S, _, _ = s._g(p); m = np.pad(m, 3)
        def f(z, col): z = z[3:-3, 3:-3]; s.im[S][z] = hx(col); s.a[S][z] = 1
        f(m, c)
        if h: f(m & ~dec(m, kh+t, kh+t), h)
        if o: f(m & ~dec(m, -k-t, -k-t), o)
        if t: f(m & ~nd.binary_erosion(m, iterations=t), noir)
        return m
    def l(s, pts, w, c, t=0):
        if t: s.plat(tb(pts, w+2*t), NOIR)
        s.plat(tb(pts, w), c)
    def r(s, x0, y0, x1, y1, c, t=1, noir=NOIR):
        if t: s.rect(x0-t, y0-t, x1+t, y1+t, noir)
        s.rect(x0, y0, x1, y1, c)
    def sur(s, im): m = s.a > 0; a = s.a[..., None]; im[m] = (im*(1-a)+s.im*a)[m]
def etiq(s, x, y, t, fond='#f0e4c8', col=NOIR, k=1, m=3):
    w = len(t)*7*k/2+m-.5*k; h = 5*k+m; s.r(int(x-w), int(y-h), int(x+w), int(y+h), fond, 1); s.lettre(x, y+(.5 if k == 1 else 0), t, col, k)
# ------------------------------------------------------------------ personnages
HERO = ["...kkkkk....", "..kbbbbbk...", ".kbbbbbbbk..", ".kyywyywk...", ".kbffffkk...", "..kfkfkfk...", "..kffffk....", "rrrrrrrk....", ".rkjjjjkk...", "r.kjjljjkfk.", "..kjjljjkkk.", "..kjjljjk...", "..kkkkkkk...", "..knnknnk...", "..knk.knk...", "..kkk.kkk..."]
HP = dict(k=NOIR, b='#8c5c34', y='#d8a038', w='#a8e8f0', f='#f0c098', r='#e04c60', j='#b87840', l='#f0e0b8', n='#4c5880')
OWL = ["k.......k", "ko.....ok", "kooooooook"[:9], "kyykokyyk", "kykyoykyk"[:9], "kyyogoyyk", ".koooook.", "kdoccodk."[:9], "kdocccodk", ".kooook..", "..g..g..."]
OP = dict(k=NOIR, o='#c08848', y='#fff0b0', g='#f0a020', d='#8c5c34', c='#f0d8a0')
def duo(s, x, y, i=0):
    b = 1 if i % 8 in (3, 4) else 0; s.sprite(x, y-16+0, HERO, HP); s.sprite(x+20, y-13-b, OWL, OP)
# ------------------------------------------------------------------ décor (Doloc Town) : Îlots des Variables
def cumulus(im, x, y, w, h, seed, c=('#c4c8c0', '#a8c4c8', '#8cb8c0')):
    """Gros nuage posé, bord découpé en escaliers, ombre bleutée en plaques."""
    r = rd(seed); bl = [(x+r.uniform(-.5, .5)*w*(1-j/22), y-j/18*h, r.uniform(.1, .2)*w) for j in range(18)]; m = np.zeros((H, W), bool); o = m.copy()
    yy, xx = (Y//3)*3+1, (X//3)*3+1
    for a, b, q in bl: d = np.hypot(xx-a, (yy-b)*1.15); m |= d < q; o |= (np.hypot(xx-a-q*.3, (yy-b-q*.35)*1.15) < q*.72)
    m &= Y < y+h*.12; o2 = m & ~dec(m, -9, -6) | (m & o & (bruit(W, H, (22, 14), seed, 2) > .56)); im[m] = hx(c[0]); im[o2 & m] = hx(c[1]); im[m & (Y > y-h*.02+bruit(W, H, (16, 6), seed+1)*14)] = hx(c[2])
def herbe(s, x0, x1, y, seed, c=('#98b010', '#b4cc1c', '#687c14'), haut=8, pend=10):
    """Herbe citron en lames obliques, qui déborde de la terre."""
    r = rd(seed); x = x0
    while x < x1:
        n = r.randint(14, 40)
        for u in range(x, min(x1, x+n), 3):
            a = r.randint(3, haut); b = r.randint(3, pend); s.plat(tb([(u, y+b*.6), (u+a*.45, y-a)], 4, 2), NOIR)
        for u in range(x, min(x1, x+n), 3):
            a = r.randint(2, haut-1); b = r.randint(2, pend); s.plat(tb([(u-1, y+b*.6), (u+a*.45, y-a)], 3, 1), c[r.choice((0, 0, 1))]); 
            if r.random() < .35: s.rect(u, y+4, u+2, y+5+b, c[2])
        x += n+r.randint(3, 14)
def tole(s, x0, y0, x1, y1, c, o, h, seed, pas=6, rouille=9):
    """Tôle ondulée avec ses coulures de rouille."""
    s.r(x0, y0, x1, y1, c, 1); r = rd(seed)
    for x in range(int(x0)+2, int(x1)-1, pas): s.rect(x, y0, x+1, y1, o); s.rect(x+1, y0, x+2, y1, h)
    for _ in range(rouille): x = r.randrange(int(x0), int(x1)-6); L = r.randint(3, 12); v = r.choice((y0, y0, y1-L)); s.rect(x, v, x+r.randint(2, 6), v+L, r.choice(('#a86434', '#8c4c30', '#c88848')))
def caisse(s, x, y, w, h, t, vide_=False, c='#b88c54', col=NOIR):
    if vide_:
        for q, cc in ((0, '#f0e4c8'), (1, '#f0e4c8')): vide(s, x+q, y-h+q, x+w-q, y-q, cc, 1, 3)
    else:
        s.r(x, y-h, x+w, y, c); [s.rect(x, y-h+v, x+w, y-h+v+1, '#8c6438') for v in range(7, h, 7)]; s.rect(x, y-h, x+w, y-h+2, '#dcb478'); s.rect(x, y-h, x+3, y, '#dcb478'); s.rect(x+w-3, y-h, x+w, y, '#8c6438')
    etiq(s, x+w/2, y-h/2, t, '#f0e4c8', col)
def ile_loin(im, x, y, w, c, o, seed):
    b = bruit(W, 1, (9, 1), seed, 2)[0]; u = np.abs(np.arange(W)-x)/w; bas = y+np.where(u < 1, (1-u**1.4)*w*.62+(b-.5)*w*.36*(1-u), -9); haut = y-np.where(u < 1, (1-u**2)*w*.12+(b-.5)*5, 0)
    m = (Y > haut) & (Y < bas); im[m] = hx(c); im[m & (X > x+w*.1+(bruit(W, H, (8, 8), seed)-.5)*w*.6)] = hx(o)
def decor_ilots(f=0, d=0, n=6):
    """f : image de l'animation (moulin lointain, manche à air) ; d : le sol descend de d pixels (sol du jeu : 331)."""
    im = np.zeros((H, W, 3)); c = pal('4c8c9c 5498a4 5ca4ac 68b0b4 78bcbc 8cc8c4 a4d4cc'); im[:] = c[np.clip((Y+(bruit(W, H, (200, 6), 3, 2)-.5)*16)/250*7, 0, 6.99).astype(int)]
    ile_loin(im, 548, 190, 90, '#84c8bc', '#74bcb4', 4); R(im, 520, 132, 526, 184, '#84c8bc'); [F(im, tube([(523+math.cos(b)*17, 143+math.sin(b)*17), (523-math.cos(b)*17, 143-math.sin(b)*17)], 4), '#84c8bc') for b in (.7+f*math.pi/2/n, .7+(f/n+1)*math.pi/2)]
    ile_loin(im, 330, 120, 40, '#84c4c0', '#78b8b8', 6); e = d//2; cumulus(im, 214, 250+e, 200, 150, 5); cumulus(im, 30, 262+e, 160, 90, 8); cumulus(im, 470, 268+e, 260, 110, 11)
    ile_loin(im, 420, 226, 62, '#6cb0a8', '#5c9c9c', 9); R(im, 396, 186, 420, 220, '#6cb0a8'); F(im, [(392,188),(408,172),(424,188)], '#5c9c9c'); R(im, 430, 196, 434, 222, '#6cb0a8')
    s = T(); so = 300
    # terre prune, croûte de pierres, bord cassé à droite
    b = bruit(W, 1, (14, 1), 12, 2)[0]; bord = 600+(bruit(1, H, (1, 12), 5, 2)[:, 0]-.5)*30-np.maximum(0, np.arange(H)-so)*.9
    m = (Y > so) & (X < bord[:, None]); s.im[m] = hx('#322838'); s.a[m] = 1; s.im[m & (X > bord[:, None]-16)] = hx('#4c5c54'); g = m & (bruit(W, H, (40, 16), 7, 2) > .62) & (Y > so+22); s.im[g] = hx('#3c3244')
    s.im[m & (Y < so+13)] = hx('#a06858'); r = rd(4); x = 0
    while x < 600: w = r.randint(14, 38); s.im[so+1:so+12, x:x+w][:, :] = hx(r.choice(('#a06858', '#905c50', '#b87c60', '#a06858'))); s.plat(tb([(x+4, so), (x, so+13)], 1.2), '#5c3c40'); x += w
    s.rect(0, so+12, 600, so+14, NOIR); s.im[so, :598] = hx('#d09c74')
    for x, y, w in ((70,318,22),(94,319,14),(84,329,16),(250,318,18),(236,328,14),(420,318,24),(446,319,12),(430,330,16)): s.r(x, y, x+w, y+7, '#905c50')
    # cabane en tôle bleue
    tole(s, -4, 216, 74, so, '#3474c4', '#28589c', '#5c98dc', 3); s.r(18, 248, 44, so, '#4c3c40'); s.rect(18, 248, 21, so, '#6c5450'); s.r(36, 272, 39, 276, '#f0c040', 0)
    s.r(52, 236, 68, 252, '#f0dc90'); s.rect(59, 236, 61, 252, NOIR); s.rect(52, 243, 68, 245, NOIR)
    s.p([(-8,216),(-8,202),(76,206),(88,218),(-8,220)], '#c8b898', '#a08c74', '#e8dcc0', 4, 1, 1); [s.l([(x, 204), (x+3, 217)], 1, '#8c7864') for x in range(6, 80, 12)]
    s.r(14, 160, 44, 200, '#c0b8a0'); s.rect(36, 160, 44, 200, '#98907c'); s.rect(14, 160, 19, 200, '#dcd8c4'); [s.rect(14, y, 44, y+1, NOIR) for y in (170, 190)]; s.p([(10,160),(29,148),(48,160)], '#8c8478', '#6c6460', None, 3, 1, 1); s.l([(20,200),(20,204)], 3, NOIR); s.l([(39,200),(39,204)], 3, NOIR); etiq(s, 29, 180, 'let', '#e04c60', '#fff4dc')
    # poteau, corde à linge
    s.r(306, 196, 312, so, '#a87c50'); s.rect(310, 196, 312, so, '#7c5840'); s.r(296, 206, 322, 210, '#a87c50')
    c1 = courbe((76,210),(130,226),(200,228),(306,208)); s.l(c1, 1.2, NOIR)
    # caisses étiquetées : une variable est une boîte avec un nom
    caisse(s, 252, so, 34, 26, 'nom'); caisse(s, 288, so, 34, 26, 'age', c='#a8844c'); caisse(s, 270, so-28, 32, 24, 'x', True)
    s.p([(336,so),(332,284),(338,272),(350,270),(360,280),(362,so)], '#7c8488', '#5c6470', '#a0a8a4', 5, 1, 1)
    herbe(s, 72, 128, so, 5); herbe(s, 326, 372, so, 6); herbe(s, 440, 500, so, 9); herbe(s, 540, 592, so, 10)
    # manche à air, au bout du poteau
    for k in range(4): x = 312+k*9; y = 200+k*(1.5+k*.5)+math.sin(T2*f/n-k*.9)*k*.8; s.p([(618-x,y-5+k*.6),(609-x,y-4+k*.6+k*.8),(609-x,y+4-k*.4+k*.8),(618-x,y+5-k*.5)], '#e04c60' if k % 2 == 0 else '#f0e4c8', None, None, 2, 1, 1)
    if d: s.im[d:], s.a[d:] = s.im[:-d].copy(), s.a[:-d].copy(); s.a[:d] = 0
    s.sur(im)
    v = T(); herbe(v, -4, 60, 362, 14, ('#5c7014', '#748c18', '#48580f'), 16, 6); herbe(v, 560, 644, 364, 15, ('#5c7014', '#748c18', '#48580f'), 18, 6); v.sur(im); return im
# ------------------------------------------------------------------ bugs (Doloc Town)
def pie(i, n=16):
    """La Pie Concaténeuse : elle colle le texte "1" et le nombre 1, et obtient "11"."""
    s = T(); t = i % n; so = 300; col = 6 <= t <= 12; hop = 2 if t in (6, 7) else 0; u = math.sin(T2*i/n)*2; cx = 0
    s.ombre(170, 66, 5, so+2, NOIR, .45)
    # caisse perchoir, pot de colle
    caisse(s, 128, so, 62, 30, 'colle', c='#c88c4c')
    s.l([(141, 258), (134, 238)], 3, '#a87c50', 1); s.r(130, 250, 150, 268, '#f0c848', 1); s.rect(144, 250, 150, 268, '#c88c20'); s.rect(132, 252, 134, 264, '#fff0a0'); s.r(128, 247, 152, 251, '#f0ece0', 1); s.p(forme((131,250),(138,250),(137,260),(133,262)), '#e8b820', None, None, 1, 1, 1)
    y = -hop
    q = tf(136, 226+y, u*.8); s.p(q((-4,-12),(-84,30),(-92,44),(-74,50),(10,16)), '#2c4a7c', '#20345c', '#4c84c4', 6, 3); s.l(q((-8,2),(-74,38)), 2, '#5cb4c8'); s.l(q((0,8),(-70,45)), 1.5, '#20345c')
    for x in (160, 178): s.l([(x, 244+y), (x+2, 268)], 3, '#f09c30', 1); s.l([(x-6, 269), (x+10, 269)], 3, '#f09c30', 1)
    s.p(forme((116,214+y),(130,180+y),(164,164+y),(198,170+y),(210,200+y),(200,234+y),(166,252+y),(132,244+y)), '#3c4468', '#2c3050', '#5c6c9c', 7, 3)
    s.p(forme((150,232+y),(170,200+y),(200,190+y),(207,206+y),(198,232+y),(168,249+y)), '#f0ece0', '#b8bccc', None, 6, 1, 0)
    a = -26 if t in (5, 6) else -10 if t in (4, 7) else 0; w = tf(158, 190+y, a)
    s.p(w((8,-8),(-30,-10),(-52,18),(-64,46),(-40,44),(-34,52),(-18,40),(-8,46),(6,26),(14,8)), '#3488cc', '#2460a0', '#74ccec', 6, 3); [s.l(w((-22+k*10, 8+k*2), (-46+k*13, 40-k*2)), 1.5, '#205088') for k in range(3)]; s.p(w((2,-6),(-20,-7),(-26,8),(-4,14),(8,6)), '#f0ece0', '#b8bccc', None, 3, 1, 0)
    h = 3 if t in (5, 6) else 0; hx_ = 198+h; hy = 148+y+h
    s.p(forme((hx_-26,hy+14),(hx_-24,hy-12),(hx_-2,hy-26),(hx_+20,hy-14),(hx_+24,hy+8),(hx_+4,hy+24)), '#3c4468', '#2c3050', '#5c6c9c', 6, 3); s.p([(hx_-18,hy-18),(hx_-32,hy-34),(hx_-10,hy-28),(hx_-12,hy-42),(hx_+2,hy-24)], '#3c4468', None, None, 2, 1, 2)
    o = 5 if t in (4, 5, 13, 14) else 0; s.p([(hx_+17,hy+4),(hx_+46,hy+8+o),(hx_+20,hy+14+o)], '#c87810', None, None, 2, 1); s.p([(hx_+16,hy-10),(hx_+34,hy-6),(hx_+50,hy+6),(hx_+18,hy+7)], '#f0a828', '#c87810', '#ffd868', 3, 1)
    s.oeil(hx_+6, hy-6, 8, 2.5, 1, t == 15, noir=NOIR); s.l([(hx_-6,hy-18),(hx_+15,hy-12)], 3, NOIR)
    # les deux valeurs : le texte a ses guillemets, le nombre non
    ec = [40, 40, 34, 24, 12, 3, 0, 0, 0, 0, 0, 0, 0, 6, 20, 34][t]; yy = 208; xa = 262
    def tuile_(x, tx, f, cc, r=0): w_ = len(tx)*7+5; s.r(int(x-w_), yy-15, int(x+w_), yy+15, f, 2); s.rect(int(x-w_), yy-15, int(x+w_), yy-12, '#fff8e8'); s.rect(int(x-w_), yy+11, int(x+w_), yy+15, cc); s.lettre(x, yy, tx, NOIR, 2)
    if col: tuile_(283, '"11"', '#f0c848', '#c88c20'); s.p(forme((278,yy+12),(292,yy+12),(290,yy+22+(t-6)*1.5),(284,yy+26+(t-6)*1.5)), '#e8b820', '#b88410', '#fff0a0', 2, 1, 1)
    else: tuile_(xa, '"1"', '#f0c848', '#c88c20'); tuile_(xa+42+ec*.55, '1', '#7cd0c8', '#3c9490')
    if t in (6, 7): eclat(s, 290, yy-24, 13, '#fffbe8', '#f0c848')
    return s
def nuage_vide(i, n=16):
    """Le Nuage Undefined : let x; sans valeur. Un nom, un contour, rien dedans : on voit le ciel à travers."""
    s = T(); t = i % n; so = 300; u = math.sin(T2*i/n)*4; k = 1+.02*math.sin(T2*i/n*2); s.ombre(168, 52+u, 5, so+2, NOIR, .3); q = tf(168, 186+u, 0, k)
    c = [(-78,18),(-84,-8),(-64,-28),(-46,-34),(-34,-62),(-4,-72),(24,-58),(36,-40),(62,-38),(84,-14),(80,14),(60,32),(24,38),(-10,34),(-46,38)]
    m, S, _, _ = s._g(poly(forme(*q(*c)))); e = m & ~nd.binary_erosion(m, iterations=3); yy, xx = np.nonzero(e); a = np.arctan2(yy+S[0].start-186-u, xx+S[1].start-168); v = ((a/(2*math.pi)*30+i*30/n/3.75) % 1) < .62; z = np.zeros_like(m); z[yy[v], xx[v]] = 1
    vo = m & ((X[S]+Y[S]) % 4 == 0) & (Y[S] % 2 == 0); s.im[S][vo] = hx('#d8ecec'); s.a[S][vo] = .55; g = nd.binary_dilation(z) & ~z; s.im[S][g] = hx('#f0ece0'); s.a[S][g] = 1; s.im[S][z] = hx(NOIR); s.a[S][z] = 1
    # yeux creux, bouche qui cherche ses mots
    for x in (-24, 26): s.plat(rond(*q((x, -8))[0], 13), '#f0ece0'); s.plat(rond(*q((x, -8))[0], 11.5), NOIR); s.plat(rond(*q((x, -8))[0], 8.5), '#78bcbc'); s.plat(rond(*q((x+math.sin(T2*i/n)*3, -7))[0], 2.5), NOIR)
    s.plat(rond(*q((1, 16))[0], 8, 6+(3 if t > 8 else 0)), NOIR); s.plat(rond(*q((1, 16))[0], 5, 3+(3 if t > 8 else 0)), '#78bcbc')
    # l'étiquette : le nom existe, la valeur non
    d = math.sin(T2*(i-3)/n)*5; s.l([(168, 222+u), (168+d, 246+u)], 1.5, NOIR); x, y = 168+d, 262+u; s.r(int(x-30), int(y-14), int(x+30), int(y+14), '#f0c848', 2); s.rect(x-30, y+10, x+30, y+14, '#c88c20'); s.lettre(x, y-1, 'let x', NOIR, 1); 
    if t > 7: L = 'undefined'[:max(1, min(9, (t-7)*2))]; etiq(s, 262, 128-(t-8), L, '#f0ece0', '#6c6078')
    return s
# ------------------------------------------------------------------ interface : plaques claires, la réponse choisie est rose grange
CL = '#f0e8d4'
def fenetre(im, x0, y0, x1, y1, f, b=NOIR, li=None):
    R(im, x0+1, y0-2, x1-1, y1+2, b); R(im, x0-2, y0+1, x1+2, y1-1, b); R(im, x0-1, y0-1, x1+1, y1+1, b); R(im, x0, y0, x1, y1, f)
    if li: R(im, x0, y1-3, x1, y1, li)
    for x in (x0+3, x1-5):
        for y in (y0+3, y1-6): R(im, x, y, x+2, y+2, '#c8b89c' if f == CL else b)
def interface_js(im, code, q, reps, sel, nom, vies, niv='NV 1', pv=9, ton=('#2c2434', '#d84c64')):
    texte(im, 14, 7, 'Benj', CL, 'titre', ombre=NOIR); texte(im, 52, 7, niv, '#f8d048', ombre=NOIR); R(im, 13, 25, 135, 35, NOIR); [R(im, 15+k*10, 27, 23+k*10, 33, '#e04c60' if k < pv else '#5c4c60') for k in range(12)]; texte(im, 140, 22, f'{pv*10}/120', CL, ombre=NOIR)
    texte(im, 626, 7, nom, CL, 'titre', ombre=NOIR, ancre='r'); a, b = vies
    for k in range(b): x = 626-(b-k)*12; R(im, x-1, 25, x+10, 35, NOIR); R(im, x, 26, x+9, 34, '#f8d048' if k < a else '#5c4c60')
    x0, x1 = 364, 624; y = 48; h = 22+len(code)*16+6; fenetre(im, x0, y, x1, y+h, ton[0]); R(im, x0, y, x1, y+17, '#f8d048'); texte(im, x0+10, y+1, 'main.js', NOIR, 'titre')
    for k, ln in enumerate(code):
        x = x0+28; yy = y+20+k*16; texte(im, x0+10, yy, str(k+1), '#887894')
        for t, c in ln: x += texte(im, x, yy, t, c)
    y += h+7; fenetre(im, x0, y, x1, y+24, CL); texte(im, x0+12, y+4, q, NOIR, 'titre'); y += 33
    for k, r in enumerate(reps):
        on = k == sel; a = x0-8 if on else x0+8; fenetre(im, a, y, x1, y+24, ton[1] if on else CL, li='#a43450' if on else '#d0c0a4'); texte(im, a+10, y+3, 'ABCD'[k], CL if on else '#c04058', 'titre'); texte(im, a+28, y+3, r, '#ffffff' if on else NOIR, 'titre' if on else 'mono'); y += 31
K_, BL, FN, ST, NO_ = '#ff8ca0', '#f4ecdc', '#7cdcd4', '#f8d048', '#ffb060'
def combat(i, bug, code, q, reps, sel, nom, vies, cache={}):
    if 'f' not in cache: cache['f'] = decor_ilots()
    im = cache['f'].copy(); s = bug(i); duo(s, 208, 306, i); s.sur(im)
    for k in range(7): r = rd(k+3); x = (r.randrange(W)+i*3) % W; y = r.randrange(60, 280)+int(math.sin(i/3+k)*3); R(im, x, y, x+3, y+1, '#d8e84c'); R(im, x+1, y+1, x+3, y+2, '#98b010')
    interface_js(im, code, q, reps, sel, nom, vies); return im
def scene_pie(i): return combat(i, pie, [[('let', K_), (' a = ', BL), ('"1"', ST), (';', BL)], [('console', FN), ('.', BL), ('log', FN), ('(a + ', BL), ('1', NO_), (');', BL)]], 'Qu’affiche ce programme ?', ['2', '11', 'NaN', 'TypeError'], 1, 'Pie Concaténeuse', (2, 3))
def scene_nuage(i): return combat(i, nuage_vide, [[('let', K_), (' x;', BL)], [('console', FN), ('.', BL), ('log', FN), ('(x);', BL)]], 'Qu’affiche ce programme ?', ['null', '0', 'undefined', 'ReferenceError'], 2, 'Nuage Undefined', (1, 3))
if __name__ == '__main__':
    import iles_boss, iles_carte
    S_ = dict(pie=(scene_pie, 16, 110), nuage=(scene_nuage, 16, 110), boss=(iles_boss.scene, 16, 110), carte=(iles_carte.scene, 16, 120))
    f, n, ms = S_[sys.argv[1]]; p = sys.argv[2]
    if len(sys.argv) > 3:
        from concurrent.futures import ProcessPoolExecutor
        with ProcessPoolExecutor(4) as ex: fr = [Image.fromarray((np.clip(a, 0, 1)*255).astype('uint8')) for a in ex.map(f, range(n))]
        pa = Image.new('RGB', (W, H*4)); [pa.paste(fr[k*n//4], (0, k*H)) for k in range(4)]; pa = pa.quantize(255, dither=0); fr = [a.quantize(palette=pa, dither=0).resize((W*2, H*2), Image.NEAREST) for a in fr]
        fr[0].save(p.replace('.png', '.gif'), save_all=True, append_images=fr[1:], duration=ms, loop=0)
    else: sauver(f(int(os.environ.get('I', 7))), p)
