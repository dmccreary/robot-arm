"""Build the images for the Hiwonder kit comparison.

1. kit-comparison.svg, the MicroSim's background image, and the matching zone
   rectangles in data.json. This book's SO-ARM101 kit is on the left, the
   Hiwonder SO-ARM101 kit on the right, one row per topic, with estimated price
   as row 2. The image prints the column and row titles, so data.json keeps
   "showLabels": false.
2. With --social PATH: a 1200 x 630 PNG link-preview image for Appendix C. It
   keeps the two column headers and the estimated price, leader gear ratio and
   power rows. 1200 x 630 is the 1.91:1 shape that Facebook and LinkedIn show
   uncropped, and the margins leave the headers whole in X's 2:1 crop.

Run with the mkdocs conda env (the social PNG needs cairosvg):
    python build-image.py
    python build-image.py --social ../../appendices/hiwonder/img/social-image-preview.png
The first form rewrites kit-comparison.svg and the x1/y1/x2/y2 of every zone in
data.json. All other data.json fields (labels, facts, quiz) are edited by hand.
"""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).parent
FONT = "Helvetica, Arial, sans-serif"
TEXT = "#212121"
GREY = "#546E7A"

SIDES = {
    "book": dict(band="#BF360C", tint="#FFF8F1",
                 title="This book's kit", subtitle="SO-ARM101 with Feetech servos"),
    "hiwonder": dict(band="#3949AB", tint="#F2F3FA",
                     title="Hiwonder kit", subtitle="SO-ARM101 with Hiwonder servos"),
}
ZONE_COLOR = {"book": "#E65100", "hiwonder": "#3949AB"}

# Row id -> (printed row title, row height). The MicroSim uses all five in this
# order, so estimated price is row 2.
ROW_SPEC = {
    "servos": ("SERVOS", 200),
    "price": ("ESTIMATED PRICE", 132),
    "leader": ("LEADER GEAR RATIOS", 150),
    "power": ("POWER", 135),
    "software": ("SOFTWARE", 128),
}
SIM_ROWS = ["servos", "price", "leader", "power", "software"]
SOCIAL_ROWS = ["price", "leader", "power"]
MARGIN, COL_GAP, ROW_GAP = 8, 12, 10

RATIO_STYLE = {
    "1/345": ("#283593", "#1A237E", "white"),
    "1/191": ("#FFB300", "#7A4F00", TEXT),
    "1/147": ("#B2EBF2", "#00838F", TEXT),
}
LEADER_RATIOS = {
    "book": ["1/191", "1/345", "1/191", "1/147", "1/147", "1/147"],
    "hiwonder": ["1/147"] * 6,
}

ARM = {
    "leader": dict(link="#26A69A", edge="#004D40", base="#78909C", tool="#8D6E63", tool_edge="#3E2723"),
    "follower": dict(link="#F57C00", edge="#7A3E00", base="#546E7A", tool="#00897B", tool_edge="#004D40"),
}
# Joint positions of the side-view schematic (same as the appendix servo map).
JOINTS = [(1.10, 1.35), (1.10, 2.05), (1.70, 4.30), (2.95, 3.85), (3.35, 3.30), (3.65, 2.85)]


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def text(x, y, s, size, weight="normal", fill=TEXT, anchor="start", spacing=None):
    ls = f' letter-spacing="{spacing}"' if spacing else ""
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{ls}>{esc(s)}</text>')


def line(a, b, color, width):
    return (f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" '
            f'stroke="{color}" stroke-width="{width}" stroke-linecap="round"/>')


def arm(ox, base_y, s, kind):
    """Side-view schematic arm. ox, base_y: pixel position of model (0, 0)."""
    pal = ARM[kind]
    P = lambda mx, my: (ox + mx * s, base_y - my * s)
    out = []
    pts = " ".join(f"{P(*q)[0]:.1f},{P(*q)[1]:.1f}" for q in
                   [(0.40, 0.45), (1.80, 0.45), (1.55, 1.10), (0.65, 1.10)])
    out.append(f'<polygon points="{pts}" fill="{pal["base"]}" stroke="#263238" stroke-width="1.5"/>')
    out.append(line(P(0.05, 0.45), P(2.15, 0.45), "#263238", 2))
    j = [P(*q) for q in JOINTS]
    widths = [0.40, 0.50, 0.50, 0.40, 0.36]
    for i in range(5):
        w = widths[i] * s
        out.append(line(j[i], j[i + 1], pal["edge"], w + 3))
        out.append(line(j[i], j[i + 1], pal["link"], w))
    x6, y6 = JOINTS[5]
    if kind == "leader":
        out.append(line(P(x6, y6), P(x6 + 0.05, y6 - 0.9), pal["tool_edge"], 0.55 * s + 3))
        out.append(line(P(x6, y6), P(x6 + 0.05, y6 - 0.9), pal["tool"], 0.55 * s))
        out.append(line(P(x6 + 0.25, y6 - 0.35), P(x6 + 0.55, y6 - 0.75), pal["tool_edge"], 0.2 * s))
    else:
        for dx, dy in ((0.35, -0.75), (0.55, -0.30)):
            out.append(line(P(x6, y6), P(x6 + dx, y6 + dy), pal["tool_edge"], 0.28 * s + 2))
            out.append(line(P(x6, y6), P(x6 + dx, y6 + dy), pal["tool"], 0.28 * s))
    for (x, y) in j:
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{0.24 * s:.1f}" fill="#3F51B5" '
                   f'stroke="#1A237E" stroke-width="1.5"/>')
    return out


def swatch(x, y, color):
    return f'<rect x="{x}" y="{y - 14}" width="14" height="14" rx="2" fill="{color}"/>'


def cell_servos(side, x, y, w):
    out = arm(x + 6, y + 188, 19, "leader") + arm(x + 92, y + 188, 19, "follower")
    tx = x + 190
    if side == "book":
        lines = ("Feetech STS3215 × 12", "Leader: 6 × STS3215", "Follower: 6 × STS3215",
                 "follower 19.5 or 30 kg·cm")
    else:
        lines = ("Hiwonder HX × 12", "Leader: 6 × HX-10HM", "Follower: 6 × HX-30HM",
                 "follower 30 kg·cm")
    out.append(text(tx, y + 72, lines[0], 22, "bold"))
    out.append(swatch(tx, y + 108, ARM["leader"]["link"]))
    out.append(text(tx + 22, y + 108, lines[1], 20))
    out.append(swatch(tx, y + 142, ARM["follower"]["link"]))
    out.append(text(tx + 22, y + 142, lines[2], 20))
    out.append(text(tx, y + 178, lines[3], 19, fill=GREY))
    return out


def cell_price(side, x, y, w):
    big, note = {
        "book": ("≈ $350", "$332 kit delivered + printed parts"),
        "hiwonder": ("≈ $440–$530", "assembled, before shipping and tax"),
    }[side]
    return [text(x + 20, y + 86, big, 46, "bold"), text(x + 20, y + 118, note, 19, fill=GREY)]


def cell_leader(side, x, y, w):
    ratios = LEADER_RATIOS[side]
    summary = "three ratios" if len(set(ratios)) > 1 else "one ratio"
    out = [text(x + w - 16, y + 32, summary, 20, "bold", anchor="end")]
    for i, r in enumerate(ratios):
        fill, edge, tcol = RATIO_STYLE[r]
        cx, cy = x + 50 + i * 76, y + 80
        out.append(f'<circle cx="{cx}" cy="{cy}" r="24" fill="{fill}" stroke="{edge}" stroke-width="2.5"/>')
        out.append(text(cx, cy + 7, str(i + 1), 20, "bold", fill=tcol, anchor="middle"))
        out.append(text(cx, y + 134, r, 19, anchor="middle"))
    return out


def badge(x, y, w, label, volts, kind):
    pal = {"leader": ("#E0F2F1", "#004D40"), "follower": ("#FFE0B2", "#7A3E00")}[kind]
    # Label and voltage are separate <text> elements: one left-aligned, one
    # right-aligned, so no renderer has to position a bold <tspan> mid-line.
    return [f'<rect x="{x}" y="{y}" width="{w}" height="48" rx="8" fill="{pal[0]}" '
            f'stroke="{pal[1]}" stroke-width="2"/>',
            text(x + 14, y + 32, label, 20),
            text(x + w - 14, y + 32, volts, 21, "bold", anchor="end")]


def cell_power(side, x, y, w):
    if side == "book":
        out = badge(x + 18, y + 48, 190, "Leader", "5 V", "leader")
        out += badge(x + 220, y + 48, 250, "Follower", "5 V or 12 V", "follower")
        note = "match each supply to the servo label"
    else:
        out = badge(x + 18, y + 48, 190, "Leader", "12 V", "leader")
        out += badge(x + 220, y + 48, 250, "Follower", "12 V", "follower")
        note = "two 12 V 5 A adapters, 9–12.6 V servos"
    out.append(text(x + 20, y + 124, note, 19, fill=GREY))
    return out


def cell_software(side, x, y, w):
    cx, cy = x + 44, y + 82
    color = ZONE_COLOR[side]
    out = [f'<circle cx="{cx}" cy="{cy}" r="23" fill="{color}"/>']
    if side == "book":
        out.append(f'<path d="M {cx - 11} {cy + 1} L {cx - 3} {cy + 9} L {cx + 12} {cy - 8}" '
                   f'fill="none" stroke="white" stroke-width="5" stroke-linecap="round" '
                   f'stroke-linejoin="round"/>')
        title, note = "Stock LeRobot", "STS3215 reports model 777"
    else:
        out.append(text(cx, cy + 10, "?", 30, "bold", fill="white", anchor="middle"))
        title, note = "LeRobot commands", "servo protocol not confirmed"
    out.append(text(x + 82, y + 78, title, 22, "bold"))
    out.append(text(x + 82, y + 108, note, 19, fill=GREY))
    return out


CELLS = {"servos": cell_servos, "price": cell_price, "leader": cell_leader,
         "power": cell_power, "software": cell_software}


def build_svg(row_ids, width, top=MARGIN, header_h=88, bottom=MARGIN, height=None):
    """Return (svg_text, zones, height) for the given rows.

    Zones are percentages of the image, keyed "<side>-<row id>". If height is
    given, any spare space is added below the last row.
    """
    col_w = (width - 2 * MARGIN - COL_GAP) / 2
    xs = {"book": MARGIN, "hiwonder": MARGIN + col_w + COL_GAP}
    rows_h = sum(ROW_SPEC[r][1] for r in row_ids) + ROW_GAP * (len(row_ids) - 1)
    needed = top + header_h + ROW_GAP + rows_h + bottom
    H = height if height is not None else needed
    if H < needed:
        raise ValueError(f"layout needs {needed} units of height, got {H}")

    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:g} {H:g}" '
           f'width="{width:g}" height="{H:g}">',
           f'<rect width="{width:g}" height="{H:g}" fill="white"/>']
    zones = {}
    for side, sd in SIDES.items():
        x, w = xs[side], col_w
        svg.append(f'<rect x="{x:g}" y="{top}" width="{w:g}" height="{header_h}" rx="10" '
                   f'fill="{sd["band"]}"/>')
        svg.append(text(x + w / 2, top + header_h / 2 - 2, sd["title"], 30, "bold", "white", "middle"))
        svg.append(text(x + w / 2, top + header_h - 16, sd["subtitle"], 19, fill="white", anchor="middle"))
        y = top + header_h + ROW_GAP
        for row_id in row_ids:
            row_title, h = ROW_SPEC[row_id]
            svg.append(f'<rect x="{x:g}" y="{y}" width="{w:g}" height="{h}" rx="10" '
                       f'fill="{sd["tint"]}" stroke="#CFD8DC" stroke-width="1.5"/>')
            svg.append(text(x + 18, y + 32, row_title, 18, "bold", GREY, spacing="1.5"))
            svg += CELLS[row_id](side, x, y, w)
            zones[f"{side}-{row_id}"] = dict(
                x1=round(x / width * 100, 1), y1=round(y / H * 100, 1),
                x2=round((x + w) / width * 100, 1), y2=round((y + h) / H * 100, 1))
            y += h + ROW_GAP
    svg.append("</svg>")
    return "\n".join(svg) + "\n", zones, H


def build_sim():
    svg, zones, H = build_svg(SIM_ROWS, 1000)
    (HERE / "kit-comparison.svg").write_text(svg, encoding="utf-8")
    data_path = HERE / "data.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    for zone in data["zones"]:
        zone.update(zones[zone["id"]])
    data_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote kit-comparison.svg (1000 x {H}) and {len(zones)} zones")


def build_social(out_path):
    """1200 x 630 PNG. The 1060-unit-wide layout is 556 units tall (1.91:1);
    13 units of margin above and below survive X's 2:1 crop."""
    import cairosvg  # only needed for the PNG

    svg, _, H = build_svg(SOCIAL_ROWS, 1060, top=13, header_h=83, bottom=13, height=556)
    out_path = Path(out_path)
    cairosvg.svg2png(bytestring=svg.encode("utf-8"), write_to=str(out_path),
                     output_width=1200, output_height=630, background_color="white")
    print(f"wrote {out_path} (1200 x 630 from a 1060 x {H} layout)")


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--social", metavar="PATH",
                        help="write the 1200 x 630 link-preview PNG to PATH instead")
    args = parser.parse_args()
    if args.social:
        build_social(args.social)
    else:
        build_sim()


if __name__ == "__main__":
    main()
