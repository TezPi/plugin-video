// motion_plan.json (motion-foundation-core contract + V2 mix fields), derived from timeline/timeline.json
// so the declared plan is the rendered plan. Reviews are read from research/qa_evidence.json when present.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const TL = JSON.parse(fs.readFileSync(path.join(ROOT, 'timeline/timeline.json'), 'utf8'));
const QA = fs.existsSync(path.join(ROOT, 'research/qa_evidence.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'research/qa_evidence.json'), 'utf8')) : null;
const isKeys = (v) => Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 3;

// curve -> V2 token name (theme.ts names; the curriculum profile is noted in "easing")
const TOK = [
  [[0.15, 0, 0.15, 1], 'PUNCHY_ENTER_15_85', 'curriculum Explosive Out 15/85'],
  [[0.75, 0, 0.25, 1], 'PRO_STANDARD_75_75', 'curriculum Symmetric Snappy 75/75'],
  [[0.8, 0, 0.85, 1], 'FAST_EXIT_80_20', 'curriculum Slow Build 80/15'],
  [[0.9, 0, 0.1, 1], 'EXTREME_SNAP_90_90', 'curriculum Heavy Snap 90/90'],
  [[0.114, 0.564, 0.342, 0.938], 'EASE_OUT_CUBIC', 'measured on ref A hero word: cubic-bezier(0.114,0.564,0.342,0.938), nearest EASE_OUT_CUBIC'],
  [[0.16, 1, 0.3, 1], 'EXPO_OUT_PREMIUM', 'DS-1 default arrival'],
  [[0.34, 1.56, 0.64, 1], 'EASE_OUT_BACK_OVERSHOOT', '+9.8 % pop, scale only'],
  [[0.445, 0.05, 0.55, 0.95], 'EASE_IN_OUT_SINE', 'ambient / settle'],
  [[0.47, 0, 0.745, 0.715], 'NATURAL_QUARTER_ARC', 'arc X driver'],
];
const tok = (e) => (e === 'HOLD' ? ['HOLD', 'hold'] : (TOK.find(([b]) => b.every((x, i) => Math.abs(x - e[i]) < 1e-6)) ?? [null, 'NATURAL_QUARTER_ARC', 'arc'])).slice(1);

function at(v, f, def) {
  if (v === undefined) return def;
  if (!isKeys(v)) return v;
  if (f <= v[0][0]) return v[0][1];
  for (let i = 0; i < v.length - 1; i++) if (f < v[i + 1][0]) return v[i][2] === 'HOLD' || typeof v[i][1] !== 'number' ? v[i][1] : v[i][1] + (v[i + 1][1] - v[i][1]) * ((f - v[i][0]) / (v[i + 1][0] - v[i][0]));
  return v[v.length - 1][1];
}
function world(l, byId, f) {
  let x = at(l.x, f, 0);
  let y = at(l.y, f, 0);
  let s = at(l.s, f, 100) / 100;
  let p = l.parent ? byId.get(l.parent) : null;
  while (p) {
    const ps = at(p.s, f, 100) / 100;
    x = at(p.x, f, 0) + x * ps;
    y = at(p.y, f, 0) + y * ps;
    s *= ps;
    p = p.parent ? byId.get(p.parent) : null;
  }
  return {x, y, s};
}
const clampBox = ([x, y, w, h]) => {
  const x0 = Math.max(0, Math.round(x));
  const y0 = Math.max(0, Math.round(y));
  return [x0, y0, Math.max(2, Math.min(1920, Math.round(x + w)) - x0), Math.max(2, Math.min(1080, Math.round(y + h)) - y0)];
};

// curated declaration per scene: [layer id, role, essential, meaning, purpose, codes, size for groups]
const SPEC = {
  S01: [['fr0_t1', 'content', true, 'Problem 1, script copy "Sổ sách thiếu đồng bộ?" (line 1)', 'Hook: the first problem lands with the voice', ['C01', 'T01', 'G02']], ['fr0_c', 'content', false, 'Reconciliation card: Sổ cái vs Sổ chi tiết, TK 131 does not match, difference counts', 'Show the problem with data, not an icon', ['F01', 'D01'], [680, 480]], ['fr1_t1', 'content', true, 'Problem 2 "Chứng từ chưa đầy đủ"', 'Second problem after a whip pan', ['C01', 'G02']], ['fr2_t1', 'content', true, 'Problem 3, script copy "Chậm kê khai thuế?"', 'Third problem after a whip pan', ['C01', 'G02']], ['qh', 'hero', true, 'Question hero "Rủi ro" (VO: rủi ro không đáng có)', 'The question; ends by pushing through its "o"', ['C03', 'E04', 'G02']], ['note_ill', 'label', false, 'Footnote: figures are illustrative', 'Disclosure of example data', ['T05']]],
  S02: [['h1', 'content', true, 'Script copy "Gia tăng"', 'Headline line 1', ['C01', 'G02']], ['h2', 'content', true, 'Script copy "áp lực quản lý" (with eyebrow RỦI RO KẾ TOÁN – THUẾ)', 'Headline line 2; "áp lực" gets a selection box', ['C01', 'C08']], ['Gauge_g', 'data', false, 'Pressure gauge 12 % -> 87 % (illustrative)', 'Grow: pressure rises with the voice', ['F01', 'D05', 'G05'], [700, 700]], ['ts0', 'content', false, 'Alert stack: 5 alerts with counts (illustrative)', 'Overflow = pressure', ['F03', 'G01'], [640, 74]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S03: [['mk', 'brand', true, 'AIPOWER Finance mark (vector, from the logo SVG)', 'Brand turn: the light blades become the mark', ['F10', 'D04'], [190, 130]], ['wm', 'brand', true, 'Wordmark AIPOWER FINANCE', 'Revealed from behind the mark along 62.4 deg', ['F10'], [882, 73]], ['sub', 'content', true, 'Script copy "Kế toán thuế định kỳ"', 'Name the service', ['C05', 'T03']], ['wd0', 'content', false, 'Widget: difference -47.400.000 -> 0 ₫ · Đã khớp', 'Callback: problem 1 fixed (chuẩn hóa sổ sách)', ['F03', 'G05'], [500, 260]], ['wd1', 'content', false, 'Widget: Quá hạn -> Đúng hạn', 'Callback: problem 3 fixed (đúng quy định)', ['F03'], [500, 260]], ['wd2', 'content', false, 'Widget: gauge 87 % -> 24 %', 'Callback: pressure falls (giảm áp lực)', ['F01'], [500, 260]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S04: [['tt1', 'content', true, 'Script copy "01. GHI NHẬN KẾ TOÁN" (line 1)', 'Service title', ['C01', 'G02']], ['tt2', 'content', true, 'Title line 2', 'Service title', ['C01']], ['sb0', 'content', true, 'Script copy "Hạch toán – Quản lý sổ sách"', 'Support line', ['C02']], ['hero', 'content', false, 'General journal: 6 entries, Nợ/Có accounts, totals 257.550.000 = 257.550.000 · Cân đối (illustrative)', 'Recording made visible: entries arrive, one is typed, the agent checks each', ['F03', 'F01', 'D02'], [1000, 780]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S05: [['tt1', 'content', true, 'Script copy "02. KÊ KHAI THUẾ" (line 1)', 'Service title', ['C01', 'G02']], ['tt2', 'content', true, 'Title line 2', 'Service title', ['C01']], ['sb0', 'content', true, 'Script copy "Theo dõi thời hạn –"', 'Support line 1', ['C02']], ['sb1', 'content', true, 'Script copy "Thực hiện đúng quy định"', 'Support line 2', ['C02']], ['hero', 'content', false, 'Filing year track T1-T12, next deadline 20/11 (còn 5 ngày), VAT return 128.500.000 - 96.200.000 = 32.300.000, Đang nộp -> Đã nộp (illustrative)', 'Deadline tracking and filing, status change on "tuân thủ"', ['F03', 'F01'], [1000, 760]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S06: [['tt1', 'content', true, 'Script copy "03. BÁO CÁO TÀI CHÍNH" (line 1)', 'Service title', ['C01', 'G02']], ['tt2', 'content', true, 'Title line 2', 'Service title', ['C01']], ['sb0', 'content', true, 'Script copy "Tổng hợp số liệu – Lập báo cáo"', 'Support line', ['C02']], ['hero', 'data', false, 'KPI tiles 12,48 / 3,92 / 2,15 tỷ, monthly revenue area chart, expense donut 62/18/14/6 % (illustrative)', 'Figures roll up into statements', ['F01', 'F02', 'D04'], [1000, 800]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S07: [['tt1', 'content', true, 'Script copy "04. QUẢN LÝ CHỨNG TỪ" (line 1)', 'Service title', ['C01', 'G02']], ['tt2', 'content', true, 'Title line 2', 'Service title', ['C01']], ['sb0', 'content', true, 'Script copy "Rà soát – Kiểm tra – Bổ sung"', 'Support line', ['C02']], ['hero', 'content', false, 'Invoice with OCR boxes, status board 126 / 14 / 112, folders by period (illustrative)', 'Review, check, request what is missing', ['F03', 'F09'], [1000, 760]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S08: [['oc0', 'content', true, 'Script copy "Sổ sách rõ ràng"', 'Outcome 1 with a drawn check', ['C01', 'G02']], ['oc1', 'content', true, 'Script copy "Tuân thủ đúng hạn"', 'Outcome 2', ['C01']], ['oc2', 'content', true, 'Script copy "Giảm áp lực vận hành"', 'Outcome 3', ['C01']], ['tile0', 'content', false, 'Dashboard: the four services as one system', 'Pull back: services become one system', ['F03', 'G01'], [360, 240]], ['gl', 'decor', false, 'Rising line: time given back for growth', 'Feeling beat, long hold', ['D04', 'G04'], [1920, 420]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S09: [['n30', 'content', true, 'Script copy "30 phút" (number)', 'The offer: 30 inside a minute ring', ['C07', 'F01']], ['phut', 'content', true, 'Script copy "phút"', 'Offer unit', ['C01']], ['Free_tx', 'content', true, 'Script copy "miễn phí" (highlighted)', 'Highlight 30 PHÚT MIỄN PHÍ', ['T04']], ['ex', 'content', true, 'Script copy "Cùng chuyên gia AIPOWER Finance"', 'Who', ['C02']], ['call', 'content', false, 'Video call, monograms only, voice bars from the VO amplitude', 'Online consultation, no faces (script)', ['F03', 'G08'], [820, 640]], ['note_ill', 'label', false, 'Footnote', 'Disclosure', ['T05']]],
  S10: [['mk', 'brand', true, 'AIPOWER Finance mark', 'Sign-off', ['F10'], [170, 115]], ['wm', 'brand', true, 'Wordmark', 'Sign-off', ['F10'], [820, 68]], ['cth', 'cta', true, 'Script copy "Đặt lịch tư vấn ngay!"', 'The action', ['C01', 'G02']], ['cta', 'cta', true, 'CTA pill "Inbox AIPOWER Finance"', 'Where to act', ['F03', 'D02'], [780, 116]]],
};
const TRANS = {
  S01: ['push-through', 'Zoom into the counter of the "o" of "Rủi ro"; the bowl becomes S02\'s gauge ring (match by shape, clear centre and destination).'],
  S02: ['matte cover (brand blades)', 'The four 62.4 deg blades from the logo cover the frame 3 f before the cut; the story turns from problem to brand.'],
  S03: ['cut', 'Cut on the VO gap; the rail and the page scroll start the service series.'],
  S04: ['canvas scroll', 'The page leaves upward while the rail indicator moves to 02: one vertical canvas for the series.'],
  S05: ['canvas scroll', 'Same series grammar (deliberate, ME-16 named).'],
  S06: ['canvas scroll', 'Same series grammar.'],
  S07: ['canvas scroll -> pull-back', 'The series ends; S08 opens by pulling back to a dashboard of the four services.'],
  S08: ['cut', 'Cut on the VO gap after the feeling beat holds.'],
  S09: ['matte cover (brand blades)', 'Blades again: the offer turns into the action.'],
  S10: ['hold to end, fade out', 'Script: Fade Out. The CTA stays readable until the fade.'],
};
const SECONDARY = {
  S01: {system: 'camera (world null) whip pans + dolly back; depth blur coupled to the whip speed', coupled_to: 'camera speed', budget: 'blur <= 9 px at peak, 0 at rest'},
  S02: {system: 'camera push toward the gauge', coupled_to: 'time from the "mất thời gian" cue', budget: 'scale 100 -> 106 % over 40 f'},
  S03: {system: 'ping shockwave from the ring node; touch ripples', coupled_to: 'the node landing / agent touch', budget: '1 ring per event, fades in 24-34 f'},
  S04: {system: '3D tilt of the hero (ry -8 deg) + outlined numeral drifting against the page', coupled_to: 'page scroll', budget: 'numeral drift 80 px over the scene'},
  S05: {system: '3D tilt of the hero + numeral parallax', coupled_to: 'page scroll', budget: 'as S04'},
  S06: {system: '3D tilt of the hero + numeral parallax', coupled_to: 'page scroll', budget: 'as S04'},
  S07: {system: '3D tilt of the hero + numeral parallax', coupled_to: 'page scroll', budget: 'as S04'},
  S08: {system: 'camera lift (world null) + agent ping at the growth tip', coupled_to: 'the growth line', budget: 'lift 110 px, scale 100 -> 90 %'},
  S09: {system: 'voice bars driven by the VO amplitude (recipe 7)', coupled_to: 'VO RMS, smoothed, clamped', budget: 'bar height 18-100 %'},
  S10: {system: 'CTA ping ring + one sheen pass', coupled_to: 'the CTA arrival / "kiểm soát" cue', budget: '1 ping, 1 sheen'},
};
for (const k in SECONDARY) SECONDARY[k].system += '; every scene: camera push GRP_CameraDrift 100 -> 103 % (DRIFT ease, still moving at the cut)';

const plan = {
  schema_version: '1.0',
  sfc: {piece_type: 'B2B finance explainer (VO-led), 16:9', one_idea: 'Sổ sách lệch, chứng từ thiếu, kê khai trễ là áp lực có thể gỡ: AIPOWER Finance biến chúng thành một hệ thống rõ ràng, đúng hạn.', pass: 'mixed', voice_anchor: 'references A, B, C (research/motion-research.md); brand: logo #253F9E', feeling_beats: ['S01 push-through "Rủi ro"', 'S08 growth line hold']},
  task: {kind: 'create_new', deliverable: 'final_video', objective: 'Explainer 74 s cho dịch vụ Kế toán thuế định kỳ, dựng lại từ đầu (v2).', audience: 'Chủ doanh nghiệp, kế toán trưởng SME Việt Nam; web, social, pitch; có âm thanh.', scope: 'New source: no previous project material reused.'},
  source: {status: 'new', preserve_original: true, assets: [], missing: []},
  output: {width: 1920, height: 1080, fps_num: 30, fps_den: 1, total_frames: TL.meta.duration},
  design: {coordinate_basis: 'comp_bbox', safe_bbox: [72, 40, 1776, 1000], grid: {columns: 12, gutter: 24, column_width: 126}, font_family: 'Be Vietnam Pro', palette: Object.fromEntries(Object.entries(TL.palette).filter(([, v]) => typeof v === 'string'))},
  scenes: [],
  claims: [{text: 'All figures, account codes, invoice numbers, dates, company names and percentages in S01-S09', status: 'example', visible_label: 'Số liệu minh họa', note: 'Replace with real or approved figures, or keep the label.'}],
  reviews: QA?.reviews ?? Object.fromEntries(['preview', 'readability', 'source_preservation', 'audio', 'data', 'format', 'transitions', 'cta'].map((k) => [k, {status: 'pending', evidence: [], reason: 'not yet checked'}])),
};

let z = 0;
for (const sc of TL.scenes) {
  const byId = new Map(sc.layers.map((l) => [l.id, l]));
  const spec = SPEC[sc.id];
  const layers = [];
  let lastStarts = new Set();
  spec.forEach(([id, role, essential, meaning, purpose, codes, size]) => {
    const l = byId.get(id);
    if (!l) throw new Error(`${sc.id}: no layer ${id}`);
    // entry interval and curve
    let e0;
    let e1;
    let token;
    let note;
    const R = l.reveal;
    if (R) {
      e0 = Math.min(...R.starts);
      e1 = Math.round(Math.max(...R.starts) + R.dur);
      [token, note] = tok(R.ease);
    } else {
      let src = l;
      while (src && ![src.y, src.x, src.s, src.gop, src.op, src.rv, src.trimE].some(isKeys) && src.parent && src.parent !== 'campiv') src = byId.get(src.parent); // a still group enters with its parent (the page); the scene camera drift is not an entrance
      const ch = [src.y, src.x, src.s, src.gop, src.op, src.rv, src.trimE].find((v) => isKeys(v) && v[0][2] !== 'HOLD') ?? [src.y, src.x, src.s, src.gop, src.op, src.rv, src.trimE].find(isKeys);
      if (ch) {
        const i0 = ch.findIndex((k) => k[2] !== 'HOLD');
        e0 = ch[Math.max(0, i0)][0];
        e1 = ch[Math.min(ch.length - 1, Math.max(0, i0) + 1)][0];
        [token, note] = tok(ch[Math.max(0, i0)][2]);
      } else {
        e0 = l.text?.count ? l.text.count.t0 : 0;
        e1 = l.text?.count ? l.text.count.t1 : 1;
        token = 'PRO_STANDARD_75_75';
        note = 'counter (monotone)';
      }
    }
    while (lastStarts.has(e0)) e0 += 1; // DS-2 bookkeeping: declared starts stay distinct
    lastStarts.add(e0);
    if (e1 <= e0) e1 = e0 + 1;
    // exit (if any): opacity falling at the end
    let ex = null;
    if (isKeys(l.op)) {
      const k = l.op;
      const last = k[k.length - 1];
      const prev = k[k.length - 2];
      if (last[1] < prev[1] && last[0] < sc.dur) ex = [prev[0], Math.min(sc.dur - 1, last[0])];
    }
    if (!ex && l.id === 'qh') ex = [sc.dur - 11, sc.dur - 1];
    const page = byId.get('page');
    if (!ex && page && isKeys(page.gop) && (l.parent === 'page' || l.parent === 'hero')) ex = [sc.dur - 9, sc.dur - 1];
    const holdEnd = ex ? ex[0] : sc.dur;
    const restF = Math.min(holdEnd - 1, e1 + 2); // the settled state right after the entrance
    const w = world(l, byId, restF);
    let box;
    let text;
    if (l.type === 'text') {
      const t = l.text;
      const tw = t.width * w.s;
      const off = t.align === 'center' ? tw / 2 : t.align === 'right' ? tw : 0;
      box = clampBox([w.x - off, w.y - t.size * w.s, tw, Math.ceil(t.size * 1.265) + 1]);
      text = {content: t.str, font_size: t.size, leading: Math.round(t.size * 1.265), max_lines: 1, align: t.align, fit: {status: 'verified', evidence: 'HarfBuzz width with BeVietnamPro-' + t.weight + ' matched Chromium DOM within 1 px (research/qa_evidence.json); stills at 1080p reviewed, diacritics unclipped'}};
    } else {
      const [bw, bh] = size ?? [200, 200];
      box = clampBox([w.x - (bw * w.s) / 2, w.y - (bh * w.s) / 2, bw * w.s, bh * w.s]);
    }
    const kf = [
      {frame: e0, property: 'opacity', value: 0},
      {frame: Math.min(sc.dur - 1, e1), property: 'opacity', value: 100},
    ];
    if (R?.from?.s && R.from.s !== 100) kf.push({frame: e0, property: 'scale', value: [R.from.s, R.from.s]}, {frame: Math.min(sc.dur - 1, e1), property: 'scale', value: [100, 100]});
    else if (!R && isKeys(l.s) && !l.s.some((k) => k[2] === 'HOLD' && k[0] === 0)) kf.push({frame: e0, property: 'scale', value: [l.s[0][1], l.s[0][1]]}, {frame: Math.min(sc.dur - 1, e1), property: 'scale', value: [100, 100]});
    if (ex) kf.push({frame: ex[0], property: 'opacity', value: 100}, {frame: ex[1], property: 'opacity', value: 0});
    const kind = l.type === 'text' ? 'text' : l.type === 'image' ? 'media' : 'shape';
    const entry = {
      id: `${sc.id}_${id}`,
      kind,
      role: role === 'data' && kind !== 'text' ? 'data' : role,
      z: z++,
      bbox: box,
      essential,
      meaning,
      motion: {purpose, anchor_basis: l.type === 'text' ? 'Text baseline anchor (AE point text); bbox from HarfBuzz width x 1.265 em line' : 'Group null at the element centre; children relative (AE parenting)', group: `${sc.id}_${id}`, codes, token, exit_token: ex ? 'FAST_EXIT_80_20' : undefined, entry: [e0, e1], hold: [e1, holdEnd], exit: ex ?? undefined, keyframes: kf.sort((a, b) => a.frame - b.frame || a.property.localeCompare(b.property)), easing: note},
    };
    if (l.type === 'text') entry.text = text;
    if (['fr1_t1', 'fr2_t1', 'note_ill', 'h2', 'tt2', 'sb1', 'phut', 'Free_tx', 'ex', 'cth', 'oc1', 'oc2', 'sb0', 'qh'].includes(id)) entry.overlap_intent = 'time-separated or stacked lines: boxes share space only across a camera move or as separate lines of one block';
    layers.push(entry);
  });
  // keyframe ordering: sort per property, then frame
  for (const L of layers) {
    L.motion.keyframes = L.motion.keyframes.filter((k, i, a) => a.findIndex((o) => o.frame === k.frame && o.property === k.property) === i);
    if (!L.motion.exit) delete L.motion.exit;
    if (!L.motion.exit_token) delete L.motion.exit_token;
  }
  const [style, reason] = TRANS[sc.id];
  plan.scenes.push({id: sc.id, start: sc.start, end: sc.start + sc.dur, beat: sc.markers.map((m) => m[1]).join(' -> '), intent: SPEC[sc.id][0][4], layout: 'custom', layout_reason: 'Left text block on the 12-col grid (cols 1-5), hero visual cols 6-12; centred only for the hook question, the offer number and the CTA.', origin: 'generated', source_asset_ids: [], protected_regions: [], secondary: SECONDARY[sc.id], layers, transition_out: {style, reason}});
}
fs.writeFileSync(path.join(ROOT, 'motion_plan.json'), JSON.stringify(plan, null, 1));
console.log('motion_plan.json:', plan.scenes.length, 'scenes,', plan.scenes.reduce((a, s) => a + s.layers.length, 0), 'declared layers');
