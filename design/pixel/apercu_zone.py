"""Aperçu animé d'une zone, à partir des planches déjà exportées : chaque bug dans son décor, puis le boss.
Usage : apercu_zone.py <cartouche> <décor> <boss> <sortie.gif> <bug> [bug…]"""
import sys, os, json
from PIL import Image
px = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/art/px'); idx = json.load(open(f'{px}/index.json')); c, fond, boss, sortie, *bugs = sys.argv[1:]
def planche(k): i = Image.open(f'{px}/{c}/{k}.png').convert('RGBA'); n = idx[f'{c}/{k}']['n']; w = i.width//n; return [i.crop((j*w, 0, j*w+w, i.height)) for j in range(n)]
D = [i.convert('RGB') for i in planche(fond)]; B = {k: planche(k) for k in (*bugs, boss)}; h = 230; cols = (len(bugs)+1)//2; L = []
for f in range(42):
    im = Image.new('RGB', (cols*325+325, h*2))
    for i, k in enumerate(bugs): z = D[f % len(D)].crop((0, 130, 325, 360)); b = B[k][f % len(B[k])]; z.paste(b, (175-b.width//2, 200-b.height), b); im.paste(z, (i % cols*325, i//cols*h))
    t = Image.new('RGB', (325, h*2), '#07060a'); t.paste(D[f % len(D)].crop((0, 0, 325, 360)), (0, 100)); b = B[boss][f % len(B[boss])]; t.paste(b, (175-b.width//2, 440-b.height), b); im.paste(t, (cols*325, 0)); L.append(im)
p = L[8].quantize(200, dither=Image.Dither.NONE); L = [i.quantize(palette=p, dither=Image.Dither.NONE) for i in L]; L[0].save(sortie, save_all=True, append_images=L[1:], duration=120, loop=0)
L[5].convert('RGB').save(sortie[:-4]+'.png')
