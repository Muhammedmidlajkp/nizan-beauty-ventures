# Hero fix report: `components/site/hero.tsx`

Branch `fix/hero-ui` (git worktree `../nizan-hero-fix`, from `67717d0`). It is a separate worktree because another session was committing to `fix/hero` in the main checkout at the same time.

**Method.** `next dev` was driven by headless Chromium through Playwright (from the npx cache; nothing was added to the project). Each viewport was measured 2.6 s after `networkidle`, once the intro animations had finished.
- **Boxes** are text-tight (union of text-node rects), not the full-width block boxes.
- **The face box** comes from the image geometry: the face region in the 1344×756 source, mapped through `object-fit: cover` and the computed `object-position`.
- **Contrast** is measured, not assumed. Transitions are disabled before the background capture. Each size was screenshotted a second time with the hero text, borders and backgrounds made transparent. Contrast = text colour (with its alpha composited) against the **98th-percentile brightest pixel** behind that box, a strict worst case.
- **No-JS and reduced motion** use Playwright's `javaScriptEnabled: false` and `reducedMotion: 'reduce'`.
- **200% zoom** is emulated as half the CSS viewport at DPR 2.
- **Limits:** desktop Chromium emulation, not a physical phone and not iOS Safari.

Evidence: `.ux/hero/before/` (`<size>-fold.png` = first viewport, `<size>-hero.png` = whole hero, `-scroll25/50`, `reduced-motion-*`, `nojs-*`, `zoom200-*`, `measurements.json`, `contrast.txt`).

## Step 1: reproduced issues (before)

| # | Issue | Sizes | Evidence | Root cause |
|---|---|---|---|---|
| H1 | **Text covers the bride's face** on every portrait phone. Eyebrow and h1 overlap the face box (e.g. 390×844: h1 at y 232–376, face at y 78–296). | 320–430 wide, portrait | `before/*x*-fold.png`, `measurements.json` (`face`) | On portrait screens `object-fit: cover` is height-bound: the image scales to the hero height, so `object-position` can only move it sideways and the face always sits in the top ~10–35%. The content block is ~560–600 px tall (`hero.tsx:24` `pt-32`, `:52` `pb-20`, `:61` `mt-8 gap-8`, three stacked full-width CTAs at `:64`, a 40-word subheading at `:63`), so bottom-aligned text reaches up into that zone. |
| H2 | **Both CTAs below the fold at 320×568.** The h1 wraps to **4 lines** ("under one / family."), hero 845 px tall, CTAs at y 591–705. At 360×640 WhatsApp ends at 635 of 640 px. "Explore our brands" is below the fold on every phone ≤ 375×667. | 320×568, 360×640, 375×667 | `before/320x568-fold.png`, `360x640-fold.png` | `hero.tsx:59` `clamp(2.9rem,8.4vw,7.5rem)`: the 46.4 px minimum is too big for 272 px of text width. The vertical spacing in H1. The tertiary link takes a full 44 px row plus a 16 px gap (`hero.tsx:73`). |
| H3 | **Subheading contrast below 4.5:1** over the bright saree. | 360×640 **3.74**, 360×780 **3.75**, 375×667 **3.79**, 390×844 **4.29** | `before/contrast.txt` | `text-ivory/85` (`hero.tsx:63`) over the image. On phones the text sits over the red/gold saree, and the bottom gradient (`hero.tsx:49`, ink/85 → 0 over 2/3) is too weak in the middle. |
| H4 | **Headline below 3:1** (large text) on small phones. | 320×568 **2.33**, 360×640 **2.36**, 360×780 **2.35** | `before/contrast.txt` | Same as H3. The h1 sits over the lit face and shoulder, where the left-to-right gradient (`hero.tsx:48`) is at its thinnest. |
| H5 | ~~WhatsApp outline border below 3:1~~ **Withdrawn after re-measuring.** My first capture was taken 100 ms into the buttons' 500 ms colour transition, so half-faded text and borders were counted as "background". With transitions disabled, the `border-ivory/70` border measures **4.7–8.9:1** against the photo next to it at every size where the button is on screen. No change was made. | – | `before/contrast.txt` (`wa-border-*`) | Measurement error, not a defect. |
| H6 | **Button labels wrap to 2 lines** ("BOOK A / CONSULTATION"). Buttons become 64–66 px tall with unequal heights. | 667×375, 768×1024, 200% zoom (1280, 1440) | `before/768x1024-fold.png`, `667x375-fold.png`, `zoom200-*.png` | `hero.tsx:64` `sm:flex-row` with no wrapping or `nowrap`. Three items (~700 px) are squeezed into 620–690 px, so flex shrinks the buttons and the text wraps. |
| H7 | **Unequal button heights** everywhere: ivory 48 px vs outline 50 px. | All sizes | `measurements.json` (`ctas`) | Only the outline variant has a 1 px border (`links.tsx:24`). |
| H8 | **Headline, subheading and CTAs are invisible until hydration**, also for reduced-motion users. 150 ms after load with `prefers-reduced-motion: reduce`, only the eyebrow and the photo are visible. | All sizes; slow phones the worst | `before/reduced-motion-390x844.png` | `motion.tsx:57` `RevealLines` server-renders every line as `transform: translateY(115%)` inside an overflow mask. The CTA wrapper `hero.tsx:57` server-renders `opacity: 0`. The image is server-rendered at `scale(1.08)` (`hero.tsx:28`, `reduce` is `null` on the server). `MotionConfig reducedMotion="user"` only takes effect after hydration, so the text (the LCP candidate on phones) waits for JS. With JS **disabled** it is fine: the `<noscript>` rule in `app/layout.tsx:116` resets those styles (`nojs-*.png`). The failure is "JS slow or failing", not "JS off". `RevealLines` itself never calls `useReducedMotion`. |
| H9 | **Hero taller than the viewport on laptops and landscape phones:** 1280×720 → 826 px, 1366×768 → 847 px, 844×390 → 722 px, 667×375 → 642 px. | 1280×720, 1366×768, landscape phones | `*-hero.png` | The fixed `pt-32` (`hero.tsx:24`) ignores `--header-h`, and the h1 size depends only on width (`8.4vw` → 107–115 px on short laptops). |
| H10 | **Blurry photo on phones.** On a portrait phone the visible slice is about 390 source px wide, shown at 390 CSS px × DPR 3 = ~3× upscale. | All portrait phones | `before/390x844-fold.png` (soft at DPR 1 already) | The source `public/images/hero-bride.webp` is 1344×756. `sizes="100vw"` (`hero.tsx:38`) also understates the rendered width on portrait screens (cover renders it at ~178 vh wide), but no `sizes` value can beat a 1344 px source. **Needs a larger or portrait source from the owner.** |
| H11 | **`preload` combined with `fetchPriority`** on the hero image. | n/a | `hero.tsx:36-37` | The Next 16 docs (`node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`, `preload`) say not to use `preload` together with `fetchPriority`/`loading`. `priority` is correctly not used (deprecated in 16). |
| H12 | **Possible collision between the scroll indicator and the content row** on short `md` heights. At 844×390 the indicator (y 555–690) sits below the fold next to the CTAs. Not overlapping at any tested size, but it adds nothing on short screens. | 844×390 | `measurements.json` (`scroll`) | `hero.tsx:82` is visible from `md` regardless of height. |
| H13 | **A lone dash can wrap** in `"and weddings –"`: a normal space before the dash lets "–" start a line on narrow widths or at zoom. It didn't wrap at the tested sizes, but nothing prevents it. | Narrow widths | `lib/content.ts:81` | Normal space before the en dash. |

### Checked and not reproduced
- **Horizontal overflow:** none at any size (`scrollWidth == innerWidth`), including during the 1.08 scale-in. The section has `overflow-hidden`.
- **Parallax gap:** at 25% / 50% scroll there is a 38 / 76 px band (390) and a 41 / 81 px band (1440) between the section top and the image top. It is **never on screen**: the image moves down at 18% of the scroll while the section moves up at 100%, so the band stays above the viewport (`*-scroll25/50.png`). No fix needed for the gap itself. Parallax is still disabled on touch devices to save main-thread work (Lenis is already off there).
- **Navbar over the eyebrow:** the header bottom is 81 / 97 px, the eyebrow top ≥ 128 px at every size.
- **Descender clipping:** the `pb-[0.2em] -mb-[0.2em]` mask keeps the g/y descenders whole at every size (checked in the screenshots).
- **Face on tablets and desktops:** the text clears the face at every size ≥ 667 wide.
- **Ultra-wide 1920/2560:** the text column is centred in the 1440 shell, the bride stays on the right with the face clear, and the headline is capped at 120 px. It looks intentional, so no change.

## Step 3: fixes

| # | Fix | Files | Commit |
|---|---|---|---|
| H8 | `RevealLines onMount` renders a plain `<span class="animate-line-up">` driven by a CSS keyframe (`line-up`, `--ease-brand` = `EASE`), so the h1 animates from first paint and never waits for hydration. The subheading/CTA block (`animate-rise`) and the image scale-in (`animate-settle`) are CSS too. `prefers-reduced-motion: reduce` sets `animation: none` on all three in `globals.css`. Scroll reveals (`whileInView`) now call `useReducedMotion()` and render the final state when reduced. Only `transform` and `opacity` animate. | `motion.tsx`, `globals.css`, `hero.tsx` | `33978fd` |
| H1, H2, H9 | **Size:** new `--hero-size` token → `text-hero`. It is width-led (`1.2rem + 6.4vw`) and capped by viewport height (`6.6svh` on phones, `11svh` from `md`, `9svh` on short screens), from 2.5rem (2.25rem on short screens) to 7.5rem. That gives 40 px at 320 (each line fits in 272 px, 3 lines), 79 px at 1280×720 and 120 px at 2560.<br>**Spacing:** top padding = `var(--header-h) + 1.5rem` instead of `pt-32`; tighter gaps on phones.<br>**Buttons:** on phones they sit side by side in a 2-column grid, the same pattern as the sticky contact bar, with "WhatsApp" visible and "Chat on WhatsApp" as the accessible name. "Explore our brands" is hidden on phones and short screens (the menu has Brands).<br>**Short screens:** a `short` variant (`max-height: 30rem`) tightens landscape phones and 200% zoom. | `hero.tsx`, `globals.css` | `33978fd`, `eb7e58f` |
| H2 | Shorter subheading below `sm` (and on short screens), trimmed from the existing sentence: `hero.subheadingShort`, marked `// NEEDS OWNER APPROVAL`. | `content.ts`, `hero.tsx` | `eb7e58f` |
| H3, H4 | The bottom scrim is taller and denser on phones (`h-[70%]`, ink → ink/85 at 45% → 0); `md` and up keep the old look. Subheading `text-ivory/90`. A top scrim (`from-ink/60`) keeps the navbar readable over the bright window. | `hero.tsx` | `eb7e58f` |
| H6, H7 | `whitespace-nowrap` from `sm` with a wrapping row (`sm:flex-wrap`), so the row wraps and the labels don't. `border border-transparent` on the ivory button for equal heights (48/48 on phones, 50/50 from `sm`). On phones the labels may wrap inside equal-height buttons, the same as the sticky bar. | `hero.tsx` | `eb7e58f` |
| H11 | `preload` only (dropped `fetchPriority`, per the Next 16 docs). `sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"` matches the portrait crop. | `hero.tsx` | `eb7e58f` |
| H12 | Scroll cue only at `md` **and** `min-height: 44rem`. | `hero.tsx` | `eb7e58f` |
| H13 | `and weddings\u00a0–` (non-breaking space before the dash). | `content.ts` | `eb7e58f` |
| Parallax | No visible gap existed (see above). Parallax now runs only for `(hover: hover) and (pointer: fine)` without reduced motion, via `useSyncExternalStore`; it is off on touch, like Lenis. | `hero.tsx` | `eb7e58f` |
| H10 | **Not fixable in code:** needs a larger source photo (see owner list). | – | – |

## Step 4: verification (after)

Evidence: `.ux/hero/after/` (same file names as `before/`), `after/contrast.txt`, `after/focus-390x844.png`, `.ux/hero/lighthouse/`.

**Layout, at all 18 viewports plus reduced motion and 200% zoom** (`after/measurements.json`):
- No horizontal overflow.
- No overlapping boxes between the eyebrow, h1, subheading, CTAs and scroll cue.
- The h1 is always 3 lines.
- Both primary CTAs are fully inside the first viewport at every size, including 320×568 (y 496–544), landscape 667×375 / 844×390 and 200% zoom (before: missing at 320×568, both landscapes, 200% zoom and under the fold line at 1280/1366).
- Text no longer covers the face at any size. 320×568: eyebrow top 225 vs face bottom 199 (before: overlap). 360×640: 314 vs 224. 390×844: 512 vs 296.

**Contrast:** worst case is the 98th-percentile brightest backdrop pixel.

| | Phones 320–430 | Landscape | Tablet 768–1024 | Desktop 1280–2560 |
|---|---|---|---|---|
| Subheading (need 4.5) | **11.3–11.8** (before 3.7–7.4) | 10.5–10.9 | 7.7–10.4 | 12.3–12.7 |
| H1 (need 3) | **7.8–15.9** (before 2.3–6.6) | 16.3–16.5 | 12.4–16.2 | 16.2–16.8 |
| WhatsApp border vs photo (need 3) | 8.4–8.6 | 7.8–8.3 | 5.7–8.5 | 8.8–8.9 |

**Motion:**
- **Reduced motion:** at 150 ms after DOMContentLoaded the h1, subheading and both CTAs are fully visible (`after/reduced-motion-390x844.png`; before: only the eyebrow and photo). No parallax, no scale-in, no line reveal.
- **JS disabled:** headline and CTAs visible (`after/nojs-*.png`, final transforms `matrix(1,0,0,1,0,0)`, opacity 1).

**Lighthouse mobile**, production build (`next build && next start`, localhost, simulated slow 4G + 4× CPU), 3 runs each on the same machine:

| | Perf | A11y | BP | LCP (simulated) | Observed LCP | CLS | TBT | Console errors |
|---|---|---|---|---|---|---|---|---|
| Before (`67717d0`) | 92–99 | – | – | 2.1–3.4 s | 110–176 ms | 0 | 10–20 ms | – |
| After | 90–95 | 100 | 100 | 3.0–3.6 s | 131–778 ms\* | **0** | 20–30 ms | **0** |

\* One cold run at 778 ms; the other two were 131–155 ms.

**The LCP target (< 2.5 s) is not met under Lighthouse's simulated throttling, before or after.** The simulated value swings by about 1.3 s between identical runs. The page paints its LCP text at first paint (observed LCP = FCP in every run). The simulation adds the whole critical chain: 4 preloaded font files (~120 KB) plus CSS and JS. The hero image is not the LCP element: Chrome ignores full-viewport images, so the LCP element is hero text, and the image itself is 38 KB. Getting simulated LCP under 2.5 s means cutting font files and JS on the page, which is outside the hero (see follow-ups). CLS is 0, and there are no console errors or hydration warnings in dev or prod.

**Keyboard (1440 and 390):** Skip link → wordmark → nav links / menu button → nav "Book a consultation" → hero "Book a consultation" → hero WhatsApp → (from `sm`) "Explore our brands" → next section. Every stop shows the two-tone focus ring (2 px ink outline + 5 px ivory shadow), which is visible on the dark hero (`after/focus-390x844.png`). Touch targets are ≥ 44×44 (hero buttons 130–243 × 48–50).

**Build:** `tsc --noEmit` passes, `eslint .` passes, `next build` passes.

## NEEDS OWNER APPROVAL
1. **Shorter phone subheading** (`lib/content.ts` → `hero.subheadingShort`): "Bridal makeup, couture sarees, Indo-Western fashion, an AI wedding planner and digital technology – six brands under one family." It is trimmed from the existing sentence, with no new claims.
2. **"Explore our brands" is hidden on phones and short landscape screens.** It cost a full row above the fold, and the menu already links to Brands. Say if you'd rather keep it (it would push the CTAs down by ~60 px).
3. **Phone WhatsApp label** shows "WhatsApp" (the existing `ui.whatsappShort`, as on the sticky bar). Screen readers still hear "Chat on WhatsApp".
4. **A larger hero photo (H10).** The current file is 1344×756, so on phones it is stretched ~3× and looks soft. Ideal: the original at ≥ 2400 px wide, or a separate portrait crop (≥ 1200×2000) with the face in the upper third, which the hero can serve below `md`.

## Follow-ups (outside the hero)
- **Simulated mobile LCP (~3 s):** trim the 4 preloaded font files (e.g. only preload the Cormorant weight used above the fold) and audit first-load JS. This lives in `app/layout.tsx` / fonts, not the hero.
- **Real-device check on iOS Safari and a mid-range Android phone.** All numbers here are desktop Chromium emulation.
