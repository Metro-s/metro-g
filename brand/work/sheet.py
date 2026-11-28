import sys
from PIL import Image
out=sys.argv[1]; rows=[["renders/a-s.png","renders/b-s.png","renders/c-s.png"],["renders/a-l.png"],["renders/b-l.png"],["renders/c-l.png"]]
ims=[[Image.open(p).convert("RGBA") for p in r] for r in rows]
W=max(sum(i.width+40 for i in r) for r in ims)+40; H=sum(max(i.height for i in r)+40 for r in ims)+40
c=Image.new("RGB",(W,H),"white"); y=40
for r in ims:
    x=40
    for i in r: c.paste(i,(x,y),i); x+=i.width+40
    y+=max(i.height for i in r)+40
c.save(out)
