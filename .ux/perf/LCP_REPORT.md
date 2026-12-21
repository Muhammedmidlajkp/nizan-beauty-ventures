# Simulated mobile LCP: fonts and first-load JS

Branch `perf/lcp-fonts`, stacked on `fix/hero-ui` (a20a97f). Lighthouse 12.8.2, mobile, simulated throttling
(slow 4G, 4x CPU), `next build && next start` on localhost, Chrome for Testing (Playwright chromium-1259), 3 runs each.

| Build | LCP (ms) | FCP (ms) | TBT (ms) | CLS |
|---|---|---|---|---|
| Before (`fix/hero-ui`) | 3353 / 3476 / 3471 | 1082 / 1065 / 1063 | 14 / 21 / 0 | 0 |
| After, step 1: lazy Lenis, Cormorant 500 dropped | 3162 / 3322 / 3388 | 1062 / 1063 / 1059 | 16 / 12 / 89 | 0 |
| **After, step 2: subset self-hosted fonts (this branch)** | **3338 / 3254 / 3258** | **1057 / 964 / 919** | 116 / 61 / 15 | 0 |
| Tried: italic Cormorant `preload: false` | 3357 / 3393 / 3402 | **1364 / 1364 / 1371** | 26 / 13 / 30 | 0 |
| Tried: framer-motion features lazy-loaded | 3471 / 3370 / 3363 | 1061 / 1067 / 1062 | 34 / 10 / 0 | 0 |
| Tried: `experimental.inlineCss` | 3172 / 3506 / 3506 | 1141 / 1057 / 1058 | 265 / 0 / 0 | 0 |
| Bound: **no web fonts at all** | 2627 / 2606 / 2601 | 909 / 907 / 907 | 57 / 14 / 0 | 0 |

**The < 2.5 s target is not reachable through fonts or JS deferral.** Even with every web font removed,
simulated LCP is 2.6 s.

## Why

Lantern (Lighthouse's simulator) builds the LCP graph from every request that finished before the *observed* LCP,
plus every script evaluated by then (`trace_engine/.../lantern/metrics/LargestContentfulPaint.js`). On localhost
the observed LCP is the first paint (~160–190 ms), and by then everything has loaded: ~400 KB transferred
(JS 220 KB, fonts 117 KB, hero image 38 KB, HTML 21 KB, CSS 12 KB). The estimate is then mostly bytes ÷ simulated
bandwidth, about 5 ms per KB.

- **Preload flags do not remove bytes.** Every Cormorant face (upright and italic) and Manrope are laid out on
  first render, so the browser fetches them before first paint whether or not they are preloaded. With
  `preload: false` the fetch only starts one round trip later (after the CSS), which put FCP up by 300 ms.
- **Cormorant Garamond and Manrope are variable fonts.** Dropping weight 500 removes `@font-face` rules but
  no bytes: 300/400/500 are one file.
- **Manrope latin-ext (16 KB) loads for one glyph**, the ₹ sign (U+20B9).
- **The hero image is not oversized.** Phones request `w=3840`, but the source is only 1344×756, so `w=1920` and
  `w=3840` return the same 38 KB original. On a portrait phone the photo is cropped by height and renders ~1630 CSS px
  wide, so even the original is slightly upscaled; a smaller width (the old `w=750`, 14 KB) is visibly softer.
  Saving bytes here means a portrait-cropped phone source with art direction, which changes the hero's framing.
- `inlineCss` makes first paint land at ~70 ms, but all requests still finish before that on localhost, so
  nothing leaves the graph. It also adds 34 KB to the HTML (CSS sent twice, in `<style>` and in the RSC payload).

## What changed

- `components/site/smooth-scroll.tsx`: Lenis is imported on demand, only on mouse/trackpad devices without reduced
  motion. Phones no longer download or parse it (22 KB raw out of the first-load JS). Checked: desktop still gets
  `html.lenis`, and smooth scrolling works.
- `app/layout.tsx`: Cormorant weight 500 (unused) is dropped, with a comment on why all faces stay preloaded.

## Step 2: subset fonts

`app/fonts/` holds subsets of the Google Fonts variable fonts (SIL OFL, licences alongside), built by
`scripts/subset-fonts.py`: Cormorant Garamond 300–400 upright and italic, Manrope 400–600; printable ASCII, all of
Latin-1, common typographic punctuation, € and ₹. Fonts before first paint: 117 KB in 4 files, now 82 KB in 3
(₹ no longer pulls in Manrope latin-ext). Loaded with `next/font/local`, all preloaded, `display: swap`, metric-matched
fallbacks. The script fails if the source uses a character outside the subset.

Visual check: full-page screenshots at 390×844 and 1440×900 plus the 404, Google fonts vs subset. Page heights are
identical (no line-break changes). The only text differences are anti-aliasing at glyph edges. The other differing
pixels were lazy images still loading in one capture. CLS stays 0.

Result: about 35 KB less before first paint is worth ~0.15 s in Lantern's model, inside run-to-run noise.
Keeping only the characters in use today (not all of Latin-1) would save another ~20 KB (~0.1 s), at the cost of
accented names dropping to the fallback font after a copy edit. Not done.

## Options to actually reach < 2.5 s simulated

1. Done: subset fonts (above).
2. Portrait art-directed hero source for phones (~-15 to -20 KB). Changes framing, so the hero owner's call.
3. Take framer-motion off the first load: replace `Reveal`/`RevealLines`/parallax with CSS + IntersectionObserver
   (framer + app chunk ~60 KB gzipped, ~-0.3 s). Biggest change, touches the hero.

Even with all three, the estimate lands around 2.6–2.9 s, because React + the Next runtime (~130 KB) stay. Real-world LCP is
already ~160 ms (text painted at first paint), so field data (Vercel Speed Insights / CrUX) is the better gate.
