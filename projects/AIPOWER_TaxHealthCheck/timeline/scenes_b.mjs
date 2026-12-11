// v2 scenes S08–S13 (research-led motion; the script supplies VO, timing and copy only). Scene-local frames, layers bottom -> top.
import { C, K, tw, keys, text, reveal, exitText, accent, popScale, measure, rng, through } from './lib.mjs';
import { P, scene, shape, rect, circle, card, icon, bloom, nul, rectItem, pathItem, rrectPath, drawOn, pill, wordLine, roll, cardTf, ring, logo } from './kit.mjs';
import { stage } from './scenes_a.mjs';

const add = (S, arr) => arr.forEach((l) => S.add(l));
const fadeAt = (t, d = 8) => keys([K(0, 100, 'HOLD'), K(t, 100, 'FAST_EXIT_80_20'), K(t + d, 0)]);
const words = (str, at, gap, o = {}) => str.split(' ').map((s, i) => ({ s, at: at + i * gap, ...(o[s] ? { c: o[s] } : {}) }));
const LV = { g: [P.mint, P.mintInk, P.green], a: [P.amberBg, P.amberInk, '#E9A800'], r: [P.redBg, P.redInk, '#E5484D'] };

/** arc as cubic segments (≤ 60° each); angles in degrees, 0 = 3 o'clock, clockwise (screen y down) */
function arcPath(r, a0, a1) {
  const n = Math.ceil((a1 - a0) / 60), d = (a1 - a0) / n, k = (4 / 3) * Math.tan((d * Math.PI) / 720) * r;
  const pts = [], inT = [], outT = [];
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + i * d) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    pts.push([r * c, r * s]); outT.push([-s * k, c * k]); inT.push([s * k, -c * k]);
  }
  return { pts, inT, outT };
}

// ───────────────────────── S08 Section 05 – back-tax risk (B: a marker travels along a drawn arc) ─────────────────────────
export function S08() {
  const S = scene('S08', 'S08 05 Rủi ro truy thu', 150, 'paper');
  S.mark(0, 'VO: Thứ năm, rủi ro truy thu: nhận diện những vấn đề có thể phát sinh nghĩa vụ thuế bổ sung.');
  S.sfx = [[0, 'whoosh_b', -10], [6, 'impact_soft', -9], [30, 'sweep', -16], [60, 'riser_short', -15], [92, 'digital_impact', -8], [106, 'pop_a', -11]];
  const { PN } = stage(S, { sid: 'S08', n: 5, title: 'Rủi ro truy thu', sub: 'Nhận diện nghĩa vụ thuế tiềm ẩn', caption: 'Nhận diện vấn đề có thể phát sinh\nnghĩa vụ thuế bổ sung.', land: 0 });
  const hd = S.add(text({ id: 'S08_hd', name: 'TXT – Phân tích truy thu (placeholder)', parent: PN, str: 'Phân tích truy thu · 2022 – 2024', font: 'SB', size: 24, color: P.sub, tf: { position: [-310, -300] } }));
  reveal(hd, { unit: 'line', at: 28, y: 10, blur: 6, dur: 10 });
  const GC = [0, 40], R = 228;
  const band = (bid, a0, a1, color, at, w = 34) => S.add(shape({ id: bid, name: `SHP – gauge ${bid.slice(-5)}`, parent: PN, tf: { position: GC }, items: [pathItem({ ...arcPath(R, a0, a1), stroke: color, strokeW: w, cap: 'butt', trim: drawOn(at, 14) })] }));
  band('S08_track', 180, 360, P.line, 30, 34);
  band('S08_green', 180, 240, LV.g[2], 40); band('S08_amber', 240, 300, LV.a[2], 46); band('S08_red', 300, 360, LV.r[2], 52);
  [['Thấp', -R, 96], ['Trung bình', 0, -R - 34], ['Cao', R, 96]].forEach(([s, x, y], i) => {
    const t = S.add(text({ id: `S08_lb${i}`, name: `TXT – ${s}`, parent: PN, str: s, font: 'SB', size: 22, color: P.sub, align: 'center', tf: { position: [GC[0] + x, GC[1] + y] } }));
    reveal(t, { unit: 'line', at: 44 + i * 6, y: 10, blur: 6, dur: 10 });
  });
  // the marker travels the arc (rotating parent), then the level reads out
  const NE = S.add(nul('S08_NEEDLE', 'GRP – needle', GC, { rotation: keys([K(0, -90, 'HOLD'), ...through([[60, -90], [76, 0], [94, 62]])]), opacity: keys(tw(0, 100, 56, 6)) }, { parent: PN, mb: true }));
  S.add(rect({ id: 'S08_nl', name: 'SHP – needle', parent: NE.id, size: [8, 170], radius: 4, fill: C.ink, tf: { position: [0, -96] } }));
  S.add(circle({ id: 'S08_tip', name: 'SHP – marker', parent: NE.id, d: 44, fill: C.white, stroke: LV.r[2], strokeW: 9, tf: { position: [0, -R] } }));
  S.add(circle({ id: 'S08_hub', name: 'SHP – hub', parent: PN, d: 40, fill: C.ink, tf: { position: GC, scale: keys(popScale(56, 112, 10)) } }));
  add(S, pill({ id: 'S08_lv', parent: PN, x: 0, y: -40, str: 'Mức rủi ro: Cao', size: 24, fill: LV.r[0], color: LV.r[1], dot: LV.r[2], at: 94 }));
  const amt = S.add(text({ id: 'S08_amt', name: 'TXT – 461.000.000 đ (placeholder)', parent: PN, str: '461.000.000 đ', font: 'B', size: 56, color: C.ink, align: 'center', tracking: -10, tf: { position: [0, 196] } }));
  reveal(amt, { unit: 'line', at: 96, y: 18, blur: 10, dur: 12 });
  const al = S.add(text({ id: 'S08_al', name: 'TXT – Nghĩa vụ có thể phát sinh', parent: PN, str: 'Nghĩa vụ có thể phát sinh', font: 'M', size: 24, color: P.sub, align: 'center', tf: { position: [0, 238] } }));
  reveal(al, { unit: 'line', at: 100, y: 10, blur: 6, dur: 10 });
  ['Chi phí', 'Hóa đơn', 'Doanh thu'].forEach((s, i) => add(S, pill({ id: `S08_src${i}`, parent: PN, x: -212 + i * 212, y: 316, str: s, size: 24, fill: P.orangeBg, color: P.orangeInk, at: 106 + i * 4 })));
  return S;
}

// ───────────────────────── S09 Report + three levels (B: depth scatter → gather; B: widget fans into colour variants) ─────────────────────────
const CRIT = [['Kê khai thuế', 'g', 'Đạt'], ['Hóa đơn điện tử', 'a', 'Lưu ý'], ['Chi phí hợp lệ', 'r', 'Rủi ro'], ['Lao động & BHXH', 'g', 'Đạt'], ['Rủi ro truy thu', 'a', 'Lưu ý']];
export function S09() {
  const S = scene('S09', 'S09 Báo cáo 5 tiêu chí – Xanh • Vàng • Đỏ', 210);
  S.mark(0, 'VO: Sau rà soát, doanh nghiệp nhận được báo cáo đánh giá năm tiêu chí và bảng phân loại rủi ro ba cấp độ: Xanh, Vàng, Đỏ.');
  S.sfx = [[2, 'whoosh_a', -12], [44, 'swoosh', -11], [62, 'impact_soft', -8], [108, 'whoosh_b', -11], [124, 'whoosh_a', -10], [142, 'swoosh', -11], [170, 'pop_a', -8], [182, 'pop_b', -8], [194, 'pop_c', -8]];
  add(S, wordLine({ id: 'S09_t1', y: 176, size: 76, font: 'B', exit: { at: 108, y: 40 }, words: words('Báo cáo đánh giá 5 tiêu chí', 10, 5, { 5: C.brand }) }));
  // title swap (research A): the new line grows from ~45 % through blur
  const T2 = S.add(text({ id: 'S09_t2', name: 'TXT – Phân loại rủi ro', str: 'Phân loại rủi ro', font: 'B', size: 84, align: 'center', tracking: -15,
    tf: { position: keys([K(112, [960, 130], 'EXPO_OUT'), K(126, [960, 180])]), scale: keys([K(112, 45, 'EXPO_OUT'), K(126, 100)]), opacity: keys([K(0, 0, 'HOLD'), K(112, 0, 'EXPO_OUT'), K(117, 100)]) },
    fx: { blur: keys([K(112, 20, 'EXPO_OUT'), K(126, 0)]) }, mb: true }));
  void T2;
  // five section cards scattered in depth (scale + blur = depth, as in research B), then gathered into one report
  const SC = [[330, 380, 0.82, 4], [1590, 330, 1.12, 0], [420, 830, 1.0, 2], [1520, 820, 0.86, 4], [960, 960, 1.08, 0]];
  SC.forEach(([x, y, s, b], k) => {
    const t = 4 + k * 5;
    const G = S.add(nul(`S09_s${k}`, `GRP – section ${k + 1} card`, [x, y], {
      position: [x, y], px: keys([K(t + 2, x + (x < 960 ? -260 : 260), 'SNAPPY_ENTER_20_80'), K(t + 18, x, 'HOLD'), K(44, x, 'PRO75'), K(64, 960)]),
      py: keys([K(t, y + 300, 'PUNCHY_ENTER_15_85'), K(t + 16, y, 'HOLD'), K(48, y, 'PUNCHY_ENTER_15_85'), K(66, 590)]),
      scale: keys([K(t, s * 80, 'EXPO_OUT'), K(t + 18, s * 100, 'HOLD'), K(44, s * 100, 'PRO75'), K(64, 40)]),
      rotation: keys([K(t, [-8, 6, -5, 7, 3][k], 'EXPO_OUT'), K(t + 18, [-4, 3, -2, 4, 1][k], 'HOLD'), K(44, [-4, 3, -2, 4, 1][k], 'PRO75'), K(64, 0)]),
      opacity: keys([K(0, 0, 'HOLD'), K(t, 0, 'EXPO_OUT'), K(t + 5, 100, 'HOLD'), K(58, 100, 'FAST_EXIT_80_20'), K(64, 0)]),
    }, { mb: true }));
    S.add(card({ id: `S09_s${k}_bg`, name: 'SHP – section card', parent: G.id, w: 340, h: 180, r: 30, ...(b ? { fx: { blur: b } } : {}) }));
    const a = S.add(text({ id: `S09_s${k}_n`, name: `TXT – 0${k + 1}`, parent: G.id, str: `0${k + 1}`, font: 'XB', size: 44, color: C.brand, tracking: -20, tf: { position: [-140, -12] } }));
    const c = S.add(text({ id: `S09_s${k}_t`, name: `TXT – ${CRIT[k][0]}`, parent: G.id, str: CRIT[k][0], font: 'B', size: 28, color: C.ink, tf: { position: [-140, 34] } }));
    if (b) { a.fx = { blur: b }; c.fx = { blur: b }; }
  });
  const RP = S.add(nul('S09_REPORT', 'GRP – report', [960, 600], {
    position: keys([K(0, [960, 600], 'HOLD'), K(110, [960, 600], 'EXPO_OUT'), K(128, [560, 610])]),
    scale: keys([K(58, 88, 'EXPO_OUT'), K(70, 100, 'HOLD'), K(110, 100, 'EXPO_OUT'), K(128, 90)]),
    opacity: keys([K(0, 0, 'HOLD'), K(58, 0, 'EXPO_OUT'), K(63, 100)]),
  }, { mb: true }));
  S.add(card({ id: 'S09_rp_bg', name: 'SHP – report card', parent: RP.id, w: 660, h: 720, r: 48 }));
  S.add(text({ id: 'S09_rp_h', name: 'TXT – Báo cáo rà soát', parent: RP.id, str: 'Báo cáo rà soát', font: 'B', size: 38, color: C.ink, tf: { position: [-266, -272] } }));
  S.add(text({ id: 'S09_rp_s', name: 'TXT – Công ty TNHH ABC · Kỳ 2025 (placeholder)', parent: RP.id, str: 'Công ty TNHH ABC · Kỳ 2025', font: 'M', size: 22, color: P.sub, tf: { position: [-266, -234] } }));
  S.add(rect({ id: 'S09_rp_div', name: 'SHP – divider', parent: RP.id, size: [560, 2], fill: P.line, tf: { position: [0, -200] } }));
  CRIT.forEach(([nm, lv, st], i) => {
    const y = -134 + i * 96, t = 70 + i * 4;
    S.add(circle({ id: `S09_rd${i}`, name: 'SHP – status dot', parent: RP.id, d: 22, fill: LV[lv][2], tf: { position: [-256, y], scale: keys(popScale(t, 120, 10)) } }));
    const a = S.add(text({ id: `S09_rn${i}`, name: `TXT – ${nm}`, parent: RP.id, str: nm, font: 'SB', size: 28, color: C.ink, tf: { position: [-224, y + 10] } }));
    reveal(a, { unit: 'line', at: t, x: 30, blur: 8, dur: 12 });
    add(S, pill({ id: `S09_rs${i}`, parent: RP.id, x: 196, y, str: st, size: 22, fill: LV[lv][0], color: LV[lv][1], at: t + 14 }));
  });
  // three level widgets rise together, then fan out (measured on research B)
  const L3 = [['Xanh', 'An toàn', '2', 'g', -300, 170], ['Đỏ', 'Rủi ro cao', '1', 'r', 300, 194], ['Vàng', 'Cần lưu ý', '2', 'a', 0, 182]];
  L3.forEach(([w, d, nb, lv, dx, hit], i) => {
    const X = 1340;
    const G = S.add(nul(`S09_lv${i}`, `GRP – level ${w}`, [X + dx, 610], {
      position: [X + dx, 610], py: keys([K(124, 1160, 'PUNCHY_ENTER_15_85'), K(152, 610)]), px: dx ? keys([K(142, X, 'PRO75'), K(164, X + dx)]) : X,
      rotation: keys([K(124, [-5, 5, 0][i], 'EXPO_OUT'), K(150, [-3, 3, 0][i], 'IOS'), K(166, 0)]),
      scale: keys([K(124, 100, 'HOLD'), K(hit, 100, 'EXTREME_SNAP_90_90'), K(hit + 6, 106, 'PRO75'), K(hit + 14, 100)]),
      opacity: keys([K(0, 0, 'HOLD'), K(124, 0, 'EXPO_OUT'), K(129, 100)]),
    }, { mb: true }));
    S.add(card({ id: `S09_lv${i}_bg`, name: `SHP – level card ${w}`, parent: G.id, w: 276, h: 400, r: 40, fill: LV[lv][0], shadow: { opacity: 0.14, dist: 16, soft: 44 } }));
    S.add(circle({ id: `S09_lv${i}_dot`, name: 'SHP – level dot', parent: G.id, d: 30, fill: LV[lv][2], tf: { position: [-96, -142] } }));
    const tw_ = S.add(text({ id: `S09_lv${i}_w`, name: `TXT – ${w}`, parent: G.id, str: w, font: 'B', size: 46, color: LV[lv][1], tracking: -10, tf: { position: [-112, -66] } }));
    tw_.accents = [{ from: 0, to: 0, color: LV[lv][2], at: hit, dur: 6 }];
    S.add(text({ id: `S09_lv${i}_d`, name: `TXT – ${d}`, parent: G.id, str: d, font: 'M', size: 24, color: LV[lv][1], tf: { position: [-112, -26] } }));
    S.add(text({ id: `S09_lv${i}_n`, name: `TXT – ${nb} tiêu chí (placeholder)`, parent: G.id, str: nb, font: 'XB', size: 128, color: LV[lv][1], tracking: -20, tf: { position: [-118, 124] } }));
    S.add(text({ id: `S09_lv${i}_u`, name: 'TXT – tiêu chí', parent: G.id, str: 'tiêu chí', font: 'M', size: 24, color: LV[lv][1], tf: { position: [-112, 164] } }));
  });
  return S;
}

// ───────────────────────── S10 Time + priority (A: pills with rolling labels re-sort themselves) ─────────────────────────
export function S10() {
  const S = scene('S10', 'S10 Thời gian xử lý & khuyến nghị ưu tiên', 180);
  S.mark(0, 'VO: Đi kèm là thời gian xử lý đề xuất và danh sách khuyến nghị theo thứ tự ưu tiên, giúp xác định vấn đề cần giải quyết trước.');
  S.sfx = [[4, 'click_a', -12], [16, 'whoosh_b', -12], [40, 'tick', -12], [66, 'swoosh', -12], [86, 'whoosh_a', -10], [106, 'pop_a', -11], [140, 'click_b', -8], [166, 'whoosh_b', -11]];
  add(S, wordLine({ id: 'S10_t1', y: 232, size: 76, font: 'B', exit: { at: 64, y: 40 }, words: words('Thời gian xử lý đề xuất', 4, 4) }));
  add(S, wordLine({ id: 'S10_t2', y: 232, size: 76, font: 'B', exit: { at: 160 }, words: words('Khuyến nghị theo ưu tiên', 70, 6, { 'ưu': C.brand, 'tiên': C.brand }) }));
  const TASKS = [['Điều chỉnh hóa đơn sai MST', 'a', '15 ngày', 1], ['Duy trì đối chiếu lương – BHXH', 'g', '30 ngày', 3], ['Bổ sung chứng từ chi phí quảng cáo', 'r', '7 ngày', 0], ['Đánh giá nghĩa vụ truy thu tiềm ẩn', 'a', '15 ngày', 2]];
  const Y = (r) => 388 + r * 138;
  TASKS.forEach(([s, lv, d, fin], i) => {
    const at = 14 + i * 4, y0 = Y(i), y1 = Y(fin), top = fin === 0, up = fin < i;
    const pos = [K(at, [960, y0 + 220], 'M3_DECEL'), K(at + 16, [960, y0], 'HOLD'), K(86, [960, y0], 'PRO75'), K(104, [960, y1], 'HOLD')];
    pos.push(...(top ? [K(166, [960, y1], 'PRO75'), K(180, [960, 540])] : [K(166, [960, y1], 'FAST_EXIT_80_20'), K(178, [960, y1 + 120])]));
    const op = [K(0, 0, 'HOLD'), K(at, 0, 'EXPO_OUT'), K(at + 5, 100, 'HOLD')];
    if (!top) op.push(K(134, 100, 'EXPO_OUT'), K(144, 55, 'HOLD'), K(166, 55, 'FAST_EXIT_80_20'), K(176, 0));
    const G = S.add(nul(`S10_p${i}`, `GRP – task pill: ${s}`, [960, y0], { position: keys(pos), opacity: keys(op), scale: up ? keys([K(86, 100, 'PRO75'), K(95, 103, 'PRO75'), K(104, 100)]) : 100 }, { mb: true }));
    S.add(card({ id: `S10_p${i}_bg`, name: 'SHP – task pill', parent: G.id, r: 56, size: top ? keys([K(166, [1120, 112], 'PRO75'), K(180, [520, 112])]) : [1120, 112], shadow: { opacity: 0.1, dist: 12, soft: 36 } }));
    const kids = top ? { opacity: fadeAt(158, 8) } : {};
    S.add(circle({ id: `S10_p${i}_dot`, name: 'SHP – priority dot', parent: G.id, d: 26, fill: LV[lv][2], tf: { position: [-500, 0], ...kids } }));
    S.add(text({ id: `S10_p${i}_t`, name: `TXT – ${s}`, parent: G.id, str: s, font: 'SB', size: 34, color: C.ink, tf: { position: [-468, 12], ...kids } }));
    S.add(rect({ id: `S10_p${i}_chip`, name: 'SHP – time chip', parent: G.id, size: [176, 64], radius: 32, fill: LV[lv][0], tf: { position: [444, 0], ...kids } }));
    const rl = roll({ id: `S10_p${i}_d`, parent: G.id, x: 444, y: 9, size: 26, items: [{ s: '—', at: at + 10, c: P.sub }, { s: d, at: 40 + i * 6, c: LV[lv][1] }] });
    if (top) rl.forEach((t) => (t.tf.opacity = fadeAt(158, 8)));
    add(S, rl);
  });
  for (let r = 0; r < 4; r++) {
    S.add(circle({ id: `S10_rk${r}`, name: `SHP – rank ${r + 1}`, d: 60, fill: r ? '#B9C6F2' : C.brand, tf: { position: [336, Y(r)], scale: keys(popScale(106 + r * 4, 116, 12)), opacity: fadeAt(158, 8) } }));
    const t = S.add(text({ id: `S10_rkn${r}`, name: `TXT – ${r + 1}`, str: `${r + 1}`, font: 'B', size: 30, color: C.white, align: 'center', tf: { position: [336, Y(r) + 11], opacity: fadeAt(158, 8) } }));
    reveal(t, { unit: 'line', at: 110 + r * 4, y: 8, blur: 6, dur: 8 });
  }
  S.add(shape({ id: 'S10_focus', name: 'SHP – focus ring', tf: { position: [960, Y(0)], opacity: fadeAt(158, 8) }, items: [pathItem({ ...rrectPath(1140, 132, 66), stroke: C.brand, strokeW: 4, trim: drawOn(130, 16) })] }));
  add(S, pill({ id: 'S10_first', x: 1390, y: Y(0) - 92, str: 'Giải quyết trước', size: 24, fill: P.orangeBg, color: P.orangeInk, at: 140, tf: { opacity: fadeAt(158, 8) } }));
  return S;
}

// ───────────────────────── S11 Expert session (A: pill expands into a player frame with captions) ─────────────────────────
export function S11() {
  const S = scene('S11', 'S11 Buổi trình bày cùng chuyên gia', 240);
  S.mark(0, 'VO: Đặc biệt, một buổi trình bày trực tiếp cùng chuyên gia AIPOWER Finance giúp doanh nghiệp làm rõ kết quả và định hướng xử lý.');
  S.sfx = [[18, 'click_a', -10], [36, 'swoosh', -10], [60, 'impact_soft', -10], [74, 'pop_a', -11], [150, 'click_b', -12], [192, 'click_b', -12], [224, 'whoosh_a', -10]];
  S.add(bloom('S11_bloom', [960, 500], [1700, 860], '#DFE7FF', { tf: { opacity: keys([K(30, 0, 'SINE'), K(70, 100, 'HOLD'), K(214, 100, 'FAST_EXIT_80_20'), K(226, 0)]) } }));
  const PL = S.add(nul('S11_P', 'GRP – player', [960, 540], {
    position: keys([K(0, [960, 540], 'HOLD'), K(36, [960, 540], 'PRO75'), K(58, [960, 470], 'HOLD'), K(222, [960, 470], 'PRO75'), K(240, [960, 540])]),
    scale: keys([K(0, 100, 'HOLD'), K(222, 100, 'PRO75'), K(240, 42)]),
  }, { mb: true }));
  S.add(card({ id: 'S11_bg', name: 'SHP – pill → player frame', parent: PL.id, r: 36,
    size: keys([K(0, [520, 112], 'HOLD'), K(16, [520, 112], 'EXPO_OUT'), K(28, [780, 112], 'HOLD'), K(36, [780, 112], 'PRO75'), K(58, [1240, 700])]) }));
  add(S, roll({ id: 'S11_pl', parent: PL.id, y: 17, size: 46, font: 'B', items: [{ s: 'Đặc biệt', at: 0, c: C.ink }, { s: 'Buổi trình bày trực tiếp', at: 18, c: C.ink, out: 36 }] }));
  // screen content
  const show = (t) => keys([K(0, 0, 'HOLD'), K(t, 0, 'EXPO_OUT'), K(t + 8, 100)]);
  S.add(shape({ id: 'S11_dots', name: 'SHP – window dots', parent: PL.id, tf: { opacity: show(56) }, items: [0, 1, 2].map((i) => ({ kind: 'ellipse', pos: [-584 + i * 24, -316], size: [12, 12], fill: P.line })) }));
  const wt = S.add(text({ id: 'S11_wt', name: 'TXT – tiêu đề phiên (placeholder)', parent: PL.id, str: 'Trình bày kết quả rà soát · Công ty TNHH ABC', font: 'SB', size: 22, color: P.sub, tf: { position: [-520, -308] } }));
  reveal(wt, { unit: 'line', at: 60, y: 8, blur: 6, dur: 10 });
  add(S, pill({ id: 'S11_live', parent: PL.id, x: 548, y: -316, str: 'TRỰC TIẾP', size: 18, fill: P.redBg, color: P.redInk, dot: LV.r[2], at: 62 }));
  S.add(rect({ id: 'S11_slide', name: 'SHP – slide panel', parent: PL.id, size: [820, 540], radius: 28, fill: P.panel, tf: { position: [-170, 0], opacity: show(58) } }));
  const sh = S.add(text({ id: 'S11_sh', name: 'TXT – Kết quả rà soát', parent: PL.id, str: 'Kết quả rà soát', font: 'B', size: 40, color: C.ink, tf: { position: [-540, -190] } }));
  reveal(sh, { unit: 'line', at: 66, x: 30, blur: 10, dur: 12 });
  [['Chi phí hợp lệ', 'r', 'Rủi ro cao'], ['Hóa đơn điện tử', 'a', 'Cần điều chỉnh'], ['Kê khai thuế', 'g', 'Đạt']].forEach(([nm, lv, st], i) => {
    const y = -110 + i * 84, t = 72 + i * 4;
    S.add(rect({ id: `S11_row${i}`, name: 'SHP – result row', parent: PL.id, size: [740, 68], radius: 20, fill: C.white, tf: { position: [-170, y], opacity: show(t) } }));
    S.add(circle({ id: `S11_rd${i}`, name: 'SHP – status dot', parent: PL.id, d: 18, fill: LV[lv][2], tf: { position: [-512, y], opacity: show(t + 2) } }));
    const a = S.add(text({ id: `S11_rn${i}`, name: `TXT – ${nm}`, parent: PL.id, str: nm, font: 'SB', size: 26, color: C.ink, tf: { position: [-488, y + 9] } }));
    reveal(a, { unit: 'line', at: t + 2, x: 24, blur: 6, dur: 10 });
    add(S, pill({ id: `S11_rs${i}`, parent: PL.id, x: 90, y, str: st, size: 20, fill: LV[lv][0], color: LV[lv][1], at: t + 8 }));
  });
  // expert tile, speaking
  S.add(rect({ id: 'S11_ex', name: 'SHP – expert tile', parent: PL.id, size: [300, 540], radius: 28, fill: P.brandBg, tf: { position: [440, 0], opacity: show(60) } }));
  S.add(circle({ id: 'S11_av', name: 'SHP – expert avatar', parent: PL.id, d: 150, fill: C.brand, stroke: C.white, strokeW: 6, tf: { position: [440, -96], scale: keys(popScale(70, 110, 14)) } }));
  const ini = S.add(text({ id: 'S11_ini', name: 'TXT – CFO', parent: PL.id, str: 'CFO', font: 'XB', size: 40, color: C.white, align: 'center', tf: { position: [440, -82] } }));
  reveal(ini, { unit: 'line', at: 74, y: 10, blur: 6, dur: 10 });
  const en = S.add(text({ id: 'S11_en', name: 'TXT – Chuyên gia AIPOWER', parent: PL.id, str: 'Chuyên gia AIPOWER', font: 'SB', size: 24, color: C.ink, align: 'center', tf: { position: [440, 30] } }));
  const er = S.add(text({ id: 'S11_er', name: 'TXT – CFO · Tư vấn thuế', parent: PL.id, str: 'CFO · Tư vấn thuế', font: 'M', size: 20, color: P.sub, align: 'center', tf: { position: [440, 62] } }));
  reveal(en, { unit: 'line', at: 78, y: 10, blur: 6, dur: 10 }); reveal(er, { unit: 'line', at: 81, y: 10, blur: 6, dur: 10 });
  const rr = rng(1101); // VAR-S11-VOICE: seeded speaking bars (decorative, never on text)
  [0, 1, 2, 3, 4].forEach((i) => {
    const sk = [K(0, [100, 30], 'HOLD')];
    for (let f = 84 + i * 2; f < 218; f += 6 + Math.floor(rr() * 4)) sk.push(K(f, [100, 30 + Math.round(rr() * 100)], 'SINE'));
    S.add(rect({ id: `S11_vb${i}`, name: 'SHP – voice bar', parent: PL.id, size: [10, 44], radius: 5, fill: C.brand, tf: { position: [400 + i * 20, 140], scale: keys(sk), opacity: show(84) } }));
  });
  // captions inside the frame (research A: text appearing inside the player)
  S.add(rect({ id: 'S11_capbg', name: 'SHP – caption band', parent: PL.id, size: [520, 64], radius: 32, fill: C.white, tf: { position: [-170, 214], opacity: show(146) } }));
  add(S, roll({ id: 'S11_cap', parent: PL.id, x: -170, y: 226, size: 32, font: 'M', items: [{ s: 'Làm rõ kết quả', at: 150, c: C.ink }, { s: 'Định hướng xử lý', at: 192, c: C.ink, out: 222 }] }));
  S.add(rect({ id: 'S11_prog_tr', name: 'SHP – progress track', parent: PL.id, size: [1180, 6], radius: 3, fill: P.line, tf: { position: [0, 320], opacity: show(58) } }));
  S.add(shape({ id: 'S11_prog', name: 'SHP – progress (placeholder)', parent: PL.id, items: [rectItem({ pos: [590, 0], size: [1180, 6], radius: 3, fill: C.brand })], tf: { position: [-590, 320], scale: keys(tw([2, 100], [47, 100], 58, 164, 'SINE')), opacity: show(58) } }));
  // title row under the frame
  add(S, wordLine({ id: 'S11_t', x: 340, y: 892, size: 46, font: 'B', align: 'left', exit: { at: 220 }, words: words('01 buổi trình bày với chuyên gia CFO AIPOWER', 76, 4, { 'CFO': C.brand, 'AIPOWER': C.brand }) }));
  add(S, logo({ id: 'S11_LOGO', x: 364, y: 958, h: 36, variant: 'mark', at: 104, anim: 'none', tf: { opacity: keys([K(0, 0, 'HOLD'), K(104, 0, 'EXPO_OUT'), K(112, 100, 'HOLD'), K(220, 100, 'FAST_EXIT_80_20'), K(228, 0)]) } }));
  const ch = S.add(text({ id: 'S11_ch', name: 'TXT – AIPOWER Finance', str: 'AIPOWER Finance', font: 'SB', size: 28, color: C.ink, tf: { position: [400, 968] } }));
  reveal(ch, { unit: 'line', at: 106, x: 24, blur: 8, dur: 12 }); exitText(ch, { at: 220, dur: 8, y: -20, blur: 10 });
  add(S, pill({ id: 'S11_badge', x: 400 + measure('AIPOWER Finance', 'SB', 28) + 120, y: 958, str: 'Chuyên gia CFO', size: 22, fill: P.brandBg, color: C.brand, at: 112, tf: { opacity: fadeAt(220, 8) } }));
  // hand-off to S12: only the frame, slide, expert tile and avatar survive the shrink into the grid's centre cell
  const KEEP = new Set(['S11_bg', 'S11_slide', 'S11_ex', 'S11_av']);
  for (const l of S.layers) {
    if (l.parent !== 'S11_P' || KEEP.has(l.id)) continue;
    const o = l.tf.opacity;
    l.tf.opacity = Array.isArray(o) && o.length && o[0].t != null
      ? (o[o.length - 1].t < 214 ? keys([...o.map((k, i) => (i === o.length - 1 ? { ...k, e: 'HOLD' } : k)), K(214, o[o.length - 1].v, 'FAST_EXIT_80_20'), K(222, 0)]) : o)
      : fadeAt(214, 8);
  }
  return S;
}

// ───────────────────────── S12 System (C: dashed grid of screens; A: cards land) ─────────────────────────
const CELLS = [
  ['Sổ cái', 'icon_docs', 'Bút toán tháng 08', '1.284'], ['Hóa đơn đầu vào', 'icon_invoice', 'Đã đối chiếu', '342'], ['Hóa đơn đầu ra', 'icon_invoice', 'Đã phát hành', '518'], ['Ngân hàng', 'icon_coin', 'Số dư cuối kỳ', '2,4 tỷ'], ['Hợp đồng', 'icon_contract', 'Đang hiệu lực', '36'],
  ['Bảng lương', 'icon_calculator', 'Kỳ 08/2025', '48 NV'], ['Chứng từ', 'icon_folder', 'Đã lưu trữ', '1.920'], null, ['Báo cáo thuế', 'icon_chart', 'Quý III/2025', 'Đã nộp'], ['Công nợ', 'icon_coin', 'Phải thu', '860 tr'],
  ['Tài sản', 'icon_lock', 'Khấu hao', '24 TS'], ['Dòng tiền', 'icon_chart', 'Tháng 08', '+320 tr'], ['BHXH', 'icon_shield', 'Đã đóng', '48 NV'], ['Lịch thuế', 'icon_calendar', 'Hạn nộp', '20/10'], ['Kiểm soát', 'icon_target', 'Rủi ro mở', '3'],
];
export function S12() {
  const S = scene('S12', 'S12 Hệ thống kế toán – thuế minh bạch', 210);
  S.mark(0, 'VO: AIPOWER Finance đồng hành xây dựng hệ thống kế toán – thuế minh bạch, chủ động tuân thủ và kiểm soát rủi ro ngay từ hoạt động thường ngày.');
  S.sfx = [[2, 'whoosh_b', -12], [10, 'pop_c', -14], [44, 'click_a', -11], [84, 'impact_soft', -8], [120, 'impact_soft', -8], [152, 'impact_soft', -8], [160, 'click_b', -13]];
  const G = S.add(nul('S12_GRID', 'GRP – grid of daily work', [0, 0], { position: keys(tw([0, 0], [-70, -36], 0, 210, 'SINE')) }));
  // dashed cell boundaries with a slight barrel bow (research C)
  const bow = 26, lines = [];
  for (const x of [-540, 60, 660, 1260, 1860, 2460]) { const b = Math.sign(x - 960) * bow * 4 / 3; lines.push(pathItem({ pts: [[x, -120], [x, 1200]], outT: [[b, 440], [0, 0]], inT: [[0, 0], [b, -440]], stroke: '#C9D1DF', strokeW: 2, dash: [10, 12] })); }
  for (const y of [0, 360, 720, 1080]) { const b = Math.sign(y - 540) * bow * 4 / 3; lines.push(pathItem({ pts: [[-560, y], [2480, y]], outT: [[1010, b], [0, 0]], inT: [[0, 0], [-1010, b]], stroke: '#C9D1DF', strokeW: 2, dash: [10, 12] })); }
  S.add(shape({ id: 'S12_lines', name: 'SHP – dashed cell lines', parent: G.id, items: lines, tf: { opacity: keys(tw(0, 100, 0, 16)) } }));
  const rr = rng(1201); // VAR-S12-BARS: seeded mini-chart heights
  CELLS.forEach((c, k) => {
    const i = (k % 5) - 2, j = Math.floor(k / 5) - 1, x = 960 + i * 600, y = 540 + j * 360, ring_ = Math.max(Math.abs(i), Math.abs(j));
    const at = ring_ === 0 ? 0 : (ring_ === 1 ? 4 : 14) + Math.round(rr() * 6);
    const CG = S.add(nul(`S12_c${k}`, `GRP – cell ${c ? c[0] : 'buổi trình bày'}`, [x, y], ring_ ? { scale: keys(tw(90, 100, at, 14)), opacity: keys([K(0, 0, 'HOLD'), K(at, 0, 'EXPO_OUT'), K(at + 6, 100)]) } : {}, { parent: G.id }));
    S.add(card({ id: `S12_c${k}_bg`, name: 'SHP – cell card', parent: CG.id, w: 520, h: 294, r: 16, shadow: { opacity: 0.1, dist: 10, soft: 30 } }));
    if (!c) { // continuity: the S11 player, shrunk into the centre cell
      S.add(rect({ id: 'S12_mini_sl', name: 'SHP – mini slide', parent: CG.id, size: [344, 227], radius: 12, fill: P.panel, tf: { position: [-71, 0] } }));
      S.add(rect({ id: 'S12_mini_ex', name: 'SHP – mini expert tile', parent: CG.id, size: [126, 227], radius: 12, fill: P.brandBg, tf: { position: [185, 0] } }));
      S.add(circle({ id: 'S12_mini_av', name: 'SHP – mini avatar', parent: CG.id, d: 63, fill: C.brand, tf: { position: [185, -40] } }));
      return;
    }
    S.add(icon({ id: `S12_c${k}_i`, name: `ICON – ${c[0]}`, parent: CG.id, asset: c[1], w: 72, tf: { position: [-196, -78] } }));
    S.add(text({ id: `S12_c${k}_t`, name: `TXT – ${c[0]}`, parent: CG.id, str: c[0], font: 'B', size: 32, color: C.ink, tf: { position: [-146, -66] } }));
    S.add(text({ id: `S12_c${k}_l`, name: `TXT – ${c[2]} (placeholder)`, parent: CG.id, str: c[2], font: 'M', size: 22, color: P.sub, tf: { position: [-220, 20] } }));
    S.add(text({ id: `S12_c${k}_v`, name: `TXT – ${c[3]} (placeholder)`, parent: CG.id, str: c[3], font: 'B', size: 40, color: C.ink, tracking: -10, tf: { position: [-220, 76] } }));
    S.add(shape({ id: `S12_c${k}_ch`, name: 'SHP – mini chart (placeholder)', parent: CG.id, items: [0, 1, 2, 3].map((b) => { const h = 30 + Math.round(rr() * 70); return rectItem({ pos: [110 + b * 34, 96 - h / 2], size: [22, h], radius: 6, fill: b === 3 ? C.brand : '#C9D4F5' }); }) }));
  });
  // dim the grid, then the system's three qualities land on it (research A card landing)
  S.add(rect({ id: 'S12_dim', name: 'SHP – light veil', size: [1920, 1080], fill: '#F5F7FB', tf: { position: [960, 540], opacity: keys(tw(0, 86, 22, 16, 'SINE')) } })); // veil lands before any text sits on the grid
  const ey = S.add(text({ id: 'S12_ey', name: 'TXT – AIPOWER Finance đồng hành', str: 'AIPOWER Finance đồng hành xây dựng', font: 'M', size: 34, color: P.sub, align: 'center', tf: { position: [960, 196] } }));
  reveal(ey, { unit: 'word', at: 36, gap: 4, y: 12, blur: 8, dur: 12 });
  add(S, wordLine({ id: 'S12_h', y: 284, size: 72, font: 'B', words: words('hệ thống kế toán – thuế', 50, 5) }));
  [['Minh bạch kế toán – thuế', 'icon_chart', P.brandBg, 84], ['Chủ động tuân thủ', 'icon_shield', P.mint, 120], ['Kiểm soát rủi ro', 'icon_target', P.orangeBg, 152]].forEach(([s, ico, tint, at], i) => {
    const y = 438 + i * 138;
    const V = S.add(nul(`S12_v${i}`, `GRP – value ${s}`, [960, y], cardTf(at, [960, y], { s0: 60, dy: 180, dx: -20, rot: -4 }), { mb: true }));
    S.add(card({ id: `S12_v${i}_bg`, name: 'SHP – value pill', parent: V.id, w: 880, h: 116, r: 58, shadow: { opacity: 0.16, dist: 16, soft: 44 } }));
    S.add(circle({ id: `S12_v${i}_d`, name: 'SHP – icon disc', parent: V.id, d: 84, fill: tint, tf: { position: [-380, 0] } }));
    S.add(icon({ id: `S12_v${i}_i`, name: `ICON – ${s}`, parent: V.id, asset: ico, w: 60, tf: { position: [-380, 0] } }));
    S.add(text({ id: `S12_v${i}_t`, name: `TXT – ${s}`, parent: V.id, str: s, font: 'B', size: 46, color: C.ink, tracking: -10, tf: { position: [-312, 16] } }));
  });
  add(S, wordLine({ id: 'S12_f', y: 892, size: 36, font: 'M', color: P.sub, tracking: 0, enter: { x: 40, blur: 12, dur: 12 }, words: words('Ngay từ hoạt động thường ngày', 156, 3) }));
  return S;
}

// ───────────────────────── S13 CTA (A: timer card lands, morphs into a pill; A: mark → lockup) ─────────────────────────
export function S13() {
  const S = scene('S13', 'S13 CTA – Tư vấn sơ bộ miễn phí 30 phút', 150);
  S.mark(0, 'VO: Đăng ký tư vấn sơ bộ miễn phí ba mươi phút cùng AIPOWER Finance để tìm hiểu giải pháp phù hợp với doanh nghiệp.');
  S.sfx = [[0, 'whoosh_b', -10], [6, 'impact_soft', -8], [10, 'riser_short', -18], [46, 'swoosh', -10], [62, 'click_a', -8], [68, 'boom_logo', -9], [122, 'pop_c', -12]];
  S.add(bloom('S13_bloom', [960, 640], [1500, 700], '#DCE5FF', { tf: { opacity: keys(tw(0, 100, 0, 40, 'SINE')) } }));
  const CN = S.add(nul('S13_CARD', 'GRP – timer card → CTA', [960, 620], cardTf(0, [960, 620]), { mb: true }));
  S.add(card({ id: 'S13_bg', name: 'SHP – timer card → CTA pill', parent: CN.id, r: 66, fill: keys([K(48, C.white, 'PRO75'), K(60, C.brand)]),
    size: keys([K(0, [780, 300], 'HOLD'), K(46, [780, 300], 'PRO75'), K(64, [1280, 136])]), shadow: { opacity: 0.18, dist: 20, soft: 56 } }));
  const RG = S.add(nul('S13_RING', 'GRP – ring timer', [-230, 0], { position: keys([K(46, [-230, 0], 'PRO75'), K(64, [-560, 0])]), scale: keys([K(46, 100, 'PRO75'), K(64, 42)]) }, { parent: CN.id }));
  S.add(ring({ id: 'S13_ring', parent: RG.id, r: 96, w: 16, at: 8, dur: 34, track: P.line }));
  S.layers[S.layers.length - 1].items[0].stroke = keys([K(48, P.line, 'PRO75'), K(60, '#5A72C8')]);
  S.layers[S.layers.length - 1].items[1].stroke = keys([K(48, C.brand, 'PRO75'), K(60, C.white)]);
  const n30 = S.add(text({ id: 'S13_30', name: 'TXT – 30', parent: RG.id, str: '30', font: 'B', size: 72, color: C.ink, align: 'center', tracking: -20, tf: { position: [0, 18], opacity: fadeAt(44, 6) } }));
  reveal(n30, { unit: 'char', at: 10, gap: 3, y: 20, blur: 10, dur: 12 });
  const ph = S.add(text({ id: 'S13_ph', name: 'TXT – phút', parent: RG.id, str: 'phút', font: 'M', size: 24, color: P.sub, align: 'center', tf: { position: [0, 54], opacity: fadeAt(44, 6) } }));
  reveal(ph, { unit: 'line', at: 16, y: 10, blur: 6, dur: 10 });
  const a = S.add(text({ id: 'S13_tv', name: 'TXT – Tư vấn sơ bộ', parent: CN.id, str: 'Tư vấn sơ bộ', font: 'B', size: 50, color: C.ink, tracking: -10, tf: { position: [-80, -6] } }));
  reveal(a, { unit: 'word', at: 14, gap: 5, x: 50, blur: 14, dur: 14 }); exitText(a, { at: 44, dur: 8, y: -24, blur: 10 });
  add(S, pill({ id: 'S13_free', parent: CN.id, x: -80 + 92, y: 60, str: 'Miễn phí', size: 26, fill: P.mint, color: P.mintInk, at: 26, tf: { opacity: fadeAt(44, 6) } }));
  const cta = S.add(text({ id: 'S13_cta', name: 'TXT – Đăng ký tư vấn sơ bộ miễn phí 30 phút', parent: CN.id, str: 'Đăng ký tư vấn sơ bộ miễn phí 30 phút', font: 'B', size: 44, color: C.white, align: 'center', tracking: -5, tf: { position: [50, 16] } }));
  reveal(cta, { unit: 'line', at: 58, y: 24, blur: 12, dur: 12 });
  accent(cta, 8, 9, '#FFC88F');
  S.add(shape({ id: 'S13_pulse', name: 'SHP – CTA pulse ring', parent: CN.id, items: [pathItem({ ...rrectPath(1300, 156, 78), stroke: '#8FA3E8', strokeW: 4 })],
    tf: { scale: keys([K(118, 100, 'EXPO_OUT'), K(138, 108)]), opacity: keys([K(0, 0, 'HOLD'), K(118, 70, 'EXPO_OUT'), K(138, 0)]) } }));
  add(S, logo({ id: 'S13_LOGO', x: 960, y: 360, h: 84, at: 68, slide: true, trace: true })); // recipe 2: Trim Paths trace, the fill is the untouched logo
  add(S, wordLine({ id: 'S13_sub', y: 806, size: 38, font: 'M', color: P.sub, tracking: 0, enter: { x: 40, blur: 12, dur: 12 }, words: words('Tìm hiểu giải pháp phù hợp với doanh nghiệp', 86, 3) }));
  return S;
}
