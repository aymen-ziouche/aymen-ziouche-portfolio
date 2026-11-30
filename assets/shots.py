"""Build the screenshot sets each app page shows: public/os/shots/<app>-<n>.webp.

Sources: assets/screens (phone-cropped, with a drawn status bar), assets/store
(public App Store / Google Play images), the Wajed repo's screenshots.
Run assets/prep_screens.py first.
"""
from pathlib import Path
from PIL import Image
import importlib.util

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/os/shots"
OUT.mkdir(parents=True, exist_ok=True)
scr, store = ROOT / "assets/screens", ROOT / "assets/store"
wajed_src = Path.home() / "Desktop/fixflow/static/shots"

spec = importlib.util.spec_from_file_location("prep", ROOT / "assets/prep_screens.py")

sets = {
    "wajed": [scr / "wajed.png", scr / "wajed-status.png", scr / "wajed-money.png", "ticket", "sales"],
    "riwaya": [scr / "riwaya.png", store / "riwaya-open-2.png", scr / "riwaya-menu.png", scr / "riwaya-evening.png", store / "riwaya-open-6.png"],
    "easya": [ROOT / "public/easya.png", store / "e0.jpg", store / "e1.jpg", store / "e2.jpg", store / "e3.jpg"],
    "wergonic": [store / f"wergonic-{i}.img" for i in (1, 4, 6, 7, 3)],
    "mersisse": [store / f"mersisse-{i}.img" for i in (0, 4, 3)],
    "adoptini": [ROOT / "public/adoptini.png"],
}

prep = None
for app, files in sets.items():
    for i, f in enumerate(files):
        if isinstance(f, str):  # extra Wajed screens, cropped with a status bar like the others
            if prep is None:
                import sys
                sys.argv = ["prep"]
                prep = importlib.util.module_from_spec(spec)
                spec.loader.exec_module(prep)
            im = prep.status_bar(prep.cover(Image.open(wajed_src / f"en-{f}.webp")))
        else:
            im = Image.open(f).convert("RGB")
        h = 1000
        im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
        im.save(OUT / f"{app}-{i}.webp", "WEBP", quality=82, method=6)
    print(app, len(files))
