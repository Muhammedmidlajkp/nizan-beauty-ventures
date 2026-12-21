# Co-founder in "Meet the founder": UX review (Phase 1, advice only)

Branch `feat/cofounder-section` (worktree `.claude/worktrees/cofounder-section`, from `main` 8b66e46).
Before screenshots: `.ux/cofounder/before/{375,768,1440}.png`.

## Current section (as built)
- `components/site/founder.tsx`, `<section id="founder">`, maroon background (`bg-maroon`), ivory text, gold-light eyebrow. Not the off-white page background, which matters for photo matching.
- Desktop (lg+): 12-column grid. The photo is cols 1–5 (4:5, `ImageReveal` clip reveal plus `Parallax` 6%); the text is cols 7–12: eyebrow `h2` "Meet the founder", a large gold quote mark, an italic serif quote, attribution "— Feeniya Nizan, Founder", a bio paragraph, and an Instagram text link.
- Mobile: photo first, then text. Section height is 1418px at 375, 1750px at 768 and 997px at 1440.
- Image: `next/image` with `fill`, `sizes="(min-width:1280px) 560px, (min-width:1024px) 40vw, 100vw"`, lazy (no priority), so no CLS (aspect box).
- Motion: `Reveal` (fade/translate), `ImageReveal`, `Parallax`; all respect reduced motion via `MotionConfig reducedMotion="user"` + `useReducedMotion`.
- Nav: "Founder" → `#founder`. JSON-LD: `Organization.founder = Person(Feeniya Nizan)`.

## The photo problem
| | Feeniya | Co-founder |
|---|---|---|
| Shape | 1113×1385 (≈4:5), full length | 1080×1080, waist-up |
| Light | warm daylight, olive / cream / greenery | cool office, lavender cast, grey glass |
| Mood | calm, fashion editorial | working, candid (pen, laptop with logo) |

On the maroon background the lavender cast is the biggest clash. Whatever layout we choose, the photo should get an **edited export** rather than a runtime CSS filter (no paint cost, and identical in every browser):
crop to the same ratio as its slot, keep his face on the upper third, neutralise the purple (shift white balance warm, −10–15% saturation in blues/magentas), lift the warmth slightly towards the maroon/gold palette, and use the same frame treatment (no rounded corners, same `ImageReveal`). The Apple logo on the laptop should be cropped out or kept small so it doesn't read as an endorsement.

## Option A: "The founders", side by side
- **Hierarchy:** two portraits in one row. Feeniya's is larger (cols 1–7) and Jasim's smaller and offset lower (cols 8–12). The quote and the "Meet the founders" heading sit above, and each portrait gets a caption with name, title and one line.
- **Mobile:** Feeniya photo → caption → Jasim photo → caption → quote/bio. This adds roughly 650–750px of scroll at 375px.
- **Photo matching:** both 4:5 at different sizes. Side by side, the mismatch is at its most visible (garden full-length vs office waist-up) and needs the strongest grade.
- **Copy/nav:** eyebrow "Meet the founders"; nav "Founders".
- **Page length:** about +700px on mobile, +300px on desktop.
- **Accessibility:** a two-figure layout with `figcaption` each; simple.
- **Risks:** two faces of equal visual type compete, and brides came for Feeniya. It turns a personal, artist-led moment into a "company leadership" block, and makes the mismatch obvious.

## Option B: Feeniya stays the hero, with a "partner" strip below
- **Hierarchy:** the existing layout is untouched. Below the Instagram link, inside the same maroon section, a thin ivory/15 divider and then a compact horizontal card: a smaller portrait (4:5, about 200px wide on desktop and 96–112px on mobile), eyebrow "Co-founder", name in serif, title, and 1–2 lines of bio. It's aligned to the text column on desktop, or spans the grid with the photo under Feeniya's column.
- **Mobile:** Feeniya photo → her quote/bio/IG → divider → partner card (small photo left, text right). This adds about 220–260px.
- **Photo matching:** easiest. At small size the colour difference is much less noticeable, and the crop can be a tight head-and-shoulders that matches the formality of the frame.
- **Copy/nav:** the eyebrow can stay "Meet the founder", with the partner card labelled "Co-founder". Keeping the nav as "Founder" is fine, or change it to "Founders". This needs the council's call.
- **Page length:** about +240px on mobile, about +200px on desktop.
- **Accessibility:** the partner card is an `h3` (name) under the section `h2`, the photo has descriptive alt text, and there's no new interactive element unless Instagram is confirmed (then ≥44px tap target).
- **Risks:** if it's too small it can read as an afterthought. That's mitigated by a real portrait, the same serif and gold accents, and equal-quality copy, not a footnote.

## Option C: "The people behind NBV", a split story
- **Hierarchy:** the section is renamed, with two equal "chapters": *The artist* (Feeniya: craft, brides) and *The builder* (Jasim: business, operations, tech). Alternating rows, photo left/right.
- **Mobile:** two full stacks, about +900px.
- **Photo matching:** both large and equal, the hardest case. It needs a reshoot or a heavy edit.
- **Copy/nav:** eyebrow "The people behind NBV"; nav "Founders" or "People".
- **Page length:** longest; pushes the final CTA further down.
- **Accessibility:** fine, but the outline gets deeper.
- **Risks:** strongest dilution of Feeniya as the face of the brand; it reads like a corporate "About us". The "architect" framing also overlaps with Feeniya's own story ("an architect by training").

## Preliminary view (before the council)
B fits the brief best ("respected partner, not competing for attention"), with A as the fallback if he should be presented as an equal. C fits an investor or corporate page more than a bridal landing page.
