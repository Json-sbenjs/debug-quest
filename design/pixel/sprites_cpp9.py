"""Sols du C++ : un rocher sous le héros (m-solN) et une corniche sous le bug réduit (m-corN), un de chaque par zone."""
from outils_cpp import *
S = {1:['#0b5a50','#0f7a63','#2fb16c','#9be36a'], 2:['#0a4a50','#0e6e6c','#2cb090','#a8f4c8'], 3:['#1a1f58','#2a3c94','#3f6cc8','#74b4f0'], 4:['#4a3a8c','#7664b8','#b0a0e0','#ece0ff'], 5:['#161c28','#24402c','#48682c','#889c34'], 6:['#6c5048','#94705c','#c8a884','#f4dcb4'], 7:['#2c2c78','#5a60b8','#d4e0ff','#ffffff'], 8:['#140614','#300c28','#68142c','#c02c20']}
def sol(z, w, h, cote=8):
    im = toile(); x, y = 320, 180; c = S[z]; r = random.Random(z*7+w)
    m = masque([(x-w,y), (x+w,y), (x+w+cote,y+h), (x-w-cote,y+h)]); im[m] = hx(c[1])
    for i in range(int(w/7)+1): a = x-w+i*2*w/int(w/7); F(im, [(a-5,y+5), (a+6,y+5), (a+r.randint(-3,3),y+h*r.uniform(.6,1))], c[2] if a < x else c[0])
    im[~m] = np.nan; R(im, x-w, y, x+w, y+5, c[2]); R(im, x-w, y, x+w, y+2, c[3]); [R(im, a, y+5, a+r.randint(3,8), y+5+r.randint(1,3), c[2]) for a in range(x-w+2, x+w-8, 9)]
    return [im]
G = {}; CADRE = {}
for z in S:
    G[f'm-sol{z}'] = (lambda z=z: sol(z, 38, 22), 1, 0); CADRE[f'm-sol{z}'] = (274, 366, 180, 202)
    G[f'm-cor{z}'] = (lambda z=z: sol(z, 129, 12, 0), 1, 0); CADRE[f'm-cor{z}'] = (191, 449, 180, 192)
