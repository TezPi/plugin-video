# Motion research: three reference videos

**Fidelity:** research only, not a clone. No frame, asset, colour or timing from the references is in the output.
**Method:** the clips were cut into eight segments (`ffmpeg` at 8–30 fps, 320 px), each read frame by frame on filmstrips (reanimate workflow, steps 2–3). No `transfer.py verify` loop was run, because nothing is being matched 1:1.

| Segment | Source window | What moves, and how |
|---|---|---|
| A_text | A 0.0–2.6 s | A small grey question gives way to one large accent-red phrase. The phrase scales up through blur, then settles. A grey subline builds under it word by word. **Two levels: hero word in colour, support line small and neutral.** |
| A_pill | A 2.6–5.8 s | A card tilted in perspective lands flat, with a ring timer inside. It morphs card → pill, the label inside rolls vertically (Well → Yes), and the ring shrinks to a dot. Then the pill opens into a player frame. **One object changes state instead of a cut.** |
| A_logo | A 9.0–13.5 s | Dark grid. The text blurs out, then a flash to a light radial background, and a question reveals by word. The logo mark scales in, slides left, and the wordmark wipes out from behind it. **Mark → lockup by wipe.** |
| B_arc | B 0.0–1.8 s | "Imagine building anything": one word travels in on a curved path while the arc is drawn. A UI input field then replaces the middle word, and the scene flips to dark. **A word is swapped for a UI element.** |
| B_drop | B 1.8–7.8 s | A warm light streak, then widget cards drop in at different depths. On a light background, single words swap in place ("and boom" → "it's there"), and one widget fans out into a row of colour variants. **Depth comes from scale and blur, not from a camera.** |
| C_stack | C 12–18 s | UI cards stacked in 3D with deep shadows and an orange rim light. The stack reshuffles, and the camera pushes into one card until it fills the frame. **Push into one card = focus.** |
| C_text | C 0.0–3.2 s | White background, one centred word at a time, each a soft fade with a small scale. The last word lands in orange. **Accent on the arrival word.** |
| C_warp | C 3–9 s | A dashed grid under barrel distortion; screens sit in the cells and warp as the grid pans. |

## Patterns kept as principles, rebuilt for this script

| Pattern (observed) | Built as | Changed, and why |
|---|---|---|
| Two-level type: hero in colour, support neutral (A_text, C_text) | Every scene title in Be Vietnam Pro ExtraBold 68–88 px, support line Medium 34–36 px in ink2; accent by word index (`≠` in S01, `30 PHÚT` in S13, the traffic-light words in S09) | No zoom-through scale on titles: Vietnamese stacked diacritics smear under heavy scale and blur, so it became a word rise of 25–35 px with a blur of 14 px or less, `EXPO_OUT_PREMIUM`, 14 f per word, seeded 2–4 f stagger |
| Single word in accent colour, landing with the voice (A_text, B_drop, C_text) | Timed accent animators (`SFT Accent n`) that colour a word range at the VO stress | Accent colours come from the brand set (orange `#E06400`, green/amber/red for status), not the reference red/orange |
| State change of one object instead of a cut (A_pill) | Section tracker pills 01–05 (brand fill moves pill to pill, scale 118 → 128 → 118); S09 report card morphs into the S10 action plan; S03 outcome pills | Morphs happen only where the story moves on (next section, report → plan) |
| Depth from scale and blur, no camera (B_drop) | S02 three record cards gather to the centre at scale 58; S05 invoice fan (±4°) | Light background with soft drop shadows (bright concept, user note 2) |
| Push into one card for focus (C_stack) | S01: a 3D tax form with two back pages tilts in (rX 30 → 6), then the view pushes ×2.6 into the warning badge | No orange rim glow: it fights the bright concept. Shadows follow height instead (DS-3) |
| Mark → lockup wipe (A_logo) | S03 and S13: AIPOWER mark, then a linear wipe of the wordmark (270°, feather 72) | The real AIPOWER Finance wordmark from the plugin resources |
| Light flash as a chapter break (A_logo) | `M_T_FLASH` at 1104–1122, from section 04 into the back-tax exposure | One flash in 75 s: it marks the turn from "checks" to "exposure" |
| Dashed grid (C_warp) | Static dashed background grid (6/12 dash, 50 % opacity) | No lens warp: a moving warped grid under dense placeholder data hurts readability |

## Not taken

Dark palettes and the orange rim glow (the user asked for a bright concept), the fisheye warp, the word-to-input-field gimmick (no UI product in this script), the TikTok frame, and every literal timing. The pacing comes from the 13 script rows instead.
