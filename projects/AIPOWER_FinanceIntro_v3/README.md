# AIPOWER Finance: giới thiệu hệ thống, v3 (≈ 2:10, script v2 + pillar diagram + client wall)

A new edit of the same script, VO and source media. v2 (`../AIPOWER_FinanceIntro/`) stays as the backup/demo; v3 shares none of its edit style.

1920×1080, 30 fps, 3905 frames (script v2, row 4 replaced by the four-pillar diagram, plus the client wall: 32 rows; VO at Vbee speed 1.1; section cuts on the 120 BPM grid). 100 % code (Remotion 4.0.535, React/TS). No After Effects.

| Output | File |
|---|---|
| Film (VO + SFX + original score, −14 LUFS) | `preview/AIPOWER_Finance_Intro_v3.mp4` |
| Original score (synthesised, no samples) | `assets/music/score.wav`, built by `tools/compose_score.py` |
| Motion measured from your 3 reference videos | `research/.reanimate/*/spec.md` (one per mechanism), summary in `research/v3-plan.md` |
| Row → mechanism → data plan | `research/v3-plan.md` (script v2 text: `research/script_v2.json`) |
| Editor's notes | `EDITOR_NOTES.md`, `editor-runbook.md` |

## Look

- **Keynote staging (R3):** one idea per screen, centred, one hero object. Light grey ground `#EEF0F4` for answers, near-black `#0B0C10` for totals and the brand close.
- **Live widgets carry data (R1):** ring pills with counters, spawning siblings, brackets into a total. No blank bars: every widget shows demo figures taken from (or consistent with) the product screen in the same row.
- **Product screens as objects:** cards that land with the measured R3 spring, planes on a tilted floor (R1 dolly), tiles in a drifting wall (R3).
- **Colour:** neutrals + logo blue `#253F9E`; mint `#1FBF8F` only on "done / OK" pills.
- **Grounds (round 2):** 27 of 33 scenes stand on the user's footage or photos (`Bg`: dimmed, frosted or full); 3D icons from the user's library (`assets/icon3d`) as focal objects in 6 scenes; scenes are joined by 10 overlapping transition kinds (`Main.tsx`).

## Structure

| Path | What |
|---|---|
| `remotion/src/k.tsx` | Tokens: colours `K`, measured curves `M`, measured springs `SP`; components `Hero`, `Sub`, `Land`, `Card`, `Screen`, `Player`, `RingPill`, `BracketUp`, `pillPose`, `typed`/`Caret`, `SparkleWipe`, `MosaicBox`, `Select`, `LogoMark`, `Ico`, `Chip` |
| `remotion/src/s1.tsx`, `s2.tsx`, `s3.tsx` | One component per script row (rows 1–14, 16–26, 28–37); problem rows share `Problem` |
| `remotion/src/Main.tsx` | Scene table (rows, component, lead, transition), transitions, VO, SFX cues, score |
| `assets/` | Same VO (Vbee **HN – Minh Quân**), footage proxies, inpainted screenshots and SFX as v2 |

## Rebuild

From this folder (`node_modules` is a symlink to v2's install; run `npm install` if it is missing):

```bash
python3 tools/analyze_vo.py assets/vo
```

```bash
node tools/build_timeline.mjs
```

```bash
python3 tools/compose_score.py
```

```bash
node remotion/render.mjs out/raw.mov
```

```bash
bash tools/finish_and_qa.sh out/raw.mov out/final.mp4
```

```bash
ffmpeg -y -i out/final.mp4 -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart preview/AIPOWER_Finance_Intro_v3.mp4
```

Stills: `node remotion/render.mjs --stills 120,900,2400 out/stills`, then `python3 tools/sheet.py out/stills out/sheet.jpg 3`.
