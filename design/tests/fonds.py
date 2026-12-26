import sys,warnings; warnings.simplefilter('ignore')
from PIL import Image
o=Image.new('RGB',(1285,365*((len(sys.argv)-1)//2)))
for i,k in enumerate(sys.argv[2:]): o.paste(Image.open(f'../../src/art/px/cpp/{k}.png').convert('RGB').crop((0,0,640,360)),((i%2)*645,(i//2)*365))
o.save(sys.argv[1])
