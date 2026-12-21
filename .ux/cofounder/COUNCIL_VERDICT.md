# Council verdict: adding the co-founder to "Meet the founder"

Advisors (independent): luxury brand strategist, bride and family, UX designer, conversion/CRO, brand-consistency critic.
Peer review: 5 anonymous reviewers (launch veteran, accessibility/mobile, groupthink sceptic, copy/honesty, co-founder's own viewpoint).
Inputs: `PHASE1_OPTIONS.md`, `council-responses-anon.md`, before screenshots, both photos. Photo preview: `preview-pair.png`.

## Where the council agrees
- **Option B, 5 of 5.** Feeniya's section stays as it is; Jasim gets a real portrait card inside the same maroon section, after her quote, bio and Instagram link.
- **Why not A or C:** A puts two near-equal faces side by side (reads as a "leadership block" or "couple's studio") and adds about 700px of mobile scroll. C reads like a corporate brochure, makes Feeniya "the artist" department of her own brand, and adds about 900px before the booking CTA.
- **He can add trust, as the partner who runs the business, never as a second artist.** He gets no quote, no craft claims, no "we" voice, and no link more prominent than hers.
- **Photo:** usable only at card size, cropped to 4:5 head and shoulders. The crop removes the laptop and Apple logo, the pen and the T-shirt print. Grade it warm in an edited export, not a CSS filter. A reshoot in warm daylight with a direct gaze would be ideal later.

## Where the council clashes
- **Heading and nav.** Four advisors want to keep "Meet the founder" and the nav "Founder", because pluralising implies two equal profiles and "who will do my makeup?". The luxury strategist wanted "Meet the founders" and "Founders". Reviewers sided with the majority.
- **Card weight.** The UX spec was 160px (about 1:3.5 with her photo); the strategist wanted about 40% of her size. The reviewer speaking for the co-founder warned that pixel ratios engineered to keep him small would feel diminishing. The resolution is to make it a real portrait, not a thumbnail: about 200px on desktop and 112px on mobile.
- **"Ar."** The brand critic said drop it; the partnership reviewer said removing an honorific he uses would be disrespectful. The resolution is to keep "Ar. Jasim Rasheed" as his name, but make no "architect" claims in the copy unless you confirm them.

## Blind spots the reviewers caught
- **Ship gate.** No placeholder or invented text may go live. If his title or bio isn't confirmed, the fallback is a card with only his name and "Co-founder".
- **Consent.** Jasim (and Feeniya) should see and approve the crop, grade, title and bio before launch.
- **Several drafted lines invented facts** ("Managing Director", "runs operations and technology across six brands", "Feeniya personally handles all bridal makeup"). None of them may be used unless you confirm them.
- **JSON-LD.** Adding him as a second `founder` Person is fine once his co-founder role is confirmed (it is, per the brief); add a `jobTitle` only if you confirm one.
- **Accessibility.** Check gold-light contrast on maroon for small text, use an `h3` for his name under the section `h2`, write the alt text, and check the card at 320px.
- **Measure.** Note booking and WhatsApp clicks before and after launch, and keep the title consistent with Instagram and Google profiles.

## Recommendation
Build **Option B**:
- The h2 "Meet the founder" and the nav "Founder" stay unchanged.
- After Feeniya's Instagram link, add a divider and a partner card:
  - a 4:5 portrait, about 112px on mobile and about 200px on desktop, with the same square frame and a fade-in (no parallax);
  - a small gold kicker, "Co-founder";
  - an h3, "Ar. Jasim Rasheed";
  - a title line and a 1–2 line bio, using only the wording you confirm.
- No quote, and a link only if you confirm one.
- Photo from an edited export: crop at x 400–960, y 40–740 (eyes on the upper third), warm white balance, lower magenta and blue saturation, exported as 4:5 WebP.

## The one thing to do first
Confirm his exact **title** and **1–2 line bio**, and whether to link **@jasimrasheed_jbr**. The card cannot ship without them (fallback: name + "Co-founder" only).
