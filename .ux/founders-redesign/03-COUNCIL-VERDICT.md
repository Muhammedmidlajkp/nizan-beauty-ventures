# Council verdict: world-class Founder & Co-founder section

Inputs: 73 sites of research (`01-WORLD-CLASS-PATTERNS.md`, `research/`), 3 UX concepts with mockups (`02-UX-CONCEPTS.md`, `mockups/`), 5 independent advisors (luxury strategist, Kerala bride, senior UI/UX, conversion, brand & a11y critic), 5 anonymous peer reviewers (art director, a11y/implementation, groupthink sceptic, copy/honesty, the co-founder's viewpoint). Photo tests: `photo/compare-raw-vs-warm.png`, `photo/compare-duotone.png`.

## Where the council agrees (5/5)
- **C (tabs) is out.** It hides him behind a click, leaves an empty panel, and its equal weight contradicts "Feeniya is the face".
- **Structure:** Feeniya first (larger portrait, quote, story, Instagram), then Jasim in his **own complete chapter**: a matched 4:5 frame, the same type stack (role line → name → Instagram), never a thumbnail.
- **Copy:** nav **"Founders"**; eyebrow h2 **"The founders"**; role lines **FOUNDER / CO-FOUNDER** in parallel small caps; a plain sentence naming both founders; nothing about his role, bio or quote until the owner supplies it, with empty slots **hidden** (no placeholders, no "coming soon").
- **Honesty guardrails:** no fake handwriting signature (only a real scan); no "architect / artist and architect / two architects" for him ("Ar." shown exactly as given); no invented "NBV" monogram (a plain gold hairline instead); no "partners in vision".
- **Photos:** same 4:5 ratio, square frame (2px), a 1px gold-light hairline inset; his crop **x 340–980, y 20–820** (removes the Apple logo, pen, paper and most of the T-shirt print), grade **baked into the WebP** (no CSS filters); his display **≤ 320 CSS px** (sharpness limit of a 1080px source).

## Where the council clashes
1. **Ambition vs. safety.** Advisors converged on "no overlap, no display line". 3 of 5 peer reviewers called that *safe, not world-class*: it loses scale, tension and a signature moment. **Chairman: they are right.** World-class needs one confident typographic moment and an editorial composition, done honestly.
2. **Overlap.** The UX designer wanted his frame tucked into her lower-right corner; the critic said an overlap makes the warm/cool clash the loudest thing on the page. **Chairman: stagger, don't touch.** His row rises into her row's space on desktop (editorial tension), but the frames never overlap, and DOM order stays her → him.
3. **Colour vs. duotone.** Duotone makes them one shoot instantly (see `photo/compare-duotone.png`), but **she is a makeup artist**: monochrome hides the very craft brides are buying, her makeup and skin. The warm grade narrows the gap but doesn't close it (`compare-raw-vs-warm.png`). **Chairman: warm colour, with separation in space as the mitigation, and a new portrait of Jasim as the real fix.** Duotone stays the fallback if you prefer one-shoot unity over colour.
4. **Display line.** "The people behind the house" was rejected as vague. **Chairman:** use the factual sentence as the display line, at full Cormorant scale: *"Founded by Feeniya Nizan, **with** co-founder Ar. Jasim Rasheed."*, with "with" in gold italic. It's honest, it names both founders proudly, and it restores the typographic moment.

## Blind spots the reviewers caught
- **Nobody asked Jasim.** His words (one line on his role), his approval of the crop, grade, Instagram link and "Ar.", and ideally a better portrait are the only real route to "proudly". They are a request to you, not a hidden slot.
- **A joint portrait of both founders** would be the strongest co-founder signal; consider it for a future shoot.
- **Implementation:** content must be visible without JS (no stuck opacity-0); lazy-load both photos (this section is not the LCP); contrast of small gold-light text on maroon must stay ≥ 4.5:1; Instagram links need descriptive labels, a new-tab hint and 44px targets; check "Ar. Jasim Rasheed" wrapping at 320px and 200% zoom.
- **"Ar."** is unfamiliar to some readers; explaining it would be a claim, so leave it as given unless you confirm the wording.
- **Measure:** compare WhatsApp/booking click rate and scroll depth to "Why brides choose us" for 2–4 weeks before and after. Pass = no loss.

## Final copy (only confirmed facts)
| Slot | Text |
|---|---|
| Nav label | **Founders** (anchor stays `#founder`) |
| h2 (eyebrow) | **The founders** |
| Display line (visible `p`) | **Founded by Feeniya Nizan, *with* co-founder Ar. Jasim Rasheed.** |
| Her role line / h3 | FOUNDER / **Feeniya Nizan** (her quote, bio and Instagram unchanged) |
| His role line / h3 | CO-FOUNDER / **Ar. Jasim Rasheed** |
| His Instagram | **@jasimrasheed_jbr**, only on your confirmation |
| His one line / bio / quote | hidden until you supply them |

## Photo treatment
- **Feeniya:** unchanged colour photo; responsive exports 640 / 960 / 1113w WebP; `sizes="(min-width:1024px) 528px, 100vw"`; lazy.
- **Jasim:** crop x 340–980, y 20–820 (640×800); warm grade baked in (warmer white balance, magenta and blue pulled down, golds lifted, soft matte); exports 320 / 640w; `sizes="(min-width:1024px) 320px, 70vw"`; lazy.
- **Both:** 4:5, 2px radius, 1px gold-light hairline inset 10px, `object-cover` with explicit `object-position`.
- **Fallback (your choice):** maroon duotone on both.

## Layout spec
- **1440:** eyebrow + display line across cols 1–10. Row 1: her photo cols 1–5 (528×660), her text cols 7–12 (FOUNDER, h3, quote, bio, Instagram). Row 2: his photo cols 7–9 (320×400), starting about 96px above the bottom of her photo, so it sits beside her frame without touching it; his text cols 10–12, bottom-aligned (CO-FOUNDER, h3, a 48px gold rule, Instagram).
- **768:** single column; her photo up to 460px wide; his photo 70% width (max 320), right-aligned, text beside it.
- **375:** heading → display line → her photo (full width) → her text → gold hairline → his photo (70% width, about 240px) → his text.
- **Mobile height budget:** at most the current section height + 10%.

## Motion
Her photo: the existing `ImageReveal` + `Parallax` (as now). Display line: `RevealLines`. His photo: `ImageReveal`, delayed 0.15s, no parallax. Text: `Reveal` fades. Nothing loops. Reduced motion: everything in its final state. Content visible without JS.

## World-class checklist (the build must pass all)
1. Within 5 seconds on a 375px phone you can tell who is the founder and who the co-founder; both faces and names are visible without tapping.
2. The two photos share ratio, frame, hairline and a warm grade; his is never shown above 320 CSS px; no CSS colour filters.
3. Only confirmed facts on the page; no placeholders; no fake signature; no "architect" claim for him.
4. Heading outline: h2 "The founders" > h3 Feeniya Nizan > h3 Ar. Jasim Rasheed; DOM order is her → him.
5. AA contrast: small text in ivory or gold-light on maroon; pure gold only on rules, the quote mark and large type.
6. Instagram links: descriptive labels ("Feeniya Nizan on Instagram"), new-tab hint, `rel="noopener noreferrer"`, ≥ 44px targets, visible focus.
7. Zero CLS (fixed aspect boxes, width/height); LCP unchanged (both lazy); Lighthouse mobile ≥ the current score.
8. No horizontal scroll at 320–1440; correct wrapping at 320px and 200% zoom.
9. Reduced motion and no-JS show everything; nothing loops.
10. Mobile section height ≤ current + 10%; nav "Founders" lands correctly under the sticky header (Lenis on desktop).
11. JSON-LD lists both founders; his `sameAs` Instagram only after your approval.
12. Side by side with David Tutera, Charlotte Tilbury and Rare Beauty at 1440 and 375, it holds up for hierarchy, calm and craft.
