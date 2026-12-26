"""Abysses du C, zone 2 : le récif à -80 m. Eau vert d'eau, coraux orange, lumière citron."""
from sprites_c import *
from sprites_c import yeux
RECIF = [hx(c) for c in ('#010806','#03151a','#062a34','#0a4650','#12706e','#2cb098','#86ecc0','#eafff0')]
CITRON = [hx(c) for c in ('#040a08','#10301c','#24602a','#54a032','#a8dc3c','#e8f86c','#faffba','#ffffff')]
LILAS = [hx(c) for c in ('#06040e','#1a1240','#38247c','#6444c4','#9c88f4','#c8baff','#eae2ff','#ffffff')]
MT, CI = '#86ecc0', '#e8f86c'
def c_proto():
    """Un golem de corail sans tête : personne ne l'a déclaré. Son visage est sur son torse."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 208; sol = 302
        for k in (-1, 1): L.corps(forme((x+k*12, y+48), (x+k*42, y+44), (x+k*46, sol), (x+k*8, sol)), .3, .95, 6, .3, plus=.14*(np.sin(X*.8+Y*.5) > .5))
        for k in (-1, 1):
            q = 4*math.sin(ph+(k > 0)*1.6); L.corps(tube(courbe((x+k*50, y-34), (x+k*84, y-18), (x+k*92, y+18+q)), [26, 22, 24]), .28, .9, 6, .3, plus=.16*(np.sin(X*.7-Y*.6) > .6)); L.corps(forme((x+k*72, y+20+q), (x+k*92, y+8+q), (x+k*112, y+22+q), (x+k*110, y+52+q), (x+k*88, y+60+q), (x+k*72, y+46+q)), .32, 1., 7, .32); [L.pose(tube([(x+k*(80+j*10), y+42+q), (x+k*(80+j*10), y+57+q)], 1.5), 1.) for j in range(3)]
        t = forme((x-58, y-40), (x-34, y-56), (x, y-52), (x+34, y-56), (x+58, y-40), (x+52, y+20), (x+38, y+54), (x-38, y+54), (x-52, y+20)); L.corps(t, .28, 1., 10, .34, plus=.2*(bruit(W, H, 7, 3, 2) > .6))
        for k in (-1, 1):
            for j in range(3):
                a = -1.57+k*(.35+j*.35); x0, y0 = x+k*(28+j*12), y-48+j*4; x1, y1 = x0+math.cos(a)*(24-j*4), y0+math.sin(a)*(24-j*4); L.pose(tube([(x0, y0), (x1, y1)], 6, 4), .6)
                for d in (-.5, .5): L.pose(tube([(x1, y1), (x1+math.cos(a+d)*11, y1+math.sin(a+d)*11)], 3.4, 2.4), .72); L.pose(rond(x1+math.cos(a+d)*12, y1+math.sin(a+d)*12, 2.6 if (j+f) % 3 else 3.4), 1.)
        L.pose(rond(x, y-54, 17, 6), .1, max_=False); L.pose(bord(masque(rond(x, y-54, 17, 6))), 1.)
        im = L.sur; [yeux(im, x+k*21, y-20, 10, 2*math.sin(ph), 1, f == 5) for k in (-1, 1)]; g = 2*s; F(im, [(x-26, y+4), (x+26, y+4), (x+20, y+18+g), (x-20, y+18+g)], NOIR); [F(im, [(x+k-4, y+4), (x+k+4, y+4), (x+k, y+11)], '#fff0e0') for k in (-18, -6, 6, 18)]
        lettre(im, x, y+36, 'f()', '#ffffff', 2, NOIR)
        # à la place de la tête : une étiquette en pointillés, vide
        yy = y-94+3*s; e = bord(masque([(x-24, yy-17), (x+24, yy-17), (x+24, yy+17), (x-24, yy+17)]), 2) & (((X+Y+f) % 8) < 5); im[e] = hx(CI); lettre(im, x, yy, '.h ?', CI) if f % 4 < 3 else None
        o.append(L.image(ROSE))
    return o
def poisson(L, x, y, ph, k, v):
    qx = lambda u: 6*math.sin(ph-u*.03)*(u/80)**2; L.corps(forme((x+k*48, y+qx(48)), (x+k*88, y-34+qx(88)), (x+k*76, y+qx(76)), (x+k*88, y+34+qx(88))), .28*v, .95*v, 4, .3*v, plus=.18*v*(np.sin(Y*.9+X*.2) > .5))
    for a in (-1, 1): L.corps(forme((x+k*22, y+a*24), (x, y+a*(46+3*math.sin(ph))), (x-k*20, y+a*30)), .28*v, .9*v, 4, .3*v)
    return L.corps(forme((x-k*66, y+2), (x-k*44, y-24), (x-k*6, y-34), (x+k*32, y-22), (x+k*56, y+qx(50)), (x+k*32, y+22), (x-k*6, y+33), (x-k*44, y+24)), .26*v, 1.*v, 8, .36*v, plus=.12*v*((np.hypot((X-x) % 14-7, (Y-y) % 10-5) > 5.4) & ((X-x)*k > -26)))
def c_copy():
    """Devant, la copie : elle vaut 2 et s'agite. Derrière, l'original vaut toujours 1 et n'a rien senti."""
    o = []
    for f in range(N):
        ph = T2*f/N; A_ = Lueur(); poisson(A_, 278, 138, .4, 1, .86); im = A_.sur; ligne(im, courbe((226, 134), (232, 138), (239, 134)), 2, MT); lettre(im, 288, 139, 'n=1', MT, 2, NOIR); a, va = A_.image(BLEU); va = np.where(va > 0, np.maximum(va*.85, .5), 0); va = np.where((va > 0) & ((X+Y) % 2 == 0) & np.isnan(im[..., 0]), va*.55, va)
        B_ = Lueur(); x, y = 338+4*math.sin(ph), 224+5*math.cos(ph); poisson(B_, x, y, ph*2, 1, 1.); im = B_.sur; yeux(im, x-40, y-6, 9, -2, 0, f == 5); F(im, [(x-68, y+7), (x-42, y+8), (x-46, y+13+2*math.sin(ph)), (x-60, y+13)], NOIR); lettre(im, x+8, y+1, 'n=2', '#ffffff', 2, NOIR)
        for i in range(4): t = (i+f/N) % 4/4; q = (278+(x-278)*t+22*math.sin(t*3), 172+(y-206)*t+20*t); R(im, q[0]-2, q[1], q[0]+2, q[1]+4, CI)
        b, vb = B_.image(CITRON); h = vb > 0; c = a.copy(); w = np.where(h, np.maximum(vb, np.where(va > 0, .9, 0)), 0); c[h] = b[h]; o.append((c, np.where(h, w, va)))
    return o
def c_static():
    """L'huître garde sa perle, et la perle garde le compte : à chaque ouverture, un de plus."""
    o = []; ouv = [0, .35, .8, 1, 1, .8, .35, 0]*2
    for f in range(16):
        L = Lueur(); x, sol = 320, 302; a = ouv[f]; y = 262; n = 7+f//8
        cannel = lambda cx, cy, k: .22*(np.sin(np.arctan2(Y-cy, X-cx)*22) > .4)
        h = 44+58*a; ht = [(x-92, y), (x-88, y-h*.5), (x-54, y-h*.92), (x, y-h*1.06), (x+54, y-h*.92), (x+88, y-h*.5), (x+92, y), (x+40, y+6-10*a), (x-40, y+6-10*a)]
        L.corps(forme(*ht), .3, 1., 8, .34, plus=cannel(x, y+30, 1)); 
        if a > .1: L.pose(forme((x-80, y), (x-66, y-h*.52), (x, y-h*.72), (x+66, y-h*.52), (x+80, y), (x, y+10)), .13, max_=False)
        for k in range(-3, 4): L.pose(tube(courbe((x+k*24-6, y-2), (x+k*24, y-6-6*a), (x+k*24+7, y-2)), 3), .7) if a > .1 else None
        if a > .2: r = 21; py = y-20-10*a; L.corps(rond(x, py, r), .75, 1., 8, .1); L.pose(bord(masque(rond(x, py, r+5))) & (TR > .3), .8)
        L.corps(forme((x-96, y), (x-60, y+8), (x, y+4), (x+60, y+8), (x+96, y), (x+80, y+26), (x+40, sol), (x-40, sol), (x-80, y+26)), .32, 1., 8, .34, plus=cannel(x, y-34, 1)); im = L.sur
        if a > .2: lettre(im, x, y-19-10*a, str(n), '#1a1240', 3)
        for k in (-1, 1): L.pose(tube([(x+k*46, y+6), (x+k*48, y-6-26*a)], 4), .7); yeux(im, x+k*48, y-14-26*a if a > .1 else y-8, 8, 0, 1, a < .1, CI)
        lettre(im, x, y+22, 'static', '#ffffff', 1, NOIR); o.append(L.image(LILAS))
    return o
def c_stack():
    """Il tient encore l'adresse d'une variable qui n'existe plus : ses bras se défont à mesure."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 112+3*s
        for i in range(8): u = x-28+i*8; k = -1 if i < 4 else 1; p = courbe((u, y+62), (u+k*12+5*math.sin(ph+i), y+96), (u+k*4-8*math.sin(ph+i*.8), y+132), (u+k*22+8*math.sin(ph+i*1.2), y+168)); m = tube(p, [11, 8, 3]); L.pose(m, .34+.2*(np.sin(Y*.9+i) > .3)); L.pose(bord(m), .85)
        for k in (-1, 1): L.corps(forme((x+k*20, y-44), (x+k*64, y-28+4*s), (x+k*30, y-4)), .3, .9, 5, .3)
        L.corps(forme((x, y-74), (x+24, y-44), (x+34, y), (x+28, y+40), (x, y+50), (x-28, y+40), (x-34, y), (x-24, y-44)), .28, 1., 9, .34, plus=.16*(np.hypot((X-x) % 13-6, (Y-y) % 13-6) < 2.4)); L.corps(forme((x-36, y+36), (x, y+28), (x+36, y+36), (x+34, y+64), (x, y+74), (x-34, y+64)), .36, 1., 7, .32)
        im = L.sur; [yeux(im, x+k*20, y+48, 11, 0, 1, f == 5) for k in (-1, 1)]; lettre(im, x, y-6, '&n', '#ffffff', 3, NOIR)
        a, v = L.image(CITRON); d = np.clip((Y-(y+92+8*s))/80, 0, 1); G_ = bruit(W, H, 3, f+1, 2); v = np.where((v > 0) & (d*1.15 > np.roll(TR, f, 0)*.6+G_*.5), 0, v)
        E = Lueur(); t = '0x7ffe'; [lettre(E.sur, x-34+i*13, y+178-2*math.sin(ph+i)-(8 if (i+f) % 8 == 0 else 0), c, [CI, '#a8dc3c', '#54a032'][(i+f) % 3], 1, NOIR) for i, c in enumerate(t) if (i*3+f) % 8 != 0]
        q = random.Random(4); [R(E.sur, x+q.randint(-60, 60)+3*math.sin(ph+i), y+100+(q.randint(0, 90)+f*11) % 90, x+q.randint(-60, 60)+0, 0, CI) for i in range(0)]
        for i in range(26): px, py = x+q.randint(-62, 62), y+98+(q.randint(0, 88)+f*11) % 88; R(E.sur, px, py, px+2, py+2, [CI, '#a8dc3c', '#54a032'][i % 3])
        b, w = E.image(CITRON); h = w > 0; a[h] = b[h]; o.append((a, np.where(h, 1, v)))
    return o
def c_serpent():
    """Un anneau par appel. Il s'enroule sur lui-même en cherchant son cas de base."""
    o = []; cx = 190
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); lab = []
        dx = lambda i: (1+i*1.1)*math.sin(ph-i*.7)
        for i in range(5):
            rx, ry = 126-i*13, 23-i*1.2; x, y = cx+dx(i), 336-i*29; m = masque(rond(x, y, rx, ry)); d = nd.distance_transform_edt(m); u = (X-x)/rx; ec = ((X-x)*.16+i*.5-f/N*2+np.sign(Y-y)*.0) % 1 < .16; v = .24+.4*np.exp(-d/6)+.16*np.clip((y+4-Y)/ry, -1, 1)+.16*ec*(np.abs(u) < .93); L.pose(m, v, max_=False); L.pose(bord(m), 1.)
            for k in range(-4, 5): L.pose(rond(x+k*rx*.2, y+ry*.62-abs(k)**1.7*.75, 2.4 if (k+i*2+f) % 4 == 0 else 1.7), 1.)
            lab.append((x, y-1, i))
        # cou, coiffe et tête
        x, y = cx+dx(6), 132+2*s; L.corps(tube(courbe((cx+dx(4)+30, 212), (x+26, 196), (x+6, 176), (x, 150)), [44, 40, 38]), .3, .95, 8, .3)
        c = forme((x-26, y+58), (x-64, y+36), (x-84, y-4), (x-66, y-40), (x-30, y-54), (x, y-58), (x+30, y-54), (x+66, y-40), (x+84, y-4), (x+64, y+36), (x+26, y+58)); ang = np.arctan2(Y-y-50, X-x); L.corps(c, .2, 1., 9, .4, plus=.18*(np.abs(((ang*6) % 1)-.5) > .42))
        for k in (-1, 1): L.pose(bord(masque(rond(x+k*52, y-6, 15, 19)), 2), .85); L.pose(rond(x+k*52, y-6, 6, 9), .7+.2*s)
        for k in (-1, 1): L.corps(tube(courbe((x+k*22, y-36), (x+k*34, y-58), (x+k*28, y-72)), [11, 7, 2]), .5, 1., 3, .3)
        L.corps(forme((x-36, y-6), (x-30, y-32), (x, y-42), (x+30, y-32), (x+36, y-6), (x+24, y+24), (x, y+34), (x-24, y+24)), .34, 1., 8, .36, plus=.1*(np.hypot((X-x) % 9-4, (Y-y) % 7-3) > 3.6))
        im = L.sur
        for k in (-1, 1): F(im, [(x+k*5, y-6), (x+k*31, y-21), (x+k*32, y-4), (x+k*12, y+3)], NOIR); F(im, [(x+k*10, y-6), (x+k*28, y-16), (x+k*28, y-6), (x+k*13, y)], CI if f != 5 else NOIR); F(im, [(x+k*19, y-12), (x+k*22, y-13), (x+k*22, y-3), (x+k*19, y-3)], NOIR)
        g = 3+2*s; F(im, [(x-22, y+10), (x+22, y+10), (x+14, y+22+g), (x-14, y+22+g)], NOIR); [F(im, [(x+k-3, y+10), (x+k+3, y+10), (x+k*1.02, y+22)], '#fff2d8') for k in (-14, 14)]; ligne(im, [(x, y+18), (x+s, y+40+g)], 2.4, '#f45cb4'); [ligne(im, [(x+s, y+40+g), (x+s+k*6, y+50+g+(f % 2)*2)], 2, '#f45cb4') for k in (-1, 1)]
        for a, b, i in lab: R(im, a-23, b-8, a+24, b+8, NOIR); lettre(im, a, b, f'n={3-i-f//2}', CI if i == 4 else '#ffffff')
        o.append(L.image(CORAIL_))
    return o
# ---- carte
def m2_corail(v):
    L = Lueur(); x, y = 300, 240
    if v == 0:   # gorgone en éventail
        for i in range(9): a = -1.57+(i-4)*.27; p = [(x, y), (x+math.cos(a)*(22-abs(i-4)), y+math.sin(a)*(25-abs(i-4)))]; L.pose(tube(p, 2.4, 1.6), .62); L.pose(rond(*p[1], 1.7), 1.)
        for r in (10, 17): L.pose(bord(masque(rond(x, y, r, r*1.1))) & (Y < y-3), .5)
    elif v == 1: m = L.corps(forme((x-17,y),(x-17,y-10),(x-8,y-19),(x+8,y-19),(x+17,y-10),(x+17,y)), .3, 1., 4, .3, plus=.34*(np.sin(X*1.1+2.4*np.sin(Y*.8)) > .3))
    else: [(L.corps(tube([(x+a, y), (x+a+d, y-h)], 7, 9), .35, .95, 3, .3), L.pose(rond(x+a+d, y-h-2, 3.4, 1.8), .12, max_=False), L.pose(bord(masque(rond(x+a+d, y-h-2, 4.4, 2.6))), 1.)) for a, h, d in ((-9,14,-2),(0,24,0),(9,17,2))]
    return L.image([CORAIL_, CITRON, LILAS][v])
def m_boss2():
    o = []
    for f in range(4):
        L = Lueur(); x, y = 300, 240; s = math.sin(T2*f/4)
        for i in range(4): a = x+s*(i % 2*2-1)*.8; L.corps(rond(a, y-6-i*9, 29-i*4, 7), .32, 1., 3, .34, plus=.2*(((X-a+f*2) % 9) < 2))
        a = x+s; L.corps(forme((a-22,y-48),(a-16,y-64),(a,y-70),(a+16,y-64),(a+22,y-48),(a+8,y-36),(a-8,y-36)), .3, 1., 4, .34); im = L.sur; [F(im, [(a+k*3,y-51),(a+k*13,y-57),(a+k*13,y-50),(a+k*6,y-47)], CI) for k in (-1, 1)]; [R(im, a+k*9-1, y-55, a+k*9+1, y-49, NOIR) for k in (-1, 1)]; ligne(im, [(a, y-42), (a, y-35+(f % 2))], 1.6, '#f45cb4'); o.append(L.image(CORAIL_))
    return o
# ---- décor
def d_recif():
    o = []; qx, qy = 162, 150
    for f in range(4):
        ph = T2*f/4; r = random.Random(5); lum = (1.2+.07*math.sin(ph))*np.clip(1-np.hypot(X-qx, (Y-qy)*.9)/350, 0, 1)**1.1; mat = np.zeros((H, W))
        roche = lambda p, v: (mat.__setitem__(masque(p), v*.36), mat.__setitem__(bord(masque(p)), v*1.4))
        # arches de corail au loin
        for x, h, w, v in ((40,210,80,.34),(250,120,70,.3),(420,170,90,.34),(600,230,110,.4)):
            p = forme((x-w*.6,330),(x-w*.5,330-h*.6),(x-w*.2,330-h),(x+w*.25,330-h*.92),(x+w*.55,330-h*.5),(x+w*.6,330)); m = masque(p); mat[m] = v*.32+.12*v*(bruit(W,H,(12,7),x)[m] > .55); mat[bord(m)] = v*1.35
            for i in range(5): a = x-w*.4+i*w*.2; hh = r.randint(10, 26); yy = 330-h*(.94 if abs(i-2) < 2 else .62); mat[tube([(a,yy+8),(a+2*math.sin(ph+i),yy-hh)], 5, 7)] = v*.9
        sable = Y > 316+5*np.sin(X*.02+1)+2*np.sin(X*.09); mat[sable] = .24; mat[sable & (np.sin((Y-316)*.75+2.4*np.sin(X*.035)) > .72)] = .56; mat[bord(sable)] = .95
        def eventail(x, y, h, n, v):
            for i in range(n):
                a = -1.57+(i-(n-1)/2)*1.7/n+.035*math.sin(ph+i*.5); L_ = h*(1-.12*abs(i-(n-1)/2)/n*2); mat[tube([(x,y),(x+math.cos(a)*L_,y+math.sin(a)*L_)], 2.6, 1.4)] = v
            for q in (.45,.62,.78,.92): m = bord(masque(rond(x,y,h*q*.86,h*q))) & (np.abs(np.arctan2(Y-y,X-x)+1.57) < .82); mat[m] = v*.75
        def cerveau(x, y, w, h, v): m = masque(forme((x-w,y),(x-w*.92,y-h*.6),(x-w*.4,y-h),(x+w*.4,y-h),(x+w*.92,y-h*.6),(x+w,y))); mat[m] = v*.35; mat[m & (np.sin(X*.62+2.6*np.sin(Y*.42+x)) > .35)] = v*.85; mat[bord(m)] = v*1.2
        def tubes(x, y, n, h, v):
            for i in range(n): a = x+i*13; hh = h*(.6+.4*math.sin(i*2.1+x)); m = tube([(a,y),(a+3*math.sin(i),y-hh)], 10, 13); mat[m] = v*.4; mat[bord(m)] = v*1.1; e = masque(rond(a+3*math.sin(i),y-hh-3,6.5,3)); mat[e] = .04; mat[bord(e)] = v*1.3
        eventail(24,322,96,13,.85); cerveau(96,326,30,26,.9); tubes(252,324,4,64,.8); eventail(334,324,74,11,.8); cerveau(394,330,36,34,.8); eventail(470,330,60,11,.75); tubes(520,330,5,84,.8); cerveau(610,336,40,40,.9)
        v = mat*(lum*1.05+.16); eau = np.clip(1-Y/210, 0, 1)*.24+.06+lum*.22; ray = sum(np.clip(1-np.abs(X-(a+Y*.26+6*math.sin(ph+a)))/(w+Y*.07), 0, 1) for a, w in ((60,16),(150,10),(260,22),(380,12),(500,18)))*np.clip(1-Y/310, 0, 1)*.15
        v = np.maximum(v, (eau+ray)*(mat == 0)*(.72+.48*bruit(W,H,(44,16),4))); im = tons(v, RECIF)
        # la vie des coraux : points orange et citron, qui clignotent
        for i in range(120):
            a, b = r.randrange(W), r.randrange(210, 336); k = r.random()
            if mat[b, a] > .5 and (i+f) % 4: im[b:b+2, a:a+2] = hx('#ff8a5c' if k < .6 else CI)*(.35+.65*min(1, lum[b, a]*1.1))
        g = np.exp(-(((X-qx)/88)**2+((Y-338)/13)**2))*sable*(.5+.5*(Y % 3 > 0)); im += tons(g*.6, CORAIL_)*(g > .08)[..., None]*.5; o.append(np.clip(im, 0, 1))
    return o
G = dict(c_proto=(c_proto,7,0), c_copy=(c_copy,8,0), c_static=(c_static,6,0), c_stack=(c_stack,7,0), c_serpent=(c_serpent,7,0))
G.update({'m2-corail0':(petit(lambda:m2_corail(0)),1,0),'m2-corail1':(petit(lambda:m2_corail(1)),1,0),'m2-corail2':(petit(lambda:m2_corail(2)),1,0),'m-boss2':(m_boss2,4,0),'d2-recif':(d_recif,3,0)})
CADRE = {'d2-recif':(0,W,0,H), 'c_serpent':(46,334,57,360)}
