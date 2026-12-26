"""Planche de contrôle : apercu.py <src/art/px> sortie.png clé[:image]… (x2, sur fond du monde)."""
import sys, json
from PIL import Image
s, out, *ks = sys.argv[1:]; idx = json.load(open(s+'/index.json')); L = []
for k in ks:
    k, _, f = k.partition(':'); im = Image.open(f'{s}/{k}.png').convert('RGBA'); w = im.width//idx[k]['n']; f = int(f or 0)
    im = im.crop((f*w, 0, f*w+w, im.height)); bg = Image.new('RGBA', im.size, '#2fb16c' if k.startswith('cpp') else '#060a20' if k.startswith('c/') else '#3a3a5a'); bg.alpha_composite(im); L.append(bg)
W = 760; x = y = h = 0; pos = []
for im in L:
    if x+im.width > W: x = 0; y += h+6; h = 0
    pos.append((x, y)); x += im.width+6; h = max(h, im.height)
M = Image.new('RGB', (W, y+h), '#888')
for im, p in zip(L, pos): M.paste(im, p)
M.resize((W*2, (y+h)*2), 0).save(out)
