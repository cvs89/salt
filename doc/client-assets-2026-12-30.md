# SALT redesign-v3 — client-supplied brand assets and founder portrait

Added seven client-provided brand marks to the existing eight-brand roster: Imagicaa, Poonjiaji’s, Surabhi, Creating Global Citizens, Star Suvarna, Eleczo and Capri Loans. The 4×3 desktop / 2×6 mobile layout retains its original timing, animation and color-on-hover/keyboard-focus behavior. The 15 unique logos rotate over five waves, with no within-wave repeats; all 15 appear during the cycle. Reduced-motion mode displays the static first wave.

Used the supplied founder portrait in place of the temporary showreel still, preserving its transparency and outline. Web-ready lossless WebP renditions trim only unused margins and preserve visible artwork and aspect ratio; no new artwork was generated. Original existing logos, copy, layout, services, video and deferred contact backend are unchanged.

## Verification before push

- Exact baseline: 16b59858605c4d7fc3509ba25299adb073deb867 on redesign-v3.
- Lockfile install, TypeScript no-emit check and production Next.js build passed (7 pages generated).
- Production browser checks at 1440×900 and 390×844 verified 12 rendered slots, correct columns, all 15 unique brands during rotation, every slot changing, no missing images, no horizontal overflow or JS errors. Desktop color-on-hover and rotation pause passed; keyboard focus checked.
- At 320×640, reduced-motion static layout retained 12 unique tiles without horizontal overflow or JS errors.
- Visual checks of desktop/mobile grids, full-color hover and the new founder portrait passed.
- Desktop/mobile regression checks found the existing five sections, two video elements, seven functioning service accordions and seven contact service choices. No external requests or live form submissions during the regression checks. Contact backend remains deliberately deferred.
