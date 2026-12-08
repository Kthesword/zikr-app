"""Google Play store graphics: 512x512 icon and 1024x500 feature graphic -> store/"""
import io, sys, importlib.util
from PIL import Image, ImageDraw, ImageFont, ImageFilter

spec = importlib.util.spec_from_file_location("icons", "scripts/make_icons.py")
OUT = "store"
sys.argv = ["x", "assets"]  # make_icons writes to assets when imported; harmless regeneration
icons = importlib.util.module_from_spec(spec); spec.loader.exec_module(icons)

# 512x512 Play icon (full square; Play applies its own mask)
icons.tile(512, rounded=False).save(f"{OUT}/play-icon-512.png")

# Feature graphic
W, H, S = 1024, 500, 2
img = icons.gradient(W * S, (20, 190, 70), (3, 70, 30)).resize((W * S, H * S)).convert("RGBA")
d = ImageDraw.Draw(img)
# big faint star bleeding off the right edge
layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
icons.draw_star(layer, W * S * 0.86, H * S * 0.62, H * S * 0.75, H * S * 0.03, (255, 255, 255, 22), (255, 255, 255, 60))
img = Image.alpha_composite(img, layer)
# icon tile
tile = icons.tile(300 * S, rounded=True)
img.alpha_composite(tile, (int(70 * S), int((H - 300) / 2 * S)))
d = ImageDraw.Draw(img)
# load from bytes: FreeType cannot open very long Windows paths
import os
_font = os.path.abspath("node_modules/@expo-google-fonts/bebas-neue/400Regular/BebasNeue_400Regular.ttf")
if os.name == "nt":
    _font = "\\\\?\\" + _font  # long-path prefix: \\?\
BEBAS = open(_font, "rb").read()
bebas = lambda size: ImageFont.truetype(io.BytesIO(BEBAS), size)
d.text((420 * S, 110 * S), "ZIKR", font=bebas(190 * S), fill="white")
d.text((424 * S, 305 * S), "DAILY AZKAR · TAP TO COUNT", font=bebas(38 * S), fill=(220, 255, 200))
# four category colour bars
cols = [(15, 163, 74), (255, 140, 0), (142, 36, 217), (30, 58, 138)]
for i, c in enumerate(cols):
    x = (424 + i * 112) * S
    d.rounded_rectangle((x, 362 * S, x + 100 * S, 376 * S), radius=7 * S, fill=c + (255,), outline=(255, 255, 255, 120), width=2 * S)
img.resize((W, H), Image.LANCZOS).convert("RGB").save(f"{OUT}/feature-graphic-1024x500.png")
print("ok")
