"""Cut the basilica out of each wallpaper so the lock-screen clock can sit behind it
(the iOS "depth effect"). Uses Apple Vision via lift.swift.

Writes public/os/depth-<name>.webp and prints the layer box as % of the wallpaper,
which goes into components/os/wallpaper.ts.
"""
import json
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "assets/ai/src"
OUT = ROOT / "public/os"
# Vision only finds the basilica on the wide images when given a crop around it
crops = {
    "day-wide": (40, 280, 1150, 1050),
    "night-wide": (40, 280, 1150, 1050),
    "day-tall": None,
    "night-tall": None,
}
boxes = {}
with tempfile.TemporaryDirectory() as td:
    for name, crop in crops.items():
        im = Image.open(SRC / f"{name}.jpeg").convert("RGB")
        part = im.crop(crop) if crop else im
        ip, mp = Path(td) / "in.png", Path(td) / "mask.png"
        part.save(ip)
        r = subprocess.run(["swift", str(ROOT / "assets/ai/lift.swift"), str(ip), str(mp)], capture_output=True, text=True)
        if not r.stdout.startswith("OK"):
            print("no subject", name, r.stdout, r.stderr[-300:])
            continue
        mask = Image.open(mp).convert("L").filter(ImageFilter.GaussianBlur(0.8))
        ox, oy = (crop[0], crop[1]) if crop else (0, 0)
        bb = mask.getbbox()
        cut = part.crop(bb)
        cut.putalpha(mask.crop(bb))
        # match the wallpaper's output scale
        out_w = 2560 if "wide" in name else 1200
        k = out_w / im.width
        cut = cut.resize((round(cut.width * k), round(cut.height * k)), Image.LANCZOS)
        cut.save(OUT / f"depth-{name}.webp", "WEBP", quality=88, method=6)
        x, y = ox + bb[0], oy + bb[1]
        boxes[name] = {
            "left": round(100 * x / im.width, 3),
            "top": round(100 * y / im.height, 3),
            "width": round(100 * (bb[2] - bb[0]) / im.width, 3),
        }
print(json.dumps(boxes, indent=2))
