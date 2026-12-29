# SALT Worldwide — Design Option 2: "SALT / The Right Mix"

## Design Rationale

Design Option 2 establishes a distinct creative-agency direction compared to the full-bleed video-first, warm-light `redesign-v3` baseline: a **cinematic dark editorial / kinetic color-block studio** aesthetic alternating deep studio obsidian (`#0c0b0a` / `#141210`) with warm archival paper (`#f4efe6` / `#f8f7f4`) and official SALT print inks (magenta `#ec1078` / accessible deep magenta `#c40b63` / dark-panel highlight `#ff479e`, plus restrained cyan `#34c4f4`, amber `#fcb040`, lime `#a0cc38`, and stone `#c0b498`).

### Key Structural & Visual Distinctions from `redesign-v3`

1. **Always-Visible Studio Navigation (`Header.tsx`)**: Visible immediately at `y = 0` using `/images/salt-logo-dark.png`, 4-ink studio indicator, section anchor links (`#about`, `#services`, `#brands`), live `MIX (n)` counter when verticals are added, high-contrast `LET'S TALK` (`#contact`) CTA, and dark fullscreen mobile drawer.
2. **Asymmetric Split Editorial Hero (`HeroSection.tsx`)**: Replaces the full-viewport-video-only first fold with monumental condensed display typography (`THE RIGHT MIX MOVES MARKETS.` featuring a framed magenta color-block `MIX` highlight), concise positioning, and above-the-fold CTAs paired beside a contained architectural showreel monitor panel (`/videos/salt-showreel.mp4`, autoplay muted loop playsinline, docked accessible sound & play/pause controls). Anchored by a dark 4-column count-up metrics strip (`AGENCY_SIGNALS`) with official 4-ink accents.
3. **Warm Paper Editorial Spread & Overlapping Collage (`ManifestoSection.tsx`, `#about`)**: Contrasts the dark hero with warm paper (`#f4efe6`), pairing the manifesto headline and copy beside a dark obsidian founder pull-quote monolith (`FOUNDER_QUOTE`), an asymmetric overlapping photography composition (`ooh-airport.jpg`, `collage-team.jpg`, `surabhi-display.jpg`) contained cleanly to prevent horizontal overflow, the outcomes thesis, and the 4-stage `STUDIO_PROCESS` band from existing data.
4. **Interactive Studio Spotlight + 8-Card Kinetic Bento (`ServicesSection.tsx`, `#services`)**: Replaces v3's vertical accordion with a dark-studio active vertical spotlight dossier (previous/next controls, core deliverables matrix, `DISCUSS THIS VERTICAL`, and `ADD TO MIX`) paired with an all-visible 8-card color-block bento grid (`4×2` desktop, `2×4` tablet, `1×8` mobile). All 8 verticals and their deliverables remain visible in the DOM even with JavaScript disabled; each card exposes independent mix-toggle and direct brief-preselect controls.
5. **Dark Studio Logo Vault & Sector Ledger (`ClientRosterSection.tsx`, `#brands`)**: Preserves the exact 12-slot continuously rotating brand logo grid (`4×3` desktop, `2×6` mobile, zero adjacent duplicates, hover/focus/tab/viewport/reduced-motion/button pause controls) restyled as a dark `#11100f` gallery vault showcasing the crisp off-white `/images/clients/*.png` logo assets inside a warm paper section, followed by an asymmetric 2-column sector directory.
6. **Color-Block Impact CTA, Full-Width Pre-Footer Showreel & Studio Brief Footer (`ImpactCtaSection.tsx`, `PreFooterVideoSection.tsx`, `Footer.tsx`)**: Pairs `Work With Impact` with a contrasting warm-paper 3-city studio presence card (`Mumbai`, `Bangalore`, `Dubai`), keeps the full-width pre-footer showreel with IntersectionObserver/reduced-motion/play-pause controls, and frames the preserved local-only contact brief form (`Services Interested In` accessible 8-option multi-select starting blank, service CTA preselect sync, copy-email button, and `#NOTWITHOUTUS` colophon).

### Preserved Client Requirements & Guardrails

- No case-study sections or links rendered anywhere; `/work` and `/work/[slug]` redirects and underlying `src/data/saltData.ts` data preserved untouched.
- No marquee or service ticker.
- Zero external assets, music, backend requests, or new dependencies added.
- Official SALT logos (`/images/salt-logo-dark.png`) and typography (`Barlow Condensed` / `Helvetica Neue Condensed Bold` + `Inter` / `Helvetica Neue`) maintained.

---

## Manual QA Checklist

> Note: The design/coding agent did not execute build or browser checks. Independent verification is recorded below; the checklist remains available for future regression testing.

### Build & Route Integrity
- [ ] `npm run build` and `npm run lint` succeed cleanly with zero TypeScript or ESLint errors.
- [ ] `/` renders cleanly with zero console errors, zero 404 asset requests, and zero unexpected third-party network requests.
- [ ] `/work` and `/work/adidas-vibes-pbks` redirect to `/#brands`.
- [ ] No case-study cards, case-study links, or marquee/ticker elements appear anywhere on the page.

### Layout, Responsiveness & Overflow (320px → 1440px+)
- [ ] Verify no horizontal scrollbar (`document.documentElement.scrollWidth <= window.innerWidth`) at `320px`, `375px`, `768px`, `1024px`, `1280px`, and `1440px`.
- [ ] Confirm `Header` is visible at `y = 0` on initial load and does not overlap Hero content.
- [ ] Verify above-the-fold Hero composition on desktop (`1280×800` / `1440×900`): visible nav, `THE RIGHT MIX MOVES MARKETS.` headline, positioning copy, CTAs, and contained showreel panel all legible above the fold.
- [ ] Confirm `#about` overlapping imagery stacks cleanly on mobile (`320px–639px`) and overlaps cleanly without overflow on `>= 640px`.
- [ ] Confirm `#services` renders the active spotlight panel plus all 8 bento cards (`1` col mobile, `2` cols `sm`, `4` cols `lg`).
- [ ] Confirm `#brands` renders exactly 12 logo slots (`4×3` desktop `>= 768px`, `2×6` mobile `< 768px`) with crisp off-white logos on the dark vault tiles.

### Media, Motion & Progressive Enhancement
- [ ] Hero showreel autoplays muted, loops inline, and Sound On/Off + Play/Pause controls work and update `aria-label` / `aria-pressed`.
- [ ] Pre-footer showreel spans full width directly above `#contact`, auto-pauses when scrolled out of view or tab hidden, and Play/Pause button toggles playback cleanly.
- [ ] Brand logo vault rotates automatically through waves, pauses on hover/focus/hidden tab, and `Pause Logos` / `Resume Logos` button works.
- [ ] Count-up metrics (`200M+`, `175+`, `60+`, `23+`) animate smoothly on scroll into view and settle on exact final values.
- [ ] With `prefers-reduced-motion: reduce`: Lenis smooth scroll disables, reveals and counters show immediately, logo auto-rotation stops, pre-footer reel stays paused unless explicitly played, and transitions collapse cleanly.
- [ ] With JavaScript disabled: all sections, headlines, metrics, manifesto imagery, all 8 service verticals + deliverables, 12 brand logos, and contact form remain visible and readable (no `opacity: 0` traps).

### Interactive Brief Mix, Accessibility & Contrast
- [ ] Anchors `#about`, `#services`, `#brands`, and `#contact` scroll accurately below the `76px` fixed header.
- [ ] Mobile menu drawer opens, navigates cleanly, closes on `Escape`, and returns focus to the `MENU` button.
- [ ] Keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`) works across header, skip link, hero video controls, services spotlight/prev-next/8 cards, logo pause toggle, sector filters, and contact form with visible focus outlines.
- [ ] On initial load, `"Services Interested In"` in `#contact` is blank (`Select services...`, 0 of 8 selected).
- [ ] Clicking `ADD TO MIX` / `ADD MIX` updates the header `MIX (n)` pill, Services badge, and `#contact` multi-select state.
- [ ] Clicking `DISCUSS THIS VERTICAL` or card `BRIEF` preselects that vertical in `"Services Interested In"`, populates the brief note if empty, and scrolls to `#contact`.
- [ ] Opening `"Services Interested In"` shows all 8 vertical checkboxes, supports multi-select, `Clear all`, `Done`, outside-click close, and `Escape` close with focus restoration.
- [ ] Submitting the form captures a local design-preview message only (no network request sent), clears fields and mix state, and announces the preview status in the `aria-live="polite"` region.
- [ ] Spot-check WCAG AA text contrast across dark obsidian panels (`#0c0b0a` / `#141210` / `#151311`), magenta CTAs (`#c40b63` + `#ffffff`), and warm paper (`#f4efe6` / `#f8f7f4`) surfaces.


## Independent verification (2026-12-29, alternate branch)

- PASS: `tsc --noEmit`, production Next.js build (all 7 static pages generated, build lint/type-check phase), and `git diff --check`. No separate standalone Next lint command asserted.
- PASS: Browser observation at 1280×800, 390×844, 320×700 showed working layout, visible navigation, no horizontal page overflow. Mobile menu opened, Escape closed and restored focus.
- PASS: 12 brand tiles on desktop in four columns, two columns on mobile; all visible logo assets loaded. Rotation changed actual logos after timer; pause/resume control operated.
- PASS: Eight services visible, Public Relations card selected spotlight and Discuss This Vertical populated service and message. Multi-select supported two choices; mock local-only submission returned explicit No Email Sent confirmation and reset the form. No real enquiry/email sent.
- PASS: Both videos share original supplied asset. Header auto-started muted, actual play/pause verified after final rebuild. Pre-footer video is viewport-width directly above contact, actual play/pause worked, stopped offscreen. Header now respects reduced-motion via media query and starts only when appropriate; OS-level reduced-motion setting was not changed for testing.
- PASS: Final direct contact navigation reached 76px below viewport top, aligned with fixed 77px header. No browser console errors observed.
- PASS: HTTP 200 home, logo and poster; archive and two detail variants redirect HTTP 307 to /#brands. Server HTML contains both videos and all eight service names, no /work links; no backend calls introduced. No actual JS-disabled browser run or full accessibility audit asserted.
- Existing branch redesign-v3, main, deployment, branding assets, case study source/data and form integration remain unchanged.
