#!/usr/bin/env python3
"""Author 32x32 campfire, 4 flame frames, as deterministic-pixel-art grid specs.
Spec is source art; renders via ~/workspace/tools/deterministic-pixel-art/bin/dpa
"""
import json, math, subprocess, pathlib
HERE = pathlib.Path(__file__).parent
DPA = str(pathlib.Path.home()/"workspace/tools/deterministic-pixel-art/bin/dpa")
PAL = {".":None,"k":"#1B1426","s":"#6E6A7A","S":"#9A94A8","d":"#4A4458",
       "l":"#7A4A26","L":"#A9713A","e":"#E8C39A",
       "r":"#D93A2B","o":"#F07D1E","y":"#FFC93C","w":"#FFF3C4","g":"#3E7A3A"}
W=H=32
def frame(f):
    g=[["."]*W for _ in range(H)]
    def put(x,y,c):
        if 0<=x<W and 0<=y<H: g[y][x]=c
    # ground shadow / grass tufts
    for x in range(4,28):
        if abs(x-15.5)<11: put(x,29,"d")
    for x in (3,5,26,28):
        put(x,28,"g"); put(x,27,"g")
    # stones ring (back then front)
    stones=[(6,25),(10,26),(15,27),(20,26),(24,25),(8,27),(22,27)]
    for cx,cy in stones:
        for dy in range(-2,2):
            for dx in range(-3,4):
                if (dx/3)**2+(dy/1.6)**2<=1:
                    put(cx+dx,cy+dy,"k" if dy==1 or abs(dx)==3 else ("S" if dy==-1 and dx<0 else "s"))
    # crossed logs
    for t in range(15):
        x=8+t; y=26-round(t*0.28)
        for dy in (0,1): put(x,y+dy,"l" if dy else "L")
        x2=23-t; y2=26-round(t*0.28)
        for dy in (0,1): put(x2,y2+dy,"l" if dy else "L")
    for cx,cy in ((8,26),(23,26)):  # log ends
        put(cx,cy,"e"); put(cx,cy-1,"e")
    # flame: teardrop layers, lean/height vary per frame
    lean=[0,1,0,-1][f]; tall=[0,1,2,1][f]
    layers=[("r",7.5,15+tall,24),("o",5.5,12+tall,24),("y",3.6,9+tall,24),("w",1.8,6,24)]
    for c,half,height,base in layers:
        for y in range(base-height,base+1):
            t=(base-y)/height  # 0 base ->1 tip
            w=half*math.sin(math.pi*(0.15+0.7*(1-t))) if t<1 else 0.6
            w*= (1-t*0.55)
            cx=15.5+lean*t*2 + (1 if f==1 and t>0.7 else 0)
            for x in range(W):
                if abs(x-cx)<=w: put(x,y,c)
    # embers
    for i,(ex,ey) in enumerate([(11,8),(20,6),(17,3),(13,5)]):
        if i%4!=f: put(ex+((f+i)%3)-1,ey-((f+i)%2),"y" if i%2 else "o")
    return ["".join(r) for r in g]

specs=[]
for f in range(4):
    spec={"version":1,"kind":"grid","palette":PAL,"rows":frame(f)}
    p=HERE/f"campfire-{f}.json"; p.write_text(json.dumps(spec,indent=1))
    out=HERE/f"campfire-{f}.png"
    r=subprocess.run([DPA,"render","--spec",str(p),"--out",str(out),
        "--preview",str(HERE/f"campfire-{f}-8x.png"),"--preview-background","172033",
        "--scale","8","--max-colors","16","--binary-alpha","--compact"],
        capture_output=True,text=True)
    print(f, r.stdout.strip()[-300:], r.stderr.strip()[-200:])
    specs.append(out)

from PIL import Image
frames=[Image.open(p).convert("RGBA") for p in specs]
sheet=Image.new("RGBA",(128,32),(0,0,0,0))
for i,im in enumerate(frames): sheet.paste(im,(i*32,0),im)
sheet.save(HERE/"campfire-sheet.png")
sheet.resize((512,128),Image.NEAREST).save(HERE/"campfire-sheet-4x.png")
bg=[Image.alpha_composite(Image.new("RGBA",(32,32),(23,32,51,255)),im).resize((256,256),Image.NEAREST) for im in frames]
bg[0].save(HERE/"campfire.gif",save_all=True,append_images=bg[1:],duration=180,loop=0)
# preview composite
prev=Image.new("RGB",(1040,420),(23,32,51))
for i,im in enumerate(bg): prev.paste(im,(16+i*258,16))
prev.resize((1040,420)).save(HERE/"preview.png")
print("sheet",sheet.size,"colours",len(set(sheet.getdata())))
