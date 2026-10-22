---
title: "Accuracy and Repeatability Targets"
description: "Classify four sets of five landing points on a target as accurate, repeatable, both or neither, then see the mean point and the spread that decide the answer. Used in Chapter 2."
status: built
image: /sims/accuracy-repeatability-targets/accuracy-repeatability-targets.png
og:image: /sims/accuracy-repeatability-targets/accuracy-repeatability-targets.png
twitter:image: /sims/accuracy-repeatability-targets/accuracy-repeatability-targets.png
social:
   cards: false
---

# Accuracy and Repeatability Targets

<iframe src="main.html" height="514px" width="100%" scrolling="no"></iframe>

[Run the Accuracy and Repeatability Targets MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

You can include this MicroSim on your website using the following `iframe`:

```html
<iframe src="https://dmccreary.github.io/robot-arm/sims/accuracy-repeatability-targets/main.html"
        height="514px" width="100%" scrolling="no"></iframe>
```

## Description

Classify four sets of five landing points on a target as accurate, repeatable, both or neither, then see the mean point and the spread that decide the answer. Used in Chapter 2.

Each set is five landing points, written as offsets in millimeters from the target and plotted as dots. Every plot uses the same scale, 5 mm each way from the target, so a tight group looks tight and a scattered group looks scattered. The orange ring marks 0.5 mm around the target.

The landing points are illustrative, and the 0.5 mm limit is a teaching value. Set 2 is the worked example from the chapter. After you answer, the sim marks the mean landing point with a red square and draws the smallest circle around the mean that holds all five points.

## Lesson Plan

**Grade level:** Middle school and up (age 12+).  **Time:** 5 to 10 minutes.

1. **Ask two questions.** Is the group of dots centered on the target? Is the group tight? Use the table of offsets as well as the picture.
2. **Commit a label.** Choose one of the four labels and press Check. You get one attempt per set.
3. **Read the measurements.** The mean offset, its distance from the target and the largest distance from the mean are shown, with the reason for the label.
4. **Compare.** The last screen shows all four sets side by side at the same scale. Mastery is 3 of 4.
5. **Think about it.** Sets 2 and 4 are both about 2.2 mm off target. Which arm could be fixed with one calibration correction, and why?

## Specification

The learning objective, evidence of mastery and content for this MicroSim are specified in
[Chapter 2: Anatomy of a Robot Arm](../../chapters/02-anatomy-of-a-robot-arm/index.md).

## References

1. [Accuracy and precision](https://en.wikipedia.org/wiki/Accuracy_and_precision) - Wikipedia - The difference between being close to the true value and being close to your own earlier results.
