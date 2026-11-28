# Outfit letters as SVG path data at a given weight (fontTools).
import sys, functools
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

@functools.lru_cache(None)
def font(w):
    f = TTFont("Outfit.ttf"); return instantiateVariableFont(f, {"wght": w})

def word(text, w=500, size=200, x=0, baseline=0, track=0):
    """path d, total advance; size = units per em scaled to px"""
    f = font(w); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f["head"].unitsPerEm
    s = size / upm; pen = SVGPathPen(gs); cx = x; boxes = []
    for ch in text:
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, cx, baseline))
        gs[g].draw(tp)
        bp = BoundsPen(gs); gs[g].draw(bp)
        if bp.bounds: b = bp.bounds; boxes.append((ch, cx + b[0]*s, baseline - b[3]*s, cx + b[2]*s, baseline - b[1]*s))
        cx += gs[g].width * s + track
    return pen.getCommands(), cx, boxes

if __name__ == "__main__":
    d, adv, boxes = word(sys.argv[1], int(sys.argv[2]), 200)
    print(adv); [print(b) for b in boxes]
