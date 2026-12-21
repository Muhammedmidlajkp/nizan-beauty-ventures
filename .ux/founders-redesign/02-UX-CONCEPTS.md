# 02: Founders section, three concepts

Skills: `frontend-design` loaded and applied. `design-taste-frontend` and `design:design-critique` were not loaded (I kept the context for the work); their checks are done by hand in the self-critique below. Advice only: no source files were edited. Mockups: `mockups/concept-{a,b,c}.html`.

## Shared ground rules (all concepts)

**Facts.** Feeniya: everything in `lib/content.ts`. Jasim: "Ar. Jasim Rasheed", "Co-founder", @jasimrasheed_jbr. Nothing else. Slots marked **[owner to confirm]** stay hidden until filled: the existing `partner.title/bio/instagram` pattern already does this.

**"Artist & architect" check.** Feeniya's bio says *she* is an architect by training. "Ar." is the honorific of a registered architect in India, so both are architects. Labelling her "the artist" and him "the architect" would erase her training and imply something about him we have not been told. **Don't use that pairing.** A safe line, once confirmed, is "Two architects, one house" **[owner to confirm]**.

**Photo matching (applies to every concept).**

| | Feeniya (1113×1385, ≈4:5) | Jasim (1080×1080 source) |
|---|---|---|
| Ratio | 4:5, as delivered (full length) | 4:5 |
| Crop on source | none (x 0–1113, y 0–1385) | **x 340–980, y 20–820** (640×800). Eye line at y≈320 → 37% from top. Keeps face, blazer and shoulders; cuts the laptop's Apple logo (x 865–915, y 835–900) and most of the slogan T-shirt and paper. Wider fallback: x 216–1080, y 0–1080 (864×1080) keeps the laptop. |
| Sharp max (2x) | ≈556 CSS px wide | **320 CSS px** (tight crop) / 432 (wide crop). The brief's ~416 cap applies to the wide crop. |
| Grade (baked into WebP, never CSS filters) | Leave warm; small lift in golds | Neutralise the purple cast: white balance +600K, magenta −10, lift reds/golds, gentle matte (blacks to ~6%) so both share the same warm paper tone |
| Editorial alt | Maroon duotone (shadows #5a1a22, highlights #faf7f2) for **both** | Same. Makes two shoots match perfectly, but loses her olive dress, which is half her photo's charm. Use only if the warm grade still looks mismatched next to hers. B&W: same trade-off, cooler mood. |
| Frame | Square corners (2px `--radius-brand`), 1px gold-light hairline inset 10px as a "print" border | identical |

Never `object-fit: fill`; always `cover` with an explicit `object-position`. Different framing (her full length, his half length) is fine once ratio, frame and grade match.

**Heading outline.** One `h2` for the section; each founder name an `h3`. Keep `id="founder"` (existing inbound anchors); add `id="founders"` on an inner wrapper only if the nav href changes.

**Copy (all concepts).**
- Nav: "Founder" → **"Founders"** (label only).
- Kicker/h2: **"The founders"**.
- Display line (decorative `p`, not a heading): "The people behind the *house*" (the one italic word).
- Subheading: "Nizan Beauty Ventures was founded by Feeniya Nizan, with co-founder Ar. Jasim Rasheed." (both facts).
- Role lines (small caps, parallel): **FOUNDER** / **CO-FOUNDER**; optional second line under his **[owner to confirm, e.g. a 2–4 word remit]**.
- His one sentence and quote: **[owner to confirm]**; hidden if absent, never "coming soon".

**Contrast** (approx., verify in build): ivory on maroon ≈12:1; ivory/80 ≈8:1; gold-light on maroon ≈6.5:1 (fine for 12px caps); pure gold #b8925a on maroon ≈4:1 → **large or decorative only** (quote mark, rules, signature). On off-white, gold is decorative only; small text uses gold-deep or ink.

**Performance/SEO.** Both images lazy (section is far below the fold; not the LCP). Fixed `aspect-[4/5]` boxes → zero CLS. `sizes` per concept below. Ship Jasim's crop as a new 640×800 WebP (≈45 KB at q75). JSON-LD already lists both founders; add `sameAs` with each Instagram URL once his is confirmed for the site.

**Signature.** A handwritten "Feeniya" reads as authentic, so use **a scan of her real signature [owner to provide]**. Without one, set "Feeniya" in Cormorant 300 italic, gold, 2.5rem: no fake handwriting.

---

## Concept A: Editorial duo spread

Two portraits as one composed spread, offset and overlapping like prints laid on a table. Her quote sits across the gutter like a magazine pull-quote.

```
1440 (maroon)                                        375
┌──────────────────────────────────────────────┐   ┌───────────────┐
│ THE FOUNDERS                                 │   │ THE FOUNDERS  │
│ The people behind the house                  │   │ The people    │
│ ┌───────────────┐                            │   │ behind the    │
│ │               │   "My approach has always  │   │ house         │
│ │  FEENIYA      │    been simple – ..."      │   │ ┌───────────┐ │
│ │  528×660      │   Feeniya (signature)      │   │ │ FEENIYA   │ │
│ │               │   FOUNDER                  │   │ │ 327×409   │ │
│ │          ┌────┴──────┐  Feeniya Nizan (h3) │   │ └───────────┘ │
│ │          │ JASIM     │  bio · @feeniya     │   │ "quote…"      │
│ └──────────┤ 320×400   │                     │   │ sig · FOUNDER │
│            │ (overlap  │  Ar. Jasim Rasheed  │   │ Feeniya (h3)  │
│            │  −96px)   │  CO-FOUNDER         │   │ bio · @       │
│            └───────────┘  [sentence?] · @jbr │   │ ─────────     │
└──────────────────────────────────────────────┘   │    ┌────────┐ │
                                                   │    │JASIM   │ │
Stack: h2 → display → Feeniya photo → quote →      │    │240×300 │ │
sig/role → her name/bio/IG → rule → Jasim photo    │    └────────┘ │
(right-aligned, offset) → name/role/IG.            │ Ar. Jasim (h3)│
                                                   └───────────────┘
```

- **Sizes / area ratio:** 1440: 528×660 vs 320×400 (2.7 : 1). 768: two columns 344×430 vs 224×280 (2.4 : 1). 375: 327×409 vs 240×300 (1.9 : 1), no overlap on mobile; his photo right-aligned for rhythm.
- `sizes`: hers `(min-width:1024px) 528px, (min-width:768px) 344px, 100vw`; his `(min-width:1024px) 320px, 240px`.
- **Without his sentence:** name + role + IG; the overlap still gives him presence. **With:** one Cormorant italic line under his name.
- **Motion:** `ImageReveal` on hers; his photo `Reveal` (fade, 0.6s, delay 0.15) and `Parallax amount={-4}` (counter-drift, so the overlap "breathes"). Reduced motion: static, overlap kept.
- **Risks:** the overlap can crop into her dress hem; overlap must sit on her lower-right foliage, not her body (her body spans x≈430–880 of 1113 → keep the overlap in the rightmost 30%). Overlap needs `z-index` and a 10px maroon "mat" so it doesn't look like a collage error.
- **Draws on:** Tarun Tahiliani (large + small offset pair), Mario, Oscar de la Renta (split), Rare Beauty (heading).

## Concept B: Feeniya-led story with a partner chapter

Today's section, perfected: her story stays the hero; a second "chapter" below gives him a complete, matched, quieter slot, separated by a gold emblem rule (Dior's bee-divider idea, using the NBV monogram if one exists).

```
1440 (maroon)                                       375
┌─────────────────────────────────────────────┐   ┌──────────────┐
│ ┌──────────────┐  THE FOUNDERS              │   │ THE FOUNDERS │
│ │              │  "My approach has always   │   │ ┌──────────┐ │
│ │  FEENIYA     │   been simple – …"         │   │ │ FEENIYA  │ │
│ │  528×660     │  Feeniya (sig)             │   │ │ 327×409  │ │
│ │  sticky      │  FEENIYA NIZAN · FOUNDER   │   │ └──────────┘ │
│ │              │  ─────                     │   │ "quote…"     │
│ └──────────────┘  bio (36rem) · @feeniya    │   │ sig, role    │
│                                             │   │ bio · @      │
│ ───────────────── ◆ ─────────────────────── │   │ ──── ◆ ────  │
│        ┌──────────┐                         │   │ ┌────┐ Ar.   │
│        │ JASIM    │  CO-FOUNDER             │   │ │128 │ Jasim │
│        │ 320×400  │  Ar. Jasim Rasheed (h3) │   │ │×160│ CO-F. │
│        └──────────┘  [one sentence] · @jbr  │   │ └────┘ @jbr  │
└─────────────────────────────────────────────┘   └──────────────┘
Stack: her photo → h2 → quote → sig/role → bio → IG → emblem rule → his row.
```

- **Sizes / area ratio:** 1440: 528×660 vs 320×400 (2.7 : 1), his row aligned to grid cols 3–10 so it's centred under the spread. 768: 344×430 vs 200×250 (3 : 1). 375: 327×409 vs 128×160 (6.5 : 1). On mobile that's too small: use 160×200 (4.2 : 1) with name beside it.
- **Without his sentence:** row reads as name card (fine, complete). **With:** row gains a short paragraph; the layout already has room.
- **Motion:** unchanged for her (`ImageReveal` + `Parallax 6`); emblem rule draws from centre (`scaleX` 0→1, 0.6s); his row `Reveal`. Reduced motion: no draw.
- **Risks:** closest to the current build, so least "new"; at 375 he can still feel like a footnote unless the photo is ≥160px wide.
- **Draws on:** Valentino ("1960 – The founding" partner line), Charlotte Tilbury (two chapters), Dior (emblem divider), IHCL.

## Concept C: "Two sides of NBV" (tabs)

A single large frame; two tabs with the founders' names switch the portrait and text. A shared line above both: the subheading.

```
1440 (off-white #faf7f2 for a change of key)         375
┌─────────────────────────────────────────────┐   ┌──────────────┐
│ THE FOUNDERS                                │   │ THE FOUNDERS │
│ The people behind the house                 │   │ [Feeniya|Jas]│
│ Founded by Feeniya Nizan, with …            │   │ ┌──────────┐ │
│ [ Feeniya Nizan ]  [ Ar. Jasim Rasheed ]    │   │ │ 327×409  │ │
│  ════════                                   │   │ └──────────┘ │
│ ┌──────────────┐   FOUNDER                  │   │ role, quote, │
│ │ 528×660      │   "quote…" / bio / IG      │   │ bio, IG      │
│ │ (cross-fade) │                            │   └──────────────┘
│ └──────────────┘                            │
└─────────────────────────────────────────────┘
```

- **Sizes / area ratio:** same frame for both (1 : 1 per view). Feeniya is the default tab, so she is seen first and by everyone; he is seen by those who click.
- **Without his sentence:** his panel is a large photo with almost no text: it looks empty. This concept **needs** his bio and quote to work.
- **Accessibility:** WAI-ARIA tabs: `role="tablist"` labelled by the h2; each `button role="tab"` with `aria-selected`, `aria-controls`, roving `tabindex`; ←/→/Home/End move focus and activate; panels `role="tabpanel"` `tabindex="0"`, inactive panels `hidden` (still in the HTML, so crawlable). Tabs ≥44px tall. No hover-only switching.
- **Motion:** `AnimatePresence` cross-fade 0.35s on the image; text fade only. Reduced motion: instant swap.
- **Risks:** hides content (most visitors won't click); equal frames contradict "Feeniya is the face"; his 1080 source caps at 432px but this frame is 528px → slightly soft at 2x; the off-white key changes a section the page has trained as maroon.
- **Draws on:** Sabyasachi (year tabs), Valentino (filmstrip); not seen for founder duos in the luxury set.

---

## Ranking and recommendation

1. **B + A hybrid** (recommended). 2. A. 3. C.

**Pick: B's structure with A's offset.** Her story stays exactly as strong as today (sticky photo, quote, bio). Under the emblem rule, his matched portrait (320×400, tight crop, warm-graded) is **offset left into her column's grid line** (A's stagger, no overlap), with his name, small-caps role, Instagram, and a slot for one confirmed sentence. Mobile: 327 → 200×250 right-aligned with name below. Area ratio 2.7 : 1 desktop, ~2.1 : 1 mobile. It's honest with today's facts, it scales up when his bio arrives, and it changes the least code (one new WebP, one layout block, nav label).

## Self-critique against the patterns report

- **Asymmetric, not twins:** ✔ (A, B, hybrid). C fails this: that's why it ranks last.
- **No vanishing partner:** ✔ hybrid gives him a 320px matched portrait, not a thumbnail. Risk remains on phones; I set a 200px floor.
- **One photo language:** ✔ only if the grade is really baked in. A CSS filter in the mockups is for illustration; the build must not use it. If the warm grade still looks "office vs garden", fall back to duotone for both and accept losing the olive.
- **Personal voice over CV:** ✔ for her. For him we have no voice yet; the slot is honest but thin. The real fix is an owner-supplied sentence, not more design.
- **Calm motion:** ✔ only fades, one clip reveal, one rule draw; all content visible without JS.
- **Don'ts:** no "coming soon", no invented role. Watch-outs I'm not fully happy with: "The people behind the *house*" is a single italic accent word, which the house style asks for but is also a common generated-page tell; the alternative is no display line at all and letting her quote be the headline. And the emblem divider only works if NBV has a real monogram; otherwise use a plain 64px gold hairline.
