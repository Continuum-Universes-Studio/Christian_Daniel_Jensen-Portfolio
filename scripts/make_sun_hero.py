"""Bake a dramatic sun photosphere with soft-dissolved gray face."""
from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets" / "christian-face-src.png"
OUT = ROOT / "assets" / "christian-sun.png"
PREVIEW = ROOT / "assets" / "christian-sun-preview.png"
PLASMA_OUT = ROOT / "assets" / "sun-plasma.png"


def make_plasma(size: int = 900) -> Image.Image:
    """Procedural photosphere with granulation + limb darkening."""
    random.seed(7)
    im = Image.new("RGB", (size, size), (0, 0, 0))
    px = im.load()
    cx = cy = size / 2.0
    R = size / 2.0

    for y in range(size):
        for x in range(size):
            dx = (x - cx) / R
            dy = (y - cy) / R
            rr = math.hypot(dx, dy)
            if rr > 1.05:
                continue

            mu = max(0.0, 1.0 - rr * rr) ** 0.5

            # multi-scale granulation
            n = 0.0
            n += 0.45 * math.sin(x * 0.045 + y * 0.03)
            n += 0.3 * math.sin(x * 0.09 - y * 0.07 + 1.7)
            n += 0.2 * math.sin(x * 0.16 + y * 0.14 - 0.8)
            n += 0.12 * math.sin(x * 0.28 - y * 0.22 + 2.4)
            n = (n + 1.1) / 2.2

            # bright hotspot (upper-left)
            hot = math.exp(-((dx + 0.18) ** 2 + (dy + 0.22) ** 2) * 2.8)
            # darker filaments
            filament = 0.5 + 0.5 * math.sin((dx * 3.2 + dy * 2.1) * 4.0)

            t = mu * 0.72 + hot * 0.4 + n * 0.22 * filament
            t = max(0.0, min(1.0, t))

            # solar color ramp: white-core → gold → deep orange → ember rim
            if t > 0.75:
                u = (t - 0.75) / 0.25
                rC, gC, bC = 255, int(245 - 20 * (1 - u)), int(210 - 80 * (1 - u))
            elif t > 0.45:
                u = (t - 0.45) / 0.3
                rC = 255
                gC = int(200 + 45 * u)
                bC = int(60 + 100 * u)
            else:
                u = t / 0.45
                rC = int(180 + 75 * u)
                gC = int(60 + 120 * u)
                bC = int(20 + 40 * u)

            # limb goes ember
            if rr > 0.7:
                edge = (rr - 0.7) / 0.35
                rC = int(rC * (1 - edge * 0.15) + 160 * edge)
                gC = int(gC * (1 - edge * 0.45))
                bC = int(bC * (1 - edge * 0.6))

            px[x, y] = (max(0, min(255, rC)), max(0, min(255, gC)), max(0, min(255, bC)))

    im = im.filter(ImageFilter.GaussianBlur(0.8))
    return im


def soft_circle(size: int, r0: float, r1: float, blur: float = 28) -> Image.Image:
    soft = Image.new("L", (size, size), 0)
    mp = soft.load()
    cx = cy = size / 2.0
    for y in range(size):
        for x in range(size):
            rr = math.hypot(x - cx, y - cy)
            if rr <= r0:
                mp[x, y] = 255
            elif rr >= r1:
                mp[x, y] = 0
            else:
                t = (rr - r0) / (r1 - r0)
                t = t * t * t * (t * (t * 6 - 15) + 10)
                mp[x, y] = int(255 * (1 - t))
    return soft.filter(ImageFilter.GaussianBlur(blur))


def main() -> None:
    S = 900
    plasma = make_plasma(S)
    plasma.save(PLASMA_OUT)

    src = Image.open(SRC).convert("RGBA")
    w, h = src.size
    rgb = Image.merge("RGB", src.split()[:3])
    gray = ImageOps.grayscale(rgb).convert("RGB")
    rgb = Image.blend(rgb, gray, 0.52)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.14)
    rgb = ImageEnhance.Brightness(rgb).enhance(1.0)
    rgb = Image.blend(rgb, Image.new("RGB", rgb.size, (155, 158, 165)), 0.14)

    # Bigger face — shift UP so full beard fills the lower disc
    scale = 2.15
    fw, fh = int(w * scale), int(h * scale)
    face_rgb = rgb.resize((fw, fh), Image.Resampling.LANCZOS)

    face_c = Image.new("RGB", (S, S), (40, 36, 30))
    ox = (S - fw) // 2
    oy = (S - fh) // 2 - int(S * 0.05)
    face_c.paste(face_rgb, (ox, oy))

    # Bleed edges so soft disc never hits a hard photo crop
    bottom = oy + fh - 1
    if 0 < bottom < S - 1:
        strip = face_c.crop((0, max(0, bottom - 4), S, min(S, bottom + 1)))
        bleed = strip.resize((S, S - bottom), Image.Resampling.BILINEAR).filter(
            ImageFilter.GaussianBlur(6)
        )
        face_c.paste(bleed, (0, bottom))
    if oy > 0:
        strip = face_c.crop((0, oy, S, min(S, oy + 5)))
        bleed = strip.resize((S, oy), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(6))
        face_c.paste(bleed, (0, 0))

    face_c = face_c.filter(ImageFilter.GaussianBlur(0.7))

    # Soft dissolve — large core so beard + glasses stay readable
    soft = soft_circle(S, 300.0, 435.0, blur=30)
    face_l = ImageOps.grayscale(face_c)
    face_l = ImageEnhance.Brightness(face_l).enhance(1.08)
    face_l = ImageEnhance.Contrast(face_l).enhance(1.12)

    # Soft-light style: keep solar color, imprint gray face in the core
    # formula approx: blend multiply + screen by luminance
    face_rgb3 = Image.merge("RGB", (face_l, face_l, face_l))
    mul = ImageChops.multiply(plasma, face_rgb3)
    scr = ImageChops.screen(plasma, face_rgb3)
    # Use face luminance as mix: darker face → more multiply presence
    mix_mask = face_l.point(lambda v: 255 - int((v / 255.0) ** 1.1 * 180))
    face_blend = Image.composite(mul, scr, mix_mask)
    # Warm the face blend slightly toward gold so it lives IN the sun
    gold = Image.new("RGB", (S, S), (255, 200, 90))
    face_blend = Image.blend(face_blend, ImageChops.multiply(face_blend, gold), 0.18)

    # Outer third stays pure plasma; core gets the face
    mask = soft.point(lambda a: int(a * 0.9))
    composed = Image.composite(face_blend, plasma, mask)

    # Chromosphere + outer fire bloom as alpha glow baked into RGB rim
    limb = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    lp = limb.load()
    cx = cy = S / 2.0
    for y in range(S):
        for x in range(S):
            rr = math.hypot(x - cx, y - cy) / (S / 2)
            if rr > 1.1:
                continue
            ring = math.exp(-((rr - 0.94) ** 2) / 0.006) * 220
            dark = max(0.0, (rr - 0.55) / 0.45)
            if ring < 5 and dark < 0.05:
                continue
            g = int(max(0, 185 - dark * 100))
            b = int(max(0, 55 - dark * 40))
            a = int(min(255, ring * 0.85 + dark * 70))
            lp[x, y] = (255, g, b, a)

    out = Image.alpha_composite(composed.convert("RGBA"), limb)

    # Soft overall disc alpha (star dissolves into space)
    final_a = Image.new("L", (S, S), 0)
    ap = final_a.load()
    for y in range(S):
        for x in range(S):
            rr = math.hypot(x - cx, y - cy) / (S / 2)
            if rr <= 0.72:
                ap[x, y] = 255
            elif rr >= 1.05:
                ap[x, y] = 0
            else:
                t = (rr - 0.72) / 0.33
                t = t * t * (3 - 2 * t)
                ap[x, y] = int(255 * (1 - t))
    final_a = final_a.filter(ImageFilter.GaussianBlur(12))
    r, g, b, _ = out.split()
    out = Image.merge("RGBA", (r, g, b, final_a))

    out.save(OUT)
    out.resize((440, 440), Image.Resampling.LANCZOS).save(PREVIEW)
    print("wrote", OUT, "center", out.getpixel((S // 2, S // 2)))


if __name__ == "__main__":
    main()
