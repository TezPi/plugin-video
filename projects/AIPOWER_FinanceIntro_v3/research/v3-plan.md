# v3 plan: a new film built from the three references' measured motion

v2 is kept as the backup/demo. v3 shares the VO, the script and the source media, nothing of v2's edit style: no split "text left / screenshot right" template, no kickers, no outlined numerals with blade wipes, no navy duotone, no floaters.

## Look (taken from the references, not from v2)

- **Keynote staging (R3):** one idea per screen, centred, a single hero object; big sentence-case words; light grey ground `#EEF0F4` for answers, near-black `#0B0C10` for problems (R3 itself alternates).
- **Live UI widgets (R1):** pills with a ring progress and a counter, spawning siblings, a bracket that joins them into a total. Every widget carries data: demo figures taken from (or consistent with) the product screens in the same row. No blank bars anywhere.
- **Product screens as objects (R2/R3):** screenshots arrive as cards (R3 card land), sit on a tilted floor (R1 dolly), or tile into a wall (R3 grid push); the camera then lifts one element out as a live widget.
- **Colour:** neutrals + logo blue `#253F9E`; one "resolved" mint `#1FBF8F` used only for done/OK pills (R3's "Yes" pill). Nothing else.
- **Footage:** played inside rounded video cards (R3 player card), never full-bleed.

## Measured tokens (research/.reanimate/*/spec.md)

| Token | Source window | Values @1920×1080, 30 fps |
|---|---|---|
| `CARD_LAND` | R3 2.4–3.7 s | spring d16 k131; Y +386 px; rotate 6.4°→0 spring d10.8 k102; opacity expo-out ~30 f |
| `PILL_SHIFT` | R1 2.95–3.7 s | X −462 px, 21 f, `(0.645,0.312,0.057,0.971)`; scale 1→0.66, 20 f, `(0.601,0.131,0.197,0.871)` |
| `FLOOR_DOLLY` | R1 0–1.2 s | scale 1→0.5 spring d21.5 k89.6; Y −216 px |
| `CARET_PAN` | R2 10–12 s | X −1154 px, 59 f, `(0.521,0.233,0.644,1.035)` |
| `GRID_DRIFT` | R3 28.9–31.6 s | Y +436 px, 25 f, `(0.212,0.788,0.835,0.954)`; then X +594 px, 52 f, `(0.615,0.16,0.22,0.85)` |
| `HERO_WORD` | R3 0.3–1.4 s (prior clean measurement) | scale 0.69→1, 15 f, `(0.114,0.564,0.342,0.938)`; opacity 11 f |
| Read from sheets | R1 pill count ~18 f, bracket ~8 f, mosaic ~6 f; R2 typing ~2.3 f/char, sparkle wipe ~10 f; R3 card→pill morph ~12 f, label roll ~6 f | — |

## Row → mechanism → ground (v3.2: script v2 drops rows 27–32; ids 33–37 are script rows 27–31) (v3.1, after review: no mechanism more than twice, footage instead of flat white)

| Row | Ground | Mechanism | Title |
|---|---|---|---|
| 1 | crypto_desk, dark | footage on a tilted floor, `FLOOR_DOLLY` (1/2) | R3 drop |
| 2–3 | desk photo → market_screens, dark | R1 pill row + bracket into the score 42/100 (only use) | — |
| 4 | meeting_top, full | logo forms; its icons fly into four pillars standing up left to right; one pull-out while they stand, all four names stay in frame; light runs down into the platform | rise, track |
| 5 P1 | laptop_calc, full | title made of digits that resolve into words | scramble |
| 6–7 | fin_reports, frost | nd-01 on the floor (2/2) → 360° ring → ring steps left, verdict bar fills 2/2/2 | rise → track |
| 8 | man_calc, dark | the action unfolds from a rule into a card; nd-07 behind | — |
| 9 | laptop_calc, frost | giant typed question, `CARET_PAN` (1/2) → shrinks into cs-06's field | typed |
| 10 P2 | paper_charts, split | split screen; profit counts up, the bank balance drains 486 → 12 tr | split |
| 11–12 | charts_top, dark | nd-03 card, camera dives into its chart, chart goes live; runway card → pill morph (1/2) | cascade → track |
| 13 | market_screens, dark | one bar of held capital splits into stock and prepayments; nd-04 beside | R3 drop |
| 14 | man_calc, full | glass panel slides in: 0,6 tỷ can be freed | rise |
| 15 P3 | binders, full | unresolved papers scatter out of the centre | R3 drop |
| 16 | desk photo, frost | 3D folder inside the sentence; click lifts the sentence; upload panel grows out of the folder; cs-08 beside | R3 drop |
| 17 | binders, dark | files fly into orbit round the robot, get taken in one by one, stream into ktt-05 | track |
| 18 | crypto_desk, dark | scan line reads ktt-07; entry lines fly into the journal card; accountant's stamp | cascade |
| 19 | light | search types the month; archive drum spins and stops on 11/2026; ktt-16 wipes open | rise |
| 20 | fin_reports, dark | cs-05 beside a checklist whose rings fill 34/34, 51/55, 2/2 → 96 % | R3 drop |
| 21 P4 | market_screens, dark | error notifications stack in from the right | glitch |
| 22 | paper_charts, dark | reconciliation rows resolve, results flip in, R3 selection box | wipe |
| 23 | man_calc, frost | 3D calendar; odometer rolls 30 → 5 days; ktt-12 + checklist ticks itself | track |
| 24 | charts_top, frost | ktt-13 list row grows into the monthly report (tile → widget) | rise |
| 25 | desk photo, dark | circulars land and stack, the stack eases back | cascade |
| 26 | dark | user icon breaks into pixels, resolves as the 3D lock; roles; log types | R3 drop |
| 27 P5 | dark + meeting_top frame | tall footage frame wipes down; the CFO seat is drawn empty | cascade |
| 28 | man_calc, dark | KTT and CFO cards flip in on the VO; cfo-01 rises | wipe |
| 29 | fin_reports, full | typed line over the footage, `CARET_PAN` (2/2) | typed |
| 30 | charts_top, dark | cfo-02 / cfo-04 on tilted planes; counters | rise |
| 31 | paper_charts, frost | draft card → sign-off pill (2/2), signature | track |
| 32 | meeting_top, dark | nd-07's four options fan out of one stack | wipe |
| 33 | dark | one glowing line runs through four nodes, each lights with its 3D icon on the VO | R3 drop |
| 34 | light | R3 phrase cycle settling into one line | R3 drop |
| 35 | charts_top, full | growth stroke draws across the footage | wipe |
| 36–37 | dark | wall of all screens, `GRID_DRIFT`; claim; CTA | R3 drop |
| 27 + 37 (clients, CTA) | meeting_top frost, blue-white; then the dim screen wall | light sweep in; 14 equal logo tiles light in turn as the camera pulls back; service groups step forward on their words; the wall sinks under the logo and CTA and stays | wipe |

Joins: 10 transition kinds (rack, sparkle, iris, rise, whip L/R/U with velocity-sized directional blur, zoom, pull, soft wipe), about 3 each, never the same twice in a row; hard cuts only into problems 1, 2 and 5. The outgoing scene runs under the incoming one for 14–20 f.
