# Portfolio v2 — Positioning & Build Brief

Owner: Naufal Auzan Ramadhan · Version: 1 (3 Dec 2026)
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

**One-line positioning (working draft):**
> Hardware product development — PCB design, mechanical CAD and firmware for IoT and
> robotics prototypes.

**Identity:** a hardware-first engineer who can take an idea from schematic to enclosure to
working prototype, and deliver a simple monitoring dashboard alongside it.

**Not:** a "polymath", "engineer at every layer", or a full-stack web developer.
Software is a supporting capability, never a headline.

---

## 3. Services (what clients can buy)

| Service | Deliverables | Proof on site |
|---|---|---|
| PCB design | Schematic, 2-layer layout, Gerbers, BOM | NFC attendance device; `TODO: PCB project files from Naufal` |
| Mechanical CAD & enclosures | Fusion 360 models, STEP files, 3D-print-ready parts, renders | Grease-sprayer enclosure, dispenser enclosure, UGV designs |
| Firmware | C/C++ firmware on ESP32 / Arduino (Arduino framework) | Attendance system, solar tracker, anthracnose UGV motor control |
| IoT prototypes | Device + MQTT integration with the client's backend | NFC attendance system |
| Fabrication (supporting) | Welded steel frames, lathe and metal work | Heavy-duty UGV chassis, solar tracker structure |
| Monitoring dashboard (add-on) | A simple web dashboard for the device | UGV teleoperation dashboard |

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
   /contact) and secondary CTA ("See work" → /work). Visual: a **real photo** of the
   anthracnose UGV or a strong render — no decorative 3D scenes.
2. **Services summary:** 4 cards (PCB, CAD/enclosures, firmware, IoT prototypes).
3. **Selected work:** 3–4 case studies (see §5 Tier 1), whole card clickable.
4. **How I work:** brief → design → review → files delivered (4 short steps).
5. **Proof strip:** e.g. "Field-tested UGV · Deployed attendance devices · IELTS 7.0".
6. **Final CTA** to /contact.

---

## 5. Projects

### Tier 1 — full case studies (own page, featured on Home)
| Slug | Project | Status label | Notes |
|---|---|---|---|
| `anthracnose-ugv` | Remote-controlled UGV for anthracnose detection | **Built · field-tested** | Flagship. Has YouTube video. NVIDIA Jetson + YOLOv8 + OpenCV, ESP32 motor control, hand-welded steel chassis. |
| `nfc-attendance` | NFC attendance device for a school | **Deployed for a client** | Naufal designed the schematic, PCB, casing and firmware; device reads NFC cards (incl. Indonesian e-KTP) and sends scans over MQTT to the client's backend endpoint. Naufal did not build the backend. `TODO: confirm whether the school may be named.` |
| `modular-ugv` | Modular semi-autonomous UGV (thesis) | **Design stage** | Raspberry Pi + RTK-GPS, autonomous + teleoperation modes. Complete Fusion 360 design and system architecture; fabrication planned 2027. Never claim it is built. |
| `pcb-placeholder` | `TODO: PCB design project` | — | Placeholder card + page. Naufal will supply files later. |

### Tier 2 — short project pages (in /work, not on Home)
- Heavy-duty UGV chassis — **designed for** a 200 kg payload (design target, not load-tested).
- Custom 3D-printed enclosure for an automatic grease-spraying device (Fusion 360).
- Dual-axis solar tracker — Naufal was **mechanical PIC** (fabrication lead); ESP32, linear actuators, LDR sensors.
- Automatic portable water dispenser — GAL16V8D logic, IR sensor, Fusion 360 enclosure, 3D printing, custom PCB.
- Adaptive UGV camera mast — three-camera mount (front/left/right), servo, mechanical design.
- Semi-autonomous mini combine harvester — **Concept** (Fusion 360).
- UGV teleoperation dashboard — supporting software (FastAPI, WebSockets, Leaflet.js); AI-assisted.
- PhytoPulse greenhouse dashboard — supporting software (React, Three.js); AI-assisted; simulated data unless Naufal confirms otherwise.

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
- Firmware: C/C++ in the Arduino framework (ESP32, Arduino boards). Do not claim
  ESP-IDF, RTOS, bare-metal or STM32 firmware.
- CAD: Fusion 360. PCB tools: `TODO: confirm (KiCad and/or Eagle)`.
- Contact: nozanwork@gmail.com · linkedin.com/in/naufalauzanr · github.com/nojanzzz

---

## 7. Honesty rules (non-negotiable)

- No "production-ready", "enterprise-grade", "digital twin" or similar marketing claims.
- No skill percentages or skill bars.
- Status labels must be accurate: Built / Deployed / Prototype / Design stage / Concept.
- "Designed for 200 kg payload", never "rated for".
- Software projects state: "Built with AI-assisted development; I designed the system
  architecture and hardware integration."
- Do not claim performance figures (e.g. "20 Hz telemetry") unless Naufal confirms them.
- Do not add projects, clients, testimonials or numbers that are not in this brief.

---

## 8. Design direction

- Professional and content-first. Think engineering consultancy, not gaming UI.
- Real photos and renders are the main visual element; give them space.
- One accent color, neutral palette, highly readable body text (≥16px, good contrast).
- Dark or light theme is the builder's call; propose one and keep it consistent.
- A subtle technical accent (grid lines, monospace labels) is fine; no glow orbs,
  no fake terminal, no decorative WebGL in the hero.
- Optional: one interactive 3D model **of Naufal's own work** on a case study page,
  lazy-loaded, never capturing page scroll.
- Respect `prefers-reduced-motion`.

---

## 9. Technical requirements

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

- [ ] PCB project files / screenshots (placeholder until then)
- [ ] Attendance device: schematic, PCB images, casing photos; permission to name the school
- [ ] PCB tools actually used (KiCad / Eagle)
- [ ] Photos currently hosted on Google Drive
- [ ] Updated English CV
- [ ] Final case study copy (written in chat with Claude)
