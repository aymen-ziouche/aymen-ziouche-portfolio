"""Turn the Gemini downloads in assets/ai/src into site assets.

wallpapers -> public/os/wall-{day,night}-{wide,tall}.webp
icon grid  -> public/os/icons/<name>.webp (squircle-masked, transparent corners)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import statistics

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets/ai/src"
OUT = ROOT / "public/os"
(OUT / "icons").mkdir(parents=True, exist_ok=True)

walls = {
    "wall-day-wide": ("day-wide.jpeg", 2560),
    "wall-night-wide": ("night-wide.jpeg", 2560),
    "wall-day-tall": ("day-tall.jpeg", 1200),
    "wall-night-tall": ("night-tall.jpeg", 1200),
    "wall-dusk-wide": ("dusk-wide.jpeg", 2560),
    "wall-dusk-tall": ("dusk-tall.jpeg", 1200),
}
for name, (f, w) in walls.items():
    im = Image.open(SRC / f).convert("RGB")
    h = round(im.height * w / im.width)
    im = im.resize((w, h), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
    # tiny blurred placeholder colour strip for instant first paint
    im.resize((24, round(24 * h / w))).save(OUT / f"{name}-lq.webp", "WEBP", quality=60)
    print(name, im.size)

# ---- icons: 3x3 grid on white
grid = Image.open(SRC / "icons.jpeg").convert("RGB")
# find each icon on a 512px copy: "ink" = clearly not the white background or its grey shadow
SC = 4
small = grid.resize((grid.width // SC, grid.height // SC))
px = small.load()
W, H = small.size


def ink(x, y):
    r, g, b = px[x, y]
    return (max(r, g, b) - min(r, g, b) > 40) or (255 - min(r, g, b) > 120)


boxes = []
for r in range(3):
    for c in range(3):
        x0, x1 = c * W // 3, (c + 1) * W // 3
        y0, y1 = r * H // 3, (r + 1) * H // 3
        pts = [(x, y) for y in range(y0, y1) for x in range(x0, x1) if ink(x, y)]
        if len(pts) > 300:
            xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
            boxes.append((min(xs) * SC, min(ys) * SC, max(xs) * SC, max(ys) * SC))
        else:
            boxes.append(None)

# colourful icons give exact sizes; near-white icons (the briefcase) take the grid position
S = int(statistics.median([b[2] - b[0] for b in boxes if b]))
full = [b for b in boxes if b and abs((b[2] - b[0]) - S) <= S * 0.08]
col_x = {c: int(statistics.median([b[0] for i, b in enumerate(boxes) if b in full and i % 3 == c])) for c in range(3)}
row_y = {r: int(statistics.median([b[1] for i, b in enumerate(boxes) if b in full and i // 3 == r])) for r in range(3)}

names = ["wajed", "riwaya", "easya", "wergonic", "adoptini", "mersisse", "resume", "studio", "messages"]
for i, n in enumerate(names):
    r, c = divmod(i, 3)
    b = boxes[i]
    if True:  # icons sit on a regular grid; pale icons (cream, white) detect badly
        b = (col_x[c], row_y[r], col_x[c] + S, row_y[r] + S)
    x0, y0 = b[0], b[1]
    ic = grid.crop((x0 - 2, y0 - 2, x0 + S + 2, y0 + S + 2)).resize((360, 360), Image.LANCZOS)
    # superellipse mask, slightly inset so no white fringe survives
    m = Image.new("L", (1440, 1440), 0)
    pts = []
    import math
    for k in range(720):
        t = 2 * math.pi * k / 720
        ct, st = math.cos(t), math.sin(t)
        x = abs(ct) ** (2 / 5) * (1 if ct >= 0 else -1)
        y = abs(st) ** (2 / 5) * (1 if st >= 0 else -1)
        pts.append((720 + 706 * x, 720 + 706 * y))
    ImageDraw.Draw(m).polygon(pts, fill=255)
    m = m.resize((360, 360), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    ic.putalpha(m)
    ic.save(OUT / "icons" / f"{n}.webp", "WEBP", quality=90, method=6)
    print("icon", n, b)
