// Timeline IR toolkit. One IR drives the Remotion preview and the After Effects builder.
// Every animated property is a list of keys [frame, value, ease]; the ease on key i shapes
// the segment i -> i+1 and is always a named cubic-bezier (DS-1: no linear, no default ease).
import {wordLayout, measure, prefixWidths} from './measure.mjs';

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const sec = (s) => Math.round(s * FPS);

// ---------------------------------------------------------------- easing tokens
// Curriculum influence profiles (Out % / In %) -> cubic-bezier, plus curves measured on the
// three references with motion-transfer (research/motion-research.md).
export const EASE = {
  EXPLOSIVE_OUT_15_85: [0.15, 0, 0.15, 1], // curriculum "Explosive Out": entrances, reveals
  SYM_SNAPPY_75_75: [0.75, 0, 0.25, 1], // curriculum "Symmetric Snappy": UI morphs, transitions
  SLOW_BUILD_80_15: [0.8, 0, 0.85, 1], // curriculum "Slow Build": exits, impacts
  HEAVY_SNAP_90_90: [0.9, 0, 0.1, 1], // curriculum "Heavy Snap": beat hits, HUD steps (>= 9 f)
  REF_HERO_OUT: [0.114, 0.564, 0.342, 0.938], // measured: ref A hero word growth (easeOutCirc)
  EXPO_OUT: [0.16, 1, 0.3, 1], // DS-1 default arrival
  OVERSHOOT: [0.34, 1.56, 0.64, 1], // +9.8 % pop, scale only
  SINE: [0.445, 0.05, 0.55, 0.95], // ambient drift only
  DRIFT: [0.3, 0, 0.9, 0.9], // scene camera push: eases in, still at average speed at the cut (a hold never reads frozen)
  ARC_X: [0.47, 0, 0.745, 0.715], // natural quarter arc, X driver
  ARC_Y: [0.39, 0.575, 0.565, 1], // natural quarter arc, Y driver
};
// measured spring (ref A card landing: d16 k140, +5 % overshoot) approximated as a
// raised middle key: fast arrival through the target, settle back (momentum preserved)
export const SPRING_LAND = {over: 1.05, at: 0.58};

// ---------------------------------------------------------------- palette (roles)
// Brand only: the logo's blue #253F9E and white. Every other value is a tint or shade of the
// brand hue (~227 deg). No orange/red/green: risk vs resolved is carried by shape and contrast.
export const C = {
  night: '#050A24', // noise world (problem act)
  night2: '#0C184D',
  glass: 'rgba(28,48,130,0.42)',
  glassLine: 'rgba(160,184,255,0.28)',
  ice: '#B9CAFF', // light brand tint, risk highlights on dark
  iceDim: 'rgba(185,202,255,0.55)',
  bg: '#F3F6FC', // system world
  bgHi: '#FFFFFF',
  surface: '#FFFFFF',
  ink: '#0B1442',
  ink2: '#4A5782',
  ink3: '#8A96BA',
  line: '#D4DCF0',
  lineSoft: '#E7ECF8',
  brand: '#253F9E',
  brandHi: '#3D63F2',
  brandMid: '#6C88E6',
  brandSoft: '#E4EAFB',
  brandSoft2: '#C6D2F5',
  deep: '#0B1645',
  deep2: '#1C3384',
  white: '#FFFFFF',
  ramp: ['#0B1442', '#253F9E', '#3D63F2', '#7E98EC', '#BFCDF6'],
};

// ---------------------------------------------------------------- seeded variance (VAR-)
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// DS-2: 2-4 frame gaps, seeded, never one repeated interval
export function stagger(start, n, seed, min = 2, max = 4) {
  const r = rng(seed);
  const out = [start];
  for (let i = 1; i < n; i++) out.push(out[i - 1] + min + Math.floor(r() * (max - min + 1)));
  return out;
}

// ---------------------------------------------------------------- keys
const resolve = (e) => (typeof e === 'string' ? (e === 'HOLD' ? 'HOLD' : EASE[e]) : e);
export function K(...keys) {
  return keys.map(([t, v, e]) => [Math.round(t), v, resolve(e ?? 'EXPO_OUT')]);
}
// entrance helper: from -> to over d frames starting at t
export const enter = (t, d, from, to, e = 'EXPLOSIVE_OUT_15_85') => K([t, from, e], [t + d, to]);
// spring-like landing: passes through the target with speed, settles back (momentum)
export function land(t, d, from, to) {
  const mid = Math.round(t + d * SPRING_LAND.at);
  const over = to + (to - from) * (SPRING_LAND.over - 1);
  return K([t, from, 'EXPO_OUT'], [mid, over, 'SINE'], [t + d, to]);
}
// add an exit to existing keys (or a static value)
export function then(keys, t, d, to, e = 'SLOW_BUILD_80_15') {
  const k = Array.isArray(keys) ? keys.map((x) => [...x]) : K([0, keys, 'HOLD']);
  const last = k[k.length - 1];
  if (t > last[0]) k.push([t, last[1], e]);
  else last[2] = resolve(e);
  k[k.length - 1][2] = resolve(e);
  k.push([Math.round(t + d), to, 'EXPO_OUT']);
  return k;
}
export const hold = (keys) => keys;

// ---------------------------------------------------------------- layer constructors
let AUTO = 0;
function base(type, name, o) {
  return {id: o.id ?? `${type}_${++AUTO}`, type, name, ...o};
}
export const rect = (name, o) => base('rect', name, {r: 0, ...o});
export const ellipse = (name, o) => base('ellipse', name, o);
export const path = (name, o) => base('path', name, o);
export const image = (name, o) => base('image', name, o);
export const nul = (name, o) => base('null', name, o);
export const bg = (name, o) => base('bg', name, o);

// text: x,y is the baseline anchor point for the chosen alignment
export function text(name, str, o) {
  const t = {weight: 'Bold', size: 64, color: C.ink, track: 0, align: 'left', ...o.text, str};
  const L = wordLayout(str, t.weight, t.size, t.track);
  t.width = L.width;
  t.wordX = L.xs;
  t.wordW = L.widths;
  return base('text', name, {...o, text: t});
}
export {measure, wordLayout, prefixWidths};

// per-word (or per-char) reveal spec stored on a text layer
export function reveal(unit, starts, dur, from, ease = 'REF_HERO_OUT') {
  return {unit, starts: starts.map(Math.round), dur, from, ease: resolve(ease)};
}
