---
title: NFC attendance devices for Ibnu Hajar Islamic School
tier: 1
order: 2
status: deployed
statusLabel: Deployed for a client · 10 units
summary: Ten ESP32 attendance devices that read NFC cards, including the Indonesian e-KTP, and send each scan over MQTT to the school's backend. In daily use by staff and employees at Ibnu Hajar Islamic School, Bogor.
services: [firmware, iot]
hero:
  src: /images/projects/nfc-attendance.webp
  width: 1600
  height: 900
  alt: Black attendance-device enclosures laid out on a workbench, each with red and green indicator LEDs; some have small colour screens and "Tap here" NFC stickers, others have character LCDs.
tools: [ESP32, NFC reader, MQTT, C/C++ (Arduino framework), Perfboard, I2C LCD 16x2, I2C LCD 20x4, 1.8" SPI TFT]
---

## Problem

Ibnu Hajar Islamic School in Bogor needed a way for its staff and employees to record attendance by tapping a card, with every scan going straight into the school's existing system.

## Constraints

- The devices had to send data to an endpoint the school already had; the backend and database were not part of the job.
- Staff carry different cards, so the reader had to accept standard NFC cards — it also reads the Indonesian e-KTP.
- TODO: budget, deadline, and anything about where the devices are mounted.

## My role

I built the hardware and its connection to the school's system:

- Designed the wiring schematic between the ESP32, the NFC reader, the display and the indicator LEDs.
- Assembled and soldered each device on perfboard.
- Wrote the firmware in C/C++ (Arduino framework) and connected the devices over MQTT to the endpoint the school provided.
- Fitted the electronics into ready-made enclosures.

I did not build the school's backend or database.

## Design decisions

- **Three display variants.** The ten devices use three different screens — a 16x2 I2C LCD, a 20x4 I2C LCD and a 1.8-inch SPI TFT — so the same firmware design had to drive all three. TODO: Naufal to confirm why three variants were built.
- **MQTT.** Scans are published over MQTT to the school's endpoint. TODO: Naufal to confirm why MQTT was chosen (for example, it was what the school's system expected).
- **Perfboard instead of a custom PCB.** TODO: Naufal to confirm the reason (for example, cost and speed for a run of ten units).
- **Ready-made enclosures** instead of custom-designed ones. TODO: reason.

## Build

TODO: wiring schematic, close-up photos of the perfboard assembly and photos of the finished devices in use at the school.

## Result

Ten devices were built and handed over, and they are in use at the school for staff and employee attendance.

TODO: how long they have been in use, and any issues found after deployment.

## What I'd do differently

TODO: written with Naufal (for example, moving from perfboard to a custom PCB for a larger run).
