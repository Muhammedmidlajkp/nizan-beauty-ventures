# Deep UI/UX Audit + Fix + Production-Readiness — Nizan Beauty Ventures landing page

You are a senior product designer, front-end engineer, and accessibility specialist working together. Your job is to run a deep, evidence-based UI/UX audit of this project, fix every issue you find, and leave the site production-ready. Work autonomously, but follow the phases below in order and do not skip verification.

## 0. Context you must load first

- Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn + @base-ui/react, framer-motion, Lenis smooth scroll, lucide-react, @vercel/analytics.
- READ `AGENTS.md` FIRST. This Next.js version has breaking changes. Before changing any Next.js API (metadata, Image, fonts, config, headers), read the relevant guide in `node_modules/next/dist/docs/`. Do not rely on memory of older Next.js versions.
- Structure: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `components/site/*` (navbar, hero, stats-marquee, about, brands, brand-visuals, founder, why, cta, footer, motion, smooth-scroll, links), `components/ui/button.tsx`, `lib/content.ts` (all copy and links live here), `public/images/*`.
- Brand: a luxury Kerala bridal-makeup + fashion + tech group founded by Feeniya Nizan. Audience: brides and families in Kerala/India, mostly on mobile phones, often on mid-range Android devices and 4G. The tone is premium, elegant, warm. Fonts: Cormorant Garamond (display) + Manrope (body).
- Primary conversions: "Book a consultation" (bookingUrl) and WhatsApp (whatsappUrl). Every UX decision should make these easier to find and use.

## 1. Rules of engagement

1. Create a git branch `ux-audit-fixes` before changing anything (run `git init` first if there is no repo, and commit the current state as a baseline).
2. Do not change brand identity (colours, fonts, logo, tone) unless something fails accessibility; if it does, make the smallest change that passes and note it.
3. Do not invent content: no fake testimonials, stats, awards, client names, or reviews. If copy is weak or missing, flag it in the report with a suggested rewrite marked `NEEDS OWNER APPROVAL`, but keep edits to facts out of the code.
4. Keep all copy in `lib/content.ts`. Do not hard-code text into components.
5. Small, focused commits, one theme per commit (e.g. `fix(a11y): navbar focus trap`).
6. After each phase, run `pnpm build` (use pnpm; the repo has a pnpm-lock.yaml) and fix every error before moving on.
7. If something is ambiguous and could not be undone easily, stop and ask me. Otherwise make the sensible call and log it.

## 2. Phase 1 — Discovery (no code changes yet)

- Read every file in `app/`, `components/`, `lib/`, and `globals.css`. Map the page: the order of sections, what each one says, where each CTA points.
- Run the dev server (`pnpm dev`) and inspect the page in a real browser (Playwright or Chrome tools if available) at these widths: 360, 390, 414, 768, 1024, 1280, 1440, 1920. Take screenshots of every section at each width and save them to `.ux/screenshots/before/`.
- Check both light and dark OS colour-scheme preferences, and `prefers-reduced-motion: reduce`.
- Record console errors, hydration warnings, 404s, and layout shifts.

## 3. Phase 2 — The audit (write findings before fixing)

Write `.ux/AUDIT_REPORT.md`. For every finding include: ID, category, severity (Critical / High / Medium / Low), file:line, screenshot reference, what is wrong, why it matters to a user, the fix. Cover ALL of the following:

### A. Visual design and layout
- Visual hierarchy per section: is it obvious what to read first and what to do next?
- Spacing system: consistent vertical rhythm between sections, consistent padding, no random one-off values. Extract tokens into `globals.css` (@theme) if they are inconsistent.
- Typography: type scale, line length (45–75 characters for body), line-height, heading hierarchy (exactly one h1, no skipped levels), Cormorant legibility at small sizes (it is thin — avoid weight 300 below ~24px), widows/orphans in headings (use `text-balance` / `text-pretty`).
- Colour: palette consistency, contrast of every text/background pair including text over images and the hero.
- Alignment and grid: edges line up across sections; nothing touches the viewport edge on mobile.
- Imagery: cropping and focal points at every breakpoint (faces must not be cut off), consistent treatment, aspect ratios.
- Consistency of buttons, links, icons, border radii, shadows, hover states.

### B. Responsive behaviour
- No horizontal scroll at any width (check marquees, animated elements, large type, absolutely positioned decorations).
- Navbar: mobile menu open/close, scroll lock, closes on link click and Escape, works with Lenis.
- Tap targets at least 44×44px, with enough spacing between them.
- Text does not overflow or clip on 360px; large display headings scale with `clamp()`.
- Landscape phones and tablets.
- Safe areas (notches) on iOS: `viewport-fit=cover` and `env(safe-area-inset-*)` where fixed elements exist.

### C. UX and conversion
- Within the first viewport on mobile: is it clear who this is, what they offer, and how to book? Is the primary CTA visible without scrolling?
- CTA hierarchy: one primary action, a clear secondary (WhatsApp). Consistent labels across navbar, hero, CTA section, and footer.
- Consider a persistent mobile booking/WhatsApp CTA (sticky bottom bar or floating button) if it does not hurt the design. Implement it if the audit supports it.
- External links (booking, WhatsApp, brand sites, social): open in a new tab with `rel="noopener noreferrer"` and a visible/announced hint that they open externally.
- WhatsApp link: add a pre-filled `?text=` greeting message (URL-encoded) in `lib/content.ts`.
- Phone numbers and emails are tappable (`tel:`, `mailto:`).
- Anchor navigation: smooth scroll lands with the section heading visible under the fixed navbar (`scroll-margin-top`), and the active section is highlighted in the nav.
- Brand cards: is it clear each brand is different and where each one leads? Are the cards clickable in an obvious way?
- Copy: clarity, scannability, jargon, typos, consistent spelling (Indian English — "jewellery"), consistent brand names.
- Trust signals: present what genuinely exists; flag what is missing (do not invent).
- Footer: complete contact info, social links, copyright year generated dynamically, legal links if needed.
- Empty, broken, or placeholder links (`#`, `href=""`), and dead buttons.

### D. Accessibility (WCAG 2.2 AA — this is mandatory, not optional)
- Contrast: 4.5:1 body text, 3:1 large text and UI components/focus indicators. Check text over images with real overlays.
- Keyboard: every interactive element reachable in a logical order, visible `:focus-visible` ring everywhere, no keyboard traps, skip link works and lands on `#main`.
- Mobile menu: proper `aria-expanded`, `aria-controls`, focus moves into the menu and returns to the toggle on close, Escape closes it.
- Landmarks: header, nav (with aria-label), main, footer; sections labelled by their headings.
- Images: meaningful `alt` for content images, empty `alt=""` for decorative ones.
- Marquees and auto-moving content: pause on hover/focus, a pause control if they run over 5 seconds, and stopped entirely under `prefers-reduced-motion`.
- framer-motion and Lenis: respect `prefers-reduced-motion` (use `useReducedMotion` / `MotionConfig reducedMotion="user"`; disable Lenis when reduced motion is on). Content must never be invisible if JS or animation fails — no `opacity: 0` content that relies on an animation to appear for SEO/no-JS.
- Icon-only buttons have accessible names; lucide icons that are decorative have `aria-hidden`.
- Language attribute `lang="en-IN"` on `<html>`.
- Run axe-core (e.g. `@axe-core/playwright` or `npx @axe-core/cli`) at mobile and desktop widths; reach zero violations.

### E. Performance (Core Web Vitals)
- Images in `public/images/` are 1.7–2.5 MB PNGs. Convert to WebP/AVIF at sensible sizes (keep originals out of the shipped bundle or delete after confirming), and use `next/image` everywhere with correct `sizes`, `priority`/`fetchPriority="high"` on the hero (LCP) image only, lazy loading for the rest, and blur placeholders.
- Target: LCP < 2.5s, CLS < 0.1, INP < 200ms on a mid-range mobile on 4G. Run Lighthouse (mobile) before and after; record scores in the report.
- Fonts: only load the weights actually used; `display: swap`; no layout shift from font swap (use `adjustFontFallback`).
- Reduce client JS: keep components as Server Components unless they need interactivity; mark only interactive leaves `"use client"`. Check whether framer-motion can be replaced by CSS for simple fades, and use `LazyMotion` + `m` if it stays.
- No layout shift from the marquee, navbar, or animated reveals.
- Remove unused dependencies, components, and files (e.g. `placeholder-*` assets, unused shadcn pieces) after confirming nothing imports them.

### F. SEO and sharing
- Metadata per Next 16 docs: title, description, canonical URL, Open Graph and Twitter images (a properly sized 1200×630 OG image, compressed), `metadataBase` correct for production (not localhost — use a `NEXT_PUBLIC_SITE_URL` env var with a sensible fallback).
- Remove `generator: 'v0.app'`.
- Add `app/robots.ts` and `app/sitemap.ts`.
- JSON-LD structured data: `Organization` for Nizan Beauty Ventures and `LocalBusiness`/`BeautySalon` for the makeup brand, with only real facts from `lib/content.ts`.
- Semantic headings, descriptive link text (no "click here"), meaningful alt text.
- Favicons, apple-touch-icon, web manifest (`app/manifest.ts`), theme-color for light and dark.

### G. Production hardening and code quality
- `next.config.mjs` has `typescript.ignoreBuildErrors: true`. Remove it and fix every TypeScript error properly.
- Add ESLint (Next 16's recommended config per the docs) and Prettier if missing; add `lint` and `typecheck` scripts; fix all warnings.
- There are two lockfiles (`pnpm-lock.yaml` and `package-lock.json`). Keep pnpm, delete `package-lock.json`.
- Make sure `.next`, `.DS_Store`, `tsconfig.tsbuildinfo`, and `node_modules` are in `.gitignore` and not committed.
- Security headers: keep the existing ones; add a Content-Security-Policy that works with Vercel Analytics and next/font, plus `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`). Make sure HSTS includes `includeSubDomains`.
- Add `app/not-found.tsx` and `app/error.tsx` styled to match the brand.
- No console errors or hydration warnings. No `any` types where avoidable. No dead code.
- Analytics only loads in production.

## 4. Phase 3 — Fix everything

- Fix in severity order: Critical → High → Medium → Low.
- After each group, re-check the affected screens at 360px and 1440px and re-run `pnpm build`.
- Keep a checklist in `.ux/AUDIT_REPORT.md` and tick each finding with the commit hash that fixed it. If a finding is not fixed, write exactly why (e.g. needs owner content, needs real photo).

## 5. Phase 4 — Verification (do not skip)

1. `pnpm lint`, `pnpm typecheck` (`tsc --noEmit`), and `pnpm build` all pass with zero errors and zero warnings.
2. axe: zero violations at 390px and 1440px.
3. Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100. Record before/after in a table.
4. Screenshots after the fixes at every width into `.ux/screenshots/after/`; compare against `before/` and confirm nothing regressed.
5. Manual keyboard-only pass of the entire page, and a pass with `prefers-reduced-motion: reduce`.
6. Click every link and CTA; confirm each target is correct and external ones open safely.
7. Test with JavaScript disabled: all content and links must still be visible.
8. `pnpm start` (production build) and check the console is clean.

## 6. Final deliverable

Finish with a short summary in chat and update `.ux/AUDIT_REPORT.md` with:
- Executive summary (5–8 bullets: biggest problems found and fixed).
- Before/after score table (Lighthouse, axe count, image weight, JS bundle size).
- Full findings table with status and commit hash.
- "Needs owner input" list: content, photos, legal pages, or decisions only I can make.
- A pre-launch checklist: env vars to set on Vercel (`NEXT_PUBLIC_SITE_URL`), domain, OG preview test (e.g. share link on WhatsApp), Google Search Console submission of the sitemap.

Start with Phase 0 and Phase 1 now. Show me the audit report (Phase 2) before starting Phase 3 so I can approve the priorities.
