"""Zone 5, Grottes du Tas (-1500 m) : violet, cristaux, blocs alloués."""
from outils_c import *
def bloc(im, x, y, t, c, w=17, h=11, plein=None): R(im, x-w, y-h, x+w, y+h, c); R(im, x-w+2, y-h+2, x+w-2, y+h-2, plein or NOIR); lettre(im, x, y, t, c if not plein else NOIR, 1)
def c_leak():
    """Derrière elle, des blocs que personne ne rendra."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, sol = 286, 300; e = 5*s
        L.pose([(x+60,sol-7), (x+176,sol-4), (x+176,sol), (x+40,sol)], .34); [L.pose(rond(x+88+i*17+3*math.sin(ph+i), sol-4, 6, 3), .75) for i in range(5)]
        L.corps(forme((x-84-e,sol), (x-88-e,sol-34), (x-74,sol-74), (x-40,sol-88), (x+2,sol-78+e*.5), (x+46,sol-54), (x+86+e,sol-20), (x+104+e,sol)), .26, 1., 12, .42, plus=.16*(np.hypot((X-x) % 19-9, (Y-3) % 15-7) < 3)*(X > x-40)); [L.pose(tube(courbe((x-62+k*22,sol-76), (x-66+k*26,sol-100), (x-70+k*30+3*s,sol-120)), 8, 6), .5) for k in (0, 1)]
        for i in range(5): L.pose(tube([(x-20+i*18,sol-66+i*9), (x-14+i*18,sol-34+i*5)], 3, 1), .8)
        im = L.sur; [yeux(im, x-70+k*30+3*s, sol-124, 9, -2, 1, f == 5) for k in (0, 1)]; F(im, rond(x-60, sol-44, 13, 9+4*max(0, s)), NOIR); F(im, rond(x-60, sol-39+2*max(0, s), 7, 4), '#ff4a9c'); mot(im, x+8, sol-26, 'malloc', '#ffffff', 2)
        for i in range(2): t = (i+f/N)/2; xx = x+98+t*84; bloc(im, xx, sol-20-(6*math.sin(t*3.1)), ['16','32'][i], '#74ec7c' if t < .7 else '#128444')
        o.append(L.image(EMER))
    return o
def c_dangle():
    """Elle garde la laisse d'un bloc déjà rendu."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 140-3*s; b = 20*s
        L.pose(m := tube(courbe((x,y+44), (x+10*s,y+84), (x-8*s,y+118), (x,254)), [9, 5, 3]), .6)
        L.corps(forme((x-18,y-42), (x-46,y-34), (x-88,y-18-b*.6), (x-124,y+12-b), (x-84,y+18-b*.4), (x-36,y+38), (x,y+52), (x+36,y+38), (x+84,y+18-b*.4), (x+124,y+12-b), (x+88,y-18-b*.6), (x+46,y-34), (x+18,y-42), (x,y-34)), .22, 1., 11, .4, plus=.16*(np.sin(np.abs(X-x)*.2+Y*.1) > .82)); [L.corps(tube(courbe((x+k*14,y-38), (x+k*22,y-56), (x+k*13,y-66)), 9, 4), .5, 1., 3, .3) for k in (-1, 1)]
        im = L.sur; [yeux(im, x+k*32, y-20, 9, 0, 3, f == 5) for k in (-1, 1)]; F(im, [(x-15,y-2), (x+15,y-2), (x+9,y+5), (x-9,y+5)], NOIR); mot(im, x, y+24, 'p', '#ffffff', 3)
        pointille(im, rect(x-44, 254, x+44, 298), '#ffe89a', f); mot(im, x, 277, 'free' if f % 4 < 3 else '????', OJ, 2); o.append(L.image(VERRE))
    return o
def c_double():
    """Un seul bloc, deux free. Le sol se fend."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 226+2*s; a = 6*max(0, s); b = 6*max(0, -s); crabe(L, x, y, ph, (-78, -62-a, 27, a*.6), (78, -62-b, 27, b*.6)); [L.corps(tube(courbe((x+k*32,y-32), (x+k*42,y-48), (x+k*36,y-60)), [12, 7, 1]), .5, 1., 3, .3) for k in (-1, 1)]; im = L.sur
        for k, d in ((-1, a), (1, b)): pancarte(im, x+k*78, y-122-d, 'free(p)', OJ if d > 1 else '#ff8a5c')
        for p in ([(x-6,y-40), (x+4,y-28), (x-5,y-20), (x+3,y-14)], [(x+3,y-14), (x+16,y-10)], [(x-5,y-20), (x-18,y-15)]): ligne(im, p, 2, NOIR)
        [colere(im, x+k*22, y-8, 11, k, OJ, f == 6) for k in (-1, 1)]; gueule(im, x, y+9, 20, 12, 6)
        for k in (-1, 1): ligne(im, [(x+k*4,300), (x+k*26,296+k), (x+k*40,302), (x+k*(64+3*s),298), (x+k*(84+4*s),303)], 2.4, '#ff8a5c')
        o.append(L.image(CORAIL_))
    return o
def spirale(L, x, y, r, v=1.):
    L.corps(rond(x, y, r, r*.96), .28*v, 1.*v, 10, .36*v, plus=.18*v*(np.abs(((np.arctan2(Y-y, X-x)*3.2+np.hypot(X-x, Y-y)*.06) % 1)-.5) > .4)); L.pose(tube([(x+math.cos(t*.22)*r*.97*math.exp(-t*.055), y+math.sin(t*.22)*r*.93*math.exp(-t*.055)) for t in range(60)], 3, 1), 1.*v)
def c_realloc():
    """Il a déménagé ; l'ancienne coquille n'est plus qu'un contour."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 352, 170+4*s
        for i in range(8): b = y+26+i*6; L.pose(m := tube(courbe((x-52,b-6), (x-86,b+6*math.sin(ph+i)), (x-112,b+10+7*math.sin(ph+i*.8)), (x-126-(i % 3)*7,b+4*math.sin(ph+i))), [10, 7, 2]), .46); L.pose(bord(m), .85)
        L.corps(forme((x-78,y+6), (x-60,y-24), (x-20,y-20), (x-6,y+40), (x-30,y+68), (x-64,y+60)), .4, 1., 7, .34); spirale(L, x+12, y-10, 78); im = L.sur; yeux(im, x-58, y+18, 11, -3, 0, f == 5); pancarte(im, x+18, y+34, '0xF4', '#ffffff', 2)
        xx, yy = 226, 268; pointille(im, rond(xx, yy, 36, 33), '#e07a2c', f); pointille(im, rond(xx+4, yy-2, 17, 15), '#a03a34', f, 1); mot(im, xx, yy, '0xA0', '#e07a2c', 1)
        for i in range(5): t = (i+f/N)/5; q = (xx+40+t*56, yy-12-34*math.sin(t*2)); R(im, q[0]-2, q[1]-2, q[0]+2, q[1]+2, OJ)
        o.append(L.image(AMBRE))
    return o
def c_heap():
    """Sa chevelure : un serpent par bloc jamais libéré."""
    o = []; cx, T_ = 190, ['8','16','32','64','128','64','32','16','8']
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); y = 226; tt = []
        L.corps([(cx-40,y+66), (cx-108,y+98), (cx-128,361), (cx+128,361), (cx+108,y+98), (cx+40,y+66)], .22, 1., 9, .36, plus=.14*(np.hypot((X-cx) % 14-7, Y % 10-5) > 5.6)); L.corps(rect(cx-22,y+50,cx+22,y+92), .3, .8, 6, .3)
        for i in range(9):
            a = math.pi*(1.03+.94*i/8); k = math.cos(a); w = 7*math.sin(ph+i*1.3); r = 122 if i % 2 else 134; e = (cx+k*(r-6)+w, y-18+math.sin(a)*(r+2)+4*math.sin(ph*1+i)); b = (cx+k*44, y-26+math.sin(a)*34); md = (cx+k*88-w*1.6-math.sin(a)*13, y-22+math.sin(a)*82+k*13)
            m = tube(courbe(b, md, e), [19, 15, 11]); L.corps(m, .3, .95, 5, .34, plus=.16*(np.sin(X*.5+Y*.5) > .6)); L.corps(rond(*e, 12, 9), .42, 1., 4, .34); tt.append((*e, i))
        L.corps(forme((cx-54,y-22), (cx-58,y+10), (cx-38,y+50), (cx,y+70), (cx+38,y+50), (cx+58,y+10), (cx+54,y-22), (cx,y-52)), .34, 1., 11, .4); L.pose(tube(courbe((cx-50,y-30), (cx,y-48), (cx+50,y-30)), 6), .9)
        im = L.sur
        for a, b, i in tt:
            [R(im, a+k*5-1, b-3, a+k*5+2, b, OJ) for k in (-1, 1)]
            if (i+f) % 4 == 0: ligne(im, [(a, b+6), (a, b+12)], 1.6, '#ff4a9c')
        for i in (1, 3, 5, 7): a, b, _ = tt[i]; bloc(im, a, b+22, T_[i], '#c4ffb0', 14, 9)
        for k in (-1, 1):
            ex, ey = cx+k*25, y+2; F(im, [(ex-k*20,ey+3), (ex-k*4,ey-13), (ex+k*22,ey-17), (ex+k*21,ey+5), (ex,ey+15)], NOIR)
            for j in range(4): r = (12-(j*4+f*.5) % 16+0) % 16*.75; (r > 1) and F(im, rond(ex, ey, r), '#fff27a' if j % 2 else '#c05a10')
            F(im, rond(ex, ey, 2.4), '#ffffff')
        F(im, [(cx-24,y+36), (cx-8,y+31), (cx,y+34), (cx+8,y+31), (cx+24,y+36), (cx+12,y+49), (cx-12,y+49)], NOIR); [F(im, [(cx+k*12-4,y+34), (cx+k*12+4,y+34), (cx+k*12,y+46)], '#ffffff') for k in (-1, 1)]; ligne(im, [(cx-4,y+20), (cx,y+24), (cx+4,y+20)], 2, NOIR); o.append(L.image(EMER))
    return o
def cristal(L, x, y, h, w, a=0, v=1.): t = (x+a, y-h); L.corps([(x-w,y), (x-w*.9+a*.6,y-h*.7), t, (x+w*.9+a*.6,y-h*.7), (x+w,y)], .3*v, 1.*v, 3, .3*v); L.pose([(x+w*.1+a*.6,y-h*.62), t, (x+w*.9+a*.6,y-h*.7), (x+w,y), (x+w*.2,y)], .62*v)
def m5_deco(v):
    L = Lueur(); x, y = 300, 240
    if v == 0: cristal(L, x-9, y, 20, 5, -4); cristal(L, x+9, y, 24, 5, 4); cristal(L, x, y, 36, 7)
    elif v == 1: cristal(L, x-6, y, 15, 5, -3); cristal(L, x+5, y, 21, 5, 2)
    else: L.corps(rect(x-14,y-12,x,y), .3, 1., 3, .3); L.corps(rect(x+1,y-12,x+15,y), .3, 1., 3, .3); L.corps(rect(x-7,y-25,x+8,y-13), .4, 1., 3, .3)
    return L.image([TAS, VERRE, TAS][v])
def m_boss5():
    o = []
    for f in range(4):
        L = Lueur(); ph = T2*f/4; x, y = 300, 240; L.corps([(x-10,y-12), (x-28,y), (x+28,y), (x+10,y-12)], .3, 1., 4, .3)
        for i in range(7): a = math.pi*(1.04+.92*i/6); e = (x+math.cos(a)*31+2*math.sin(ph+i), y-34+math.sin(a)*31); L.pose(tube(courbe((x+math.cos(a)*12,y-34+math.sin(a)*10), (x+math.cos(a)*24-5*math.sin(a),y-34+math.sin(a)*20), e), [7, 6, 4]), .55); L.pose(rond(*e, 4.4, 3.4), .9)
        L.corps(forme((x-16,y-40), (x-14,y-20), (x,y-9), (x+14,y-20), (x+16,y-40), (x,y-49)), .36, 1., 5, .4); im = L.sur; [colere(im, x+k*7, y-31, 5, k) for k in (-1, 1)]; R(im, x-5, y-19, x+6, y-16, NOIR); o.append(L.image(EMER))
    return o
def d_tas():
    def cr(M, x, y, h, w, a, v): M.roche([(x-w,y), (x-w*.9+a*.6,y-h*.7), (x+a,y-h), (x+w*.9+a*.6,y-h*.7), (x+w,y)], v, .4); M.pose([(x+w*.1+a*.6,y-h*.62), (x+a,y-h), (x+w*.9+a*.6,y-h*.7), (x+w,y), (x+w*.2,y)], v*.7); M.m[tube([(x+w*.1+a*.6,y-h*.62), (x+w*.15,y)], 1.4)] = v
    def d(M):
        q = random.Random(9); fond = Y > 232-40*bruit(W, 1, (60,1), 3)[0]; M.m[fond] = .16; M.m[bord(fond)] = .5
        for x, h, w in ((70,60,26), (196,96,30), (300,50,20), (420,110,34), (540,70,26), (620,120,30)): M.roche([(x-w,0), (x+w,0), (x+w*.35,h*.6), (x,h), (x-w*.4,h*.55)], .5, .3)
        for i in range(26): x = q.randrange(W); h = q.randint(14, 54); M.roche([(x-9,-2), (x+9,-2), (x+1,h)], .75, .3)
        for x, y, h, w, a, v in ((230,300,60,9,-12,.6), (250,304,84,11,4,.6), (270,304,50,8,14,.6), (470,300,90,12,-16,.6), (496,304,120,15,2,.65), (524,304,74,11,18,.6)): cr(M, x, y, h, w, a, v)
        M.sable(314, .8, False); m = Y > 316; M.m[m & (bruit(W, H, (16,8), 8) > .58)] = .4
        for x, y, h, w, a in ((22,336,96,13,-10), (46,340,64,11,10), (6,340,56,10,-8), (606,346,110,15,8), (578,348,70,11,-14), (632,348,70,12,14)): cr(M, x, y, h, w, a, 1.)
        for i, (x, y) in enumerate(((330,334), (364,334), (398,334), (347,312), (381,312), (364,290))): M.roche(rect(x-16, y-21, x+16, y), .9, .3)
    def a(im, M, lum):
        for i, (x, y) in enumerate(((330,334), (364,334), (398,334), (347,312), (381,312), (364,290))): lettre(im, x, y-11, ['16','32','8','64','16','4'][i], '#dc94f0' if (i+M.f) % 6 else '#ffffff', 1)
        for x, y, c in ((24,270,'#a454d0'), (496,220,'#6830a0'), (606,280,'#a454d0'), (250,250,'#6830a0')): lampe(im, x, y, c, 26, .4+.08*math.sin(M.ph+x))
    return scene(TAS, d, ((162,150,300,1.1), (30,290,120,.9), (500,250,150,.7), (606,290,120,.8), (364,300,100,.7)), .04, .06, 0, amb=.12, apres=a)
G = dict(c_leak=(c_leak,7,0), c_dangle=(c_dangle,7,0), c_double=(c_double,7,0), c_realloc=(c_realloc,7,0), c_heap=(c_heap,7,0))
G.update({f'm5-deco{i}': (petit(lambda i=i: m5_deco(i)),1,0) for i in range(3)}); G.update({'m-boss5':(m_boss5,4,0),'d5-tas':(d_tas,3,0)})
CADRE = {'d5-tas':(0,W,0,H), 'c_heap':(40,340,57,360)}
