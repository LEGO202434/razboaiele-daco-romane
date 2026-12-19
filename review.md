# Review rounds (Step 9)

Screenshots were taken over `file://` in Edge (`tools/filetest.mjs`) at the start, middle and end of each scene, at 390, 768, 1440 and 1920 px. Scores are 1–10 after the third round.

| # | Scene | Composition | Realism | Lighting | Typography | Transition | Notes |
|---|---|---|---|---|---|---|---|
| 0 | Loading spiral | 8 | – | – | 8 | 8 | Dacian double spiral draws itself as real progress. |
| 1 | Hero, draco | 8 | 7 | 8 | 9 | – | Lights come up after loading; follows the cursor. Wolf head reads well; modelled detail is still stylised. |
| 2 | Draco comes apart | 8 | 7 | 8 | 8 | 8 | 180° turn, parts separate, 4 labelled parts (numbered list on phones). |
| 3 | Lumea dacilor | 7 | 6 | 7 | 8 | 7 | **Below 8.** Low flight through mist works, but the firs and posts are simple shapes. |
| 4 | Causes, gold coin | 8 | 8 | 7 | 8 | 7 | Original imperial-style portrait, verified 98–99 legend, certain/debated tags. |
| 5 | First war map | 8 | 7 | 8 | 8 | 7 | Bronze relief map, the Danube as molten gold, dashed "aproximativ" routes. |
| 6 | Bridge | 8 | 7 | 9 | 8 | 7 | Builds in sequence, then the camera travels along the deck at sunset. |
| 7 | Second war | 7 | 7 | 8 | 8 | 7 | **Below 8.** Shield wall and ember light are good; the rampart is plain. |
| 8 | Column and frieze | 8 | 8 | 8 | 8 | 8 | Rises, the camera spirals up, the band peels off top-first and unrolls into 6 original reliefs. |
| 9 | Ce a rămas după | 7 | 7 | 7 | 8 | 7 | **Below 8.** Readable at dawn; the province outline and labels are clear, but the image is less striking. |

Mid-transition frames (k≈0.5) show the outgoing object burning into gold embers that re-form into the next object. There are no blank cuts. They are abstract on purpose.

## Automated checks (last run)
- `tools/behave.mjs`: all 42 checks pass. They cover fast scrolling both ways, native wheel scrolling, resizing, refreshing mid-page, keyboard order, focus ring, timeline arrows, flip cards, the comparison slider, a 10/10 quiz by keyboard, retry, links, overflow and headline fit at 4 widths, 18 px lesson text, reduced motion, no WebGL, and zero console errors.
- `tools/contrast.mjs`: every film caption, label and map pin meets WCAG AA against the rendered pixels at 1440×900 and 390×844.
- Sentence check: every film beat has at most 2 sentences. The only exception is the hero subtitle quoted from the brief.
