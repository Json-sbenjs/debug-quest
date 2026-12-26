"""Écrans communs : le Royaume au-dessus de l'eau, les Abysses en dessous ; cartouches, logo, icônes."""
from planche import *
import sprites_cpp as K, sprites_c as A
def gros(t, k):
    f = police('mono', 11); im = Image.new('1', (len(t)*8+4, 20)); d = ImageDraw.Draw(im); d.fontmode = '1'; d.text((1, 0), t, fill=1, font=f); a = np.asarray(im); a = a | np.roll(a, 1, 1) if False else a; ys, xs = np.nonzero(a); a = a[ys.min():ys.max()+1, xs.min():xs.max()+1]; z = np.zeros((H, W), bool); b = np.kron(a, np.ones((k, k), bool)); z[20:20+b.shape[0], 20:20+b.shape[1]] = b; return z
def logo():
    """DEBUG en facettes pleines, QUEST en tube de lumière."""
    im = toile(); a = gros('DEBUG', 8)
    for j in range(7, 0, -1): im[np.roll(a, (j, j), (0, 1))] = hx(P['nuit'] if j > 5 else P['mag'])
    im[a] = hx(P['or_']); v = (X+Y*1.4); im[a & (v % 62 > 34)] = hx(P['corail']); im[a & (v % 62 > 54)] = hx(P['rouge']); e = a & ~np.roll(a, 1, 0); im[e] = hx(P['creme'])
    q = mouv(gros('QUEST', 8), 0, 72); g = nd.binary_dilation(q, iterations=4); im[g] = hx('#0a0820'); im[q] = hx('#331268'); d = nd.distance_transform_edt(q); im[q & (d <= 2)] = hx('#f45cb4'); im[q & (d > 2) & (d <= 3)] = hx('#ffd0ec'); im[bord(g)] = hx('#6a1f9c'); return [im]
def titre():
    im = K.d_ciel()[0].copy(); eau = 184; m = Y < eau; im[~m] = 0
    for x, h, w in ((330,60,70),(420,84,90),(610,96,100),(520,50,70),(20,40,60)): b = eau; F(im, [(x-w,b),(x,b-h),(x+w*.2,b)], '#2b8f9e'); F(im, [(x,b-h),(x+w,b),(x+w*.2,b)], P['eau']); F(im, [(x-w*.18,b-h*.8),(x,b-h),(x+w*.05,b-h*.72)], P['creme'])
    c = Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/art/px/cpp/m-chateau.png')).convert('RGBA'); w = c.width//4; c = np.asarray(c.crop((0, 0, w, c.height)).resize((w*2, c.height*2), 0), float)/255
    F(im, [(330,eau+2),(372,150),(420,141),(560,143),(612,160),(640,170),(640,eau+2)], P['vertf']); F(im, [(330,eau+2),(372,150),(420,141),(560,143),(590,153),(470,168),(390,eau+2)], P['vert']); touches(im, masque([(372,150),(420,141),(560,143),(590,153),(470,168),(390,eau)]), P['vertc'], 60, 3, (3,12))
    h_, w_ = c.shape[:2]; y0, x0 = 148-h_, 430; z = c[..., 3] > .5; im[y0:y0+h_, x0:x0+w_][z] = c[..., :3][z]
    q = random.Random(5)
    for x, y, n in ((392,156,9),(572,156,10),(620,168,8)):
        for i in range(n): a = x+q.randint(-16, 14); b = y-q.randint(2, 22); R(im, a, b, a+q.randint(8,16), b+q.randint(5,10), P['eau'] if i % 2 else P['vertf']); R(im, a, b, a+7, b+2, P['turq'])
    # sous l'eau : on perd la lumière en descendant
    s = Y >= eau; prof = (Y-eau)/(H-eau); lum = np.clip(1-np.hypot((X-470), (Y-272)*1.1)/210, 0, 1)**1.4; mat = np.zeros((H, W)); r = random.Random(3)
    pente = Y > 330-26*np.clip((X-330)/310, 0, 1)+6*np.sin(X*.05); mat[pente] = .3; mat[pente & (np.sin((Y-330)*.8+2*np.sin(X*.04)) > .7)] = .6
    for x, w, haut in ((352,20,232),(560,22,214),(606,26,238),(30,24,238),(276,16,262)):
        m = np.zeros((H, W), bool); m[haut:338, x-w//2:x+w//2] = 1; m[haut-7:haut, x-w//2-5:x+w//2+5] = 1; m &= ~pente; mat[m] = .2; mat[bord(m)] = .8
        for k in range(x-w//2+4, x+w//2-2, 5): mat[haut+2:334, k] = np.where(pente[haut+2:334, k], mat[haut+2:334, k], .5)
    for x, h in ((330,50),(384,34),(530,44),(626,60),(10,56),(60,36),(250,40),(300,30)):
        for i in range(4): x0 = x+i*5; p = courbe((x0,344),(x0+4*math.sin(i),340-h*.5),(x0-5*math.sin(i*2),340-h)); mat[tube(p, 2.4, 1)] = .95
    ray = sum(np.clip(1-np.abs(X-(a+(Y-eau)*.4))/np.maximum(1, w+(Y-eau)*.08), 0, 1) for a, w in ((60,14),(180,9),(330,18),(440,10),(560,16)))*np.clip(1-prof*1.3, 0, 1)*.26
    v = np.maximum(mat*(lum*1.1+.16), (np.clip(.52-prof*.75, .04, 1)+ray+lum*.2)*(mat == 0)*(.75+.4*bruit(W,H,(40,10),4))); u = tons(v, BLEU); im[s] = u[s]
    im[eau:eau+2] = hx(P['creme']); im[eau+2:eau+5][(bruit(W,H,(18,3),2)[:3] > .45)] = hx('#66ccec')
    for i in range(70): a, b = r.randrange(W), eau+r.randint(6, 20); R(im, a, b, a+r.randint(4, 18), b+1, '#66ccec')
    for i in range(80): a, b = r.randrange(W), r.randrange(eau+20, H); im[b, a] = hx(r.choice(['#66ccec', '#2484cc', '#ffa6c8']))
    return [im]
def vignette(k, f, x0, y0, w, h):
    if k == 'rs': import sprites_rs as F_
    if k == 'js': import iles_boss as B_; c, a = B_.baronne(f).image(); return c[y0:y0+h, x0:x0+w], a[y0:y0+h, x0:x0+w]
    if k == 'py': import sprites_py as J_; c, a = J_.py_print()[f]; return c[y0:y0+h, x0:x0+w], a[y0:y0+h, x0:x0+w]
    M, n = (F_, 'r_enclume') if k == 'rs' else (K, 'overflow') if k == 'cpp' else (A, 'c_printf'); g = M.G[n][0]()[f]; c, a = g if isinstance(g, tuple) else (np.nan_to_num(g), (~np.isnan(g[..., 0])).astype(float)); return c[y0:y0+h, x0:x0+w], a[y0:y0+h, x0:x0+w]
def cart(k):
    im = toile(); x, y = 200, 60; co = dict(cpp=(P['rouge'], P['mag'], P['corail'], P['prune']), c=('#1c3a8c', '#10276a', '#2484cc', '#060a20'), rs=('#a8421c', '#6e2410', '#ee7a34', '#2a0c0c'), py=('#2f8a5a', '#1c5c44', '#7cd08c', '#0c2a24'), js=('#e0ac2c', '#a87418', '#ffe27c', '#3c2810'), vide=('#4a3f66', '#352c50', '#6a5c8c', '#241c3c'))[k]
    if k == 'vide': w, h = 62, 85
    else: w, h = 112, 160
    F(im, [(x+4,y),(x+w-4,y),(x+w,y+4),(x+w,y+h),(x,y+h),(x,y+4)], co[0]); R(im, x+w*.8, y+4, x+w, y+h, co[1]); R(im, x+4, y, x+w-4, y+3, co[2]); R(im, x, y+4, x+3, y+h, co[2])
    for i in range(5): R(im, x+w*.3+i*w*.09, y+5, x+w*.3+i*w*.09+w*.045, y+h*.09, co[3])
    R(im, x+w*.12, y+h-6, x+w*.88, y+h+3, P['or_']); [R(im, x+w*.12+i*w*.095, y+h-6, x+w*.12+i*w*.095+2, y+h+3, P['nuit']) for i in range(1, 8)]; R(im, x+w*.12, y+h-8, x+w*.88, y+h-4, co[1])
    if k == 'vide': R(im, x+7, y+14, x+w-7, y+h-16, co[3]); lettre(im, x+w/2, y+h/2-1, '?', co[2], 4); return [im]
    lx, ly, lw, lh = x+9, y+20, w-18, h-36
    if k == 'rs':
        import sprites_rs as F_; im[ly:ly+lh, lx:lx+lw] = F_.d_cour()[0][176:176+lh, 330:330+lw]*.7; c, a = vignette(k, 0, 162-lw//2, 164, lw, lh); im[ly:ly+lh, lx:lx+lw] = im[ly:ly+lh, lx:lx+lw]*(1-a[..., None])+c*a[..., None]
        R(im, lx, ly+lh-24, lx+lw, ly+lh, '#0c0e14'); R(im, lx, ly+lh-25, lx+lw, ly+lh-24, '#ff7a10'); lettre(im, lx+lw/2, ly+lh-12, 'Rust', '#ffb52c', 2); return [im]
    if k == 'py':
        import sprites_py as J_; im[ly:ly+lh, lx:lx+lw] = J_.d_clairiere()[0][92:92+lh, 330:330+lw]; c, a = vignette(k, 3, 334-lw//2, 40, lw, lh); im[ly:ly+lh, lx:lx+lw] = im[ly:ly+lh, lx:lx+lw]*(1-a[..., None])+c*a[..., None]
        R(im, lx, ly+lh-24, lx+lw, ly+lh, '#12323e'); R(im, lx, ly+lh-25, lx+lw, ly+lh-24, '#48d8dc'); lettre(im, lx+lw/2, ly+lh-12, 'Python', '#ffffff', 2); return [im]
    if k == 'js':
        import iles_boss as B_; im[ly:ly+lh, lx:lx+lw] = B_.salle()[84:84+lh, 168-lw//2:168-lw//2+lw]; c, a = vignette(k, 4, 168-lw//2, 74, lw, lh); im[ly:ly+lh, lx:lx+lw] = im[ly:ly+lh, lx:lx+lw]*(1-a[..., None])+c*a[..., None]
        R(im, lx, ly+lh-24, lx+lw, ly+lh, '#2c2434'); R(im, lx, ly+lh-25, lx+lw, ly+lh-24, '#f8d048'); lettre(im, lx+lw/2, ly+lh-12, 'JS', '#f8d048', 2); return [im]
    fond = K.d_ciel()[0][30:30+lh, 262:262+lw] if k == 'cpp' else A.d_lagon()[0][90:90+lh, 110:110+lw]*.8; im[ly:ly+lh, lx:lx+lw] = fond
    c, a = vignette(k, 0, 190-lw//2, 100, lw, lh) if k == 'cpp' else vignette(k, 0, 200-lw//2, 74, lw, lh); im[ly:ly+lh, lx:lx+lw] = im[ly:ly+lh, lx:lx+lw]*(1-a[..., None])+c*a[..., None]
    R(im, lx, ly+lh-24, lx+lw, ly+lh, P['nuit'] if k == 'cpp' else '#04071a'); lettre(im, lx+lw/2, ly+lh-12, 'C++' if k == 'cpp' else 'C', P['or_'] if k == 'cpp' else '#ff8cc0', 2); return [im]
IC = dict(
 cursor=('y', ['yy......','yyyy....','yyyyyy..','yyyyyyyy','oooooo..','oooo....','oo......']), down=('y', ['yyyyyyyyy','.yyyyyyy.','..ooooo..','...ooo...','....o....']),
 check=('v', ['.........v','........vv','.......vvv','vv....vvv.','vvv..vvv..','.vvvvvv...','..vvvv....','...vv.....']), cross=('r', ['rr....rr','rrr..rrr','.rrrrrr.','..rrrr..','..rrrr..','.rrrrrr.','rrr..rrr','rr....rr']),
 star=('', ['.....w.....','....wyy....','....wyy....','wwwwyyyyyoo','.wyyyyyyoo.','..wyyyyoo..','..wyyyyoo..','.wyyyoyyoo.','.wyoo.ooyo.','.oo.....oo.']), starOff=('', ['.....p.....','....ppp....','....p.p....','ppppp.ppppp','.pp.....pp.','..pp...pp..','..p.....p..','.pp..p..pp.','.p.pp.pp.p.','.pp.....pp.']),
 heart=('', ['.rrr..rrr.','rwrrrrrrrm','rwrrrrrrrm','rrrrrrrrmm','.rrrrrrmm.','..rrrrmm..','...rrmm...','....mm....']), coin=('', ['..yyyyy..','.ywwyyyo.','ywyyoyyyo','ywyooyyyo','yyyyoyyyo','yyyyoyyyo','yyyoooyyo','.yyyyyoo.','..ooooo..']),
 lock=('', ['..www...','.w...w..','.w...w..','yyyyyyy.','yyykyyo.','yyykyyo.','yyyyyoo.']))
def ico(n): return lambda: (lambda im: (sprite(im, 300, 200, IC[n][1], dict(y=P['or_'], o='#f08a2c', w=P['creme'], r=P['rouge'], m=P['mag'], v='#7ae08a', p='#7a6a9c', k=P['nuit'])), [im])[1])(toile())
G = dict(logo=(logo,1,0), titre=(titre,1,0)); G.update({f'cart-{k}': ((lambda k: lambda: cart(k))(k),1,0) for k in ('cpp','c','rs','py','js','vide')}); G.update({f'i-{n}': (ico(n),1,0) for n in IC})
CADRE = {'titre': (0, W, 0, H)}
