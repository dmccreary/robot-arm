---
title: "SO-ARM101 Kits Side by Side"
description: "An interactive side-by-side infographic comparing this book's SO-ARM101 kit (Feetech STS3215 servos) with the Hiwonder SO-ARM101 kit (HX-10HM and HX-30HM servos): servos, estimated price, leader gear ratios, power and software."
status: built
image: /sims/hiwonder-kit-comparison/hiwonder-kit-comparison.png
og:image: /sims/hiwonder-kit-comparison/hiwonder-kit-comparison.png
twitter:image: /sims/hiwonder-kit-comparison/hiwonder-kit-comparison.png
social:
   cards: false
---

# SO-ARM101 Kits Side by Side

<iframe src="main.html" height="1028px" width="100%" scrolling="no"></iframe>

[Run the SO-ARM101 Kits Side by Side MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

This MicroSim is the interactive summary of
[Appendix C: The Hiwonder SO-ARM101 Kit](../../appendices/hiwonder/index.md).

You can include this MicroSim on your website using the following `iframe`:

```html
<iframe src="https://dmccreary.github.io/robot-arm/sims/hiwonder-kit-comparison/main.html"
        height="1028px" width="100%" scrolling="no"></iframe>
```

## Description

Two companies sell kits for the same open-source SO-ARM101 arm, but with
different servos. This infographic puts them side by side: **this book's kit on
the left** and **the Hiwonder kit on the right**. Each row compares one topic:

1. **Servos.** Twelve Feetech STS3215s on the left. Six Hiwonder HX-10HMs
   (leader) and six HX-30HMs (follower) on the right.
2. **Estimated price.** About $350 for this book's pair, as actually paid.
   About $440 to $530 for Hiwonder's assembled kits, before shipping and tax.
3. **Leader gear ratios.** Three ratios on the left (1/345, 1/191 and 1/147).
   One ratio, 1/147, on every joint on the right. The circles are numbered by
   servo ID.
4. **Power.** A 5 V supply for this book's 7.4 V leader. Two 12 V adapters for
   Hiwonder's 9–12.6 V servos.
5. **Software.** Stock LeRobot on the left. On the right, Hiwonder's guide uses
   the same LeRobot commands, but its servo protocol is not documented.

Every box opens a short list of details, each with its source in parentheses.

## How to Use

1. In **Explore** mode, click any box. The panel below the image shows a
   summary and the details behind it.
2. Compare the two boxes in a row before you move to the next row.
3. Press **Quiz Me** to answer six questions. Each question appears above the
   image. Answer it by clicking the box that matches.
4. Authors can add `?edit=true` to the URL to drag the box corners and copy the
   zone coordinates.

## Data Sources

The facts for this book's kit come from this book: the
[Procurement Notes](../../procurement-notes.md), Chapters 3 to 8, and the spec
label on our servo box. The facts for the Hiwonder kit come from Hiwonder's
[SO-ARM101 user manual](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/1_SO_ARM101_Open_Source_6_Axis_Robotic_Arm_User_Manual.html),
its [firmware tutorial](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/2_Magnetic%20Encoder%20Servo%20Firmware%20Flashing%20Tutorial.html),
and RobotShop's listings as of November 2026. Prices change, so check the
listing before you buy.

The image and its hover zones are generated together by `build-image.py`, so
the boxes always line up with the picture. Edit the labels and facts in
`data.json`, then rerun the script if you change the layout.

## Lesson Plan

### Learning Objective

Students will be able to compare two SO-ARM101 kits by servo, estimated price,
leader gear ratio, supply voltage and software, and identify which parts must
never be swapped between them.

### Audience and Duration

Makers, undergraduates, and self-taught roboticists, especially anyone who
owns or is choosing a Hiwonder kit. Allow 10 to 15 minutes.

### Prerequisites

Students should know that the SO-ARM101 is a leader and follower pair, and
what a gear ratio and a supply voltage are (Chapters 3 and 5).

### Activities

1. **Predict (2 min).** Before clicking, guess which kit has the higher
   supply voltage on its leader arm, and why that matters.
2. **Explore (6 min).** Click both boxes in every row. Write down the one
   difference you think matters most for a builder.
3. **Quiz (4 min).** Press **Quiz Me** and answer all six questions.
4. **Explain (3 min).** Tell a partner which supply each arm of each kit
   needs, and what happens if a 12 V adapter is plugged into this book's
   leader.

### Assessment

- The quiz score (aim for 5 of 6 or better).
- A one-paragraph answer: "My friend has a Hiwonder kit. Which parts of this
  book apply to it unchanged, and which do not?"

## References

- [Appendix C: The Hiwonder SO-ARM101 Kit](../../appendices/hiwonder/index.md)
- [Hiwonder SO-ARM101 user manual](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/1_SO_ARM101_Open_Source_6_Axis_Robotic_Arm_User_Manual.html)
- [LeRobot SO-101 documentation](https://huggingface.co/docs/lerobot/so101)
- [SO-ARM100 repository](https://github.com/TheRobotStudio/SO-ARM100)
