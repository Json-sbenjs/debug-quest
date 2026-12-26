"""Zone 4, Citadelle des Classes : pierre lilas sur ciel d'or."""
from outils_cpp import *
C_ = CITADELLE
def uninit():
    """Une armure vide : un membre n'a jamais été posé, et sa valeur change toute seule."""
    o = []; v = ['-8731','4','32767','0','-1','21845','99','-512']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = 3*math.sin(ph); x, y = 320, 180; ombre_sol(im, x, 303, 70)
        pave(im, [(x-38,y+62), (x-8,y+62), (x-10,y+104), (x-6,y+121), (x-46,y+121), (x-36,y+104)], FER); pointille(im, [(x+8,y+62), (x+38,y+62), (x+36,y+104), (x+46,y+121), (x+6,y+121), (x+10,y+104)], CR, f, 3)
        for k in (-1, 1): pave(im, oct_(x+k*62,y-22+s,24,20), FER); pave(im, [(x+k*54,y-4+s), (x+k*76,y-4+s), (x+k*82,y+38+s), (x+k*58,y+40+s)], FER); pave(im, oct_(x+k*70,y+50+s,14), FER)
        pave(im, [(x-50,y-34+s), (x+50,y-34+s), (x+42,y+30+s), (x+36,y+64), (x-36,y+64), (x-42,y+30+s)], FER, s=(.3,.7)); R(im, x-38, y-8+s, x+38, y+20+s, NU); lettre(im, x, y+6+s, v[f], ['#ff5d8a','#ffd45c'][f % 2], 1); pancarte(im, x, y+42+s, 'int x;', 1)
        t = s*1.6-6; F(im, [(x-28,y-42+t), (x+28,y-42+t), (x+22,y-36+t), (x-22,y-36+t)], NU); pave(im, [(x-30,y-48+t), (x-34,y-84+t), (x-14,y-104+t), (x+14,y-104+t), (x+34,y-84+t), (x+30,y-48+t), (x,y-40+t)], FER, s=(.3,.7)); R(im, x-24, y-80+t, x+24, y-70+t, NU); R(im, x-2, y-80+t, x+2, y-50+t, NU); [R(im, x+k*12-2, y-77+t, x+k*12+3, y-73+t, '#ff5d8a') for k in (-1, 1)] if f != 5 else None
        F(im, [(x,y-104+t), (x-8,y-124+t), (x+10,y-134+t), (x+34,y-122+t+s), (x+48,y-104+t+s), (x+24,y-108+t)], SANG[1]); F(im, [(x+10,y-134+t), (x+34,y-122+t+s), (x+48,y-104+t+s), (x+22,y-116+t)], SANG[0]); o.append(im)
    return o
def shallow():
    """Deux jumeaux, un seul coffre : la copie n'a copié que la laisse."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; ombre_sol(im, 320, 303, 124); q = 5*math.sin(ph)
        pave(im, rect(290,254,350,302), ORAN); R(im, 290, 270, 350, 274, BOIS[2]); R(im, 314, 264, 327, 282, NU); R(im, 318, 268, 323, 274, OR_); lettre(im, 320, 291, 'data', NU, 1)
        for k in (-1, 1):
            x, y = 320+k*78, 200+q*k; C = CYAN if k < 0 else ['#d8fff0','#6cdcd4','#3c94b0']; ligne(im, courbe((x-k*24,y+34), (x-k*42,y+44), (320+k*22,256)), 7, C[2]); F(im, oct_(320+k*22,256,8), C[1])
            pave(im, [(x-40,302), (x-46,y+20), (x-38,y-26), (x-14,y-52), (x+16,y-50), (x+40,y-22), (x+46,y+22), (x+40,302)], C, s=(.3,.7)); F(im, [(x-30,y-22), (x-12,y-42), (x-4,y-38), (x-22,y-14)], BL)
            for j in (-1, 1): oeil(im, x+j*16, y-10, 10, -k*3, 3, f == (2 if k < 0 else 6))
            ligne(im, courbe((x-10,y+12), (x,y+16), (x+10,y+12)), 3, NU); pancarte(im, x, y+44, 'a.p' if k < 0 else 'b.p', 1)
        o.append(im)
    return o
def private():
    """Une porte avec des épaules. Le judas s'ouvre, regarde, se referme."""
    o = []; ou = [0,.5,1,1,1,1,.5,0]
    for f in range(N):
        im = toile(); ph = T2*f/N; x, y = 320, 186; a = 9*ou[f]; b = 2*math.sin(ph); ombre_sol(im, x, 303, 92)
        for k in (-1, 1): pave(im, rect(x+k*30-18,276,x+k*30+18,302), FER); pave(im, oct_(x+k*78,y-34+b,28,24), FER); pave(im, [(x+k*66,y-14+b), (x+k*94,y-14+b), (x+k*98,y+44+b), (x+k*66,y+44+b)], FER); pave(im, oct_(x+k*82,y+56+b,20), FER)
        m = pave(im, [(x-60,278), (x-60,y-50), (x-42,y-84), (x,y-98), (x+42,y-84), (x+60,y-50), (x+60,278)], BOIS, s=(.24,.76)); [R(im, x+i-1, y-90+abs(i)*.2, x+i, 278, BOIS[2]) for i in (-36,-12,12,36)]; im[bord(m,5)] = hx(FER[2]); im[bord(m,3)] = hx(FER[1])
        for yy in (y+2, y+72): R(im, x-58, yy, x+58, yy+9, FER[1]); R(im, x-58, yy+6, x+58, yy+9, FER[2]); [R(im, x+i-2, yy+2, x+i+2, yy+6, FER[0]) for i in range(-48,49,16)]
        R(im, x-36, y-48, x+36, y-20, FER[2]); R(im, x-32, y-34-a, x+32, y-34+a+1, NU)
        if a > 6: [(F(im, oct_(x+k*14,y-34,7), OR_), R(im, x+k*14-1+(2 if f in (3,4) else -2), y-38, x+k*14+2+(2 if f in (3,4) else -2), y-30, NU)) for k in (-1, 1)]
        F(im, oct_(x,y+42,19), OR_); F(im, [(x,y+23), (x+19,y+36), (x+19,y+50), (x+6,y+60)], '#e08a2c'); F(im, oct_(x,y+38,5), NU); F(im, [(x-3,y+40), (x+3,y+40), (x+5,y+53), (x-5,y+53)], NU); pancarte(im, x, y-64, 'private:', 1, '#80143c', CR); o.append(im)
    return o
def constbreak():
    """Il cogne. La plaque ne bouge pas. Le marteau, si."""
    o = []; an = [-1.9,-2.2,-2.4,-1.2,-.25,-.4,-.9,-1.4]
    for f in range(N):
        im = toile(); hit = f == 4; x, y = 270, 216+(3 if hit else 0); ombre_sol(im, 316, 303, 118)
        pave(im, [(356,302), (356,214), (366,204), (420,204), (430,214), (430,302)], ['#ffffff','#d8c8f8','#8c78c0'], s=(.24,.8)); lettre(im, 393, 250, 'const', '#4a3a8c', 2); lettre(im, 393, 274, '= 42', '#7664b8', 1)
        for i in range(3): [ligne(im, [(x+k*28,y+22+i*8), (x+k*(58+i*5),y+20+i*14), (x+k*(56+i*9),302)], 6, NU) for k in (-1, 1)]
        pave(im, [(x-54,y+34), (x-60,y-4), (x-36,y-40), (x+10,y-46), (x+44,y-20), (x+52,y+18), (x+36,y+46), (x-34,y+50)], BLEU_, s=(.3,.7)); ligne(im, courbe((x-4,y-44), (x-10,y), (x-4,y+48)), 3, BLEU_[2]); [F(im, oct_(x+a,y+b,6), CR) for a, b in ((-34,-8), (-28,20), (20,-20), (14,24))]
        pave(im, oct_(x+46,y-16,27,24), SANG); [fache(im, x+46+k*12, y-20, 9, k, BL, f == 6, SANG[2]) for k in (-1, 1)]; gueule(im, x+46, y-6, 13, 9, 4)
        a = an[f]; h = (x+34,y+16); u = lambda r, t: (h[0]+math.cos(a)*r-math.sin(a)*t, h[1]+math.sin(a)*r+math.cos(a)*t); ligne(im, [h, u(66,0)], 6, BOIS[1]); F(im, [u(54,-22), u(80,-22), u(80,22), u(54,22)], FER[1]); F(im, [u(54,-22), u(63,-22), u(63,22), u(54,22)], FER[0]); F(im, oct_(*h,8), NU)
        if hit: [F(im, [(354+math.cos(t)*12,224+math.sin(t)*12), (354+math.cos(t-.12)*24,224+math.sin(t-.12)*24), (354+math.cos(t)*38,224+math.sin(t)*38), (354+math.cos(t+.12)*24,224+math.sin(t+.12)*24)], OR_) for t in (-2.6,-2,-1.4,-.8)]
        o.append(im)
    return o
def doublefree():
    """Deux têtes, une seule proie : chacune veut la libérer à son tour."""
    o = []; cx = 190
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph)
        for k in (-1, 1): w = 8*math.sin(ph+.6); C = EMER if k < 0 else EMER[1:]+['#083c44']; F(im, [(cx+k*40,226), (cx+k*88,150+w), (cx+k*146,118+w*1.6), (cx+k*148,196+w), (cx+k*128,216+w*.6), (cx+k*120,262), (cx+k*96,240), (cx+k*66,290)], C[1]); F(im, [(cx+k*40,226), (cx+k*88,150+w), (cx+k*146,118+w*1.6), (cx+k*100,196)], C[0] if k < 0 else C[0]); [ligne(im, [(cx+k*88,150+w), e], 3, C[2]) for e in ((cx+k*128,216+w*.6), (cx+k*96,240))]
        m = pave(im, [(cx-70,361), (cx-78,300), (cx-52,236), (cx,216), (cx+52,236), (cx+78,300), (cx+70,361)], EMER, s=(.3,.7)); F(im, [(cx-34,361), (cx-40,300), (cx-24,250), (cx+24,250), (cx+40,300), (cx+34,361)], '#f0ffa0'); [R(im, cx-38+abs(i-3)*1, 262+i*14, cx+38-abs(i-3)*1, 265+i*14, '#a4d44c') for i in range(7)]
        for k in (-1, 1): pave(im, [(cx+k*48,320), (cx+k*84,308), (cx+k*104,330), (cx+k*104,361), (cx+k*44,361)], EMER); [F(im, [(cx+k*(62+j*15)-5,346), (cx+k*(62+j*15)+5,346), (cx+k*(62+j*15),359)], CR) for j in range(3)]
        for k in (-1, 1):
            q = 6*math.sin(ph+(k > 0)*math.pi); hx0, hy = cx+k*74, 128+q; C = EMER if k < 0 else ['#7cd85c','#1c9058','#084c48']; n = courbe((cx+k*28,250), (cx+k*62,232), (cx+k*96,196), (cx+k*88,152+q)); ligne(im, n, 42, C[2]); ligne(im, [(a-k*0-6,b-4) for a, b in n], 28, C[1]); [F(im, [(a+k*18,b-6), (a+k*34,b-2), (a+k*18,b+8)], ORAN[1]) for a, b in n[4::6]]
            T = lambda p: [(hx0+k*a, hy+b) for a, b in p]; [F(im, T([(12,-26), (22+j*12,-56-j*4), (34+j*6,-20)]), CR if k < 0 else '#ecd4a4') for j in (0, 1)]
            pave(im, T([(-46,8), (-34,-16), (4,-34), (36,-26), (44,6), (28,30), (-6,26)]), C, s=(.3,.7)); g = 5+4*max(0,math.sin(ph+(k > 0)*math.pi)); F(im, T([(-46,10), (-8,18), (18,26), (4,38+g), (-30,30+g)]), NU); F(im, T([(-40,24+g), (-6,32+g), (14,34), (10,46+g*.6), (-24,40+g)]), C[2]); [F(im, T([(-42+j*10,11+j*2), (-34+j*10,12+j*2), (-38+j*10,22+j*2)]), CR) for j in range(5)]; [F(im, T([(-32+j*11,27+g+j), (-25+j*11,28+g+j), (-28+j*11,18+g+j)]), CR) for j in range(3)]
            fache(im, hx0-k*6+k*8, hy-8, 11, k, '#ff5d3c', f == (5 if k < 0 else 1), C[2]); R(im, hx0-k*38-2, hy-2, hx0-k*38+2, hy+2, NU); pancarte(im, hx0+k*14, hy+58, 'delete', 1, '#80143c', CR)
        b = 2*math.sin(ph*2); pave(im, rect(cx-23+b,146,cx+23+b,188), ORAN); R(im, cx-23+b, 160, cx+23+b, 163, BOIS[2]); lettre(im, cx+b, 175, '*p', NU, 2); [ligne(im, [(cx+b+k*20,148), (cx+b+k*10,158), (cx+b+k*14,168)], 2, NU) for k in (-1, 1)]; butte(im, cx, C_[1:4]); o.append(im)
    return o
def tour(im, x, y, w, h, C, toit=None, k=1):
    m = masque(rect(x-w,y-h,x+w,y)); im[m] = hx(C[1]); im[m & (X < x-w*.4)] = hx(C[0]); im[m & (X > x+w*.45)] = hx(C[2]); touches(im, m, C[2], int(w*h/60), int(x)+7, (3,8)); touches(im, m, C[0], int(w*h/110), int(x)+8, (3,8))
    if toit: F(im, [(x-w-4*k,y-h), (x,y-h-w*2.4), (x+w+4*k,y-h)], toit[1]); F(im, [(x-w-4*k,y-h), (x,y-h-w*2.4), (x-w*.1,y-h)], toit[0])
    else: [R(im, a, y-h-6*k, a+5*k, y-h+1, C[0] if a < x else C[1]) for a in range(int(x-w-2), int(x+w), int(9*k))]
def m4_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: tour(im, x, y, 9, 26, C_[4:1:-1], SANG)
    elif v == 1: [F(im, oct_(x+a,y-10-b,9,11), c) for a, b, c in ((-9,0,'#e08a2c'), (8,2,'#c03c28'), (0,8,'#ff8a2c'))]; R(im, x-1, y-6, x+2, y, BOIS[2])
    else: R(im, x-1, y-34, x+1, y, FER[2]); F(im, [(x+1,y-34), (x+20,y-34), (x+14,y-26), (x+20,y-18), (x+1,y-18)], SANG[1]); F(im, [(x+1,y-34), (x+20,y-34), (x+14,y-26), (x+1,y-26)], SANG[0])
    return [im]
def m_boss4():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0,1,0,-1)[f]; [F(im, [(x+k*10,y-22), (x+k*36,y-42+s*2), (x+k*32,y-14), (x+k*16,y-8)], EMER[1] if k < 0 else EMER[2]) for k in (-1, 1)]; pave(im, [(x-20,y), (x-18,y-22), (x,y-30), (x+18,y-22), (x+20,y)], EMER); F(im, [(x-9,y), (x-9,y-18), (x+9,y-18), (x+9,y)], '#f0ffa0')
        for k in (-1, 1): h = y-46+s*k; ligne(im, courbe((x+k*8,y-22), (x+k*22,y-32), (x+k*19,h+4)), 9, EMER[1] if k < 0 else EMER[2]); [F(im, [(x+k*18,h-6), (x+k*(22+j*6),h-18), (x+k*(26+j*3),h-4)], CR) for j in (0,1)]; pave(im, [(x+k*3,h+3), (x+k*10,h-7), (x+k*26,h-8), (x+k*29,h+4), (x+k*18,h+10)], EMER); R(im, x+k*17-2, h-3, x+k*17+2, h+1, '#ff5d3c'); [F(im, [(x+k*(6+j*5)-2,h+5), (x+k*(6+j*5)+2,h+5), (x+k*(6+j*5),h+10)], CR) for j in range(3)]
        o.append(im)
    return o
def d_citadelle():
    im = ciel(['#ff9c5c','#ffb868','#ffd074','#ffe494','#fff4c4'], [44,96,148,204], 6); r = random.Random(2)
    d = np.hypot(X-168, Y-150); im[d < 84] = hx('#fff4c4'); im[(d < 84) & (np.hypot(X-160,Y-142) > 82)] = hx('#ffffff')
    for x, y, w in ((40,60,60), (250,40,80), (420,90,90), (560,50,70), (120,220,70)): [R(im, x+r.randint(-w//2,w//3), y+i*4, x+r.randint(w//3,w), y+i*4+4, '#fff4c4' if i % 2 else '#ffe494') for i in range(4)]
    L = ['#e8b0b8','#c890b8','#a878b0']; [tour(im, x, 270, w, h, L, ('#f08a8c','#c8688c') if t else None) for x, w, h, t in ((30,14,96,1), (262,16,110,1), (300,26,70,0), (344,14,140,1), (584,20,120,0), (622,14,160,1))]
    M = ['#b49cdc','#8c74c4','#64509c']; [tour(im, x, 280, w, h, M, SANG if t else None) for x, w, h, t in ((8,20,150,1), (386,30,130,0), (450,22,196,1), (520,34,120,0))]
    m = masque(rect(270,206,660,286)); im[m] = hx('#7664b8'); touches(im, m, '#4a3a8c', 160, 3, (5,14)); touches(im, m, '#b0a0e0', 90, 4, (5,14)); [R(im, a, 198, a+12, 208, '#b0a0e0') for a in range(270,660,20)]
    for x, t in ((354,'public'), (466,'private'), (570,'~')): F(im, [(x-24,206), (x+24,206), (x+24,262), (x,250), (x-24,262)], SANG[1]); F(im, [(x+4,206), (x+24,206), (x+24,262), (x+4,252)], SANG[2]); lettre(im, x, 226, t, CR, 1)
    for x, b, h in ((400,284,44), (528,284,44), (450,148,34)): F(im, [(x-9,b), (x-9,b-h), (x,b-h-11), (x+9,b-h), (x+9,b)], NU); R(im, x-6, b-20, x+6, b, OR_)
    sol = Y > 272; im[sol] = hx(C_[3]); ss = Y-272
    for i, y in enumerate((272,281,293,309,329,353)): R(im, 0, y, W, y+2, C_[2]); [R(im, 200+(a-6)*(34+(y-272)*1.2)+(i % 2)*20, y, 202+(a-6)*(34+(y-272)*1.2)+(i % 2)*20, (281,293,309,329,353,361)[i], C_[2]) for a in range(0,20)]
    touches(im, sol, C_[4], 260, 6, (5,18)); touches(im, sol & (X > 300), C_[2], 260, 7, (5,18)); F(im, [(150,272), (196,272), (250,361), (70,361)], SANG[1]); F(im, [(150,272), (156,272), (92,361), (70,361)], OR_); F(im, [(190,272), (196,272), (250,361), (228,361)], OR_); touches(im, mk([(156,272), (190,272), (228,361), (92,361)]), SANG[2], 70, 4, (4,12))
    for x in (24, 306, 616): R(im, x-13, 232, x+13, 318, C_[4]); R(im, x+4, 232, x+13, 318, C_[2]); R(im, x-17, 226, x+17, 234, C_[5]); R(im, x-17, 316, x+17, 324, C_[5]); F(im, oct_(x,206,17,20), '#e08a2c'); F(im, oct_(x-4,200,12,13), '#ffb43c'); F(im, oct_(x+8,212,8), '#c03c28')
    F(im, [(330,361), (350,340), (420,334), (520,342), (600,330), (642,338), (642,361)], C_[0]); return [im]
G = dict(uninit=(uninit,6,0), shallow=(shallow,7,0), private=(private,4,0), constbreak=(constbreak,8,0), doublefree=(doublefree,7,0))
G.update({f'm4-deco{i}': (lambda i=i: m4_deco(i),1,0) for i in range(3)}); G.update({'m-boss4':(m_boss4,4,0),'d4-fond':(d_citadelle,1,0)})
CADRE = {'d4-fond':(0,W,0,H), 'doublefree':(40,340,57,360)}
