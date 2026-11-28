# Final masters for the Metro's logo (concept C, wordmark inside a solid tile).
import re
from wm import tile, rr, INK
OUT="../final/"
DARK="#0f0f0f"; LIGHT="#f4f4ef"; LIME="#dafa9c"; GREEN="#3e6a0c"; WHITE="#ffffff"
body,_ = tile(x0=0, accent="ACC")
paths = re.findall(r'<path( fill-rule="evenodd")? d="([^"]+)" fill="([^"]+)"/>', body)
# Merge overlapping glyph pieces into clean outlines (skia-pathops), so evenodd and knock-outs are safe.
import pathops
from fontTools.svgLib.path import parse_path
from fontTools.pens.svgPathPen import SVGPathPen
def to_pp(d, evenodd=False):
    p=pathops.Path(); parse_path(d, p.getPen())
    if evenodd: p.fillType=pathops.FillType.EVEN_ODD
    return p
def to_d(p):
    pen=SVGPathPen(None, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip(".")); p.draw(pen); return pen.getCommands()
glyphs=pathops.Path()
for rule,d,f in paths:
    if f==INK: glyphs=pathops.op(glyphs, to_pp(d, bool(rule)), pathops.PathOp.UNION)
glyphs.simplify()
LETTERS_PP=glyphs; letters=to_d(glyphs)
APOS_PP=to_pp(" ".join(d for _,d,f in paths if f=="ACC")); apos=to_d(APOS_PP)
WORD_W=681; TOP=58; BOT=202
def svg(W,H,b,t="Metro's logo"): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><title>{t}</title>{b}</svg>\n'
def placed(W,H,pad):
    sc=(W-2*pad)/WORD_W; return f'translate({pad:.2f} {(H-(BOT-TOP)*sc)/2-TOP*sc:.2f}) scale({sc:.5f})'
def tile_logo(W,H,r,pad,bg,ink,acc):
    return svg(W,H,f'<path d="{rr(0,0,W,H,r)}" fill="{bg}"/><g transform="{placed(W,H,pad)}"><path fill-rule="evenodd" d="{letters}" fill="{ink}"/><path d="{apos}" fill="{acc}"/></g>')
def knockout(W,H,r,pad,col=DARK):
    # one colour: the letters are cut out of the tile (boolean difference), so it prints in any single ink
    from fontTools.pens.transformPen import TransformPen
    sc=(W-2*pad)/WORD_W; tx=pad; ty=(H-(BOT-TOP)*sc)/2-TOP*sc
    ink=pathops.Path(); tp=TransformPen(ink.getPen(), (sc,0,0,sc,tx,ty))
    pathops.op(LETTERS_PP, APOS_PP, pathops.PathOp.UNION).draw(tp)
    cut=pathops.op(to_pp(rr(0,0,W,H,r)), ink, pathops.PathOp.DIFFERENCE)
    return svg(W,H,f'<path fill-rule="evenodd" d="{to_d(cut)}" fill="{col}"/>')
def wordmark(ink,acc,pad=8):
    W=WORD_W+2*pad; H=BOT-TOP+2*pad
    return svg(W,H,f'<g transform="translate({pad} {pad-TOP})"><path fill-rule="evenodd" d="{letters}" fill="{ink}"/><path d="{apos}" fill="{acc}"/></g>',"Metro's")
def small(bg,ink,acc):
    ow=104; oh=101; ring=rr(0,45.9,ow,oh,30)+" "+rr(27.5,45.9+23,ow-55,oh-46,8)
    sc=1.15; w=(ow+43)*sc; h=147*sc
    g=f'<g transform="translate({128-w/2:.1f} {128-h/2:.1f}) scale({sc})"><path fill-rule="evenodd" d="{ring}" fill="{ink}"/><path d="{rr(ow+16,0,27,56,11)}" fill="{acc}"/></g>'
    return svg(256,256,f'<path d="{rr(0,0,256,256,64)}" fill="{bg}"/>'+g,"Metro's")
files={
 "metros-logo-wide.svg":        tile_logo(560,200,56,56,GREEN,WHITE,LIME),
 "metros-logo-wide-dark.svg":   tile_logo(560,200,56,56,DARK,LIGHT,LIME),
 "metros-logo-wide-onecolour.svg": knockout(560,200,56,56),
 "metros-logo-square.svg":      tile_logo(256,256,64,30,GREEN,WHITE,LIME),
 "metros-logo-square-dark.svg": tile_logo(256,256,64,30,DARK,LIGHT,LIME),
 "metros-logo-square-onecolour.svg": knockout(256,256,64,30),
 "metros-wordmark.svg":          wordmark(DARK,GREEN),
 "metros-wordmark-reversed.svg": wordmark(LIGHT,LIME),
 "metros-mark-small.svg":        small(GREEN,WHITE,LIME),
 "metros-mark-small-dark.svg":   small(DARK,LIGHT,LIME),
}
for n,s in files.items(): open(OUT+n,"w").write(s)
print("\n".join(files))
