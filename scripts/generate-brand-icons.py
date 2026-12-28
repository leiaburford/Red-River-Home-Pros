#!/usr/bin/env python3
"""Generate the Red River Home Pros icon set from a geometric house-and-river mark."""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src" / "app"
PUBLIC = ROOT / "public"

RIVER = (143, 45, 45, 255)  # --river #8f2d2d
RIVER_DARK = (107, 31, 31, 255)  # --river-dark #6b1f1f
PINE = (30, 58, 50, 255)  # --pine #1e3a32
CLAY = (196, 165, 116, 255)  # --clay #c4a574
PAPER = (246, 240, 230, 255)  # --paper #f6f0e6
INK = (28, 25, 21, 255)  # --ink #1c1915
RIVER_BLUE = (46, 98, 122, 255)


def draw_detailed(size: int) -> Image.Image:
    scale = 8
    s = size * scale
    img = Image.new("RGBA", (s, s), PINE)
    draw = ImageDraw.Draw(img)

    def xy(x: float, y: float) -> tuple[float, float]:
        return (x / 512 * s, y / 512 * s)

    def box(x0: float, y0: float, x1: float, y1: float) -> list[tuple[float, float]]:
        return [xy(x0, y0), xy(x1, y1)]

    inset = 28
    radius = s * 0.08
    draw.rounded_rectangle(box(inset, inset, 512 - inset, 512 - inset), radius=radius, fill=PAPER)

    river_top = 368
    draw.rounded_rectangle(
        box(inset, river_top - 40, 512 - inset, 512 - inset),
        radius=radius,
        fill=RIVER_BLUE,
    )
    draw.rectangle(box(inset, river_top - 40, 512 - inset, river_top + 8), fill=RIVER_BLUE)

    def wave(y: float, amp: float, color: tuple[int, int, int, int], width: float) -> None:
        pts = []
        for x in range(int(inset + 16), int(512 - inset - 16), 3):
            yy = y + math.sin((x / 512) * math.pi * 4) * amp
            pts.append(xy(x, yy))
        draw.line(pts, fill=color, width=max(2, int(s * width)))

    wave(404, 12, PAPER, 0.018)
    wave(436, 12, CLAY, 0.018)

    draw.rectangle(box(322, 132, 356, 210), fill=RIVER_DARK)
    draw.rectangle(box(316, 122, 362, 138), fill=INK)
    draw.polygon([xy(112, 236), xy(256, 100), xy(400, 236)], fill=RIVER_DARK)
    draw.rectangle(box(148, 228, 364, river_top), fill=RIVER)
    draw.rounded_rectangle(box(226, 278, 286, river_top), radius=s * 0.018, fill=PAPER)
    draw.ellipse(box(268, 318, 280, 330), fill=RIVER_DARK)
    for x0 in (168, 302):
        draw.rectangle(box(x0, 256, x0 + 42, 298), fill=CLAY)
        draw.line([xy(x0 + 21, 256), xy(x0 + 21, 298)], fill=RIVER_DARK, width=max(2, int(s * 0.008)))
        draw.line([xy(x0, 277), xy(x0 + 42, 277)], fill=RIVER_DARK, width=max(2, int(s * 0.008)))

    return img.resize((size, size), Image.Resampling.LANCZOS)


def draw_tiny(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), PINE)
    draw = ImageDraw.Draw(img)

    def s(value: float) -> int:
        return round(value * size / 16)

    draw.rectangle([s(1), s(1), s(15), s(15)], fill=PAPER)
    draw.rectangle([s(1), s(12), s(15), s(15)], fill=RIVER_BLUE)
    draw.line([(s(2), s(13)), (s(14), s(13))], fill=PAPER)
    if size >= 32:
        draw.line([(s(2), s(14)), (s(14), s(14))], fill=CLAY)
    draw.polygon([(s(2), s(7)), (s(8), s(2)), (s(14), s(7))], fill=RIVER_DARK)
    draw.rectangle([s(4), s(7), s(12), s(12)], fill=RIVER)
    draw.rectangle([s(7), s(9), s(9), s(12)], fill=PAPER)
    return img


def main() -> None:
    PUBLIC.mkdir(exist_ok=True)
    detailed_512 = draw_detailed(512)
    detailed_192 = draw_detailed(192)
    detailed_180 = draw_detailed(180)
    detailed_48 = draw_detailed(48)
    tiny_32 = draw_tiny(32)
    tiny_16 = draw_tiny(16)

    detailed_512.save(APP / "icon.png", format="PNG")
    detailed_180.save(APP / "apple-icon.png", format="PNG")
    detailed_192.save(PUBLIC / "icon-192.png", format="PNG")
    detailed_512.save(PUBLIC / "icon-512.png", format="PNG")

    detailed_48.save(
        APP / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=[tiny_16, tiny_32],
    )
    print("Wrote favicon.ico, icon.png, apple-icon.png, icon-192.png, icon-512.png")


if __name__ == "__main__":
    main()
