# Editor runbook

## 2026-12-17: AIPOWER Finance v3, new edit from measured reference motion

- **Tells caught in stills:** a sibling pill spawning while the hero pill was still centred (labels collided, row 28) → the hero starts its shift 12 f before the sibling lands; arrows between pills placed on the column centre instead of the ring centre (row 33); caret pan running ahead of the typed text (row 9) → pan driven by the caret position; labels of the 360° ring drawn over the ring.
- **QA caught:** `check.py` flagged 7 dead holds (1–1.5 s) at row ends where the widget settles before the VO finishes → one global 0.4 %/s camera push (DS-3), not per-row patches.
- **Fix that generalises:** a pill row's connectors align to the ring centre, not the pill+label box; a spawn never starts while the slot it needs is occupied.
- **Surprised me:** the user's "no blank bars" note was the strongest lever: once every widget had to show a real figure, the screens themselves dictated the layouts.
- **Next time:** read the reference sheets for the measured beats first, then decide which rows get which mechanism; render transition-midpoint stills (sibling spawns, morphs) in the first pass, not only settled frames.

## 2026-12-17: same piece, round 2 of v3 (user: stiff, repetitive, too white, rows 16/17 broken)

- **Tells caught:** hard cuts everywhere read as "stiff" even when each scene moved well; one mechanism (pill row + bracket) used 8 times; one title entrance used ~30 times; entrance pops (70 % → 100 % in 6 f); fast morphs (8 f); a stack that stepped; a panel growing over its own sentence; badge text overflowing tiles; an empty dashed outline; empty-state product screens shown whole.
- **Fix that generalises:** count mechanism uses across the whole film before building (cap 2); joins are a first-class system (overlap + kinds, never the same twice in a row); every entrance gets blur + a gentle spring, never a scale pop; any outline/ghost shape must carry a label or number.
- **Next time:** build a mechanism-count table and a join table alongside the row plan, and render transition midpoints in the first stills pass.

## 2026-12-17: same piece, round 3 of v3 (user: drop the stock bed, write a score that fits the SFX)

- **Done:** original score synthesised in code, keyed to the SFX (A major / F# minor), sections on the scene cuts, ducked under the VO.
- **Caught on the way:** the first level (19 dB under speech, −38 LUFS) was inaudible as music; the old bed was too loud (−24.5 LUFS, 4 dB under the mix). 13 dB under speech with 7 dB ducking lands between. Instant-onset hats and kick clicks made the AAC overshoot to +1.2 dBTP; a 1 ms onset and a 1 ms limiter attack fixed it (−1.4 dBTP).
- **Next time:** measure the SFX pitches before choosing a key, and give every synthetic transient a 1 ms onset from the start.

## 2026-12-18: same piece, script v2 (1:58, faster VO)

- **Caught:** I started applying the new script's "Gợi ý dựng" column (brand-blue logo card, spider chart, masked figures, cycle diagram); the user stopped it: a new script means new content, not a new style. Reverted to the v3.1 scenes and changed only VO, structure, timing and on-screen wording.
- **Fix that generalises:** when a script is revised, diff it against the old one column by column first (VO, media, on-screen text, suggestions) and confirm which columns are binding before touching the design.
- **Mechanics that held up:** keeping the old row ids for kept rows meant only the scene table, cue sheet and score sections changed; timing anchors were re-derived from the measured pauses of the new clips.

## 2026-12-22: score round 2 (user: "basic", wants it happier and faster)

- **Caught:** the first score had no melody to remember, half-time kicks and whole-note bass: correct under VO, but it never asked to be noticed. 100 BPM against cuts every ~3 s felt slow.
- **Fix that generalises:** a beat-synced explainer score needs a hook (a short syncopated figure), movement in the bass and an off-beat element; keep the VO clear by thinning the hook, not by removing rhythm.
- **Check without ears:** tempo verified by kick-band onset autocorrelation (0.500 s = 120 BPM); spectrum read per section.

## 2026-12-22: same piece, client wall inserted (user: one new script row)

- **Caught:** with sections restarting the groove at scene cuts, the score stumbled wherever two grooves met without a drop between them (up to 233 ms). It had shipped once: the tempo check looked inside sections, not across joins.
- **Fix that generalises:** lock section cuts to the beat grid when laying out the VO, and assert it in the composer; measure the onset phase across joins.
- **Client logos:** equal tiles, equal optical area (not equal height); no empty placeholder tiles before a logo arrives.
- **Row 4 replaced by a diagram:** build the user's diagram natively, keep its content, light it on the VO's words, and put it on their footage: a flat brand-blue ground was rejected at the stills stage.
- **A camera move may not cut a label the viewer still needs.** Pin the edges of the content to the frame and derive the camera from them (row 4), instead of framing one part and letting the rest slide under the header.
- **Ground slide:** any slow pan behind a scene must be covered by its overscale for the longest scene, not a typical one. Check the outer 40 px of the last frame.
- **Parallel render is a trap here:** one render fills 4 cores; three side by side gave the same total speed and hit the 14 GB cap. Render `.mov` (PCM) once. A background "completed" is only as good as the exit code: check the frame count.
