# AIPOWER Finance: Rà soát sức khỏe thuế (Tax Health Check), v2

A 75 s explainer, 1920×1080 at 30 fps (2250 frames), in 13 scenes on the script's VO timing, bright concept.

- **Motion:** v2 takes its motion only from the three reference videos; the script's visual and motion directions are not used.
- **Craft rules:** your AE curriculum (influence profiles, property routing, momentum, dimensional offset, text selectors, recipes) governs how it is built. See `research/curriculum-application.md`.

One timeline (`timeline/timeline.json`) drives both outputs:

| Output | File | State |
|---|---|---|
| Editable After Effects project | `ae/AIPOWER_TaxHealthCheck_build.jsx` → builds and saves `AIPOWER_TaxHealthCheck.aep` | Generated, ES3 lint exit 0, mock-AE build 0 warnings; **not yet run in After Effects** |
| Preview render v2 | `preview/AIPOWER_TaxHealth_preview_v2.mp4` | Rendered (Remotion), h264 + aac, 75.0 s |
| Preview render v1 (for comparison) | `preview/AIPOWER_TaxHealth_preview.mp4` | Previous version |
| Plan and gates | `motion_plan.json` | `foundation_mix_lint` edit and export: exit 0 |
| Notes | `EDITOR_NOTES.md`, `editor-runbook.md`, `research/motion-research.md`, `research/curriculum-application.md` | — |

## Open it in After Effects

1. Install the five Be Vietnam Pro fonts in `assets/fonts/`, then restart After Effects.
2. In After Effects 2022 or later, choose **File › New › New Project**. The project must be empty and on the JavaScript expression engine, which is the default.
3. Choose **File › Scripts › Run Script File…** and pick `ae/AIPOWER_TaxHealthCheck_build.jsx`.
   - The script finds `../assets` on its own, so keep the folder layout.
   - With an After Effects MCP bridge, run the same file by path.
4. It builds 15 comps (MASTER, 13 scenes, `CTRL_Palette`) with 684 visual layers and 95 audio layers. It saves `AIPOWER_TaxHealthCheck.aep` here and ends with `build: ok … 0 warning(s)`.

### What you will find

```
AIPOWER_TaxHealthCheck/
├─ AIPOWER_TaxHealthCheck_MASTER   SCENE_01 … SCENE_13 in order, TRN_ transitions, AUD_ sound
├─ CTRL_Palette                    one Color Control per colour role
├─ 01_Scenes (S01-S13)             SCENE_nn_… comps, markers "Bnn · VO: …"
├─ 02_Assets_Images · 03_Assets_Audio
```

- **Names by role:** `TXT_`, `SHP_`, `GRP_` (controller nulls), `IMG_`, `BG_`, `LOGO_`, `FX_`, `TRN_`, `AUD_`. Every example figure ends in `(placeholder)`.
- **Colour:**
  - Change a role in `CTRL_Palette` and every shape using it follows: 286 links by expression.
  - State changes (pill tints, card fills) stay keyed.
  - Text fill lives in Source Text.
- **Text motion:**
  - `SFT Exit`, every `SFT Accent n` and single-unit `SFT Reveal` animators are native **Range Selectors**. Retime them by moving the Amount keyframes; the ease is the curriculum profile.
  - Multi-word reveals with a seeded stagger use an Expression Selector whose start frames are `S=[…]`.
- **Keyframes:**
  - Every key carries an explicit KeyframeEase from the profiles: entrances Explosive Out 15/85, UI morphs Symmetric Snappy 75/75, exits Slow Build 80/20, HUD and beat hits Heavy Snap 90/90.
  - Designed diagonals use **Separate Dimensions** with the axes phase-offset.
  - The S08 needle passes its middle key with continuous handles (momentum).
- **Bars** (S03, S11) grow by Scale X from their left baseline anchor.

### Change the example data

Edit the Source Text in After Effects, or edit `timeline/scenes_a.mjs` / `timeline/scenes_b.mjs` and rebuild (below).

## Rebuild from code

From `projects/AIPOWER_TaxHealthCheck/`:

```bash
node timeline/build.mjs && node tools/glyph_check.mjs
```

```bash
node ae/build_ae.mjs && node ae/mock_ae_test.mjs
```

```bash
node tools/make_motion_plan.mjs
```

```bash
cd remotion && node render.mjs ../preview/AIPOWER_TaxHealth_preview_v2.mp4
```

## Check on the first real AE run

- **Range Selector matchNames:** `ADBE Text Selector`, `ADBE Text Range Advanced`, `ADBE Text Selector Max Amount`, `ADBE Text Range Units`, `ADBE Text Index Start` / `End`. These are standard but were not verified on your build. If one differs, that animator falls back to an Expression Selector and the end alert names it.
- **Glow "based on Alpha":** set as popup index 1.
- **Drop Shadow opacity:** scaled by expression, so no absolute unit is assumed.
- **Listing matchNames:** `SFT_DS.dump(effect)` from `ae-automation-architect` lists the installed ones.

## Known limits

- **No VO file yet.** Scene lengths follow the script rows. When the VO arrives:
  - retime `PLAN` in `timeline/build.mjs`;
  - drive the S11 voice bars from the VO with Convert Audio to Keyframes (curriculum recipe 7);
  - mix to −14 LUFS / −2 dBTP.
- **No camera layer.** 3D groups (the S04 stack, the S02 tilt) use the comp's default camera, and the preview matches its perspective.
