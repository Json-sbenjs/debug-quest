"""Royaume du C++, zone 2 : la Forêt des Fonctions au couchant. Feuillages roses, mousse de jade."""
from planche import *
from sprites_cpp import ombre_sol
Q = dict(nuit='#1c0f2e', prune='#4a1848', bord='#8a2058', rose='#d83c74', saumon='#ff8878', peche='#ffc890', creme='#fff2cc', jaune='#ffd84a', menthe='#a8f4c8', jade='#2cb090', sapin='#0e6e6c', fond='#0a4456')
IND = ['#9a8cf0', '#5444b8', '#281a68']; CHAT = [Q['creme'], '#ffb43c', '#e8682c']; BLEU_ = ['#8ac8ff', '#2c74e0', '#1a3a98']; ROUGE_ = ['#ffa08c', '#ec3c50', '#94184c']; PIERRE = ['#c4b4d8', '#7c6aa4', '#43346e']; MOUSSE = Q['menthe']

def cape(x, y, ph, k=1.):
    bas = [(x-84+i*24, y+146+(12 if i % 2 else -6)+5*math.sin(ph+i*1.1)) for i in range(8)]
    return [(x-84, y+146), (x-74, y+50), (x-52, y-10), (x-36, y-50), (x+4, y-74), (x+40, y-48), (x+54, y-8), (x+72, y+50)]+bas[::-1]
def shadow():
    """La grande ombre porte un masque « x = 2 » ; le vrai x, petit, dépasse derrière elle."""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 310, 138+3*s
        ombre_sol(im, 330, 304, 100); px = x+84+9*max(0, s); py = 268
        pave(im, [(px-24, py-20), (px+22, py-24), (px+26, py+28), (px-22, py+32)], [Q['creme'], '#ffd890', '#e09850']); lettre(im, px+4, py+16, 'x=1', Q['nuit']); [oeil(im, px+4+k*9, py-4, 5, 1, -1, f == 4) for k in (-1, 1)]
        pave(im, cape(x, y, ph), IND, s=(.3, .62)); F(im, [(x-40, y-34), (x+4, y-56), (x+42, y-32), (x+46, y+30), (x, y+58), (x-46, y+30)], Q['nuit'])
        for a, b in ((-58, 70), (-20, 84), (24, 78)): F(im, [(x+a, y+b), (x+a+7, y+b), (x+a+2, y+136), (x+a-6, y+134)], IND[2])
        m = 3*math.sin(ph-1); T = lambda p: [(x+a, y+b+m) for a, b in p]
        F(im, T([(-32,-26),(0,-38),(32,-26),(35,10),(18,40),(0,50),(-18,40),(-35,10)]), Q['creme']); F(im, T([(0,-38),(32,-26),(35,10),(18,40),(0,50)]), '#f0c890')
        for k in (-1, 1): F(im, T([(k*7,2),(k*25,-7),(k*27,4),(k*12,11)]), Q['nuit']); R(im, x+k*17-2, y+m, x+k*17+1, y+3+m, Q['rose'] if f != 5 else Q['nuit'])
        lettre(im, x, y-18+m, 'x=2', Q['bord'], 1); F(im, T([(-14,24),(14,24),(8,30),(-8,30)]), Q['bord']); R(im, x-26, y+14+m, x-18, y+17+m, Q['rose']); R(im, x+18, y+14+m, x+26, y+17+m, Q['rose'])
        F(im, [(x+44, y+44), (x+86, y+84+4*s), (x+98, y+82+4*s), (x+94, y+92+4*s), (x+102, y+96+4*s), (x+90, y+100+4*s), (x+78, y+98+4*s), (x+34, y+72)], IND[1]); F(im, [(x+44, y+44), (x+86, y+84+4*s), (x+80, y+88+4*s), (x+40, y+56)], IND[0]); o.append(im)
    return o
def chat_forme(x, y, q):
    corps = [(x-34, y+74), (x-36, y+30), (x-22, y-14), (x+22, y-14), (x+36, y+30), (x+34, y+74)]
    tete = [(x-38, y-60), (x-32, y-88), (x-14, y-70), (x+14, y-70), (x+32, y-88), (x+38, y-60), (x+40, y-30), (x+22, y-8), (x-22, y-8), (x-40, y-30)]
    return corps, tete, tube(courbe((x+28, y+64), (x+58, y+58), (x+62, y+26+q), (x+52, y+2+q), (x+64, y-14+q)), 13, 9)
def copycat():
    """Un chat, trois copies de chat : la dernière sort encore du scanner."""
    o = []; C = [Q['bord'], Q['rose'], Q['saumon']]
    for f in range(N):
        im = toile(); ph = T2*f/N; q = 4*math.sin(ph); y = 226; ombre_sol(im, 300, 302, 130)
        for i in range(3):
            x = 208+i*44; a, b, t = chat_forme(x, y, q); m = masque(a) | masque(b) | t
            if i == 0: m &= Y < 130+f/(N-1)*176
            im[m] = hx(C[i]); mm = m & ((X-x) < -18); im[mm] = hx([Q['rose'], Q['saumon'], Q['peche']][i])
            for k in (-1, 1): e = masque(oct_(x+k*16, y-40, 7)); im[e & m] = hx(Q['nuit'])
            if i == 0: b0 = 130+f/(N-1)*176; R(im, x-52, b0-2, x+68, b0+2, Q['menthe']); R(im, x-52, b0, x+68, b0+1, '#ffffff')
        x = 340; a, b, t = chat_forme(x, y, q); im[t] = hx(CHAT[1]); im[t & ((Y.astype(int)//9) % 3 == 0)] = hx(CHAT[2]); pave(im, a, CHAT, s=(.2, .7))
        for k in (-1, 1): R(im, x+k*17-9, y+62, x+k*17+9, y+75, Q['creme']); R(im, x+k*17-1, y+66, x+k*17+1, y+75, CHAT[2]); R(im, x+k*17+5, y+66, x+k*17+6, y+75, CHAT[2])
        pave(im, b, CHAT, s=(.2, .72)); [F(im, [(x+k*28, y-80), (x+k*32, y-64), (x+k*20, y-68)], Q['rose']) for k in (-1, 1)]
        for k in (-8, 0, 8): F(im, [(x+k-2, y-70), (x+k+3, y-70), (x+k, y-56)], CHAT[2])
        for k in (-1, 1): oeil(im, x+k*17, y-40, 10, 2*math.sin(ph), 1, f == 5, Q['menthe']); [R(im, x+(k*44 if k > 0 else -56), y-28+j*5, x+(56 if k > 0 else -44), y-27+j*5, Q['nuit']) for j in (0, 1)]
        F(im, [(x-4, y-29), (x+4, y-29), (x, y-24)], Q['rose']); F(im, [(x-14, y-21), (x+14, y-21), (x+8, y-13), (x-8, y-13)], Q['nuit']); [F(im, [(x+k-3, y-21), (x+k+3, y-21), (x+k, y-16)], '#ffffff') for k in (-8, 8)]
        R(im, x-24, y-6, x+24, y, Q['rose']); F(im, oct_(x, y+13, 16, 12), Q['nuit']); lettre(im, x, y+13, 'T t', Q['jaune']); o.append(im)
    return o
def ambiguous():
    """Deux têtes, deux types, un seul corps : f(int) ou f(double) ?"""
    o = []
    for f in range(N):
        im = toile(); ph = T2*f/N; s = math.sin(ph); x, y = 320, 236; ombre_sol(im, x, 303, 108)
        for k, C in ((-1, BLEU_), (1, ROUGE_)):
            for i in range(3): a = 3*math.sin(ph+i*2+(k > 0)); p = [(x+k*(30+i*8), y+14+i*6), (x+k*(72+i*10-i*i*6), y-2+i*14+a), (x+k*(92-i*16), 302)]; ligne(im, p, 6, Q['nuit']); ligne(im, p[:2], 3, C[1])
        corps = [(x-62, y+6), (x-48, y-34), (x, y-50), (x+48, y-34), (x+62, y+6), (x+42, y+44), (x, y+56), (x-42, y+44)]; m = masque(corps)
        for g, C in ((X < x, BLEU_), (X >= x, ROUGE_)): im[m & g] = hx(C[1]); im[m & g & (Y > y+16+abs(X-x)*.2)] = hx(C[2]); im[m & g & (Y+abs(X-x+(20 if C is BLEU_ else -20))*.6 < y-22)] = hx(C[0])
        R(im, x-1, y-50, x+2, y+56, Q['nuit']); lettre(im, x-26, y+2, 'f(', '#ffffff', 3, BLEU_[2]); lettre(im, x+26, y+2, ')', '#ffffff', 3, ROUGE_[2])
        for k, C, t in ((-1, BLEU_, 'int'), (1, ROUGE_, 'double')):
            h = 7*s*k; hx0, hy0 = x+k*58, y-88+h; ligne(im, courbe((x+k*22, y-36), (x+k*30, y-62), (hx0, hy0+14)), 17, C[2]); ligne(im, courbe((x+k*20, y-38), (x+k*27, y-62), (hx0-3, hy0+12)), 7, C[1])
            for d in (-1, 1): ligne(im, courbe((hx0+d*10, hy0-22), (hx0+d*15, hy0-42), (hx0+d*27+k*4, hy0-50+3*s)), 3, C[2]); F(im, oct_(hx0+d*27+k*4, hy0-51+3*s, 5), Q['jaune'])
            pave(im, [(hx0-38, hy0-6), (hx0-26, hy0-28), (hx0+26, hy0-28), (hx0+38, hy0-6), (hx0+28, hy0+22), (hx0, hy0+32), (hx0-28, hy0+22)], C, s=(.3, .7)); [oeil(im, hx0+d*14, hy0-6, 9, k*3, 0, f == (2 if k < 0 else 6)) for d in (-1, 1)]
            R(im, hx0-21, hy0+8, hx0+22, hy0+22, Q['nuit']); lettre(im, hx0, hy0+15, t, Q['creme'])
        if f % 4 < 3: lettre(im, x, y-104-abs(4*s), '?', Q['jaune'], 4, Q['nuit'])
        o.append(im)
    return o
def norecurse():
    """Un œil dans un œil dans un œil : on tombe dedans sans jamais toucher le fond."""
    o = []; ra = .4; J = [Q['menthe'], '#38c49c', '#0c6a70']
    am = lambda x, y, r: forme((x-r*1.25, y), (x-r*.7, y-r*.62), (x, y-r*.86), (x+r*.7, y-r*.62), (x+r*1.25, y), (x+r*.7, y+r*.62), (x, y+r*.86), (x-r*.7, y+r*.62))
    for f in range(N):
        im = toile(); ph = T2*f/N; x, y = 320, 164+3*math.sin(ph); ombre_sol(im, x, 304, 62)
        for i in range(7): u = x-42+i*14; p = courbe((u, y+56), (u+8*math.sin(ph+i), y+86), (u-9*math.sin(ph+i*.9), y+112), (u+7*math.sin(ph+i*1.3), y+128+(i % 3)*8)); ligne(im, p, 8, J[2]); ligne(im, p[:len(p)//2], 4, J[1])
        for i in range(11): a = math.pi*(1.06+.88*i/10); c, s = math.cos(a), math.sin(a); r1 = 104+4*math.sin(ph+i); F(im, [(x+c*80-s*7, y+s*62+c*7), (x+c*r1*1.12, y+s*r1), (x+c*80+s*7, y+s*62-c*7)], Q['rose'] if i % 2 else Q['saumon'])
        pave(im, oct_(x, y, 98, 74), J, s=(.3, .7)); touches(im, masque(oct_(x, y, 92, 68)), J[2], 22, 3, (3, 8)); trou = masque(am(x, y, 68)); im[trou] = hx(Q['nuit'])
        for k in range(-1, 6):
            r = 64*ra**(k-f/N)
            if r < 1.2: continue
            for g, c in ((am(x, y, r), Q['creme']), (rond(x, y, r*.68), Q['rose']), (rond(x, y, r*.6), Q['saumon'] if r < 40 else Q['rose']), (rond(x, y, r*.5), Q['nuit'])): m = mk(g) & trou; im[m] = hx(c)
            m = masque(rond(x-r*.34, y-r*.34, max(1, r*.09))) & trou; im[m] = hx('#ffffff')
        im[bord(trou, 2)] = hx(J[2]); n = 1+f % 4; t = 'f('*n; lettre(im, x, y+86, t, Q['jaune'], 1, Q['nuit']); o.append(im)
    return o
def bord(m, e=1): return m & ~nd.binary_erosion(m, iterations=e)
def stackoverflow():
    """Une pile de blocs, un par appel. Tous dorment en attendant leur retour ; seul celui du haut est réveillé."""
    o = []; cx = 190
    for f in range(N):
        im = toile(); ph = T2*f/N; dx = lambda i: (.5+i*.55)*math.sin(ph-i*.55)
        for i, (w, h) in enumerate(((112, 40), (98, 36), (88, 34), (78, 32))):
            y1 = 346-sum((40, 36, 34, 32)[:i]); y0 = y1-h; x = cx+dx(i)+(-6, 7, -5, 4)[i]; m = pave(im, [(x-w+5, y0), (x+w-5, y0), (x+w, y0+6), (x+w-4, y1), (x-w+4, y1), (x-w, y0+6)], PIERRE, d=(-.35, -.9), s=(.34, .84)); touches(im, m, PIERRE[2], 26, i, (3, 9)); R(im, x-w+6, y0, x+w-6, y0+3, PIERRE[0]); R(im, x-w+4, y1-3, x+w-4, y1, Q['prune'])
            for k in range(int(x-w+8), int(x+w-10), 7): R(im, k, y0-1, k+6, y0+2+int(5*abs(math.sin(k*.37+i))), Q['jade'] if (k+i) % 3 else MOUSSE)
            for k in (-1, 1): ex = x+k*20; R(im, ex-9, y0+h*.5, ex+9, y0+h*.5+3, Q['nuit']); R(im, ex-7, y0+h*.5+3, ex-5, y0+h*.5+5, Q['nuit']); R(im, ex+5, y0+h*.5+3, ex+7, y0+h*.5+5, Q['nuit'])
            g = 2+(math.sin(ph+i) > 0)*2; F(im, oct_(x, y0+h*.72, 4, g), Q['nuit']); e_ = 28 if i == 0 else 0; R(im, x-w+12+e_, y0+h*.36, x-w+45+e_, y0+h*.36+15, Q['nuit']); lettre(im, x-w+29+e_, y0+h*.36+7, f'f({i+1})', Q['jaune'])
        # bras : deux chaînes de blocs jusqu'au sol
        for k in (-1, 1):
            q = 3*math.sin(ph+(k > 0)*2); 
            for a, b, r in ((86, 212, 17), (112, 238+q*.4, 16), (122, 268+q*.7, 17)): m = pave(im, oct_(cx+k*a, b, r), PIERRE if k < 0 else PIERRE[1:]+[Q['nuit']])
            fx, fy = cx+k*118, 316+max(0, q); m = pave(im, [(fx-30, fy-20), (fx-20, fy-32), (fx+20, fy-32), (fx+30, fy-20), (fx+28, 352), (fx-28, 352)], PIERRE, s=(.3, .74)); touches(im, m, PIERRE[2], 12, k+4, (3, 8)); [R(im, fx-18+j*13, fy-2, fx-16+j*13, 352, Q['nuit']) for j in range(4)]; R(im, fx-20, fy-33, fx+16, fy-29, Q['jade']); R(im, fx-14, fy-29, fx-2, fy-26, MOUSSE)
        # la tête : l'appel en cours
        x, y = cx+dx(5)*1.1, 146; T = lambda p, s=1: [(x+s*a, y+b) for a, b in p]
        for s in (-1, 1): F(im, T([(48,-26),(88,-40),(100,-78),(76,-60),(42,-48)], s), Q['saumon'] if s < 0 else Q['rose']); F(im, T([(88,-40),(100,-78),(84,-62),(70,-36)], s), Q['peche'] if s < 0 else Q['bord'])
        m = pave(im, T([(-66,-40),(-50,-58),(50,-58),(66,-40),(70,30),(54,54),(-54,54),(-70,30)]), PIERRE, s=(.3, .7)); touches(im, m, PIERRE[2], 34, 9, (3, 9)); touches(im, m, PIERRE[0], 14, 5, (3, 7))
        for k in range(-52, 52, 7): R(im, x+k, y-60, x+k+6, y-54+int(6*abs(math.sin(k*.31))), Q['jade'] if k % 3 else MOUSSE)
        for s in (-1, 1):
            F(im, T([(8,-20),(52,-34),(56,-6),(38,4),(14,0)], s), Q['nuit']); F(im, T([(15,-14),(49,-25),(50,-9),(36,-2),(18,-4)], s), Q['jaune']); F(im, T([(20,-12),(45,-20),(46,-14),(24,-8)], s), Q['creme']); F(im, T([(30,-19),(37,-21),(36,-3),(31,-3)], s), Q['nuit']); F(im, T([(4,-24),(56,-42),(60,-30),(8,-14)], s), Q['prune'])
        g = 4+3*math.sin(ph); F(im, T([(-44,14),(44,14),(38,36+g),(-38,36+g)]), Q['nuit']); F(im, T([(-26,30+g),(26,30+g),(20,36+g),(-20,36+g)]), Q['rose'])
        for k in range(-36, 37, 12): F(im, T([(k-5,14),(k+5,14),(k+3,25),(k-3,25)]), Q['creme'] if k < 6 else Q['peche']); F(im, T([(k-4,36+g),(k+4,36+g),(k,28+g)]), Q['creme'] if k < 6 else Q['peche'])
        n = 9994+f if f < 6 else 9999; R(im, x-32, y-54, x+33, y-37, Q['nuit']); lettre(im, x, y-45, f'f({n})', Q['jaune'] if f < 6 else Q['saumon'])
        # un arbre a poussé dessus ; au-delà, la pile crève le plafond
        R(im, x+16, y-80, x+20, y-58, Q['bord']); [R(im, x+18+a, y-84+b, x+18+a+l, y-84+b+7, c) for a, b, l, c in ((-14,0,22,Q['rose']),(-8,-7,20,Q['rose']),(-16,-1,14,Q['saumon']),(-8,-8,12,Q['saumon']),(2,-3,14,Q['rose']))]
        for k in range(3): yy = (y-60+((f*9+k*29) % 72)); xx = x+(-74, 78, -60)[k]; F(im, [(xx-3, yy-3), (xx+4, yy-2), (xx+3, yy+4), (xx-4, yy+3)], PIERRE[k % 2])
        # butte de mousse : le héros se tient là
        m = masque([(52, 361), (80, 346), (150, 338), (230, 338), (300, 346), (330, 361)]); im[m] = hx(Q['jade']); touches(im, m, MOUSSE, 40, 1, (3, 9)); touches(im, m, Q['sapin'], 40, 2, (3, 9)); o.append(im)
    return o
# ---- carte
def m2_arbre(v):
    im = toile(); q = random.Random(v+21); x, y = 300, 240; R(im, x-9, y-1, x+10, y+2, Q['fond']); R(im, x-3, y-16, x+3, y, Q['prune']); R(im, x-3, y-16, x-1, y, Q['bord'])
    a, b = ((Q['rose'], Q['saumon']), (Q['bord'], Q['rose']), (Q['saumon'], Q['peche']))[v]
    for i in range(9): u, w = x+q.randint(-17, 4), y-18-q.randint(0, 19); l, h = q.randint(10, 16), q.randint(6, 11); R(im, u, w, u+l, w+h, a); R(im, u, w, u+l-3, w+3, b)
    return [im]
def m2_champi(): im = toile(); [(R(im, 300+a, 232+b, 303+a, 238+b, Q['creme']), F(im, [(296+a, 233+b), (298+a, 228+b), (305+a, 228+b), (307+a, 233+b)], c), R(im, 299+a, 229+b, 301+a, 231+b, Q['creme'])) for a, b, c in ((0,0,Q['menthe']),(8,3,Q['jaune']))]; return [im]
def m_boss2():
    o = []
    for f in range(4):
        im = toile(); x, y = 300, 240; s = (0, 1, 0, -1)[f]
        for i, (w, h) in enumerate(((25, 13), (21, 12), (18, 11))): yy = y-sum((13, 12, 11)[:i]); a = x+s*(i % 2*2-1)*.5*i; pave(im, [(a-w, yy-h), (a+w, yy-h), (a+w, yy), (a-w, yy)], PIERRE, d=(-.4, -.9)); R(im, a-w, yy-h, a+w-4, yy-h+2, Q['jade']); R(im, a-8, yy-6, a-3, yy-5, Q['nuit']); R(im, a+3, yy-6, a+8, yy-5, Q['nuit'])
        a = x+s; yy = y-36; [F(im, [(a+k*14, yy-22), (a+k*28, yy-38), (a+k*22, yy-16)], Q['saumon']) for k in (-1, 1)]; pave(im, [(a-20, yy-26), (a+20, yy-26), (a+22, yy), (a-22, yy)], PIERRE); R(im, a-20, yy-28, a+16, yy-24, Q['jade'])
        for k in (-1, 1): F(im, [(a+k*3, yy-14), (a+k*15, yy-19), (a+k*15, yy-11), (a+k*5, yy-10)], Q['jaune']); R(im, a+k*9-1, yy-17, a+k*9+1, yy-11, Q['nuit'])
        R(im, a-10, yy-7, a+11, yy-2, Q['nuit']); [R(im, a+k, yy-7, a+k+3, yy-4, Q['creme']) for k in (-8, -2, 4)]; o.append(im)
    return o
# ---- décor de combat
def tronc(im, x, w, c, haut=0, bas=262, s=0):
    q = random.Random(s); m = masque([(x-w*.5, haut), (x+w*.5, haut), (x+w*.52, bas-34), (x+w*.95, bas), (x+w*.2, bas-7), (x-w*.25, bas+2), (x-w*.9, bas), (x-w*.52, bas-34)]); im[m] = hx(c[1]); im[m & (X < x-w*.18)] = hx(c[0]); im[m & (X > x+w*.22)] = hx(c[2]); touches(im, m, c[2], int(w*1.4), s, (2, max(3, int(w*.35)))); touches(im, m, c[0], int(w*.5), s+1, (2, max(3, int(w*.25)))); return m
def d_foret():
    im = np.zeros((H, W, 3)); r = random.Random(8); C = ['#a83068', '#dc5474', '#ff8c78', '#ffb888', '#ffe4ac']; B = [0, 46, 92, 140, 190, H]
    for i, c in enumerate(C): R(im, 0, B[i], W, B[i+1], c)
    for i in range(4):
        for _ in range(46): x = r.randrange(W); l = r.randint(8, 44); k = r.choice([-1, 1])*r.randint(1, 6); y0 = B[i+1]; R(im, x, min(y0, y0+k), x+l, max(y0, y0+k), C[i] if k > 0 else C[i+1])
    d = np.hypot(X-322, Y-170); im[d < 64] = hx('#fff2cc'); im[(d < 64) & (np.hypot(X-330, Y-176) > 64)] = hx('#ffffff')
    for i in range(24): x = 8+i*27+r.randint(-7, 7); w = r.randint(5, 10); R(im, x, 0, x+w, 236, '#f0788a' if i % 2 else '#e4648a')
    for x, w in ((60,16),(140,13),(232,15),(392,17),(470,14),(560,18)): tronc(im, x, w, ('#d04c80','#b03470','#8a2866'), 0, 240, x)
    sol = Y > 236-(bruit(W,1,(70,1),6)[0]*10); im[sol] = hx(Q['jade']); touches(im, sol & (Y < 268), Q['menthe'], 420, 5, (3, 14)); touches(im, sol, Q['sapin'], 760, 6, (3, 16)); touches(im, sol, Q['menthe'], 260, 8, (2, 8))
    m = masque([(330,300),(420,262),(560,256),(640,272),(640,361),(300,361)]); im[m] = hx(Q['sapin']); touches(im, m, Q['fond'], 420, 9, (3, 16)); touches(im, m, Q['jade'], 160, 10, (3, 12))
    # rais du couchant posés au sol
    for a, b, w in ((250,150,26),(330,330,34),(400,500,24)): m = masque([(a-w*.4,246),(a+w*.4,246),(b+w,350),(b-w,350)]) & sol; touches(im, m, '#ffe4ac', 90, a, (4, 16))
    for i in range(9): t = i/8; y = 262+t*t*96; w = 10+t*48; x = 176+16*math.sin(t*3+1); F(im, [(x-w,y),(x+w*.8,y-1),(x+w,y+3+t*7),(x-w*1.1,y+4+t*7)], Q['peche'] if i % 2 == 0 else Q['creme'])
    # chaque arbre est une fonction : une porte allumée entre deux accolades
    for x, w, s in ((14,46,3),(336,40,4),(520,58,5),(634,44,6)):
        tronc(im, x, w, (Q['bord'],Q['prune'],'#30123c'), 0, 286, s)
        if x in (336, 520): R(im, x-8, 246, x+8, 275, Q['nuit']); F(im, [(x-8,247),(x,238),(x+8,247)], Q['nuit']); R(im, x-6, 249, x+6, 275, Q['jaune']); R(im, x, 249, x+6, 275, '#ff9c4a'); lettre(im, x-15, 260, '{', Q['peche'], 1); lettre(im, x+16, 260, '}', Q['peche'], 1)
    for x, y, h in ((58,300,9),(70,306,6),(300,296,7),(376,300,10),(390,306,6),(480,300,8),(588,304,9)): R(im, x-2, y-h, x+2, y, Q['creme']); F(im, [(x-h*.9,y-h+1),(x-h*.5,y-h*1.7),(x+h*.5,y-h*1.7),(x+h*.9,y-h+1)], '#7cf4d8'); R(im, x-2, y-h*1.5, x+1, y-h*1.5+2, '#ffffff')
    def bosquet(x, y, n, s, c, c2):
        q = random.Random(s)
        for i in range(n): a = x+q.randint(-34, 34); b = y+q.randint(-26, 14); l, h = q.randint(12, 28), q.randint(8, 20); R(im, a, b, a+l, b+h, c); R(im, a, b, a+l-q.randint(3,10), b+2, c2)
    bosquet(-6,346,30,1,Q['bord'],Q['rose']); bosquet(-16,360,30,2,Q['nuit'],Q['prune']); bosquet(372,358,28,3,Q['bord'],Q['rose']); bosquet(450,370,34,5,Q['nuit'],Q['prune']); bosquet(570,366,36,6,Q['nuit'],Q['prune']); bosquet(644,350,30,7,Q['nuit'],Q['prune']); return [im]
def d_feuillage():
    im = toile(); q = random.Random(3)
    for lay, (n, hh, c, c2) in enumerate(((150, 58, Q['bord'], Q['rose']), (120, 44, Q['rose'], Q['saumon']), (80, 26, Q['prune'], Q['bord']))):
        for i in range(n): x = q.randint(-10, W); lim = hh*(.55+.45*math.sin(x*.021+lay*1.7)); y = q.uniform(-10, max(2, lim)); l, h = q.randint(14, 34), q.randint(7, 15); R(im, x, y, x+l, y+h, c); R(im, x, y, x+l-q.randint(3, 12), y+3, c2)
    im[:3][np.isnan(im[:3])] = hx(Q['prune'])[0]; im[:3] = hx(Q['prune']); return [im]
G = dict(shadow=(shadow,7,0), copycat=(copycat,7,0), ambiguous=(ambiguous,7,0), norecurse=(norecurse,8,0), stackoverflow=(stackoverflow,7,0))
G.update({'m2-arbre0':(lambda:m2_arbre(0),1,0),'m2-arbre1':(lambda:m2_arbre(1),1,0),'m2-arbre2':(lambda:m2_arbre(2),1,0),'m2-champi':(m2_champi,1,0),'m-boss2':(m_boss2,4,0),'d2-foret':(d_foret,1,0),'d2-feuillage':(d_feuillage,1,0)})
CADRE = {'d2-foret':(0,W,0,H), 'd2-feuillage':(0,W,0,90), 'stackoverflow':(42,338,57,360)}
