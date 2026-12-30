# SALT redesign-v3: client feedback (30 December 2026)

Implemented against the client-approved v3 baseline, without altering main or redesign-v4.

## Feedback implemented

- The two showreel players now pause when outside the viewport or the browser tab is hidden. Both start muted, respect reduced-motion preferences, have compact play/sound controls and coordinate sound so only one can be audible. The existing showreel is reused for the About Us placement until a different file is supplied.
- Removed the hero CTA, restored the continuous ticker with STRATEGY, MEDIA, CONTENT, PR, INFLUENCER MARKETING and #NOTWITHOUTUS, and removed its visible pause control. Hover/keyboard focus can still pause the animation for accessibility; reduced motion displays the text statically.
- Updated the positioning line and headline, exact founder quotation, portrait on the left and attribution; removed the PHILOSOPHY label and the city listing below the 23+ metric (header and contact locations remain).
- Replaced the old collage and outcome thesis with the black NORM / HyperSALT integration treatment, using original official logo assets and corresponding descriptions.
- Renamed the service section to Services. Removed AI Videos and all discuss/add-to-mix/case-study calls to action. Seven accordion entries and seven contact dropdown options remain.
- Kept the 4×3 desktop / 2×6 mobile rotating brand grid. Added genuine brand-color logo treatments on hover and keyboard focus; adidas remains its official black mark. Removed decorative pink rule, visible pause control and brand sector directory. Repeats are intentional because only eight verified brand assets are available.
- Added visible About Us immediately after the brand grid, with a wide, inset showreel before the footer. The intervening impact CTA is no longer rendered so the requested section order is respected. Header About navigation points to the relocated section.
- Footer: Location instead of Studios; email getsalt@saltworldwide.in; telephone +91 2247455444 and +91 99300 08005; removed website entry, copy-email control and persistent design-preview note. The contact form still deliberately has no backend (the previously deferred design/integration); it preserves user input and explicitly provides the email after attempted submission, rather than reporting a false success.

## Asset provenance

- Founder portrait: cropped identifiable Parag Pandya frame from the existing SALT showreel; no generated substitute.
- NORM, HyperSALT, JSW and Herbalife: official SALT website assets.
- Canon, Adani, CaratLane, JioStar and KUKU FM: official respective brand logo/header assets (KUKU FM uses the existing mark with the official red brand color). adidas retains the official black treatment.

## Local verification

- TypeScript `tsc --noEmit`: passed.
- Production `npm run build`: passed (7 static pages generated; build lint/type validation passed).
- Browser checks at 1280×800, 390×844 and 320×700: headline/copy/removals, viewport-aware playback, seven service accordions, logo grid/rotation/hover, About Us section order and inset video, responsive navigation, seven-choice contact selector, two selections, honest non-submit status, retained form input, no horizontal overflow, no browser script exceptions and no local resource errors. Desktop checks blocked all non-local requests to confirm the test form cannot send anything. Desktop/mobile screenshots visually inspected.
- Local HTTP: home, showreel and image assets all successful; legacy /work and /work/[slug] continue to redirect temporarily to /#brands; no new case-study pages published.
