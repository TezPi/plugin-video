import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import timeline from '../../timeline/timeline.json';
import {at, bezier, isKeys, layerM4, mul4, M4, parseColor, rgba, fmtNum} from './ir';

const TL: any = timeline;
const WEIGHTS: Record<string, number> = {Regular: 400, Medium: 500, SemiBold: 600, Bold: 700, ExtraBold: 800};

// fonts: loaded once before the first frame renders
const fontHandle = delayRender('fonts');
Promise.all(
  Object.keys(WEIGHTS).map((w) => {
    const f = new FontFace('Be Vietnam Pro', `url(${staticFile(`fonts/BeVietnamPro-${w}.ttf`)})`, {weight: String(WEIGHTS[w])});
    return f.load().then((ff) => (document as any).fonts.add(ff));
  }),
).then(() => continueRender(fontHandle));

const css = (m: M4) => `matrix3d(${m.map((v) => v.toFixed(6)).join(',')})`;
// three-band inverse-square glow (AE-5): core, mid, atmosphere
const glowCss = (g: any) => {
  const c = parseColor(g.color);
  const band = (k: number) => `drop-shadow(0 0 ${(g.r * Math.pow(3, k - 1)).toFixed(1)}px ${rgba([c[0], c[1], c[2], Math.min(1, (g.i ?? 0.8) / (k * k))])})`;
  return [1, 2, 3].map(band).join(' ');
};
const shadowCss = (s: any) => {
  const c = parseColor(s.color);
  return `0px ${s.y}px ${s.blur}px ${rgba([c[0], c[1], c[2], s.op / 100])}`;
};

function scaleOf(l: any, f: number): [number, number] {
  const s = at<number>(l.s, f, 100);
  return [at<number>(l.sx, f, s) / 100, at<number>(l.sy, f, s) / 100];
}

// size of the layer's box in its own layer space, and the anchor inside it
function box(l: any, f: number) {
  if (l.type === 'grid') {
    const w = l.cols * l.cw + (l.cols - 1) * l.gx;
    const h = l.rows * l.ch + (l.rows - 1) * l.gy;
    return {w, h, ax: w / 2, ay: h / 2};
  }
  if (l.type === 'ticks') return {w: 0, h: 0, ax: 0, ay: 0};
  if (l.type === 'rect' || l.type === 'ellipse' || l.type === 'image') {
    const w = at<number>(l.w, f, 0);
    const h = at<number>(l.h, f, 0);
    const [px, py] = l.pivot ?? [0.5, 0.5];
    return {w, h, ax: px * w, ay: py * h};
  }
  return {w: 0, h: 0, ax: 0, ay: 0};
}

function matrixOf(l: any, byId: Map<string, any>, f: number, env?: number[]): M4 {
  const {ax, ay} = box(l, f);
  let [sx, sy] = scaleOf(l, f);
  if (l.drive && env) {
    const e = env[Math.max(0, Math.min(env.length - 1, f - (l.drive.lag ?? 0)))] ?? 0;
    sy = (l.drive.base + l.drive.amp * e) / 100;
  }
  const own = layerM4(at<number>(l.x, f, 0), at<number>(l.y, f, 0), at<number>(l.z, f, 0), sx, sy, at<number>(l.rx, f, 0), at<number>(l.ry, f, 0), at<number>(l.rot, f, 0), ax, ay);
  return l.parent ? mul4(matrixOf(byId.get(l.parent), byId, f, env), own) : own;
}
function groupFx(l: any, byId: Map<string, any>, f: number) {
  let op = 1;
  let blur = 0;
  let p = l.parent ? byId.get(l.parent) : null;
  while (p) {
    op *= at<number>(p.gop, f, 100) / 100;
    blur += at<number>(p.gblur, f, 0);
    p = p.parent ? byId.get(p.parent) : null;
  }
  return {op, blur};
}

function trimDash(l: any, f: number) {
  const s = at<number>(l.trimS, f, 0);
  const e = at<number>(l.trimE, f, 100);
  return {s, e, on: l.trimS !== undefined || l.trimE !== undefined};
}

// keyed path: [[frame, "M x,y L ...", ease], ...] with the same vertex count; numbers interpolate on the key's bezier
const NUM = /-?\d+(?:\.\d+)?/g;
function pathAt(d: any, f: number): string {
  if (!Array.isArray(d)) return d;
  if (f <= d[0][0]) return d[0][1];
  for (let i = 0; i < d.length - 1; i++) {
    const [t0, a, e] = d[i];
    const [t1, b] = d[i + 1];
    if (f >= t0 && f < t1) {
      if (e === 'HOLD') return a;
      const p = bezier(e)((f - t0) / (t1 - t0));
      const B = (b as string).match(NUM)!.map(Number);
      let j = 0;
      return (a as string).replace(NUM, (n) => (+n + (B[j++] - +n) * p).toFixed(2));
    }
  }
  return d[d.length - 1][1];
}

function StrokeShape({l, f, d}: {l: any; f: number; d: string}) {
  const st = l.stroke;
  const fill = l.fill ? at<string>(l.fill, f) : 'none';
  const {s, e, on} = trimDash(l, f);
  const id = `m_${l.id}`;
  const common = {strokeLinecap: st?.cap ?? 'butt', strokeLinejoin: st?.join ?? 'miter'} as any;
  if (!st) return <path d={d} fill={fill} />;
  if (on && e - s <= 0.01) return null;
  if (on && st.dash) {
    return (
      <>
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x={-4000} y={-4000} width={8000} height={8000}>
            <path d={d} pathLength={100} fill="none" stroke="#fff" strokeWidth={st.width + 4} strokeDasharray={`${Math.max(0, e - s)} 1000`} strokeDashoffset={-s} {...common} />
          </mask>
        </defs>
        <path d={d} fill={fill} stroke={st.color} strokeWidth={st.width} strokeDasharray={st.dash.join(' ')} mask={`url(#${id})`} {...common} />
      </>
    );
  }
  if (on) {
    if (e - s <= 0.01) return null;
    return <path d={d} pathLength={100} fill={fill} stroke={st.color} strokeWidth={st.width} strokeDasharray={`${e - s} 1000`} strokeDashoffset={-s} {...common} />;
  }
  return <path d={d} fill={fill} stroke={st.color} strokeWidth={st.width} strokeDasharray={st.dash ? st.dash.join(' ') : undefined} {...common} />;
}

function ellipsePath(w: number, h: number) {
  const rx = w / 2, ry = h / 2;
  // start at 12 o'clock after the layer's own -90 rotation = 3 o'clock in shape space, clockwise
  return `M${w},${ry} A${rx},${ry} 0 1,1 0,${ry} A${rx},${ry} 0 1,1 ${w},${ry}`;
}

function TextLayer({l, f}: {l: any; f: number}) {
  const t0 = l.text;
  let t = t0;
  if (t0.count) {
    const c = t0.count;
    const p = Math.min(1, Math.max(0, (f - c.t0) / Math.max(1, c.t1 - c.t0)));
    const v = c.from + (c.to - c.from) * bezier(c.ease)(p);
    t = {...t0, str: (c.prefix ?? '') + fmtNum(v, c.fmt, c.dec ?? 0) + (c.suffix ?? '')};
  }
  const size = t.size;
  const color = at<string>(t.color, f);
  const alignOff = 0;
  const R = l.reveal;
  const style: React.CSSProperties = {
    position: 'absolute',
    left: -alignOff,
    transform: t.align === 'center' ? 'translateX(-50%)' : t.align === 'right' ? 'translateX(-100%)' : undefined,
    top: -size * 1.0,
    fontFamily: 'Be Vietnam Pro',
    fontWeight: WEIGHTS[t.weight],
    fontSize: size,
    lineHeight: `${size * 1.265}px`,
    letterSpacing: `${(t.track ?? 0) / 1000}em`,
    whiteSpace: 'pre',
    color: t.outline ? 'transparent' : color,
    WebkitTextStroke: t.outline ? `${t.outline.width}px ${t.outline.color}` : undefined,
    fontFeatureSettings: '"kern" 1',
  };
  const accentColor = (wi: number) => {
    for (const a of t.accents ?? []) {
      if (wi >= a.from && wi <= a.to) {
        if (a.t === undefined) return a.color;
        const p = bezier([0.75, 0, 0.25, 1])(Math.min(1, Math.max(0, (f - a.t) / 8)));
        const A = parseColor(color), B = parseColor(a.color);
        return rgba([0, 1, 2, 3].map((i) => A[i] + (B[i] - A[i]) * p) as any);
      }
    }
    return undefined;
  };
  const unitStyle = (i: number): React.CSSProperties => {
    if (!R) return {};
    const st = R.starts[Math.min(i, R.starts.length - 1)];
    const p = Math.min(1, Math.max(0, (f - st) / Math.max(1, R.dur)));
    const e = R.ease === 'HOLD' ? (p >= 1 ? 1 : 0) : bezier(R.ease)(p);
    const amt = R.invert ? e : 1 - e;
    const fr = R.from;
    const sc = (100 + ((fr.s ?? 100) - 100) * amt) / 100;
    const op = (100 + ((fr.op ?? 100) - 100) * amt) / 100;
    return {
      display: 'inline-block',
      transform: `translateY(${(fr.y ?? 0) * amt}px) scale(${sc})`,
      transformOrigin: '50% 78%',
      opacity: op,
      filter: (fr.blur ?? 0) * amt > 0.05 ? `blur(${(fr.blur * amt).toFixed(2)}px)` : undefined,
      letterSpacing: fr.track ? `${((t.track ?? 0) + fr.track * amt) / 1000}em` : undefined,
    };
  };
  let content: React.ReactNode;
  const words = t.str.split(' ');
  if (!R || R.unit === 'all') {
    content = <span style={{...unitStyle(0), whiteSpace: 'pre'}}>{words.map((w: string, i: number) => <span key={i} style={{color: accentColor(i)}}>{w + (i < words.length - 1 ? ' ' : '')}</span>)}</span>;
  } else if (R.unit === 'word') {
    content = words.map((w: string, i: number) => (
      <React.Fragment key={i}>
        <span style={{...unitStyle(i), color: accentColor(i)}}>{w}</span>
        {i < words.length - 1 ? ' ' : ''}
      </React.Fragment>
    ));
  } else {
    let wi = 0;
    content = Array.from(t.str as string).map((ch, i) => {
      if (ch === ' ') wi++;
      return (
        <span key={i} style={{...unitStyle(i), color: accentColor(wi), whiteSpace: 'pre'}}>
          {ch}
        </span>
      );
    });
  }
  const inner = <div style={style}>{content}</div>;
  if (t.clip) {
    const c = t.clip;
    return (
      <div style={{position: 'absolute', left: c.x, top: c.y, width: c.w, height: c.h, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: -c.x, top: -c.y}}>{inner}</div>
      </div>
    );
  }
  return inner;
}

function Layer({l, byId, f, env}: {l: any; byId: Map<string, any>; f: number; env?: number[]}) {
  const inF = l.in ?? 0;
  if (f < inF || (l.out !== undefined && f >= l.out)) return null;
  if (l.type === 'null') return null;
  if (l.type === 'adjust') {
    const b = at<number>(l.blur, f, 0);
    return b > 0.05 ? <AbsoluteFill style={{backdropFilter: `blur(${b.toFixed(2)}px)`}} /> : null;
  }
  if (l.type === 'bg') {
    const g = l.glow;
    return <AbsoluteFill style={{background: g ? `radial-gradient(circle at ${g.x}px ${g.y}px, ${g.color} 0px, ${l.fill} ${g.r}px)` : l.fill}} />;
  }
  const gfx = groupFx(l, byId, f);
  const op = (at<number>(l.op, f, 100) / 100) * gfx.op;
  if (op <= 0.001) return null;
  const blur = at<number>(l.blur, f, 0) + gfx.blur;
  const m = matrixOf(l, byId, f, env);
  const {w, h} = box(l, f);
  const filt = [blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '', l.glow ? glowCss(l.glow) : ''].join(' ').trim();
  const wrap: React.CSSProperties = {position: 'absolute', left: 0, top: 0, transformOrigin: '0 0 0', transform: css(m), opacity: op, filter: filt || undefined};
  let el: React.ReactNode = null;
  if (l.type === 'rect' || (l.type === 'ellipse' && !l.stroke)) {
    const r = l.type === 'ellipse' ? '50%' : Math.min(at<number>(l.r, f, 0), w / 2, h / 2);
    const st: React.CSSProperties = {width: w, height: h, borderRadius: r, background: l.fill ? at<string>(l.fill, f) : undefined};
    if (l.stroke) Object.assign(st, {outline: `${l.stroke.width}px solid ${l.stroke.color}`, outlineOffset: -l.stroke.width / 2});
    if (l.shadow) st.boxShadow = shadowCss(l.shadow);
    el = <div style={st} />;
  } else if (l.type === 'ellipse') {
    el = (
      <svg width={w} height={h} style={{overflow: 'visible', display: 'block'}}>
        <StrokeShape l={l} f={f} d={ellipsePath(w, h)} />
      </svg>
    );
  } else if (l.type === 'path') {
    el = (
      <svg width={1} height={1} style={{overflow: 'visible', display: 'block', filter: l.shadow ? `drop-shadow(${shadowCss(l.shadow)})` : undefined}}>
        <StrokeShape l={l} f={f} d={pathAt(l.d, f)} />
      </svg>
    );
  } else if (l.type === 'image') {
    const st: React.CSSProperties = {width: w, height: h, display: 'block', filter: l.shadow ? `drop-shadow(${shadowCss(l.shadow)})` : undefined};
    if (l.mask?.kind === 'slant') {
      const rv = at<number>(l.rv, f, 1);
      const s = h * l.mask.cot;
      const X = -s + rv * (w + s);
      st.clipPath = `polygon(${-s - 10}px -10px, ${X + s}px -10px, ${X}px ${h + 10}px, ${-s - 10}px ${h + 10}px)`;
    }
    el = <Img src={staticFile(`img/${l.src}`)} style={st} />;
  } else if (l.type === 'grid') {
    el = (
      <div style={{width: w, height: h, display: 'grid', gridTemplateColumns: `repeat(${l.cols}, ${l.cw}px)`, gridAutoRows: `${l.ch}px`, columnGap: l.gx, rowGap: l.gy}}>
        {Array.from({length: l.rows * l.cols}, (_, i) => (
          <div key={i} style={{borderRadius: l.r, background: at<string>(l.fill, f)}} />
        ))}
      </div>
    );
  } else if (l.type === 'ticks') {
    const n = l.n;
    const lines = [];
    for (let i = 0; i < n; i++) {
      const a = ((l.a0 + ((l.a1 - l.a0) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
      const sx = Math.sin(a), cy = -Math.cos(a);
      lines.push(<line key={i} x1={sx * l.r} y1={cy * l.r} x2={sx * (l.r + l.len)} y2={cy * (l.r + l.len)} stroke={l.color} strokeWidth={l.w} strokeLinecap="round" />);
    }
    el = <svg width={1} height={1} style={{overflow: 'visible', display: 'block'}}>{lines}</svg>;
  } else if (l.type === 'text') {
    el = <TextLayer l={l} f={f} />;
  }
  if (l.matte) {
    // alpha matte (static rect): clip in this layer's own space. Matte and layer share a parent and neither rotates
    // or scales itself, so the matte box is a translation of the layer's box, measured in the shared parent space
    // (exact under any parent scale, camera push or 3D tilt). Filters render inside the clip, as AE applies effects
    // before the track matte.
    const mt = byId.get(l.matte);
    const b = box(mt, f);
    const lb = box(l, f);
    const dx = at<number>(mt.x, f, 0) - b.ax - (at<number>(l.x, f, 0) - lb.ax);
    const dy = at<number>(mt.y, f, 0) - b.ay - (at<number>(l.y, f, 0) - lb.ay);
    const r = Math.min(at<number>(mt.r, f, 0), b.w / 2, b.h / 2);
    const {filter, ...outer} = wrap;
    return (
      <div style={{...outer, width: 1, height: 1, overflow: 'visible'}}>
        <div style={{position: 'absolute', left: dx, top: dy, width: b.w, height: b.h, borderRadius: r, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: -dx, top: -dy, filter}}>{el}</div>
        </div>
      </div>
    );
  }
  return <div style={wrap}>{el}</div>;
}

function Scene({scene}: {scene: any}) {
  const f = useCurrentFrame();
  const byId = React.useMemo(() => new Map<string, any>(scene.layers.map((l: any) => [l.id, l])), [scene]);
  return (
    <AbsoluteFill style={{overflow: 'hidden', perspective: `${scene.persp ?? 2400}px`, perspectiveOrigin: '960px 540px'}}>
      {scene.layers.map((l: any) => (
        <Layer key={l.id} l={l} byId={byId} f={f} env={scene.env} />
      ))}
    </AbsoluteFill>
  );
}

const dbToVol = (db: number) => Math.pow(10, db / 20);

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const fo = TL.fadeOut;
  const fade = f >= fo.start ? bezier([0.8, 0, 0.85, 1])(Math.min(1, (f - fo.start) / fo.dur)) : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {TL.scenes.map((s: any) => (
        <Sequence key={s.id} from={s.start} durationInFrames={s.dur} name={s.name}>
          <Scene scene={s} />
        </Sequence>
      ))}
      {TL.audio.map((a: any) => {
        const vol = dbToVol(a.db + (a.role === 'vo' ? 0 : 0));
        if (a.role === 'bed') {
          return (
            <Audio
              key={a.id}
              src={staticFile(a.file)}
              loop
              volume={(fr) => vol * Math.min(1, fr / a.fadeIn, (TL.meta.duration - fr) / a.fadeOut)}
            />
          );
        }
        return (
          <Sequence key={a.id} from={a.start} durationInFrames={a.dur ? Math.round(a.dur * 30) : undefined} name={a.id}>
            <Audio src={staticFile(a.file)} volume={vol} />
          </Sequence>
        );
      })}
      <AbsoluteFill style={{background: fo.color ?? '#000', opacity: fade}} />
    </AbsoluteFill>
  );
};
