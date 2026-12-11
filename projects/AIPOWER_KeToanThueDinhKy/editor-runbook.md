# Editor runbook

## 2026-12-11: AIPOWER Finance, Kế toán thuế định kỳ (74 s), new source, v1 → v2

**v1 caught (by you):**
- The motion followed the script's staging.
- Skeleton grey bars stood in for content.
- Off-brand orange and red were used.
- Dark mode crept in on the second pass.

All four are fixed in v2 (see `EDITOR_NOTES.md`).

**Kept:**
- One series grammar for the four services.
- Centred hook, offer and CTA.
- Badge and icon pops treated as UI marks (particle role).

**Surprises:**
- A group blur applied per child layer stalled the render at 5 %. One adjustment layer (an AE-native construct) fixed it on both hosts.
- The browser text baseline and widths matched HarfBuzz within 1 px once the font was embedded. A first test against a fallback font was 37 px off and looked like a model error.
- The `vbee.vn` audio host had to be allowed in the environment; only `api.vbee.vn` was open.
- Parallel Remotion tabs on Linux corrupt single frames (stale tiles, layers missing) because Chrome runs as one process. It looked like a GPU bug; changing the GL backend did not help. One tab is clean and faster.
- check.py's frozen-hold test caught scenes with no ambient motion at all. A scene-wide camera push fixed all nine at once.

**Next time:**
- Ask "light or dark, and which brand colours exactly?" on the first turn, before any still. This client has now refused dark twice across projects.
- Never put a placeholder shape on screen, even in a first pass. Fill every card with believable, labelled example data from the start.
- Treat "don't follow the script's motion" as: the script gives content and order only; design the staging from the references' mechanisms.
- Pick the VO voice with the user first (the user corrected it to HN – Minh Quân after one segment was generated).
- Render with concurrency 1 from the start, and run check.py on the first full render, not the last.
