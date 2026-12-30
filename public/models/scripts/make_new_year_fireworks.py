#!/usr/bin/env python3
"""True-pixel New Year scene: fireworks over a torii, slime in a party hat.
Authored at native 320x180, limited palette, nearest-neighbour upscale x4."""
from PIL import Image, ImageDraw
import math, random
random.seed(2027)
W,H=320,180
img=Image.new("RGB",(W,H),(16,14,38)); d=ImageDraw.Draw(img)
# sky bands + stars
for y in range(H):
    t=y/H; d.line([(0,y),(W,y)],fill=(int(16+20*t),int(14+10*t),int(38+22*t)))
for _ in range(90):
    x,y=random.randrange(W),random.randrange(110); c=random.choice([(255,255,220),(200,210,255),(255,230,180)])
    d.point((x,y),fill=c)
# moon
d.ellipse([272,14,296,38],fill=(245,238,200)); d.ellipse([264,10,288,34],fill=(22,20,52))
def firework(cx,cy,r,col,core):
    for a in range(0,360,15):
        rad=math.radians(a)
        for t in (0.55,0.78,1.0):
            x,y=int(cx+math.cos(rad)*r*t),int(cy+math.sin(rad)*r*t*0.92)
            d.rectangle([x,y,x+1,y+1],fill=col if t<1 else core)
    d.rectangle([cx-1,cy-1,cx+1,cy+1],fill=(255,255,255))
firework(62,46,30,(255,120,160),(255,210,120))
firework(160,34,24,(120,220,255),(190,255,220))
firework(238,58,20,(255,190,80),(255,240,170))
firework(112,78,14,(190,150,255),(255,200,240))
# distant hills + ground
d.polygon([(0,132),(60,116),(120,130),(190,114),(260,128),(320,118),(320,180),(0,180)],fill=(28,34,62))
d.rectangle([0,148,W,H],fill=(24,44,52))
for _ in range(70):
    x,y=random.randrange(W),random.randrange(150,178); d.point((x,y),fill=(70,140,110))
# torii (simple, centred-left)
red=(196,52,52); dark=(140,32,40)
d.rectangle([128,92,192,100],fill=red)          # top beam
d.rectangle([122,88,198,93],fill=dark)
d.rectangle([136,108,184,114],fill=red)          # second beam
d.rectangle([140,100,147,152],fill=red); d.rectangle([173,100,180,152],fill=red)
d.rectangle([157,100,163,108],fill=dark)
# lanterns hanging
for x in (132,184):
    d.line([(x,100),(x,108)],fill=(240,220,160)); d.ellipse([x-4,108,x+4,118],fill=(255,190,80)); d.ellipse([x-2,110,x+2,116],fill=(255,230,150))
# path
d.polygon([(150,152),(170,152),(182,180),(138,180)],fill=(90,86,96))
# slime with party hat, front centre
sx,sy=160,158
d.ellipse([sx-16,sy-14,sx+16,sy+10],fill=(110,220,170))
d.ellipse([sx-16,sy-14,sx+16,sy+10],outline=(50,140,105))
d.ellipse([sx-10,sy-11,sx-2,sy-5],fill=(180,250,215))
d.ellipse([sx-8,sy-4,sx-4,sy+2],fill=(20,30,40)); d.ellipse([sx+4,sy-4,sx+8,sy+2],fill=(20,30,40))
d.arc([sx-4,sy+1,sx+4,sy+7],0,180,fill=(20,30,40))
d.ellipse([sx-13,sy+1,sx-8,sy+5],fill=(255,160,170)); d.ellipse([sx+8,sy+1,sx+13,sy+5],fill=(255,160,170))
d.polygon([(sx-7,sy-13),(sx+7,sy-13),(sx,sy-30)],fill=(255,120,160))
for i,yy in enumerate(range(sy-26,sy-13,4)):
    w=2+i; d.line([(sx-w,yy),(sx+w,yy)],fill=(255,220,120))
d.ellipse([sx-3,sy-34,sx+3,sy-28],fill=(255,230,120))
img.save("new-year-fireworks-320x180.png")
img.resize((W*4,H*4),Image.NEAREST).save("new-year-fireworks-preview.png")
print("saved")
