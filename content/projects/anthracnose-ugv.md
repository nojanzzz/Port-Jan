---
title: ANTRACT — UGV for chili anthracnose detection
tier: 1
order: 1
status: built
statusLabel: Built · tested
summary: A team-built ground robot that drives through chili pepper rows and detects anthracnose with an onboard camera and an NVIDIA Jetson Nano. I worked mainly on its mechanical system — frame welding, machining and drivetrain parts.
services: [fabrication]
hero:
  src: /images/projects/anthracnose-ugv.webp
  width: 1280
  height: 720
  alt: The ANTRACT robot parked outside a greenhouse — a grey box body with orange-and-yellow graphics, four rubber-tyred wheels with red hubs, a chain drive on the side and a camera on a tall black mast.
youtube: fLMjJm7-5EE
videoTitle: ANTRACT, rebuilt version (research group video)
tools: [MIG/SMAW welding, Lathe, Plasma cutter, Bench and hand drills, Chain drive, Skid steering, NVIDIA Jetson Nano, ESP32]
---

## Problem

Anthracnose is a fungal disease that damages chili pepper plants and causes losses at every harvest. Finding infected plants means walking the rows and checking them by hand.

ANTRACT was built at the Electromechanical Workshop of IPB University to bring automation into that job: a ground vehicle that drives along the rows and uses a camera and an onboard detection model to find infected plants, with the aim of being more precise and consistent than manual checking.

## Constraints

- **Terrain:** dry-land chili cultivation, so the robot drives on uneven soil between planted rows.
- **Plant height:** chili plants vary in height, so the camera had to sit high enough to see them from above.
- **Hand fabrication:** the frame, body and drivetrain parts were cut, welded and machined by hand in the workshop, not ordered from a machine shop.
- **Team build:** four robots were built at the same time, so mechanical work was split across the team and rotated daily.

## My role

This was a team project. My part was mainly the **mechanical system**:

- Welding the robot frames and body structures.
- Fabricating drivetrain components such as custom wheel hubs and chain tensioners, using a lathe, bench and hand drills, and a plasma cutter.
- Soldering and fixing wiring and electrical faults when they came up.

Teammates handled the 3D design, the electronics, the core detection system and the firmware. I did not develop the Jetson Nano detection system; I followed that work closely to learn how it was built.

## Design decisions

- **Chain drive.** The team chose a chain drivetrain because it was the most affordable and reliable option available for a hand-built robot.
- **Flexible chain tensioner.** I suggested adding a spring-loaded tensioner, similar to the ones on most motorcycles, so chain slack can be taken up without re-aligning the drivetrain. This makes field maintenance easier.
- **Tall camera mast.** The camera height is set from the height of the chili plants, so the camera sees the canopy from above instead of from the side.

## Build

- **Structure:** welded steel frame and body.
- **Drivetrain:** four wheels with chain drive and skid steering (each side driven separately, turning by speed difference).
- **Detection:** a camera on a mast feeding an NVIDIA Jetson Nano that runs the disease-detection model.
- **Control:** the robot is driven remotely.

After the first field tests, the team **rebuilt the mechanical system** to improve how the robot moves, replacing the original tracks with pneumatic rubber wheels. The video at the top of this page shows the rebuilt version.

- [Operating guide for the rebuilt version](https://youtu.be/MMnwm0dKHDA)
- [Earlier tracked version on IPB TV](https://youtu.be/jrXheJxL2Qg)

TODO: build photos of the frame, welds, hubs and tensioner.

## Result

- The detection system was tested on real chili plants in a greenhouse chili field, on the earlier tracked version, and identified infected plants.
- The mechanical frame was tested for durability.
- TODO: confirm run time on one battery (around 2 hours, to be confirmed) before it is shown.

What did not work well: because the parts were assembled by hand, some lacked precision, and the robot could drift off a straight line or turn on its own. With skid steering, an electrical fault on one side — that side not responding, or responding weakly — also made turns imprecise.

## What I'd do differently

The bigger lesson was about purpose. ANTRACT can only **detect and monitor**, and farmers can already do that by eye. A robot is far more useful when it can **act** — spray, cut, carry or harvest.

That is why my thesis is a [modular semi-autonomous UGV](/work/modular-ugv): one base vehicle that can take different attachments to do real work in the field, not only collect data.

On the mechanical side, I would rework the drivetrain:

- **Motor.** The current MY1016Z geared motor still turns too fast and is relatively expensive. A detection robot should move slowly enough for the camera to capture clear images, and ANTRACT carries no heavy load, so it doesn't need much torque. A standard automotive wiper motor would give a lower, more controllable speed at a lower cost.
- **Suspension.** The robot runs on bushings with no suspension, so bumps on the path shake the camera. A simple trailing-arm suspension would absorb those jolts and keep the camera readings steadier.
