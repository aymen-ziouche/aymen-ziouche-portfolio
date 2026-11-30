"""Cut one icon out of the Gemini concept grid (assets/ai/src/favicon-grid.jpeg) and build the favicon set.

Usage: python3 assets/ai/favicon.py <cell 1-9> [out-dir]
  out-dir defaults to public/. Writes favicon.ico (16/32/48), icon-192/512.png (rounded),
  apple-touch-icon.png (full-bleed, iOS rounds it) and favicon-<cell>-preview.png sheets when out-dir isn't public.
"""
import math
import statistics
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
cell = int(sys.argv[1])
out = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "public"
out.mkdir(parents=True, exist_ok=True)
grid = Image.open(ROOT / "assets/ai/src/favicon-grid.jpeg").convert("RGB")

# locate the squircles: anything clearly not white or soft grey shadow
SC = 4
small = grid.resize((grid.width // SC, grid.height // SC))
px = small.load()
W, H = small.size
ink = lambda x, y: (max(px[x, y]) - min(px[x, y]) > 40) or (255 - min(px[x, y]) > 120)
boxes = []
for r in range(3):
    for c in range(3):
        x0, x1, y0, y1 = c * W // 3, (c + 1) * W // 3, r * H // 3, (r + 1) * H // 3
        pts = [(x, y) for y in range(y0, y1) for x in range(x0, x1) if ink(x, y)]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        boxes.append((min(xs) * SC, min(ys) * SC, max(xs) * SC, max(ys) * SC))
S = int(statistics.median([b[2] - b[0] for b in boxes]))
col_x = {c: int(statistics.median([b[0] for i, b in enumerate(boxes) if i % 3 == c])) for c in range(3)}
row_y = {r: int(statistics.median([b[1] for i, b in enumerate(boxes) if i // 3 == r])) for r in range(3)}
r, c = divmod(cell - 1, 3)
x0, y0 = col_x[c], row_y[r]
tile = grid.crop((x0 + 2, y0 + 2, x0 + S - 2, y0 + S - 2)).resize((1024, 1024), Image.LANCZOS)


def squircle(size: int, inset: float = 0.0) -> Image.Image:
    m = Image.new("L", (size * 4, size * 4), 0)
    R = size * 2 * (1 - inset)
    pts = []
    for k in range(720):
        t = 2 * math.pi * k / 720
        ct, st = math.cos(t), math.sin(t)
        pts.append((size * 2 + R * abs(ct) ** 0.4 * (1 if ct >= 0 else -1), size * 2 + R * abs(st) ** 0.4 * (1 if st >= 0 else -1)))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return m.resize((size, size), Image.LANCZOS)


def rounded(size: int) -> Image.Image:
    im = tile.resize((size, size), Image.LANCZOS)
    if size <= 48:
        im = im.filter(ImageFilter.UnsharpMask(radius=0.6, percent=80, threshold=0))
    im.putalpha(squircle(size, inset=0.01))
    return im


ico = [rounded(s) for s in (16, 32, 48)]
ico[2].save(out / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=ico[:2])
for s in (192, 512):
    rounded(s).save(out / f"icon-{s}.png")
rounded(32).save(out / "icon-32.png")
# iOS rounds the corners itself: zoom past the squircle's own corners so the square is full-bleed
bleed = tile.crop((70, 70, 954, 954)).resize((180, 180), Image.LANCZOS)
bleed.save(out / "apple-touch-icon.png")

if out != ROOT / "public":
    # how it looks in a browser tab, light and dark
    sheet = Image.new("RGB", (420, 140), "#dee1e6")
    dark = Image.new("RGB", (420, 70), "#202124")
    x = 16
    for im in [ico[0], ico[1], rounded(64)]:
        sheet.paste(im, (x, 16), im)
        dark.paste(im, (x, 3), im)
        x += im.width + 26
    sheet.paste(dark, (0, 70))
    sheet.resize((840, 280), Image.NEAREST).save(out / f"preview-{cell}.png")
print("ok", cell)
