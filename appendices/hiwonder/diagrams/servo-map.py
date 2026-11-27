"""Servo map: which servo and gear ratio sits at each joint of the leader and
follower arms, for this book's SO-ARM101 kit and for the Hiwonder kit.

Run with the mkdocs conda env:
    python servo-map.py
It writes servo-map.svg next to this file.

Sources for the ratios:
- This book's kit: LeRobot SO-101 documentation, as tabled in Chapter 8.
- Hiwonder kit: Hiwonder SO-ARM101 user manual (wiki.hiwonder.com), which puts
  HX-10HM servos at 1:147 on every leader joint and HX-30HM servos at 1:345 on
  every follower joint.
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyBboxPatch, Polygon

# Book palette (skills/robot-arm-drawing/assets/robot-arm-lib.js)
FOLLOWER = dict(link="#F57C00", edge="#7A3E00", base="#546E7A", tool="#00897B", tool_edge="#004D40")
LEADER = dict(link="#26A69A", edge="#004D40", base="#78909C", tool="#8D6E63", tool_edge="#3E2723")
TEXT = "#212121"
GREY = "#616161"

# Joint fill by gear ratio. Each joint also carries its ID and the label
# carries the ratio as text, so the meaning never rests on color alone.
RATIO_STYLE = {
    "1/345": dict(fill="#283593", edge="#1A237E", text="white"),
    "1/191": dict(fill="#FFB300", edge="#7A4F00", text=TEXT),
    "1/147": dict(fill="#B2EBF2", edge="#00838F", text=TEXT),
}

JOINT_NAMES = {
    1: "shoulder_pan",
    2: "shoulder_lift",
    3: "elbow_flex",
    4: "wrist_flex",
    5: "wrist_roll",
    6: "gripper",
}

# Schematic side-view joint positions, panel-local units.
POS = {
    1: (1.10, 1.35),
    2: (1.10, 2.05),
    3: (1.70, 4.30),
    4: (2.95, 3.85),
    5: (3.35, 3.30),
    6: (3.65, 2.85),
}
# Labels run top to bottom in order of joint height so callout lines never cross.
LABEL_ORDER = [3, 4, 5, 6, 2, 1]

PANELS = [
    # (x0, y0, title, palette, ratios by joint, is_leader)
    (0.0, 8.3, "Leader: 6 × STS3215, three ratios", LEADER,
     {1: "1/191", 2: "1/345", 3: "1/191", 4: "1/147", 5: "1/147", 6: "1/147"}, True),
    (10.0, 8.3, "Follower: 6 × STS3215, all 1/345", FOLLOWER,
     {j: "1/345" for j in range(1, 7)}, False),
    (0.0, 1.0, "Leader: 6 × HX-10HM, all 1/147", LEADER,
     {j: "1/147" for j in range(1, 7)}, True),
    (10.0, 1.0, "Follower: 6 × HX-30HM, all 1/345", FOLLOWER,
     {j: "1/345" for j in range(1, 7)}, False),
]

PANEL_W, PANEL_H = 9.7, 6.4


def link(ax, a, b, pal, width=11):
    ax.plot([a[0], b[0]], [a[1], b[1]], color=pal["edge"], lw=width + 3,
            solid_capstyle="round", zorder=2)
    ax.plot([a[0], b[0]], [a[1], b[1]], color=pal["link"], lw=width,
            solid_capstyle="round", zorder=3)


def draw_arm(ax, ox, oy, pal, ratios, is_leader):
    p = {j: (ox + x, oy + y) for j, (x, y) in POS.items()}
    # Base: a trapezoid clamped to the table, with the turntable on top.
    base = Polygon([(ox + 0.40, oy + 0.45), (ox + 1.80, oy + 0.45),
                    (ox + 1.55, oy + 1.10), (ox + 0.65, oy + 1.10)],
                   closed=True, fc=pal["base"], ec="#263238", lw=1.5, zorder=2)
    ax.add_patch(base)
    ax.plot([ox + 0.05, ox + 2.15], [oy + 0.45, oy + 0.45], color="#263238", lw=2, zorder=2)
    # Shoulder bracket, upper arm, forearm, wrist.
    link(ax, p[1], p[2], pal, width=9)
    link(ax, p[2], p[3], pal)
    link(ax, p[3], p[4], pal)
    link(ax, p[4], p[5], pal, width=9)
    link(ax, p[5], p[6], pal, width=8)
    x6, y6 = p[6]
    if is_leader:
        # Handle you hold, and the trigger that commands the follower's gripper.
        ax.plot([x6, x6 + 0.05], [y6, y6 - 0.9], color=pal["tool_edge"], lw=13,
                solid_capstyle="round", zorder=2)
        ax.plot([x6, x6 + 0.05], [y6, y6 - 0.9], color=pal["tool"], lw=10,
                solid_capstyle="round", zorder=3)
        ax.plot([x6 + 0.25, x6 + 0.55], [y6 - 0.35, y6 - 0.75], color=pal["tool_edge"],
                lw=4, solid_capstyle="round", zorder=3)
    else:
        # Fixed jaw and moving jaw.
        for dx, dy in ((0.35, -0.75), (0.55, -0.30)):
            ax.plot([x6, x6 + dx], [y6, y6 + dy], color=pal["tool_edge"], lw=7,
                    solid_capstyle="round", zorder=2)
            ax.plot([x6, x6 + dx], [y6, y6 + dy], color=pal["tool"], lw=5,
                    solid_capstyle="round", zorder=3)

    # Callouts first so the joint circles sit on top of the lines.
    label_x = ox + 4.35
    for row, j in enumerate(LABEL_ORDER):
        ly = oy + 5.35 - row * 0.86
        ax.plot([p[j][0], label_x - 0.1], [p[j][1], ly], color="#9E9E9E", lw=1, zorder=1)
        ax.text(label_x, ly, f"{j} {JOINT_NAMES[j]}", ha="left", va="center",
                fontsize=12, color=TEXT, zorder=4)
        ax.text(ox + PANEL_W - 0.15, ly, ratios[j], ha="right", va="center",
                fontsize=12, color=TEXT, fontweight="bold", zorder=4)

    for j, (x, y) in p.items():
        st = RATIO_STYLE[ratios[j]]
        ax.add_patch(Circle((x, y), 0.27, fc=st["fill"], ec=st["edge"], lw=2, zorder=5))
        ax.text(x, y, str(j), ha="center", va="center", fontsize=11,
                fontweight="bold", color=st["text"], zorder=6)


def main():
    fig, ax = plt.subplots(figsize=(10, 7.9))
    ax.set_xlim(-0.2, 19.9)
    ax.set_ylim(-0.2, 15.6)
    ax.set_aspect("equal")
    ax.axis("off")
    fig.patch.set_facecolor("white")

    ax.text(0.0, 15.35, "This book's kit: Feetech STS3215 × 12",
            fontsize=15, fontweight="bold", color=TEXT, va="center")
    ax.text(0.0, 8.05 - 0.0, "Hiwonder kit: HX-10HM × 6 and HX-30HM × 6",
            fontsize=15, fontweight="bold", color=TEXT, va="center")

    for x0, y0, title, pal, ratios, is_leader in PANELS:
        ax.add_patch(FancyBboxPatch((x0, y0), PANEL_W, PANEL_H,
                                    boxstyle="round,pad=0,rounding_size=0.25",
                                    fc="#FAFAFA", ec="#B0BEC5", lw=1.2, zorder=0))
        ax.text(x0 + 0.2, y0 + PANEL_H - 0.25, title, ha="left", va="top",
                fontsize=13, fontweight="bold", color=TEXT, zorder=4)
        draw_arm(ax, x0, y0 - 0.1, pal, ratios, is_leader)

    # Legend.
    lx = 0.2
    ax.text(lx, 0.35, "Gear ratio:", fontsize=12, color=TEXT, va="center")
    lx += 2.75
    for ratio, st in RATIO_STYLE.items():
        ax.add_patch(Circle((lx, 0.35), 0.22, fc=st["fill"], ec=st["edge"], lw=2))
        ax.text(lx + 0.35, 0.35, ratio, fontsize=12, color=TEXT, va="center")
        lx += 2.0
    ax.text(19.7, 0.35, "Schematic, not to scale. Circle numbers are servo IDs.",
            fontsize=11, color=GREY, va="center", ha="right")

    out = Path(__file__).with_suffix(".svg")
    fig.savefig(out, format="svg", bbox_inches="tight", pad_inches=0.1,
                facecolor="white")
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
