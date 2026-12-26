#!/bin/bash
# voirjs.sh <zone> <boss> <bugs…> : exporte une zone de JavaScript et fait trois planches de contrôle dans $S
P="../.venv/bin/python -W ignore"; A=../../src/art/px; z=$1; b=$2; shift 2
[ -z "$SANS" ] && $P exporter.py $A js$z 2>&1 | grep -v Warning | tail -24
L=(); for k in "$@"; do L+=("js/$k:${F1:-2}" "js/$k:${F2:-8}" "js/$k:${F3:-13}"); done
$P apercu.py $A $S/z$z-a.png "${L[@]}" 2>&1 | grep Error &
$P apercu.py $A $S/z$z-b.png js/$b:1 js/$b:9 js/m-boss$z js/m-cor$z ${PLUS} 2>&1 | grep Error &
$P -c "
from PIL import Image
o=lambda k:Image.open('$A/js/'+k+'.png').convert('RGBA'); M=Image.new('RGBA',(1280,720)); M.paste(o('d-z$z').crop((0,0,640,360)),(0,0)); M.paste(o('d-b$z').crop((0,0,640,360)),(640,0)); m=o('m-mer').crop((0,0,640,360)); m.alpha_composite(o('ile$z')); M.paste(m,(0,360))
b=o('$b'); import json; n=json.load(open('$A/index.json'))['js/$b']['n']; w=b.width//n; r=o('d-b$z').crop((0,0,640,360)); r.alpha_composite(b.crop((4*w,0,5*w,b.height)),(162-w//2,348-b.height)); M.paste(r,(640,360)); print(w,b.height); M.convert('RGB').save('$S/z$z-c.png')" 2>&1 | grep -v Warn &
wait
