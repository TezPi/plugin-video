// Timeline IR core: tokens, keyframes, layer factories, text metrics.
// One IR feeds both the Remotion preview and the After Effects build script.
import { readFileSync } from 'node:fs';

const FM = JSON.parse(readFileSync(new URL('./font_metrics.json', import.meta.url), 'utf8'));

export const FPS = 30, W = 1920, H = 1080, CX = 960, CY = 540;

// Palette: logo navy #253F9E anchors the brand; status colours come from the script (Xanh/Vàng/Đỏ, viền cam).
export const C = {
  navy950: '#050A1F', navy900: '#081232', navy800: '#0D1C4A', navy700: '#16296E', brand: '#253F9E',
  brand400: '#4A6CE0', sky: '#7CC8FF', skyDeep: '#2F8CFF',
  paper: '#EEF1F7', paperHi: '#F8FAFD', paperLo: '#DFE5F0', white: '#FFFFFF',
  ink: '#0D1430', ink2: '#525D7C', ink3: '#8D96AF', line: '#D5DBE7', chip: '#E8EDF7',
  orange: '#FF8A1F', orangeT: '#E06400', amber: '#F5B400', green: '#1DB868', red: '#EF4444',
};

// Named curves only (SFC Pillar 2 theme.ts + Depth & Soul DS-1). No linear, no 33 % default ease.
export const EASE = {
  EXPO_OUT: [0.16, 1, 0.3, 1],        // default arrival
  PUNCHY: [0.15, 0, 0.15, 1],         // hero reveal
  M3_DECEL: [0.05, 0.7, 0.1, 1],      // hardest attack: fly-ins
  IOS: [0.32, 0.72, 0, 1],            // sheets / cards
  PRO75: [0.75, 0, 0.25, 1],          // morphs that rest at both ends
  SINE: [0.445, 0.05, 0.55, 0.95],    // camera drift, idle
  EXIT: [0.3, 0, 0.8, 0.15],          // M3 emphasized accel: exits
  WHIP: [0.85, 0, 0.85, 1],           // whip exit into a cut
  // the user's influence profiles (curriculum › Graph Editor), as P2 tokens (crosswalk R3)
  PUNCHY_ENTER_15_85: [0.15, 0, 0.15, 1],   // "Explosive Out" 15/85: entrances, reveals
  SNAPPY_ENTER_20_80: [0.2, 0, 0.2, 1],     // lagging axis of an entrance (dimensional offset)
  FAST_EXIT_80_20: [0.8, 0, 0.8, 1],        // "Slow Build" 80/15 family: exits
  SLOW_BUILD_80_15: [0.8, 0, 0.85, 1],      // exact 80/15 profile: lagging axis of an exit
  EXTREME_SNAP_90_90: [0.9, 0, 0.1, 1],     // "Heavy Snap" 90/90: beat-sync / HUD hits (≥ 12 f, never a teleport)
};

export const f = (s) => Math.round(s * FPS);
export const K = (t, v, e = 'EXPO_OUT') => ({ t, v, e });
/** from -> to between t0 and t0+d */
export const tw = (from, to, t0, d, e = 'EXPO_OUT') => [K(t0, from, e), K(t0 + d, to, e)];
/** concat keyframe lists, sorted */
export const keys = (...lists) => lists.flat().sort((a, b) => a.t - b.t);

// Seeded variance (senior-editor VAR- entries): deterministic, recorded in the plan.
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** DS-2 stagger: n start offsets, gaps 2..4 f picked by seed, capped at 12 f (0.4 s) */
export function stagger(n, seed, lo = 2, hi = 4, cap = 12) {
  const r = rng(seed), out = [0];
  for (let i = 1; i < n; i++) out.push(Math.min(cap, out[i - 1] + lo + Math.floor(r() * (hi - lo + 1))));
  return out;
}

// --- text metrics (advance widths from the real Be Vietnam Pro files) ---
export const FONT = { R: 'Regular', M: 'Medium', SB: 'SemiBold', B: 'Bold', XB: 'ExtraBold' };
export function measure(str, font = 'B', size = 40, tracking = 0) {
  const adv = FM[FONT[font] || font].adv; let w = 0, n = 0;
  for (const ch of str.normalize('NFC')) { w += (adv[ch] ?? 560); n++; }
  return (w * size) / 1000 + (tracking / 1000) * size * Math.max(0, n - 1);
}
export const psName = (font) => 'BeVietnamPro-' + (FONT[font] || font);

// --- layer factories ---
let uid = 0;
const mk = (type, o) => ({ id: o.id || `${type}_${++uid}`, type, name: o.name || o.id || `${type} ${uid}`, ...o });

/** transform keys: position [x,y], scale (uniform %, or [x,y]), rotation, opacity (0-100), anchor, rx, ry */
export const rect = (o) => mk('rect', { radius: 0, ...o });
export const ellipse = (o) => mk('ellipse', o);
/** paths: [{ pts:[[x,y]...], closed, in:[[dx,dy]...], out:[[dx,dy]...] }] in layer space; stroke-only by default */
export const path = (o) => mk('path', o);
export const image = (o) => mk('image', o);
export const nul = (o) => mk('null', o);
export const solid = (o) => mk('solid', o);
/** text: str (\n line breaks), font key, size, color, align left|center|right, tracking (1/1000 em), leading px */
export function text(o) {
  const t = mk('text', { font: 'B', size: 40, color: C.ink, align: 'left', tracking: 0, ...o });
  t.str = t.str.normalize('NFC');
  t.leading = t.leading || Math.round(t.size * 1.22);
  t.lines = t.str.split('\n');
  t.width = Math.max(...t.lines.map((l) => measure(l, t.font, t.size, t.tracking)));
  return t;
}
/** comp layer: a precomp (group) placed in a parent comp; ref = comp id */
export const compLayer = (o) => mk('comp', o);

/**
 * Text reveal spec, compiled per unit so AE (expression selector) and preview share it exactly.
 * unit: word | char  ;  from: { y, x, blur, opacity(bool), scale }  ;  starts: per-unit start frame (comp-local)
 */
export function reveal(t, { unit = 'word', at = 0, seed = 1, lo = 2, hi = 4, gap, dur = 14, e = 'EXPO_OUT', y = 0, x = 0, blur = 0, opacity = true, order = 'fwd' } = {}) {
  const units = unit === 'word' ? t.str.split(/\s+/).filter(Boolean) : unit === 'line' ? t.str.split('\n') : [...t.str.replace(/\s+/g, '')];
  const n = units.length;
  let starts = gap != null ? units.map((_, i) => i * gap) : stagger(n, seed, lo, hi, 9999);
  if (order === 'rev') starts = starts.map((_, i) => starts[n - 1 - i]);
  if (order === 'center') { const c = (n - 1) / 2; starts = units.map((_, i) => Math.round(Math.abs(i - c) * (gap ?? 2))); }
  t.reveal = { unit, starts: starts.map((s) => s + at), dur, e, y, x, blur, opacity, n };
  return t;
}
/** whole-layer exit (no stagger, Pillar 2): all units together, Slow Build 80/20 */
export function exitText(t, { at, dur = 8, e = 'FAST_EXIT_80_20', y = 0, x = 0, blur = 8, opacity = true }) {
  t.exit = { at, dur, e, y, x, blur, opacity };
  return t;
}
/** colour a word range (0-based, inclusive) */
export function accent(t, from, to, color) {
  (t.accents ||= []).push({ from, to, color });
  return t;
}

/** comp (scene or component) */
export const comp = (o) => ({ w: W, h: H, layers: [], markers: [], ...o });

// --- helpers for common motion ---
/** pop-in for shapes/icons: scale 0->overshoot->100 (keyed overshoot, allowed on shapes, never opacity) */
export const popScale = (t0, peak = 108, d = 14) => [K(t0, 0, 'EXPO_OUT'), K(t0 + Math.round(d * 0.6), peak, 'PRO75'), K(t0 + d, 100)];
export const fadeIn = (t0, d = 8, e = 'EXPO_OUT') => tw(0, 100, t0, d, e);
export const fadeOut = (t0, d = 6) => tw(100, 0, t0, d, 'FAST_EXIT_80_20');
/**
 * Momentum through middle keys (curriculum: raised middle keyframe, speed > 0, continuous handles).
 * pts = [[frame, scalar], ...]. The first segment leaves at rest with `outInf`, the last arrives at rest with
 * `inInf`; every middle key keeps moving at the mean of its neighbours' average speeds (0 if direction flips).
 * Each segment carries its own cubic-bezier (AE: KeyframeEase speed + influence), middle keys are flagged continuous.
 */
export function through(pts, { outInf = 0.15, inInf = 0.85, midInf = 0.35 } = {}) {
  const n = pts.length, avg = [];
  for (let i = 0; i < n - 1; i++) avg.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  const vm = pts.map((_, i) => (i === 0 || i === n - 1 || avg[i - 1] * avg[i] <= 0 ? 0 : (avg[i - 1] + avg[i]) / 2));
  return pts.map(([t, v], i) => {
    if (i === n - 1) return K(t, v);
    const x1 = i === 0 ? outInf : midInf, x2 = i === n - 2 ? 1 - inInf : 1 - midInf;
    const r = (s) => (avg[i] ? s / avg[i] : 0);
    const k = K(t, v, [x1, +(r(vm[i]) * x1).toFixed(4), x2, +(1 - r(vm[i + 1]) * (1 - x2)).toFixed(4)]);
    if (i > 0) k.c = true;
    return k;
  });
}
/** in then out opacity */
export const fadeInOut = (a, b, din = 8, dout = 6) => [K(a, 0), K(a + din, 100, 'FAST_EXIT_80_20'), K(b, 100, 'FAST_EXIT_80_20'), K(b + dout, 0)];
