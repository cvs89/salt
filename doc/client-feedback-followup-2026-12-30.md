# SALT redesign-v3 — Monika's follow-up (30 December 2026)

Baseline: e119e860a3921e21bdaede11801a47d01098778b (15 brand logos and supplied founder portrait already integrated).

## Completed
- All six ticker labels have distinct high-contrast SALT-inspired colors (contrast 5.02:1–6.86:1 against the existing background). Continuous motion, duplicate sequence, hover/focus pause and reduced-motion presentation are unchanged.
- Desktop, mobile and footer navigation now follow Services → Brands → About Us. About Us links directly to the already-relocated second showreel section.
- Footer now displays the exact supplied Mumbai postal address, while retaining the existing city, email and phone information.
- Bottom showreel has no floating visible pause button while playing. Users can click/tap anywhere on the video surface or use keyboard/assistive technology to pause or resume, with a central play cue when stopped; the sound toggle remains. Both players retain existing viewport-aware pause, reduced-motion and exclusive audio behavior; top showreel controls are unchanged.

## Verified before push
- TypeScript no-emit and full production Next.js build passed (7 pages).
- Actual production Chromium at 1440×900, 390×844 and 320×640 (reduced motion): six unique ticker colors and matching duplicates, menu order and About Us anchor, exact address, real MP4 playback and pause/resume using click/tap and keyboard, contact service choices, existing founder image and 12-slot roster, no horizontal overflow, JS or local HTTP errors.
- Additional 768px regression verified top showreel controls, viewport pause, exclusive audio, 15 unique logos across successive waves, no horizontal overflow or JS errors.
- Inspected desktop/mobile screenshots. Tests used the isolated local production build and blocked all non-local requests. No live form submissions; the previously deferred contact backend remains unchanged.
