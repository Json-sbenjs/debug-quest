"""Royaume du C++ : palettes des zones 3 à 8 et pièces communes. Aplats, facettes, aucune lueur."""
from planche import *
from sprites_cpp import ombre_sol
NU, CR, OR_, BL = '#1a1036', '#fff0c4', '#ffc23c', '#ffffff'
# du sombre au clair, puis les accents
GROTTE = ['#0c0e2c', '#1a1f58', '#2a3c94', '#3f6cc8', '#74b4f0', '#d0f0ff']
CITADELLE = ['#2a1e58', '#4a3a8c', '#7664b8', '#b0a0e0', '#ece0ff', '#fff6e0']
MARAIS = ['#161c28', '#24402c', '#48682c', '#889c34', '#ccc858', '#f8f0b0']
PORT = ['#0a2050', '#124c90', '#1c84c4', '#50c0e0', '#b8f0f0', '#ffffff']
NEIGE = ['#141440', '#2c2c78', '#5a60b8', '#98a8e8', '#d4e0ff', '#ffffff']
VOLCAN = ['#140614', '#300c28', '#68142c', '#c02c20', '#ff7a1c', '#ffd444']
OS = ['#fff8e0', '#ecd4a4', '#a8806c']; SANG = ['#ff8a6c', '#e02c44', '#80143c']; ORAN = ['#ffd45c', '#ff8a2c', '#c03c28']; EMER = ['#b4f45c', '#28b464', '#0c6054']; CYAN = ['#b8fff0', '#2cc8d0', '#10689c']; ROSE = ['#ffb0c8', '#ec3c84', '#80186c']; VIOL = ['#c49cff', '#7440d0', '#381c80']; FER = ['#d8e0f0', '#8490b8', '#3c4070']; BOIS = ['#e8a860', '#a8603c', '#582838']; ACI = ['#f4ff9c', '#c4d42c', '#5c7c20']; BLEU_ = ['#8cc8ff', '#2c70e0', '#1a3890']
def rect(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
def bord(m, e=1): return m & ~nd.binary_erosion(m, iterations=e)
def fache(im, x, y, r, k, c=OR_, clos=False, sourcil=NU):
    """Œil en amande incliné vers le centre. k : côté (-1 gauche, 1 droite)."""
    q = lambda p: [(x+k*a*r, y+b*r) for a, b in p]; F(im, q([(-1.1,-.1), (1.2,-1.05), (1.3,.5), (.5,1), (-.5,.8)]), NU)
    if clos: return
    F(im, q([(-.8,0), (1.02,-.72), (1.05,.35), (.4,.72), (-.4,.55)]), c); R(im, x-1.5, y-r*.45, x+1.5, y+r*.6, NU); F(im, q([(-1.2,-.3), (1.35,-1.4), (1.35,-.9), (-1.1,.1)]), sourcil)
def gueule(im, x, y, w, h, n, c=CR, bas=True, fond=NU):
    F(im, [(x-w,y), (x+w,y), (x+w*.7,y+h), (x-w*.7,y+h)], fond); p = 2*w/n
    for i in range(n): a = x-w+p*(i+.5); F(im, [(a-p*.42,y), (a+p*.42,y), (a,y+h*.52)], c)
    if bas:
        for i in range(n-1): a = x-w*.68+1.36*w*(i+.5)/(n-1); F(im, [(a-p*.3,y+h), (a+p*.3,y+h), (a,y+h*.58)], c)
def pancarte(im, x, y, t, k=1, fond=NU, c=OR_, m=5): w = len(t)*7*k/2+m; R(im, x-w, y-6*k-3, x+w, y+6*k+3, fond); lettre(im, x, y, t, c, k)
def pointille(im, p, c, f=0, e=2): im[bord(mk(p), e) & (((X+Y+f) % 8) < 5)] = hx(c)
def fleche(im, a, b, w, c):
    d = math.atan2(b[1]-a[1], b[0]-a[0]); u = lambda t, r: (b[0]+math.cos(d+t)*r, b[1]+math.sin(d+t)*r); ligne(im, [a, u(math.pi, w*1.6)], w, c); F(im, [u(0,0), u(2.6,w*3.2), u(-2.6,w*3.2)], c)
def ciel(cols, ys, seed=1, amp=6):
    im = np.zeros((H, W, 3)); r = random.Random(seed); B = [0]+ys+[H]
    for i, c in enumerate(cols): R(im, 0, B[i], W, B[i+1], c)
    for i in range(len(cols)-1):
        for _ in range(48): x = r.randrange(-10, W); l = r.randint(8, 46); k = r.choice([-1, 1])*r.randint(1, amp); y0 = B[i+1]; R(im, x, min(y0,y0+k), x+l, max(y0,y0+k), cols[i] if k > 0 else cols[i+1])
    return im
def butte(im, cx, c, w=140):
    """Le bout de sol, devant le boss, où se tient le héros."""
    m = masque([(cx-w,361), (cx-w*.8,346), (cx-w*.3,338), (cx+w*.3,338), (cx+w*.8,346), (cx+w,361)]); im[m] = hx(c[1]); touches(im, m, c[2], 40, 1, (3,9)); touches(im, m, c[0], 40, 2, (3,9)); im[m & ~mouv(m, 0, 2)] = hx(c[2])
def vit(im, m, cols, w=16, h=11, s=0):
    """Appareil de pierre : joints décalés dans un masque."""
    j = ((Y+s) % h < 1) | (((X+(((Y+s)//h) % 2)*w/2) % w) < 1); im[m & j] = hx(cols[-1]); return m
