"""Generates the app icon set: a glossy green tile with an eight-pointed star (Rub el Hizb)."""
import math, sys
from PIL import Image, ImageDraw, ImageFilter

OUT = sys.argv[1] if len(sys.argv) > 1 else "assets"
S = 4  # supersampling

def star_pts(cx, cy, R):
    r = R * math.cos(math.pi / 4) / math.cos(math.pi / 8)
    pts = []
    for k in range(16):
        a = -math.pi / 2 + k * math.pi / 8
        rad = R if k % 2 == 0 else r
        pts.append((cx + rad * math.cos(a), cy + rad * math.sin(a)))
    return pts

def gradient(size, top, bottom):
    g = Image.new("RGB", (1, size))
    for y in range(size):
        t = y / (size - 1)
        g.putpixel((0, y), tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return g.resize((size, size))

def draw_star(img, cx, cy, R, line, fill, stroke):
    d = ImageDraw.Draw(img)
    pts = star_pts(cx, cy, R)
    d.polygon(pts, fill=fill)
    d.line(pts + pts[:2], fill=stroke, width=int(line), joint="curve")

def tile(size, rounded, with_bg=True, star_scale=0.34):
    W = size * S
    img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    if with_bg:
        bg = gradient(W, (70, 230, 70), (8, 150, 30)).convert("RGBA")
        # soft top highlight for the glossy look
        hl = Image.new("L", (W, W), 0)
        ImageDraw.Draw(hl).ellipse((-W * 0.2, -W * 0.65, W * 1.2, W * 0.45), fill=60)
        hl = hl.filter(ImageFilter.GaussianBlur(W * 0.09))
        bg = Image.composite(Image.new("RGBA", (W, W), (255, 255, 255, 255)), bg, hl)
        mask = Image.new("L", (W, W), 0)
        if rounded:
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, W - 1, W - 1), radius=W * 0.23, fill=255)
        else:
            mask.paste(255, (0, 0, W, W))
        img.paste(bg, (0, 0), mask)
    R = W * star_scale
    draw_star(img, W / 2, W / 2, R, W * 0.045, (24, 150, 40, 255) if with_bg else (0, 0, 0, 0),
              (14, 84, 22, 255))
    return img.resize((size, size), Image.LANCZOS)

def mono(size):
    W = size * S
    img = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pts = star_pts(W / 2, W / 2, W * 0.3)
    d.line(pts + pts[:2], fill=(255, 255, 255, 255), width=int(W * 0.05), joint="curve")
    return img.resize((size, size), Image.LANCZOS)

tile(1024, rounded=False).save(f"{OUT}/icon.png")
tile(1024, rounded=True).save(f"{OUT}/splash-icon.png")
tile(48, rounded=True).save(f"{OUT}/favicon.png")
# Android adaptive: star sits inside the 66% safe zone on a solid green background
fg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
draw_star(fg, 512, 512, 1024 * 0.26, 1024 * 0.04, (24, 150, 40, 255), (14, 84, 22, 255))
fg.save(f"{OUT}/android-icon-foreground.png")
gradient(1024, (70, 230, 70), (8, 150, 30)).save(f"{OUT}/android-icon-background.png")
mono(1024).save(f"{OUT}/android-icon-monochrome.png")
print("ok")
