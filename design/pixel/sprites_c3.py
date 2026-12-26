"""Zone 3, Épave des Pointeurs (-300 m) : eau d'encre, laiton des lanternes."""
from outils_c import *
def c_null():
    """Un feu follet creux, au-dessus de la case 0x0 : un trou."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 164+4*s
        L.pose(rond(x, 290, 70, 13), .03, max_=False); L.pose(bord(masque(rond(x, 290, 70, 13)), 2), .75); L.pose(bord(masque(rond(x, 292, 52, 8))), .4)
        for i in range(4): u = x-30+i*20; L.pose(tube(courbe((u, y+56), (u+8*math.sin(ph+i), y+84), (u-6*math.sin(ph+i), y+108)), [13, 7, 1]), .45)
        c = forme((x-46,y+58), (x-60,y+8), (x-44,y-30), (x-28+4*s,y-66), (x-12,y-44), (x+4+6*math.sin(ph+1),y-98), (x+24,y-48), (x+42-4*s,y-62), (x+56,y-8), (x+48,y+56), (x+16,y+66), (x-16,y+66)); L.corps(c, .16, 1., 13, .5)
        L.pose(forme((x-26,y+34), (x-34,y+4), (x,y-26), (x+34,y+4), (x+26,y+34), (x,y+42)), .06, max_=False)
        im = L.sur
        for k in (-1, 1): F(im, rond(x+k*17, y-2, 10, 13), NOIR); R(im, x+k*17-2, y-3, x+k*17+2, y+(1 if f != 5 else -2), '#ffffff')
        F(im, rond(x, y+22, 6, 5+3*max(0, s)), NOIR); mot(im, x, y+48, 'NULL', '#c4fbf6', 2); mot(im, x, 290, '0x0', OJ if f % 4 < 3 else '#a03a34', 1); o.append(L.image(VERRE))
    return o
def c_wild():
    """Jamais initialisé : à chaque instant, une autre adresse et une autre direction."""
    o = []; ad = ['0x3F2','0xC0D','0x00A','0x9E1','0xFFF','0x71B','0x2A8','0xE44']; an = [.3, 3.6, 5.5, 2.2, 4.4, .9, 3., 5.]
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y, r = 320, 190, 62+5*s; globe(L, x, y, r, 20, ph); im = L.sur; a = an[f]; u = lambda t, z: (x+math.cos(t)*z, y+math.sin(t)*z)
        ligne(im, [u(a, r+2), u(a, r+36)], 4, '#ffffff'); F(im, [u(a-.13, r+32), u(a, r+52), u(a+.13, r+32)], '#ffffff')
        for k in (-1, 1): colere(im, x+k*24, y-22, 12, k)
        gueule(im, x, y-2, 17, 11, 5); pancarte(im, x, y+30, ad[f], '#fff0e0', 1); o.append(L.image(ROSE))
    return o
def c_deref():
    """Il serre l'étiquette (l'adresse) et ne voit pas la perle (la valeur)."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 310, 232+2*s; crabe(L, x, y, ph, (-88, -44+4*s, 27, 1), (84, -14, 17, 3))
        for k in (-1, 1): L.pose(tube([(x+k*16, y-34), (x+k*18, y-58)], 5), .55)
        px, py = x+128, 280; L.corps(rond(px, py, 19), .7, 1., 7, .2); im = L.sur
        R(im, x-90, y-104+4*s, x-86, y-84+4*s, OJ); pancarte(im, x-88, y-114+4*s, 'p=0x7F', OJ); mot(im, px, py, '42', NOIR, 2)
        for i in range(9): t = (i+f/N)/9; q = (x-60+t*(px-x+58), y-118-math.sin(t*3.14)*26+t*t*(py-y+92)); R(im, q[0]-1, q[1]-1, q[0]+2, q[1]+1, '#fff2d8')
        mot(im, x, y-15, '*p ?', '#fff2d8', 2)
        for k in (-1, 1): yeux(im, x+k*18, y-60, 8, -4, -2, f == 6)
        gueule(im, x, y+7, 18, 10, 5); o.append(L.image(CORAIL_))
    return o
def c_arith():
    """La règle est graduée en int : un pas = quatre cases."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); q = lambda i: 5*math.sin(ph-i*.8)
        p = courbe((430, 262), (438, 196+q(1)), (392, 150+q(2)), (340, 178+q(3)), (304, 226+q(4)), (252, 214+q(5)), (228, 168+q(6)), (240, 130)); m = tube(p, [6, 26, 40, 44, 42, 40, 38, 40]); L.corps(m, .28, 1., 9, .36, plus=.18*(np.hypot(X % 15-7, Y % 13-6) < 2.6)); L.pose(tube([(a+6, b-22) for a, b in p[:-6]], 3), .8)
        hx0, hy = 234, 116; L.corps(forme((hx0+30,hy+20), (hx0+26,hy-18), (hx0-4,hy-30), (hx0-44,hy-14), (hx0-62,hy-2), (hx0-20,hy+6), (hx0-54,hy+18+3*s), (hx0-20,hy+30), (hx0+10,hy+34)), .3, 1., 8, .34); im = L.sur
        F(im, [(hx0-56,hy-1), (hx0-14,hy+4), (hx0-48,hy+16+3*s)], NOIR); [F(im, [(hx0-48+i*9,hy-2+i), (hx0-42+i*9,hy-1+i), (hx0-45+i*9,hy+6+i)], '#ffffff') for i in range(4)]; colere(im, hx0-12, hy-10, 8, -1, OJ, f == 6)
        saut = (f//3) % 3
        for i in range(12): a = 206+i*19; on = i//4 == saut; R(im, a, 280, a+18, 298, (CI if on else '#24602a')); R(im, a+1, 281, a+17, 297, '#a8dc3c' if on and i % 4 == 0 else NOIR); 
        for i in range(3): w = 6+7*(i > 0); R(im, 206+i*76+38-w, 282, 206+i*76+38+w, 297, NOIR); mot(im, 206+i*76+38, 289, ['p', 'p+1', 'p+2'][i], '#ffffff' if i == saut else '#54a032', 1)
        o.append(L.image(CITRON))
    return o
CI = '#e8f86c'
def c_ghostship():
    """Il montre du doigt un navire qui n'existe plus : un contour en pointillés."""
    o = []; cx = 178
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); y = 160+2*s
        # manteau en lambeaux
        b = [(cx-118+i*26, 348+(9 if i % 2 else -9)+4*math.sin(ph+i)) for i in range(10)]; L.corps([(cx-54,y+44), (cx-104,y+78)]+b+[(cx+104,y+78), (cx+54,y+44)], .2, 1., 10, .4, plus=.1*(np.sin(X*.22+np.sin(Y*.05)*2) > .8)*(Y > y+90))
        for k in (-1, 1): L.corps([(cx+k*8,y+52), (cx+k*52,y+38), (cx+k*66,y+88), (cx+k*20,y+132)], .42, 1., 5, .3); [L.pose(rond(cx+k*17, y+112+j*26, 3.6), 1.) for j in range(3)]
        # barbe de fumée, crâne
        for i in range(9): u = cx-36+i*9; L.pose(tube(courbe((u,y+26), (u+5*math.sin(ph+i),y+58), (u-6*math.sin(ph+i*.9),y+88-abs(i-4)*8)), [12, 9, 2]), .5+.12*(i % 2))
        L.corps(forme((cx-44,y-24), (cx-46,y+6), (cx-28,y+30), (cx,y+36), (cx+28,y+30), (cx+46,y+6), (cx+44,y-24), (cx,y-36)), .5, 1., 9, .3)
        # tricorne
        L.corps(forme((cx-92,y-28), (cx-56,y-54), (cx-40,y-84), (cx,y-98), (cx+40,y-84), (cx+56,y-54), (cx+92,y-28), (cx+40,y-32), (cx,y-22), (cx-40,y-32)), .2, 1., 7, .34); L.pose(tube(courbe((cx-84,y-30), (cx-36,y-42), (cx,y-30), (cx+36,y-42), (cx+84,y-30)), 3), 1.)
        im = L.sur
        for k in (-1, 1): F(im, rond(cx+k*20, y-3, 13, 14), NOIR); F(im, rond(cx+k*20-k*2, y-2, 5 if f != 5 else 2), OJ); F(im, rond(cx+k*20-k*2, y-2, 2), '#ffffff')
        F(im, [(cx,y+8), (cx+5,y+17), (cx-5,y+17)], NOIR); R(im, cx-22, y+22, cx+23, y+30, NOIR); [R(im, cx-20+i*7, y+22, cx-15+i*7, y+29, '#b4ffe4') for i in range(6)]; mot(im, cx, y-62, '*p', OJ, 3)
        # bras tendu et navire libéré
        L.corps(tube(courbe((cx+92,y+92), (cx+118,y+70), (cx+112,y+36)), [30, 24, 18]), .3, 1., 6, .34); L.pose(tube([(cx+112,y+36), (cx+114,y+8)], 6, 4), .95); [L.pose(tube([(cx+102+i*7,y+34), (cx+101+i*7,y+24)], 5), .8) for i in range(2)]
        nx, ny = cx+116, 104-3*s; pointille(im, [(nx-34,ny+12), (nx+32,ny+12), (nx+20,ny+30), (nx-24,ny+30)], '#ffffff', f); pointille(im, [(nx-2,ny+6), (nx-2,ny-34), (nx+22,ny+4)], '#ffffff', f); pointille(im, [(nx-7,ny+6), (nx-7,ny-24), (nx-26,ny+4)], '#ffffff', f); mot(im, nx-2, ny+22, 'free', OJ, 1)
        # crochet
        L.corps(tube(courbe((cx-92,y+96), (cx-116,y+120), (cx-114,y+146)), [28, 22, 16]), .3, 1., 6, .34); ligne(im, courbe((cx-114,y+150), (cx-114,y+172), (cx-128,y+178), (cx-136,y+164)), 4, '#ffffff'); o.append(L.image(SPECTRE))
    return o
def m3_deco(v):
    L = Lueur(); x, y = 300, 240
    if v == 0: L.corps([(x-15,y), (x-15,y-13), (x+15,y-13), (x+15,y)], .3, 1., 4, .3); L.corps(forme((x-16,y-13), (x-12,y-23), (x+12,y-23), (x+16,y-13)), .4, 1., 4, .3); R(L.sur, x-2, y-13, x+3, y-7, '#ffffff')
    elif v == 1: L.pose(tube([(x,y-28), (x,y-3)], 4), .7); L.pose(tube([(x-9,y-22), (x+9,y-22)], 3), .7); L.pose(tube(courbe((x-15,y-10), (x-9,y-1), (x,y), (x+9,y-1), (x+15,y-10)), 4), .85); L.pose(bord(masque(rond(x,y-31,5)), 2), 1.)
    else: L.pose(tube([(x,y), (x-3,y-38)], 5, 3), .5); L.pose(tube([(x-16,y-27), (x+13,y-29)], 3), .6); L.corps([(x-14,y-26), (x+11,y-28), (x+5,y-13), (x,y-17), (x-9,y-10)], .3, .9, 3, .3)
    return L.image(EPAVE)
def m_boss3():
    o = []
    for f in range(4):
        L = Lueur(); s = math.sin(T2*f/4); x, y = 300, 238; L.corps([(x-14,y-34), (x-28,y-22), (x-30,y+s), (x-15,y-5), (x,y+1-s), (x+15,y-5), (x+30,y+s), (x+28,y-22), (x+14,y-34)], .25, 1., 5, .4); L.corps(rond(x,y-42,17,15), .5, 1., 4, .3); L.corps(forme((x-33,y-50), (x-18,y-58), (x-12,y-70), (x+12,y-70), (x+18,y-58), (x+33,y-50), (x,y-49)), .25, 1., 4, .3); im = L.sur
        for k in (-1, 1): F(im, rond(x+k*7,y-42,5,5), NOIR); R(im, x+k*7-1, y-43, x+k*7+1, y-41, OJ)
        R(im, x-7, y-34, x+8, y-31, NOIR); mot(im, x+1, y-60, '*p', OJ, 1); o.append(L.image(SPECTRE))
    return o
def d_epave():
    hub = [(420,122), (598,150), (566,198), (468,180), (300,146), (244,164)]
    def d(M):
        M.roche([(196,108), (236,120), (300,176), (420,204), (560,196), (660,160), (660,330), (250,330), (214,250)], .62, .3); coque = masque([(196,108), (236,120), (300,176), (420,204), (560,196), (660,160), (660,330), (250,330), (214,250)])
        for i in range(8): yy = 128+i*24; M.m[coque & (np.abs(Y-yy-46*np.sin(np.clip((X-196)/320, 0, 1.4)*1.7)) < .8)] = .62
        for i in range(34): a, b = M.r.randrange(230, 640), M.r.randrange(180, 320); M.m[b:b+14, a:a+1] = np.where(M.m[b:b+14, a:a+1] > 0, .5, 0)
        M.pose(tube([(196,108), (128,64)], 9, 5), .8); [M.pose(tube(courbe((162,86), (200+i*26,136+i*8), (300+i*40,150+i*20)), 1.6), .6) for i in range(3)]
        M.roche(tube([(438,204), (412,-10)], 15, 9), .7); M.roche(tube([(352,74), (498,50)], 8, 6), .7); v = [(360,78), (492,56), (478+4*math.sin(M.ph),120), (456,104), (438,146+3*math.sin(M.ph)), (410,112), (384,150), (374,110)]; m = M.roche(v, .6); M.m[m & (np.sin(X*.25+Y*.05) > .7)] = .5
        M.roche(tube([(588,190), (610,40)], 12, 8), .6); M.roche(tube([(560,90), (650,104)], 6), .6)
        for a, b in ((318,238), (384,250), (452,252), (520,246), (586,236)): M.pose(rond(a,b,13), .95); M.pose(rond(a,b,9), .1)
        M.pose(masque([(262,330), (258,262), (280,240), (300,268), (296,330)]), .03)
        M.sable(); M.roche(tube([(38,330), (60,236)], 10), .9); M.roche(tube(courbe((8,286), (20,318), (44,326), (74,322), (92,296)), 11), .9); M.roche(tube([(38,250), (86,262)], 7), .9); M.m[bord(masque(rond(62,226,12)), 4)] = 1.1
        for i in range(12): M.m[bord(masque(rond(70+i*9,224+i*8+(i % 2)*2,6,4)), 2)] = .7
        M.roche([(516,332), (512,300), (572,298), (578,332)], .9); M.roche(forme((510,300), (516,276), (566,272), (574,298)), .9); M.roche([(396,334), (392,300), (400,292), (424,292), (432,300), (428,334)], .8); M.m[tube([(392,304), (431,304)], 3)] = 1.
    def a(im, M, lum):
        for i, (x, y) in enumerate(((318,238), (384,250), (452,252), (520,246), (586,236))):
            if i in (0, 1, 3) and not (i == 1 and M.f == 2): F(im, rond(x,y,8), '#ecbc58'); F(im, rond(x-1,y-1,5), '#fff2c0'); R(im, x-9, y-1, x+9, y+1, '#6a5048'); R(im, x-1, y-9, x+1, y+9, '#6a5048'); lampe(im, x, y, '#b0743c', 24, .5)
        for i in range(16): x, y = 516+M.r.randrange(56), 300-M.r.randrange(8); R(im, x, y, x+3, y+2, '#ffe89a' if (i+M.f) % 4 else '#ffffff')
    return scene(EPAVE, d, ((162,150,330,1.15), (330,250,130,.8), (540,270,130,.8)), .2, .06, .07, apres=a)
P_ = petit
G = dict(c_null=(c_null,8,0), c_wild=(c_wild,5,0), c_deref=(c_deref,7,0), c_arith=(c_arith,6,0), c_ghostship=(c_ghostship,7,0))
G.update({f'm3-deco{i}': (P_(lambda i=i: m3_deco(i)),1,0) for i in range(3)}); G.update({'m-boss3':(m_boss3,4,0),'d3-epave':(d_epave,3,0)})
CADRE = {'d3-epave':(0,W,0,H), 'c_ghostship':(30,336,57,360)}
