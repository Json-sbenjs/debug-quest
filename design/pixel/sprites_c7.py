"""Zone 7, Cheminées des Bits (-6000 m) : la seule lumière vient de la roche en fusion."""
from outils_c import *
def c_shift():
    """Un bit par anneau. À chaque battement, tout avance d'un cran vers la tête."""
    o = []; b = '00010110'
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 330, 196; d = (f//2) % 4; bits = (b+'0'*4)[d:d+8]; im = L.sur; A = lambda i: (x+math.cos(3.5+i*.44)*78, y+math.sin(3.5+i*.44)*72+2*math.sin(ph+i*.5))
        for i in range(7): a = A(i+.6); L.pose(tube(courbe(a, (a[0]*.78+x*.22,a[1]*.72+y*.28+16), (a[0]*.72+x*.28+5*math.sin(ph*2+i),a[1]*.6+y*.4+38)), [6, 4, 1.5]), .5)
        t = A(8.4); [L.corps(forme(t, (t[0]-34,t[1]+j*15-6), (t[0]-52,t[1]+j*22+2*s), (t[0]-28,t[1]+j*22+8)), .34, 1., 3, .3) for j in (-1, 0, 1)]
        for i in range(8, 0, -1): a = A(i); r = 25-i*1.25; L.corps(rond(*a, r, r), .5 if bits[i-1] == '1' else .22, 1., 5, .34)
        for i in range(8): mot(im, *A(i+1), bits[i], OJ if bits[i] == '1' else '#7cdcf0', 2)
        a = (x-88, y-14); L.corps(forme((a[0]+26,a[1]-26), (a[0]-10,a[1]-22), (a[0]-54,a[1]-2), (a[0]-22,a[1]+12), (a[0]+4,a[1]+30), (a[0]+30,a[1]+18)), .3, 1., 7, .36); [L.pose(tube(courbe((a[0]-20,a[1]-14), (a[0]-34,a[1]-56+j*16), (a[0]+20+j*22,a[1]-92+j*8+4*s)), 2, 1), .85) for j in range(2)]; yeux(im, a[0]-4, a[1]-6, 9, -3, 0, f == 5)
        [L.pose(tube(courbe((a[0]-6,a[1]+24), (a[0]-26,a[1]+44+j*8), (a[0]-44,a[1]+36+j*14)), 4, 1), .6) for j in range(2)]; pancarte(im, x+12, y+22, 'x << 1', OJ, 1); o.append(L.image(VERRE))
    return o
def c_mask():
    """Le masque cache quatre bits sur huit. L'octet derrière, lui, n'a pas changé."""
    o = []; b = '10110101'
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); x, y = 320, 178+3*s; leve = 14*max(0, math.sin(ph))
        for k in (-1, 1): L.corps(forme((x+k*40,y-30), (x+k*104,y-54+5*s), (x+k*92,y-8), (x+k*110,y+30+5*s), (x+k*40,y+34)), .24, .95, 5, .34, plus=.2*(np.sin(Y*.6-X*.15*k) > .5))
        for i in range(7): a = -1.57+(i-3)*.33; L.corps(forme((x+math.cos(a-.12)*62,y-6+math.sin(a-.12)*66), (x+math.cos(a)*(112-abs(i-3)*6),y-6+math.sin(a)*(112-abs(i-3)*6)), (x+math.cos(a+.12)*62,y-6+math.sin(a+.12)*66)), .3, .95, 4, .34)
        L.corps(rond(x, y, 62, 74), .14, .8, 9, .34); L.corps(forme((x-52,y-52-leve), (x,y-70-leve), (x+52,y-52-leve), (x+54,y-6-leve), (x+34,y+22-leve), (x,y+34-leve), (x-34,y+22-leve), (x-54,y-6-leve)), .56, 1., 9, .32); im = L.sur
        for k in (-1, 1): F(im, [(x+k*9,y-22-leve), (x+k*42,y-36-leve), (x+k*44,y-20-leve), (x+k*20,y-10-leve)], NOIR); R(im, x+k*26-3, y-26-leve, x+k*26+4, y-18-leve, OJ if f != 6 else NOIR); [F(im, [(x+k*(18+j*10),y+2-leve), (x+k*(24+j*10),y-leve), (x+k*(16+j*8),y+18-leve)], '#38247c') for j in range(2)]
        F(im, [(x-5,y-14-leve), (x+5,y-14-leve), (x,y+6-leve)], NOIR); mot(im, x, y-50-leve, '& 0x0F', '#38247c', 1)
        for i in range(8): a = x-56+i*16; vu = i > 3 or leve > 9; R(im, a-7, y+44, a+8, y+64, '#eae2ff' if vu else '#38247c'); R(im, a-6, y+45, a+7, y+63, NOIR); mot(im, a+1, y+54, b[i] if vu else '.', OJ if vu and b[i] == '1' else '#c8baff', 1)
        o.append(L.image(LILAS))
    return o
def c_sign():
    """-1 dehors, 4294967295 une fois converti. Le ventre suit."""
    o = []; R_ = [42, 42, 44, 56, 74, 76, 74, 54]
    for f in range(N):
        ph = T2*f/N; L = Lueur(); x, y, r = 320, 184, R_[f]; g = f in (4, 5, 6); globe(L, x, y, r, 18, ph, 22 if g else 9); im = L.sur
        if g: [yeux(im, x+k*30, y-28, 13, 0, 0, False) for k in (-1, 1)]; F(im, rond(x, y-4, 9, 8), NOIR); R(im, x-40, y+14, x+41, y+32, NOIR); mot(im, x+1, y+23, '4294967295', '#ffffff', 1)
        else: [colere(im, x+k*17, y-15, 9, k) for k in (-1, 1)]; R(im, x-9, y-1, x+10, y+2, NOIR); mot(im, x, y+20, '-1', '#ffffff', 2)
        mot(im, x, 288, '(unsigned)' if g else 'int', '#a8dc3c', 1); o.append(L.image(CITRON))
    return o
def hexa(x, y, r): return [(x+math.cos(T2*i/6)*r, y+math.sin(T2*i/6)*r) for i in range(6)]
def c_hex():
    """Tout chez elle a six côtés, et elle compte jusqu'à F avant de retenir un."""
    o = []; c = '0123456789ABCDEF'
    for f in range(16):
        ph = T2*f/8; s = math.sin(ph); L = Lueur(); x, y = 320, 140+3*s
        for i in range(8):
            k = -1 if i < 4 else 1; j = i if i < 4 else 7-i; e = (x+k*(118-j*30)+4*math.sin(ph+i), 278-j*3-(12-j*3)*(1+math.sin(ph+i))); p = courbe((x+k*(36-j*8),y+44), (x+k*(82-j*20),y+66+5*math.sin(ph+i)), (x+k*(96-j*26),y+104), e); m = tube(p, [16, 12, 9, 4]); L.pose(m, .36); L.pose(bord(m), .9); [L.pose(hexa(*a, 3.4), 1.) for a in p[5::5]]
        L.corps(hexa(x, y, 70), .24, 1., 11, .4, plus=.14*((np.abs(np.sin(X*.18)) > .96) | (np.abs(np.sin(X*.09+Y*.156)) > .97) | (np.abs(np.sin(X*.09-Y*.156)) > .97))); im = L.sur; [yeux(im, x+k*25, y+18, 12, 0, 2, f % 8 == 5) for k in (-1, 1)]; ligne(im, courbe((x-8,y+42), (x,y+45), (x+8,y+42)), 2, NOIR); mot(im, x, y-24, '0x'+c[f], '#ffffff', 3); mot(im, x, y-48, f'= {f}', '#ffa6c8', 1); o.append(L.image(ROSE))
    return o
def c_bitflip():
    """Trois têtes, un octet dans le ventre. Un bit bascule, et une tranche du corps change de camp."""
    o = []; cx = 190; b = [0,1,1,0,1,0,0,1]; ordre = [2,5,0,7,3,6,1,4]
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); y = 172+2*s; im = L.sur; bas = 358
        # queue-serpent et ailes de flamme
        for k in (-1, 1):
            for j in range(2): a = -.42-j*.3; L.corps(forme((cx+k*52,y+84), (cx+k*(52+math.cos(a)*70),y+70+math.sin(a)*60), (cx+k*(52+math.cos(a)*(100-j*6)),y+84+math.sin(a)*(104+j*4)+3*math.sin(ph+j)), (cx+k*(60+math.cos(a)*50),y+98+math.sin(a)*30)), .24, .9, 5, .34)
        L.corps(forme((cx-62,y+62), (cx+62,y+62), (cx+88,y+124), (cx+82,bas), (cx-82,bas), (cx-88,y+124)), .24, 1., 12, .38, plus=.14*(np.hypot((X-cx) % 16-8, (Y-y) % 12-6) > 6.6))
        for k in (-1, 1):
            L.corps(forme((cx+k*52,y+128), (cx+k*96,y+116), (cx+k*108,y+156), (cx+k*104,bas), (cx+k*62,bas)), .3, 1., 8, .36); [L.pose(tube([(cx+k*(70+j*12),bas-14), (cx+k*(72+j*12),bas-1)], 3, 1), 1.) for j in range(3)]
            hx0, hy = cx+k*(100+2*s*k), y+18+4*math.sin(ph+k*1.4); L.corps(tube(courbe((cx+k*50,y+92), (cx+k*84,y+84), (hx0,hy+22)), [32, 26, 22]), .26, .95, 6, .34)
            if k < 0: L.corps(forme((hx0-32,hy+8), (hx0-20,hy-16), (hx0+16,hy-18), (hx0+24,hy+8), (hx0+8,hy+30), (hx0-18,hy+30)), .32, 1., 7, .38); [L.corps(tube(courbe((hx0-6+j*14,hy-16), (hx0+j*16,hy-42), (hx0+18+j*14,hy-44), (hx0+24+j*12,hy-28)), [9, 6, 2]), .5, 1., 3, .3) for j in (0, 1)]
            else: L.corps(forme((hx0-26,hy+4), (hx0-12,hy-20), (hx0+18,hy-18), (hx0+40,hy+10), (hx0+34,hy+22), (hx0+4,hy+18), (hx0+26,hy+32), (hx0-10,hy+32)), .32, 1., 7, .38); [L.pose([(hx0-22+j*11,hy-12-j), (hx0-20+j*11,hy-32-j*2), (hx0-11+j*11,hy-14-j)], .85) for j in range(3)]
            colere(im, hx0-4, hy, 8, k, OJ, f == 5); gueule(im, hx0-3, hy+13, 13, 9, 4)
        # tête centrale : crinière d'éclairs, couronne
        for i in range(17): a = T2*i/17; r = 78+(i % 2)*14+4*math.sin(ph+i*2); L.pose([(cx+math.cos(a-.17)*48,y+math.sin(a-.17)*48), (cx+math.cos(a)*r,y+math.sin(a)*r*.96), (cx+math.cos(a+.17)*48,y+math.sin(a+.17)*48)], .6-.2*(i % 2))
        L.corps(forme((cx-50,y-20), (cx-34,y-46), (cx,y-52), (cx+34,y-46), (cx+50,y-20), (cx+44,y+24), (cx+20,y+50), (cx-20,y+50), (cx-44,y+24)), .3, 1., 10, .42)
        [colere(im, cx+k*22, y-12, 14, k, OJ, f == 5) for k in (-1, 1)]; F(im, [(cx-10,y+4), (cx+10,y+4), (cx,y+14)], NOIR); gueule(im, cx, y+20, 28, 20+2*s, 7)
        cr = y-66; F(im, [(cx-32,cr+16), (cx-38,cr-14), (cx-18,cr), (cx,cr-24), (cx+18,cr), (cx+38,cr-14), (cx+32,cr+16)], NOIR); F(im, [(cx-29,cr+13), (cx-33,cr-7), (cx-17,cr+5), (cx,cr-17), (cx+17,cr+5), (cx+33,cr-7), (cx+29,cr+13)], OJ)
        i0 = ordre[f]; b2 = list(b); b2[i0] ^= 1
        for i in range(8): a = cx-64+i*16; h = i == i0; R(im, a, y+98-4*h, a+15, y+122-4*h, '#ffffff' if h else '#66ccec'); R(im, a+1, y+99-4*h, a+14, y+121-4*h, '#a01c5c' if h else NOIR); mot(im, a+8, y+110-4*h, str(b2[i]), '#ffffff' if b2[i] else '#66ccec', 2)
        A, B = L.image(VERRE), L.image(ROSE); m = X+3*(np.floor(Y/7) % 2) < cx; ya = 60+i0*36; tr = (Y > ya) & (Y < ya+22); m = m ^ tr; o.append((np.where(m[..., None], A[0], B[0]), A[1]))
    return o
def m7_deco(v):
    L = Lueur(); x, y = 300, 240
    if v == 0: L.corps([(x-14,y), (x-9,y-19), (x-6,y-34), (x+6,y-34), (x+9,y-17), (x+15,y)], .2, .9, 5, .3, plus=.2*(bruit(W, H, 5, 2, 2) > .6)); L.pose(rond(x, y-34, 6, 2.4), 1.); [L.pose(rond(x+a, y-b, r), .34) for a, b, r in ((1,42,4),(-3,50,5),(3,59,4))]
    elif v == 1: L.corps(forme((x-16,y), (x-12,y-12), (x,y-17), (x+13,y-10), (x+17,y)), .16, .8, 4, .25); L.pose(tube([(x-9,y-4), (x-2,y-10), (x+3,y-5), (x+10,y-8)], 2), 1.)
    else: [L.pose(tube([(x-9+i*6,y), (x-10+i*7,y-14-(i % 2)*7)], 4, 3), .55) for i in range(4)]; [L.pose(rond(x-10+i*7,y-16-(i % 2)*7,3.4,4), 1.) for i in range(4)]
    return L.image(BRAISE)
def m_boss7():
    o = []
    for f in range(4):
        L = Lueur(); ph = T2*f/4; x, y = 300, 240; L.corps(forme((x-22,y), (x-20,y-22), (x+20,y-22), (x+22,y)), .3, 1., 4, .34); im = L.sur
        for k in (-1, 1): L.corps(tube(courbe((x+k*14,y-16), (x+k*26,y-20), (x+k*25,y-32)), [10, 8, 7]), .3, .9, 3, .3); L.corps(rond(x+k*25,y-36+math.sin(ph+k),8,7), .4, 1., 3, .34); R(im, x+k*25-3, y-38, x+k*25-1, y-35, OJ); R(im, x+k*25+2, y-38, x+k*25+4, y-35, OJ)
        for i in range(12): a = T2*i/12; L.pose([(x+math.cos(a-.24)*13,y-40+math.sin(a-.24)*13), (x+math.cos(a)*23,y-40+math.sin(a)*23), (x+math.cos(a+.24)*13,y-40+math.sin(a+.24)*13)], .6)
        L.corps(rond(x,y-40,15,14), .34, 1., 4, .36); [colere(im, x+k*6, y-43, 5, k) for k in (-1, 1)]; gueule(im, x, y-35, 8, 6, 4); F(im, [(x-10,y-56), (x-12,y-67), (x-5,y-62), (x,y-70), (x+5,y-62), (x+12,y-67), (x+10,y-56)], OJ); [R(im, x-15+i*8, y-12, x-9+i*8, y-4, '#ffffff' if (i+f) % 4 == 0 else '#66ccec') for i in range(4)]
        A, B = L.image(VERRE), L.image(ROSE); m = (X < x) ^ ((Y > y-60+f*14) & (Y < y-52+f*14)); o.append((np.where(m[..., None], A[0], B[0]), A[1]))
    return o
def d_cheminees():
    CH = ((92,236,54,.7), (236,196,34,.55), (330,150,46,.7), (430,210,34,.55), (520,120,54,.7), (616,176,44,.8))
    def d(M):
        fu = np.zeros((H, W))
        for i, (x, yh, w, v) in enumerate(CH):
            t = np.clip((yh-Y)/230, 0, 1); c = x+t*(38*np.sin(Y*.016+i)+30)+6*np.sin(Y*.05+M.ph+i); l = w*.34+t*52; g = np.clip(1-np.abs(X-c)/l, 0, 1)*(Y < yh); no = np.roll(bruit(W, H, (18, 12), 20+i), -int(M.f*30), 0); fu = np.maximum(fu, g*(no > .38)*(.16+.26*np.exp(-t*4)))
        M.m = np.where(fu > .02, fu, 0)
        for i, (x, yh, w, v) in enumerate(CH):
            p = [(x-w,336), (x-w*.62,336-(336-yh)*.5), (x-w*.5,yh+22), (x-w*.36,yh), (x+w*.36,yh), (x+w*.46,yh+26), (x+w*.7,336-(336-yh)*.4), (x+w*1.05,336)]; m = M.roche(p, v, .26); no = bruit(W, H, (12, 9), 30+i); M.m[m & (no > .62)] = v*.55; M.m[m & (np.abs(no-.47) < .022) & (Y > yh+40)] = 1.25; M.pose(rond(x, yh, w*.36, 4), 1.4)
        M.sable(316, .7, False); m = Y > 320; no = bruit(W, H, (36, 10), 12); calme = np.hypot((X-190)/110, (Y-342)/34) > 1; M.m[m & calme & (np.abs(no-.5) < .026)] = 1.15; M.m[m & (no > .7)] = .4
        for x, h in ((14,50), (24,70), (36,44), (290,30), (300,42), (311,26), (560,34), (572,50), (584,30)): M.pose(tube(courbe((x,332), (x+3,332-h*.5), (x-2+3*math.sin(M.ph+x),332-h)), 6, 5), .5); M.pose(rond(x-2+3*math.sin(M.ph+x), 332-h, 5, 7), 1.1)
    def a(im, M, lum):
        for x, yh, w, v in CH: lampe(im, x, yh-4, '#ec6e14', w*.7, .55+.12*math.sin(M.ph+x))
        q = random.Random(7)
        for i in range(60): x, y = q.randrange(W), (q.randrange(H)-M.f*9) % 330; R(im, x, y, x+2, y+2, '#ffb83c' if i % 3 else '#ec6e14')
        for i, (x, yh, w, v) in enumerate(CH): lettre(im, x, yh+26, '01'[(i+M.f//2) % 2], '#ffb83c', 1)
    return scene(BRAISE, d, ((162,170,290,1.), (520,190,190,.8), (330,210,150,.75), (320,350,420,.7)), .0, .05, 0, amb=.2, apres=a)
G = dict(c_shift=(c_shift,5,0), c_mask=(c_mask,6,0), c_sign=(c_sign,5,0), c_hex=(c_hex,5,0), c_bitflip=(c_bitflip,5,0))
G.update({f'm7-deco{i}': (petit(lambda i=i: m7_deco(i)),1,0) for i in range(3)}); G.update({'m-boss7':(m_boss7,4,0),'d7-cheminees':(d_cheminees,4,0)})
CADRE = {'d7-cheminees':(0,W,0,H), 'c_bitflip':(40,340,57,360)}
