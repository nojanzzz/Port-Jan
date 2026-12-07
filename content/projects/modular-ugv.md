---
title: Modular semi-autonomous UGV (thesis)
tier: 1
order: 3
status: design
statusLabel: Design stage
summary: My thesis — a modular ground vehicle for corn fields, sized to drive between planting rows and carry interchangeable tools, with RTK-GPS waypoint navigation and web teleoperation. The design and system architecture are complete; fabrication is planned for 2027.
services: [cad]
hero:
  src: /images/projects/modular-ugv.webp
  width: 1600
  height: 900
  alt: Fusion 360 render of the modular UGV — a white and brushed-metal body on four wheels, with a perforated mounting plate on top and four aluminium extrusion posts at the corners.
cad: https://a360.co/4a1si82
tools: [Fusion 360, Raspberry Pi 4B, STM32, ESP32 (attachments), RTK-GNSS (Unicore UM982), Python, MQTT, FastAPI]
---

## Problem

My earlier robot, ANTRACT, could only detect and monitor — work a farmer can already do by eye. A field robot becomes useful when it can act: spray, carry or work the soil.

This thesis is a ground vehicle for corn grown in *jajar legowo* rows, a planting pattern that leaves regular alleys between pairs of rows. It drives along those alleys and carries interchangeable attachments, so one base vehicle can do different jobs.

## Constraints

- **Fit the alleys:** the alleys are 75–80 cm wide, so the vehicle is about 66 cm wide, with 22–25 cm ground clearance over the crop rows.
- **Budget:** about Rp 15 million for the whole vehicle.
- **Local parts:** most parts have to be bought in Indonesia; only the RTK-GNSS receiver is imported.
- **Recoverable in the field:** if it dies in the middle of a field, it must be possible to push it out by hand.

## My role

This is my individual thesis project at IPB University. I am doing the mechanical design, the electronics and the software, and I will build and test it.

## Design decisions

- **Truck wiper motors as wheel drives.** Four 24 V wiper motors with built-in worm gears drive the wheels. They are cheap, locally available automotive parts, and my calculations give about twice the torque the vehicle needs.
- **Direct drive, no chains.** Each motor drives its wheel through a shaft and a flexible coupling. The coupling also works as a manual release, so the vehicle can be pushed when it is off.
- **Independent suspension.** Each wheel sits on its own swing arm (leading arms at the front, trailing arms at the back) with a small ATV shock absorber, to keep the camera and antennas steady on uneven ground.
- **A modular deck.** Aluminium 2020 extrusion and a perforated steel plate form the top deck, so attachments can be bolted on anywhere. Each attachment has its own ESP32 and identifies itself to the main computer when it is plugged in.
- **Split computing.** A Raspberry Pi 4B handles navigation, the camera and the web interface; an STM32 handles real-time motor control.
- **RTK-GNSS for navigation.** A dual-antenna Unicore UM982 receiver, with corrections from Indonesia's national RTK network, gives centimetre-level position and heading for waypoint driving.
- **No ROS.** Python, MQTT and a FastAPI web interface are enough for this scope and keep the system simple. The operator drives and monitors the vehicle from a phone over the Raspberry Pi's own Wi-Fi hotspot.

## Build

This project is at the design stage: it has not been built yet. The Fusion 360 model above can be inspected online.

## Result

The mechanical design and system architecture are complete. Fabrication and field testing are planned for 2027.

