"""Zone 4, Forêt de Varech (-700 m) : vert de bouteille, presque plus de jour."""
from outils_c import *
def c_nul():
    """Ses lettres s'arrêtent, pas elle : après le mot, elle lit n'importe quoi."""
    o = []; bruit_ = '#%?@&$!~'
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); q = lambda i: 5*math.sin(ph-i*.7)
        p = courbe((250,120), (330,112+q(1)), (404,138+q(2)), (392,190+q(3)), (320,198+q(4)), (246,206+q(5)), (238,258+q(6)), (320,276+q(7)), (416,268+q(8)), (446,240+q(9))); L.corps(tube(p, [32,34,34,34,34,32,30,26,18,4]), .28, 1., 8, .34, plus=.12*(np.sin(X*.5+Y*.3) > .75))
        x, y = 236, 118; L.corps(forme((x+26,y-18), (x-4,y-24), (x-40,y-8), (x-46,y+2), (x-12,y+4), (x-40,y+14+3*s), (x-10,y+24), (x+26,y+18)), .32, 1., 7, .34); im = L.sur; F(im, [(x-42,y+2), (x-8,y+4), (x-36,y+12+3*s)], NOIR); [F(im, [(x-38+i*8,y+1), (x-33+i*8,y+1), (x-36+i*8,y+7)], '#fffbe0') for i in range(3)]; yeux(im, x-4, y-9, 7, -2, 0, f == 5)
        t = 'BONJOUR'; n = 17
        for i in range(n):
            a = p[int(9+i*(len(p)-20)/n)]; g = i >= len(t); mot(im, a[0], a[1], bruit_[(i*3+f*(1+i % 3)) % 8] if g else t[i], ('#ff5d5d' if (i+f) % 3 else '#ffb0a0') if g else '#ffffff', 2)
        o.append(L.image(AMBRE))
    return o
def c_strcpy():
    """Le tableau a huit cases. Le poisson en fait treize."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 190+2*s; q = lambda u: 5*math.sin(ph-u*.02)*(max(0, u)/110)**2
        L.corps(forme((x+92,y+q(92)), (x+138,y-36+q(130)), (x+122,y+q(120)), (x+138,y+34+q(130))), .3, .95, 5, .3, plus=.2*(np.sin(Y*.8) > .5))
        for a, b in ((-1, 34), (1, 30)): L.corps(forme((x+22,y+a*20), (x+44,y+a*(20+b)), (x+64,y+a*18)), .3, .9, 4, .3)
        L.corps(forme((x-124,y+4), (x-84,y-20), (x-20,y-31), (x+50,y-22), (x+102,y+q(100)), (x+50,y+20), (x-20,y+30), (x-80,y+28)), .26, 1., 9, .36, plus=.16*(np.sin(X*.24+np.abs(Y-y)*.12) > .8)*(X > x-50)); im = L.sur
        gg = 3+3*max(0, s); F(im, [(x-122,y+4), (x-66,y+4), (x-74,y+12+gg), (x-110,y+13+gg)], NOIR)
        for i in range(7): F(im, [(x-118+i*8,y+3), (x-111+i*8,y+3), (x-115+i*8,y+12)], '#ffffff'); F(im, [(x-108+i*5,y+14+gg), (x-103+i*5,y+14+gg), (x-105+i*5,y+7+gg)], '#ffffff')
        colere(im, x-76, y-9, 9, -1, '#ff5d5d', f == 5)
        for i in range(8): a = x-32+i*16; R(im, a, y+40, a+17, y+58, '#98bcd0'); R(im, a+1, y+41, a+16, y+57, NOIR); mot(im, a+8, y+49, 'barracud'[i], '#ffffff', 1)
        for i in range(2): a = x+98+i*17; on = (f-i) % 8 < 5; pointille(im, rect(a, y+40, a+17, y+58), '#ff5d5d', f, 1); mot(im, a+8, y+49, ('a', '\\0')[i], '#ff5d5d', 1) if on else None
        pointille(im, rect(x-34, y-48, x+98, y+62), OJ, f, 2); mot(im, x+32, y-58, 'char t[8]', OJ, 1); o.append(L.image(ACIER))
    return o
def c_offby1():
    """Cinq cases, six tentacules."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 122+3*s
        for i in range(6):
            u = 238+i*33; L.pose(m := tube(courbe((x-26+i*10.5,y+48), (x-40+i*17,y+82+4*math.sin(ph+i)), (u+5*math.sin(ph+i*1.3),y+118), (u,276-(6*abs(s) if i == 5 else 0))), [12, 10, 7, 5]), .4+.16*(i == 5)); L.pose(bord(m), .85)
        for k in (-1, 1): L.corps(forme((x+k*28,y-46), (x+k*58,y-26+5*math.sin(ph+k)), (x+k*56,y+10+4*s), (x+k*30,y+30)), .24, .9, 4, .3, plus=.2*(np.sin(Y*.8) > .4))
        L.corps(forme((x,y-72), (x+30,y-48), (x+38,y), (x+30,y+42), (x,y+58), (x-30,y+42), (x-38,y), (x-30,y-48)), .28, 1., 9, .36, plus=.2*(np.sin(Y*.45+3*np.sin(X*.07)) > .6)*(Y < y)); im = L.sur; mot(im, x, y-24, 'i<=5', '#fff2d8', 2); [yeux(im, x+k*17, y+22, 11, 0, 3, f == 4) for k in (-1, 1)]
        for i in range(5): a = 222+i*33; R(im, a, 276, a+32, 300, '#ff8a5c'); R(im, a+2, 278, a+30, 298, NOIR); mot(im, a+16, 289, str(i), '#fff2d8', 2)
        c = OJ if f % 4 < 2 else '#ee4a4a'; pointille(im, rect(389, 276, 420, 300), c, f); mot(im, 404, 289, '5', c, 2); o.append(L.image(CORAIL_))
    return o
def c_literal():
    """Un mot sous cadenas. Elle essaie quand même d'y écrire."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 142+4*s
        for i in range(9): u = x-52+i*13; p = courbe((u,y+30), (u+7*math.sin(ph+i),y+68), (u-8*math.sin(ph+i*.8),y+104), (u+6*math.sin(ph+i*1.2),y+134+(i % 3)*9)); L.pose(tube(p, [6, 4, 1.5]), .45); [L.pose(rond(*a, 1.7), .95) for a in p[(f+i) % 5::7]]
        L.corps(forme((x-74,y+30), (x-70,y-18), (x-40,y-54), (x,y-64), (x+40,y-54), (x+70,y-18), (x+74,y+30), (x+46,y+22), (x+24,y+33), (x,y+24), (x-24,y+33), (x-46,y+22)), .2, 1., 10, .42, plus=.14*(np.abs(((np.arctan2(Y-y-60, X-x)*5) % 1)-.5) > .44)); im = L.sur
        ec = f in (3, 4); mot(im, x, y-26, '"mXt"' if ec else '"mot"', '#ff4a9c' if ec else '#ffffff', 2); [yeux(im, x+k*24, y, 8, 0, 1, f == 5, '#eae2ff') for k in (-1, 1)]
        yy = y+46+(3 if ec else 0); xx = x+(2 if f == 3 else -2 if f == 4 else 0); im[bord(masque(rond(xx, yy-10, 10, 12)), 3) & (Y < yy-4)] = hx('#ffe89a'); F(im, [(xx-15,yy-6), (xx+15,yy-6), (xx+15,yy+17), (xx-15,yy+17)], NOIR); F(im, [(xx-13,yy-4), (xx+13,yy-4), (xx+13,yy+15), (xx-13,yy+15)], OJ); F(im, rond(xx, yy+3, 3.4), NOIR); R(im, xx-1, yy+4, xx+2, yy+11, NOIR); o.append(L.image(LILAS))
    return o
def c_overflow():
    """Huit cases devant lui. Il en remplit dix."""
    o = []; cx = 190
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); y = 200+2*s
        for k in (-1, 1): L.corps(forme((cx+k*96,y-10), (cx+k*144,y-64+6*s), (cx+k*146,y-6), (cx+k*138,y+54+6*s), (cx+k*96,y+50)), .22, .95, 6, .34, plus=.2*(np.sin(Y*.35+X*.1*k) > .6)); L.corps(tube(courbe((cx+k*56,y-84), (cx+k*88,y-112), (cx+k*84,y-142)), [24, 15, 2]), .4, 1., 5, .36)
        c = forme((cx-118,y+20), (cx-112,y-46), (cx-72,y-92), (cx,y-108), (cx+72,y-92), (cx+112,y-46), (cx+118,y+20), (cx+104,y+96), (cx+60,y+136), (cx-60,y+136), (cx-104,y+96)); L.corps(c, .22, 1., 16, .42, plus=.12*(np.hypot((X-cx) % 17-8, (Y-y) % 13-6) > 7)*(Y < y-20)+.12*(bruit(W, H, 9, 4, 2) > .62))
        for i in range(5): L.pose(tube(courbe((cx-34+i*17,y-100), (cx-30+i*15,y-78), (cx-26+i*13,y-58)), 3, 1), .75)
        gu = 58+4*s; L.pose(rond(cx, y+52, 98, gu+4), 1., max_=False); L.pose(rond(cx, y+52, 95, gu), .05, max_=False); L.pose(rond(cx, y+66, 60, gu*.6), .16, max_=False); im = L.sur
        for i in range(13): a = math.pi*(1.1+.8*i/12); c0, s0 = math.cos(a), math.sin(a); l = 27+(i % 2)*13; F(im, [(cx+c0*95-7,y+52+s0*gu-1), (cx+c0*95+7,y+52+s0*gu-1), (cx+c0*84,y+52+s0*gu+l)], '#ffffff' if i < 8 else '#c4fbf6')
        for i in range(11): a = math.pi*(.13+.74*i/10); c0, s0 = math.cos(a), math.sin(a); F(im, [(cx+c0*93-7,y+53+s0*gu), (cx+c0*93+7,y+53+s0*gu), (cx+c0*84,y+53+s0*gu-20-(i % 2)*8)], '#ffffff' if i > 4 else '#c4fbf6')
        for k in (-1, 1): colere(im, cx+k*60, y-40, 16, k, '#ff5d5d', f == 5)
        plein = 5+f if f < 6 else 10
        for i in range(10):
            a = cx-140+i*28; hors = i > 7; col = ('#ff5d5d' if (f+i) % 2 else '#ffb0a0') if hors else '#66ccec'
            if hors and i >= plein: continue
            R(im, a, 326, a+27, 350, col); R(im, a+2, 328, a+25, 348, NOIR if i >= plein or not hors else '#661440'); mot(im, a+14, 338, 'A' if i < plein else str(i), '#ffffff' if i < plein else '#1c64b4', 2)
        o.append(L.image(VERRE))
    return o
def m4_deco(v):
    L = Lueur(); x, y = 300, 240
    if v < 2:
        h = (40, 27)[v]
        for j, d in ((-8, .75), (0, 1), (8, .62))[:3 if v == 0 else 2]:
            p = courbe((x+j,y), (x+j+4,y-h*d*.35), (x+j-3,y-h*d*.7), (x+j+2,y-h*d)); L.pose(tube(p, 3, 1.5), .6); [L.pose(forme((a,b), (a+(5 if i % 2 else -5),b-6), (a+(8 if i % 2 else -8),b-3)), .85) for i, (a, b) in enumerate(p[2::4])]
    else: [(L.corps(rect(x-20+i*13,y-13,x-8+i*13,y), .25, 1., 3, .2), mot(L.sur, x-14+i*13, y-6, str(i), '#fafcc4', 1)) for i in range(3)]
    return L.image(VARECH if v != 1 else CITRON)
def m_boss4():
    o = []
    for f in range(4):
        L = Lueur(); s = math.sin(T2*f/4); x, y = 300, 240; [L.corps(tube(courbe((x+k*13,y-46), (x+k*22,y-55), (x+k*20,y-66)), [7, 5, 1]), .5, 1., 3, .3) for k in (-1, 1)]; L.corps(forme((x-33,y-4), (x-33,y-30), (x-18,y-50), (x+18,y-50), (x+33,y-30), (x+33,y-4), (x+20,y), (x-20,y)), .24, 1., 6, .4); im = L.sur; h = 21+s; F(im, rond(x,y-15,25,h*.62), NOIR); [F(im, [(x-20+i*8-3,y-27+abs(i-2.5)*2), (x-20+i*8+4,y-27+abs(i-2.5)*2), (x-20+i*8,y-17)], '#ffffff') for i in range(6)]; [F(im, [(x-15+i*8-3,y-3), (x-15+i*8+4,y-3), (x-15+i*8,y-11)], '#c4fbf6') for i in range(5)]; [colere(im, x+k*15, y-36, 6, k, '#ff5d5d') for k in (-1, 1)]; o.append(L.image(VERRE))
    return o
def d_varech():
    def tige(M, x, b, v, seed, w=4, haut=-10):
        q = random.Random(seed); fl = lambda y: x+(10+4*math.sin(M.ph+seed))*math.sin(y*.018+seed+M.ph*0)+3*math.sin(M.ph+y*.02+seed); ys = list(range(int(b), haut, -12)); p = [(fl(y), y) for y in ys]; M.m[tube(p, w, w*.7)] = v
        for i, (a, y) in enumerate(p[1:]):
            k = 1 if i % 2 else -1; l = q.randint(18, 34)*w/4; m = masque(forme((a, y), (a+k*l*.5, y-9*w/4), (a+k*l, y-4-5*math.sin(M.ph+i)), (a+k*l*.5, y+2))); M.m[m] = v*.42; M.m[bord(m)] = v*.95; M.pose(rond(a+k*3, y, 2.2*w/4), v*1.2)
    def d(M):
        for i in range(15): tige(M, 14+i*45, 330, .3, i+40, 3)
        for x, h in ((230,60), (330,40), (470,70), (600,50)): M.roche(forme((x-60,335), (x-40,335-h*.7), (x,335-h), (x+44,335-h*.6), (x+64,335)), .5)
        for i, x in enumerate((44, 296, 372, 452, 548, 616)): tige(M, x, 332, .72, i+3, 5)
        M.sable(320)
        for i in range(7): x = 332+i*44; M.roche(rect(x, 306, x+40, 334), .85, .2)
        tige(M, 4, 350, 1., 60, 7); tige(M, 640, 356, .9, 61, 7)
    def a(im, M, lum):
        for i in range(7): lettre(im, 353+i*44, 320, str(i) if i < 6 else '\\0', '#c8e054' if (M.f+i) % 7 != 4 else '#ffffff', 1)
        for i in range(50): x, y = M.r.randrange(W), M.r.randrange(30, 320); (i+M.f) % 4 and R(im, x, y, x+2, y+2, hx_('#c8e054', .3+.6*min(1, lum[y, x])))
    return scene(VARECH, d, ((162,150,320,1.15), (450,310,190,.6)), .2, .04, .1, amb=.13, apres=a)
def hx_(c, k): return '#%02x%02x%02x' % tuple(int(v*255*k) for v in hx(c))
G = dict(c_nul=(c_nul,7,0), c_strcpy=(c_strcpy,7,0), c_offby1=(c_offby1,7,0), c_literal=(c_literal,7,0), c_overflow=(c_overflow,6,0))
G.update({f'm4-deco{i}': (petit(lambda i=i: m4_deco(i)),1,0) for i in range(3)}); G.update({'m-boss4':(m_boss4,4,0),'d4-varech':(d_varech,3,0)})
CADRE = {'d4-varech':(0,W,0,H), 'c_overflow':(40,340,57,360)}
