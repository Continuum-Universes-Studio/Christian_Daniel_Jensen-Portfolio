"""Vivid face with a circular soft dissolve — no square edges."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "assets" / "christian.jpg"
OUT = ROOT / "assets" / "christian-face.png"


def main() -> None:
    rgb = Image.open(SRC).convert("RGB")
    w, h = rgb.size
    rgb = rgb.crop((int(w * 0.08), int(h * 0.0), int(w * 0.92), int(h * 0.88)))
    cw, ch = rgb.size

    graded = ImageEnhance.Color(rgb).enhance(1.24)
    graded = ImageEnhance.Contrast(graded).enhance(1.18)
    graded = ImageEnhance.Brightness(graded).enhance(1.06)
    graded = ImageEnhance.Sharpness(graded).enhance(1.18)

    # Perfect circle alpha — fully transparent before square canvas corners
    side = max(cw, ch)
    canvas_rgb = Image.new("RGB", (side, side), (0, 0, 0))
    ox = (side - cw) // 2
    oy = (side - ch) // 2 - int(side * 0.02)
    canvas_rgb.paste(graded, (ox, oy))

    alpha = Image.new("L", (side, side), 0)
    draw = ImageDraw.Draw(alpha)
    # Circle inset so corners of the square are pure transparent
    pad = int(side * 0.06)
    draw.ellipse((pad, pad, side - pad, side - pad), fill=255)
    # Strong soft falloff — kills square silhouette
    alpha = alpha.filter(ImageFilter.GaussianBlur(radius=int(side * 0.12)))

    out = Image.merge("RGBA", (*canvas_rgb.split(), alpha))
    out.save(OUT, "PNG")
    print("saved", OUT, out.size)


if __name__ == "__main__":
    main()
