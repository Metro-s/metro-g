# Concept C with the wordmark inside the icon: a solid tile and an o-shaped frame, square and wide.
from wm import tile, rr, INK
WORD_W=681; TOP=58; BOT=202          # wordmark extent (cap top to baseline + overshoot)
def word(sc, x, y, ink, acc):
    b,_=tile(x0=0, accent="ACC"); b=b.replace(INK,ink).replace("ACC",acc)
    return f'<g transform="translate({x:.1f} {y:.1f}) scale({sc:.4f})">{b}</g>'
def place(W,H,pad):
    sc=(W-2*pad)/WORD_W; h=(BOT-TOP)*sc
    return sc, pad, (H-h)/2 - TOP*sc
def svg(W,H,body,t="Metro's logo"): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><title>{t}</title>{body}</svg>\n'
def solid(W,H,r,bg,ink,acc,pad):
    sc,x,y=place(W,H,pad); return svg(W,H,f'<path d="{rr(0,0,W,H,r)}" fill="{bg}"/>'+word(sc,x,y,ink,acc))
def frame(W,H,r,ink,acc,pad,bg=None):
    sc,x,y=place(W,H,pad); sw=27.5*sc*1.0   # frame weight = the letters' o
    ring=rr(0,0,W,H,r)+" "+rr(sw,sw,W-2*sw,H-2*sw,max(r-sw,4))
    under=f'<path d="{rr(0,0,W,H,r)}" fill="{bg}"/>' if bg else ""
    return svg(W,H,under+f'<path fill-rule="evenodd" d="{ring}" fill="{ink}"/>'+word(sc,x,y,ink,acc))
D=dict(ink="#f4f4ef",acc="#dafa9c",bg="#0f0f0f"); L=dict(ink="#0f0f0f",acc="#3e6a0c",bg="#cfd6c5")
out={
 # 1 · solid tile
 "solid-square-black.svg": solid(256,256,64,"#0f0f0f","#ffffff","#ffffff",30),
 "solid-square-dark.svg":  solid(256,256,64,"#0f0f0f","#f4f4ef","#dafa9c",30),
 "solid-square-green.svg": solid(256,256,64,"#3e6a0c","#ffffff","#dafa9c",30),
 "solid-wide-dark.svg":    solid(560,200,56,"#0f0f0f","#f4f4ef","#dafa9c",56),
 "solid-wide-green.svg":   solid(560,200,56,"#3e6a0c","#ffffff","#dafa9c",56),
 # 2 · frame (a big version of the square o)
 "frame-square-black.svg": frame(256,256,74,"#0f0f0f","#0f0f0f",40),
 "frame-square-dark.svg":  frame(256,256,74,D["ink"],D["acc"],40,bg=D["bg"]),
 "frame-square-light.svg": frame(256,256,74,L["ink"],L["acc"],40,bg=L["bg"]),
 "frame-wide-dark.svg":    frame(560,200,58,D["ink"],D["acc"],64,bg=D["bg"]),
 "frame-wide-light.svg":   frame(560,200,58,L["ink"],L["acc"],64,bg=L["bg"]),
}
for n,s in out.items(): open("icon/"+n,"w").write(s)
