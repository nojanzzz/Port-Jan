---
title: Remote-controlled UGV for anthracnose detection
tier: 1
order: 1
status: built
statusLabel: Built · field-tested
summary: A remote-controlled ground vehicle with an onboard camera and an NVIDIA Jetson that detects anthracnose disease on chili pepper plants in the field.
services: [firmware, fabrication]
hero:
  src: /images/projects/anthracnose-ugv.webp
  width: 1280
  height: 720
  alt: The anthracnose-detection UGV parked outside a greenhouse — a grey box body with orange-and-yellow graphics, four rubber-tyred wheels with red hubs, a chain drive on the side and a camera on a tall black mast.
youtube: MMnwm0dKHDA
videoTitle: Anthracnose-detection UGV field test
tools: [NVIDIA Jetson, YOLOv8, OpenCV, ESP32, C/C++ (Arduino framework), SMAW welding]
---

## Problem

Anthracnose is a fungal disease that damages chili pepper crops. The goal was a ground vehicle that can be driven through the field and detect infected plants from a camera feed.

TODO: who the vehicle was built for (research project, lab, farm partner) and why a ground vehicle rather than a handheld camera.

## Constraints

TODO: budget, field conditions (terrain, mud, row spacing, heat), parts that were available, and the time available for the build.

## My role

TODO: state exactly what Naufal did versus the rest of the team — for example who designed and welded the chassis, who wrote the ESP32 motor-control firmware, who trained the YOLOv8 model and who integrated the Jetson.

## Design decisions

TODO: 2–4 decisions, each with the reason. Candidates from the build that need Naufal's reasoning:

- An NVIDIA Jetson running YOLOv8 and OpenCV for detection on the vehicle, instead of streaming video to a laptop.
- A separate ESP32 for motor control, so the vision computer and the drive system are independent.
- A hand-welded steel chassis with a chain drive and four wheels.
- A camera mounted on a tall mast above the vehicle body.

## Build

The vehicle has three main parts:

- **Vision:** an NVIDIA Jetson runs a YOLOv8 model with OpenCV on the feed from the mast-mounted camera. The model was trained on a curated chili pepper dataset.
- **Drive and control:** an ESP32 handles motor control; the vehicle is driven remotely.
- **Structure:** a hand-welded steel chassis with a chain drive and four wheels.

TODO: build photos, wiring or schematic screenshots and a CAD link (a360.co) if one exists.

## Result

The vehicle was built and tested in the field; the field-test video is at the top of this page.

TODO: what was measured in the field (for example detection results on test plants, run time, terrain handled). No figures are shown until Naufal confirms them.

## What I'd do differently

TODO: written with Naufal.
