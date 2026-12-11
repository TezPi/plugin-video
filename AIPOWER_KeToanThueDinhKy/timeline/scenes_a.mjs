// v2 · Act 1 (noise world) and the brand turn. ctx.v(s) = scene frame where its VO reaches s seconds.
import {C, K, enter, land, then, rect, ellipse, path, image, nul, bg, text, reveal, stagger, rng, measure} from './lib.mjs';
import {card, glass, T, counter, checkBadge, riskBadge, ringNode, words, chars, exitAt, chip, gauge, logoMark, blades, GLOW_ICE, GLOW_SOFT, SHADOW, SHADOW_SOFT, MARK_CENTER, RING, LOGO_W, WORD_BOX, SLANT_COT} from './kit.mjs';

export const coolBg = () => bg('BG_Cool', {fill: '#E8EDF7', glow: {color: '#F8FAFE', x: 960, y: 430, r: 1150}});
export const lightBg = () => bg('BG_Light', {fill: C.bg, glow: {color: C.bgHi, x: 960, y: 420, r: 1200}});

// perspective floor under the noise world (research: ref A grid floor, here in brand ice)
export function floor(t = 0) {
  const L = [];
  const hy = 650;
  const col = 'rgba(61,99,242,0.12)';
  [16, 40, 76, 128, 200, 300, 440].forEach((d, i) => L.push(path(`SHP_Floor_H${i + 1}`, {id: `fh${i}`, x: 0, y: 0, d: `M-100,${hy + d} L2020,${hy + d}`, stroke: {color: col, width: 1.5}, trimE: K([t + i * 2, 0, 'EXPLOSIVE_OUT_15_85'], [t + i * 2 + 24, 100])})));
  for (let k = -7; k <= 7; k++) {
    const xb = 960 + k * 330;
    const xt = 960 + k * 330 * (40 / 560);
    L.push(path(`SHP_Floor_V${k + 8}`, {id: `fv${k + 8}`, x: 0, y: 0, d: `M${xt.toFixed(1)},${hy} L${xb.toFixed(1)},${hy + 560}`, stroke: {color: col, width: 1.5}, trimE: K([t + 4 + Math.abs(k), 0, 'EXPLOSIVE_OUT_15_85'], [t + 30 + Math.abs(k), 100])}));
  }
  return L;
}

const sep = (name, o) => rect(name, {h: 1.5, fill: C.lineSoft, ...o});

// ============================================================ S01 Hook: three fragments of noise, one question
export function S01(ctx) {
  const {v, dur} = ctx;
  const L = [coolBg(), ...floor(0)];
  const sfx = [];
  const w1 = v(1.12);
  const w2 = v(2.4);
  const q = v(3.9);
  const SP = 1500;
  // the camera: whip pans between fragments (Heavy Snap 90/90, 12 f), then a dolly back
  L.push(
    nul('GRP_World', {
      id: 'world',
      x: K([0, 960, 'HOLD'], [w1, 960, 'HEAVY_SNAP_90_90'], [w1 + 12, 960 - SP, 'HOLD'], [w2, 960 - SP, 'HEAVY_SNAP_90_90'], [w2 + 12, 960 - 2 * SP, 'HOLD'], [q, 960 - 2 * SP, 'SYM_SNAPPY_75_75'], [q + 28, 960 - SP * 0.4]),
      y: K([0, 540, 'HOLD'], [q, 540, 'SYM_SNAPPY_75_75'], [q + 28, 215]),
      s: K([0, 100, 'HOLD'], [q, 100, 'SYM_SNAPPY_75_75'], [q + 28, 40]),
      gop: K([0, 100, 'HOLD'], [q, 100, 'SYM_SNAPPY_75_75'], [q + 28, 42]),
    }),
  );
  sfx.push({file: 'sfx_swish_fast.wav', t: w1, db: -17}, {file: 'sfx_swish_fast.wav', t: w2, db: -17}, {file: 'sfx_swish_soft.wav', t: q, db: -16});

  // fragment frame: big kinetic line + a tilted glass card in depth
  const frag = (k, title, sub, tIn, cardW, cardH) => {
    const id = `fr${k}`;
    const out = [nul(`GRP_Fragment${k + 1}`, {id, parent: 'world', x: k * SP, y: 0})];
    out.push(words(`TXT_F${k + 1}_Title`, title, {id: `${id}_t1`, parent: id, x: -775, y: -20, t: tIn, seed: 20 + k, from: {y: 48, s: 90, blur: 16, op: 0}, text: {weight: 'ExtraBold', size: 136, color: C.ink, track: -25}}));
    out.push(words(`TXT_F${k + 1}_Sub`, sub, {id: `${id}_t2`, parent: id, x: -770, y: 92, t: tIn + 14, seed: 30 + k, from: {y: 26, s: 92, blur: 10, op: 0}, text: {weight: 'Bold', size: 78, color: C.brandHi, track: -15}}));
    out.push(nul(`GRP_F${k + 1}_Card`, {id: `${id}_c`, parent: id, x: 300, y: 10, ry: -16, z: K([Math.max(0, tIn - 4), 420, 'EXPO_OUT'], [tIn + 18, 0]), gop: K([Math.max(0, tIn - 4), 0, 'EXPO_OUT'], [tIn + 8, 100])}));
    out.push(card(`SHP_F${k + 1}_Card`, {id: `${id}_bg`, parent: `${id}_c`, x: 0, y: 0, w: cardW, h: cardH}));
    return out;
  };

  // --- F1 Sổ sách: the books do not reconcile, the difference counts up
  const t1 = 0;
  L.push(...frag(0, 'Sổ sách', 'thiếu đồng bộ?', t1 + 2, 680, 480));
  const c1 = 'fr0_c';
  L.push(
    T('TXT_F1_Head', 'ĐỐI CHIẾU SỔ SÁCH', {id: 'f1h', parent: c1, x: -300, y: -186, text: {weight: 'Bold', size: 19, color: C.brandHi, track: 140}}),
    T('TXT_F1_Period (placeholder)', 'Kỳ 10/2026', {id: 'f1p', parent: c1, x: 300, y: -186, text: {weight: 'Medium', size: 18, color: C.ink3, align: 'right'}}),
  );
  [['Tài khoản', -300, 'left'], ['Sổ cái', 120, 'right'], ['Sổ chi tiết', 300, 'right']].forEach(([s, x, a], i) => L.push(T(`TXT_F1_Col${i + 1}`, s, {id: `f1c${i}`, parent: c1, x, y: -134, text: {weight: 'SemiBold', size: 17, color: C.ink3, align: a, track: 60}})));
  const rows1 = [
    ['TK 111 · Tiền mặt', '245.600.000', '245.600.000'],
    ['TK 112 · Tiền gửi NH', '1.832.400.000', '1.832.400.000'],
    ['TK 131 · Phải thu KH', '968.250.000', '920.850.000'],
    ['TK 331 · Phải trả NCC', '512.300.000', '512.300.000'],
  ];
  const rt1 = stagger(t1 + 6, 4, 101, 2, 4);
  const tm = v(0.5);
  rows1.forEach((r, i) => {
    const y = -84 + i * 56;
    const op = K([rt1[i], 0, 'EXPO_OUT'], [rt1[i] + 8, 100]);
    L.push(
      T(`TXT_F1_Row${i + 1}_Acc (placeholder)`, r[0], {id: `f1r${i}a`, parent: c1, x: -300, y, text: {weight: 'Medium', size: 21, color: C.ink}, op}),
      T(`TXT_F1_Row${i + 1}_Ledger (placeholder)`, r[1], {id: `f1r${i}b`, parent: c1, x: 120, y, text: {weight: 'SemiBold', size: 21, color: C.ink, align: 'right'}, op}),
      T(`TXT_F1_Row${i + 1}_Detail (placeholder)`, r[2], {id: `f1r${i}c`, parent: c1, x: 300, y, text: {weight: 'SemiBold', size: 21, color: i === 2 ? C.brandHi : C.ink, align: 'right'}, op: i === 2 ? K([rt1[i], 0, 'EXPO_OUT'], [rt1[i] + 8, 100, 'HOLD'], [tm + 10, 100, 'HOLD'], [tm + 12, 30, 'HOLD'], [tm + 14, 100, 'HOLD'], [tm + 30, 100, 'HOLD'], [tm + 32, 35, 'HOLD'], [tm + 34, 100]) : op}),
    );
    if (i < 3) L.push(sep(`SHP_F1_Sep${i + 1}`, {id: `f1s${i}`, parent: c1, x: 0, y: y + 28, w: 600, op}));
  });
  L.push(
    path('SHP_F1_Mismatch', {id: 'f1mm', parent: c1, x: 0, y: 28 - 7, d: 'M-312,-25 L312,-25 L312,25 L-312,25 Z', stroke: {color: C.brandHi, width: 2, dash: [9, 7]}, trimE: K([tm, 0, 'EXPLOSIVE_OUT_15_85'], [tm + 16, 100])}),
    ...riskBadge('F1_Risk', {x: 344, y: 21, d: 40, t: tm + 4, parent: c1}),
    rect('SHP_F1_FooterRule', {id: 'f1fr', parent: c1, x: 0, y: 140, w: 610, h: 2, fill: C.line}),
    T('TXT_F1_DiffLabel', 'Chênh lệch', {id: 'f1dl', parent: c1, x: -300, y: 196, text: {weight: 'SemiBold', size: 22, color: C.brandHi}}),
    counter('TXT_F1_Diff (placeholder)', {from: 0, to: -47400000, t0: tm + 6, t1: tm + 30, suffix: ' ₫'}, {id: 'f1dv', parent: c1, x: 300, y: 200, text: {weight: 'ExtraBold', size: 36, color: C.ink, align: 'right'}}),
  );
  sfx.push({file: 'sfx_alert.wav', t: tm + 4, db: -13});

  // --- F2 Chứng từ: an invoice with missing pieces, completeness 18/27
  const t2 = w1 + 4;
  L.push(...frag(1, 'Chứng từ', 'chưa đầy đủ', t2, 600, 500));
  const c2 = 'fr1_c';
  L.push(
    T('TXT_F2_Head', 'HÓA ĐƠN GTGT', {id: 'f2h', parent: c2, x: -260, y: -196, text: {weight: 'Bold', size: 20, color: C.brandHi, track: 140}}),
    T('TXT_F2_No (placeholder)', 'Số 0000847', {id: 'f2n', parent: c2, x: 260, y: -196, text: {weight: 'Medium', size: 18, color: C.ink3, align: 'right'}}),
  );
  const f2 = [['Đơn vị bán', 'Công ty TNHH ABC'], ['Mã số thuế', '0312 485 671'], ['Tổng thanh toán', '15.400.000 ₫']];
  f2.forEach(([a, b], i) => {
    const y = -140 + i * 56;
    const op = K([t2 + 4 + i * 3, 0, 'EXPO_OUT'], [t2 + 12 + i * 3, 100]);
    L.push(T(`TXT_F2_L${i + 1}`, a, {id: `f2l${i}`, parent: c2, x: -260, y, text: {weight: 'Medium', size: 18, color: C.ink3}, op}), T(`TXT_F2_V${i + 1} (placeholder)`, b, {id: `f2v${i}`, parent: c2, x: 260, y, text: {weight: 'SemiBold', size: 21, color: C.ink, align: 'right'}, op}));
  });
  const tmiss = v(1.6);
  [['Chữ ký số', 'Chưa có'], ['Biên bản giao hàng', 'Thiếu']].forEach(([a, b], i) => {
    const y = 78 + i * 92;
    L.push(
      T(`TXT_F2_Miss${i + 1}`, a, {id: `f2m${i}`, parent: c2, x: -260, y: y - 38, text: {weight: 'Medium', size: 18, color: C.ink3}, op: K([t2 + 10, 0, 'EXPO_OUT'], [t2 + 18, 100])}),
      path(`SHP_F2_Miss${i + 1}_Box`, {id: `f2b${i}`, parent: c2, x: 0, y, d: 'M-262,-24 L262,-24 L262,24 L-262,24 Z', stroke: {color: C.brandHi, width: 2, dash: [9, 7]}, trimE: K([tmiss + i * 4, 0, 'EXPLOSIVE_OUT_15_85'], [tmiss + i * 4 + 16, 100])}),
      T(`TXT_F2_Miss${i + 1}_State`, b, {id: `f2s${i}`, parent: c2, x: -242, y: y + 8, text: {weight: 'SemiBold', size: 20, color: C.brandHi}, op: K([tmiss + i * 4 + 8, 0, 'EXPO_OUT'], [tmiss + i * 4 + 14, 100])}),
      ...riskBadge(`F2_Risk${i + 1}`, {x: 230, y, d: 34, t: tmiss + i * 4 + 6, parent: c2}),
    );
  });
  // completeness ring, outside the card corner
  const rgT = t2 + 6;
  L.push(
    nul('GRP_F2_Ring', {id: 'f2r', parent: 'fr1', x: 700, y: -330, s: K([rgT, 90, 'EXPO_OUT'], [rgT + 12, 100]), gop: K([rgT, 0, 'EXPO_OUT'], [rgT + 6, 100])}),
    ellipse('SHP_F2_RingTrack', {id: 'f2rt', parent: 'f2r', x: 0, y: 0, w: 150, h: 150, stroke: {color: C.lineSoft, width: 12}}),
    ellipse('SHP_F2_RingValue', {id: 'f2rv', parent: 'f2r', x: 0, y: 0, w: 150, h: 150, stroke: {color: C.brandHi, width: 12, cap: 'round'}, rot: -90, trimE: K([rgT + 4, 0, 'SYM_SNAPPY_75_75'], [rgT + 30, 66.7])}),
    counter('TXT_F2_RingCount (placeholder)', {from: 0, to: 18, t0: rgT + 4, t1: rgT + 30, suffix: '/27'}, {id: 'f2rc', parent: 'f2r', x: 0, y: 10, text: {weight: 'ExtraBold', size: 34, color: C.ink, align: 'center'}}),
    T('TXT_F2_RingLabel', 'chứng từ', {id: 'f2rl', parent: 'f2r', x: 0, y: 40, text: {weight: 'Medium', size: 16, color: C.ink3, align: 'center'}}),
  );
  sfx.push({file: 'sfx_alert.wav', t: tmiss + 6, db: -14});

  // --- F3 Chậm kê khai: "today" slides past the deadline, the late-payment counter runs
  const t3 = w2 + 4;
  L.push(...frag(2, 'Chậm', 'kê khai thuế?', t3, 640, 470));
  const c3 = 'fr2_c';
  L.push(
    T('TXT_F3_Head', 'TỜ KHAI THUẾ GTGT · KỲ 10', {id: 'f3h', parent: c3, x: -280, y: -180, text: {weight: 'Bold', size: 19, color: C.brandHi, track: 120}}),
    rect('SHP_F3_DateTile', {id: 'f3dt', parent: c3, x: -205, y: -50, w: 150, h: 150, r: 26, fill: C.brand, stroke: {color: C.brandHi, width: 1.5}, s: K([t3 + 2, 90, 'EXPO_OUT'], [t3 + 16, 100])}),
    T('TXT_F3_Day', '20', {id: 'f3d', parent: c3, x: -205, y: -30, text: {weight: 'ExtraBold', size: 80, color: C.white, align: 'center', track: -30}}),
    T('TXT_F3_Month', 'THÁNG 11', {id: 'f3m', parent: c3, x: -205, y: 6, text: {weight: 'Bold', size: 16, color: C.brandSoft2, align: 'center', track: 140}}),
    T('TXT_F3_DueLabel', 'Hạn nộp', {id: 'f3l', parent: c3, x: -90, y: -76, text: {weight: 'Medium', size: 19, color: C.ink3}}),
    T('TXT_F3_Due (placeholder)', '20/11/2026', {id: 'f3v', parent: c3, x: -90, y: -30, text: {weight: 'Bold', size: 38, color: C.ink}}),
    rect('SHP_F3_Track', {id: 'f3tr', parent: c3, x: 0, y: 88, w: 560, h: 4, r: 2, fill: C.lineSoft}),
    rect('SHP_F3_DueMark', {id: 'f3dm', parent: c3, x: 60, y: 88, w: 4, h: 34, r: 2, fill: C.ink}),
    T('TXT_F3_DueMark', 'Hạn', {id: 'f3dml', parent: c3, x: 60, y: 136, text: {weight: 'SemiBold', size: 16, color: C.ink, align: 'center'}}),
  );
  const tToday = v(2.9);
  L.push(...ringNode('f3today', {x: K([t3 + 6, -240, 'SYM_SNAPPY_75_75'], [tToday + 14, 165]), y: 88, d: 26, parent: c3, dark: false}));
  L.push(T('TXT_F3_Today', 'Hôm nay', {id: 'f3tl', parent: c3, x: K([t3 + 6, -240, 'SYM_SNAPPY_75_75'], [tToday + 14, 165]), y: 64, text: {weight: 'SemiBold', size: 16, color: C.brandHi, align: 'center'}}));
  const late = chip('F3_Late', {right: 280, y: -166, label: 'Quá hạn 3 ngày', t: tToday + 12, solid: false, color: C.brandHi, size: 19, h: 40, pad: 16, lead: 20 + 13 + 8 - 16, parent: c3}); // badge (d 26) on the left cap, 8 px to the text
  L.push(...late.layers, ...riskBadge('F3_Risk', {x: late.leadX, y: -166, d: 26, t: tToday + 14, parent: c3}));
  L.push(
    T('TXT_F3_PenaltyLabel', 'Tiền chậm nộp (tạm tính)', {id: 'f3pl', parent: c3, x: -280, y: 196, text: {weight: 'Medium', size: 19, color: C.ink3}}),
    counter('TXT_F3_Penalty (placeholder)', {from: 0, to: 1452000, t0: tToday + 12, t1: q + 6, suffix: ' ₫'}, {id: 'f3pv', parent: c3, x: 280, y: 200, text: {weight: 'ExtraBold', size: 34, color: C.ink, align: 'right'}}),
  );
  sfx.push({file: 'sfx_alert.wav', t: tToday + 12, db: -13});

  // depth of field + whip blur: ONE adjustment layer over the world (AE adjustment layer; one backdrop pass in the preview)
  L.push({id: 'dof', type: 'adjust', name: 'FX_Adjust_DepthBlur', blur: K([0, 0, 'HOLD'], [w1, 0, 'SINE'], [w1 + 6, 9, 'SINE'], [w1 + 12, 0, 'HOLD'], [w2, 0, 'SINE'], [w2 + 6, 9, 'SINE'], [w2 + 12, 0, 'HOLD'], [q, 0, 'SYM_SNAPPY_75_75'], [q + 28, 4])});
  // --- the question, in front of everything; ends by pushing through the "o" of "ro" (match to S02's gauge)
  const qa = v(4.45);
  const hero = 'Rủi ro';
  const hs = 230;
  const hw = measure(hero, 'ExtraBold', hs, -25).width;
  const oX = 960 - hw / 2 + measure('Rủi r', 'ExtraBold', hs, -25).width + (331 / 1000) * hs; // counter centre from the glyph outline
  const oY = 745 - hs * 0.265;
  const qe = chars('TXT_Q_Eyebrow', 'DOANH NGHIỆP CỦA BẠN', {id: 'qe', x: 960, y: 420, t: q + 16, text: {weight: 'Bold', size: 26, color: C.brandHi, align: 'center', track: 220}});
  const ql = words('TXT_Q_Line', 'có đang đối mặt với những', {id: 'ql', x: 960, y: 500, t: qa, seed: 41, text: {weight: 'Bold', size: 52, color: C.ink, align: 'center', track: -10}});
  const qx = words('TXT_Q_Tail', 'không đáng có?', {id: 'qt', x: 960, y: 862, t: v(5.85), seed: 43, text: {weight: 'Bold', size: 78, color: C.brandHi, align: 'center', track: -15}});
  const pushT = dur - 11;
  [qe, ql, qx].forEach((l) => exitAt(l, pushT, 6, {blur: 10}));
  L.push(qe, ql, qx);
  // the counter of the 'o' (inner bowl 224 x 274 units) must cover the frame on the last frame: >= 41x, centred
  L.push(nul('GRP_PushO', {id: 'pusho', x: K([pushT, oX, 'SLOW_BUILD_80_15'], [dur - 1, 960]), y: K([pushT, oY, 'SLOW_BUILD_80_15'], [dur - 1, 540]), s: K([pushT, 100, 'SLOW_BUILD_80_15'], [dur - 1, 4600])}));
  L.push(words('TXT_Q_Hero', hero, {id: 'qh', parent: 'pusho', x: 960 - oX, y: 745 - oY, t: v(5.15), seed: 42, from: {y: 70, s: 90, blur: 24, op: 0}, dur: 18, text: {weight: 'ExtraBold', size: hs, color: C.brandHi, align: 'center', track: -25}}));
  sfx.push({file: 'sfx_sub.wav', t: v(5.15) + 2, db: -10}, {file: 'sfx_swoosh_sharp.wav', t: pushT, db: -14});
  return {layers: L, sfx, markers: [[0, 'S01 · Sổ sách thiếu đồng bộ'], [w1, 'S01 · whip → Chứng từ'], [w2, 'S01 · whip → Chậm kê khai'], [q, 'S01 · dolly back: câu hỏi'], [pushT, 'S01 · push through "o"']]};
}

// ============================================================ S02 Pressure: the gauge climbs, the error stack overflows
export function S02(ctx) {
  const {v, dur} = ctx;
  const L = [coolBg(), ...floor(-40)];
  const sfx = [];
  const push = v(4.43);
  L.push(nul('GRP_World', {id: 'world', x: K([push, 960, 'SYM_SNAPPY_75_75'], [push + 40, 960 - 60]), y: 540, s: K([push, 100, 'SYM_SNAPPY_75_75'], [push + 40, 106])}));
  const gT = v(2.85);
  L.push(...gauge('Gauge', {x: 1350 - 960, y: 560 - 540, r: 290, parent: 'world', t: gT, from: 0.12, to: 0.87, dur: 34, dark: false, s: K([0, 520, 'EXPO_OUT'], [18, 100])}));
  L.push(T('TXT_Gauge_Label', 'Áp lực vận hành', {id: 'gl', parent: 'world', x: 1350 - 960, y: 560 - 540 + 262, text: {weight: 'SemiBold', size: 28, color: C.brandHi, align: 'center', track: 20}, op: K([10, 0, 'EXPO_OUT'], [20, 100])}));
  L.push(T('TXT_Gauge_Low', 'Thấp', {id: 'glo', parent: 'world', x: 1350 - 960 - 300, y: 560 - 540 + 200, text: {weight: 'Medium', size: 18, color: C.ink3, align: 'center'}}), T('TXT_Gauge_High', 'Cao', {id: 'ghi', parent: 'world', x: 1350 - 960 + 300, y: 560 - 540 + 200, text: {weight: 'Medium', size: 18, color: C.ink3, align: 'center'}}));
  sfx.push({file: 'sfx_sub.wav', t: gT + 18, db: -12});
  L.push(chars('TXT_Eyebrow', 'RỦI RO KẾ TOÁN – THUẾ', {id: 'eb', x: 150, y: 250, t: 4, text: {weight: 'Bold', size: 24, color: C.brandHi, track: 160}}));
  L.push(words('TXT_Headline_L1', 'Gia tăng', {id: 'h1', x: 150, y: 360, t: 10, seed: 51, text: {weight: 'ExtraBold', size: 96, color: C.ink, track: -25}}));
  const h2 = words('TXT_Headline_L2', 'áp lực quản lý', {id: 'h2', x: 150, y: 470, t: 16, seed: 52, text: {weight: 'ExtraBold', size: 96, color: C.ink, track: -25, accents: [{from: 0, to: 1, color: C.brandHi, t: v(2.75) + 6}]}});
  L.push(h2);
  const selT = v(2.75);
  const bx = 150 + h2.text.wordX[0] - 8;
  const bw = h2.text.wordX[1] + h2.text.wordW[1] - h2.text.wordX[0] + 16;
  const by = 470 - 96 * 0.98;
  const bh = 96 * 1.28;
  L.push(rect('SHP_Select_Box', {id: 'selb', x: bx, y: by + bh / 2, pivot: [0, 0.5], w: bw, h: bh, r: 4, fill: 'rgba(61,99,242,0.06)', stroke: {color: C.brandHi, width: 2.5}, sx: K([selT, 0, 'SYM_SNAPPY_75_75'], [selT + 10, 100]), sy: 100}));
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b], i) => L.push(rect(`SHP_Select_Handle${i + 1}`, {id: `selh${i}`, x: bx + a * bw, y: by + b * bh, w: 14, h: 14, r: 2, fill: C.surface, stroke: {color: C.brandHi, width: 2.5}, s: K([selT + 8 + i, 0, 'OVERSHOOT'], [selT + 18 + i, 100])})));
  sfx.push({file: 'sfx_click.wav', t: selT, db: -15});
  const toasts = [
    {t: v(0.3), n: 12, s: ' bút toán sai lệch'},
    {t: v(1.05), n: 9, s: ' hóa đơn đầu vào bị thiếu'},
    {t: v(2.15), n: 2, s: ' tờ khai cần điều chỉnh'},
    {t: v(4.5), n: 248, s: ' bút toán phải kiểm tra lại'},
    {t: v(5.45), n: 46, s: ' giờ xử lý thêm mỗi tháng'},
  ];
  const y0 = 640;
  const step = 92;
  toasts.forEach((tt, i) => {
    const g = `ts${i}`;
    const yk = [[tt.t, y0, 'HOLD']];
    toasts.slice(i + 1).forEach((nx, j) => {
      yk.push([nx.t, y0 + step * j, 'SYM_SNAPPY_75_75']);
      yk.push([nx.t + 12, y0 + step * (j + 1), 'HOLD']);
    });
    L.push(
      nul(`GRP_Toast${i + 1}`, {id: g, x: K([tt.t, 150 - 70, 'EXPLOSIVE_OUT_15_85'], [tt.t + 14, 150]), y: K(...yk), gop: K([tt.t, 0, 'EXPO_OUT'], [tt.t + 6, 100]), gblur: K([tt.t, 10, 'EXPO_OUT'], [tt.t + 10, 0])}),
      card(`SHP_Toast${i + 1}`, {id: `${g}_bg`, parent: g, x: 0, y: 0, pivot: [0, 0.5], w: 640, h: 74, r: 37}),
      ...riskBadge(`Toast${i + 1}`, {x: 42, y: 0, d: 36, t: tt.t + 4, parent: g, flicker: i >= 3}),
      counter(`TXT_Toast${i + 1} (placeholder)`, {from: 0, to: tt.n, t0: tt.t + 2, t1: tt.t + (tt.n > 50 ? 26 : 14), suffix: tt.s}, {id: `${g}_tx`, parent: g, x: 80, y: 9, text: {weight: 'SemiBold', size: 25, color: C.ink}}),
    );
    sfx.push({file: 'sfx_pop_a.wav', t: tt.t + 2, db: -14 - i});
  });
  L.push(...blades('bl2', {mode: 'cover', t: dur - 25, colors: [C.brand, C.white, C.brandHi, C.brand]}));
  sfx.push({file: 'sfx_swish_fast.wav', t: dur - 21, db: -9});
  return {layers: L, sfx, markers: [[0, 'S02 · Những sai sót…'], [selT, 'S02 · áp lực'], [gT, 'S02 · kim lên vùng cao'], [push, 'S02 · chồng thông báo tràn'], [dur - 25, 'S02 · blades']]};
}

// ============================================================ S03 Brand: light breaks in, the mark lands, the agent fixes the three problems
export function S03(ctx) {
  const {v} = ctx;
  const L = [lightBg()];
  const sfx = [];
  const u = 1.4;
  const cy = 280;
  const logoLeft = 960 - (LOGO_W * u) / 2;
  const markX = logoLeft + MARK_CENTER[0] * u;
  const sh = 32; // the mark flies to the lockup as its node switches on (overlapping action)
  const mk = logoMark({id: 'mk', x: K([0, 960, 'HOLD'], [sh, 960, 'SYM_SNAPPY_75_75'], [sh + 18, markX]), y: K([0, 500, 'HOLD'], [sh, 500, 'SYM_SNAPPY_75_75'], [sh + 18, cy]), s: K([0, 300, 'HOLD'], [sh, 300, 'SYM_SNAPPY_75_75'], [sh + 18, 100]), u, color: C.brand, ringCore: C.brand, t: 8}); // the stroke rises as the last light blade leaves
  L.push(...mk.layers);
  L.push(image('LOGO_Wordmark', {id: 'wm', src: 'wordmark_blue.png', w: WORD_BOX.w * u, h: WORD_BOX.h * u, x: logoLeft + (WORD_BOX.x + WORD_BOX.w / 2) * u, y: cy + (WORD_BOX.y + WORD_BOX.h / 2 - MARK_CENTER[1]) * u, mask: {kind: 'slant', cot: SLANT_COT}, rv: K([sh + 12, 0, 'EXPO_OUT'], [sh + 32, 1])}));
  L.push(chars('TXT_Subline', 'Kế toán thuế định kỳ', {id: 'sub', x: 960, y: 430, t: sh + 24, text: {weight: 'SemiBold', size: 46, color: C.brand, align: 'center', track: 30}}));
  sfx.push({file: 'sfx_sub.wav', t: 6, db: -8}, {file: 'sfx_swish_soft.wav', t: 8, db: -18}, {file: 'sfx_chime.wav', t: mk.tr + 2, db: -14});
  const W = [
    {k: 'SoSach', x: 410, head: 'SỔ SÁCH', touch: v(2.25)},
    {k: 'NghiaVu', x: 960, head: 'NGHĨA VỤ THUẾ', touch: v(3.95)},
    {k: 'ApLuc', x: 1510, head: 'ÁP LỰC VẬN HÀNH', touch: v(5.05)},
  ];
  const wy = 720;
  const wt = stagger(sh + 30, 3, 131, 3, 4);
  W.forEach((w, i) => {
    const g = `wd${i}`;
    L.push(
      nul(`GRP_Widget_${w.k}`, {id: g, x: w.x, y: land(wt[i], 22, wy + 90, wy), gop: K([wt[i], 0, 'EXPO_OUT'], [wt[i] + 8, 100])}),
      card(`SHP_Widget_${w.k}`, {id: `${g}_bg`, parent: g, x: 0, y: 0, w: 500, h: 260, r: 30}),
      T(`TXT_Widget_${w.k}_Head`, w.head, {id: `${g}_h`, parent: g, x: -214, y: -86, text: {weight: 'Bold', size: 18, color: C.brand, track: 140}}),
      ellipse(`FX_Widget_${w.k}_Ripple`, {id: `${g}_rp`, parent: g, x: 200, y: -92, w: 40, h: 40, stroke: {color: C.brandHi, width: 2.5}, s: K([w.touch, 100, 'EXPO_OUT'], [w.touch + 24, 700]), op: K([w.touch, 0, 'HOLD'], [w.touch + 1, 80, 'EXPO_OUT'], [w.touch + 24, 0])}),
    );
    sfx.push({file: i === 2 ? 'sfx_confirm.wav' : 'sfx_pop_b.wav', t: w.touch, db: -12});
  });
  L.push(
    T('TXT_W1_Label', 'Chênh lệch sổ sách', {id: 'w1l', parent: 'wd0', x: -214, y: -34, text: {weight: 'Medium', size: 20, color: C.ink2}}),
    counter('TXT_W1_Value (placeholder)', {from: -47400000, to: 0, t0: W[0].touch + 2, t1: W[0].touch + 20, suffix: ' ₫'}, {id: 'w1v', parent: 'wd0', x: -214, y: 36, text: {weight: 'ExtraBold', size: 52, color: K([W[0].touch, C.ink3, 'SYM_SNAPPY_75_75'], [W[0].touch + 12, C.ink]), track: -20}}),
  );
  const c1 = chip('W1_Ok', {x: -214, y: 92, label: 'Đã khớp', t: W[0].touch + 14, size: 18, h: 38, parent: 'wd0'});
  L.push(...c1.layers, ...checkBadge('W1_Check', {x: 196, y: 40, d: 56, t: W[0].touch + 10, parent: 'wd0'}));
  L.push(
    T('TXT_W2_Label', 'Tờ khai GTGT · Kỳ 10', {id: 'w2l', parent: 'wd1', x: -214, y: -34, text: {weight: 'Medium', size: 20, color: C.ink2}}),
    T('TXT_W2_Due (placeholder)', 'Hạn 20/11', {id: 'w2d', parent: 'wd1', x: -214, y: 36, text: {weight: 'ExtraBold', size: 52, color: C.ink, track: -20}}),
  );
  const lateChip = chip('W2_Late', {x: -214, y: 92, label: 'Quá hạn', t: wt[1] + 8, solid: false, color: C.ink3, size: 18, h: 38, parent: 'wd1'});
  lateChip.layers.forEach((l) => (l.op = then(l.op, W[1].touch, 6, 0)));
  const okChip = chip('W2_OnTime', {x: -214, y: 92, label: 'Đúng hạn', t: W[1].touch + 4, size: 18, h: 38, parent: 'wd1'});
  L.push(...lateChip.layers, ...okChip.layers, ...checkBadge('W2_Check', {x: 196, y: 40, d: 56, t: W[1].touch + 8, parent: 'wd1'}));
  L.push(T('TXT_W3_Label', 'Áp lực', {id: 'w3l', parent: 'wd2', x: -214, y: -34, text: {weight: 'Medium', size: 20, color: C.ink2}}));
  L.push(counter('TXT_W3_Value (placeholder)', {from: 87, to: 24, t0: W[2].touch + 2, t1: W[2].touch + 26, suffix: '%'}, {id: 'w3v', parent: 'wd2', x: -214, y: 40, text: {weight: 'ExtraBold', size: 64, color: C.ink, track: -20}}));
  L.push(...gauge('MiniGauge', {x: 140, y: 46, r: 70, parent: 'wd2', t: W[2].touch + 2, from: 0.87, to: 0.24, dur: 26, dark: false, settleOver: -0.03, showValue: false, sw: 12, tick: 8}));
  const rX = markX + (RING.cx - MARK_CENTER[0]) * u;
  const rY = cy + (RING.cy - MARK_CENTER[1]) * u;
  const xk = [[W[0].touch - 16, rX, 'ARC_X']];
  const yk = [[W[0].touch - 16, rY, 'ARC_Y']];
  W.forEach((w, i) => {
    xk.push([w.touch, w.x + 200, 'HOLD']);
    yk.push([w.touch, wy - 92, 'HOLD']);
    if (i < 2) {
      xk[xk.length - 1][2] = 'HOLD';
      xk.push([W[i + 1].touch - 14, w.x + 200, 'ARC_X']);
      yk.push([W[i + 1].touch - 14, wy - 92, 'ARC_Y']);
    }
  });
  const nIn = W[0].touch - 18;
  L.push(...ringNode('agent', {x: K(...xk), y: K(...yk), d: 30, in: nIn, s: K([nIn, 0, 'OVERSHOOT'], [nIn + 6, 100, 'HOLD'], [W[2].touch + 20, 100, 'SLOW_BUILD_80_15'], [W[2].touch + 28, 0])}));
  L.push(...blades('bl3', {mode: 'reveal', t: 0, colors: [C.brand, C.white, C.brandHi, C.brand]}));
  return {layers: L, sfx, markers: [[0, 'S03 · AI Power Finance'], [W[0].touch, 'S03 · chuẩn hóa sổ sách'], [W[1].touch, 'S03 · đúng quy định'], [W[2].touch, 'S03 · giảm áp lực']]};
}
