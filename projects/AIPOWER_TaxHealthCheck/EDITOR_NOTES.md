# Editor's notes: AIPOWER Finance, Rà soát sức khỏe thuế (75 s)

**Pre-flight:** piece = B2B finance explainer, VO-led · viewer/surface = owners, chief accountants and finance leads of Vietnamese SMEs, 16:9 (web, social, pitch screen), sound on · locked = script copy (VO and on-screen text), AIPOWER Finance logo lockup, CTA "30 phút" · scope = build, then three revisions (bright concept, placeholder data, layout density) · voice anchor = the user's three reference videos plus the AIPOWER brand · density = new build → **mixed pass**.

**The idea:** a complete tax filing is not the same as being safe; AIPOWER Finance checks the five risk groups and hands back a clear plan.
**Feeling beats:** S01 "≠ HẾT RỦI RO THUẾ" (doubt) · S09 the traffic-light report (relief: the risk has a name and a colour).

## Structure

| Scene | Frames | Beat | Join out |
|---|---|---|---|
| S01 | 0–90 | Hook: tax form, push into the warning badge | cut |
| S02 | 90–240 | Three failure points on real-looking records | sweep |
| S03 | 240–480 | Service named, three outcomes, 5-group dashboard | cut |
| S04–S08 | 480–1260 | Groups 01–05, each a header, a tracker and one mockup | swipe (01→02), cuts, flash (04→05) |
| S09 | 1260–1470 | 5-criteria report, three levels: 2 safe, 2 to watch, 1 high | cut (report → plan) |
| S10 | 1470–1650 | Prioritised actions and suggested time | cut |
| S11 | 1650–1890 | Session with the AIPOWER expert | cut |
| S12 | 1890–2100 | System promise: three pillars around a hub | iris |
| S13 | 2100–2250 | Logo, CTA, subline, held to the last frame | — |

Motion tokens, per-layer timing and geometry: `motion_plan.json` (generated from `timeline/timeline.json`). Reference research: `research/motion-research.md`.

## Tells caught

- **Tier 1**
  - ME-08 leftovers: blank skeleton bars in the S02 cards (user note 3) → every card now holds labelled example data.
  - ME-03: avoided from the start; no plain fade-ups. Entrances are by word, character or line, with offsets per role.
  - ME-04: stagger is seeded at 2–4 f, never one fixed interval.
  - ME-14: the SFX were pruned to hits with weight; 61 clips, the bed included.
- **Tier 2**
  - ME-10: wide empty areas (user note 4) → bigger mockups, a two-column grid, the section tracker, footers and pills.
  - ME-16: each section has its own mockup: form pair, invoice fan, expense table, profile card, risk board.
- **Concept:** the dark direction was replaced with a bright one (user note 2).

## Kept on purpose

| Lint / tell | Where | Reason |
|---|---|---|
| W-EXIT-STAGGER | S01, S02 | The two title lines leave 2 f apart, top line first. It reads as one exit and keeps the reading direction. |
| W-ME03 | S09 copy column | The column is one spoken sentence, so it gets one grammar. The variation sits on the left, where the level fills and colour lights move. |
| W-ME03 | S12 three pillars | A parallel list, so the same mechanism is used on purpose. |
| Header numeral over title | S04–S08 | Stacked tighter than its own leading. The numeral has no descenders, and the title's highest diacritic sits 35 px below the numeral baseline. |
| Centred, symmetric end card (ME-11) | S13 | CTA convention. The logo, pill and subline read top to bottom in about 1 s. |
| Shared header grammar for five sections | S04–S08 | A series: the viewer learns the layout once, then reads only the new content. |

## Flagged, not fixed (client decisions)

- **All figures are example data.** Revenue, VAT, tax codes, "Công ty TNHH ABC" and "Nguyễn Văn A" are placeholders. The AE layers are named `… (placeholder)`. Replace them with approved figures, or keep them as clearly fictional.
- **The script's navy CTA background** was overridden by the bright concept. S13 uses a brand-blue pill on a light background.
- **No VO file yet.** Scene lengths follow the 13 script rows (3.0 s to 8.0 s each). Once the VO is recorded, retime the scenes in `timeline/build.mjs` `PLAN` and regenerate.
- **The repository's `mockiup/` and `button 3d/` stock** (hand-held devices, a memoji avatar named "Mathew Gore") were not used: they are generic third-party stock with foreign names (ME-08).

## Self-audit (stills and final)

- *What still looks template-made?* Data rows inside a card share one row step. That is acceptable for forms and tables, and the rows reveal by line with a seeded offset. The tracker repeats across five scenes, but that is its job.
- *Fidelity:* no claim, number or feature was added beyond the script. The example data is labelled as example data in `motion_plan.json` claims.
- *Survivors re-scanned:* ME-02 (S12 and S09 share one curve by design, see above), ME-03 (none), ME-04 (none), ME-07 (the end card adds the CTA and subline rather than restating the headline), ME-14 (bed plus about 3 hits per scene on average).

## Real state

| Item | State |
|---|---|
| Remotion preview | `preview_rendered`: `preview/AIPOWER_TaxHealth_preview.mp4`, 1920×1080, 30 fps, 2250 f, h264 + aac |
| AE build script | Generated, `es3_lint` exit 0, mock-AE build 0 warnings. **Not yet run inside After Effects** (no AE in the cloud session). |
| Foundation gates | `foundation_mix_lint.py --phase edit` exit 0, `--phase export` exit 0, 4 warnings (kept, above) |
| Loudness | Preview mix −26.9 LUFS, −5.2 dBFS peak (SFX and bed only). The final −14 LUFS / −2 dBTP mix waits for the VO. |
