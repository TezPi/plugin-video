// Reusable builders, v2 (research-led): every mechanism here comes from the three reference videos
// (research/motion-research.md), not from the script's visual directions. Coords in comp px, times in frames.
import { C, K, tw, keys, text, reveal, exitText, measure, popScale, W, H } from './lib.mjs';

let n = 0;
const id = (p) => `${p}_${++n}`;
const isK = (v) => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null && 't' in v[0];
const r1 = (x) => Math.round(x * 10) / 10;
export { isK, measure };

// v2 surface palette (bright): white cards on a light radial floor; status tints from the reference pills (mint "Yes").
export const P = {
  floor: '#EEF0F4', sub: '#8A91A3', panel: '#F4F6FA', field: '#EEF1F6', line: '#E3E7EE', paper: '#E6E9EF',
  mint: '#D3F5E4', mintInk: '#0E7A44', orangeBg: '#FFE7D4', orangeInk: '#C2410C', amberBg: '#FFF1C9', amberInk: '#8F6200',
  redBg: '#FFDEDE', redInk: '#C62828', brandBg: '#E8EDFF', green: '#1AAE63',
};

/** scene comp with a light radial floor; bg: plain | paper (fine grid, research A2) */
export function scene(sid, name, dur, bg = 'plain') {
  const S = { id: sid, name, dur, theme: 'light', layers: [], markers: [], folder: 'Scenes' };
  S.add = (l) => { S.layers.push(l); return l; };
  S.all = (arr) => { arr.forEach((l) => S.layers.push(l)); return arr; };
  S.mark = (t, label) => S.markers.push({ t, label });
  S.add({ id: `${sid}_BG`, name: 'BG – light floor', type: 'solid', color: P.floor, w: W, h: H,
    fx: { ramp: { start: [W / 2, H * 0.42], startColor: '#FFFFFF', end: [W / 2, H * 1.4], endColor: '#E7EAF0' } } });
  if (bg === 'paper') {
    const items = [];
    for (let x = 0; x <= W; x += 60) items.push(pathItem({ pts: [[x, 0], [x, H]], stroke: P.paper, strokeW: 1.5 }));
    for (let y = 0; y <= H; y += 60) items.push(pathItem({ pts: [[0, y], [W, y]], stroke: P.paper, strokeW: 1.5 }));
    S.add(shape({ id: `${sid}_PAPER`, name: 'BG – grid paper', items, tf: { opacity: 70 } }));
  }
  return S;
}

/** shape layer: items = [{kind:'rect'|'ellipse'|'path', ...}] first item drawn at the bottom */
export const shape = (o) => ({ type: 'shape', id: o.id || id('shp'), name: o.name || o.id, tf: {}, ...o });
export const rectItem = (o) => ({ kind: 'rect', pos: [0, 0], radius: 0, ...o });
export const ellItem = (o) => ({ kind: 'ellipse', pos: [0, 0], ...o });
export const pathItem = (o) => ({ kind: 'path', closed: false, ...o });
export const nul = (nid, name, pos, tf = {}, o = {}) => ({ type: 'null', id: nid, name, tf: { position: pos, ...tf }, ...o });

export function rect(o) {
  const { size, radius = 0, fill, stroke, strokeW, dash, trim, fillOpacity, ...rest } = o;
  return shape({ ...rest, items: [rectItem({ size, radius, fill, stroke, strokeW, dash, trim, fillOpacity })] });
}
export function circle(o) {
  const { d, fill, stroke, strokeW, ...rest } = o;
  return shape({ ...rest, items: [ellItem({ size: isK(d) ? d.map((k) => ({ ...k, v: [k.v, k.v] })) : [d, d], fill, stroke, strokeW })] });
}
/** white UI card with soft shadow (size may be keyed: morphs) */
export function card(o) {
  const { w, h, size, r = 36, fill = C.white, stroke = null, strokeW = 2, shadow = true, ...rest } = o;
  return shape({
    ...rest, items: [rectItem({ size: size || [w, h], radius: r, fill, stroke, strokeW: stroke ? strokeW : 0 })],
    fx: shadow ? { shadow: { color: '#1B2440', opacity: 0.12, dist: 18, soft: 60, dir: 180, ...(shadow === true ? {} : shadow) }, ...(o.fx || {}) } : o.fx,
  });
}
export function icon(o) {
  const { asset, w = 160, ...rest } = o;
  return { type: 'image', id: o.id || id('ico'), name: o.name || `ICON – ${asset}`, asset, w, tf: {}, ...rest };
}
/** soft light bloom (research C rim light, bright version): a blurred tinted ellipse */
export const bloom = (bid, pos, size, color = '#D9E3FF', o = {}) =>
  shape({ id: bid, name: 'FX – light bloom', items: [ellItem({ size, fill: color })], fx: { blur: 140 }, ...o, tf: { position: pos, ...(o.tf || {}) } });

/** check mark path (stroke, drawn with trim) centred on 0,0, size s */
export const tickPts = (s) => [[-0.32 * s, 0.02 * s], [-0.08 * s, 0.26 * s], [0.36 * s, -0.22 * s]];
/** circle as a bezier path that starts at 12 o'clock and runs clockwise (AE/SVG trim agree) */
export function circlePath(r, cx = 0, cy = 0) {
  const k = 0.5523 * r;
  return { pts: [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], inT: [[-k, 0], [0, -k], [k, 0], [0, k]], outT: [[k, 0], [0, k], [-k, 0], [0, -k]], closed: true };
}
/** rounded-rect as bezier path starting top-left after the corner, clockwise (trim-drawn focus rings) */
export function rrectPath(w, h, r) {
  const x0 = -w / 2, y0 = -h / 2, x1 = w / 2, y1 = h / 2, k = 0.5523 * r;
  return {
    pts: [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]],
    inT: [[-k, 0], [0, 0], [0, -k], [0, 0], [k, 0], [0, 0], [0, k], [0, 0]],
    outT: [[0, 0], [k, 0], [0, 0], [0, k], [0, 0], [-k, 0], [0, 0], [0, -k]], closed: true,
  };
}
/** trim draw-on keys: end 0 -> 100 */
export const drawOn = (t0, d = 16, e = 'EXPO_OUT') => ({ s: 0, e: tw(0, 100, t0, d, e), o: 0 });

/** small text label */
export function label(o) {
  const { str, font = 'SB', size = 24, color = C.ink, at, x = 0, y = 0, gap = 2, ...rest } = o;
  const t = text({ ...rest, str, font, size, color, tf: { position: [x, y], ...(rest.tf || {}) } });
  if (at != null) reveal(t, { unit: 'word', at, gap, y: 12, blur: 8, dur: 12 });
  return t;
}
/** pill: rounded rect + centred label; returns [bg, text] */
export function pill(o) {
  const { id: pid, parent, x, y, str, size = 24, font = 'SB', fill = P.brandBg, color = C.brand, stroke, padX = 22, h = Math.round(size * 1.9), tf = {}, at, tick, dot } = o;
  const lead = tick || dot ? Math.round(size * 1.1) : 0; // the font has no ✓/● glyphs: draw them
  const w = Math.round(measure(str, font, size) + padX * 2 + lead);
  const pop = at != null ? { scale: keys(popScale(at, 110, 12)) } : {};
  const out = [rect({ id: `${pid}_bg`, name: `SHP – pill ${str}`, parent, size: [w, h], radius: h / 2, fill, stroke, strokeW: stroke ? 2 : 0, tf: { position: [x, y], ...pop, ...tf } })];
  const mx = x - w / 2 + padX + lead * 0.4;
  if (tick) out.push(shape({ id: `${pid}_tick`, name: 'SHP – tick', parent, tf: { position: [mx, y], ...tf }, items: [pathItem({ pts: tickPts(size * 0.9), stroke: color, strokeW: Math.max(3, size * 0.14), cap: 'round', join: 'round', trim: drawOn((at ?? 0) + 4, 10) })] }));
  if (dot) out.push(circle({ id: `${pid}_dot`, name: 'SHP – status dot', parent, d: Math.round(size * 0.45), fill: dot, tf: { position: [mx, y], ...pop, ...tf } }));
  const t = text({ id: `${pid}_t`, name: `TXT – ${str}`, parent, str, font, size, color, align: 'center', tf: { position: [x + lead / 2, y + Math.round(size * 0.36)], ...tf } });
  if (at != null) reveal(t, { unit: 'line', at: at + 3, y: 10, blur: 8, dur: 10 });
  out.push(t);
  return out;
}

// ───────── research mechanisms ─────────

/**
 * wordLine — research C (Welcome → to my Portfolio) / A (word builds): one text layer per word on a line that
 * re-centres as each word arrives. New words slide in from the right with blur; the line shifts to stay centred.
 * words: [{ s, at, c?: colour, f?: font } | { slot: true, w, at, id }]  — a slot reserves width for a UI element
 * (research B: a word replaced by an input field) and returns a null to parent that element to (origin = slot left, baseline).
 */
export function wordLine(o) {
  const { id: lid, words, x = W / 2, y, size = 72, font = 'B', color = C.ink, align = 'center', tracking = -10, parent, enter = {}, exit, shift = 10, sp = 0.28 } = o;
  const E = { x: 80, y: 18, blur: 18, dur: 14, e: 'EXPO_OUT', ...enter };
  const gap = sp * size;
  const ws = words.map((w) => (w.slot ? w.w : measure(w.s, w.f || font, size, tracking)));
  const times = [...new Set(words.map((w) => w.at))].sort((a, b) => a - b);
  // re-centre only when words arrive slower than the shift (reference C pace); faster lines land in their final places
  const recenter = o.recenter ?? times.every((t, i) => !i || t - times[i - 1] >= shift);
  const lay = (t) => {
    const vis = words.map((w, i) => (w.at <= t || !recenter ? i : -1)).filter((i) => i >= 0);
    const tot = vis.reduce((s, i) => s + ws[i], 0) + gap * Math.max(0, vis.length - 1);
    let cx = align === 'center' ? x - tot / 2 : align === 'right' ? x - tot : x;
    const p = {};
    for (const i of vis) { p[i] = r1(cx); cx += ws[i] + gap; }
    return p;
  };
  if (!recenter && !words.some((w) => w.slot || w.f)) { // recipe 1: one editable text layer, one word animator
    const str = words.map((w) => w.s).join(' ');
    const t = text({ id: lid, name: `TXT – ${str}`, parent, str, font, size, color, align, tracking, tf: { position: [x, y] } });
    t.reveal = { unit: 'word', starts: words.map((w) => w.at), dur: E.dur, e: E.e, y: E.y, x: E.x, blur: E.blur, opacity: true, n: words.length };
    t.accents = words.flatMap((w, i) => (w.c ? [{ from: i, to: i, color: w.c }] : []));
    if (!t.accents.length) delete t.accents;
    if (exit) exitText(t, { dur: 8, y: -40, blur: 16, ...exit });
    return [t];
  }
  const out = [];
  words.forEach((w, i) => {
    const pk = [];
    for (const t of times) {
      if (t < w.at) continue;
      const px = lay(t)[i];
      if (!pk.length) { pk.push(K(t, [px, y], 'HOLD')); continue; }
      const last = pk[pk.length - 1];
      if (last.v[0] === px) continue;
      if (t > last.t) { last.e = 'HOLD'; pk.push(K(t, last.v, 'EXPO_OUT')); } else last.e = 'EXPO_OUT';
      pk.push(K(Math.max(t + shift, pk[pk.length - 1].t + 1), [px, y], 'EXPO_OUT'));
    }
    const pos = pk.length > 1 ? pk : pk[0].v;
    if (w.slot) { out.push(nul(w.id, `GRP – slot ${w.id}`, pos, {}, { parent })); return; }
    const t = text({ id: `${lid}_w${i}`, name: `TXT – ${w.s}`, parent, str: w.s, font: w.f || font, size, color: w.c || color, tracking, tf: { position: pos } });
    reveal(t, { unit: 'line', at: w.at, x: E.x, y: E.y, blur: E.blur, dur: E.dur, e: E.e });
    if (exit) exitText(t, { dur: 8, y: -40, blur: 16, ...exit });
    out.push(t);
  });
  return out;
}
/** width of a finished wordLine (for placing things beside it) */
export const lineWidth = (words, size, font = 'B', tracking = -10, sp = 0.28) =>
  words.reduce((s, w) => s + (w.slot ? w.w : measure(w.s, w.f || font, size, tracking)), 0) + sp * size * (words.length - 1);

/** roll — research A (pill label Well → Yes): labels replace each other in place, rolling up with blur */
export function roll(o) {
  const { id: rid, parent, x = 0, y = 0, items, size = 30, font = 'SB', align = 'center', dist = 24, dur = 10 } = o;
  return items.map((it, k) => {
    const t = text({ id: `${rid}_${k}`, name: `TXT – ${it.s}`, parent, str: it.s, font: it.f || font, size, color: it.c || C.ink, align, tf: { position: [x, y] } });
    reveal(t, { unit: 'line', at: it.at + (k ? 3 : 0), y: dist, blur: 10, dur, e: 'EXPO_OUT' }); // the outgoing label clears first
    const outAt = it.out ?? items[k + 1]?.at;
    if (outAt != null) exitText(t, { at: outAt, dur: 6, y: -dist, blur: 10 }); // exits 30–50 % shorter than the 10 f entry
    return t;
  });
}

/**
 * Card landing — measured on research A (timer card): starts ~50 % scale, ~260 px low, tilted, motion-blurred;
 * settles in ~22 f with a small overshoot. flyAt adds the research C exit (up-right, tilt, blur).
 */
export function cardTf(t0, [x, y], o = {}) {
  const { s0 = 52, dy = 260, dx = -90, rot = -7, flyAt, fly = [760, -520] } = o;
  // curriculum › dimensional offset: Position separated, Y leads on Explosive Out 15/85, X follows 2 f later on 20/80,
  // so the card swings in on a curve instead of a straight diagonal (crosswalk R2: a designed diagonal → separate X/Y)
  const PY = [K(t0, y + dy, 'PUNCHY_ENTER_15_85'), K(t0 + 16, y, 'HOLD')];
  const PX = [K(t0 + 2, x + dx, 'SNAPPY_ENTER_20_80'), K(t0 + 20, x, 'HOLD')];
  const S_ = [K(t0, s0, 'EXPO_OUT'), K(t0 + 12, 103, 'PRO75'), K(t0 + 22, 100, 'HOLD')];
  const R_ = [K(t0, rot, 'EXPO_OUT'), K(t0 + 18, 0, 'HOLD')];
  const O_ = [K(t0, 0, 'EXPO_OUT'), K(t0 + 4, 100, 'HOLD')];
  if (flyAt != null) { // exit toss: Y leaves first (80/20), X lags 2 f on the exact Slow Build 80/15 → an arc up and out
    PY.push(K(flyAt, y, 'FAST_EXIT_80_20'), K(flyAt + 12, y + fly[1]));
    PX.push(K(flyAt + 2, x, 'SLOW_BUILD_80_15'), K(flyAt + 13, x + fly[0]));
    S_.push(K(flyAt, 100, 'FAST_EXIT_80_20'), K(flyAt + 12, 82));
    R_.push(K(flyAt, 0, 'FAST_EXIT_80_20'), K(flyAt + 12, 9));
    O_.push(K(flyAt + 4, 100, 'FAST_EXIT_80_20'), K(flyAt + 12, 0));
  }
  return { position: [x, y], px: keys(PX), py: keys(PY), scale: keys(S_), rotation: keys(R_), opacity: keys(O_) };
}

/** ring timer — research A: track + progress arc drawn on with trim */
export function ring(o) {
  const { id: gid, parent, r, w = 14, track = P.line, color = C.brand, at, dur = 30, e = 'EXPO_OUT', tf = {} } = o;
  const cp = circlePath(r);
  return shape({ id: gid, name: 'SHP – ring timer', parent, tf, items: [
    pathItem({ ...cp, stroke: track, strokeW: w }),
    pathItem({ ...cp, stroke: color, strokeW: w, cap: 'round', trim: { s: 0, e: keys(tw(0, 100, at, dur, e)), o: 0 } }),
  ] });
}

/**
 * typeField — research B (an input field takes a word's place in the sentence and types): field grows from the
 * left edge, text types char by char, a caret steps along and blinks. Origin: field left edge, vertical centre.
 */
export function typeField(o) {
  const { id: fid, parent, w, h = 96, at, typeAt, str, size = 40, font = 'M', color = C.ink, gap = 1.6, padX = 36, blinkTo, fill = P.field } = o;
  const out = [];
  const grow = 12;
  out.push(shape({ id: `${fid}_bg`, name: `SHP – input field (${str})`, parent, items: [rectItem({ size: keys(tw([h, h], [w, h], at, grow, 'EXPO_OUT')), radius: h / 2, fill, stroke: o.stroke, strokeW: o.stroke ? 3 : 0 })],
    tf: { position: keys(tw([h / 2, 0], [w / 2, 0], at, grow, 'EXPO_OUT')), opacity: keys(tw(0, 100, at, 4)) } }));
  const ty = Math.round(size * 0.36), x0 = padX;
  const t = text({ id: `${fid}_t`, name: `TXT – ${str}`, parent, str, font, size, color, tf: { position: [x0, ty] } });
  reveal(t, { unit: 'char', at: typeAt, gap, dur: 3, e: 'EXPO_OUT' });
  out.push(t);
  // caret: steps with each typed glyph, then blinks (HOLD keys: a caret jumps, it never glides)
  const ck = [];
  let typed = '', ci = 0;
  for (const ch of str) {
    typed += ch;
    if (/\s/.test(ch)) continue;
    const f = Math.round(typeAt + ci * gap) + 1;
    const x = r1(x0 + measure(typed, font, size) + 4);
    if (ck.length && ck[ck.length - 1].t >= f) ck[ck.length - 1].v = [x, 0]; else ck.push(K(f, [x, 0], 'HOLD'));
    ci++;
  }
  const endT = Math.round(typeAt + ci * gap) + 2, stop = blinkTo ?? endT + 24;
  const ok = [K(0, 0, 'HOLD'), K(Math.round(typeAt), 100, 'HOLD')];
  for (let f = endT + 8, on = false; f < stop; f += 8, on = !on) ok.push(K(f, on ? 100 : 0, 'HOLD'));
  ok.push(K(stop, 0, 'HOLD'));
  out.push(shape({ id: `${fid}_caret`, name: 'SHP – caret', parent, items: [rectItem({ size: [3, Math.round(size * 1.1)], radius: 1.5, fill: C.brand })], tf: { position: ck, opacity: ok } }));
  return out;
}

/** selection box with corner handles — research A ("So if you can edit"): origin = box centre */
export function selBox(o) {
  const { id: sid, parent, w, h, color = C.brand, tf = {} } = o;
  const out = [nul(sid, 'GRP – selection box', tf.position || [0, 0], { ...tf }, { parent })];
  out.push(rect({ id: `${sid}_frame`, name: 'SHP – selection frame', parent: sid, size: [w, h], radius: 6, fill: null, stroke: color, strokeW: 3 }));
  const hs = 14;
  out.push(shape({ id: `${sid}_handles`, name: 'SHP – selection handles', parent: sid, items: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) =>
    rectItem({ pos: [sx * w / 2, sy * h / 2], size: [hs, hs], radius: 3, fill: C.white, stroke: color, strokeW: 3 })) }));
  return out;
}

/** heartbeat line (health) — research A heart → widget, here as a stroke drawn on */
export const pulsePts = (s) => [[-0.5 * s, 0], [-0.24 * s, 0], [-0.13 * s, -0.3 * s], [0.02 * s, 0.32 * s], [0.14 * s, -0.12 * s], [0.22 * s, 0], [0.5 * s, 0]];

// ---------- Logo (mark rebuilt as native vectors from the SVG; wordmark = PNG from the SVG) ----------
const MARK = {
  stem: [[0, 90.93], [22.57, 90.93], [70.12, 0], [47.48, 0]],
  tip: [[59.2, 16.92], [72.04, 35.27], [93.79, 35.27], [70.12, 0]],
  bar1: [[34.48, 90.93], [60.22, 41.85], [133.48, 41.85], [127.49, 57.05], [73.11, 57.02], [56.11, 90.9]],
  bar2: [[70.48, 75.67], [120.13, 75.67], [125.14, 63.01], [77.06, 63.01]],
  node: [95.57, 58.5],
};
const MC = [66.74, 45.465]; // mark bbox centre (svg units)
export const DIAG = [0.4627, -0.8865]; // the logo's 62° stroke direction
const LOCK = { main: { w: 755.25, img: 'wordmark_main', box: [126.71, 40.41, 628.54, 50.37] }, sub: { w: 405.33, img: 'wordmark_sub', box: [146.2, 0.05, 259.13, 90.1] }, mark: { w: 133.48 } };

/**
 * logo({ id, x, y, h: mark height px, variant main|sub|mark, at, anim: build|none, slide, parent })
 * slide (research A, mark → lockup): the mark builds alone at the lockup centre, larger, then shrinks and slides
 * left while the wordmark wipes out from behind it. Returns layers; the first is the LOGO null.
 */
export function logo(o) {
  const { id: lid = id('LOGO'), x, y, h = 120, variant = 'main', at = 0, anim = 'build', slide = false, trace = false, parent } = o;
  const u = h / 90.93, L = LOCK[variant], cx = L.w / 2, cy = 45.465;
  const ink = C.brand, page = o.page || '#FFFFFF';
  const out = [];
  out.push({ type: 'null', id: lid, name: `LOGO – AIPOWER ${variant}`, parent, tf: { position: [x, y], ...(o.tf || {}) } });
  const mpos = [(MC[0] - cx) * u, (MC[1] - cy) * u];
  const markNull = { type: 'null', id: `${lid}_MARK`, name: 'LOGO – mark', parent: lid, tf: { position: mpos } };
  if (slide) {
    markNull.tf.position = keys([K(at, [0, mpos[1]], 'HOLD'), K(at + 16, [0, mpos[1]], 'EXPO_OUT'), K(at + 34, mpos)]);
    markNull.tf.scale = keys([K(at, 150, 'HOLD'), K(at + 16, 150, 'EXPO_OUT'), K(at + 34, 100)]);
  }
  out.push(markNull);
  const poly = (k, from, delay) => {
    const pts = MARK[k].map(([px, py]) => [(px - MC[0]) * u, (py - MC[1]) * u]);
    const tf = {};
    if (trace) { // recipe 2: the outline draws on with Trim Paths, then the fill (the untouched logo) takes over
      tf.opacity = keys([K(0, 0, 'HOLD'), K(at + delay + 12, 0, 'EXPO_OUT'), K(at + delay + 22, 100)]);
      out.push(shape({ id: `${lid}_${k}_trace`, name: `LOGO – mark ${k} trace`, parent: markNull.id, tf: { opacity: keys([K(0, 100, 'HOLD'), K(at + delay + 20, 100, 'FAST_EXIT_80_20'), K(at + delay + 30, 0)]) },
        items: [pathItem({ pts, closed: true, stroke: ink, strokeW: Math.max(2, h * 0.03), join: 'round', trim: drawOn(at + delay, 18, 'PRO75') })] }));
    } else if (anim === 'build') {
      tf.position = keys(tw([from[0] * h, from[1] * h], [0, 0], at + delay, 16, 'EXPO_OUT'));
      tf.opacity = keys(tw(0, 100, at + delay, 6, 'EXPO_OUT'));
    }
    return shape({ id: `${lid}_${k}`, name: `LOGO – mark ${k}`, parent: markNull.id, items: [pathItem({ pts, closed: true, fill: ink })], tf, mb: anim === 'build' && !trace });
  };
  out.push(poly('stem', [-DIAG[0] * 0.9, -DIAG[1] * 0.9], 0));
  out.push(poly('tip', [DIAG[0] * 0.5, DIAG[1] * 0.5], 3));
  out.push(poly('bar1', [0.8, 0], 5));
  out.push(poly('bar2', [0.8, 0], 8));
  const np = [(MARK.node[0] - MC[0]) * u, (MARK.node[1] - MC[1]) * u];
  out.push(shape({
    id: `${lid}_node`, name: 'LOGO – node', parent: markNull.id,
    items: [ellItem({ size: [13.38 * u, 13.38 * u], fill: page }), ellItem({ size: [9.14 * u, 9.14 * u], fill: ink })],
    tf: { position: np, scale: anim === 'build' ? keys(popScale(at + (trace ? 26 : 12), 130, 12)) : 100 },
  }));
  if (L.img) {
    const [bx, by, bw, bh] = L.box;
    const pos = [(bx + bw / 2 - cx) * u, (by + bh / 2 - cy) * u];
    const img = icon({ id: `${lid}_WORD`, name: `LOGO – wordmark ${variant}`, asset: `${L.img}_blue`, w: bw * u, parent: lid, tf: { position: pos } });
    if (anim === 'build') {
      const a = at + (trace ? 30 : slide ? 22 : 14);
      img.tf.position = keys(tw([pos[0] - 0.35 * h, pos[1]], pos, a, 22, 'EXPO_OUT'));
      img.fx = { wipe: { completion: keys(tw(100, 0, a, 20, 'EXPO_OUT')), angle: 270, feather: 0.6 * h }, blur: keys(tw(14, 0, a, 20, 'EXPO_OUT')) };
    }
    out.push(img);
  }
  return out;
}
