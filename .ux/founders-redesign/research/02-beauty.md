# 02: How luxury beauty brands present founders and co-founders

Researched 2026-12-21. I looked at 14 brands' own sites. Methods:
- WebFetch, which returns the page as text.
- Playwright at 1440x900 desktop, plus one 390x844 mobile check. I used it to read computed fonts, image sizes and section order, and to take screenshots.

Screenshots are in `research/beauty/`:
- `charlotte-tilbury-desktop.jpg`
- `charlotte-tilbury-section.jpg`
- `westman-atelier-founder.jpg`
- `pat-mcgrath-about.jpg`
- `jones-road-founder-note.jpg`
- `victoria-beckham-founder-quote.jpg`
- `rare-beauty-founder-note.jpg`
- `rare-beauty-founder-mobile.jpg`
- `augustinus-bader-origin.jpg` (mostly covered by the cookie modal)

**Verification:**
- **(V)**: I saw it in a screenshot or read it from computed styles.
- **(T)**: inferred from page text only.
- **(U)**: unverified, from press coverage or blocked.
- Motion was only partly checked (static screenshots only). Only Rare Beauty was checked on mobile.
- Cookie and promo banners were left alone or hidden with a script. I did not accept any of them.

## 1. Site-by-site table

| # | Brand / URL | Layout pattern | Photo treatment | Typography | Two people? | Quote / signature | Motion | Mobile | What makes it premium |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Charlotte Tilbury**<br>charlottetilbury.com/us/content/charlottes-story | 50/50 split hero: framed portrait left, title right on solid maroon. Then a long page of centered single-column chapters: "Charlotte's Artistry Career", "Charlotte's Business Vision", "Disruptive, Tech-First Innovation", "Charlotte's Awards"… (V) | **B&W portrait** in a gold, bulb-studded "Hollywood mirror" frame, with rose-gold light rays and sparkles behind it. The same frame is reused for a product still life. (V) | Display serif "Vanitas" in caps: 64px title, 28px chapter heads, in a **gold/rose-gold tint on deep maroon**. Body is white sans. (V) | Solo, the "sole founder". But the page **splits her into two roles: artistry and business**. (V) | No signature. Possessive headings ("Charlotte's…") carry the voice. (V) | No `<video>` on the page. The rays look static. (V) | Not checked | Strict two-colour world (maroon + metallic gold). One signature frame motif. B&W portrait against a colour set. Closest palette match to Nizan. |
| 2 | **Pat McGrath Labs**<br>patmcgrath.com/pages/about | Centered "ABOUT" label, a very large single portrait (~1150px wide), then a column of credentials. (V) | **Tight B&W close-up**, cropped at the forehead and chin, eyes at the top third, studio grade. (V) | Typewriter-mono wordmark, Favorit sans, all small caps. Deliberately neutral so the face does the work. (V) | Solo | Titles stacked as proof: "Dame", "TIME 100 Titan", British Vogue editor. No signature. (T) | Aggressive promo modal and ticker (cheapens it). (V) | Not checked | The crop: an extreme close-up in B&W reads like Vogue rather than a website. |
| 3 | **Westman Atelier**<br>westman-atelier.com/pages/the-atelier | Two columns. Left: **scrapbook collage** of five overlapping candid snapshots (at her vanity, with a client, with a child) plus a **pen illustration of Gucci doing makeup**. Right: text. (V) | Warm, un-retouched candids of mixed sizes. The overlaps create depth. No frames. (V) | Eyebrow "Our Founder" in **Caslon 540 Italic**. Name in a custom wide-tracked sans, 38px caps. Body in Inter. The nav links to "Gucci's Guide" in a **handwritten script**. (V) | Co-founder husband **David Neville is not mentioned anywhere** ("Neville" does not appear in the page text). (V) | No quote. A third-person bio that opens "mother of 3", which humanizes her before the credentials. (V) | 2 `<video>` elements on the page. (V) | Not checked | Intimacy: you see the artist *at work* and at home. Restraint in type, warmth in the photos. |
| 4 | **Rare Beauty**<br>rarebeauty.com/pages/about | Stacked: About, then "A Note From Our Founder" (image left, text right), then a centered "FOUNDER QUOTE" with a huge serif pull quote, then the Mission. (V) | **Polaroids laid on linen, masked into a large circle** that bleeds off the left edge. Warm, analog and personal. (V) | Heading in **Ogg (serif) 48px with "Founder" swapped into a brush script**. Small letterspaced berry caps for the eyebrow. Very large serif pull quote. Off-white background, berry accent. (V) | Solo | Pull quote attributed "Selena Gomez, CA". No signature image. (T) | Not verified | **Text first, then the circular image below**. The script word survives on mobile. (V, 390px) | The serif + script pairing and off-white + berry palette are very close to Nizan's. Two-step rhythm: a short personal note, then one big quote. |
| 5 | **Jones Road (Bobbi Brown)**<br>jonesroadbeauty.com/pages/about | Hard **50/50 split**: first-person letter left, full-bleed photo right. Comes after the brand-story blocks. (V) | Candid colour photo of Bobbi seated in her studio, smiling, about 720x864 (≈5:6). Real environment, not a studio backdrop. (V) | Tiny condensed-bold caps label "A NOTE FROM OUR FOUNDER" (15px), generous body leading. (V) | Co-founder husband Steven Plofker is not shown (U: co-founder status is from press, not the site). | First-person letter with **no sign-off name or signature**. It just ends. (V) | None seen | Not checked | Honesty and voice. The letter reads like a person, not a press release. |
| 6 | **Victoria Beckham Beauty**<br>victoriabeckhambeauty.com/pages/about | Split: large campaign photo left (≈650px wide), short text right with lots of empty space. (V) | Fashion campaign image, cropped at the head, cool grey-green ground. It is a brand image, not an intimate portrait. (V) | "FROM OUR FOUNDER" in a **Times-style serif (JHA Times Now) caps at 30px**, with the quote in the same serif at 14px. (V) | Co-founder Sarah Creal is not shown (T: visible content only). | One-paragraph quote **signed "—Victoria"** with her first name only. (V) | Not verified | Not checked | Brevity: one paragraph and a first-name sign-off feel confident and intimate. |
| 7 | **Augustinus Bader**<br>augustinusbader.com/en-us/pages/about | "The Origin Story": an H1 "Rewriting the Rules of Beauty" over a technical bottle drawing, then a 3-step numbered story, then "The Scientist" with CV lists. (V) | Portrait of Bader (≈754x825). **No image of co-founder Charles Rosier.** (V / T) | Maison Neue sans throughout, H1 64px, H2 48px. Clinical. (V) | **The duo is unbalanced.** "Rosier" appears 2 times in the text, "Bader" 10. Rosier gets one line ("saw the potential…"). (V) | No quotes. Credentials as lists ("Key Publications"). (T) | 1 video. (V) | Not checked | Authority through science and CV, not warmth. Useful as a warning about how a business partner can vanish. |
| 8 | **Le Labo**<br>lelabofragrances.com/about-us.html | An anchored page: Manifesto, Labs, Souls, Craftspeople, Roots. (T) | Founding photo in "Roots". Lab technicians in "Souls". (T) | Typewriter aesthetic (U, not measured). | **Duo, deliberately unnamed**: "created in 2006 by two friends". (T) | "We believe…" manifesto lines, playful (for example, "we can be immature forever"). (T) | Film cards. (T) | Not checked | A friendship story *as myth*. The duo is a symbol, not a pair of faces. |
| 9 | **Fenty Beauty**<br>fentybeauty.com/pages/about-fenty-beauty | Banner, four brand tiles, founder quote over the reused banner image, product "Hall of Fame". (T) | Could not confirm a Rihanna portrait from the text. (U) | Caps headings ("MEET THE WORLD OF FENTY BEAUTY BRANDS"). (T) | Solo | Long founder quote. A **signature image** under a second quote in the menu. (T) | Not verified | Not checked | Mission-led. Founder as a voice more than a face. |
| 10 | **Kylie Cosmetics**<br>kyliecosmetics.com/pages/about-us | Tabs (Cosmetics / Fragrance / Skin), each with a first-person letter. (T) | Hero images with empty alt text. (T) | Not measured | Solo | Every letter signed **"xo, kylie 💕"**. (T) | Tabs | Separate desktop and mobile images. (T) | Fan-casual. The opposite register to Nizan's. |
| 11 | **Byredo**<br>byredo.com/us_en/about | "ABOUT BYREDO", then a "2006" chapter, then a single founder photo with no caption. (T) | One **4:5 portrait** (alt: "Picture of Ben, founder of the brand"). (T) | Caps. (T) | Solo | None | Not verified | Not checked | Understatement: a year as the headline and one portrait. |
| 12 | **Aesop**<br>aesop.com/our-story.html | Banner, a history paragraph, a tall image (697x1046 ≈ 2:3), design philosophy, a literary quotation, a carousel. (V) | Architecture and store imagery. (V) | Suisse Intl and Zapf Humanist at 30px. (V) | **Founder Dennis Paphitis is never named** (checked in the page text). (V) | A literary epigraph, not a founder quote. (V) | Carousel | Not checked | The brand *is* the author. Not applicable where the founder is the product. |
| 13 | **Glossier**<br>glossier.com/en-in/pages/about | Text-led "Welcome to Glossier" history. (V) | Not inspected | – | **Founder Emily Weiss not named.** (V) | None | – | – | Community over founder. Not relevant. |
| 14 | **Huda Beauty** / **Bobbi Brown Cosmetics** | Huda: no about link found in the homepage DOM, and the press-indexed URLs returned 404. Bobbi Brown Cosmetics: 403. | – | – | Huda's sisters Mona and Alya hold executive roles, per press (U). | – | – | – | **Could not verify.** |

## 2. Top 3 for Nizan

1. **Rare Beauty: best overall template.**
   - The off-white ground, berry/maroon accent and **serif heading with one word in script** ("Our *Founder*") map almost one-to-one onto Nizan's #FAF7F2 / maroon / Cormorant.
   - The sequence is short note, then one huge pull quote. That is calm and personal, never a CV.
   - Candid photos in a soft mask (a circle) feel warm rather than corporate.
   - Mobile stacks heading and note *before* the image.
2. **Charlotte Tilbury: best for the luxury language and the two-role split.**
   - Maroon with metallic gold type and a **B&W portrait inside a signature gold frame** is exactly Nizan's palette, made glamorous.
   - Most usefully, the page divides the founder's story into **"Artistry Career"** and **"Business Vision"**. Nizan can give those two chapters to two people: Feeniya = artistry, co-founder = business vision.
3. **Westman Atelier: best for a makeup-artist founder.**
   - Shows the artist *at work*: a collage of candids at the vanity and with clients, plus a line illustration of her doing makeup.
   - Italic serif eyebrow ("Our Founder") over a tracked-caps name.
   - The bio leads with family before credentials, which suits a Kerala family bridal business.

Honourable mention: **Jones Road**, a 50/50 split of first-person letter and a candid photo of her in her studio. It is the simplest honest pattern.

## 3. Reusable patterns

1. **Eyebrow / name / role stack.** A small italic or letterspaced eyebrow ("Our Founder", "A note from"), then the name large in serif, then a quiet role line (Westman, Rare Beauty, VB).
2. **Serif heading with one script word.** Use it once, on the emotional word (Rare Beauty "Our *Founder*"). For Nizan: Cormorant with a single script or italic word in gold.
3. **Note, then a big quote.** Two or three sentences of first-person note, then one oversized serif pull quote centered on the off-white ground with a short attribution (Rare Beauty, VB "—Victoria").
4. **A first-name signature.** "—Victoria" or "xo, kylie" shows intimacy is done with the *first name*. For Nizan, a gold handwritten "Feeniya" (SVG) under her note is on-brand; skip the emoji.
5. **One signature frame motif reused.** Charlotte Tilbury's gold mirror frame appears on both the portrait and the product. For Nizan: a thin gold arch or kasavu-border frame used on the founder portrait and echoed elsewhere.
6. **B&W or warm-graded portrait against a coloured field.** The portrait loses colour and the field (maroon) carries it (Charlotte Tilbury, Pat McGrath). Or the reverse: warm candid colour on off-white (Rare Beauty, Jones Road).
7. **Show the artist working.** Candids at the vanity or with a bride beat a studio headshot for a makeup artist (Westman collage, Jones Road studio shot).
8. **Split one story into two named chapters.** "Artistry" and "Business Vision" (Charlotte Tilbury). This is the cleanest precedent for **asymmetric co-founders**. The female founder is the hero portrait and voice. The co-founder appears as a second, smaller chapter: a smaller or secondary photo, a third-person line, and a clear role label.
9. **Mobile puts text first.** On narrow screens Rare Beauty puts heading and note above the image, so the voice lands before the scroll.
10. **Generous whitespace and short copy.** The most premium examples (VB, Byredo) use one paragraph and one image.

## 4. Things to avoid

1. **A vanishing co-founder.**
   - Westman (David Neville) and Jones Road (Steven Plofker, per press) leave the husband or business partner off the page entirely.
   - Augustinus Bader gives Rosier one sentence and no photo, which reads as an afterthought.
   - If Nizan shows the co-founder, give him a deliberate, smaller but *complete* slot: photo, name, role, one line in his own voice.
2. **Equal twin cards for unequal roles.** No brand studied puts the face founder and the business partner in identical side-by-side cards. That flattens the hierarchy and reads like a corporate team grid.
3. **CV and award lists as the main content.** Bader's "Key Publications" and Pat McGrath's stack of titles feel cold. Keep credentials to one quiet line.
4. **Promo pop-ups and tickers over the founder story.** Pat McGrath's "I hate free things" modal undercuts the portrait.
5. **Fan-casual sign-offs and emoji** ("xo, kylie 💕"). Wrong register for calm, luxurious bridal.
6. **A nameless "two friends" myth** (Le Labo). It works for an anti-celebrity perfumery. It fails for a business whose whole value is trusting a named artist.
7. **Images without alt text** (Bader, Kylie, Rare Beauty). Portraits need real alt text, which also helps SEO.

## 5. Honest gaps

- Not reached: Huda Beauty's founder page (no about link found, and the press URLs returned 404), Bobbi Brown Cosmetics (403), and Glossier beyond its text.
- Fenty, Byredo, Le Labo and Kylie are text-only (T). I did not see their images.
- Scroll-triggered motion was not tested.
- Mobile was checked only for Rare Beauty.
- Statements about co-founders who are absent from a site come from press (U), except Westman, where I checked the page text for "Neville".
