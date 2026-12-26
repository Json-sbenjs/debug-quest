"""Zone 3, Grottes des Pointeurs : bleu de roche, une seule lampe."""
from outils_cpp import *
C_ = GROTTE
def nullghost():
    """Un drap avec un trou à la place du cœur : la flèche entre, et il n'y a rien."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 176+4*s; ombre_sol(im, x, 304, 66)
        b = [(x-74+i*21, y+(118 if i % 2 else 98)+5*math.sin(ph+i)) for i in range(8)]; pave(im, [(x-74,y+90), (x-66,y-6), (x-48,y-52), (x-14,y-76), (x+20,y-74), (x+52,y-46), (x+68,y), (x+74,y+90)]+b[::-1], ['#ffffff', '#d8dcff', '#8c8cd0'], s=(.32,.68))
        for a in (-44, 6, 40): F(im, [(x+a,y+66), (x+a+6,y+66), (x+a+2,y+104), (x+a-4,y+102)], '#8c8cd0')
        for k in (-1, 1): F(im, oct_(x+k*22,y-30,12,16), NU); R(im, x+k*22-2, y-34, x+k*22+2, y-29, BL if f != 5 else NU)
        F(im, oct_(x,y-4,7,6+3*max(0,s)), NU); pave(im, oct_(x,y+44,32), ['#8c8cd0','#5c5cac','#3c3c80']); im[mk(oct_(x+2,y+46,26))] = np.nan
        t = (f/N)*1.15; ax = x+128-t*110; (t < 1) and fleche(im, (ax+40,y+46), (ax,y+46), 5, '#ff7a5c'); pancarte(im, x, y+92, 'nullptr', 1); o.append(im)
    return o
def dangling():
    """Il pend par les pattes à un bloc qu'on a déjà rendu."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; a = .1*math.sin(ph); x0, y0 = 320, 84; u = lambda x, y: (x0+x*math.cos(a)-y*math.sin(a), y0+x*math.sin(a)+y*math.cos(a)); q = lambda p: [u(*i) for i in p]; ombre_sol(im, x0, 304, 58-8*a)
        F(im, rect(x0-54,48,x0+54,84), NU); pointille(im, rect(x0-54,48,x0+54,84), '#ff9c4a', f); lettre(im, x0, 67, 'delete', '#ff9c4a', 1)
        for k in (-1, 1): ligne(im, q([(k*12,-2), (k*14,44)]), 6, FER[2]); [ligne(im, q([(k*12,-1), (k*12+j*6,8)]), 3, OR_) for j in (-1,0,1)]
        e = 8*math.sin(ph*2)
        for k in (-1, 1): pave(im, q([(k*14,40), (k*58,22), (k*98,62+e), (k*104,112+e), (k*80,96+e), (k*72,128+e*.6), (k*52,108), (k*36,134), (k*14,112)]), VIOL, s=(.3,.7)); [ligne(im, q([(k*16,52), (k*b,c+e*.7)]), 2.4, VIOL[2]) for b, c in ((80,94), (54,106))]
        pave(im, q([(-26,40), (26,40), (34,76), (26,122), (-26,122), (-34,76)]), ['#8c6ce0','#5838a8','#2c1868']); pave(im, q([(-36,116), (36,116), (42,142), (30,168), (-30,168), (-42,142)]), ['#a884f0','#6c48c4','#381c80'])
        for k in (-1, 1): F(im, q([(k*14,160), (k*40,150), (k*36,196)]), '#6c48c4' if k < 0 else '#381c80'); F(im, q([(k*20,162), (k*34,157), (k*33,182)]), ROSE[1])
        for k in (-1, 1): c = u(k*17,146); oeil(im, c[0], c[1], 10, 0, -3, f == 5, '#ffb050')
        c = u(0,126); F(im, q([(-13,130), (13,130), (8,122), (-8,122)]), NU); [F(im, q([(k*8-3,130), (k*8+3,130), (k*8,120)]), CR) for k in (-1, 1)]; o.append(im)
    return o
def leak():
    """À chaque tour, un new de plus. Jamais un delete."""
    o = []
    for f in range(N):
        im = toile(); by = 302; g = f/(N-1); x = 320; w = 62+36*g; h = 76+42*g; ombre_sol(im, x, by, w+18)
        pave(im, [(x-w,by), (x-w-6,by-12), (x-w*.86,by-h*.5), (x-w*.5,by-h*.88), (x,by-h), (x+w*.52,by-h*.86), (x+w*.9,by-h*.48), (x+w+6,by-12), (x+w,by)], EMER, s=(.3,.7)); F(im, [(x-w*.78,by-h*.5), (x-w*.46,by-h*.8), (x-w*.32,by-h*.76), (x-w*.6,by-h*.42)], '#e8ffc0')
        n = 1+f; q = random.Random(2)
        for i in range(n): a, b = x+q.uniform(-.72,.72)*w, by-10-q.uniform(.02,.34)*h; R(im, a-9, b-7, a+10, b+7, '#0c6054'); R(im, a-8, b-6, a+9, b+6, '#e8ffc0'); lettre(im, a, b, 'new', '#0c6054', 1) if False else R(im, a-5, b-1, a+6, b+1, '#0c6054')
        for k in (-1, 1): oeil(im, x+k*w*.32, by-h*.62, 11, 0, -2, f == 6)
        gg = 6+6*g; F(im, [(x-18,by-h*.44), (x+18,by-h*.44), (x+13,by-h*.44+gg), (x-13,by-h*.44+gg)], NU); F(im, [(x-10,by-h*.44+gg-3), (x+10,by-h*.44+gg-3), (x+7,by-h*.44+gg), (x-7,by-h*.44+gg)], '#ff7a5c'); pancarte(im, x, by-h-20, f'new x{n}', 1); o.append(im)
    return o
def wildptr():
    """Une guêpe dont le dard est une flèche. Elle ne choisit jamais la cible."""
    o = []; an = [.5, .5, 2.3, 2.3, -.4, -.4, 1.5, 1.5]
    for f in range(N):
        im = toile(); ph = T2*f/N; x, y = 320, 158+5*math.sin(ph); ombre_sol(im, x, 304, 54); b = f % 2
        for k in (-1, 1): F(im, [(x+k*14,y-8), (x+k*(70+6*b),y-(74 if b else 48)), (x+k*(108+4*b),y-(58 if b else 26)), (x+k*92,y-(20 if b else 2)), (x+k*40,y+8)], '#d0f0ff' if k < 0 else '#8cc4f0'); ligne(im, [(x+k*16,y-6), (x+k*90,y-(50 if b else 24))], 2, '#3f6cc8')
        for i in range(3): [ligne(im, [(x+k*18,y+8+i*8), (x+k*(46+i*4),y+20+i*10), (x+k*(40+i*3),y+42+i*9)], 4, NU) for k in (-1, 1)]
        a = an[f]; c = (x, y+44); u = lambda r, t=0: (c[0]+math.cos(a+t)*r, c[1]+math.sin(a+t)*r)
        for i in range(4): e = u(i*13); F(im, oct_(*e, 26-i*4.5), [SANG[1], OR_][i % 2]); F(im, [(e[0]+2,e[1]-20+i*4), (e[0]+22-i*4,e[1]-8), (e[0]+20-i*4,e[1]+10), (e[0]+2,e[1]+22-i*4)], [SANG[2], '#e08a2c'][i % 2])
        fleche(im, u(48), u(98), 7, CR); pave(im, oct_(x,y+6,26), SANG); pave(im, [(x-34,y-16), (x-20,y-40), (x+20,y-40), (x+34,y-16), (x+18,y+4), (x-18,y+4)], ORAN, s=(.3,.7))
        for k in (-1, 1): fache(im, x+k*16, y-19, 12, k, BL, False, SANG[2]); ligne(im, courbe((x+k*10,y-38), (x+k*18,y-62), (x+k*34,y-66)), 3, NU); F(im, oct_(x+k*35,y-66,5), OR_)
        lettre(im, x, y-88, '?', CR, 3, NU) if f % 2 == 0 else None; o.append(im)
    return o
def segfault():
    """Un crâne coupé en segments qui ne s'alignent plus. Il laisse tomber un trognon : core dumped."""
    o = []; cx = 190
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); y = 176; T = lambda p, k=1: [(cx+k*a, y+b) for a, b in p]
        for k in (-1, 1): pave(im, T([(62,-62), (104,-74), (132,-112), (138,-66), (122,-26), (84,-18)], k), SANG if k < 0 else ['#e02c44','#a81c40','#58103c']); F(im, T([(104,-74), (132,-112), (134,-88), (112,-58)], k), OR_ if k < 0 else '#e08a2c')
        m = pave(im, T([(-84,-60), (-58,-100), (-10,-118), (40,-112), (78,-78), (96,-24), (88,26), (58,52), (56,82), (-56,82), (-58,52), (-90,26), (-98,-20)]), OS, s=(.3,.72)); touches(im, m, OS[1], 40, 3, (3,10)); touches(im, m, OS[2], 24, 4, (3,8))
        for k in (-1, 1):
            F(im, T([(14,-14), (66,-34), (74,6), (52,30), (22,22)], k), NU); d = 3*math.cos(ph); F(im, oct_(cx+k*44+d,y-2,14 if f != 5 else 5), '#ff3a5a'); F(im, oct_(cx+k*44+d,y-2,6 if f != 5 else 2), '#ffd0c0'); F(im, T([(8,-26), (72,-52), (76,-38), (14,-14)], k), OS[2])
        F(im, T([(0,18), (14,44), (2,40), (-12,44)]), NU)
        for i in range(8): a = cx-46+i*13; R(im, a, y+58, a+11, y+84, OS[0] if i < 5 else OS[1]); R(im, a+8, y+58, a+11, y+84, OS[2])
        for p in ([(-20,-116), (-8,-88), (-24,-72), (-12,-50)], [(60,-88), (48,-70), (58,-58)]): ligne(im, T(p), 3, NU)
        # mâchoire
        g = 12+8*max(0,s); pave(im, T([(-66,84+g), (-52,84+g), (-46,102+g), (46,102+g), (52,84+g), (66,84+g), (58,140+g), (28,156+g), (-28,156+g), (-58,140+g)]), OS); [R(im, cx-42+i*12, y+92+g, cx-32+i*12, y+110+g, OS[0] if i < 4 else OS[1]) for i in range(7)]; R(im, cx-40, y-90, cx+41, y-70, NU); lettre(im, cx, y-80, 'SIGSEGV', '#ff3a5a', 1)
        # la faute : trois segments glissent
        for y0, h, dx in ((y-64,30,7*math.sin(ph)), (y-4,26,-9*math.sin(ph+1)), (y+48,20,6*math.sin(ph+2))): z = im[int(y0):int(y0+h)].copy(); im[int(y0):int(y0+h)] = np.roll(z, int(round(dx)), 1)
        t = f/N; a, b = cx+72+34*t, y+96+110*t*t; F(im, [(a-8,b-13), (a+8,b-13), (a+3,b), (a+8,b+13), (a-8,b+13), (a-3,b)], CR); F(im, rect(a-9,b-15,a+9,b-11), '#e02c44'); F(im, rect(a-9,b+11,a+9,b+15), '#e02c44'); R(im, a-1, b-3, a+1, b+2, NU); ligne(im, [(a,b-15), (a+4,b-22)], 2, BOIS[1])
        butte(im, cx, C_[2:5]); o.append(im)
    return o
def m3_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: [pave(im, [(x+a-w,y), (x+a-w,y-h*.6), (x+a,y-h), (x+a+w,y-h*.6), (x+a+w,y)], ORAN) for a, h, w in ((-9,20,5), (8,25,6), (0,36,7))]
    elif v == 1: pave(im, [(x-17,y), (x-12,y-22), (x-2,y-34), (x+8,y-20), (x+17,y)], C_[4:1:-1])
    else: R(im, x-1, y-26, x+2, y, BOIS[2]); F(im, [(x+2,y-27), (x+16,y-27), (x+22,y-21), (x+16,y-15), (x+2,y-15)], BOIS[0]); R(im, x+5, y-22, x+15, y-20, BOIS[2]); F(im, oct_(x,y-30,4), OR_)
    return [im]
def m_boss3():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0,1,0,-1)[f]
        for k in (-1, 1): F(im, [(x+k*18,y-44), (x+k*32,y-62), (x+k*31,y-38), (x+k*20,y-32)], SANG[1] if k < 0 else SANG[2])
        pave(im, [(x-24,y-40), (x-10,y-56), (x+12,y-55), (x+25,y-38), (x+22,y-20), (x+14,y-14), (x-14,y-14), (x-24,y-20)], OS); [(F(im, oct_(x+k*11,y-31,8), NU), F(im, oct_(x+k*11,y-31,3), '#ff3a5a')) for k in (-1, 1)]
        pave(im, [(x-15,y-11+max(0,s)), (x+15,y-11+max(0,s)), (x+11,y), (x-11,y)], OS); [R(im, x-12+i*5, y-17, x-9+i*5, y-12, OS[0]) for i in range(5)]; z = im[202:210].copy(); im[202:210] = np.roll(z, 2*s, 1); o.append(im)
    return o
def d_grotte():
    im = ciel([C_[1], '#22307c', C_[2]], [120, 210], 4); r = random.Random(3)
    # la salle éclairée, au fond : une ouverture vers une lumière froide
    F(im, [(60,262), (84,120), (140,62), (206,48), (268,86), (300,170), (318,262)], C_[3]); F(im, [(98,262), (116,140), (160,92), (206,82), (250,112), (272,180), (284,262)], C_[4]); F(im, [(134,262), (146,160), (176,124), (206,118), (234,140), (246,190), (252,262)], C_[5])
    m = mk([(60,262), (84,120), (140,62), (206,48), (268,86), (300,170), (318,262)]); touches(im, m & (Y > 90), C_[4], 90, 2, (4,16)); touches(im, m, C_[3], 60, 5, (4,14))
    def stal(x, w, y0, y1, c): d = 1 if y1 > y0 else -1; F(im, [(x-w,y0), (x+w,y0), (x+w*.3,y0+(y1-y0)*.55), (x,y1), (x-w*.35,y0+(y1-y0)*.5)], c[1]); F(im, [(x-w,y0), (x-w*.2,y0), (x,y1), (x-w*.35,y0+(y1-y0)*.5)], c[0])
    for i in range(18): x = i*38+r.randint(-12,12); stal(x, r.randint(12,22), -2, r.randint(34,104), (C_[3],C_[2]))
    for i in range(14): x = i*50+r.randint(-14,14); stal(x, r.randint(14,26), 268, 268-r.randint(24,84), (C_[3],C_[2])) if not 70 < x < 300 else None
    for i in range(20): x = i*34+r.randint(-12,12); stal(x, r.randint(12,20), -2, r.randint(18,64), (C_[2],C_[1]))
    sol = Y > 258+6*np.sin(X*.017)+(bruit(W,1,(40,1),2)[0]*8); im[sol] = hx(C_[2]); touches(im, sol, C_[3], 520, 1, (4,18)); touches(im, sol, C_[1], 620, 2, (4,20)); touches(im, sol & (X < 340), C_[4], 130, 3, (3,12))
    # rail de mine et wagonnet : le panneau montre où ça mène
    for i in range(9): t = i/8; y = 270+t*t*92; w = 14+t*56; x = 214-t*34; R(im, x-w, y, x+w, y+3+t*5, BOIS[1] if i % 2 else BOIS[2])
    for k in (-1, 1): F(im, [(214+k*9,268), (214+k*12,268), (180+k*58,361), (180+k*48,361)], '#ffd890')
    for x, y, h in ((36,300,46), (52,306,32), (20,308,30), (600,300,60), (618,308,40), (580,310,34), (392,300,40), (406,306,26)): pave(im, [(x-h*.2,y), (x-h*.2,y-h*.62), (x,y-h), (x+h*.2,y-h*.62), (x+h*.2,y)], ORAN if x < 100 or x > 500 else ['#ffd890','#ff9c4a','#a84830'])
    R(im, 458, 190, 464, 296, BOIS[2]); 
    for y, k, t in ((200,1,'0x7F'), (222,-1,'0x00'), (244,1,'&x')): p = [(436,y-9), (488,y-9), (500,y), (488,y+9), (436,y+9)]; p = p if k > 0 else [(922-a,b) for a, b in p]; F(im, p, BOIS[0]); F(im, [(a,b) for a, b in p if b >= y]+[], BOIS[1]); lettre(im, 461, y, t, NU, 1)
    F(im, [(-2,-2), (44,-2), (26,80), (34,150), (12,230), (20,330), (-2,361)], C_[0]); F(im, [(642,-2), (590,-2), (612,90), (600,170), (626,250), (616,361), (642,361)], C_[0])
    for x, w, h in ((330,60,26), (520,90,34), (650,70,60), (-10,60,40)): F(im, [(x-w,361), (x-w*.6,361-h*.8), (x,361-h), (x+w*.6,361-h*.7), (x+w,361)], C_[0]); F(im, [(x-w*.6,361-h*.8), (x,361-h), (x+w*.3,361-h*.86), (x-w*.1,361-h*.8)], C_[1])
    return [im]
G = dict(nullghost=(nullghost,7,0), dangling=(dangling,7,0), leak=(leak,4,0), wildptr=(wildptr,8,0), segfault=(segfault,8,0))
G.update({f'm3-deco{i}': (lambda i=i: m3_deco(i),1,0) for i in range(3)}); G.update({'m-boss3':(m_boss3,4,0),'d3-fond':(d_grotte,1,0)})
CADRE = {'d3-fond':(0,W,0,H), 'segfault':(40,340,57,360)}
