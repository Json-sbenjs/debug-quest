"""Zone 8, Volcan du C++ Moderne : noir, rouge, or. Le dernier boss prend les deux couleurs qui n'y sont pas."""
from outils_cpp import *
C_ = VOLCAN; MAG, CYN = '#ff3ad8', '#3afff0'
def useaftermove():
    """Tout ce qu'il avait dedans est parti par std::move. Il se lève quand même."""
    o = []; Z = ['#c4ec7c','#6cac54','#2c5c4c']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = 3*math.sin(ph); x, y = 304, 176+s; ombre_sol(im, 330, 303, 112)
        [pave(im, [(x+k*14-12,y+76), (x+k*14+12,y+76), (x+k*16+12,302), (x+k*16-14,302)], BLEU_) for k in (-1,1)]; pave(im, [(x-46,y-18), (x+42,y-22), (x+46,y+80), (x-44,y+82)], VIOL, s=(.3,.7)); F(im, [(x-28,y-2), (x+26,y-6), (x+30,y+52), (x-4,y+62), (x-30,y+50)], NU); pointille(im, oct_(x,y+24,17), '#c49cff', f); [R(im, x-40+i*18, y+78, x-30+i*18, y+88+(i % 2)*6, VIOL[1]) for i in range(5)]
        for k, e in ((-1,0), (1,4)): ligne(im, [(x+k*40,y-8), (x+k*56,y+16+e), (x+66 if k > 0 else x-52,y+2+s if k > 0 else y+44)], 13, Z[1] if k < 0 else Z[2]); F(im, oct_(x+68 if k > 0 else x-52,y+1+s if k > 0 else y+48,9), Z[0])
        pave(im, [(x-38,y-30), (x-42,y-76), (x-22,y-98), (x+24,y-96), (x+40,y-72), (x+36,y-32), (x+16,y-18), (x-18,y-18)], Z, s=(.3,.7)); F(im, [(x-42,y-76), (x-22,y-98), (x-8,y-112), (x+2,y-98), (x+18,y-108), (x+24,y-96), (x+4,y-84), (x-20,y-86)], '#40284c'); oeil(im, x-16, y-60, 13, 2, 2, f == 5); oeil(im, x+18, y-58, 9, 2, 1, f == 5); ligne(im, [(x-20,y-34), (x-10,y-38), (x,y-33), (x+10,y-38), (x+20,y-34)], 3, NU); [ligne(im, [(x+24+i*6,y-88+i), (x+24+i*6,y-78+i)], 2, NU) for i in range(3)]
        t = f/N; ax = x+86+36*t; pave(im, rect(ax-15,y+10,ax+15,y+40), ORAN); lettre(im, ax, y+25, 's', NU, 1); fleche(im, (x+48,y+58), (x+118,y+58), 4, OR_); pancarte(im, x+84, y+78, 'std::move', 1); o.append(im)
    return o
def uncaught():
    """Lancée en l'air depuis longtemps. Les gants, en bas, sont vides."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 164+6*s; b = 16*math.sin(ph*2); ombre_sol(im, x, 304, 60)
        for k in (-1,1): F(im, [(x+k*24,y), (x+k*52,y-52-b), (x+k*66,y-26-b), (x+k*98,y-58-b*1.4), (x+k*96,y-14-b), (x+k*122,y-6-b), (x+k*72,y+32)], ORAN[1] if k < 0 else ORAN[2]); F(im, [(x+k*28,y+2), (x+k*62,y-14-b*.7), (x+k*92,y-20-b), (x+k*62,y+20)], ORAN[0])
        for i in range(5): h = 26+10*((f+i*3) % 4); F(im, [(x-32+i*13,y-26), (x-18+i*13,y-26), (x-26+i*13,y-34-h)], [SANG[1],ORAN[1],OR_][i % 3])
        pave(im, oct_(x,y,42), ['#6c3c5c','#38183c','#180818'], s=(.3,.7)); [fache(im, x+k*16, y-8, 13, k, OR_, f == 5, SANG[1]) for k in (-1,1)]; gueule(im, x, y+10, 20, 13+4*max(0,s), 5); pancarte(im, x, y+58, 'throw', 1, SANG[2], BL)
        pointille(im, [(x-46,284), (x-30,264), (x+30,264), (x+46,284), (x+34,302), (x-34,302)], OR_, f); lettre(im, x, 283, 'catch ?', OR_, 1); o.append(im)
    return o
def datarace():
    """Deux salamandres, un compteur. Celle qui tire la dernière décide du chiffre."""
    o = []; V = ['1','2','1','1','2','0','2','1']
    for f in range(N):
        im = toile(); ph = T2*f/N; d = 7*math.sin(ph*2); ombre_sol(im, 320, 303, 132)
        for k in (-1,1):
            C = ACI if k < 0 else VIOL; x, y = 320+k*78+d, 214; ligne(im, courbe((x+k*20,274), (x+k*66,292), (x+k*56,240), (x+k*40,226+3*math.sin(ph))), 12, C[2]); [pave(im, [(x+k*a-8,262), (x+k*a+8,262), (x+k*a+10,302), (x+k*a-12,302)], C) for a in (-12,22)]; pave(im, [(x-k*30,y+10), (x-k*8,y-14), (x+k*26,y-4), (x+k*36,y+44), (x+k*20,y+66), (x-k*22,y+62)], C, s=(.3,.7))
            pave(im, [(x-k*46,y-26), (x-k*34,y-50), (x,y-64), (x+k*28,y-48), (x+k*32,y-20), (x+k*6,y), (x-k*32,y-6)], C, s=(.3,.7)); [F(im, [(x+k*(i*13-4),y-60+i*5), (x+k*(i*13+8),y-56+i*5), (x+k*(i*13+10),y-78+i*6)], SANG[1]) for i in range(3)]; fache(im, x-k*12, y-34, 14, -k, BL, f == (2 if k < 0 else 6), C[2]); ligne(im, [(x-k*42,y-16), (x-k*16,y-12)], 3, NU); ligne(im, [(x-k*18,y+16), (320+d+k*26,y+14)], 9, C[2]); F(im, oct_(320+d+k*24,y+14,9), C[0]); lettre(im, x+k*6, y+34, 'T1' if k < 0 else 'T2', NU, 1)
        R(im, 298+d, 204, 342+d, 254, NU); R(im, 301+d, 207, 339+d, 251, CR); lettre(im, 320+d, 229, V[f], SANG[1], 3); pancarte(im, 320, 126, 'n++', 2); o.append(im)
    return o
def sharedcycle():
    """Chacun tient l'autre par la main. Compteur : 1 et 1. Pour toujours."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; a0 = ph/8*2; x, y = 320, 194; ombre_sol(im, x, 303, 106); r = 74
        for j, C in ((0,CYAN), (1,ROSE)):
            p = [(x+r*1.2*math.cos(a0*0+j*math.pi+.42+t*2.92/19), y+r*math.sin(j*math.pi+.42+t*2.92/19)+2*math.sin(ph+t*.5)) for t in range(20)]; w = [12+min(t,12)*1.3 for t in range(20)]; F(im, tube(p, [a+5 for a in w]), C[2]); F(im, tube([(a-2,b-3) for a, b in p], [a*.65 for a in w]), C[1]); [F(im, oct_(*p[t],3.4), C[0]) for t in range((f//2) % 3+1, 18, 3)]
        for j, C in ((0,CYAN), (1,ROSE)):
            k = -1 if j == 0 else 1; hx0, hy = x+k*82, y+(16 if j == 0 else -16)+2*math.sin(ph+j*2); pave(im, oct_(hx0,hy,31,28), C, s=(.3,.7)); [oeil(im, hx0+q*12, hy-5, 9, -k*2, -2, f == (3 if j else 7)) for q in (-1,1)]; ligne(im, courbe((hx0-9,hy+11), (hx0,hy+16), (hx0+9,hy+11)), 3, NU); [F(im, oct_(hx0+q*20,hy+7,3), '#ff8a9c') for q in (-1,1)]
        pancarte(im, x, y-12, 'count', 1); lettre(im, x, y+14, '1 + 1', CR, 2, NU); [F(im, [(x-9+k*0,y+40), (x,y+50), (x+9,y+40), (x+5,y+34), (x,y+38), (x-5,y+34)], SANG[1]) for k in (0,)] if f % 4 < 2 else None; o.append(im)
    return o
def ub():
    """Il change de forme à chaque lecture. Ses démons sortent, comme promis, par le nez."""
    o = []; cx = 190; K = ['#ff9cf0',MAG,'#8c1498']; KO = ['#c0fffa',CYN,'#148ca8']; q = random.Random(12)
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); y = 178+3*s; T = lambda p, k=1: [(cx+k*a, y+b) for a, b in p]
        # le manteau : un trou dans l'image
        m = masque(T([(-60,40), (60,40), (112,92), (136,190), (-136,190), (-112,92)])); im[m] = hx(NU); im[m & (((X//8+Y//8+f) % 7) == 0)] = hx('#3c1c6c'); im[bord(m,2)] = hx(K[2])
        for k in (-1,1): h = 8*math.sin(ph+k); C = K if k < 0 else KO; pave(im, T([(42,-70), (78,-96), (92,-132+h*.4), (112,-86), (98,-46), (66,-34)], k), C); F(im, T([(78,-96), (92,-132+h*.4), (96,-98)], k), BL); ligne(im, courbe(*T([(92,86), (128,96), (134,60+h), (112,36+h)], k)), 17, C[2]); ligne(im, courbe(*T([(90,83), (124,92), (130,60+h), (109,36+h)], k)), 9, C[1]); [ligne(im, T([(112,38+h), (112+a,16+h+abs(a)*.4)], k), 5, C[0]) for a in (-14,-4,7,16)]
        # la tête : deux moitiés qui ne se sont pas mises d'accord
        pv = [(-78,-44), (-54,-86), (0,-100), (54,-86), (78,-44), (74,8), (46,54), (-46,54), (-74,8)]; m = masque(T(pv)); pave(im, T(pv), K, s=(.3,.7)); im2 = toile(); pave(im2, T(pv), KO, s=(.3,.7)); d = mk(T([(6,-110), (90,-110), (90,70), (-6,70), (8,30), (-8,4), (10,-30), (-4,-64)])); im[m & d] = im2[m & d]
        formes = [lambda a, b: rect(a-14,b-12,a+14,b+12), lambda a, b: oct_(a,b,16), lambda a, b: [(a-17,b+12), (a,b-17), (a+17,b+12)], lambda a, b: [(a-18,b), (a,b-16), (a+18,b), (a,b+16)]]
        for k in (-1,1): a, b = cx+k*36, y-30; g = f//2+(k > 0)*2; F(im, T([(12,-44), (62,-66), (66,-10), (24,-8)], k), NU); F(im, formes[g % 4](a+k*2,b), OR_ if k < 0 else BL); R(im, a-3, b-6, a+4, b+7, NU)
        for k in (-1,1): F(im, oct_(cx+k*9,y+4,5,4), NU)
        # les démons
        for k in (-1,1):
            t = (f/N+(k > 0)*.5) % 1; e = (cx+k*(10+66*t), y+10+54*t-60*t*t+6*math.sin(t*9)); ligne(im, courbe((cx+k*9,y+6), (cx+k*(12+20*t),y+26), e), 3+3*t, SANG[1]); r = 5+10*t; F(im, oct_(*e,r), SANG[1]); [F(im, [(e[0]+j*r*.3,e[1]-r*.7), (e[0]+j*r,e[1]-r*.5), (e[0]+j*r*.9,e[1]-r*1.6)], SANG[1]) for j in (-1,1)]; [R(im, e[0]+j*r*.4-1, e[1]-2, e[0]+j*r*.4+1, e[1]+1, OR_) for j in (-1,1)]
        g = 9+7*max(0,math.sin(ph*2)); F(im, T([(-44,26), (44,26), (34,34+g), (-34,34+g)]), NU); p = [(-40+i*10) for i in range(9)]; [F(im, T([(a-4,26), (a+4,26), (a,34+(i*5+f*3) % 9)]), BL if (i+f) % 3 else OR_) for i, a in enumerate(p)]
        # la couronne compte n'importe quoi
        F(im, T([(-50,-86), (-58,-118), (-28,-102), (0,-121), (28,-102), (58,-118), (50,-86)]), OR_); F(im, T([(0,-121), (28,-102), (58,-118), (50,-86), (0,-86)]), '#e08a2c'); lettre(im, cx, y-93, ('NaN','???','42','-1','0xCC','ok','NaN','???')[f], NU, 1)
        pancarte(im, cx, y+88, ('ça marche','ça plante','ça marche','ça marche','ça plante','42','ça marche','rm *')[f] if f != 7 else 'nasal', 2, NU, OR_)
        # déchirures
        for i in range(4): a = q.randint(66,320); h = q.randint(4,12); z = im[a:a+h].copy(); im[a:a+h] = np.roll(z, q.choice((-1,1))*q.randint(4,14), 1)
        for i in range(9): a, b, w = q.randint(48,318), q.randint(70,320), q.randint(4,16); R(im, a, b, a+w, b+4, q.choice((MAG,CYN,OR_,BL)))
        butte(im, cx, C_[1:4]); o.append(im)
    return o
def m8_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: F(im, [(x-20,y), (x-8,y-24), (x+7,y-24), (x+20,y)], C_[2]); F(im, [(x+2,y-24), (x+7,y-24), (x+20,y), (x+6,y)], C_[1]); F(im, [(x-8,y-24), (x+7,y-24), (x+3,y-18), (x+5,y-8), (x,y-14), (x-3,y-4), (x-5,y-18)], C_[4]); [F(im, oct_(x+a,y-b,r), '#80485c') for a, b, r in ((2,31,5), (8,38,4))]
    elif v == 1: [pave(im, rect(x+a-5,y-h,x+a+5,y), ['#80485c','#48203c','#240c24']) for a, h in ((-11,20), (0,34), (11,26))]
    else: R(im, x-2, y-30, x+2, y, NU); ligne(im, courbe((x,y-16), (x-10,y-22), (x-12,y-32)), 3, NU); ligne(im, courbe((x,y-20), (x+9,y-26), (x+13,y-36)), 3, NU); [F(im, [(x+a-3,y-b), (x+a+3,y-b), (x+a,y-b-9)], C_[4]) for a, b in ((-12,32), (0,30), (13,36))]
    return [im]
def m_boss8():
    o = []; K = ['#ff9cf0',MAG,'#8c1498']; KO = ['#c0fffa',CYN,'#148ca8']; P_ = [(-22,-24), (-15,-44), (0,-49), (15,-44), (22,-24), (13,-6), (-13,-6)]
    for f in range(4):
        im = toile(); x, y = 300, 240; T = lambda p, k=1: [(x+k*a, y+b) for a, b in p]; [F(im, T([(12,-42), (28,-62), (24,-32)], k), K[1] if k < 0 else KO[1]) for k in (-1,1)]; F(im, T([(-18,-10), (18,-10), (27,0), (-27,0)]), NU); m = pave(im, T(P_), K); j = toile(); pave(j, T(P_), KO); z = m & (X > x); im[z] = j[z]
        for k in (-1,1): F(im, oct_(x+k*10,y-28,7), NU); R(im, x+k*10-2-(f % 2), y-31+(f//2), x+k*10+3, y-26, OR_ if k < 0 else BL)
        gueule(im, x, y-16, 12, 8, 5, BL, False); F(im, T([(-14,-45), (-16,-58), (-7,-51), (0,-61), (7,-51), (16,-58), (14,-45)]), OR_); h = 196+f*9; w = im[h:h+4].copy(); im[h:h+4] = np.roll(w, 5 if f % 2 else -5, 1); o.append(im)
    return o
def d_volcan():
    o = []
    for f in range(4):
        im = ciel([C_[0],'#200818',C_[1],'#4c1028',C_[2]], [60,120,170,216], 9); ph = T2*f/4; r = random.Random(6); q = random.Random(20+f)
        x = 200; [F(im, oct_(x+a,b,c,c*.6), '#48203c' if i % 2 else '#5c2840') for i, (a, b, c) in enumerate(((-60,34,50), (10,20,62), (84,36,54), (150,22,44), (-130,20,44)))]; [F(im, oct_(x+a,b,c,c*.5), '#8c2c34') for a, b, c in ((-20,46,34), (30,48,30))]
        F(im, [(-20,270), (60,200), (120,130), (158,74), (242,74), (280,136), (350,206), (450,270)], C_[1]); F(im, [(200,74), (242,74), (280,136), (350,206), (450,270), (230,270)], '#200818'); F(im, [(158,74), (242,74), (230,86), (170,86)], C_[4]); F(im, [(172,75), (228,75), (222,81), (178,81)], C_[5])
        for p in ([(190,80), (182,130), (206,176), (176,226), (190,270)], [(214,80), (232,130), (258,180), (250,226), (290,270)], [(178,80), (142,140), (116,190), (70,240), (50,270)]): ligne(im, p, 9, C_[3]); ligne(im, p, 5, C_[4]); [ligne(im, [(p[i][0]*(1-t)+p[i+1][0]*t, p[i][1]*(1-t)+p[i+1][1]*t), (p[i][0]*(1-t-.2)+p[i+1][0]*(t+.2), p[i][1]*(1-t-.2)+p[i+1][1]*(t+.2))], 2, C_[5]) for i in range(4) for t in ((f*.2) % .8,)]
        for i in range(12): t = (i/12+f/4) % 1; a = 200+(i-5.5)*22*t; b = 74-90*t+110*t*t; R(im, a, b, a+4, b+4, C_[5] if i % 2 else C_[4])
        for x, w, h in ((430,26,130), (470,34,176), (520,30,120), (572,40,200), (624,34,150)): n = 5; [pave(im, rect(x-w/2+i*w/n*1.0,270-h+(i*17 % 23),x-w/2+(i+1)*w/n-1,276), ['#6c3048','#40182c','#200818'], s=(.1,.4)) for i in range(n)]
        lave = Y > 262; im[lave] = hx(C_[4]); touches(im, lave, C_[5], 300, 30+f, (8,34)); touches(im, lave, C_[3], 460, 40+f, (8,34)); R(im, 0, 261, W, 264, C_[5])
        for x, y, w, h in ((150,322,150,28), (380,290,56,9), (470,306,80,12), (600,296,60,10), (330,352,60,10), (20,284,44,8)): m = masque([(x-w,y), (x-w*.7,y-h*.7), (x-w*.1,y-h), (x+w*.6,y-h*.8), (x+w,y), (x+w*.7,y+h*.5), (x-w*.7,y+h*.5)]); im[m] = hx(C_[1]); touches(im, m, '#5c1c34', int(w*h/50)+3, 3, (4,14)); im[m & (Y > y+h*.15)] = hx(C_[0])
        for x, y, t in ((470,200,'RAII'), (572,170,'move')): F(im, rect(x-19,y-12,x+19,y+12), C_[0]); im[bord(mk(rect(x-19,y-12,x+19,y+12)),2)] = hx(C_[3]); lettre(im, x, y, t, C_[5], 1)
        F(im, [(420,361), (450,342), (540,334), (642,322), (642,361)], C_[0]); F(im, [(-2,361), (-2,300), (18,318), (30,361)], C_[0]); o.append(im)
    return o
G = dict(useaftermove=(useaftermove,6,0), uncaught=(uncaught,8,0), datarace=(datarace,8,0), sharedcycle=(sharedcycle,6,0), ub=(ub,7,0))
G.update({f'm8-deco{i}': (lambda i=i: m8_deco(i),1,0) for i in range(3)}); G.update({'m-boss8':(m_boss8,5,0),'d8-fond':(d_volcan,4,0)})
CADRE = {'d8-fond':(0,W,0,H), 'ub':(40,340,57,360)}
