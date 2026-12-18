# UX / Accessibility / Performance Audit — Nizan Beauty Ventures landing page

Branch: `ux-audit-fixes` (baseline commit `6acf38a`). Evidence: `.ux/screenshots/before/`, `.ux/lighthouse/before/` (Lighthouse JSON/HTML + `axe.json`).
Method: production build (`next build && next start`) driven by headless Chrome (Playwright-core, Lighthouse, axe-core) at 320/360/390/414/768/834/1024/1280/1440/1920 plus 844×390 landscape, reduced-motion and dark colour scheme.
Limits (honest): all measurements are from desktop Chrome emulation on localhost, not a physical mid-range Android phone. Lighthouse "mobile" = simulated slow 4G + 4× CPU. Real-device INP and 4G LCP still need a field check after deploy.

## Executive summary

### Scores before (out of 10, reviewer judgement backed by the tool results)
| Category | Score | Note |
|---|---|---|
| Conversion / IA | 5 | Booking CTA exists, but no WhatsApp in hero/nav/mobile, no sticky CTA, 4 dead `#` links |
| Visual design | 7 | Strong identity; heading descenders clipped, a few contrast fails |
| Responsive | 5 | Horizontal scroll on phones (386px layout at a 360 viewport) and at 1024 |
| Accessibility | 6 | Lighthouse 96 but real gaps: focus trap, marquee pause, aria misuse, contrast |
| Motion | 6 | Reduced-motion mostly handled; content hidden until JS runs |
| Performance | 7 | Lighthouse mobile 90 locally; 7 PNGs of 1.7–2.5 MB each (14.9 MB source) |
| SEO / metadata | 6 | JSON-LD present; builder tag, localhost fallback URL, no robots/sitemap, OG is a 2 MB PNG at wrong size |
| Code hygiene | 5 | `ignoreBuildErrors`, no lint, no 404/error pages, leftovers |

Lighthouse before (prod build, localhost): Mobile Perf 90 / A11y 96 / BP 96 / SEO 100 (TBT 400 ms). Desktop 92 / 96 / 96 / 100.

### Top 10 issues
1. **R-01** Horizontal scroll on all phones: stats strip overflows (layout viewport grows to 386px at 360).
2. **R-02** Horizontal scroll + clipped brand text at 1024px (brands grid `1fr` track).
3. **A-01 / C-01** No WhatsApp path above the fold or in a persistent mobile bar; main conversion channel for Kerala brides is only reachable at the very bottom.
4. **P-01** 14.9 MB of PNG sources; hero is 1344px wide but displayed full-bleed up to 1920px.
5. **A-02** Mobile menu is declared `aria-modal` but does not trap or restore focus.
6. **A-03** Marquee has no pause control (WCAG 2.2.2) and decorative stroked text.
7. **A-04** Contrast failures (gold-deep 4.13:1 on stone/blush tones) and invalid `aria-label` on spans (axe: serious).
8. **L-01** Four CTAs/links point to `#` (Taarini, Zevaani, footer + social). Dead links erode trust.
9. **H-01** `typescript.ignoreBuildErrors: true`, no lint config, no `not-found`/`error` pages, `generator: 'v0.app'`.
10. **S-01** `metadataBase` falls back to `http://localhost:3000`; OG image is a 2 MB PNG declared as 1344×756 (not 1200×630); no robots/sitemap.

## Page map
| # | Section | Purpose | Headline | CTAs → destination | Images (alt) |
|---|---|---|---|---|---|
| – | Skip link | a11y | "Skip to content" | `#main` | – |
| 0 | Header | nav | wordmark | About/Brands/Founder/Contact anchors; "Book a consultation" → `teamnmakeovers.com/book` (new tab) | – |
| 1 | Hero `#top` | value prop | "Beauty, artistry and weddings – under one family." (h1) | "Explore our brands" → `#brands`; "Book a bridal consultation" → booking URL | hero-bride.png: "A Kerala bride in a red and gold Kanjeevaram silk saree…" |
| 2 | Stats | proof | 2,000+ / 10+ / 10+ / Worldwide | – | – |
| 3 | Marquee | brand names | (aria-hidden) | – | – |
| 4 | About `#about` | story | "One vision, six ventures" (h2 sr-only + `<p>` visual) | – | – |
| 5 | Brands `#brands` | explore | "Our brands" | per brand: Nizan Makeovers, Team N, Wedeazy, Taarini (`#`), Zevaani (`#`), Nizan Tech | 4 photos with descriptive alt; phone/tech are CSS art (`role=img` / aria-hidden) |
| 6 | Founder `#founder` | trust | "Meet the founder" | Instagram @feeniya_nizan_ | founder.png: "Portrait of founder Feeniya Nizan holding a makeup brush" |
| 7 | Why | trust | "Why brides and families choose us" | – | – |
| 8 | CTA | conversion | "Let's create your day together" | "Check availability" → booking; "Chat on WhatsApp" → `wa.me/919645424281` (no prefilled text) | cta-jewellery.png: "A bride's hennaed hands…" |
| 9 | Footer `#contact` | contact | "Visit the studio, or write to us." | tel:, mailto:, 7 social links (2 are `#`) | – |

## Findings
Columns: ID | Category | Severity | Location | Evidence | Problem → impact | Fix | Status.

### Conversion / IA
| ID | Sev | Location | Problem → impact | Fix | Status |
|---|---|---|---|---|---|
| A-01 | High | hero.tsx, navbar.tsx, whole page; all widths | WhatsApp, the channel most Kerala families use, appears only in the last section. No sticky CTA on mobile. | Add accessible floating WhatsApp button (safe-area aware, hides near footer-free overlap), WhatsApp link in mobile menu, prefilled `?text=`. | Open |
| A-02 | Medium | content.ts `site.whatsappUrl` | `wa.me` link has no prefilled message → user lands on an empty chat. | Encode a prefilled enquiry message in content.ts. | Fixed |
| A-03 | High | content.ts L180,194,301,302,316,317 | Six `href: '#'` placeholders (Taarini/Zevaani). Clicking jumps to top. | Cannot invent URLs. Render these as non-links ("Orders via Instagram – link coming") or hide until set; list in owner-approval. | Open |
| A-04 | Medium | navbar.tsx | Booking CTA hidden below `md`; mobile only has it inside the menu. | Keep it in the menu and add the sticky bar (A-01). | Open |
| A-05 | Medium | navbar.tsx | No active-section highlight; anchors rely on Lenis `anchors:true` with fixed header offset not set → heading can sit under the 80–96 px header. | `scroll-margin-top` on sections + active-link state via IntersectionObserver. | Open |
| A-06 | Low | links.tsx / footer | External links open a new tab with no hint for screen readers. | Add visually hidden "(opens in a new tab)". | Open |
| A-07 | Low | content.ts | Trust: studio address, hours, years, founder IG exist. Missing (flag only): Google Maps/Reviews link, real client testimonials, press. Not fabricated. | List in owner approval. | Deferred (owner) |
| A-08 | Medium | hero secondary CTA | Two CTAs have inconsistent wording across page ("Book a consultation", "Book a bridal consultation", "Check availability"). | Standardise primary wording to "Book a bridal consultation"; keep "Check availability" only in final CTA as it is date-led (decision logged). | Open |

### Visual / layout
| ID | Sev | Location | Problem → impact | Fix | Status |
|---|---|---|---|---|---|
| V-01 | Medium | hero.tsx / motion.tsx `RevealLines` (`pb-[0.08em]`) | Descenders of "artistry", "family." are clipped by the line-mask (visible in 390/768/1440 screenshots). | Increase mask padding, offset with negative margin. | Open |
| V-02 | Medium | about/why/brands/cta | The visual headline is a `<p>`; real `<h2>` is `sr-only` duplicate. Sighted/SR parity OK but fragile; CSS-only duplicates. | Make the visual line the `<h2>` and keep `aria-label` out; lines wrapped with `aria-hidden` spans not needed. | Open |
| V-03 | Low | globals.css, components | Repeated magic values (section padding `py-24 md:py-32 lg:py-40`, radius `2px`, durations, easing). | Tokens in `@theme` (`--spacing-section`, `--ease-brand`, `--radius-brand`) and a shared `Section` wrapper. | Open |
| V-04 | Medium | cormorant weight 300 | `font-light` Cormorant used at ≥ 24 px only for display (OK) but `italic text-2xl` tagline is 300? (uses default 400 – OK). Body is Manrope 16 px+. Highlights chips are 12 px. | Raise chip text to 13–14 px. | Open |
| V-05 | Low | 1920px | Content capped at 1440 `shell`; hero image upscaled from 1344 px (soft). | New 2400 px hero source cannot be created without the original art; re-encode at native 1344 and flag. | Deferred (needs hi-res original) |
| V-06 | Low | founder/brands images | `object-cover` centred; fine for portraits at 4:5. Hero crop `object-[72%_center]` keeps face on 390 and 1440 (verified). | None. | OK |
| V-07 | Low | dark mode | `colorScheme: 'light'` already forced; dark-scheme screenshot identical to light. | None. | OK |
| V-08 | Low | brands.tsx | Section background cross-fades 1 s via `backgroundColor` (paint, not transform). | Keep; cheap. | Accepted |

### Responsive
| ID | Sev | Location | Problem → impact | Fix | Status |
|---|---|---|---|---|---|
| R-01 | **Critical** | stats-marquee.tsx L8-15 | At 320/360/390 the 2-col stats grid overflows ("Worldwide" at 48 px, px-2) → page scrolls sideways, fixed header becomes 367 px wide at a 320 viewport. Verified by section bisect: hiding the stats section returns scrollWidth to 360. | `minmax(0,1fr)` columns, fluid `clamp()` size, `min-w-0`, larger inner padding. | Open |
| R-02 | **High** | brands.tsx L167 `lg:grid-cols-[190px_1fr]` | At 1024 the `1fr` track grows to min-content → scrollWidth 1118, text column clipped (see 1024 screenshot). | `minmax(0,1fr)`; reduce column at `lg` only. | Open |
| R-03 | Medium | links.tsx / footer / hero | Touch targets: 24 interactive elements < 44 px tall at 390 (text links 38 px, footer phone/email 23 px). | Min-height 44 px with padding; footer links get `py-2`. | Open |
| R-04 | Medium | hero.tsx | `min-h-[640px] h-[100svh]` — fine; at 844×390 landscape the content overflows hero top (header overlaps eyebrow). | Use `min-h-svh` and let height grow. | Open |
| R-05 | Low | navbar.tsx | Fixed header has no safe-area padding. | `pt-[env(safe-area-inset-top)]`. | Open |

### Accessibility (WCAG 2.2 AA)
| ID | Sev | Location | Problem → impact | Fix | Status |
|---|---|---|---|---|---|
| A11-01 | High | navbar.tsx mobile menu | `role=dialog aria-modal` without focus move/trap/return; no outside-click close. | Focus first link on open, trap Tab, restore focus, Esc and backdrop close, inert background. | Open |
| A11-02 | High | stats-marquee.tsx | Marquee animation runs indefinitely with no pause (2.2.2). It is `aria-hidden`, but still moving content > 5 s. | Pause on hover/focus-within and a visible pause button; pause when off-screen. | Open |
| A11-03 | Serious (axe) | motion.tsx CountUp | `aria-label` on a `<span>` (aria-prohibited-attr ×3). | Use visually-hidden final value + `aria-hidden` animated copy. | Open |
| A11-04 | Serious (axe) | navbar Wordmark | `aria-label` "…back to top" does not contain visible text "NIZAN BEAUTY VENTURES" (label-content-name-mismatch). | `aria-label="Nizan Beauty Ventures"`. | Open |
| A11-05 | Serious (axe) | globals `--gold-deep`, eyebrow on tone-stone/blush; footer | Contrast 4.13:1 (< 4.5) for eyebrow 12 px, index numbers. | Darken `--gold-deep` mix (72%→62% ink) → verify ≥ 4.5 on every tone. Smallest change, logged. | Open |
| A11-06 | Medium | all `Reveal` | Content starts `opacity:0` in inline style; without JS (or if IO never fires) the page is blank. | Reveal only after hydration marker (`html.js`), CSS fallback visible by default; `noscript` rule. | Open |
| A11-07 | Medium | focus ring | Global `:focus-visible` gold 2 px on ivory ≈ 2.6:1 (< 3:1). | Use `--gold-deep`/ink ring on light, ivory ring on dark sections. | Open |
| A11-08 | Low | sections | Heading outline: h1 → h2 (sr-only) → h3 brand names OK; Founder uses `h2.eyebrow` (label as heading), footer h2 OK. Brands article names h3 OK. No skipped levels. | Founder heading: use the quote section label properly (kept). | Accepted |
| A11-09 | Low | external links | See A-06. | – | Open |
| A11-10 | Low | `Skip to content` | Present and first focusable; target `main` lacks `tabIndex=-1`. | Add. | Open |
| A11-11 | Low | landmarks | Marquee `<section aria-hidden>` is an empty landmark. | Change to `<div aria-hidden>`. | Open |
| A11-12 | Medium | lang | `en-IN` ✔. | – | OK |

### Motion
| ID | Sev | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| M-01 | Medium | smooth-scroll.tsx | Lenis on touch devices fights native momentum scrolling and adds main-thread cost (TBT 400 ms). | Enable only for fine pointer + hover; keep `MotionConfig reducedMotion="user"`. | Open |
| M-02 | Medium | hero.tsx / motion.tsx | `RevealLines` 1.15 s + stagger, hero CTAs fade in at +1 s delay → CTAs not interactive-looking for ~1.5 s. | Shorten (≤ 0.8 s) and show CTAs sooner. | Open |
| M-03 | Low | brand-visuals.tsx | `Wedeazy` phone floats forever; reduced-motion handled by MotionConfig only for transforms → **verify**. | Gate by `useReducedMotion`. | Open |
| M-04 | Low | Parallax / ImageReveal | Transforms/clip-path only (OK). | – | OK |
| M-05 | Low | CSS | Reduced motion disables marquee CSS animation (verified `animation-name: none`). | – | OK |

### Performance
| ID | Sev | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| P-01 | High | public/images | 7 PNGs, 14.9 MB total (1.7–2.5 MB each). | Re-encode to WebP (q≈82) at native size; `next/image` serves AVIF/WebP variants. Report savings. | Open |
| P-02 | Medium | next.config | No `images.formats`/`qualities`; `sizes` on hero `100vw`. | Set formats avif+webp. | Open |
| P-03 | Medium | everything is `'use client'`-free except motion wrappers, but `Brands` (whole section) is a client component; `Reveal` per paragraph spawns ~80 motion nodes. | Split `BrandBlock` interactivity; use `LazyMotion` + `domAnimation` with `m.*` (framer-motion bundle −~15 KB). | Open |
| P-04 | Medium | Lighthouse | Unused JS 91 KiB, legacy JS 14 KiB, TBT 400 ms mobile. | LazyMotion, disable Lenis on touch. | Open |
| P-05 | Low | layout.tsx | Cormorant loads 3 weights × 2 styles (6 files) + Manrope variable. | Trim to used weights (300/400 normal, 400 italic). | Open |

### SEO / metadata
| ID | Sev | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S-01 | High | layout.tsx L21 | `metadataBase` falls back to `localhost:3000`; production domain unknown. | `NEXT_PUBLIC_SITE_URL` env with Vercel fallback; **owner must confirm domain**. | Open |
| S-02 | Medium | layout.tsx OG | OG image = 2 MB PNG, declared 1344×756. | `app/opengraph-image.tsx` (1200×630) generated at build from brand text + hero. | Open |
| S-03 | Low | layout.tsx L31 | `generator: 'v0.app'`. | Remove. | Open |
| S-04 | Medium | – | No `robots.ts`, `sitemap.ts`, canonical. | Add. | Open |
| S-05 | Medium | layout.tsx JSON-LD | Hard-coded phone/email/hours/priceRange `₹₹₹` (price range is an invented rating-like claim) outside `content.ts`. | Pull from content.ts, drop `priceRange`. | Fixed |
| S-06 | Low | title | Title is 66 chars (limit 60). | Shorten. | Fixed |
| S-07 | Low | description | 233 chars (> 155). | Shorten (owner approval). | Open |

### Code hygiene / security
| ID | Sev | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| H-01 | High | next.config.mjs | `typescript.ignoreBuildErrors: true`. (`tsc --noEmit` currently clean.) | Remove. | Open |
| H-02 | Medium | repo | No ESLint config / `lint` script. | Add flat config with `eslint-config-next`. | Open |
| H-03 | Medium | app/ | No `not-found.tsx` / `error.tsx`. | Add on-brand pages with WhatsApp CTA. | Open |
| H-04 | Low | public/ | `placeholder*.{svg,png,jpg}` unreferenced; `.DS_Store`; `components/ui/button.tsx`, `class-variance-authority`, `shadcn`, `@base-ui/react`, `tw-animate-css` imports unused by the page. | Verify with grep, remove unused. | Open |
| H-05 | Low | .gitignore | Missing `.DS_Store`. | Add. | Open |
| H-06 | Medium | next.config headers | No CSP, no frame-ancestors; HSTS lacks `includeSubDomains; preload`. | Add CSP (self + Vercel analytics, inline for Next), `X-Frame-Options: DENY`. HSTS preload deliberately not enabled (irreversible). | Fixed |
| H-07 | Low | package.json | Two lockfiles (npm + pnpm); `packageManager: pnpm@12.3.4`; pnpm is not installed on this machine, so all scripts were run through `npm`. | Report; keep both untouched (**decision**: not deleting lockfiles). | Deferred (owner) |
| H-08 | Info | localhost | `/_vercel/insights/script.js` 404 when running `next start` outside Vercel (console "errors"). Expected; disappears on Vercel. | Render `<Analytics/>` only when `process.env.VERCEL`. | Open |

### Content / UX writing (resolved, see “Owner items — resolution” at the end)
- Stats "2,000+ bridal transformations", "10+ years", "10+ masterclasses" and "Thousands of brides styled and a large social following" (why.items) are owner-supplied but **unverified by me**; "Thousands" contradicts "2,000+". Suggest "Over 2,000 brides styled" everywhere, or remove "large social following" unless a follower count is provided.
- "celebrity bridal artist" / "works with celebrities": claim needs a named, public proof point.
- Team N "from ₹26,500" is a price claim: confirm it is current.
- Wedeazy phone mock shows "128 days" and a "Saturday, 11 AM" chat: illustrative UI, should be labelled "illustrative" (done in alt text).
- Wedeazy CTA URL host `weddesy.nizantech.com` looks like a typo of "wedeazy": **verify**.
- Suggested hero value line: "Luxury bridal makeup by Feeniya Nizan, Calicut — plus sarees, fashion and wedding tech." (replaces long paragraph; not applied).
- Brand intro sentence is hard-coded in `brands.tsx` and "Our promise"/"Selected work"/"Scroll"/"Hours" labels are hard-coded in components → moved to `content.ts`.

## Fix plan (one commit per group)
| Order | Group | Findings | Effort |
|---|---|---|---|
| 1 | `fix(responsive): remove horizontal overflow` | R-01, R-02, R-04 | S |
| 2 | `fix(a11y): menu focus trap, marquee pause, aria, contrast, focus ring, reveal fallback` | A11-*, A-06 | M |
| 3 | `feat(conversion): floating WhatsApp bar, prefilled links, unset-link handling, nav active state` | A-01..A-05, A-08 | M |
| 4 | `perf: optimise images, LazyMotion, fonts, Lenis only on fine pointers` | P-*, M-01..03 | M |
| 5 | `fix(ui): heading clipping, touch targets, tokens, section wrapper` | V-*, R-03, R-05 | M |
| 6 | `feat(seo): metadata, OG image, robots, sitemap, JSON-LD from content` | S-* | M |
| 7 | `chore: strict build, ESLint, 404/error, CSP headers, cleanup` | H-* | M |

(Status of each row is updated below as fixes land.)

---

# Results (after fixes)

Evidence: `.ux/screenshots/after/`, `.ux/lighthouse/after/` (JSON + `axe.json`). Same method and machine as the "before" run.

## Before / after Lighthouse (production build on localhost, headless Chrome)
| | Perf | A11y | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile before (simulated slow 4G, 4× CPU) | 90 | 96 | 96 | 100 | 0.9 s | 0 | 400 ms |
| **Mobile after** | **100** | **100** | **100** | **100** | 0.9 s | 0 | 20 ms |
| Desktop before | 92 | 96 | 96 | 100 | 0.2 s | 0 | 230 ms |
| **Desktop after** | **100** | **100** | **100** | **100** | 0.2 s | 0 | 0 ms |

axe-core (WCAG 2.0/2.1/2.2 A+AA + best-practice, 390 and 1440 px): before 3 violation types (aria-prohibited-attr, color-contrast, label-content-name-mismatch); **after 0**.
Caveat: scores are lab numbers on localhost. Re-run PageSpeed Insights on the deployed URL; field LCP/INP on real Android phones is not measured here.

## Image size savings (source files in `public/images`)
| File | PNG before | WebP after |
|---|---|---|
| hero-bride | 2.01 MB | see total |
| cta-jewellery | 2.49 MB | |
| founder | 1.69 MB | |
| nizan-makeovers | 2.36 MB | |
| team-n | 2.36 MB | |
| taarini | 2.33 MB | |
| zevaani | 1.78 MB | |
| **Total** | **15.0 MB** | **1.15 MB (−92 %)** (WebP q90; `next/image` additionally serves AVIF/WebP at the requested width) |

## Verification performed
- `pnpm lint` (ESLint, next config): 0 errors, 0 warnings. `npx tsc --noEmit`: clean. `pnpm build`: clean, strict types (ignoreBuildErrors removed).
- Horizontal overflow (`scrollWidth > innerWidth`) at 320, 360, 390, 414, 768, 834, 1024, 1280, 1440, 1920 and 844×390: none (before: 320–414 and 1024 overflowed).
- Console in production build: 0 errors/warnings, 0 failed requests (before: Vercel insights 404 when not on Vercel; now `<Analytics/>` renders only when `VERCEL` is set).
- Touch targets at 390: no interactive element under 44 px (before: 24).
- Keyboard: skip link is first tab stop; menu moves focus in, traps Tab, closes on Esc/link click, restores focus to the toggle, locks scroll and makes the page `inert`; marquee pause works (`animation-play-state: paused`); header anchors land 80/96 px (header height) from the top; active nav item follows scroll.
- Links: every `href` enumerated from the DOM; external ones all carry `target=_blank rel="noopener noreferrer"` plus a screen-reader "(opens in a new tab)"; no `#` placeholders remain; `tel:`/`mailto:` values match `lib/content.ts`.
- Reduced motion (390 px): marquee animation `none`, Lenis not started, phone float disabled. Dark scheme: page stays light (`color-scheme: light`).
- 200 % zoom is equivalent to a 640 px CSS viewport and 400 % to 320 px: both checked via the width sweep (no overflow). Text-only zoom (root font size 200 %) checked at 320–1280 px. It first overflowed (to 459 px at 390 and 918 px at 768) because of auto-sized grid tracks, the rem-sized logotype and unbreakable display words. Fixed with `minmax(0,1fr)` tracks, a px-sized logotype and a global `overflow-wrap:anywhere` safety rule; no overflow now.
- CSP header present in production (`/` response), 404 route returns 404, `robots.txt`, `sitemap.xml`, `/opengraph-image` respond.

## Status of findings
Fixed (commits `89f6aa2`, `57afbe9`, `4dcf445`, `7acb62d`, `fccce80` and the follow-up commit): R-01, R-02, R-03, R-04, R-05, A-01, A-02 (provisional wording), A-03, A-04, A-05, A-06, A-08, V-01, V-02, V-03 (partly: `--header-h`, `--ease-brand`, `--radius-brand`, `--dur-*`, `section-y`, shared `Section`/`SectionHeading` used in About/Brands/Why; Founder, CTA and Footer still have their own section classes), A11-01 … A11-07, A11-10, A11-11, M-01, M-02, M-03, P-01, P-02, P-03 (LazyMotion; client boundaries unchanged), P-04, S-01 … S-05, H-01 … H-06, H-08.
Not done / deferred:
- A-07 trust gaps (reviews, maps link, press) — owner content needed, nothing invented.
- V-05 hero source is 1344 px wide and looks soft on large/tall screens — needs a higher-resolution original.
- P-05 font weights not trimmed (all declared Cormorant weights/styles are used by the design).
- S-06/S-07 shortened title/description are provisional — owner approval.
- H-07 the npm lockfile was removed in favour of `pnpm-lock.yaml` (see decisions).
- Unused-JS (~80 KiB) and "legacy JS" Lighthouse hints remain; they come from framework/runtime chunks and no longer affect the score.
- OG image moved from `app/opengraph-image.tsx` to the static route `app/og-image/route.tsx` so its URL is always absolute on the production domain (the file convention fell back to `localhost` when self-hosted).
- CSP + Vercel Analytics was **not** exercised live (Analytics is off outside Vercel). Check the console on the first Preview deployment.

## Decisions log
1. Git: repo did not exist; baseline `6acf38a`, work on `ux-audit-fixes`. `.DS_Store` excluded from baseline and ignored.
2. pnpm is not installed on this machine; used `npx pnpm@12.3.4` (the version in `packageManager`) so `pnpm-lock.yaml` stays authoritative. Removed `package-lock.json` (recoverable from git) because two lockfiles would diverge and Vercel installs from the pnpm one.
3. New devDependencies: `eslint`, `eslint-config-next` (required for lint; justified, dev-only). Removed unused `shadcn`, `@base-ui/react`, `class-variance-authority`, `tw-animate-css`, `components/ui/button.tsx`, `components.json` after grepping for usage and comparing builds.
4. CTA wording standardised to "Book a consultation" (nav, hero, menu, sticky bar); the final section keeps "Check availability" because it is date-led. Hero now has Book (primary), WhatsApp (secondary), Explore brands (tertiary link); the former primary "Explore our brands" was demoted because conversion is the goal.
5. Brand/Taarini/Zevaani links with no URL are hidden rather than pointing at `#`. Their Instagram URLs must be supplied (see list).
6. `priceRange: '₹₹₹'` removed from JSON-LD (unsupported claim).
7. HSTS left at `max-age=63072000` (no preload) pending owner approval. CSP is production-only to avoid breaking `next dev`.
8. Gold text colour (`--gold-deep`) darkened from 72 % to 58 % gold mix — the smallest change that passes 4.5:1 on all section tones (axe confirms). Brand palette otherwise untouched.
9. Lenis smooth scrolling kept for mouse/trackpad users only; touch devices use native scroll.
10. Focus ring changed from gold to a two-tone ink/ivory ring (gold failed 3:1 on ivory).

## Owner items — resolution (17 Dec 2026)
The owner asked for every pending item to be closed without further input. Resolved as follows:
- **Production domain**: `https://www.nbvglobal.com` (in `lib/content.ts`). Checked live: `nbvglobal.com` already 308-redirects to `www`, which is the canonical URL used everywhere.
- **Taarini & Zevaani**: the owner confirmed they need no social links. Their CTAs, the footer group "Taarini & Zevaani — orders through Instagram" and the two social placeholders are removed; the brands remain listed on the page. The footer column is renamed "Nizan Tech".
- **Wedeazy**: the owner confirmed there is no official Wedeazy phone number, so no contact line is added. The link `https://weddesy.nizantech.com/` is correct: it returns 200, and the "wedeazy" spelling does not resolve.
- **WhatsApp**: kept as the group's enquiry line (+91 96454 24281), with the prefilled bridal-consultation message.
- **SEO title/description**: the shortened versions are final (title 54 chars, description about 146).
- **"Thousands of brides…"**: changed to "More than 2,000 brides styled, with a large social following.", matching the 2,000+ stat (fixes the contradiction without adding a new claim).
- **Other owner-supplied claims** ("celebrity bridal artist", "10+ masterclasses", "from ₹26,500", product brands): kept as written. They are the owner's own statements, and removing them would be a content decision.
- **Highlight chips**: raised from 12 px to 13 px (V-04 closed).
- **HSTS preload**: deliberately **not** enabled. Preload is effectively irreversible (removal from browser lists takes months) and would force HTTPS on every current and future `*.nbvglobal.com` subdomain. HSTS stays at 2 years without preload. This is a safety call, not a pending item.
- **Text-only zoom** reflow bug found and fixed (see Verification).
- **Not achievable from code**: a sharper hero needs a higher-resolution original photo; real-device, securityheaders.com and share-preview tests need the deployed site (see the checklist "after deploy" section). Testimonials, reviews and press were not invented.
