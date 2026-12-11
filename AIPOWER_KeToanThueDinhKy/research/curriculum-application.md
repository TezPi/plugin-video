# How your AE curriculum is applied (v2)

**Sources:**
- Your structure notes: `ae-motion-studio/references/user-attachment.txt`.
- `graph-editor.md`, `creative-thinking.md` and `recipes.md` in the same plugin.
- The SFT Super Motion Studio V2 layers.

**Evidence:**
- Counts come from `ae/mock_ae_test.mjs`, which runs the generated AE script end to end.
- Screen behaviour was checked on 1080p stills and the preview.

## Graph Editor and keyframes

| Your concept | Applied as | Where |
|---|---|---|
| **Explosive Out 15/85** (entrance/reveal) | `EXPLOSIVE_OUT_15_85` → KeyframeEase out 15 % / in 85 % | Card and page entrances, bars from the baseline, trim-path draws, title words of the services |
| **Symmetric Snappy 75/75** (UI, transitions) | `SYM_SNAPPY_75_75` | Pill and field morphs, period switch T10→T11, scanner travel, camera dolly/push, counters (monotone) |
| **Slow Build 80/15** (exit, impact) | `SLOW_BUILD_80_15` on every exit, the canvas scroll-out and the push-through into the "o" | Exits are 30–50 % shorter than entrances |
| **Heavy Snap 90/90** (beat sync, HUD) | `HEAVY_SNAP_90_90`, never shorter than 12 f | S01 whip pans, the ledger row that falls out of sync, typed characters |
| Default Ease 33/33 | **Not used** on any authored move (DS-1) | — |
| **Property routing**: Value Graph for Separated Position | Position is **Separate Dimensions on every layer**: X and Y each carry their own curve | Every layer in the AE build |
| **Dimensional offset** (asymmetric X/Y, frame stagger between axes) | X on `ARC_X` (0.47/0.745), Y on `ARC_Y` (0.39/0.565) → curved paths without spatial tangents. Logo pieces: Y starts 1 f after X along the 62.4° diagonal | Agent node S03, figure chips S06, logo assembly S03/S10 |
| **Momentum preservation** (raised middle key, speed > 0) | The gauge needle and value arc pass the target with speed (+3.5 %), then settle on a sine (no stop at the middle key) | S02 gauge, S03 mini-gauge |
| Overshoot on the Value Graph | Measured ref A spring (d16 k140) approximated by a raised middle key on Y and scale; overshoot only on scale, never on opacity or data | Card landings, the call window |
| Hold interpolation | HOLD keys where a value jumps: caret, flicker of risk marks, sampled voice level | S01, S02, S04, S09 |
| Explicit speed and influence | Node turns each cubic-bezier into `KeyframeEase(speed, influence)` per dimension; the runtime reads the property's own ease-array length | 1,299 keys, 0 default eases |

## Text

| Your concept | Applied as | Count |
|---|---|---|
| **Expression Selector** (Based On, textIndex) | Word and character reveals: per-unit start frames `S=[…]` (seeded 2–4 f gaps), the measured ref-A curve solved in the expression | 35 |
| **Range Selector** (Units Index, Based On Words, Start/End, Amount) | Accent words ("áp lực", "AIPOWER Finance") and colour shifts, with Amount keyed | 5 |
| Animator properties | Position, Scale, Opacity, Blur, Tracking (char tracking-in) and Fill Color, one animator per job | — |
| **Anchor Point Grouping** | Word for word reveals, Character for character reveals | All reveals |
| **Source Text** | Live counters as Source Text expressions with Vietnamese number format (dot thousands, comma decimals) | 25 counters |
| Text stroke | Outlined giant numerals 01–04 (stroke only) | S04–S07 |
| Masks on text | Digits roll inside a mask | — |

## Shapes, paths, structure

| Your concept | Applied as |
|---|---|
| **Trim Paths** (Start/End/Offset) | Check marks drawn, risk rings, dashed "missing" boxes, gauge arcs, donut segments (each with its own start), the growth line, grid floor lines. 111 trims in total. |
| **Repeater** (copies, rotation, position) | Gauge ticks (49 + 7 major), the 30-minute ring (30 ticks), month grids. 5 repeaters, one shape layer each. |
| **Dashes & Gap**, round caps | Dashed problem boxes, chart gridlines, the trend line |
| Parametric paths | Rect/Ellipse with keyed Size for the pill/field morphs. Bars grow from their baseline anchor (recipe 5). |
| Bezier paths | The logo mark rebuilt as 4 vector polygons + ring from `LOGO_Main_AIPOWER_FINANCE.svg` (recipe 2: the original stays intact) |
| **Transform hierarchy, null controllers** | `GRP_` nulls carry groups. Their opacity and blur pass to children through `SFT Group Opacity/Blur` sliders (AE parents don't pass opacity). |
| **3D workspace & camera** | 3D planes (rotation Y on group nulls, Z depth for the S01 fragments) with `CAM_Main` (zoom 2400) matching the preview perspective. 6 cameras. |
| **Track matte** | CTA sheen on an alpha matte (copy of the pill directly above) |
| **Adjustment layer** | S01 depth of field and whip blur: one adjustment layer with a keyed Gaussian Blur over the camera world |
| Masks | Wordmark revealed along the logo's 62.4° slant: Mask Path expression driven by a `SFT Reveal` slider |

## Colour (creative thinking §6–§8, recipe 8)

- **Roles from the brand only:** background, surface, ink, ink2/3, line, brand #253F9E, brandHi, brandMid, brandSoft (tints and shades of the logo hue).
- **`CTRL_Palette` comp:** one Color Control per role. Static fills matching a role are linked by expression, so changing a role recolours the film.
- **State changes cross-fade** two fills (hollow → solid) instead of interpolating RGB, so the colour never passes through grey.
- **Risk vs resolved is told by shape**, not red/green (§7: never rely on colour alone).

## Time, audio, data

| Your concept | Applied as |
|---|---|
| **Audio-driven motion** (recipe 7) | `CTRL_Voice` slider = RMS of VO 09 per frame, normalised, fast attack / slow release, clamped. 9 voice bars read it with per-bar lag via `valueAtTime`. |
| **Data-driven animation** | The timeline is data (`timeline/timeline.json`). The AE script is generated from it, so preview and AE stay one function of one IR. |
| §8 Vietnamese glyph test | Every string is measured with HarfBuzz on Be Vietnam Pro. The DOM matched within 1 px; diacritics checked on 1080p stills. |

## Not used, and why

| Item | Reason |
|---|---|
| Puppet, IK, particles, displacement | No beat needs them |
| Time remapping / speed ramp | No footage in this piece |
| Expression `wiggle()` | Variance is seeded (`VAR-`) so renders stay a pure function of time |
