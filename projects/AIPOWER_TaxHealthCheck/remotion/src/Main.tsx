// Preview renderer: plays timeline.json exactly as the AE build script lays it out (AE layer space, AE matrices).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';
import TL from '../../timeline/timeline.json';
import { I4, M4, apply, clamp01, css, easeFn, localMatrix, makeEval, mul } from './ir';

const tl: any = TL;
const val = makeEval(tl.ease);
const ease = (n: string) => easeFn(tl.ease, n);
const COMPS: Record<string, any> = Object.fromEntries(tl.comps.map((c: any) => [c.id, c]));
const PERSP = 2666.67; // AE default camera for a 1920-wide comp (50 mm)
const fam = (k: string) => `BVP-${k}`;

const rgba = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
const firstColor = (L: any, f: number) => { for (const it of L.items || []) { const c = val(it.stroke, f) || val(it.fill, f); if (c) return c; } return L.color || '#FFFFFF'; };

function worldOf(comp: any, f: number) {
  const W = new Map<string, { m: M4; op: number }>();
  for (const L of comp.layers) {
    const par = L.parent ? W.get(L.parent) : undefined;
    const local = localMatrix(L.tf, val, f);
    const m = par ? mul(par.m, local) : local;
    const op = (val(L.tf.opacity, f) / 100) * (L.inheritOpacity && par ? par.op : 1);
    W.set(L.id, { m, op });
  }
  return W;
}

function CompView({ comp, f }: { comp: any; f: number }) {
  const W = worldOf(comp, f);
  const hasMb = comp.layers.some((l: any) => l.mb);
  const W0 = hasMb ? worldOf(comp, f - 0.5) : null;
  const out: React.ReactNode[] = [];
  for (const L of comp.layers) {
    const w = W.get(L.id)!;
    if (f < L.in || f >= L.out || L.type === 'null' || w.op <= 0.002) continue;
    let mb: [number, number] | null = null;
    if (L.mb && W0) { // shutter 180°: blur length = half a frame of travel, expressed in layer space
      const a = w.m, b = W0.get(L.id)!.m;
      const ax = L.tf.anchor;
      const ap = val(ax, f);
      const p1 = apply(a, ap[0], ap[1]), p0 = apply(b, ap[0], ap[1]);
      const vx = p1[0] - p0[0], vy = p1[1] - p0[1];
      if (Math.hypot(vx, vy) > 1.5) {
        const det = a[0] * a[5] - a[1] * a[4] || 1;
        const lx = (a[5] * vx - a[1] * vy) / det, ly = (-a[4] * vx + a[0] * vy) / det;
        mb = [Math.abs(lx) / 2.2, Math.abs(ly) / 2.2];
      }
    }
    out.push(<LayerView key={L.id} L={L} m={w.m} op={w.op} f={f} mb={mb} />);
  }
  return <div style={{ position: 'absolute', left: 0, top: 0, width: comp.w ?? 1920, height: comp.h ?? 1080, overflow: 'hidden', perspective: PERSP, perspectiveOrigin: '50% 50%', background: '#000' }}>{out}</div>;
}

function filters(L: any, f: number, mbId: string | null) {
  const fx = L.fx || {};
  const parts: string[] = [];
  if (mbId) parts.push(`url(#${mbId})`);
  if (fx.blur != null) { const b = val(fx.blur, f); if (b > 0.05) parts.push(`blur(${b / 2}px)`); }
  if (fx.shadow) {
    const s = fx.shadow, r = (s.dir ?? 135) * Math.PI / 180;
    parts.push(`drop-shadow(${(Math.sin(r) * s.dist).toFixed(1)}px ${(-Math.cos(r) * s.dist).toFixed(1)}px ${(s.soft / 2).toFixed(1)}px ${rgba(s.color, s.opacity)})`);
  }
  if (fx.glow) { // AE-5: three bands, radius r·3^(n-1), intensity I/n²
    const c = firstColor(L, f), r0 = fx.glow.radius, I = fx.glow.intensity;
    [1, 2, 3].forEach((n) => parts.push(`drop-shadow(0 0 ${r0 * 3 ** (n - 1) / 2}px ${rgba(c, Math.min(1, I / (n * n)))})`));
  }
  return parts.join(' ') || undefined;
}

function LayerView({ L, m, op, f, mb }: { L: any; m: M4; op: number; f: number; mb: [number, number] | null }) {
  const mbId = mb ? `mb_${L.id}` : null;
  const style: React.CSSProperties = { position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: css(m), opacity: op, filter: filters(L, f, mbId) };
  return (
    <div style={style}>
      {mb ? <svg width={0} height={0} style={{ position: 'absolute' }}><filter id={mbId!} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={`${mb[0].toFixed(2)} ${mb[1].toFixed(2)}`} /></filter></svg> : null}
      {content(L, f)}
    </div>
  );
}

function content(L: any, f: number): React.ReactNode {
  switch (L.type) {
    case 'solid': {
      const r = L.fx?.ramp;
      const bg = r ? `radial-gradient(circle at ${r.start[0]}px ${r.start[1]}px, ${r.startColor} 0px, ${r.endColor} ${Math.hypot(r.end[0] - r.start[0], r.end[1] - r.start[1])}px)` : L.color;
      return <div style={{ width: L.w, height: L.h, background: bg }} />;
    }
    case 'shape': return <ShapeView L={L} f={f} />;
    case 'image': return <ImageView L={L} f={f} />;
    case 'text': return <TextView L={L} f={f} />;
    case 'comp': return <CompView comp={COMPS[L.ref]} f={f - L.start} />;
    default: return null;
  }
}

function ImageView({ L, f }: { L: any; f: number }) {
  const w = L.fx?.wipe;
  let mask: string | undefined;
  if (w) { // AE Linear Wipe, angle 270: completion c hides the right c %
    const fe = w.feather * (L.nw / (L.w || L.nw)), vis = -fe / 2 + (1 - val(w.completion, f) / 100) * (L.nw + fe); // 100 % = fully hidden, as in AE
    mask = `linear-gradient(90deg, #000 ${vis - fe / 2}px, transparent ${vis + fe / 2}px)`;
  }
  return <Img src={staticFile(L.file)} style={{ position: 'absolute', left: 0, top: 0, width: L.nw, height: L.nh, maskImage: mask, WebkitMaskImage: mask }} />;
}

function pathD(it: any) {
  const P = it.pts, inT = it.inT || P.map(() => [0, 0]), outT = it.outT || P.map(() => [0, 0]);
  let d = `M${P[0][0]},${P[0][1]}`;
  const seg = (i: number, j: number) => `C${P[i][0] + outT[i][0]},${P[i][1] + outT[i][1]} ${P[j][0] + inT[j][0]},${P[j][1] + inT[j][1]} ${P[j][0]},${P[j][1]}`;
  for (let i = 0; i < P.length - 1; i++) d += seg(i, i + 1);
  if (it.closed) d += seg(P.length - 1, 0) + 'Z';
  return d;
}

function ShapeView({ L, f }: { L: any; f: number }) {
  return (
    <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {L.items.map((it: any, i: number) => {
        const fill = val(it.fill, f), stroke = val(it.stroke, f), sw = val(it.strokeW, f) || 0;
        const p: any = {
          fill: fill || 'none', fillOpacity: it.fillOpacity != null ? it.fillOpacity / 100 : undefined,
          stroke: stroke && sw ? stroke : 'none', strokeWidth: sw, strokeLinecap: it.cap === 'round' ? 'round' : 'butt', strokeLinejoin: it.join === 'round' ? 'round' : 'miter',
        };
        if (it.dash) p.strokeDasharray = `${it.dash[0]} ${it.dash[1]}`;
        if (it.trim) {
          const s = val(it.trim.s, f), e = val(it.trim.e, f), len = e - s;
          if (len <= 0.05) { p.stroke = 'none'; if (!fill) return null; }
          else { p.pathLength = 100; p.strokeDasharray = `${len} 200`; p.strokeDashoffset = -s; }
        }
        const pos = it.pos || [0, 0];
        if (it.kind === 'rect') {
          const [w, h] = val(it.size, f), r = Math.min(val(it.radius, f) || 0, w / 2, h / 2);
          if (w <= 0 || h <= 0) return null;
          return <rect key={i} x={pos[0] - w / 2} y={pos[1] - h / 2} width={w} height={h} rx={r} ry={r} {...p} />;
        }
        if (it.kind === 'ellipse') {
          const [w, h] = val(it.size, f);
          if (w <= 0 || h <= 0) return null;
          return <ellipse key={i} cx={pos[0]} cy={pos[1]} rx={w / 2} ry={h / 2} {...p} />;
        }
        return <path key={i} d={pathD(it)} {...p} />;
      })}
    </svg>
  );
}

function TextView({ L, f }: { L: any; f: number }) {
  const R = L.reveal, X = L.exit, size = L.size, lead = L.leading;
  const base = (lead - 1.265 * size) / 2 + size; // Be Vietnam Pro: ascent 1.0 em, descent 0.265 em
  const char = R?.unit === 'char';
  let word = -1, ci = 0;
  const unit = (idx: number, w: number) => {
    let tx = 0, ty = 0, bl = 0, o = 1;
    if (R) {
      const s = R.starts[Math.min(idx, R.starts.length - 1)];
      const a = 1 - ease(R.e)(clamp01((f - s) / R.dur));
      tx += R.x * a; ty += R.y * a; bl += R.blur * a; if (R.opacity) o *= 1 - a;
    }
    if (X) {
      const p = ease(X.e)(clamp01((f - X.at) / X.dur));
      tx += X.x * p; ty += X.y * p; bl += X.blur * p; if (X.opacity) o *= 1 - p;
    }
    let color = L.color;
    for (const a of L.accents || []) {
      if (w < a.from || w > a.to) continue;
      const k = a.at == null ? 1 : ease('PRO75')(clamp01((f - a.at) / (a.dur || 6)));
      color = k >= 1 ? a.color : mix(color, a.color, k);
    }
    return { display: 'inline-block', transform: tx || ty ? `translate(${tx}px,${ty}px)` : undefined, filter: bl > 0.05 ? `blur(${bl / 2}px)` : undefined, opacity: o, color } as React.CSSProperties;
  };
  return (
    <>
      {L.str.split('\n').map((line: string, li: number) => {
        const toks = line.split(/( +)/).filter((t: string) => t.length);
        return (
          <div key={li} style={{
            position: 'absolute', left: 0, top: li * lead - base, whiteSpace: 'pre', lineHeight: `${lead}px`, fontFamily: fam(L.font), fontSize: size,
            letterSpacing: `${L.tracking / 1000}em`, color: L.color, transform: L.align === 'center' ? 'translateX(-50%)' : L.align === 'right' ? 'translateX(-100%)' : undefined,
          }}>
            {toks.map((t: string, ti: number) => {
              if (/^ +$/.test(t)) return <span key={ti}>{t}</span>;
              word++;
              if (!char) return <span key={ti} style={unit(R?.unit === 'line' ? li : word, word)}>{t}</span>;
              return <span key={ti}>{[...t].map((ch, k) => <span key={k} style={unit(ci++, word)}>{ch}</span>)}</span>;
            })}
          </div>
        );
      })}
    </>
  );
}
const mix = (a: string, b: string, k: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const c = [16, 8, 0].map((s) => Math.round(((A >> s) & 255) + ((((B >> s) & 255) - ((A >> s) & 255)) * k)));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};

function AudioClip({ a }: { a: any }) {
  const frame = useCurrentFrame();
  const g = Math.pow(10, a.gain / 20);
  const t = frame - a.at;
  let k = 1;
  if (a.fadeIn && t < a.fadeIn) k = Math.max(0, t / a.fadeIn);
  if (a.fadeOut && t > a.dur - a.fadeOut) k = Math.min(k, Math.max(0, (a.dur - t) / a.fadeOut));
  return <Audio src={staticFile(a.file)} from={a.at} durationInFrames={a.dur} trimBefore={a.trimIn || undefined} volume={g * k} />;
}

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(Object.entries(tl.fonts).map(([k, v]: [string, any]) => new FontFace(fam(k), `url(${staticFile(v.file)})`).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(handle)).catch((e) => { console.error(e); continueRender(handle); });
  }, [handle]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <CompView comp={tl.master} f={frame} />
      {tl.audio.map((a: any, i: number) => <AudioClip key={i} a={a} />)}
    </AbsoluteFill>
  );
};
void I4;
