# Editor runbook

## 2026-12-17: AIPOWER Finance, giới thiệu hệ thống (2:32), new build, v1 → v2

- **Tells caught:** v1 colour inflation (five accents, rainbow tiles, warm gradients, multicolour confetti, RGB mosaic) → one accent; empty bright frames during transitions (content waited for the VO) → content lands with the transition; dead holds > 1 s on screenshot cards → continuous 0.4 %/s Z drift; per-problem colour coding replaced by shape coding.
- **Kept on purpose:** the same problem-card grammar five times (learnable structure, motif changes each time); pops on the pain chips and process nodes (UI feedback, low level); ambient bed under the whole film (ME-23: no silence ≥ 0.3 s) because the VO gaps are short and the bed carries the section turns.
- **Surprised me:** the user's "vibrant" brief still wanted restraint; vibrancy now comes from contrast (deep navy vs white paper) and motion, not from hue count. Duotone-grading the stock footage did more for cohesion than any graphic change.
- **Next time:** propose the palette as a 60/30/10 swatch with two stills before building; ask whether "vibrant" means hue count or contrast. Check transition midpoints in the first stills pass, not only beat stills.
- **Voice:** Vbee "Anh Tú Pro (Beta)" has a small trial allowance on this account (refused after 2 clips); check `VOICE_TRIAL_LIMIT` with one short clip before committing a voice.

## 2026-12-17: same piece, round 3 (overlap and box review)

- **Tells caught:** Vietnamese uppercase titles at 1.04-1.08 leading collided between lines; highlight boxes placed from rough coordinates missed their targets or ran past the card edge once the camera drifted.
- **Fix that generalises:** the card camera now frames the live highlight with a margin (zooming out if needed), so containment no longer depends on hand-tuned camera keys. Box targets are measured on 1:1 grid crops, never on downscaled sheets.
- **Next time:** default leading 1.24 for Vietnamese caps from the start; verify every box at its settled frame at preview size before the first full render.
