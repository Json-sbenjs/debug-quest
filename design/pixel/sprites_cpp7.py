"""Zone 7, Tour des Templates : neige bleue de nuit, T partout."""
from outils_cpp import *
C_ = NEIGE; GL = ['#ffffff','#a8d8ff','#5c84d8']
def errwall():
    """Trois cents lignes gravées dans la glace. Une seule est rouge."""
    o = []; r = random.Random(4); L = [[r.randint(8,34) for _ in range(5)] for _ in range(24)]
    for f in range(N):
        im = toile(); ph = T2*f/N; x, y = 320, 302; ombre_sol(im, x, 303, 104); m = pave(im, [(x-86,y), (x-92,y-150), (x-70,y-196), (x-34,y-184), (x-6,y-212), (x+36,y-190), (x+66,y-202), (x+92,y-156), (x+86,y)], GL, s=(.26,.74))
        for i in range(12):
            yy = y-150+i*12; a = x-76
            if i == 8: R(im, x-80, yy-5, x+80, yy+8, SANG[1] if f % 4 < 3 else SANG[2]); lettre(im, x, yy+2, '247: error: T', BL, 1); continue
            if i in (1,2,3) : continue
            for w in L[(i+f//2) % 24]:
                if a+w > x+78: break
                R(im, a, yy, a+w, yy+4, '#3c5cb8'); a += w+6
        [fache(im, x+k*32, y-128, 18, k, OR_, f == 6, '#2c2c78') for k in (-1,1)]; [pave(im, [(x+k*88,y-90), (x+k*116,y-78), (x+k*120,y-30), (x+k*96,y-24)], GL) for k in (-1,1)]; [F(im, [(x+a-7,y-176+abs(a)*.1), (x+a+7,y-176+abs(a)*.1), (x+a,y-152)], BL) for a in (-58,8,54)]; o.append(im)
    return o
def deducer():
    """Un hibou devin. Tu montres "abc", il annonce const char*, sans hésiter."""
    o = []; V = ['const char*']*5+['int','double','T&&']; B = ['#e0b088','#a05c50','#4c2440']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = 2*math.sin(ph); x, y = 320, 170+s; ombre_sol(im, x, 303, 78)
        [pave(im, [(x+k*46,y-10), (x+k*72,y+30), (x+k*62,y+86), (x+k*38,y+70)], B) for k in (-1,1)]; pave(im, [(x-54,y-22), (x-62,y-84), (x-26,y-62), (x+26,y-62), (x+62,y-84), (x+54,y-22), (x+58,y+50), (x+36,y+100), (x-36,y+100), (x-58,y+50)], B, s=(.3,.72))
        [F(im, [(x-24+i*16+(j % 2)*8,y+24+j*13), (x-12+i*16+(j % 2)*8,y+24+j*13), (x-18+i*16+(j % 2)*8,y+34+j*13)], B[0]) for j in range(5) for i in range(3+(j % 2 == 0))]
        for k in (-1,1): a = ph*k; F(im, oct_(x+k*27,y-24,26), NU); F(im, oct_(x+k*27,y-24,23), OR_); [F(im, [(x+k*27,y-24), (x+k*27+23*math.cos(a+t),y-24+23*math.sin(a+t)), (x+k*27+23*math.cos(a+t+.5),y-24+23*math.sin(a+t+.5))], ORAN[1]) for t in (0,1.57,3.14,4.71)]; F(im, oct_(x+k*27,y-24,9), NU); R(im, x+k*27-5, y-29, x+k*27-1, y-25, BL)
        F(im, [(x-7,y-8), (x+7,y-8), (x,y+10)], ORAN[1]); [F(im, [(x+k*18+j*7-4,y+98), (x+k*18+j*7+4,y+98), (x+k*18+j*7,y+110)], ORAN[1]) for k in (-1,1) for j in (-1,0,1)]
        R(im, x-90, y+112, x+90, 302, BOIS[1]); R(im, x-90, y+112, x+90, y+116, BOIS[0]); pancarte(im, x, y-104, 'T = '+V[f], 1); lettre(im, x, 294, 'f("abc")', CR, 1); o.append(im)
    return o
def autotrap():
    """Une boule de neige avec des mâchoires de piège. const et & sont restés entre les dents."""
    o = []; ou = [1,1,.9,.3,0,.1,.5,.9]
    for f in range(N):
        im = toile(); g = 34*ou[f]; x, y = 320, 250; ombre_sol(im, x, 303, 100); pave(im, [(x-78,302), (x-90,y+10), (x-74,y-8), (x+74,y-8), (x+90,y+10), (x+78,302)], GL, s=(.3,.72)); F(im, [(x-72,y-8), (x+72,y-8), (x+58,y+10), (x-58,y+10)], NU); [F(im, [(x+i*20-9,y+12), (x+i*20+9,y+12), (x+i*20,y-10)], FER[0] if i < 1 else FER[1]) for i in range(-3,4)]
        t = y-14-g; F(im, [(x-70,t), (x+70,t), (x+66,y-6), (x-66,y-6)], '#5c1c48') if g > 6 else None; g > 12 and [pancarte(im, x+a, y-18-g*.2, w, 1, SANG[1], BL, 3) for a, w in ((-26,'const'), (34,'&'))]
        pave(im, [(x-82,t+4), (x-80,t-34), (x-52,t-74), (x-10,t-90), (x+40,t-80), (x+74,t-44), (x+82,t+4)], GL, s=(.3,.72)); [F(im, [(x+i*20-9,t+2), (x+i*20+9,t+2), (x+i*20,t+22)], FER[0] if i < 1 else FER[1]) for i in range(-3,4)]
        [fache(im, x+k*30, t-32, 16, k, OR_, f == 4, '#2c2c78') for k in (-1,1)]; [ligne(im, courbe((x+k*84,y-2), (x+k*100,(y+t)/2), (x+k*82,t)), 6, FER[2]) for k in (-1,1)]; pancarte(im, x, 288, 'auto', 1); o.append(im)
    return o
def sfinae():
    """Il se glisse dans la liste des candidats. Un ne va pas ? Il le raye et sourit."""
    o = []; V = ['#d8b4ff','#8c5ce0','#40288c']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 288, 180+4*s; ombre_sol(im, 320, 304, 90); b = [(x-54+i*18,y+(120 if i % 2 else 98)+5*math.sin(ph+i)) for i in range(7)]
        pave(im, [(x-54,y+90), (x-52,y-20), (x-34,y-62), (x,y-78), (x+34,y-62), (x+52,y-20), (x+54,y+90)]+b[::-1], V, s=(.3,.7)); F(im, [(x-36,y-40), (x-16,y-58), (x+16,y-58), (x+36,y-40), (x+32,y+2), (x,y+18), (x-32,y+2)], NU); [F(im, [(x+k*7,y-22), (x+k*26,y-32), (x+k*22,y-14)], '#7cfcec') for k in (-1,1)] if f != 5 else None; ligne(im, courbe((x-16,y-4), (x,y+8), (x+16,y-4)), 3, '#7cfcec')
        ligne(im, courbe((x+40,y+10), (x+58,y+34), (x+74,y+18)), 11, V[2]); R(im, 356, 116, 446, 262, CR); R(im, 356, 116, 446, 122, '#ecd4a4')
        for i, t in enumerate(('f(int)','f(T*)','f(T&)','f(...)')):
            yy = 142+i*30; ko = i < min(3, f//2+1) if f < 6 else i < 3; lettre(im, 401, yy, t, '#b09c90' if ko else '#0c6054', 1); ko and R(im, 364, yy-1, 438, yy+2, SANG[1])
        R(im, 364, 222, 368, 244, EMER[1]); o.append(im)
    return o
def hydra():
    """On coupe <T>. Il repousse <int> et <char>. Au milieu, un moignon frais."""
    o = []; cx = 190; K = ['#c8fc6c','#24b06c','#0c4c58']; K2 = ['#ffd45c','#f0882c','#a03c34']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); pave(im, [(cx-74,361), (cx-86,314), (cx-60,262), (cx,240), (cx+60,262), (cx+86,314), (cx+74,361)], K, s=(.3,.7)); F(im, [(cx-36,361), (cx-40,312), (cx-22,270), (cx+22,270), (cx+40,312), (cx+36,361)], '#f0ffb0'); [R(im, cx-36, 284+i*14, cx+36, 287+i*14, '#a4d44c') for i in range(5)]
        for i, (k, hx0, hy, t) in enumerate(((-1,96,226,'int'), (1,96,222,'char'), (-1,84,120,'vector'), (1,84,116,'string'))):
            q = 5*math.sin(ph+i*1.7); X0, Y0 = cx+k*hx0, hy+q; n = courbe((cx+k*24,270), (cx+k*(56+(i > 1)*2),256-(i > 1)*30), (X0-k*30,Y0+46), (X0,Y0+8)); w = 26 if i > 1 else 22; C = K if k < 0 else ['#94e064','#189060','#0c4050']
            ligne(im, n, w+5, C[2]); ligne(im, [(a-4,b-3) for a, b in n], w*.62, C[1]); T = lambda p, k=k, X0=X0, Y0=Y0: [(X0+k*a, Y0+b) for a, b in p]
            [F(im, T([(-12+j*10,-16), (-2+j*10,-16), (-14+j*9,-38-j*3)]), K2[j % 2]) for j in range(3)]; pave(im, T([(-26,-2), (-14,-22), (14,-20), (42,-4), (44,6), (6,12), (-20,14)]), C, s=(.3,.72)); g = 5+4*max(0,math.sin(ph*2+i)); F(im, T([(4,10), (43,6), (36,12+g), (0,18+g)]), NU); F(im, T([(-12,12), (0,16+g), (36,11+g), (32,18+g), (-8,24+g)]), C[2]); [F(im, T([(12+j*8,8), (18+j*8,8), (15+j*8,16)]), CR) for j in range(4)]; fache(im, X0+k*6, Y0-7, 9, k, '#ff5d3c', f == (i*2+1) % 8, C[2]); pancarte(im, X0-k*8, Y0+40, t, 1)
        # au centre : le cou tranché, les deux bourgeons
        n = courbe((cx,270), (cx-4,210), (cx,160)); ligne(im, n, 40, K[2]); ligne(im, [(a-6,b) for a, b in n], 26, K[1]); F(im, oct_(cx,154,23,9), '#ffd8c0'); F(im, oct_(cx,154,16,6), SANG[1]); g = f/(N-1)
        for k in (-1,1): e = (cx+k*(6+14*g),148-46*g); ligne(im, courbe((cx+k*5,154), (cx+k*(4+6*g),150-20*g), e), 11, K[1] if k < 0 else K[2]); F(im, oct_(*e,8+6*g), K[0] if k < 0 else K[1]); R(im, e[0]-2, e[1]-3, e[0]+3, e[1]+2, NU) if g > .3 else None
        pancarte(im, cx, 200, '<T>', 2); butte(im, cx, C_[2:5]); o.append(im)
    return o
def sapin(im, x, y, h, C, n=BL): R(im, x-2, y-h*.16, x+3, y, BOIS[2]); [(F(im, [(x-h*(.34-i*.08),y-h*(.12+i*.24)), (x,y-h*(.52+i*.24)), (x+h*(.34-i*.08),y-h*(.12+i*.24))], C[1]), F(im, [(x,y-h*(.12+i*.24)), (x,y-h*(.52+i*.24)), (x+h*(.34-i*.08),y-h*(.12+i*.24))], C[2]), F(im, [(x-h*.1,y-h*(.38+i*.24)), (x,y-h*(.52+i*.24)), (x+h*.09,y-h*(.39+i*.24))], n)) for i in range(3)]
def m7_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: sapin(im, x, y, 40, ['#4c9cb0','#2c7490','#1c4870'])
    elif v == 1: pave(im, oct_(x,y-9,12,10), GL); pave(im, oct_(x,y-24,8), GL); R(im, x-4, y-26, x-2, y-24, NU); R(im, x+2, y-26, x+4, y-24, NU); F(im, [(x,y-23), (x+10,y-21), (x,y-20)], ORAN[1]); R(im, x-7, y-34, x+7, y-31, NU); R(im, x-4, y-41, x+4, y-33, NU)
    else: pave(im, [(x-15,y), (x-9,y-24), (x-2,y-38), (x+5,y-22), (x+15,y)], GL)
    return [im]
def m_boss7():
    o = []; K = ['#c8fc6c','#24b06c','#0c4c58']
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0,1,0,-1)[f]; pave(im, [(x-20,y), (x-16,y-18), (x,y-26), (x+16,y-18), (x+20,y)], K)
        for k, a, h in ((-1,24,30), (1,24,30), (0,0,54)): e = (x+k*a, y-h+s*(1 if k else -1)); ligne(im, courbe((x+k*6,y-18), (x+k*16,y-20), e), 8, K[1] if k <= 0 else K[2]); d = k or 1; pave(im, [(e[0]-d*8,e[1]+4), (e[0]-d*6,e[1]-8), (e[0]+d*6,e[1]-7), (e[0]+d*15,e[1]+2), (e[0]+d*4,e[1]+6)], K); F(im, [(e[0]-d*6,e[1]-7), (e[0],e[1]-7), (e[0]-d*5,e[1]-16)], ORAN[1]); R(im, e[0]+d*2-1, e[1]-4, e[0]+d*2+2, e[1]-1, '#ff5d3c')
        o.append(im)
    return o
def d_neige():
    im = ciel([C_[0],'#1c1c5c',C_[1],'#444898','#6c70c4'], [56,112,164,208], 8); r = random.Random(5)
    for _ in range(90): x, y = r.randrange(W), r.randrange(180); z = r.choice((1,1,2)); R(im, x, y, x+z, y+z, r.choice((BL,C_[4],'#ffd890')))
    for i, (c, y0) in enumerate((('#2cc8a8',74), ('#28949c',90), ('#7440d0',108))): p = [(x, y0+22*math.sin(x*.011+i)+7*math.sin(x*.04)) for x in range(-10,660,10)]; F(im, p+[(a,b+13-i*2) for a, b in p[::-1]], c); [R(im, a, b-r.randint(10,34), a+3, b+2, c) for a, b in p[::2]]
    d = np.hypot(X-120,Y-70); im[d < 30] = hx('#fff4d0'); im[np.hypot(X-108,Y-62) < 26] = hx('#1c1c5c')
    for x, h, w in ((40,110,110), (190,150,130), (350,96,110), (560,140,150), (660,110,120)): F(im, [(x-w,270), (x-w*.4,270-h*.55), (x,270-h), (x+w*.35,270-h*.6), (x+w,270)], C_[2]); F(im, [(x,270-h), (x+w*.35,270-h*.6), (x+w,270), (x+w*.1,270)], '#40449c'); F(im, [(x-w*.26,270-h*.72), (x,270-h), (x+w*.23,270-h*.74), (x+w*.06,270-h*.66), (x-w*.06,270-h*.76)], BL)
    # la tour : un T de pierre, percé de fenêtres
    x = 470; T = ['#e0c0e8','#a478c4','#5c3c8c']; m = pave(im, [(x-30,276), (x-24,96), (x+24,96), (x+30,276)], T, s=(.2,.8)); m |= pave(im, [(x-74,96), (x-70,56), (x+70,56), (x+74,96)], T, s=(.2,.8)); vit(im, m, ['#8058a8'], 18, 10); [F(im, [(x+a-12,57), (x+a,24), (x+a+12,57)], SANG[1]) for a in (-56,0,56)]; R(im, x-76, 53, x+76, 58, BL); R(im, x-77, 95, x+77, 99, BL)
    for a, b in ((-48,72), (-16,72), (16,72), (48,72), (0,122), (0,160), (0,198)): F(im, [(x+a-5,b+16), (x+a-5,b), (x+a,b-6), (x+a+5,b), (x+a+5,b+16)], OR_); R(im, x+a, b-4, x+a+1, b+16, '#a05c2c')
    F(im, [(x-11,277), (x-11,246), (x,234), (x+11,246), (x+11,277)], NU); pancarte(im, x, 222, '<T>', 1)
    sol = Y > 262+7*np.sin(X*.013)+4*np.sin(X*.04); im[sol] = hx(C_[4]); touches(im, sol, BL, 460, 2, (5,22)); touches(im, sol, C_[3], 420, 3, (5,22)); F(im, [(456,276), (484,276), (420,300), (400,330), (430,361), (330,361), (330,326), (390,296)], C_[3])
    for x, y, h in ((20,284,96), (62,272,64), (318,274,70), (352,268,50), (590,282,92), (628,296,120), (548,270,54)): sapin(im, x, y, h, ['#3c7ca0','#24587c','#183c60'])
    m = masque([(200,361), (260,340), (360,346), (480,334), (642,344), (642,361)]); im[m] = hx(C_[2]); im[bord(m,2)] = hx(C_[3]); return [im]
G = dict(errwall=(errwall,5,0), deducer=(deducer,5,0), autotrap=(autotrap,6,0), sfinae=(sfinae,5,0), hydra=(hydra,6,0))
G.update({f'm7-deco{i}': (lambda i=i: m7_deco(i),1,0) for i in range(3)}); G.update({'m-boss7':(m_boss7,4,0),'d7-fond':(d_neige,1,0)})
CADRE = {'d7-fond':(0,W,0,H), 'hydra':(40,340,57,360)}
