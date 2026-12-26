"""Zone 5 : le Phare des Objets. Matin pâle, mer de nuages, une lumière qui tourne."""
from outils_js import *
def mouette(i, n=20):
    """Mouette Propriété : elle plonge chercher mer.poisson, qui n'existe pas, et remonte avec undefined."""
    s = T(); t = i % n; so = 300; dv = (0, 0, 0, 0, 0, 20, 52, 74, 70, 44, 18, 4)[t] if t < 12 else 0; vide_ = t >= 9; cx = 134; cy = 158+dv+math.sin(T2*i/10)*4; h = math.sin(T2*i/5) if not 5 <= t <= 7 else .9; a = 30 if t in (5, 6) else 14 if t == 7 else -8 if t in (9, 10) else 0; q = tf(cx, cy, a)
    for k in range(3): s.p(forme((26+k*76,so-2),(34+k*76,so-22),(62+k*76,so-34-k%2*6),(92+k*76,so-22),(104+k*76,so-2)), ('#c8dcec', '#b4cce0', '#d8e8f4')[k], '#94b0cc', '#f4fafe', 4, 2, 1)
    s.p(q((-28,2),(-78,-2),(-82,10),(-70,18),(-20,18)), '#e8eef8', '#a8b8d0', None, 4, 2); s.p(q((-66,-1),(-82,-1),(-84,10),(-72,17)), '#3c4468', None, None, 2, 1)
    s.p(forme(*q((-2,-10),(-22,-34-h*26),(-62,-44-h*44),(-84,-30-h*56),(-54,-16-h*24),(-26,8))), '#b8c4dc', '#8494b8', '#e0e8f8', 4, 2)
    s.p(forme(*q((-40,6),(-22,-18),(18,-24),(48,-14),(50,8),(22,28),(-20,26))), '#f4f8ff', '#b0c0d8', None, 7, 3); s.p(forme(*q((12,-8),(-10,-30-h*34),(-52,-38-h*60),(-88,-20-h*72),(-60,-4-h*36),(-30,16-h*6),(0,16))), '#d0d8ec', '#94a4c4', '#f4f8ff', 5, 3); s.p(q((-66,-30-h*66),(-88,-20-h*72),(-62,-5-h*36)), '#3c4468', None, None, 2, 1)
    s.p(forme(*q((34,-12),(36,-36),(56,-46),(76,-36),(78,-18),(60,-4))), '#f4f8ff', '#b0c0d8', None, 5, 3); o = 4 if t in (6, 7, 8) else 0; s.p(q((74,-20+o),(98,-14+o),(74,-12+o)), '#d07818', None, None, 1, 2); s.p(q((74,-32),(98,-26),(106,-12),(94,-18),(74,-20)), '#f8a040', '#d07818', '#ffd080', 2, 2); e = q((62, -28))[0]; s.oeil(*e, 6.5, 2, 1, t == 2, noir=NOIR, blanc='#ffffff'); s.l(q((52, -38), (72, -32)), 3, NOIR)
    if vide_: x, y = q((98, 8))[0]; trou(s, x, y, 13, 9)
    etiq(s, 72, 284, '{ nom, port }', '#f0c848'); etiq(s, 226, 92, 'mer.poisson', '#2c2434', '#7cdcd4', 1, 4)
    if t > 11: etiq(s, 232, 206, 'undefined', '#e04c60', '#fff4dc')
    return s
def crochet(i, n=24):
    """Crochet Mécanique : o.cle cherche la clé « cle » ; o[cle] prend ce qu'il y a dans la variable cle."""
    s = T(); t = i % n; cr = t >= 12; r = t % 12; so = 300; dx = math.sin(T2*i/24)*8; cx = 124+dx; d = (0, 0, 0, 14, 30, 36, 36, 24, 8, 0, 0, 0)[r]; cy = 148+d; s.ombre(124, 60, 5, so+2, NOIR, .35)
    for y in range(38, int(cy-52), 9): s.p(rond(cx, y, 4, 5.5), '#8c9cac', '#5c6880', None, 1, 1, 1)
    s.r(int(cx-22), int(cy-54), int(cx+22), int(cy-42), '#3a6ad8', 2); s.p(forme((cx-44,cy-6),(cx-36,cy-38),(cx,cy-48),(cx+36,cy-38),(cx+44,cy-6),(cx+32,cy+20),(cx-32,cy+20)), '#d8b040', '#a07c20', '#f8dc80', 8, 3); s.r(int(cx-34), int(cy+14), int(cx+34), int(cy+24), '#3a6ad8', 2); yeux(s, cx, cy-14, 17, 11, 0, 4, t == 9, '#ffffff'); bouche(s, cx, cy+4, 9, 5 if r in (4, 5, 6) and not cr else 0); [s.p([(cx+g*28,cy-36),(cx+g*48,cy-58),(cx+g*42,cy-24)], '#3a6ad8', '#2448a0', None, 2, 2) for g in (-1, 1)]
    w = 44 if r in (2, 3, 4) else 32
    for g in (-1, 1): s.l([(cx+g*18, cy+26), (cx+g*w, cy+38), (cx+g*w, cy+88), (cx+g*(w-14), cy+88)], 8, '#8c9cac', 2); s.l([(cx+g*(w-1), cy+40), (cx+g*(w-1), cy+84)], 2, '#d4e0e4')
    # l'étagère : l'objet o et ses deux clés
    if cr and 5 < r: tuile(s, cx, cy+66, '"Ada"', 't')
    elif cr: tuile(s, 124, 250, '"Ada"', 't')
    elif 4 < r: trou(s, cx, cy+66, 17, 13)
    etiq(s, 238, 222, 'o = { nom: "Ada" }' if 0 else 'o.nom = "Ada"', '#f0e4c8'); etiq(s, 238, 244, 'cle = "nom"', '#f0c848'); etiq(s, 236, 150, 'o[cle]' if cr else 'o.cle', '#2c2434', '#7cdcd4', 1, 5)
    if r > 7: etiq(s, 236, 174, '"Ada"' if cr else 'undefined', '#8cc860' if cr else '#e04c60', NOIR if cr else '#fff4dc')
    s.r(66, 278, 182, 286, '#a87c50', 2); [s.r(x, 286, x+6, so, '#7c5840', 2) for x in (76, 166)]; return s
def nuage_json(i, n=24):
    """Nuage JSON : il imprime l'objet en texte ; la fonction et undefined s'évaporent."""
    s = T(); t = i % n; so = 300; cx, cy = 158, 160+math.sin(T2*i/n*2)*3; s.ombre(cx, 60, 5, so+2, NOIR, .3); L = min(1, t/12)*82
    s.p([(cx-36,cy+34),(cx+36,cy+34),(cx+36,cy+36+L),(cx+30,cy+32+L),(cx+18,cy+37+L),(cx+6,cy+32+L),(cx-6,cy+37+L),(cx-18,cy+32+L),(cx-30,cy+37+L),(cx-36,cy+34+L)], '#fffbe8', '#d8ccb0', None, 3, 2)
    for k, tx in enumerate(('{', '"a": 1,', '"b": "x"', '}')): y = cy+L+20-(3-k)*18; y > cy+44 and s.lettre(cx-28+len(tx)*3.5+(6 if 0 < k < 3 else 0), y, tx, '#2c5c9c' if 0 < k < 3 else NOIR, 1)
    s.p(forme((cx-88,cy+16),(cx-86,cy-14),(cx-58,cy-30),(cx-40,cy-58),(cx-4,cy-66),(cx+28,cy-52),(cx+48,cy-32),(cx+78,cy-24),(cx+90,cy+6),(cx+72,cy+34),(cx-66,cy+36)), '#f0e8d0', '#c4b898', '#fffcf0', 9, 3); s.r(cx-44, int(cy+24), cx+44, int(cy+34), '#5a8ad8', 2); s.rect(cx-38, int(cy+28), cx+38, int(cy+31), NOIR)
    yeux(s, cx, cy-14, 22, 11, 0, 4 if t < 13 else 1, t == 20, '#ffffff'); bouche(s, cx, cy+8, 9, 5 if t < 12 and t % 4 < 2 else 0); [s.p(rond(cx+g*22, cy-14, 14), None or '#f0e8d0', None, None, 1, 1, 1) if 0 else s.l(rond(cx+g*22, cy-14, 14)+[rond(cx+g*22, cy-14, 14)[0]], 2.4, '#5a8ad8') for g in (-1, 1)]; s.l([(cx-8, cy-15), (cx+8, cy-15)], 2.4, '#5a8ad8')
    for g, tx in ((-1, 'f()'), (1, 'undefined')):
        q = max(0, min(1, (t-3)/12)); o = T(); etiq(o, cx+g*(66 if g < 0 else 84), cy-62-q*34, tx, '#d8ccd8', '#4c4464'); fond_dans(s, o, 1-q) if q < 1 else None
        if .2 < q < 1: [s.plat(rond(cx+g*70+math.sin(k*2+t)*8, cy-58-q*30-k*8, 5-k), '#d8e4f0') for k in range(3)]
    etiq(s, 76, 270, 'JSON.stringify', '#2c2434', '#f8d048', 1, 4) if t > 5 else None; return s
def chaine(i, n=20):
    """Chaîne Optionnelle : a?.b?.c s'arrête au premier null, sans rien casser."""
    s = T(); t = i % n; so = 300; s.ombre(150, 110, 6, so+2, NOIR, .4); k = min(3, t//4); M_ = [(74, 196), (132, 236), (190, 214), (244, 250)]; no = ('a', '?.b', '?.c', '')
    for j in (2, 1, 0):
        on = k >= j; x, y = M_[j+1]; y += math.sin(T2*i/n-j)*2; nul = j == 1; c = ('#5ab8d8', '#3480a0', '#a8e4f4') if on and j < 1 else ('#d8ccd8', '#988ca0', '#f4ecf4') if nul and on else ('#7c98a8', '#546c7c', '#a8bcc8'); mort = j == 2
        an = (30, -20, 32)[j]; p = tf(x, y, an)
        if mort: m0 = forme(*p((-34,0),(-28,-18),(28,-18),(34,0),(28,18),(-28,18))); (lambda z: (s.im.__setitem__(z, hx('#3c3450')), s.a.__setitem__(z, .72)))(mk(m0) & (s.a == 0)); [s.l([m0[(a+b) % len(m0)] for b in range(3)], 3, '#f0e4c8', 1) for a in range(0, len(m0), 5)]
        else:
            anneau(s, p, 38, 22, c)
        etiq(s, x, y-(32 if j != 1 else -34), ('b', 'null', 'c')[j], '#f0c848' if j == 0 else '#e04c60' if nul and on else '#f0ece0', '#fff4dc' if nul and on else NOIR) if j < 2 or 1 else None
    x, y = M_[0]; y += math.sin(T2*i/n)*2; p = tf(x, y, -8); anneau(s, p, 52, 44, ('#5ab8d8', '#3480a0', '#a8e4f4'), 16); s.plat(rond(x, y, 33, 25), '#3480a0'); yeux(s, x, y-4, 14, 10, 3, 2, t == 17, '#fff4d8'); bouche(s, x+2, y+12, 8)
    if k >= 2: xx, yy = 166, 200; eclat(s, xx+14, yy+2, 9, '#fffbe8', '#f0c848') if t in (8, 9) else None
    etiq(s, 106, 122, 'a?.b?.c', '#2c2434', '#7cdcd4', 1, 5); t > 11 and etiq(s, 206, 122, 'undefined', '#f0ece0', '#6c6078'); t > 13 and etiq(s, 206, 144, 'pas d’erreur', '#8cc860'); return s
def anneau(s, p, w, h, c, e=11):
    """Un maillon : anneau aplati avec un vrai trou."""
    o = forme(*p((-w,0),(-w*.8,-h*.85),(0,-h),(w*.8,-h*.85),(w,0),(w*.8,h*.85),(0,h),(-w*.8,h*.85))); z = forme(*p((-w+e,0),(-w*.8+e*.8,-h*.85+e),(0,-h+e),(w*.8-e*.8,-h*.85+e),(w-e,0),(w*.8-e*.8,h*.85-e),(0,h-e),(-w*.8+e*.8,h*.85-e))); m = mk(o) & ~nd.binary_erosion(mk(z), iterations=1); m &= ~nd.binary_erosion(mk(z), iterations=1); ys, xs = np.nonzero(m); y0, x0 = ys.min(), xs.min(); s.p((m[y0:ys.max()+1, x0:xs.max()+1], y0, x0), *c, 3, 2)
def spectre(i, n=20):
    """Spectre Null : gardien de phare sans visage. On lit une propriété sur lui… et la lanterne s'éteint."""
    s = M(); t = i % n; so = 318; cx = 142; u = math.sin(T2*i/n)*4; et = t >= 12; s.ombre(cx, 84, 6, so+2, '#08081c', .6); GL = pal('28304c 4c5c84 8498c0 c0d4ec f4fcff'); NU = pal('10142c 1c2448 303c6c 4c5c94 7c94c4')
    # cape en lames de tôle, effilochée
    for k in range(7): x = cx-78+k*26; b = math.sin(T2*i/n+k*.9)*7; s.v([(x-16,226+u),(x+16,226+u),(x+10,280+u+b),(x+2,302+u+b-(k%2)*12),(x-10,276+u+b)], GL if k % 2 else NU, 9)
    s.v(forme((cx-88,248+u),(cx-76,170+u),(cx-40,136+u),(cx+40,136+u),(cx+76,170+u),(cx+88,248+u),(cx+40,238+u),(cx,250+u),(cx-40,238+u)), GL, 26); s.v([(cx-22,150+u),(cx+22,150+u),(cx+28,236+u),(cx,244+u),(cx-28,236+u)], NU, 12); [s.v(rond(cx, 172+k*22+u, 7), OR, 5) for k in range(3)]
    s.v([(cx-62,160+u),(cx-34,140+u),(cx,152+u),(cx+34,140+u),(cx+62,160+u),(cx+44,172+u),(cx,166+u),(cx-44,172+u)], OR, 7)
    # capuchon, visage vide, cornes en fanons
    y = 100+u; [s.v([(cx+g*30,y-26),(cx+g*50,y-44),(cx+g*50,y-71),(cx+g*68,y-38),(cx+g*50,y-10)], OR, 8) for g in (-1, 1)]; s.v(forme((cx-56,y+36),(cx-50,y-18),(cx-22,y-52),(cx,y-60),(cx+22,y-52),(cx+50,y-18),(cx+56,y+36),(cx+24,y+50),(cx-24,y+50)), GL, 20); s.v(forme((cx-37,y+26),(cx-33,y-12),(cx,y-34),(cx+33,y-12),(cx+37,y+26),(cx,y+42)), OR, 5); s.plat(forme((cx-31,y+23),(cx-27,y-10),(cx,y-28),(cx+27,y-10),(cx+31,y+23),(cx,y+36)), '#080818')
    for g in (-1, 1): c = '#5c6c94' if et else '#fff4a0'; s.plat(rond(cx+g*14, y+2, 8, 9), '#2c3458' if et else '#c88c20'); s.plat(rond(cx+g*14, y+2, 5.5, 6.5), c); not et and s.plat(rond(cx+g*14, y+2, 2.5, 3.5), '#ffffff')
    s.lettre(cx, y+22, 'null', '#5c6c94', 1)
    # bras gauche : clés ; bras droit : la lanterne
    s.v(tb([(cx-70, 176+u), (cx-98, 204+u), (cx-104, 236+u)], 24, 18, 14), GL, 9); s.v(rond(cx-104, 240+u, 11), OR, 6); s.l(rond(cx-104, 262+u, 12)+[rond(cx-104, 262+u, 12)[0]], 2.4, '#ffc02c', 1); [s.l([(cx-104+a, 274+u), (cx-104+a*1.8, 292+u)], 3, '#e08810', 1) for a in (-6, 5)]
    s.v(tb([(cx+70, 176+u), (cx+96, 156+u), (cx+112, 122+u)], 24, 18, 14), GL, 9); lx, ly = cx+114, 150+u; s.l([(lx, ly-34), (lx, ly-18)], 2.4, '#ffc02c', 1); s.v(rond(lx, 114+u, 11), OR, 6)
    if not et:
        z = np.zeros((H, W), bool); z[:] = np.hypot(X-lx, Y-ly-6) < 44+(t % 3)*2; z &= (s.a == 0) & ((X+Y) % 2 == 0); s.im[z] = hx('#fff0a0'); s.a[z] = .55
    s.v([(lx-22,ly-10),(lx,ly-26),(lx+22,ly-10)], OR, 6); s.v(rect(lx-17, ly-10, lx+17, ly+28), GL, 5); s.r(int(lx-12), int(ly-5), int(lx+12), int(ly+23), '#141c3c' if et else '#ffe878', 1, NB)
    if not et: s.plat(forme((lx-6,ly+18),(lx-7,ly+7),(lx,ly-3-(t % 2)*2),(lx+7,ly+7),(lx+6,ly+18)), '#ffffff')
    else: [s.plat(rond(lx+math.sin(k+t)*5, ly-34-k*11-(t-12)*2, 6-k), '#8498c0') for k in range(3)]
    s.v(rect(lx-20, ly+28, lx+20, ly+36), OR, 4); s.lettre(lx, ly+9, '.nom', '#5c6c94', 1) if et else None
    if 9 <= t: etiq(s, cx+92, 268, 'null.nom', '#1c2448', '#c0f0ff')
    if et: etiq(s, cx+90, 288, 'TypeError', '#e04c60', '#fff4dc')
    return s
def bancs(im, y0, cs, f, n, seed):
    for k, (c, o, h) in enumerate(cs): y = y0+k*24; w = np.sin(np.arange(W)/(17+k*5)+k*2+f*T2/n*(1 if k % 2 else -1)*.5)*4+np.abs(np.sin(np.arange(W)/(31+k*7)+k))*9; m = Y > (y-w)[None]; im[m] = hx(o); im[m & (Y > (y-w+4)[None])] = hx(c); im[m & (Y < (y-w+2)[None])] = hx(h)
def decor(f, n):
    im = ciel('70a0bc 84b0c4 9cc0c8 b8d0cc d4e0d0 ecead4 f8ecd4', 9); cu = ('#fbf4e4', '#e0e0dc', '#bcd0d4'); cumulus(im, 230, 222, 180, 100, 51, cu); cumulus(im, 560, 240, 220, 110, 53, cu); ile_loin(im, 420, 168, 38, '#a4c4c8', '#90b4bc', 5); R(im, 414, 140, 420, 164, '#a4c4c8'); R(im, 412, 136, 422, 140, '#90b4bc')
    # le faisceau balaie le ciel
    a = math.sin(T2*f/n)*.16+.02; F(im, [(44,90),(700,90+math.tan(a-.05)*656),(700,90+math.tan(a+.06)*656)], '#f8f0c0'); bancs(im, 268, (('#e0ecf0', '#b8d0dc', '#ffffff'), ('#ccdee8', '#a4c0d4', '#f4fafc'), ('#b8d0e0', '#90b0cc', '#e4f0f8')), f, n, 1)
    s = T(); so = 331; terrain(s, so, '#38344c', ('#a8a4a0', '#98989c', '#b4b0a8'), '#dcd8c8', 11, 600, '#5c6074', '#484460', '#7c7c88')
    # le phare, à gauche
    s.p([(-6,so),(10,122),(78,122),(94,so)], '#f0ece0', '#bcb8c0', None, 12, 2, 1)
    for k in range(3): y0, y1 = 146+k*62, 176+k*62; w = lambda y: (y-122)*16/209; s.p([(10-w(y0),y0),(78+w(y0),y0),(78+w(y1),y1),(10-w(y1),y1)], '#e04c60', '#a83048', None, 12, 2, 1)
    s.r(2, 114, 86, 122, '#4c5870'); s.r(20, 74, 68, 114, '#fff0a0' if f % 6 < 5 else '#f8d048'); [s.rect(x, 74, x+2, 114, '#4c5870') for x in (31, 43, 55)]; s.p(rond(44, 95, 9+(f % 2)), '#ffffff', None, None, 1, 1, 0); s.p([(12,74),(26,56),(62,56),(76,74)], '#e04c60', '#a83048', '#ff8c98', 4, 1, 1); s.p(rond(44, 52, 6), '#f0c848', '#c88c20', None, 2, 1, 1); [s.l([(x, 114), (x, 104)], 1, '#4c5870') for x in range(4, 88, 8)]; s.l([(3, 104), (86, 104)], 1.4, '#4c5870')
    s.r(32, 294, 56, so, '#6c4030'); s.p(rond(44, 262, 7), '#7cc8e0', '#4c94b8', None, 2, 1, 1)
    # caisse objet, bouée, barrière
    caisse(s, 252, so, 46, 32, '{ nom }', c='#a89070'); caisse(s, 262, so-34, 30, 20, 'port', c='#b89c78'); s.p(rond(318, so-13, 13), '#e04c60', '#a83048', None, 3, 1, 1); s.p(rond(318, so-13, 6), '#8cb0c4', None, None, 1, 1, 1); [s.l([(318+math.cos(b)*7, so-13+math.sin(b)*7), (318+math.cos(b)*12, so-13+math.sin(b)*12)], 4, '#f8f0dc') for b in (.8, 2.4, 3.9, 5.5)]
    for x in range(360, 600, 48): s.r(x, so-34, x+5, so, '#d8d0c0'); x < 550 and [s.l(courbe((x+2, so-y), (x+26, so-y+6), (x+50, so-y)), 1.6, '#a89878', 1) for y in (30, 16)]
    touffes(s, so, ('#8cac7c', '#b4cc94', '#5c7c60'), ((104, 140), (222, 246), (340, 372), (470, 510)), 7); s.sur(im)
    for k in range(3): x = (150+k*150+f*3) % 640; y = 70+k*22+math.sin(T2*f/n+k)*3; h = 3 if (f+k) % 2 else -1; [F(im, tube([(x, y), (x+g*9, y-h-2)], 2), '#ffffff') for g in (-1, 1)]
    return im
def hall():
    o = []; fen = rect_(26, 34, 310, 322); im0, s0 = salle(('#0c1028', '#141a3c', '#182048', '#101634', '#243060', '#3c4c88'), fen, '0c1440 14205c 20347c 3454a0 5880bc 8cb4d4', ('#4c6c94', '#28406c', '#2c4880', '#5478b4', '#1c2c58'), ('#40486c', '#48507c', '#383e60'), '#7c8cb8', 22, ('#7c98c4', '#5878ac', '#3c5890'), False)
    r = rd(5); et = [(r.randrange(30, 306), r.randrange(38, 220), r.random()) for _ in range(60)]
    for f in range(6):
        im = im0.copy(); s = M(); s.im, s.a = s0.im.copy(), s0.a.copy()
        for k, (x, y, z) in enumerate(et): (f+k) % 6 and s.a[y, x] == 0 and R(im, x, y, x+(2 if z > .8 else 1), y+(2 if z > .8 else 1), '#f4f4d8')
        for x in (96, 166, 236): s.r(x, 34, x+5, 322, '#4c6c94', 1, NB)
        for y in (128, 224): s.r(26, y, 310, y+4, '#4c6c94', 1, NB)
        # la grande optique du phare
        x, y = 490, 170; s.r(x-50, 250, x+50, 262, '#e08810', 2, NB); s.r(x-14, 262, x+14, 338, '#a04c08', 2, NB); s.rect(x-14, 262, x-9, 338, '#ffc02c'); [s.p(rond(x, y, 78-k*14, 80-k*13), ('#28406c', '#3c5c94', '#5880b4', '#8cb4d4', '#c8e4f0')[k], None, '#a8d0e8', 1, 2, 1, NB) for k in range(5)]; w = abs(math.cos(math.pi*f/6))*14+3; s.plat(rond(x, y, w, 20), '#fff4b0'); [s.v(rect(x-86, yy, x+86, yy+8), OR, 4) for yy in (84, 248)]
        s.sur(im); o.append(im)
    return o
def phare(s, x, y): s.ombre(x+4, 14, 5, y+1, '#1c3c30', .4); s.p([(x-10,y),(x-6,y-44),(x+6,y-44),(x+10,y)], '#f0ece0', '#bcb8c0', None, 4, 1, 1); [s.p([(x-9+k*1.4,y-8-k*15),(x+9-k*1.4,y-8-k*15),(x+8-k*1.4,y-16-k*15),(x-8+k*1.4,y-16-k*15)], '#e04c60', '#a83048', None, 3, 1, 1) for k in range(3)]; s.r(x-8, y-47, x+8, y-44, '#4c5870'); s.r(x-5, y-55, x+5, y-47, '#fff0a0'); s.p([(x-8,y-55),(x,y-63),(x+8,y-55)], '#e04c60', '#a83048', None, 2, 1, 1)
def m_phare():
    o = []
    for f in range(8):
        s = T(); a = T2*f/8; c = math.cos(a); L = 34*c; z = np.zeros((H, W), bool)
        if abs(c) > .2: z = masque([(320, 249), (320+L, 243-abs(c)*3), (320+L, 255+abs(c)*3)]); z &= (X+Y) % 2 == 0
        s.im[z] = hx('#fff4b0'); s.a[z] = 1; phare(s, 320, 300); o.append(s.image())
    return o
def garnir(im, m, s): semer(s, m, 4, [(lambda s, x, y: I.maison(s, x, y, ('#4c7cac', '#30547c', '#80acd4')), 18, 2), (pancarte('{ }'), 13, 2), (sapin('#4c8c74', '#30605c', '#7cb494'), 10, 10), (roc('#a8b0b4', '#6c7888', '#d4dcd8'), 9, 6)], 9, [(224, 176, 34)])
def mini(s, x, y, f, n):
    b = (0, 1, 2, 2, 1, 0)[f]; et = f > 3; [s.p([(x-15+k*8,y-22),(x-7+k*8,y-22),(x-9+k*8,y-6-(k+f) % 2*4),(x-13+k*8,y-8)], '#8498c0' if k % 2 else '#303c6c', None, None, 1, 1, 1, NB) for k in range(4)]
    s.p(forme((x-19,y-18-b),(x-15,y-38-b),(x,y-46-b),(x+15,y-38-b),(x+19,y-18-b),(x,y-15-b)), '#8498c0', '#4c5c84', '#c0d4ec', 4, 1, 1, NB); s.r(x-3, y-36-b, x+3, y-20-b, '#303c6c', 1, NB); [s.rect(x-1, y-34-b+k*5, x+1, y-32-b+k*5, '#ffc02c') for k in range(3)]
    for g in (-1, 1): s.p([(x+g*9,y-60-b),(x+g*15,y-72-b),(x+g*16,y-54-b)], '#ffc02c', '#e08810', None, 1, 1, 1, NB)
    s.p(forme((x-15,y-42-b),(x-12,y-60-b),(x,y-70-b),(x+12,y-60-b),(x+15,y-42-b),(x,y-37-b)), '#8498c0', '#4c5c84', '#c0d4ec', 3, 1, 1, NB); s.p(forme((x-9,y-45-b),(x-8,y-56-b),(x,y-62-b),(x+8,y-56-b),(x+9,y-45-b),(x,y-41-b)), '#080818', None, None, 1, 1, 1, '#e08810'); [s.rect(x+g*4-1, y-54-b, x+g*4+2, y-50-b, '#5c6c94' if et else '#fff4a0') for g in (-1, 1)]
    s.l([(x+14, y-36-b), (x+24, y-40-b)], 3, '#8498c0', 1); s.l([(x+25, y-40-b), (x+25, y-34-b)], 1, '#ffc02c'); s.r(x+20, y-34-b, x+30, y-22-b, '#ffc02c', 1, NB); s.rect(x+22, y-32-b, x+28, y-24-b, '#141c3c' if et else '#fff4a0')
G, CADRE = zone(5, dict(js_prop=(mouette, 20, 9), js_bracket=(crochet, 24, 7), js_json=(nuage_json, 24, 8), js_chain=(chaine, 20, 6)), ('js_null', spectre, 20, 7), decor, hall, garnir, mini, coin_sol('#a8a4a0', '#5c6074', '#dcd8c8', brins=('#8cac7c', '#b4cc94', '#5c7c60')), plus={'m-phare': (m_phare, 6, 0)})
