# Founder portrait and showreel responsive fixes — 30 December 2026

- Render the existing lossless alpha-transparent founder image at its intrinsic aspect ratio, directly against the section background. Remove the wrapper frame, border, forced media aspect ratio and wrapper background. The supplied image artwork is unchanged.
- At viewport widths under 1024px both reels use a native 16:9 player and `object-fit: contain`, preserving the entire 1920×1080 source. Remove the lower reel's forced mobile minimum height and the hero's forced mobile full-screen height; keep them at desktop sizes. Compact mobile player controls and scrim. Update the first-fold navigation reveal to use the actual shorter hero on mobile. Desktop cover styling, original media, playback controls, and About Us anchor remain intact.
- A tall full-screen mobile player using contain would add empty letterbox space; a portrait-specific video would need a new edit. Native aspect ratio is the chosen option for the current asset.

## Verification

Production `next build` (all seven generated pages), `tsc --noEmit`, and `git diff --check` passed. Tested original MP4 playback and image rendering in Chromium on the locally served production build at 320×568 (reduced motion), 390×844, 768×1024, 844×390, and 1440×900. At each width tested both video source dimensions, fit/geometry, play/pause, sound toggles, portrait transparency and natural aspect, horizontal overflow, first-fold navigation and JavaScript/local resource errors. Desktop hero retained 1440×900 cover; 390px phone hero displays 390×219 and lower video 348×195, both uncropped. No live form submissions. Actual iOS Safari hardware was not available for this test; video remains muted inline, with explicit controls.
