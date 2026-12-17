# Editor runbook

## 2026-12-17: AIPOWER Finance v3, new edit from measured reference motion

- **Tells caught in stills:** a sibling pill spawning while the hero pill was still centred (labels collided, row 28) → the hero starts its shift 12 f before the sibling lands; arrows between pills placed on the column centre instead of the ring centre (row 33); caret pan running ahead of the typed text (row 9) → pan driven by the caret position; labels of the 360° ring drawn over the ring.
- **QA caught:** `check.py` flagged 7 dead holds (1–1.5 s) at row ends where the widget settles before the VO finishes → one global 0.4 %/s camera push (DS-3), not per-row patches.
- **Fix that generalises:** a pill row's connectors align to the ring centre, not the pill+label box; a spawn never starts while the slot it needs is occupied.
- **Surprised me:** the user's "no blank bars" note was the strongest lever: once every widget had to show a real figure, the screens themselves dictated the layouts.
- **Next time:** read the reference sheets for the measured beats first, then decide which rows get which mechanism; render transition-midpoint stills (sibling spawns, morphs) in the first pass, not only settled frames.
