# How your AE curriculum is applied (v2)

**Source:** your structure notes (`ae-motion-studio/references/user-attachment.txt`) and the merged atlas (`sfc-studio-ae-motion-master`: `ae-knowledge-atlas`, `graph-editor.md`, `creative-thinking.md`, `recipes.md`, crosswalk R1–R15).
**Proof:** the counts in the last column come from `ae/mock_ae_test.mjs`, which asserts them on every regenerate. Screen behaviour was checked on preview stills.

## Graph Editor and keyframes

| Your concept | Applied as | Where | Evidence |
|---|---|---|---|
| Influence profile **Explosive Out 15/85** (entrance, reveal) | `PUNCHY_ENTER_15_85` (crosswalk R3 alias) | S01 hero growth, card landings (Y axis), fan rises, S09 level cards, data bars | token in `timeline/lib.mjs` |
| **Symmetric Snappy 75/75** (UI, transitions) | `PRO_STANDARD_75_75` | card → pill, pill → player, tile → widget, S10 re-sort, S04 stack push | — |
| **Slow Build 80/15** (exit, impact) | `FAST_EXIT_80_20` on every exit; the exact 80/15 profile on the lagging X axis of the card toss | all text and card exits | 0 exits left on the old accelerate curve |
| **Heavy Snap 90/90** (beat sync, HUD) | `EXTREME_SNAP_90_90`, never shorter than 9 f (atlas failure: "teleport") | S04 selection box steps, S09 Xanh/Vàng/Đỏ pulses | — |
| **Default Ease 33/33** | Not on primary motion (R1); ambient drift keeps a named sine | — | — |
| **Property routing**: Value Graph for separated Position | Position **Separate Dimensions** on every designed diagonal (R2); straight moves keep spatial Position | card landings and tosses, S09 gather, S05/S09 fans | 18 separated-axis moves |
| **Momentum preservation**: raised middle key, speed > 0, continuous handles | `through()` gives each segment its own KeyframeEase so the middle key keeps moving | S08 needle sweeps through "Trung bình" and settles in "Cao" | 1 continuous key |
| **Dimensional offset**: asymmetric X/Y influence, frame staggering between axes | Y leads on 15/85, X follows 2 f later on 20/80 → curved arrivals; on the fans X starts spreading before Y finishes rising, so nothing stops mid-move | S04–S08 cards, S05/S09 fans, S09 gather | — |
| Hold interpolation, motion blur | HOLD keys where a value jumps: caret, selection steps. Motion blur on moving groups | S02, S04, all scenes | — |

## Text

| Your concept | Applied as | Evidence |
|---|---|---|
| **Range Selector**: Amount, Based On, Units Index, Start/End | Native Range Selectors carry every exit, every coloured word range (Units Index, Based On Words) and every single-unit reveal. Amount is keyed with the profile token, so a designer can retime it in the Graph Editor. | 178 range selectors, 166 with keyed Amount |
| **Expression Selector**: Based On, textIndex | Kept only for seeded multi-unit staggers (`VAR-` variance a Range Selector cannot express) | — |
| Animator properties: Position, Opacity, Blur, Fill Color | One animator per job: reveal, exit, accent | — |
| Recipe 1: one text layer + word animator | Lines that do not re-centre are one editable text layer; per-word layers stay only where the line re-centres (reference C) | 777 → 684 layers |
| Creative thinking §2: roles (headline, label, data) | S03 row labels rise on 20/80; the headline slides in | ME-03 warning cleared |
| §8 Vietnamese glyph test | `tools/glyph_check.mjs`: every on-screen glyph and your test sample, in all 5 weights | 267 layers, 0 missing |

## Shapes, colour, structure

| Your concept | Applied as | Evidence |
|---|---|---|
| Trim Paths | Ring timer, ticks, gauge arcs, focus rings, logo trace | — |
| Dashes & Gap, Round caps | S12 cell grid (bowed lines, research C), caps on strokes | — |
| Recipe 2: logo reveal with Trim Paths, original kept intact | S13: the outline traces, then the untouched filled logo takes over | — |
| Recipe 5 / R11: bars grow from their baseline anchor | S03 compliance bar and S11 progress bar scale X from 0 at their left edge | — |
| Recipe 8 + creative thinking §7: colour roles | `CTRL_Palette` comp with one Color Control per role (background, surface, primaryText, accent, warning, positive …). Static shape colours follow it by expression; state changes stay keyed. | 286 linked colours |
| §6 colour motion | State tints (mint → orange, white → brand) chosen so the RGB midpoint stays light, never grey | stills S01, S13 |
| Crosswalk §5 naming | `TXT_` `SHP_` `GRP_` `IMG_` `BG_` `LOGO_` `FX_` `TRN_` `AUD_`, comps `SCENE_nn_…`, markers `Bnn · VO …` | `timeline/build.mjs` |
| Transform hierarchy, null controllers | `GRP_` nulls carry groups; S04 pushes into the stack through a null rig | — |

## Rhythm and review (creative thinking §1, §9)

| Check | Before | After |
|---|---|---|
| S01 hero reading hold | 12 f (0.4 s) | 28 f (0.9 s), lands on "nhưng rủi ro" |
| S02 headline | Never settled before its exit | Frames the list from f2, held 3.6 s |
| S10 title, S12 footer, S13 subline | 6–17 f holds | ≥ 26 f |
| Verb per beat (appear, guide, compare, group, grow, transform, emphasize) | — | Recorded per scene in `motion_plan.json` |

## Not used, and why

| Item | Reason |
|---|---|
| Camera orbit (recipe 9) | No beat needs it |
| Puppet, IK | No beat needs it |
| Particles | No beat needs it |
| Track mattes (recipe 3) | Transitions are match cuts on the area of interest (S10 → S11 → S12) or the references' light flash |
| Audio-driven motion (recipe 7) | No VO yet. When it arrives, the S11 voice bars should take Convert Audio to Keyframes instead of their seeded placeholder. |
| Anchor Point Grouping, per-character 3D | No unit scales or rotates |
