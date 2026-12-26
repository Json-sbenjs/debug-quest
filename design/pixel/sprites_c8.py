"""Zone 8, Fosse du Noyau (-11000 m) : plus de couleur, sauf celles du Noyau : cyan et magenta."""
from outils_c import *
NOYAU = [hx('#'+c) for c in '010106 06102a 0c2458 1450a0 1c90d8 3af0f0 b0ffff ffffff'.split()]
def glisse(a, y0, h, dx):
    c, v = a[0].copy(), a[1].copy(); y0, h = int(y0), int(h); c[y0:y0+h] = np.roll(c[y0:y0+h], dx, 1); v[y0:y0+h] = np.roll(v[y0:y0+h], dx, 1); return c, v
def c_macro():
    """Le leurre dit CARRE(x). Dans le ventre, le texte recopié tel quel : 1+2*1+2."""
    o = []
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 334, 206+3*s; g = 4*max(0, s)
        L.corps(forme((x+70,y), (x+112,y-34+5*s), (x+104,y), (x+112,y+36-5*s)), .28, .95, 5, .34, plus=.2*(np.sin(Y*.7) > .5)); L.corps(forme((x-6,y-54), (x+20,y-84+3*s), (x+52,y-52)), .28, .9, 4, .34)
        L.corps(forme((x-86,y+2), (x-62,y-44), (x-10,y-66), (x+46,y-52), (x+84,y-6), (x+66,y+44), (x+10,y+66), (x-50,y+60), (x-78,y+36)), .2, .95, 12, .36, plus=.12*(bruit(W, H, 7, 3, 2) > .6)); px, py = x-108+4*math.sin(ph), y-74+3*s; L.pose(tube(courbe((x-26,y-62), (x-50,y-106), (x-92,y-110), (px,py-14)), [6, 4, 2.4]), .7); im = L.sur
        F(im, [(x-90,y+2), (x-26,y+6), (x-20,y+22+g), (x-46,y+42+g), (x-80,y+38+g)], NOIR); [F(im, [(x-86+i*12,y+2), (x-78+i*12,y+3), (x-82+i*12,y+20+(i % 2)*7)], '#ffffff') for i in range(5)]; [F(im, [(x-78+i*11,y+38+g), (x-70+i*11,y+39+g), (x-73+i*11,y+22+g-(i % 2)*5)], '#eae2ff') for i in range(4)]
        yeux(im, x-36, y-22, 12, -3, 0, f == 5); L.pose(rond(px, py, 17+s), 1.); L.pose(bord(masque(rond(px, py, 23+2*s))) & (TR > .3), .8); lettre(im, px+1, py, 'x*x', '#1a1240', 1); R(im, x-14, y+20, x+66, y+38, NOIR); mot(im, x+26, y+29, '1+2*1+2'[:max(1, f+1)] if f < 7 else '= 5', '#ffffff' if f < 7 else OJ, 1); o.append(L.image(LILAS))
    return o
def c_seqpt():
    """Deux cloches tirent sur le même i en même temps."""
    o = []; v_ = ['5','7','6','5','8','6','7','?']
    for f in range(N):
        ph = T2*f/N; L = Lueur(); x, y = 320, 134; im = L.sur; P_ = []
        for k in (-1, 1):
            a, b = x+k*(58+5*math.sin(ph)*k), y+7*math.sin(ph*2)*k; P_.append((a, b))
            for i in range(6): u = a-26+i*10; L.pose(tube(courbe((u,b+22), (u*.7+x*.3+7*math.sin(ph+i),b+62), (x+(i-2.5)*5+k*9,y+104)), [5, 4, 3]), .5)
            for i in range(3): u = a+k*(14+i*8); L.pose(tube(courbe((u,b+22), (u+8*math.sin(ph+i),b+66), (u+k*9-6*math.sin(ph+i),b+104)), [4, 2, 1]), .42)
            L.corps(forme((a-48,b+22), (a-46,b-14), (a-26,b-40), (a,b-46), (a+26,b-40), (a+46,b-14), (a+48,b+22), (a+24,b+16), (a,b+26), (a-24,b+16)), .22, 1., 9, .42, plus=.14*(np.abs(((np.arctan2(Y-b-40, X-a)*4) % 1)-.5) > .43)); [colere(im, a+j*17, b+2, 8, j, OJ, f == (3 if k < 0 else 6)) for j in (-1, 1)]; mot(im, a, b-22, 'i++', '#ffffff', 2)
        yy = y+126+2*math.sin(ph*2); h = f % 2; F(im, rect(x-24, yy-20, x+24, yy+20), NOIR); im[bord(masque(rect(x-24, yy-20, x+24, yy+20)), 2)] = hx(CYA if h else RO); mot(im, x, yy, v_[f], '#ffffff', 3); mot(im, x, yy+30, 'i', '#f45cb4', 1); o.append(L.image(ROSE))
    return o
def c_fnptr():
    """Un bras par fonction. Celui qui s'allume est celui qu'on appelle."""
    o = []; T_ = 'fghk'
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 120+3*s; on = f//2; im = L.sur
        for i in range(4): e = (x-93+i*62+4*math.sin(ph+i), 256+4*math.sin(ph+i*2)); m = tube(courbe((x-18+i*12,y+58), (x-46+i*31,y+88), (e[0]+5*math.sin(ph+i),y+112), (e[0],e[1]-16)), [14, 11, 8, 6]); L.pose(m, .75 if i == on else .34); L.pose(bord(m), 1. if i == on else .75); c = OJ if i == on else '#38a0dc'; R(im, e[0]-23, e[1]-17, e[0]+24, e[1]+18, c); R(im, e[0]-21, e[1]-15, e[0]+22, e[1]+16, '#5a1c3a' if i == on else NOIR); mot(im, e[0]+1, e[1]+1, T_[i]+'()', '#ffffff' if i == on else '#7cdcf0', 2)
        for k in (-1, 1): L.corps(forme((x+k*18,y-54), (x+k*62,y-34+4*s), (x+k*30,y-10)), .3, .95, 5, .34)
        L.corps(forme((x,y-84), (x+24,y-52), (x+36,y), (x+38,y+44), (x+20,y+64), (x-20,y+64), (x-38,y+44), (x-36,y), (x-24,y-52)), .26, 1., 9, .4, plus=.14*(np.sin(Y*.4-np.abs(X-x)*.2) > .8)); [yeux(im, x+k*17, y+32, 11, (-3, -1, 1, 3)[on], 4, f == 5) for k in (-1, 1)]; mot(im, x, y-14, '(*p)', '#ffffff', 2); o.append(L.image(VERRE))
    return o
def c_volatile():
    """Il a changé pendant que tu lisais cette ligne."""
    o = []; v_ = [3,3,7,7,7,0,0,9]
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 156+4*s; bas = [(x-66+i*22, y+128+(12 if i % 2 else -8)+5*math.sin(ph+i)) for i in range(7)]
        L.corps(forme((x-60,y+84), (x-62,y-6), (x-40,y-56), (x,y-72), (x+40,y-56), (x+62,y-6), (x+60,y+84)), .16, 1., 13, .46); L.corps([(x-62,y+60)]+bas+[(x+62,y+60)], .16, .95, 9, .4); L.pose(forme((x-50,y+76), (x-52,y+20), (x+52,y+20), (x+50,y+76)), .24, max_=False)
        for k in (-1, 1): L.corps(tube(courbe((x+k*56,y+18), (x+k*84,y+34), (x+k*92,y+6+6*math.sin(ph+k))), [20, 15, 9]), .24, .95, 5, .36)
        im = L.sur; ch = f in (2, 5, 7); [(F(im, rond(x+k*21, y-20, 12, 15), NOIR), F(im, rond(x+k*21, y-20, 7 if ch else 4), '#ff5d5d' if ch else '#ffffff')) for k in (-1, 1)]; F(im, rond(x, y+6, 7, 9 if ch else 4), NOIR); R(im, x-26, y+22, x+26, y+60, NOIR); mot(im, x, y+41, str(v_[f]), '#ff5d5d' if ch else '#ffffff', 4); mot(im, x, y+76, 'volatile', '#d0ecf0', 1); a = L.image(ACIER)
        if ch: a = glisse(glisse(a, y-44, 16, 12), y+48, 22, -14)
        o.append(a)
    return o
def c_noyau():
    """Un cœur de machine ouvert : trois anneaux qui ne tournent plus ensemble, un œil au milieu."""
    o = []; cx = 190
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); y = 196; im0 = None; L = Lueur(); an = np.arctan2(Y-y, X-cx); d = np.hypot(X-cx, Y-y)
        for i in range(9): u = cx-88+i*22; m = tube(courbe((cx+(u-cx)*.6,y+84), (u+5*math.sin(ph+i),y+118), (u*1.1-cx*.1,y+140), (u*1.3-cx*.3,361)), [11, 9, 9, 12]); L.pose(m, .24); L.pose(bord(m), .6); p = ((f+i*3) % 8)/8; yy = y+90+p*74; L.pose(m & (np.abs(Y-yy) < 4), 1.)
        for (r0, r1, n, v, tr, c) in ((112, 134, 10, 1, .16, .34), (86, 106, 7, -1, .2, .5), (60, 80, 5, 1, .24, .4)):
            q = ((an/T2*n+v*f/N) % 1); m = (d > r0) & (d < r1) & (q > tr); casse = (an > .5) & (an < .95) if r0 == 112 else np.zeros((H, W), bool); m &= ~casse; L.corps(m, c*.5, 1., 4, .4, plus=.3*((np.sin(q*22) > .8) & (np.abs(d-(r0+r1)/2) < 5)))
        for i, (a, r) in enumerate(((.56,146), (.74,152), (.9,144), (.66,128))): e = (cx+math.cos(a)*(r-6+5*math.sin(ph+i)), y+math.sin(a)*(r-6+5*math.sin(ph+i))); L.corps([(e[0]-8,e[1]-5), (e[0]+5,e[1]-8), (e[0]+8,e[1]+5), (e[0]-4,e[1]+8)], .5, 1., 3, .3)
        L.corps(rond(cx, y, 54), .1, 1., 9, .6); im = L.sur; rr = 34+2*s; F(im, forme((cx-46,y), (cx-24,y-27), (cx,y-rr), (cx+24,y-27), (cx+46,y), (cx+24,y+27), (cx,y+rr), (cx-24,y+27)), NOIR)
        dx, dy = 5*math.cos(ph), 3*math.sin(ph*2)
        for r, c in ((29, '#a01c5c'), (24, RO), (17, '#ffd0e4'), (11, NOIR)): F(im, rond(cx+dx, y+dy, r), c)
        if f == 5: R(im, cx-44, y-3, cx+45, y+4, RO)
        else: mot(im, cx+dx, y+dy, '?' if f % 4 else '!', '#ffffff', 1)
        for p in ([(cx-52,y-14), (cx-74,y-32), (cx-68,y-52), (cx-98,y-80), (cx-92,y-98)], [(cx+36,y-40), (cx+50,y-66), (cx+44,y-86), (cx+62,y-112)], [(cx-30,y+46), (cx-44,y+76), (cx-34,y+98), (cx-50,y+122)]): ligne(im, p, 4, NOIR); ligne(im, p, 2, RO)
        for i in range(5): a = -2.6+i*.52; u, w = cx+math.cos(a)*96, y+math.sin(a)*96; F(im, rond(u, w, 9), NOIR); lettre(im, u+.5, w+.5, 'i=i++'[i], '#ffffff', 1)
        a = L.image(NOYAU)
        for y0, h, dx in {2: ((120,14,16), (238,9,-20)), 3: ((166,22,-14),), 6: ((92,10,22), (206,16,12), (290,12,-16)), 7: ((250,20,10),)}.get(f, ()): a = glisse(a, y0, h, dx)
        if f in (2, 3, 6):   # aberration : un liseré magenta décalé
            b = np.roll(a[1], 5, 1); h = (a[1] == 0) & (b > .5); c, v = a[0].copy(), a[1].copy(); c[h] = hx(RO); v[h] = 1; a = (c, v)
        o.append(a)
    return o
def m8_deco(v):
    L = Lueur(); x, y = 300, 240
    if v == 0: L.corps([(x-10,y), (x-10,y-38), (x+4,y-42), (x+10,y-36), (x+10,y)], .2, .9, 4, .3); [R(L.sur, x-6+(i % 3)*5, y-33+(i//3)*7, x-4+(i % 3)*5, y-31+(i//3)*7, CYA if i % 4 else RO) for i in range(12)]
    elif v == 1: L.corps([(x-16,y), (x-10,y-13), (x+2,y-9), (x+8,y-21), (x+16,y)], .2, .9, 4, .3)
    else: [L.pose(tube(courbe((x-10+i*8,y), (x-6+i*8,y-12), (x-14+i*10,y-24)), 3, 2), .6) for i in range(3)]; [R(L.sur, x-15+i*10, y-27, x-12+i*10, y-24, (CYA, RO, CYA)[i]) for i in range(3)]
    return L.image(FOSSE)
def m_boss8():
    o = []
    for f in range(4):
        L = Lueur(); x, y = 300, 206; an = np.arctan2(Y-y, X-x); d = np.hypot(X-x, Y-y); [L.pose(tube(courbe((x+k*8,y+22), (x+k*14,y+28), (x+k*17,241)), 5), .5) for k in (-1, 0, 1)]
        for r0, r1, n, v in ((26, 34, 6, 1), (16, 23, 4, -1)): L.corps((d > r0) & (d < r1) & (((an/T2*n+v*f/4) % 1) > .2), .4, 1., 2, .3)
        L.corps(rond(x, y, 13), .2, 1., 4, .5); im = L.sur; F(im, rond(x, y, 9), RO); F(im, rond(x, y, 6), '#ffd0e4'); F(im, rond(x+(f-1.5), y, 3.4), NOIR); a = L.image(NOYAU); o.append(glisse(a, y-14, 6, 6) if f == 2 else a)
    return o
def d_fosse():
    def d(M):
        q = random.Random(12); cx, cy = 470, 150; dd = np.hypot(X-cx, Y-cy); an = np.arctan2(Y-cy, X-cx)
        for r0, r1, n, v in ((104, 116, 14, 1), (82, 92, 9, -1), (60, 68, 6, 1)): m = (dd > r0) & (dd < r1) & (((an/T2*n+v*M.f/4) % 1) > .18); M.m[m] = .5; M.m[bord(m)] = .9
        for i in range(14):
            x = i*49+q.randint(-10, 10); w = q.randint(12, 21); h = q.randint(60, 230) if abs(x-cx) > 105 else q.randint(40, 90); M.roche([(x-w,340), (x-w,340-h), (x+w*.5,334-h), (x+w,342-h), (x+w,340)], .55, .28)
        M.roche([(-2,-2), (60,-2), (34,50), (46,110), (14,170), (26,240), (-2,300)], .7, .25); M.roche([(642,-2), (590,-2), (612,60), (596,130), (626,200), (608,280), (642,320)], .7, .25)
        for i in range(9): x = 60+i*66; M.pose(tube(courbe((x,-4), (x+20,40+i % 3*22), (x+64,46+i % 4*18), (x+88,-4)), 3), .55)
        M.sable(316, .8, False); m = Y > 318; M.m[m & ((X.astype(int) % 32 == 0) | (Y.astype(int) % 12 == 0))] = .5
        for x, h, w in ((22,120,20), (70,76,15), (268,60,14), (300,96,16), (604,120,22), (560,64,16)): M.roche([(x-w,346), (x-w,346-h), (x+w*.4,338-h), (x+w,350-h), (x+w,346)], .95, .26)
    def a(im, M, lum):
        q = random.Random(3)
        for x, h, w in ((22,120,20), (70,76,15), (268,60,14), (300,96,16), (604,120,22), (560,64,16)):
            for b in range(int(362-h), 336, 9):
                for k in range(int(x-w+5), int(x+w-4), 6): z = q.random(); z < .45 and ((q.randrange(5)+M.f) % 5) and R(im, k, b, k+2, b+3, RO if z < .07 else CYA if z < .3 else '#1c90d8')
        for i in range(26): a_, b = q.randrange(60, 590), q.randrange(120, 300); M.m[b, a_] > .1 and (i+M.f) % 3 and R(im, a_, b, a_+2, b+2, '#1c90d8')
        lampe(im, 470, 150, '#a01c5c', 34, .3+.08*math.sin(M.ph))
        if M.f == 2: im[96:102] = np.roll(im[96:102], 14, 1); im[214:218] = np.roll(im[214:218], -20, 1)
    return scene(FOSSE, d, ((162,160,270,.95), (470,150,190,.8), (40,300,110,.6), (600,300,110,.6)), .0, .03, 0, amb=.12, apres=a)
G = dict(c_macro=(c_macro,4,0), c_seqpt=(c_seqpt,7,0), c_fnptr=(c_fnptr,5,0), c_volatile=(c_volatile,5,0), c_noyau=(c_noyau,8,0))
G.update({f'm8-deco{i}': (petit(lambda i=i: m8_deco(i)),1,0) for i in range(3)}); G.update({'m-boss8':(m_boss8,5,0),'d8-fosse':(d_fosse,3,0)})
CADRE = {'d8-fosse':(0,W,0,H), 'c_noyau':(40,340,57,360)}
