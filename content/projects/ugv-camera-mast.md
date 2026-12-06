---
title: Adaptive UGV camera mast
tier: 2
order: 14
status: prototype
statusLabel: Prototype · did not work as designed
summary: "A height-adjustable three-camera mast (front, left and right) for a UGV, driven by a motorized lead screw. I designed it in Fusion 360 and built a prototype; it did not run smoothly, and the lessons are below."
services: [cad]
hero:
  src: /images/projects/ugv-camera-mast.webp
  width: 1521
  height: 667
  alt: "CAD render (Fusion 360) of the design, not a photo: of a blue camera mast with three webcams on brackets facing front, left and right, on vertical rods above a mounting plate."
cad: https://a360.co/3NPSSsc
tools: [Fusion 360, DC motor, Threaded rod lead screw, Mechanical design]
---

## Overview

Chili plants grow to different heights, so a fixed camera can't frame every plant well. This mast was designed to move three cameras — facing front, left and right — up and down to match the plant.

The image above is the Fusion 360 design. I built a prototype, but I don't have clear photos or video of it.

## How it works

A long threaded rod is coupled directly to a DC motor. The camera bracket is fixed to a nut on the rod, so when the motor turns the rod, the nut and bracket travel up or down — a simple lead-screw mechanism.

## What didn't work

- **Wobbling rod.** The threaded rod wasn't mounted perfectly straight or precisely enough, so it wobbled as it turned. The bracket then jammed at certain points instead of moving smoothly.
- **Not enough travel.** The rod was too short to give the range of camera heights needed to record plants of different sizes.

## What I learned

TODO: Naufal to confirm the fixes he would make (for example, supporting the rod with a bearing at both ends, adding guide rails so the bracket doesn't rely on the rod alone, and a longer rod for more travel).

## My role

I designed the mast in Fusion 360 and built the prototype. TODO: confirm.
