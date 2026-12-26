"""Zone 5, Marais de l'Héritage : brume acide, eau violette."""
from outils_cpp import *
C_ = MARAIS; EV = ['#8c5cb0','#5c3488','#34205c']
def slicing():
    """Coupé net au ras de Base. La partie dérivée reste par terre."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); ombre_sol(im, 324, 303, 124); A = [ROSE[0], ROSE[1], ROSE[2]]; B = ['#e0a08c','#a8604c','#5c2c38']
        for i, (x, y, r) in enumerate(((396,284,16), (374,277,22))): F(im, oct_(x+20,y,r), B[1]); F(im, [(x+20,y-r), (x+20+r*.9,y-r*.4), (x+20+r*.9,y+r*.4), (x+20,y+r)], B[2])
        F(im, oct_(372,277,9,22), '#ffd8c0'); F(im, oct_(372,277,5,14), '#e87080'); pancarte(im, 404, 250, 'Derived', 1)
        p = [(326,268,28), (300,252,32), (272,222,34), (258,184-2*s,36)]
        for i, (x, y, r) in enumerate(p): pave(im, oct_(x+2*math.sin(ph-i),y,r), A, s=(.34,.72)); i < 3 and [F(im, [(x+k*10-6,y+r-3), (x+k*10+6,y+r-3), (x+k*10,y+r+9)], NU) for k in (-1,1)]
        F(im, oct_(352,270,10,26), '#ffd8c0'); F(im, oct_(352,270,6,17), '#e87080'); F(im, oct_(352,270,2.5,6), '#80143c')
        for y in range(196, 304, 10): R(im, 360, y+(f % 4)*2, 363, y+5+(f % 4)*2, NU)
        x, y = 256+2*s, 170-2*s; [ligne(im, courbe((x+k*14,y-28), (x+k*20,y-50), (x+k*32,y-58+3*s)), 4, ROSE[2]) for k in (-1,1)]; [F(im, oct_(x+k*33,y-58+3*s,6), OR_) for k in (-1,1)]; [oeil(im, x+k*14, y-2, 11, 5 if f in (2,3,4) else -2, 2, f == 6) for k in (-1,1)]; F(im, oct_(x-2,y+20,8,6), NU); pancarte(im, 298, 254, 'Base', 1); o.append(im)
    return o
def hider():
    """Le grand masque Base parle à sa place. La grenouille dérivée, derrière, n'est jamais appelée."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 204; ombre_sol(im, x, 303, 96); d = 22*max(0, math.sin(ph))
        pave(im, [(x-10,302), (x+4,y+10), (x+36,y-24), (x+80,y-8), (x+94,y+40), (x+84,302)], EMER, s=(.3,.7)); [pave(im, oct_(x+a,y-28,17), EMER) for a in (36,74)]; [oeil(im, x+a, y-30, 11, -2, 2, f == 5, ACI[0]) for a in (36,74)]; ligne(im, courbe((x+30,y+4), (x+58,y+12), (x+84,y+2)), 3, NU); pave(im, [(x+60,302), (x+66,270), (x+104,270), (x+118,302)], EMER); lettre(im, x+66, y+36, 'f()', NU, 2)
        mx, my = x-38-d, y-14+2*s; ligne(im, [(mx+30,my+50), (x+30,y+58)], 9, EMER[2]); m = pave(im, [(mx-50,my-66), (mx-20,my-84), (mx+20,my-84), (mx+50,my-66), (mx+54,my+10), (mx+34,my+66), (mx,my+92), (mx-34,my+66), (mx-54,my+10)], ORAN, s=(.28,.72)); [F(im, [(mx+a-8,my-80), (mx+a+8,my-80), (mx+a*1.5,my-112+abs(a)*.3)], ('#e02c44','#2cc8d0')[i % 2]) for i, a in enumerate((-32,-16,0,16,32))]
        for k in (-1,1): F(im, [(mx+k*8,my-28), (mx+k*42,my-40), (mx+k*44,my-16), (mx+k*14,my-10)], NU); R(im, mx+k*27-3, my-29, mx+k*27+3, my-20, CR); [F(im, [(mx+k*40,my+b), (mx+k*22,my+b+4), (mx+k*38,my+b+9)], BL) for b in (4,18)]
        F(im, [(mx-8,my-14), (mx+8,my-14), (mx+13,my+16), (mx-13,my+16)], BOIS[1]); g = 4+4*(f % 2); F(im, [(mx-26,my+32), (mx+26,my+32), (mx+18,my+42+g), (mx-18,my+42+g)], NU); [R(im, mx-20+i*10, my+32, mx-12+i*10, my+38, CR) for i in range(4)]; lettre(im, mx, my-56, 'Base::f', NU, 1); o.append(im)
    return o
def diamond():
    """Un losange d'héritage : D a deux grands-pères A, et ils ne sont pas d'accord."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = 3*math.sin(ph); x, y = 320, 190+s; ombre_sol(im, x, 304, 66)
        P_ = [(x,y-104), (x+88,y-10), (x,y+96), (x-88,y-10)]; c = (x,y-22); F(im, [P_[0],P_[3],c], CYAN[0]); F(im, [P_[0],P_[1],c], CYAN[1]); F(im, [P_[3],P_[2],c], CYAN[1]); F(im, [P_[1],P_[2],c], CYAN[2]); F(im, [P_[0],(x-44,y-57),c], BL); F(im, [P_[2],(x+44,y+43),c], '#0c4878'); F(im, [(x-88,y-10),(x-44,y-20),(x-40,y+42)], '#7ce8e4')
        for k, t in ((-1,'A'), (1,'A')): hx0, hy = x+k*34, y-104+5*math.sin(ph+(k > 0)*3); pave(im, [(hx0-25,hy-6), (hx0-14,hy-28), (hx0+14,hy-28), (hx0+25,hy-6), (hx0+12,hy+18), (hx0-12,hy+18)], CYAN, s=(.3,.7)); [oeil(im, hx0+j*9, hy-7, 6, -k*2, 0, f == (2 if k < 0 else 6)) for j in (-1,1)]; ligne(im, [(hx0-6,hy+8), (hx0+6,hy+8)], 3, NU); lettre(im, hx0, hy-36, t, NU, 2)
        for (a, b), t in (((x-78,y-4),'B'), ((x+78,y-4),'C'), ((x,y+66),'D')): F(im, oct_(a,b,15), NU); lettre(im, a, b, t, OR_, 2)
        fr = f/N; [F(im, oct_(x+k*(8+58*(1-abs(2*fr-1))),y+60-52*(1-abs(2*fr-1)),4), BL) for k in (-1,1)]; [ligne(im, [(x+k*12,y+54), (x+k*66,y+6)], 2, NU) for k in (-1,1)]; lettre(im, x, y+14, 'x ?', NU, 2) if f % 4 < 3 else None; o.append(im)
    return o
def abstract():
    """Un œil au stade de l'idée : quelques formes, un trait de construction, = 0."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 172; ombre_sol(im, x, 304, 50); a = ph/4; u = lambda r, t: (x+math.cos(t)*r, y+math.sin(t)*r)
        F(im, [u(108,a+i*T2/3) for i in range(3)], '#e02c44'); F(im, [u(96,-a+1+i*T2/4) for i in range(4)], VIOL[1]); F(im, [(x-112,y+6), (x-40,y-52+4*s), (x+44,y-54-4*s), (x+114,y-4), (x+42,y+50), (x-40,y+52)], CR); F(im, [(x+2,y-54), (x+44,y-54-4*s), (x+114,y-4), (x+42,y+50), (x+2,y+52)], '#ecd4a4')
        F(im, oct_(x,y,42), BLEU_[1]); F(im, [(x,y-42), (x+42,y-16), (x+42,y+16), (x,y+42)], BLEU_[2]); F(im, rect(x-15,y-15,x+15,y+15) if f % 4 != 3 else rect(x-24,y-4,x+24,y+4), NU); F(im, [(x-28,y-26), (x-12,y-30), (x-18,y-14)], BL)
        im[bord(mk(rond(x,y,94)),1) & (((X+Y+f) % 8) < 4)] = hx(NU); [ligne(im, [u(118,t), u(98,t)], 2, NU) for t in (0,1.57,3.14,4.71)]; F(im, [(x+70,y-86+3*s), (x+104,y-92+3*s), (x+98,y-60+3*s)], OR_); F(im, oct_(x-84,y+70-3*s,12), '#28b464'); ligne(im, [(x-90,y-78), (x-54,y-96), (x-60,y-62)], 5, '#ff8a2c'); pancarte(im, x, y+108, 'virtual … = 0', 1); o.append(im)
    return o
def novirtual():
    """~Base() a fait son travail : la moitié gauche est partie. L'autre moitié est encore là."""
    o = []; cx = 190; V = ['#a0f4dc','#2c9c94','#144c5c']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); y = 160+2*s; T = lambda p, k=1: [(cx+k*a, y+b) for a, b in p]
        ro = T([(-46,36), (46,36), (92,78), (112,140), (100,201), (-100,201), (-112,140), (-92,78)]); m = pave(im, ro, EV, s=(.26,.7)); touches(im, m, EV[2], 60, 3, (4,12)); F(im, T([(-18,40), (18,40), (30,201), (-30,201)]), NU); [F(im, T([(-26+abs(i-2)*2,58+i*20), (26-abs(i-2)*2,58+i*20), (22,68+i*20), (-22,68+i*20)]), OS[1] if i % 2 else OS[0]) for i in range(5)]; R(im, cx-4, y+44, cx+5, y+156, OS[1])
        for k in (-1,1): pave(im, T([(44,40), (96,26), (118,52), (104,84), (60,72)], k), [OR_,'#e08a2c','#80483c']); F(im, T([(96,26), (128,10), (118,52)], k), OR_)
        pave(im, T([(-44,-36), (-30,-62), (28,-64), (46,-36), (48,0), (30,18), (28,38), (-28,38), (-30,18), (-48,0)]), OS, s=(.3,.7)); [(F(im, T([(9,-22), (36,-30), (40,-4), (24,6), (11,0)], k), NU), F(im, oct_(cx+k*25,y-12,7 if f != 5 else 2), '#5ef0a0')) for k in (-1,1)]; F(im, T([(0,2), (6,14), (-6,14)]), NU); [R(im, cx-24+i*8, y+22, cx-18+i*8, y+36, OS[0] if i < 4 else OS[1]) for i in range(6)]
        F(im, T([(-48,-46), (-56,-88), (-28,-66), (0,-98), (28,-66), (56,-88), (48,-46)]), OR_); F(im, T([(0,-98), (28,-66), (56,-88), (48,-46), (0,-46)]), '#e08a2c'); [F(im, oct_(cx+a,y-55,5), c) for a, c in ((-28,'#e02c44'), (0,'#5ef0a0'), (28,'#e02c44'))]
        b = 3*math.sin(ph+1); ligne(im, courbe(*T([(92,62), (124,92), (118,120+b)])), 17, EV[1]); ligne(im, [(cx+120,y-74+b), (cx+112,361)], 6, BOIS[1]); pave(im, oct_(cx+120,y-88+b,19), V); lettre(im, cx+120, y-88+b, '~', NU, 2); [ligne(im, [(cx+110,y+110+j*7+b), (cx+126,y+112+j*7+b)], 5, OS[0]) for j in range(3)]
        # la moitié détruite : elle s'effrite en carrés
        w = bruit(W, H, 7, 5, 2); d = (cx-6-X)/70; tr = (d > 0) & (w < .2+d*1.1+.05*math.sin(ph)); im[tr] = np.nan; pointille(im, masque(ro) & (X < cx-20), '#a0f4dc', f)
        q = random.Random(6)
        for i in range(26): t = (q.random()+f/N) % 1; a, bb = cx-24-q.random()*70-t*34, y-40+q.random()*200-t*30; z = 5*(1-t)+1; R(im, a, bb, a+z, bb+z, q.choice([EV[0],OS[1],OR_,EV[1]]))
        pancarte(im, cx-84, y+118, '~Base() ok', 1); pancarte(im, cx+58, y+150, 'Derived ?', 1, '#80143c', CR); butte(im, cx, C_[1:4]); o.append(im)
    return o
def m5_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: ligne(im, courbe((x,y), (x-3,y-18), (x+2,y-36)), 6, BOIS[2]); ligne(im, courbe((x,y-22), (x-12,y-28), (x-15,y-38)), 3, BOIS[2]); ligne(im, courbe((x+1,y-26), (x+12,y-30), (x+14,y-42)), 3, BOIS[2]); [R(im, x+a, y-b, x+a+2, y-b+h, C_[3]) for a, b, h in ((-15,36,12), (-9,28,9), (8,30,10), (13,38,14), (2,34,8))]
    elif v == 1: [R(im, x+a, y-h, x+a+2, y, C_[2]) or R(im, x+a-1, y-h-7, x+a+3, y-h, BOIS[1]) for a, h in ((-8,16), (-2,24), (5,19), (10,12))]
    else: F(im, oct_(x,y-4,18,5), EV[1]); R(im, x-12, y-6, x+2, y-5, EV[0]); F(im, oct_(x+5,y-5,6,3), '#28b464'); R(im, x+4, y-9, x+7, y-6, ROSE[1])
    return [im]
def m_boss5():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0,1,0,-1)[f]; pave(im, [(x-11,y-26), (x+11,y-26), (x+26,y-14), (x+28,y), (x-28,y), (x-26,y-14)], EV); pave(im, [(x-14,y-48), (x+14,y-48), (x+15,y-32), (x+8,y-24), (x-8,y-24), (x-15,y-32)], OS); [(F(im, oct_(x+k*7,y-37,5), NU), R(im, x+k*7-1, y-38, x+k*7+2, y-35, '#5ef0a0')) for k in (-1,1)]; F(im, [(x-15,y-46), (x-18,y-62), (x-8,y-55), (x,y-67), (x+8,y-55), (x+18,y-62), (x+15,y-46)], OR_); ligne(im, [(x+29,y-52+s), (x+27,y)], 3, BOIS[1]); F(im, oct_(x+29,y-56+s,6), '#2c9c94')
        w = bruit(W, H, 4, 5, 2); im[(X < x-8) & (w < .15+(x-8-X)/30)] = np.nan; [R(im, x-20-(i*7+f*3) % 16, y-14-i*9-f, x-17-(i*7+f*3) % 16, y-11-i*9-f, (EV[0],OR_,OS[1])[i % 3]) for i in range(5)]; o.append(im)
    return o
def d_marais():
    o = []
    for f in range(4):
        im = ciel(['#6c8434','#90a03c','#b4b848','#d8d468','#f4ec9c'], [50,104,156,206], 7); ph = T2*f/4; r = random.Random(4); d = np.hypot(X-58,Y-96); im[d < 52] = hx('#fffcd0')
        def arbre(x, w, h, C, sd):
            q = random.Random(sd); b = 268; p = courbe((x,b), (x-w*.4,b-h*.4), (x+w*.5,b-h*.72), (x,b-h)); m = tube(p, [w*1.8, w, w*.9, w*1.1]); im[m] = hx(C[1]); im[m & mouv(m, -w*.45, 0) & ~mouv(m, w*.45, 0)] = hx(C[0]); [F(im, [(x+k*w*.5,b-w), (x+k*w*2.2,b+6), (x+k*w*.6,b+4)], C[1]) for k in (-1,1)]
            for i in range(6): k = 1 if i % 2 else -1; t = b-h*(.62+.07*i); e = (x+k*(w*2+q.randint(10,44)), t-q.randint(4,26)); ligne(im, courbe((x,t+10), ((x+e[0])/2,t-6), e), max(2,w*.26), C[1]); [R(im, e[0]-k*j*7, e[1]-2+j, e[0]-k*j*7+3, e[1]+q.randint(16,54), C[2]) for j in range(4)]
            [R(im, x+q.randint(-int(w*3),int(w*3)), b-h+q.randint(-16,12), x+q.randint(0,int(w*4)), b-h+q.randint(12,20), C[2]) for _ in range(5)]
        for i in range(9): arbre(20+i*76, 8, 170+(i*37) % 60, ('#a4a848','#8c9440','#7c8838'), i+1)
        for x, w, h, sd in ((20,20,250,11), (306,16,230,12), (430,22,262,13), (586,20,244,14)): arbre(x, w, h, (C_[2],'#34502c',C_[1]), sd)
        eau = Y > 256; im[eau] = hx(EV[1]); touches(im, eau & (Y < 282), '#b494c0', 150, 5+f, (6,26)); touches(im, eau, EV[2], 420, 8, (6,28)); touches(im, eau, EV[0], 260, 20+f, (6,24)); R(im, 0, 254, W, 257, '#d8d468')
        rr = eau & (np.abs(X-58-3*np.sin(Y*.7+ph)) < 34-(Y-256)*.1) & (Y % 5 < 3); im[rr] = hx('#e8dc94')
        m = masque(forme((60,330), (90,306), (170,298), (270,304), (300,330), (250,352), (120,354))); im[m] = hx(C_[2]); im[m & mouv(m,0,-8) == 0] = im[m & mouv(m,0,-8) == 0]; touches(im, m, C_[3], 170, 3, (3,12)); touches(im, m, C_[1], 150, 4, (3,12)); im[bord(m,2) & (Y > 330)] = hx(C_[1])
        for x, y in ((350,300), (374,322), (500,310), (30,316), (600,330), (430,340)): F(im, oct_(x+math.sin(ph+x),y,17,5), '#28b464'); R(im, x-8, y-2, x+4, y-1, '#b4f45c'); (x % 4 == 2) and F(im, oct_(x+4,y-5,6,4), ROSE[1])
        # généalogie clouée aux troncs
        for x, y, t in ((306,196,'Animal'), (430,176,'Oiseau'), (586,190,'Canard')): F(im, [(x-27,y-10), (x+27,y-12), (x+28,y+9), (x-26,y+11)], BOIS[0]); F(im, [(x-26,y+7), (x+28,y+5), (x+28,y+9), (x-26,y+11)], BOIS[1]); lettre(im, x, y-1, t, NU, 1)
        for x, h in ((8,60), (18,82), (30,50), (612,70), (624,94), (636,60), (330,34), (340,48)): R(im, x, 361-h, x+3, 361, C_[0]); R(im, x-2, 361-h-15, x+5, 361-h, BOIS[2])
        o.append(im)
    return o
G = dict(slicing=(slicing,6,0), hider=(hider,6,0), diamond=(diamond,7,0), abstract=(abstract,6,0), novirtual=(novirtual,7,0))
G.update({f'm5-deco{i}': (lambda i=i: m5_deco(i),1,0) for i in range(3)}); G.update({'m-boss5':(m_boss5,4,0),'d5-fond':(d_marais,3,0)})
CADRE = {'d5-fond':(0,W,0,H), 'novirtual':(40,340,57,360)}
