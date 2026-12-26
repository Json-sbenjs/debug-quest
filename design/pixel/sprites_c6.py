"""Zone 6, Cité Engloutie (-3000 m) : pierre froide, lumière de lune qui n'arrive plus."""
from outils_c import *
def pierre(L, x0, y0, x1, y1, v=1., t=3): L.corps([(x0+t,y0), (x1-t,y0), (x1,y0+t), (x1,y1-t), (x1-t,y1), (x0+t,y1), (x0,y1-t), (x0,y0+t)], .3*v, 1.*v, 5, .34*v, plus=.12*v*(bruit(W, H, 6, int(x0), 2) > .62))
def c_padding():
    """Entre ses champs, des pierres creuses qui comptent quand même."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 180+s; vide = []
        for k in (-1, 1): pierre(L, x+k*34-20, 252, x+k*34+20, 300); a = 3*math.sin(ph+k); pierre(L, x+k*96-17, y-40+a, x+k*96+17, y+4+a); pierre(L, x+k*98-21, y+8+a*1.4, x+k*98+21, y+58+a*1.4)
        pierre(L, x-34, y-98, x+34, y-48); pierre(L, x-74, y-42, x-39, y+10); pierre(L, x-74, y+16, x+74, y+68); im = L.sur
        for i in range(3): a = x-34+i*37; F(im, rect(a, y-42, a+34, y+10), NOIR); pointille(im, rect(a, y-42, a+34, y+10), '#38a0dc', f); q = (f+i*3) % 8; [R(im, a+17+k*7-3, y-17, a+17+k*7+3, y-(16 if q == 0 else 11), '#ffffff') for k in (-1, 1)] if q < 6 else None
        mot(im, x-56, y-15, 'char', '#ffffff', 1); mot(im, x, y+42, 'int', '#ffffff', 3); mot(im, x+18, y+2, '+3', OJ, 1)
        [yeux(im, x+k*15, y-76, 8, 2*s, 1, f == 5) for k in (-1, 1)]; R(im, x-13, y-60, x+14, y-56, NOIR); o.append(L.image(VERRE))
    return o
def c_union():
    """La même méduse, le même octet : 65 pour l'un, 'A' pour l'autre."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 146+4*s
        for i in range(8): u = x-46+i*13; p = courbe((u,y+34), (u+9*math.sin(ph+i),y+72), (u-9*math.sin(ph+i*.8),y+108), (u+7*math.sin(ph+i*1.2),y+140+(i % 3)*8)); L.pose(tube(p, [9, 6, 1.5]), .5); L.pose(tube([(a-2,b) for a, b in p], 1.4), .9)
        L.corps(forme((x-70,y+34), (x-72,y-8), (x-50,y-48), (x,y-66), (x+50,y-48), (x+72,y-8), (x+70,y+34), (x+35,y+44), (x,y+36), (x-35,y+44)), .2, 1., 11, .42, plus=.14*(np.hypot(X-x, Y-y+70) % 18 < 2.4)); im = L.sur; [yeux(im, x+k*26, y+12, 9, 0, 1, f == 5, '#fffbd0') for k in (-1, 1)]
        A = f < 4; R(im, x-36, y-44, x+36, y-12, NOIR); mot(im, x, y-28, '65' if A else "'A'", '#ffffff', 3); ligne(im, courbe((x-8,y+26), (x,y+30), (x+8,y+26)), 2, NOIR)
        a, b = L.image(ROSE if A else SPECTRE), L.image(SPECTRE if A else ROSE); m = (Y < y-66+(f % 4)*20) if f % 4 < 2 and f % 4 > 0 else np.zeros((H, W), bool); m = m & np.isnan(im[..., 0]) if f % 4 == 1 else np.zeros((H, W), bool); o.append((np.where((np.abs(Y-y-60) < 40)[..., None] & m[..., None], b[0], a[0]), a[1]))
    return o
def c_arrow():
    """Le corps d'une flèche, un point peint sur le flanc."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 324, 184; x += 4*s; q = lambda u: 5*math.sin(ph*2-u*.03)*(max(0, u)/90)
        for j in range(3): a = x+66+j*17; L.corps([(a,y-6+q(66)), (a+20,y-34+q(80)), (a+34,y-34+q(90)), (a+15,y+q(80)), (a+34,y+34+q(90)), (a+20,y+34+q(80)), (a,y+6+q(66))], .3, .95, 4, .34)
        L.corps([(x-30,y-17), (x+78,y-12+q(70)), (x+78,y+12+q(70)), (x-30,y+17)], .28, .95, 7, .34, plus=.2*(np.sin(X*.55) > .7)); L.corps([(x-114,y), (x-26,y-62), (x-30,y-18), (x-14,y), (x-30,y+18), (x-26,y+62)], .28, 1., 10, .4); im = L.sur
        colere(im, x-60, y-14, 11, -1, OJ, f == 5); F(im, [(x-106,y+4), (x-62,y+10), (x-66,y+18), (x-84,y+15)], NOIR); [F(im, [(x-100+i*9,y+5+i), (x-93+i*9,y+6+i), (x-96+i*9,y+12+i)], '#ffffff') for i in range(4)]
        pancarte(im, x+22, y-42, 'p.x', '#ff5d5d' if f % 4 < 2 else '#ffb0a0', 2); ligne(im, [(x+22,y-32), (x+22,y-16)], 2, '#ff5d5d'); F(im, oct_(x+22, y, 7), '#ffffff'); o.append(L.image(EMER))
    return o
def c_list():
    """Chaque maillon montre le suivant. Le dernier montre le premier."""
    o = []; n = 9
    for f in range(N):
        ph = T2*f/N; L = Lueur(); x, y, r = 320, 184, 84; P_ = [(x+math.cos(-2.3+T2*i/n)*r*1.12, y+math.sin(-2.3+T2*i/n)*r+2*math.sin(ph+i)) for i in range(n)]; im = L.sur
        for i in range(n):
            a, b = P_[i], P_[(i+1) % n]; L.pose(tube([a, b], 7), .45); d = math.atan2(b[1]-a[1], b[0]-a[0]); m = ((a[0]+b[0])/2, (a[1]+b[1])/2); F(im, [(m[0]+math.cos(d)*7,m[1]+math.sin(d)*7), (m[0]+math.cos(d+2.3)*7,m[1]+math.sin(d+2.3)*7), (m[0]+math.cos(d-2.3)*7,m[1]+math.sin(d-2.3)*7)], '#ffffff' if i == f % n else '#ffc23c')
        for i in range(1, n): a = P_[i]; L.corps(rect(a[0]-16,a[1]-13,a[0]+16,a[1]+13), .7 if i == (f+1) % n else .28, 1., 5, .34); mot(im, a[0], a[1], str(i), '#ffffff', 1)
        a, b = P_[0]; b -= 6; L.corps(forme((a-34,b+4), (a-26,b-20), (a,b-30), (a+26,b-20), (a+36,b+2), (a+24,b+20), (a-20,b+22)), .32, 1., 8, .36); [yeux(im, a+k*13, b-7, 8, 3, 1, f == 5) for k in (-1, 1)]; gueule(im, a, b+7, 15, 9, 4)
        pointille(im, rect(x-32, y-12, x+32, y+12), '#a03a34', f); mot(im, x, y, 'NULL?', '#e07a2c', 1); o.append(L.image(AMBRE))
    return o
def c_titan():
    """Une struct debout : ses champs sont empilés dans la poitrine, avec des trous entre eux."""
    o = []; cx = 190
    def branche(L, x, y, a, l, w, n): 
        x1, y1 = x+math.cos(a)*l, y+math.sin(a)*l; m = tube([(x,y), (x1,y1)], w, w*.75); L.pose(m, .5)
        if n: [branche(L, x1, y1, a+d, l*.7, w*.7, n-1) for d in (-.5, .5)]
        else: L.pose(rond(x1, y1, 3), 1.)
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); y = 218+1.5*s
        for k in (-1, 1):
            [branche(L, cx+k*(74+j*22), y-60+j*8, -1.57+k*(.12+j*.34)+.03*math.sin(ph+j), 30-j*4, 8, 2) for j in range(3)]
            L.corps(forme((cx+k*58,y-46), (cx+k*98,y-66), (cx+k*134,y-40), (cx+k*138,y), (cx+k*104,y+18), (cx+k*66,y+4)), .28, 1., 9, .36, plus=.2*(bruit(W, H, 7, 5, 2) > .6)); q = 3*math.sin(ph+k); L.corps(forme((cx+k*92,y+14), (cx+k*132,y+8), (cx+k*140,y+60+q), (cx+k*104,y+66+q)), .26, .9, 7, .34); L.corps(forme((cx+k*92,y+66+q), (cx+k*116,y+54+q), (cx+k*146,y+68+q), (cx+k*146,y+110+q), (cx+k*118,y+124+q), (cx+k*92,y+108+q)), .34, 1., 8, .36); [L.pose(tube([(cx+k*(106+j*12),y+92+q), (cx+k*(106+j*12),y+118+q)], 2), 1.) for j in range(3)]
        L.corps([(cx-84,y-46), (cx+84,y-46), (cx+92,y+20), (cx+80,361), (cx-80,361), (cx-92,y+20)], .24, 1., 12, .36, plus=.18*(bruit(W, H, 8, 11, 2) > .62))
        L.corps(forme((cx-46,y-60), (cx-44,y-106), (cx-24,y-122), (cx+24,y-122), (cx+44,y-106), (cx+46,y-60), (cx+22,y-42), (cx-22,y-42)), .3, 1., 9, .4, plus=.18*(bruit(W, H, 6, 2, 2) > .62)); im = L.sur
        F(im, [(cx-44,y-116), (cx-50,y-146), (cx-26,y-132), (cx,y-156), (cx+26,y-132), (cx+50,y-146), (cx+44,y-116)], NOIR); F(im, [(cx-41,y-119), (cx-45,y-139), (cx-25,y-126), (cx,y-149), (cx+25,y-126), (cx+45,y-139), (cx+41,y-119)], OJ); R(im, cx-41, y-122, cx+41, y-118, '#c05a10'); [F(im, oct_(cx+k, y-126, 3), '#ff4a9c') for k in (-24, 0, 24)]
        [colere(im, cx+k*21, y-86, 12, k, OJ, f == 5) for k in (-1, 1)]; gueule(im, cx, y-66, 24, 15+2*s, 6)
        for i, (t, n, pad) in enumerate((('char a', 1, 0), ('', 7, 1), ('int *p', 8, 0), ('char b', 1, 0), ('', 7, 1))):
            a = y-32+i*24
            if pad: F(im, rect(cx-62, a, cx+62, a+22), NOIR); pointille(im, rect(cx-62, a, cx+62, a+22), '#ff8a5c', f); [R(im, cx-46+j*11, a+9, cx-42+j*11, a+13, '#ff8a5c' if (j+f) % 7 else '#ffffff') for j in range(7)]; mot(im, cx+46, a+11, f'+{n}', OJ, 1)
            else: R(im, cx-62, a, cx+62, a+22, '#fff2d8'); R(im, cx-60, a+2, cx+60, a+20, '#2c0c34'); mot(im, cx-22, a+11, t, '#ffffff', 1); mot(im, cx+46, a+11, str(n), '#ffffff', 1)
        o.append(L.image(CORAIL_))
    return o
def m6_deco(v):
    L = Lueur(); x, y = 300, 240
    if v == 0: pierre(L, x-8, y-34, x+8, y-3); pierre(L, x-13, y-39, x+13, y-33, 1., 1); pierre(L, x-13, y-5, x+13, y, 1., 1); [L.pose(tube([(x+k,y-31), (x+k,y-7)], 1.4), .9) for k in (-3, 3)]
    elif v == 1: L.corps([(x-8,y), (x-8,y-15), (x-2,y-12), (x+3,y-18), (x+8,y-14), (x+8,y)], .3, 1., 4, .3); pierre(L, x+11, y-8, x+25, y, 1., 1)
    else: L.corps([(x-22,y-22), (x,y-36), (x+22,y-22)], .3, 1., 4, .3); [pierre(L, x+k*15-3, y-22, x+k*15+3, y, 1., 1) for k in (-1, 0, 1)]
    return L.image(CITE)
def m_boss6():
    o = []
    for f in range(4):
        L = Lueur(); s = math.sin(T2*f/4); x, y = 300, 240
        for k in (-1, 1): L.corps(forme((x+k*18,y-32), (x+k*33,y-34), (x+k*36,y-8+s), (x+k*22,y-4+s)), .3, 1., 4, .34); [(L.pose(tube([(x+k*24,y-32), (x+k*(24+d),y-48)], 3), .6), L.pose(rond(x+k*(24+d),y-50,2), 1.)) for d in (-3, 6)]
        L.corps([(x-22,y-32), (x+22,y-32), (x+19,y), (x-19,y)], .25, 1., 5, .34); L.corps(rect(x-13,y-54,x+13,y-33), .32, 1., 4, .36); im = L.sur; F(im, [(x-13,y-54), (x-15,y-65), (x-7,y-60), (x,y-68), (x+7,y-60), (x+15,y-65), (x+13,y-54)], OJ); [colere(im, x+k*6, y-45, 4, k) for k in (-1, 1)]
        R(im, x-12, y-26, x+13, y-20, '#fff2d8'); pointille(im, rect(x-12, y-18, x+13, y-11), OJ, f, 1); R(im, x-12, y-8, x+13, y-2, '#fff2d8'); o.append(L.image(CORAIL_))
    return o
def d_cite():
    def col(M, x, b, h, w, v, casse=0):
        M.roche(rect(x-w, b-h, x+w, b), v, .34); [M.pose(tube([(x+k*w*.5, b-h+8), (x+k*w*.5, b-6)], 1.6), v*.8) for k in (-1, 0, 1)]; M.roche(rect(x-w*1.5, b-9, x+w*1.5, b), v, .4)
        if casse: M.m[masque([(x-w-2,b-h-2), (x+w+2,b-h-2), (x+w+2,b-h+16), (x+w*.3,b-h+5), (x-w*.3,b-h+20), (x-w-2,b-h+9)])] = 0
        else: M.roche(rect(x-w*1.6, b-h-9, x+w*1.6, b-h), v, .4)
    def d(M):
        q = random.Random(4)
        for i in range(13):
            x = i*52+q.randint(-8, 8); h = q.randint(70, 190); w = q.randint(16, 26); M.roche(rect(x-w, 300-h, x+w, 302), .4, .3); (i % 3 == 0) and M.roche(forme((x-w,300-h), (x-w*.6,300-h-w), (x+w*.6,300-h-w), (x+w,300-h)), .4, .3); (i % 3 == 1) and M.roche([(x-w-4,300-h), (x,300-h-26), (x+w+4,300-h)], .4, .3)
            for a in range(int(x-w+7), int(x+w-5), 11):
                for b in range(int(312-h), 290, 17): M.m[b:b+7, max(0,a):max(0,a+4)] = .75 if q.random() < .3 else .06
        M.sable(300, .7); 
        M.roche([(232,300), (244,290), (636,290), (650,300)], .8, .3); M.roche([(250,290), (262,280), (618,280), (630,290)], .8, .3)
        for x in (284, 358, 522, 596): col(M, x, 280, 128, 13, .75)
        col(M, 440, 280, 84, 13, .75, 1); M.roche(rect(258, 130, 408, 144), .8, .34); M.roche(rect(500, 130, 622, 144), .8, .34); M.roche([(250,130), (440,70), (470,80), (452,98), (420,108), (408,130)], .8, .3); M.roche([(500,130), (512,102), (546,104), (630,130)], .8, .3)
        M.roche([(452,302), (470,286), (500,296), (512,318), (470,322)], .8); M.sable(318, .9)
        # tête de statue à demi enfouie
        M.roche(forme((2,340), (0,268), (16,232), (48,220), (82,234), (94,270), (88,340)), .95, .34); M.pose(forme((22,278), (36,272), (46,280), (34,286)), .06); M.pose(forme((58,280), (68,272), (80,278), (70,286)), .06); M.m[tube(courbe((48,272), (54,296), (62,302), (50,304)), 2)] = .95; M.m[tube(courbe((32,320), (50,316), (68,320)), 2.4)] = .8; M.m[tube([(36,222), (30,244), (40,258), (34,268)], 1.8)] = .04; [M.roche(rond(12+i*13,234-math.sin(i*.6)*14,8,7), .9, .4) for i in range(6)]
        col(M, 628, 344, 210, 20, .9)
    def a(im, M, lum):
        q = random.Random(4)
        for i in range(26): x, y = 6+q.randrange(620), q.randrange(150, 282); (M.m[y, x] > .2 and M.m[y, x] < .6 and y < 290) and R(im, x, y, x+3, y+4, '#ffc23c' if (i+M.f) % 5 else '#ffe89a')
        for t, x in (('struct {', 334), ('}', 560)): lettre(im, x, 137, t, '#80a0b8', 1)
    return scene(CITE, d, ((162,150,310,1.1), (440,190,210,.62), (48,280,120,.9)), .06, .05, .05, amb=.12, apres=a)
G = dict(c_padding=(c_padding,6,0), c_union=(c_union,4,0), c_arrow=(c_arrow,8,0), c_list=(c_list,6,0), c_titan=(c_titan,6,0))
G.update({f'm6-deco{i}': (petit(lambda i=i: m6_deco(i)),1,0) for i in range(3)}); G.update({'m-boss6':(m_boss6,4,0),'d6-cite':(d_cite,3,0)})
CADRE = {'d6-cite':(0,W,0,H), 'c_titan':(40,340,57,360)}
