"""Sols des Abysses : un rocher sous le scaphandrier (m-solN) et une corniche sous le bug réduit (m-corN)."""
from outils_c import *
from outils_c import _r
ZONE1 = _r('02030e 060a2c 0c1a5a 1636a0 2a6cd8 5cb4f0 a8e8ff ffffff'); RECIF_ = _r('010806 03151a 062a34 0a4650 12706e 2cb098 86ecc0 eafff0')
S = {1:ZONE1, 2:RECIF_, 3:EPAVE, 4:VARECH, 5:TAS, 6:CITE, 7:BRAISE, 8:FOSSE}
def sol(z, w, h, cote=8):
    x, y = 320, 180; r = random.Random(z*5+w); n = 13; haut = [(x-w+2*w*i/n, y+(r.randint(0,2) if 0 < i < n else 3)) for i in range(n+1)]
    m = masque(haut+[(x+w+cote,y+h), (x-w-cote,y+h)]); v = np.where(m, .3-.16*np.clip((Y-y)/h, 0, 1)+.2*(bruit(W, H, (9,4), z, 2) > .6), 0); b = bord(m, 1) & (Y < y+h-1); v[b] = .62; v[b & (Y < y+4)] = .84
    im = tons(v, S[z]).astype(float); im[~m] = np.nan; return [im]
G = {}; CADRE = {}
for z in S:
    G[f'm-sol{z}'] = (lambda z=z: sol(z, 38, 22), 1, 0); CADRE[f'm-sol{z}'] = (274, 366, 180, 202)
    G[f'm-cor{z}'] = (lambda z=z: sol(z, 129, 12, 0), 1, 0); CADRE[f'm-cor{z}'] = (191, 449, 180, 192)
