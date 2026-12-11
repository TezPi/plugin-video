// Pure evaluation of the timeline IR at a frame. No wall clock, no randomness: a frame is a
// function of time, so the preview is deterministic and matches the AE keyframes.
export type Ease = [number, number, number, number] | 'HOLD';
export type Key<T = any> = [number, T, Ease];
export type Prop<T = any> = T | Key<T>[];

export const isKeys = (v: any): v is Key[] => Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 3;

// cubic-bezier(x1,y1,x2,y2) solved for y at x (Newton, then bisection)
const cache = new Map<string, (x: number) => number>();
export function bezier(e: [number, number, number, number]) {
  const k = e.join(',');
  const hit = cache.get(k);
  if (hit) return hit;
  const [x1, y1, x2, y2] = e;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const f = (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sx(t) - x;
      if (Math.abs(err) < 1e-6) return sy(t);
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0, hi = 1;
    t = x;
    for (let i = 0; i < 40; i++) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-6) break;
      if (v < x) lo = t; else hi = t;
      t = (lo + hi) / 2;
    }
    return sy(t);
  };
  cache.set(k, f);
  return f;
}

export function parseColor(c: string): [number, number, number, number] {
  if (c.startsWith('#')) {
    const h = c.slice(1);
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(',').map((s) => parseFloat(s));
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  return [0, 0, 0, 1];
}
export const rgba = (c: [number, number, number, number]) => `rgba(${c[0].toFixed(1)},${c[1].toFixed(1)},${c[2].toFixed(1)},${c[3].toFixed(3)})`;

function lerp(a: any, b: any, p: number): any {
  if (typeof a === 'number') return a + (b - a) * p;
  if (typeof a === 'string') {
    const A = parseColor(a), B = parseColor(b);
    return rgba([0, 1, 2, 3].map((i) => A[i] + (B[i] - A[i]) * p) as any);
  }
  if (Array.isArray(a)) return a.map((x, i) => lerp(x, b[i], p));
  return p < 1 ? a : b;
}

export function at<T>(v: Prop<T> | undefined, f: number, def?: T): T {
  if (v === undefined || v === null) return def as T;
  if (!isKeys(v)) return v as T;
  const k = v as Key<T>[];
  if (f <= k[0][0]) return k[0][1];
  const last = k[k.length - 1];
  if (f >= last[0]) return last[1];
  for (let i = 0; i < k.length - 1; i++) {
    const [t0, v0, e] = k[i];
    const [t1, v1] = k[i + 1];
    if (f >= t0 && f < t1) {
      if (e === 'HOLD') return v0;
      return lerp(v0, v1, bezier(e)((f - t0) / (t1 - t0)));
    }
  }
  return last[1];
}

// 2D affine [a, b, c, d, e, f] (CSS matrix order)
export type M = [number, number, number, number, number, number];
export const I: M = [1, 0, 0, 1, 0, 0];
export const mul = (A: M, B: M): M => [
  A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1],
  A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3],
  A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5],
];
// AE layer transform: q -> P + R S (q - A)
export function layerM(px: number, py: number, sx: number, sy: number, rotDeg: number, ax: number, ay: number): M {
  const r = (rotDeg * Math.PI) / 180;
  const c = Math.cos(r), s = Math.sin(r);
  const RS: M = [c * sx, s * sx, -s * sy, c * sy, 0, 0];
  const T: M = [1, 0, 0, 1, px, py];
  const TA: M = [1, 0, 0, 1, -ax, -ay];
  return mul(T, mul(RS, TA));
}

// ---------------------------------------------------------------- 3D (CSS semantics: +z toward the viewer)
// IR stores z as After Effects does (+z = away from the camera); rx/ry in CSS sense. The AE builder
// flips the signs (z, rx, ry) so both hosts show the same picture.
export type M4 = number[]; // column-major 4x4 (CSS matrix3d order)
export const I4: M4 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
export function mul4(a: M4, b: M4): M4 {
  const o = new Array(16).fill(0);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
}
const T4 = (x: number, y: number, z: number): M4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const S4 = (x: number, y: number): M4 => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
const RX = (d: number): M4 => { const r = (d * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
const RY = (d: number): M4 => { const r = (d * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
const RZ = (d: number): M4 => { const r = (d * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
// q -> P + Rx Ry Rz S (q - A)
export function layerM4(px: number, py: number, pz: number, sx: number, sy: number, rx: number, ry: number, rz: number, ax: number, ay: number): M4 {
  let m = T4(px, py, -pz);
  if (rx) m = mul4(m, RX(rx));
  if (ry) m = mul4(m, RY(ry));
  if (rz) m = mul4(m, RZ(rz));
  m = mul4(m, S4(sx, sy));
  return mul4(m, T4(-ax, -ay, 0));
}

// Vietnamese number formats for live counters
export function fmtNum(v: number, fmt: string, dec = 0): string {
  const neg = v < 0;
  const a = Math.abs(v);
  const fixed = a.toFixed(dec);
  const [ip, dp] = fixed.split('.');
  const grouped = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const s = dp ? `${grouped},${dp}` : grouped;
  return (neg ? '−' : '') + s;
}
