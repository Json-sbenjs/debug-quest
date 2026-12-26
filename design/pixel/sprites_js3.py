"""Zone 3 : les Ponts des Fonctions. Viaducs dans la brume, eau qui tombe dans le vide."""
from outils_js import *
def pigeon(i, n=20):
    """Pigeon Sans-Retour : il part avec 42, le perd en route, et rapporte undefined : il manque return."""
    s = T(); t = i % n; ret = t >= 10; r = t % 10; d = -1 if ret else 1; cx = 150+(r-4.5)*5*d; cy = 176+math.sin(T2*i/5)*4; s.ombre(cx, 44, 5, 302, NOIR, .3); q = lambda *p: [(cx+d*x, cy+y) for x, y in p]; h = (0, 1, 0, -1)[i % 4]
    s.p(forme(*q((4,-14),(-26,-34-h*34),(-58,-30-h*46),(-46,-8-h*18),(-18,6))), '#6c6484', '#4c4464', '#948cac', 4, 2)
    s.p(q((-40,2),(-92,-4),(-98,10),(-88,20),(-34,20)), '#7c7494', '#544c6c', '#a098b8', 4, 2); [s.l(q((-50, 5+e*6), (-88, 3+e*7)), 1.5, '#544c6c') for e in (0, 1)]
    s.p(forme(*q((-52,8),(-30,-22),(10,-28),(44,-18),(50,6),(26,28),(-20,32))), '#9c94b0', '#6c6484', '#c4bcd4', 7, 3); s.p(forme(*q((26,-20),(48,-14),(50,8),(34,20),(20,4))), '#8c6ca0', '#5c8c84', None, 5, 1, 0)
    s.p(forme(*q((6,-10),(-18,-22-h*46),(-54,-24-h*70),(-60,-6-h*46),(-34,10-h*8),(-6,14))), '#847c9c', '#5c5474', '#b0a8c4', 5, 3); [s.l(q((-14-e*12, -8-h*(20+e*6)), (-26-e*12, 2-h*(14+e*12))), 1.6, '#5c5474') for e in range(3)]
    s.p(forme(*q((34,-16),(34,-40),(54,-52),(74,-42),(76,-22),(58,-8))), '#9c94b0', '#6c6484', '#c4bcd4', 5, 3); e = q((60, -32))[0]; s.p(rond(*e, 8.5), '#ff9a5c', '#c05c34', None, 2, 1, 1); s.plat(rond(*e, 5), NOIR); s.rect(e[0]-2, e[1]-3, e[0], e[1]-1, '#ffffff'); s.l(q((48, -44), (70, -40)), 2.4, NOIR)
    s.p(q((74,-32),(96,-24),(74,-20)), '#e8b890', '#b87c60', None, 2, 1)
    s.p([(int(cx-16),int(cy-30)),(int(cx+4),int(cy-32)),(int(cx+6),int(cy-20)),(int(cx-14),int(cy-18))], '#a86434', '#7c4428', '#d09050', 2, 1)
    if not ret and r < 5: x, y = q((92, 4))[0]; s.l([(x, y-26), (x, y)], 1.4, NOIR); tuile(s, x, y+8, '42', 'n')
    elif not ret: x = 150+(4-4.5)*5+92+2*(r-5); y = 180+(r-4)**2*4.6; y < 292 and tuile(s, x, y, '42', 'n')
    else: x, y = q((92, 6))[0]; s.l([(x, y-28), (x, y)], 1.4, NOIR); trou(s, x, y+8, 13, 11); r > 1 and etiq(s, 214, 112, 'undefined', '#f0ece0', '#6c6078')
    etiq(s, 72, 268, 'return ?', '#e04c60', '#fff4dc') if ret else etiq(s, 72, 268, 'livre()', '#f0c848'); return s
def fleche(i, n=24):
    """Éclair Fléché : x => x * 2 rend 6 ; avec des accolades et sans return, il rend undefined."""
    s = T(); t = i % n; acc = t >= 12; r = t % 12; so = 300; dx = (0, 0, 0, -6, -10, 14, 18, 8, 4, 2, 0, 0)[r]; cx = 150+dx; cy = 196+math.sin(T2*i/12)*4; s.ombre(cx, 46, 5, so+2, NOIR, .35); q = tf(cx, cy)
    if r in (5, 6): [s.l([(cx-70-k*14, cy-20+k*16), (cx-104-k*8, cy-20+k*16)], 3, '#fff0a0') for k in range(3)]
    s.p(q((-74,16),(-34,-26),(-24,-4),(14,-40),(24,-18),(52,-34),(94,2),(48,42),(40,20),(6,44),(-4,24),(-46,42),(-40,18)), '#f8d048', '#d89c20', '#fff4a8', 7, 3); s.p(q((-50,14),(-30,-8),(-20,8),(12,-20),(22,-2),(46,-14),(66,2),(44,20),(34,4),(8,24),(-2,8),(-34,24)), '#fff4a8', None, None, 1, 1, 0)
    for g, x in ((-1, 14), (1, 44)): s.oeil(*q((x, -2))[0], 9.5, 3, 0, t == 9, noir=NOIR, blanc='#ffffff')
    s.l(q((4, -15), (22, -9)), 3, NOIR); s.l(q((38, -9), (54, -15)), 3, NOIR); s.l(courbe(*q((22, 14), (30, 18), (40, 13))), 3, NOIR)
    etiq(s, 150, 112, 'x => { x * 2 }' if acc else 'x => x * 2', '#2c2434', '#f8d048', 1, 5)
    if r < 5: tuile(s, 26+r*7, 200, '3', 'n')
    if r in (5, 6): eclat(s, cx+88, cy, 17, '#ffffff', '#f8d048')
    if r > 5:
        if acc: trou(s, 274, 200, 13, 13); etiq(s, 252, 240, 'undefined', '#e04c60', '#fff4dc')
        else: tuile(s, 256+min(r-6, 3)*6, 200, '6', 'n')
    return s
def nuee(i, n=16):
    """Nuée Masquante : son x = 2 passe devant le x = 1 du dehors, qui est toujours là, derrière."""
    s = T(); ph = T2*i/n; dx = math.sin(ph)*20; cx, cy = 150+dx, 186; s.ombre(cx, 66, 5, 302, NOIR, .35)
    # le vrai x, dehors, à demi caché
    s.l([(212, 262), (212, 298)], 4, '#a87c50', 1); tuile(s, 212, 248, 'x = 1', 'n')
    for k in range(34):
        a = ph*(1 if k % 2 else -1)+k*2.399; R0 = 70+(k*37 % 34); x, y = cx+math.cos(a)*R0*1.12, cy+math.sin(a)*R0*.72; b = 4 if (i+k) % 4 < 2 else -3; s.plat([(x-10, y-b), (x-2, y-2), (x, y+3), (x+2, y-2), (x+10, y-b), (x, y+6)], '#40405c' if k % 3 else '#5c5c80')
    s.p(forme((cx-78,cy+10),(cx-70,cy-28),(cx-34,cy-50),(cx+10,cy-54),(cx+54,cy-38),(cx+76,cy),(cx+62,cy+38),(cx+18,cy+52),(cx-34,cy+48),(cx-66,cy+36)), '#6c6c94', '#4c4c70', '#9494bc', 9, 3)
    for k in range(16): a = k*2.4; R0 = 14+k*3.3; x, y = cx+math.cos(a)*R0, cy+math.sin(a)*R0*.62; s.plat([(x-7, y-3), (x, y), (x+7, y-3), (x, y+3)], '#4c4c70' if k % 2 else '#8484ac')
    yeux(s, cx, cy-12, 24, 12, -dx*.2, 2, i % n == 11, '#b8f0f0', 3); s.l([(cx-24+k*8, cy+17+(5 if k % 2 else 0)) for k in range(7)], 3.4, NOIR)
    tuile(s, cx+62, cy+50, 'x = 2', 't'); etiq(s, cx-46, cy+66, '{ let x }', '#2c2434', '#7cdcd4', 1, 4); return s
def coucou(i, n=24):
    """Coucou Fermeture : à chaque appel, il ressort la même variable, bien gardée : 1, 2, 3."""
    s = T(); t = i % n; k = min(2, t//8); r = t % 8; so = 300; x = 142; s.ombre(x, 70, 6, so+2, NOIR, .45); ou = (0, .5, 1, 1, 1, 1, .5, 0)[r]
    for g, p in ((-1, 240), (1, 232)): y = p+math.sin(T2*i/n*3)*6*g; s.l([(x+g*22, 220), (x+g*22, y+26)], 1.4, NOIR); s.p(forme((x+g*22-7,y+30),(x+g*22,y+24),(x+g*22+7,y+30),(x+g*22+6,y+52),(x+g*22-6,y+52)), '#8c5834', '#5c3828', '#b87c4c', 3, 1)
    a = math.sin(T2*i/12)*.35; s.l([(x, 220), (x+math.sin(a)*52, 220+math.cos(a)*52)], 2, '#c88c20'); s.p(rond(x+math.sin(a)*56, 220+math.cos(a)*56, 9), '#f0c848', '#c88c20', '#fff0a0', 2, 2)
    s.r(x-58, 124, x+58, 230, '#c8984a', 3); s.rect(x+48, 124, x+58, 230, '#94683a'); [s.rect(x-58, y, x+58, y+1, '#94683a') for y in (150, 176, 202)]; s.rect(x-58, 124, x-54, 230, '#e8c080')
    s.p([(x-82,130),(x,60),(x+82,130),(x+70,140),(x,82),(x-70,140)], '#3c8c64', '#246048', '#6cc08c', 6, 3); [s.p(forme((x+g*62,136),(x+g*78,146),(x+g*72,162),(x+g*58,152)), '#5cb478', '#246048', None, 3, 1) for g in (-1, 1)]
    s.p(rond(x, 192, 32), '#f8f0dc', '#d0c0a0', None, 4, 2); [s.l([(x+math.cos(b)*25, 192+math.sin(b)*25), (x+math.cos(b)*29, 192+math.sin(b)*29)], 2, NOIR) for b in np.arange(12)*T2/12]
    for g in (-1, 1): s.oeil(x+g*12, 188, 8, 0, -2 if ou else 1, r == 7 and g, noir=NOIR, blanc='#ffffff')
    bouche(s, x, 204, 8, 5 if ou == 1 else 0)
    s.r(x-18, 98, x+18, 134, '#3c2430', 2)
    for g in (-1, 1): w = 17*(1-ou*.75); s.r(int(x+g*18-(w if g > 0 else 0)), 98, int(x+g*18+(w if g < 0 else 0)), 134, '#a86434', 1)
    if ou > .4:
        L = 62*ou; [s.l([(x+4+q*9, 120-(q % 2)*7), (x+13+q*9, 113+(q % 2)*7)], 2.4, '#8c9cac') for q in range(int(L/9))]; bx = x+L+4; s.p(forme((bx-16,118),(bx-8,102),(bx+10,98),(bx+20,110),(bx+12,126),(bx-6,128)), '#5ad8a0', '#30946c', '#a8f4cc', 4, 2); s.p([(bx+18,106),(bx+32,111),(bx+17,116)], '#f0a828', None, None, 1, 1); s.oeil(bx+9, 107, 4.5, 1, 0, noir=NOIR); tuile(s, bx+46, 134, f'n = {k+1}', 'n', 1)
    etiq(s, x, 48+math.sin(T2*i/12)*1.5, 'compte()', '#2c2434', '#f8d048', 1, 4); return s
def troll(i, n=20):
    """Troll du Hoisting : il hisse la déclaration tout en haut ; la valeur, elle, reste en bas."""
    s = M(); t = i % n; so = 318; cx = 128; u = math.sin(T2*i/n)*2; s.ombre(cx+6, 112, 6, so+2, '#08081c', .7); BR = pal('4c1c08 8c3c0c cc7020 f4b048 ffe8a8'); V = pal('08281c 145034 2c7c48 5cb05c b4e88c'); S_ = pal('141420 2c2c3c 4c5060 7c8490 b8c4c8')
    # la grue, plantée dans son dos
    s.v(tb([(196, 270), (196, 46)], 15), OR, 8); [s.l([(191, y), (201, y+14)], 2, '#5c2408') for y in range(56, 260, 18)]; s.v(tb([(186, 44), (296, 44)], 13), OR, 7); [s.l([(x, 40), (x+9, 48)], 2, '#5c2408') for x in range(206, 286, 14)]; s.v(rond(196, 44, 13), S_, 7); s.rivet(196, 44, 4); s.v(rond(272, 50, 12), BR, 6); s.rivet(272, 50, 3)
    p = min(1, t/10) if t < 15 else 1-(t-14)/6; p = p*p*(3-2*p); y = 252-p*150
    for q in range(62, int(y)-12, 7): s.plat(rond(272, q, 3, 4), NB); s.plat(rond(272, q, 1.5, 2.4), '#96b4d8')
    s.l(courbe((272, y-14), (280, y-8), (272, y-2)), 4, '#ffc02c', 1); s.v(rect(244, y, 300, y+24), ACIER, 6); s.r(248, int(y+5), 296, int(y+19), '#0c3028', 1, NB); s.lettre(272, y+12, 'var x', '#7cffb0', 1)
    s.v(rect(248, 288, 296, 314), ROUGE, 6); s.r(252, 293, 292, 309, '#3c0828', 1, NB); s.lettre(272, 301, 'x = 5', '#ffa880', 1)
    # jambes, torse, bras
    for g in (-1, 1): s.v([(cx+g*18,262),(cx+g*62,262),(cx+g*66,300),(cx+g*20,300)], S_, 14); s.v([(cx+g*12,so),(cx+g*14,296),(cx+g*62,294),(cx+g*74,so)], V, 11); [s.rivet(cx+g*(26+q*16), 308, 2.5) for q in range(3)]
    s.v(forme((cx-84,204+u),(cx-70,150+u),(cx,134+u),(cx+70,150+u),(cx+84,204+u),(cx+64,268),(cx-64,268)), V, 34); s.v(forme((cx-46,214),(cx,200),(cx+46,214),(cx+38,262),(cx-38,262)), S_, 16); s.v(rond(cx, 236, 17), OR, 6); s.plat(rond(cx, 236, 12), '#0c3028'); s.lettre(cx, 236, 'f', '#7cffb0', 2)
    for g in (-1, 1):
        s.v(rond(cx+g*80, 170+u, 25, 22), BR, 14); s.v(tb([(cx+g*86, 182+u), (cx+g*96, 234)], 27, 22), S_, 11); s.v(rond(cx+g*97, 236, 14), OR, 7); s.v(tb([(cx+g*97, 242), (cx+g*92, 288)], 27, 36), V, 13); s.v(forme((cx+g*70,284),(cx+g*92,274),(cx+g*116,286),(cx+g*114,310),(cx+g*72,312)), S_, 12); [s.l([(cx+g*(82+q*11), 296), (cx+g*(82+q*11), 311)], 2, NB) for q in range(3)]
    # tête enfoncée dans les épaules
    y = 128+u; [s.v([(cx+g*34,y-26),(cx+g*62,y-42),(cx+g*68,y-76),(cx+g*84,y-34),(cx+g*56,y-8)], OR, 9) for g in (-1, 1)]; s.v(forme((cx-56,y+4),(cx-46,y-34),(cx,y-50),(cx+46,y-34),(cx+56,y+4),(cx+44,y+22),(cx-44,y+22)), V, 24)
    s.v([(cx-50,y-14),(cx-8,y-6),(cx+8,y-6),(cx+50,y-14),(cx+48,y-28),(cx,y-22),(cx-48,y-28)], BR, 7); 
    for g in (-1, 1): s.plat(rond(cx+g*25, y-3, 11, 8), NB); (t != 12) and (s.plat(rond(cx+g*25, y-3, 8.5, 6), '#ffe24c'), s.plat(rond(cx+g*25+3, y-4, 3), NB))
    s.v(rond(cx, y+6, 13, 9), BR, 7); m = 4 if t in (8, 9, 10, 11) else 0; s.plat([(cx-40,y+15),(cx+40,y+15),(cx+36,y+30+m),(cx-36,y+30+m)], NB); s.v(forme((cx-54,y+22+m),(cx-30,y+30+m),(cx,y+27+m),(cx+30,y+30+m),(cx+54,y+22+m),(cx+42,y+48+m),(cx-42,y+48+m)), S_, 14); [s.v([(cx+x-6,y+30+m),(cx+x+6,y+30+m),(cx+x,y+8+m)], pal('8c94b4 c4d0e4 f0f8ff'), 4) for x in (-34, 34)]; [s.plat([(cx+x-4,y+15),(cx+x+4,y+15),(cx+x,y+23)], '#e0f0ff') for x in (-20, -7, 7, 20)]
    return s
def viaduc(im, y0, y1, c, o, pas, w, seed, f=None):
    m = (Y > y0) & (Y < y1)
    for x in range(-30, W+40, pas): m &= ~((np.abs(X-x) < w) & (Y > y0+16+w) | (np.hypot(X-x, Y-y0-16-w) < w))
    im[m] = hx(c); im[m & (((X+seed) % 24 < 1.1) & ((Y//8) % 2 == 0) | (Y % 8 < 1))] = hx(o); im[(Y > y0) & (Y < y0+4)] = hx(o)
def chute(im, x, y0, y1, w, f, n, c='#c8ecec', o='#8ccccc'): m = (np.abs(X-x) < w/2) & (Y > y0) & (Y < y1); im[m] = hx(o); im[m & (((Y-f*24/n+(X*5) % 17) % 24) < 11)] = hx(c)
def decor(f, n):
    im = ciel('4c8484 5c9890 70a89c 88b8a8 a4c8b4 c0d8c4 d8e8d4', 5); cu = ('#d8e8dc', '#b8d4c8', '#98c0b8'); cumulus(im, 470, 200, 220, 90, 31, cu); viaduc(im, 176, 400, '#90b8ac', '#7ca89c', 84, 30, 3); chute(im, 210, 178, 330, 9, f, n, '#d8ece0', '#b0d0c4')
    cumulus(im, 120, 292, 220, 70, 33, cu); viaduc(im, 236, 400, '#6c9c94', '#588880', 118, 44, 8); chute(im, 88, 240, 340, 14, f, n); chute(im, 442, 240, 340, 14, f, n); cumulus(im, 330, 330, 260, 50, 36, cu)
    s = T(); so = 331; s.im[so:so+16, :] = hx('#5c6c74'); s.a[so:so+16, :] = 1; r = rd(3); x = -6
    while x < W: w = r.randint(18, 34); s.r(x, so, x+w, so+11, r.choice(('#8c9c98', '#7c8c8c', '#98a8a0'))); s.rect(x, so, x+w, so+2, '#c0ccbc'); x += w
    for x in range(-40, W, 92): s.p(tube_arc(x+46, 364, 38, 14), '#6c7c80', '#4c5c64', '#98a8a0', 2, 1, 1)
    # portique de pierre : l'entrée de la fonction
    for x in (0, 58): s.r(x, 214, x+18, so, '#8c9c98'); s.rect(x+12, 214, x+18, so, '#64747c'); s.rect(x, 214, x+3, so, '#c0ccbc'); [s.rect(x, y, x+18, y+1, NOIR) for y in range(234, so, 20)]
    s.p([(-10,214),(-4,192),(80,192),(88,214)], '#8c9c98', '#64747c', '#c0ccbc', 5, 2, 1); etiq(s, 38, 203, 'vol()', '#f0e4c8'); s.p([(18,214),(58,214),(58,232),(38,222),(18,232)], '#7c8c8c', None, None, 2, 1, 1)
    # pont de corde, parapet et lanternes
    for x in (110, 226, 342, 458, 574): s.r(x, 288, x+7, so, '#a87c50'); s.rect(x+5, 288, x+7, so, '#7c5840'); s.r(x-1, 283, x+8, 288, '#7c5840')
    for a, b in zip((110, 226, 342, 458), (226, 342, 458, 574)): [s.l(courbe((a+3, y), ((a+b)/2+3, y+15+math.sin(T2*f/n+a)*1.2), (b+3, y)), 2, '#d8b880', 1) for y in (292, 308)]
    for x in (228, 460): s.l([(x, 283), (x, 262)], 2, '#7c5840', 1); s.r(x-7, 246, x+7, 262, '#f8d048' if (f+x) % 5 else '#fff0a0'); s.p([(x-10,246),(x,238),(x+10,246)], '#4c5870', None, None, 1, 1, 1)
    touffes(s, so, ('#6ca04c', '#94c464', '#44704c'), ((72, 108), (246, 300), (380, 430), (520, 566)), 7); s.sur(im); return im
def tube_arc(x, y, r, e): return [(x+math.cos(a)*r, y-math.sin(a)*r*.7) for a in np.linspace(0, math.pi, 16)]+[(x+math.cos(a)*(r-e), y-math.sin(a)*(r-e)*.7) for a in np.linspace(math.pi, 0, 16)]
def hall():
    o = []; im0, s0 = salle(('#0c1c24', '#142c34', '#18343c', '#102630', '#24484c', '#346060'), ogive(168, 24, 326, 118), '2c6c7c 3c8488 54a098 7cbca8 a8d8c0 d4ecd4', ('#44606c', '#243c4c', '#2c5058', '#4c8080', '#1c3840'), ('#4c5c60', '#546868', '#445458'), '#94aca0', 22, ('#d8ece0', '#b0d4cc', '#88bcb8'), False)
    for f in range(6):
        im = im0.copy(); fo = im.copy(); chute(fo, 250, 0, 340, 22, f, 6); chute(fo, 84, 0, 340, 12, f, 6); v = ogive(168, 24, 326, 118) < 0; im[v] = fo[v]; s = M(); s.im, s.a = s0.im.copy(), s0.a.copy()
        for x, L in ((404, 190), (470, 120), (548, 230)):
            for y in range(0, L, 12): s.p(rond(x, y+4, 5, 7), '#4c8080', '#2c5058', '#84b4a8', 1, 1, 1, NB); s.plat(rond(x, y+4, 2, 4), '#142c34')
            s.l(courbe((x, L+4), (x+14, L+18), (x, L+30), (x-10, L+20)), 7, '#a87c50', 2)
        s.sur(im); o.append(im)
    return o
def garnir(im, m, s):
    ri = tube(courbe((288,186),(296,214),(284,244),(290,284),(288,330)), 10) & m; e = m & (np.hypot((X-288)/24, (Y-176)/15) < 1+(bruit(W, H, (9, 9), 4)-.5)*.5); im[nd.binary_dilation(e | ri, iterations=2) & m] = hx('#a8b890'); im[e | ri] = hx('#2c8ca0'); im[e & ~dec(e, 4, 0)] = hx('#1c6480'); im[ri & ~dec(ri, 0, 2)] = hx('#6cc8c8'); touches(im, e, '#a0e0d8', 10, 4, (3, 8))
    def arche(s, x, y): s.ombre(x+3, 18, 4, y+1, '#1c3c30', .4); [s.r(x+g*13-4, y-24, x+g*13+4, y, '#8c9c98') for g in (-1, 1)]; s.p([(x-21,y-22),(x-17,y-33),(x+17,y-33),(x+21,y-22)], '#8c9c98', '#64747c', '#c0ccbc', 3, 1, 1); etiq(s, x, y-27, 'f()', m=2)
    semer(s, m, 2, [(arche, 20, 3), (sapin('#2c7860', '#1c5048', '#54a880'), 10, 12), (roc('#7c9494', '#506870', '#a8bcb4'), 9, 5)], 8, [(288, 190, 34), (290, 232, 16), (288, 262, 14), (288, 310, 14)])
def mini(s, x, y, f, n):
    p = (0, .3, .7, 1, 1, .5)[f]; s.l([(x+16, y-6), (x+16, y-68)], 4, '#e08810', 1); s.l([(x+14, y-68), (x+34, y-68)], 4, '#e08810', 1); yy = y-24-p*28; s.l([(x+32, y-66), (x+32, yy)], 1.2, NB); s.r(int(x+26), int(yy), int(x+38), int(yy+8), '#96b4d8', 1, NB); s.rect(x+28, int(yy+3), x+36, int(yy+5), '#0c4c54')
    for g in (-1, 1): s.p([(x+g*4-3,y-12),(x+g*14,y-12),(x+g*16,y),(x+g*3,y)], '#4c5060', '#2c2c3c', None, 2, 1, 1, NB); s.p([(x+g*17,y-34),(x+g*25,y-30),(x+g*25,y-6),(x+g*15,y-6)], '#2c7c48', '#145034', '#5cb05c', 2, 1, 1, NB); s.p([(x+g*8,y-52),(x+g*15,y-64),(x+g*18,y-46)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
    s.p(forme((x-20,y-24),(x-16,y-38),(x,y-42),(x+16,y-38),(x+20,y-24),(x+14,y-9),(x-14,y-9)), '#2c7c48', '#145034', '#5cb05c', 4, 2, 1, NB); s.p(forme((x-14,y-42),(x-10,y-54),(x,y-57),(x+10,y-54),(x+14,y-42),(x+9,y-34),(x-9,y-34)), '#3c9454', '#145034', '#8cd070', 3, 1, 1, NB)
    for g in (-1, 1): s.rect(x+g*6-3, y-48, x+g*6+3, y-45, '#ffe24c'); s.rect(x+g*6-1, y-48, x+g*6+1, y-45, NB); s.rect(x+g*7-1, y-42, x+g*7+1, y-36, '#ffffff')
    s.rect(x-8, y-38, x+9, y-35, NB); s.plat(rond(x, y-20, 6), '#0c3028'); s.lettre(x+1, y-20, 'f', '#7cffb0', 1)
G, CADRE = zone(3, dict(js_return=(pigeon, 20, 9), js_arrow=(fleche, 24, 9), js_scope=(nuee, 16, 9), js_closure=(coucou, 24, 8)), ('js_hoist', troll, 20, 8), decor, hall, garnir, mini, coin_sol('#8c9c98', '#5c6c74', '#c0ccbc', brins=('#6ca04c', '#94c464', '#44704c')))
