#!/bin/bash
# voir.sh <n° de zone> <décor> <boss> <bugs…> : exporte la zone et fait trois planches de contrôle dans $S
P=../.venv/bin/python; A=../../src/art/px; z=$1; d=$2; b=$3; shift 3
$P exporter.py $A py$z 2>&1 | grep -v Warning | tail -24
L=(); for k in "$@"; do L+=("py/$k:1" "py/$k:5" "py/$k:8"); done
($P apercu.py $A $S/z$z-a.png "${L[@]}" 2>&1 | grep Error & $P apercu.py $A $S/z$z-b.png py/$b:1 py/$b:7 py/m-boss$z py/m$z-deco0 py/m$z-deco1 py/m$z-deco2 py/m$z-deco3 py/m$z-deco4 2>&1 | grep Error &
$P -c "
from PIL import Image; Image.open('$A/py/d-$d.png').convert('RGB').crop((0,0,640,360)).resize((1280,720),0).save('$S/z$z-c.png')" 2>&1 | grep Error & wait)
