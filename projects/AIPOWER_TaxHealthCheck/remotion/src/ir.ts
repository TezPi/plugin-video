// Pure evaluation of the timeline IR at a frame: keyframes, eases, AE-style transforms. No React here.
export type Key = { t: number; v: any; e: string | number[]; c?: boolean };
export type Tl = any;

const isK = (v: any): v is Key[] => Array.isArray(v) && v.length > 0 && typeof v[0] === 'object' && v[0] !== null && 't' in v[0];

const cache = new Map<string, (x: number) => number>();
/** CSS cubic-bezier solver (same tokens AE receives as KeyframeEase) */
export function bezier(p: number[]): (x: number) => number {
  const id = p.join(',');
  const hit = cache.get(id);
  if (hit) return hit;
  const [x1, y1, x2, y2] = p;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const fn = (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-6) return sy(t); if (Math.abs(d) < 1e-6) break; t -= e / d; }
    let lo = 0, hi = 1; t = x;
    for (let i = 0; i < 40; i++) { const v = sx(t); if (Math.abs(v - x) < 1e-6) break; if (v < x) lo = t; else hi = t; t = (lo + hi) / 2; }
    return sy(t);
  };
  cache.set(id, fn);
  return fn;
}

const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const toHex = (c: number[]) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export function lerp(a: any, b: any, u: number): any {
  if (typeof a === 'number') return a + (b - a) * u;
  if (typeof a === 'string') { const A = hex(a), B = hex(b); return toHex(A.map((x, i) => x + (B[i] - x) * u)); }
  if (Array.isArray(a)) return a.map((x, i) => lerp(x, b[i], u));
  return u < 1 ? a : b;
}

export function makeEval(EASE: Record<string, number[]>) {
  return function val(v: any, f: number): any {
    if (!isK(v)) return v;
    if (f <= v[0].t) return v[0].v;
    const n = v.length;
    if (f >= v[n - 1].t) return v[n - 1].v;
    let i = 0;
    while (i < n - 2 && f >= v[i + 1].t) i++;
    const a = v[i], b = v[i + 1];
    if (a.e === 'HOLD') return a.v;
    const u = (f - a.t) / (b.t - a.t);
    return lerp(a.v, b.v, bezier(Array.isArray(a.e) ? a.e : EASE[a.e])(u)); // inline bezier = momentum segment
  };
}
export const easeFn = (EASE: Record<string, number[]>, name: string) => (name === 'HOLD' ? (x: number) => (x >= 1 ? 1 : 0) : bezier(EASE[name]));
export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

// ---- 4x4 matrices, row-major, AE convention (x right, y down, z into the screen) ----
export type M4 = number[];
export const I4 = (): M4 => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
export function mul(a: M4, b: M4): M4 {
  const o = new Array(16).fill(0);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { let s = 0; for (let k = 0; k < 4; k++) s += a[r * 4 + k] * b[k * 4 + c]; o[r * 4 + c] = s; }
  return o;
}
const T = (x: number, y: number, z: number): M4 => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1];
const S = (x: number, y: number, z: number): M4 => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const d2r = Math.PI / 180;
const RX = (a: number): M4 => { const c = Math.cos(a * d2r), s = Math.sin(a * d2r); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1]; };
const RY = (a: number): M4 => { const c = Math.cos(a * d2r), s = Math.sin(a * d2r); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1]; };
const RZ = (a: number): M4 => { const c = Math.cos(a * d2r), s = Math.sin(a * d2r); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };

/** AE layer matrix: Position · RotX · RotY · RotZ · Scale · (−Anchor) */
export function localMatrix(tf: any, val: (v: any, f: number) => any, f: number): M4 {
  const p0 = val(tf.position, f), a = val(tf.anchor, f), s = val(tf.scale, f);
  const p = tf.px != null ? [val(tf.px, f), val(tf.py, f), p0[2] || 0] : p0; // separated dimensions
  let m = T(p[0], p[1], p[2] || 0);
  if (tf.rx) m = mul(m, RX(val(tf.rx, f)));
  if (tf.ry) m = mul(m, RY(val(tf.ry, f)));
  m = mul(m, RZ(val(tf.rotation, f)));
  m = mul(m, S(s[0] / 100, s[1] / 100, (s[2] ?? 100) / 100));
  return mul(m, T(-a[0], -a[1], -(a[2] || 0)));
}
/** to CSS matrix3d (column-major, z flipped: CSS z points at the viewer) */
export function css(m: M4): string {
  const F = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1];
  const c = mul(mul(F, m), F);
  const o: number[] = [];
  for (let col = 0; col < 4; col++) for (let row = 0; row < 4; row++) o.push(+c[row * 4 + col].toFixed(6));
  return `matrix3d(${o.join(',')})`;
}
export const apply = (m: M4, x: number, y: number) => [m[0] * x + m[1] * y + m[3], m[4] * x + m[5] * y + m[7]];
