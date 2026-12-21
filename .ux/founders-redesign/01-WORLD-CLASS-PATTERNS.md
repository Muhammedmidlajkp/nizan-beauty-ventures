# World-class patterns report: founder and co-founder sections

Sources: 5 research agents, **61+ sites** visited (bridal and makeup 17, beauty 14, couture 13, groups and duo founders 13, award-winning studios 12 (9 with usable founder sections)). Full notes and screenshots are in `research/01–05*.md` and `research/{bridal,beauty,fashion,groups,awards}/`.
Honesty note: some sites blocked fetching or returned 404 (Huda founder page, Bobbi Brown, Goop, The Row, Dolce&Gabbana, Marchesa, Tom Ford, Zuhair Murad, Oberoi corporate). Motion was mostly inferred, not measured, and mobile was checked on only a handful.

## What all five research tracks found independently
1. **Asymmetric duo, never twin cards.** No luxury house studied shows a face-founder and a business partner as identical side-by-side cards. The face leads (first, larger, the quote and the story); the partner gets a smaller but **complete** slot: photo, name, role line, one sentence.
2. **The worst failure is the vanishing partner** (Westman, Jones Road, Mejuri, Rhode, Tamara Ralph, Huda). The second worst is the corporate team grid (Shaadi Squad, Nykaa).
3. **One photo language for both people.** The grade is baked into the image files (no CSS filters were seen anywhere), using the same ratio, frame and tone. Mismatched photos are "the fastest way to look assembled rather than designed".
4. **Personal voice beats a CV.** One large serif quote, a short first-person note, a handwritten first-name signature, and one concrete human detail. No award walls.
5. **Calm motion.** Slow fades or rises under about 600ms; content visible without JS. Heavy reveals that leave blank screens were called out as an anti-pattern (Chanel, Viktor&Rolf).

## Top 10 patterns, ranked by fit for NBV
| # | Pattern | Seen at | Why it fits NBV |
|---|---|---|---|
| 1 | **Founder leads, partner follows**: an asymmetric duo through order, size and voice | David Tutera, Valentino, Charlotte Tilbury, IHCL | Keeps Feeniya the face while giving him real presence |
| 2 | **Two named chapters: "Artistry" / "Business"** | Charlotte Tilbury ("Artistry Career" / "Business Vision"), Valentino ("strategic approach" + "visionary talent") | The cleanest precedent for a creative and a business founder; roles are clear, so brides know who does the makeup |
| 3 | **Matched portrait set**: same 4:5 ratio, same frame, same warm grade baked into the file | IHCL, Manish Malhotra, Tarun Tahiliani | Solves our biggest risk (garden photo vs purple office photo) |
| 4 | **Kicker → Cormorant name → small-caps role line** | Westman, Rare Beauty, Four Seasons, IHCL | Already our type system (eyebrow utility + Cormorant) |
| 5 | **One large italic quote + gold first-name signature** | Charlotte Tilbury, Rhode, Rent the Runway, Tarun Tahiliani | Personal and warm; we have her quote, and a signature is decorative, not a new fact |
| 6 | **Serif heading with one italic or script word in gold** | Rare Beauty ("Our *Founder*"), David Tutera | Luxurious and cheap to build in Cormorant italic |
| 7 | **The house as hero, founders as its authors** ("The House of …", an emblem divider) | Dior, Chloé, Tarun Tahiliani | Frames NBV as an established house; the duo reads as one institution |
| 8 | **Offset large + small portrait pair** (overlap or stagger) | Tarun Tahiliani, Mario, IHCL zig-zag | Editorial rhythm on desktop without twin cards |
| 9 | **Photo as artefact**: a thin print border or caption with place and year | Dior, Chanel | Echoes the wedding album; needs real captions (place and year must be confirmed) |
| 10 | **Joint note signed by both** to carry the missing bio | Rent the Runway | A good fit, **but the note must be written or approved by the owner**; we can't invent it |

## Added from the award-winning sites track (research/04-awards.md)
- **Direct matches for NBV's split:** **Studio McGee** and **Duo Studio** both have a creative woman as the face and a business man as CEO or managing director. She comes first, the cards are the same quality, and his bio is framed through her ("Together with Shea…").
- **Warm editorial precedent:** **Violaine & Jérémy** uses **Cormorant Garamond italic** role lines (our own typeface) with a candid, warm duo photo.
- **Interaction worth borrowing, carefully:** Obys (Awwwards Studio of the Year) puts the founders' names inside a sentence, and hovering a name wipes that portrait in (clip-path, about 0.7s). **Avoid the hover-only version**: phone and keyboard users must see both portraits by default.
- **Avoid:** loading screens, dark cinematic treatments, tiny all-caps text, a partner shrunk to a footnote (Synchrodogs).

## Mood board summary
- **Photo treatment:** 4:5 portraits for both, eye line at about ⅓ from the top, square corners (couture norm; our site uses 2px), a warm grade (lift reds and golds, pull magenta and blue, gentle matte). A **maroon duotone or B&W** set is the "editorial" alternative that makes two different shoots match perfectly, at the cost of colour.
- **Type:** Cormorant 300/400 (the only weights we load) for names and quotes, italic for the one emphasised word; Manrope 600 tracked caps for kickers and role lines; body 16px Manrope in a 36–40rem column.
- **Colour:** maroon field (current section) or off-white; gold only on hairlines, the numeral or emblem and the signature, never on body text.
- **Spacing:** generous: one idea per row, 96–160px section rhythm (our `section-y`), 48–64px between the two founders.
- **Motion:** our existing `ImageReveal` (clip rise) for Feeniya, a plain `Reveal` fade for him, a signature "draw" (SVG stroke) at most, and everything off under reduced motion.

## Do's
- Feeniya first: larger photo, the quote, the story, the signature.
- Give him a complete partner slot: matched photo, name, a role line in the same style as hers, and one sentence **once confirmed**.
- Use the same frame, ratio and grade for both, baked into the WebP files.
- Use short parallel role lines in small caps.
- Show one human detail rather than a CV.
- Stack on mobile as her → him; no side-by-side at 390px.

## Don'ts
- Identical twin cards, a team grid, coloured photo rings.
- Leaving him out, or naming him with no photo.
- "Bio coming soon", lorem ipsum, invented roles or quotes.
- CSS filters doing heavy colour correction; mismatched crops.
- Pop-ups, CTAs inside the story (except one soft booking link), heavy scroll-jacking, preloaders.
- Long tracked-uppercase lines, emoji, casual sign-offs.
