# Portfolio v2 — Positioning & Build Brief

Owner: Naufal Auzan Ramadhan · Version: 4.3 (8 Dec 2026) — §7 AI-assisted wording; new §12 About page copy, skills and CV; design-stage projects may skip "What I'd do differently"
Repo: `nojanzzz/port-jan` · Build on branch `v2` · v1 is preserved at tag `v1`

This brief is the single source of truth for the v2 rebuild. **If a fact is not in this
brief or in a content file Naufal provides, do not invent it — leave a visible `TODO:` instead.**

---

## 1. Goal and audience

**Primary goal:** win freelance and contract work, delivered remotely from Indonesia.
**Secondary goal:** paid internships.

**Primary audience:** small hardware startups, product designers, makers and agencies,
mainly in Asia-Pacific (Singapore, Australia, Japan) and Europe, who need a prototype,
board, enclosure or firmware built without hiring a full-time engineer.

What a visitor must understand within ~10 seconds:
1. What Naufal builds (hardware products: boards, enclosures, firmware, IoT prototypes).
2. That it is real (photos and video of built hardware, inspectable CAD models).
3. How to hire him (one obvious action).

---

## 2. Positioning

**Headline:**
> I design and build hardware prototypes.

**Supporting line:** Mechanical CAD, fabrication, and electronics and firmware for IoT and
robotics prototypes.

**Identity:** a hardware-first engineer who can take an idea from CAD model to welded frame
to wired, working prototype, and deliver a simple monitoring dashboard alongside it.

**PCB design is a service, with one real project behind it.** The grease sprayer
controller board was designed in KiCad and fabricated. Keep the claim at that level:
simple, practical carrier boards, not complex multilayer design.

**Not:** a "polymath", "engineer at every layer", or a full-stack web developer.
Software is a supporting capability, never a headline.

---

## 3. Services (what clients can buy)

Order on the site follows this table (strongest proof first).

| Service | Deliverables | Proof on site |
|---|---|---|
| Mechanical CAD & enclosures | Fusion 360 models, STEP files, 3D-print-ready parts, renders | Modular UGV design, grease-sprayer enclosure, camera mast, mini combine |
| Prototype fabrication | Welded steel frames, lathe and machined parts, drivetrain parts | ANTRACT robot (frames, hubs, tensioners), heavy-duty UGV chassis, solar tracker |
| PCB design | Schematic and layout in KiCad, Gerber files ready for fabrication | Grease sprayer controller board (designed, fabricated, installed) |
| Electronics & firmware | Wiring schematics, perfboard assembly, C/C++ firmware on ESP32 / Arduino (Arduino framework) | NFC attendance devices (10 built, 7 in use), grease sprayer |
| IoT devices | Device + MQTT integration with the client's existing backend | NFC attendance devices |
| Monitoring dashboard (add-on) | A simple web dashboard for the device | UGV teleoperation dashboard |

### Working together (Services page — replaces the pricing TODO)

Use this copy as written (store it in `content/`, not in the component). No prices on the site.

- **Fixed price per project.** Tell me what the device has to do. I reply with a written quote: what you will receive, how many revision rounds are included, the timeline, and one fixed price. No hourly billing.
- **Payment in two parts.** 50% to start, 50% on delivery of the final files or device. Larger projects can be paid by milestone instead.
- **What I need from you.** A short description of what the device must do, any limits on size, power or budget, and any drawings, schematics or code you already have.
- **Timeline.** Agreed in each quote — a single enclosure and a full prototype are very different jobs.
- **What you receive.** Source files (Fusion 360, KiCad, firmware code) and, where relevant, manufacturing files (STEP, STL, Gerber).
- **Language.** Written updates in English or Indonesian; based in GMT+7.

Show the PCB design service again, third in the order above. Delete the `pcb-placeholder`
project file: the grease sprayer is the PCB proof.

Wording rule for the dashboard add-on: "built with AI-assisted development" must be
stated honestly on the relevant case study (see §7).

---

## 4. Information architecture

Every page has its own URL. Browser back/forward and refresh must work.

```
/                     Home
/work                 All projects (filterable by service, not by vague category)
/work/[slug]          One case study per project
/services             Services, process, what clients receive
/about                Short story, experience, education, skills, CV download
/contact              Contact form + email + LinkedIn + GitHub
```

### Home (top to bottom)
1. **Hero:** positioning line, one sentence of support, primary CTA ("Start a project" →
   /contact) and secondary CTA ("See work" → /work). Visual: **the Fusion 360 render of the
   modular UGV (thesis)**, linking to /work/modular-ugv. Its caption must say it is a design,
   e.g. `FIG. 01 — Modular UGV, Fusion 360 design · fabrication planned 2027`. Never imply it is built.
2. **Services summary:** 5 cards in the §3 order: CAD & enclosures, prototype fabrication, PCB design, electronics & firmware, IoT devices.
3. **Selected work:** 3–4 case studies (see §5 Tier 1), whole card clickable.
4. **How I work:** brief → design → review → files delivered (4 short steps).
5. **Proof strip:** "10 NFC attendance devices built for a school, 7 in use · Team-built ANTRACT robot, tested on real chili plants · IELTS 7.0".
6. **Final CTA** to /contact.

---

## 5. Projects

### Tier 1 — full case studies (own page, featured on Home)
| Slug | Project | Status label | Notes |
|---|---|---|---|
| `anthracnose-ugv` | ANTRACT — UGV for chili anthracnose detection | **Built · tested** | Flagship. **Team project**: Naufal did the mechanical work (welding frames/bodies, custom hubs, chain tensioners; lathe, drills, plasma cutter) plus soldering and wiring fixes. He did **not** build the detection system or firmware (Jetson Nano). Detection tested on real plants in a greenhouse chili field (earlier version); mechanics later rebuilt. The YouTube video is the operating guide of the rebuilt version. Content file is written — use it as is. |
| `nfc-attendance` | NFC attendance devices for a school | **Deployed for a client · 7 in use** (6 attendance across 3 areas, 1 card registration, 3 spares) | School supplied the parts (3 display types, ready-made enclosures) and its endpoints plus a basic test program. Naufal: Fritzing wiring schematic, perfboard assembly, firmware, MQTT integration with the school's endpoint; ready-made enclosures; 3 display variants (16x2 I2C LCD, 20x4 I2C LCD, 1.8" SPI TFT). No custom PCB, no custom casing, did not build the backend. Content file is written. |
| `modular-ugv` | Modular semi-autonomous UGV (thesis) | **Design stage** | Raspberry Pi + RTK-GPS, autonomous + teleoperation modes, built to take different attachments so it can do work (not only detection). Complete Fusion 360 design and system architecture; fabrication planned 2027. Never claim it is built. |
| `grease-sprayer` | Automatic grease sprayer with vibration monitoring | **Delivered to a client · installed** | Paid freelance project (Dec 2025 – Apr 2026). Naufal: KiCad PCB (fabricated), Fusion 360 housing, 3D printing, assembly, testing; helped adapt an existing web dashboard. Never name the client or say whose project it was. Content file and images are written — use as is. Replaces `grease-sprayer-enclosure` and `pcb-placeholder` (delete both; redirect `/work/grease-sprayer-enclosure` to `/work/grease-sprayer`). |

### Tier 2 — short project pages (in /work, not on Home)
- Heavy-duty UGV chassis — **designed for** a 200 kg payload (design target, not load-tested).
- Dual-axis solar tracker — Naufal was **mechanical PIC** (fabrication lead); ESP32, linear actuators, LDR sensors.
- Automatic portable water dispenser — GAL16V8D logic, IR sensor, Fusion 360 enclosure, 3D printing. `TODO: confirm whether it had a custom PCB.` **The current image is AI-enhanced: remove it.** Use an unedited frame from the demo video and link the demo video (`TODO: Google Drive link from Naufal`).
- Adaptive UGV camera mast — three-camera mount (front/left/right), servo, mechanical design. Status: **Prototype · did not work as designed**. Content file written; use it as is.
- Semi-autonomous mini combine harvester — **Concept** (Fusion 360).
- UGV teleoperation dashboard — supporting software (FastAPI, WebSockets, Leaflet.js); AI-assisted. Status: **Concept · working demo** (not connected to a deployed robot).
- PhytoPulse greenhouse dashboard — supporting software (React, Three.js); AI-assisted; simulated data. Status: **Concept · working demo**.

### Remove from v2
CineTimez (movie platform), PiggyNote (finance tracker), 3D product configurator — not
relevant to hardware freelance work. They stay in GitHub.

### Case study template (every Tier 1 page)
1. Title, status label, one-line summary, hero image/video.
2. **Problem** — what needed to exist and for whom.
3. **Constraints** — budget, environment, parts, time.
4. **My role** — exactly what Naufal did vs. others (be precise).
5. **Design decisions** — 2–4 decisions with the reason for each.
6. **Build** — photos, schematic/PCB screenshots, CAD embed or link (a360.co links exist).
7. **Result** — what works, measured where possible. No invented numbers.
8. **What I'd do differently.**
9. Tools used (small tag row at the bottom, not the top).

Case study copy will be written with Naufal in chat and supplied as content files.
Until then, use the existing descriptions from v1 `src/components/Projects.jsx`,
corrected by this brief, and mark sections without real content as `TODO:`.

### Media
- Move images currently linked from Google Drive into the site (Naufal will supply them).
- Embed the anthracnose YouTube video (`https://youtu.be/MMnwm0dKHDA`) on its page.
- Link Fusion 360 share links (a360.co) as "Inspect the 3D model".

---

## 6. Canonical facts (use exactly these)

- Name: Naufal Auzan Ramadhan
- Location shown: **Bogor, Indonesia (GMT+7) · works remotely**
- Education: D-IV Computer Engineering Technology, Vocational School, IPB University,
  2022 – present, **expected graduation 2027**. GPA 3.56/4.00.
- Experience:
  - Engineering Research Intern — Politeknik Enjiniring Pertanian Indonesia (PEPI),
    Serpong · Sep–Dec 2025
  - Research Assistant, Embedded Systems & Fabrication — Electromechanical Workshop,
    IPB University · Feb–Jun 2025
  - Robotics Engineering Intern — Roboratory Indonesia, Bogor · Feb–Jun 2021
    (vocational-school internship)
- English: IELTS 7.0 overall (Nov 2024). Show the score only — **never** link the report form.
- Firmware: C/C++ in the Arduino framework (ESP32, Arduino boards), written by Naufal,
  often with AI assistance. Do not claim ESP-IDF, RTOS, bare-metal or STM32 firmware.
- Electronics: wiring schematics (Fritzing, KiCad), perfboard assembly, and one custom PCB designed in KiCad and fabricated (grease sprayer). Add KiCad to the About page skills.
- Fabrication: MIG/SMAW welding, lathe, bench and hand drills, plasma cutter, 3D printing.
- CAD: Fusion 360.
- Client: **do not name the school.** Say "a school in Bogor". 10 NFC devices built: 6 installed
  for attendance across 3 areas, 1 for card registration, 3 spares.
- Contact: nozanwork@gmail.com · linkedin.com/in/naufalauzanr · github.com/nojanzzz

---

## 7. Honesty rules (non-negotiable)

- No "production-ready", "enterprise-grade", "digital twin" or similar marketing claims.
- No skill percentages or skill bars.
- Status labels must be accurate: Built / Deployed / Prototype / Design stage / Concept.
- "Designed for 200 kg payload", never "rated for".
- Software projects state: "Built with AI-assisted development: I came up with the concept
  and the features and adjusted the result; most of the code was written with AI tools."
  Use this exact wording wherever the AI-assisted note appears (including the notice in
  `app/work/[slug]/page.tsx`).
- Do not claim performance figures (e.g. "20 Hz telemetry") unless Naufal confirms them.
- Do not add projects, clients, testimonials or numbers that are not in this brief.
- No AI-generated or AI-enhanced images of Naufal's work. Real photos, video frames and
  real CAD renders only. A low-quality real image beats a polished fake one.
- On team projects, state Naufal's own role precisely and name what others did.

---

## 8. Design direction — "Engineering drawing" (chosen by Naufal)

The site should feel like a clean technical drawing sheet: paper, ink and one blueprint
blue. Calm and precise — not fancy, not plain, not vibrant. Real photos and renders
carry the color; the interface stays quiet.

**Palette (checked for WCAG contrast on the paper background):**

| Role | Hex | Notes |
|---|---|---|
| Paper (page background) | `#F4F3EE` | warm off-white, like drawing paper |
| Panel (cards, raised areas) | `#FBFAF7` | |
| Ink (headings, body text) | `#1D2228` | 14.4:1 on paper |
| Muted ink (secondary text) | `#5A606A` | 5.7:1 on paper |
| Drawing lines (borders, grid) | `#D9D6CC` | decorative only, never for text |
| Blueprint blue (accent, links, primary button) | `#2D4F9E` | 6.9:1 on paper; white text on it 7.7:1 |
| Blueprint blue hover | `#233F80` | |

Status badges use quiet, desaturated tints (not bright green/purple pills).
No orange anywhere.

**Typography:** replace IBM Plex. Use a DIN-like or engineering grotesk for headings
(for example Barlow or Barlow Semi Condensed), a highly readable sans for body text,
and one monospace for small labels (dimensions, part numbers, captions). Self-host the
fonts (`next/font/local`) so builds do not depend on Google Fonts.

**Drawing details (use sparingly):**
- A faint grid on the hero and section dividers, like graph paper.
- Captions and labels styled like drawing annotations (e.g. `FIG. 01 — ANTRACT, rebuilt version`).
- A title-block style footer (name, location, revision/date), like the corner block of a drawing sheet.
- Thin 1px rules; no shadows, gradients, glows or glassmorphism.

**Interactive elements — allowed only if they show Naufal's own work:**
Every interactive element must pass three tests: (1) it is Naufal's actual work, (2) it
helps a client judge his skill faster than a photo, (3) it is lightweight and never
hijacks scrolling. Candidates, built only when the asset exists (see §11):
- Hero: the modular UGV render (chosen by Naufal). Later option: a 3D viewer of the same model.
- 3D viewer of Naufal's Fusion 360 models (GLB export) with an exploded-view toggle,
  on case study pages only, loaded on click.
- "CAD → built" comparison slider where a render and a real photo of the same object exist.

Respect `prefers-reduced-motion`. No decorative WebGL, no fake terminal.

---

## 9. Technical requirements

- **Multiple videos:** support an optional `videos` list in project frontmatter (`id`, `title`,
  `orientation: vertical | horizontal`). Vertical videos (YouTube Shorts) render in a 9:16
  frame, side by side on desktop and stacked on mobile, using the same lazy YouTube player.
  Place them in the Result section under a small "Videos" heading. Keep the existing
  single `youtube` hero field working for ANTRACT.
- **Project galleries:** support an optional `gallery` list in project frontmatter
  (`src`, `alt`, `caption`). Render it in the Build section as figures with the captions
  shown (drawing-annotation style). Optimize every gallery image like the hero.

- **Framework:** Next.js (App Router) with static generation, content in MDX or
  structured files under `content/`. Replace Create React App entirely.
- Each project page is generated from its content file.
- **SEO and sharing:** `lang="en"`, unique title + description per page, Open Graph and
  Twitter card tags with an OG image per page, `sitemap.xml`, `robots.txt`.
- **Performance:** optimized images (WebP/AVIF, responsive sizes, lazy-loaded below the
  fold); no single image over ~300 KB; favicon set under ~20 KB; home page under ~1.5 MB
  total; Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices, SEO.
- **Accessibility:** descriptive alt text on every image, keyboard-navigable, visible focus
  states, WCAG AA contrast.
- **Contact:** keep the Web3Forms form; the email link must be a `mailto:` link, not Gmail
  compose. No `href="#"` links.
- **Cleanup:** delete `public/files/ID19524511709-30-11-2024-ETRF.pdf` (IELTS report form)
  and any link to it; delete the unused template file `src/data/content.js`; rewrite the
  README to match the real stack.
- **CV:** `/files/` serves the latest English CV only. `TODO: Naufal supplies updated CV.`
- **Workflow:** work on branch `v2`; every push gets a Vercel preview URL for review.
  Do not merge into `main` until Naufal approves.

---

## 10. Build phases

1. **Phase 1 — Skeleton:** new Next.js project on `v2`, all routes, layout, navigation,
   design system (colors, type, spacing), case study template, and the `anthracnose-ugv`
   page filled from existing content. → Review.
2. **Phase 2 — Content:** remaining Tier 1 and Tier 2 pages, services page, about page,
   home page sections. → Review.
3. **Phase 3 — Polish:** SEO/OG images, performance pass, accessibility pass, final copy.
   → Review, then merge.

---

## 11. Open items (from Naufal)

- [x] A real PCB project — grease sprayer (done)
- [ ] Grease sprayer: who wrote the firmware; anything measured after installation; what Naufal would do differently
- [ ] NFC photos: Naufal downloads the Drive folder "NFCT attendance system" into `assets-raw/nfc/` (not committed); pick the best 4–6, optimize, write alt text by looking at each photo, and never show a face, a name, an ID card number or the school's name in any image
- [ ] Attendance devices: wiring schematic, perfboard close-ups, photos in use; reasons for 3 display variants, MQTT, perfboard, ready-made enclosures
- [ ] ANTRACT: build photos; IPB TV field-test video link; confirm ~2 h run time
- [ ] Water dispenser: unedited video frame + Google Drive demo link; did it have a custom PCB?
- [ ] Schematic files for all projects (Naufal is collecting them)
- [ ] Camera mast: fixes Naufal would make (content file written)
- [ ] Assets for interactive elements: Fusion 360 files of Naufal's own designs (modular UGV, grease enclosure, camera mast) as GLB; no ANTRACT CAD (Naufal was not on its design team)
- [ ] Photos currently hosted on Google Drive
- [ ] Updated English CV
- [ ] Final case study copy (written in chat with Claude)


---

## 12. About page, skills and CV (v4.3)

**Story** (replaces the About TODO; store in `content/`, render as paragraphs):

> I'm Naufal, a hardware engineer based in Bogor, Indonesia. I design and build prototypes: the 3D model, the welded or printed structure, and the electronics and firmware that make it work.
>
> Most of what I know, I learned because a project needed it. I started with robotics kits during a vocational-school internship, then moved on to microcontrollers, and picked up welding, machining and CAD at IPB University's Electromechanical Workshop, building agricultural robots with a research team. Since 2025 I've also taken on freelance work — ten NFC attendance devices for a school and an automatic grease sprayer for an industrial machine, both installed and in use.
>
> I'm finishing a D-IV in Computer Engineering Technology at IPB University (expected 2027). My thesis is a modular ground robot for corn fields that can carry different tools.
>
> I work remotely, write in English and Indonesian, and I'm most useful on small hardware projects where one person takes a device from idea to working prototype.

**Skills** (replace the current `skills` list in `content/site.ts`):

| Group | Items | Note |
|---|---|---|
| CAD | Fusion 360 | |
| Fabrication | SMAW and MIG/FCAW welding, Plasma cutting, Lathe, Bench and hand drills, 3D printing | |
| Electronics | PCB design (KiCad), Wiring schematics (Fritzing), Perfboard assembly, Soldering | One custom PCB so far: designed in KiCad and fabricated (grease sprayer). |
| Firmware & IoT | C/C++ (Arduino framework), ESP32 / ESP32-S3, Raspberry Pi, MQTT, NFC (PN532) | Written by me, often with AI assistance. |
| Software (supporting) | Python, JavaScript, React, FastAPI, PHP/Laravel, MySQL, PostgreSQL | |

**CV:** serve `public/files/Naufal_Auzan_Ramadhan_CV.pdf` and set `site.cv` to `/files/Naufal_Auzan_Ramadhan_CV.pdf`, which shows the download button on About.

**Design-stage projects:** a project with `status: design` may leave out "What I'd do differently" without a TODO (the modular UGV keeps one visible TODO only until it is built — remove that line and the heading for now).
