// timeline/timeline.json -> ae/AIPOWER_KeToanThueDinhKy_build.jsx (ExtendScript, ES3 wrapper, V8 expressions).
// Node does the maths (curve -> KeyframeEase speed/influence, colours, vertices); the JSX only builds.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const TL = JSON.parse(fs.readFileSync(path.join(ROOT, 'timeline/timeline.json'), 'utf8'));
const FPS = TL.meta.fps;
const PERSP = 2400;
const BLUR_K = 2.2; // CSS blur sigma -> AE Gaussian Blur blurriness
const PS = {Regular: 'BeVietnamPro-Regular', Medium: 'BeVietnamPro-Medium', SemiBold: 'BeVietnamPro-SemiBold', Bold: 'BeVietnamPro-Bold', ExtraBold: 'BeVietnamPro-ExtraBold'};
const PALETTE = Object.fromEntries(Object.entries(TL.palette).filter(([, v]) => typeof v === 'string' && v.startsWith('#')).map(([k, v]) => [v.toUpperCase(), k]));

// ------------------------------------------------------------------ helpers
const isKeys = (v) => Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 3;
function col(c) {
  if (c.startsWith('#')) return [parseInt(c.slice(1, 3), 16) / 255, parseInt(c.slice(3, 5), 16) / 255, parseInt(c.slice(5, 7), 16) / 255, 1].map((x) => +x.toFixed(4));
  const p = c.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number);
  return [p[0] / 255, p[1] / 255, p[2] / 255, p[3] ?? 1].map((x) => +x.toFixed(4));
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// keys -> [{t (s), v, ie:[[speed, infl]...], oe:[[...]], oh}]; map() converts each value
function keys(k, map = (v) => v) {
  const n = k.length;
  const out = k.map(([t, v]) => ({t: +(t / FPS).toFixed(5), v: map(v), ie: null, oe: null, oh: 0}));
  for (let i = 0; i < n - 1; i++) {
    const e = k[i][2];
    if (e === 'HOLD') {
      out[i].oh = 1;
      continue;
    }
    const [x1, y1, x2, y2] = e;
    const dt = (k[i + 1][0] - k[i][0]) / FPS;
    const a = [].concat(out[i].v);
    const b = [].concat(out[i + 1].v);
    const oe = [];
    const ie = [];
    for (let d = 0; d < a.length; d++) {
      const avg = typeof a[d] === 'number' && typeof b[d] === 'number' ? (b[d] - a[d]) / dt : 0;
      oe.push([+(x1 > 1e-4 ? (y1 / x1) * avg : 0).toFixed(4), +clamp(x1 * 100, 0.1, 100).toFixed(3)]);
      ie.push([+(1 - x2 > 1e-4 ? ((1 - y2) / (1 - x2)) * avg : 0).toFixed(4), +clamp((1 - x2) * 100, 0.1, 100).toFixed(3)]);
    }
    out[i].oe = oe;
    out[i + 1].ie = ie;
  }
  return {k: out};
}
const P = (v, map = (x) => x, def) => (v === undefined ? def : isKeys(v) ? keys(v, map) : map(v));
// combine two scalar channels into one 2D property (Scale [sx, sy], Rect Size [w, h])
function P2(a, b, defA, defB) {
  const ka = isKeys(a) && new Set(a.map((k) => k[1])).size > 1;
  const kb = isKeys(b) && new Set(b.map((k) => k[1])).size > 1;
  const sv = (v, d) => (v === undefined ? d : isKeys(v) ? v[0][1] : v);
  if (!ka && !kb) return [sv(a, defA), sv(b, defB)];
  if (ka && kb) {
    const ta = a.map((k) => k[0]).join();
    const tb = b.map((k) => k[0]).join();
    if (ta !== tb) throw new Error('2D channels need equal key times');
    return keys(a.map((k, i) => [k[0], [k[1], b[i][1]], k[2] === 'HOLD' ? 'HOLD' : k[2]]));
  }
  const K = ka ? a : b;
  const s = ka ? sv(b, defB) : sv(a, defA);
  return keys(K.map((k) => [k[0], ka ? [k[1], s] : [s, k[1]], k[2]]));
}
// SVG "M x,y L x,y ... Z" -> vertices
function verts(d) {
  const nums = d.replace(/[MLZ]/g, ' ').trim().split(/[\s,]+/).filter(Boolean).map(Number);
  const v = [];
  for (let i = 0; i < nums.length; i += 2) v.push([+nums[i].toFixed(2), +nums[i + 1].toFixed(2)]);
  return {v, closed: /Z\s*$/.test(d.trim())};
}
// cubic-bezier solver as V8 expression source (shared by reveals and counters)
const BZ = 'function bz(x,E){if(x<=0)return 0;if(x>=1)return 1;var cx=3*E[0],bx=3*(E[2]-E[0])-cx,ax=1-cx-bx,cy=3*E[1],by=3*(E[3]-E[1])-cy,ay=1-cy-by,t=x;for(var i=0;i<8;i++){var X=((ax*t+bx)*t+cx)*t-x,D=(3*ax*t+2*bx)*t+cx;if(Math.abs(X)<1e-6)break;if(Math.abs(D)<1e-6)break;t-=X/D;}var lo=0,hi=1;for(var j=0;j<30;j++){var X2=((ax*t+bx)*t+cx)*t;if(Math.abs(X2-x)<1e-6)break;if(X2<x)lo=t;else hi=t;t=(lo+hi)/2;}return((ay*t+by)*t+cy)*t;}';
const esc = (s) => s.replace(/[\u0080-\uffff]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const jstr = (s) => '"' + esc(s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')) + '"';

// keyed path -> expression on the Path property: same key table and bezier as the preview, so both match frame
// for frame (AE's own path keyframes cannot carry a cubic-bezier speed). The static value is the final shape.
function morphExpr(k) {
  const K = k.map(([t, d, e]) => [t, verts(d).v, e]);
  return [BZ, `var K=${JSON.stringify(K)};`, 'var f=time/thisComp.frameDuration,P=K[K.length-1][1];', 'if(f<=K[0][0]){P=K[0][1];}else{for(var i=0;i<K.length-1;i++){if(f>=K[i][0]&&f<K[i+1][0]){var E=K[i][2],p=E==="HOLD"?0:bz((f-K[i][0])/(K[i+1][0]-K[i][0]),E),A=K[i][1],B=K[i+1][1];P=[];for(var j=0;j<A.length;j++){P.push([A[j][0]+(B[j][0]-A[j][0])*p,A[j][1]+(B[j][1]-A[j][1])*p]);}break;}}}', 'createPath(P,[],[],true)'].join('\n');
}

function counterExpr(c) {
  return [BZ, `var E=${JSON.stringify(c.ease)},A=${c.from},B=${c.to},T0=${c.t0},T1=${c.t1},DEC=${c.dec};`, `var PRE=${jstr(c.prefix)},SUF=${jstr(c.suffix)};`, 'var f=time/thisComp.frameDuration,p=Math.min(1,Math.max(0,(f-T0)/Math.max(1,T1-T0))),v=A+(B-A)*bz(p,E);', 'var n=Math.abs(v).toFixed(DEC).split("."),s=n[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g,".");if(n.length>1)s+=","+n[1];', 'PRE+(v<0?"\\u2212":"")+s+SUF'].join('\n');
}
function revealExpr(R) {
  return [BZ, `var S=${JSON.stringify(R.starts)},D=${Math.max(1, R.dur)},E=${JSON.stringify(R.ease === 'HOLD' ? [0.9, 0, 0.1, 1] : R.ease)},INV=${R.invert ? 1 : 0};`, 'var i=Math.min(textIndex-1,S.length-1),f=time/thisComp.frameDuration,p=Math.min(1,Math.max(0,(f-S[i])/D)),e=bz(p,E);', 'INV?e*100:(1-e)*100'].join('\n');
}

// ------------------------------------------------------------------ layer conversion
function convert(scene) {
  const byId = new Map(scene.layers.map((l) => [l.id, l]));
  const is3D = (l) => !!(l.z !== undefined || l.rx !== undefined || l.ry !== undefined || (l.parent && is3D(byId.get(l.parent))));
  const hasGroupFx = (l, key) => {
    let p = l.parent ? byId.get(l.parent) : null;
    while (p) {
      if (p[key] !== undefined) return true;
      p = p.parent ? byId.get(p.parent) : null;
    }
    return false;
  };
  const out = [];
  for (const l of scene.layers) {
    const o = {id: l.id, nm: l.name, ty: l.type, par: l.parent ?? null, inF: (l.in ?? 0) / FPS, outF: (l.out ?? scene.dur) / FPS, d3: is3D(l) ? 1 : 0, mb: l.mb ? 1 : 0};
    o.px = P(l.x, (v) => v, 0);
    o.py = P(l.y, (v) => v, 0);
    if (l.z !== undefined) o.pz = P(l.z);
    if (l.rx !== undefined) o.rx = P(l.rx, (v) => -v);
    if (l.ry !== undefined) o.ry = P(l.ry, (v) => -v);
    if (l.rot !== undefined && l.type !== 'ellipse') o.rz = P(l.rot);
    if (l.s !== undefined) o.sc = P2(l.s, l.s, 100, 100);
    if (l.sx !== undefined || l.sy !== undefined) o.sc = P2(l.sx ?? 100, l.sy ?? 100, 100, 100);
    if (l.op !== undefined) o.op = P(l.op);
    if (l.blur !== undefined) o.blur = P(l.blur, (v) => +(v * BLUR_K).toFixed(3));
    if (hasGroupFx(l, 'gop')) o.chainOp = 1;
    if (hasGroupFx(l, 'gblur')) o.chainBlur = 1;
    if (l.shadow) o.shadow = {c: col(l.shadow.color), op: l.shadow.op, d: l.shadow.y, s: l.shadow.blur};
    if (l.glow) o.glow = {c: col(l.glow.color), r: l.glow.r, i: l.glow.i ?? 0.8};
    if (l.matte) o.matte = l.matte;
    if (l.drive) o.drive = l.drive;
    const fill = (f) => (f === undefined ? undefined : {c: P(f, col), pal: typeof f === 'string' && PALETTE[f.toUpperCase()] ? PALETTE[f.toUpperCase()] : null});
    const stroke = (s) => s && {c: col(s.color), w: s.width, cap: s.cap === 'round' ? 2 : 1, join: s.join === 'round' ? 2 : 1, dash: s.dash ?? null};
    if (l.type === 'null') {
      if (l.gop !== undefined) o.gop = P(l.gop);
      if (l.gblur !== undefined) o.gblur = P(l.gblur, (v) => +(v * BLUR_K).toFixed(3));
    } else if (l.type === 'adjust') {
      o.adj = 1;
    } else if (l.type === 'bg') {
      o.bg = {c: col(l.fill), g: l.glow ? {c: col(l.glow.color), x: l.glow.x, y: l.glow.y, r: l.glow.r} : null};
    } else if (l.type === 'rect' || l.type === 'ellipse') {
      const piv = l.pivot ?? [0.5, 0.5];
      o.sh = {k: l.type, size: P2(l.w, l.h, 0, 0), piv, sizeKeyed: isKeys(l.w) || isKeys(l.h) ? 1 : 0, rnd: l.type === 'rect' ? P(l.r ?? 0) : 0, fill: fill(l.fill), stroke: stroke(l.stroke)};
      if (l.type === 'ellipse') {
        // ellipse paths start at 12 o'clock in AE (3 o'clock in the preview): rotate the shape group instead
        o.sh.grot = l.rot !== undefined ? P(l.rot, (v) => v) : 0;
        o.sh.trimOff = 90;
      }
      if (l.trimS !== undefined) o.sh.ts = P(l.trimS);
      if (l.trimE !== undefined) o.sh.te = P(l.trimE);
    } else if (l.type === 'path') {
      o.sh = Array.isArray(l.d) ? {k: 'path', ...verts(l.d[l.d.length - 1][1]), mx: morphExpr(l.d), fill: fill(l.fill), stroke: stroke(l.stroke)} : {k: 'path', ...verts(l.d), fill: fill(l.fill), stroke: stroke(l.stroke)};
      if (l.trimS !== undefined) o.sh.ts = P(l.trimS);
      if (l.trimE !== undefined) o.sh.te = P(l.trimE);
    } else if (l.type === 'grid') {
      o.sh = {k: 'grid', rows: l.rows, cols: l.cols, cw: l.cw, ch: l.ch, gx: l.gx, gy: l.gy, r: l.r, fill: fill(l.fill)};
    } else if (l.type === 'ticks') {
      o.sh = {k: 'ticks', n: l.n, r: l.r, len: l.len, w: l.w, a0: l.a0, a1: l.a1, fill: fill(l.color)};
    } else if (l.type === 'image') {
      const piv = l.pivot ?? [0.5, 0.5];
      o.img = {src: l.src, w: l.w, h: l.h, piv};
      if (l.mask?.kind === 'slant') o.img.slant = {cot: l.mask.cot, rv: P(l.rv)};
    } else if (l.type === 'text') {
      const t = l.text;
      o.tx = {str: t.count ? t.str : t.str, ps: PS[t.weight], size: t.size, track: t.track ?? 0, just: t.align === 'center' ? 2 : t.align === 'right' ? 3 : 1};
      if (isKeys(t.color)) {
        o.tx.c = col(t.color[0][1]);
        o.tx.cAnim = {c: col(t.color[1][1]), amt: keys([[t.color[0][0], 0, t.color[0][2]], [t.color[1][0], 100, 'EXPO_OUT']])};
      } else o.tx.c = col(t.color);
      if (t.outline) o.tx.outline = {c: col(t.outline.color), w: t.outline.width};
      if (t.accents) o.tx.acc = t.accents.map((a) => ({from: a.from, to: a.to, c: col(a.color), amt: a.t === undefined ? 100 : keys([[a.t, 0, [0.75, 0, 0.25, 1]], [a.t + 8, 100, 'HOLD']])}));
      if (t.clip) o.tx.clip = [t.clip.x, t.clip.y, t.clip.w, t.clip.h];
      if (t.count) o.tx.count = esc(counterExpr(t.count));
      const R = l.reveal;
      if (R) o.tx.rev = {unit: R.unit === 'word' ? 3 : 1, group: R.unit === 'word' ? 2 : R.unit === 'char' ? 1 : 4, y: R.from.y ?? 0, s: R.from.s ?? 100, op: R.from.op ?? 100, blur: +((R.from.blur ?? 0) * BLUR_K).toFixed(2), track: R.from.track ?? 0, expr: esc(revealExpr(R))};
    }
    out.push(o);
  }
  return out;
}

const data = {
  fps: FPS,
  w: TL.meta.width,
  h: TL.meta.height,
  dur: TL.meta.duration / FPS,
  persp: PERSP,
  palette: Object.fromEntries(Object.entries(TL.palette).filter(([, v]) => typeof v === 'string' && v.startsWith('#')).map(([k, v]) => [k, col(v)])),
  scenes: TL.scenes.map((s) => ({id: s.id, name: s.name, start: s.start / FPS, dur: s.dur / FPS, markers: s.markers.map(([t, m]) => [t / FPS, esc(m)]), env: s.env ?? null, layers: convert(s)})),
  audio: TL.audio.map((a) => ({id: a.id, role: a.role, file: a.file, start: a.start / FPS, db: a.db, dur: a.dur ?? null, text: a.text ? esc(a.text) : null, fadeIn: a.fadeIn ? a.fadeIn / FPS : 0, fadeOut: a.fadeOut ? a.fadeOut / FPS : 0})),
  fade: {start: TL.fadeOut.start / FPS, dur: TL.fadeOut.dur / FPS, color: col(TL.fadeOut.color ?? '#000').slice(0, 3)},
};
let json = JSON.stringify(data);
json = esc(json);
const runtime = fs.readFileSync(path.join(HERE, 'runtime.jsx'), 'utf8');
const out = path.join(HERE, 'AIPOWER_KeToanThueDinhKy_build.jsx');
fs.writeFileSync(out, `// AIPOWER Finance - Ke toan thue dinh ky (v2). Generated by ae/build_ae.mjs from timeline/timeline.json.\n// File > Scripts > Run Script File... in an EMPTY project (JavaScript expression engine). Keep the folder layout:\n// this file finds ../assets on its own and saves AIPOWER_KeToanThueDinhKy.aep next to the project folder.\n#target aftereffects\nvar SFT_DATA = ${json};\n${runtime}\n`);
const nonAscii = [...fs.readFileSync(out, 'utf8')].filter((c) => c.charCodeAt(0) > 127).length;
console.log(`wrote ${path.relative(ROOT, out)} (${(fs.statSync(out).size / 1024).toFixed(0)} KB), scenes ${data.scenes.length}, layers ${data.scenes.reduce((a, s) => a + s.layers.length, 0)}, audio ${data.audio.length}, non-ASCII chars ${nonAscii}`);
if (nonAscii) process.exit(1);
