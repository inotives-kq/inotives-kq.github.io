#!/usr/bin/env python3
"""Animated true-pixel New Year scene: fireworks over a torii, slime in a party hat.

Sprite-sheet route (what kq learned making sprites): one master scene drawn
on the native 320x180 pixel grid, then 16 frames of it in a 4x4 sheet
(1280x720). The viewer steps frame to frame at 8 fps with
nearest-neighbour scaling only — no smoothing, no CSS transforms faking
the motion. Each firework runs the same 16-frame cycle offset by 4 frames
(launch -> burst -> embers -> dark), so the loop is seamless: at any frame
one burst is opening, one is fading, one rocket is climbing.
Limited palette, binary shapes, hard pixel edges throughout."""
from PIL import Image, ImageDraw
import math, random

random.seed(2027)
W, H = 320, 180
FRAMES, COLS = 16, 4
ROWS = FRAMES // COLS
FPS = 8

STARS = [(random.randrange(W), random.randrange(110),
          random.choice([(255, 255, 220), (200, 210, 255), (255, 230, 180)]),
          random.randrange(4)) for _ in range(90)]
GRASS = [(random.randrange(W), random.randrange(150, 178)) for _ in range(70)]

# (cx, cy, max radius, colour, core colour, cycle offset, launch x)
BURSTS = [
    (62, 46, 30, (255, 120, 160), (255, 210, 120), 0, 58),
    (160, 34, 24, (120, 220, 255), (190, 255, 220), 4, 156),
    (238, 58, 20, (255, 190, 80), (255, 240, 170), 8, 234),
    (112, 78, 14, (190, 150, 255), (255, 200, 240), 12, 110),
]


def dim(col, steps):
    """Fade a colour toward the night sky in hard palette steps."""
    sky = (26, 22, 52)
    f = max(0.0, 1.0 - 0.28 * steps)
    return tuple(int(s + (c - s) * f) for c, s in zip(col, sky))


def draw_firework(d, burst, frame):
    cx, cy, r_max, col, core, offset, launch_x = burst
    age = (frame - offset) % FRAMES
    if age >= 14:  # rocket climbing, two frames before the burst
        t = (age - 13) / 3  # 1/3, 2/3 of the way up
        x = int(launch_x + (cx - launch_x) * t)
        y = int(150 + (cy - 150) * t)
        d.rectangle([x, y, x + 1, y + 1], fill=(255, 240, 190))
        for i in range(1, 5):  # spark trail below the rocket
            d.point((x + (i % 2), y + i * 2), fill=dim((255, 190, 90), i - 1))
        return
    if age >= 12:  # dark beat before the next launch
        return
    # Burst: radius eases out over 6 frames, sparks then fall as embers.
    grow = (0.3, 0.62, 0.85, 1.0)[min(age, 3)]  # fast open, then hold
    r = r_max * grow
    fade = 0 if age < 7 else age - 6  # palette steps down from frame 7
    droop = max(0, age - 6) ** 2 * 0.55  # gravity on late sparks
    for a in range(0, 360, 15):
        rad = math.radians(a)
        for t in (0.45, 0.7, 0.88, 1.0):
            x = int(cx + math.cos(rad) * r * t)
            y = int(cy + math.sin(rad) * r * t * 0.92 + droop * t)
            c = core if t == 1.0 else col
            if fade:
                c = dim(c, fade + (0 if t == 1.0 else 1))
            d.rectangle([x, y, x + 1, y + 1], fill=c)
            if 1 <= age <= 6:  # short trail one step behind each outer spark
                tx = int(cx + math.cos(rad) * r * 0.88)
                ty = int(cy + math.sin(rad) * r * 0.88 * 0.92)
                d.point((tx, ty), fill=dim(col, 2))
    if age <= 1:  # white flash core on the opening frames
        s = 2 - age
        d.rectangle([cx - s, cy - s, cx + s, cy + s], fill=(255, 255, 255))


def draw_frame(frame):
    img = Image.new("RGB", (W, H), (16, 14, 38))
    d = ImageDraw.Draw(img)
    # sky bands + twinkling stars (a quarter dim each frame)
    for y in range(H):
        t = (y // 18) / 10  # 10 hard sky bands, not a smooth gradient
        d.line([(0, y), (W, y)], fill=(int(16 + 20 * t), int(14 + 10 * t), int(38 + 22 * t)))
    for x, y, c, phase in STARS:
        d.point((x, y), fill=dim(c, 2) if phase == frame % 4 else c)
    # crescent moon
    d.ellipse([272, 14, 296, 38], fill=(245, 238, 200))
    d.ellipse([264, 10, 288, 34], fill=(16, 14, 38))
    for burst in BURSTS:
        draw_firework(d, burst, frame)
    # distant hills + ground
    d.polygon([(0, 132), (60, 116), (120, 130), (190, 114), (260, 128),
               (320, 118), (320, 180), (0, 180)], fill=(28, 34, 62))
    d.rectangle([0, 148, W, H], fill=(24, 44, 52))
    for x, y in GRASS:
        d.point((x, y), fill=(70, 140, 110))
    # torii
    red, dark = (196, 52, 52), (140, 32, 40)
    d.rectangle([128, 92, 192, 100], fill=red)
    d.rectangle([122, 88, 198, 93], fill=dark)
    d.rectangle([136, 108, 184, 114], fill=red)
    d.rectangle([140, 100, 147, 152], fill=red)
    d.rectangle([173, 100, 180, 152], fill=red)
    d.rectangle([157, 100, 163, 108], fill=dark)
    # lanterns, flickering on alternate frames
    for i, x in enumerate((132, 184)):
        lit = (frame + i) % 2 == 0
        d.line([(x, 100), (x, 108)], fill=(240, 220, 160))
        d.ellipse([x - 4, 108, x + 4, 118], fill=(255, 190, 80) if lit else (235, 165, 65))
        d.ellipse([x - 2, 110, x + 2, 116], fill=(255, 230, 150) if lit else (255, 205, 110))
    # path
    d.polygon([(150, 152), (170, 152), (182, 180), (138, 180)], fill=(90, 86, 96))
    # slime in a party hat, bobbing on the shared anchor (feet stay planted,
    # body squashes — per-frame bbox alignment would flatten the bob)
    bob = (0, -1, -2, -1)[frame % 4]
    squash = 1 if bob == 0 else 0
    sx, sy = 160, 158 + bob
    d.ellipse([sx - 16 - squash, sy - 14, sx + 16 + squash, sy + 10 - bob], fill=(110, 220, 170))
    d.ellipse([sx - 16 - squash, sy - 14, sx + 16 + squash, sy + 10 - bob], outline=(50, 140, 105))
    d.ellipse([sx - 10, sy - 11, sx - 2, sy - 5], fill=(180, 250, 215))
    d.ellipse([sx - 8, sy - 4, sx - 4, sy + 2], fill=(20, 30, 40))
    d.ellipse([sx + 4, sy - 4, sx + 8, sy + 2], fill=(20, 30, 40))
    d.arc([sx - 4, sy + 1, sx + 4, sy + 7], 0, 180, fill=(20, 30, 40))
    d.ellipse([sx - 13, sy + 1, sx - 8, sy + 5], fill=(255, 160, 170))
    d.ellipse([sx + 8, sy + 1, sx + 13, sy + 5], fill=(255, 160, 170))
    d.polygon([(sx - 7, sy - 13), (sx + 7, sy - 13), (sx, sy - 30)], fill=(255, 120, 160))
    for i, yy in enumerate(range(sy - 26, sy - 13, 4)):
        w = 2 + i
        d.line([(sx - w, yy), (sx + w, yy)], fill=(255, 220, 120))
    d.ellipse([sx - 3, sy - 34, sx + 3, sy - 28], fill=(255, 230, 120))
    return img


def main():
    frames = [draw_frame(f) for f in range(FRAMES)]
    sheet = Image.new("RGB", (W * COLS, H * ROWS))
    for i, fr in enumerate(frames):
        sheet.paste(fr, ((i % COLS) * W, (i // COLS) * H))
    sheet.save("new-year-fireworks-sheet.png")
    frames[6].save("new-year-fireworks-320x180.png")  # poster still
    frames[6].resize((W * 4, H * 4), Image.NEAREST).save("new-year-fireworks-preview.png")
    sheet.resize((W * COLS // 2, H * ROWS // 2), Image.NEAREST).save(
        "new-year-fireworks-contact.png")
    gif = [fr.resize((W * 2, H * 2), Image.NEAREST) for fr in frames]
    gif[0].save("new-year-fireworks.gif", save_all=True, append_images=gif[1:],
                duration=1000 // FPS, loop=0)
    colours = len(sheet.getcolors(maxcolors=1 << 20))
    print(f"saved {FRAMES} frames, sheet {sheet.size}, {colours} colours, {FPS} fps")


if __name__ == "__main__":
    main()
