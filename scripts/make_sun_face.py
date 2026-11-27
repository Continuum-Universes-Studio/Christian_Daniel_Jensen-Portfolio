"""Build assets/christian-sun.png from assets/christian-face-src.png.

Soft circular alpha (no square), slight gray grade.
Face scaled/positioned so photo fills past the soft edge (no hard crop).
"""
from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets" / "christian-face-src.png"
OUT = ROOT / "assets" / "christian-sun.png"


def main() -> None:
    src = Image.open(SRC).convert("RGBA")
    w, h = src.size

    rgb = Image.merge("RGB", src.split()[:3])
    gray = ImageOps.grayscale(rgb).convert("RGB")
    rgb = Image.blend(rgb, gray, 0.48)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.12)
    rgb = ImageEnhance.Brightness(rgb).enhance(1.06)
    rgb = Image.blend(rgb, Image.new("RGB", rgb.size, (170, 174, 180)), 0.12)

    S = 900
    # Oversized so beard + cheeks fill past soft rim (no hard photo edge)
    scale = 1.62
    fw, fh = int(w * scale), int(h * scale)
    face = Image.merge(
        "RGBA",
        (*rgb.resize((fw, fh), Image.Resampling.LANCZOS).split(), Image.new("L", (fw, fh), 255)),
    )

    canvas = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    # Slightly high so eyes stay in core; beard still deep in disc
    ox, oy = (S - fw) // 2, (S - fh) // 2 - int(S * 0.04)
    canvas.paste(face, (ox, oy), face)

    cx = cy = S / 2.0
    r0, r1 = 245.0, 390.0

    soft = Image.new("L", (S, S), 0)
    mp = soft.load()
    for y in range(S):
        for x in range(S):
            rr = math.hypot(x - cx, y - cy)
            if rr <= r0:
                mp[x, y] = 255
            elif rr >= r1:
                mp[x, y] = 0
            else:
                t = (rr - r0) / (r1 - r0)
                t = t * t * t * (t * (t * 6 - 15) + 10)
                mp[x, y] = int(255 * (1 - t))
    soft = soft.filter(ImageFilter.GaussianBlur(22))
    mp = soft.load()
    for y in range(S):
        for x in range(S):
            if math.hypot(x - cx, y - cy) >= r1 + 6 or mp[x, y] < 8:
                mp[x, y] = 0

    r, g, b, a = canvas.split()
    fa = ImageChops.multiply(a, soft)
    out = Image.merge("RGBA", (r, g, b, fa))
    out.save(OUT)
    print("wrote", OUT, out.size, "center", out.getpixel((S // 2, S // 2)))


if __name__ == "__main__":
    main()
