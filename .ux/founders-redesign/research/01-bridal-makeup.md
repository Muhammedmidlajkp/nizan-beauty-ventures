# 01: How luxury bridal, couture, makeup-artist and wedding-planner brands present their founders

Researched 21 Dec 2026. Scope: founder, co-founder, "our story" and leadership sections on luxury bridal and beauty sites in India, the UAE, the UK and the US.

## Method and how far to trust it

- **Rendered captures (most reliable).** 17 pages were opened in a private headless Chrome (Playwright, 1440px desktop; 390px mobile for three of them). For each page the script read the computed fonts, sizes, letter-spacing, image sizes, aspect ratios, border-radius and CSS filters. Full-page JPEG screenshots are in `research/bridal/` (`*.jpg`, plus `*-mobile.jpg`).
- **Text-only checks.** WebFetch was used for page structure and copy.
- **Why not the shared browser.** The shared Playwright MCP browser was being driven by another agent at the same time, so I did not use it.
- **Limits:**
  - Motion: only the static result could be seen. Hover and scroll animations were not checked.
  - Colour grade: judged by eye from the screenshots. No page applies a CSS `filter`, so all B&W treatment is baked into the photo files.
  - Mobile was captured only for David Tutera, Falguni Shane Peacock and Manish Malhotra.
- **Sites I could not use:**
  - Sabyasachi `/pages/about`, Tarun Tahiliani `/about-us` and Vera Wang `/about-vera`: guessed URLs returned 404. I found the real pages instead.
  - devikanarain.com: returns a 3 KB stub. Not studied.
  - namratasoni.com: an unrelated GoDaddy template ("Sing with Passion and Joy"). Not her site.
  - Mickey Contractor: no personal website found.
  - "Bespoke Bride" (Dubai): no such firm found.
  - badgleymischka.com `/pages/about`: 404.
  - Pronovias "La Maison" and Huda Beauty "About": they exist but present no founder (see the table).

## Site table

The second and third columns give the photo and typography that the script measured (or that I saw on the screenshot).

| # | Site / URL | Layout pattern | Photo treatment | Typography | Two people? | Quote / signature | Mobile | What reads as premium |
|---|---|---|---|---|---|---|---|---|
| 1 | **Tarun Tahiliani**, taruntahiliani.com/pages/legacy | Editorial long scroll in chapters: B&W hero → name line + first-person mission line → **giant gold year "1962"** → centred paragraph → alternating chapters ("ENSEMBLE: FIRST OF ITS KIND", "ONWARDS AND UPWARDS", "FAR AND WIDE") → closing pull quote | Square-cornered. Mix of archival B&W (polo photo), colour runway shots and architecture. **Overlapping pairs** of a large plus a small offset image (530×729 + 303×450, ratio about 0.73) | Josefin Sans, uppercase, 25.6px, 600 weight, 2.56px tracking, grey #4D4D4D. Body 18/29.7. The year is a huge thin gold serif | Wife Sal (co-founder of Ensemble) and sister Tina appear **inside the narrative**, with no cards | Closing quote in uppercase, centred, signed "– TARUN TAHILIANI" in small caps | Not captured | Calm white space, a gold year as a typographic hero, archival photos used as proof of heritage |
| 2 | **Manish Malhotra**, manishmalhotra.in/pages/our-founder | Tabbed "About the house / **Our founder** / Philosophy / Timeline / Recognition". Light grey panel holding **two portraits set at staggered heights** (left lower, right higher), with name and bio under the right photo | Two studio portraits on a warm grey seamless backdrop. **20px rounded corners** on the frame. Ratios 0.84 and 1.24. Black outfit against grey | Name in a geometric sans (Josefin-like), uppercase, wide tracking (about 4px). Small grey body text | One person | None | Stacks | Consistent backdrop and wardrobe across both photos; the staggered pair feels editorial |
| 3 | **Sabyasachi**, sabyasachi.com/pages/history | Full-bleed B&W heritage hero ("WORLD OF SABYASACHI / HISTORY") → **year tabs 1999–2025** → one slide per year: uppercase heading, **black card holding the founder's quote** with the tiger mark, centred paragraph, PREV/NEXT | No founder portrait at all. B&W architecture. 867×586 cards (about 3:2) | futura-pt. H1 36px with 6px tracking; H2 32px with 3.5px tracking. Body 18/26, centred, max width 639px | n/a | His first-person quotes are the hero of each year ("How bad could it be?") | Not captured | Restraint. The founder is present through his **voice**, not his face. Monochrome, with a brand glyph as sign-off |
| 4 | **Vera Wang**, verawang.com/pages/about | **50/50 split**: black left half with bio, right half one huge **B&W portrait** (720×1114, ratio 0.65) running full height | High-contrast B&W, hair in motion, square corners, bleeds to the edge | Montserrat. "ABOUT VERA" at 24px. Body 18/25.2 in white on black, about 417px column | One person | None | Not captured | One fearless portrait, nothing else. The monochrome brand world |
| 5 | **Charlotte Tilbury**, charlottetilbury.com/us/content/charlottes-story | "CHARLOTTE'S MAGIC STORY": B&W portrait beside the title → long chapters on deep maroon (#3A080A) with full-width product "starburst" banners (2.62:1). Footer band: **quote + handwritten signature + "Founder & Makeup Artist to the Stars"** beside a colour portrait | Opening portrait is B&W. Gold frame with **light-bulb borders** around imagery. One chapter shows a **two-person photo (Charlotte with the Puig partner)** | Vanitas display serif, uppercase. 64px title; 28px chapter heads in peach-gold #FCD1AA. HelveticaNeue body 16/22 in white | Business partner Puig appears as a chapter ("PARTNERSHIP WITH PUIG"), not as a co-founder card | **Signature + role line** is the most "founder-ish" device in the whole set | Not captured | Maroon + gold + serif. The closest colour cousin to Nizan. The signature sign-off is reusable |
| 6 | **Makeup by Mario**, makeupbymario.com/pages/about | Hero (Mario applying makeup on a model) with a manifesto overlaid → **portrait left, name + bio right** → giant grey pull statement → story chapters with **collaged family snapshots** (parents, Mario as a child, Sephora shoebox labelled "MARIO'S STUFF") → closing quote | Portrait 460×600 (about 0.77) in colour, square corners. Archival snapshots in film colour, sizes varied, set in an asymmetric grid | acumin-pro-condensed bold, uppercase, 58px, tight tracking (−2.4px). Body 19.7/31.6 | One person | Closing quote: "MAKEUP BY MARIO IS MY GROWING LEGACY." | Separate mobile hero | **Vulnerable, personal archive photos** (parents, first kit) make it warm. The type is loud: not for Nizan, but the snapshots are |
| 7 | **David Tutera** (luxury weddings, US), davidtutera.com/about | Black page. "Feel the David Tutera *Difference*" (144px, italic accent word) → **"About David Tutera" (photo left, text right)** → **"About Joey Toth" (text left, photo right)**, a mirrored zig-zag → Legacy List (3-column client grid) → huge pull quote with one italic word → "Love is *Love*" family photo → "It's All About Family" in first person → marquee "Contact Us" | 720×720 **square** colour portraits, flush to the page edge, no frame. Warm event backgrounds (florals, candles) | Tartuffo light serif. H2 61px at weight 300. **One italic word per headline** ("*biggest*", "*Love*"). Body Playfair Display 17/23.8 | **Yes: founder (creative face) + husband Joey Toth (COO, business side).** Both get identical heading size and identical square photo. The founder comes first; Joey's bio states the business role plainly ("overseeing business operations, brand strategy") | Pull quote signed "– DAVID TUTERA" | Stacks: photo → heading → text for each person, equal weight | **The closest structural match to Nizan:** creative founder plus business co-founder, given equal visual weight but clear role hierarchy |
| 8 | **Shaadi Squad** (Indian celebrity planners), shaadisquad.com/about-us | "OUR VISION" text → "THE SQUAD" **3-column card grid**: square photo, name in pink, role in grey, short third-person bio. Three co-founders and the junior staff all in the same grid | 356×358 square headshots on a flat grey/blue backdrop, no frame, phone-quality grade | Montserrat 18px/600 names in pink #EE3164. Open Sans 14px grey body | Three co-founders with roles ("Co-founder, Head of Ground Operations & Execution" / "…Business Development & Client Servicing") | None | Probably stacks one per row | **Counter-example.** It reads as an HR team page: founders not set apart from staff, cheap headshots, no story |
| 9 | **Falguni Shane Peacock** (husband-wife couture), falgunishanepeacock.com/in/our-story | "OUR STORY" (18px, uppercase, tracked) → **one large joint portrait** of both founders (900×1177, about 0.76) on seamless grey → four paragraphs including a first-person "we" quote | Single **joint full-length portrait**, both in black, square corners, cool grey studio | "gothic" sans, 18px uppercase with 1px tracking. Body sans 14/25.2 | **Yes, as one unit.** No separate names, roles or bios; "they" throughout | One unattributed "we" quote | Image scales full width | A strong couple portrait, but it **erases who does what**. Fine for co-designers, wrong when the roles differ (as at Nizan) |
| 10 | **Lisa Eldridge** (makeup artist, UK), lisaeldridge.com/pages/about | Split: left is a **collage** (B&W portrait + overlapping magazine covers + candid working shots); right is "Biography" in long-form serif text | Lead portrait is **B&W**, soft and intimate. Covers in colour, overlapping, slightly scattered | **Cormorant** (same as Nizan). H2 27px at weight 800; italic Cormorant for press quotes. Plum-brown text #3E2B2E on cream #FAF7F0 | One person | Press pull quote in italic Cormorant (Marie Claire) | Not captured | Proof that **Cormorant + a warm brown on cream + a B&W portrait** reads as luxurious. The cover collage gives credibility without boasting |
| 11 | **Mindy Weiss** (celebrity planner, LA), mindyweiss.com/about | Big "About" with a pastel underline → serif tagline "An imaginative spirit and an eye for design." → narrow bio (626px, line-height 36px!) → **two candid photos, staggered** (594×683 and 528×792) on a pale tint | Candid, natural-light, on-the-job colour shots (her among white florals; laughing with a cocktail). Square corners | escrow-banner serif 80px / 60px. azo-sans body 16/36 (very airy) | One person | None | Not captured | Warmth through **candid, joyful photos** rather than stiff portraits. Generous line-height |
| 12 | **Jenny Packham** (UK bridal), jennypackham.com/pages/about-jenny-packham | "ABOUT" with a **570×856 (2:3) portrait** beside a 570px text column | One tall colour portrait, square corners | Bellefair serif 35px; Poppins body 16/24, grey-blue #3D4246 | One person | None | Not captured | Simple serif + portrait split (inferred from metrics plus the WebFetch read) |
| 13 | **Anita Dongre**, anitadongre.com/About-Anita.html | Wide banner (2.11:1) → "ABOUT ANITA" → 678×495 landscape photo + text | Landscape colour photo | Crimson Pro serif 36px at weight 300, 3px tracking. Montserrat body 16/26 | One person | None | Not captured | Quiet thin serif heading. Otherwise generic e-commerce template |
| 14 | **Colin Cowie Lifestyle** (luxury planner, US), colincowie.com/about-colin-cowie-lifestyle | Text-only: "ABOUT COLIN COWIE" bio → "ABOUT COLIN COWIE LIFESTYLE" → expertise list → press badges | **No founder photo at all** | Didot uppercase, olive #626835, 64 / 45px. avenir-light body | One person; the team sits on a separate page | None | Not captured | Typographically classy (Didot), but the missing face makes it cold. **Avoid** |
| 15 | **Pat McGrath Labs**, patmcgrath.com/pages/about | "ABOUT" → wide hero (1152×697) → full-width prose → stockists → signup | Hero portrait | Favorit sans 24px; body 16/24, black | One person | None | Not captured | Mostly commerce chrome. Weak founder section |
| 16 | **Shantnu Nikhil** (brother duo), shantnunikhil.com/pages/about-us | About 14 stacked full-width **image banners (1440×675) with the text baked into the images** | Collage banners | Text sits in the image files | Two brothers | n/a | n/a | **Avoid:** inaccessible, not indexable, and it doesn't scale |
| 17 | **Pronovias**, pronovias.com/la-maison | "LA MAISON": centred Open Sans 32px/300 → heritage paragraphs with dividers → archival photos (400px) | Archival plus bridal photos | Open Sans | Founders not named | None | n/a | Heritage without a face. Not useful for a personal brand |
| (18) | Huda Beauty `/pages/about-us-1` (WebFetch only) | Banner + "HUDA, THE ORIGINAL BEAUTY REBEL" + "Your Go-To Beauty Big Sister" | One banner | n/a | Co-founder sisters **not mentioned** | None | n/a | The "big sister" tone is warm, but co-founders are erased |

## Top 3 examples and why

1. **David Tutera / Joey Toth (davidtutera.com/about).** It is the only site in the set that shows **a creative front-person and a business-side partner in one section** with equal craft:
   - mirrored zig-zag (photo-left/text-right, then text-left/photo-right);
   - identical square portraits and identical H2 size;
   - the founder goes first;
   - the partner's role is stated in plain business language (COO, operations, brand strategy);
   - a light serif with **one italic word** in each headline;
   - a signed pull quote;
   - a personal "family" chapter that makes it warm rather than corporate.

   On mobile it collapses cleanly into photo → name → text for each person. For Nizan, swap the black background for off-white #FAF7F2 and keep the structure.

2. **Charlotte Tilbury, "Charlotte's Magic Story".** The closest palette and tone: deep maroon, peach-gold serif headings, a B&W founder portrait, and above all the **quote + handwritten signature + role line** ("Founder & Makeup Artist to the Stars"). It also shows the business partner (Puig) as its own chapter beside the artist, which models how a business co-founder can sit "beside" the face of the brand without competing. Reuse the signature device and the maroon/gold pairing; skip the starburst maximalism.

3. **Tarun Tahiliani, Legacy.** The calmest luxury storytelling in the set:
   - a giant thin **gold numeral** (the founding year) as the typographic hero;
   - a first-person mission line under the name;
   - **overlapping large + small photo pairs**;
   - centred paragraphs;
   - a closing quote in tracked caps signed by the founder.

   The co-founder (his wife Sal) appears inside the narrative rather than as a separate card, which is another way to include a partner. Runner-up for the photo treatment: **Lisa Eldridge**, which uses Cormorant on cream with a B&W portrait and a press-cover collage and proves the Nizan type pairing can look premium.

## Reusable patterns for Nizan

(Female artist-founder as the face, male business co-founder, off-white / maroon / gold, Cormorant + Manrope.)

1. **Hierarchy through order and size, not exclusion.** The founder gets the larger image, a taller portrait (about 4:5 or 2:3) and comes first. The co-founder gets a smaller image of the same style beside or below her, in the David Tutera mirrored layout or the Tarun / Mario "large + small offset" pair. Never put them in identical grid cards (the Shaadi Squad problem). A joint photo (Falguni Shane Peacock) blurs the roles.
2. **One consistent photo language for both people.** Same backdrop, light and grade (Manish Malhotra's grey seamless; Falguni's joint studio shot). Options:
   - Warm, slightly desaturated colour.
   - B&W for the "heritage" portrait (Vera Wang, Lisa Eldridge, Charlotte's opener), with colour candids elsewhere.

   No CSS filters were found on any site: the grade is done in the photo files. If Nizan's two photos come from different shoots, grade them to match before reaching for frames.
3. **A plain-language role line under each name.** For example "Founder & Lead Bridal Artist" / "Co-founder, Business & Operations" (Charlotte's "Founder & Makeup Artist to the Stars"; David Tutera's "Chief Operating Officer… overseeing business operations"). Set it in small tracked caps (Manrope, about 11–12px, 0.15–0.25em letter-spacing, the uppercase label every site uses) under a Cormorant name.
4. **The founder's own voice plus a signature.** A first-person quote in large Cormorant italic, then a handwritten signature and a role line (Charlotte Tilbury; the signed closing quotes at Tarun Tahiliani and David Tutera; Sabyasachi's quote cards). This one device makes the section feel personal.
5. **Serif display with one italic word.** David Tutera ("*Difference*", "*biggest*", "*Love*") and Lisa Eldridge (italic Cormorant quotes). In Cormorant: for example "Meet the hands behind *every* bride". Body text in a narrow column (420–640px) with generous leading (1.6–2.2; Mindy Weiss uses 36px on 16px).
6. **A warm personal proof point.** One candid or archival image (Mario's family snapshots and "MARIO'S STUFF" shoebox; Mindy Weiss laughing on the job; David's family chapter), or a founding-year numeral in gold (Tarun's "1962"). Gold belongs on a numeral or hairline, not on body text.
7. **Square or gently rounded frames.** Couture sites almost all use square corners. Manish Malhotra's 20px radius is the one soft exception. If Nizan uses an arch or soft frame, keep it subtle and apply it identically to both portraits.
8. **Mobile.** Stack each person as photo → name → role → text. Keep the founder first; the co-founder block can be visibly smaller (for example a 60–70% width photo) to keep the hierarchy.

## Things to avoid

- **Team-grid cards** in which the founders look like staff: identical squares, pink names, phone-quality headshots (Shaadi Squad).
- **Erasing one partner** (Huda Beauty's About page never mentions the co-founder sisters) **or merging both into "they"** when their roles differ (Falguni Shane Peacock).
- **No face at all** (Colin Cowie's founder bio, Pronovias). A bridal-makeup brand sells trust in a person's hands.
- **Text baked into images** (Shantnu Nikhil's 14 banners): inaccessible, unindexable and blurry on mobile.
- **Commerce chrome around the story** (Pat McGrath and Mario's product carousels and promo bars). Keep the founders section free of CTAs except a single soft "Book a consultation".
- **Loud condensed uppercase at 58px+** (Makeup by Mario) or maximal starbursts (Charlotte's banners). They fight the "warm, calm" brief. Take the device, not the volume.
- **A full CV wall** (Lisa Eldridge's award and client lists, Vera Wang's awards paragraph, David Tutera's Legacy List). Choose 2–3 proof points.
- **Mismatched photos of the two people** (different backgrounds, crops or grades). That is the fastest way to make a two-person section look assembled rather than designed.

## Screenshots

In `.ux/founders-redesign/research/bridal/`:

`tarun-tahiliani.jpg`, `manish-malhotra.jpg` (+`-mobile`), `sabyasachi.jpg`, `vera-wang.jpg`, `charlotte-tilbury.jpg`, `makeup-by-mario.jpg`, `david-tutera.jpg` (+`-mobile`), `shaadi-squad.jpg`, `jenny-packham.jpg`, `anita-dongre.jpg`, `falguni-shane-peacock.jpg` (+`-mobile`), `pronovias.jpg`, `lisa-eldridge.jpg` (viewport only), `pat-mcgrath.jpg`, `colin-cowie.jpg`, `mindy-weiss.jpg`, `shantanu-nikhil.jpg`.

Also present but not useful: `namrata-soni.jpg` (unrelated template site) and `badgley-mischka.jpg` (404).
