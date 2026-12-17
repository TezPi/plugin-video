# AIPOWER Finance: giới thiệu hệ thống (≈ 2:32)

1920×1080, 30 fps, 4579 frames. Built 100 % in code (Remotion 4.0.535, React/TS). No After Effects.

| Output | File |
|---|---|
| Film (VO + SFX + bed, −14 LUFS) | `preview/AIPOWER_Finance_Intro.mp4` |
| VO | `assets/vo/c01…c37.wav` (Vbee, **HN – Minh Quân**), `vo_analysis.json` (speech span + pauses per clip) |
| Timeline (VO-driven) | `remotion/src/timeline.json`, built by `tools/build_timeline.mjs` |
| Motion research (3 references) | `research/motion-research.md` |
| Editor's notes | `EDITOR_NOTES.md`, `editor-runbook.md` |

## Look

- **Colour, 60/30/10:** neutral ground (paper `#F5F7FC` or deep navy) · logo navy `#253F9E` and its tints · one accent, cyan `#1EC8F2`, used only on the single focus of a frame. All tokens live in `remotion/src/kit.tsx` (`C`, `GRAD`); legacy role names (`coral`, `amber`…) are folded into the two-colour system there.
- **Footage:** every stock clip is graded to a navy duotone (`Footage` in `kit.tsx`: desaturate + `mix-blend-mode: color` navy layer).
- **Two worlds:** each "Vấn đề" lands in the dark navy world (footage, outlined numeral drawn by trim path); each answer plays in the bright world on the product's own screens.
- **Type:** Be Vietnam Pro (OFL, `assets/fonts/`).

## Structure

| Path | What |
|---|---|
| `remotion/src/kit.tsx` | Tokens (colour, named easing curves, spring presets), worlds, footage grade, screenshot card with camera keys (`Shot`), selection box, kinetic type (`Words`: drop / rise / blur / track), pills, rings |
| `remotion/src/shapes.tsx` | Glyph set, tiles, sparkle, check, cursor, bracket, logo (vector pieces from the brand SVG), transitions (blade on the logo's 62.4° slash, iris, sparkle iris, pixel mosaic, flash) |
| `remotion/src/scenes1-3.tsx` | One component per script row (or pair of rows) |
| `remotion/src/Main.tsx` | Scene table + transition per join, SFX cue sheet, VO placement, ambient bed |
| `assets/shots/` | The 21 product screenshots; the red documentation callouts on 8 of them were painted out (OpenCV inpaint) |
| `assets/footage/` | 1080p30 proxies cut from `source video 1712/` |

## Rebuild

From this folder:

```bash
npm install
```

```bash
node tools/build_timeline.mjs
```

```bash
node remotion/render.mjs out/raw.mp4
```

```bash
bash tools/finish_and_qa.sh out/raw.mp4 preview/AIPOWER_Finance_Intro.mp4
```

Stills for review: `node remotion/render.mjs --stills 120,900,2400 out/stills` then `python3 tools/sheet.py out/stills out/sheet.jpg 3`.

Live preview and scrubbing: `npm run studio`.
