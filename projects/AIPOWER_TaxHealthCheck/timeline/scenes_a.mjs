// v2 scenes S01–S07. Motion language comes only from the three reference videos (research/motion-research.md);
// the script supplies the VO, timing and on-screen copy, nothing else. Frames are scene-local (30 fps), layers bottom -> top.
// Example data inside mockups is placeholder (layer names end in "(placeholder)").
import { C, K, tw, keys, text, reveal, exitText, accent, popScale, measure, through } from './lib.mjs';
import { P, scene, shape, rect, circle, card, icon, bloom, nul, rectItem, ellItem, pathItem, tickPts, rrectPath, drawOn, pill, wordLine, roll, cardTf, typeField, selBox, pulsePts, logo } from './kit.mjs';

const add = (S, arr) => arr.forEach((l) => S.add(l));
const fadeAt = (t, d = 8) => keys([K(0, 100, 'HOLD'), K(t, 100, 'FAST_EXIT_80_20'), K(t + d, 0)]);
const words = (str, at, gap, o = {}) => str.split(' ').map((s, i) => ({ s, at: at + i * gap, ...(o[s] ? { c: o[s] } : {}) }));
/** mint check badge (disc + drawn tick) */
function badge(S, bid, parent, pos, d, at, fill = P.green) {
  S.add(circle({ id: `${bid}_d`, name: 'SHP – check badge', parent, d, fill, tf: { position: pos, scale: keys(popScale(at, 114, 12)) } }));
  S.add(shape({ id: `${bid}_t`, name: 'SHP – tick', parent, tf: { position: pos }, items: [pathItem({ pts: tickPts(d * 0.62), stroke: C.white, strokeW: d * 0.1, cap: 'round', join: 'round', trim: drawOn(at + 4, 10) })] }));
}

/**
 * Section card (research A timer-card landing + research C fly-out): one white card that fills the frame,
 * copy column on the left, a light panel on the right where the section's own mechanism plays.
 */
export function stage(S, o) {
  const { sid, n, title, sub, caption, land = 0, flyAt, appearAt } = o;
  const tf = appearAt != null
    ? { opacity: keys([K(0, 0, 'HOLD'), K(appearAt, 100, 'HOLD'), ...(flyAt != null ? [K(flyAt + 4, 100, 'FAST_EXIT_80_20'), K(flyAt + 12, 0)] : [])]),
      ...(flyAt != null ? { px: keys([K(flyAt + 2, 960, 'SLOW_BUILD_80_15'), K(flyAt + 13, 1720)]), py: keys([K(flyAt, 560, 'FAST_EXIT_80_20'), K(flyAt + 12, 40)]), rotation: keys([K(flyAt, 0, 'FAST_EXIT_80_20'), K(flyAt + 12, 9)]), scale: keys([K(flyAt, 100, 'FAST_EXIT_80_20'), K(flyAt + 12, 82)]) } : {}) }
    : cardTf(land, [960, 560], { flyAt });
  const G = S.add(nul(`${sid}_STAGE`, `GRP – section card 0${n}`, [960, 560], tf, { mb: true }));
  S.add(card({ id: `${sid}_card`, name: 'SHP – section card', parent: G.id, w: 1600, h: 856, r: 80 }));
  const t0 = (appearAt ?? land) + 8, xL = -700, colW = 660;
  const ew = measure(`Nhóm 0${n} / 05`, 'SB', 24) + 44;
  add(S, pill({ id: `${sid}_eye`, parent: G.id, x: xL + ew / 2, y: -300, str: `Nhóm 0${n} / 05`, size: 24, at: t0 }));
  const ts = Math.min(84, Math.floor(84 * colW / measure(title, 'B', 84, -10)));
  const tWords = words(title, t0 + 4, 5);
  add(S, wordLine({ id: `${sid}_title`, words: tWords, x: xL, y: -178, size: ts, font: 'B', align: 'left', parent: G.id }));
  const ss = Math.min(42, Math.floor(42 * colW / measure(sub, 'M', 42)));
  const sAt = t0 + 10 + tWords.length * 5;
  add(S, wordLine({ id: `${sid}_sub`, words: words(sub, sAt, 6), x: xL, y: -104, size: ss, font: 'M', color: P.sub, align: 'left', tracking: 0, parent: G.id, enter: { x: 40, blur: 12, dur: 12 } }));
  const cap = S.add(text({ id: `${sid}_cap`, name: `TXT – ${caption.replace('\n', ' ')}`, parent: G.id, str: caption, font: 'M', size: 32, color: C.ink2, leading: 48, tf: { position: [xL, 40] } }));
  reveal(cap, { unit: 'line', at: sAt + 10, gap: 6, y: 14, blur: 8, dur: 12 });
  S.add(shape({ id: `${sid}_seg`, name: 'SHP – section progress 1–5', parent: G.id, tf: { position: [xL, 318], opacity: keys(tw(0, 100, t0 + 6, 10)) },
    items: [0, 1, 2, 3, 4].map((i) => rectItem({ pos: [28 + i * 68, 0], size: [56, 8], radius: 4, fill: i === n - 1 ? C.brand : i < n - 1 ? '#B9C6F2' : P.line })) }));
  S.add(rect({ id: `${sid}_panel`, name: 'SHP – right panel', parent: G.id, size: [720, 760], radius: 48, fill: P.panel, tf: { position: [390, 0] } }));
  const PN = S.add(nul(`${sid}_PN`, 'GRP – panel content', [390, 0], {}, { parent: G.id }));
  return { G: G.id, PN: PN.id, t0 };
}

// ───────────────────────── S01 Hook (A: phrase steps back, hero zooms up; A: pill label roll) ─────────────────────────
export function S01() {
  const S = scene('S01', 'S01 Hook – Kê khai đầy đủ ≠ hết rủi ro', 90);
  S.mark(0, 'VO: Kê khai thuế đầy đủ, nhưng rủi ro đã thực sự được kiểm soát?');
  S.sfx = [[26, 'pop_a', -9], [38, 'swoosh', -12], [42, 'digital_impact', -6], [84, 'whoosh_a', -11]];
  const G = S.add(nul('S01_L1', 'GRP – line 1 (Kê khai đầy đủ + status pill)', [960, 520],
    { position: keys([K(0, [960, 520], 'HOLD'), K(40, [960, 520], 'PRO75'), K(52, [960, 388])]), scale: keys([K(0, 100, 'HOLD'), K(40, 100, 'PRO75'), K(52, 62)]) }, { mb: true }));
  const PW = 262, PH = 88;
  const line = S.all(wordLine({ id: 'S01_l1', parent: G.id, y: 0, x: 0, size: 88, font: 'B', exit: { at: 84 }, shift: 6,
    words: [{ s: 'Kê', at: 2 }, { s: 'khai', at: 8 }, { s: 'đầy', at: 14 }, { s: 'đủ', at: 20 }, { slot: true, w: PW, at: 26, id: 'S01_SLOT' }] }));
  for (const t of line) if (t.type === 'text') t.accents = [{ from: 0, to: 0, color: '#9AA1B2', at: 40, dur: 10 }];
  // status pill in the slot: "Đã nộp ✓" (mint) rolls to "Rủi ro?" (orange) on "nhưng rủi ro"
  const PC = S.add(nul('S01_PILL', 'GRP – status pill', [PW / 2, -32], { scale: keys(popScale(26, 112, 12)), opacity: fadeAt(84) }, { parent: 'S01_SLOT' }));
  S.add(rect({ id: 'S01_pill_bg', name: 'SHP – status pill', parent: PC.id, size: [PW, PH], radius: PH / 2, fill: keys([K(0, P.mint, 'HOLD'), K(38, P.mint, 'PRO75'), K(46, P.orangeBg)]) }));
  S.add(shape({ id: 'S01_tick', name: 'SHP – tick', parent: PC.id, tf: { position: [-78, 0], opacity: fadeAt(38, 6) }, items: [pathItem({ pts: tickPts(40), stroke: P.mintInk, strokeW: 6, cap: 'round', join: 'round', trim: drawOn(30, 10) })] }));
  add(S, roll({ id: 'S01_pl', parent: PC.id, y: 13, size: 36, items: [{ s: 'Đã nộp', at: 29, c: P.mintInk }, { s: 'Rủi ro?', at: 38, c: P.orangeInk }] }));
  S.layers.find((l) => l.id === 'S01_pl_0').tf.position = [22, 13];
  // hero: research A "to master" — grows from ~40 % through blur into its rest size
  const Hh = S.add(text({ id: 'S01_HERO', name: 'TXT – ≠ hết rủi ro thuế', str: '≠ hết rủi ro thuế', font: 'XB', size: 136, align: 'center', tracking: -20,
    tf: { position: keys([K(42, [960, 560], 'PUNCHY_ENTER_15_85'), K(56, [960, 660])]), scale: keys([K(42, 40, 'PUNCHY_ENTER_15_85'), K(56, 100)]), opacity: keys([K(0, 0, 'HOLD'), K(42, 0, 'EXPO_OUT'), K(47, 100)]) },
    fx: { blur: keys([K(42, 24, 'EXPO_OUT'), K(56, 0)]) }, mb: true }));
  accent(Hh, 0, 0, C.orangeT); accent(Hh, 2, 3, C.orangeT);
  exitText(Hh, { at: 84, dur: 6, y: -50, blur: 16 });
  return S;
}

// ───────────────────────── S02 Three risks (B: a word becomes an input field that types) ─────────────────────────
export function S02() {
  const S = scene('S02', 'S02 Ba rủi ro – Hồ sơ • Hóa đơn • Chi phí', 150);
  S.mark(0, 'VO: Một hồ sơ thiếu nhất quán, hóa đơn chưa phù hợp hay chi phí thiếu chứng từ đều có thể dẫn đến rủi ro thuế.');
  const rows = [['Hồ sơ', 'thiếu nhất quán', 10], ['Hóa đơn', 'chưa phù hợp', 46], ['Chi phí', 'thiếu chứng từ', 86]];
  S.sfx = [[2, 'whoosh_b', -12], [26, 'data', -17], ...rows.map(([, f, t]) => [t + 18 + Math.round([...f.replace(/\s/g, '')].length * 1.6), 'pop_b', -12]), [136, 'swoosh', -10]];
  // the three rows share one tilting group (B: the sentence tilts away in 3D and blurs at the end)
  const R = S.add(nul('S02_ROWS', 'GRP – three rows', [0, 0], {
    position: keys([K(0, [0, 64], 'HOLD'), K(136, [0, 64], 'FAST_EXIT_80_20'), K(150, [-160, 30])]),
    ry: keys([K(0, 0, 'HOLD'), K(136, 0, 'FAST_EXIT_80_20'), K(150, -38)]), rx: keys([K(0, 0, 'HOLD'), K(136, 0, 'FAST_EXIT_80_20'), K(150, 14)]), opacity: fadeAt(140, 10),
  }, { threeD: true, mb: true }));
  const XN = 770, XF = 810, FW = 660, FH = 100;
  rows.forEach(([noun, field, t], i) => {
    const y = 412 + i * 150;
    const nt = S.add(text({ id: `S02_n${i}`, name: `TXT – ${noun}`, parent: R.id, str: noun, font: 'B', size: 76, align: 'right', tracking: -10, tf: { position: [XN, y] } }));
    reveal(nt, { unit: 'line', at: t + 2, y: 30, blur: 16, dur: 14 });
    const F = S.add(nul(`S02_F${i}`, `GRP – field ${field}`, [XF, y - 27], {}, { parent: R.id }));
    const typeAt = t + 16, end = typeAt + Math.round([...field.replace(/\s/g, '')].length * 1.6);
    add(S, typeField({ id: `S02_f${i}`, parent: F.id, w: FW, h: FH, at: t + 8, typeAt, str: field, size: 44, font: 'M', color: C.ink, blinkTo: end + 4 }));
    // flagged: an orange ring draws round the field, a warning chip pops at its right end
    S.add(shape({ id: `S02_ring${i}`, name: 'SHP – flag ring', parent: F.id, tf: { position: [FW / 2, 0] }, items: [pathItem({ ...rrectPath(FW + 12, FH + 12, (FH + 12) / 2), stroke: C.orangeT, strokeW: 4, trim: drawOn(end + 2, 14) })] }));
    S.add(circle({ id: `S02_chip${i}`, name: 'SHP – warning chip', parent: F.id, d: 60, fill: P.orangeBg, tf: { position: [FW - 52, 0], scale: keys(popScale(end + 6, 118, 12)) } }));
    const ex = S.add(text({ id: `S02_ex${i}`, name: 'TXT – !', parent: F.id, str: '!', font: 'XB', size: 40, color: C.orangeT, align: 'center', tf: { position: [FW - 52, 14] } }));
    reveal(ex, { unit: 'line', at: end + 9, y: 10, blur: 6, dur: 8 });
  });
  add(S, wordLine({ id: 'S02_h', y: 236, size: 84, font: 'XB', tracking: -15, exit: { at: 138 },
    words: [{ s: '3', at: 2, c: C.orangeT }, { s: 'rủi', at: 5 }, { s: 'ro', at: 8 }, { s: 'cần', at: 11 }, { s: 'lưu', at: 14 }, { s: 'ý', at: 17 }] }));
  return S;
}

// ───────────────────────── S03 Service (A: app tile → widget card; A: mark → lockup) ─────────────────────────
export function S03() {
  const S = scene('S03', 'S03 Dịch vụ – Rà soát sức khỏe thuế', 240);
  S.mark(0, 'VO: Với dịch vụ Rà soát sức khỏe thuế, AIPOWER Finance giúp doanh nghiệp đánh giá mức độ tuân thủ, nhận diện rủi ro và chủ động phương án xử lý.');
  S.sfx = [[2, 'pop_a', -8], [28, 'swoosh', -11], [74, 'boom_logo', -10], [118, 'whoosh_b', -12], [166, 'pop_b', -10], [198, 'click_b', -9]];
  S.add(bloom('S03_bloom', [960, 640], [1600, 760], '#DCE5FF', { tf: { opacity: keys(tw(0, 100, 20, 40, 'SINE')) } }));
  add(S, logo({ id: 'S03_LOGO', x: 960, y: 222, h: 62, at: 74, slide: true }));
  const T = S.add(nul('S03_W', 'GRP – health widget', [960, 470], { scale: keys(popScale(2, 108, 16)), opacity: fadeAt(228, 10) }, { mb: true }));
  // tile → wide card → tall card (top edge stays put while it grows)
  S.add(card({ id: 'S03_card', name: 'SHP – widget card', parent: T.id, r: 56,
    size: keys([K(0, [220, 220], 'HOLD'), K(28, [220, 220], 'PRO75'), K(46, [1240, 300], 'HOLD'), K(118, [1240, 300], 'PRO75'), K(136, [1240, 640])]),
    tf: { position: keys([K(0, [0, 0], 'HOLD'), K(118, [0, 0], 'PRO75'), K(136, [0, 170])]) } }));
  const PI = S.add(nul('S03_ICON', 'GRP – pulse icon', [0, 0], { position: keys([K(0, [0, 0], 'HOLD'), K(28, [0, 0], 'PRO75'), K(46, [-500, 0])]), scale: keys([K(0, 140, 'HOLD'), K(28, 140, 'PRO75'), K(46, 100)]) }, { parent: T.id }));
  S.add(circle({ id: 'S03_disc', name: 'SHP – icon disc', parent: PI.id, d: 116, fill: P.brandBg,
    tf: { scale: keys([K(0, 100, 'HOLD'), K(20, 100, 'EXPO_OUT'), K(24, 112, 'PRO75'), K(30, 100, 'EXPO_OUT'), K(34, 108, 'PRO75'), K(40, 100)]) } }));
  S.add(shape({ id: 'S03_pulse', name: 'SHP – heartbeat line', parent: PI.id, items: [pathItem({ pts: pulsePts(86), stroke: C.brand, strokeW: 8, cap: 'round', join: 'round', trim: drawOn(6, 18) })], fx: { glow: { radius: 6, intensity: 0.7 } } }));
  const eb = S.add(text({ id: 'S03_eyebrow', name: 'TXT – TAX HEALTH CHECK', parent: T.id, str: 'TAX HEALTH CHECK', font: 'SB', size: 24, color: C.brand, tracking: 220, tf: { position: [-410, -46] } }));
  reveal(eb, { unit: 'line', at: 44, x: 40, blur: 10, dur: 14 });
  add(S, wordLine({ id: 'S03_t', parent: T.id, x: -410, y: 46, size: 70, font: 'B', align: 'left', words: words('Rà soát sức khỏe thuế', 48, 6, { 'sức': C.brand, 'khỏe': C.brand }) }));
  add(S, pill({ id: 'S03_live', parent: T.id, x: 470, y: -44, str: 'Đang rà soát', size: 22, fill: P.mint, color: P.mintInk, dot: P.green, at: 62 }));
  // the card grows: three outcome rows land on the VO, in its order
  S.add(rect({ id: 'S03_div', name: 'SHP – divider', parent: T.id, size: [1120, 2], fill: P.line, tf: { position: [0, 118], opacity: keys(tw(0, 100, 126, 8)) } }));
  const R = [
    ['Đánh giá', 'mức độ tuân thủ', 'icon_chart', 124],
    ['Nhận diện', 'rủi ro', 'icon_magnifier', 160],
    ['Kiểm soát', 'phương án xử lý', 'icon_shield', 192],
  ];
  R.forEach(([a, b, ico, t], i) => {
    const y = 196 + i * 104;
    S.add(icon({ id: `S03_ri${i}`, name: `ICON – ${a}`, parent: T.id, asset: ico, w: 64, tf: { position: [-520, y], scale: keys(popScale(t, 112, 12)) } }));
    // labels are not headlines (creative thinking §2): they rise on Snappy 20/80 instead of the title's slide-in
    add(S, wordLine({ id: `S03_r${i}a`, parent: T.id, x: -462, y: y + 14, size: 38, font: 'B', align: 'left', words: [{ s: a, at: t + 2 }], enter: { x: 0, y: 24, blur: 10, dur: 12, e: 'SNAPPY_ENTER_20_80' } }));
    const bx = -462 + measure(a, 'B', 38, -10) + 14;
    add(S, wordLine({ id: `S03_r${i}b`, parent: T.id, x: bx, y: y + 14, size: 34, font: 'M', color: P.sub, align: 'left', tracking: 0, words: [{ s: b, at: t + 7 }], enter: { x: 0, y: 24, blur: 10, dur: 12, e: 'SNAPPY_ENTER_20_80' } }));
    if (i === 0) {
      S.add(rect({ id: 'S03_bar_tr', name: 'SHP – bar track', parent: T.id, size: [420, 16], radius: 8, fill: P.field, tf: { position: [340, y], opacity: keys(tw(0, 100, t + 4, 6)) } }));
      S.add(shape({ id: 'S03_bar', name: 'SHP – bar fill (placeholder)', parent: T.id, items: [rectItem({ pos: [170, 0], size: [340, 16], radius: 8, fill: C.brand })], tf: { position: [130, y], scale: keys(tw([0, 100], [100, 100], t + 8, 26, 'PUNCHY_ENTER_15_85')) } })); // recipe 5: grows from its baseline anchor
    } else if (i === 1) {
      S.add(rect({ id: 'S03_mk_tr', name: 'SHP – marker track', parent: T.id, size: [420, 16], radius: 8, fill: P.field, tf: { position: [340, y], opacity: keys(tw(0, 100, t + 2, 6)) } }));
      [176, 292, 452].forEach((x, k) => S.add(circle({ id: `S03_mk${k}`, name: 'SHP – risk marker', parent: T.id, d: 26, fill: C.orangeT, stroke: C.white, strokeW: 4, tf: { position: [x, y], scale: keys(popScale(t + 6 + k * 4, 120, 12)) } })));
    } else {
      add(S, pill({ id: 'S03_ok', parent: T.id, x: 340, y, str: 'Chủ động', size: 28, fill: P.mint, color: P.mintInk, tick: true, at: t + 6 }));
    }
  });
  return S;
}

// ───────────────────────── S04 Five groups (C: 3D card stack, push into card 01) + section 01 ─────────────────────────
const GROUPS = ['Kê khai thuế', 'Hóa đơn điện tử', 'Chi phí hợp lệ', 'Lao động & BHXH', 'Rủi ro truy thu'];
export function S04() {
  const S = scene('S04', 'S04 Năm nhóm vấn đề → 01 Kê khai thuế', 200, 'paper');
  S.mark(0, 'VO: Dịch vụ tập trung vào năm nhóm vấn đề trọng tâm.');
  S.mark(78, 'VO: Thứ nhất, kê khai thuế: kiểm tra tính đầy đủ và nhất quán của hồ sơ.');
  S.sfx = [[4, 'whoosh_b', -12], [8, 'pop_a', -12], [36, 'pop_b', -12], [76, 'riser_short', -14], [98, 'impact_soft', -8], [136, 'click_a', -10], [175, 'click_a', -11], [179, 'pop_c', -8], [188, 'whoosh_a', -10]];
  // intro copy, left
  add(S, wordLine({ id: 'S04_i1', x: 130, y: 452, size: 96, font: 'XB', align: 'left', tracking: -20, exit: { at: 78 }, words: [{ s: '5', at: 4, c: C.brand }, { s: 'nhóm', at: 9 }, { s: 'vấn', at: 14 }, { s: 'đề', at: 19 }] }));
  add(S, wordLine({ id: 'S04_i2', x: 130, y: 572, size: 96, font: 'XB', align: 'left', tracking: -20, exit: { at: 78 }, words: [{ s: 'trọng', at: 28 }, { s: 'tâm', at: 33 }] }));
  // the stack: five cards on a diagonal in depth, light bloom underneath (research C rim light, bright)
  S.add(bloom('S04_bloom', [1360, 600], [1100, 700], '#D6E1FF', { tf: { opacity: keys([K(0, 0, 'EXPO_OUT'), K(30, 100, 'HOLD'), K(80, 100, 'FAST_EXIT_80_20'), K(96, 0)]) } }));
  const k0 = 2.857; // stack card 560x300 -> stage card 1600x856
  const STK = S.add(nul('S04_STK', 'GRP – stack of 5 groups', [1320, 560], {
    position: keys([K(0, [1320, 560], 'HOLD'), K(78, [1320, 560], 'PRO75'), K(102, [960 + 200 * k0, 560 - 150 * k0])]),
    scale: keys([K(0, 100, 'HOLD'), K(78, 100, 'PRO75'), K(102, k0 * 100)]),
    rx: keys([K(0, 16, 'HOLD'), K(78, 16, 'PRO75'), K(102, 0)]), ry: keys([K(0, -26, 'HOLD'), K(78, -26, 'PRO75'), K(102, 0)]),
    opacity: keys([K(0, 100, 'HOLD'), K(103, 0, 'HOLD')]),
  }, { threeD: true, mb: true }));
  for (let k = 4; k >= 0; k--) { // back to front
    const p = [-200 + k * 104, 150 - k * 78, k * 130], t = 8 + k * 7;
    const CG = S.add(nul(`S04_c${k}`, `GRP – stack card 0${k + 1}`, p, {
      position: keys([K(t, [p[0] - 30, p[1] + 320, p[2]], 'M3_DECEL'), K(t + 16, p)]),
      opacity: keys([K(0, 0, 'HOLD'), K(t, 0, 'EXPO_OUT'), K(t + 5, 100, 'HOLD'), ...(k ? [K(80, 100, 'FAST_EXIT_80_20'), K(92, 0)] : [])]),
    }, { parent: STK.id }));
    S.add(card({ id: `S04_c${k}_bg`, name: 'SHP – stack card', parent: CG.id, w: 560, h: 300, r: 28, shadow: { opacity: 0.1, dist: 10, soft: 36 } }));
    const num = S.add(text({ id: `S04_c${k}_n`, name: `TXT – 0${k + 1}`, parent: CG.id, str: `0${k + 1}`, font: 'XB', size: 64, color: C.brand, tracking: -20, tf: { position: [-236, -26], ...(k ? {} : { opacity: fadeAt(84, 8) }) } }));
    const nm = S.add(text({ id: `S04_c${k}_t`, name: `TXT – ${GROUPS[k]}`, parent: CG.id, str: GROUPS[k], font: 'B', size: 34, color: C.ink, tracking: -10, tf: { position: [-236, 30], ...(k ? {} : { opacity: fadeAt(84, 8) }) } }));
    void num; void nm;
    S.add(shape({ id: `S04_c${k}_ln`, name: 'SHP – placeholder lines', parent: CG.id, tf: k ? {} : { opacity: fadeAt(84, 8) },
      items: [rectItem({ pos: [-116, 92], size: [240, 12], radius: 6, fill: P.field }), rectItem({ pos: [-156, 118], size: [160, 12], radius: 6, fill: P.field })] }));
  }
  // section 01 takes over the pushed-in card (flat swap on f102)
  const { PN } = stage(S, { sid: 'S04', n: 1, title: GROUPS[0], sub: 'Đầy đủ & Nhất quán', caption: 'Kiểm tra tính đầy đủ và\nnhất quán của hồ sơ.', appearAt: 102, flyAt: 188 });
  // panel: return vs ledger, a selection box steps row by row, each row flips to "Khớp" (research A: selection box, pill roll)
  const heads = [['Tờ khai', -300], ['Sổ sách', -56]];
  heads.forEach(([s, x], i) => { const h = S.add(text({ id: `S04_hd${i}`, name: `TXT – ${s}`, parent: PN, str: s, font: 'SB', size: 24, color: P.sub, tf: { position: [x, -292] } })); reveal(h, { unit: 'line', at: 110 + i * 3, y: 10, blur: 6, dur: 10 }); });
  const data = [['Doanh thu chịu thuế', '4.850.000.000'], ['Thuế GTGT đầu ra', '485.000.000'], ['Thuế GTGT đầu vào', '312.600.000'], ['Số thuế phải nộp', '172.400.000']];
  data.forEach(([lab, v], i) => {
    const yc = -196 + i * 124, t = 112 + i * 3;
    S.add(rect({ id: `S04_row${i}`, name: 'SHP – row', parent: PN, size: [660, 104], radius: 24, fill: C.white, tf: { position: [0, yc], opacity: keys(tw(0, 100, t, 8)) } }));
    const l = S.add(text({ id: `S04_lab${i}`, name: `TXT – ${lab} (placeholder)`, parent: PN, str: lab, font: 'M', size: 22, color: P.sub, tf: { position: [-300, yc - 14] } }));
    const a = S.add(text({ id: `S04_va${i}`, name: `TXT – ${v} tờ khai (placeholder)`, parent: PN, str: v, font: 'SB', size: 28, color: C.ink, tf: { position: [-300, yc + 26] } }));
    const b = S.add(text({ id: `S04_vb${i}`, name: `TXT – ${v} sổ sách (placeholder)`, parent: PN, str: v, font: 'SB', size: 28, color: C.ink, tf: { position: [-56, yc + 26] } }));
    for (const q of [l, a, b]) reveal(q, { unit: 'line', at: t + 2, y: 12, blur: 6, dur: 12 });
    const ft = [136, 149, 162, 175][i];
    S.add(rect({ id: `S04_st${i}`, name: 'SHP – status pill', parent: PN, size: [124, 54], radius: 27, fill: keys([K(0, P.field, 'HOLD'), K(ft, P.field, 'PRO75'), K(ft + 8, P.mint)]), tf: { position: [258, yc], opacity: keys(tw(0, 100, t + 4, 8)) } }));
    add(S, roll({ id: `S04_sr${i}`, parent: PN, x: 258, y: yc + 9, size: 24, items: [{ s: '···', at: t + 6, c: P.sub }, { s: 'Khớp', at: ft + 2, c: P.mintInk }] }));
  });
  add(S, selBox({ id: 'S04_SEL', parent: PN, w: 470, h: 88, tf: {
    position: keys([K(134, [-70, -192], 'HOLD'), K(138, [-70, -192], 'EXTREME_SNAP_90_90'), K(147, [-70, -68], 'HOLD'), K(151, [-70, -68], 'EXTREME_SNAP_90_90'), K(160, [-70, 56], 'HOLD'), K(164, [-70, 56], 'EXTREME_SNAP_90_90'), K(173, [-70, 180])]),
    opacity: keys([K(0, 0, 'HOLD'), K(134, 0, 'EXPO_OUT'), K(138, 100, 'HOLD'), K(180, 100, 'FAST_EXIT_80_20'), K(186, 0)]),
    scale: keys([K(134, 92, 'EXPO_OUT'), K(142, 100)]) } }));
  add(S, pill({ id: 'S04_done', parent: PN, x: 0, y: 318, str: 'Nhất quán 4/4', size: 28, fill: P.mint, color: P.mintInk, tick: true, at: 178 }));
  return S;
}

// ───────────────────────── S05 Section 02 – e-invoice (B: one widget rises, fans out into variants) ─────────────────────────
export function S05() {
  const S = scene('S05', 'S05 02 Hóa đơn điện tử', 130, 'paper');
  S.mark(10, 'VO: Thứ hai, hóa đơn điện tử: rà soát việc lập, quản lý và sử dụng.');
  S.sfx = [[0, 'whoosh_b', -10], [6, 'impact_soft', -9], [42, 'whoosh_a', -12], [58, 'swoosh', -12], [84, 'pop_a', -9], [104, 'pop_c', -9], [118, 'whoosh_a', -10]];
  const { PN } = stage(S, { sid: 'S05', n: 2, title: GROUPS[1], sub: 'Lập – Quản lý – Sử dụng', caption: 'Rà soát việc lập, quản lý\nvà sử dụng hóa đơn.', land: 0, flyAt: 118 });
  // look-up field at the top of the panel (research B input field)
  const F = S.add(nul('S05_F', 'GRP – look-up field', [-300, -288], {}, { parent: PN }));
  add(S, typeField({ id: 'S05_q', parent: F.id, w: 600, h: 84, at: 28, typeAt: 34, str: 'Mã tra cứu: X7K2-9QPM', size: 30, font: 'M', color: C.ink, gap: 1.2, fill: C.white }));
  // fan: three invoices rise together, then spread (measured on research B: heavy rise, ~15 f spread)
  const V = [['Lập', C.white, C.brand, -232, 84], ['Sử dụng', P.mint, P.mintInk, 232, 104], ['Quản lý', P.brandBg, C.brand, 0, 94]];
  V.forEach(([lab, fill, ink, x, at], i) => {
    const IG = S.add(nul(`S05_inv${i}`, `GRP – invoice (${lab})`, [x, 40], {
      position: [x, 40], py: keys([K(40, 520, 'PUNCHY_ENTER_15_85'), K(66, 40)]), px: i === 2 ? 0 : keys([K(56, 0, 'PRO75'), K(78, x)]),
      rotation: keys([K(40, [-6, 6, 0][i], 'EXPO_OUT'), K(64, [-3, 3, 0][i], 'IOS'), K(80, 0)]),
      opacity: keys([K(0, 0, 'HOLD'), K(40, 0, 'EXPO_OUT'), K(46, 100)]),
    }, { parent: PN, mb: true }));
    S.add(card({ id: `S05_inv${i}_bg`, name: 'SHP – invoice card', parent: IG.id, w: 216, h: 300, r: 30, fill, shadow: { opacity: 0.14, dist: 14, soft: 40 } }));
    S.add(text({ id: `S05_inv${i}_h`, name: 'TXT – HÓA ĐƠN GTGT (placeholder)', parent: IG.id, str: 'HÓA ĐƠN GTGT', font: 'SB', size: 18, color: P.sub, tracking: 60, tf: { position: [-84, -102] } }));
    S.add(text({ id: `S05_inv${i}_no`, name: 'TXT – Số hóa đơn (placeholder)', parent: IG.id, str: `Số 000124${5 + i}`, font: 'SB', size: 22, color: C.ink, tf: { position: [-84, -66] } }));
    S.add(rect({ id: `S05_inv${i}_ln`, name: 'SHP – divider', parent: IG.id, size: [176, 2], fill: P.line, tf: { position: [4, -40] } }));
    S.add(text({ id: `S05_inv${i}_amt`, name: 'TXT – Tổng tiền (placeholder)', parent: IG.id, str: ['49.500.000', '27.500.000', '12.100.000'][i], font: 'B', size: 30, color: C.ink, tracking: -10, tf: { position: [-84, 4] } }));
    S.add(text({ id: `S05_inv${i}_v`, name: 'TXT – VND', parent: IG.id, str: 'VND · đã ký số', font: 'M', size: 18, color: P.sub, tf: { position: [-84, 34] } }));
    add(S, pill({ id: `S05_lab${i}`, parent: IG.id, x: 0, y: 106, str: lab, size: 26, fill: i === 0 ? P.brandBg : C.white, color: ink, at }));
  });
  return S;
}

// ───────────────────────── S06 Section 03 – expenses (A: grid items pop row by row; A: pill roll) ─────────────────────────
export function S06() {
  const S = scene('S06', 'S06 03 Chi phí hợp lệ', 150, 'paper');
  S.mark(0, 'VO: Thứ ba, chi phí hợp lệ: đánh giá chứng từ và điều kiện ghi nhận chi phí khi tính thuế.');
  S.sfx = [[0, 'whoosh_b', -10], [6, 'impact_soft', -9], [62, 'tick', -12], [94, 'pop_b', -9], [122, 'pop_c', -8], [138, 'whoosh_a', -10]];
  const { PN } = stage(S, { sid: 'S06', n: 3, title: GROUPS[2], sub: 'Hồ sơ – Chứng từ – Điều kiện', caption: 'Đánh giá chứng từ và điều kiện\nghi nhận chi phí khi tính thuế.', land: 0, flyAt: 138 });
  const COLS = [['Hồ sơ', 52], ['Chứng từ', 164], ['Điều kiện', 280]];
  const h0 = S.add(text({ id: 'S06_hk', name: 'TXT – Khoản chi', parent: PN, str: 'Khoản chi', font: 'SB', size: 22, color: P.sub, tf: { position: [-310, -292] } }));
  reveal(h0, { unit: 'line', at: 34, y: 10, blur: 6, dur: 10 });
  COLS.forEach(([s, x], i) => { const h = S.add(text({ id: `S06_hc${i}`, name: `TXT – ${s}`, parent: PN, str: s, font: 'SB', size: 22, color: P.sub, align: 'center', tf: { position: [x, -292] } })); reveal(h, { unit: 'line', at: 36 + i * 3, y: 10, blur: 6, dur: 10 }); });
  const rows = [['Thuê văn phòng', '36.000.000'], ['Vận chuyển', '18.400.000'], ['Quảng cáo', '24.000.000'], ['Đào tạo', '9.200.000']];
  rows.forEach(([nm, amt], i) => {
    const yc = -196 + i * 128, t = 40 + i * 3;
    S.add(rect({ id: `S06_row${i}`, name: 'SHP – row', parent: PN, size: [660, 108], radius: 24, fill: C.white, tf: { position: [0, yc], opacity: keys(tw(0, 100, t, 8)) } }));
    const a = S.add(text({ id: `S06_nm${i}`, name: `TXT – ${nm} (placeholder)`, parent: PN, str: nm, font: 'SB', size: 28, color: C.ink, tf: { position: [-310, yc - 4] } }));
    const b = S.add(text({ id: `S06_amt${i}`, name: `TXT – ${amt} (placeholder)`, parent: PN, str: amt, font: 'M', size: 22, color: P.sub, tf: { position: [-310, yc + 30] } }));
    reveal(a, { unit: 'line', at: t + 2, y: 12, blur: 6, dur: 12 }); reveal(b, { unit: 'line', at: t + 4, y: 12, blur: 6, dur: 12 });
    COLS.forEach(([, x], c) => {
      const at = 60 + c * 20 + i * 3;
      if (i === 2 && c === 1) { // missing voucher: amber chip rolls "···" -> "Thiếu"
        S.add(rect({ id: 'S06_miss', name: 'SHP – missing chip', parent: PN, size: [112, 48], radius: 24, fill: keys([K(0, P.field, 'HOLD'), K(92, P.field, 'PRO75'), K(100, P.amberBg)]), tf: { position: [x, yc], scale: keys(popScale(at, 110, 12)) } }));
        add(S, roll({ id: 'S06_mr', parent: PN, x, y: yc + 8, size: 22, items: [{ s: '···', at: at + 2, c: P.sub }, { s: 'Thiếu', at: 94, c: P.amberInk }] }));
      } else badge(S, `S06_b${i}${c}`, PN, [x, yc], 44, at);
    });
  });
  S.layers.find((l) => l.id === 'S06_nm2').accents = [{ from: 0, to: 1, color: P.amberInk, at: 96, dur: 8 }];
  add(S, pill({ id: 'S06_sum', parent: PN, x: 0, y: 318, str: '3/4 khoản đủ điều kiện', size: 26, fill: P.mint, color: P.mintInk, tick: true, at: 120 }));
  return S;
}

// ───────────────────────── S07 Section 04 – labour & social insurance (A: profile page builds, tiles pop) ─────────────────────────
export function S07() {
  const S = scene('S07', 'S07 04 Lao động & BHXH', 150, 'paper');
  S.mark(0, 'VO: Thứ tư, lao động và bảo hiểm xã hội: kiểm tra hồ sơ cùng nghĩa vụ liên quan.');
  S.sfx = [[0, 'whoosh_b', -10], [6, 'impact_soft', -9], [30, 'pop_a', -9], [58, 'pop_b', -12], [76, 'pop_c', -12], [118, 'click_b', -9], [138, 'whoosh_a', -10]];
  const { PN } = stage(S, { sid: 'S07', n: 4, title: GROUPS[3], sub: 'Hồ sơ – Nghĩa vụ', caption: 'Kiểm tra hồ sơ cùng\nnghĩa vụ liên quan.', land: 0, flyAt: 138 });
  S.add(circle({ id: 'S07_av', name: 'SHP – avatar', parent: PN, d: 132, fill: P.brandBg, stroke: C.white, strokeW: 6, tf: { position: [-236, -258], scale: keys(popScale(30, 110, 14)) } }));
  const ini = S.add(text({ id: 'S07_ini', name: 'TXT – NA (placeholder)', parent: PN, str: 'NA', font: 'XB', size: 48, color: C.brand, align: 'center', tf: { position: [-236, -241] } }));
  reveal(ini, { unit: 'line', at: 34, y: 10, blur: 8, dur: 10 });
  add(S, wordLine({ id: 'S07_nm', parent: PN, x: -146, y: -272, size: 36, font: 'B', align: 'left', words: words('Nguyễn Văn A', 36, 4) }));
  const role = S.add(text({ id: 'S07_role', name: 'TXT – vai trò (placeholder)', parent: PN, str: 'Kế toán viên · Mã NV 0247', font: 'M', size: 22, color: P.sub, tf: { position: [-146, -230] } }));
  reveal(role, { unit: 'line', at: 44, y: 10, blur: 6, dur: 10 });
  [['1', 'Hợp đồng'], ['12', 'Kỳ lương'], ['12', 'Tháng BHXH']].forEach(([v, l], i) => {
    const x = -220 + i * 220, at = 46 + i * 4;
    const a = S.add(text({ id: `S07_sv${i}`, name: `TXT – ${v} (placeholder)`, parent: PN, str: v, font: 'B', size: 42, color: C.ink, align: 'center', tf: { position: [x, -128] } }));
    const b = S.add(text({ id: `S07_sl${i}`, name: `TXT – ${l}`, parent: PN, str: l, font: 'M', size: 22, color: P.sub, align: 'center', tf: { position: [x, -94] } }));
    reveal(a, { unit: 'line', at, y: 14, blur: 8, dur: 12 }); reveal(b, { unit: 'line', at: at + 2, y: 10, blur: 6, dur: 10 });
  });
  S.add(rect({ id: 'S07_div', name: 'SHP – divider', parent: PN, size: [640, 2], fill: P.line, tf: { position: [0, -62], opacity: keys(tw(0, 100, 52, 8)) } }));
  const TILES = [['HĐLĐ', 'icon_contract'], ['Phụ lục HĐ', 'icon_docs'], ['Bảng lương', 'icon_calculator'], ['Thuế TNCN', 'icon_coin'], ['BHXH', 'icon_shield'], ['Hồ sơ NV', 'icon_folder']];
  TILES.forEach(([l, ico], i) => {
    const x = -224 + (i % 3) * 224, y = 30 + Math.floor(i / 3) * 160, at = 58 + i * 6;
    const TG = S.add(nul(`S07_tile${i}`, `GRP – tile ${l}`, [x, y], { scale: keys(popScale(at, 108, 14)) }, { parent: PN }));
    S.add(card({ id: `S07_tile${i}_bg`, name: 'SHP – document tile', parent: TG.id, w: 204, h: 140, r: 26, shadow: { opacity: 0.08, dist: 8, soft: 24 } }));
    S.add(icon({ id: `S07_tile${i}_i`, name: `ICON – ${l}`, parent: TG.id, asset: ico, w: 58, tf: { position: [0, -20] } }));
    S.add(text({ id: `S07_tile${i}_t`, name: `TXT – ${l}`, parent: TG.id, str: l, font: 'SB', size: 22, color: C.ink, align: 'center', tf: { position: [0, 44] } }));
    badge(S, `S07_ok${i}`, TG.id, [80, -52], 34, 96 + i * 3);
  });
  add(S, pill({ id: 'S07_duty', parent: PN, x: 0, y: 318, str: 'Nghĩa vụ đã đối chiếu', size: 26, fill: P.mint, color: P.mintInk, tick: true, at: 118 }));
  return S;
}
