"""Zone 2 : les Moulins des Conditions. Blé mûr, vent d'après-midi."""
from outils_js import *
def girouette(i, n=18):
    """Girouette Égal-Égal : avec ==, elle tourne et trouve "0" et 0 pareils ; avec ===, elle se bloque."""
    s = T(); t = i % n; so = 300; cx = 160; strict = t >= 10; s.ombre(cx, 46, 5, so+2, NOIR, .45)
    s.p([(cx-34,so),(cx-22,so-22),(cx+22,so-22),(cx+34,so)], '#a87c50', '#7c5840', '#d0a878', 4, 2); s.r(cx-5, 196, cx+5, so-22, '#8c9cac', 2); s.rect(cx+2, 196, cx+5, so-22, '#5c6880')
    a = 0 if strict else math.sin(T2*t/10); k = math.cos(T2*t/10) if not strict else 1; k = k if abs(k) > .25 else .25
    s.l([(cx-76, 226), (cx+76, 226)], 5, '#5c6880', 2); s.l([(cx-76, 224.5), (cx+76, 224.5)], 1.5, '#c4d0d4'); s.r(cx-28 if not strict else cx-34, 212, cx+28 if not strict else cx+34, 240, '#e04c60' if strict else '#f0c848', 2); s.lettre(cx, 226, '===' if strict else '==', '#fff4dc' if strict else NOIR, 2)
    dy = 0 if strict else a*8
    for g, tx, q in ((-1, '"0"', 't'), (1, '0', 'n')): s.l([(cx+g*72, 226), (cx+g*72, 246+g*dy)], 1.4, NOIR); tuile(s, cx+g*72, 262+g*dy, tx, q)
    q = lambda *p: [(cx+x*k, 194+y) for x, y in p]
    s.p(forme(*q((-26,-20),(-58,-58),(-78,-46),(-70,-30),(-84,-24),(-68,-10),(-40,0))), '#3c8c88', '#286468', '#6cc4b0', 4, 2); [s.l(q((-34, -14+e*3), (-66, -40+e*14)), 1.6, '#286468') for e in range(3)]
    s.p(forme(*q((-38,-14),(-14,-34),(8,-60),(22,-94),(44,-86),(44,-50),(30,-14),(2,2),(-26,0))), '#d8a040', '#a87028', '#f8d078', 6, 3); s.p(forme(*q((-26,-16),(-4,-34),(18,-26),(2,-8),(-18,-4))), '#b87c30', '#8c5820', '#e0a850', 3, 1)
    s.p(q((20,-92),(16,-112),(26,-104),(32,-118),(38,-104),(48,-110),(46,-88)), '#e04c60', '#a83048', '#ff8c98', 3, 2); s.p(forme(*q((38,-76),(46,-62),(38,-50),(32,-64))), '#e04c60', '#a83048', None, 2, 1); s.p(q((46,-88),(68,-78),(46,-74)), '#f0a828', '#c87810', None, 2, 1)
    e = q((35, -82))[0]; s.oeil(*e, 6.5, 1.5, 0, t == 9, noir=NOIR); s.l(q((26, -92), (44, -86)), 3, NOIR); s.r(cx-9, 192, cx+9, 199, '#5c6880', 2)
    if strict: t > 11 and etiq(s, cx+62, 184, 'false', '#e04c60', '#fff4dc')
    elif t > 2: etiq(s, cx+66, 184, 'true', '#8cc860')
    if t in (10, 11): eclat(s, cx, 208, 13, '#fffbe8', '#f0c848')
    return s
FAUX = (('0', 'n'), ('""', 't'), ('null', 'u'), ('"0"', 't'))
def brume(i, n=24):
    """Brume Falsy : 0, "" et null se dissolvent en elle ; "0" est un texte plein, il ressort."""
    s = T(); t = i % n; k, r = t//6, t % 6; u = math.sin(T2*i/n*2)*3; so = 300; cx, cy = 150, 210+u; s.ombre(cx, 70, 5, so+2, NOIR, .3); dur = k == 3
    for j, (dy, w, c) in enumerate(((78, 92, '#98a8c4'), (62, 84, '#a8b8d0'))): dx = math.sin(T2*i/n*2+j*2)*7; s.p(forme((cx-w+dx,cy+dy),(cx-w*.5+dx,cy+dy-14),(cx+dx,cy+dy-9),(cx+w*.5+dx,cy+dy-15),(cx+w+dx,cy+dy),(cx+w*.4+dx,cy+dy+9),(cx-w*.4+dx,cy+dy+8)), c, None, '#d0dcec', 2, 2, 1)
    s.p(forme((cx-70,cy+58),(cx-74,cy+4),(cx-52,cy-46),(cx-10,cy-66),(cx+34,cy-54),(cx+64,cy-12),(cx+66,cy+58),(cx+44,cy+46),(cx+20,cy+62),(cx-6,cy+48),(cx-30,cy+63),(cx-50,cy+48)), '#b8c8e0', '#8c9cc0', '#e0ecf8', 9, 3); [s.l(courbe((cx-50+q*8, cy-14+q*20), (cx-30+q*8, cy-19+q*20), (cx-8+q*6, cy-13+q*20)), 2, '#98a8c8') for q in range(3)]
    yeux(s, cx+10, cy-20, 19, 10, 4, 1 if r < 4 else 3, t == 11, '#ffffff'); [s.plat(rond(cx+10+g*36, cy-3, 7, 4), '#ff9cbc') for g in (-1, 1)]; bouche(s, cx+14, cy+10, 11, 8 if r in (2, 3) else 0)
    v, g = FAUX[k]; o = T(); x = 262-min(r, 3)*(22 if not dur else 14); y = cy+4
    if dur and r > 3: x = 220+(r-3)*16; y -= (r-3)*6
    tuile(o, x, y, v, g); fond_dans(s, o, 1 if dur or r < 3 else (.55, .3, .1)[r-3])
    if r >= 3: etiq(s, 246, cy-34, 'true' if dur else 'false', '#8cc860' if dur else '#e04c60', NOIR if dur else '#fff4dc')
    return s
def nullish(i, n=20):
    """Ballon Nullish : 0 ?? 10 donne 0, il tient bon ; null ?? 10, il se dégonfle et sort 10."""
    s = T(); t = i % n; nul = t >= 10; r = t % 10; so = 300; q = (max(0, min(1, (r-3)/3)) if r < 8 else max(0, 1-(r-7)/2)) if nul else 0; cx, cy = 150, 186+q*44+math.sin(T2*i/n*2)*2; k = 1-q*.42; s.ombre(cx, 46, 5, so+2, NOIR, .35)
    s.l(courbe((cx, cy+66*k), (cx+8, cy+80), (cx-4, so-18)), 1.8, NOIR); s.r(cx-26, so-18, cx+18, so, '#c89458', 2); s.rect(cx-26, so-18, cx+18, so-15, '#e8c084')
    z = lambda *p: [(cx+x*(1+q*.12), cy+y*k) for x, y in p]; s.p(forme(*z((-58,-8),(-46,-52),(0,-74),(46,-52),(58,-8),(38,38),(0,60),(-38,38))), '#5ab8a0', '#388474', '#94e4c4', 9, 3); s.p(z((-7,58),(7,58),(11,70),(-11,70)), '#5ab8a0', '#388474', None, 2, 2); s.p(forme(*z((-40,-30),(-26,-54),(-10,-58),(-24,-34))), '#c8f8e0', None, None, 1, 1, 0)
    if q > .4: [s.l([(cx+a, cy+b*k), (cx+a+9, cy+b*k+5)], 1.8, '#388474') for a, b in ((-40, 10), (24, 16), (-14, 40), (18, -44))]
    yeux(s, cx, cy-14*k, 20, 10, 5 if r < 4 else 0, 2, t in (4, 14), fache=0); bouche(s, cx, cy+10*k, 9, 7 if q > .3 else 0); s.r(int(cx-17), int(cy+20*k), int(cx+17), int(cy+20*k+22), '#f0e4c8', 2); s.lettre(cx, cy+20*k+12, "??", '#c04058', 2)
    x = 250-min(r, 3)*8; tuile(s, x, 196, 'null' if nul else '0', 'u' if nul else 'n')
    if nul and r >= 5: tuile(s, 228+min(r-5, 2)*10, 246+(r % 2), '10', 't'); 
    if not nul and r >= 5: tuile(s, 248, 246, '0', 'n'); s.l([(226, 236), (232, 243), (242, 226)], 3, '#508c3c', 1)
    if q > .1 and q < .9: [s.plat(rond(cx+34+j*9, cy+68*k+j*3, 6-j), '#d8f4e8') for j in range(3)]
    return s
def tourbillon(i, n=16):
    """Tourbillon Infini : while (i < 3) sans i++. Le compteur de tours s'affole, i ne bouge pas."""
    s = T(); t = i % n; ph = T2*i/n; so = 300; cx = 156; s.ombre(cx, 44, 5, so+2, NOIR, .4); L = [(so-8-j*19, 13+j*8.2, math.sin(ph*2-j*.55)*(4+j*.9)) for j in range(10)]
    for j, (y, w, dx) in enumerate(L):
        c = ('#7ca8cc', '#98c0dc')[j % 2]; s.p(rond(cx+dx, y, w, 12+j*.5), c, '#5c84ac', '#d0e8f4', 3, 2, 2 if j in (0, 9) else 1); a = ph*2+j*1.3
        for q in range(2): b = a+q*math.pi; (math.sin(b) > -.2) and s.l([(cx+dx+math.cos(b+e)*w*.82, y+math.sin(b+e)*8) for e in (0, .3, .6)], 2.4, '#f0f8fc')
    y, w, dx = L[7]; yeux(s, cx+dx, y-5, 24, 12, math.cos(ph*2)*5, math.sin(ph*2)*5, False, '#ffffff', 2); bouche(s, cx+dx, y+17, 14, 9)
    for k in range(6):
        a = ph*2+k*T2/6; R0 = 60+k*6; y1 = 260-k*26; x1 = cx+math.cos(a)*R0
        if math.sin(a) > -.3: s.p([(x1-6, y1), (x1, y1-4), (x1+6, y1), (x1, y1+4)], '#e8b83c', '#b07c28', None, 1, 1, 1)
    etiq(s, 252, 250, 'i = 0', '#f0c848', NOIR); etiq(s, 252, 222, 'i < 3', '#8cc860', NOIR); etiq(s, 252, 194, 'tour '+str(97+t), '#f0ece0', '#6c6078'); return s
def moulin_boss(i, n=16):
    """Moulin Fallthrough : le grain entre au case 1 et, sans break, dégringole dans tous les autres."""
    s = M(); t = i % n; cx, so = 160, 318; hy = 146; a0 = math.pi/2*i/n+.35; s.ombre(cx, 100, 6, so+2, '#08081c', .7); BR = pal('4c1c08 8c3c0c cc7020 f4b048 ffe8a8')
    for k in range(4):
        b = a0+k*math.pi/2; c, d = math.cos(b), math.sin(b); f = lambda q, e: (cx+c*q-d*e, hy+d*q+c*e)
        s.v([f(20,-3), f(106,-6), f(106,30), f(28,18)], ROUGE if k % 2 else pal('8c7c6c b8a48c dcccb0 f8f0dc ffffff'), 10); [s.l([f(q, -2), f(q, 28)], 1.6, '#3c0828' if k % 2 else '#8c7c6c') for q in (48, 70, 92)]; s.v(tb([f(0, 0), f(110, 0)], 8), OR, 4)
    s.v([(cx-46,so-2),(cx-54,so-40),(cx-36,122),(cx-26,82),(cx+26,82),(cx+36,122),(cx+54,so-40),(cx+46,so-2)], ACIER, 26); s.v([(cx-64,so),(cx-56,so-22),(cx+56,so-22),(cx+64,so)], BR, 10); s.v([(cx-40,90),(cx-26,62),(cx,44),(cx+26,62),(cx+40,90)], ROUGE, 14); s.v([(cx-42,88),(cx+42,88),(cx+40,98),(cx-40,98)], OR, 5); [s.rivet(cx+g*(33+q*3), 112+q*38, 2.5) for g in (-1, 1) for q in range(4)]
    # visage : le moyeu sert de nez
    for g in (-1, 1): x = cx+g*20; s.plat(rond(x, 118, 13), NB); s.plat(rond(x, 118, 11), '#ffe24c' if t != 13 else '#a04c08'); s.plat(rond(x+g*-2, 120, 4.5), NB); s.plat([(cx+g*6, 116), (cx+g*36, 100), (cx+g*36, 108), (cx+g*6, 122)], NB)
    s.v(rond(cx, hy, 15), OR, 9); s.v(rond(cx, hy, 7), ROUGE, 5)
    h = 7+(4 if t % 8 < 4 else 0); s.plat([(cx-24,168),(cx+24,168),(cx+18,168+h+5),(cx-18,168+h+5)], NB); [s.plat([(x-3,169),(x+3,169),(x,175)], '#e0f0ff') for x in range(cx-18, cx+20, 9)]
    # les cases en escalier, sans break entre elles
    p = t/n*5
    for k, x in enumerate((-14, 14, -14)):
        y = 200+k*30; on = p > k+.7; s.v(rect(cx+x-29, y, cx+x+29, y+20), OR, 5); s.r(cx+x-25, y+4, cx+x+25, y+16, '#7c0c34' if on and k else '#0c3028', 1, NB); s.lettre(cx+x, y+10, f'case {k+1}', '#ffa880' if on and k else '#7cffb0', 1)
    if p < 4.4: k = int(min(3, p)); f = p-k; x0, x1 = (30, -30, 30, -20)[k], (-30, 30, -20, -20)[k]; s.v(rond(cx+x0+(x1-x0)*f*.6, 192+k*30+f*f*22, 7), VERT_, 5)
    s.r(cx+58, 222, cx+104, 240, '#17142c', 1, '#ffc02c'); s.lettre(cx+81, 231, 'break', '#5e74a8', 1); s.l([(cx+60, 231), (cx+102, 231)], 2, '#f04438'); return s
BLE = ('#d8a83c', '#f0cc64', '#a87828')
def moulin_loin(im, x, y, k, a, c, o):
    F(im, [(x-9*k,y),(x-5*k,y-34*k),(x+5*k,y-34*k),(x+9*k,y)], c); F(im, [(x+1*k,y),(x+1*k,y-34*k),(x+5*k,y-34*k),(x+9*k,y)], o); F(im, [(x-7*k,y-33*k),(x,y-44*k),(x+7*k,y-33*k)], o)
    for q in range(4): b = a+q*math.pi/2; u, v = math.cos(b), math.sin(b); g = lambda p, e: (x+u*p*k-v*e*k, y-34*k+v*p*k+u*e*k); F(im, [g(4,0), g(26,0), g(26,7), g(6,5)], c); F(im, tube([g(0,0), g(26,0)], 1.5), o)
def decor(f, n):
    im = ciel('6ca4b4 7cb0b8 90bcb8 a8c8b4 c4d4ac dcdca4 f0e0a0'); ile_loin(im, 540, 150, 56, '#a8c4a4', '#98b898', 4); moulin_loin(im, 546, 146, .8, f*math.pi/2/n, '#a8c4a4', '#98b898')
    cu = ('#e4d8b8', '#c8c4a4', '#a8b498'); cumulus(im, 90, 236, 180, 110, 21, cu); cumulus(im, 330, 268, 220, 120, 24, cu); cumulus(im, 560, 280, 200, 90, 27, cu)
    # collines de blé
    for y, c, o, a in ((282, '#c8b45c', '#b8a04c', 13), (304, '#d8b448', '#c49c38', 9)): h = y-a*np.sin(np.arange(W)/70+y)-(bruit(W, 1, (30, 1), y, 2)[0]-.5)*10; m = Y > h[None]; im[m] = hx(c); im[m & (bruit(W, H, (20, 4), y+1, 2) > .56)] = hx(o)
    s = T(); so = 331; terrain(s, so, '#3c2c2c', ('#a8804c', '#98703c', '#b89058'), '#e0bc78', 6, 640, '#6c4830', '#48342c', '#8c5c3c')
    # grand moulin, à moitié sorti de l'écran
    s.p([(-30,so),(-18,186),(38,186),(54,so)], '#ecd8b0', '#c0a078', '#fff4d8', 12, 2, 1); [s.l([(x, y), (x+14, y)], 1.4, '#c0a078') for x, y in ((4, 214), (16, 244), (-2, 268), (24, 292))]; s.p([(-28,190),(8,146),(46,190)], '#d84c5c', '#a03048', '#f07c80', 8, 2, 1); s.r(2, 288, 26, so, '#6c4030'); s.r(8, 226, 22, 240, '#7cc8e0')
    for q in range(4): b = .5+f*math.pi/2/n+q*math.pi/2; u, v = math.cos(b), math.sin(b); g = lambda p, e: (10+u*p-v*e, 194+v*p+u*e); s.p([g(12,-1), g(84,-1), g(84,20), g(18,14)], '#f8f0dc', '#d0c0a0', None, 4, 1, 1); [s.l([g(p, 0), g(p, 19)], 1, '#a87c50') for p in (34, 50, 66)]; s.l([g(0, 0), g(88, 0)], 3, '#8c5834', 1)
    s.p(rond(10, 194, 7), '#f0c848', '#c88c20', None, 2, 1, 1)
    # panneau if / else, bottes de foin
    s.r(284, 268, 290, so, '#a87c50'); s.p([(262,258),(300,258),(308,267),(300,276),(262,276)], '#f0e4c8', '#c8b498', None, 2, 1, 1); s.lettre(282, 267, 'if', NOIR, 1); s.p([(312,280),(272,280),(264,289),(272,298),(312,298)], '#f0c848', '#c88c20', None, 2, 1, 1); s.lettre(290, 289, 'else', NOIR, 1)
    for x, w in ((232, 22), (262, 17)): s.p(rond(x, so-w*.8, w, w*.85), '#e0b04c', '#b08030', '#f8d880', 4, 2, 1); [s.l(rond(x, so-w*.8, w*k, w*.85*k), 1.2, '#b08030') for k in (.35, .65)]
    for x in range(-6, W, 7): v = math.sin(T2*f/n-x/60)*2; h = 9+(x*7 % 6); s.l([(x, so+2), (x+v, so-h)], 1.6, BLE[(x//7) % 3]) if x < 226 or x > 320 else None; (x < 226 or x > 320) and s.rect(int(x+v)-1, so-h-4, int(x+v)+2, so-h+2, BLE[1])
    s.sur(im); v = T(); [(v.l([(x, 362), (x+math.sin(T2*f/n-x/50)*3+3, 336-(x*5 % 9))], 3, '#8c6424'), v.p(rond(x+math.sin(T2*f/n-x/50)*3+3, 332-(x*5 % 9), 3, 7), '#b8882c', '#8c6424', None, 1, 1, 0)) for x in [*range(-4, 70, 9), *range(570, 644, 9)]]; v.sur(im); return im
def hall():
    so = 340; o = []; im0, s0 = salle(('#1c1420', '#2c1c24', '#34222a', '#281820', '#4c3034', '#6c4840'), rond_(168, 178, 148), '7c9cb0 a8b4a4 d4c890 f0d888 f8e4a0', ('#6c4030', '#3c2428', '#6c4030', '#a86c40', '#3c2428'), ('#6c4838', '#7c5440', '#5c3c34'), '#b8885c', 22, ('#f8ecc8', '#e0d0a0', '#c8b888'), False)
    for f in range(6):
        im = im0.copy(); s = M(); s.im, s.a = s0.im.copy(), s0.a.copy()
        for cx, cy, r, d, dn in ((470, 90, 62, 14, 1), (572, 176, 46, 11, -1), (430, 210, 36, 9, -1)): s.p(poly(B.roue(cx, cy, r, d, dn*f*T2/d/6, 9)), '#5c3c34', '#3c2428', '#8c5c40', 5, 2, 2, NB); s.p(rond(cx, cy, r*.62), '#2c1c24', None, None, 1, 1, 2, NB); [s.l([(cx, cy), (cx+math.cos(dn*f*T2/d/6+k*T2/5)*r*.8, cy+math.sin(dn*f*T2/d/6+k*T2/5)*r*.8)], 6, '#5c3c34', 1) for k in range(5)]; s.rivet(cx, cy, 7)
        for x in (34, 58, 290): s.p([(x-15,so),(x-17,so-26),(x-7,so-36),(x+7,so-36),(x+17,so-26),(x+15,so)], '#c8a878', '#94744c', '#e8d0a0', 3, 2, 1, NB); s.r(x-4, so-41, x+4, so-35, '#94744c', 1, NB)
        s.sur(im); o.append(im)
    return o
def garnir(im, m, s):
    def champ(s, x, y): I.ble(s, x-20, y-30, x+20, y)
    semer(s, m, 1, [(champ, 22, 3), (lambda s, x, y: I.maison(s, x, y, ('#d84c5c', '#a03048', '#f07c80')), 18, 1), (pancarte('if'), 12, 1), (arb('#c4902c', '#8c5c24', '#ecc458'), 9, 14)], 5, [(286, 150, 30), (398, 178, 26), (190, 160, 22)])
def m_moulin():
    o = []
    for f in range(6): s = T(); I.moulin(s, 320, 300, f*math.pi/12); o.append(s.image())
    return o
def mini(s, x, y, f, n):
    a = f*math.pi/2/n+.3; hy = y-42
    for k in range(4): b = a+k*math.pi/2; c, d = math.cos(b), math.sin(b); g = lambda q, e: (x+c*q-d*e, hy+d*q+c*e); s.p([g(6,-1), g(34,-2), g(34,9), g(9,6)], '#c41c34' if k % 2 else '#f8f0dc', '#7c0c34' if k % 2 else '#b8a48c', None, 2, 1, 1, NB); s.l([g(0,0), g(35,0)], 2, '#ffc02c')
    s.p([(x-15,y),(x-17,y-12),(x-10,y-52),(x+10,y-52),(x+17,y-12),(x+15,y)], '#5e74a8', '#3c4678', '#96b4d8', 4, 1, 1, NB); s.p([(x-13,y-50),(x,y-68),(x+13,y-50)], '#c41c34', '#7c0c34', '#f04438', 3, 1, 1, NB); s.p([(x-20,y),(x-17,y-8),(x+17,y-8),(x+20,y)], '#cc7020', '#8c3c0c', '#f4b048', 2, 1, 1, NB)
    for g in (-1, 1): s.plat(rond(x+g*6, y-46, 4), NB); s.plat(rond(x+g*6, y-46, 2.8), '#ffe24c')
    s.p(rond(x, hy+4, 4), '#ffc02c', '#e08810', None, 1, 1, 1, NB); s.rect(x-7, y-32, x+8, y-28, NB); [s.rect(x+q, y-32, x+q+2, y-30, '#ffffff') for q in (-5, -1, 3)]
    for k in range(3): s.rect(x-8+(k % 2)*4, y-25+k*6, x+4+(k % 2)*4, y-21+k*6, '#7cffb0' if (f+k) % 3 else '#0c3028')
G, CADRE = zone(2, dict(js_eqeq=(girouette, 18, 7), js_falsy=(brume, 24, 7), js_nullish=(nullish, 20, 6), js_loop=(tourbillon, 16, 10)), ('js_switch', moulin_boss, 16, 8), decor, hall, garnir, mini, coin_sol('#a8804c', '#6c4830', '#e0bc78', brins=('#d8a83c', '#f0cc64', '#a87828')), plus={'m-moulin': (m_moulin, 7, 0)})
