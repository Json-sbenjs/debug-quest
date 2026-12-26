#!/bin/bash
# Construit un jeu d'essai avec la cartouche Python ouverte, sans toucher au jeu livré. La cartouche est refermée à la fin.
#   design/tests/essai-python.sh [dossier de sortie]     (par défaut /tmp/dq-test/jeu)
cd "$(dirname "$0")/../.." || exit 1
out=${1:-/tmp/dq-test/jeu}; f=src/content/py/index.ts; bak=$(mktemp)
cp "$f" "$bak"; trap 'cp "$bak" "$f"; rm -f "$bak"' EXIT
sed -i 's/available: false/available: true/' "$f"
npx vite build --mode single --outDir "$out" --emptyOutDir 2>&1 | tail -1
echo "jeu d'essai : $out/index.html"
