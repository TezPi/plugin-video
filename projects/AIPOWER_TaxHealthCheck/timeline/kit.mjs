// Reusable builders (cards, icons, logo, headers, connectors). All coords in comp px, times in frames.
import { C, K, tw, keys, text, reveal, accent, measure, popScale, stagger, W, H } from './lib.mjs';

let n = 0;
const id = (p) => `${p}_${++n}`;
const isK = (v) => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null && 't' in v[0];
export { isK };

/** scene / component comp */
export function scene(sid, name, dur, theme = 'light', o = {}) {
  const S = { id: sid, name, dur, theme, layers: [], markers: [], folder: o.folder || 'Scenes' };
  S.add = (l) => { S.layers.push(l); return l; };
  S.mark = (t, label) => S.markers.push({ t, label });
  // background: solid + radial ramp (AE: Solid + Gradient Ramp), light or navy
  const ramp = theme === 'dark'
    ? { start: [W * 0.5, H * 0.42], startColor: C.navy800, end: [W * 0.5, H * 1.25], endColor: C.navy950 }
    : { start: [W * 0.5, H * 0.38], startColor: C.paperHi, end: [W * 0.5, H * 1.3], endColor: C.paperLo };
  S.add({ id: `${sid}_BG`, name: 'BG – gradient', type: 'solid', color: theme === 'dark' ? C.navy900 : C.paper, w: W, h: H, fx: { ramp } });
  S.add(grid(`${sid}_GRID`, theme));
  return S;
}

/** shape layer: items = [{kind:'rect'|'ellipse'|'path', ...}] first item drawn at the bottom */
export const shape = (o) => ({ type: 'shape', id: o.id || id('shp'), name: o.name || o.id, tf: {}, ...o });
export const rectItem = (o) => ({ kind: 'rect', pos: [0, 0], radius: 0, ...o });
export const ellItem = (o) => ({ kind: 'ellipse', pos: [0, 0], ...o });
export const pathItem = (o) => ({ kind: 'path', closed: false, ...o });

export function rect(o) {
  const { size, radius = 0, fill, stroke, strokeW, dash, trim, fillOpacity, ...rest } = o;
  return shape({ ...rest, items: [rectItem({ size, radius, fill, stroke, strokeW, dash, trim, fillOpacity })] });
}
export function circle(o) {
  const { d, fill, stroke, strokeW, ...rest } = o;
  return shape({ ...rest, items: [ellItem({ size: isK(d) ? d.map((k) => ({ ...k, v: [k.v, k.v] })) : [d, d], fill, stroke, strokeW })] });
}

/** faint dashed grid on dark scenes (research C: blueprint grid, here aligned to a 120 px module) */
export function grid(gid, theme = 'light') {
  const items = [], c = theme === 'dark' ? C.navy700 : '#CDD6E8';
  for (let x = 120; x < W; x += 240) items.push(pathItem({ pts: [[x, 0], [x, H]], stroke: c, strokeW: 1.5, dash: [6, 12] }));
  for (let y = 60; y < H; y += 240) items.push(pathItem({ pts: [[0, y], [W, y]], stroke: c, strokeW: 1.5, dash: [6, 12] }));
  return shape({ id: gid, name: 'BG – grid', items, tf: { opacity: theme === 'dark' ? 55 : 50 } });
}

/** white UI card with soft shadow; shadow grows with lift (DS-3 coupling) if `lift` keys given */
export function card(o) {
  const { w, h, r = 22, fill = C.white, stroke = null, shadow = true, ...rest } = o;
  return shape({
    ...rest, items: [rectItem({ size: [w, h], radius: r, fill, stroke, strokeW: stroke ? 2 : 0 })],
    fx: shadow ? { shadow: { color: C.ink, opacity: 0.16, dist: 16, soft: 46, dir: 180, ...(shadow === true ? {} : shadow) }, ...(o.fx || {}) } : o.fx,
  });
}

/** skeleton text bars inside a card (one shape layer, many rect groups) */
export function bars(o) {
  const { rows, color = C.chip, ...rest } = o; // rows: [[x,y,w,h]] relative to layer origin
  return shape({ ...rest, items: rows.map(([x, y, w, h, c]) => rectItem({ pos: [x + w / 2, y + h / 2], size: [w, h], radius: h / 2, fill: c || color })) });
}

export function icon(o) {
  const { asset, w = 160, ...rest } = o;
  return { type: 'image', id: o.id || id('ico'), name: o.name || `ICON – ${asset}`, asset, w, tf: {}, ...rest };
}

/** check mark path (stroke, drawn with trim) centred on 0,0, size s */
export const tickPts = (s) => [[-0.32 * s, 0.02 * s], [-0.08 * s, 0.26 * s], [0.36 * s, -0.22 * s]];
/** circle as a bezier path that starts at 12 o'clock and runs clockwise (AE/SVG trim agree) */
export function circlePath(r, cx = 0, cy = 0) {
  const k = 0.5523 * r;
  return {
    pts: [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]],
    inT: [[-k, 0], [0, -k], [k, 0], [0, k]],
    outT: [[k, 0], [0, k], [-k, 0], [0, -k]],
    closed: true,
  };
}
/** rounded-rect as bezier path starting top-left after the corner, clockwise (for trim-drawn highlight frames) */
export function rrectPath(w, h, r) {
  const x0 = -w / 2, y0 = -h / 2, x1 = w / 2, y1 = h / 2, k = 0.5523 * r;
  return {
    pts: [[x0 + r, y0], [x1 - r, y0], [x1, y0 + r], [x1, y1 - r], [x1 - r, y1], [x0 + r, y1], [x0, y1 - r], [x0, y0 + r]],
    inT: [[-k, 0], [0, 0], [0, -k], [0, 0], [k, 0], [0, 0], [0, k], [0, 0]],
    outT: [[0, 0], [k, 0], [0, 0], [0, k], [0, 0], [-k, 0], [0, 0], [0, -k]],
    closed: true,
  };
}

/** trim draw-on keys: end 0 -> 100 */
export const drawOn = (t0, d = 16, e = 'EXPO_OUT') => ({ s: 0, e: tw(0, 100, t0, d, e), o: 0 });

/** connector line with circuit-node dots (shape language from the logo node) */
export function connector(o) {
  const { pts, inT, outT, at = 0, d = 18, color = C.brand400, w = 4, dots = true, e = 'EXPO_OUT', ...rest } = o;
  const items = [pathItem({ pts, inT, outT, stroke: color, strokeW: w, cap: 'round', trim: drawOn(at, d, e) })];
  if (dots) {
    const a = pts[0], b = pts[pts.length - 1];
    items.push(ellItem({ pos: a, size: keys(tw([0, 0], [14, 14], at, 8)), fill: C.white, stroke: color, strokeW: 3 }));
    items.push(ellItem({ pos: b, size: keys(tw([0, 0], [14, 14], at + d - 4, 8)), fill: C.white, stroke: color, strokeW: 3 }));
  }
  return shape({ ...rest, items });
}

// ---------- Logo (mark rebuilt as native vectors from the SVG; wordmark = PNG from the SVG) ----------
const MARK = {
  stem: [[0, 90.93], [22.57, 90.93], [70.12, 0], [47.48, 0]],
  tip: [[59.2, 16.92], [72.04, 35.27], [93.79, 35.27], [70.12, 0]],
  bar1: [[34.48, 90.93], [60.22, 41.85], [133.48, 41.85], [127.49, 57.05], [73.11, 57.02], [56.11, 90.9]],
  bar2: [[70.48, 75.67], [120.13, 75.67], [125.14, 63.01], [77.06, 63.01]],
  node: [95.57, 58.5],
};
const MC = [66.74, 45.465]; // mark bbox centre (svg units)
export const DIAG = [0.4627, -0.8865]; // the logo's 62° stroke direction, reused for sweeps and wipes
const LOCK = { main: { w: 755.25, img: 'wordmark_main', box: [126.71, 40.41, 628.54, 50.37] }, sub: { w: 405.33, img: 'wordmark_sub', box: [146.2, 0.05, 259.13, 90.1] }, mark: { w: 133.48 } };

/**
 * logo({ id, x, y, h: mark height px, variant main|sub|mark, theme light|dark, page: ring colour, at, anim: build|fade|none, parent })
 * returns layers (bottom->top) ; first layer is the LOGO null (animate it to move/scale the whole lockup)
 */
export function logo(o) {
  const { id: lid = id('LOGO'), x, y, h = 120, variant = 'main', theme = 'light', at = 0, anim = 'build', parent, assets } = o;
  const u = h / 90.93, L = LOCK[variant], cx = L.w / 2, cy = 45.465;
  const ink = theme === 'dark' ? C.white : C.brand, page = o.page || (theme === 'dark' ? C.navy900 : C.paperHi);
  const out = [];
  const nul = { type: 'null', id: lid, name: `LOGO – AIPOWER ${variant}`, parent, tf: { position: [x, y], ...(o.tf || {}) } };
  out.push(nul);
  const markNull = { type: 'null', id: `${lid}_MARK`, name: 'LOGO – mark', parent: lid, tf: { position: [(MC[0] - cx) * u, (MC[1] - cy) * u] } };
  out.push(markNull);
  const poly = (k, from, delay) => {
    const pts = MARK[k].map(([px, py]) => [(px - MC[0]) * u, (py - MC[1]) * u]);
    const tf = {};
    if (anim === 'build') {
      tf.position = keys(tw([from[0] * h, from[1] * h], [0, 0], at + delay, 16, 'EXPO_OUT'));
      tf.opacity = keys(tw(0, 100, at + delay, 6, 'EXPO_OUT'));
    }
    return shape({ id: `${lid}_${k}`, name: `LOGO – mark ${k}`, parent: markNull.id, items: [pathItem({ pts, closed: true, fill: ink })], tf, mb: anim === 'build' });
  };
  out.push(poly('stem', [-DIAG[0] * 0.9, -DIAG[1] * 0.9], 0));
  out.push(poly('tip', [DIAG[0] * 0.5, DIAG[1] * 0.5], 3));
  out.push(poly('bar1', [0.8, 0], 5));
  out.push(poly('bar2', [0.8, 0], 8));
  const np = [(MARK.node[0] - MC[0]) * u, (MARK.node[1] - MC[1]) * u];
  out.push(shape({
    id: `${lid}_node`, name: 'LOGO – node', parent: markNull.id,
    items: [ellItem({ size: [13.38 * u, 13.38 * u], fill: page }), ellItem({ size: [9.14 * u, 9.14 * u], fill: ink })],
    tf: { position: np, scale: anim === 'build' ? keys(popScale(at + 12, 130, 12)) : 100 },
  }));
  if (L.img) {
    const [bx, by, bw, bh] = L.box;
    const pos = [(bx + bw / 2 - cx) * u, (by + bh / 2 - cy) * u];
    const img = icon({ id: `${lid}_WORD`, name: `LOGO – wordmark ${variant}`, asset: `${L.img}_${theme === 'dark' ? 'white' : 'blue'}`, w: bw * u, parent: lid, tf: { position: pos } });
    if (anim === 'build') {
      const a = at + 14;
      img.tf.position = keys(tw([pos[0] - 0.35 * h, pos[1]], pos, a, 22, 'EXPO_OUT'));
      img.fx = { wipe: { completion: keys(tw(100, 0, a, 20, 'EXPO_OUT')), angle: 270, feather: 0.6 * h }, blur: keys(tw(14, 0, a, 20, 'EXPO_OUT')) };
    }
    out.push(img);
  }
  if (anim === 'fade') nul.tf.opacity = keys(tw(0, 100, at, 20, 'SINE'));
  return out;
}

// ---------- Section header (numeral + title + subtitle), left column ----------
/**
 * header({ sid, num:'01.', title, sub, at, theme, x, seed, style: rise|focus|slide })
 * Locked copy "0N. TITLE" is kept verbatim, set as two stacked lines (numeral, title).
 */
export function header(o) {
  const { sid, num, title, sub, at = 0, theme = 'light', x = 160, y = 430, seed = 7, style = 'rise', exitAt } = o;
  const ink = theme === 'dark' ? C.white : C.ink, ink2 = theme === 'dark' ? '#AFC0EE' : C.ink2, acc = theme === 'dark' ? C.sky : C.brand;
  const N = text({ id: `${sid}_H_NUM`, name: `TXT – ${num}`, str: num, font: 'XB', size: 128, color: acc, tracking: -20, tf: { position: [x - 4, y] } });
  const T = text({ id: `${sid}_H_TITLE`, name: `TXT – ${title}`, str: title, font: 'XB', size: 68, color: ink, tracking: -10, leading: 84, tf: { position: [x, y + 100] } });
  const Sb = sub ? text({ id: `${sid}_H_SUB`, name: `TXT – ${sub}`, str: sub, font: 'M', size: 36, color: ink2, tf: { position: [x, y + 100 + 66 + (title.includes('\n') ? 84 : 0)] } }) : null;
  if (style === 'focus') reveal(N, { unit: 'char', at, gap: 2, dur: 12, blur: 22, x: -18 });
  else reveal(N, { unit: 'char', at, gap: 3, dur: 14, y: 40, blur: 12, e: 'M3_DECEL' });
  if (style === 'slide') reveal(T, { unit: 'word', at: at + 4, seed, x: -60, blur: 10, dur: 16, e: 'IOS' });
  else reveal(T, { unit: 'word', at: at + 4, seed, y: 30, blur: 14, dur: 14 });
  if (Sb) reveal(Sb, { unit: 'word', at: at + 14, gap: 3, y: 16, blur: 8, dur: 12 });
  // a short rule under the block: the logo's horizontal bar language
  const ruleY = (Sb ? Sb.tf.position[1] : T.tf.position[1]) + 44;
  const R = rect({ id: `${sid}_H_RULE`, name: 'SHP – header rule', size: [72, 6], radius: 3, fill: acc, tf: { position: [x, ruleY], scale: keys(tw([0, 100], [100, 100], at + 18, 16)) } });
  R.items[0].pos = [36, 0];
  const L = [R, N, T, Sb].filter(Boolean);
  if (exitAt != null) for (const l of L) l.tf.opacity = keys([K(exitAt, 100, 'EXIT'), K(exitAt + 8, 0)]);
  return L;
}

/** generic title text with blur-rise words */
export function title(o) {
  const { at = 0, seed = 3, rise = 0.42, blur = 14, dur = 14, unit = 'word', ...rest } = o;
  const t = text(rest);
  return reveal(t, { unit, at, seed, y: Math.round(t.size * rise), blur, dur });
}

export { measure };

// ---------- Placeholder data (user note: cards carry sample data, not blank skeleton bars) ----------
/**
 * dataRows({ id, parent, x0, x1, y0, step, rows: [[label, value, flagColor?, flagAt?]], size, at })
 * Two text layers (labels left-aligned at x0, values right-aligned at x1, baselines y0 + i*step), revealed line by line.
 * Values are sample figures for layout only; layer names carry "(placeholder)" so the editor swaps them.
 */
export function dataRows(o) {
  const { id: did, parent, x0, x1, y0, step, rows, size = 20, lf = 'M', vf = 'SB', lc = C.ink2, vc = C.ink, at, seed = 5, name = 'rows', opacity } = o;
  const tf = (x) => ({ position: [x, y0], ...(opacity != null ? { opacity } : {}) });
  const L = text({ id: `${did}_L`, name: `TXT – ${name} labels (placeholder)`, str: rows.map((r) => r[0]).join('\n'), font: lf, size, color: lc, leading: step, parent, tf: tf(x0) });
  const V = text({ id: `${did}_V`, name: `TXT – ${name} values (placeholder)`, str: rows.map((r) => r[1]).join('\n'), font: vf, size, color: vc, align: 'right', leading: step, parent, tf: tf(x1) });
  let w = 0;
  rows.forEach((r) => {
    const nw = r[1].split(/\s+/).filter(Boolean).length;
    if (r[2]) (V.accents ||= []).push(r[3] != null ? { from: w, to: w + nw - 1, color: r[2], at: r[3], dur: 6 } : { from: w, to: w + nw - 1, color: r[2] });
    w += nw;
  });
  if (at != null) { reveal(L, { unit: 'line', at, seed, y: 12, blur: 6, dur: 12 }); reveal(V, { unit: 'line', at: at + 2, seed: seed + 1, y: 12, blur: 6, dur: 12 }); }
  return [L, V];
}

/** small text label (placeholder copy inside mockups) */
export function label(o) {
  const { str, font = 'SB', size = 20, color = C.ink, at, x = 0, y = 0, ...rest } = o;
  const t = text({ ...rest, str, font, size, color, tf: { position: [x, y], ...(rest.tf || {}) } });
  if (at != null) reveal(t, { unit: 'word', at, gap: 2, y: 10, blur: 6, dur: 12 });
  return t;
}

/** pill: rounded rect + centred label; returns [bg, text] */
export function pill(o) {
  const { id: pid, parent, x, y, str, size = 20, font = 'SB', fill = C.chip, color = C.ink, stroke, padX = 18, h = Math.round(size * 1.9), tf = {} } = o;
  const w = Math.round(measure(str, font, size) + padX * 2);
  const bg = rect({ id: `${pid}_bg`, name: `SHP – pill ${str}`, parent, size: [w, h], radius: h / 2, fill, stroke, strokeW: stroke ? 2 : 0, tf: { position: [x, y], ...tf } });
  const t = text({ id: `${pid}_t`, name: `TXT – ${str}`, parent, str, font, size, color, align: 'center', tf: { position: [x, y + Math.round(size * 0.36)], ...tf } });
  return [bg, t]; // width: bg.items[0].size[0]
}

/**
 * Section tracker 01–05 (orientation for "Thứ nhất … thứ năm"): five discs on a line, the active one filled brand.
 * First appearance (no `prev`): pops in. Later scenes start static and hand the active state from `prev` to `active`
 * at `at` (fill + scale + label colour), so the viewer sees progress instead of the same pop five times.
 */
export function tracker(o) {
  const { sid, active, prev, at = 0, x = 160, y = 772, parent, exitAt } = o;
  const out = [], step = 84, off = stagger(5, 300 + active, 2, 3), D = 52, SA = 118;
  out.push(shape({ id: `${sid}_TRK_line`, name: 'SHP – tracker line', parent, items: [pathItem({ pts: [[x + 26, y], [x + 26 + step * 4, y]], stroke: C.line, strokeW: 2, cap: 'round', trim: prev ? undefined : drawOn(at, 18) })] }));
  for (let i = 0; i < 5; i++) {
    const n = i + 1, cx = x + 26 + i * step, t0 = at + 2 + off[i];
    let fill = C.white, scale = 100, acc = [];
    if (!prev) {
      if (n === active) { fill = C.brand; acc = [{ from: 0, to: 0, color: C.white }]; }
      scale = keys(popScale(t0, n === active ? 126 : 108, 12));
      if (n === active) scale = scale.map((k) => ({ ...k, v: k.v === 100 ? SA : k.v }));
    } else if (n === prev) {
      fill = keys([K(0, C.brand, 'HOLD'), K(at, C.brand, 'PRO75'), K(at + 8, C.white)]); scale = keys([K(0, SA, 'HOLD'), K(at, SA, 'PRO75'), K(at + 8, 100)]);
      acc = [{ from: 0, to: 0, color: C.white }, { from: 0, to: 0, color: C.ink3, at, dur: 8 }];
    } else if (n === active) {
      const a = at + 4;
      fill = keys([K(0, C.white, 'HOLD'), K(a, C.white, 'PRO75'), K(a + 8, C.brand)]); scale = keys([K(0, 100, 'HOLD'), K(a, 100, 'EXPO_OUT'), K(a + 8, 128, 'PRO75'), K(a + 14, SA)]);
      acc = [{ from: 0, to: 0, color: C.white, at: a, dur: 8 }];
    } else if (n < active) { // already reviewed sections read as done: brand ring
      fill = C.white;
    }
    const G = { type: 'null', id: `${sid}_TRK${n}`, name: `GRP – tracker 0${n}${n === active ? ' (active)' : ''}`, parent, tf: { position: [cx, y], scale } };
    out.push(G);
    out.push(circle({ id: `${sid}_TRK${n}_d`, name: 'SHP – tracker disc', parent: G.id, d: D, fill, stroke: n < active || n === prev ? C.brand400 : C.line, strokeW: 2 }));
    const t = text({ id: `${sid}_TRK${n}_t`, name: `TXT – 0${n}`, parent: G.id, str: `0${n}`, font: 'XB', size: 19, color: n < active && n !== prev ? C.brand : C.ink3, align: 'center', tf: { position: [0, 7] } });
    if (acc.length) t.accents = acc;
    if (!prev) t.tf.opacity = keys(tw(0, 100, t0 + 4, 8));
    out.push(t);
  }
  if (exitAt != null) for (const l of out.filter((l) => !l.parent || l.parent === parent)) l.tf.opacity = keys([K(0, 100, 'HOLD'), K(exitAt, 100, 'EXIT'), K(exitAt + 8, 0)]);
  return out;
}
