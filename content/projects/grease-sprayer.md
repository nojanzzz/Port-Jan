---
title: Automatic grease sprayer with vibration monitoring
tier: 1
order: 2
status: deployed
statusLabel: Delivered to a client · installed
summary: A controller and 3D-printed housing that sprays grease onto the moving parts of an industrial machine on a schedule, and flags abnormal vibration to the operator's dashboard. I designed the PCB, the housing and its stand, wrote the firmware, and built and tested the device.
services: [pcb, cad, firmware, iot]
hero:
  src: /images/projects/grease-sprayer-device.webp
  width: 1200
  height: 1600
  alt: The finished device on its mounting post — a black 3D-printed housing holding an aerosol grease can, with a servo arm positioned over the can's nozzle.
gallery:
  - src: /images/projects/grease-sprayer-pcb-layout.webp
    width: 1260
    height: 1463
    alt: PCB layout drawn from the manufacturing files — an ESP32-S3 DevKitC-1 header in the middle, screw terminals for ground, power, servo, vibration sensor and relay on the left, 1 mm traces on one copper layer and four mounting holes.
    caption: FIG. 02 — PCB layout (KiCad), rendered from the Gerber files
  - src: /images/projects/grease-sprayer-pcb-bare.webp
    width: 720
    height: 1280
    alt: The bare fabricated green PCB on a desk, showing the traces, the two rows of header holes and the four corner mounting holes.
    caption: FIG. 03 — Fabricated board, before assembly
  - src: /images/projects/grease-sprayer-pcb-assembled.webp
    width: 453
    height: 816
    alt: The assembled board inside the enclosure — ESP32-S3 dev board seated on the PCB, labelled screw terminals wired to the servo, sensor and a relay module.
    caption: FIG. 04 — Assembled board inside the housing
  - src: /images/projects/grease-sprayer-schematic.webp
    width: 1292
    height: 1201
    alt: KiCad schematic of the controller board — an ESP32-S3 DevKitC-1 connected to five screw-terminal connectors.
    caption: FIG. 05 — Schematic (KiCad)
  - src: /images/projects/grease-sprayer-installed.webp
    width: 1200
    height: 1600
    alt: The device mounted next to the moving rail and rack of an industrial machine, with a vibration sensor wired to the machine frame.
    caption: FIG. 06 — Installed on the client's machine
  - src: /images/projects/grease-sprayer-housing-drawing.webp
    width: 1800
    height: 1334
    alt: Technical drawing of the 3D-printed housing — front, back, right and left views with dimensions (110 × 126 × 209.7 mm overall) and four isometric views.
    caption: FIG. 07 — Housing drawing (Fusion 360)
  - src: /images/projects/grease-sprayer-assembly-drawing.webp
    width: 1800
    height: 1077
    alt: Four isometric views of the full housing assembly, showing the shell, the inner can holder and the hinged cover.
    caption: FIG. 08 — Housing assembly
  - src: /images/projects/grease-sprayer-stand-drawing.webp
    width: 1800
    height: 1345
    alt: Assembly drawing of the steel stand — a 50 mm pipe with three 20 mm pipe legs and a 2 mm steel-plate cradle on top — with a numbered parts list.
    caption: FIG. 09 — Steel stand, assembly and parts list
cad: https://apps6470.autodesk360.com/g/shares/SH90d2dQT28d5b6028115bdef6928a3d13b3
tools: [KiCad, Fusion 360, 3D printing, C/C++ (Arduino framework), ESP32-S3, Servo, Relay, Vibration sensors]
---

## Problem

A machine operator was greasing the moving parts of an industrial machine by hand and recording each session in a handwritten log. Missed or late sessions mean faster wear and a risk of the machine seizing.

The client wanted that job automated, and also wanted early warning: some points on the machine vibrate more as they start to wear, so abnormal vibration is a sign that something needs attention.

## Constraints

- **Starting point:** a rough concept and a basic schematic from the client; everything else had to be designed.
- **Mounting:** the spray point sits next to a moving rail on the machine, so the device needed its own free-standing support there.
- **Consumable:** the grease comes in standard aerosol cans, which the operator has to be able to replace.

## How it works

- **Scheduled spraying.** The device sprays grease onto the moving parts every 7 hours. An ESP32-S3 drives a relay and a servo; the servo presses the trigger of an aerosol grease can held in the housing.
- **Vibration monitoring.** Vibration sensors are attached to the points of the machine that matter. The ESP32 compares readings against thresholds that separate a safe level from a warning level, and uses them to decide whether an extra spray is needed.
- **Operator alerts.** When vibration passes the warning threshold, an alert appears on the web dashboard the operator uses to monitor the machine.

## My role

The client brought a rough concept and a basic schematic. I turned it into a working, ready-to-use device:

- Designed the controller PCB in KiCad and had it fabricated through an online PCB service.
- Designed the housing in Fusion 360 and 3D printed it.
- Designed a steel stand for the device (a 50 mm pipe, three 20 mm pipe legs and a 2 mm steel-plate cradle). A welding shop fabricated it from my drawings.
- Wrote the ESP32 firmware in C/C++ (Arduino framework), with AI assistance.
- Assembled the hardware, then tested the device until it worked.
- Helped adapt parts of the existing web dashboard so it shows the sensor data in real time. I did not build the dashboard.

## Design decisions

- **A carrier board for a dev kit.** The PCB holds an ESP32-S3 DevKitC-1 instead of a bare chip, so the controller can be swapped or reprogrammed over USB without touching the board.
- **Screw terminals for every connection.** Power, servo, vibration sensor and relay each have their own labelled screw terminal, so wiring on the machine can be connected and replaced without soldering.
- **Wide traces on one copper layer.** All connections are routed with 1 mm traces on a single layer, which keeps the board simple and cheap to fabricate.
- **The servo presses the can.** Using a standard aerosol can and a servo to press it avoids building a pump and lets the operator replace the can like any other consumable.

## Build

The board is 78.7 × 91.4 mm with four mounting holes, and sits inside the 3D-printed housing next to the relay module.

## Result

The device was delivered between December 2025 and April 2026 and installed on the client's machine, replacing the manual greasing routine and its handwritten log.

## What I'd do differently

- **A more compact housing.** I would redesign it to take up less space around the can and the electronics.
- **A flexible mounting bracket** instead of a dedicated stand, so the device can be fitted wherever the machine needs greasing.
