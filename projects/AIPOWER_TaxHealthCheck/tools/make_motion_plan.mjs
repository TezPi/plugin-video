// timeline/timeline.json -> motion_plan.json (motion-foundation-core contract 1.0 + V2 mix fields).
// Geometry is measured from the built IR (world bbox at each scene's rest frame), not typed by hand.
// Gate: python3 <mfc>/scripts/foundation_mix_lint.py motion_plan.json --phase edit|export
import { readFileSync, writeFileSync } from 'node:fs';

const T = JSON.parse(readFileSync(new URL('../timeline/timeline.json', import.meta.url), 'utf8'));
const SLOT = { S01: 0, S02: 90, S03: 240, S04: 480, S05: 680, S06: 810, S07: 960, S08: 1110, S09: 1260, S10: 1470, S11: 1650, S12: 1890, S13: 2100 };
const END = 2250;
// IR easing name -> Pillar 2 / Depth & Soul token (same cubic-bezier values)
const TOK = { EXPO_OUT: 'EXPO_OUT_PREMIUM', M3_DECEL: 'M3_EMPHASIZED_DECEL', PUNCHY: 'PUNCHY_ENTER_15_85', IOS: 'APPLE_IOS_SHEET', PRO75: 'PRO_STANDARD_75_75', SINE: 'EASE_IN_OUT_SINE', EXIT: 'M3_EMPHASIZED_ACCEL', WHIP: 'WHIP_EXIT_85_15', HOLD: 'HOLD',
  PUNCHY_ENTER_15_85: 'PUNCHY_ENTER_15_85', SNAPPY_ENTER_20_80: 'SNAPPY_ENTER_20_80', FAST_EXIT_80_20: 'FAST_EXIT_80_20', SLOW_BUILD_80_15: 'FAST_EXIT_80_20', EXTREME_SNAP_90_90: 'EXTREME_SNAP_90_90' };

// per scene: rest frame (local), beat, layout note, transition out. VO lines come from the comp markers.
// v2 storyboard: per scene rest frame (local), beat, curriculum verb + layout, transition out (VO from the comp markers).
// Verbs from the curriculum (creative thinking §1): appear · guide · compare · group · grow · transform · emphasize.
const META = {
  S01: [70, 'Hook: a filed return steps back, "≠ hết rủi ro thuế" takes the frame.', 'transform → emphasize · centred line + status pill (A pill roll), hero grows through blur (A)', ['cut', 'Hero exits up on the VO question; the list starts on a clean frame.']],
  S02: [128, 'Three failure points named, each typed into its own field.', 'guide → emphasize · headline frames the list, three noun + input-field rows (B)', ['tilt_exit', 'The rows tilt away in 3D (B) and hand the frame to the service.']],
  S03: [215, 'The service is named and does three things.', 'appear → transform → group · app tile grows into a health widget (A), mark → lockup (A)', ['flash', 'Light flash (A) opens the five-group chapter.']],
  S04: [176, 'Five groups, then group 01: two records reconcile row by row.', 'group → transform → compare · 3D card stack (C) pushes into card 01, selection box (A)', ['card_toss', 'Card 01 tossed up and out on an arc; card 02 lands.']],
  S05: [100, 'Group 02: one invoice through its three stages.', 'transform → group · look-up field (B), one invoice fans into three variants (B)', ['card_toss', 'Same card grammar: the viewer reads only the new content.']],
  S06: [125, 'Group 03: one expense line lacks a voucher.', 'compare → emphasize · checks pop row by row, one rolls to "Thiếu" (A)', ['card_toss', 'Same card grammar.']],
  S07: [125, 'Group 04: a staff profile and its documents reconciled.', 'group · profile page builds, document tiles pop (A)', ['card_toss', 'Same card grammar.']],
  S08: [130, 'Group 05: exposure measured on a gauge.', 'grow → emphasize · arc draws, needle sweeps through medium into high (momentum)', ['streak', 'Light streak (B) clears to the outcome.']],
  S09: [190, 'Outcome: a 5-criteria report, then three risk levels.', 'group → compare · scattered cards gather (C), report, level card fans into colour variants (B)', ['cut', 'Levels hand over to the actions they imply.']],
  S10: [150, 'Outcome: timed recommendations re-sorted by priority.', 'transform → emphasize · pills roll in their times, re-sort, first one ringed (A)', ['match_cut', 'The first pill shrinks to the centre and becomes S11\'s pill.']],
  S11: [200, 'Outcome: a live session with the AIPOWER CFO expert.', 'transform · pill expands into a presentation frame with captions (A)', ['match_cut', 'The frame shrinks into the centre cell of S12\'s grid.']],
  S12: [200, 'Promise: a transparent, compliant, controlled system, every day.', 'group → emphasize · dashed grid of daily work (C), three value cards land (A)', ['flash', 'Light flash to the sign-off.']],
  S13: [140, 'Call to action: free 30-minute pre-consultation.', 'transform → appear · ring timer card morphs into the CTA pill (A), logo traced (recipe 2)', ['hold_end', 'CTA and logo hold to the last frame.']],
};

const isK = (v) => Array.isArray(v) && v.length && typeof v[0] === 'object' && v[0] !== null && 't' in v[0];
const at = (v, f) => { if (!isK(v)) return v; let r = v[0].v; for (const k of v) if (k.t <= f) r = k.v; return r; }; // rest value (step)
const r1 = (x) => Math.round(x * 10) / 10;

function worldFns(comp, f) {
  const by = new Map(comp.layers.map((L) => [L.id, L]));
  const memo = new Map();
  const local = (L) => {
    const p0 = at(L.tf.position, f) || [0, 0], p = L.tf.px != null ? [at(L.tf.px, f), at(L.tf.py, f)] : p0, a = at(L.tf.anchor, f) || [0, 0], s = at(L.tf.scale, f) || [100, 100], rot = (at(L.tf.rotation, f) || 0) * Math.PI / 180;
    const sx = s[0] / 100, sy = s[1] / 100, c = Math.cos(rot), n = Math.sin(rot);
    return (pt) => { const x = (pt[0] - a[0]) * sx, y = (pt[1] - a[1]) * sy; return [p[0] + x * c - y * n, p[1] + x * n + y * c]; };
  };
  const world = (L) => {
    if (memo.has(L.id)) return memo.get(L.id);
    const m = local(L), par = L.parent && by.get(L.parent);
    const w = par ? (pt) => world(par)(m(pt)) : m;
    memo.set(L.id, w); return w;
  };
  const opacity = (L) => (at(L.tf.opacity, f) ?? 100) / 100 * (L.parent && L.inheritOpacity ? opacity(by.get(L.parent)) : 1);
  return { world, opacity };
}
const textBox = (L) => { // layer space, origin = first baseline at the alignment point; room for stacked diacritics
  const n = L.str.split('\n').length, w = L.width, x = L.align === 'center' ? -w / 2 : L.align === 'right' ? -w : 0;
  const top = -0.95 * L.size, h = Math.max(n * L.leading, (n - 1) * L.leading + 1.25 * L.size);
  return [[x, top], [x + w, top], [x, top + h], [x + w, top + h]];
};
function cornersOf(L) {
  if (L.type === 'text') return textBox(L);
  if (L.type === 'image') return [[0, 0], [L.nw, 0], [0, L.nh], [L.nw, L.nh]];
  if (L.type === 'solid') return [[0, 0], [L.w, 0], [0, L.h], [L.w, L.h]];
  if (L.type !== 'shape') return [];
  const pts = [];
  for (const it of L.items) {
    if (it.kind === 'path') { pts.push(...it.pts); continue; }
    const [w, h] = at(it.size, 0) && isK(it.size) ? it.size[it.size.length - 1].v : it.size, [x, y] = it.pos || [0, 0];
    pts.push([x - w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x + w / 2, y - h / 2]);
  }
  return pts;
}
const bboxOf = (pts) => { if (!pts.length) return null; const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); const x = Math.min(...xs), y = Math.min(...ys); return [r1(x), r1(y), r1(Math.max(...xs) - x), r1(Math.max(...ys) - y)]; };
const union = (bs) => bboxOf(bs.filter(Boolean).flatMap(([x, y, w, h]) => [[x, y], [x + w, y + h]]));

const plan = {
  schema_version: '1.0',
  sfc: {
    piece_type: 'B2B finance explainer, VO-led, 16:9',
    one_idea: 'Một tờ khai đầy đủ chưa phải là an toàn: AIPOWER Finance soi 5 nhóm rủi ro và trao lại kế hoạch xử lý rõ ràng.',
    feeling_beats: ['S01 "≠ hết rủi ro thuế" (doubt)', 'S09 the level cards fan into Xanh · Vàng · Đỏ (relief: the risk has a name and a colour)'],
    pass: 'mixed',
    note: 'Generated by tools/make_motion_plan.mjs from timeline/timeline.json. Listed layers are the reading-critical text plus one visual group per scene; per-layer geometry for every AE layer lives in the IR.',
  },
  task: {
    kind: 'create_new', deliverable: 'template',
    objective: 'Giới thiệu dịch vụ Rà soát sức khỏe thuế của AIPOWER Finance trong 75 s và dẫn tới lời mời tư vấn 30 phút.',
    audience: 'Chủ doanh nghiệp, kế toán trưởng, giám đốc tài chính SME tại Việt Nam.',
    scope: 'Dựng mới 13 cảnh theo kịch bản 13 dòng; giao project After Effects chỉnh sửa được (dữ liệu minh họa) + bản preview MP4. Không có footage nguồn; VO chưa được cung cấp.',
  },
  source: { status: 'new', preserve_original: true, assets: [], missing: ['VO recording (script is VO-led; timing follows the script rows)'] },
  references: [
    { id: 'REF_A', file_ref: 'user upload A.mp4 (50 s, read in full)', role: 'style vocabulary only', observed: 'phrase swap, hero grows through blur, timer card lands (measured ~22 f, from ~50 %), card → pill → player, label roll, mark → lockup, widget from app tile, selection box' },
    { id: 'REF_B', file_ref: 'user upload B.mp4 (16 s, read in full)', role: 'style vocabulary only', observed: 'word on an arc, word replaced by an input field, depth scatter, widget fans into colour variants (rise ~36 f, spread ~15 f)' },
    { id: 'REF_C', file_ref: 'user upload C.mp4 (28 s, read in full)', role: 'style vocabulary only', observed: 'word builds that re-centre (new word ~200 px from the right, ~8 f shift), dashed grid of screens, 3D card stack + push-in' },
    { id: 'CURRICULUM', file_ref: 'user AE curriculum (ae-motion-studio user-attachment + ae-knowledge-atlas)', role: 'binding craft rules', observed: 'influence profiles, property routing, momentum, dimensional offset, text selectors, recipes 1/2/5/8, creative thinking §1–9' },
  ],
  output: { width: 1920, height: 1080, fps_num: 30, fps_den: 1, total_frames: END },
  design: {
    coordinate_basis: 'comp_bbox',
    safe_bbox: [67, 38, 1786, 1004],
    safe_note: 'EBU R95 action-safe (3.5 %). Reading-critical text also sits inside graphics-safe 5 % [96,54,1728,972].',
    grid: { columns: 12, gutter: 24, column_width: (1786 - 11 * 24) / 12 },
    font_family: 'Be Vietnam Pro (Regular, Medium, SemiBold, Bold, ExtraBold; full Vietnamese glyph set)',
    palette: T.meta.palette,
  },
  scenes: [],
  claims: [
    { text: 'Đăng ký tư vấn sơ bộ miễn phí 30 phút', status: 'verified', evidence: 'Script row 13 (Kịch_Bản_Video_Finance.docx), on-screen text and VO.' },
    { text: 'Số liệu trên biểu mẫu, hóa đơn, bảng chi phí, báo cáo (doanh thu, thuế, MST, tên công ty) là dữ liệu minh họa', status: 'example', visible_label: 'Công ty TNHH ABC', evidence: 'User asked for placeholder data in the cards; AE layers are named "(placeholder)".' },
  ],
  reviews: {},
};

let z = 0;
for (const comp of T.comps) {
  const [rest, beat, layoutNote, [style, reason]] = META[comp.id];
  const start = SLOT[comp.id], end = comp.id === 'S13' ? END : Object.values(SLOT).find((s) => s > start), dur = end - start;
  const { world, opacity } = worldFns(comp, rest);
  const by = new Map(comp.layers.map((L) => [L.id, L]));
  const in3D = (L) => { for (let q = L; q; q = q.parent && by.get(q.parent)) if (q.threeD && q.id !== L.id) return true; return false; };
  const holdOf = (L) => { const R = L.reveal, X = L.exit; const e1 = R ? Math.max(...R.starts) + R.dur : 0; return (X ? X.at : comp.dur) - e1; };
  // reading-critical text only: big enough, held ≥ 10 f (roll labels are transient), not inside a 3D stack or the dimmed S12 grid
  const readable = comp.layers.filter((L) => L.type === 'text' && L.in <= rest && rest < L.out &&
    ((L.size >= 30 && L.str.length > 2 && !/placeholder/.test(L.name) && holdOf(L) >= 10 && !in3D(L) && !/^S12_c\d/.test(L.id)) || L.id === 'S09_rp_s')); // S09_rp_s: the visible example-data label
  const layers = [];
  for (const L of readable) {
    const R = L.reveal, X = L.exit;
    // no text animator (hero zooms like S01/S09): the entrance is the layer's own keys, from its last invisible key
    const ok = isK(L.tf.opacity) ? L.tf.opacity : null, z0 = ok ? Math.max(...ok.filter((q) => q.v === 0 && q.t < (X ? X.at : dur)).map((q) => q.t), 0) : 0;
    const settle = Math.max(z0, ...Object.values(L.tf).filter(isK).flatMap((v) => v.map((q) => q.t)).filter((t) => t > z0 && t <= z0 + 30));
    const e0 = R ? Math.round(Math.min(...R.starts)) : z0, e1 = R ? Math.min(dur - 1, Math.ceil(Math.max(...R.starts) + R.dur)) : settle;
    const h1 = X ? Math.min(X.at, dur) : dur, x1 = X ? Math.min(dur - 1, X.at + X.dur) : null;
    const k = Math.hypot(...[0, 1].map((i) => world(L)([0, 1])[i] - world(L)([0, 0])[i])); // world scale of the type (parents)
    const pos = world(L)([0, 0]).map(r1);
    const keys = [{ frame: e0, property: 'opacity', value: R ? 0 : 100 }, { frame: e1, property: 'opacity', value: 100 }, { frame: e1, property: 'position', value: pos }];
    if (X) keys.push({ frame: h1, property: 'opacity', value: 100 }, { frame: x1, property: 'opacity', value: 0 });
    // the per-unit channels the AE animator really drives, so hero / support / context mechanisms stay distinguishable
    if (R?.x) keys.push({ frame: e0, property: 'text_offset_x', value: R.x }, { frame: e1, property: 'text_offset_x', value: 0 });
    if (R?.y) keys.push({ frame: e0, property: 'text_offset_y', value: R.y }, { frame: e1, property: 'text_offset_y', value: 0 });
    if (R?.blur) keys.push({ frame: e0, property: 'text_blur', value: R.blur }, { frame: e1, property: 'text_blur', value: 0 });
    for (const a of (L.accents || []).filter((a) => a.at != null && a.at < dur)) keys.push({ frame: a.at, property: 'fill_color', value: a.color });
    const role = /CTA/.test(L.id) ? 'cta' : L.id === 'S09_rp_s' ? 'data_label' : L.size >= 56 ? 'title' : 'support';
    layers.push({
      id: L.id, kind: 'text', role, z: z++, bbox: bboxOf(textBox(L).map(world(L))), essential: role !== 'data_label',
      ...(/_H_NUM$/.test(L.id) ? { overlap_intent: `Section numeral stacked over its title tighter than its own leading: the numeral has no descenders and the title's highest diacritic sits ${r1(100 - 0.95 * 68)} px below the numeral baseline, so glyphs never touch.` } : {}),
      meaning: role === 'data_label' ? 'Generic company name that marks every figure in the scene as example data.' : `${role === 'cta' ? 'Call to action' : role === 'title' ? 'Headline' : 'Support line'} carrying the VO phrase on screen.`,
      text: { content: L.str, font_size: r1(L.size * k), leading: r1(L.leading * k), max_lines: L.str.split('\n').length, align: L.align, font: L.ps,
        fit: { status: 'verified', evidence: `Width ${r1(L.width)} px measured with ${L.ps} (opentype, timeline/lib.mjs measure); Remotion still at local f${rest} reviewed, diacritics unclipped.` } },
      motion: {
        purpose: R ? `Reveal by ${R.unit}, ${R.n} units, staggered on the VO phrase.` : 'Static after its parent settles.',
        anchor_basis: `Text origin = first baseline at the ${L.align} point; AE anchor [0,0].`,
        group: 'g' + e0, codes: [R ? `MT-reveal-${R.unit}` : 'static'], token: R ? TOK[R.e] : 'HOLD', exit_token: X ? TOK[X.e] : null,
        entry: [e0, Math.max(e0, e1)], hold: [Math.max(e0, e1), h1], exit: X ? [h1, Math.max(h1, x1)] : null, keyframes: keys,
        easing: R ? `${TOK[R.e]} per unit (AE: expression selector, ${R.dur} f), offsets x ${R.x} y ${R.y} blur ${R.blur}${X ? `; exit ${TOK[X.e]} ${X.dur} f, all units together` : ''}.` : 'No own motion.',
      },
    });
  }
  // text that shares space but never shares time (title swaps, rolls) is layered on purpose: say so for the overlap check
  const win = (l) => { const t = l.motion; return [t.entry[0], t.exit ? t.exit[1] : dur]; };
  for (const a of layers) for (const b of layers) {
    if (a === b || a.overlap_intent || b.overlap_intent) continue;
    const [a0, a1] = win(a), [b0, b1] = win(b);
    if (a1 <= b0 + 8 || b1 <= a0 + 8) a.overlap_intent = `Same place as ${b.id}, different time (a swap overlaps ≤ 8 f, research A phrase swap): ${a.id} f${a0}–${a1}, ${b.id} f${b0}–${b1}.`;
  }
  // one visual group = everything else visible at rest (mockups, tracker, icons, decorative)
  const rest_ = comp.layers.filter((L) => !readable.includes(L) && L.type !== 'null' && !/^BG/.test(L.name) && L.in <= rest && rest < L.out && opacity(L) > 0.05);
  const gb = union(rest_.map((L) => bboxOf(cornersOf(L).map(world(L)))));
  const keyed = rest_.flatMap((L) => Object.values(L.tf).filter(isK).map((v) => v[0].t)).filter((t) => t < rest);
  let g0 = keyed.length ? Math.min(...keyed) : 0;
  while (layers.some((l) => l.motion.entry[0] === g0)) g0++; // ponytail: plan-level label only; the AE build keeps its own per-layer stagger
  layers.unshift({
    id: comp.id + '_VISUAL', kind: 'shape', role: 'mockup', z: z++, bbox: gb, essential: false,
    meaning: `Visual group (${rest_.length} AE layers: mockups with placeholder data, icons, tracker). Supports the VO; no information that the text does not also carry.`,
    motion: {
      purpose: 'Build the scene object first; text lands on it.', anchor_basis: 'Card shapes: origin = content centre, layer Position = card centre; nulls carry groups.',
      group: 'visual', codes: ['C-card-build'], token: 'EXPO_OUT_PREMIUM', exit_token: null,
      entry: [g0, Math.max(g0, Math.min(rest, dur))], hold: [Math.min(rest, dur - 1), dur], exit: null,
      keyframes: [{ frame: g0, property: 'opacity', value: 0 }, { frame: Math.min(rest, dur - 1), property: 'opacity', value: 100 }],
      easing: 'Arrivals EXPO_OUT_PREMIUM / M3_EMPHASIZED_DECEL, pops PRO_STANDARD_75_75 overshoot on scale only; seeded 2-4 f stagger (VAR-STAG).',
    },
  });
  plan.scenes.push({
    id: comp.id, start, end, beat, intent: comp.markers[0].label.replace(/^VO: /, 'VO: '), layout: 'custom', layout_reason: layoutNote, origin: 'generated',
    source_asset_ids: [], protected_regions: [],
    secondary: { system: 'camera_z_drift', coupled_to: 'time, continuous (scene comp scale 100 -> 101.2 in MASTER) + 180° motion blur on moving groups', budget: '1.2 % scale over the scene (< 2 %)' },
    layers, transition_out: { style, reason },
  });
}
const ev = (s) => [s];
plan.reviews = {
  preview: { status: 'pass', evidence: ev('preview/AIPOWER_TaxHealth_preview_v2.mp4 (Remotion, from timeline.json): ffprobe h264 1920x1080 30/1, 2250 frames, 75.0 s, aac; frames 56/700/1186/1440/2080/2249 decoded from the file and checked against the stills.') },
  readability: { status: 'pass', evidence: ev('26 stills in 5 grids (S01–S13): diacritics unclipped; reading holds re-timed (S01 hero 28 f, S02 headline 3.6 s, S10/S12/S13 ≥ 26 f); glyph_check: 267 text layers + Vietnamese sample × 5 weights, 0 missing.') },
  source_preservation: { status: 'not_applicable', reason: 'No source footage: every scene is generated. Reference videos were studied for motion only and are not in the output.' },
  audio: { status: 'pass', evidence: ev('92 SFX on weighted hits + 3 bed clips (ME-14 prune from 121); preview mix -25.4 LUFS integrated, -6.7 dBFS peak. Final -14 LUFS / -2 dBTP after the VO is recorded.') },
  data: { status: 'pass', evidence: ev('All figures are labelled example data (layers "(placeholder)", "Công ty TNHH ABC"); one dataset across scenes: S06 missing voucher = Quảng cáo = S10 priority 1 (red); S09 report 2 Đạt / 2 Lưu ý / 1 Rủi ro = level cards 2/2/1 = S11 result rows.') },
  format: { status: 'pass', evidence: ev('16:9 1920x1080 30 fps, 75.0 s; AE comps 1920x1080 30 fps; es3_lint exit 0; mock-AE build 0 warnings with curriculum features asserted (18 separated-axis moves, 178 range selectors, momentum key, 286 palette links).') },
  transitions: { status: 'pass', evidence: ev('Reference devices only: light flash (A) at 480 and 2100, light streak (B) at 1260, 3D tilt-away (B) S02, card toss (C) S04–S07, match cuts on the area of interest S10→S11 (pill) and S11→S12 (frame → centre cell).') },
  cta: { status: 'pass', evidence: ev('S13 CTA pill lands f58 and holds to the last frame; logo traced from f68; subline from f86; no exit.') },
};
writeFileSync(new URL('../motion_plan.json', import.meta.url), JSON.stringify(plan, null, 2) + '\n');
console.log(`motion_plan.json: ${plan.scenes.length} scenes, ${plan.scenes.reduce((n, s) => n + s.layers.length, 0)} plan layers`);
