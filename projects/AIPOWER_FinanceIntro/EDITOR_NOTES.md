# Editor's notes: AIPOWER Finance, giới thiệu hệ thống (2:32)

**Pre-flight:** piece = SaaS/fintech explainer · viewer = Vietnamese SME owner, sound on, desktop/social · locked = script VO wording, on-screen text per row, logo, product screenshots · scope = build · voice anchor = your three reference videos + AE curriculum easing profiles · pass = mixed.

**The idea:** five familiar finance headaches, each answered by one real screen of the product, adding up to one connected system where AI does the work, accountants check and experts sign.

**Feeling beats:** the hook question ("LÀM CHỦ", the only cyan word in the opening) and the brand claim over the wall of screens (row 36), which gets the quietest motion and the longest hold.

## What changed in this version (after your review)

You said v1 overused colour. v1 had five per-problem accents, rainbow tiles, warm gradients, multicolour confetti and an RGB mosaic. Now:

- **60/30/10:** neutral ground · logo navy and its tints · **one** cyan accent, only on the focus of each frame (hero word, AI moments, the unresolved mark, the newest problem chip).
- **Footage graded to a navy duotone**, so red/green trading screens and yellow charts no longer fight the brand.
- **Shape still varies** (rings, pills, sparkles, hexagon shield, folders, stairs, org chart, calendar grid, signature stroke), colour doesn't.
- **No empty frames on transitions:** content now lands while the blade/iris/sheet opens (picture leads the VO by the transition lead, ≤ 10 f).

## Round 3 fixes (text overlap, highlight boxes)

- **Overlapping text:** titles were set at 1.04–1.08 line height, so Vietnamese stacked marks (dot below on Ậ/Ệ, accents on Ứ/Ấ) collided between lines. All titles now use 1.22–1.24, and the rising-title mask has room above and below the glyphs. Row 5's title moved to two lines (it ran into the digit rain), and row 30's sparkle now sits beside "AI" instead of orbiting over the letters. The faint decorative shapes are confined to the frame margins.
- **Highlight boxes:** every box was re-measured on the screenshots at 1:1, and several were off target (row 30's box pointed at empty space; rows 19, 23 and 25 were offset). The card camera now frames whatever is highlighted with a margin, zooming out if a box is wider than the view, so no box can sit outside its card. A box can also exit, so an old box no longer holds the camera.
- **cs-05:** the leftover red callout trace beside the first tab is painted out.
- **Icons in rings:** rings were placed by guessed offsets, and their drawing box (stroke + tick room) is larger than 2r, so icons sat 11-19 px off centre and the row 34 rings did not share a centre. `Ring` now takes its true centre (`at`), and every ring/icon pair uses it. The CTA click pulse was also re-centred on the button, and the lock on the row 26 hexagon.

## Structure (VO-driven)

| Rows | Time | World | Mechanism (from the references, transformed) |
|---|---|---|---|
| 1 | 0:00 | dark, crypto footage | words drop from blur (R3), selection box with handles on "LÀM CHỦ" |
| 2–3 | 0:04 | dark, desk photo → market screens | problems pile up as pills; the newest takes the accent; the list collapses to a point |
| 4 | 0:11 | bright | sparkle iris (AI enters, R2); logo assembles along its own 62.4° slash; tiles orbit; "Chuyên gia – Công nghệ – AI" lights as the VO names each |
| 5, 10, 15, 21, 27 | | dark | problem card: blade wipe on the logo slash, outlined numeral drawn by trim path, title rises from a mask, one motif each (digit rain, draining coin, scattered documents, error toasts, empty seat in an org chart) |
| 6–9 | 0:20 | bright | tilted-floor card (R1), 360° ring, figure → plain-words roll (R3 label roll), radar highlights, bracket joining three duties (R1), typed AI question (R2) |
| 11–14 | 0:40 | bright | forecast playhead scanning the cash chart, weekly grid, capital locked in two containers, working-capital loop |
| 16–20 | 1:00 | bright | inline icon in the title + cursor + files arcing into an upload tray (R2), robot on a flow path, AI scan line, folders fan and file away, 4-stage progress track |
| 22–26 | 1:24 | bright (mirrored layout) | two ledgers zip together and flag the mismatch, timer card → pill morph (R3), list row → full report + review stamp, weekday strip, shield between roles and activity log |
| 28–32 | 1:48 | bright, depth stack | KTT/CFO badges, four disciplines arc into one line over footage, chat and data cards trade depth, signature drawn as one stroke, rising stair |
| 33–35 | 2:08 | bright → footage | one process line wakes four nodes, three concentric rings of responsibility, growth stroke on the logo diagonal |
| 36–37 | 2:20 | brand navy | wall of all 21 screens pulls back (R3), claim, logo carries over (no rebuild) into the CTA |

Easing is named per role: entrances Explosive Out 15/85 (`E.punchy`) or `EXPO_OUT`, UI morphs and camera moves Symmetric Snappy 75/75, exits Slow Build 80/15, the hero word on the measured R3 curve; springs SAAS_CARD / CRITICALLY_DAMPED / HEAVY_CINEMATIC. Staggers are seeded 2–4 f (no single interval). No linear or default ease on authored motion.

## Flagged, not fixed (your call)

1. **Voice:** "Anh Tú Pro (Beta)" refused after 2 clips with `VOICE_TRIAL_LIMIT` on this Vbee account, so the whole VO uses your fallback **HN – Minh Quân** (one voice throughout; the 2 Anh Tú test clips are not used). Upgrade the plan and I can regenerate all 34 clips in Anh Tú; the timeline rebuilds from the new durations.
2. **Pronunciation:** the brand is written "AI Power Finance" for TTS (as in the previous project). Please listen to how "AI" and "CFO" are read.
3. **CTA contact:** the script asks for official contact info; none exists in the repo, so the CTA shows only "ĐĂNG KÝ TƯ VẤN NGAY". Send the hotline / website and it goes under the button.
4. **Length:** 2:32.6 against the script's 2:30 (VO speech alone is 2:13; the rest is breathing room at section turns). Tightening the section gaps can save ~2 s.
5. **Row 21** ("Hình ảnh Báo cáo lỗi"): no file was provided, so the error report is built in code.
6. **Screenshots:** the red numbered documentation callouts on 8 screens were painted out.

## Not done

- The plugin's `motion_plan.json` and `foundation_mix_lint` gates were not produced for this build.
- No After Effects project (you asked for 100 % code).
