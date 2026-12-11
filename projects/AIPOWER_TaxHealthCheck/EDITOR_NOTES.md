# Editor's notes: AIPOWER Finance, Rà soát sức khỏe thuế (75 s), v2

**Pre-flight:**
- **Piece:** B2B finance explainer, VO-led.
- **Viewer and surface:** owners, chief accountants and finance leads of Vietnamese SMEs; 16:9 for web, social and pitch screens; sound on.
- **Locked:** VO wording and on-screen copy from the script, the AIPOWER Finance logo lockup, the "30 phút" CTA.
- **Scope:** v2 rebuild. The script's visual and motion columns are ignored; the motion comes from the three references only. Your AE curriculum is applied as binding craft rules.
- **Voice anchor:** references A, B and C, read in full.
- **Pass:** mixed.

**The idea:** a complete tax filing is not the same as being safe; AIPOWER Finance checks the five risk groups and hands back a clear plan.

**Feeling beats:**
- S01 "≠ hết rủi ro thuế" (doubt).
- S09 the level card fanning into Xanh · Vàng · Đỏ (relief: the risk has a name and a colour).

## Structure

| Scene | Frames | Beat | Verb (curriculum §1) | Join out |
|---|---|---|---|---|
| S01 | 0–90 | Filed → "≠ hết rủi ro thuế" | transform → emphasize | cut |
| S02 | 90–240 | Three failure points typed into fields | guide → emphasize | 3D tilt-away |
| S03 | 240–480 | App tile → health widget, logo, three outcomes | appear → transform → group | light flash |
| S04 | 480–680 | 3D stack of five groups → push into 01 | group → transform → compare | card toss |
| S05–S07 | 680–1110 | Groups 02–04, one card grammar | transform · compare · group | card toss |
| S08 | 1110–1260 | Group 05 gauge: the needle sweeps into "Cao" | grow → emphasize | light streak |
| S09 | 1260–1470 | Cards gather into the report, levels fan out | group → compare | cut |
| S10 | 1470–1650 | Timed actions re-sort by priority | transform → emphasize | match cut (pill) |
| S11 | 1650–1890 | Pill → presentation frame with the expert | transform | match cut (frame → grid cell) |
| S12 | 1890–2100 | A grid of daily work, three qualities land | group → emphasize | light flash |
| S13 | 2100–2250 | Ring "30 phút" → CTA pill, logo traced | transform → appear | hold to end |

Research: `research/motion-research.md`. Curriculum application with evidence: `research/curriculum-application.md`. Per-layer plan: `motion_plan.json`.

## Tells caught (v2)

- **ME-08 (Tier 1):** script-literal visuals, the user's note → every scene rebuilt from a reference mechanism.
- **ME-04 (Tier 1):** fast word lines overlapped while re-centring → they now land in place, and only slow lines re-centre.
- **ME-03 (Tier 1):** S03 labels moved like the headline → the labels now rise on 20/80.
- **ME-14 (Tier 2):** 121 one-shot SFX → 92, kept on hits with weight.
- **ME-10 (Tier 2):** reading holds too short (S01 0.4 s, S02 never settled) → retimed against the curriculum's "holds before curves".

## Kept on purpose

| Lint / tell | Where | Reason |
|---|---|---|
| W-EXIT-STAGGER | S10, S11 | Title and caption **swaps** (research A phrase swap), not staggered exits |
| Scale floor < 90 % on card and hero entrances | S01, S04–S08, S09, S12, S13 | Measured on reference A (cards land from ~50 %, the hero grows from ~40 %). Kept as a reference difference (motion-transfer ruling). |
| Centred, symmetric end card | S13 | CTA convention |
| Shared card grammar | S04–S08 | A series: learn once, then read the new content |
| Sentence case instead of the script's all-caps | all | The references' typography. The words are unchanged. |

## Flagged, not fixed (client decisions)

- **All figures are example data.** The AE layers are named `… (placeholder)`; "Công ty TNHH ABC" is the visible marker.
- **No VO file yet.** Timing follows the 13 script rows. When the VO arrives:
  - retime `PLAN` in `timeline/build.mjs`;
  - drive the S11 voice bars from the VO (recipe 7);
  - mix to −14 LUFS.
- **Range Selector matchNames** (`ADBE Text Selector`, `… Range Advanced`, `… Selector Max Amount`, `… Index Start/End`) are standard but were not verified on your AE build. If one differs, the script falls back to an Expression Selector for that animator and names it in the end alert.

## Real state

| Item | State |
|---|---|
| Preview | `preview/AIPOWER_TaxHealth_preview_v2.mp4`: h264 1920×1080 30 fps, 2250 frames, 75.0 s, aac; −25.4 LUFS, −6.7 dBFS peak (effects and bed only). The v1 preview is kept for comparison. |
| AE script | Regenerated: `es3_lint` exit 0; mock-AE build 0 warnings with the curriculum features asserted. **Not run in After Effects** (no AE bridge from this cloud session). |
| Foundation gates | `foundation_mix_lint.py` edit and export exit 0, 2 warnings (kept, above) |
| Glyph test | 267 text layers + your Vietnamese sample in 5 weights, 0 missing |
