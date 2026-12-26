"""Royaume du C++, zone 1 : aplats francs, facettes, pas de contour."""
from planche import *
VIO = ['#d08af0', '#8a3cc0', '#4a1c7a']; VERT = ['#c8f07a', '#4cc06a', '#127a5c']; EAU = ['#a8f0e0', '#2ab4c4', '#0e6a94']; FEU = [P['or_'], P['corail'], P['rouge'], P['mag']]
def ombre_sol(img, x, y, w, h=4): m = masque(rond(x, y, w, h)) & np.isnan(img[..., 0]); img[m & ((X+Y) % 2 == 0)] = hx(P['nuit'])

def typo():
    o = []
    for f in range(N):
        im = toile(); by = 300; ph = T2*f/N
        ombre_sol(im, 320, by, 92)
        for i, c in enumerate(['', 'i', 't', 'n']):
            x = 238+i*42; up = max(0, math.sin(ph-i*1.1))*13; y = by-34-up; r = 24+(i > 0)*3
            for s in (-9, 9): R(im, x+s-4, y+r-6, x+s+4, by-1-up*.5, P['mag']); R(im, x+s-4, by-5-up*.5, x+s+7, by-up*.5, P['rouge'])
            pave(im, oct_(x, y, r), VERT); touches(im, masque(oct_(x, y, r-3)), VERT[2], 7, i, (2, 5))
            F(im, [(x-8, y-r-6), (x+2, y-r-12), (x+6, y-r+3), (x-7, y-r+3)], P['or_']); F(im, [(x+2, y-r-12), (x+8, y-r-3), (x+6, y-r+3)], P['corail'])
            if c: F(im, oct_(x, y+1, 14), P['creme']); lettre(im, x, y+1, c, P['nuit'], 2)
        x = 238+4*42+6; y = by-46-max(0, math.sin(ph-4.4))*13
        for s in (-1, 1): p = courbe((x+s*10, y-26), (x+s*16, y-44), (x+s*26+2*math.sin(ph), y-50)); ligne(im, p, 3, VERT[2]); F(im, oct_(x+s*26+2*math.sin(ph), y-51, 5), P['or_'])
        pave(im, [(x-32, y-8), (x-18, y-30), (x+16, y-31), (x+34, y-10), (x+33, y+16), (x+14, y+31), (x-18, y+31), (x-34, y+14)], VERT)
        clos = f == 6; oeil(im, x-9, y-5, 9, 3, 1, clos); oeil(im, x+17, y-5, 9, 3, 1, clos)
        g = 3+2*(f % 4 < 2); F(im, [(x-8, y+13), (x+24, y+11), (x+18, y+15+g), (x-2, y+15+g)], P['nuit']); F(im, [(x-4, y+13), (x+3, y+13), (x, y+19)], P['creme']); F(im, [(x+13, y+12), (x+20, y+12), (x+16, y+18)], P['creme'])
        o.append(im)
    return o
def semicolon():
    o = []
    for f in range(N):
        im = toile(); by = 300; s = math.sin(T2*f/N); hh = 104+7*s; w = 76-5*s; x = 320; ombre_sol(im, x, by, 86)
        corps = [(x-w, by), (x-w-5, by-14), (x-w*.86, by-hh*.52), (x-w*.5, by-hh*.88), (x-6, by-hh), (x+w*.5, by-hh*.9), (x+w*.9, by-hh*.5), (x+w+6, by-12), (x+w, by)]
        m = pave(im, corps, EAU, s=(.3, .72)); F(im, [(x-w*.8, by-hh*.52), (x-w*.5, by-hh*.8), (x-w*.36, by-hh*.76), (x-w*.62, by-hh*.42)], '#e6fff0')
        for a, b, r in ((-46, -22, 5), (52, -40, 6), (44, -72, 4), (-28, -92, 3)): F(im, oct_(x+a, by+b*hh/104-3*s, r), EAU[0]); R(im, x+a-1, by+b*hh/104-3*s-2, x+a+1, by+b*hh/104-3*s, '#ffffff')
        cy = by-hh*.5+3*s; F(im, oct_(x+3, cy-15, 11), P['nuit']); F(im, oct_(x, cy-18, 11), P['creme'])
        q = [(-11, 0), (11, 0), (11, 14), (4, 28), (-8, 34), (-2, 20), (-11, 18)]; F(im, [(x+a+3, cy+4+b) for a, b in q], P['nuit']); F(im, [(x+a, cy+1+b) for a, b in q], P['creme']); F(im, [(x+4, cy+1), (x+11, cy+1), (x+11, cy+15), (x+4, cy+29)], '#f4cfa0')
        for d in (-1, 1): oeil(im, x+d*36, cy-14, 9, -d*2, 2, f == 5)
        F(im, [(x+22, by-20), (x+50, by-24), (x+44, by-12), (x+30, by-9)], P['nuit']); F(im, [(x+28, by-14), (x+44, by-17), (x+40, by-11), (x+31, by-10)], P['rouge'])
        for a, k in ((-w-10, 0), (w+13, 3)): F(im, oct_(x+a, by-3, 6+((f+k) % 8 < 4), 3), EAU[1])
        o.append(im)
    return o
def offbyone():
    o = []
    for f in range(N):
        im = toile(); a = math.sin(T2*f/N); x, y = 320, 190-6*a
        for s in (-1, 1):
            q = lambda u, v: (x+s*u, y+v); up = a*30
            ep, co, bo = q(16, -10), q(56, -46-up*.5), q(120, -26-up)
            tips = [q(118, 26-up*.8), q(94, 44-up*.55), q(66, 50-up*.3), q(38, 44-up*.1)]
            pts = [ep, co, bo, tips[0], tips[1], tips[2], tips[3], q(14, 22)]
            for i in range(len(pts)-2): F(im, [ep, pts[i+1], pts[i+2]], VIO[1] if (i % 2 == 0) else VIO[2])
            for i in range(3, 6): e = pts[i]; g = pts[i+1]; F(im, [e, g, ((e[0]+g[0])/2, (e[1]+g[1])/2-13)], '#000000')
            im[(im == 0).all(2)] = np.nan
            ligne(im, [ep, co, bo], 5, VIO[0])
            for t in tips: ligne(im, [co, t], 2, VIO[0])
            for i, t in enumerate([bo]+tips): F(im, [(t[0]-4, t[1]-3), (t[0]+4, t[1]-3), (t[0]+s*2, t[1]+9)], P['creme'])
            F(im, [(co[0]-4, co[1]+2), (co[0]+4, co[1]+2), (co[0]+s*3, co[1]-13)], P['creme'])
        # le onzième doigt
        ligne(im, [(x+56, y-46-a*15), (x+70, y-66-a*15), (x+86, y-70-a*15)], 5, P['corail']); F(im, rond(x+70, y-66-a*15, 4), P['rouge']); F(im, [(x+84, y-74-a*15), (x+88, y-66-a*15), (x+101, y-76-a*15)], P['creme']); lettre(im, x+92, y-92-a*15, '11', P['or_'], 2, P['nuit'])
        for s in (-1, 1): pave(im, [(x+s*8, y-28), (x+s*32, y-60), (x+s*30, y-14)], VIO); F(im, [(x+s*15, y-30), (x+s*28, y-50), (x+s*26, y-22)], P['corail'])
        pave(im, [(x-28, y-22), (x, y-36), (x+28, y-22), (x+31, y+6), (x+14, y+38), (x, y+48), (x-14, y+38), (x-31, y+6)], VIO); F(im, [(x-15, y+12), (x+15, y+12), (x+8, y+36), (x, y+42), (x-8, y+36)], VIO[0])
        for s in (-1, 1): oeil(im, x+s*13, y-8, 9, -s*1, 2, f == 3, P['or_'])
        F(im, [(x-15, y+7), (x+15, y+7), (x+7, y+17), (x-7, y+17)], P['nuit'])
        for s in (-1, 1): F(im, [(x+s*10, y+7), (x+s*4, y+7), (x+s*7, y+17)], P['creme']); F(im, [(x+s*4, y+44), (x+s*12, y+40), (x+s*10, y+56)], P['or_'])
        o.append(im)
    return o
def infloop():
    o = []; n = 22; R0 = 74
    for f in range(N):
        im = toile(); x, y = 320, 196; ombre_sol(im, x, 302, 66); dec = 2*f/N
        F(im, oct_(x, y, 44), P['nuit']); lettre(im, x, y-11, 'while', P['or_'], 1); lettre(im, x, y+8, '(true)', P['creme'] if f % 4 < 3 else P['rouge'], 1)
        for i in range(n+1):
            k = (i+dec) % n; a = -.62+T2*k/n*.955+.12; b = a+T2/n*1.05; w = 17-6*(k > n-4)*(k-n+4)/4; lum = -math.cos(a)*.6-math.sin(a)*.8
            pal = [P['or_'], P['corail'], P['rouge'], P['mag'], P['prune']]; z = int(np.clip(1.8-lum*1.5+(i % 2)*.9, 0, 3))
            u = lambda t, r: (x+math.cos(t)*r, y+math.sin(t)*r); F(im, [u(a, R0-w), u(a, R0+w), u(b, R0+w), u(b, R0-w)], pal[z+1]); F(im, [u(a, R0+w*.1), u(a, R0+w), u(b, R0+w), u(b, R0+w*.1)], pal[z])
            if i % 2 == 0: F(im, [u(a+.04, R0+w-2), u(b-.04, R0+w-2), u((a+b)/2, R0+w+13)], P['or_'])
            F(im, [u(a, R0-w), u(b, R0-w), u(b, R0-w+5), u(a, R0-w+5)], P['creme'] if i % 2 else '#ffb98a')
        g = 4+3*math.sin(T2*f/N); hx_, hy_ = x+62, y-58; q = lambda *p: [(hx_+a, hy_+b) for a, b in p]
        F(im, q((-20, -34), (-8, -58), (2, -30)), P['or_']); F(im, q((6, -30), (24, -50), (22, -20)), P['corail'])
        pave(im, q((-40, -22), (-18, -36), (18, -32), (34, -8), (34, 22), (20, 40), (4, 30), (-6, 6), (-34, 2)), [P['or_'], P['corail'], P['rouge']])
        F(im, q((-40, 6+g), (-8, 8+g), (2, 28+g), (-14, 24+g), (-36, 16+g)), P['mag'])
        for a in (-36, -26, -16): F(im, q((a-3, 0), (a+4, 1), (a, 10)), P['creme'])
        F(im, q((-44, -18), (-38, -22), (-38, -12)), P['nuit']); oeil(im, hx_-6, hy_-14, 9, -3, 1, f == 6, P['or_'], colere=-1)
        o.append(im)
    return o
def overflow():
    """Le Roi : une forteresse à tête de lion. La dernière roue du compteur tourne et crache ses chiffres."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; cx, cy = 190, 184; T = lambda p: [(cx+x, cy+y) for x, y in p]; e = 1.6*math.sin(ph)
        F(im, T([(-116,60),(116,60),(126,142),(-126,142)]), P['prune']); F(im, T([(-116,60),(0,60),(0,142),(-126,142)]), P['mag'])
        for k in range(-112, 113, 16): R(im, cx+k-5, cy+53, cx+k+5, cy+62, P['mag'] if k < 0 else P['prune'])
        n = 19
        for lay, (a0, r0, r1) in enumerate(((.5,60,124),(0,54,104))):
            for i in range(n):
                a = -math.pi/2+(i+a0)/n*T2
                if math.sin(a) > .82: continue
                w = .2; L = r1*(1+.1*math.sin(i*2.4))+2.5*math.sin(ph+i*1.7); u = lambda t, q: (cx+math.cos(t)*q, cy+math.sin(t)*q*.96)
                lum = -math.cos(a)*.8-math.sin(a)*.5; c = [P['prune'],P['mag'],P['rouge'],P['corail'],P['or_']]; k = int(np.clip(1.6+lum*1.5+lay*.6, 1, 4))
                g = masque([u(a-w,r0),u(a,L),u(a,r0*.8)]); d = masque([u(a+w,r0),u(a,L),u(a,r0*.8)]); im[g] = hx(c[k]); im[d] = hx(c[max(0,k-1)]); touches(im, g, c[max(0,k-1)], 4, i, (2,5))
                if lay and i % 3 == 1: q = u(a, r0+24); R(im, q[0]-1, q[1]-3, q[0]+2, q[1]+2, P['nuit']); R(im, q[0]-1, q[1]-1, q[0]+1, q[1]+2, P['or_'] if (i+f) % 5 else P['creme'])
        F(im, T([(-60,-52),(60,-52),(66,6),(46,52),(0,74),(-46,52),(-66,6)]), P['corail']); F(im, T([(0,-52),(60,-52),(66,6),(46,52),(0,74)]), P['rouge'])
        F(im, T([(-60,-52),(-20,-52),(-34,-6),(-66,6)]), P['or_']); F(im, T([(60,-52),(66,6),(34,-6),(38,-52)]), P['mag']); F(im, T([(-66,6),(-34,14),(-30,58),(-46,52)]), P['or_']); F(im, T([(66,6),(34,14),(30,58),(46,52)]), P['mag'])
        for a, b, c, d2, col in ((-58,-46,6,3,P['corail']),(-62,-20,8,2,P['corail']),(-60,12,9,2,P['corail']),(-52,30,7,3,P['corail']),(44,-30,9,2,P['prune']),(50,-8,8,2,P['prune']),(44,24,9,3,P['prune'])): R(im, cx+a, cy+b, cx+a+c, cy+b+d2, col)
        F(im, T([(-15,-22),(0,-26),(0,22),(-13,14)]), P['or_']); F(im, T([(15,-22),(0,-26),(0,22),(13,14)]), P['corail'])
        F(im, T([(-38,18),(0,8),(38,18),(40,44),(-40,44)]), P['creme']); F(im, T([(0,8),(38,18),(40,44),(0,44)]), P['corail']); F(im, T([(0,12),(30,20),(30,30),(0,30)]), '#ffb98a')
        F(im, T([(-13,6),(13,6),(0,20)]), P['nuit']); R(im, cx-10, cy+7, cx-3, cy+9, P['mag'])
        for k in (-26,-18,18,26):
            for j in (24, 30): R(im, cx+k, cy+j, cx+k+2, cy+j+2, P['mag'])
        F(im, T([(-32,40),(-20,33),(0,30),(20,33),(32,40),(32,142),(-32,142)]), P['nuit']); F(im, T([(-32,40),(-26,37),(-26,142),(-32,142)]), P['prune'])
        for k in range(-28, 29, 8): F(im, T([(k-4,36),(k+4,36),(k,(54 if abs(k) > 24 else 47)+e*.8)]), P['creme'] if k < 2 else '#ffb98a')
        for k, y in ((-14,64),(10,60)): R(im, cx+k, cy+y, cx+k+4, cy+y+2, P['mag'] if f % 8 in (0,1,2) else P['prune'])
        for s in (-1, 1):
            h = 3+(f+s) % 3; F(im, T([(s*22-3,72),(s*22+3,72),(s*22,72-h-4)]), P['or_']); R(im, cx+s*22-2, cy+70, cx+s*22+2, cy+74, P['creme']); R(im, cx+s*22-1, cy+74, cx+s*22+1, cy+90, P['mag'])
        for s in (-1, 1):
            q = lambda p: [(cx+s*x, cy+y) for x, y in p]; F(im, q([(12,-8),(46,-22),(50,-6),(38,6),(16,4)]), P['nuit'])
            if f == 6: F(im, q([(17,-1),(46,-7),(45,-4),(18,2)]), P['turq'])
            else: d = round(2*math.sin(ph)); F(im, q([(17,-5),(44,-16),(46,-7),(36,1),(19,0)]), P['turq']); F(im, q([(20,-4),(42,-13),(43,-8),(35,-2)]), '#e6fff0'); F(im, [(cx+s*31+d-2,cy-13),(cx+s*31+d+2,cy-14),(cx+s*31+d+2,cy+2),(cx+s*31+d-2,cy+2)], P['nuit'])
            F(im, q([(8,-12),(48,-32),(52,-22),(12,-4)]), P['prune'] if s > 0 else P['mag'])
        R(im, cx-58, cy-55, cx+58, cy-31, P['nuit']); R(im, cx-58, cy-57, cx+58, cy-54, P['or_']); R(im, cx-58, cy-33, cx+58, cy-31, P['or_'])
        for i, c in enumerate('214748364'): x = cx-54+i*11; R(im, x, cy-52, x+10, cy-35, P['prune']); lettre(im, x+5, cy-43, c, P['or_'])
        # la roue : 7 monte, 8 arrive, la case tremble
        x = cx+45; j = round(math.sin(ph*2)); R(im, x, cy-60+j, x+12, cy-28+j, P['rouge']); z = np.zeros((H, W), bool); z[cy-58+j:cy-30+j, x+1:x+11] = 1; R(im, x+1, cy-58+j, x+11, cy-30+j, P['creme']); sv = im.copy()
        for i in range(-1, 3): lettre(sv, x+6, cy-44+j-14+i*14+14*f/N, '78'[(i+1) % 2] if False else '78'[i % 2], P['rouge']) if False else lettre(sv, x+6, cy-51+j+i*14-14*((2*f/N) % 1), '7' if (i+int(2*f/N)) % 2 == 0 else '8', P['rouge'])
        im[z] = sv[z]
        for x, w, h in ((-46,18,24),(46,18,24),(-24,18,36),(24,18,36),(0,24,48)):
            a, b, y0, y1 = cx+x-w//2, cx+x+w//2, cy-57-h, cy-57; R(im, a, y0, b, y1, P['or_']); R(im, a+w*.62, y0, b, y1, P['corail']); R(im, a, y0+7, b, y0+9, P['rouge']); R(im, a, y1-3, b, y1, P['rouge'])
            for k in range(a-2, b+1, 6): R(im, k, y0-5, k+4, y0+1, P['or_'] if k < a+w*.55 else P['corail'])
            R(im, a-2, y0-1, b+2, y0+2, P['creme']); R(im, cx+x-2, y0+13, cx+x+1, y0+20, P['nuit'])
        R(im, cx, cy-124, cx+1, cy-108, P['nuit']); w1, w2 = 2*math.sin(ph), 2*math.sin(ph+2); F(im, [(cx+1,cy-124),(cx+11,cy-122+w1),(cx+22,cy-121+w2),(cx+16,cy-117+w2),(cx+21,cy-113+w2),(cx+11,cy-114+w1),(cx+1,cy-114)], P['rouge'])
        for s in (-1, 1):
            a, b = sorted((cx+s*52, cx+s*122)); lum, omb, top = (P['corail'],P['rouge'],P['or_']) if s < 0 else (P['rouge'],P['mag'],P['corail'])
            F(im, [(a+8,cy+90),(b-8,cy+90),(b,cy+104),(a,cy+104)], top); R(im, a, cy+104, b, cy+140, lum); R(im, a+46, cy+104, b, cy+140, omb); touches(im, masque([(a,cy+104),(b,cy+104),(b,cy+140),(a,cy+140)]), omb if s < 0 else P['prune'], 26, s+3, (2,6))
            for k in range(4): x = a+9+k*17; F(im, [(x-6,cy+128),(x+6,cy+128),(x+4,cy+146),(x,cy+151),(x-4,cy+146)], P['creme']); F(im, [(x+1,cy+128),(x+6,cy+128),(x+4,cy+146),(x+1,cy+150)], '#ffb98a'); R(im, x+8, cy+116, x+9, cy+140, P['mag'] if s < 0 else P['prune'])
        for x in range(56, 325):
            if abs(x-cx) > 34: h = int(3+4*abs(math.sin(x*.23)+math.sin(x*.61)*.6)); R(im, x, 332-h, x+1, 337, P['vert'] if x % 5 else P['vertc'])
        F(im, [(cx-19,cy+88),(cx+19,cy+88),(cx+46,361),(cx-46,361)], P['rouge']); F(im, [(cx-19,cy+88),(cx-15,cy+88),(cx-37,361),(cx-46,361)], P['or_']); F(im, [(cx+19,cy+88),(cx+15,cy+88),(cx+37,361),(cx+46,361)], P['or_']); F(im, [(cx-1,cy+88),(cx+1,cy+88),(cx+3,361),(cx-3,361)], P['mag'])
        for y in (284, 296, 310, 328, 348): w = 14+(y-272)*.3; R(im, cx-w, y, cx+w, y+2, P['mag'])
        # chiffres échappés : une chute continue, chacun prend la place du suivant
        for i in range(8):
            t = (i+f/N)/8; x = cx+62+80*t; y = cy-46-30*math.sin(t*2.3)+190*t*t
            if y < 330: lettre(im, x, y, '10110211'[0 if i % 2 else 1], P['creme'] if t < .35 else P['or_'], 1, P['nuit'])
        o.append(im)
    return o
def coin():
    """Professeur Coin, en buste : canard en plastique, bésicle, mortier. Il cligne et jacasse."""
    o = []; J = [P['creme'], P['or_'], '#f08a2c']
    for f in range(N):
        im = toile(); b = round(1.4*math.sin(T2*f/N)); bec = (0, 5, 2, 6, 0, 4, 0, 0)[f]; x, y = 300, 200+b
        F(im, [(x-56, y+22), (x-74, y+6), (x-70, y+34), (x-52, y+52)], '#f08a2c')
        pave(im, [(x-60, 262), (x-56, y+26), (x-34, y+12), (x+22, y+12), (x+44, y+30), (x+48, 262)], J); pave(im, [(x-52, 262), (x-46, y+38), (x-20, y+28), (x-2, y+42), (x-8, 262)], [P['or_'], '#f08a2c', P['rouge']])
        for i in range(6): a = x-32+i*11; F(im, [(a-7, y+10), (a+7, y+10), (a+4, y+25), (a-4, y+25)], P['creme'] if i % 2 == 0 else '#c9f2d2')
        pave(im, [(x-34, y-14), (x-22, y-36), (x+14, y-38), (x+32, y-18), (x+30, y+6), (x+14, y+16), (x-20, y+16), (x-35, y+4)], J, s=(.2, .72))
        F(im, [(x+22, y-4), (x+58, y-1), (x+64, y+5), (x+24, y+8)], P['corail']); F(im, [(x+22, y+2), (x+64, y+5), (x+24, y+8)], P['rouge'])
        if bec: F(im, [(x+22, y+7), (x+50, y+8+bec*.6), (x+44, y+12+bec), (x+20, y+13+bec)], P['mag']); F(im, [(x+22, y+6), (x+50, y+7), (x+40, y+8+bec*.5)], P['nuit'])
        oeil(im, x+8, y-9, 9, 2, 0, f == 4); 
        for a in range(20): t = T2*a/20; R(im, x+8+14*math.cos(t)-1, y-9+14*math.sin(t)-1, x+8+14*math.cos(t)+1, y-9+14*math.sin(t)+1, P['nuit'])
        ligne(im, courbe((x-5, y-3), (x-18, y+8), (x-22, y+30)), 1.6, P['nuit'])
        F(im, [(x-28, y-28), (x+20, y-32), (x+22, y-44), (x-28, y-44)], P['eau']); F(im, [(x-52, y-46), (x-6, y-62), (x+46, y-50), (x+2, y-34)], P['turq']); F(im, [(x-52, y-46), (x+2, y-34), (x+46, y-50), (x+2, y-30)], P['eau']); R(im, x-5, y-51, x+1, y-47, P['or_'])
        ligne(im, [(x-3, y-49), (x-40, y-46), (x-42+b, y-20)], 2, P['or_']); F(im, [(x-46+b, y-22), (x-38+b, y-22), (x-36+b, y-6), (x-48+b, y-6)], P['or_']); o.append(im)
    return o
def ramette():
    """RAMette : une barrette de mémoire avec des cornes de bélier et un tablier."""
    o = []
    for f in range(N):
        im = toile(); b = round(1.4*math.sin(T2*f/N)); x, y = 300, 200+b
        for s in (-1, 1): R(im, x+s*20-6, 246, x+s*20+6, 262, P['eau']); R(im, x+s*20-9, 257, x+s*20+9, 262, P['nuit'])
        for s in (-1, 1): ligne(im, courbe((x+s*40, y+8), (x+s*56, y+18), (x+s*(50 if s < 0 else 58), y+(34 if s < 0 else 4-b*2))), 9, P['vertf'] if s > 0 else P['vert']); F(im, oct_(x+s*(50 if s < 0 else 58), y+(34 if s < 0 else 4-b*2), 7), P['or_'])
        pave(im, [(x-42, y-46), (x+42, y-46), (x+42, y+48), (x-42, y+48)], [P['vertc'], P['vert'], P['vertf']], s=(.24, .8))
        for i in range(9): R(im, x-38+i*9, y+42, x-32+i*9, y+54, P['or_']); R(im, x-34+i*9, y+42, x-32+i*9, y+54, P['corail'])
        for s in (-1, 1):
            for t in range(26): a = t/25*4.6; r = 21-t*.62; c = P['creme'] if t % 5 else '#c98a5a'; F(im, oct_(x+s*(44+math.cos(a-1.6)*r*.9), y-40+math.sin(a-1.6)*r, 7.5-t*.16), c if s < 0 or t % 5 == 0 else '#ffd9a0')
        for s in (-1, 1): R(im, x+s*19-13, y-32, x+s*19+13, y-8, P['nuit']); 
        for s in (-1, 1):
            for k in range(3): R(im, x+s*19+s*13-(s < 0)*3, y-29+k*8, x+s*19+s*13+(s > 0)*3, y-26+k*8, P['creme'])
            if f == 5: R(im, x+s*19-7, y-20, x+s*19+7, y-18, P['ciel'])
            else: R(im, x+s*19-6, y-27, x+s*19+6, y-13, P['ciel']); R(im, x+s*19-1, y-24, x+s*19+5, y-15, P['nuit']); R(im, x+s*19+1, y-23, x+s*19+3, y-21, '#ffffff')
        g = (0, 4, 1, 5, 0, 0, 3, 0)[f]; F(im, [(x-10, y-2), (x+10, y-2), (x+7, y+3+g), (x-7, y+3+g)], P['nuit']); F(im, [(x-6, y+1+g*.5), (x+6, y+1+g*.5), (x+4, y+3+g), (x-4, y+3+g)], P['rouge'])
        F(im, [(x-28, y+14), (x+28, y+14), (x+32, y+42), (x-32, y+42)], P['rouge']); F(im, [(x+8, y+14), (x+28, y+14), (x+32, y+42), (x+8, y+42)], P['mag']); lettre(im, x-3, y+28, '8G', P['creme'], 2); o.append(im)
    return o

HEROS = ['....w.........','...ww.........','..wbbbb.......','.bbbbbbbb.....','...kkkk.....s.','...kkkk.....s.','..yyyyyy....s.','..bbbbbbb..s..','.bbtbbbbbb.s..','.bbtbbbbbbgg..','.bbtbbbtbb.g..','.bbtbbbtbb....','bbbtbbbtbbb...','bbbtbbbtbbb...','bb.tbbb.bbb...','...kk.kk......','...kk.kk......']
PH = dict(w=P['creme'],b=P['eau'],t=P['turq'],k=P['nuit'],y=P['or_'],s='#ffffff',g=P['or_'],r=P['rouge'],p='#ffc89a')
# face, 22 x 34 : figurine de la carte
FACE = ['..........ww..........','.........www..........','........www...........','.......wwbbbb.........','......wwbbbbbb........','......tbbbbbbbb.......','...bbbbbbbbbbbbbbb....','..bbbbbbbbbbbbbbbbb...','.......kkkkkkkk.......','......kkppppppkk......','......kpkppppkpk......','......kpkppppkpk......','......kpppppppp.......','.......pppppppp.......','........pppppp........','......yyyyyyyyyy.....s','.....yyyyyyyyyyyy...ss','....tbbbbrrrrbbbbb..ss','....tbbbrrrrrrbbbb.ss.','...tbbbbrryyrrbbbbbss.','...tbbbbryyyyrbbbppg..','...tbbpprryyrrbbbpgg..','...tbbpprrrrrrbbbb.g..','...tbbbbrrrrrrbbbb....','..tbbbbbkkkkkkbbbbb...','..tbbbbbrrrrrrbbbbb...','..tbbbbbrrrrrrbbbbb...','..tbbbb.rrrrrr.bbbb...','..tbbb..kkkkkk..bbb...','...bb...kkk.kk...b....','........kkk.kk........','........kk..kk........','.......kkk..kkk.......','.......kkk..kkk.......']
def dos(rows, pal, f=0, x=300, y=200, marche=False):
    im = toile(); rows = list(rows)
    if marche:
        j = rows[-5:]; m = len(rows[0]); g = lambda l, a: l[:a]
        c = m//2+(0 if len(rows) > 30 else -7+3)
        haut = f % 2; j = [l if (haut == 0) else l for l in j]
    sprite(im, x, y, rows, pal); return im
def marche(rows, pal, jambe, coupe):
    """Quatre temps : repos, jambe gauche levée, repos, jambe droite levée ; le corps monte d'un pixel."""
    o = []
    for f in range(4):
        im = toile(); d = 0 if f % 2 == 0 else -1; n = len(rows)-jambe; sprite(im, 300, 200+d, rows[:n], pal)
        for j, l in enumerate(rows[n:]):
            for s in (0, 1):
                t = l[:coupe] if s == 0 else ' '*coupe+l[coupe:]; k = -2 if (f == 1 and s == 0) or (f == 3 and s == 1) else 0
                if k and j == 0: continue
                sprite(im, 300, 200+n+j+k, [t.replace(' ', '.')], pal)
        o.append(im)
    return o
def dos_marche(): return marche(HEROS, PH, 2, 5)
def heros(): return marche(FACE, PH, 5, 11)
def canardo():
    o = []
    for f in range(4): im = toile(); sprite(im, 300, 200-(f == 1), ['...nnnnn..','.....n....','...yyyy...','...ynyyrr.','...yyyy...' if f != 2 else '...yyyyr..','yy.yyyyy..','yyyyyyyyy.','yyoyyyyyy.','.yyooyyyy.','..yyyyyy..'], dict(y=P['or_'],o=P['corail'],n=P['nuit'],r=P['rouge'])); sprite(im, 300, 210, ['...r..r...'], dict(r=P['rouge'])); o.append(im)
    return o
# objets, 22 px
def o_cafe():
    im = toile(); pave(im, [(301,209),(316,209),(314,221),(303,221)], [P['creme'],'#ffd9a0',P['corail']]); R(im, 302, 209, 315, 211, P['prune']); ligne(im, [(316,211),(320,212),(319,217),(315,217)], 1.8, P['creme'])
    for a in (305, 310): ligne(im, courbe((a,207),(a+2,204),(a,200)), 1.6, P['ciel'])
    return [im]
def o_canard(): im = toile(); pave(im, [(300,212),(304,215),(308,210),(317,212),(319,217),(314,221),(304,221)], [P['creme'],P['or_'],'#f08a2c']); pave(im, oct_(313,206,6), [P['creme'],P['or_'],'#f08a2c']); R(im, 314,204,316,206,P['nuit']); R(im, 318,206,322,209,P['rouge']); return [im]
def o_trycatch(): im = toile(); F(im, [(301,201),(321,201),(320,212),(311,221),(302,212)], P['or_']); F(im, [(303,203),(311,203),(311,218),(304,211)], P['rouge']); F(im, [(311,203),(319,203),(318,211),(311,218)], P['mag']); lettre(im, 311, 209, '{}', P['creme']); return [im]
def o_doc(): im = toile(); F(im, [(302,202),(317,200),(319,218),(304,221)], P['eau']); F(im, [(304,219),(319,216),(320,219),(306,222)], P['creme']); F(im, [(302,202),(305,202),(307,221),(304,221)], P['nuit']); lettre(im, 312, 209, '?', P['or_']); return [im]
# carte
def m_arbre(v):
    im = toile(); q = random.Random(v+3); x, y = 300, 240; R(im, x-9, y-1, x+10, y+2, P['vertf']); R(im, x-2, y-12, x+2, y, P['prune'])
    if v == 2:
        for i in range(3): w = 14-i*3; b = y-9-i*10; F(im, [(x-w, b), (x, b-17), (x+w, b)], P['eau']); F(im, [(x-w, b), (x, b-17), (x+1, b)], P['turq'])
    else:
        for i in range(8): a, b = x+q.randint(-15, 3), y-14-q.randint(0, 18); l, h = q.randint(9, 15), q.randint(6, 11); R(im, a, b, a+l, b+h, P['mag'] if v == 1 else P['eau']); R(im, a, b, a+l-3, b+3, (P['corail'] if i % 2 else P['rouge']) if v == 1 else P['ciel'] if i % 2 else P['turq'])
        if v == 1:
            for a, b in ((-8,-20),(2,-26),(6,-16)): R(im, x+a, y+b, x+a+3, y+b+3, P['or_'])
    return [im]
def m_fleur(): im = toile(); [(R(im, 300+a, 230+b-4, 301+a, 230+b, P['vertf']), R(im, 299+a, 230+b-6, 302+a, 230+b-3, c)) for a, b, c in ((0,0,P['rouge']),(6,2,P['creme']),(3,-5,P['or_']))]; return [im]
def m_chateau():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; F(im, [(x-27,y),(x-24,y-24),(x+24,y-24),(x+27,y)], P['prune']); F(im, [(x-27,y),(x-24,y-24),(x,y-24),(x,y)], P['mag'])
        for a in range(12): t = -math.pi*(.02+.96*a/11); F(im, [(x+math.cos(t-.16)*18, y-30+math.sin(t-.16)*18), (x+math.cos(t)*31, y-30+math.sin(t)*29), (x+math.cos(t+.16)*18, y-30+math.sin(t+.16)*18)], [P['corail'],P['rouge'],P['mag']][min(2, a*3//12)] if False else (P['mag'] if a < 5 else P['rouge']))
        F(im, [(x-17,y-42),(x+17,y-42),(x+18,y-24),(x,y-13),(x-18,y-24)], P['corail']); F(im, [(x,y-42),(x+17,y-42),(x+18,y-24),(x,y-13)], P['rouge'])
        for s in (-1, 1): F(im, [(x+s*4,y-31),(x+s*13,y-35),(x+s*13,y-29),(x+s*5,y-28)], P['nuit']); R(im, x+s*9-2, y-33, x+s*9+1, y-30, P['ciel'] if f != 3 else P['nuit'])
        F(im, [(x-9,y),(x-9,y-17),(x,y-21),(x+9,y-17),(x+9,y)], P['nuit']); F(im, [(x-5,y),(x-3,y-9),(x+3,y-9),(x+5,y)], P['rouge'])
        for k in (-6, 0, 6): F(im, [(x+k-3,y-18),(x+k+3,y-18),(x+k,y-12)], P['creme'])
        for a, h in ((-13,10),(0,15),(13,10)): R(im, x+a-5, y-42-h, x+a+5, y-41, P['or_']); R(im, x+a+1, y-42-h, x+a+5, y-41, P['corail']); [R(im, x+a+k, y-45-h, x+a+k+3, y-42-h, P['or_']) for k in (-6,-1,4)]; R(im, x+a-1, y-38-h, x+a+1, y-34-h, P['nuit'])
        R(im, x, y-70, x+1, y-60, P['nuit']); F(im, [(x+1,y-70),(x+11,y-68+(f % 2)),(x+1,y-64)], P['rouge']); o.append(im)
    return o
def m_boutique():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; R(im, x-19, y-20, x+19, y, P['creme']); R(im, x+7, y-20, x+19, y, '#ffb98a'); F(im, [(x-24,y-19),(x-14,y-37),(x+14,y-37),(x+24,y-19)], P['rouge']); F(im, [(x+2,y-37),(x+14,y-37),(x+24,y-19),(x+7,y-19)], P['mag'])
        R(im, x-7, y-14, x+3, y, P['nuit']); R(im, x-6, y-13, x-1, y, P['prune']); R(im, x+8, y-14, x+16, y-7, P['nuit']); R(im, x+9, y-13, x+15, y-8, P['or_'])
        for k in range(-20, 21, 8): R(im, x+k-3, y-20, x+k+2, y-15, P['or_'] if (k//8) % 2 else P['creme'])
        R(im, x+8, y-44, x+13, y-34, P['prune']); [R(im, x+9+(f+i) % 3, y-49-i*4-f, x+12+(f+i) % 3, y-47-i*4-f, P['creme']) for i in range(2)]; R(im, x+21, y-31, x+34, y-20, P['nuit']); R(im, x+20, y-32, x+33, y-21, P['or_']); R(im, x+23, y-29, x+30, y-24, P['nuit']); R(im, x+24, y-28, x+29, y-25, P['creme']); o.append(im)
    return o
def m_borne(c1, c2):
    def g():
        im = toile(); x, y = 300, 240; F(im, [(x-11,y-2),(x,y-8),(x+11,y-2),(x+11,y+2),(x,y+8),(x-11,y+2)], P['nuit']); F(im, [(x-10,y-3),(x,y-8),(x+10,y-3),(x,y+3)], P['creme']); F(im, [(x-7,y-3),(x,y-6),(x+7,y-3),(x,y+1)], c1); F(im, [(x,y-6),(x+7,y-3),(x,y+1)], c2); return [im]
    return g
# décor de combat
def d_ciel():
    im = np.zeros((H, W, 3)); r = random.Random(4); C = ['#0f8f9c','#14a3a6','#35bdb4','#5fd6c4','#a8ecc8']; B = [0,54,104,150,196,H]
    for i, c in enumerate(C): R(im, 0, B[i], W, B[i+1], c)
    for i in range(4):
        for _ in range(46): x = r.randrange(W); l = r.randint(6, 40); k = r.choice([-1, 1])*r.randint(1, 6); y0 = B[i+1]; R(im, x, min(y0, y0+k), x+l, max(y0, y0+k), C[i] if k > 0 else C[i+1])
    d = np.hypot(X-300, Y-92); im[d < 58] = hx(P['creme']); im[(d < 58) & (np.hypot(X-310, Y-98) > 58)] = hx('#ffffff'); return [im]
def d_nuages():
    im = toile(); q = random.Random(9)
    for a, b, n in ((20,60,7),(210,30,6),(400,74,8),(560,44,4)):
        for i in range(n): x = a+q.randint(0, n*9); h = q.randint(5, 14); l = min(q.randint(24, 60), W-2-x); R(im, x, b-h, x+l, b, P['creme']); R(im, x+3, b-3, x+l-3, b, '#c9f2d2')
    return [im]
def d_sol():
    im = toile(); r = random.Random(4)
    for x, h, w in ((20,70,90),(96,104,90),(330,96,100),(420,70,80),(520,110,110),(620,84,90)):
        b = 236; F(im, [(x-w,b),(x,b-h),(x+w*.2,b)], '#2b8f9e'); F(im, [(x,b-h),(x+w,b),(x+w*.2,b)], P['eau']); F(im, [(x-w*.18,b-h*.8),(x,b-h),(x+w*.05,b-h*.72)], P['creme'])
    # village lointain
    for x, w, h in ((36,9,22),(50,12,34),(66,8,18),(290,8,16),(303,10,26)): R(im, x, 230-h, x+w, 232, P['prune']); R(im, x, 230-h, x+w*.45, 232, P['mag']); F(im, [(x-2,230-h),(x+w/2,220-h-w*.4),(x+w+2,230-h)], P['rouge']); R(im, x+w//2-1, 236-h, x+w//2+1, 239-h, P['or_'])
    sol = Y > 232-(bruit(W,1,(70,1),3)[0]*10); im[sol] = hx(P['vert']); touches(im, sol & (Y < 262), P['vertc'], 420, 5, (3,14)); touches(im, sol, P['vertf'], 700, 6, (3,16)); touches(im, sol, P['vertc'], 380, 8, (2,9))
    m = masque([(120,322),(306,250),(520,258),(640,300),(640,330),(330,336)]); im[m] = hx(P['vertf']); touches(im, m, P['eau'], 260, 9, (3,14))
    # chemin de dalles
    for i in range(9): t = i/8; y = 258+t*t*100; w = 10+t*50; x = 160+20*math.sin(t*3); F(im, [(x-w,y),(x+w*.8,y-1),(x+w,y+3+t*7),(x-w*1.1,y+4+t*7)], P['creme'] if i % 2 == 0 else '#c9f2d2')
    def bosquet(x, y, n, s, c, c2):
        q = random.Random(s)
        for i in range(n): a = x+q.randint(-34, 34); b = y+q.randint(-26, 14); l, h = q.randint(12, 28), q.randint(8, 20); R(im, a, b, a+l, b+h, c); R(im, a, b, a+l-q.randint(3,10), b+2, c2)
    bosquet(-6,344,30,1,P['eau'],P['turq']); bosquet(-16,358,30,2,P['nuit'],P['prune']); bosquet(352,350,30,3,P['eau'],P['turq']); bosquet(440,368,34,5,P['nuit'],P['prune']); bosquet(560,366,36,6,P['nuit'],P['prune']); bosquet(640,350,30,7,P['nuit'],P['prune'])
    return [im]
G = dict(typo=(typo,8,0), semicolon=(semicolon,7,0), offbyone=(offbyone,9,46), infloop=(infloop,8,0), overflow=(overflow,7,0), coin=(coin,6,0), ramette=(ramette,6,0), heros=(heros,8,0), dos=(dos_marche,6,0), canardo=(canardo,4,0))
G.update({'o-cafe':(o_cafe,1,0),'o-canard':(o_canard,1,0),'o-trycatch':(o_trycatch,1,0),'o-doc':(o_doc,1,0),'m-arbre0':(lambda:m_arbre(0),1,0),'m-arbre1':(lambda:m_arbre(1),1,0),'m-arbre2':(lambda:m_arbre(2),1,0),'m-fleur':(m_fleur,1,0),'m-chateau':(m_chateau,4,0),'m-boutique':(m_boutique,4,0),
 'm-neuf':(m_borne(P['rouge'],P['mag']),1,0),'m-fait':(m_borne(P['turq'],P['eau']),1,0),'m-or':(m_borne(P['or_'],P['corail']),1,0),'m-ferme':(m_borne('#8a7aa0','#5a4a78'),1,0),'d-ciel':(d_ciel,1,0),'d-nuages':(d_nuages,1,0),'d-sol':(d_sol,1,0)})
CADRE = {'d-ciel':(0,W,0,H), 'd-nuages':(0,W,0,90), 'd-sol':(0,W,100,H), 'overflow':(42,338,56,360)}
