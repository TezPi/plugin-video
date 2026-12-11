// v2 · The four services: one vertical canvas, a persistent rail, a different hero mechanism each.
import {C, K, enter, land, then, rect, ellipse, path, image, nul, bg, text, reveal, stagger, rng, measure, prefixWidths} from './lib.mjs';
import {card, T, counter, checkBadge, riskBadge, ringNode, words, chars, exitAt, chip, gauge, crossT, GLOW_SOFT, SHADOW, SHADOW_SOFT, SLANT_COT} from './kit.mjs';
import {lightBg} from './scenes_a.mjs';

const RAIL_Y = [420, 500, 580, 660];

// shared frame: rail + page (scrolls up into the next service) + left text block + hero null
export function serviceFrame(ctx, {n, idx, l1, l2, sub, heroRy = -8}) {
  const {v, dur} = ctx;
  const L = [lightBg()];
  // rail (outside the page: it stays while the canvas scrolls)
  L.push(rect('SHP_Rail_Line', {id: 'rl', fixed: true, x: 96, y: 540, w: 2, h: 240, fill: C.line}));
  RAIL_Y.forEach((y, i) => L.push(T(`TXT_Rail_${i + 1}`, `0${i + 1}`, {id: `rn${i}`, fixed: true, x: 96, y: y + 6, text: {weight: 'Bold', size: 16, color: i === idx ? C.white : C.ink3, align: 'center'}})));
  const fromY = idx === 0 ? RAIL_Y[0] : RAIL_Y[idx - 1];
  L.splice(L.length - 4, 0, rect('SHP_Rail_Indicator', {id: 'rind', fixed: true, x: 96, y: K([0, fromY, 'SYM_SNAPPY_75_75'], [14, RAIL_Y[idx]]), w: 48, h: 32, r: 16, fill: C.brand, s: idx === 0 ? K([0, 0, 'OVERSHOOT'], [12, 100]) : 100}));
  // page: arrives from below, leaves upward (canvas scroll)
  L.push(nul('GRP_Page', {id: 'page', x: 960, y: K([0, 540 + 300, 'EXPLOSIVE_OUT_15_85'], [22, 540, 'HOLD'], [dur - 9, 540, 'SLOW_BUILD_80_15'], [dur, 540 - 320]), gop: K([0, 0, 'EXPO_OUT'], [8, 100, 'HOLD'], [dur - 9, 100, 'SLOW_BUILD_80_15'], [dur - 1, 0])}));
  // giant outlined numeral, parallax: drifts against the page
  L.push(text('TXT_Numeral', `0${idx + 1}`, {id: 'num', parent: 'page', x: 200 - 960 - 14, y: K([0, 0 + 40, 'EXPO_OUT'], [dur, -40]), text: {weight: 'ExtraBold', size: 400, color: C.brandSoft2, outline: {color: C.brandSoft2, width: 2.5}, track: -40}, op: K([2, 0, 'EXPO_OUT'], [14, 100])}));
  const t1 = words('TXT_Title_L1', l1, {id: 'tt1', parent: 'page', x: 200 - 960, y: 56, t: v(0.45), seed: 60 + idx, text: {weight: 'ExtraBold', size: 92, color: C.ink, track: -25}});
  const t2 = words('TXT_Title_L2', l2, {id: 'tt2', parent: 'page', x: 200 - 960, y: 160, t: v(0.6), seed: 70 + idx, text: {weight: 'ExtraBold', size: 92, color: C.brand, track: -25}});
  L.push(t1, t2);
  sub.forEach((s, i) => L.push(words(`TXT_Sub_L${i + 1}`, s, {id: `sb${i}`, parent: 'page', x: 204 - 960, y: 248 + i * 44, t: v(1.5) + i * 5, seed: 80 + i, from: {y: 18, s: 92, blur: 6, op: 0}, dur: 12, text: {weight: 'Medium', size: 32, color: C.ink2}})));
  L.push(nul('GRP_Hero', {id: 'hero', parent: 'page', x: 1335 - 960, y: 0, ry: heroRy}));
  return L;
}

// ============================================================ S04 01 Ghi nhận kế toán: the journal records itself
export function S04(ctx) {
  const {v} = ctx;
  const L = serviceFrame(ctx, {n: '01', idx: 0, l1: 'Ghi nhận', l2: 'kế toán', sub: ['Hạch toán – Quản lý sổ sách']});
  const sfx = [{file: 'sfx_swish_soft.wav', t: 0, db: -18}];
  const H = 'hero';
  L.push(card('SHP_Ledger', {id: 'lg', parent: H, x: 0, y: 0, w: 1000, h: 780, r: 34}));
  L.push(
    image('IMG_Ledger_Icon', {id: 'lgi', parent: H, src: 'icon_calculator.png', w: 46, h: 46, x: -446, y: -338, s: K([8, 0, 'OVERSHOOT'], [18, 100])}),
    T('TXT_Ledger_Title', 'SỔ NHẬT KÝ CHUNG', {id: 'lgt', parent: H, x: -410, y: -330, text: {weight: 'Bold', size: 20, color: C.brand, track: 140}}),
    rect('SHP_Ledger_HeadRule', {id: 'lgr', parent: H, x: 0, y: -290, w: 920, h: 2, fill: C.lineSoft}),
  );
  // period switch: định kỳ
  const segT = v(4.6);
  L.push(rect('SHP_Period_Track', {id: 'ptk', parent: H, x: 330, y: -336, w: 270, h: 48, r: 24, fill: C.bg}), rect('SHP_Period_Ind', {id: 'pin', parent: H, x: K([segT, 330 - 86, 'SYM_SNAPPY_75_75'], [segT + 12, 330]), y: -336, w: 84, h: 40, r: 20, fill: C.brand}));
  ['T10', 'T11', 'T12'].forEach((p, i) => L.push(T(`TXT_Period_${p}`, p, {id: `pp${i}`, parent: H, x: 330 + (i - 1) * 86, y: -329, text: {weight: 'Bold', size: 18, color: i === 0 ? K([segT, C.white, 'SYM_SNAPPY_75_75'], [segT + 8, C.ink2]) : i === 1 ? K([segT + 4, C.ink2, 'SYM_SNAPPY_75_75'], [segT + 12, C.white]) : C.ink2, align: 'center'}})));
  sfx.push({file: 'sfx_click.wav', t: segT, db: -15});
  const cols = [['Ngày', -450, 'left'], ['Số CT', -350, 'left'], ['Diễn giải', -230, 'left'], ['TK Nợ', 150, 'center'], ['TK Có', 250, 'center'], ['Số tiền', 450, 'right']];
  cols.forEach(([s, x, a], i) => L.push(T(`TXT_Col_${i + 1}`, s, {id: `cl${i}`, parent: H, x, y: -252, text: {weight: 'SemiBold', size: 17, color: C.ink3, align: a, track: 60}, op: K([10 + i, 0, 'EXPO_OUT'], [18 + i, 100])})));
  const rows = [
    ['02/10', 'PT0012', 'Thu tiền bán hàng', '111', '511', '45.200.000'],
    ['05/10', 'PC0034', 'Chi phí vận chuyển', '642', '111', '3.850.000'],
    ['08/10', 'PN0021', 'Nhập kho nguyên vật liệu', '152', '331', '18.600.000'],
    ['12/10', 'BL0010', 'Lương nhân viên T9', '642', '334', '62.000.000'],
    ['15/10', 'HĐ0847', 'Phí dịch vụ kế toán', '642', '331', '7.400.000'],
    ['18/10', 'GBC005', 'Khách hàng thanh toán', '112', '131', '120.500.000'],
  ];
  const rt = [...stagger(v(1.85), 4, 141, 7, 9), v(3.75) + 18, v(4.25)];
  const typeT = v(3.75);
  rows.forEach((r, i) => {
    const y = -196 + i * 74;
    const g = `row${i}`;
    const t = rt[i];
    L.push(nul(`GRP_Row${i + 1}`, {id: g, parent: H, x: K([t, 70, 'EXPLOSIVE_OUT_15_85'], [t + 14, 0]), y, gop: K([t, 0, 'EXPO_OUT'], [t + 8, 100]), gblur: K([t, 8, 'EXPO_OUT'], [t + 10, 0])}));
    if (i % 2 === 0) L.push(rect(`SHP_Row${i + 1}_Band`, {id: `${g}_b`, parent: g, x: 0, y: -8, w: 940, h: 62, r: 14, fill: '#F6F8FD'}));
    L.push(
      T(`TXT_Row${i + 1}_Date (placeholder)`, r[0], {id: `${g}_d`, parent: g, x: -450, y: 0, text: {weight: 'Medium', size: 20, color: C.ink2}}),
      T(`TXT_Row${i + 1}_Doc (placeholder)`, r[1], {id: `${g}_n`, parent: g, x: -350, y: 0, text: {weight: 'SemiBold', size: 18, color: C.brand}}),
      rect(`SHP_Row${i + 1}_Dr`, {id: `${g}_dr`, parent: g, x: 150, y: -8, w: 72, h: 36, r: 10, fill: C.brandSoft}),
      T(`TXT_Row${i + 1}_Dr (placeholder)`, r[3], {id: `${g}_drt`, parent: g, x: 150, y: 0, text: {weight: 'Bold', size: 18, color: C.brand, align: 'center'}}),
      rect(`SHP_Row${i + 1}_Cr`, {id: `${g}_cr`, parent: g, x: 250, y: -8, w: 72, h: 36, r: 10, fill: C.brandSoft}),
      T(`TXT_Row${i + 1}_Cr (placeholder)`, r[4], {id: `${g}_crt`, parent: g, x: 250, y: 0, text: {weight: 'Bold', size: 18, color: C.brand, align: 'center'}}),
      T(`TXT_Row${i + 1}_Amount (placeholder)`, r[5], {id: `${g}_a`, parent: g, x: 440, y: 0, text: {weight: 'SemiBold', size: 21, color: C.ink, align: 'right'}, op: i === 4 ? K([typeT + 16, 0, 'EXPO_OUT'], [typeT + 22, 100]) : 100}),
    );
    if (i !== 4) L.push(T(`TXT_Row${i + 1}_Desc (placeholder)`, r[2], {id: `${g}_t`, parent: g, x: -230, y: 0, text: {weight: 'Medium', size: 21, color: C.ink}}));
    if (i < 4 || i === 5) sfx.push({file: 'sfx_tick.wav', t, db: -21});
  });
  // the fifth entry is typed (research T7: an input field opens inside the line, caret follows the glyphs)
  const desc = rows[4][2];
  const typed = T('TXT_Row5_Desc (placeholder)', desc, {id: 'r5t', parent: 'row4', x: -230, y: 0, text: {weight: 'Medium', size: 21, color: C.ink}});
  const n = Array.from(desc).length;
  typed.reveal = reveal('char', Array.from({length: n}, (_, i) => typeT + 2 + i * 0.75), 1, {y: 0, s: 100, blur: 0, op: 0}, 'HEAVY_SNAP_90_90');
  const pw = prefixWidths(desc, 'Medium', 21, 0);
  L.push(
    rect('SHP_Input_Field', {id: 'inp', parent: 'row4', x: -242, y: -8, pivot: [0, 0.5], w: K([typeT - 4, 40, 'SYM_SNAPPY_75_75'], [typeT + 6, 340]), h: 46, r: 12, fill: C.surface, stroke: {color: C.brandHi, width: 2}, op: K([typeT - 4, 0, 'EXPO_OUT'], [typeT, 100, 'HOLD'], [typeT + 24, 100, 'SLOW_BUILD_80_15'], [typeT + 32, 0])}),
    typed,
    rect('SHP_Input_Caret', {id: 'car', parent: 'row4', x: K([typeT + 2, -228, 'EXPO_OUT'], [typeT + 2 + n * 0.75, -228 + pw[n]]), y: -8, w: 2.5, h: 28, fill: C.brandHi, op: K([typeT, 0, 'HOLD'], [typeT + 1, 100, 'HOLD'], [typeT + 25, 100, 'HOLD'], [typeT + 26, 0])}),
  );
  sfx.push({file: 'sfx_type.wav', t: typeT + 2, db: -22, dur: 0.6});
  // totals: Nợ = Có, monotonic counters as entries arrive
  L.push(rect('SHP_Ledger_FootRule', {id: 'lfr', parent: H, x: 0, y: 260, w: 920, h: 2, fill: C.lineSoft}));
  [['Tổng phát sinh Nợ', -450], ['Tổng phát sinh Có', -110]].forEach(([s, x], i) => {
    L.push(T(`TXT_Total${i + 1}_Label`, s, {id: `tl${i}`, parent: H, x, y: 300, text: {weight: 'Medium', size: 18, color: C.ink2}}));
    L.push(counter(`TXT_Total${i + 1} (placeholder)`, {from: 0, to: 257550000, t0: rt[0], t1: rt[5] + 10}, {id: `tv${i}`, parent: H, x, y: 348, text: {weight: 'ExtraBold', size: 34, color: C.ink, track: -10}}));
  });
  // scanner rides the rows: the agent marks each entry as recorded
  const sc = v(5.5);
  const scY = (i) => -204 + i * 74;
  L.push(rect('FX_Scanner', {id: 'scn', parent: H, x: 0, y: K([sc, scY(0), 'SYM_SNAPPY_75_75'], [sc + 30, scY(5)]), w: 950, h: 66, r: 16, fill: 'rgba(61,99,242,0.07)', stroke: {color: 'rgba(61,99,242,0.35)', width: 1.5}, op: K([sc - 4, 0, 'EXPO_OUT'], [sc, 100, 'HOLD'], [sc + 32, 100, 'SLOW_BUILD_80_15'], [sc + 40, 0])}));
  L.push(...ringNode('agent', {parent: H, x: -478, y: K([sc, scY(0), 'SYM_SNAPPY_75_75'], [sc + 30, scY(5)]), d: 26, in: sc - 4, s: K([sc - 4, 0, 'OVERSHOOT'], [sc + 4, 100, 'HOLD'], [sc + 32, 100, 'SLOW_BUILD_80_15'], [sc + 40, 0])}));
  rows.forEach((_, i) => L.push(...checkBadge(`Row${i + 1}`, {x: 476, y: scY(i), d: 30, t: sc + Math.round((30 * i) / 5) + 1, parent: H})));
  const bal = chip('Balanced', {x: 230, y: 330, label: 'Cân đối', t: sc + 30, h: 46, size: 20, parent: H});
  L.push(...bal.layers, ...checkBadge('Balanced', {x: 230 + bal.w + 34, y: 330, d: 44, t: sc + 34, parent: H}));
  sfx.push({file: 'sfx_confirm.wav', t: sc + 2, db: -15}, {file: 'sfx_pop_b.wav', t: sc + 30, db: -13});
  return {layers: L, sfx, markers: [[0, 'S04 · Thứ nhất, ghi nhận kế toán'], [rt[0], 'S04 · hạch toán'], [typeT, 'S04 · cập nhật'], [segT, 'S04 · định kỳ'], [sc, 'S04 · có hệ thống']]};
}

// ============================================================ S05 02 Kê khai thuế: the year track, the return, filed
export function S05(ctx) {
  const {v} = ctx;
  const L = serviceFrame(ctx, {n: '02', idx: 1, l1: 'Kê khai', l2: 'thuế', sub: ['Theo dõi thời hạn –', 'Thực hiện đúng quy định']});
  const sfx = [{file: 'sfx_swish_soft.wav', t: 0, db: -18}];
  const H = 'hero';
  // year track
  L.push(card('SHP_Track_Card', {id: 'tc', parent: H, x: 0, y: -250, w: 1000, h: 280, r: 30}));
  L.push(image('IMG_Track_Icon', {id: 'tci', parent: H, src: 'icon_calendar.png', w: 44, h: 44, x: -446, y: -342, s: K([8, 0, 'OVERSHOOT'], [18, 100])}), T('TXT_Track_Title', 'LỊCH KÊ KHAI 2026', {id: 'tct', parent: H, x: -410, y: -334, text: {weight: 'Bold', size: 20, color: C.brand, track: 140}}));
  const mx = (m) => -420 + ((m - 1) * 840) / 11;
  const ly = -220;
  L.push(rect('SHP_Track_Line', {id: 'tl', parent: H, x: 0, y: ly, w: 860, h: 6, r: 3, fill: C.lineSoft}));
  const pT0 = v(1.85);
  const pT1 = v(3.7);
  L.push(rect('SHP_Track_Fill', {id: 'tf', parent: H, x: mx(1), y: ly, pivot: [0, 0.5], w: mx(10) - mx(1), h: 6, r: 3, fill: C.brand, sx: K([pT0, 0, 'SYM_SNAPPY_75_75'], [pT1, 100]), sy: 100}));
  for (let m = 1; m <= 12; m++) {
    const tPass = Math.round(pT0 + ((pT1 - pT0) * (m - 1)) / 9);
    L.push(T(`TXT_Track_M${m}`, `T${m}`, {id: `tm${m}`, parent: H, x: mx(m), y: ly + 52, text: {weight: m === 11 ? 'Bold' : 'SemiBold', size: 18, color: m === 11 ? C.brand : C.ink3, align: 'center'}}));
    if (m <= 10) {
      L.push(ellipse(`SHP_Track_Dot${m}`, {id: `td${m}`, parent: H, x: mx(m), y: ly, w: 22, h: 22, fill: C.lineSoft, stroke: {color: C.white, width: 3}}));
      L.push(...checkBadge(`Track_M${m}`, {x: mx(m), y: ly, d: 26, t: tPass, parent: H}));
    } else L.push(ellipse(`SHP_Track_Dot${m}`, {id: `td${m}`, parent: H, x: mx(m), y: ly, w: 22, h: 22, fill: C.white, stroke: {color: m === 11 ? C.brandHi : C.line, width: 3}}));
  }
  L.push(...ringNode('agent', {parent: H, x: K([pT0 - 4, mx(1), 'SYM_SNAPPY_75_75'], [pT1, mx(10), 'HOLD'], [v(4.0), mx(10), 'EXPO_OUT'], [v(4.0) + 16, mx(11)]), y: ly, d: 34, in: pT0 - 6, s: K([pT0 - 6, 0, 'OVERSHOOT'], [pT0 + 4, 100])}));
  // next deadline callout
  const dT = v(4.0) + 10;
  L.push(
    nul('GRP_Due_Callout', {id: 'dc', parent: H, x: mx(11) - 150, y: -316, s: K([dT, 90, 'EXPO_OUT'], [dT + 12, 100]), gop: K([dT, 0, 'EXPO_OUT'], [dT + 6, 100])}),
    rect('SHP_Due_Callout', {id: 'dcb', parent: 'dc', x: 0, y: 0, w: 280, h: 64, r: 18, fill: C.brand, shadow: SHADOW_SOFT}),
    T('TXT_Due_Callout (placeholder)', 'Hạn nộp 20/11', {id: 'dct', parent: 'dc', x: -118, y: 8, text: {weight: 'Bold', size: 21, color: C.white}}),
    counter('TXT_Due_Days (placeholder)', {from: 30, to: 5, t0: dT + 4, t1: dT + 22, prefix: 'còn '}, {id: 'dcd', parent: 'dc', x: 118, y: 8, text: {weight: 'Medium', size: 19, color: C.brandSoft2, align: 'right'}}),
  );
  sfx.push({file: 'sfx_pop_a.wav', t: dT, db: -13});
  // the VAT return computes itself
  L.push(card('SHP_Return_Card', {id: 'rc', parent: H, x: 0, y: 165, w: 1000, h: 470, r: 30}));
  L.push(image('IMG_Return_Icon', {id: 'rci', parent: H, src: 'icon_shield.png', w: 44, h: 44, x: -446, y: -24, s: K([12, 0, 'OVERSHOOT'], [22, 100])}), T('TXT_Return_Title', 'TỜ KHAI THUẾ GTGT · KỲ 10/2026', {id: 'rct', parent: H, x: -410, y: -16, text: {weight: 'Bold', size: 20, color: C.brand, track: 120}}));
  const lines = [['Thuế GTGT đầu ra', 128500000, ''], ['Thuế GTGT đầu vào được khấu trừ', 96200000, '− ']];
  lines.forEach(([s, val, pre], i) => {
    const y = 60 + i * 66;
    const t = v(2.05) + i * 10;
    L.push(T(`TXT_Return_L${i + 1}`, s, {id: `rl${i}`, parent: H, x: -450, y, text: {weight: 'Medium', size: 22, color: C.ink2}, op: K([t - 4, 0, 'EXPO_OUT'], [t + 4, 100])}));
    L.push(counter(`TXT_Return_V${i + 1} (placeholder)`, {from: 0, to: val, t0: t, t1: t + 24, prefix: pre}, {id: `rv${i}`, parent: H, x: 450, y, text: {weight: 'SemiBold', size: 26, color: C.ink, align: 'right'}}));
  });
  L.push(rect('SHP_Return_Rule', {id: 'rr', parent: H, x: 0, y: 170, w: 920, h: 2, fill: C.line}));
  const payT = v(3.1);
  L.push(T('TXT_Return_Pay', 'Số thuế phải nộp', {id: 'rpl', parent: H, x: -450, y: 232, text: {weight: 'Bold', size: 24, color: C.ink}, op: K([payT - 4, 0, 'EXPO_OUT'], [payT + 4, 100])}));
  L.push(counter('TXT_Return_PayValue (placeholder)', {from: 0, to: 32300000, t0: payT, t1: payT + 22, suffix: ' ₫'}, {id: 'rpv', parent: H, x: 450, y: 240, text: {weight: 'ExtraBold', size: 52, color: C.brand, align: 'right', track: -20}}));
  // status: filing (hollow, spinner) -> filed (solid, check)
  const doneT = v(5.32);
  const pend = chip('Filing', {x: -450, y: 330, label: 'Đang nộp tờ khai', t: v(2.6), solid: false, color: C.brand, size: 19, h: 46, parent: H, pad: 54});
  pend.layers.forEach((l) => (l.op = then(l.op, doneT, 6, 0)));
  L.push(...pend.layers, ellipse('SHP_Filing_Spinner', {id: 'fsp', parent: H, x: -450 + 26, y: 330, w: 22, h: 22, stroke: {color: C.brand, width: 3, cap: 'round'}, trimE: 70, rot: K([v(2.6), 0, 'SINE'], [doneT, 1440]), op: K([v(2.6) + 4, 0, 'EXPO_OUT'], [v(2.6) + 8, 100, 'HOLD'], [doneT, 100, 'SLOW_BUILD_80_15'], [doneT + 5, 0])}));
  const filed = chip('Filed', {x: -450, y: 330, label: 'Đã nộp', t: doneT + 2, size: 19, h: 46, parent: H, pad: 54});
  L.push(...filed.layers, ...checkBadge('Filed', {x: -450 + 26, y: 330, d: 30, t: doneT + 4, color: C.brandHi, parent: H}));
  L.push(T('TXT_Filed_Code (placeholder)', 'Mã giao dịch 1102 6017 4832', {id: 'fcode', parent: H, x: -450 + filed.w + 24, y: 337, text: {weight: 'Medium', size: 18, color: C.ink3}, op: K([doneT + 10, 0, 'EXPO_OUT'], [doneT + 18, 100])}));
  sfx.push({file: 'sfx_chime.wav', t: doneT + 4, db: -14});
  return {layers: L, sfx, markers: [[0, 'S05 · Thứ hai, kê khai thuế'], [pT0, 'S05 · nộp theo kỳ'], [dT, 'S05 · theo dõi thời hạn'], [doneT, 'S05 · tuân thủ']]};
}

// ============================================================ S06 03 Báo cáo tài chính: figures roll up into statements
export function S06(ctx) {
  const {v} = ctx;
  const L = serviceFrame(ctx, {n: '03', idx: 2, l1: 'Báo cáo', l2: 'tài chính', sub: ['Tổng hợp số liệu – Lập báo cáo'], heroRy: -7});
  const sfx = [{file: 'sfx_swish_soft.wav', t: 0, db: -18}];
  const H = 'hero';
  const kT = v(1.99);
  const kpis = [
    ['Doanh thu', 12.48, '18,2%'],
    ['Lợi nhuận gộp', 3.92, '11,4%'],
    ['Tiền cuối kỳ', 2.15, '6,8%'],
  ];
  const kt = stagger(6, 3, 151, 3, 4);
  kpis.forEach(([lab, val, d], i) => {
    const g = `kp${i}`;
    const x = -340 + i * 340;
    L.push(
      nul(`GRP_KPI${i + 1}`, {id: g, parent: H, x, y: -300, s: K([kt[i], 92, 'EXPO_OUT'], [kt[i] + 16, 100]), gop: K([kt[i], 0, 'EXPO_OUT'], [kt[i] + 8, 100])}),
      card(`SHP_KPI${i + 1}`, {id: `${g}_b`, parent: g, x: 0, y: 0, w: 316, h: 168, r: 26}),
      T(`TXT_KPI${i + 1}_Label`, lab, {id: `${g}_l`, parent: g, x: -130, y: -36, text: {weight: 'Medium', size: 19, color: C.ink2}}),
      counter(`TXT_KPI${i + 1}_Value (placeholder)`, {from: 0, to: val, t0: kT + i * 4, t1: kT + i * 4 + 26, dec: 2, suffix: ' tỷ'}, {id: `${g}_v`, parent: g, x: -130, y: 30, text: {weight: 'ExtraBold', size: 46, color: C.ink, track: -20}}),
    );
    const dc = chip(`KPI${i + 1}_Delta`, {x: -130, y: 62, label: `+${d}`, t: kT + i * 4 + 20, size: 16, h: 30, pad: 12, color: C.brandSoft, txt: C.brand, parent: g});
    L.push(...dc.layers);
  });
  // area chart: monthly revenue, area grows from its baseline (recipe 5), line draws, points pop
  const ac = {x: -175, y: 120, w: 650, h: 440};
  L.push(card('SHP_AreaChart', {id: 'ac', parent: H, x: ac.x, y: ac.y, w: ac.w, h: ac.h, r: 28}), T('TXT_AreaChart_Title', 'DOANH THU THEO THÁNG', {id: 'act', parent: H, x: ac.x - 285, y: ac.y - 172, text: {weight: 'Bold', size: 18, color: C.brand, track: 120}}));
  const vals = [0.42, 0.48, 0.45, 0.56, 0.6, 0.58, 0.67, 0.71, 0.69, 0.8, 0.86, 0.94];
  const px0 = ac.x - 270;
  const px1 = ac.x + 280;
  const base = ac.y + 150;
  const top = ac.y - 110;
  const pts = vals.map((q, i) => [px0 + ((px1 - px0) * i) / 11, base - (base - top) * q]);
  for (let gl = 0; gl < 3; gl++) L.push(path(`SHP_AreaChart_Grid${gl + 1}`, {id: `acg${gl}`, parent: H, x: 0, y: 0, d: `M${px0},${base - (gl + 1) * 80} L${px1},${base - (gl + 1) * 80}`, stroke: {color: C.lineSoft, width: 1.5, dash: [6, 8]}}));
  const cT = v(2.3);
  L.push(path('SHP_AreaChart_Fill', {id: 'acf', parent: H, x: 0, y: base, d: 'M' + [[px0, base], ...pts, [px1, base]].map(([x, y]) => `${x.toFixed(1)},${(y - base).toFixed(1)}`).join(' L') + ' Z', fill: 'rgba(61,99,242,0.12)', sy: K([cT, 0, 'EXPLOSIVE_OUT_15_85'], [cT + 26, 100]), sx: 100}));
  L.push(path('SHP_AreaChart_Line', {id: 'acl', parent: H, x: 0, y: 0, d: 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L'), stroke: {color: C.brandHi, width: 5, cap: 'round', join: 'round'}, trimE: K([cT, 0, 'SYM_SNAPPY_75_75'], [cT + 30, 100])}));
  pts.forEach(([x, y], i) => L.push(ellipse(`SHP_AreaChart_Pt${i + 1}`, {id: `acp${i}`, parent: H, x, y, w: 13, h: 13, fill: C.white, stroke: {color: C.brandHi, width: 3}, s: K([cT + Math.round((30 * i) / 11), 0, 'OVERSHOOT'], [cT + Math.round((30 * i) / 11) + 8, 100])})));
  ['T1', 'T4', 'T7', 'T10', 'T12'].forEach((m, i) => {
    const idx = [0, 3, 6, 9, 11][i];
    L.push(T(`TXT_AreaChart_${m}`, m, {id: `acm${i}`, parent: H, x: pts[idx][0], y: base + 34, text: {weight: 'SemiBold', size: 16, color: C.ink3, align: 'center'}}));
  });
  // donut: expense mix, segments grow one after another (trim paths with offsets)
  const dn = {x: 340, y: 120};
  L.push(card('SHP_Donut', {id: 'dn', parent: H, x: dn.x, y: dn.y, w: 320, h: 440, r: 28}), T('TXT_Donut_Title', 'CƠ CẤU CHI PHÍ', {id: 'dnt', parent: H, x: dn.x - 130, y: dn.y - 172, text: {weight: 'Bold', size: 18, color: C.brand, track: 120}}));
  const segs = [['Giá vốn', 62, C.brand], ['Bán hàng', 18, C.brandHi], ['Quản lý', 14, C.brandMid], ['Khác', 6, C.brandSoft2]];
  const dT = v(4.4);
  let acc = 0;
  segs.forEach(([lab, p, col], i) => {
    const s0 = acc;
    acc += p;
    const t = dT + i * 5;
    L.push(ellipse(`SHP_Donut_Seg${i + 1}`, {id: `ds${i}`, parent: H, x: dn.x, y: dn.y - 40, w: 190, h: 190, stroke: {color: col, width: 34}, rot: -90, trimS: s0 + 0.6, trimE: K([t, s0 + 0.6, 'EXPLOSIVE_OUT_15_85'], [t + 16, acc - 0.6])}));
    L.push(ellipse(`SHP_Donut_Key${i + 1}`, {id: `dk${i}`, parent: H, x: dn.x - 118, y: dn.y + 98 + i * 30, w: 12, h: 12, fill: col}), T(`TXT_Donut_Key${i + 1}`, lab, {id: `dkt${i}`, parent: H, x: dn.x - 100, y: dn.y + 104 + i * 30, text: {weight: 'Medium', size: 17, color: C.ink2}}), T(`TXT_Donut_Pct${i + 1} (placeholder)`, `${p}%`, {id: `dkp${i}`, parent: H, x: dn.x + 124, y: dn.y + 104 + i * 30, text: {weight: 'Bold', size: 17, color: C.ink, align: 'right'}, op: K([t + 6, 0, 'EXPO_OUT'], [t + 14, 100])}));
  });
  L.push(counter('TXT_Donut_Center (placeholder)', {from: 0, to: 8.4, t0: dT, t1: dT + 30, dec: 1, suffix: ' tỷ'}, {id: 'dnc', parent: H, x: dn.x, y: dn.y - 30, text: {weight: 'ExtraBold', size: 30, color: C.ink, align: 'center', track: -10}, op: K([dT, 0, 'EXPO_OUT'], [dT + 6, 100])}));
  // check pass: one scanner crosses the dashboard at the brand's 62.4 deg. It is defined once in hero space (edge
  // centre x = sx, y = 0) and drawn as copies clipped to each card, so it lives on the surfaces, never in the gaps.
  // A crisp edge leads; a soft blurred trail follows. Each KPI's check fires on the frame the edge reaches it.
  const sT = v(3.04);
  const sD = 36;
  const SX = [-760, 760];
  const HH = 420; // half height of the slanted strip: covers every card row
  const strip = (w, off = 0) => `M${(off - w / 2 + HH * SLANT_COT).toFixed(1)},${-HH} L${(off + w / 2 + HH * SLANT_COT).toFixed(1)},${-HH} L${(off + w / 2 - HH * SLANT_COT).toFixed(1)},${HH} L${(off - w / 2 - HH * SLANT_COT).toFixed(1)},${HH} Z`;
  const surfaces = [
    ...kpis.map((_, i) => ({card: `kp${i}_b`, parent: `kp${i}`, gx: -340 + i * 340, gy: -300})),
    {card: 'ac', parent: H, gx: 0, gy: 0},
    {card: 'dn', parent: H, gx: 0, gy: 0},
  ];
  surfaces.forEach((sf, i) => {
    const xk = K([sT, SX[0] - sf.gx, 'SINE'], [sT + sD, SX[1] - sf.gx]);
    L.push(
      path(`FX_Scan_Trail${i + 1}`, {id: `swt${i}`, parent: sf.parent, x: xk, y: -sf.gy, d: strip(150, -88), fill: 'rgba(61,99,242,0.10)', blur: 16, matte: sf.card}),
      path(`FX_Scan_Edge${i + 1}`, {id: `swe${i}`, parent: sf.parent, x: xk, y: -sf.gy, d: strip(3), fill: 'rgba(61,99,242,0.55)', matte: sf.card}),
    );
  });
  kpis.forEach((_, i) => {
    const bx = -340 + i * 340 + 126;
    const by = -346;
    const t = crossT(sT, sT + sD, SX[0], SX[1], 'SINE', bx + by * SLANT_COT) - 1; // edge x at row y is sx - y * cot
    L.push(...checkBadge(`KPI${i + 1}`, {x: bx, y: by, d: 30, t, parent: H}));
    sfx.push({file: 'sfx_pop_b.wav', t, db: -22});
  });
  sfx.push({file: 'sfx_select.wav', t: sT, db: -20}, {file: 'sfx_confirm.wav', t: dT, db: -15});
  // the statement is out: export chip
  const xT = v(5.6);
  const ex = chip('Export', {x: -470, y: 384, label: 'Báo cáo tài chính 2026 · Đã lập', t: xT, size: 19, h: 50, parent: H, pad: 56});
  L.push(...ex.layers, ...checkBadge('Export', {x: -470 + 28, y: 384, d: 32, t: xT + 4, color: C.brandHi, parent: H}));
  return {layers: L, sfx, markers: [[0, 'S06 · Thứ ba, báo cáo tài chính'], [kT, 'S06 · tổng hợp số liệu'], [sT, 'S06 · kiểm tra'], [dT, 'S06 · lập báo cáo']]};
}

// ============================================================ S07 04 Quản lý chứng từ: OCR on the invoice, the board, folders by period
export function S07(ctx) {
  const {v} = ctx;
  const L = serviceFrame(ctx, {n: '04', idx: 3, l1: 'Quản lý', l2: 'chứng từ', sub: ['Rà soát – Kiểm tra – Bổ sung'], heroRy: -9});
  const sfx = [{file: 'sfx_swish_soft.wav', t: 0, db: -18}];
  const H = 'hero';
  // invoice
  const ix = -250;
  L.push(nul('GRP_Invoice', {id: 'inv', parent: H, x: ix, y: -30, rot: K([4, -6, 'EXPO_OUT'], [24, -2.5]), s: K([4, 90, 'EXPO_OUT'], [24, 100])}));
  L.push(card('SHP_Invoice', {id: 'ivb', parent: 'inv', x: 0, y: 0, w: 480, h: 640, r: 22}));
  L.push(T('TXT_Inv_Title', 'HÓA ĐƠN GIÁ TRỊ GIA TĂNG', {id: 'ivt', parent: 'inv', x: 0, y: -262, text: {weight: 'ExtraBold', size: 20, color: C.ink, align: 'center', track: 60}}));
  const fields = [
    ['Ký hiệu', '1C26TAA', -210, -206],
    ['Số', '0000847', 60, -206],
    ['Ngày', '12/10/2026', -210, -150],
    ['Mã số thuế', '0312 485 671', -210, -94],
    ['Đơn vị bán', 'Công ty TNHH ABC', -210, -38],
  ];
  fields.forEach(([a, b, x, y], i) => L.push(T(`TXT_Inv_F${i + 1} (placeholder)`, `${a}: ${b}`, {id: `ivf${i}`, parent: 'inv', x, y, text: {weight: 'Medium', size: 18, color: C.ink2}})));
  [['Dịch vụ tư vấn', '10.000.000'], ['Phí xử lý hồ sơ', '4.000.000'], ['Thuế GTGT 10%', '1.400.000']].forEach(([a, b], i) => {
    const y = 30 + i * 44;
    L.push(rect(`SHP_Inv_Item${i + 1}`, {id: `ivi${i}`, parent: 'inv', x: 0, y: y - 7, w: 420, h: 38, r: 8, fill: i % 2 ? C.surface : '#F5F7FC'}), T(`TXT_Inv_Item${i + 1}_Name (placeholder)`, a, {id: `ivn${i}`, parent: 'inv', x: -196, y, text: {weight: 'Medium', size: 17, color: C.ink}}), T(`TXT_Inv_Item${i + 1}_Amt (placeholder)`, b, {id: `iva${i}`, parent: 'inv', x: 196, y, text: {weight: 'SemiBold', size: 17, color: C.ink, align: 'right'}}));
  });
  L.push(T('TXT_Inv_TotalLabel', 'Tổng thanh toán', {id: 'ivtl', parent: 'inv', x: -196, y: 196, text: {weight: 'Bold', size: 19, color: C.ink}}), T('TXT_Inv_Total (placeholder)', '15.400.000 ₫', {id: 'ivtv', parent: 'inv', x: 196, y: 198, text: {weight: 'ExtraBold', size: 26, color: C.brand, align: 'right'}}));
  L.push(T('TXT_Inv_SignLabel', 'Chữ ký số', {id: 'ivsl', parent: 'inv', x: -196, y: 262, text: {weight: 'Medium', size: 17, color: C.ink2}}));
  // OCR (rà soát -> kiểm tra): viewfinder corners lock onto the page, a glowing line reads it top to bottom with a
  // soft light trail, everything clipped to the paper. Each field is captured on the frame the line reaches it.
  const scT = v(1.9);
  const oT = v(3.06);
  const sD = oT + 6 - scT; // the read ends as "kiểm tra" lands
  const SY = [-336, 336];
  const lineY = (off = 0) => K([scT, SY[0] + off, 'SINE'], [scT + sD, SY[1] + off]);
  const fade = K([scT, 0, 'EXPO_OUT'], [scT + 5, 100, 'HOLD'], [scT + sD - 8, 100, 'SLOW_BUILD_80_15'], [scT + sD, 0]);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], i) => {
    const cx = sx * 262;
    const cy = sy * 342;
    L.push(path(`FX_OCR_Corner${i + 1}`, {id: `ocn${i}`, parent: 'inv', x: cx, y: cy, d: `M0,${-sy * 44} L0,0 L${-sx * 44},0`, stroke: {color: C.brandHi, width: 3.5, cap: 'round', join: 'round'}, trimE: K([scT - 6 + i, 0, 'EXPLOSIVE_OUT_15_85'], [scT + 6 + i, 100]), op: K([scT - 6, 0, 'EXPO_OUT'], [scT - 2, 100, 'HOLD'], [scT + sD + 4, 100, 'SLOW_BUILD_80_15'], [scT + sD + 12, 0])}));
  });
  L.push(
    rect('FX_OCR_Trail', {id: 'otr', parent: 'inv', x: 0, y: lineY(-62), w: 520, h: 118, fill: 'rgba(61,99,242,0.13)', blur: 14, op: fade, matte: 'ivb'}),
    rect('FX_OCR_Line', {id: 'beam', parent: 'inv', x: 0, y: lineY(), w: 520, h: 3, fill: C.brandHi, glow: GLOW_SOFT, op: fade, matte: 'ivb'}),
  );
  sfx.push({file: 'sfx_select.wav', t: scT, db: -19});
  const ocr = [['SỐ HĐ', 60, -213, 170], ['MST', -210, -101, 250], ['TỔNG TIỀN', 0, 191, 420]];
  ocr.forEach(([lab, x, y, w], i) => {
    const t = crossT(scT, scT + sD, SY[0], SY[1], 'SINE', y + 20); // the line clears the field's lower edge
    const bx = lab === 'TỔNG TIỀN' ? 0 : x - 8 + w / 2;
    L.push(
      rect(`SHP_OCR_Box${i + 1}`, {id: `ob${i}`, parent: 'inv', x: bx, y, w: w + 16, h: 40, r: 8, fill: 'rgba(61,99,242,0.06)', stroke: {color: C.brandHi, width: 2}, s: K([t, 112, 'EXPO_OUT'], [t + 10, 100]), op: K([t, 0, 'EXPO_OUT'], [t + 4, 100])}),
      rect(`SHP_OCR_Tag${i + 1}`, {id: `otb${i}`, parent: 'inv', x: bx - (w + 16) / 2, y: y - 30, pivot: [0, 0.5], w: lab.length * 11 + 22, h: 22, r: 6, fill: C.brandHi, op: K([t + 3, 0, 'EXPO_OUT'], [t + 7, 100])}),
      T(`TXT_OCR_Tag${i + 1}`, lab, {id: `ott${i}`, parent: 'inv', x: bx - (w + 16) / 2 + 11, y: y - 25, text: {weight: 'Bold', size: 13, color: C.white, track: 80}, op: K([t + 4, 0, 'EXPO_OUT'], [t + 8, 100])}),
    );
    sfx.push({file: 'sfx_pop_a.wav', t, db: -21});
  });
  // missing digital signature: dashed box, then "Cần bổ sung"
  const mT = v(4.95);
  L.push(path('SHP_Inv_SignBox', {id: 'isb', parent: 'inv', x: 70, y: 255, d: 'M-120,-24 L120,-24 L120,24 L-120,24 Z', stroke: {color: C.brandMid, width: 2, dash: [8, 6]}, trimE: K([mT - 8, 0, 'EXPLOSIVE_OUT_15_85'], [mT + 6, 100])}), ...riskBadge('Inv_Sign', {x: 214, y: 255, d: 32, t: mT, color: C.brand, parent: 'inv'}));
  // status board (right)
  const bx0 = 310;
  L.push(card('SHP_Board', {id: 'bd', parent: H, x: bx0, y: -60, w: 400, h: 520, r: 28}), T('TXT_Board_Title', 'TÌNH TRẠNG · KỲ 10', {id: 'bdt', parent: H, x: bx0 - 160, y: -268, text: {weight: 'Bold', size: 18, color: C.brand, track: 120}}));
  const states = [
    ['Đã kiểm tra', 126, 1.0, oT],
    ['Cần bổ sung', 14, 0.11, mT],
    ['Hoàn thành', 112, 0.89, v(6.0)],
  ];
  states.forEach(([lab, n, frac, t], i) => {
    const y = -180 + i * 130;
    L.push(
      T(`TXT_Board_${i + 1}_Label`, lab, {id: `bl${i}`, parent: H, x: bx0 - 160, y, text: {weight: 'SemiBold', size: 21, color: C.ink}}),
      counter(`TXT_Board_${i + 1}_Count (placeholder)`, {from: 0, to: n, t0: t, t1: t + 18}, {id: `bc${i}`, parent: H, x: bx0 + 160, y: y + 2, text: {weight: 'ExtraBold', size: 40, color: i === 1 ? C.brandMid : C.brand, align: 'right', track: -10}}),
      rect(`SHP_Board_${i + 1}_Track`, {id: `bt${i}`, parent: H, x: bx0 - 160, y: y + 40, pivot: [0, 0.5], w: 320, h: 10, r: 5, fill: C.lineSoft}),
      rect(`SHP_Board_${i + 1}_Fill`, {id: `bf${i}`, parent: H, x: bx0 - 160, y: y + 40, pivot: [0, 0.5], w: 320, h: 10, r: 5, fill: i === 1 ? C.brandMid : C.brand, sx: K([t, 0, 'SYM_SNAPPY_75_75'], [t + 18, frac * 100]), sy: 100}),
    );
    if (i === 1) L.push(...riskBadge('Board_Need', {x: bx0 + 30, y: y - 8, d: 26, t, color: C.brandMid, parent: H, flicker: false}));
    else L.push(...checkBadge(`Board_${i + 1}`, {x: bx0 + 30, y: y - 8, d: 26, t: t + 4, parent: H}));
    sfx.push({file: i === 1 ? 'sfx_alert.wav' : 'sfx_pop_b.wav', t, db: i === 1 ? -20 : -15});
  });
  // folders by period fan out from one stack (research M5: measured critically damped spread)
  const fT = v(6.15);
  [['Kỳ T10', 126], ['Kỳ T11', 98], ['Kỳ T12', 41]].forEach(([p, n], i) => {
    const g = `fd${i}`;
    L.push(
      nul(`GRP_Folder${i + 1}`, {id: g, parent: H, x: K([fT, bx0, 'EXPO_OUT'], [fT + 24, bx0 + (i - 1) * 124]), y: K([fT - 2, 330, 'EXPLOSIVE_OUT_15_85'], [fT + 12, 300]), gop: K([fT - 2, 0, 'EXPO_OUT'], [fT + 4, 100])}),
      image(`IMG_Folder${i + 1}`, {id: `${g}_i`, parent: g, src: 'icon_folder.png', w: 86, h: 86, x: 0, y: -18}),
      T(`TXT_Folder${i + 1}`, p, {id: `${g}_t`, parent: g, x: 0, y: 46, text: {weight: 'Bold', size: 18, color: C.ink, align: 'center'}}),
      T(`TXT_Folder${i + 1}_Count (placeholder)`, `${n} chứng từ`, {id: `${g}_c`, parent: g, x: 0, y: 72, text: {weight: 'Medium', size: 15, color: C.ink3, align: 'center'}}),
    );
  });
  sfx.push({file: 'sfx_swish_fast.wav', t: fT, db: -22});
  return {layers: L, sfx, markers: [[0, 'S07 · Thứ tư, quản lý chứng từ'], [scT, 'S07 · rà soát'], [oT, 'S07 · kiểm tra'], [mT, 'S07 · cần bổ sung'], [fT, 'S07 · hoàn thiện, theo kỳ']]};
}
