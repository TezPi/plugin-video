// v2 component kit. Every part returns layers; names follow the role crosswalk
// (TXT_ SHP_ GRP_ IMG_ LOGO_ FX_ TRN_ CTRL_). Colours are brand tints only (lib.C).
import {C, K, EASE, enter, land, then, rect, ellipse, path, image, nul, text, reveal, stagger, rng, W, H, measure} from './lib.mjs';

// Frame at which a keyed move (t0 -> t1, v0 -> v1, named ease) passes value v: lets a reaction fire exactly when a
// sweep reaches it. Solves the bezier's value curve for v, then reads its time curve (eases without overshoot only).
export function crossT(t0, t1, v0, v1, ease, v) {
  const [x1, y1, x2, y2] = EASE[ease];
  const bz = (a, b, s) => 3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  const target = (v - v0) / (v1 - v0);
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 40; i++) {
    const m = (lo + hi) / 2;
    if (bz(y1, y2, m) < target) lo = m;
    else hi = m;
  }
  return Math.round(t0 + (t1 - t0) * bz(x1, x2, lo));
}

export const SHADOW = {y: 22, blur: 50, color: '#14255F', op: 13};
export const SHADOW_SOFT = {y: 10, blur: 24, color: '#14255F', op: 10};
export const SHADOW_DARK = {y: 30, blur: 60, color: '#000000', op: 45};
export const GLOW_ICE = {color: '#7E98EC', r: 6, i: 0.9};
export const GLOW_SOFT = {color: '#6C88E6', r: 10, i: 0.55};

// ------------------------------------------------------------------ logo geometry
export const SLANT_DEG = 62.4;
export const SLANT_COT = 1 / Math.tan((SLANT_DEG * Math.PI) / 180);
export const SLANT_DIR = [0.4628, -0.8865];
const MARK = {
  slash: [[0, 90.93], [22.57, 90.93], [70.12, 0], [47.48, 0]],
  roof: [[59.2, 16.92], [72.04, 35.27], [93.79, 35.27], [70.12, 0]],
  fTop: [[34.48, 90.93], [60.22, 41.85], [133.48, 41.85], [127.49, 57.05], [73.11, 57.02], [56.11, 90.9]],
  fMid: [[70.48, 75.67], [120.13, 75.67], [125.14, 63.01], [77.06, 63.01]],
};
export const MARK_CENTER = [66.74, 45.465];
export const RING = {cx: 95.57, cy: 58.5, ro: 6.69, ri: 4.57};
export const LOGO_W = 755.25;
export const WORD_BOX = {x: 126, y: 40, w: 630, h: 52};
const poly = (pts, u, c = MARK_CENTER) => 'M' + pts.map(([x, y]) => `${((x - c[0]) * u).toFixed(2)},${((y - c[1]) * u).toFixed(2)}`).join(' L') + ' Z';

// The mark draws itself in one gesture (each piece grows by moving its vertices, no piece flies in):
// the main stroke shoots up the 62.4 deg diagonal, the second stroke follows it, the A's shoulder unfolds from the
// apex, the F bars extend out of the second stroke, and the node switches on where the bars meet.
// Unit u = px per logo unit; pieces live in unit space under the null, so scaling the null rescales the mark.
export function logoMark({id, x, y, s, u, color, ringCore, t, parent}) {
  const L = [nul('GRP_LogoMark', {id, x, y, s, parent})];
  const P = (pts) => poly(pts, u);
  const [a, b, c, d, e, f] = MARK.fTop;
  const [s0, s1, s2, s3] = MARK.slash;
  const [r0, r1, r2, r3] = MARK.roof;
  const [m0, m1, m2, m3] = MARK.fMid;
  const grow = {
    // main stroke: the top edge rises from the bottom edge (cut ends stay horizontal)
    slash: K([t, P([s0, s1, s1, s0]), 'EXPLOSIVE_OUT_15_85'], [t + 12, P(MARK.slash)]),
    // second stroke rises, then the top bar runs out of it without stopping (ARC_X leaves with speed)
    fTop: K([t + 4, P([a, a, a, f, f, f]), 'ARC_X'], [t + 13, P([a, b, b, e, e, f]), 'EXPO_OUT'], [t + 24, P(MARK.fTop)]),
    // shoulder unfolds from the main stroke's edge, hinged at the apex
    roof: K([t + 9, P([r0, r0, r3, r3]), 'EXPO_OUT'], [t + 20, P(MARK.roof)]),
    // lower bar extends to the right
    fMid: K([t + 14, P([m0, m0, m3, m3]), 'EXPO_OUT'], [t + 25, P(MARK.fMid)]),
  };
  ['slash', 'fTop', 'roof', 'fMid'].forEach((k) => L.push(path(`LOGO_Mark_${k}`, {id: `${id}_${k}`, parent: id, d: grow[k], fill: color})));
  const rx = (RING.cx - MARK_CENTER[0]) * u;
  const ry = (RING.cy - MARK_CENTER[1]) * u;
  const tr = t + 23;
  L.push(
    ellipse('LOGO_Mark_RingOuter', {id: `${id}_ro`, parent: id, w: RING.ro * 2 * u, h: RING.ro * 2 * u, fill: ringCore === C.white ? color : C.white, x: rx, y: ry, s: K([tr - 2, 0, 'EXPO_OUT'], [tr + 5, 100])}),
    ellipse('LOGO_Mark_RingCore', {id: `${id}_ri`, parent: id, w: RING.ri * 2 * u, h: RING.ri * 2 * u, fill: ringCore, x: rx, y: ry, s: K([tr, 0, 'OVERSHOOT'], [tr + 9, 100])}),
    // one shockwave from the node the moment it switches on
    ellipse('FX_Mark_Ping', {id: `${id}_pg`, parent: id, w: RING.ro * 2 * u, h: RING.ro * 2 * u, stroke: {color: ringCore === C.white ? C.white : C.brandHi, width: 2.5}, x: rx, y: ry, s: K([tr + 3, 100, 'EXPO_OUT'], [tr + 33, 900]), op: K([tr + 2, 0, 'HOLD'], [tr + 3, 90, 'EXPO_OUT'], [tr + 33, 0])}), // invisible until it fires
  );
  return {layers: L, ring: [rx, ry], tr};
}

// Light blades: four slanted bars at the logo's 62.4 deg; cover (arrive) or reveal (leave).
export function blades(prefix, {mode, t, colors}) {
  const h = H + 60;
  const s = h * SLANT_COT;
  const w = 680;
  const st = stagger(t, 4, mode === 'cover' ? 21 : 22, 2, 3);
  return colors.map((col, i) => {
    const cx = i * 640;
    const d = `M${(-w / 2 + s / 2).toFixed(1)},${-h / 2} L${(w / 2 + s / 2).toFixed(1)},${-h / 2} L${(w / 2 - s / 2).toFixed(1)},${h / 2} L${(-w / 2 - s / 2).toFixed(1)},${h / 2} Z`;
    const j = mode === 'cover' ? 3 - i : i;
    const x = mode === 'cover' ? K([st[j], cx - 2700, 'SYM_SNAPPY_75_75'], [st[j] + 13, cx]) : K([st[j], cx, 'SLOW_BUILD_80_15'], [st[j] + 12, cx + 2700]);
    return path(`TRN_Blade_${i + 1}`, {id: `${prefix}_b${i}`, d, fill: col, x, y: H / 2, mb: true});
  });
}

// White UI card (system world) and dark glass card (noise world). x,y = centre.
export const card = (name, o) => rect(name, {fill: C.surface, r: 28, shadow: SHADOW, stroke: {color: '#E1E7F5', width: 1.5}, ...o});
export const glass = (name, o) => rect(name, {fill: C.glass, r: 26, stroke: {color: C.glassLine, width: 1.5}, shadow: SHADOW_DARK, ...o});

// one line of UI text
export const T = (name, str, o) => text(name, str, {...o, text: {weight: 'Medium', size: 22, color: C.ink, ...o.text}});
// live counter (monotonic, never overshoots: a value must be believed)
export function counter(name, {from, to, t0, t1, fmt = 'int', dec = 0, prefix = '', suffix = '', ease = 'SYM_SNAPPY_75_75'}, o) {
  const fmtd = (v) => {
    const [ip, dp] = Math.abs(v).toFixed(dec).split('.');
    const g = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (v < 0 ? '−' : '') + (dp ? `${g},${dp}` : g);
  };
  const L = text(name, prefix + fmtd(to) + suffix, o);
  L.text.count = {from, to, t0: Math.round(t0), t1: Math.round(t1), fmt, dec, prefix, suffix, ease: typeof ease === 'string' ? K([0, 0, ease], [1, 1])[0][2] : ease};
  return L;
}

// Status marks. Resolved = solid brand disc + white check (drawn). Risk = hollow ring + "!" that flickers.
export function checkBadge(prefix, {x, y, d = 40, color = C.brand, t, parent, in: inF}) {
  return [
    ellipse(`SHP_${prefix}_Badge`, {id: `${prefix}_bd`, parent, in: inF, x, y, w: d, h: d, fill: color, s: K([t, 0, 'OVERSHOOT'], [t + 10, 100])}),
    path(`SHP_${prefix}_Tick`, {id: `${prefix}_tk`, parent, in: inF, x, y: y + 1, d: `M${-0.2 * d},${0.01 * d} L${-0.05 * d},${0.16 * d} L${0.21 * d},${-0.12 * d}`, stroke: {color: C.white, width: Math.max(2.5, d * 0.1), cap: 'round', join: 'round'}, trimE: K([t + 4, 0, 'EXPLOSIVE_OUT_15_85'], [t + 13, 100])}),
  ];
}
export function riskBadge(prefix, {x, y, d = 40, color = C.brandHi, t, parent, flicker = true}) {
  const fk = flicker ? K([t + 12, 100, 'HOLD'], [t + 15, 35, 'HOLD'], [t + 17, 100, 'HOLD'], [t + 40, 100, 'HOLD'], [t + 42, 40, 'HOLD'], [t + 44, 100]) : 100;
  return [
    ellipse(`SHP_${prefix}_Ring`, {id: `${prefix}_rg`, parent, x, y, w: d, h: d, stroke: {color, width: Math.max(2, d * 0.07)}, rot: -90, trimE: K([t, 0, 'EXPLOSIVE_OUT_15_85'], [t + 12, 100]), op: fk}),
    text(`TXT_${prefix}_Excl`, '!', {id: `${prefix}_ex`, parent, x, y: y + d * 0.24, text: {weight: 'ExtraBold', size: d * 0.66, color, align: 'center'}, op: flicker ? K([t + 6, 0, 'HOLD'], [t + 8, 100, 'HOLD'], [t + 15, 30, 'HOLD'], [t + 17, 100, 'HOLD'], [t + 41, 30, 'HOLD'], [t + 43, 100]) : K([t + 6, 0, 'EXPO_OUT'], [t + 12, 100]), s: K([t + 6, 60, 'OVERSHOOT'], [t + 16, 100])}),
  ];
}

// The agent: AIPOWER's ring node, a white ring with a bright core and a soft glow.
export function ringNode(id, {x, y, d = 30, parent, in: inF, out, s, dark}) {
  return [
    nul('GRP_RingNode', {id, parent, x, y, in: inF, out, s}),
    ellipse('SHP_RingNode_Outer', {id: `${id}_o`, parent: id, in: inF, out, w: d, h: d, fill: C.white, x: 0, y: 0, glow: dark ? GLOW_ICE : undefined, shadow: dark ? undefined : SHADOW_SOFT}),
    ellipse('SHP_RingNode_Core', {id: `${id}_c`, parent: id, in: inF, out, w: d * 0.6, h: d * 0.6, fill: C.brandHi, x: 0, y: 0}),
  ];
}

// Word-by-word blur-scale drop (research T1, curve measured on ref A), seeded 2-4 f gaps.
export function words(name, str, o) {
  const {t, seed = 7, from = {y: 34, s: 90, blur: 12, op: 0}, dur = 15, ease = 'REF_HERO_OUT', gaps = [2, 4]} = o;
  const L = text(name, str, o);
  L.reveal = reveal('word', stagger(t, str.split(' ').length, seed, gaps[0], gaps[1]), dur, from, ease);
  return L;
}
// Character tracking-in (research T3)
export function chars(name, str, o) {
  const {t, seed = 5, dur = 14} = o;
  const n = Array.from(str).length;
  const L = text(name, str, o);
  const r = rng(seed);
  const st = [];
  for (let i = 0; i < n; i++) st.push(t + i * 0.9 + r() * 1.2);
  L.reveal = reveal('char', st, dur, {y: 0, s: 100, blur: 6, op: 0, track: 300}, 'EXPO_OUT');
  return L;
}
// Exit: shorter than the entrance, accelerating out (curriculum Slow Build 80/15)
export function exitAt(layer, t, d = 7, {dy = 0, blur = 8, op = 0} = {}) {
  layer.op = then(layer.op ?? 100, t, d, op);
  if (dy) layer.y = then(layer.y, t, d, (Array.isArray(layer.y) ? layer.y[layer.y.length - 1][1] : layer.y) + dy);
  if (blur) layer.blur = then(layer.blur ?? 0, t, d, blur);
  return layer;
}

// Pill (status chip). grows from its left end; solid or hollow. `lead` reserves room after the left pad for a
// caller-placed leading badge, centred at leadX; `right` right-aligns the measured pill instead of giving its left edge.
export function chip(prefix, {x, right, y, label, t, parent, h = 40, solid = true, color = C.brand, txt, size = 18, weight = 'SemiBold', pad = 18, icon, lead = 0}) {
  const iw = icon ? h * 0.62 + 8 : lead;
  const tw = measure(label, weight, size, 0).width;
  const w = Math.round(pad + iw + tw + pad);
  if (right !== undefined) x = right - w;
  const L = [
    rect(`SHP_${prefix}`, {id: `${prefix}_bg`, parent, x, y, pivot: [0, 0.5], w: K([t, h, 'SYM_SNAPPY_75_75'], [t + 10, w]), h, r: h / 2, fill: solid ? color : 'rgba(0,0,0,0)', stroke: solid ? undefined : {color, width: 2}, op: K([t, 0, 'EXPO_OUT'], [t + 4, 100])}),
    text(`TXT_${prefix}`, label, {id: `${prefix}_tx`, parent, x: x + pad + iw, y: y + size * 0.36, text: {weight, size, color: txt ?? (solid ? C.white : color)}, op: K([t + 5, 0, 'EXPO_OUT'], [t + 11, 100])}),
  ];
  if (icon) L.push(image(`IMG_${prefix}`, {id: `${prefix}_ic`, parent, src: icon, w: h * 0.62, h: h * 0.62, x: x + pad + h * 0.31, y, s: K([t + 3, 0, 'OVERSHOOT'], [t + 12, 100])}));
  return {layers: L, w, x, leadX: x + h / 2}; // a leading badge sits concentric with the left cap
}

// Gauge: background arc, value arc (trim), Repeater ticks, needle with momentum, live % counter.
// a0..a1 = sweep in degrees from 12 o'clock, clockwise.
export function gauge(prefix, {x, y, r, parent, t, from = 0.1, to = 0.87, dur = 30, dark = true, s, settleOver = 0.035, size = 120, showValue = true, sw = Math.round(r * 0.09), tick = 12}) {
  const A0 = -120;
  const SW = 240;
  const ang = (v) => A0 + SW * v;
  const g = `${prefix}_g`;
  const track = dark ? 'rgba(185,202,255,0.12)' : C.lineSoft;
  const val = dark ? C.ice : C.brand;
  const fg = dark ? C.white : C.ink;
  const mid = Math.round(t + dur * 0.62);
  const L = [
    nul(`GRP_${prefix}`, {id: g, parent, x, y, s}),
    // arcs: ellipse paths start at 3 o'clock; rotate so trim 0 = A0
    ellipse(`SHP_${prefix}_Track`, {id: `${prefix}_tr`, parent: g, x: 0, y: 0, w: r * 2, h: r * 2, stroke: {color: track, width: sw, cap: 'round'}, rot: A0 - 90, trimS: 0, trimE: (SW / 360) * 100}),
    ellipse(`SHP_${prefix}_Value`, {id: `${prefix}_va`, parent: g, x: 0, y: 0, w: r * 2, h: r * 2, stroke: {color: val, width: sw, cap: 'round'}, rot: A0 - 90, trimS: 0, glow: dark ? GLOW_SOFT : undefined, trimE: K([t, (SW / 360) * 100 * from, 'EXPO_OUT'], [mid, (SW / 360) * 100 * (to + settleOver), 'SINE'], [t + dur, (SW / 360) * 100 * to])}),
    {id: `${prefix}_tk`, type: 'ticks', name: `SHP_${prefix}_Ticks`, parent: g, x: 0, y: 0, n: 49, r: r + sw, len: tick, w: Math.max(2, sw / 8), a0: A0, a1: A0 + SW, color: dark ? 'rgba(185,202,255,0.45)' : C.brandSoft2},
    {id: `${prefix}_tm`, type: 'ticks', name: `SHP_${prefix}_TicksMajor`, parent: g, x: 0, y: 0, n: 7, r: r + sw, len: tick * 2, w: Math.max(2.5, sw / 6), a0: A0, a1: A0 + SW, color: dark ? C.ice : C.brandMid},
    // needle: pivot at its base; raised middle key keeps momentum through the target, then settles
    rect(`SHP_${prefix}_Needle`, {id: `${prefix}_nd`, parent: g, x: 0, y: 0, pivot: [0.5, 1], w: Math.max(5, r * 0.035), h: r - sw * 1.5, r: Math.max(2.5, r * 0.017), fill: fg, rot: K([t, ang(from), 'EXPO_OUT'], [mid, ang(to + settleOver), 'SINE'], [t + dur, ang(to)])}),
    ellipse(`SHP_${prefix}_Hub`, {id: `${prefix}_hb`, parent: g, x: 0, y: 0, w: r * 0.16, h: r * 0.16, fill: fg}),
    ellipse(`SHP_${prefix}_HubCore`, {id: `${prefix}_hc`, parent: g, x: 0, y: 0, w: r * 0.062, h: r * 0.062, fill: C.brandHi}),
  ];
  if (showValue) L.push(
    counter(`TXT_${prefix}_Value`, {from: Math.round(from * 100), to: Math.round(to * 100), t0: t, t1: t + dur, suffix: '%'}, {id: `${prefix}_v`, parent: g, x: 0, y: r * 0.62, text: {weight: 'ExtraBold', size, color: fg, align: 'center', track: -20}}),
  );
  return L;
}
