"""
Generate transparent web logo assets from public/optexia-logo.png.

Outputs:
  public/optexia-logo.png        full lockup with white background removed (transparent)
  public/optexia-mark.png        just the "O" mark, transparent (light backgrounds)
  public/optexia-mark-light.png  the mark with navy recoloured to white (dark backgrounds)

Usage:  python3 scripts/process-logo.py
Requires: Pillow  (pip install Pillow)
"""
from PIL import Image
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "public", "optexia-logo.png")


def key_white(img):
    """Make the white/grey background transparent; keep saturated strokes/text."""
    img = img.convert("RGBA")
    px = img.load()
    w, h = img.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if min(r, g, b) > 232 and (max(r, g, b) - min(r, g, b)) < 22:
                px[x, y] = (r, g, b, 0)
    return img


def main():
    src = key_white(Image.open(SRC))
    src.save(SRC)  # transparent full lockup

    w, h = src.size
    top = src.crop((0, 0, w, int(h * 0.45)))          # mark lives above the wordmark
    bbox = top.getchannel("A").getbbox()
    mark = top.crop(bbox)
    pad = int(max(mark.size) * 0.08)
    canvas = Image.new("RGBA", (mark.size[0] + 2 * pad, mark.size[1] + 2 * pad), (0, 0, 0, 0))
    canvas.paste(mark, (pad, pad), mark)
    canvas.save(os.path.join(ROOT, "public", "optexia-mark.png"))

    light = canvas.copy()
    lp = light.load()
    for y in range(light.size[1]):
        for x in range(light.size[0]):
            r, g, b, a = lp[x, y]
            if a and (0.299 * r + 0.587 * g + 0.114 * b) < 80:  # navy only
                lp[x, y] = (255, 255, 255, a)
    light.save(os.path.join(ROOT, "public", "optexia-mark-light.png"))
    print("Wrote optexia-logo.png, optexia-mark.png, optexia-mark-light.png")


if __name__ == "__main__":
    main()
