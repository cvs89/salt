# Client Feedback Implementation Checklist (2026-12-29)

Status: Implemented using Antigravity, independently reviewed, and tested in the isolated worktree.

## 1. Hide Case Studies & Work Archive Links
- [x] Removed `FeaturedWorkSection` from homepage (`src/app/page.tsx`) while retaining `src/components/home/FeaturedWorkSection.tsx`, `src/components/work/*`, and `CASE_STUDIES` in `src/data/saltData.ts`.
- [x] Removed all visible `/work` links, CTAs, nav items, and case-study counts from:
  - `src/components/layout/Header.tsx` (desktop & mobile nav)
  - `src/components/layout/Footer.tsx` (footer nav -> About, Services, Brands, Contact)
  - `src/components/home/HeroSection.tsx` (`EXPLORE WORK (10)` -> `START A BRIEF` `#contact`)
  - `src/components/home/ManifestoSection.tsx` (`EXPLORE WORK` -> `EXPLORE BRANDS` `#brands`)
  - `src/components/home/ServicesSection.tsx` (removed `SEE REAL PROOF CASE STUDY` link)
  - `src/components/home/ImpactCtaSection.tsx` (`VIEW CASE STUDIES` -> `EXPLORE BRANDS` `#brands`, renumbered `04 / NEXT MOVE`)
- [x] Redirected `/work` (`src/app/work/page.tsx`) and `/work/[slug]` (`src/app/work/[slug]/page.tsx`) cleanly to `/#brands` with `robots: { index: false, follow: false }`.

## 2 & 3. Client Roster 12-Tile Rotating Logo Wall
- [x] Updated `src/components/home/ClientRosterSection.tsx` to render 12 fixed-size visible tiles (`grid-cols-2 md:grid-cols-4`, fixed heights `h-32 sm:h-36 lg:h-40`) with zero layout shifts and zero empty cells.
- [x] Reused the 8 existing verified dark client logo assets (`/images/clients-dark/*.png`), repeating 4 across curated non-adjacent waves (no new assets added).
- [x] Added automatic staggered overlapping fade rotation across waves, with:
  - Explicit `Pause Logos` / `Resume Logos` toggle button
  - Automatic pause on hover, focus-within, offscreen scroll, and hidden browser tabs
  - Full `prefers-reduced-motion` support (static crisp 12-tile grid when reduced motion is enabled)

## 4. Footer Form — Accessible "Services Interested In" Multi-Select
- [x] Updated `src/components/context/BriefMixContext.tsx` so `selectedDisciplines` initializes blank (`[]`) while preserving `toggleDiscipline`, `addDisciplineAndScroll` (discuss-vertical preselect + smooth scroll), and `clearMix`.
- [x] Replaced service chips in `src/components/layout/Footer.tsx` with a separate labelled accessible **Services Interested In** multi-select dropdown containing native checkboxes, selected summary readout, selected count, Escape/outside-click dismiss, and Clear/Done controls.
- [x] Preserved First Name, Last Name, Email Address, and Message fields.
- [x] Deferred backend & email delivery explicitly (no external submissions); added clear design-preview notice and local preview confirmation state.

## 5 & 6. Editorial Scroll Reveals, Count-Ups, Subtle Image Motion & Micro-Animations
- [x] Added lightweight GPU-composited `Reveal` and `SubtleParallaxImage` helpers (`src/components/motion/EditorialReveal.tsx`) using `motion/react` with a once-only intersection trigger, visible server-rendered content and reduced-motion fallbacks.
- [x] Upgraded `src/components/motion/CountUpMetric.tsx` (accessible `sr-only` final value + `suffixColor` support) and wired it into the 4-column `AGENCY_SIGNALS` metrics in `HeroSection.tsx`.
- [x] Added reduced-motion support, `tabIndex` forwarding, and press feedback to `src/components/motion/AnimatedButton.tsx`.
- [x] Applied subtle scroll reveals, image parallax/hover polish, and CTA/row/tab hover/focus micro-animations across `Header`, `HeroSection`, `ManifestoSection`, `ServicesSection`, `ClientRosterSection`, `ImpactCtaSection`, and `Footer`, preserving SALT Helvetica editorial typography and `#11100f` / `#f8f7f4` / `#ec1078` palette.

## 7. Hero Section Ticker Removal
- [x] Removed the scrolling service ticker only from `src/components/home/HeroSection.tsx`.
- [x] Preserved the full-bleed header showreel video (`/videos/salt-showreel.mp4` + `/videos/salt-showreel-poster.jpg`), looping behavior, and existing `SCROLL`, `SOUND`, and `Pause/Play` controls.

## 8. Full-Width Pre-Footer Video Component
- [x] Added `src/components/home/PreFooterVideoSection.tsx` and mounted it before `<Footer />` in `src/app/page.tsx`.
- [x] Reuses `/videos/salt-showreel.mp4` and `/videos/salt-showreel-poster.jpg` (muted, `playsInline`, `loop`, responsive height).
- [x] Automatically pauses offscreen (`IntersectionObserver`) and on hidden tabs, includes an accessible `Pause Reel` / `Play Reel` toggle, and respects `prefers-reduced-motion` (remains paused on poster until explicitly played).

## Independent Verification Results
- PASS: TypeScript (`tsc --noEmit`), Next production build (7/7 static pages), and `git diff --check`.
- PASS: Desktop browser (1280px) and mobile browser (390px): 12 logo tiles, 4 and 2 columns respectively; no horizontal overflow. All 8 source logo assets HTTP 200; logos rotated and pause/resume control responded.
- PASS: Contact selector initially empty, 8 options, multiple selections and summary, Discuss This Vertical prefilled the correct service and message, local-only submit confirmation reset the form with no email sent.
- PASS: Header showreel autoplay, no ticker, pre-footer showreel rendered full width, played muted and paused offscreen, responsive play/pause worked.
- PASS: Old archive and two detail URL variants returned HTTP 307 to /#brands; no live homepage case-study links; retained original source/data. No new browser errors observed.
- PASS: Server-rendered content visible without relying on an initial hidden animation style.
- Reduced-motion behavior reviewed in source; no OS preference was changed during testing.
- No payment, domain, hosting, production form integration, or other project configuration changed.
