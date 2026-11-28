import math
from glyphs import word
INK="#0f0f0f"
def svg(w,h,body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>\n'
def save(n,s): open(n,"w").write(s)

def lockup(name, symbol_body, text, wt, gap=56, sym=256, size=150):
    d, adv, boxes = word(text, wt, size)
    xh_top = min(b[2] for b in boxes); # cap/asc top (negative)
    h = sym; base = sym/2 + (-xh_top)/2 - 4  # centre the letters' height on the symbol
    x0 = sym + gap
    d, adv, _ = word(text, wt, size, x=x0, baseline=base)
    save(name, svg(int(x0+adv+8), h, symbol_body + f'<path d="{d}" fill="{INK}"/>'))

# ---- A · Route: the M as one metro line, three stations
A = (f'<path d="M58 190V70L128 150L198 70V190" fill="none" stroke="{INK}" stroke-width="30" stroke-linejoin="round"/>'
     f'<circle cx="58" cy="190" r="27" fill="{INK}"/><circle cx="198" cy="190" r="27" fill="{INK}"/>'
     f'<path fill-rule="evenodd" fill="{INK}" d="M128 122a28 28 0 1 1 0 56a28 28 0 1 1 0-56zm0 16a12 12 0 1 0 0 24a12 12 0 1 0 0-24z"/>')
save("a-symbol.svg", svg(256,256,A)); lockup("a-lockup.svg", A, "Metro's", 500)

# ---- B · Shoot: lowercase m, its apostrophe a leaf
def leaf(cx, cy, L, ang=-60, k=0.62):
    # lens between two points L apart, rotated; k = arc radius factor
    a=math.radians(ang); dx=math.cos(a)*L/2; dy=math.sin(a)*L/2
    x1,y1,x2,y2=cx-dx,cy-dy,cx+dx,cy+dy; r=L*k
    return f'M{x1:.1f} {y1:.1f}A{r:.1f} {r:.1f} 0 0 1 {x2:.1f} {y2:.1f}A{r:.1f} {r:.1f} 0 0 1 {x1:.1f} {y1:.1f}Z'
dm, adv, bx = word("m", 600, 300)
mx = (256-adv)/2 - 22; dm, adv, bx = word("m", 600, 300, x=mx, baseline=212)
b = bx[0]
B = f'<path d="{dm}" fill="{INK}"/><path d="{leaf(b[3]+30, b[2]+2, 76)}" fill="{INK}"/>'
save("b-symbol.svg", svg(256,256,B))
# wordmark: metro + leaf + s
size=170; d1,a1,bx1 = word("metro",500,size,x=4,baseline=200)
lx = a1+30; d2,a2,_ = word("s",500,size,x=lx+40,baseline=200)
top = min(b[2] for b in bx1)
save("b-lockup.svg", svg(int(a2+8),256, f'<path d="{d1} {d2}" fill="{INK}"/><path d="{leaf(lx+6, top+12, 52)}" fill="{INK}"/>'))

# ---- C · Stack: three app windows, one after another
def rr(x,y,w,h,r): return f'M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z'
s=128; o=44; g=16  # tile, offset, gap
x0,y0 = 128-(s+2*o)/2, 128-(s+2*o)/2
back=[(x0+2*o,y0),(x0+o,y0+o)]; front=(x0,y0+2*o)
parts=[]
# draw back to front: each tile minus the next tile grown by the gap
tiles=[back[0],back[1],front]
for i,(x,y) in enumerate(tiles):
    d=rr(x,y,s,s,34)
    if i<2:
        nx,ny=tiles[i+1]; d+=" "+rr(nx-g,ny-g,s+2*g,s+2*g,34+g)
        parts.append(f'<path fill-rule="evenodd" d="{d}" fill="{INK}" clip-path="url(#c{i})"/>')
    else: parts.append(f'<path d="{d}" fill="{INK}"/>')
