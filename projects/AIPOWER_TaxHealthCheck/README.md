# AIPOWER Finance: Rà soát sức khỏe thuế (Tax Health Check)

A 75 s explainer, 1920×1080 at 30 fps (2250 frames), in 13 scenes built from the 13 script rows, on a bright concept.
One timeline (`timeline/timeline.json`) drives both outputs:

| Output | File | State |
|---|---|---|
| Editable After Effects project | `ae/AIPOWER_TaxHealthCheck_build.jsx` → builds and saves `AIPOWER_TaxHealthCheck.aep` | Script generated, ES3 lint exit 0, mock-AE build 0 warnings; **not yet run in After Effects** |
| Preview render | `preview/AIPOWER_TaxHealth_preview.mp4` | Rendered (Remotion), h264 + aac, 75.0 s |
| Plan and gates | `motion_plan.json` | `foundation_mix_lint` edit and export: exit 0 |
| Notes | `EDITOR_NOTES.md`, `editor-runbook.md`, `research/motion-research.md` | — |

## Open it in After Effects

1. Install the five Be Vietnam Pro fonts in `assets/fonts/`, then restart After Effects.
2. In After Effects 2022 or later, choose **File › New › New Project**. The script needs an empty project on the JavaScript expression engine, which is the default.
3. Choose **File › Scripts › Run Script File…** and pick `ae/AIPOWER_TaxHealthCheck_build.jsx`. Keep the folder layout as it is: the script finds `../assets` on its own, and asks for the folder if it cannot.
   With an After Effects MCP bridge, run the same file by path. The script opens and closes its own undo group.
4. The build creates 14 comps, 641 visual layers and 61 audio layers, saves `AIPOWER_TaxHealthCheck.aep` in this folder, and ends with an alert: `build: ok … 0 warning(s)`.

### What you will find

```
AIPOWER_TaxHealthCheck/
├─ AIPOWER_TaxHealthCheck_MASTER         scene comps in order, transitions, SFX and bed
├─ 01_Scenes (S01-S13)                   one comp per script row; VO line as a comp marker
├─ 02_Assets_Images                      AIPOWER wordmarks, icons (PNG)
└─ 03_Assets_Audio                       SFX and bed (WAV)
```

- **Layer names** describe content: `TXT – KÊ KHAI ĐẦY ĐỦ`, `GRP – tax form`, `ICON – warning`, `BG – gradient`. Every example figure ends in `(placeholder)`.
- **Text motion** lives on animators named `SFT Reveal (word|char|line)`, `SFT Exit` and `SFT Accent n (words a-b)`. Each uses an Expression Selector. To retime, edit the start frames `S=[…]` and the duration at the top of its Amount expression.
- **Keyframes** carry explicit bezier eases per motion token: no linear interpolation and no default Easy Ease. Holds are hold keyframes.
- **Effects:** `SFT Shadow`, `SFT Glow Core/Mid/Atmosphere` (three bands), `SFT Background Ramp`, `SFT Wordmark Wipe`, `SFT Blur`.
- **Child layers** inherit their group's opacity through one expression on Opacity. Delete it to animate a child on its own.

### Change the example data

Edit the Source Text in After Effects. Rows reveal by line, so adding or removing a line keeps the timing.
To change the data at the source instead, edit `timeline/scenes_a.mjs` or `timeline/scenes_b.mjs` and rebuild (below).

## Rebuild from code

From `projects/AIPOWER_TaxHealthCheck/`:

```bash
node timeline/build.mjs
```

```bash
node ae/build_ae.mjs && node ae/mock_ae_test.mjs
```

```bash
node tools/make_motion_plan.mjs
```

```bash
cd remotion && node render.mjs
```

## Known limits

- **No VO file yet.** Scene lengths follow the script rows. When the VO arrives, change `PLAN` in `timeline/build.mjs` and rebuild. The final mix target is −14 LUFS / −2 dBTP; the preview is −26.9 LUFS with SFX and bed only.
- **Two settings to check on the first real run:**
  - Glow "based on Alpha" is set as popup index 1.
  - Drop Shadow opacity is scaled by expression, so no absolute unit is assumed.
  
  If either looks off, `SFT_DS.dump(effect)` from `ae-automation-architect` lists the installed matchNames.
- **No camera layer.** 3D groups use the comp's default camera, and the preview matches its perspective (zoom 2666.7).
