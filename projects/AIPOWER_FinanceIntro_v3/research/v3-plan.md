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

## Row → mechanism → data

| Row | Mechanism | Data on screen |
|---|---|---|
| 1 | Footage card on a tilted floor, `FLOOR_DOLLY` (R1); words drop and recede, accent grows (R3) | — |
| 2–3 | R1 pills: count up, `PILL_SHIFT`, siblings spawn; bracket into a falling health score | 127 trang báo cáo · −320 tr tiền mặt · 18 chứng từ thiếu → điểm sức khỏe 42/100 |
| 4 | R3 logo big → lockup, wordmark slides out; three R1 pills bracket into it | Chuyên gia · Công nghệ · AI |
| 5,10,15,21,27 | R3 video player card lands (`CARD_LAND`), title words drop, a caption types inside the player | — |
| 6 | nd-01 on the tilted floor (R1) → frontal 360° ring of six scores | Sinh lời 5/5 … Thuế & tuân thủ 2/5 |
| 7 | Radar widget draws; R1 pills spawn | Tốt 2 · Theo dõi 2 · Cần xử lý 2 |
| 8 | nd-07 card; task card lands then morphs to a pill row (R3) | Chốt thuế & BH · Kế toán · 1 ngày làm việc |
| 9 | Giant typed question, `CARET_PAN` (R2); shrinks into the input; answer types | "Doanh thu tháng 11: 1.542,9 triệu, +5,1 %" |
| 11 | nd-03 on the floor → frontal weekly bars, lowest week glows (R1 bar glow) | 13 tuần, thấp nhất 3,91 tỷ, mức nên giữ 2,29 |
| 12 | Timer card ring counts runway, morphs to "An toàn" pill (R3) | Đủ chi ~4 tháng · an toàn đến 28/02/2027 |
| 13 | R1 pill trio + bracket into a share | Tiền bị giữ 2,96 tỷ = kho 1,16 + trả trước 1,80 → 64 % tiền trên sổ |
| 14 | Video card + words; pill counter | Lấy lại ~0,6 tỷ |
| 16 | R2 sentence with an icon inside it; cursor clicks; icon becomes the tilted upload panel | 4 file · 12,4 MB |
| 17 | R2 file icons burst in an orbit then file into the list; counter | 34 file → 55 chứng từ |
| 18 | ktt-07; AI entry card morphs to "Đã kiểm tra" pill (R3 label roll) | Nợ 11213 / Có 131111 · 9.720.000 ₫ |
| 19 | R3 wall of month archive tiles, `GRID_DRIFT`, isolate one | T1–T12/2026 · file counts |
| 20 | R1 pills with rings + bracket into the month's progress | Chứng từ 34/34 · Hạch toán 51/55 · Báo cáo 2/2 → 96 % |
| 22 | ktt-03 card → rebuilt reconciliation table, R3 selection box on the mismatch | Lệch 11.126.569 ₫ (ktt-03's own figure) |
| 23 | R3 timer card counts down, morphs to a pill | Hạn nộp 21/12/2026 · còn 5 ngày → Đã kê khai |
| 24 | R3 tile → widget: list row expands into the monthly report | 11/2026 · 2/2 · Đã phát hành |
| 25 | R3 cards land in a stack, newest on top | ktt-17's four real circulars with dates |
| 26 | R1 icon → pixel mosaic → lock with glow; log lines type | ktt-19 entries |
| 28 | R1 pills: two expert roles with project counts | 4 dự án · 2 doanh nghiệp |
| 29 | Video card; R2 typed line with `CARET_PAN` across four terms | — |
| 30 | R2 sparkle wipe; chat card and data card | 76/242 ô đã nhập · 8 phép kiểm |
| 31 | R3 morph: draft card → "Chuyên gia duyệt" pill; signature | Bản 3 · 30/11/2026 |
| 32 | R1 option pills spawn with status chips (nd-07) | Gửi kỳ hạn · Rút lợi nhuận · Đầu tư máy · Trả trước NCC |
| 33 | R1 four pills with counts, bracket into "một quy trình" | 34 chứng từ · 55 bút toán · 2 báo cáo · 1 tư vấn |
| 34 | R3 phrase cycle: each phrase drops in, recedes as the next grows | — |
| 35 | Video card + hero words | — |
| 36 | R3 wall of all screens, `GRID_DRIFT`, pull to the logo | — |
| 37 | R1 "Start" glow button + R2 search-bar CTA typed, cursor click | ĐĂNG KÝ TƯ VẤN NGAY |
