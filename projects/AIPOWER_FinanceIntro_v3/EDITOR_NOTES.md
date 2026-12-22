# Editor's notes: AIPOWER Finance v3 (new edit)

## Round 10: the four service names stay on screen (22/12)

- **Reported by the user:** from 0:15 to 0:20 the camera sank to the platform card and the numbers and names of all four pillars slid under the header.
- **Now one pull-out** replaces the pan, the dip and the second pull-out. The first card's left edge and the cards' top edge are pinned to the frame, so every name stays readable from the moment its card stands until the cut.
- The cards no longer turn see-through while the platform lights up. Icons land before their card, so they never cross its words. The whoosh of the removed camera move is gone too.

## Round 9: the client logos close the film (22/12)

- **Moved by the user** from 0:57 to the closing segment. Order now: logo and three values (1:52) → client wall with its line (1:57) → CTA (2:03). The film length is unchanged, 2:10.
- **The logos stay to the last frame:** when the CTA starts, the whole wall sinks to the lower half, the light drains out from the top, and the brand logo and button land above it.
- Row 14 has its soft wipe back, since the wall no longer follows it. The cursor no longer covers the button label.

## Round 8: four pillars, one platform (script request 22/12, second file)

- **Row 4 replaced** (marked "Cảnh chỉnh sửa", 0:14–0:19 in the file; `research/script_change_2026-12-22b.json`). The old line ("…dịch vụ kế toán kết hợp AI, công nghệ và chuyên gia tài chính") is gone; the new one does the same job, and replacing problem 1 instead would have broken the numbered problems. The scene runs 0:10.6–0:21.4: the new line alone is 9.7 s of speech, so it cannot fit five seconds.
- **Picture:** the logo forms over the user's consulting footage; its four icons fly into four pillars that stand up left to right; light runs down the lines into the platform, whose three modules light as the VO names them; the camera pulls out to the whole diagram. Content is the user's diagram, without its English sublines.
- **Ground:** first built on brand blue; the user asked for their footage instead (`meeting_top`, seen sharp only here). The platform card was a flat blue; the user found it basic, so it is now slightly transparent blue glass over the footage.
- **Fixed on the way:** `Bg` let the footage slide past its own edge in long scenes: a dark strip up to 35 px wide on the right edge of rows 3, 14 and 20, shipped in v3.4. The scale now grows with the slide.

## Round 7: the client wall (script request 22/12)

- **New row between rows 14 and 15** (id 27, asked for at 0:52–0:58, moved to the end in round 9; `research/script_change_2026-12-22.json`). New VO clip, same voice and speed. The film was 2:05 with it; round 8 makes it 2:10.
- **Picture:** a light sweep opens the scene (new transition kind, used once); 14 logos cut from the customer slide (`tools/cut_clients.py`) light up one by one on equal tiles, 5–4–5, while the camera pulls back. Accounting clients fill the left of every row, CFO clients the right, so each group steps forward when the VO names its service.
- Row 14 now enters on a rack focus instead of the soft wipe, so two wipes do not follow each other.
- **Beat grid:** section turns are locked to the 120 BPM grid (`LOCK` in `tools/build_timeline.mjs`; pauses moved by at most 0.27 s). Before, three hand-overs in the second half restarted the music 67, 100 and 233 ms off the beat.
- **Your call:** the slide lists AIPOWER itself as a CFO client; it is shown as given.

## Round 6: a brighter, faster score (22/12)

You found the score basic. Rewritten (`tools/compose_score.py`), same key family so the SFX still sit in tune:
- **120 BPM** (was 100); loops start on the major (A – E – F#m – D, F#m – D – A – E) instead of the minor.
- **A hook:** one syncopated figure per chord on the 16th grid, bright pluck with a dotted-8th echo; full in the logo, lift and close, sparser under the early answers so the VO stays clear.
- **Bounce:** 8th-note octave bass, off-beat chord stabs, claps on 2 and 4, off-beat hats; four-on-the-floor and a 16th shaker from the middle on, open hats in the lift and close; stronger sidechain pump.
- **No dead air:** the hook and the four problems keep a low, filtered pulse instead of dropping to a drone.
- Still ducked under the VO, 13 dB under the speech; length unchanged (1:58), only the music's tempo is faster.
- **Delivery:** −14.2 LUFS, −2.2 dBTP. The denser mix made ffmpeg's AAC encoder throw a single-sample spike (+1.8 dBTP at 22.17 s, input there 0.57); its perceptual-noise substitution was the cause, now off (`-aac_pns 0`), and the finish step re-checks true peak after encoding.

## Round 5: script change request (21/12)

The request covers two rows; everything else stands (`research/script_change_2026-12-21.json`).

- **Row 9:** VO "Trao đổi trực tiếp với trợ lý AI như với một CFO." (new clip, same voice and speed). The typed question is now "Cần tối ưu chi phí nào để cải thiện lợi nhuận?"; the answer card shows the AI's analysis (typed) and two suggested actions, boxed with the R3 selection box. On-screen text: "Trợ lý AI – hỗ trợ ra quyết định". The row got 0.8 s more breathing room so the answer can be read.
- **Row 30 (id 36):** VO "AIPOWER Finance – Kiểm soát rủi ro. Làm chủ tài chính. Tự tin tăng trưởng." Under the logo "Kiến tạo niềm tin tài chính"; the three values drop in on their words (measured pauses), the latest brightest. The CTA's subline follows ("Kiến tạo niềm tin tài chính").
- Same motion and design language as before; length 1:58.4.

## Round 4: script v2 (1:58)

- **Content follows the new script; the motion and design stay as they were** (your instruction): the script's "Gợi ý dựng" column is not applied.
- **Structure:** 31 rows. The problem-5 block (old rows 27–32: CFO need, expert roles, disciplines, AI drafts, sign-off, decisions) is gone; the close follows row 26. Rows keep their old ids in code, so script rows 27–31 are ids 33–37.
- **Voice:** all 28 clips regenerated with HN – Minh Quân at Vbee speed 1.1; the pauses between lines are kept (slightly widened at section turns) so the film lands at 1:58.7 against the script's 1:58.
- **On-screen text** matches the script's new "Text trên màn hình" column, in the film's sentence case: "Dự báo dòng tiền", "Tự động thu thập chứng từ", "Tự động đối chiếu", "Theo dõi hạn và công việc", "sai số và bảo mật".
- **Retimed to the faster VO:** pills, verdicts, alerts, process nodes and the three-roles phrases sit on their words again; morphs that would have run past a shorter row land earlier. The score is recomposed on the new cuts.


**Pre-flight:** piece = SaaS/fintech explainer · viewer = Vietnamese SME owner, sound on · locked = script VO, on-screen text per row, logo, product screens · voice anchor = the motion measured from your 3 reference videos · pass = full.

**The idea:** every claim in the VO shows up as a figure on a real screen of the product, so the film reads as evidence, not decoration.

**Feeling beats:** the opening question (words drop out of blur over the footage on the floor), "64 % tiền trên sổ" (the one number that hurts), and the close over the wall of screens.

## How this differs from v2

| v2 (backup) | v3 |
|---|---|
| Text-left / screenshot-right template, kickers | One centred idea per screen, one hero object |
| Blade wipes on the logo slash, outlined numerals | Measured R3 card land, R1 pill shift, R2 caret pan, R3 grid drift |
| Navy duotone footage, full-bleed | Footage in rounded player cards with a typed caption |
| Data widgets added in round 4 | Every widget built from the product screen's own figures from the start |

## Round 2 (your review of v3): smoother, less repetition, footage grounds

- **Stiff / rough motion.** Causes found: hard cuts between almost every scene; pills and chips popping from 70 % scale in 6 f; card → pill morphs over 8–9 f; a card stack that jumped one step at a time. Now: every join overlaps (the outgoing scene keeps playing under the incoming one for 14–20 f) with 10 transition kinds, whips carry a directional blur sized by their speed; entrances rise out of blur on a gentle spring (86 → 100 %, 12 f fades); morphs take 14 f each with a symmetric ease; the stack eases back continuously.
- **Repeated motion.** The pill-row + bracket ran 8 times, card → pill morph 4, player card 8, floor dolly 3, and every title dropped the same way. Now no mechanism is used more than twice (table in `research/v3-plan.md`), the five problems each have their own device (digit scramble, split screen, scatter, alert stack, empty seat), and titles use 8 entrances (drop, rise, cascade, track, wipe, scramble, split, glitch).
- **1:00 (row 16).** The folder was a blank white square and the upload panel grew over the sentence. Now the folder is the 3D icon from your library, the click lifts the sentence to the top first, and the panel grows out of the folder below it, beside cs-08.
- **1:04 (row 17).** File tiles were tiny with text spilling out of the PDF/XML badges, and they faded instead of going anywhere. Now tiles are one size (3D file icon, type + number), they fly in and orbit the robot, are taken in one by one (its counter climbs to 34), and stream into ktt-05 ("34 file → 55 chứng từ").
- **White grounds.** 27 of 33 scenes now stand on your footage or photos (dimmed, frosted or full); white remains only for the logo, the archive drum and the three-roles line, dark for the lock, the process line and the closing wall.
- **3D icons** from `icon tổng hợp/icon 3d` (folder, file, chart, bulb, calendar, lock, notebook, chat) are used as focal objects only, in 6 scenes.

## Round 3: the score

The stock ambient bed is gone; the motion SFX are unchanged. In its place an original score, synthesised in code (`tools/compose_score.py`, no samples):

- **Key and tempo:** A major for the answers, F# minor for the hook and the problems, because the tonal SFX already sit in A major (chime E/G#, confirm D/A, select A, pops C#/D). 100 BPM.
- **Scored to the cut:** each section starts on its scene's first frame. Hook: low drone + heartbeat, riser into the logo. Logo: open Dmaj9 → E with a bright 16th sparkle. Each problem drops to a drone with a faint C#/D shimmer (the cut's impact SFX carries the hit, the music adds none). Answers: pad, plucked arpeggio, sub bass, then soft kick, hats and snaps as the film builds. Rows 34–35 lift into the brand close with a reverse swell; the outro resolves Dmaj9 → E → A and thins out under the CTA.
- **Under the voice:** ducked 7 dB wherever the VO speaks (120 ms look-ahead), sitting 13 dB under the speech; it rises in the pauses. The old bed sat only ~4 dB under the whole mix.
- **Delivery:** −14.2 LUFS, −1.4 dBTP (the limiter now reacts in 1 ms; the score's hats and kicks have a 1 ms onset so the AAC cannot overshoot).

## Motion transferred from the references

Measured with `motion-transfer` (`transfer.py analyze`, ROI + camera tracks, spring/bezier fits); specs in `research/.reanimate/`. Cloned rows keep the measured values:

- **R3 card land:** spring d16 k131, rises 386 px, rotation 6.4° → 0 (d10.8 k102). Every player card and product card.
- **R1 pill shift:** the hero pill counts up centred, then moves X over 21 f and shrinks to 0.66 over 20 f while siblings spawn; a bracket joins them into a total (rows 2, 4, 13, 20, 28, 33).
- **R1 floor dolly:** screen on a tilted floor, scale 1 → 0.5 (spring d21.5 k89.6), then stands up frontal (rows 1, 6, 11).
- **R2 caret pan:** the camera follows the typing caret, X −1154 px over 59 f (rows 9, 29); R2 sparkle wipe at the AI turns (rows 4, 9, 18, 30); R2 icon inside a sentence that becomes the panel (row 16).
- **R3 hero word:** scale 0.69 → 1 over 15 f out of blur, recedes as the next phrase grows (titles, row 34 cycle); R3 card → pill morph with label roll (rows 12, 18, 23, 31); R3 grid drift on the walls (rows 19, 36).
- **R1 mosaic → lock** (row 26).
- **Addition (not in the references):** a 0.4 %/s camera push across every scene. Without it, 7 rows (4, 7, 11, 20, 25, 34, 36) froze for 1–1.5 s after their widget settled while the VO finished; the push keeps those holds alive without new motion.

## Data on screen (demo figures, consistent with the screenshots)

Added in round 2: profit +486 tr vs bank balance 486 → 12 tr (problem 2) · unresolved papers with status (problem 3) · freed capital 0,6 tỷ = −0,4 kho −0,2 trả trước, turnover 62 → 48 days · CFO hire ~60–80 tr/tháng (problem 5).


Health score 42/100 · 360° ring of six scores (avg 3,2/5) · Doanh thu tháng 11: 1.542,9 triệu, +5,1 % · 13 weekly cash bars, lowest 3,91 tỷ vs 2,29 floor · runway ~4 tháng, safe to 28/02/2027 · 2,96 tỷ held = 1,16 kho + 1,80 trả trước → 64 % · 34 file → 55 chứng từ · Nợ 11213 / Có 131111 · 9.720.000 · month progress 96 % · mismatch 11.126.569 ₫ · tax deadline 21/12/2026, 5 days · four real circulars (ktt-17) · access log (ktt-19) · 76/242 cells, 8 checks · four nd-07 options with status.

## Flagged, not fixed (your call)

1. **Voice:** Anh Tú Pro hit `VOICE_TRIAL_LIMIT` on this Vbee account; the VO is **HN – Minh Quân** throughout (same as v2). Upgrade the plan and the 34 clips can be regenerated; the timeline rebuilds from the new durations.
2. **Pronunciation:** check how "AI" and "CFO" are read.
3. **CTA contact:** no hotline/website in the repo, so the button reads "Đăng ký tư vấn ngay" only.
4. **Figures are demo data.** Swap them in the scene files before any public use.

## Not done

- `transfer.py verify` was not run against the final render (the build is mixed fidelity: measured curves applied to new layouts, not a pixel clone).
- No `motion_plan.json` / `foundation_mix_lint` gate files.
