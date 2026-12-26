import sys
from PIL import Image
o,*f=sys.argv[1:]; n=2; ims=[Image.open(x).convert('RGB') for x in f]; r=(len(ims)+1)//2
S=Image.new('RGB',(1290*2,730*r)); [S.paste(i,(1290*(k%2),730*(k//2))) for k,i in enumerate(ims)]; S.resize((S.width*3//4,S.height*3//4),1).save(o)
