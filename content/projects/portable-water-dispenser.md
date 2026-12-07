---
title: Automatic portable water dispenser
tier: 2
order: 13
status: built
statusLabel: "Built"
summary: "A course team project: a water dispenser that pumps water when its IR sensor is covered, controlled by GAL16V8D programmable logic. I assembled the electronics and hardware on perfboard and tested the device until it worked."
services: [firmware]
hero:
  src: /images/projects/water-dispenser-demo.webp
  width: 447
  height: 487
  alt: Frame from the demo video — water pouring from a white spout into a cup on a round turquoise 3D-printed base, on a white table.
heroCaption: Frame from the demo video (unedited)
gallery:
  - src: /images/projects/water-dispenser-perfboard.webp
    width: 899
    height: 1599
    alt: The circuit on a green perfboard — a step-up converter module, a relay module, the GAL16V8D chip with screw terminals, and the 12 V DC water pump mounted at the bottom.
    caption: FIG. 02 — The circuit on perfboard
videos:
  - id: LY6j770ParM
    title: The dispenser working
    orientation: horizontal
    poster:
      src: /images/projects/water-dispenser-video-poster.webp
      width: 447
      height: 251
      alt: Frame from the demo video — water pouring from a white spout into a cup on the turquoise 3D-printed base.
  - id: PjVZmhDW7LE
    title: Making the dispenser
    orientation: horizontal
    poster:
      src: /images/projects/water-dispenser-video-poster.webp
      width: 447
      height: 251
      alt: Frame from the demo video — water pouring from a white spout into a cup on the turquoise 3D-printed base.
tools: [GAL16V8D programmable logic, IR sensor, Relay module, Step-up converter, 12 V DC pump, Perfboard]
---

## Overview

A team project for a university course: a portable dispenser that pumps water when something covers its IR sensor, with the control logic programmed into a GAL16V8D chip.

## How it works

- **Sensing and logic.** When the IR sensor is covered, it signals the GAL16V8D, which drives a relay module.
- **Switching the pump.** The relay module is active-low, and the pump is switched through its COM and NC contacts.
- **Power.** The pump runs on 12 V, while the logic and relay side runs on about 3–5 V, so a step-up converter boosts the supply for the pump.

## My role

I assembled the electronic circuit and the hardware on perfboard, and tested the device until it was fully working.

The enclosure is a free model from Thingiverse that a teammate found, printed on the campus workshop's 3D printer.

TODO: link and credit the original Thingiverse model and its author.
