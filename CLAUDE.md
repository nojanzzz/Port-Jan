# CLAUDE.md — port-jan (portfolio v2)

This is Naufal Auzan Ramadhan's portfolio site. It is being rebuilt as v2.

## Read first
- `docs/BRIEF.md` is the source of truth for positioning, pages, content, facts and
  technical requirements. Read it at the start of every session.

## Rules
- Work on the `v2` branch. Never push to `main` unless Naufal explicitly approves.
- v1 is preserved at tag `v1`; do not delete or move that tag.
- Never invent facts, projects, numbers, clients or testimonials. If content is missing,
  leave a visible `TODO:` and list it in your summary.
- Follow the honesty rules in BRIEF §7 exactly.
- Never add the IELTS report form or any personal ID document to `public/`.
- Content lives in `content/`; components must not hard-code project copy.
- Keep pages fast: optimize every image, no decorative WebGL, no scroll hijacking.
- After each phase, summarize what changed, what is still `TODO:`, and the Vercel
  preview URL, so it can be reviewed.
