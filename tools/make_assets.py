#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL only, offline).
Draws the real UI language: coral proscenium maquette, scene blocks, metrics."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
BG, CORAL, AMBER, CREAM, MUTED, CURTAIN = (29,15,20),(255,122,89),(255,179,92),(255,243,238),(255,181,157),(142,36,56)
SCENES=[("Arrival",14,60),("Kitchen",18,49),("Storm",12,83),("Letters",16,31),("Festival",15,92),("First light",10,51)]

def font(sz,bold=False):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p,sz)
    return ImageFont.load_default()

def frame(w=1200,h=760,upto=6,glow=0):
    im=Image.new("RGB",(w,h),BG); d=ImageDraw.Draw(im)
    d.text((48,36),"ARA 1349",font=font(20,True),fill=MUTED)
    d.text((48,62),"Theatre Atelier",font=font(52,True),fill=CREAM)
    d.text((48,126),"A stage maquette for theatre-inspired projects",font=font(22),fill=MUTED)
    for i,l in enumerate(["EN","PT","ES"]):
        x=980+i*62; d.rounded_rectangle([x,44,x+52,82],19,fill=CORAL if i==0 else (60,30,40))
        d.text((x+13,54),l,font=font(17,True),fill=(42,14,18) if i==0 else CREAM)
    # proscenium
    d.rounded_rectangle([48,176,w-48,540],26,fill=(23,10,16),outline=(255,122,89),width=2)
    for x in range(48,w-48,34): d.rectangle([x,176,x+17,224],fill=CURTAIN)
    d.rectangle([48,224,w-48,229],fill=AMBER)
    for side in (48,w-150):
        for x in range(side,side+102,18): d.rectangle([x,229,x+9,540],fill=CURTAIN if (x//18)%2 else (198,58,78))
    for y in range(470,536,16): d.line([170,y,w-170,y],fill=(92,54,36),width=3)
    bw=118
    for i,(name,mins,load) in enumerate(SCENES[:upto]):
        x=196+i*(bw+16); bh=70+load+ (glow if i==upto-1 else 0)
        d.rounded_rectangle([x,520-bh,x+bw,520],12,fill=CORAL if i%2==0 else AMBER)
        d.text((x+10,520-bh+12),name,font=font(16,True),fill=(42,14,18))
        d.text((x+10,520-bh+38),f"{mins} min",font=font(14),fill=(42,14,18))
        d.text((x+10,520-bh+58),f"load {load}",font=font(14),fill=(42,14,18))
    for i,(v,l) in enumerate([("71/100","Readiness"),("85","Stage minutes"),("58","Lighting cues"),("9","Peak on stage")]):
        x=48+i*278; d.rounded_rectangle([x,566,x+258,676],20,fill=(48,24,34),outline=(90,50,60))
        d.text((x+20,584),v,font=font(38,True),fill=AMBER); d.text((x+20,634),l,font=font(17),fill=MUTED)
    d.text((48,700),"Local & private - 127.0.0.1:13490 - EN / PT / ES",font=font(17),fill=MUTED)
    return im

os.makedirs(os.path.join(ROOT,"assets"),exist_ok=True)
frame().save(os.path.join(ROOT,"assets","print.png"))
frames=[frame(960,608,upto=n,glow=8).resize((960,608)) for n in range(1,7)]+[frame(960,608,6,0)]*2
frames[0].save(os.path.join(ROOT,"assets","demo.gif"),save_all=True,append_images=frames[1:],duration=650,loop=0)
print("assets written")
