---
title: NFC attendance devices for a school
tier: 1
order: 2
status: deployed
statusLabel: Deployed for a client · 7 in use
summary: Ten ESP32 attendance devices that read NFC cards, including the Indonesian e-KTP, and send each scan over MQTT to the school's backend. Seven are in use at a school in Bogor.
services: [firmware, iot]
hero:
  src: /images/projects/nfc-installed-20x4.webp
  width: 1600
  height: 900
  alt: An installed attendance device on a wall board — a black enclosure with a green 20x4 character LCD reading "Absensi Pegawai — Silahkan tap kartu RFID", red and green status LEDs and a "Tap here" NFC sticker.
gallery:
  - src: /images/projects/nfc-installed-tft-row.webp
    width: 1449
    height: 660
    alt: Three white enclosures mounted in a row on a wooden board, each with a 1.8-inch colour TFT screen, status LEDs and a "Tap here" sticker; the middle screen shows the attendance prompt.
    caption: FIG. 02 — TFT variant, installed in a row
  - src: /images/projects/nfc-installed-16x2.webp
    width: 1600
    height: 900
    alt: A black enclosure with a 16x2 character LCD in a blue bezel, showing "Silahkan Tap Kartu RFID", mounted on a wall.
    caption: FIG. 03 — 16x2 LCD variant, installed
  - src: /images/projects/nfc-all-units.webp
    width: 1600
    height: 900
    alt: The batch of attendance devices laid out on a patterned cloth during assembly, with all three display types, a digital multimeter, jumper wires, pliers and a rotary tool.
    caption: FIG. 04 — The batch during assembly and testing
  - src: /images/projects/nfc-assembly.webp
    width: 1600
    height: 900
    alt: An open enclosure showing the wiring inside — an ESP32 dev board screwed to the case, the LCD's I2C backpack and the NFC reader — next to a multimeter used for testing.
    caption: FIG. 05 — Wiring inside one unit
  - src: /images/projects/nfc-wiring-tft.webp
    width: 1800
    height: 1228
    alt: Fritzing wiring diagram of the TFT variant — an ESP32 dev board wired to a 1.8-inch SPI TFT display, an NFC reader module over I2C, and two status LEDs with resistors.
    caption: FIG. 06 — Wiring, 1.8" TFT variant (Fritzing)
  - src: /images/projects/nfc-wiring-lcd2004.webp
    width: 1509
    height: 1206
    alt: Fritzing wiring diagram of the 20x4 LCD variant — the ESP32 drives the I2C LCD and the NFC reader on the same two-wire I2C bus, plus two status LEDs.
    caption: FIG. 07 — Wiring, 20x4 LCD variant (Fritzing)
  - src: /images/projects/nfc-wiring-lcd1602.webp
    width: 1509
    height: 1167
    alt: Fritzing wiring diagram of the 16x2 LCD variant — the ESP32 with the I2C LCD and NFC reader sharing one I2C bus, and two status LEDs with resistors.
    caption: FIG. 08 — Wiring, 16x2 LCD variant (Fritzing)
videos:
  - id: GzpWH8u_MD4
    title: Attendance device in use — card tap and response
    orientation: vertical
    poster:
      src: /images/projects/nfc-video-poster-20x4.webp
      width: 720
      height: 1280
      alt: Close-up of the installed 20x4 LCD unit on its wall board, the screen reading "Absensi Pegawai — Silahkan tap kartu RFID".
  - id: BzNYYA23DFo
    title: Attendance device in use — second demo
    orientation: vertical
    poster:
      src: /images/projects/nfc-video-poster-16x2.webp
      width: 720
      height: 1280
      alt: Close-up of the installed 16x2 LCD unit in its blue bezel, the screen reading "Silahkan Tap Kartu RFID", with the red status LED lit below.
tools: [ESP32 DevKit (ESP-WROOM-32), PN532 NFC module, MQTT, C/C++ (Arduino framework), Fritzing, Perfboard, I2C LCD 16x2, I2C LCD 20x4, 1.8" SPI TFT]
---

## Problem

A school in Bogor needed a way for its staff and employees to record attendance by tapping a card, with every scan going straight into the school's existing system.

## Constraints

- **Hardware was supplied by the school**, including three different display types and ready-made enclosures, with the requirement that all three display types be used across the ten devices.
- **Existing backend:** the school already had its endpoints and a basic test program. The backend and database were not part of the job.
- **Cards:** staff carry different cards, so the reader had to accept standard NFC cards. It also reads the Indonesian e-KTP.

## My role

- Drew the wiring schematic in Fritzing (ESP32, NFC reader, display, indicator LEDs).
- Assembled and soldered all ten devices on perfboard and fitted them into the enclosures.
- Rebuilt the school's test program into firmware that met their requirements, in C/C++ (Arduino framework), with some AI assistance, sending each scan over MQTT to the school's endpoint.

I did not build the school's backend or database, and I did not design the enclosures.

## Design decisions

- **One firmware design, three displays.** The ten devices use a 16x2 I2C LCD, a 20x4 I2C LCD and a 1.8-inch SPI TFT, as the school required, so the firmware had to support all three.
- **Shared I2C bus.** On the LCD variants, the NFC reader and the display share the same two I2C wires, which keeps the wiring inside each unit to a minimum. The TFT variant drives its display over SPI and keeps the reader on I2C.
- **Perfboard instead of a custom PCB.** It was the quickest option: no waiting for a PCB fabrication service.
- **MQTT to the existing endpoint,** so the devices plug into the system the school already ran.

## Build

Each display variant has its own wiring diagram, drawn in Fritzing (FIG. 06–08). Every unit was wired and soldered by hand on perfboard and tested with a multimeter before closing the case.

## Result

Ten devices were built and handed over. Six are installed across three areas of the school to record attendance, one is used to register new staff cards, and three are kept as spares.

The devices were installed in April 2026 and have been in daily use since, with follow-up maintenance visits through November 2026.

## What I'd do differently

- **A fabricated PCB instead of perfboard**, so every unit is wired identically and assembly is faster.
- **My own enclosure design**, more compact and neater than the ready-made boxes.
- **A better power supply.** The 5 V adapters powering the ESP32 sometimes make the LCD go blank or misbehave until the device is unplugged and plugged back in, which points to an unstable supply.
