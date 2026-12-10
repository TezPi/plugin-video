// Scenes S08–S13. Frames are scene-local (30 fps). Layers listed bottom -> top.
import { C, K, tw, keys, text, reveal, exitText, accent, popScale, stagger, measure } from './lib.mjs';
import { scene, shape, rect, circle, card, icon, logo, header, title, tickPts, rrectPath, drawOn, rectItem, ellItem, pathItem, dataRows, label, pill, tracker } from './kit.mjs';
const add = (S, arr) => arr.forEach((l) => S.add(l));

const nul = (id, name, pos, tf = {}, o = {}) => ({ type: 'null', id, name, tf: { position: pos, ...tf }, ...o });
const glow = (radius = 10, intensity = 1.2) => ({ radius, intensity });
const exitWorld = (id, at, d = 10, dy = 0) => nul(id, 'GRP – scene content (exit)', [0, 0], {
  position: keys([K(0, [0, 0], 'HOLD'), K(at, [0, 0], 'EXIT'), K(at + d, [0, dy])]), opacity: keys([K(0, 100, 'HOLD'), K(at, 100, 'EXIT'), K(at + d, 0)]) });
const GREEN = '#169C57', AMBER_T = '#B87D00', RED = '#E03131';
const bob = (t0, t1, amp = 6, base = [0, 0]) => { // idle breathing for decorative layers only (P2 x P3 ruling)
  const k = []; let up = true;
  for (let t = t0; t < t1; t += 30) { k.push(K(t, [base[0], base[1] + (up ? -amp : amp)], 'SINE')); up = !up; }
  return k;
};

// ───────────────────────── S08 05 Rủi ro truy thu (enters on a flash) ─────────────────────────
export function S08() {
  const S = scene('S08', 'S08 Section 05 – Rủi ro truy thu', 150, 'light');
  S.mark(0, 'VO: Thứ năm, rủi ro truy thu: nhận diện những vấn đề có thể phát sinh nghĩa vụ thuế bổ sung.');
  S.sfx = [[3, 'impact_soft', -6], [32, 'whoosh_a', -12], [56, 'scan', -13], [130, 'click_b', -8]];
  const Wd = S.add(exitWorld('S08_WORLD', 138, 10, 0));
  for (const l of header({ sid: 'S08', num: '05.', title: 'RỦI RO TRUY THU', sub: 'Nhận diện nghĩa vụ thuế tiềm ẩn', at: 16, theme: 'light', style: 'rise', seed: 81 })) { l.parent = Wd.id; S.add(l); }
  for (const l of tracker({ sid: 'S08', active: 5, prev: 4, at: 20, y: 772, parent: Wd.id })) S.add(l);
  const BX = 1326, BY = 590, BW = 880, BH = 660;
  const B = S.add(nul('S08_BOARD', 'GRP – analysis board', [BX, BY], { scale: keys(tw(94, 100, 28, 18, 'IOS')), opacity: keys([K(0, 0, 'HOLD'), K(28, 0), K(36, 100)]) }, { parent: Wd.id }));
  S.add(card({ id: 'S08_board_bg', name: 'SHP – board panel', parent: B.id, w: BW, h: BH, r: 28 }));
  S.add(rect({ id: 'S08_slot', name: 'SHP – warning slot', parent: B.id, size: [76, 76], radius: 18, fill: '#FDECEC', tf: { position: [-374, -266] } }));
  S.add(label({ id: 'S08_bh', name: 'TXT – PHÂN TÍCH RỦI RO TRUY THU', parent: B.id, str: 'PHÂN TÍCH RỦI RO TRUY THU', font: 'XB', size: 26, color: C.ink, x: -318, y: -264 }));
  S.add(label({ id: 'S08_bs', name: 'TXT – phạm vi dữ liệu (placeholder)', parent: B.id, str: 'Dữ liệu 2022 – 2024 · Công ty TNHH ABC', font: 'M', size: 17, color: C.ink3, x: -318, y: -236 }));
  S.add(rect({ id: 'S08_div', name: 'SHP – divider', parent: B.id, size: [800, 2], radius: 1, fill: C.line, tf: { position: [0, -206] } }));
  const R0 = -146, RS = 62;
  S.add(shape({ id: 'S08_zebra', name: 'SHP – row backgrounds', parent: B.id, items: [0, 2].map((i) => rectItem({ pos: [0, R0 + i * RS - 8], size: [812, 50], radius: 10, fill: '#F3F6FB' })) }));
  for (const l of dataRows({ id: 'S08_rows', name: 'exposure', parent: B.id, x0: -390, x1: 390, y0: R0, step: RS, size: 21, lf: 'SB', lc: C.ink, at: 40, seed: 82, rows: [
    ['Chi phí không đủ điều kiện khấu trừ', '120.000.000'], ['Hóa đơn đầu vào rủi ro', '85.000.000'], ['Chênh lệch doanh thu', '210.000.000'], ['Lương chưa đóng BHXH', '46.000.000']] })) S.add(l);
  S.add(rect({ id: 'S08_div2', name: 'SHP – divider', parent: B.id, size: [800, 2], radius: 1, fill: C.line, tf: { position: [0, 86] } }));
  for (const l of dataRows({ id: 'S08_tot', name: 'total exposure', parent: B.id, x0: -390, x1: 390, y0: 132, step: 40, size: 23, lf: 'B', vf: 'XB', lc: C.ink, vc: RED, at: 60, rows: [['Nghĩa vụ có thể phát sinh', '461.000.000']] })) S.add(l);
  // risk scale: green / amber / red, pointer is data -> monotone curve, no overshoot
  S.add(shape({ id: 'S08_scale', name: 'SHP – risk scale', parent: B.id, tf: { position: [0, 214] }, items: [
    rectItem({ pos: [-262, 0], size: [252, 18], radius: 9, fill: C.green }), rectItem({ pos: [0, 0], size: [252, 18], radius: 9, fill: C.amber }), rectItem({ pos: [262, 0], size: [252, 18], radius: 9, fill: C.red })] }));
  [['Thấp', -262], ['Trung bình', 0], ['Cao', 262]].forEach(([s, x], i) => S.add(label({ id: `S08_sl${i + 1}`, name: `TXT – ${s}`, parent: B.id, str: s, font: 'SB', size: 17, color: C.ink3, align: 'center', x, y: 258 })));
  S.add(shape({ id: 'S08_ptr', name: 'SHP – risk pointer', parent: B.id, items: [pathItem({ pts: [[-14, -20], [14, -20], [0, 0]], closed: true, fill: C.ink })],
    tf: { position: keys([K(0, [-340, 196], 'HOLD'), K(100, [-340, 196], 'PRO75'), K(112, [-20, 196], 'HOLD'), K(116, [-20, 196], 'PRO75'), K(130, [262, 196])]), opacity: keys([K(0, 0, 'HOLD'), K(96, 0), K(100, 100)]) } }));
  // data chips travel from the figures into the scale
  [0, 2, 3].forEach((r, k) => {
    const at = 88 + k * 3;
    S.add(rect({ id: `S08_chip${k + 1}`, name: 'SHP – data chip', parent: B.id, size: [44, 14], radius: 7, fill: C.brand400,
      tf: { position: keys(tw([300, R0 - 8 + r * RS], [262, 214], at, 16, 'IOS')), opacity: keys([K(0, 0, 'HOLD'), K(at, 0), K(at + 3, 100, 'HOLD'), K(at + 12, 100, 'EXIT'), K(at + 17, 0)]) } }));
  });
  // red warning: hits big, then is filed into the board's slot
  const WN = S.add(nul('S08_WARN', 'GRP – red warning', [BX, 520], {
    position: keys([K(0, [BX, 520], 'HOLD'), K(32, [BX, 520], 'IOS'), K(52, [BX - 374, BY - 264])]),
    scale: keys([...popScale(3, 110, 16), K(32, 100, 'IOS'), K(52, 17)]),
  }, { parent: Wd.id, mb: true }));
  S.add(shape({ id: 'S08_tri', name: 'SHP – warning triangle', parent: WN.id, items: [pathItem({ pts: [[0, -120], [140, 120], [-140, 120]], closed: true, fill: C.red, stroke: C.red, strokeW: 44, join: 'round' })], fx: { glow: glow(12, 0.9) } }));
  S.add(text({ id: 'S08_excl', name: 'TXT – !', str: '!', font: 'XB', size: 160, color: C.white, align: 'center', parent: WN.id, tf: { position: [0, 104] } }));
  const P = (k) => [BX + 330, BY + R0 - 8 + k * RS + 30];
  S.add(icon({ id: 'S08_MAG', name: 'ICON – magnifier', asset: 'icon_magnifier', w: 170, parent: Wd.id, mb: true, in: 50, tf: {
    position: keys([K(52, [1960, 1000], 'M3_DECEL'), K(64, P(0), 'HOLD'), K(72, P(0), 'PRO75'), K(82, P(2), 'HOLD'), K(88, P(2), 'PRO75'), K(98, P(3))]) } }));
  return S;
}

// ───────────────────────── S09 Report: 5 criteria, 3 risk levels ─────────────────────────
// One placeholder dataset across S09–S11: Kê khai = Đạt, Hóa đơn = Lưu ý, Chi phí = Rủi ro, BHXH = Đạt, Truy thu = Lưu ý (2 / 2 / 1).
export function S09() {
  const S = scene('S09', 'S09 Report – 5 tiêu chí, 3 cấp độ', 210, 'light');
  S.mark(0, 'VO: Sau rà soát, doanh nghiệp nhận được báo cáo đánh giá năm tiêu chí và bảng phân loại rủi ro ba cấp độ: Xanh, Vàng, Đỏ.');
  const LIT = [152, 168, 184];
  const so = stagger(5, 91, 2, 4);
  S.sfx = [[0, 'whoosh_b', -9], [36, 'swoosh', -11], [LIT[0], 'pop_a', -9], [LIT[1], 'pop_b', -9], [LIT[2], 'pop_c', -9]];
  const RX = 600, RY = 560;
  const from = [[-260, 160], [520, -260], [1260, -220], [-240, 980], [1000, 1340]], rot = [-24, 18, 26, -16, 14], ico = ['icon_docs', 'icon_invoice', 'icon_coin', 'icon_contract', 'icon_warning'];
  const MN = ['Kê khai thuế', 'Hóa đơn', 'Chi phí', 'Lao động', 'Truy thu'];
  from.forEach((p, i) => {
    const t0 = 2 + so[i], end = [RX - 24 + i * 12, RY + 24 - i * 12];
    const G = S.add(nul(`S09_M${i + 1}`, `GRP – criterion card 0${i + 1}`, end, {
      position: keys(tw(p, end, t0, 20, 'M3_DECEL')), rotation: keys(tw(rot[i], (i % 2 ? 2 : -2), t0, 22, 'M3_DECEL')),
      scale: keys([K(0, 100, 'HOLD'), K(34, 100, 'EXIT'), K(46, 70)]), opacity: keys([K(0, 100, 'HOLD'), K(36, 100, 'EXIT'), K(46, 0)]),
    }, { mb: true }));
    S.add(card({ id: `S09_M${i + 1}_bg`, name: 'SHP – mini card', parent: G.id, w: 320, h: 200, r: 22 }));
    S.add(icon({ id: `S09_M${i + 1}_ico`, name: `ICON – ${ico[i]}`, asset: ico[i], w: 92, parent: G.id, tf: { position: [-92, -16] } }));
    S.add(label({ id: `S09_M${i + 1}_n`, name: `TXT – ${MN[i]}`, parent: G.id, str: MN[i], font: 'XB', size: 24, color: C.ink, x: -32, y: -20 }));
    S.add(label({ id: `S09_M${i + 1}_s`, name: `TXT – Tiêu chí 0${i + 1}`, parent: G.id, str: `Tiêu chí 0${i + 1}`, font: 'M', size: 16, color: C.ink3, x: -32, y: 8 }));
    S.add(rect({ id: `S09_M${i + 1}_bar`, name: 'SHP – mini track', parent: G.id, size: [256, 10], radius: 5, fill: C.chip, tf: { position: [0, 62] } }));
  });
  // report -> rotates slightly -> widens into the risk dashboard
  const R = S.add(nul('S09_REP', 'GRP – report / dashboard (3D)', [RX, RY], {
    scale: keys(tw(70, 100, 36, 18, 'IOS')), opacity: keys([K(0, 0, 'HOLD'), K(36, 0), K(42, 100)]),
    ry: keys([K(0, 0, 'HOLD'), K(56, 0, 'PRO75'), K(72, -20, 'PRO75'), K(92, 0)]),
  }, { threeD: true }));
  const repCard = S.add(card({ id: 'S09_rep_bg', name: 'SHP – report → dashboard card', parent: R.id, w: 460, h: 600, r: 26 }));
  repCard.items[0].size = keys([K(0, [460, 600], 'HOLD'), K(70, [460, 600], 'PRO75'), K(96, [760, 600])]);
  const RC = S.add(nul('S09_RC', 'GRP – report content', [0, 0], { opacity: keys([K(0, 100, 'HOLD'), K(66, 100, 'EXIT'), K(76, 0)]) }, { parent: R.id }));
  S.add(label({ id: 'S09_rh', name: 'TXT – BÁO CÁO RÀ SOÁT', parent: RC.id, str: 'BÁO CÁO RÀ SOÁT', font: 'XB', size: 28, color: C.brand, x: -196, y: -238 }));
  S.add(label({ id: 'S09_rs', name: 'TXT – doanh nghiệp (placeholder)', parent: RC.id, str: 'Công ty TNHH ABC · Kỳ 2025', font: 'M', size: 16, color: C.ink3, x: -196, y: -210 }));
  S.add(rect({ id: 'S09_rdiv', name: 'SHP – divider', parent: RC.id, size: [400, 2], radius: 1, fill: C.line, tf: { position: [0, -182] } }));
  S.add(shape({ id: 'S09_rz', name: 'SHP – row backgrounds', parent: RC.id, items: [0, 2, 4].map((i) => rectItem({ pos: [0, -124 + i * 64 - 7], size: [408, 50], radius: 10, fill: '#F3F6FB' })) }));
  for (const l of dataRows({ id: 'S09_rrows', name: 'report criteria', parent: RC.id, x0: -190, x1: 190, y0: -124, step: 64, size: 19, lf: 'SB', lc: C.ink, rows: [
    ['01  Kê khai thuế', 'Đạt', GREEN], ['02  Hóa đơn điện tử', 'Lưu ý', AMBER_T], ['03  Chi phí hợp lệ', 'Rủi ro', RED], ['04  Lao động & BHXH', 'Đạt', GREEN], ['05  Rủi ro truy thu', 'Lưu ý', AMBER_T]] })) S.add(l);
  S.add(label({ id: 'S09_rf', name: 'TXT – trang (placeholder)', parent: RC.id, str: 'Trang 1/6 · Bảo mật', font: 'M', size: 14, color: C.ink3, align: 'center', x: 0, y: 262 }));
  // dashboard
  const DB = S.add(nul('S09_DB', 'GRP – dashboard content', [0, 0], { opacity: keys([K(0, 0, 'HOLD'), K(86, 0), K(98, 100)]) }, { parent: R.id }));
  S.add(label({ id: 'S09_dh', name: 'TXT – TỔNG QUAN RỦI RO', parent: DB.id, str: 'TỔNG QUAN RỦI RO', font: 'XB', size: 28, color: C.ink, x: -330, y: -238 }));
  S.add(label({ id: 'S09_ds', name: 'TXT – 5 tiêu chí · 3 cấp độ', parent: DB.id, str: '5 tiêu chí · phân loại 3 cấp độ', font: 'M', size: 16, color: C.ink3, x: -330, y: -210 }));
  S.add(rect({ id: 'S09_ddiv', name: 'SHP – divider', parent: DB.id, size: [700, 2], radius: 1, fill: C.line, tf: { position: [0, -182] } }));
  const col = [C.green, C.amber, C.red], tcol = [GREEN, AMBER_T, RED], pct = [40, 40, 20], LV = ['An toàn', 'Cần lưu ý', 'Rủi ro cao'], CNT = ['2 tiêu chí', '2 tiêu chí', '1 tiêu chí'];
  const TW = 566, TL = -236;
  col.forEach((c, i) => {
    const y = -100 + i * 132, at = LIT[i];
    S.add(circle({ id: `S09_s${i + 1}`, name: 'SHP – status disc', parent: DB.id, d: 64, fill: keys([K(0, C.line, 'HOLD'), K(at, C.line, 'PRO75'), K(at + 6, c)]), tf: { position: [-292, y], scale: keys([K(0, 100, 'HOLD'), K(at, 100, 'PRO75'), K(at + 6, 112, 'EXPO_OUT'), K(at + 14, 100)]) } }));
    const lv = S.add(label({ id: `S09_lv${i + 1}`, name: `TXT – ${LV[i]}`, parent: DB.id, str: LV[i], font: 'B', size: 24, color: C.ink, x: TL, y: y - 12 }));
    lv.accents = [{ from: 0, to: 2, color: tcol[i], at, dur: 6 }];
    S.add(label({ id: `S09_cn${i + 1}`, name: `TXT – ${CNT[i]}`, parent: DB.id, str: CNT[i], font: 'SB', size: 18, color: C.ink3, align: 'right', x: TL + TW, y: y - 12 }));
    S.add(rect({ id: `S09_t${i + 1}`, name: 'SHP – level track', parent: DB.id, size: [TW, 20], radius: 10, fill: C.chip, tf: { position: [TL + TW / 2, y + 22] } }));
    const fw = TW * pct[i] / 100;
    const fb = S.add(rect({ id: `S09_f${i + 1}`, name: 'SHP – level fill', parent: DB.id, size: [fw, 20], radius: 10, fill: c, tf: { position: [TL, y + 22], scale: keys([K(0, [0, 100], 'HOLD'), K(at, [0, 100], 'EXPO_OUT'), K(at + 18, [100, 100])]) } }));
    fb.items[0].pos = [fw / 2, 0];
    if (i === 0) S.add(shape({ id: 'S09_g_tick', name: 'SHP – tick', parent: DB.id, tf: { position: [-292, y] }, items: [pathItem({ pts: tickPts(36), stroke: C.white, strokeW: 6, cap: 'round', join: 'round', trim: drawOn(at + 4, 10) })] }));
    if (i === 1) S.add(text({ id: 'S09_a_ex', name: 'TXT – !', str: '!', font: 'XB', size: 40, color: C.white, align: 'center', parent: DB.id, tf: { position: [-292, y + 14], opacity: keys(tw(0, 100, at + 4, 6)) } }));
    if (i === 2) S.add(shape({ id: 'S09_r_x', name: 'SHP – cross', parent: DB.id, tf: { position: [-292, y] }, items: [
      pathItem({ pts: [[-11, -11], [11, 11]], stroke: C.white, strokeW: 6, cap: 'round', trim: drawOn(at + 4, 8) }), pathItem({ pts: [[11, -11], [-11, 11]], stroke: C.white, strokeW: 6, cap: 'round', trim: drawOn(at + 7, 8) })] }));
  });
  // right column copy
  const T1 = S.add(title({ id: 'S09_T1', name: 'TXT – BÁO CÁO ĐÁNH GIÁ 5 TIÊU CHÍ', str: 'BÁO CÁO ĐÁNH GIÁ\n5 TIÊU CHÍ', font: 'XB', size: 68, color: C.ink, tracking: -10, leading: 86, at: 14, seed: 92, tf: { position: [1064, 380] } }));
  accent(T1, 4, 4, C.brand);
  const T2 = S.add(title({ id: 'S09_T2', name: 'TXT – PHÂN LOẠI RỦI RO', str: 'PHÂN LOẠI RỦI RO', font: 'XB', size: 52, color: C.ink, tracking: -5, at: 104, seed: 93, tf: { position: [1064, 620] } }));
  // locked copy "🟢 Xanh – 🟡 Vàng – 🔴 Đỏ": emoji discs are drawn as shapes (font has no emoji)
  const parts = [['Xanh –', GREEN, C.green], ['Vàng –', AMBER_T, C.amber], ['Đỏ', RED, C.red]];
  let x = 1064; const tl = [T1, T2];
  parts.forEach(([s, tc, dc], i) => {
    S.add(circle({ id: `S09_dot${i + 1}`, name: `SHP – ${s.split(' ')[0]} dot`, d: 30, fill: dc, tf: { position: [x + 15, 700], scale: keys(popScale(LIT[i], 116, 10)) } }));
    const t = S.add(text({ id: `S09_L${i + 1}`, name: `TXT – ${s}`, str: s, font: 'B', size: 46, color: C.ink, tf: { position: [x + 42, 716] } }));
    reveal(t, { unit: 'word', at: LIT[i] + 2, gap: 5, y: 16, blur: 10, dur: 12 }); accent(t, 0, 0, tc); tl.push(t);
    x += 42 + measure(s, 'B', 46) + 26;
  });
  for (const t of tl) exitText(t, { at: 202, dur: 8, y: -16, blur: 8 });
  for (let i = 1; i <= 3; i++) S.layers.find((l) => l.id === `S09_dot${i}`).tf.opacity = keys([K(0, 100, 'HOLD'), K(202, 100, 'EXIT'), K(210, 0)]);
  return S;
}

// ───────────────────────── S10 Priority list + proposed timeline ─────────────────────────
export function S10() {
  const S = scene('S10', 'S10 Recommendations – ưu tiên & thời gian', 180, 'light');
  S.mark(0, 'VO: Đi kèm là thời gian xử lý đề xuất và danh sách khuyến nghị theo thứ tự ưu tiên, giúp xác định vấn đề cần giải quyết trước.');
  S.sfx = [[2, 'swoosh', -12], [22, 'pop_c', -10], [72, 'whoosh_a', -14], [132, 'tick', -8]];
  const Wd = S.add(exitWorld('S10_WORLD', 164, 12, 0));
  const CX = 560, CY = 600;
  const Cd = S.add(nul('S10_CARD', 'GRP – action plan', [CX, CY], { position: keys(tw([600, 560], [CX, CY], 0, 24, 'PRO75')) }, { parent: Wd.id }));
  const cb = S.add(card({ id: 'S10_card_bg', name: 'SHP – dashboard → action plan card', parent: Cd.id, w: 760, h: 600, r: 26 }));
  cb.items[0].size = keys(tw([760, 600], [740, 660], 0, 24, 'PRO75'));
  // the dashboard's level bars collapse (morph out)
  S.add(shape({ id: 'S10_old', name: 'SHP – previous level bars', parent: Cd.id, tf: { opacity: keys(tw(100, 0, 2, 10, 'EXIT')), scale: keys(tw([100, 100], [100, 0], 2, 12, 'EXIT')) },
    items: [C.green, C.amber, C.red].map((c, i) => rectItem({ pos: [-236 + 566 * [0.4, 0.4, 0.2][i] / 2, -78 + i * 132], size: [566 * [0.4, 0.4, 0.2][i], 20], radius: 10, fill: c })) }));
  const hd = S.add(nul('S10_HEAD', 'GRP – plan header', [0, 0], { opacity: keys(tw(0, 100, 14, 8)) }, { parent: Cd.id }));
  S.add(label({ id: 'S10_hh', name: 'TXT – KẾ HOẠCH XỬ LÝ', parent: hd.id, str: 'KẾ HOẠCH XỬ LÝ', font: 'XB', size: 26, color: C.ink, x: -330, y: -278 }));
  S.add(label({ id: 'S10_hs', name: 'TXT – 4 khuyến nghị (placeholder)', parent: hd.id, str: '4 khuyến nghị · sắp xếp theo mức ưu tiên', font: 'M', size: 16, color: C.ink3, x: -330, y: -250 }));
  // tasks start unsorted, then sort by priority (red, amber, amber, green). Rest-to-rest moves: 75/75.
  const slotY = (k) => -164 + k * 126;
  const tasks = [
    { c: C.amber, tc: AMBER_T, from: 0, to: 1, t: 'Điều chỉnh hóa đơn sai MST', s: 'Hóa đơn điện tử · Cần lưu ý', d: '15 ngày' },
    { c: C.green, tc: GREEN, from: 1, to: 3, t: 'Duy trì đối chiếu lương – BHXH', s: 'Lao động & BHXH · An toàn', d: '30 ngày' },
    { c: C.amber, tc: AMBER_T, from: 3, to: 2, t: 'Đánh giá nghĩa vụ truy thu tiềm ẩn', s: 'Rủi ro truy thu · Cần lưu ý', d: '15 ngày' },
    { c: C.red, tc: RED, from: 2, to: 0, t: 'Bổ sung chứng từ chi phí quảng cáo', s: 'Chi phí hợp lệ · Rủi ro cao', d: '7 ngày' },
  ];
  const ap = stagger(4, 101, 2, 4), mv = stagger(4, 102, 3, 6);
  tasks.forEach((t, i) => {
    const y0 = slotY(t.from), y1 = slotY(t.to), a = 16 + ap[i], m = 74 + mv[i];
    const G = S.add(nul(`S10_T${i + 1}`, `GRP – task: ${t.t}`, [0, y1], {
      position: keys([K(a, [-30, y0], 'EXPO_OUT'), K(a + 16, [0, y0], 'HOLD'), K(m, [0, y0], 'PRO75'), K(m + 22, [0, y1])]), opacity: keys(tw(0, 100, a, 8)),
    }, { parent: Cd.id }));
    S.add(rect({ id: `S10_T${i + 1}_bg`, name: 'SHP – task row', parent: G.id, size: [676, 106], radius: 18, fill: C.paper }));
    S.add(rect({ id: `S10_T${i + 1}_tag`, name: 'SHP – priority tag', parent: G.id, size: [14, 64], radius: 7, fill: t.c, tf: { position: [-314, 0] } }));
    S.add(label({ id: `S10_T${i + 1}_t`, name: `TXT – ${t.t} (placeholder)`, parent: G.id, str: t.t, font: 'B', size: 22, color: C.ink, x: -286, y: -4 }));
    S.add(label({ id: `S10_T${i + 1}_s`, name: `TXT – ${t.s}`, parent: G.id, str: t.s, font: 'M', size: 16, color: C.ink3, x: -286, y: 24 }));
    for (const l of pill({ id: `S10_T${i + 1}_d`, parent: G.id, x: 262, y: 0, str: t.d, size: 18, font: 'B', fill: C.white, color: t.tc })) if (typeof l === 'object') S.add(l);
  });
  // the red task becomes the first thing to fix: focus frame
  S.add(shape({ id: 'S10_FOCUS', name: 'SHP – focus frame (first to fix)', parent: Cd.id, tf: { position: [0, slotY(0)] }, fx: { glow: glow(8, 1) },
    items: [pathItem({ ...rrectPath(696, 124, 24), stroke: C.brand, strokeW: 4, cap: 'round', trim: drawOn(130, 20) })] }));
  // proposed handling timeline (right): bar length = days (14 px / day)
  const TX = 1150;
  S.add(shape({ id: 'S10_axis', name: 'SHP – timeline axis', parent: Wd.id, items: [pathItem({ pts: [[TX, 300], [TX, 880]], stroke: C.line, strokeW: 4, cap: 'round', trim: drawOn(12, 28) })] }));
  const days = [7, 15, 15, 30], cols = [C.red, C.amber, C.amber, C.green], no = stagger(4, 103, 2, 4);
  const SL = ['Chứng từ chi phí quảng cáo', 'Hóa đơn sai MST', 'Nghĩa vụ truy thu tiềm ẩn', 'Đối chiếu lương – BHXH'];
  days.forEach((dd, i) => {
    const y = 380 + i * 146, at = 20 + no[i] + i * 3, w = dd * 14;
    S.add(circle({ id: `S10_n${i + 1}`, name: 'SHP – timeline node', parent: Wd.id, d: 26, fill: C.white, stroke: C.brand, strokeW: 4, tf: { position: [TX, y], scale: keys(popScale(at, 120, 10)) } }));
    S.add(label({ id: `S10_l${i + 1}`, name: `TXT – ${SL[i]} (placeholder)`, parent: Wd.id, str: SL[i], font: 'SB', size: 20, color: C.ink2, x: TX + 40, y: y - 28, at: at + 4 }));
    const b = S.add(rect({ id: `S10_b${i + 1}`, name: 'SHP – duration bar', parent: Wd.id, size: [w, 26], radius: 13, fill: cols[i], tf: { position: [TX + 40, y + 6], scale: keys([K(0, [0, 100], 'HOLD'), K(at + 4, [0, 100], 'EXPO_OUT'), K(at + 22, [100, 100])]) } }));
    b.items[0].pos = [w / 2, 0];
    S.add(label({ id: `S10_dl${i + 1}`, name: `TXT – ${dd} ngày`, parent: Wd.id, str: `${dd} ngày`, font: 'B', size: 20, color: C.ink, x: TX + 56 + w, y: y + 13, at: at + 16 }));
  });
  S.add(icon({ id: 'S10_clock', name: 'ICON – clock', asset: 'icon_clock', w: 150, parent: Wd.id, tf: { position: [1680, 420], scale: keys(popScale(22, 116, 14)) } }));
  const tR = S.add(title({ id: 'S10_TR', name: 'TXT – THỜI GIAN XỬ LÝ ĐỀ XUẤT', str: 'THỜI GIAN XỬ LÝ ĐỀ XUẤT', font: 'XB', size: 44, color: C.ink, tracking: -5, at: 8, seed: 104, tf: { position: [TX - 50, 210] } }));
  const tL = S.add(title({ id: 'S10_TL', name: 'TXT – KHUYẾN NGHỊ THEO ƯU TIÊN', str: 'KHUYẾN NGHỊ THEO ƯU TIÊN', font: 'XB', size: 44, color: C.ink, tracking: -5, at: 62, seed: 105, tf: { position: [190, 210] } }));
  accent(tL, 3, 4, C.brand); accent(tR, 0, 1, C.brand);
  tR.parent = Wd.id; tL.parent = Wd.id;
  return S;
}

// ───────────────────────── S11 Expert session ─────────────────────────
export function S11() {
  const S = scene('S11', 'S11 Expert – trình bày với chuyên gia CFO', 240, 'light');
  S.mark(0, 'VO: Đặc biệt, một buổi trình bày trực tiếp cùng chuyên gia AIPOWER Finance giúp doanh nghiệp làm rõ kết quả và định hướng xử lý.');
  S.sfx = [[2, 'whoosh_b', -10], [70, 'swoosh', -12], [88, 'pop_a', -11], [120, 'tick', -8], [160, 'tick', -9]];
  const Wd = S.add(exitWorld('S11_WORLD', 226, 12, 0));
  const SX = 704, SY = 668;
  // the light page from S10 shrinks into the presentation screen
  S.add(shape({ id: 'S11_PAGE', name: 'SHP – report page → screen', parent: Wd.id, items: [rectItem({ size: keys(tw([1920, 1080], [880, 496], 2, 28, 'IOS')), radius: keys(tw(0, 20, 2, 28, 'IOS')), fill: C.white })], fx: { shadow: { color: C.ink, opacity: 0.16, dist: 18, soft: 50, dir: 180 } },
    tf: { position: keys(tw([960, 540], [SX, SY], 2, 28, 'IOS')) } }));
  const Sc = S.add(nul('S11_SCREEN', 'GRP – screen content', [SX, SY], { opacity: keys([K(0, 0, 'HOLD'), K(20, 0), K(34, 100)]) }, { parent: Wd.id }));
  S.add(label({ id: 'S11_sh', name: 'TXT – KẾT QUẢ RÀ SOÁT', parent: Sc.id, str: 'KẾT QUẢ RÀ SOÁT', font: 'XB', size: 24, color: C.ink, x: -396, y: -196 }));
  S.add(label({ id: 'S11_ss', name: 'TXT – doanh nghiệp (placeholder)', parent: Sc.id, str: 'Công ty TNHH ABC · Kỳ 2025', font: 'M', size: 15, color: C.ink3, x: -396, y: -172 }));
  add(S, pill({ id: 'S11_sp', parent: Sc.id, x: 330, y: -186, str: 'Buổi trình bày 01', size: 14, fill: '#E3E9FA', color: C.brand }));
  const res = [[-112, C.red, 'Chi phí hợp lệ', 'Rủi ro cao', RED], [-36, C.amber, 'Hóa đơn điện tử', 'Cần điều chỉnh', AMBER_T], [40, C.green, 'Kê khai thuế', 'Đạt', GREEN]];
  S.add(shape({ id: 'S11_rows_bg', name: 'SHP – result rows', parent: Sc.id, items: res.flatMap(([y, c]) => [rectItem({ pos: [0, y], size: [792, 58], radius: 12, fill: C.paper }), ellItem({ pos: [-370, y], size: [20, 20], fill: c })]) }));
  for (const l of dataRows({ id: 'S11_res', name: 'results', parent: Sc.id, x0: -346, x1: 376, y0: res[0][0] + 7, step: 76, size: 19, lf: 'SB', vf: 'B', lc: C.ink, rows: res.map((r) => [r[2], r[3], r[4]]) })) S.add(l);
  [60, 110, 80, 140, 120].forEach((h, i) => S.add(rect({ id: `S11_bar${i + 1}`, name: 'SHP – compliance bar', parent: Sc.id, size: [30, h * 0.6], radius: 4, fill: i === 3 ? C.brand : '#C9D4F5', tf: { position: [-381 + i * 44, 206 - h * 0.3] } })));
  S.add(label({ id: 'S11_cap', name: 'TXT – chart caption (placeholder)', parent: Sc.id, str: 'Mức độ tuân thủ theo kỳ', font: 'M', size: 14, color: C.ink3, x: -396, y: 230 }));
  S.add(label({ id: 'S11_nh', name: 'TXT – ĐỊNH HƯỚNG XỬ LÝ', parent: Sc.id, str: 'ĐỊNH HƯỚNG XỬ LÝ', font: 'B', size: 15, color: C.ink3, tracking: 80, x: -120, y: 118 }));
  S.add(label({ id: 'S11_nl', name: 'TXT – next steps (placeholder)', parent: Sc.id, str: '1. Bổ sung chứng từ chi phí quảng cáo\n2. Điều chỉnh hóa đơn sai MST', font: 'SB', size: 17, color: C.ink, leading: 30, x: -120, y: 152, at: 166 }));
  // highlight boxes on the key results (R6: box grows behind, frame draws on)
  const hl = (k, y, c, at) => {
    const b = S.add(rect({ id: `S11_HL${k}_box`, name: 'SHP – highlight box', parent: Sc.id, size: [800, 66], radius: 14, fill: c, fillOpacity: 14, tf: { position: [-400, y], scale: keys([K(0, [0, 100], 'HOLD'), K(at, [0, 100], 'EXPO_OUT'), K(at + 14, [100, 100])]) } }));
    b.items[0].pos = [400, 0];
    S.add(shape({ id: `S11_HL${k}_ring`, name: 'SHP – highlight frame', parent: Sc.id, tf: { position: [0, y] }, fx: { glow: glow(8, 1.2) }, items: [pathItem({ ...rrectPath(808, 76, 16), stroke: c, strokeW: 4, cap: 'round', trim: drawOn(at + 2, 18) })] }));
  };
  hl(1, res[0][0], C.orange, 120); hl(2, res[1][0], C.brand400, 160);
  S.add(shape({ id: 'S11_BEZEL', name: 'SHP – screen frame (emissive)', parent: Wd.id, tf: { position: [SX, SY] }, fx: { glow: glow(10, 1) }, items: [pathItem({ ...rrectPath(916, 532, 28), stroke: C.brand400, strokeW: 4, cap: 'round', trim: drawOn(26, 26) })] }));
  S.add(rect({ id: 'S11_stand', name: 'SHP – screen stand', parent: Wd.id, size: [240, 12], radius: 6, fill: C.line, tf: { position: [SX, SY + 296], opacity: keys(tw(0, 100, 40, 10)) } }));
  // expert + conversation
  const E = S.add(nul('S11_EXPERT', 'GRP – CFO expert', [1480, 660], { position: keys(tw([1700, 660], [1480, 660], 66, 20, 'IOS')), opacity: keys(tw(0, 100, 66, 8)) }, { parent: Wd.id }));
  S.add(circle({ id: 'S11_exp_disc', name: 'SHP – expert disc', parent: E.id, d: 320, fill: C.white, stroke: C.line, strokeW: 2, fx: { shadow: { color: C.ink, opacity: 0.14, dist: 16, soft: 44, dir: 180 } } }));
  S.add(icon({ id: 'S11_exp', name: 'ICON – expert', asset: 'icon_expert', w: 268, parent: E.id, tf: { position: [0, -12] } }));
  S.add(rect({ id: 'S11_tag', name: 'SHP – CFO tag', parent: E.id, size: [150, 48], radius: 24, fill: C.brand, tf: { position: [0, 178] } }));
  S.add(text({ id: 'S11_tag_t', name: 'TXT – CFO', str: 'CFO', font: 'B', size: 26, color: C.white, align: 'center', tracking: 80, parent: E.id, tf: { position: [0, 187] } }));
  S.add(label({ id: 'S11_exp_n', name: 'TXT – Chuyên gia AIPOWER Finance', parent: E.id, str: 'Chuyên gia AIPOWER Finance', font: 'B', size: 22, color: C.ink, align: 'center', x: 0, y: 252, at: 80 }));
  S.add(icon({ id: 'S11_chat', name: 'ICON – chat bubble', asset: 'icon_chat', w: 140, parent: Wd.id, tf: { position: keys([K(0, [1716, 424], 'HOLD'), ...bob(100, 226, 6, [1716, 424])]), scale: keys(popScale(86, 116, 14)) } }));
  S.add(icon({ id: 'S11_chat2', name: 'ICON – chat text', asset: 'icon_chat_text', w: 118, parent: Wd.id, tf: { position: keys([K(0, [1262, 440], 'HOLD'), ...bob(112, 226, 5, [1262, 440])]), scale: keys(popScale(98, 116, 14)) } }));
  // copy
  const T = S.add(title({ id: 'S11_T', name: 'TXT – 01 BUỔI TRÌNH BÀY VỚI CHUYÊN GIA CFO AIPOWER', str: '01 BUỔI TRÌNH BÀY\nVỚI CHUYÊN GIA CFO AIPOWER', font: 'XB', size: 56, color: C.ink, tracking: -10, leading: 70, at: 34, seed: 111, tf: { position: [160, 184] } }));
  accent(T, 0, 0, C.brand); accent(T, 7, 8, C.brand);
  const sub = S.add(text({ id: 'S11_SUB', name: 'TXT – Làm rõ kết quả – Định hướng xử lý', str: 'Làm rõ kết quả – Định hướng xử lý', font: 'M', size: 34, color: C.ink2, tf: { position: [162, 318] } }));
  reveal(sub, { unit: 'word', at: 120, gap: 3, y: 14, blur: 8, dur: 12 });
  sub.reveal.starts = sub.reveal.starts.map((s, i) => (i >= 4 ? s + 28 : s)); // second phrase waits for the second highlight
  T.parent = Wd.id; sub.parent = Wd.id;
  return S;
}

// ───────────────────────── S12 Governance model (zoom-out) ─────────────────────────
export function S12() {
  const S = scene('S12', 'S12 Model – minh bạch, tuân thủ, kiểm soát', 210, 'light');
  S.mark(0, 'VO: AIPOWER Finance đồng hành xây dựng hệ thống kế toán – thuế minh bạch, chủ động tuân thủ và kiểm soát rủi ro ngay từ hoạt động thường ngày.');
  const BEAT = [70, 108, 144];
  S.sfx = [[0, 'whoosh_a', -10], [BEAT[0], 'pop_a', -9], [BEAT[1], 'pop_b', -9], [BEAT[2], 'pop_c', -9], [186, 'impact_soft', -12]];
  const HX = 960, HY = 800;
  const Wd = S.add(nul('S12_WORLD', 'GRP – model (camera zoom-out)', [HX, HY], { position: keys(tw([960, 540], [HX, HY], 0, 40, 'M3_DECEL')), scale: keys(tw(210, 100, 0, 40, 'M3_DECEL')) }));
  // links: node row + three branches into the hub (drawn after the third beat)
  const items = [pathItem({ pts: [[-520, -470], [520, -470]], stroke: C.brand400, strokeW: 3, cap: 'round', trim: drawOn(150, 24) })];
  const ends = [[-70, -64], [0, -96], [70, -64]];
  [-520, 0, 520].forEach((x, i) => {
    const a = [x, -196], b = ends[i], at = 160 + i * 3;
    items.push(pathItem({ pts: [a, b], outT: [[0, 120], [0, 0]], inT: [[0, 0], [x === 0 ? 0 : -Math.sign(x) * -160, x === 0 ? -40 : -30]], stroke: C.brand400, strokeW: 3, cap: 'round', trim: drawOn(at, 22) }));
    items.push(ellItem({ pos: a, size: keys(tw([0, 0], [14, 14], at, 8)), fill: C.white, stroke: C.brand400, strokeW: 3 }));
  });
  S.add(shape({ id: 'S12_LINKS', name: 'SHP – governance links', parent: Wd.id, items }));
  // hub with the logo mark
  S.add(circle({ id: 'S12_hub_glow', name: 'SHP – hub ring (emissive)', parent: Wd.id, d: 214, fill: null, stroke: C.brand400, strokeW: 4, fx: { glow: glow(12, 1.4) }, tf: { opacity: keys([K(0, 0, 'HOLD'), K(184, 0, 'SINE'), K(194, 100, 'SINE'), K(210, 60)]) } }));
  S.add(circle({ id: 'S12_hub', name: 'SHP – hub disc', parent: Wd.id, d: 196, fill: C.white, stroke: C.line, strokeW: 2, fx: { shadow: { color: C.ink, opacity: 0.14, dist: 14, soft: 40, dir: 180 } } }));
  for (const l of logo({ id: 'S12_LOGO', x: 0, y: 0, h: 74, variant: 'mark', anim: 'none', parent: Wd.id, page: C.white })) S.add(l);
  S.add(title({ id: 'S12_HUBCAP', name: 'TXT – HỆ THỐNG KẾ TOÁN – THUẾ', str: 'HỆ THỐNG KẾ TOÁN – THUẾ', font: 'B', size: 24, color: C.ink2, align: 'center', tracking: 120, at: 170, seed: 125, parent: Wd.id, tf: { position: [0, 156] } }));
  const IC = ['icon_docs', 'icon_shield', 'icon_target'];
  const LB = ['MINH BẠCH KẾ TOÁN – THUẾ', 'CHỦ ĐỘNG TUÂN THỦ', 'KIỂM SOÁT RỦI RO'];
  [-520, 0, 520].forEach((x, i) => {
    const at = BEAT[i];
    S.add(circle({ id: `S12_O${i + 1}`, name: 'SHP – pillar slot (dashed)', parent: Wd.id, d: 204, fill: null, stroke: '#B9C4DD', strokeW: 2, tf: { position: [x, -470] } }));
    S.layers[S.layers.length - 1].items[0].dash = [6, 8];
    const G = S.add(nul(`S12_N${i + 1}`, `GRP – pillar ${i + 1}`, [x, -470], { scale: keys(popScale(at, 114, 14)) }, { parent: Wd.id }));
    S.add(circle({ id: `S12_N${i + 1}_d`, name: 'SHP – pillar disc', parent: G.id, d: 176, fill: C.white, fx: { shadow: { color: C.ink, opacity: 0.13, dist: 14, soft: 38, dir: 180 } } }));
    S.add(icon({ id: `S12_N${i + 1}_ico`, name: `ICON – ${IC[i]}`, asset: IC[i], w: 116, parent: G.id }));
    const t = S.add(title({ id: `S12_L${i + 1}`, name: `TXT – ${LB[i]}`, str: LB[i], font: 'XB', size: 32, color: C.ink, align: 'center', tracking: -5, at: at + 5, seed: 121 + i, parent: Wd.id, tf: { position: [x, -318] } }));
    accent(t, 0, 1, C.brand);
  });
  return S;
}

// ───────────────────────── S13 CTA (navy) ─────────────────────────
export function S13() {
  const S = scene('S13', 'S13 CTA – tư vấn sơ bộ miễn phí 30 phút', 150, 'light');
  S.mark(0, 'VO: Đăng ký tư vấn sơ bộ miễn phí ba mươi phút cùng AIPOWER Finance để tìm hiểu giải pháp phù hợp với doanh nghiệp.');
  S.sfx = [[6, 'impact_soft', -9], [30, 'whoosh_b', -12], [52, 'pop_c', -11], [70, 'click_b', -13]];
  for (const l of logo({ id: 'S13_LOGO', x: 960, y: 330, h: 128, variant: 'main', theme: 'light', at: 6, anim: 'fade', tf: { scale: keys(tw(96, 100, 6, 40, 'SINE')) } })) S.add(l);
  const CTA = 'ĐĂNG KÝ TƯ VẤN SƠ BỘ MIỄN PHÍ 30 PHÚT', PW = Math.round(measure(CTA, 'XB', 50, -5) + 150), PH = 140;
  const CT = S.add(nul('S13_CTA', 'GRP – CTA button', [960, 650], { position: keys(tw([960, 790], [960, 650], 30, 20, 'IOS')), opacity: keys(tw(0, 100, 30, 8)) }));
  S.add(rect({ id: 'S13_btn', name: 'SHP – CTA pill', parent: CT.id, size: [PW, PH], radius: PH / 2, fill: C.brand, stroke: C.orange, strokeW: 3, fx: { shadow: { color: C.brand, opacity: 0.28, dist: 18, soft: 50, dir: 180 } } }));
  const pulse = (a) => [K(a, 0, 'SINE'), K(a + 8, 100, 'SINE'), K(a + 18, 0, 'HOLD')];
  S.add(shape({ id: 'S13_btn_glow', name: 'SHP – CTA border glow (×2)', parent: CT.id, fx: { glow: glow(12, 1.6) }, items: [rectItem({ size: [PW, PH], radius: PH / 2, fill: null, stroke: C.orange, strokeW: 6 })],
    tf: { opacity: keys([K(0, 0, 'HOLD'), ...pulse(70), ...pulse(96)]) } }));
  const t = S.add(text({ id: 'S13_CTA_T', name: 'TXT – ' + CTA, str: CTA, font: 'XB', size: 50, color: C.white, align: 'center', tracking: -5, parent: CT.id, tf: { position: [0, 18] } }));
  reveal(t, { unit: 'word', at: 38, seed: 131, y: 16, blur: 10, dur: 12 }); accent(t, 8, 9, C.orange);
  // VO payoff line under the button: the reason to book, in the script's words
  const why = S.add(text({ id: 'S13_WHY', name: 'TXT – Tìm hiểu giải pháp phù hợp với doanh nghiệp', str: 'Tìm hiểu giải pháp phù hợp với doanh nghiệp', font: 'M', size: 34, color: C.ink2, align: 'center', tf: { position: [960, 812] } }));
  reveal(why, { unit: 'word', at: 60, gap: 2, y: 14, blur: 8, dur: 12 });
  const CX1 = 960 + PW / 2 - 20;
  // calendar badge: pops, then two decaying bounces (decorative; settles before the static end)
  S.add(icon({ id: 'S13_cal', name: 'ICON – calendar', asset: 'icon_calendar', w: 140, tf: {
    position: keys([K(52, [CX1, 566], 'HOLD'), K(62, [CX1, 566], 'SINE'), K(72, [CX1, 548], 'SINE'), K(82, [CX1, 566], 'SINE'), K(90, [CX1, 557], 'SINE'), K(98, [CX1, 566])]),
    scale: keys(popScale(52, 118, 14)), rotation: keys(tw(-12, 0, 52, 16)) } }));
  return S;
}
