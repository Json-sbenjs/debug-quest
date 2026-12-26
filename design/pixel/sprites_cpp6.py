"""Zone 6, Port des Conteneurs : mer turquoise, caisses et bêtes chaudes."""
from outils_cpp import *
C_ = PORT
def caisse(im, x, y, w, h, C, t=None, k=1):
    m = pave(im, rect(x-w/2,y-h,x+w/2,y), C, s=(.2,.8)); [R(im, a, y-h+4, a+2, y-4, C[2]) for a in range(int(x-w/2+6), int(x+w/2-4), 8)]; R(im, x-w/2, y-h, x+w/2, y-h+3, C[0]); R(im, x-w/2, y-3, x+w/2, y, C[2]); t and pancarte(im, x, y-h/2, t, k)
def outofrange():
    """Trois casiers. Il tend la pince vers le dixième, et elle claque dans le vide."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 268, 216+2*s; ombre_sol(im, 318, 303, 132)
        for k in (-1,1): [ligne(im, [(x+k*38,y+20+i*6), (x+k*(76+i*2),y+12+i*16), (x+k*(82+i*4),302)], 6, SANG[2]) for i in range(3)]
        for k in (-1,1): ligne(im, [(x+k*20,y-24), (x+k*24,y-56)], 5, SANG[1]); oeil(im, x+k*24, y-62, 12, 5, 0, f == 6)
        pave(im, [(x-66,y+4), (x-50,y-22), (x-18,y-34), (x+18,y-34), (x+50,y-22), (x+66,y+4), (x+48,y+36), (x-48,y+36)], ['#ff9c6c','#f0502c','#a02430'], s=(.3,.7))
        for i in range(3): R(im, x-36+i*24, y-4, x-14+i*24, y+18, NU); lettre(im, x-25+i*24, y+7, str(i), OR_, 1)
        gueule(im, x, y+22, 16, 7, 4, bas=False)
        def pince(px, py, r, a, ou): [pave(im, [(px+math.cos(a+t)*u*r, py+math.sin(a+t)*u*r) for t, u in ((k*2.4,.7),(k*1.3,1),(k*(.35+ou),1.55),(k*(.12+ou*.6),.55),(0,.1))], ['#ff9c6c','#f0502c','#a02430']) for k in (-1,1)]
        ligne(im, [(x-56,y), (x-78,y-24), (x-72,y-46)], 9, SANG[2]); pince(x-72, y-58, 24, -1.5, .1); g = 14*max(0,s); ligne(im, [(x+58,y), (x+84,y-24), (x+100+g,y-24)], 9, SANG[2]); pince(x+116+g, y-26, 28, 0, .5 if f % 4 < 2 else .08)
        F(im, rect(424,164,464,204), CR); pointille(im, rect(424,164,464,204), SANG[1], f); lettre(im, 444, 184, '10', NU, 2); o.append(im)
    return o
def invaliter():
    """Un goéland posé sur v.begin(). Le quai vient de déménager, il n'a pas regardé en bas."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 300, 172+4*s; b = 16*math.sin(ph*2); ombre_sol(im, 330, 304, 110)
        for k in (-1,1): F(im, [(x+k*24,y-6), (x+k*62,y-40-b), (x+k*118,y-34-b*1.6), (x+k*88,y-8-b*.6), (x+k*34,y+22)], '#ffffff' if k < 0 else '#c4dcf0'); F(im, [(x+k*92,y-37-b*1.35), (x+k*118,y-34-b*1.6), (x+k*88,y-8-b*.6)], BLEU_[2])
        pave(im, [(x-34,y-10), (x-22,y-40), (x+4,y-54), (x+28,y-40), (x+34,y-8), (x+26,y+32), (x,y+50), (x-26,y+32)], ['#ffffff','#e4eef8','#94b4d8'], s=(.3,.7)); [oeil(im, x+k*13, y-28, 10, 0, 5 if f in (3,4,5) else 0, f == 7) for k in (-1,1)]; F(im, [(x-10,y-16), (x+10,y-16), (x+3,y+6), (x-3,y+6)], OR_); F(im, [(x,y-16), (x+10,y-16), (x+3,y+6), (x,y+6)], '#e08a2c')
        [ligne(im, [(x+k*10,y+46), (x+k*10,y+64), (x+k*18,y+68)], 4, ORAN[1]) for k in (-1,1)]; pancarte(im, x, y+24, 'it', 1); pointille(im, rect(270,262,330,302), '#ffffff', f); fleche(im, (x,y+72), (x,262), 4, SANG[1]) if f % 4 < 3 else None
        d = 6*max(0,s); [caisse(im, 366+i*36+d, 302, 34, 34, C, str(i)) for i, C in enumerate((ORAN,CYAN,ROSE))]; o.append(im)
    return o
def phantomkey():
    """Tu as demandé une clé qui n'existait pas. La voici, avec sa valeur : 0."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 176+4*s; ombre_sol(im, x, 304, 52); K = ['#fff4a8','#ffc23c','#b8682c']
        pave(im, oct_(x,y-44,56), K, s=(.3,.7)); pave(im, [(x-13,y+8), (x+13,y+8), (x+13,y+100), (x,y+114), (x-13,y+100)], K); [pave(im, rect(x+12,y+a,x+12+w,y+a+13), K) for a, w in ((56,34), (80,24))]
        z = mk(oct_(x,y-44,38)); im[z] = hx('#5c2c48'); [oeil(im, x+k*15, y-50, 11, 2*math.cos(ph), 0, f == 4) for k in (-1,1)]; F(im, oct_(x,y-27,7,5+3*max(0,s)), CR)
        m = ~np.isnan(im[..., 0]) & (Y > y+20) & (((X+Y) % 2) == 0) & (((Y+f*3) % 24) < 12); im[m] = np.nan
        pancarte(im, x-68, y+36, 'm["?"]', 1); pancarte(im, x-68, y+64, '= 0', 2) if f % 4 < 3 else None; o.append(im)
    return o
def danglambda():
    """Une murène au bout d'une laisse [&]. À l'autre bout, il n'y a plus personne."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; ombre_sol(im, 320, 303, 118); p = [(232+i*7.4, 270-46*math.sin(i*.27+.3)-i*2.6+3*math.sin(ph-i*.5)) for i in range(22)]; w = [10+min(i,14)*1.7 for i in range(22)]
        F(im, tube(p, [a+3 for a in w]), ROSE[2]); F(im, tube([(a-2,b-5) for a, b in p], [a*.62 for a in w]), ROSE[1]); [F(im, [(a-6,b-w[i]*.45), (a+6,b-w[i]*.45), (a-3,b-w[i]*.5-15)], ORAN[1]) for i, (a, b) in enumerate(p) if i % 3 == 1]
        x, y = p[-1]; pave(im, [(x-24,y-20), (x+2,y-34), (x+40,y-22), (x+62,y-6), (x+58,y+4), (x+4,y+10), (x-22,y+18)], ROSE, s=(.3,.72)); g = 8+5*math.sin(ph*2); F(im, [(x+2,y+8), (x+60,y+2), (x+50,y+10+g), (x+6,y+16+g)], NU); F(im, [(x-10,y+12), (x+8,y+14+g), (x+50,y+9+g), (x+46,y+17+g), (x,y+24+g)], ROSE[2]); [F(im, [(x+12+i*10,y+6-i), (x+19+i*10,y+5-i), (x+15+i*10,y+15-i)], CR) for i in range(5)]
        fache(im, x+12, y-10, 11, 1, OR_, f == 5, ROSE[2]); pancarte(im, x-18, y-54, '[&]', 2); ligne(im, courbe((x-42,y-54), (270,120), (232,170+5*math.sin(ph))), 2, NU); F(im, rect(210,172,254,212), CR); pointille(im, rect(210,172,254,212), ROSE[2], f); lettre(im, 232, 192, 'x', NU, 2) if f % 4 < 2 else None; o.append(im)
    return o
def kraken():
    """Huit bras, huit flèches prises à des itérateurs. Les caisses ont déjà bougé."""
    o = []; cx = 190; K = ['#ffb46c','#f0583c','#9c2050']
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); y = 176+3*s
        bras = [(-1,(48,262),(104,250),(132,196),(112,140)), (1,(48,262),(104,250),(134,190),(110,132)), (-1,(40,280),(100,300),(138,284),(134,246)), (1,(40,280),(100,300),(138,284),(134,240)), (-1,(26,290),(58,336),(104,344),(126,326)), (1,(26,290),(58,336),(104,344),(126,322))]
        for i, (k, *p) in enumerate(bras):
            q = [(cx+k*a+(4*math.sin(ph+i+j) if j > 1 else 0), b+(5*math.cos(ph+i+j) if j > 1 else 0)) for j, (a, b) in enumerate(p)]; c = courbe(*q); n = len(c); w = [30-20*j/(n-1) for j in range(n)]; F(im, tube(c, [a+4 for a in w]), K[2]); F(im, tube([(a-3,b-3) for a, b in c], [a*.6 for a in w]), K[1] if k < 0 else '#d0443c'); [F(im, oct_(c[j][0]+k*2,c[j][1]+w[j]*.2,max(2,w[j]*.16)), '#ffd8b4') for j in range(3, n-1, 3)]
            if i < 2: e = c[-1]; caisse(im, e[0]+k*2, e[1]-6, 46, 34, (CYAN,ACI)[i], ('v[0]','m[k]')[i])
            elif i < 4: e = c[-1]; fleche(im, (e[0],e[1]+4), (e[0]+k*6,e[1]-34), 6, BL); pancarte(im, e[0]+k*2, e[1]+12, 'it', 1, m=3)
        m = pave(im, [(cx-66,y+76), (cx-74,y+20), (cx-88,y-36), (cx-62,y-88), (cx-22,y-114), (cx+22,y-114), (cx+62,y-88), (cx+88,y-36), (cx+74,y+20), (cx+66,y+76), (cx+36,y+108), (cx-36,y+108)], K, s=(.32,.7)); touches(im, m & (Y < y-20), K[0], 34, 3, (4,10)); [F(im, oct_(cx+a,y+b,r), K[2] if a > 0 else '#ff8a54') for a, b, r in ((-50,-54,9), (-28,-82,6), (46,-62,10), (20,-88,6), (62,-30,6))]
        [F(im, [(cx+k*50,y-84), (cx+k*94,y-112+4*s), (cx+k*84,y-56)], K[1] if k < 0 else K[2]) for k in (-1,1)]
        [fache(im, cx+k*36, y+6, 25, k, '#fff27a', f == 5, K[2]) for k in (-1,1)]; g = 14+7*max(0,s); gueule(im, cx, y+44, 34, g+12, 7); pancarte(im, cx, y-32, 'push_back', 1); butte(im, cx, C_[1:4]); o.append(im)
    return o
def m6_deco(v):
    im = toile(); x, y = 300, 240
    if v == 0: caisse(im, x, y, 34, 17, ORAN); caisse(im, x+3, y-17, 28, 15, CYAN)
    elif v == 1: F(im, [(x-18,y-10), (x+18,y-10), (x+12,y), (x-12,y)], SANG[1]); R(im, x-1, y-36, x+1, y-10, BOIS[2]); F(im, [(x+2,y-35), (x+17,y-13), (x+2,y-13)], BL); F(im, [(x-2,y-30), (x-12,y-13), (x-2,y-13)], '#b8f0f0')
    else: F(im, [(x-9,y), (x-6,y-32), (x+6,y-32), (x+9,y)], BL); F(im, [(x-8,y-9), (x-7,y-18), (x+7,y-18), (x+8,y-9)], SANG[1]); R(im, x-6, y-40, x+6, y-32, OR_); F(im, [(x-8,y-40), (x,y-47), (x+8,y-40)], SANG[1])
    return [im]
def m_boss6():
    o = []; K = ['#ffb46c','#f0583c','#9c2050']
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0,1,0,-1)[f]
        for k in (-1,1): ligne(im, courbe((x+k*10,y-12), (x+k*30,y-6), (x+k*31,y-34+s*k*2)), 7, K[1] if k < 0 else K[2]); ligne(im, courbe((x+k*8,y-6), (x+k*18,y+1), (x+k*30,y-3)), 6, K[2])
        pave(im, [(x-19,y-6), (x-24,y-34), (x-12,y-56), (x+12,y-56), (x+24,y-34), (x+19,y-6)], K); [fache(im, x+k*9, y-26, 7, k, '#fff27a', False, K[2]) for k in (-1,1)]; gueule(im, x, y-14, 9, 7, 4, bas=False); o.append(im)
    return o
def d_port():
    o = []
    for f in range(4):
        im = ciel(['#50c0e0','#7cd4ec','#a4e4f0','#d0f4f0'], [58,116,170], 5); ph = T2*f/4; r = random.Random(3)
        for x, y, w in ((110,66,120), (330,40,90), (520,80,140)): [F(im, oct_(x+a*w,y-b,c*w,c*w*.6), BL) for a, b, c in ((-.3,0,.22), (0,10,.3), (.3,2,.2))]; R(im, x-w*.56, y, x+w*.54, y+w*.14, '#50c0e0' if y < 50 else '#7cd4ec')
        mer = Y > 214; im[mer] = hx(C_[2]); touches(im, mer, C_[3], 420, 20+f, (8,34)); touches(im, mer, C_[1], 380, 30+f, (8,34)); R(im, 0, 213, W, 216, C_[4]); touches(im, mer & (Y > 226), BL, 60, 40+f, (5,16))
        # phare et cargo
        F(im, [(20,222), (32,206), (92,206), (110,222)], '#5c6cb0'); F(im, [(46,208), (52,110), (74,110), (80,208)], BL); [F(im, [(46+i*2.2,208-i*32), (47.4+i*2.2,192-i*32), (78.6-i*2.2,192-i*32), (80-i*2.2,208-i*32)], SANG[1]) for i in range(3)]; R(im, 50, 92, 76, 110, OR_); F(im, [(44,92), (63,74), (82,92)], SANG[1])
        b = round(1.5*math.sin(ph)); F(im, [(150,196+b), (372,196+b), (352,236+b), (168,236+b)], '#1a3890'); F(im, [(152,200+b), (156,208+b), (367,208+b), (370,200+b)], SANG[1]); L = [ORAN,CYAN,ROSE,ACI,VIOL]
        for i in range(6):
            for j in range((3,2,3,1,2,3)[i]): caisse(im, 184+i*25, 196+b-j*15, 25, 15, L[(i*2+j) % 5])
        R(im, 330, 146+b, 358, 196+b, BL); R(im, 334, 152+b, 354, 160+b, NU); R(im, 340, 128+b, 350, 146+b, SANG[1])
        # grue
        for x in (420, 470): R(im, x, 92, x+7, 290, '#e08a2c'); [ligne(im, [(420,y), (474,y+34)], 3, '#c06024') for y in range(96, 270, 36)] if x == 420 else None
        R(im, 330, 84, 560, 94, OR_); R(im, 330, 92, 560, 95, '#e08a2c'); R(im, 432, 62, 464, 86, SANG[1]); R(im, 436, 66, 450, 76, C_[4]); d = round(5*math.sin(ph)); [R(im, a, 94, a+1, 126+d, NU) for a in (520, 544)]; caisse(im, 532, 150+d, 44, 24, VIOL, 'v[i]')
        quai = Y > 276; im[quai] = hx('#c8a884'); touches(im, quai, '#e8cca4', 260, 3, (5,20)); touches(im, quai, '#94705c', 260, 4, (5,20)); R(im, 0, 274, W, 280, '#f4dcb4'); [R(im, 0, y, W, y+1, '#94705c') for y in (294,314,340)]
        for i, (x, w, C) in enumerate(((592,80,ORAN), (582,76,CYAN))): caisse(im, x+10, 292-i*44, w, 44, C)
        caisse(im, 606, 204, 50, 44, ROSE); caisse(im, 12, 292, 60, 40, ACI)
        for x in (96, 300, 392): R(im, x-7, 262, x+7, 284, NU); R(im, x-10, 258, x+10, 266, '#3c4070')
        F(im, [(250,361), (270,344), (360,338), (480,346), (642,336), (642,361)], C_[0]); o.append(im)
    return o
G = dict(outofrange=(outofrange,7,0), invaliter=(invaliter,7,0), phantomkey=(phantomkey,6,0), danglambda=(danglambda,7,0), kraken=(kraken,7,0))
G.update({f'm6-deco{i}': (lambda i=i: m6_deco(i),1,0) for i in range(3)}); G.update({'m-boss6':(m_boss6,4,0),'d6-fond':(d_port,3,0)})
CADRE = {'d6-fond':(0,W,0,H), 'kraken':(40,340,57,360)}
