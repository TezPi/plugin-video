# Motion research: three references, read in full, measured, then transformed (not copied)

**Method:**
- All three references were read end to end on 2 fps contact sheets: A 50 s, B 16 s, C 28 s (`research/refs/sheets/`).
- Key windows were read frame by frame at 15 fps (`research/refs/win/`).
- The moves that matter were measured with the Motion Transfer core (Reanimate × Remotion): `transfer.py analyze`, ROI tracking plus spring and cubic-bezier fits. The specs are in `research/measurements/*.spec.md`.
- Blur-heavy frames confuse the tracker, so every number below was checked against the frames.

## 1. What each reference does (mechanism, not look)

| Ref | Window | Mechanism | Measured / observed |
|---|---|---|---|
| A | 0–1.4 s | Words drop in one by one from a larger, blurred state onto the line; then the whole phrase recedes as the next one grows through blur in an accent colour | Hero word: scale 0.69 → 1.0 in 500 ms on **cubic-bezier(0.114, 0.564, 0.342, 0.938)** (≈ easeOutCirc, rmse 0.0008); opacity in 367 ms |
| A | 2.4–3.3 s | A timer card lands from below: small, tilted, motion-blurred, then settles | **Spring d ≈ 16, k ≈ 140** (mass 1), Y travel ≈ 390 px at 1080p, +3.8–5.6 % overshoot, rotation 6.5° → 0 with +13.7 % overshoot, settles in ~850 ms |
| A | 3.9–5.2 s | Card → pill morph: height then width collapse; the label rolls vertically; the pill tints | Label roll inside a mask, ~6 f |
| A | 12.3–14.6 s | Mark lands; the wordmark slides out from behind it; a selection box with corner handles grows around a phrase | — |
| A | 20.5–28.5 s | Tools on a perspective grid floor; the camera pans; objects keep their shadows | 3D floor + lateral camera |
| A | 35–42 s | App tile → widget: the square widens, content resolves through blur, a progress bar fills; then back to the icon, which pulses with a glow | — |
| B | 0–1 s | Words travel on curved arcs with a trailing stroke, then lock into one line | Arc travel ≈ 6 f per word |
| B | 1–2 s | An input field opens *inside* the sentence and types | — |
| B | 2.4–3.2 s | Widgets scattered in depth (scale + blur, motion-blurred whips) | — |
| B | 5.3–6.3 s | One widget rises, then fans into colour variants | Spread **critically damped**, d 37.8 / k 174, ~930 ms |
| C | 0–2.6 s, 17.4–20 s | Characters track in from wide spacing; a finished line blurs out sideways as the next word arrives | ~1 f per character |
| C | 2.6–8 s | A dashed crop-mark grid draws, a cell pushes in to fill the frame | — |
| C | 10–17 s | Card stack in 3D depth, the camera travels through it | — |

## 2. What v2 takes, and how it changes it

Each mechanism was kept only where it carries the VO's meaning, and changed for this brand and content.

| v2 moment | Mechanism (source) | How it changed |
|---|---|---|
| S01 three problems | Depth scatter + whip pans (B), grid floor (A) | The fragments are real accounting artefacts with data: a reconciliation with a mismatching TK 131 and a counting difference, an invoice with missing signature and delivery note at 18/27, and "today" sliding past the 20/11 deadline while the late-payment counter runs. The camera is one continuous space, whip-panned on the brand's Heavy Snap 90/90. |
| S01 → S02 | Hero word growth (A) | The question word "Rủi ro" lands huge, then the camera **pushes through the bowl of its "o"**. The bowl becomes S02's gauge ring (match by shape). |
| S02 pressure | Pill stack (A), selection box (A) | Toasts become an **overflowing alert stack**: each new error pushes the others down until they leave the frame. A Repeater-tick gauge climbs 12 → 87 % with a momentum needle (raised middle key). |
| S02 → S03 | Light streak (C) | The streak becomes the **logo's own 62.4° slash**: four blades cover the frame, and the mark's pieces arrive along that diagonal. |
| S03 brand | Mark + wordmark (A) | The mark lands at 3× and shrinks into the lockup. The wordmark wipes out along the slant. The **ring node** in the logo leaves it as an "agent" and fixes the three S01/S02 problems on widgets: −47.400.000 → 0 ₫, Quá hạn → Đúng hạn, 87 % → 24 %. |
| S04–S07 services | Card grammar (A), field typing (B), fan (B), crop push (C) | One vertical canvas with a persistent rail (01–04), so the viewer learns the layout once. Each service gets a different hero mechanism: <ul><li>a 3D-tilted journal whose 5th entry is typed into an inline field;</li><li>a year track with the agent as playhead and a VAT return that computes itself;</li><li>KPIs rolling into an area chart and donut;</li><li>an OCR scan with field tags and folders fanning out by period (B's fan, critically damped).</li></ul> |
| S08 outcome | Tile → widget (A), camera travel (C) | Pull-back: the four services become tiles of one dashboard. Three outcomes are drawn with checks. Then a long growth line lifts the frame: the feeling beat, held. |
| S09 offer | Timer card (A) | Scaled up into the hero: "30" inside a minute ring of 30 Repeater ticks. The call UI uses monograms (no faces, per the script), with **voice bars driven by the real VO amplitude**. |
| S10 CTA | Mark (A), sheen | The logo assembles in place along the diagonal. The CTA is a solid brand pill with one sheen pass and one ping. |

## 3. Deliberately not taken

- **Dark backgrounds**, orange or red glows, the fisheye warp, phone mockups, script logos, and any asset, wording or brand from the references.
- **v2 is light only.** The problem act uses a cooler light ground; tension comes from shape, flicker, misalignment and overflow, not darkness.
- **Colours are the logo's blue #253F9E and white**, plus tints and shades of the same hue. No orange, red or green: risk is a hollow, flickering ring with "!", resolved is a solid brand disc with a drawn check.

## 4. Measurement files

| Window | Spec |
|---|---|
| A card landing 2.35–3.3 s | `research/measurements/A_card_land.spec.md` |
| A hero word 0.3–1.4 s | `research/measurements/A_hero_word.spec.md` |
| B widget fan 5.3–6.3 s | `research/measurements/B_fan.spec.md` |
