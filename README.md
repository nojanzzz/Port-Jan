# port-jan — Naufal Auzan Ramadhan

Portfolio site: I design and build hardware prototypes — mechanical CAD, fabrication,
and electronics and firmware for IoT and robotics prototypes.

- **v2** (this branch) — Next.js rebuild. Brief and rules: [`docs/BRIEF.md`](docs/BRIEF.md), [`CLAUDE.md`](CLAUDE.md).
- **v1** — the old Create React App site, preserved at git tag `v1`.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript
- Every page is statically generated; project pages come from `generateStaticParams`
- Plain CSS with design tokens in [`app/globals.css`](app/globals.css); Barlow Semi Condensed, Inter and JetBrains Mono, self-hosted in `app/fonts` via `next/font/local`
- Markdown content parsed with `gray-matter` + `marked`
- Contact form posts to [Web3Forms](https://web3forms.com)
- Hosted on Vercel; every push to `v2` gets a preview URL

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run typecheck
```

## Where things live

```
app/                 routes: /, /work, /work/[slug], /services, /about, /contact
components/          UI components (no project copy in here)
content/site.ts      site copy, services, process, canonical facts (BRIEF §6)
content/projects/    one Markdown file per project → /work/<file name>
lib/projects.ts      loads projects and enforces the case study template
public/images/       optimized WebP images
public/files/        the current CV (only)
scripts/             image optimization
```

### Adding or editing a project

Create `content/projects/<slug>.md`:

```md
---
title: Project title
tier: 1                 # 1 = full case study (featured on Home), 2 = short page
order: 5
status: built           # built | deployed | prototype | design | concept | todo
statusLabel: Built · field-tested
summary: One sentence shown on cards and as the page description.
services: [cad, fabrication, firmware, iot, dashboard]   # pcb is hidden for now
hero: { src: /images/projects/<slug>.webp, width: 1600, height: 900, alt: Describe the photo. }
youtube: VIDEO_ID       # optional; hero becomes a click-to-load video
cad: https://a360.co/…  # optional; "Inspect the 3D model" link
aiAssisted: true        # optional; adds the AI-assisted development note
hidden: true            # optional; keeps the file off the site entirely
heroCaption: …          # optional; text after "FIG. 01 —" under the hero
tools: [ESP32, Fusion 360]
---

## Problem
## Constraints
## My role
## Design decisions
## Build
## Result
## What I'd do differently
```

Tier 1 pages always render those seven sections in that order; a missing one shows a
visible `TODO`. Any paragraph or list item starting with `TODO:` is highlighted.

### Adding an image

```bash
npm run images -- path/to/photo.jpg public/images/projects/<slug>.webp
```

The script resizes to 1600 px wide, converts to WebP, keeps the file under ~300 KB and
prints the width and height to put in the content file.

## License

MIT — see [LICENSE](LICENSE).
