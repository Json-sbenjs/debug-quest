"""Génère src/fonts/ps2p-accents.woff : des majuscules accentuées pleine hauteur
dans le style de Press Start 2P (la police d'origine dessine À, É, Ê… en petites
capitales, ce qui les fait ressembler à des minuscules : « ENTRéE »).
Usage : python3 scripts/make-accent-font.py   (nécessite fontTools)"""
from fontTools.ttLib import TTFont
from fontTools.pens.pointInsidePen import PointInsidePen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.fontBuilder import FontBuilder

SRC = 'node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff'
PX = 125  # 1 pixel = 125 unités (em de 1000 = 8 pixels)

src = TTFont(SRC)
gs = src.getGlyphSet()
cmap = src.getBestCmap()

def bitmap(ch):
    """Pixels allumés de la lettre (col, rangée) ; rangée 0 = ligne de base."""
    g = gs[cmap[ord(ch)]]
    on = set()
    for r in range(-1, 9):
        for c in range(8):
            pen = PointInsidePen(gs, (c * PX + PX / 2, r * PX + PX / 2))
            g.draw(pen)
            if pen.getResult():
                on.add((c, r))
    return on

# Accents dessinés au pixel : (colonnes, rangée relative). Rangée 0 = juste au-dessus
# de l'espace d'un pixel laissé sous l'accent (les capitales montent jusqu'à la rangée 7).
ACC = {
    'acute': [((4, 5), 1), ((3, 4), 0)],
    'grave': [((1, 2), 1), ((2, 3), 0)],
    'circ':  [((2, 3, 4), 1), ((1, 2, 4, 5), 0)],
    'diaer': [((1, 2, 4, 5), 0)],
    'diaerI': [((1, 2, 5, 6), 0)],
}
CHARS = {
    'À': ('A', 'grave'), 'Â': ('A', 'circ'), 'Ä': ('A', 'diaer'),
    'È': ('E', 'grave'), 'É': ('E', 'acute'), 'Ê': ('E', 'circ'), 'Ë': ('E', 'diaer'),
    'Î': ('I', 'circ'), 'Ï': ('I', 'diaerI'),
    'Ô': ('O', 'circ'), 'Ö': ('O', 'diaer'),
    'Ù': ('U', 'grave'), 'Û': ('U', 'circ'), 'Ü': ('U', 'diaer'),
}
TOP = 9  # rangée de départ des accents (rangée 8 vide)

def draw(pixels):
    pen = TTGlyphPen(None)
    rows = {}
    for c, r in pixels:
        rows.setdefault(r, []).append(c)
    for r, cols in rows.items():
        cols.sort()
        runs, start = [], cols[0]
        for a, b in zip(cols, cols[1:] + [None]):
            if b != a + 1:
                runs.append((start, a)); start = b
        for c0, c1 in runs:
            x0, x1, y0, y1 = c0 * PX, (c1 + 1) * PX, r * PX, (r + 1) * PX
            pen.moveTo((x0, y0)); pen.lineTo((x0, y1)); pen.lineTo((x1, y1)); pen.lineTo((x1, y0)); pen.closePath()
    return pen.glyph()

order = ['.notdef']
glyphs = {'.notdef': draw(set())}
cm = {}
for ch, (base, acc) in CHARS.items():
    px = set(bitmap(base))
    for cols, dr in ACC[acc]:
        for c in cols:
            px.add((c, TOP + dr))
    name = 'u%04X' % ord(ch)
    order.append(name)
    glyphs[name] = draw(px)
    cm[ord(ch)] = name

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(cm)
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({n: (1000, 0) for n in order})
fb.setupHorizontalHeader(ascent=1000, descent=0)
fb.setupNameTable({'familyName': 'PS2P Accents', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=1000, sTypoDescender=0, sTypoLineGap=0, usWinAscent=1375, usWinDescent=374)
fb.setupPost()
fb.font.flavor = 'woff'
fb.save('src/fonts/ps2p-accents.woff')
print('ok', len(cm), 'glyphes')
