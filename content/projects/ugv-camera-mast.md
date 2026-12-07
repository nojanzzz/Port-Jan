---
title: Adaptive UGV camera mast
tier: 2
order: 14
status: prototype
statusLabel: Prototype · did not work as designed
summary: "A course team project: a height-adjustable mast for three cameras, meant as an attachment for the ANTRACT robot. I built the mechanical structure and handled assembly and integration. The prototype did not run smoothly and was not finished."
services: [fabrication]
hero:
  src: /images/projects/ugv-camera-mast.webp
  width: 1521
  height: 667
  alt: "CAD render (Fusion 360) of the design, not a photo — a blue camera mast with three webcams on brackets facing front, left and right, on vertical rods above a mounting plate."
cad: https://a360.co/3NPSSsc
tools: [Fusion 360, DC motor, Threaded rod lead screw, Mechanical design]
---

## Overview

A team project for an IoT course, built alongside the ANTRACT robot in the same research group. Chili plants grow to different heights, so the goal was a mast that moves three cameras — facing front, left and right — up and down to match each plant.

The image above is the team's Fusion 360 design, shown with the designer's permission. I don't have clear photos or video of the built prototype.

## My role

A teammate designed the mast. I was responsible for the mechanical side and the physical construction, and I helped assemble and integrate the whole system so it could run.

## How it works

A long threaded rod is coupled directly to a DC motor. The camera bracket is fixed to a nut on the rod, so when the motor turns the rod, the nut and bracket travel up or down — a simple lead-screw mechanism.

## What didn't work

- **Wobbling rod.** The threaded rod wasn't mounted perfectly straight or precisely enough, so it wobbled as it turned. The bracket then jammed at certain points instead of moving smoothly.
- **Not enough travel.** The rod was too short to give the range of camera heights needed to record plants of different sizes.

Because of these problems and the time available, the prototype was not finished.
