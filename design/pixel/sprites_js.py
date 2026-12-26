"""Zone 1 du JavaScript : les Îlots des Variables. Décor, personnages et bugs façon Doloc Town ; boss façon Clockwork Ambrosia ; carte façon Cloudwright.
Sol des bugs : y = 300 dans les toiles ; dans le jeu, le sol des îles est à 331 et celui des salles de boss à 340."""
from iles import *
import iles_boss as B, iles_carte as I
def anime(f, n=16): return lambda: [f(i).image() for i in range(n)]
CX = 320
class Petit(T):
    """Même dessin, réduit autour de ses pieds, contours gardés : 140 px au plus, pour tenir en double dans les dialogues."""
    k = .84
    def e(s, x, y): return CX+(x-CX)*s.k, 300+(y-300)*s.k
    def _g(s, p): return T._g(s, p if isinstance(p, tuple) else [s.e(*q) for q in p])
    def rect(s, x0, y0, x1, y1, c): a, b = s.e(x0, y0); d, e = s.e(x1, y1); T.rect(s, round(a), round(b), max(round(a)+1, round(d)), max(round(b)+1, round(e)), c)
    def lettre(s, x, y, *a): T.lettre(s, *s.e(x, y), *a)
# ------------------------------------------------------------------ bugs
def rouage(i, n=16):
    """Le Rouage Constant : const N = 5. On lui lance un 8 ; il ne bouge pas, le 8 casse."""
    s = T(); t = i % n; so = 300; cx, cy = 168, 208; choc = t in (6, 7, 8); a = (.05 if t in (6, 8) else -.04 if t == 7 else 0); s.ombre(cx, 74, 6, so+2, NOIR, .45)
    s.p([(cx-56,so),(cx-46,so-26),(cx+46,so-26),(cx+56,so)], '#a87c50', '#7c5840', '#d0a878', 5, 2); [s.l([(cx-50+k*25,so-4),(cx-44+k*22,so-22)], 1.2, '#7c5840') for k in range(1, 4)]
    s.p(poly(B.roue(cx, cy, 66, 10, a, 16)), '#8c9cac', '#5c6880', '#c4d0d4', 9, 3); s.p(rond(cx, cy, 53), '#6c7c90', '#4c5870', '#94a4b0', 6, 2, 2); [s.p(rond(cx+math.cos(a+k*T2/6)*44, cy+math.sin(a+k*T2/6)*44, 4), '#f0c848', '#c88c20', None, 2, 1, 1) for k in range(6)]
    # la goupille qui le bloque
    for g in (-1, 1): s.r(cx+g*82-7, cy-8, cx+g*82+7, so-4, '#a86434', 2); s.rect(cx+g*82-7, cy-8, cx+g*82-4, so-4, '#c88848')
    s.r(cx-96, cy-24, cx+96, cy-12, '#e04c60', 2); s.rect(cx-96, cy-24, cx+96, cy-21, '#ff8c98'); s.rect(cx-96, cy-15, cx+96, cy-12, '#a83048'); [s.p(rond(cx+g*88, cy-18, 9), '#f0c848', '#c88c20', '#fff0a0', 3, 1) for g in (-1, 1)]
    # visage fâché, sous la barre
    for g in (-1, 1): s.oeil(cx+g*20, cy-1, 10, (3 if t < 6 else 4) if t < 9 else 0, 1, t == 13, noir=NOIR); s.plat([(cx+g*6, cy-3), (cx+g*34, cy-15), (cx+g*34, cy-10), (cx+g*6, cy+2)], NOIR)
    s.l([(cx-12, cy+18), (cx-4, cy+15), (cx+4, cy+15), (cx+12, cy+18)], 3, NOIR)
    # la plaque : le nom et la valeur sont gravés
    s.r(cx-34, cy+26, cx+34, cy+46, '#f0c848', 2); s.rect(cx-34, cy+42, cx+34, cy+46, '#c88c20'); s.lettre(cx, cy+35, 'const 5', NOIR, 1); [s.rect(cx+g*30-1, cy+29, cx+g*30+1, cy+31, '#8c5c14') for g in (-1, 1)]
    # la nouvelle valeur qui arrive… et qui casse
    x0, y0 = 288, 130
    if t < 6: q = t/6; x, y = x0-q*q*46, y0+q*28; s.r(int(x-12), int(y-14), int(x+12), int(y+14), '#7cd0c8', 2); s.rect(int(x-12), int(y+10), int(x+12), int(y+14), '#3c9490'); s.lettre(x, y-1, '8', NOIR, 2)
    else:
        q = t-6; x, y = 246, 160
        if q < 7: 
            for k, (dx, dy) in enumerate(((-2, -9), (7, -6), (3, -2), (9, 1))): px, py = x+dx*q*.9, y+dy*q*1.1+q*q*1.5; s.p([(px-7, py-6), (px+6, py-8+k), (px+4, py+7), (px-6, py+4)], '#7cd0c8', '#3c9490', None, 2, 1, 1)
        if q < 2: eclat(s, x, y, 15, '#fffbe8', '#f0c848')
        if q >= 1: etiq(s, 252, 126-min(q, 4), 'TypeError', '#e04c60', '#fff4dc')
    return s
OBJ = (('42', 'number', '#7cd0c8', '#3c9490'), ('"a"', 'string', '#f0c848', '#c88c20'), ('null', 'object', '#d8ccd8', '#988ca0'))
def montgolfiere(i, n=18):
    """La Montgolfière Typeof : elle pêche une valeur et annonce son type. Pour null, elle répond "object"."""
    s = T(); t = i % n; so = 300; u = math.sin(T2*i/n)*3; cx, cy = 160, 122+u; k = t//6; r = t % 6; v, ty, c, co = OBJ[k]; faux = k == 2; s.ombre(cx, 40, 5, so+2, NOIR, .3)
    for g in (-1, 1): s.l([(cx+g*42, cy+42), (cx+g*19, cy+88)], 2, NOIR); s.l([(cx+g*14, cy+56), (cx+g*8, cy+88)], 1.5, NOIR)
    env = forme((cx-66,cy-8),(cx-54,cy-52),(cx,cy-76),(cx+54,cy-52),(cx+66,cy-8),(cx+36,cy+44),(cx+18,cy+60),(cx-18,cy+60),(cx-36,cy+44)); s.p(env, '#e86a5a', '#b84450', '#ff9c84', 9, 3)
    m, S, _, _ = s._g(poly(env)); m = nd.binary_erosion(m, iterations=2); lx = (X[S]-cx)/np.sqrt(np.maximum(60, 68**2-(Y[S]-cy+4)**2*.86)); b = m & (np.abs(lx) < .3); s.im[S][b] = hx('#f0e4c8'); s.im[S][b & (lx > .14)] = hx('#ccb8a4')
    for q in (-.68, .68): z = m & (np.abs(lx-q) < .16); s.im[S][z] = hx('#f0c848' if q < 0 else '#c88c20')
    s.p([(cx-20,cy+56),(cx+20,cy+56),(cx+15,cy+68),(cx-15,cy+68)], '#8c4c30', '#6c3828', None, 2, 1); fl = 4*(t % 3); s.p(forme((cx-6,cy+82),(cx-4,cy+74),(cx,cy+68-fl*.4),(cx+4,cy+74),(cx+6,cy+82)), '#f8d048', None, None, 1, 1, 1)
    # visage : lorgnette sur l'œil droit
    s.oeil(cx-24, cy-12, 13, 3, 4, t == 5, noir=NOIR); s.p(rond(cx+26, cy-12, 18), '#c88c20', '#8c5c14', '#f0c848', 4, 2); s.oeil(cx+26, cy-12, 12, 3, 4, False, noir=NOIR); s.l([(cx-40, cy-(30 if faux else 26)), (cx-12, cy-(34 if faux else 30))], 3, NOIR); s.l([(cx+14, cy-38), (cx+42, cy-35)], 3, NOIR)
    if r in (2, 3, 4): s.p(rond(cx+2, cy+22, 10, 8), '#5c2030', None, None, 1, 1); s.plat(rond(cx+2, cy+25, 5, 3), '#e04c60')
    else: s.l(courbe((cx-9, cy+20), (cx+2, cy+25), (cx+13, cy+19)), 3, NOIR)
    # nacelle, canne à pêche
    s.p([(cx-23,cy+88),(cx+23,cy+88),(cx+18,cy+116),(cx-18,cy+116)], '#c89458', '#94643c', '#e8c084', 5, 2); [s.l([(cx-21+q, cy+98+q%2*8), (cx-15+q, cy+98+q%2*8)], 1.5, '#7c5030') for q in range(0, 42, 9)]; s.r(cx-26, cy+85, cx+26, cy+90, '#8c5834', 1)
    s.l(courbe((cx+18, cy+90), (cx+52, cy+66), (cx+84, cy+70)), 3, '#a87c50', 1); hx_, hy = cx+84, cy+70; lg = (38, 26, 18, 18, 18, 30)[r]; s.l([(hx_, hy), (hx_, hy+lg)], 1.2, NOIR); w = len(v)*7+4; yy = int(hy+lg+13)
    s.r(int(hx_-w), yy-13, int(hx_+w), yy+13, c, 2); s.rect(int(hx_-w), yy+9, int(hx_+w), yy+13, co); s.lettre(hx_, yy-1, v, NOIR, 2)
    if r > 1: etiq(s, hx_+4, hy-16, '"'+ty+'"', '#e04c60' if faux else '#f0ece0', '#fff4dc' if faux else NOIR)
    if faux and r > 2: s.lettre(hx_+52, hy-20, '?', '#e04c60', 2)
    return s
# ------------------------------------------------------------------ personnages
def tictac(i, n=8):
    """Tic-Tac, chouette mécanique et horlogère : une pendule dans le ventre, une clé dans le dos."""
    s = Petit(); ph = T2*i/n; b = (0, 0, 1, 1, 2, 2, 1, 1)[i % n]; so = 300; x = CX; s.ombre(x, 56, 6, so+1, NOIR, .4)
    # clé de remontoir qui tourne
    k = abs(math.cos(ph)); s.l([(x+44, so-66+b), (x+66, so-70+b)], 6, '#c88c20', 2); [s.p(rond(x+72, so-70+b+g*15*k, 9, 4+9*k), '#f0c848', '#c88c20', '#fff0a0', 3, 1) for g in (-1, 1)]
    s.p([(x-26,so-14),(x+2,so-14),(x+18,so-2),(x-40,so-2)], '#8c5c34', '#6c4028', None, 3, 1)
    for g in (-1, 1): [s.p(rond(x+g*21+e, so-3, 6, 5), '#f0a828', '#c87810', '#ffd868', 2, 1) for e in (-9, 0, 9)]
    s.p(forme((x-50,so-46+b),(x-46,so-88+b),(x-20,so-112+b),(x+20,so-112+b),(x+46,so-88+b),(x+50,so-46+b),(x+30,so-10),(x-30,so-10)), '#b07c48', '#80563a', '#d8a868', 9, 3)
    for y in range(3): [s.l(courbe((x-32+q*16+(y % 2)*8, so-104+y*9+b), (x-25+q*16+(y % 2)*8, so-98+y*9+b), (x-18+q*16+(y % 2)*8, so-104+y*9+b)), 1.4, '#80563a') for q in range(4-(y % 2))]
    # ventre : une vraie pendule
    y0 = so-50+b; s.p(rond(x, y0, 33), '#f0c848', '#c88c20', '#fff0a0', 5, 2); s.p(rond(x, y0, 26), '#f8f0dc', '#d8c8ac', None, 4, 1, 1); [s.l([(x+math.cos(a)*(20 if q % 3 else 18), y0+math.sin(a)*(20 if q % 3 else 18)), (x+math.cos(a)*23, y0+math.sin(a)*23)], 1.6 if q % 3 else 2.6, NOIR) for q in range(12) for a in [q*T2/12]]
    a = -math.pi/2+ph; s.l([(x, y0), (x+math.cos(a)*19, y0+math.sin(a)*19)], 2, '#e04c60'); a = -.6; s.l([(x, y0), (x+math.cos(a)*12, y0+math.sin(a)*12)], 3, NOIR); s.plat(rond(x, y0, 3.4), NOIR)
    # ailes
    for g in (-1, 1): d = (2 if i % n in (2, 3) else 0) if g < 0 else 0; s.p(forme((x+g*42,so-94+b),(x+g*58,so-66+b-d),(x+g*56,so-34+b-d*2),(x+g*42,so-22+b-d),(x+g*37,so-60+b)), '#80563a', '#5c3c30', '#b07c48', 5, 2); [s.l([(x+g*(44+e), so-60+e*3+b), (x+g*(47+e), so-40+e*3+b-d)], 1.5, '#5c3c30') for e in (0, 5)]
    # tête, aigrettes, yeux de verre
    y = so-116+b; [s.p([(x+g*22, y-20), (x+g*46, y-42), (x+g*43, y-6)], '#80563a', None, '#b07c48', 2, 2) for g in (-1, 1)]
    s.p(forme((x-46,y+4),(x-40,y-24),(x,y-32),(x+40,y-24),(x+46,y+4),(x+26,y+22),(x-26,y+22)), '#b07c48', '#80563a', '#d8a868', 6, 3); s.p([(x-12,y-32),(x+12,y-32),(x,y-10)], '#80563a', None, None, 1, 1, 1)
    for g in (-1, 1):
        s.p(rond(x+g*20, y-3, 21), '#f0c848', '#c88c20', '#fff0a0', 4, 2); s.p(rond(x+g*20, y-3, 15), '#fff4d8', None, None, 1, 1, 1)
        if i % n == 6: s.p(rond(x+g*20, y-3, 15), '#c89458', None, None, 1, 1, 1); s.l([(x+g*20-12, y), (x+g*20+12, y)], 2, NOIR)
        else: s.plat(rond(x+g*20+2, y-2, 9), '#3c9490'); s.plat(rond(x+g*20+2, y-2, 5.5), NOIR); s.rect(x+g*20-3, y-9, x+g*20+1, y-5, '#ffffff')
    o = 3 if i % n in (1, 2) else 0; s.p([(x-7,y+4),(x+7,y+4),(x,y+18+o)], '#f0a828', '#c87810', '#ffd868', 2, 1); s.p([(x-30,y+22),(x,y+27),(x+30,y+22),(x+26,y+31),(x,y+35),(x-26,y+31)], '#e04c60', '#a83048', '#ff8c98', 2, 1); return s
def pepin(i, n=8):
    """Pépin, pigeon voyageur : casque, sacoche et une lettre qui n'attend que son await."""
    s = Petit(); s.k = .82; b = (0, 1, 1, 0, 0, 1, 1, 0)[i % n]; so = 300; x = CX; h = (0, 0, 4, 4, 0, 0, 0, 0)[i % n]; s.ombre(x, 56, 6, so+1, NOIR, .4)
    s.r(x-52, so-26, x+44, so-1, '#c89458', 2); [s.rect(x-52, so-26+v, x+44, so-25+v, '#94643c') for v in (8, 17)]; s.rect(x-52, so-26, x+44, so-23, '#e8c084'); s.r(x-34, so-20, x+26, so-6, '#f0e4c8', 1); s.lettre(x-4, so-13, 'RELAIS', NOIR, 1)
    for g in (-10, 8): s.l([(x+g, so-42), (x+g, so-28)], 3, '#e8705c', 1); s.l([(x+g-6, so-28), (x+g+8, so-28)], 3, '#e8705c', 1)
    s.p([(x-34,so-70+b),(x-78,so-44+b),(x-72,so-34+b),(x-20,so-44+b)], '#5c6c90', '#40507c', '#8494b4', 4, 2); [s.l([(x-40, so-56+b+q*5), (x-72, so-41+b+q*3)], 1.4, '#40507c') for q in (0, 1)]
    s.p(forme((x-44,so-66+b),(x-28,so-94+b),(x+4,so-104+b),(x+32,so-88+b),(x+38,so-62+b),(x+18,so-40+b),(x-22,so-40+b)), '#8c9cc0', '#64749c', '#b8c4dc', 7, 3)
    s.p(forme((x+6,so-108+b),(x+32,so-96+b),(x+37,so-74+b),(x+20,so-70+b),(x+2,so-86+b)), '#5cb498', '#a870a8', '#8cdcb8', 7, 2, 1)
    s.p(forme((x-34,so-80+b),(x-8,so-86+b),(x+8,so-66+b),(x-14,so-50+b),(x-46,so-46+b)), '#64749c', '#46547c', '#94a4c8', 5, 2); [s.l([(x-30+q*6, so-60+b), (x-18+q*6, so-72+b)], 2.4, NOIR) for q in (0, 1)]
    # sacoche et lettre
    s.l(courbe((x+20, so-98+b), (x+2, so-74+b), (x-6, so-52+b)), 4, '#8c4c30', 1); s.r(x-2, so-62+b, x+30, so-38+b, '#a86434', 2); s.p([(x-2,so-62+b),(x+30,so-62+b),(x+24,so-50+b),(x+4,so-50+b)], '#c88848', '#8c4c30', None, 2, 1, 1); s.r(x+12, so-52+b, x+17, so-46+b, '#f0c848', 1); s.r(x+8, so-72+b-h, x+27, so-62+b, '#f8f0dc', 1); s.l([(x+8, so-72+b-h), (x+17, so-66+b-h), (x+27, so-72+b-h)], 1, '#e04c60')
    # tête et casque d'aviateur
    hy = so-122+b; X_ = x+26+(2 if h else 0); s.p(forme((X_-23,hy+8),(X_-21,hy-13),(X_,hy-23),(X_+19,hy-12),(X_+21,hy+9),(X_+5,hy+21),(X_-14,hy+20)), '#8c9cc0', '#64749c', '#b8c4dc', 5, 2)
    s.p(forme((X_-25,hy+14),(X_-24,hy-14),(X_,hy-27),(X_+18,hy-17),(X_+14,hy-9),(X_-7,hy-7),(X_-10,hy+14)), '#8c5834', '#6c4028', '#b87c4c', 4, 2); s.l([(X_-22, hy-12), (X_+12, hy-17)], 4, '#3c2c34'); [s.p(rond(X_+q, hy-18+abs(q-4)*.1, 8, 7), '#a8e8f0', '#68b8cc', '#ffffff', 2, 2) for q in (-5, 11)]
    s.oeil(X_+7, hy+1, 6.5, 2, 0, i % n == 5, noir=NOIR, blanc='#ffb060'); o = 3 if i % n in (2, 3) else 0; s.p([(X_+17,hy+9),(X_+34,hy+13+o),(X_+16,hy+16+o)], '#8c4c30', None, None, 1, 1); s.p([(X_+15,hy+1),(X_+27,hy+3),(X_+39,hy+10),(X_+17,hy+11)], '#e8a890', '#b87068', '#ffd0b8', 2, 1); s.plat(rond(X_+19, hy+3, 4, 3), '#f8f0dc'); return s
AVI = ['......kkkkkkk......', '....kkBBBBbbbkk....', '...kBBBBbbbbbbbk...', '...kBBbbbbbbbbbk...', '..kkyyyyykyyyyykk..', '..kbywWwykywWwybk..', '..kbywwwykywwwybk..', '..kbkyyykkkyyykbk..', '..kbffffffffffFbk..', '..kbffkkfffkkfFbk..', '..kbffkWfffkWfFbk..', '..kbffffffffffFbk..', '...kfffffmmfffFk...', '....kkffffffFkk....', '..kkkrRRRrrrrrkk...', 'krrrrrrrrrrrrrrrk..', 'krkkkkjrrrrrjjkk...', '.k.kJJjllllljjjk...', '..kJJjjklllkjjjjk..', '..kJjkjklllkjkjjk..', '..kJjkjklllkjkjjk..', '..kffkjjklkjjkffk..', '..kffkyyyYyyykffk..', '...kkkjjjkjjjkkk...', '....knNnnnnnnk.....', '....knNnnknnnk.....', '....knNnk.knnk.....', '....kKKKk.kKKKk....', '....kkkkk.kkkkk....']
AP = dict(k=NOIR, b='#8c5c34', B='#c08850', y='#d8a038', Y='#fff0a0', w='#8cd8e8', W='#ffffff', f='#f0c098', F='#cc9070', m='#a84840', r='#d84c64', R='#ff8c98', j='#a86c38', J='#d09c58', l='#f0e0b8', n='#4c5880', N='#7484b0', K='#5c3c30')
def heros(): from sprites_cpp import marche; return marche(AVI, AP, 4, 9)
def dos(): from sprites_cpp import marche; return marche(HERO, HP, 3, 6)
def canardo():
    o = []
    for f in range(4): s = T(); s.sprite(300, 200-(1 if f in (1, 2) else 0), OWL, OP); s.rect(300, 212, 301, 213, NOIR); o.append(s.image())
    return o
# ------------------------------------------------------------------ objets
def petit(g): return lambda: [(lambda s: (g(s), s.image())[1])(T())]
def _barbe(s): s.l([(310, 284), (310, 299)], 2.4, '#f0e4c8', 1); s.p(forme((299,281),(301,272),(308,267),(317,270),(321,279),(317,287),(309,289),(302,287)), '#f8a0c0', '#d06c9c', '#ffd0e0', 4, 2); s.l(courbe((305, 279), (310, 274), (315, 279), (311, 283)), 1.6, '#d06c9c')
def _canard(s): s.p(forme((299,290),(302,284),(310,286),(317,281),(321,287),(315,297),(304,297)), '#f8d048', '#d89c20', '#fff0a0', 3, 2); s.p(rond(305, 279, 7), '#f8d048', '#d89c20', '#fff0a0', 2, 2); s.p([(299,280),(292,282),(299,285)], '#f08830', None, None, 1, 1, 1); s.r(300, 275, 310, 279, '#8cd8e8', 1); s.rect(301, 275, 303, 277, '#ffffff')
def _parachute(s): [s.l([(x, 283), (310, 296)], 1, NOIR) for x in (299, 306, 314, 321)]; s.p(forme((296,284),(299,273),(310,268),(321,273),(324,284),(317,281),(310,285),(303,281)), '#e04c60', '#a83048', '#ff8c98', 3, 2); s.p(forme((305,282),(306,272),(310,269),(314,272),(315,282),(310,285)), '#f0e4c8', '#c8b49c', None, 2, 1, 0); s.r(306, 294, 314, 301, '#c89458', 1); s.rect(309, 294, 311, 301, '#7c5030')
def _console(s): s.r(296, 272, 324, 294, '#4c5870', 2); s.rect(296, 272, 324, 274, '#8c9cac'); s.r(299, 276, 321, 290, '#0c3028', 0); s.lettre(304, 283, '>', '#7cffb0', 1); s.rect(309, 285, 315, 287, '#7cffb0'); s.r(304, 296, 316, 299, '#4c5870', 1)
# ------------------------------------------------------------------ carte
def case(etat):
    def g():
        o = []
        for f in range(8 if etat == 'neuf' else 1):
            s = T(); I.escale(s, 320, 200, 1, dict(neuf='neuf', ferme='ferme').get(etat, 'fait'), f); s.a[(s.a > 0) & (s.a < 1) & (X < 320+0) & (Y > 214)] = 0
            if etat == 'or': s.p([(320+math.cos(-math.pi/2+k*math.pi/5)*(11 if k % 2 == 0 else 5), 178+math.sin(-math.pi/2+k*math.pi/5)*(11 if k % 2 == 0 else 5)) for k in range(10)], '#ffd040', '#f09c20', '#fffbe0', 3, 1, 1)
            o.append(s.image())
        return o
    return g
def m_boutique():
    o = []
    for f in range(8): s = T(); s.ombre(320, 13, 4, 300, '#1c3c30', .45); u = round(math.sin(T2*f/8)*2); I.ballon(s, 320, 262+u); etiq(s, 320, 291+u, 'Pépin', '#f0e4c8'); s.sprite(316, 272+u, ['.kkk.', 'kbbbk', 'kwkpp', 'kgggk'], dict(k=NOIR, b='#8c5834', w='#ffb060', p='#e8a890', g='#8c9cc0')); o.append(s.image())
    return o
def m_boss1():
    """La Baronne Console sur la carte : dessinée exprès en petit (jamais le grand dessin rétréci : il devient flou)."""
    o = []
    for f in range(6):
        s = T(); x, y = 320, 300; b = (0, 0, 1, 1, 1, 0)[f]; s.ombre(x, 26, 5, y-1, '#1c3c30', .5); cy = y-34+b
        for k in (0, 6, 1, 5, 2, 4, 3):
            a = math.radians(-90+(k-3)*29); L = 44 if k == 3 else 37 if k % 2 else 33; c, d = math.cos(a), math.sin(a); g = lambda q, e: (x+c*q-d*e, cy+d*q+c*e); s.p([g(6,-2), g(L-6,-6), g(L,0), g(L-6,6), g(6,2)], '#14806c' if k % 2 else '#2860c8', '#0c4c54' if k % 2 else '#1c3488', '#34c08c' if k % 2 else '#48a4f0', 2, 1, 1, NB); s.l([g(10,0), g(L-6,0)], 1.2, '#ffc02c')
        for k in range(7):
            a = math.radians(-90+(k-3)*29); L = 44 if k == 3 else 37 if k % 2 else 33; u, v = round(x+math.cos(a)*L), round(cy+math.sin(a)*L); on = (k+f) % 3 != 0
            s.rect(u-9, v-6, u+9, v+6, NB); s.rect(u-8, v-5, u+8, v+5, '#e08810'); s.rect(u-8, v-5, u+8, v-4, '#ffd868'); s.rect(u-6, v-3, u+6, v+3, '#0c3028' if on else '#141830')
            if on: s.rect(u-4, v-1, u-1+(k*5+f) % 5, v, '#7cffb0'); s.rect(u-4, v+1, u-3+(k*3+f) % 4, v+2, '#7cffb0')
        for m in (-1, 1): s.l([(x+m*6, y-20), (x+m*7, y-4)], 2, '#ffc02c', 1); s.l([(x+m*7-4, y-2), (x+m*7+4, y-2)], 2, '#96b4d8', 1); s.p([(x+m*11, cy-6), (x+m*19, cy-1), (x+m*18, cy+13), (x+m*12, cy+8)], '#c41c34', '#7c0c34', '#f04438', 2, 1, 1, NB)
        s.p(forme((x-13,cy),(x-9,cy-11),(x+9,cy-11),(x+13,cy),(x+9,cy+14),(x-9,cy+14)), '#5e74a8', '#3c4678', '#96b4d8', 3, 2, 1, NB); s.p(rond(x, cy+3, 8), '#ffc02c', '#a04c08', None, 1, 1, 1, NB); s.plat(rond(x, cy+3, 5.5), '#0c3028'); s.sprite(x-3, int(cy), ['g....', '.g...', '..g..', '.g...', 'g.ggg' if f % 4 < 2 else 'g....'], dict(g='#7cffb0'))
        s.p([(x-4,cy-8),(x+4,cy-8),(x+3,cy-15),(x-3,cy-15)], '#e08810', '#a04c08', None, 1, 1, 1, NB)
        s.sprite(x-10, int(cy)-33, ['n...n....n....n...n'[1:18].center(20, '.'), '.nyn..nyn...nyn.....', '.nyyn.nyyn.nyyn.....', '.nyoyyyoryyyoyn.....', '..nyyyyyyyyyyn......', '..nnnnnnnnnnnn......', '.nrrrrrrrrrrrrn.....', '.nrRwwwrrwwwrrn.....', 'nrRwyynwwyynwrrn....', 'nrrwynnwwynnwrrn....', 'nrrwwwwoowwwwrrn....', '.nrrwwwoowwwrrn.....', '..nrrwwyywwrrn......', '...nnnnoonnnn.......', '......nnnn..........'], dict(n=NB, y='#ffc02c', o='#e08810', r='#c41c34', R='#f04438', w='#f0f8ff')); o.append(s.image())
    return o
def corniche(): s = T(); s.r(192, 184, 448, 191, '#a06858', 1); s.rect(192, 184, 448, 186, '#d09c74'); [s.l([(x, 184), (x-3, 191)], 1.2, '#5c3c40') for x in range(210, 448, 24)]; herbe(s, 194, 240, 184, 5, haut=5, pend=5); herbe(s, 400, 446, 184, 8, haut=5, pend=5); return [s.image()]
def mer():
    """La mer de nuages, en 1280 x 768."""
    h, w = 768, 1280; yy, xx = np.mgrid[:h, :w].astype(float); r = rd(11); c = pal('3c8cd4 4c9ce0 64aeea 80c0f0'); im = c[np.clip((yy/h*.5+(bruit(w, h, (170, 26), 3, 3)-.5)*1.1+.25)*4, 0, 3.99).astype(int)]; n1, n2 = bruit(w, h, (60, 7), 21, 2), bruit(w, h, (18, 5), 41, 2)
    im[n1 > .63] = hx('#8cc4f0'); im[n1 > .69] = hx('#a4d0f4')
    for y, x, k in sorted((r.uniform(-10, h+20), r.uniform(-40, w+40), r.uniform(.55, 1.5)) for _ in range(150)):
        S = np.s_[max(0, int(y-60)):max(0, int(y+26)), max(0, int(x-130)):max(0, int(x+130))]; a, b = xx[S], yy[S]
        if not a.size: continue
        m = np.zeros(a.shape, bool); hi = m.copy(); L = r.uniform(26, 60)*k
        for _ in range(r.randint(4, 8)): u = r.uniform(-1, 1); q = r.uniform(9, 17)*k*(1.25-abs(u)*.7); d0 = np.hypot(a-x-u*L, (b-y+q*.55)*1.25); m |= d0 < q; hi |= np.hypot(a-x-u*L+2.5, (b-y+q*.55+3.5)*1.25) < q-2
        m &= b < y+3*k+(n2[S]-.5)*8; z = im[S]; z[m] = hx('#b4d8f4'); z[m & (b > y-1)] = hx('#90c0ea'); z[m & hi] = hx('#e4f0fa'); z[m & hi & (n2[S] > .5) & (b < y-5*k)] = hx('#ffffff')
    return [im]
POS = [[(2,9),(2,5),(5,5),(5,9),(8,9),(8,3)], [(12,3),(12,8),(15,8),(15,4),(18,4)], [(22,4),(22,9),(25,9),(25,4),(28,4),(28,8)], [(32,8),(32,3),(36,3),(36,6),(36,9)], [(36,14),(36,19),(33,19),(33,15),(30,15),(30,20)], [(27,20),(27,15),(24,15),(24,20),(21,20)], [(17,20),(17,15),(14,15),(14,20),(11,20),(11,15)], [(7,15),(7,20),(4,20),(4,17),(4,14)]]
def ici(z, x, y): """Case de la carte -> pixel de la toile de l'île."""; c = z if z < 4 else 7-z; return x*32+16-c*320+160, y*32+16-(40 if z < 4 else 400)
HERBES = ['4c9850 54a450 60b054 74bc5c', 'a0ac48 acb850 b8c258 c8cc68', '58a07c 64ac84 74b88c 8cc89c', 'd0a860 dcb468 e8c478 f4d890', '7cac90 8cb898 a0c4a4 b8d4b4', 'a87c58 b48860 c0986c d0ac80', '6c7ca0 7888ac 8898b8 a0b0c8', '9080b0 9c8cbc ac9cc8 c0b4d8']
ROCS = ['443c64 60506c 846050 a88058 c8a470', '4c4468 6c5470 90685c b48c60 d0ac78', '3c4468 505c78 6c7c84 909c94 b8c0ac', '5c3c5c 885068 b07060 d09c6c ecc890', '3c4870 54688c 7c90a0 a8b8b8 d0dccc', '443044 6c4448 8c5c4c b0805c d0a878', '2c3058 404870 5c648c 7c88a8 a4b0c4', '38285c 544078 745c94 9880b0 c0a8cc']
def terre(z):
    """La forme de l'île : l'enveloppe des escales, élargie."""
    from scipy.spatial import ConvexHull
    rx = 42 if z < 4 else 35; P_ = np.array([(a+math.cos(k*.4)*rx, b-6+math.sin(k*.4)*(50 if math.sin(k*.4) < 0 else 38)) for x, y in POS[z] for a, b in [ici(z, x, y)] for k in range(16)]); m = masque([tuple(P_[k]) for k in ConvexHull(P_).vertices]); n1, n2 = bruit(W, H, (70, 70), 31+z, 2)-.5, bruit(W, H, (64, 64), 51+z, 2)-.5
    m = nd.map_coordinates(m.astype(float), [Y+n1*74-3, X+n2*60], order=1) > .5; q = [ici(z, *a) for a in POS[z]]; d = np.full((H, W), 1e9)
    for a, b in zip(q, q[1:]):
        for k in np.linspace(0, 1, 12): d = np.minimum(d, np.hypot((X-a[0]-(b[0]-a[0])*k), (Y+3-a[1]-(b[1]-a[1])*k)))
    return (m | (d < 33)) & (np.abs(X-np.mean([min(a[0] for a in q), max(a[0] for a in q)])) < (max(a[0] for a in q)-min(a[0] for a in q))/2+rx+6)
def ile_(z, garnir=None):
    def g():
        im = toile(); m = I.ile(im, terre(z), HERBES[z], ROCS[z], 7+z*5, 46)
        if garnir: s = T(); garnir(im, m, s); q = s.a > 0; k = q & ~np.isnan(im[..., 0]); a = s.a[..., None]; im[k] = (im*(1-a)+s.im*a)[k]; k = q & np.isnan(im[..., 0]) & (s.a >= .9); im[k] = s.im[k]
        return [im]
    return g
def garnir1(im, m, s):
    e = m & (nd.map_coordinates(masque(rond(386, 172, 27, 20)).astype(float), [Y+(bruit(W, H, (9, 9), 4)-.5)*10, X], order=1) > .5); ri = tube(courbe((380,184),(392,214),(382,244),(384,284),(382,330)), 10) & m
    im[nd.binary_dilation(e | ri, iterations=2) & m] = hx('#c8b070'); im[e | ri] = hx('#2c70c0'); im[e & ~dec(e, 4, 0)] = hx('#1c4c94'); im[e & ~dec(e, -3, 0)] = hx('#58b0e8'); im[ri & ~dec(ri, 0, 2)] = hx('#58b0e8'); touches(im, e, '#8cd4f4', 12, 4, (3, 8))
    for x, y, r in sorted(((214,92,9),(228,82,8),(268,72,9),(282,64,10),(374,66,8),(390,58,9),(206,190,8),(212,206,8),(270,186,8),(360,122,8),(404,130,9),(456,140,9),(466,178,8),(458,206,9),(284,292,9),(300,298,8),(424,140,7),(294,238,8),(210,240,8)), key=lambda q: q[1]): I.arbre(s, x, y, r)
    I.cerisier(s, 356, 216, 9); I.cerisier(s, 262, 236, 8); I.maison(s, 288, 176, ('#d84c5c', '#a03048', '#f07c80')); I.maison(s, 322, 88, ('#3c7cc4', '#28589c', '#6ca8e0')); caisse(s, 270, 212, 22, 16, 'x', c='#c88c4c'); caisse(s, 294, 216, 22, 16, 'y', c='#c88c4c'); caisse(s, 404, 226, 0+22, 16, 'z', c='#c88c4c')
def cascade():
    o = []
    for f in range(6):
        s = T()
        for y in range(70):
            for x in range(-5, 6):
                if abs(x) <= 5-(y > 58)*2 and not (y > 46 and (x+y) % 2) and not (y > 60 and (x+y+f) % 4): s.rect(320+x, 200+y, 321+x, 201+y, '#eaf8ff' if (y*3-f*8+x*x*7) % 48 < 15 else '#7cc8f0' if x % 4 else '#3c8cd4')
        o.append(s.image())
    return o
def dirig():
    o = []
    for f in range(4): s = T(); I.dirigeable(s, 320, 200); a = f*math.pi/4; s.l([(274, 199), (281, 199)], 2, NOIR); s.l([(273, 199-math.sin(a+.4)*9), (273, 199+math.sin(a+.4)*9)], 2.4, NOIR); o.append(s.image())
    return o
def nacelle(): s = T(); s.l([(311, 168), (311, 188)], 1, NOIR); s.l([(329, 168), (329, 188)], 1, NOIR); s.r(306, 187, 334, 200, '#b07c44', 1); s.rect(306, 187, 334, 190, '#e0b070'); [s.rect(x, 191, x+1, 200, '#7c5030') for x in range(311, 334, 6)]; return [s.image()]
def ilots(): return [decor_ilots(f, 31) for f in range(6)]
def hangar(): return [B.salle(22)]
G = dict(js_undef=(anime(nuage_vide), 9, 0), js_concat=(anime(pie), 9, 0), js_const=(anime(rouage), 9, 0), js_typeof=(anime(montgolfiere, 18), 6, 0), js_log=(anime(B.baronne), 9, 0), tictac=(anime(tictac, 8), 6, 0), pepin=(anime(pepin, 8), 6, 0), heros=(heros, 8, 0), dos=(dos, 6, 0), canardo=(canardo, 4, 0))
G.update({'o-barbe': (petit(_barbe), 1, 0), 'o-canard': (petit(_canard), 1, 0), 'o-parachute': (petit(_parachute), 1, 0), 'o-console': (petit(_console), 1, 0), 'm-boutique': (m_boutique, 6, 0), 'm-boss1': (m_boss1, 5, 0), 'm-cor1': (corniche, 1, 0), 'm-mer': (mer, 1, 0), 'm-cascade': (cascade, 10, 0), 'm-dirigeable': (dirig, 10, 0), 'm-nacelle': (nacelle, 1, 0), 'm-pylone': (petit(lambda s: I.pylone(s, 320, 200)), 1, 0), 'd-ilots': (ilots, 5, 0), 'd-hangar': (hangar, 1, 0)})
G.update({f'm-{e}': (case(e), 10 if e == 'neuf' else 1, 0) for e in ('neuf', 'fait', 'or', 'ferme')}); G['ile1'] = (ile_(0, garnir1), 1, 0)
CADRE = {'d-ilots': (0, W, 0, H), 'd-hangar': (0, W, 0, H), 'm-mer': (0, 1280, 0, 768), **{f'ile{z}': (0, W, 0, H) for z in range(1, 9)}}
