# Three Metro's wordmarks built from Outfit 600 outlines plus constructed parts.
import math
from glyphs import word
INK="#0f0f0f"; S=200; s=S/1000; BASE=200; W=600; TR=-3
def svg(w,body,h=256): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h}" width="{w:.0f}" height="{h}"><title>Metro\'s</title>{body}</svg>\n'
def save(n,b,w,h=256): open(n,"w").write(svg(w,b,h))
def P(d,fill=INK,rule=""): return f'<path{" fill-rule=\"evenodd\"" if rule else ""} d="{d}" fill="{fill}"/>'
def rr(x,y,w,h,r):
    return (f'M{x+r:.1f} {y:.1f}H{x+w-r:.1f}A{r} {r} 0 0 1 {x+w:.1f} {y+r:.1f}V{y+h-r:.1f}A{r} {r} 0 0 1 {x+w-r:.1f} {y+h:.1f}'
            f'H{x+r:.1f}A{r} {r} 0 0 1 {x:.1f} {y+h-r:.1f}V{y+r:.1f}A{r} {r} 0 0 1 {x+r:.1f} {y:.1f}Z')
def leaf(cx,cy,L,ang,k=0.62):
    a=math.radians(ang); dx=math.cos(a)*L/2; dy=math.sin(a)*L/2; r=L*k
    x1,y1,x2,y2=cx-dx,cy-dy,cx+dx,cy+dy
    return f'M{x1:.1f} {y1:.1f}A{r:.1f} {r:.1f} 0 0 1 {x2:.1f} {y2:.1f}A{r:.1f} {r:.1f} 0 0 1 {x1:.1f} {y1:.1f}Z'
TH=131*s            # Outfit 600 stem
ASC=BASE-144.6      # apostrophe / ascender top

# ---------- A · Route
def route(x0=8, accent=INK):
    # Monoline M as a metro line: two uprights, a V into the valley, a station dot there.
    sw=TH; h=144.6-2; mw=196; xl=x0+sw/2; xr=xl+mw-sw; top=BASE-h+sw/2; vy=top+(xr-xl)/2
    M=(f'<path d="M{xl:.1f} {BASE:.1f}V{top:.1f}L{(xl+xr)/2:.1f} {vy:.1f}L{xr:.1f} {top:.1f}V{BASE:.1f}" fill="none" '
       f'stroke="{INK}" stroke-width="{sw:.1f}" stroke-linejoin="round"/>')
    dot=f'<circle cx="{(xl+xr)/2:.1f}" cy="{vy+2:.1f}" r="{sw*0.9:.1f}" fill="{accent}"/>'
    d,a,_=word("etro's",W,S,x=x0+mw+16,baseline=BASE,track=TR)
    return M+dot+P(d), a

# ---------- B · Shoot: lowercase, the apostrophe grows as a leaf
def shoot(x0=8, accent=INK):
    d1,a1,b1 = word("metro",W,S,x=x0,baseline=BASE,track=TR)
    xo=b1[4][3]; lx=xo+24; d2,a2,_=word("s",W,S,x=xo+50,baseline=BASE)
    return P(d1+" "+d2)+P(leaf(lx-2, ASC+24, 64, -66), accent), a2

# ---------- C · Tile: Metro's with an app-tile o and a tile for the apostrophe
def tile(x0=8, accent=INK):
    d1,a1,b1 = word("Metr",W,S,x=x0,baseline=BASE,track=TR)
    ox=a1+2; ow=104; oh=101; oy=BASE-98.7
    ring = rr(ox,oy,ow,oh,30)+" "+rr(ox+27.5,oy+23,ow-55,oh-46,8)
    ax=ox+ow+16; ts=27; th2=56
    d2,a2,_=word("s",W,S,x=ax+ts+12,baseline=BASE)
    return P(d1+" "+d2)+P(ring,INK,1)+P(rr(ax,ASC,ts,th2,11),accent), a2

for n,f in [("a",route),("b",shoot),("c",tile)]:
    body,w=f(); save(f"wm/{n}-wordmark.svg",body,w+10)

# ---------- small marks for icons (256 square), cut from each wordmark
def centre(body, w, h, cx=128, cy=124, scale=1.0):
    return f'<g transform="translate({cx-w*scale/2:.1f} {cy-h*scale/2:.1f}) scale({scale})">{body}</g>'
def sym_a(accent=INK):
    sw=TH; mw=196; xl=sw/2; xr=xl+mw-sw; top=sw/2; vy=top+(xr-xl)/2
    b=(f'<path d="M{xl:.1f} {142.6:.1f}V{top:.1f}L{(xl+xr)/2:.1f} {vy:.1f}L{xr:.1f} {top:.1f}V142.6" fill="none" stroke="{INK}" stroke-width="{sw:.1f}" stroke-linejoin="round"/>'
       f'<circle cx="{(xl+xr)/2:.1f}" cy="{vy+2:.1f}" r="{sw*0.9:.1f}" fill="{accent}"/>')
    return centre(b, mw, 142.6, scale=1.1)
def sym_b(accent=INK):
    d,a,b=word("m",W,S,x=0,baseline=145); m=b[0]
    body=f'<g transform="translate(0 10)">'+P(d)+P(leaf(m[3]+22, 145-144.6+24, 64, -66), accent)+'</g>'
    return centre(body, m[3]+44, 157, cy=128, scale=1.2)
def sym_c(accent=INK):
    ow=104; oh=101; ring=rr(0,45.9,ow,oh,30)+" "+rr(27.5,45.9+23,ow-55,oh-46,8)
    body=P(ring,INK,1)+P(rr(ow+16,0,27,56,11),accent)
    return centre(body, ow+43, 147, scale=1.45)
for n,f in [("a",sym_a),("b",sym_b),("c",sym_c)]:
    save(f"wm/{n}-symbol.svg", f(), 256)
# colour versions on the site's two grounds
for n,(f,sf) in {"a":(route,sym_a),"b":(shoot,sym_b),"c":(tile,sym_c)}.items():
    for mode,bg,ink,acc in [("dark","#0f0f0f","#f4f4ef","#dafa9c"),("light","#cfd6c5","#0f0f0f","#3e6a0c")]:
        body,w=f(accent="ACC"); body=body.replace(INK,ink).replace("ACC",acc)
        open(f"wm/{n}-{mode}.svg","w").write(svg(w*0.7+90,f'<rect width="100%" height="100%" rx="28" fill="{bg}"/><g transform="translate(40 38) scale(.7)">{body}</g>'))
        sb=sf(accent="ACC").replace(INK,ink).replace("ACC",acc)
        open(f"wm/{n}-icon-{mode}.svg","w").write(svg(256,f'<rect width="256" height="256" rx="56" fill="{bg}"/><g transform="translate(128 128) scale(.72) translate(-128 -128)">{sb}</g>'))
