"""Crop app screenshots to the Blender phone's screen aspect (828x1732).

Run: python3 assets/prep_screens.py <riwaya-shots-dir>
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "screens"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 828, 1732
riw = Path(sys.argv[1]) if len(sys.argv) > 1 else None
wajed = Path.home() / "Desktop/fixflow/static/shots"


def cover(im, box=None):
    im = im.convert("RGB")
    if box:
        im = im.crop(box)
    r = W / H
    w, h = im.size
    if w / h > r:
        nw = int(h * r)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / r)
        im = im.crop((0, 0, w, nh))
    return im.resize((W, H), Image.LANCZOS)


def status_bar(im, band=118):
    """Push content down and draw a phone status bar so the island never covers UI."""
    from PIL import ImageDraw, ImageFont
    bg = im.getpixel((6, 6))
    out = Image.new("RGB", (W, H), bg)
    out.paste(im.crop((0, 0, W, H - band)), (0, band))
    lum = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]
    fg = (20, 20, 24) if lum > 140 else (250, 250, 250)
    d = ImageDraw.Draw(out)
    try:
        f = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 40, index=1)
    except OSError:
        f = ImageFont.load_default()
    d.text((92, 44), "9:41", font=f, fill=fg)
    x = W - 210
    for i, h in enumerate((12, 18, 24, 30)):
        d.rounded_rectangle((x + i * 13, 78 - h, x + i * 13 + 8, 78), 2, fill=fg)
    d.rounded_rectangle((W - 140, 52, W - 80, 80), 7, outline=fg, width=3)
    d.rounded_rectangle((W - 135, 57, W - 95, 75), 4, fill=fg)
    d.rounded_rectangle((W - 77, 61, W - 72, 71), 2, fill=fg)
    return out


jobs = {
    "easya": (ROOT / "public/easya.png", (98, 238, 622, 1280)),
    "wergonic": (ROOT / "public/wergonic.png", (0, 0, 720, 1440)),
    "wajed": (wajed / "en-board.webp", None),
    "wajed-status": (wajed / "en-status.webp", None),
    "wajed-money": (wajed / "en-money.webp", None),
}
if riw:
    jobs["riwaya"] = (riw / "open-0.png", None)
    jobs["riwaya-evening"] = (riw / "open-4.png", None)
    jobs["riwaya-menu"] = (riw / "menu-0.png", None)

for name, (src, box) in jobs.items():
    im = cover(Image.open(src), box)
    if name.startswith(("wajed", "riwaya")):
        im = status_bar(im)
    im.save(OUT / f"{name}.png")
    print("ok", name)
