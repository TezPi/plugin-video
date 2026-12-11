# AIPOWER Finance: Kế toán thuế định kỳ (74 s), v2

A 74.0 s explainer at 1920×1080, 30 fps (2220 frames): 10 scenes cut on a Vietnamese VO (Vbee, **HN – Minh Quân**).

- **Look:** light only, brand blue #253F9E and white.
- **Motion:** designed from three reference videos that were read in full and measured, not copied (`research/motion-research.md`).
- **Craft rules:** your AE curriculum, as build rules (`research/curriculum-application.md`).

One timeline (`timeline/timeline.json`) drives both outputs, so the preview and the AE project cannot drift apart.

| Output | File | State |
|---|---|---|
| Preview (VO + SFX + bed) | `preview/AIPOWER_KeToanThue_v2.mp4` | `preview_rendered`: -14.3 LUFS / -2.2 dBTP; check.py PASS (no pops, no frozen holds); fingerprint flags none |
| Editable After Effects project | `ae/AIPOWER_KeToanThueDinhKy_build.jsx` → builds and saves `AIPOWER_KeToanThueDinhKy.aep` | Generated; `es3_lint` exit 0; mock-AE build ok (0 warnings). **Not yet run in After Effects:** this cloud session has no AE connector. |
| VO | `assets/vo/vo_01…10.wav` + `vo_analysis.json` | Vbee, voice `hn_male_minhquan_yt-stable` |
| Plan and gates | `motion_plan.json` | `foundation_mix_lint` edit and export gates exit 0; evidence in `research/qa_evidence.json` |
| Notes | `EDITOR_NOTES.md`, `editor-runbook.md`, `research/` | — |

## Open it in After Effects (2023 or later)

1. **Install the fonts.** Install the five Be Vietnam Pro fonts in `assets/fonts/`, then restart After Effects.
2. **Start an empty project.** Choose **File › New › New Project**. Leave the expression engine on JavaScript, which is the default.
3. **Run the build.** Choose **File › Scripts › Run Script File…** and pick `ae/AIPOWER_KeToanThueDinhKy_build.jsx`. Keep the folder layout: the script finds `../assets` on its own.
4. **Check the result.** It builds and saves `AIPOWER_KeToanThueDinhKy.aep` in this folder, then reports `build: ok — N layers, N keys, N expressions, N warning(s)`.

### What you will find

```
AIPOWER_KeToanThue_MASTER   SCENE_01 … SCENE_10, AUD_ layers (VO, SFX, bed), FX_FadeOut (to the light ground)
CTRL_Palette                one Color Control per brand role: change a role, every linked fill follows
01_Scenes                   SCENE_01_Hook … SCENE_10_CTA, markers per VO beat
02_Assets_Images · 03_Assets_Audio · 04_Solids
```

- **Names by role:** `TXT_`, `SHP_`, `GRP_` (null controllers), `IMG_`, `LOGO_`, `FX_`, `TRN_`, `CTRL_`, `AUD_`. Placeholder data layers end in `(placeholder)`.
- **Keys:** every keyframe has an explicit KeyframeEase taken from the curriculum profiles. Position is Separate Dimensions everywhere.
- **Text:**
  - Word and character reveals use an Expression Selector named `SFT Reveal` (start frames in `S=[…]`).
  - Accents and colour shifts use Range Selectors.
  - Numbers are Source Text counters.
- **Groups:** `GRP_` nulls pass opacity and blur to their children through `SFT Group Opacity` / `SFT Group Blur` sliders.
- **Logo mark:** each piece (`LOGO_Mark_slash`, `_fTop`, `_roof`, `_fMid`) grows by moving its vertices. The path carries an `SFT Morph` expression with its key table (frame, vertices, bezier) on the first line; the static path is the final logo. Edit the table, or delete the expression to keep the static mark.
- **Scene camera:** each scene has `GRP_CameraDrift` (a slow 100 → 103 % push) over `GRP_CameraPivot`; every layer except backgrounds, the rail and the footnote hangs under it. Set its scale keys to 100 to lock a scene.
- **3D:**
  - S01 and the service heroes use 3D planes with `CAM_Main` (zoom 2400, matched to the preview's perspective).
  - S01 depth of field is one adjustment layer, `FX_Adjust_DepthBlur`.
- **Voice bars (S09):** they read `CTRL_Voice › SFT Voice Level`, the VO-09 envelope.

### Check on the first real run (not verifiable without After Effects)

| Item | What to check | Fix if wrong |
|---|---|---|
| Ellipse start point | Arcs assume AE ellipses start at 12 o'clock (Trim Offset +90° applied) | Adjust that single offset in the runtime |
| 3D rotation sign | Rotation X/Y are negated from the preview (CSS) convention, z is "+ = away" | Panels tilted the other way? Flip the sign in `ae/build_ae.mjs` → `rx/ry` |
| Effect parameter matchNames | `ADBE Drop Shadow-0001…0005`, `ADBE Ramp-0001…0005`, `ADBE Gaussian Blur 2-0001` follow the standard pattern but were not run on your build | If one differs, the script stops and names it |
| Text animator Fill Color | Set as RGBA | — |

## Rebuild from code

From this folder:

```bash
npm install
```

```bash
node timeline/build.mjs && node ae/build_ae.mjs && node ae/mock_ae_test.mjs
```

```bash
node tools/make_motion_plan.mjs
```

Render with one tab (the default). Remotion runs Chrome as a single process on Linux; with 2+ tabs, frames leak into each other's captures (stale tiles, missing layers, an empty call card). One tab renders clean, about 7 fps here.

```bash
node remotion/render.mjs out/preview_raw.mp4
```

Loudness (compressor, measured make-up gain, true-peak limiter to -14 LUFS / -1.5 dBTP) and the QA checks:

```bash
bash tools/finish_and_qa.sh out/preview_raw.mp4 preview/AIPOWER_KeToanThue_v2.mp4
```

To redo the source assets (logo split into vector mark + wordmark, icons recoloured onto the brand hue, SFX copied from the repo library):

```bash
NODE_PATH=$(npm root -g) node tools/prepare_assets.cjs
```
