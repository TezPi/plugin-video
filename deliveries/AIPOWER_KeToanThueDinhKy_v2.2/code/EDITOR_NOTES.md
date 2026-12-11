# Editor's notes: AIPOWER Finance, Kế toán thuế định kỳ (74 s), v2

## Pre-flight

| Field | Value |
|---|---|
| Piece | B2B finance explainer, VO-led, 16:9 1920×1080, 30 fps |
| Viewer | Owners, chief accountants and finance leads of Vietnamese SMEs, on web, social and pitch screens, with sound |
| Locked | VO wording, the script's on-screen copy, the AIPOWER Finance logo (mark rebuilt from the SVG, wordmark untouched), "30 phút miễn phí" |
| Scope | New build. No material from the earlier project. v2 replaces v1 after your review. |
| Voice anchor | References A, B and C, read in full and measured; brand colours from the logo |
| Pass | Mixed |

## The idea and the feeling beats

**The idea:** out-of-sync books, missing documents and late filings are pressure you can remove, and AIPOWER Finance turns them into one clear, on-time system.

**Feeling beats:**
- **S01:** the push-through into "Rủi ro" (the risk becomes the space you fall into).
- **S08:** the growth line rising and holding (time given back).

## Structure (VO decides every cut; see `motion_plan.json`)

| Scene | Frames | VO (Vbee, HN – Minh Quân) | Mechanism | Out |
|---|---|---|---|---|
| S01 | 0–226 | Sổ sách thiếu đồng bộ… rủi ro không đáng có? | Three data fragments in one 3D space: whip, whip, dolly back, then the question | Push through the "o" |
| S02 | 226–456 | Những sai sót… kiểm tra lại dữ liệu | Gauge 12 → 87 % (momentum needle), overflowing alert stack, selection box on "áp lực" | Brand blades |
| S03 | 456–666 | AI Power Finance đồng hành… | Mark draws itself at 3× in one gesture → lockup; the agent fixes the three problems on widgets (callbacks) | Cut |
| S04 | 666–895 | Thứ nhất, ghi nhận kế toán… | 3D journal, typed entry, Nợ = Có, agent scan with checks | Canvas scroll |
| S05 | 895–1115 | Thứ hai, kê khai thuế… | Year track with the agent as playhead, VAT return computes, Đang nộp → Đã nộp | Canvas scroll |
| S06 | 1115–1320 | Thứ ba, báo cáo tài chính… | KPIs count, area chart draws, a scanner crosses every card at 62.4° (checks fire as it reaches them), donut, report out | Canvas scroll |
| S07 | 1320–1549 | Thứ tư, quản lý chứng từ… | Viewfinder locks on, OCR line reads the page (fields captured as it passes), status board 126/14/112, folders fan by period | Pull-back |
| S08 | 1549–1771 | Sổ sách rõ ràng… phát triển kinh doanh | Four services become one dashboard, three drawn checks, growth line held | Cut |
| S09 | 1771–1991 | Đăng ký tư vấn online miễn phí 30 phút… | "30" in a 30-tick minute ring, "miễn phí" pill, call UI with VO-driven voice bars | Brand blades |
| S10 | 1991–2220 | Inbox AI Power Finance… | Logo assembles, CTA pill, ping and sheen, fade out | End |

## What changed after your review of v1

| Your note | v2 |
|---|---|
| "Too basic, monotonous, follows the script's motion" | New concept and mechanisms per scene (see the research). The script's visual column is used only for content, never for staging. |
| "Shapes look empty, grey, lifeless; add placeholder data" | Every surface carries content-true data: account codes, amounts, invoice fields, deadlines, counters, charts. No skeleton bars remain. |
| "Colours off-brand (orange)" | Brand blue #253F9E + white, plus tints and shades of that hue only. Orange, red, green and amber are removed; risk is shown by shape. |
| "No dark mode over my video" | Fully light. The problem act uses a cooler light ground. The CTA is light with a solid brand-blue pill. |

## Tells caught (senior-editor library)

- **T1 ME-08** (skeleton leftovers): placeholder bars replaced with data everywhere.
- **T1 ME-12** (copy duplication): "Miễn phí cùng chuyên gia" duplicated the subline (v1); the script's exact copy is restored.
- **T1 ME-02** (one curve on everything): five curriculum profiles plus the measured ref-A curve, assigned by role.
- **T2 ME-14** (SFX on every move): sounds only on events with weight: alerts, checks, the brand turn, the CTA.
- **T2 ME-10** (no stillness): reading holds of ≥ 1.2 s after every title; S08 holds on the line.

## Kept on purpose

| Item | Reason |
|---|---|
| One grammar for S04–S07 (rail, title block, page scroll) | A series: the viewer learns the layout once and reads only the new content. Each hero mechanism is different (ME-16 named). |
| Centred hook question, offer number and CTA | Convention for those moments. Everything else sits on the left-text / right-hero grid. |
| Scale pops from 0 on badges, icons and pings | UI marks (particle role), not content; content entrances keep the 90 % floor |
| "Số liệu minh họa" footnote | Every figure is example data; the label protects the client until real figures are approved |
| Light-mode CTA (the script asks for a deep blue background) | Your instruction "no dark mode" is more recent. To flip it, change `BG_Light` in S10 to brand and the pill to white (2 lines in `timeline/scenes_c.mjs`). |

## Flagged, not fixed (your decision)

1. **Placeholders:**
   - All figures, account codes, invoice data, dates, "Công ty TNHH ABC", "Mã giao dịch…" and percentages are examples. AE layers are named `… (placeholder)`.
   - Replace them or keep the footnote.
2. **Pronunciation:** the VO reads "AI Power Finance" (written so Vbee pronounces the brand). Please listen once and confirm.
3. **Brand assets:** the brand book did not give a secondary colour, so the brighter blue #3D63F2 is a tint of the logo hue chosen for highlights. Confirm it, or give the brand's secondary.

## Finishing pass (this render)

| Found | Fix |
|---|---|
| Single frames corrupted in the render: tiled logo, empty call card, CTA missing for one frame | Remotion runs Chrome as one process on Linux, and parallel tabs leaked into each other's captures. Renders now use one tab; check.py finds 0 pops. |
| Nine holds read frozen (0.7–1.7 s with no change at all) | Every scene now has a slow camera push (`GRP_CameraDrift`, 100 → 103 %), still moving at the cut. The S04–S07 rail stays fixed, so it reads as depth. |
| S02 wipe used near-black #0B1442 and swapped to white at the cut | Wipe is brand / white / bright blue / brand on both sides of the cut |
| Film ended on black | The fade goes to the light ground #F3F6FC |
| Loudness -15.1 LUFS, peak -1.1 dBTP | Compressor, measured make-up gain, true-peak limiter: -14.2 LUFS, -2.2 dBTP |

## Review round 3

| Your note | Fix |
|---|---|
| S01: the "!" badge is overlapped by the "Quá hạn 3 ngày" pill | The badge now sits inside the pill, centred on its left cap. The pill is right-aligned from its measured width to the card's 40 px margin, so they cannot collide. Also fixed: the "DOANH NGHIỆP CỦA BẠN" eyebrow started typing over the "Chậm" headline; it now starts once the camera has pulled back. |
| S06: the sweep looks sloppy | It was a flat tinted band floating over the gaps between cards. Now one scanner crosses at the brand angle: a crisp 3 px edge leads and a soft blurred trail follows. It is drawn only on the five card surfaces (track mattes), never in the gaps, and moves on a sine curve over 36 f. Each KPI check pops on the exact frame the edge reaches it, with a quiet pop SFX. |
| S07: the scan is basic and stiff | Viewfinder corners now draw on around the invoice. The line reads the page on a sine curve over 41 f: a glowing 3 px line with a soft 118 px light trail, clipped to the paper. Each OCR box and tag fires as the line crosses its field (SỐ HĐ, MST, TỔNG TIỀN), and the read ends as the VO says "kiểm tra". |

The preview's matte now clips in the shared parent's space, so it stays exact under the camera push and 3D tilts. Blur and glow also render inside the clip, as After Effects does with track mattes.

## Review round 4

| Your note | Fix |
|---|---|
| The logo motion feels disjointed | The four pieces used to fly in separately from off-screen, and the node's ping ring sat on screen as a stray hollow "o" before it fired (its opacity started at 90 %). Now the mark draws itself in one gesture: the main stroke rises up the 62.4° diagonal as the last light blade leaves, the A's shoulder unfolds from the apex, the second stroke follows, and the F bars run out of it without a stop. The node switches on last, where the bars meet, with one ping. The mark then flies to the lockup and the wordmark wipes out of it. The same build runs in S10. A whole-timeline scan confirms no other layer is visible before its own animation; the CTA ping had the same bug and is fixed. |
