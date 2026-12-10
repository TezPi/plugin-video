// Scenes S01–S07. Frames are scene-local (30 fps). Layers listed bottom -> top.
// Layout grid (rev 3, "less empty paper"): margins 120/96 px, left column x 160–820 (copy + tracker), stage x 860–1800.
// Mockups carry placeholder data (layer names end in "(placeholder)") so they read as real documents.
import { C, K, tw, keys, text, reveal, exitText, accent, popScale, stagger, rng } from './lib.mjs';
import { scene, shape, rect, circle, card, icon, logo, header, title, tickPts, circlePath, rrectPath, drawOn, rectItem, ellItem, pathItem, dataRows, label, pill, tracker } from './kit.mjs';

const nul = (id, name, pos, tf = {}, o = {}) => ({ type: 'null', id, name, tf: { position: pos, ...tf }, ...o });
const glow = (radius = 10, intensity = 1.2) => ({ radius, intensity });
const GREEN = '#169C57', AMBER_T = '#B87D00';
/** badge: coloured disc + white tick drawn on */
function tickBadge(S, idp, pos, d, at, parent, color = C.green) {
  S.add(circle({ id: `${idp}_disc`, name: 'SHP – tick badge', parent, d, fill: color, tf: { position: pos, scale: keys(popScale(at, 112, 12)) } }));
  S.add(shape({ id: `${idp}_tick`, name: 'SHP – tick', parent, tf: { position: pos }, items: [pathItem({ pts: tickPts(d * 0.62), stroke: C.white, strokeW: d * 0.09, cap: 'round', join: 'round', trim: drawOn(at + 5, 12) })] }));
}
/** zebra row backgrounds (one shape layer) centred on text rows: baseline y0 + i*step, text size sz */
const zebra = (o) => {
  const { id, parent, w, y0, step, n, sz = 19, fill = '#F3F6FB', every = 2, h = Math.round(step * 0.78), x = 0, tf } = o;
  const items = [];
  for (let i = 0; i < n; i += every) items.push(rectItem({ pos: [x, y0 + i * step - Math.round(sz * 0.36)], size: [w, h], radius: 10, fill }));
  return shape({ id, name: 'SHP – row backgrounds', parent, items, tf: tf || {} });
};
const divider = (id, parent, w, y, x = 0) => rect({ id, name: 'SHP – divider', parent, size: [w, 2], radius: 1, fill: C.line, tf: { position: [x, y] } });
const add = (S, arr) => arr.forEach((l) => S.add(l));

// ───────────────────────── S01 Hook ─────────────────────────
export function S01() {
  const S = scene('S01', 'S01 Hook – Kê khai đầy đủ ≠ hết rủi ro', 90, 'light');
  S.mark(0, 'VO: Kê khai thuế đầy đủ, nhưng rủi ro đã thực sự được kiểm soát?');
  S.sfx = [[0, 'whoosh_b', -8], [12, 'click_a', -6], [38, 'digital_impact', -4], [68, 'riser_short', -10]];
  // FORM group: flies up with tilt + motion blur, then a fast zoom lands the warning at frame centre
  const B = [244, -326];
  const FX = 600, FY = 556, Z = 2.6;
  const F = S.add(nul('S01_FORM', 'GRP – tax form', [FX, FY], {
    position: keys([K(0, [FX, 1400], 'M3_DECEL'), K(20, [FX, FY], 'HOLD'), K(70, [FX, FY], 'PUNCHY'), K(88, [960 - B[0] * Z, 540 - B[1] * Z])]),
    scale: keys([K(0, 100, 'HOLD'), K(70, 100, 'PUNCHY'), K(88, Z * 100)]),
    rotation: keys(tw(7, 0, 0, 22, 'M3_DECEL')),
    rx: keys([K(0, 30, 'M3_DECEL'), K(22, 6, 'HOLD'), K(70, 6, 'PUNCHY'), K(86, 0)]), ry: -14,
  }, { threeD: true, mb: true }));
  // the filed stack behind the form: "đầy đủ" reads as mass
  S.add(card({ id: 'S01_back2', name: 'SHP – filed page 3', parent: F.id, w: 520, h: 690, r: 28, fill: '#E9EDF6', tf: { position: [34, 30], rotation: 4 } }));
  S.add(card({ id: 'S01_back1', name: 'SHP – filed page 2', parent: F.id, w: 520, h: 690, r: 28, fill: '#F3F5FA', tf: { position: [-26, 16], rotation: -3 } }));
  S.add(card({ id: 'S01_card', name: 'SHP – form card', parent: F.id, w: 520, h: 690, r: 28 }));
  S.add(label({ id: 'S01_ft', name: 'TXT – TỜ KHAI THUẾ GTGT (placeholder)', parent: F.id, str: 'TỜ KHAI THUẾ GTGT', font: 'B', size: 28, color: C.brand, x: -224, y: -268 }));
  S.add(label({ id: 'S01_fs', name: 'TXT – Mẫu 01/GTGT (placeholder)', parent: F.id, str: 'Mẫu 01/GTGT · Kỳ: Quý III/2025', font: 'M', size: 18, color: C.ink3, x: -224, y: -236 }));
  S.add(divider('S01_div', F.id, 464, -206));
  S.add(zebra({ id: 'S01_zebra', parent: F.id, w: 472, y0: -140, step: 56, n: 6 }));
  add(S, dataRows({ id: 'S01_rows', name: 'form', parent: F.id, x0: -220, x1: 220, y0: -140, step: 56, size: 19, rows: [
    ['Người nộp thuế', 'Công ty TNHH ABC'], ['Mã số thuế', '0312 345 678'], ['Doanh thu chịu thuế', '4.850.000.000'],
    ['Thuế GTGT đầu ra', '485.000.000'], ['Thuế GTGT đầu vào', '312.600.000'], ['Số thuế phải nộp', '172.400.000', C.brand]] }));
  S.add(divider('S01_div2', F.id, 464, 190));
  S.add(label({ id: 'S01_sig', name: 'TXT – Người nộp thuế ký (placeholder)', parent: F.id, str: 'Người nộp thuế\nKý điện tử · 20/10/2025', font: 'M', size: 16, color: C.ink3, leading: 26, x: -224, y: 240 }));
  // stamp "ĐÃ NỘP": slams in (filed = "đầy đủ"); keeps the twist honest: filed, yet not risk-free
  const ST = S.add(nul('S01_STAMP', 'GRP – stamp ĐÃ NỘP', [128, 262], { rotation: -8, scale: keys([K(12, 150, 'M3_DECEL'), K(20, 100)]), opacity: keys([K(0, 0, 'HOLD'), K(12, 0), K(15, 100)]) }, { parent: F.id }));
  S.add(rect({ id: 'S01_stamp_bg', name: 'SHP – stamp frame', parent: ST.id, size: [176, 60], radius: 12, fill: null, stroke: GREEN, strokeW: 4 }));
  S.add(text({ id: 'S01_stamp_t', name: 'TXT – ĐÃ NỘP', parent: ST.id, str: 'ĐÃ NỘP', font: 'XB', size: 28, color: GREEN, align: 'center', tracking: 60, tf: { position: [0, 10] } }));
  // badge: green tick -> orange "?" -> warning icon
  S.add(circle({ id: 'S01_disc', name: 'SHP – status disc', parent: F.id, d: 112, fill: keys([K(0, C.green, 'HOLD'), K(36, C.green, 'PRO75'), K(44, C.orange)]),
    tf: { position: B, scale: keys([...popScale(10, 112, 12), K(62, 100, 'EXIT'), K(68, 0)]) } }));
  S.add(shape({ id: 'S01_tick', name: 'SHP – tick', parent: F.id, tf: { position: B }, items: [pathItem({ pts: tickPts(68), stroke: C.white, strokeW: 10, cap: 'round', join: 'round',
    trim: { s: keys([K(0, 0, 'HOLD'), K(34, 0, 'EXIT'), K(42, 100)]), e: keys(tw(0, 100, 15, 12)), o: 0 } })] }));
  const q = S.add(text({ id: 'S01_q', name: 'TXT – ?', str: '?', font: 'XB', size: 70, color: C.white, align: 'center', parent: F.id,
    tf: { position: [B[0], B[1] + 25], scale: keys([...popScale(40, 118, 12), K(62, 100, 'EXIT'), K(68, 0)]) } }));
  q.tf.anchor = [0, -25];
  S.add(icon({ id: 'S01_warn', name: 'ICON – warning', asset: 'icon_warning', w: 160, parent: F.id, tf: { position: B, scale: keys(popScale(64, 114, 12)) } }));
  // headline: two beats, the twist lands on the colour change (f38)
  const L1 = S.add(title({ id: 'S01_T1', name: 'TXT – KÊ KHAI ĐẦY ĐỦ', str: 'KÊ KHAI ĐẦY ĐỦ', font: 'XB', size: 84, color: C.ink, tracking: -10, at: 6, seed: 11, tf: { position: [976, 500] } }));
  const L2 = S.add(title({ id: 'S01_T2', name: 'TXT – ≠ HẾT RỦI RO THUẾ', str: '≠ HẾT RỦI RO THUẾ', font: 'XB', size: 84, color: C.ink, tracking: -10, at: 38, seed: 12, tf: { position: [976, 608] } }));
  accent(L2, 0, 0, C.orangeT);
  exitText(L1, { at: 68, dur: 8, y: -30, blur: 12 }); exitText(L2, { at: 70, dur: 8, y: -30, blur: 12 });
  return S;
}

// ───────────────────────── S02 Three risks ─────────────────────────
export function S02() {
  const S = scene('S02', 'S02 Three risks – Hồ sơ • Hóa đơn • Chi phí', 150, 'light');
  S.mark(0, 'VO: Một hồ sơ thiếu nhất quán, hóa đơn chưa phù hợp hay chi phí thiếu chứng từ đều có thể dẫn đến rủi ro thuế.');
  S.sfx = [[0, 'hit_low', -5], [22, 'scan', -12], [36, 'tick', -8], [62, 'tick', -9], [92, 'tick', -8], [114, 'swoosh', -8]];
  const T = S.add(title({ id: 'S02_T', name: 'TXT – 3 RỦI RO CẦN LƯU Ý', str: '3 RỦI RO CẦN LƯU Ý', font: 'XB', size: 72, color: C.ink, align: 'center', tracking: -10, at: 4, seed: 21, tf: { position: [960, 190] } }));
  accent(T, 0, 0, C.orangeT);
  const Sub = S.add(text({ id: 'S02_SUB', name: 'TXT – Hồ sơ • Hóa đơn • Chi phí', str: 'Hồ sơ • Hóa đơn • Chi phí', font: 'M', size: 36, color: C.ink2, align: 'center', tf: { position: [960, 258] } }));
  reveal(Sub, { unit: 'word', at: 12, gap: 3, y: 14, blur: 8, dur: 12 });
  // each word lights orange as its card is scanned (timed accent)
  const scanAt = [34, 60, 90];
  Sub.accents = [{ from: 0, to: 1, color: C.orangeT, at: scanAt[0], dur: 6 }, { from: 3, to: 4, color: C.orangeT, at: scanAt[1], dur: 6 }, { from: 6, to: 7, color: C.orangeT, at: scanAt[2], dur: 6 }];
  exitText(T, { at: 112, dur: 8, y: -24 }); exitText(Sub, { at: 114, dur: 8, y: -18 });

  // dashboard frame the cards gather into (end of beat)
  S.add(rect({ id: 'S02_DASH', name: 'SHP – dashboard frame', size: [1040, 560], radius: 30, fill: '#E4EAF7', stroke: '#C3CFEA', strokeW: 2,
    tf: { position: [960, 600], scale: keys([K(0, 92, 'HOLD'), K(112, 92, 'IOS'), K(132, 100)]), opacity: keys([K(0, 0, 'HOLD'), K(112, 0), K(122, 100)]) } }));
  const CY = 628, xs = [496, 960, 1424], gx = [690, 960, 1230], off = stagger(3, 22, 2, 4), rot = [8, -5, 6];
  const ico = ['icon_folder', 'icon_invoice', 'icon_coin'];
  const head = [['HỒ SƠ THUẾ', 'Quý III/2025'], ['HÓA ĐƠN', 'Tháng 08/2025'], ['CHI PHÍ', 'Quý III/2025']];
  const DATA = [
    [['Tờ khai GTGT', 'Đã nộp'], ['Bảng kê mua vào', 'Lệch 2 dòng'], ['BCTC năm 2024', 'Đã nộp'], ['Sổ cái TK 133', 'Đủ'], ['Phụ lục kèm theo', 'Đủ']],
    [['HĐ 0001245', '12/08'], ['HĐ 0001246', '15/08'], ['HĐ 0001251', 'Sai MST'], ['HĐ 0001260', '28/08'], ['HĐ 0001263', '30/08']],
    [['Thuê văn phòng', '36.000.000'], ['Vận chuyển', '18.400.000'], ['Tiếp khách', '12.750.000'], ['Quảng cáo', 'Thiếu CT'], ['Đào tạo', '9.200.000']],
  ];
  const bad = [1, 2, 3], Y0 = -96, STEP = 52, rowC = (k) => Y0 + k * STEP - 7;
  xs.forEach((x, i) => {
    const t0 = 6 + off[i], g0 = 116 + off[i], sa = scanAt[i];
    const G = S.add(nul(`S02_C${i + 1}`, `GRP – risk card ${i + 1}`, [x, CY], {
      position: keys([K(t0, [x, 1460], 'M3_DECEL'), K(t0 + 20, [x, CY], 'HOLD'), K(g0, [x, CY], 'IOS'), K(g0 + 20, [gx[i], 612])]),
      rotation: keys(tw(rot[i], 0, t0, 22, 'M3_DECEL')),
      scale: keys([K(0, 100, 'HOLD'), K(g0, 100, 'IOS'), K(g0 + 20, 58)]),
    }, { mb: true }));
    S.add(card({ id: `S02_C${i + 1}_bg`, name: 'SHP – card', parent: G.id, w: 420, h: 540, r: 26 }));
    S.add(icon({ id: `S02_C${i + 1}_ico`, name: `ICON – ${ico[i]}`, asset: ico[i], w: 84, parent: G.id, tf: { position: [-146, -204] } }));
    S.add(label({ id: `S02_C${i + 1}_h`, name: `TXT – ${head[i][0]}`, parent: G.id, str: head[i][0], font: 'XB', size: 26, color: C.ink, x: -92, y: -206 }));
    S.add(label({ id: `S02_C${i + 1}_s`, name: `TXT – ${head[i][1]} (placeholder)`, parent: G.id, str: head[i][1], font: 'M', size: 17, color: C.ink3, x: -92, y: -178 }));
    S.add(divider(`S02_C${i + 1}_div`, G.id, 372, -148));
    // the faulty line: highlight grows in when the magnifier lands on it
    const hb = S.add(rect({ id: `S02_C${i + 1}_hl`, name: 'SHP – faulty line highlight', parent: G.id, size: [388, 46], radius: 12, fill: '#FFE7D1',
      tf: { position: [-194, rowC(bad[i])], scale: keys([K(0, [0, 100], 'HOLD'), K(sa, [0, 100], 'EXPO_OUT'), K(sa + 12, [100, 100])]) } }));
    hb.items[0].pos = [194, 0];
    const rows = DATA[i].map((r, k) => (k === bad[i] ? [r[0], r[1], C.orangeT, sa] : r));
    add(S, dataRows({ id: `S02_C${i + 1}_rows`, name: head[i][0].toLowerCase(), parent: G.id, x0: -180, x1: 180, y0: Y0, step: STEP, size: 18, rows }));
    S.add(shape({ id: `S02_C${i + 1}_ring`, name: 'SHP – orange check frame', parent: G.id, tf: { position: [0, rowC(bad[i])] },
      items: [pathItem({ ...rrectPath(398, 54, 14), stroke: C.orange, strokeW: 4, cap: 'round', trim: drawOn(sa + 2, 14) })], fx: { glow: glow(6, 0.8) } }));
    S.add(divider(`S02_C${i + 1}_div2`, G.id, 372, 168));
    add(S, pill({ id: `S02_C${i + 1}_flag`, parent: G.id, x: 0, y: 216, str: '1 điểm cần lưu ý', size: 18, fill: '#FFE7D1', color: C.orangeT, tf: { scale: keys(popScale(sa + 8, 110, 12)) } }));
  });
  // magnifier: rests on each faulty value (75/75: rests at both ends), then leaves right
  const mag = (i) => [xs[i] + 150, CY + rowC(bad[i]) + 36];
  S.add(icon({ id: 'S02_MAG', name: 'ICON – magnifier', asset: 'icon_magnifier', w: 190, mb: true, tf: {
    position: keys([K(18, [2140, 760], 'IOS'), K(32, mag(0), 'HOLD'), K(46, mag(0), 'PRO75'), K(58, mag(1), 'HOLD'), K(76, mag(1), 'PRO75'), K(88, mag(2), 'HOLD'), K(100, mag(2), 'EXIT'), K(112, [2200, 520])]),
    rotation: keys([K(18, -14, 'IOS'), K(32, 0)]),
  }, fx: { shadow: { color: C.ink, opacity: 0.22, dist: 20, soft: 40, dir: 180 } } }));
  return S;
}

// ───────────────────────── S03 Service reveal ─────────────────────────
export function S03() {
  const S = scene('S03', 'S03 Service – Tax Health Check', 240, 'light');
  S.mark(0, 'VO: Với dịch vụ Rà soát sức khỏe thuế, AIPOWER Finance giúp doanh nghiệp đánh giá mức độ tuân thủ, nhận diện rủi ro và chủ động phương án xử lý.');
  S.sfx = [[18, 'boom_logo', -6], [64, 'whoosh_a', -10], [96, 'swoosh', -9], [148, 'scan', -11]];
  for (const l of logo({ id: 'S03_LOGO', x: 960, y: 520, h: 120, variant: 'main', at: 8, anim: 'build',
    tf: { position: keys([K(0, [960, 520], 'HOLD'), K(64, [960, 520], 'IOS'), K(88, [348, 104])]), scale: keys([K(0, 100, 'HOLD'), K(64, 100, 'IOS'), K(88, 36)]) } })) S.add(l);
  // left column copy
  const lab = S.add(text({ id: 'S03_LAB', name: 'TXT – TAX HEALTH CHECK', str: 'TAX HEALTH CHECK', font: 'B', size: 28, color: C.brand, tracking: 300, tf: { position: [160, 392] } }));
  reveal(lab, { unit: 'char', at: 84, gap: 1, dur: 12, blur: 16, x: -10 });
  const T = S.add(title({ id: 'S03_T', name: 'TXT – RÀ SOÁT SỨC KHỎE THUẾ', str: 'RÀ SOÁT\nSỨC KHỎE THUẾ', font: 'XB', size: 88, color: C.ink, tracking: -15, leading: 104, at: 88, seed: 31, tf: { position: [154, 498] } }));
  accent(T, 2, 3, C.brand);
  const sub = S.add(text({ id: 'S03_SUB', name: 'TXT – Nhận diện – Đánh giá – Kiểm soát', str: 'Nhận diện – Đánh giá – Kiểm soát', font: 'M', size: 36, color: C.ink2, tf: { position: [160, 688] } }));
  reveal(sub, { unit: 'word', at: 104, gap: 3, y: 14, blur: 8, dur: 12 });
  // VO verbs as three outcome chips (the service promise, in the script's words)
  const chips = ['Mức độ tuân thủ', 'Nhận diện rủi ro', 'Phương án xử lý'], co = stagger(3, 34, 2, 4);
  let cx = 160;
  const cl = [];
  chips.forEach((s, i) => {
    const [bg, t] = pill({ id: `S03_P${i + 1}`, x: 0, y: 772, str: s, size: 20, fill: C.white, stroke: C.line, color: C.ink, padX: 20 });
    const w = bg.items[0].size[0], x = cx + w / 2; cx += w + 12;
    bg.tf.position = [x, 772]; t.tf.position = [x, 779];
    bg.tf.scale = keys(popScale(124 + co[i], 108, 12)); t.tf.opacity = keys(tw(0, 100, 128 + co[i], 8));
    S.add(bg); S.add(t); cl.push(bg, t);
  });
  for (const t of [lab, T, sub]) exitText(t, { at: 226, dur: 10, x: -40, y: 0, blur: 10 });
  for (const l of cl) l.tf.opacity = keys([...(Array.isArray(l.tf.opacity) ? l.tf.opacity : [K(0, 100, 'HOLD')]), K(226, 100, 'EXIT'), K(236, 0)]);

  // 3D dashboard opens (rx 58 -> 0), five review groups, scan line top -> bottom
  const D = S.add(nul('S03_DASH', 'GRP – review dashboard (3D)', [1340, 576], {
    rx: keys(tw(58, 0, 96, 30, 'M3_DECEL')), scale: keys(tw(86, 100, 96, 30, 'M3_DECEL')),
    opacity: keys([K(0, 0, 'HOLD'), K(96, 0), K(104, 100, 'HOLD'), K(226, 100, 'EXIT'), K(236, 0)]),
    position: keys([K(0, [1340, 576], 'HOLD'), K(226, [1340, 576], 'EXIT'), K(236, [1400, 576])]),
  }, { threeD: true }));
  S.add(card({ id: 'S03_panel', name: 'SHP – dashboard panel', parent: D.id, w: 860, h: 700, r: 30 }));
  S.add(label({ id: 'S03_dh', name: 'TXT – Rà soát 5 nhóm vấn đề', parent: D.id, str: 'Rà soát 5 nhóm vấn đề', font: 'B', size: 30, color: C.ink, x: -390, y: -278 }));
  S.add(label({ id: 'S03_ds', name: 'TXT – Công ty TNHH ABC · Kỳ 2025 (placeholder)', parent: D.id, str: 'Công ty TNHH ABC · Kỳ tính thuế 2025', font: 'M', size: 18, color: C.ink3, x: -390, y: -246 }));
  add(S, pill({ id: 'S03_dp', parent: D.id, x: 330, y: -268, str: 'Tax Health Check', size: 16, fill: '#E3E9FA', color: C.brand }));
  const labels = ['Kê khai thuế', 'Hóa đơn điện tử', 'Chi phí hợp lệ', 'Lao động & BHXH', 'Rủi ro truy thu'];
  const rowOff = stagger(5, 33, 2, 4);
  labels.forEach((lb, i) => {
    const y = -162 + i * 94, t0 = 110 + rowOff[i], scanT = 156 + Math.round((i + 0.5) * 9);
    const R = S.add(nul(`S03_R${i + 1}`, `GRP – row ${i + 1}`, [0, y], { position: keys(tw([-30, y], [0, y], t0, 16)), opacity: keys(tw(0, 100, t0, 8)) }, { parent: D.id }));
    S.add(rect({ id: `S03_R${i + 1}_bg`, name: 'SHP – row bg', parent: R.id, size: [780, 78], radius: 16, fill: C.paper }));
    S.add(text({ id: `S03_R${i + 1}_n`, name: `TXT – 0${i + 1}`, str: `0${i + 1}`, font: 'XB', size: 28, color: C.brand, parent: R.id, tf: { position: [-360, 10] } }));
    S.add(text({ id: `S03_R${i + 1}_l`, name: `TXT – ${lb}`, str: lb, font: 'SB', size: 28, color: C.ink, parent: R.id, tf: { position: [-298, 10] } }));
    S.add(rect({ id: `S03_R${i + 1}_trk`, name: 'SHP – progress track', parent: R.id, size: [200, 10], radius: 5, fill: C.line, tf: { position: [190, 0] } }));
    const fillBar = S.add(rect({ id: `S03_R${i + 1}_fill`, name: 'SHP – progress fill', parent: R.id, size: [200, 10], radius: 5, fill: C.green, tf: { position: [90, 0], scale: keys([K(0, [0, 100], 'HOLD'), K(scanT, [0, 100], 'EXPO_OUT'), K(scanT + 16, [100, 100])]) } }));
    fillBar.items[0].pos = [100, 0];
    S.add(circle({ id: `S03_R${i + 1}_dot`, name: 'SHP – status dot', parent: R.id, d: 32, fill: keys([K(0, C.line, 'HOLD'), K(scanT, C.line, 'PRO75'), K(scanT + 6, C.green)]), tf: { position: [346, 0] } }));
    S.add(shape({ id: `S03_R${i + 1}_tk`, name: 'SHP – status tick', parent: R.id, tf: { position: [346, 0] }, items: [pathItem({ pts: tickPts(19), stroke: C.white, strokeW: 3.5, cap: 'round', join: 'round', trim: drawOn(scanT + 4, 10) })] }));
  });
  S.add(label({ id: 'S03_foot', name: 'TXT – footer (placeholder)', parent: D.id, str: 'Cập nhật 30/09/2025 · Chuyên viên phụ trách: AIPOWER Finance', font: 'M', size: 16, color: C.ink3, x: -390, y: 314 }));
  // scan line (emissive: glow) + soft trail
  S.add(rect({ id: 'S03_SCAN_TRAIL', name: 'SHP – scan trail', parent: D.id, size: [820, 70], radius: 0, fill: C.brand400,
    tf: { anchor: [0, 35], position: keys([K(148, [0, -250], 'PRO75'), K(196, [0, 262])]), opacity: keys([K(0, 0, 'HOLD'), K(148, 0), K(152, 16, 'HOLD'), K(192, 16), K(198, 0)]) } }));
  S.add(rect({ id: 'S03_SCAN', name: 'SHP – scan line', parent: D.id, size: [820, 4], radius: 2, fill: C.skyDeep,
    tf: { position: keys([K(148, [0, -250], 'PRO75'), K(196, [0, 262])]), opacity: keys([K(0, 0, 'HOLD'), K(148, 0), K(152, 100, 'HOLD'), K(192, 100), K(198, 0)]) }, fx: { glow: glow(8, 1.4) } }));
  return S;
}

// ───────────────────────── S04 01 Kê khai thuế ─────────────────────────
export function S04() {
  const S = scene('S04', 'S04 Section 01 – Kê khai thuế', 212, 'light');
  S.mark(0, 'VO: Dịch vụ tập trung vào năm nhóm vấn đề trọng tâm. Thứ nhất, kê khai thuế: kiểm tra tính đầy đủ và nhất quán của hồ sơ.');
  const pops = stagger(5, 41, 2, 4);
  S.sfx = [[pops[0] + 4, 'pop_a', -10], [pops[4] + 4, 'pop_b', -12], [78, 'swoosh', -10], [136, 'scan', -12], [168, 'tick', -6]];
  // five groups (with names) -> chip 01 travels to become the section numeral
  const NAMES = ['Kê khai thuế', 'Hóa đơn điện tử', 'Chi phí hợp lệ', 'Lao động & BHXH', 'Rủi ro truy thu'];
  for (let i = 0; i < 5; i++) {
    const x = 960 + (i - 2) * 300, t0 = 4 + pops[i], first = i === 0;
    const out = first ? [K(56, [x, 520], 'IOS'), K(74, [234, 386])] : [];
    const G = S.add(nul(`S04_CHIP${i + 1}`, `GRP – group chip 0${i + 1}`, [x, 520], {
      position: out.length ? keys([K(0, [x, 520], 'HOLD'), ...out]) : [x, 520],
      scale: keys(first ? [...popScale(t0, 112, 12), K(56, 100, 'IOS'), K(74, 84)] : [...popScale(t0, 112, 12), K(54 + i * 2, 100, 'EXIT'), K(62 + i * 2, 0)]),
      opacity: first ? keys([K(0, 100, 'HOLD'), K(70, 100, 'EXIT'), K(78, 0)]) : 100,
    }));
    S.add(circle({ id: `S04_CHIP${i + 1}_d`, name: 'SHP – chip', parent: G.id, d: 150, fill: first ? C.brand : C.white, stroke: first ? null : C.line, strokeW: 2, fx: { shadow: { color: C.ink, opacity: 0.12, dist: 10, soft: 30, dir: 180 } } }));
    S.add(text({ id: `S04_CHIP${i + 1}_t`, name: `TXT – 0${i + 1}`, str: `0${i + 1}`, font: 'XB', size: 52, color: first ? C.white : C.brand, align: 'center', parent: G.id, tf: { position: [0, 19] } }));
    // group name under each chip; leaves before the chip-01 travel
    const nm = S.add(text({ id: `S04_CHIP${i + 1}_n`, name: `TXT – ${NAMES[i]}`, str: NAMES[i], font: 'B', size: 28, color: C.ink, align: 'center', tf: { position: [x, 646] } }));
    reveal(nm, { unit: 'word', at: t0 + 6, gap: 2, y: 14, blur: 8, dur: 12 }); exitText(nm, { at: 50 + i * 2, dur: 8, y: -10, blur: 8 });
  }
  const lead = S.add(title({ id: 'S04_LEAD', name: 'TXT – 5 NHÓM VẤN ĐỀ TRỌNG TÂM', str: '5 NHÓM VẤN ĐỀ TRỌNG TÂM', font: 'XB', size: 60, color: C.ink, align: 'center', tracking: -10, at: 2, seed: 40, tf: { position: [960, 300] } }));
  accent(lead, 0, 0, C.brand); exitText(lead, { at: 50, dur: 8, y: -20, blur: 10 });
  add(S, header({ sid: 'S04', num: '01.', title: 'KÊ KHAI THUẾ', sub: 'Đầy đủ & Nhất quán', at: 70, style: 'focus', seed: 43 }));
  add(S, tracker({ sid: 'S04', active: 1, at: 80, y: 772 }));

  // tax return (from the left) and ledger (from the right), joined field by field
  const FX = 1064, DX = 1636, Y = 584, FW = 420, FH = 600, fy = (i) => -146 + i * 92;
  const VALS = ['4.850.000.000', '485.000.000', '312.600.000', '0', '172.400.000'];
  const doc = (gid, x, from, at, ttl, sub, labs) => {
    const G = S.add(nul(gid, `GRP – ${ttl}`, [x, Y], { position: keys(tw([from, Y], [x, Y], at, 20, 'M3_DECEL')), opacity: keys(tw(0, 100, at, 8)) }, { mb: true }));
    S.add(card({ id: `${gid}_bg`, name: 'SHP – document card', parent: G.id, w: FW, h: FH }));
    S.add(label({ id: `${gid}_h`, name: `TXT – ${ttl} (placeholder)`, parent: G.id, str: ttl, font: 'XB', size: 26, color: C.ink, x: -182, y: -240 }));
    S.add(label({ id: `${gid}_s`, name: `TXT – ${sub} (placeholder)`, parent: G.id, str: sub, font: 'M', size: 17, color: C.ink3, x: -182, y: -212 }));
    S.add(shape({ id: `${gid}_fields`, name: 'SHP – field boxes', parent: G.id, items: VALS.map((_, i) => rectItem({ pos: [0, fy(i)], size: [364, 48], radius: 10, fill: C.paper })) }));
    S.add(text({ id: `${gid}_lab`, name: 'TXT – field labels (placeholder)', parent: G.id, str: labs.join('\n'), font: 'M', size: 16, color: C.ink3, leading: 92, tf: { position: [-182, fy(0) - 34] } }));
    S.add(text({ id: `${gid}_val`, name: 'TXT – field values (placeholder)', parent: G.id, str: VALS.join('\n'), font: 'B', size: 21, color: C.ink, align: 'right', leading: 92, tf: { position: [166, fy(0) + 8] } }));
    reveal(S.layers[S.layers.length - 1], { unit: 'line', at: at + 12, seed: 45, y: 10, blur: 6, dur: 12 });
    return G;
  };
  doc('S04_FORM', FX, FX - 260, 78, 'TỜ KHAI 01/GTGT', 'Kỳ: Quý III/2025', ['Doanh thu (chưa VAT)', 'Thuế GTGT đầu ra', 'Thuế GTGT đầu vào', 'Khấu trừ kỳ trước', 'Thuế phải nộp']);
  doc('S04_DATA', DX, DX + 200, 84, 'SỔ KẾ TOÁN', 'Nguồn: Sổ cái 2025', ['TK 511 · Doanh thu', 'TK 33311 · Thuế đầu ra', 'TK 1331 · Thuế đầu vào', 'Số dư chuyển kỳ', 'TK 3331 · Phải nộp']);
  const coff = stagger(5, 44, 2, 4), items = [];
  for (let i = 0; i < 5; i++) {
    const y = Y + fy(i), at = 104 + coff[i], a = FX + FW / 2, b = DX - FW / 2;
    items.push(pathItem({ pts: [[a, y], [b, y]], stroke: C.brand400, strokeW: 3, cap: 'round', trim: drawOn(at, 14) }));
    items.push(ellItem({ pos: [a, y], size: keys(tw([0, 0], [14, 14], at, 8)), fill: C.white, stroke: C.brand400, strokeW: 3 }));
    items.push(ellItem({ pos: [b, y], size: keys(tw([0, 0], [14, 14], at + 10, 8)), fill: C.white, stroke: C.brand400, strokeW: 3 }));
  }
  S.add(shape({ id: 'S04_LINKS', name: 'SHP – light links form↔ledger', items, fx: { glow: glow(8, 1.1) } }));
  // vertical scan sweeps left -> right across both documents
  S.add(rect({ id: 'S04_SCAN', name: 'SHP – scan bar', size: [5, 660], radius: 2, fill: C.skyDeep, fx: { glow: glow(10, 1.4) },
    tf: { position: keys([K(136, [850, Y], 'PRO75'), K(164, [1850, Y])]), opacity: keys([K(0, 0, 'HOLD'), K(136, 0), K(139, 100, 'HOLD'), K(160, 100), K(166, 0)]) } }));
  tickBadge(S, 'S04_OK', [(FX + DX) / 2, Y - FH / 2], 104, 166);
  add(S, pill({ id: 'S04_SUM', x: (FX + DX) / 2, y: Y + FH / 2 + 52, str: 'Khớp 5/5 chỉ tiêu', size: 22, fill: '#DDF5E8', color: GREEN, tf: { scale: keys(popScale(172, 110, 12)) } }));
  return S;
}

// ───────────────────────── S05 02 Hóa đơn điện tử (enters on a swipe, content starts at f10) ─────────────────────────
export function S05() {
  const S = scene('S05', 'S05 Section 02 – Hóa đơn điện tử', 130, 'light');
  S.mark(10, 'VO: Thứ hai, hóa đơn điện tử: rà soát việc lập, quản lý và sử dụng.');
  S.sfx = [[30, 'swoosh', -11], [64, 'pop_c', -12]];
  add(S, header({ sid: 'S05', num: '02.', title: 'HÓA ĐƠN ĐIỆN TỬ', sub: 'Lập – Quản lý – Sử dụng', at: 12, style: 'slide', seed: 52 }));
  add(S, tracker({ sid: 'S05', active: 2, prev: 1, at: 16, y: 772 }));
  const HX = 1336, HY = 584, so = stagger(3, 53, 2, 4);
  // side invoices sit behind the hero: they spread out from the stack
  const side = [{ k: 1, x: 1000, rot: -4, at: 30 + so[0] }, { k: 3, x: 1672, rot: 4, at: 30 + so[2] }];
  side.forEach(({ k, x, rot, at }) => {
    const G = S.add(nul(`S05_INV${k}`, `GRP – invoice ${k}`, [x, HY + 24], {
      position: keys([K(0, [HX, HY], 'HOLD'), K(at, [HX, HY], 'IOS'), K(at + 20, [x, HY + 24])]), rotation: keys([K(0, rot * 0.4, 'HOLD'), K(at, rot * 0.4, 'IOS'), K(at + 20, rot)]),
    }, { mb: true }));
    S.add(card({ id: `S05_INV${k}_bg`, name: 'SHP – invoice card', parent: G.id, w: 330, h: 470, r: 22 }));
    // side cards keep their copy clear of the hero card's edge (left card: left half, right card: right of centre)
    const hx = k === 1 ? -138 : -92;
    S.add(icon({ id: `S05_INV${k}_ico`, name: 'ICON – invoice', asset: 'icon_invoice', w: 56, parent: G.id, tf: { position: [k === 1 ? 110 : 128, -182] } }));
    S.add(label({ id: `S05_INV${k}_h`, name: 'TXT – HÓA ĐƠN GTGT', parent: G.id, str: 'HÓA ĐƠN GTGT', font: 'XB', size: 20, color: C.brand, x: hx, y: -186 }));
    S.add(label({ id: `S05_INV${k}_s`, name: 'TXT – ký hiệu (placeholder)', parent: G.id, str: k === 1 ? 'Ký hiệu 1C25TAB' : 'Tra cứu trực tuyến', font: 'M', size: 14, color: C.ink3, x: hx, y: -164 }));
    S.add(divider(`S05_INV${k}_div`, G.id, 286, -132));
    if (k === 1) {
      S.add(zebra({ id: 'S05_INV1_z', parent: G.id, w: 290, y0: -86, step: 46, n: 5, sz: 16 }));
      // icon sits top-right on the left card; it is partly under the hero on purpose (depth cue)
      add(S, dataRows({ id: 'S05_INV1_rows', name: 'invoice 1', parent: G.id, x0: -138, x1: 96, y0: -86, step: 46, size: 16, rows: [
        ['Số hóa đơn', '0001245'], ['Ngày lập', '12/08/2025'], ['Mã CQT', '00A1B2C3D4'], ['Tổng tiền', '27.500.000'], ['Trạng thái', 'Đã ký số', GREEN]] }));
    } else { // QR block builds on the third invoice
      const r = rng(55), items = [];
      const st = 15, o = -4 * st; // 9x9 modules
      const fin = (cx, cy) => [rectItem({ pos: [cx, cy], size: [43, 43], radius: 6, fill: C.ink }), rectItem({ pos: [cx, cy], size: [29, 29], radius: 4, fill: C.white }), rectItem({ pos: [cx, cy], size: [15, 15], radius: 2, fill: C.ink })];
      items.push(...fin(o + st, o + st), ...fin(-o - st, o + st), ...fin(o + st, -o - st));
      for (let gy = 0; gy < 9; gy++) for (let gxx = 0; gxx < 9; gxx++) {
        const inFinder = (gxx < 4 && gy < 4) || (gxx > 4 && gy < 4) || (gxx < 4 && gy > 4);
        if (!inFinder && r() > 0.42) items.push(rectItem({ pos: [o + gxx * st, o + gy * st], size: [12, 12], radius: 2, fill: C.ink }));
      }
      S.add(shape({ id: 'S05_QR', name: 'SHP – QR code', parent: G.id, items, tf: { position: [30, 2], scale: keys(popScale(64, 108, 14)) } }));
      S.add(label({ id: 'S05_QR_t', name: 'TXT – mã tra cứu (placeholder)', parent: G.id, str: 'Mã tra cứu: X7K2-9QPM', font: 'B', size: 17, color: C.ink, align: 'center', x: 30, y: 128, at: 70 }));
      S.add(label({ id: 'S05_QR_s', name: 'TXT – hướng dẫn tra cứu (placeholder)', parent: G.id, str: 'Quét mã để đối chiếu với CQT', font: 'M', size: 14, color: C.ink3, align: 'center', x: 30, y: 156, at: 74 }));
    }
  });
  // hero invoice (on top): the one the magnifier reads
  const Hh = S.add(nul('S05_INV2', 'GRP – invoice 2 (hero)', [HX, HY], { position: keys([K(0, [HX, HY + 10], 'HOLD'), K(30 + so[1], [HX, HY + 10], 'IOS'), K(50 + so[1], [HX, HY])]), scale: keys(tw(96, 100, 30 + so[1], 20, 'IOS')) }, { mb: true }));
  S.add(card({ id: 'S05_INV2_bg', name: 'SHP – invoice card', parent: Hh.id, w: 420, h: 590, r: 24 }));
  S.add(label({ id: 'S05_INV2_h', name: 'TXT – HÓA ĐƠN GIÁ TRỊ GIA TĂNG', parent: Hh.id, str: 'HÓA ĐƠN GIÁ TRỊ GIA TĂNG', font: 'XB', size: 24, color: C.brand, align: 'center', x: 0, y: -236 }));
  S.add(label({ id: 'S05_INV2_s', name: 'TXT – số / ngày (placeholder)', parent: Hh.id, str: 'Số: 0001246 · Ngày 15/08/2025', font: 'M', size: 16, color: C.ink3, align: 'center', x: 0, y: -208 }));
  S.add(divider('S05_INV2_div', Hh.id, 368, -180));
  S.add(zebra({ id: 'S05_INV2_z', parent: Hh.id, w: 380, y0: -128, step: 50, n: 6, sz: 18 }));
  add(S, dataRows({ id: 'S05_INV2_rows', name: 'invoice 2', parent: Hh.id, x0: -180, x1: 180, y0: -128, step: 50, size: 18, rows: [
    ['MST người bán', '0312 345 678'], ['MST người mua', '0109 876 543'], ['Tiền hàng', '45.000.000'], ['Thuế suất', '10%'], ['Thuế GTGT', '4.500.000'], ['Tổng thanh toán', '49.500.000', C.brand]] }));
  S.add(divider('S05_INV2_div2', Hh.id, 368, 178));
  add(S, pill({ id: 'S05_INV2_sig', parent: Hh.id, x: 0, y: 232, str: 'Chữ ký số hợp lệ', size: 18, fill: '#DDF5E8', color: GREEN }));
  // magnifier rests on three fields of the hero invoice (buyer MST, VAT, total)
  const P = (k) => [HX + 150, HY - 128 + k * 50 - 7 + 36];
  S.add(icon({ id: 'S05_MAG', name: 'ICON – magnifier', asset: 'icon_magnifier', w: 170, mb: true, tf: {
    position: keys([K(50, [1500, 1180], 'M3_DECEL'), K(64, P(1), 'HOLD'), K(72, P(1), 'PRO75'), K(84, P(4), 'HOLD'), K(92, P(4), 'PRO75'), K(104, P(5))]),
  }, fx: { shadow: { color: C.ink, opacity: 0.22, dist: 20, soft: 40, dir: 180 } } }));
  return S;
}

// ───────────────────────── S06 03 Chi phí hợp lệ ─────────────────────────
export function S06() {
  const S = scene('S06', 'S06 Section 03 – Chi phí hợp lệ', 150, 'light');
  S.mark(0, 'VO: Thứ ba, chi phí hợp lệ: đánh giá chứng từ và điều kiện ghi nhận chi phí khi tính thuế.');
  S.sfx = [[0, 'whoosh_b', -10], [98, 'pop_b', -8]];
  const Hd = header({ sid: 'S06', num: '03.', title: 'CHI PHÍ HỢP LỆ', sub: 'Hồ sơ – Chứng từ – Điều kiện', at: 8, style: 'rise', seed: 61 });
  const TX = 1128, TY = 584, TW = 620, TH = 640;
  const W0 = S.add(nul('S06_WORLD', 'GRP – scene content (exit)', [0, 0], { position: keys([K(0, [0, 0], 'HOLD'), K(138, [0, 0], 'EXIT'), K(150, [0, -140])]), opacity: keys([K(0, 100, 'HOLD'), K(138, 100, 'EXIT'), K(148, 0)]) }));
  for (const l of Hd) { l.parent = W0.id; S.add(l); }
  add(S, tracker({ sid: 'S06', active: 3, prev: 2, at: 12, y: 772 })); // outside WORLD: it carries over into S07
  // expense table: zooms in (camera arrives from S05)
  const T = S.add(nul('S06_TABLE', 'GRP – expense table', [TX, TY], { scale: keys(tw(150, 100, 0, 24, 'M3_DECEL')), opacity: keys(tw(0, 100, 0, 8)) }, { parent: W0.id, mb: true }));
  S.add(card({ id: 'S06_tbl_bg', name: 'SHP – table card', parent: T.id, w: TW, h: TH, r: 26 }));
  S.add(label({ id: 'S06_th', name: 'TXT – BẢNG CHI PHÍ (placeholder)', parent: T.id, str: 'BẢNG CHI PHÍ · QUÝ III/2025', font: 'XB', size: 24, color: C.ink, x: -270, y: -258 }));
  S.add(label({ id: 'S06_tc', name: 'TXT – column heads', parent: T.id, str: 'KHOẢN MỤC', font: 'B', size: 15, color: C.ink3, tracking: 80, x: -270, y: -206 }));
  S.add(label({ id: 'S06_tc2', name: 'TXT – column heads', parent: T.id, str: 'SỐ TIỀN (VNĐ)', font: 'B', size: 15, color: C.ink3, tracking: 80, align: 'right', x: 270, y: -206 }));
  S.add(divider('S06_div', T.id, 560, -186));
  const RY = (i) => -136 + i * 76; // baselines
  S.add(zebra({ id: 'S06_z', parent: T.id, w: 572, y0: RY(0), step: 76, n: 5, sz: 21 }));
  // row 4 (index 3): no voucher -> turns amber
  S.add(rect({ id: 'S06_warnrow', name: 'SHP – row needs vouchers (amber)', parent: T.id, size: [572, 60], radius: 12, fill: '#FFF1C7', tf: { position: [0, RY(3) - 8], opacity: keys([K(0, 0, 'HOLD'), K(96, 0, 'PRO75'), K(104, 100)]) } }));
  add(S, dataRows({ id: 'S06_rows', name: 'expenses', parent: T.id, x0: -262, x1: 262, y0: RY(0), step: 76, size: 21, lf: 'SB', lc: C.ink, rows: [
    ['Thuê văn phòng', '36.000.000'], ['Vận chuyển', '18.400.000'], ['Tiếp khách', '12.750.000'], ['Quảng cáo', '24.000.000', AMBER_T, 98], ['Đào tạo', '9.200.000']] }));
  S.add(divider('S06_div2', T.id, 560, 222));
  add(S, dataRows({ id: 'S06_tot', name: 'total', parent: T.id, x0: -262, x1: 262, y0: 270, step: 40, size: 22, lf: 'B', vf: 'XB', lc: C.ink, vc: C.brand, rows: [['Tổng cộng', '100.350.000']] }));
  const vo = stagger(4, 62, 2, 4), have = [0, 1, 2, 4], VX = 1646, VN = ['HĐ 0002214', 'HĐ 0002231', 'HĐ 0002240', '', 'HĐ 0002268'];
  const items = [];
  have.forEach((i, k) => {
    const y = TY + RY(i) - 8, at = 48 + vo[k] + k * 4;
    items.push(pathItem({ pts: [[TX + TW / 2, y], [VX - 124, y]], stroke: C.brand400, strokeW: 3, cap: 'round', trim: drawOn(at, 12) }));
    items.push(ellItem({ pos: [TX + TW / 2, y], size: keys(tw([0, 0], [12, 12], at, 8)), fill: C.white, stroke: C.brand400, strokeW: 3 }));
    const V = S.add(nul(`S06_V${i + 1}`, `GRP – voucher ${i + 1}`, [VX, y], { position: keys(tw([VX + 40, y], [VX, y], at + 8, 14)), opacity: keys(tw(0, 100, at + 8, 6)) }, { parent: W0.id }));
    S.add(card({ id: `S06_V${i + 1}_bg`, name: 'SHP – voucher', parent: V.id, w: 248, h: 64, r: 14, shadow: { opacity: 0.12, dist: 8, soft: 24 } }));
    S.add(circle({ id: `S06_V${i + 1}_ok`, name: 'SHP – voucher ok disc', parent: V.id, d: 32, fill: C.green, tf: { position: [-94, 0] } }));
    S.add(shape({ id: `S06_V${i + 1}_tk`, name: 'SHP – tick', parent: V.id, tf: { position: [-94, 0] }, items: [pathItem({ pts: tickPts(18), stroke: C.white, strokeW: 3.5, cap: 'round', join: 'round' })] }));
    S.add(label({ id: `S06_V${i + 1}_t`, name: `TXT – ${VN[i]} (placeholder)`, parent: V.id, str: `${VN[i]}\nChứng từ hợp lệ`, font: 'B', size: 16, color: C.ink, leading: 22, x: -66, y: -4 }));
    const vl = S.layers[S.layers.length - 1]; vl.accents = [{ from: 2, to: 5, color: GREEN }];
  });
  S.add(shape({ id: 'S06_LINKS', name: 'SHP – voucher links', parent: W0.id, items }));
  const y3 = TY + RY(3) - 8;
  S.add(rect({ id: 'S06_missing', name: 'SHP – missing voucher slot', parent: W0.id, size: [248, 64], radius: 14, fill: '#FFFBEF', stroke: C.amber, strokeW: 3, dash: [10, 8],
    tf: { position: [VX, y3], opacity: keys([K(0, 0, 'HOLD'), K(94, 0), K(100, 100)]) } }));
  S.add(icon({ id: 'S06_warn', name: 'ICON – warning', asset: 'icon_warning', w: 54, parent: W0.id, tf: { position: [VX - 92, y3 - 2], scale: keys(popScale(98, 118, 12)) } }));
  S.add(label({ id: 'S06_miss_t', name: 'TXT – Thiếu chứng từ', parent: W0.id, str: 'Thiếu chứng từ', font: 'B', size: 18, color: AMBER_T, x: VX - 58, y: y3 + 7, at: 102 }));
  return S;
}

// ───────────────────────── S07 04 Lao động & BHXH ─────────────────────────
export function S07() {
  const S = scene('S07', 'S07 Section 04 – Lao động & BHXH', 150, 'light');
  S.mark(0, 'VO: Thứ tư, lao động và bảo hiểm xã hội: kiểm tra hồ sơ cùng nghĩa vụ liên quan.');
  const po = stagger(3, 71, 2, 4);
  S.sfx = [[2, 'whoosh_a', -10], [40 + po[0], 'pop_a', -10], [40 + po[2] + 8, 'pop_c', -12], [104, 'tick', -8]];
  add(S, header({ sid: 'S07', num: '04.', title: 'LAO ĐỘNG & BHXH', sub: 'Hồ sơ – Nghĩa vụ', at: 6, style: 'focus', seed: 72 }));
  add(S, tracker({ sid: 'S07', active: 4, prev: 3, at: 8, y: 772 }));
  const EX = 1124, EY = 584, EW = 470, EH = 650;
  const E = S.add(nul('S07_EMP', 'GRP – employee file', [EX, EY], { position: keys(tw([EX, 1440], [EX, EY], 2, 22, 'M3_DECEL')), rotation: keys(tw(-6, 0, 2, 24, 'M3_DECEL')) }, { mb: true }));
  S.add(card({ id: 'S07_emp_bg', name: 'SHP – profile card', parent: E.id, w: EW, h: EH, r: 28 }));
  S.add(rect({ id: 'S07_emp_band', name: 'SHP – profile header band', parent: E.id, size: [EW, 150], radius: 28, fill: '#E9EEFB', tf: { position: [0, -250] } }));
  S.add(rect({ id: 'S07_emp_band2', name: 'SHP – band square-off', parent: E.id, size: [EW, 40], radius: 0, fill: '#E9EEFB', tf: { position: [0, -195] } }));
  S.add(circle({ id: 'S07_av_bg', name: 'SHP – avatar disc', parent: E.id, d: 150, fill: C.white, stroke: C.line, strokeW: 2, tf: { position: [0, -180] } }));
  S.add(icon({ id: 'S07_av', name: 'ICON – employee', asset: 'icon_expert', w: 132, parent: E.id, tf: { position: [0, -186] } }));
  S.add(label({ id: 'S07_name', name: 'TXT – Nguyễn Văn A (placeholder)', parent: E.id, str: 'Nguyễn Văn A', font: 'XB', size: 30, color: C.ink, align: 'center', x: 0, y: -62 }));
  S.add(label({ id: 'S07_role', name: 'TXT – chức danh (placeholder)', parent: E.id, str: 'Kế toán viên · Mã NV 0247', font: 'M', size: 18, color: C.ink3, align: 'center', x: 0, y: -30 }));
  S.add(divider('S07_div', E.id, 410, 0));
  S.add(zebra({ id: 'S07_z', parent: E.id, w: 420, y0: 52, step: 56, n: 4, sz: 19 }));
  add(S, dataRows({ id: 'S07_rows', name: 'employee', parent: E.id, x0: -196, x1: 196, y0: 52, step: 56, size: 19, at: 24, seed: 73, rows: [
    ['Hợp đồng lao động', 'Còn hiệu lực', GREEN], ['Lương tháng 08/2025', '18.500.000'], ['Tỷ lệ đóng BHXH', '10,5%'], ['Thuế TNCN đã khấu trừ', '1.120.000']] }));
  add(S, pill({ id: 'S07_ok', parent: E.id, x: 0, y: 270, str: 'Đã đối chiếu 3/3 hồ sơ', size: 18, fill: '#DDF5E8', color: GREEN, tf: { scale: keys(popScale(110, 110, 12)) } }));
  const IX = 1644, IY = [292, 552, 812], IC = ['icon_contract', 'icon_calculator', 'icon_shield'], NM = ['Hợp đồng lao động', 'Bảng lương', 'Bảo hiểm xã hội'];
  const items = [];
  S.add(shape({ id: 'S07_LINKS', name: 'SHP – reconciliation links', items })); // filled below, sits under the icon discs
  const rowY = [52, 108, 164].map((y) => EY + y - 7);
  IY.forEach((y, i) => {
    const t0 = 40 + po[i] + i * 4, at = 60 + i * 5;
    const G = S.add(nul(`S07_I${i + 1}`, `GRP – ${NM[i]} icon`, [IX, y], { scale: keys(popScale(t0, 114, 14)) }));
    S.add(circle({ id: `S07_I${i + 1}_d`, name: 'SHP – icon disc', parent: G.id, d: 160, fill: C.white, fx: { shadow: { color: C.ink, opacity: 0.12, dist: 12, soft: 34, dir: 180 } } }));
    S.add(icon({ id: `S07_I${i + 1}_ico`, name: `ICON – ${NM[i]}`, asset: IC[i], w: 104, parent: G.id }));
    S.add(label({ id: `S07_I${i + 1}_t`, name: `TXT – ${NM[i]}`, str: NM[i], font: 'B', size: 22, color: C.ink, align: 'center', x: IX, y: y + 116, at: t0 + 6 }));
    // reconciliation link: profile row -> icon disc (gentle S-curve)
    const a = [EX + EW / 2, rowY[i]], b = [IX - 80, y];
    items.push(pathItem({ pts: [a, b], outT: [[90, 0], [0, 0]], inT: [[0, 0], [-90, 0]], stroke: C.brand400, strokeW: 3, cap: 'round', trim: drawOn(at, 18) }));
    items.push(ellItem({ pos: a, size: keys(tw([0, 0], [14, 14], at, 8)), fill: C.white, stroke: C.brand400, strokeW: 3 }));
    tickBadge(S, `S07_OK${i + 1}`, [IX + 56, y - 56], 44, 100 + i * 3, null);
  });
  return S;
}
