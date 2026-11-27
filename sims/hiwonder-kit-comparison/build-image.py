"""Build kit-comparison.svg for the Hiwonder kit comparison MicroSim, and write
each cell's rectangle into data.json as a grid-overlay zone.

The image is a side-by-side comparison: this book's SO-ARM101 kit on the left,
the Hiwonder SO-ARM101 kit on the right, one row per topic. Estimated price is
row 2. The image prints the column and row titles, so data.json keeps
"showLabels": false.

Run from anywhere:
    python build-image.py
It rewrites kit-comparison.svg and the x1/y1/x2/y2 of every zone in data.json.
All other data.json fields (labels, facts, quiz) are edited by hand.
"""
import json
from pathlib import Path

HERE = Path(__file__).parent
W = 1000
FONT = "Helvetica, Arial, sans-serif"
TEXT = "#212121"
GREY = "#546E7A"

SIDES = {
    "book": dict(x=8, w=486, band="#BF360C", tint="#FFF8F1",
                 title="This book's kit", subtitle="SO-ARM101 with Feetech servos"),
    "hiwonder": dict(x=506, w=486, band="#3949AB", tint="#F2F3FA",
                     title="Hiwonder kit", subtitle="SO-ARM101 with Hiwonder servos"),
}
ZONE_COLOR = {"book": "#E65100", "hiwonder": "#3949AB"}

# (zone suffix, printed row title, row height). Estimated price is row 2.
ROWS = [
    ("servos", "SERVOS", 200),
    ("price", "ESTIMATED PRICE", 132),
    ("leader", "LEADER GEAR RATIOS", 150),
    ("power", "POWER", 135),
    ("software", "SOFTWARE", 128),
]
HEADER_Y, HEADER_H, ROW_TOP, GAP = 8, 88, 106, 10
H = ROW_TOP + sum(h for _, _, h in ROWS) + GAP * (len(ROWS) - 1) + 8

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


def cell_servos(side, x, y):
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


def cell_price(side, x, y):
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


def cell_power(side, x, y):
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


def cell_software(side, x, y):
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


def main():
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
           f'width="{W}" height="{H}">',
           f'<rect width="{W}" height="{H}" fill="white"/>']
    zones = {}
    for side, sd in SIDES.items():
        x, w = sd["x"], sd["w"]
        svg.append(f'<rect x="{x}" y="{HEADER_Y}" width="{w}" height="{HEADER_H}" rx="10" '
                   f'fill="{sd["band"]}"/>')
        svg.append(text(x + w / 2, HEADER_Y + 42, sd["title"], 30, "bold", "white", "middle"))
        svg.append(text(x + w / 2, HEADER_Y + 72, sd["subtitle"], 19, fill="white", anchor="middle"))
        y = ROW_TOP
        for suffix, row_title, h in ROWS:
            svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" '
                       f'fill="{sd["tint"]}" stroke="#CFD8DC" stroke-width="1.5"/>')
            svg.append(text(x + 18, y + 32, row_title, 18, "bold", GREY, spacing="1.5"))
            if suffix == "servos":
                svg += cell_servos(side, x, y)
            elif suffix == "price":
                svg += cell_price(side, x, y)
            elif suffix == "leader":
                svg += cell_leader(side, x, y, w)
            elif suffix == "power":
                svg += cell_power(side, x, y)
            else:
                svg += cell_software(side, x, y)
            zones[f"{side}-{suffix}"] = dict(
                x1=round(x / W * 100, 1), y1=round(y / H * 100, 1),
                x2=round((x + w) / W * 100, 1), y2=round((y + h) / H * 100, 1))
            y += h + GAP
    svg.append("</svg>")
    (HERE / "kit-comparison.svg").write_text("\n".join(svg) + "\n", encoding="utf-8")

    data_path = HERE / "data.json"
    data = json.loads(data_path.read_text(encoding="utf-8"))
    for zone in data["zones"]:
        zone.update(zones[zone["id"]])
    data_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote kit-comparison.svg ({W} x {H}) and {len(zones)} zones")


if __name__ == "__main__":
    main()
