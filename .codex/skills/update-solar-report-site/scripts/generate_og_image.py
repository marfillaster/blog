#!/usr/bin/env python3
"""Generate the social-share og-image.png for the solar-report site.

Run standalone or via update_site.py. Output: <repo-root>/og-image.png at 1200x630.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 1200, 630
BG = (243, 235, 221)
INK = (29, 42, 47)
MUTED = (95, 109, 111)
SUN = (219, 108, 43)
SEA = (47, 96, 102)
BAR = (196, 88, 31)  # 3:1 against BG (dataviz validator)
RULE = (190, 180, 165)

FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_REGULAR = "/System/Library/Fonts/Helvetica.ttc"
FONT_BLACK = "/System/Library/Fonts/Supplemental/Arial Black.ttf"


def font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size, index=index) if path.endswith(".ttc") else ImageFont.truetype(path, size)


def draw_text(draw: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, fnt: ImageFont.FreeTypeFont, fill: tuple[int, int, int]) -> None:
    draw.text(xy, text, font=fnt, fill=fill)


def text_width(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont) -> int:
    bbox = draw.textbbox((0, 0), text, font=fnt)
    return bbox[2] - bbox[0]


def render(
    output: Path,
    period: str,
    system_label: str,
    location: str,
    stats: list[tuple[str, str]],
    monthly: list[tuple[str, float]] | None = None,
) -> None:
    """Flat background, the system and period, one line of key figures, and the
    monthly generation bars from the report itself (no decorative glows)."""
    img = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(img)

    label_font = font(FONT_BOLD, 26)
    headline_font = font(FONT_BLACK, 72)
    sub_font = font(FONT_REGULAR, 30)
    figures_font = font(FONT_BOLD, 30)
    chart_title_font = font(FONT_REGULAR, 22)
    axis_font = font(FONT_REGULAR, 20)
    value_font = font(FONT_BOLD, 20)
    footer_font = font(FONT_BOLD, 24)

    margin_x = 80
    draw_text(draw, (margin_x, 56), "Solar performance report", label_font, SEA)
    draw_text(draw, (margin_x, 96), system_label, headline_font, INK)
    draw_text(draw, (margin_x, 200), f"{location} · {period}", sub_font, MUTED)

    figures = " · ".join(f"{value} {label}" for value, label in stats)
    draw_text(draw, (margin_x, 254), figures, figures_font, INK)

    footer = "blog.homestack.space/solar-report"
    fw = text_width(draw, footer, footer_font)
    draw_text(draw, (WIDTH - margin_x - fw, HEIGHT - 52), footer, footer_font, SEA)

    if monthly:
        chart_top, baseline = 352, 520
        draw_text(draw, (margin_x, 316), "Generation, kWh per day by month", chart_title_font, MUTED)
        draw.line([(margin_x, baseline), (WIDTH - margin_x, baseline)], fill=RULE, width=2)
        n = len(monthly)
        slot = (WIDTH - 2 * margin_x) / n
        bar_w = min(56, int(slot * 0.62))
        peak = max(v for _, v in monthly)
        hi = max(range(n), key=lambda i: monthly[i][1])
        lo = min(range(n), key=lambda i: monthly[i][1])
        for i, (month, value) in enumerate(monthly):
            cx = margin_x + slot * i + slot / 2
            h = (baseline - chart_top) * value / peak
            x0, x1 = int(cx - bar_w / 2), int(cx + bar_w / 2)
            top = int(baseline - h)
            draw.rounded_rectangle([x0, top, x1, baseline - 1], radius=4, fill=BAR)
            draw.rectangle([x0, max(top, baseline - 5), x1, baseline - 1], fill=BAR)
            mw = text_width(draw, month, axis_font)
            draw_text(draw, (int(cx - mw / 2), baseline + 8), month, axis_font, MUTED)
            if i in (hi, lo):
                label = f"{value:.1f}"
                lw = text_width(draw, label, value_font)
                draw_text(draw, (int(cx - lw / 2), top - 28), label, value_font, INK)

    img.save(output, "PNG", optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[4] / "og-image.png")
    parser.add_argument("--period", default="December 2025 – April 2026")
    parser.add_argument("--system", default="6.5 kWp Solar + Battery")
    parser.add_argument("--location", default="Cavite, Philippines")
    args = parser.parse_args()

    stats = [
        ("~8,131 kWh", "in year one"),
        ("64%", "bill cut"),
        ("~3.0 yrs", "payback"),
    ]
    render(args.output, args.period, args.system, args.location, stats)
    print(f"Wrote {args.output}")


if __name__ == "__main__":
    main()
