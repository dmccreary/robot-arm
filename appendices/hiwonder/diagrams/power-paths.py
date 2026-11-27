"""Power paths: which supply feeds which arm in this book's SO-ARM101 kit and in
the Hiwonder kit, and the two mistakes that must never happen.

Run with the mkdocs conda env:
    python power-paths.py
It writes power-paths.svg next to this file.

Sources:
- This book's kit: SO-ARM100 repository parts list, as quoted in Chapters 3
  and 8 (5 V supply for the 7.4 V motors; 12 V supply of 5 A or more for the
  12 V motors; the leader is always 7.4 V; 5.5 x 2.1 mm plug).
- Hiwonder kit: Hiwonder SO-ARM101 user manual packing list (two 12 V 5 A
  adapters with 5.5 x 2.5 mm plugs, two BusLinker V3.0 boards) and servo table
  (HX-10HM and HX-30HM, 9 to 12.6 V).
"""
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch

TEXT = "#212121"
GREY = "#616161"
WARN = "#B71C1C"

STYLES = {
    "supply": dict(fc="#FFF3E0", ec="#E65100"),
    "board": dict(fc="#ECEFF1", ec="#455A64"),
    "leader": dict(fc="#E0F2F1", ec="#004D40"),
    "follower": dict(fc="#FFE0B2", ec="#7A3E00"),
}

# (x, width) of each column of boxes.
COLS = {"supply": (0.0, 5.6), "board": (6.6, 4.6), "arm": (12.2, 7.6)}
BOX_H = 1.35


def box(ax, kind, col, y, title, detail):
    x, w = COLS[col]
    st = STYLES[kind]
    ax.add_patch(FancyBboxPatch((x, y), w, BOX_H, boxstyle="round,pad=0,rounding_size=0.18",
                                fc=st["fc"], ec=st["ec"], lw=2))
    ax.text(x + w / 2, y + BOX_H * 0.68, title, ha="center", va="center",
            fontsize=12, fontweight="bold", color=TEXT)
    ax.text(x + w / 2, y + BOX_H * 0.28, detail, ha="center", va="center",
            fontsize=11, color=TEXT)


def arrow(ax, x0, x1, y):
    ax.add_patch(FancyArrowPatch((x0 + 0.08, y), (x1 - 0.08, y), arrowstyle="-|>",
                                 mutation_scale=18, lw=2, color="#455A64"))


def chain(ax, y, supply, board, arm, arm_kind):
    box(ax, "supply", "supply", y, *supply)
    box(ax, "board", "board", y, *board)
    box(ax, arm_kind, "arm", y, *arm)
    mid = y + BOX_H / 2
    arrow(ax, COLS["supply"][0] + COLS["supply"][1], COLS["board"][0], mid)
    arrow(ax, COLS["board"][0] + COLS["board"][1], COLS["arm"][0], mid)


def warning(ax, y, text):
    ax.add_patch(FancyBboxPatch((0.0, y), 19.8, 0.85, boxstyle="round,pad=0,rounding_size=0.15",
                                fc="white", ec=WARN, lw=2, ls="--"))
    ax.text(0.3, y + 0.42, "NEVER", ha="left", va="center", fontsize=12,
            fontweight="bold", color=WARN)
    ax.text(2.0, y + 0.42, text, ha="left", va="center", fontsize=11.5, color=TEXT)


def main():
    fig, ax = plt.subplots(figsize=(10, 7.4))
    ax.set_xlim(-0.2, 20.0)
    ax.set_ylim(-0.4, 14.4)
    ax.set_aspect("equal")
    ax.axis("off")
    fig.patch.set_facecolor("white")

    # This book's kit.
    ax.text(0.0, 14.0, "This book's kit (Feetech STS3215)", fontsize=15,
            fontweight="bold", color=TEXT, va="center")
    chain(ax, 11.85, ("5 V supply", "5.5 × 2.1 mm plug"),
          ("Bus servo board", "USB to computer"),
          ("Leader arm", "6 × STS3215, 7.4 V"), "leader")
    chain(ax, 10.0, ("5 V or 12 V supply", "match the servo label"),
          ("Bus servo board", "USB to computer"),
          ("Follower arm", "6 × STS3215, 7.4 V or 12 V"), "follower")
    warning(ax, 8.75, "plug a 12 V adapter into a 7.4 V servo board: it can destroy it "
            "(Chapter 3).")

    # Hiwonder kit.
    ax.text(0.0, 7.6, "Hiwonder kit (HX-10HM and HX-30HM)", fontsize=15,
            fontweight="bold", color=TEXT, va="center")
    chain(ax, 5.45, ("12 V 5 A adapter", "5.5 × 2.5 mm plug"),
          ("BusLinker V3.0", "USB to computer"),
          ("Leader arm", "6 × HX-10HM, 9–12.6 V"), "leader")
    chain(ax, 3.6, ("12 V 5 A adapter", "5.5 × 2.5 mm plug"),
          ("BusLinker V3.0", "USB to computer"),
          ("Follower arm", "6 × HX-30HM, 9–12.6 V"), "follower")
    warning(ax, 2.35, "run the HX servos from a 5 V supply: it is below their 9 V minimum.")

    ax.text(0.0, 1.35, "Arrows: DC power into each board, then power and data together "
            "on the 3-pin servo bus.", fontsize=11, color=GREY, va="center")
    ax.text(0.0, 0.7, "Read the voltage on the supply, the board and the servo label "
            "before the first power-up.", fontsize=11, color=GREY, va="center")
    ax.text(0.0, 0.05, "The plugs differ too, so the two kits' supplies are not "
            "interchangeable.", fontsize=11, color=GREY, va="center")

    out = Path(__file__).with_suffix(".svg")
    fig.savefig(out, format="svg", bbox_inches="tight", pad_inches=0.1,
                facecolor="white")
    print(f"wrote {out}")


if __name__ == "__main__":
    main()
