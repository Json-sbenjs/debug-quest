"""Abysses du C, zone 1 : le noir d'abord, chaque créature est sa propre lampe."""
from planche import *
NOIR = '#04030e'
AMBRE = [hx(c) for c in ('#07040e','#2a1030','#5a1c3a','#a03a34','#e07a2c','#ffc23c','#ffe89a','#fffbe0')]
CORAIL_ = [hx(c) for c in ('#07040e','#2c0c34','#661440','#ac2448','#ee4a4a','#ff8a5c','#ffc48c','#fff2d8')]
VERRE = [hx(c) for c in ('#050a1e','#0c1c4a','#14387c','#1c64b4','#38a0dc','#7cdcf0','#c4fbf6','#ffffff')]
CY, CYF, OJ = '#66ccec', '#2484cc', '#ffe14a'
def yeux(im, x, y, r, dx=0, dy=0, clos=False, c=OJ, fente=True):
    F(im, oct_(x, y, r+2.5), NOIR)
    if clos: R(im, x-r, y-1, x+r, y+1, c); return
    F(im, oct_(x, y, r), c); F(im, oct_(x, y, r*.6), '#fffbd0'); F(im, rond(x+dx, y+dy, 2 if fente else r*.45, r*.8 if fente else r*.5), NOIR)

def c_format():
    o = []
    for f in range(N):
        ph = T2*f/N; L = Lueur(); s = math.sin(ph); x, y = 320, 180
        qx = lambda u: 7*math.sin(ph-u*.02)*(u/90)**2
        q = [(x-66, y+qx(66)), (x-104, y-40+qx(100)), (x-92, y+qx(100)), (x-106, y+38+qx(100))]; L.corps(forme(*q), .28, .95, 5, .3, plus=.2*(np.sin(X*.25+Y*.9) > .5))
        for a in (-1, 1): L.corps(forme((x-30, y+a*30), (x+2, y+a*(58+4*s)), (x+22, y+a*(52+4*s)), (x+28, y+a*32)), .25, .9, 4, .3, plus=.25*(np.sin(X*.8-Y*.3) > .4))
        b = forme((x-72, y+qx(70)), (x-40, y-34), (x+10, y-44), (x+56, y-28), (x+82, y), (x+56, y+28), (x+10, y+42), (x-40, y+32)); ec = ((np.hypot((X-x+60) % 16-8, (Y-y) % 12-6) > 6.4) & (X < x+34))
        m = L.corps(b, .26, 1., 9, .36, plus=.14*ec+.2*np.exp(-(np.hypot(X-x+8, Y-y)/34)**2)); L.pose(bord(masque(forme((x+34, y-30), (x+44, y), (x+34, y+30), (x+36, y)))) & m, .85)
        for i in range(7): k = (i+f/N*7) % 7; L.pose(rond(x-52+i*13, y+31-abs(i-3)*2, 1.6), 1. if int(k) == 0 else .7)
        L.pose(masque(tube(courbe((x+34, y-36), (x+48, y-62), (x+72, y-64), (x+84, y-50+2*s)), 3)) if False else tube(courbe((x+34, y-36), (x+48, y-62), (x+72, y-64), (x+84, y-50+2*s)), 3), .7); L.pose(rond(x+84, y-46+2*s, 6), 1.)
        im = L.sur; lettre(im, x-9, y+1, '%d', '#ffffff', 3, NOIR); yeux(im, x+54, y-10, 9, 3, 1, f == 5)
        F(im, [(x+80, y+6), (x+50, y+10), (x+44, y+17), (x+64, y+20)], NOIR)
        for i in range(4): a = x+50+i*7; F(im, [(a-3, y+10-i*.8), (a+3, y+9-i*.8), (a, y+16)], '#fffbe0')
        o.append(L.image(AMBRE))
    return o
def c_semi():
    """Presque invisible : un point, une virgule, et quelques fils de lumière."""
    o = []
    for f in range(N):
        ph = T2*f/N; L = Lueur(); s = math.sin(ph); x, y = 320, 130+4*s
        for i in range(7):
            u = x-30+i*9; p = courbe((u, y+88), (u+7*math.sin(ph+i), y+118), (u-9*math.sin(ph+i*.8), y+146), (u-14+6*math.sin(ph+i*1.4), y+170+(i % 3)*7)); L.pose(tube(p, 2, 1), .42)
            for a in p[f % 4::6]: L.pose(rond(*a, 1.3), .85)
        L.corps(oct_(x, y, 40+s, 36-s), .07, .8, 4, .32, plus=.1*(np.hypot(X-x, Y-y) % 9 < 1.2)); L.pose(forme((x-24, y-12), (x-12, y-25), (x, y-28), (x-8, y-20), (x-18, y-6)), .9)
        t = 6*math.sin(ph+1); v = forme((x-34, y+50), (x, y+44), (x+35, y+50), (x+38, y+76), (x+20, y+106), (x-20+t, y+134), (x-34+t, y+132), (x-8, y+104), (x-6, y+90), (x-34, y+84)); L.corps(v, .07, .8, 4, .32, plus=.16*(np.sin(Y*.7+X*.12-ph) > .82))
        for a, b in ((-14, 60), (16, 66), (6, 88)): L.pose(rond(x+a, y+b, 2.5), .75+.25*math.sin(ph+a))
        im = L.sur; [yeux(im, x+k*14, y+3, 6, 0, 0, f == 4, '#c4fbf6', False) for k in (-1, 1)]; ligne(im, courbe((x-7, y+17), (x, y+20), (x+7, y+17)), 1.6, '#c4fbf6'); o.append(L.image(VERRE, .8, 1.25))
    return o
def c_cast():
    o = []
    for f in range(N):
        ph = T2*f/N; L = Lueur(); s = math.sin(ph); x, y = 324, 236+2*s; sol = 300
        for k in (-1, 1):
            for i in range(3): a = 4*math.sin(ph+i*2.1+(k > 0)*3); p = [(x+k*(34+i*8), y+20), (x+k*(64+i*13), y+8-i*3+a*.6), (x+k*(72+i*15+a*.5), sol-i*3)]; L.pose(tube(p, [8, 6, 2]), .4); L.pose(bord(tube(p, [8, 6, 2])), .72)
        def pince(k, X0, Y0, r, ouv):
            L.pose(tube(courbe((x+k*42, y-2), (x+k*66, y-14), (X0, Y0+r*.9)), 10), .45); a = ouv
            L.corps(forme((X0-r*.8, Y0+r), (X0-r*1.05, Y0), (X0-r*.95-a*.4, Y0-r*1.3), (X0-r*.1-a*.3, Y0-r*1.9), (X0-r*.15, Y0-r*.6), (X0+r*.12, Y0-r*.55), (X0+r*.75+a*.5, Y0-r*1.6), (X0+r*1.05, Y0-r*.3), (X0+r*.7, Y0+r)), .3, 1., 7, .32)
        o1 = 5*max(0, s); pince(-1, x-84, y-42+3*s, 32, o1); pince(1, x+84, y-24-2*s, 16, 6-o1)
        c = forme((x-58, y), (x-40, y-32), (x, y-42), (x+40, y-32), (x+58, y), (x+42, y+28), (x, y+37), (x-42, y+28)); L.corps(c, .28, 1., 9, .32, plus=.13*(np.hypot(X-x, (Y-y-34)*1.3) % 13 < 1.6)+.12*(bruit(W, H, 5, 3, 2) > .62))
        for k in (-1, 1): L.pose(tube([(x+k*16, y-34), (x+k*18, y-56-2*s)], 5), .55)
        im = L.sur; lettre(im, x-85, y-28+3*s, '3', '#ffffff', 3, NOIR); lettre(im, x, y-15, '7/2', '#fff2d8', 2, NOIR)
        for k in (-1, 1): yeux(im, x+k*18, y-60-2*s, 8, k*-2 if f < 4 else 2, 0, f == 6)
        F(im, [(x-20, y+6), (x+20, y+6), (x+13, y+17), (x-13, y+17)], NOIR); [F(im, [(x+a-3, y+6), (x+a+3, y+6), (x+a, y+12)], '#fff2d8') for a in (-14, -5, 5, 14)]
        # la demie tombe de la petite pince, encore et encore
        t = f/N; yy = y-24+t*t*(sol-y+16); lettre(im, x+112, yy, ',5', OJ, 2, NOIR); o.append(L.image(CORAIL_))
    return o
def c_loop():
    o = []; n = 24; R0 = 62
    for f in range(N):
        ph = T2*f/N; L = Lueur(); x, y = 320, 196; ray = np.hypot(X-x, (Y-y)*1.04); an = np.arctan2((Y-y)*1.04, X-x)
        an2 = (an/T2*n+2*f/N) % 2; w = 15; m = (abs(ray-R0) < w); d = 1-abs(ray-R0)/w; L.pose(m, .24+.4*d+.16*(an2 < 1)-.3*(np.abs((an2 % 1)-.03) < .07)); L.pose(m & (abs(ray-R0) > w-1.3), .95)
        for i in range(n): a = T2*(i+f/N*2)/n*-1; r = R0-3; L.pose(rond(x+r*math.cos(a), y+r*math.sin(a)/1.04, 2.2), 1. if (i+f) % 6 == 0 else .72)
        hx_, hy_ = x-46, y-52; L.corps(forme((hx_-30, hy_+10), (hx_-26, hy_-18), (hx_, hy_-30), (hx_+26, hy_-18), (hx_+30, hy_+8), (hx_+8, hy_+24), (hx_-14, hy_+26)), .3, 1., 7, .34)
        for k in (-1, 1): L.pose(tube(courbe((hx_+k*8, hy_-26), (hx_+k*14, hy_-42), (hx_+k*24+2*math.sin(ph), hy_-48)), 3), .7); L.pose(rond(hx_+k*24+2*math.sin(ph), hy_-49, 3.4), 1.)
        im = L.sur; F(im, rond(x, y, 38, 36), NOIR); lettre(im, x, y, 'for(;;)', ['#ffa6c8', '#fff0e0'][f % 4 < 2], 1); yeux(im, hx_-10, hy_-5, 7, 1, 1, f == 5); yeux(im, hx_+12, hy_-5, 7, 1, 1, f == 5); g = 2+2*math.sin(ph)
        F(im, [(hx_-10, hy_+9), (hx_+12, hy_+9), (hx_+7, hy_+15+g), (hx_-6, hy_+15+g)], NOIR); F(im, [(hx_-8, hy_+9), (hx_-2, hy_+9), (hx_-5, hy_+14)], '#fff0e0'); F(im, [(hx_+4, hy_+9), (hx_+10, hy_+9), (hx_+7, hy_+14)], '#fff0e0')
        a, v = L.image(ROSE); S = Y > 262+7*np.abs(np.sin(X*.045+.6))+3*np.sin(X*.13); dune = S & (((X-x)/104)**2+((Y-276)/28)**2 < 1); z = tons(.3+.3*np.sin((Y-262)*.9+3*np.sin(X*.05))*.5+.35*np.exp(-((X-x)/60)**2), BLEU, .8); a[dune] = z[dune]; v = v.copy(); v[dune] = 1; e = bord(dune) & (Y < 280); a[e] = hx(CY); o.append((a, v))
    return o
TXT = ('printf("%d",', '%s%c%d%x%p%s', '0x7ffe41b0', '"abc"%d%s\\0', '%d%d%d%d%d%d', '\\n%f%u%ld%s')
def c_printf():
    o = []; qx, qy = 200, 142
    for f in range(N):
        ph = T2*f/N; s = math.sin(ph); L = Lueur(); g = 1+.025*s; T = lambda p: [(qx+x*g, qy+y*(2-g)) for x, y in p]
        for i in range(6): x = qx-40+i*16; pts = [(x+math.sin(k*.9+i*1.3-ph)*(5+k*.7), qy+44+k*8.4) for k in range(11)]; m = tube(courbe(*pts, n=5), 13, 2); L.pose(m, .2+.28*(.5+.5*np.sin(X*1.3+Y*.55+i))*np.clip(1.2-(Y-qy-40)/110, 0, 1)); L.pose(bord(m), np.clip(.85-(Y-qy-40)/190, .25, 1))
        cl = T(forme((-86,34),(-84,2),(-62,-36),(-28,-58),(0,-62),(28,-58),(62,-36),(84,2),(86,34),(60,44),(0,48),(-60,44))); m = masque(cl); prof = nd.distance_transform_edt(m); ang = np.arctan2(Y-(qy+50), X-qx); r2 = np.hypot(X-qx, Y-(qy+50)); cot = np.abs(((ang*7.2) % 1)-.5)*2
        L.pose(m, .2+.42*np.exp(-prof/5)+.16*(cot > .84)+.12*(((r2-17*f/N) % 17) < 1.5)+(.3+.08*s)*np.exp(-(np.hypot(X-qx, Y-qy+20)/34)**2)); L.pose(bord(m), .95)
        for a in (-.9, 0, .9): e = rond(qx+math.sin(a)*19, qy-24-math.cos(a)*10, 8, 10); L.pose(e, .64+.08*s); L.pose(bord(masque(e)), 1.)
        for i in range(24): a = math.pi*(1.06+.88*i/23); L.pose(rond(qx+math.cos(a)*70*g, qy+20+math.sin(a)*66, 2.3 if (i+f*3) % 12 == 0 else 1.6), .95)
        for i in range(10): x = qx+(-81+i*18)*g; dy = 1.5*math.sin(ph+i); m = masque(forme((x-10,qy+32),(x,qy+28),(x+10,qy+32),(x+7,qy+47+dy),(x,qy+52+dy),(x-7,qy+47+dy))); L.pose(m, .42); L.pose(bord(m), .82); L.pose(rond(x, qy+43+dy, 2), 1.)
        for i in range(8): a = math.pi*(1.2+.6*i/7)+.02*math.sin(ph+i); x0, y0 = qx+math.cos(a)*62, qy+8+math.sin(a)*64; x1, y1 = qx+math.cos(a)*88, qy+8+math.sin(a)*(78+8*(i % 2)); L.pose(tube(courbe((x0,y0),((x0+x1)/2+3*math.cos(i*3+ph),(y0+y1)/2),(x1,y1)), 5, 2), .6); L.pose(rond(x1, y1, 4.2 if (i+f) % 4 == 0 else 3.4), 1.)
        im = L.sur
        for k in (-1, 1):
            q = lambda p: [(qx+k*x, qy+y) for x, y in p]; F(im, q(forme((10,8),(28,-6),(54,-6),(56,10),(36,20),(16,17))), NOIR)
            if f == 5: ligne(im, q([(18,8),(48,3)]), 2, OJ)
            else: F(im, q(forme((16,9),(30,-1),(50,-1),(50,9),(35,15),(20,14))), OJ); F(im, q(forme((22,8),(32,2),(46,2),(45,8),(34,11))), '#fffbd0'); F(im, rond(qx+k*32+round(3*math.sin(ph)), qy+7, 3, 8), NOIR)
        F(im, forme((qx-38,qy+22),(qx,qy+27),(qx+38,qy+22),(qx+26,qy+35+s),(qx,qy+39+s),(qx-26,qy+35+s)), NOIR)
        for i in range(9): x = qx-28+i*7; F(im, [(x-3.5,qy+25),(x+3.5,qy+25),(x,qy+33)], '#fff0e0' if i % 2 else '#ffa6c8')
        for i, (x, l, a) in enumerate(((-74,132,-18),(-50,150,10),(-22,142,-12),(26,146,14),(52,150,-8),(76,130,18))):
            w = 6*math.sin(ph+i*1.1); p = courbe((qx+x*g,qy+50),(qx+x+a+w,qy+50+l*.3),(qx+x-a-w,qy+50+l*.65),(qx+x+a*1.4+w*1.6,qy+50+l)); D = np.cumsum([0]+[math.hypot(p[k+1][0]-p[k][0], p[k+1][1]-p[k][1]) for k in range(len(p)-1)])
            for k, c in enumerate(TXT[i]):
                d = 7+k*11.2
                if d > D[-1]: break
                q = p[min(int(np.searchsorted(D, d)), len(p)-1)]; feu = (k-f*len(TXT[i])/N-i*2) % len(TXT[i]) < 1.6
                lettre(im, q[0], q[1], c, '#ffffff' if feu else OJ if c == '%' else ['#ffa6c8','#f45cb4','#c840b8'][min(2, k//4)], 1, NOIR)
        o.append(L.image(ROSE))
    return o
def octet():
    """Capitaine Octet : huit bras, huit bits, une casquette."""
    o = []
    for f in range(N):
        ph = T2*f/N; L = Lueur(); s = math.sin(ph); x, y = 300, 196+1.5*s
        for i in range(8):
            k = -1 if i < 4 else 1; j = i % 4; a = 4*math.sin(ph+i*1.3); p = courbe((x+k*(8+j*6), y+24), (x+k*(20+j*13), y+46+a*.4), (x+k*(26+j*15), y+(62-j*13)), (x+k*(20+j*15+a*.4), y+(66-j*17))); m = tube(p, [13, 10, 5]); L.pose(m, .3+.16*(np.sin(X*.7+Y*.4) > .6)); L.pose(bord(m), .82)
            for q in p[6::7]: L.pose(rond(q[0], q[1], 1.8), .95)
        t = forme((x-36, y+14), (x-44, y-18), (x-24, y-42), (x, y-48), (x+24, y-42), (x+44, y-18), (x+36, y+14), (x+18, y+32), (x-18, y+32)); L.corps(t, .3, 1., 8, .32, plus=.12*(bruit(W, H, 6, 4, 2) > .6)); im = L.sur
        F(im, [(x-34, y-26), (x+34, y-26), (x+30, y-36), (x-30, y-36)], '#16408c'); F(im, forme((x-36, y-36), (x-40, y-50), (x-14, y-60), (x+18, y-61), (x+42, y-50), (x+35, y-36)), '#dcfcff'); F(im, [(x+8, y-36), (x+35, y-36), (x+41, y-49), (x+20, y-58)], CY); F(im, [(x-36, y-27), (x+36, y-27), (x+30, y-21), (x-30, y-21)], NOIR); F(im, oct_(x, y-41, 9), OJ); lettre(im, x, y-41, '8', NOIR)
        for k in (-1, 1): yeux(im, x+k*17, y-4, 9, 1, 1, f == 5)
        b = (0, 4, 1, 5, 2, 4, 0, 0)[f]; F(im, [(x-11, y+13), (x+11, y+13), (x+7, y+17+b), (x-7, y+17+b)], NOIR); F(im, [(x-5, y+15+b*.5), (x+5, y+15+b*.5), (x+3, y+17+b), (x-3, y+17+b)], OJ) if b > 1 else None
        for i, c in enumerate('01000011'): k = -1 if i < 4 else 1; j = i % 4; lettre(im, x+k*(20+j*15+4*math.sin(ph+i*1.3)*.4), y+(66-j*17)-9, c, ['#dcfcff', OJ][int(c)], 1, NOIR)
        o.append(L.image(CORAIL_))
    return o
def bernard():
    o = []
    for f in range(N):
        ph = T2*f/N; L = Lueur(); s = math.sin(ph); x, y = 300, 214
        c = forme((x-4, y+38), (x-12, y-4), (x+6, y-36), (x+36, y-42), (x+60, y-20), (x+60, y+14), (x+42, y+38)); sp = np.hypot(X-x-32, Y-y+4); an = np.arctan2(Y-y+4, X-x-32); L.corps(c, .3, 1., 7, .28, plus=.3*(((sp-an*2.6) % 16) < 2.4)); L.corps(forme((x+44, y-34), (x+66, y-58), (x+58, y-20)), .3, .9, 4, .3)
        cl, vl = L.image(AMBRE); K = Lueur(); b = 1.5*s
        for i in range(3): K.pose(tube(courbe((x-8, y+18), (x-22-i*11, y+16+2*math.sin(ph+i*2)), (x-24-i*15, y+42)), [7, 5, 2]), .6)
        K.corps(forme((x-36, y+10+b), (x-34, y-16+b), (x-16, y-24+b), (x+4, y-12+b), (x+6, y+20+b), (x-16, y+28+b)), .32, 1., 6, .34)
        for k, r in ((0, 15), (1, 9)): a, z = (x-52, y-14+3*s) if k == 0 else (x-34, y+32-2*s); K.pose(tube([(x-20, y+10), (a+4, z+r)], 7), .5); K.corps(forme((a-r, z+r*.6), (a-r*1.1, z-r*.6), (a-r*.3, z-r*1.5), (a, z-r*.4), (a+r*.6, z-r*1.3), (a+r, z), (a+r*.5, z+r)), .34, 1., 5, .32)
        for k in (-22, -6): K.pose(tube([(x+k, y-18+b), (x+k-2, y-32+b)], 4), .6)
        im = K.sur
        for k in (-22, -6): yeux(im, x+k-2, y-35+b, 7, -1, 0, f == 4)
        g = (0, 3, 1, 4, 0, 0, 2, 0)[f]; F(im, [(x-24, y+2+b), (x-6, y+3+b), (x-9, y+7+b+g), (x-20, y+7+b+g)], NOIR); ligne(im, [(x+32, y+2), (x+36, y+16)], 1.4, '#dcfcff'); R(im, x+18, y+15, x+52, y+31, '#16408c'); R(im, x+20, y+17, x+50, y+29, '#dcfcff'); lettre(im, x+35, y+23, '0x7F', NOIR)
        a, v = K.image(CORAIL_); h = v > 0; cl[h] = a[h]*v[h][:, None]+cl[h]*(1-v[h][:, None])*(vl[h] > 0)[:, None]; vl = np.where(h, np.maximum(v, np.maximum(vl, .8)), vl); o.append((cl, vl))
    return o
PC = dict(g='#c8843a',y='#ffd46a',b='#10276a',c='#66ccec',w='#ffffff',d='#5a2c34',o='#b8602c',k='#1a0c20',m='#dcfcff')
MINI = ['...gggg......','..gyyggg.....','.gyybbbbg....','.gyybwcbg....','.ggybccbg....','.dggbbbbg....','..gyyggg.....','.ddooood.....','ddoooooooyw..','ddoodoooooyww','ddooodod.yw..','.doooood.....','.dkkkkkd.....','.doodood.....','.ood.ood.....','.oo..oo......','.ggg.ggg.....']
SCAPH = ['.......gggggg.........','.....ggyyyyygg........','....gyywwyyyyyg.......','...gyywyygggggyg......','...gyyyygbbbbbgy......','..gyyyygbbbcwbbg......','..gyyyygbbbccwbg......','.ggyyyygbcbbccbg......','.gkgyyygbccbbbbg......','.gkgyyyygbbbbbgy......','.ggyyyyyygggggyg......','..gggyyyyyyyyyg.......','...ggggggggggg........','..gyyyyyyyyyyyyg......','..ggggggggggggggg.....','.ddooooooooooooodd....','.ddoooooooooooooood...','mmdoooooooooooodoood..','mmdooogyyygooood.oooyw','mmdooogykygooood..ooyww','mmdooogyyygooood..ggyw','mmddooooooooood...gg..','mmddooooooooood.......','.mdkkkkkkkkkkkd.......','..dkkkkyykkkkkd.......','..ddooooooooood.......','..ddooood.ooood.......','..ddooood.ooood.......','...dooood.oooo........','...dooood.oooo........','...dooood.oooo........','..ggggggg.ggggg.......','..gyyyyyg.gyyyyg......','..ggggggg.gggggg......']
def marche_(rows, jambe, coupe):
    from sprites_cpp import marche
    return marche(rows, PC, jambe, coupe)
def canardo():
    import sprites_cpp as S; return S.canardo()
def petit(f): return lambda: [f()]
def o_bulle(): L = Lueur(); L.corps(rond(311,211,9.5), .15, 1., 3, .4); L.pose(rond(307,207,2.4), 1.); lettre(L.sur, 312, 212, 'O2', '#ffffff'); return L.image(VERRE)
def o_coque(): L = Lueur(); L.corps(forme((301,218),(303,206),(311,200),(319,206),(321,218),(311,221)), .3, 1., 3, .3, plus=.35*(np.sin(np.arctan2(Y-222, X-311)*13) > .55)); return L.image(AMBRE)
def o_man(): im = toile(); F(im, [(303,201),(319,201),(319,221),(303,221)], '#dcfcff'); R(im, 303,201,319,205, '#16408c'); lettre(im, 311, 210, 'man', NOIR) if False else [R(im, 305, y, 305+w, y+1, '#2484cc') for y, w in ((208,12),(211,9),(214,11),(217,7))]; return im
def m_corail(v):
    L = Lueur(); q = random.Random(v+2); x, y = 300, 240
    def br(x0, y0, a, l, w):
        x1, y1 = x0+math.cos(a)*l, y0+math.sin(a)*l; L.pose(tube([(x0,y0),(x1,y1)], w, w*.7), .55)
        if l > 6: [br(x1, y1, a+d+q.uniform(-.2,.2), l*.7, w*.74) for d in (-.55,.5)]
        else: L.pose(rond(x1, y1, 1.7), 1.)
    if v < 2: br(x, y, -1.57, 13+v*2, 5)
    else: [L.corps(forme((x+a-4,y),(x+a-5,y-h),(x+a,y-h-3),(x+a+5,y-h),(x+a+4,y)), .35, .95, 3, .3) for a, h in ((-8,14),(1,24),(9,18))]
    return L.image([ROSE, CORAIL_, AMBRE][v])
def m_etoile(): L = Lueur(); L.corps([(300+(9 if i % 2 == 0 else 4)*math.sin(T2*i/10), 230-(9 if i % 2 == 0 else 4)*math.cos(T2*i/10)) for i in range(10)], .5, 1., 3, .3); return L.image(AMBRE)
def m_tour():
    o = []
    for f in range(4):
        L = Lueur(); x, y = 300, 240; s = math.sin(T2*f/4)
        for i in range(7): L.pose(tube(courbe((x-18+i*6,y-26),(x-20+i*6+3*math.sin(i+T2*f/4),y-12),(x-18+i*6,y-1)), 3, 1), .7)
        L.corps(forme((x-29,y-28),(x-24,y-50),(x,y-62),(x+24,y-50),(x+29,y-28),(x,y-23)), .3, 1., 5, .32, plus=.14*(np.abs(((np.arctan2(Y-y+20, X-x)*5) % 1)-.5) > .42))
        for i in range(6): a = math.pi*(1.2+.6*i/5); L.pose(tube([(x+math.cos(a)*22,y-38+math.sin(a)*22),(x+math.cos(a)*32,y-38+math.sin(a)*33)], 2), .7); L.pose(rond(x+math.cos(a)*32, y-38+math.sin(a)*33, 2.6 if (i+f) % 2 else 1.8), 1.)
        im = L.sur; [(F(im, [(x+k*4,y-36),(x+k*16,y-43),(x+k*18,y-37),(x+k*8,y-32)], NOIR), F(im, [(x+k*6,y-36),(x+k*15,y-41),(x+k*16,y-37),(x+k*9,y-34)], OJ)) for k in (-1,1)]; F(im, [(x-11,y-30),(x+11,y-30),(x,y-25)], NOIR); o.append(L.image(ROSE))
    return o
def m_coquille():
    o = []
    for f in range(4):
        L = Lueur(); x, y = 300, 240; sp = np.hypot(X-x-3, Y-y+16); an = np.arctan2(Y-y+16, X-x-3); L.corps(forme((x-20,y),(x-20,y-22),(x-2,y-36),(x+18,y-28),(x+24,y-8),(x+18,y)), .3, 1., 5, .3, plus=.3*(((sp-an*2) % 12) < 2)); im = L.sur; F(im, forme((x-18,y),(x-16,y-14),(x-6,y-14),(x-3,y)), NOIR); R(im, x-13, y-10, x-9, y-6, OJ if f != 2 else '#fffbd0'); R(im, x+8, y-38, x+38, y-25, '#16408c'); R(im, x+9, y-37, x+37, y-26, '#dcfcff'); lettre(im, x+23, y-31, '0x7F', NOIR); o.append(L.image(AMBRE))
    return o
def m_borne(ramp, n=1):
    def g():
        o = []
        for f in range(n):
            L = Lueur(); x, y = 300, 240; s = f/n; L.pose(bord(masque(rond(x, y, 11.5, 7.5))), .7-.5*s if n > 1 else .5)
            if n > 1: L.pose(bord(masque(rond(x, y, 6+9*s, 4+6*s))), 1-.8*s)
            L.corps(rond(x, y-1, 6, 4.4), .5, 1., 3, .3); L.pose(rond(x-1, y-2, 1.6), 1.); o.append(L.image(ramp, opac=2))
        return o
    return g
GRIS = [hx(c) for c in ('#04071a','#0c1640','#142a5c','#24447c','#38609c','#5480b8','#7ca4d0','#a8c8e4')]
def d_lagon():
    """Le temple englouti. Quatre temps : la lumière de la créature respire, les rais glissent, les algues se balancent."""
    o = []; qx, qy = 162, 150
    for f in range(4):
        ph = T2*f/4; r = random.Random(12); lum = (1.22+.07*math.sin(ph))*np.clip(1-np.hypot(X-qx, (Y-qy)*.9)/340, 0, 1)**1.15; mat = np.zeros((H, W))
        for x, w, v in ((26,30,.42),(92,20,.26),(300,20,.26),(352,32,.42),(470,24,.3),(590,34,.4)):
            haut = 40 if x != 300 else 130; m = np.zeros((H, W), bool); m[haut:318, x-w//2:x+w//2] = 1; m[haut-8:haut, x-w//2-5:x+w//2+5] = 1; m[haut-14:haut-10, x-w//2-8:x+w//2+8] = 1; m[306:318, x-w//2-5:x+w//2+5] = 1; mat[m] = v*.38; mat[bord(m)] = v*1.5
            for k in range(x-w//2+4, x+w//2-2, 5): mat[haut+3:304, k] = v*.95
            for _ in range(9): a, b = r.randrange(x-w//2, x+w//2-5), r.randrange(haut+4, 300); mat[b:b+r.randint(3,9), a:a+r.randint(4,9)] = v*.12
        for x0, x1 in ((0,108),(286,372),(456,640)):
            m = np.zeros((H, W), bool); m[14:27, x0:x1] = 1; mat[m] = .14; mat[bord(m)] = .6
            for k in range(x0+4, x1-8, 12): mat[17:24, k:k+8] = .34; mat[19:22, k+2:k+6] = .08
            for k in range(x0, x1, 5):
                for j in range(r.randint(3, 26)): mat[27+j, min(W-1, max(0, k+int(1.5*math.sin(j*.4+k+ph*j/26))))] = .5
        mat[Y >= 318] = .22
        for y, h, dx in ((318,12,0),(330,14,13),(344,16,5)):
            mat[y:y+1, :] = 1.
            for x in range(-dx, W, 27):
                mat[y+1:y+h-1, max(0,x):x+25] = .2+r.random()*.16; mat[y+2, max(0,x+1):x+24] = .5
                if r.random() < .5: a = x+r.randint(3,16); mat[y+5:y+7, max(0,a):a+r.randint(3,8)] = .55
        for x, h, n in ((8,70,5),(44,44,4),(136,26,3),(262,34,4),(330,62,5),(366,84,5),(430,50,4),(520,40,5),(626,80,5)):
            for i in range(n):
                x0 = x+i*5-n*2; k = r.random(); p = courbe((x0,320),(x0+5*math.sin(i)+1*math.sin(ph+i),320-h*.4),(x0-6*math.sin(i*2)+2.5*math.sin(ph+i),320-h*.75),(x0+4+4*math.sin(ph+i),320-h*(.8+.3*k))); mat[tube(p, 2.4, 1)] = .95
                for a, b in p[4::5]: mat[int(b), max(0,int(a)-3):int(a)+4] = .8
        v = mat*(lum*1.1+.1); eau = np.clip(1-Y/150, 0, 1)*.2+.05+lum*.24; ray = sum(np.clip(1-np.abs(X-(a+Y*.32+5*math.sin(ph+a)))/(w+Y*.06), 0, 1) for a, w in ((236,9),(300,16),(410,10),(90,12),(520,18),(30,7)))*np.clip(1-Y/280, 0, 1)*.16
        v = np.maximum(v, (eau+ray)*(mat == 0)*(.7+.5*bruit(W,H,(40,14),4))); v[(np.roll(bruit(W,H,(26,4),7,2), f*3, 1) > .56) & (Y < 9)] = .85; im = tons(v, BLEU)
        g = np.exp(-(((X-qx)/86)**2+((Y-338)/14)**2))*(Y >= 319)*(.5+.5*(Y % 3 > 0)); im += tons(g*.62, ROSE)*(g > .08)[..., None]*.55; o.append(im)
    return o
G = dict(c_format=(c_format,8,0), c_semi=(c_semi,6,0), c_cast=(c_cast,8,0), c_loop=(c_loop,8,0), c_printf=(c_printf,7,0), octet=(octet,6,0), bernard=(bernard,6,0), heros=(lambda: marche_(SCAPH,9,9),8,0), dos=(lambda: marche_(MINI,4,4),6,0), canardo=(canardo,4,0))
G.update({'o-bulle':(petit(o_bulle),1,0),'o-canard':(lambda: __import__('sprites_cpp').o_canard(),1,0),'o-coque':(petit(o_coque),1,0),'o-man':(petit(o_man),1,0),'m-corail0':(petit(lambda:m_corail(0)),1,0),'m-corail1':(petit(lambda:m_corail(1)),1,0),'m-corail2':(petit(lambda:m_corail(2)),1,0),'m-etoile':(petit(m_etoile),1,0),'m-tour':(m_tour,4,0),'m-coquille':(m_coquille,3,0),
 'm-neuf':(m_borne(ROSE,6),7,0),'m-fait':(m_borne(VERRE),1,0),'m-or':(m_borne(AMBRE),1,0),'m-ferme':(m_borne(GRIS),1,0),'d-lagon':(d_lagon,3,0)})
CADRE = {'d-lagon': (0, W, 0, H), 'c_printf': (52, 348, 54, 356)}
