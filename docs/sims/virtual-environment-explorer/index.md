---
title: "Virtual Environment Explorer"
description: "Predict what an import or a pip install does in eight terminal situations while the package lists of system Python and two virtual environments stay in view, then run your own commands. Used in Chapter 1."
status: built
image: /sims/virtual-environment-explorer/virtual-environment-explorer.png
og:image: /sims/virtual-environment-explorer/virtual-environment-explorer.png
twitter:image: /sims/virtual-environment-explorer/virtual-environment-explorer.png
social:
   cards: false
---

# Virtual Environment Explorer

<iframe src="main.html" height="602px" width="100%" scrolling="no"></iframe>

[Run the Virtual Environment Explorer MicroSim Fullscreen](./main.html){ .md-button .md-button--primary }

You can include this MicroSim on your website using the following `iframe`:

```html
<iframe src="https://dmccreary.github.io/robot-arm/sims/virtual-environment-explorer/main.html"
        height="602px" width="100%" scrolling="no"></iframe>
```

## Description

Predict what an import or a pip install does in eight terminal situations while the package lists of system Python and two virtual environments stay in view, then run your own commands. Used in Chapter 1.

Three boxes show the places Python can run from: system Python, the `arm-lab` environment and the `old-project` environment. The box Python is using is highlighted and tagged ACTIVE (or IN USE for system Python). The dark box is a pretend terminal. Its prompt starts with the name of the active environment.

The package versions are illustrative. In the pretend terminal, `activate arm-lab` is shorthand for running `source .venv/bin/activate` inside that project's folder.

## Lesson Plan

**Grade level:** Middle school and up (age 12+).  **Time:** 10 to 15 minutes.

1. **Read the three boxes.** Find the box that is highlighted. That is where Python will look for libraries.
2. **Predict.** Read the command in the terminal and press a, b or c before the output is shown. You get one attempt per scenario.
3. **Check the reason.** The terminal shows the real output, and the reason appears under it. Mastery is 7 of 8.
4. **Explore.** After scenario 8, choose Explore in the menu. Pick a command and press Run. Try to make a `ModuleNotFoundError` appear, then make it disappear. Reset puts the three boxes back to the start.
5. **Think about it.** You installed matplotlib while `arm-lab` was active. Why can `old-project` not import it?

## Specification

The learning objective, evidence of mastery and content for this MicroSim are specified in
[Chapter 1: Setting Up Python for Robotics](../../chapters/01-python-setup-for-robotics/index.md).

## References

1. [venv: Creation of virtual environments](https://docs.python.org/3/library/venv.html) - Python Standard Library documentation - How a virtual environment is created and activated, and what the folder contains.
2. [PEP 668: Marking Python base environments as externally managed](https://peps.python.org/pep-0668/) - Python Enhancement Proposals - The rule behind the externally-managed-environment refusal when no environment is active.
