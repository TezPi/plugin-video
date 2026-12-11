// v2 · Outcome, offer, call to action.
import {C, K, enter, land, then, rect, ellipse, path, image, nul, bg, text, reveal, stagger, rng, measure} from './lib.mjs';
import {card, T, counter, checkBadge, riskBadge, ringNode, words, chars, exitAt, chip, logoMark, blades, GLOW_SOFT, GLOW_ICE, SHADOW, SHADOW_SOFT, MARK_CENTER, RING, LOGO_W, WORD_BOX, SLANT_COT} from './kit.mjs';
import {lightBg} from './scenes_a.mjs';

// ============================================================ S08 Outcome: the four services are one system; time is given back (feeling beat)
export function S08(ctx) {
  const {v, dur} = ctx;
  const L = [lightBg()];
  const sfx = [];
  const lift = v(4.4) - 4;
  L.push(nul('GRP_World', {id: 'world', x: 960, y: K([0, 540, 'HOLD'], [lift, 540, 'SYM_SNAPPY_75_75'], [lift + 30, 430]), s: K([0, 100, 'HOLD'], [lift, 100, 'SYM_SNAPPY_75_75'], [lift + 30, 90])}));
  // pull-back: the four services arrive as tiles of one dashboard
  const tiles = [
    ['icon_calculator.png', 'Ghi nhận kế toán', '257.550.000 ₫ · Cân đối'],
    ['icon_shield.png', 'Kê khai thuế', 'Kỳ 10 · Đã nộp'],
    ['icon_chartbar.png', 'Báo cáo tài chính', 'Doanh thu 12,48 tỷ'],
    ['icon_folder.png', 'Quản lý chứng từ', '126 chứng từ đã kiểm tra'],
  ];
  const tt = stagger(0, 4, 181, 2, 3);
  tiles.forEach(([ic, lb, m], i) => {
    const x = -560 + (i % 2) * 390;
    const y = -130 + Math.floor(i / 2) * 270;
    const g = `tile${i}`;
    L.push(
      nul(`GRP_Tile${i + 1}`, {id: g, parent: 'world', x: K([tt[i], x * 1.6, 'EXPLOSIVE_OUT_15_85'], [tt[i] + 22, x]), y: K([tt[i], y * 1.6, 'EXPLOSIVE_OUT_15_85'], [tt[i] + 22, y]), s: K([tt[i], 170, 'EXPLOSIVE_OUT_15_85'], [tt[i] + 22, 100]), gop: K([tt[i], 0, 'EXPO_OUT'], [tt[i] + 8, 100]), gblur: K([tt[i], 14, 'EXPO_OUT'], [tt[i] + 16, 0])}),
      card(`SHP_Tile${i + 1}`, {id: `${g}_b`, parent: g, x: 0, y: 0, w: 360, h: 240, r: 28}),
      image(`IMG_Tile${i + 1}`, {id: `${g}_i`, parent: g, src: ic, w: 62, h: 62, x: -122, y: -58}),
      T(`TXT_Tile${i + 1}`, lb, {id: `${g}_t`, parent: g, x: -150, y: 30, text: {weight: 'Bold', size: 24, color: C.ink}}),
      T(`TXT_Tile${i + 1}_Metric (placeholder)`, m, {id: `${g}_m`, parent: g, x: -150, y: 72, text: {weight: 'Medium', size: 18, color: C.ink2}}),
      ...checkBadge(`Tile${i + 1}`, {x: 128, y: -62, d: 38, t: tt[i] + 16, parent: g}),
    );
  });
  sfx.push({file: 'sfx_swish_soft.wav', t: 0, db: -15});
  // the three outcomes: each check is drawn as the voice names it
  const rows = [
    ['Sổ sách rõ ràng', v(0) - 2],
    ['Tuân thủ đúng hạn', v(1.16)],
    ['Giảm áp lực vận hành', v(2.88)],
  ];
  rows.forEach(([s, t], i) => {
    const y = -150 + i * 150;
    L.push(...checkBadge(`Outcome${i + 1}`, {x: 70, y: y - 26, d: 76, t, parent: 'world'}));
    L.push(words(`TXT_Outcome${i + 1}`, s, {id: `oc${i}`, parent: 'world', x: 136, y, t: t + 5, seed: 190 + i, text: {weight: 'ExtraBold', size: 66, color: C.ink, track: -20}}));
    sfx.push({file: 'sfx_pop_a.wav', t: t + 1, db: -11});
  });
  // time back for growth: a long rising line sweeps the lower third, the agent rides to its tip
  const gT = v(4.55);
  const P = [[-80, 1020], [240, 990], [480, 1000], [720, 940], [960, 930], [1200, 860], [1440, 820], [1680, 730], [1920, 640], [2040, 600]];
  const d = 'M' + P.map((p) => p.join(',')).join(' L');
  L.push(path('SHP_Growth_Area', {id: 'ga', x: 0, y: 1080, d: 'M' + [[-80, 1080], ...P, [2040, 1080]].map(([x, y]) => `${x},${y - 1080}`).join(' L') + ' Z', fill: 'rgba(61,99,242,0.10)', sy: K([gT, 0, 'EXPLOSIVE_OUT_15_85'], [gT + 40, 100]), sx: 100}));
  L.push(path('SHP_Growth_Line', {id: 'gl', x: 0, y: 0, d, stroke: {color: C.brandHi, width: 9, cap: 'round', join: 'round'}, glow: GLOW_SOFT, trimE: K([gT, 0, 'SYM_SNAPPY_75_75'], [gT + 44, 100])}));
  const tipT = gT + 44;
  L.push(...ringNode('agent', {x: 1680, y: 730, d: 40, in: tipT - 10, s: K([tipT - 10, 0, 'OVERSHOOT'], [tipT + 2, 100])}));
  L.push(ellipse('FX_Agent_Ping', {id: 'gping', x: 1680, y: 730, w: 40, h: 40, stroke: {color: C.brandHi, width: 2.5}, s: K([tipT, 100, 'EXPO_OUT'], [tipT + 34, 900]), op: K([tipT - 1, 0, 'HOLD'], [tipT, 80, 'EXPO_OUT'], [tipT + 34, 0])}));
  sfx.push({file: 'sfx_swish_soft.wav', t: gT, db: -14}, {file: 'sfx_chime.wav', t: tipT, db: -13});
  return {layers: L, sfx, markers: [[0, 'S08 · Sổ sách rõ ràng'], [rows[1][1], 'S08 · đúng hạn'], [rows[2][1], 'S08 · giảm áp lực'], [gT, 'S08 · thời gian cho phát triển']]};
}

// ============================================================ S09 Offer: 30 minutes, free, with the expert
export function S09(ctx) {
  const {v, dur} = ctx;
  const L = [lightBg()];
  const sfx = [];
  L.push(chars('TXT_Eyebrow', 'TƯ VẤN ONLINE', {id: 'eb', x: 150, y: 250, t: v(0.1), text: {weight: 'Bold', size: 28, color: C.brandHi, track: 220}}));
  // the hero number: "30" inside a minute ring that fills (research: ref A timer card, scaled up)
  const hT = v(2.0) - 8;
  const cx = 372;
  const cy = 560;
  L.push(
    ellipse('SHP_Timer_Track', {id: 'ttr', x: cx, y: cy, w: 470, h: 470, stroke: {color: C.lineSoft, width: 14}, s: K([v(0.4), 92, 'EXPO_OUT'], [v(0.4) + 18, 100]), op: K([v(0.4), 0, 'EXPO_OUT'], [v(0.4) + 8, 100])}),
    {id: 'tticks', type: 'ticks', name: 'SHP_Timer_Ticks', x: cx, y: cy, n: 30, r: 254, len: 12, w: 3, a0: 0, a1: 348, color: C.brandSoft2},
    ellipse('SHP_Timer_Value', {id: 'tval', x: cx, y: cy, w: 470, h: 470, stroke: {color: C.brand, width: 14, cap: 'round'}, rot: -90, trimE: K([hT, 0, 'SYM_SNAPPY_75_75'], [hT + 40, 100])}),
  );
  L.push(counter('TXT_Thirty', {from: 0, to: 30, t0: hT, t1: hT + 40}, {id: 'n30', x: cx, y: cy + 104, text: {weight: 'ExtraBold', size: 290, color: C.brand, align: 'center', track: -50}}));
  L.push(words('TXT_Phut', 'phút', {id: 'phut', x: 660, y: 630, t: hT + 18, seed: 201, text: {weight: 'ExtraBold', size: 130, color: C.ink, track: -30}}));
  const fr = chip('Free', {x: 664, y: 440, label: 'miễn phí', t: v(1.25), size: 46, weight: 'ExtraBold', h: 84, pad: 30, parent: undefined});
  L.push(...fr.layers);
  L.push(words('TXT_Expert', 'Cùng chuyên gia AIPOWER Finance', {id: 'ex', x: 150, y: 905, t: v(2.6), seed: 203, from: {y: 18, s: 94, blur: 6, op: 0}, dur: 12, text: {weight: 'Medium', size: 36, color: C.ink2, accents: [{from: 3, to: 4, color: C.brand}]}}));
  sfx.push({file: 'sfx_pop_a.wav', t: v(1.25), db: -12}, {file: 'sfx_tick.wav', t: hT, db: -16});
  // the call: no faces (script), monograms; the expert's voice bars follow the actual VO (recipe 7)
  L.push(nul('GRP_Call', {id: 'call', x: 1430, y: land(4, 28, 540 + 260, 540), ry: -9, gop: K([4, 0, 'EXPO_OUT'], [12, 100])}));
  L.push(card('SHP_Call', {id: 'cl', parent: 'call', x: 0, y: 0, w: 820, h: 640, r: 34}));
  L.push(ellipse('SHP_Call_Live', {id: 'clv', parent: 'call', x: -362, y: -270, w: 14, h: 14, fill: C.brandHi}), T('TXT_Call_Title', 'Phiên tư vấn trực tuyến', {id: 'clt', parent: 'call', x: -342, y: -263, text: {weight: 'Bold', size: 20, color: C.ink}}));
  const bk = chip('Booking', {x: 92, y: -270, label: 'Thứ Năm · 14:00 – 14:30', t: v(2.3), size: 18, h: 42, pad: 16, color: C.brandSoft, txt: C.brand, icon: 'icon_calendar.png', parent: 'call'});
  L.push(...bk.layers);
  const tiles = [
    {k: 'Expert', x: -200, fill: C.brand, mono: 'AP', mfill: C.white, mcol: C.brand, label: 'Chuyên gia AIPOWER Finance', lcol: C.white},
    {k: 'Client', x: 200, fill: C.brandSoft, mono: 'DN', mfill: C.brand, mcol: C.white, label: 'Doanh nghiệp của bạn', lcol: C.ink},
  ];
  tiles.forEach((tl, i) => {
    const g = `pt${i}`;
    const t = 16 + i * 4;
    L.push(
      nul(`GRP_Tile_${tl.k}`, {id: g, parent: 'call', x: tl.x, y: 0, s: K([t, 90, 'EXPO_OUT'], [t + 14, 100]), gop: K([t, 0, 'EXPO_OUT'], [t + 8, 100])}),
      rect(`SHP_Tile_${tl.k}`, {id: `${g}_b`, parent: g, x: 0, y: 0, w: 380, h: 330, r: 24, fill: tl.fill}),
      ellipse(`SHP_Tile_${tl.k}_Mono`, {id: `${g}_m`, parent: g, x: 0, y: -40, w: 132, h: 132, fill: tl.mfill}),
      T(`TXT_Tile_${tl.k}_Mono`, tl.mono, {id: `${g}_mt`, parent: g, x: 0, y: -22, text: {weight: 'ExtraBold', size: 50, color: tl.mcol, align: 'center', track: -10}}),
      T(`TXT_Tile_${tl.k}`, tl.label, {id: `${g}_l`, parent: g, x: 0, y: 96, text: {weight: 'SemiBold', size: 20, color: tl.lcol, align: 'center'}}),
    );
  });
  // voice bars on the expert tile, driven by the VO amplitude (bounded, smoothed, lagged per bar)
  for (let b = 0; b < 9; b++) L.push(rect(`SHP_Voice_Bar${b + 1}`, {id: `vb${b}`, parent: 'pt0', x: -96 + b * 24, y: 140, pivot: [0.5, 1], w: 10, h: 44, r: 5, fill: 'rgba(255,255,255,0.85)', drive: {base: 18, amp: 82 * (0.55 + 0.45 * Math.sin(b * 1.7)), lag: (b * 3) % 7}}));
  // controls
  [['icon_mic.png', -70], ['icon_video.png', 0], [null, 70]].forEach(([ic, x], i) => {
    L.push(ellipse(`SHP_Control${i + 1}`, {id: `cb${i}`, parent: 'call', x, y: 262, w: 60, h: 60, fill: i === 2 ? C.brand : C.bg, s: K([26 + i * 2, 0, 'OVERSHOOT'], [36 + i * 2, 100])}));
    if (ic) L.push(image(`IMG_Control${i + 1}`, {id: `ci${i}`, parent: 'call', src: ic, w: 34, h: 34, x, y: 262, s: K([28 + i * 2, 0, 'OVERSHOOT'], [38 + i * 2, 100])}));
    else L.push(rect('SHP_Control3_Glyph', {id: 'ci2', parent: 'call', x, y: 262, w: 24, h: 6, r: 3, fill: C.white, s: K([32, 0, 'OVERSHOOT'], [42, 100])}));
  });
  // the exchange: the client's state comes up (callback to S02), the expert answers with a fix
  const cT = v(3.55);
  const q = chip('Msg_Client', {x: 30, y: -212, label: 'Hiện trạng: 12 bút toán sai lệch', t: cT, size: 18, h: 46, pad: 18, color: C.surface, txt: C.ink, parent: 'call'});
  q.layers[0].shadow = SHADOW_SOFT;
  L.push(...q.layers);
  const aT = v(5.35);
  const a = chip('Msg_Expert', {x: -380, y: 198, label: 'Giải pháp: chuẩn hóa sổ sách theo kỳ', t: aT, size: 18, h: 46, pad: 18, color: C.brandHi, parent: 'call'});
  L.push(...a.layers);
  sfx.push({file: 'sfx_pop_b.wav', t: cT, db: -15}, {file: 'sfx_pop_a.wav', t: aT, db: -14});
  // deep-blue blades cover into the CTA
  L.push(...blades('bl9', {mode: 'cover', t: dur - 25, colors: [C.brand, C.brandHi, C.white, C.brand]}));
  sfx.push({file: 'sfx_swish_fast.wav', t: dur - 21, db: -10});
  return {layers: L, sfx, markers: [[0, 'S09 · Đăng ký tư vấn online'], [hT, 'S09 · 30 phút'], [cT, 'S09 · trao đổi'], [aT, 'S09 · giải pháp']], env: 'vo_09'};
}

// ============================================================ S10 CTA
export function S10(ctx) {
  const {v, dur} = ctx;
  const L = [bg('BG_Light', {fill: C.bg, glow: {color: C.bgHi, x: 960, y: 380, r: 1250}})];
  const sfx = [];
  for (let i = 0; i < 5; i++) L.push(path(`SHP_Guide${i + 1}`, {id: `gd${i}`, x: 0, y: 0, d: `M0,${170 + i * 200} L1920,${170 + i * 200}`, stroke: {color: 'rgba(61,99,242,0.10)', width: 1.5, dash: [6, 10]}, trimE: K([6 + i * 3, 0, 'EXPLOSIVE_OUT_15_85'], [40 + i * 3, 100])}));
  // faint market bars + a rising line: the brand's financial ground
  const r = rng(1010);
  for (let i = 0; i < 24; i++) {
    const h = 40 + i * 9 + r() * 60;
    L.push(rect(`SHP_Bar${i + 1}`, {id: `mb${i}`, x: 40 + i * 80, y: 1080, pivot: [0.5, 1], w: 34, h, r: 6, fill: 'rgba(61,99,242,0.07)', sy: K([10 + i, 0, 'EXPLOSIVE_OUT_15_85'], [34 + i, 100]), sx: 100}));
  }
  const pts = [[-40, 1000], [260, 960], [520, 975], [800, 900], [1080, 915], [1360, 820], [1640, 830], [1960, 700]];
  L.push(path('SHP_Market_Line', {id: 'ml', x: 0, y: 0, d: 'M' + pts.map((p) => p.join(',')).join(' L'), stroke: {color: 'rgba(61,99,242,0.35)', width: 3.5, cap: 'round', join: 'round'}, trimE: K([10, 0, 'EXPLOSIVE_OUT_15_85'], [70, 100])}));
  const u = 1.3;
  const logoLeft = 960 - (LOGO_W * u) / 2;
  const cy = 300;
  const mk = logoMark({id: 'mk', x: logoLeft + MARK_CENTER[0] * u, y: cy, u, color: C.brand, ringCore: C.brand, t: 6});
  L.push(...mk.layers);
  L.push(image('LOGO_Wordmark', {id: 'wm', src: 'wordmark_blue.png', w: WORD_BOX.w * u, h: WORD_BOX.h * u, x: logoLeft + (WORD_BOX.x + WORD_BOX.w / 2) * u, y: cy + (WORD_BOX.y + WORD_BOX.h / 2 - MARK_CENTER[1]) * u, mask: {kind: 'slant', cot: SLANT_COT}, rv: K([26, 0, 'EXPO_OUT'], [48, 1])}));
  sfx.push({file: 'sfx_sub.wav', t: 8, db: -9}, {file: 'sfx_swish_soft.wav', t: 6, db: -19});
  L.push(words('TXT_CTA_Headline', 'Đặt lịch tư vấn ngay!', {id: 'cth', x: 960, y: 560, t: v(2.67), seed: 303, text: {weight: 'ExtraBold', size: 96, color: C.ink, align: 'center', track: -20}}));
  const pT = v(1.25);
  const pw = 780;
  L.push(
    nul('GRP_CTA', {id: 'cta', x: 960, y: K([pT, 760 + 80, 'EXPLOSIVE_OUT_15_85'], [pT + 18, 720]), gop: K([pT, 0, 'EXPO_OUT'], [pT + 8, 100])}),
    ellipse('FX_CTA_Ping1', {id: 'cp1', parent: 'cta', x: 0, y: 0, w: pw, h: 116, stroke: {color: C.brandHi, width: 2}, s: K([pT + 16, 100, 'EXPO_OUT'], [pT + 46, 135]), op: K([pT + 15, 0, 'HOLD'], [pT + 16, 70, 'EXPO_OUT'], [pT + 46, 0])}),
    rect('SHP_CTA_Pill', {id: 'ctp', parent: 'cta', x: 0, y: 0, w: pw, h: 116, r: 58, fill: C.brand, shadow: {y: 24, blur: 60, color: '#253F9E', op: 30}}),
    ellipse('SHP_CTA_IconDisc', {id: 'ctd', parent: 'cta', x: -pw / 2 + 72, y: 0, w: 82, h: 82, fill: C.white, s: K([pT + 4, 0, 'OVERSHOOT'], [pT + 14, 100])}),
    image('IMG_CTA_Icon', {id: 'cti', parent: 'cta', src: 'icon_chatbubbles.png', w: 66, h: 66, x: -pw / 2 + 72, y: 0, s: K([pT + 6, 0, 'OVERSHOOT'], [pT + 16, 100])}),
    T('TXT_CTA_Inbox', 'Inbox AIPOWER Finance', {id: 'ctt', parent: 'cta', x: -pw / 2 + 132, y: 14, text: {weight: 'Bold', size: 40, color: C.white}}),
    ellipse('SHP_CTA_SendDisc', {id: 'csd', parent: 'cta', x: pw / 2 - 60, y: 0, w: 64, h: 64, fill: C.white, s: K([pT + 10, 0, 'OVERSHOOT'], [pT + 20, 100])}),
    image('IMG_CTA_Send', {id: 'cts', parent: 'cta', src: 'icon_send.png', w: 44, h: 44, x: pw / 2 - 60, y: 0, s: K([pT + 12, 0, 'OVERSHOOT'], [pT + 22, 100])}),
    path('FX_CTA_Sheen', {id: 'sheen', parent: 'cta', x: K([v(4.5), -pw / 2 - 140, 'SYM_SNAPPY_75_75'], [v(4.5) + 24, pw / 2 + 140]), y: 0, d: `M${-34 + 36},-62 L${34 + 36},-62 L${34 - 36},62 L${-34 - 36},62 Z`, fill: 'rgba(255,255,255,0.30)', matte: 'ctp'}),
  );
  sfx.push({file: 'sfx_confirm.wav', t: pT + 4, db: -14}, {file: 'sfx_swoosh_sharp.wav', t: v(4.5), db: -24});
  L.push(...blades('bl10', {mode: 'reveal', t: 0, colors: [C.brand, C.brandHi, C.white, C.brand]}));
  return {layers: L, sfx, markers: [[0, 'S10 · Inbox AI Power Finance'], [pT, 'S10 · CTA'], [v(2.67), 'S10 · đặt lịch tư vấn'], [dur - 20, 'S10 · fade out']]};
}
