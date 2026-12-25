#!/usr/bin/env python3
"""Create the pixelated Gotham masthead.

The cover is cropped to 4:1 from the top (keeping the BATMAN logo), downsampled
to 200x50, dithered down to 20 colours, and saved as a small PNG. The site
displays it at 600x150 with image-rendering: pixelated, matching the reference
masthead height with hard 3px blocks.

    python3 scripts/make_pixel_image.py
"""
from pathlib import Path
from PIL import Image

SRC = Path("src/assets/batman-banner.png")
OUT = Path("public/images/batman-pixel.png")
CROP = (0, 0, 1500, 375)  # 4:1, bottom cropped; top/logo preserved
SIZE = (200, 50)
COLORS = 20

im = Image.open(SRC).convert("RGB").crop(CROP)
im = im.resize(SIZE, Image.Resampling.LANCZOS)
im = im.quantize(
    colors=COLORS,
    method=Image.Quantize.MEDIANCUT,
    dither=Image.Dither.FLOYDSTEINBERG,
).convert("RGB")
OUT.parent.mkdir(parents=True, exist_ok=True)
im.save(OUT, optimize=True)
print(f"wrote {OUT} ({im.width}x{im.height}, {OUT.stat().st_size:,} bytes)")
