# Phase 0: the current founder section (main @ 75d9b33, tag `backup/before-founders-redesign`)

Screenshots: `before/375.png`, `before/768.png`, `before/1440.png`, `before/fullpage-1440.png`.

## Page flow (1440px heights)
Hero 900 → Stats 215 → Brand marquee 249 → About 1126 → Brands 6088 → **Founder 1344** → Why 1147 → Final CTA 768 → Footer/contact 1230.
The founder section follows the longest block on the page (the six brands) and comes right before "Why brides choose us" and the booking CTA, so it is the emotional and trust beat right before conversion.

## Layout (components/site/founder.tsx)
- `<section id="founder">`, maroon background (`bg-maroon` #5a1a22), ivory text, eyebrow in gold-light; vertical rhythm `section-y` (96/128/160px); anchor offset `scroll-mt-(--header-h)`.
- Desktop: 12-column `shell` grid (max 1440, gutters 24/40/64px).
  - Cols 1–5: Feeniya's photo, 4:5, sticky at header + 2rem, `ImageReveal` (clip-path rise + 1.06 scale settle) + `Parallax` 6%.
  - Cols 7–12: eyebrow `h2` "Meet the founder"; a large gold " mark (8–10rem); an italic Cormorant quote (clamp 1.9–3.25rem); the attribution "— Feeniya Nizan, Founder" (gold-light small caps); a bio paragraph (16px, ivory/80, max 36rem); an Instagram `TextLink`; then the co-founder card (112/200px 4:5 photo, kicker "Co-founder", h3 "Ar. Jasim Rasheed", fade `Reveal`).
- Mobile: a single column: photo → text → co-founder card (photo left, name right).

## Type, colour, spacing
- Fonts: Cormorant Garamond (self-hosted, **300–400 only**, normal + italic) for display; Manrope 400–600 for UI and body.
- Palette: ivory #faf7f2, ink #121212, stone #e9e2d8, gold #b8925a, maroon #5a1a22, gold-deep / gold-light mixes.
- Eyebrow utility: 12px, 600, 0.22em tracking, uppercase.
- Radius: 2px (`--radius-brand`). Square photo frames site-wide.

## Images
- Feeniya: `/images/founder-feeniya.webp` 1113×1385, `next/image` fill, `sizes="(min-width:1280px) 560px, (min-width:1024px) 40vw, 100vw"`, lazy (not priority).
- Co-founder: `/images/founder-jasim-cofounder.webp` 400×500 warm-graded crop from a 1080×1080 source (`brand/photos/cofounder-source.webp`; the same photo is in `Claude outputs/cofounder.webp`).

## Motion
`Reveal` (fade + 24px rise, 0.8s, ease [0.22,1,0.36,1]), `ImageReveal`, `Parallax`; all respect reduced motion (`MotionConfig reducedMotion="user"` + `useReducedMotion`). Lenis smooth scroll only on fine pointers.

## SEO
JSON-LD Organization `founder`: [Feeniya Nizan, Jasim Rasheed (honorificPrefix "Ar.")]. Nav label "Founder" → `#founder`.

## Facts available
- Feeniya: name, Founder, quote, bio, Instagram (all live).
- Jasim: name "Ar. Jasim Rasheed", title "Co-founder", Instagram @jasimrasheed_jbr (listed in the brief). **Bio, role and quote are not provided.**

## Tooling availability (for the brief)
- Installed: `frontend-design`, `design-taste-frontend`, `design:design-critique`, `design:accessibility-review`, `llm-council`, Playwright MCP, WebSearch/WebFetch.
- **Not installed:** the `ux-agent-skills` plugin (usability-auditor). A senior UX subagent replaces it.
