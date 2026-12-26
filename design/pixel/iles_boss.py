"""Boss de JavaScript, façon Clockwork Ambrosia : la Baronne Console, paonne mécanique dont chaque plume est un écran de console.log."""
from iles import *
ACIER = pal('17142c 262a50 3c4678 5e74a8 96b4d8 e0f0ff'); OR = pal('5c2408 a04c08 e08810 ffc02c fff0a0'); ROUGE = pal('3c0828 7c0c34 c41c34 f04438 ffa880'); VERT_ = pal('062c38 0c4c54 14806c 34c08c b0f8c8'); BLEU = pal('101c4c 1c3488 2860c8 48a4f0 c0f0ff')
class M(T):
    def v(s, p, tons, r=10, t=2, biais=0., g=.03, lum=(-.5, -.75, .45), noir=NB):
        """Volume de métal : tons francs, reflet vif, contour nuit."""
        p = p if isinstance(p, tuple) else poly(p); m, S, h, w = s._g(p); s.vol(p, tons, r, 1, g, biais, lum); q = np.pad(m, 3); e = (q & ~nd.binary_erosion(q, iterations=t))[3:-3, 3:-3]; s.im[S][e] = hx(noir); return m
    def rivet(s, x, y, r=3): s.plat(rond(x, y, r+1), NB); s.plat(rond(x, y, r), '#e08810'); s.plat(rond(x-.8, y-.8, r*.5), '#fff0a0')
def roue(cx, cy, r, n, a, dent=6):
    o = []
    for k in range(n):
        for u, q in ((-.3, r), (-.2, r+dent), (.2, r+dent), (.3, r)): b = a+(k+u)*T2/n; o.append((cx+math.cos(b)*q, cy+math.sin(b)*q))
    return o
def salle(d=0):
    """Hangar du dirigeable-gazette : charpente bleu nuit, grande verrière ronde sur le ciel."""
    so = 318+d; im = np.zeros((H, W, 3)); im[:] = hx("#141838"); r = rd(2)
    for y in range(0, so, 40):
        for x in range(-20+(y//40 % 2)*36, W, 72): R(im, x, y, x+71, y+39, r.choice(('#181e44', '#1a2248', '#161a3c'))); R(im, x, y, x+71, y+1, '#26305c'); R(im, x+3, y+4, x+5, y+6, '#34407c'); R(im, x+66, y+4, x+68, y+6, '#34407c')
    cx, cy = 168, 178+d; e = np.hypot(X-cx, Y-cy); v = e < 150; ci = pal('2c7ca8 3c98b8 54b4c4 7cd0cc a8e4d0 d4f4d8'); im[v] = ci[np.clip((Y+(bruit(W, H, (90, 6), 6, 2)-.5)*22-30)/290*6, 0, 5.99).astype(int)][v]
    fo = im.copy(); [cumulus(fo, x, y, w, h, sd, ('#dcf0dc', '#a8dcd4', '#84c8cc')) for x, y, w, h, sd in ((60, 260+d, 130, 70, 3), (280, 236+d, 120, 90, 7))]; ile_loin(fo, 250, 120+d, 34, '#5cacb0', '#4c989c', 3); im[v] = fo[v]
    s = M()
    for q, c in ((e < 164, NB), (e < 162, '#3c4678'), (e < 159, '#262a50'), (e < 153, NB)): z = q & (e >= 150); s.im[z] = hx(c); s.a[z] = 1
    for k in range(24): a = k*T2/24; s.rivet(cx+math.cos(a)*156.5, cy+math.sin(a)*156.5, 2)
    for a in (30, 90, 150): c, n = math.cos(math.radians(a)), math.sin(math.radians(a)); s.l([(cx-c*150, cy-n*150), (cx+c*150, cy+n*150)], 3, '#262a50', 1)
    # poutrelles et tuyaux à droite
    for x in (352, 626): 
        s.r(x, 0, x+16, so, '#28407c', 2, NB); s.rect(x, 0, x+3, so, '#4470b8'); s.rect(x+13, 0, x+16, so, '#1c2a58')
        for y in range(4, so, 26): s.l([(x+3, y), (x+13, y+22)], 2, '#1c2a58'); s.l([(x+13, y), (x+3, y+22)], 2, '#4470b8')
    for x, w in ((400, 20), (440, 12), (560, 16)): s.v(tb([(x, -9), (x, 330)], w), pal('0c1028 181c40 283060 3c4880'), 9, 1); [s.r(x-w/2-2, y, x+w/2+2, y+6, '#5c3410', 1, NB) for y in (60, 190, 270)]
    # plancher de grilles et de tôles rouillées
    s.rect(0, so-2, W, H, NB)
    for x in range(-10, W, 46): s.rect(x, so, x+45, 336, r.choice(('#5c4048', '#6c4844', '#54404c'))); s.rect(x, so, x+45, 320, '#a87458'); s.rect(x+2, so+6, x+4, so+8, '#c08858'); s.rect(x+41, so+6, x+43, so+8, '#c08858')
    for x in range(0, W, 8): s.rect(x, so+21, x+5, so+40, '#1c1e40'); s.rect(x, so+21, x+5, so+22, '#34407c')
    s.sur(im); return im
MSG = ['ici', 'a', 'ok', '42', 'NaN', '???', 'x', 'test', 'là']
def baronne(i, n=16):
    s = M(); t = i % n; a0 = T2*i/n; u = math.sin(a0)*2; cx = 168; so = 318; s.ombre(cx, 96, 6, so+2, '#08081c', .7); by = 214+u
    # la roue : neuf plumes, neuf écrans qui se rallument l'un après l'autre
    for k in sorted(range(9), key=lambda k: -abs(k-4)):
        an = math.radians(-90+(k-4)*21.5+math.sin(a0+k*.6)*1.4); L = (146 if k % 2 == 0 else 128)-22*abs(math.cos(an))**2; c, d = math.cos(an), math.sin(an); f = lambda q, e: (cx+c*q-d*e, by-4+d*q+c*e)
        s.v([f(20,-3), f(60,-13), f(L-14,-17), f(L-4,0), f(L-14,17), f(60,13), f(20,3)], VERT_ if k % 2 == 0 else BLEU, 9); [s.l([f(q, 0), f(q+9, e)], 1.5, '#062c38' if k % 2 == 0 else '#101c4c') for q in range(56, int(L)-26, 11) for e in (-11, 11)]; s.l([f(20, 0), f(L-20, 0)], 4, '#e08810', 1)
        x, y = f(L-8, 0); on = (t-k*1.6) % n < 9; tx = MSG[k]; w = max(14, len(tx)*7+3)
        s.v(rect(x-w-5, y-15, x+w+5, y+15), OR, 5); s.r(x-w, y-10, x+w, y+10, '#0c3028' if on else '#141830', 1, NB); [s.rect(x-w, yy, x+w, yy+1, '#104038' if on else '#1a2040') for yy in range(int(y)-9, int(y)+10, 3)]
        if on: s.lettre(x, y, tx, '#7cffb0' if tx not in ('NaN', '???') else '#ffc02c')
        else: s.rect(x-3, y, x+4, y+1, '#34407c')
    # pattes, corps
    for g in (-1, 1): s.l([(cx+g*26, by+44), (cx+g*34, 296)], 8, '#a04c08', 2); s.l([(cx+g*26, by+44), (cx+g*34, 296)], 3, '#ffc02c'); s.v(rond(cx+g*32, 284, 8), OR, 6); [s.v(tb([(cx+g*34, 300), (cx+g*34+e, 315)], 8, 5), ACIER, 5, 1) for e in (-17, 0, 17)]
    for g in (-1, 1): s.v([(cx+g*40, by-26), (cx+g*66, by-16), (cx+g*76, by+24), (cx+g*58, by+52), (cx+g*44, by+30)], ROUGE, 14); [s.l([(cx+g*(50+e*4), by-10+e*12), (cx+g*(68-e*2), by+4+e*13)], 2, '#3c0828') for e in range(3)]
    s.v(forme((cx-50,by-6),(cx-34,by-40),(cx,by-52),(cx+34,by-40),(cx+50,by-6),(cx+42,by+38),(cx,by+62),(cx-42,by+38)), ACIER, 30)
    ec = [(-36,-34),(0,-26),(36,-34),(46,10),(26,46),(0,58),(-26,46),(-46,10)]; s.v([(cx+x, by+y) for x, y in ec], OR, 6); s.v([(cx+x*.84, by+4+(y-4)*.84) for x, y in ec], ACIER, 22); [s.rivet(cx+x*.86, by+4+(y-4)*.86) for x, y in (ec[0], ec[2], ec[3], ec[7])]
    # hublot : l'invite de la console
    s.v(rond(cx, by+14, 27), OR, 6); s.plat(rond(cx, by+14, 21), '#0c3028'); [s.rect(cx-20, yy, cx+20, yy+1, '#14483c') for yy in range(int(by)-4, int(by)+33, 3)]; s.lettre(cx-5, by+15, '>', '#7cffb0', 2); 
    if t % 8 < 4: s.rect(cx+4, by+20, cx+15, by+23, '#7cffb0')
    s.plat(tb(courbe((cx-14, by+3), (cx-6, by-3), (cx+2, by-4)), 3, 1), '#e0fff0')
    s.r(cx-15, by+41, cx+15, by+52, '#17142c', 1, '#ffc02c'); s.lettre(cx, by+47, 'LOG', '#ffe24c', 1)
    # cou articulé, tête, lorgnon, couronne
    hy = 136+u*1.6; hx_ = cx+math.sin(a0)*3; co = courbe((cx, by-34), (cx-7, by-52), (hx_-2, hy+18))
    for k, (x, y) in enumerate(co[::3]): s.v(rond(x, y, 15-k*.6, 7), ACIER if k % 2 else OR, 6, 1)
    s.v(forme((hx_-26,hy+4),(hx_-22,hy-18),(hx_,hy-28),(hx_+22,hy-18),(hx_+26,hy+4),(hx_+14,hy+20),(hx_-14,hy+20)), ROUGE, 18)
    s.v(forme((hx_-22,hy+2),(hx_-12,hy-10),(hx_,hy-4),(hx_+12,hy-10),(hx_+22,hy+2),(hx_+12,hy+16),(hx_-12,hy+16)), pal('8c94b4 c4d0e4 f0f8ff'), 10, 1)
    s.v([(hx_-9,hy+6),(hx_+9,hy+6),(hx_+1,hy+27 if t in (3, 4, 11, 12) else hy+24)], OR, 6)
    for g in (-1, 1):
        x = hx_+g*11; cl = t == 14; s.plat(rond(x, hy-1, 7), NB)
        if not cl: s.plat(rond(x, hy-1, 5.5), '#ffe24c'); s.plat(rond(x+1, hy, 2.4), NB); s.rect(x-3, hy-4, x-1, hy-2, '#ffffff')
        s.l([(x-g*8, hy-7), (x+g*8, hy-11)], 3, NB)
    s.l(rond(hx_+11, hy-1, 9.5)+[rond(hx_+11, hy-1, 9.5)[0]], 2.4, '#ffc02c'); s.l(courbe((hx_+20, hy+2), (hx_+30, hy+22), (cx+26, by-30)), 1.4, '#e08810')
    s.v([(hx_-19,hy-22),(hx_-24,hy-44),(hx_-11,hy-33),(hx_,hy-52),(hx_+11,hy-33),(hx_+24,hy-44),(hx_+19,hy-22)], OR, 8); [s.v(rond(hx_+x, hy+y, 4), ROUGE, 3, 1) for x, y in ((-24,-45),(0,-53),(24,-45))]; s.v(rond(hx_, hy-29, 4.5), VERT_, 4, 1)
    # vapeur
    for g in (-1, 1):
        for k in range(3): q = ((i*2+k*6) % 16)/16; s.plat(rond(cx+g*(60+q*26), by+44-q*34-k, 3+q*6), '#c0dce8') if q < .8 else None
    return s
def scene(i, cache={}):
    if 'f' not in cache: cache['f'] = salle()
    im = cache['f'].copy(); s = baronne(i); duo(s, 294, 318, i); s.sur(im)
    interface_js(im, [[('let', K_), (' r = ', BL), ('console', FN), ('.', BL), ('log', FN), ('(', BL), ('"a"', ST), (');', BL)], [('console', FN), ('.', BL), ('log', FN), ('(r);', BL)]], 'Que lit-on dans la console ?', ['a, puis a', 'a, puis undefined', 'undefined seul', 'rien du tout'], 1, 'Baronne Console', (4, 6), 'NV 2', 7); return im
