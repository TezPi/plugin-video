// v3 kit: measured reference motion (research/.reanimate/*/spec.md) as tokens, and the references' mechanisms as components.
import React from 'react';
import {Easing, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import logo from './logo.json';

export const FPS = 30;
export const K = {
  light: '#EEF0F4', dark: '#0B0C10', card: '#FFFFFF', cardDark: '#17181E',
  ink: '#111318', grey: '#8A8F98', greyDark: '#8C91A1', line: 'rgba(17,19,24,0.08)',
  brand: '#253F9E', brandHi: '#5C78F0', glow: '#9FB0FF', mint: '#1FBF8F',
};
export const FONT = '"Be Vietnam Pro", sans-serif';
export const abs: React.CSSProperties = {position: 'absolute'};
export const fill: React.CSSProperties = {position: 'absolute', inset: 0};

const bz = (a: number, b: number, c: number, d: number) => Easing.bezier(a, b, c, d);
// ---- measured (motion-transfer analyze) ----
export const M = {
  heroWord: bz(0.114, 0.564, 0.342, 0.938), // R3 hero word, 15 f
  pillShiftX: bz(0.645, 0.312, 0.057, 0.971), // R1 pill shift, 21 f
  pillShiftS: bz(0.601, 0.131, 0.197, 0.871), // R1 pill shrink, 20 f
  caretPan: bz(0.521, 0.233, 0.644, 1.035), // R2 camera following the caret, 59 f
  gridY: bz(0.212, 0.788, 0.835, 0.954), // R3 wall push (down), 25 f
  gridX: bz(0.615, 0.16, 0.22, 0.85), // R3 wall drift (across), 52 f
  cardOpacity: bz(0.0, 0.314, 0.0, 0.997), // R3 card fade-in, ~30 f
};
export const SP = {
  cardLand: {mass: 1, stiffness: 131, damping: 16}, // R3 card land (Y, scale)
  cardRot: {mass: 1, stiffness: 102, damping: 10.8}, // R3 card land rotation
  floor: {mass: 1, stiffness: 89.6, damping: 21.5}, // R1 floor dolly
  crit: {mass: 1, stiffness: 200, damping: 28.28, overshootClamping: true}, // data, counters
  ui: {mass: 1, stiffness: 400, damping: 28},
  soft: {mass: 1, stiffness: 150, damping: 21}, // gentle settle, ~3 % overshoot
};
// additions (V2 tokens)
export const E = {expo: bz(0.16, 1, 0.3, 1), snappy: bz(0.75, 0, 0.25, 1), exit: bz(0.8, 0, 0.85, 1), sine: bz(0.445, 0.05, 0.55, 0.95),
  smooth: bz(0.65, 0, 0.35, 1), out: bz(0.22, 1, 0.36, 1), whip: bz(0.7, 0, 0.25, 1)};

export const tw = (f: number, s: number, d: number, e: (t: number) => number = E.expo, a = 0, b = 1) =>
  interpolate(f, [s, s + Math.max(1, d)], [a, b], {easing: e, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const sp = (f: number, s: number, cfg: object = SP.cardLand) => spring({frame: f - s, fps: FPS, config: cfg});
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const vr = (seed: string, amp = 1) => (random(seed) * 2 - 1) * amp;
export const gaps = (seed: string, n: number, base = 3) => {
  const o: number[] = [];
  let t = 0;
  for (let i = 0; i < n; i++) {
    o.push(t);
    t += base + Math.floor(random(`${seed}${i}`) * 3);
  }
  return o;
};
export const vn = (n: number, dec = 0) => {
  const [i, d] = Math.abs(n).toFixed(dec).split('.');
  const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '−' : '') + (d ? `${s},${d}` : s);
};

// ---------- grounds ----------
export const Light: React.FC = () => <div style={{...fill, background: `radial-gradient(120% 90% at 50% 35%, #F7F8FA 0%, ${K.light} 60%, #E3E6EC 100%)`}} />;
export const Dark: React.FC<{a?: number}> = ({a = 0}) => (
  <div style={{...fill, background: `radial-gradient(90% 70% at 50% ${-10 + Math.sin(a / 90) * 4}%, #2A2D52 0%, #121320 45%, ${K.dark} 80%)`}} />
);

// ---------- R3 hero words: each word drops in from larger + blurred (measured curve) ----------
export const Hero: React.FC<{text: string; at: number; size?: number; color?: string; accent?: Record<string, string>; weight?: number; seed?: string; out?: number; align?: 'center' | 'left'; lh?: number; gap?: number}> = ({text, at, size = 120, color = K.ink, accent = {}, weight = 700, seed = text, out, align = 'center', lh = 1.22, gap}) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  const g = gaps(seed, words.length, gap ?? 3);
  const o = out === undefined ? 0 : tw(f, out, 10, E.exit);
  return (
    <div style={{fontFamily: FONT, fontSize: size, fontWeight: weight, letterSpacing: '-0.03em', lineHeight: lh, color, textAlign: align, opacity: 1 - o, transform: `scale(${1 - o * 0.12})`, filter: o > 0 ? `blur(${o * 14}px)` : undefined, whiteSpace: 'nowrap'}}>
      {words.map((w, i) => {
        if (w === '/') return <br key={i} />;
        const s = at + g[i];
        const k = tw(f, s, 15, M.heroWord);
        const op = tw(f, s, 11, E.expo);
        const c = accent[w] ?? color;
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.24em', color: c, opacity: op, transform: `scale(${mix(1.45, 1, k)}) translateY(${(1 - k) * -0.12 * size}px)`, filter: k < 0.995 ? `blur(${(1 - k) * 16}px)` : undefined, transformOrigin: '50% 85%'}}>{w}</span>
        );
      })}
    </div>
  );
};
// R3 grey subline: tracks in letter-spaced
export const Sub: React.FC<{text: string; at: number; size?: number; color?: string}> = ({text, at, size = 30, color = K.grey}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 20, E.expo);
  return <div style={{fontFamily: FONT, fontSize: size, fontWeight: 500, color, letterSpacing: `${mix(0.3, 0.01, k)}em`, opacity: k, whiteSpace: 'nowrap', filter: k < 0.99 ? `blur(${(1 - k) * 6}px)` : undefined}}>{text}</div>;
};

// ---------- R3 card land (measured spring) ----------
export const Land: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dir?: 1 | -1; travel?: number}> = ({at, children, style, dir = 1, travel = 386}) => {
  const f = useCurrentFrame();
  const y = sp(f, at, SP.cardLand);
  const r = sp(f, at + 2, SP.cardRot);
  const o = tw(f, at + 1, 30, M.cardOpacity);
  return <div style={{...abs, ...style, opacity: o, transform: `translateY(${(1 - y) * travel}px) rotate(${(1 - r) * 6.4 * dir}deg) scale(${mix(0.86, 1, y)})`, filter: y < 0.6 ? `blur(${(0.6 - y) * 14}px)` : undefined}}>{children}</div>;
};
export const Card: React.FC<{w: number; h: number; dark?: boolean; r?: number; children?: React.ReactNode; style?: React.CSSProperties; pad?: number}> = ({w, h, dark, r = 28, children, style, pad = 0}) => (
  <div style={{width: w, height: h, borderRadius: r, background: dark ? K.cardDark : K.card, boxShadow: dark ? '0 40px 80px -30px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.06)' : '0 40px 80px -40px rgba(20,24,40,0.45), 0 2px 6px rgba(20,24,40,0.06)', overflow: 'hidden', position: 'relative', padding: pad, boxSizing: 'border-box', ...style}}>{children}</div>
);

// Screenshot inside a card, viewed at (cx, cy, zoom); keys eased Symmetric Snappy.
export type V = [number, number, number, number];
export const Screen: React.FC<{src: string; iw: number; ih: number; w: number; h: number; views: V[]; r?: number; children?: React.ReactNode}> = ({src, iw, ih, w, h, views, r = 24, children}) => {
  const f = useCurrentFrame();
  let cur = views[0];
  for (let i = 1; i < views.length; i++) {
    if (f >= views[i - 1][0]) {
      const k = E.snappy(clamp01((f - views[i - 1][0]) / Math.max(1, views[i][0] - views[i - 1][0])));
      cur = [f, mix(views[i - 1][1], views[i][1], k), mix(views[i - 1][2], views[i][2], k), mix(views[i - 1][3], views[i][3], k)];
    }
  }
  const z = cur[3] * (1 + 0.003 * (f / FPS));
  const s = (w / iw) * z;
  const hw = w / (2 * s);
  const hh = h / (2 * s);
  const cx = hw * 2 >= iw ? iw / 2 : Math.min(Math.max(cur[1], hw), iw - hw);
  const cy = hh * 2 >= ih ? ih / 2 : Math.min(Math.max(cur[2], hh), ih - hh);
  return (
    <div style={{width: w, height: h, borderRadius: r, overflow: 'hidden', position: 'relative', background: '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.5), 0 0 0 1px rgba(20,24,40,0.06)'}}>
      <div style={{...abs, left: 0, top: 0, width: iw, height: ih, transform: `translate(${w / 2 - cx * s}px, ${h / 2 - cy * s}px) scale(${s})`, transformOrigin: '0 0'}}>
        <Img src={staticFile(src)} style={{width: iw, height: ih, display: 'block'}} />
        {children}
      </div>
    </div>
  );
};

// ---------- R3 video player card (footage plays inside) ----------
export const Player: React.FC<{src: string; w: number; h: number; startFrom?: number; caption?: string; capAt?: number; progressFrom?: number}> = ({src, w, h, startFrom = 0, caption, capAt = 0, progressFrom = 0.08}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const n = caption ? Math.max(0, Math.min(caption.length, Math.floor((f - capAt) / 1.6))) : 0;
  return (
    <div style={{width: w, height: h, borderRadius: 26, overflow: 'hidden', position: 'relative', background: '#000', boxShadow: '0 50px 90px -40px rgba(0,0,0,0.7)'}}>
      <OffthreadVideo src={staticFile(src)} startFrom={startFrom} muted style={{...fill, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.85) brightness(0.78)'}} />
      <div style={{...fill, background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.65) 100%)'}} />
      {caption && <div style={{...abs, left: 40, right: 40, bottom: 64, fontFamily: FONT, fontWeight: 600, fontSize: 34, color: '#fff', textAlign: 'center', textShadow: '0 2px 12px rgba(0,0,0,0.5)'}}>{caption.slice(0, n)}</div>}
      {/* player chrome: progress line + two control dots (R3 player) */}
      <div style={{...abs, left: 28, right: 28, bottom: 26, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.25)'}}>
        <div style={{height: 5, borderRadius: 3, width: `${(progressFrom + (1 - progressFrom) * clamp01(f / durationInFrames)) * 100}%`, background: '#E5484D'}} />
      </div>
    </div>
  );
};

// ---------- R1 ring pill: icon in a progress ring, counter, label below ----------
export const RingPill: React.FC<{value: number; dec?: number; unit?: string; label?: string; icon: React.ReactNode; at: number; p?: number; dark?: boolean; size?: number; accent?: string; prefix?: string}> = ({value, dec = 0, unit = '', label, icon, at, p = 0.75, dark = true, size = 1, accent}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 18, E.expo); // count ~18 f (R1)
  const appear = sp(f, at - 3, SP.soft);
  const R = 30 * size;
  const L = 2 * Math.PI * R;
  const col = accent ?? (dark ? '#FFFFFF' : K.brand);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 * size, opacity: tw(f, at - 3, 12, E.out), transform: `translateY(${(1 - appear) * 26}px) scale(${mix(0.86, 1, appear)})`, filter: appear < 0.9 ? `blur(${(0.9 - appear) * 10}px)` : undefined}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16 * size, padding: `${12 * size}px ${30 * size}px ${12 * size}px ${12 * size}px`, borderRadius: 999,
        background: dark ? 'rgba(22,23,30,0.92)' : '#fff', border: dark ? '2px solid rgba(255,255,255,0.16)' : '2px solid rgba(37,63,158,0.12)', boxShadow: dark ? `0 0 ${30 * size}px rgba(159,176,255,0.18), inset 0 0 0 1px rgba(255,255,255,0.04)` : '0 20px 40px -24px rgba(20,24,40,0.45)'}}>
        <div style={{position: 'relative', width: R * 2 + 8, height: R * 2 + 8}}>
          <svg width={R * 2 + 8} height={R * 2 + 8} style={{...abs, left: 0, top: 0, filter: dark ? `drop-shadow(0 0 6px ${col}AA)` : undefined}}>
            <circle cx={R + 4} cy={R + 4} r={R} fill="none" stroke={dark ? 'rgba(255,255,255,0.12)' : 'rgba(37,63,158,0.12)'} strokeWidth={5 * size} />
            <circle cx={R + 4} cy={R + 4} r={R} fill="none" stroke={col} strokeWidth={5 * size} strokeLinecap="round" strokeDasharray={`${L * p * k} ${L}`} transform={`rotate(-90 ${R + 4} ${R + 4})`} />
          </svg>
          <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: col}}>{icon}</div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 46 * size, color: dark ? '#fff' : K.ink, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{vn(value * k, dec)}<span style={{fontSize: 26 * size, fontWeight: 600, color: dark ? K.greyDark : K.grey}}>{unit}</span></div>
      </div>
      {label && <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 28 * size, color: dark ? K.greyDark : K.grey, whiteSpace: 'nowrap'}}>{label}</div>}
    </div>
  );
};

// R1 bracket: draws from both ends into a centre stem pointing up
export const BracketUp: React.FC<{w: number; h: number; at: number; color?: string}> = ({w, h, at, color = 'rgba(255,255,255,0.7)'}) => {
  const f = useCurrentFrame();
  const p = tw(f, at, 10, E.expo);
  // two halves, each from its outer end to the stem, so both arms meet at the centre together
  const half = (x0: number, sx: number) => `M${x0} ${h} L${x0} ${h * 0.5} Q${x0} ${h * 0.3} ${x0 + sx * 18} ${h * 0.3} L${w / 2 - sx * 12} ${h * 0.3} Q${w / 2} ${h * 0.3} ${w / 2} 0`;
  return (
    <svg width={w} height={h} style={{overflow: 'visible', display: 'block'}}>
      {[half(0, 1), half(w, -1)].map((d) => <path key={d} d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />)}
    </svg>
  );
};

// R1 pill row: the hero pill starts centred at full size; when the row forms (t1) it shifts to slot 0 and shrinks
// (measured PILL_SHIFT: X over 21 f, scale 1 -> 0.66 over 20 f); siblings appear in their slots at row scale.
export const pillPose = (f: number, i: number, t1: number, n: number, D: number, sRow = 0.66) => {
  const slot = (i - (n - 1) / 2) * D;
  if (i > 0) return {x: slot, s: sRow};
  const kx = M.pillShiftX(clamp01((f - t1) / 21));
  const ks = M.pillShiftS(clamp01((f - t1) / 20));
  return {x: mix(0, slot, kx), s: mix(1, sRow, ks)};
};

// ---------- R2 typed line; camera follows the caret (measured CARET_PAN between key positions) ----------
export const typed = (text: string, f: number, at: number, fpc = 2.3) => text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f - at) / fpc))));
export const Caret: React.FC<{h: number; color?: string; on?: boolean}> = ({h, color = K.brand, on = true}) => {
  const f = useCurrentFrame();
  return <span style={{display: 'inline-block', width: Math.max(4, h * 0.06), height: h, background: color, marginLeft: 6, verticalAlign: '-0.12em', opacity: on ? 1 : Math.floor(f / 8) % 2}} />;
};

// ---------- R2 sparkle wipe (overlay across a cut) ----------
const spark = (r: number) => {
  const q = r * 0.16;
  return `M0 ${-r} C ${q} ${-q} ${q} ${-q} ${r} 0 C ${q} ${q} ${q} ${q} 0 ${r} C ${-q} ${q} ${-q} ${q} ${-r} 0 C ${-q} ${-q} ${-q} ${-q} 0 ${-r} Z`;
};
export const SparkPath = spark;
export const SparkleWipe: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const t = (f - at) / 12; // ~10-12 f sweep (R2)
  if (t < -1 || t > 1.2) return null;
  const k = clamp01((t + 1) / 2.2);
  const stars = [{r: 900, y: 540, d: 0}, {r: 520, y: 260, d: 0.12}, {r: 420, y: 860, d: 0.2}];
  return (
    <svg width={1920} height={1080} style={{...abs, left: 0, top: 0, zIndex: 90, overflow: 'visible'}}>
      <defs>
        <linearGradient id="spw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6E8BFF" /><stop offset="0.55" stopColor="#B9C6FF" /><stop offset="1" stopColor="#EAF0FF" /></linearGradient>
      </defs>
      {stars.map((s, i) => {
        const kk = clamp01((k - s.d) / (1 - s.d));
        const x = mix(-s.r * 1.2, 1920 + s.r * 1.2, E.snappy(kk));
        return <path key={i} d={spark(s.r)} fill="url(#spw)" transform={`translate(${x} ${s.y}) rotate(${kk * 30})`} opacity={kk > 0 && kk < 1 ? 1 : 0} />;
      })}
    </svg>
  );
};

// ---------- R1 pixel mosaic (icon break) ----------
export const MosaicBox: React.FC<{at: number; w: number; h: number; cell?: number; colors?: string[]}> = ({at, w, h, cell = 22, colors = ['#E5484D', '#9FB0FF', '#ffffff', '#3B3F66']}) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0 || t > 12) return null;
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const s = `${r}-${c}`;
    const on = Math.abs(vr(`mo${s}`, 1)) * 10;
    if (t < on || t > on + 4) continue;
    out.push(<div key={s} style={{...abs, left: c * cell, top: r * cell, width: cell - 2, height: cell - 2, background: colors[Math.floor(Math.abs(vr(`mc${s}`, 3.99)))], opacity: 0.85}} />);
  }
  return <div style={{...abs, left: 0, top: 0, width: w, height: h}}>{out}</div>;
};

// ---------- R3 selection box with handles ----------
export const Select: React.FC<{w: number; h: number; at: number; color?: string; bw?: number; hs?: number}> = ({w, h, at, color = '#F5B800', bw = 3, hs: hsz = 12}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 8, E.expo);
  if (f < at) return null;
  const hs = hsz;
  return (
    <div style={{...abs, left: 0, top: 0, width: w, height: h, opacity: k, transform: `scale(${mix(0.94, 1, k)})`}}>
      <div style={{...fill, border: `${bw}px solid ${color}`, borderRadius: 6}} />
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y], i) => <div key={i} style={{...abs, left: x * w - hs / 2, top: y * h - hs / 2, width: hs, height: hs, borderRadius: 999, background: color}} />)}
    </div>
  );
};

// ---------- brand logo (vector pieces from the SVG) ----------
export const LogoMark: React.FC<{w: number; color?: string; ring?: string; words?: number}> = ({w, color = K.brand, ring = '#fff', words = 1}) => (
  <svg width={w} height={(90.93 * w) / 755.25} viewBox="0 0 755.25 90.93" style={{overflow: 'visible', display: 'block'}}>
    <defs><clipPath id={`lw${Math.round(words * 100)}`}><rect x={120} y={-20} width={680 * words} height={140} /></clipPath></defs>
    {logo.polys.map((pts, i) => <polygon key={i} points={pts} fill={color} />)}
    <circle cx={logo.ring.cx} cy={logo.ring.cy} r={logo.ring.r} fill={ring} />
    <circle cx={logo.ring.cx} cy={logo.ring.cy} r={logo.ring.r2} fill={color} />
    <g clipPath={`url(#lw${Math.round(words * 100)})`} transform={`translate(${(1 - words) * -60} 0)`}>{logo.words.map((d, i) => <path key={i} d={d} fill={color} />)}</g>
  </svg>
);

// ---------- glyphs (stroke icons, 24 grid) ----------
export type G = 'doc' | 'wallet' | 'folder' | 'warn' | 'question' | 'user' | 'chip' | 'spark' | 'bars' | 'calendar' | 'box' | 'coin' | 'upload' | 'check' | 'lock' | 'clock' | 'book' | 'chat' | 'pie' | 'shield' | 'layers' | 'flow' | 'cut' | 'search' | 'send';
export const Ico: React.FC<{n: G; s?: number; c?: string; sw?: number}> = ({n, s = 28, c = 'currentColor', sw = 2}) => {
  const p = {fill: 'none', stroke: c, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const g: Record<G, React.ReactNode> = {
    doc: <><path {...p} d="M6 3h8l4 4v14H6z" /><path {...p} d="M14 3v4h4M9 12h6M9 16h6" /></>,
    wallet: <><path {...p} d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3" /><rect {...p} x="4" y="8" width="16" height="11.5" rx="2.5" /><path {...p} d="M16 13.8h.01" /></>,
    folder: <path {...p} d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
    warn: <><path {...p} d="M12 3.5l9.5 16.5h-19z" /><path {...p} d="M12 10v4.5M12 17.4h.01" /></>,
    question: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 16.8h.01" /></>,
    user: <><circle {...p} cx="12" cy="8.5" r="4" /><path {...p} d="M4.5 20c1.2-3.8 4.1-5.5 7.5-5.5s6.3 1.7 7.5 5.5" /></>,
    chip: <><rect {...p} x="6" y="6" width="12" height="12" rx="2" /><path {...p} d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></>,
    spark: <path {...p} d="M12 2.5c.8 4.8 4.7 8.7 9.5 9.5-4.8.8-8.7 4.7-9.5 9.5-.8-4.8-4.7-8.7-9.5-9.5 4.8-.8 8.7-4.7 9.5-9.5z" />,
    bars: <path {...p} d="M5 20V12M10 20V6M15 20v-9M20 20V9" />,
    calendar: <><rect {...p} x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path {...p} d="M3.5 10h17M8 3v4M16 3v4" /></>,
    box: <><path {...p} d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path {...p} d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
    coin: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.6 0-2.6.8-2.6 2 0 2.9 5.4 1.4 5.4 4.2 0 1.2-1.1 2-2.7 2-1.2 0-2.2-.5-2.8-1.3M12 6.5v1.5M12 16.2v1.5" /></>,
    upload: <path {...p} d="M12 16V4M7 9l5-5 5 5M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />,
    check: <path {...p} d="M5 12.5l4.5 4.5L19 7.5" />,
    lock: <><rect {...p} x="5" y="10.5" width="14" height="10" rx="2.5" /><path {...p} d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.2" /></>,
    clock: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M12 7.5V12l3 2" /></>,
    book: <path {...p} d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13" />,
    chat: <><path {...p} d="M4 5h16v11H10l-4 3.5V16H4z" /><path {...p} d="M8 9.5h8M8 12.5h5" /></>,
    pie: <><path {...p} d="M12 3a9 9 0 1 0 9 9h-9z" /><path {...p} d="M15 3.5A9 9 0 0 1 20.5 9H15z" /></>,
    shield: <><path {...p} d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" /><path {...p} d="M8.8 12.2l2.2 2.2 4.4-4.6" /></>,
    layers: <><path {...p} d="M12 3.5l9 4.5-9 4.5-9-4.5z" /><path {...p} d="M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" /></>,
    flow: <><path {...p} d="M3 15c3-6 6-6 9-1s6 5 9-1" /></>,
    cut: <path {...p} d="M5 19L19 5M14 19l5-5M5 5l5 5" />,
    search: <><circle {...p} cx="10.5" cy="10.5" r="6" /><path {...p} d="M15 15l5 5" /></>,
    send: <path {...p} d="M4 12l16-7-6 16-3-7z" />,
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" style={{display: 'block', overflow: 'visible'}}>{g[n]}</svg>;
};

// Mint "resolved" pill / grey status chip (R3 Yes pill)
export const Chip: React.FC<{text: string; tone?: 'mint' | 'grey' | 'brand' | 'warn'; size?: number; icon?: G}> = ({text, tone = 'grey', size = 26, icon}) => {
  const bg = tone === 'mint' ? '#D8F5EA' : tone === 'brand' ? '#E3E8FB' : tone === 'warn' ? '#FDEBD3' : '#ECEEF2';
  const fg = tone === 'mint' ? '#0F8A63' : tone === 'brand' ? K.brand : tone === 'warn' ? '#A85C00' : '#5B6070';
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.3, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 999, background: bg, color: fg, fontFamily: FONT, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap'}}>
      {icon && <Ico n={icon} s={size * 0.95} c={fg} sw={2.4} />}{text}
    </span>
  );
};

// ================= v3.1 additions: footage grounds, title variants, soft entrances, 3D icons =================

// Footage as the ground (user's media instead of flat white). dark: dimmed under light UI; frost: heavy blur, light;
// full: the shot itself with a gradient for type. Slowed (0.6x) so a 6 s proxy covers a scene and reads calmer.
export const Bg: React.FC<{src: string; mode: 'dark' | 'frost' | 'full'; rate?: number; from?: number; pos?: string; dim?: number}> = ({src, mode, rate = 0.6, from = 0, pos = '50% 50%', dim = 1}) => {
  const f = useCurrentFrame();
  const st: React.CSSProperties = {...fill, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos};
  const media = src.endsWith('.jpg') ? <Img src={staticFile(src)} style={st} /> : <OffthreadVideo src={staticFile(src)} startFrom={from} playbackRate={rate} muted style={st} />;
  const filt = mode === 'dark' ? `brightness(${0.5 - 0.12 * dim}) saturate(0.8)` : mode === 'frost' ? 'blur(34px) saturate(0.7) brightness(1.06)' : 'brightness(0.8) saturate(0.92)';
  const over = mode === 'dark'
    ? 'radial-gradient(90% 80% at 50% 45%, rgba(14,16,28,0.25) 0%, rgba(11,12,18,0.72) 100%)'
    : mode === 'frost'
      ? 'radial-gradient(85% 75% at 50% 45%, rgba(246,247,250,0.72) 0%, rgba(232,235,241,0.6) 100%)'
      : 'linear-gradient(180deg, rgba(8,9,14,0.45) 0%, rgba(8,9,14,0) 32%, rgba(8,9,14,0) 52%, rgba(8,9,14,0.72) 100%)';
  // the scale grows with the slide, so the picture always covers the frame however long the scene is
  return (
    <div style={{...fill, overflow: 'hidden', background: mode === 'frost' ? K.light : K.dark}}>
      <div style={{...fill, filter: filt, transform: `scale(${mode === 'frost' ? 1.2 : 1.06 + 0.0003 * f}) translateX(${mode === 'frost' ? 0 : -0.25 * f}px)`}}>{media}</div>
      <div style={{...fill, background: over}} />
    </div>
  );
};

// 3D icon from the user's library (assets/icon3d), with a slow float
export const Icon3D: React.FC<{n: string; s: number; at?: number; float?: boolean}> = ({n, s, at = 0, float = true}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SP.soft);
  return (
    <Img src={staticFile(`icon3d/${n}.png`)} style={{width: s, height: s, objectFit: 'contain', display: 'block', opacity: tw(f, at, 10, E.out),
      transform: `translateY(${(1 - k) * 40 + (float ? Math.sin((f - at) / 22) * 6 : 0)}px) scale(${mix(0.6, 1, k)}) rotate(${(1 - k) * -14}deg)`, filter: 'drop-shadow(0 24px 30px rgba(10,14,40,0.35))'}} />
  );
};

// Soft entrance: rises a little out of blur on a gentle spring (no pop)
export const Pop: React.FC<{at: number; children: React.ReactNode; y?: number; style?: React.CSSProperties}> = ({at, children, y = 28, style}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SP.soft);
  return <div style={{...style, opacity: tw(f, at, 12, E.out), transform: `${style?.transform ?? ''} translateY(${(1 - k) * y}px) scale(${mix(0.94, 1, k)})`, filter: k < 0.92 ? `blur(${(0.92 - k) * 12}px)` : undefined}}>{children}</div>;
};

type TT = {text: string; at: number; size?: number; color?: string; accent?: Record<string, string>; weight?: number; align?: 'center' | 'left'};
const wordStyle = (size: number, weight: number, color: string, align: string): React.CSSProperties => ({fontFamily: FONT, fontSize: size, fontWeight: weight, letterSpacing: '-0.025em', lineHeight: 1.24, color, textAlign: align as 'left', whiteSpace: 'nowrap'});

// Words rise out of a mask line, 3 f apart, with a small settle rotation
export const Rise: React.FC<TT> = ({text, at, size = 88, color = K.ink, accent = {}, weight = 700, align = 'center'}) => {
  const f = useCurrentFrame();
  return (
    <div style={wordStyle(size, weight, color, align)}>
      {text.split(' ').map((w, i) => {
        if (w === '/') return <br key={i} />;
        const k = tw(f, at + i * 3, 20, E.out);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingTop: '0.34em', marginTop: '-0.34em', paddingBottom: '0.14em', marginBottom: '-0.14em', marginRight: '0.24em'}}>
            <span style={{display: 'inline-block', color: accent[w] ?? color, transform: `translateY(${(1 - k) * 115}%) rotate(${(1 - k) * 6}deg)`, transformOrigin: '0% 100%'}}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

// Characters cascade in (1 f apart) out of blur
export const Cascade: React.FC<TT> = ({text, at, size = 88, color = K.ink, accent = {}, weight = 700, align = 'center'}) => {
  const f = useCurrentFrame();
  let n = 0;
  return (
    <div style={wordStyle(size, weight, color, align)}>
      {text.split(' ').map((w, i) => (
        <span key={i} style={{display: 'inline-block', marginRight: '0.24em', color: accent[w] ?? color}}>
          {Array.from(w).map((ch, j) => {
            const k = tw(f, at + n++ * 0.9, 16, E.out);
            return <span key={j} style={{display: 'inline-block', opacity: k, transform: `translateY(${(1 - k) * 0.4}em)`, filter: k < 0.97 ? `blur(${(1 - k) * 9}px)` : undefined}}>{ch}</span>;
          })}
        </span>
      ))}
    </div>
  );
};

// The line tracks in from wide letter-spacing out of blur
export const Track: React.FC<TT> = ({text, at, size = 84, color = K.ink, accent = {}, weight = 700, align = 'center'}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 28, E.out);
  return (
    <div style={{...wordStyle(size, weight, color, align), letterSpacing: `${mix(0.42, -0.025, k)}em`, opacity: tw(f, at, 14, E.out), filter: k < 0.98 ? `blur(${(1 - k) * 12}px)` : undefined}}>
      {text.split(' ').map((w, i) => <span key={i} style={{color: accent[w] ?? color}}>{w}{i < text.split(' ').length - 1 ? ' ' : ''}</span>)}
    </div>
  );
};

// Soft-edged wipe left to right with a small slide
export const Wipe: React.FC<TT> = ({text, at, size = 88, color = K.ink, accent = {}, weight = 700, align = 'center'}) => {
  const f = useCurrentFrame();
  const p = tw(f, at, 24, E.smooth);
  const x = mix(-25, 125, p);
  const m = `linear-gradient(90deg, #000 ${x - 25}%, transparent ${x}%)`;
  return (
    <div style={{...wordStyle(size, weight, color, align), WebkitMaskImage: m, maskImage: m, transform: `translateX(${(1 - tw(f, at, 28, E.out)) * -40}px)`}}>
      {text.split(' ').map((w, i) => <span key={i} style={{color: accent[w] ?? color}}>{w}{i < text.split(' ').length - 1 ? ' ' : ''}</span>)}
    </div>
  );
};

// Digits scramble and resolve into the words, left to right ("a report that is all numbers")
export const Scramble: React.FC<TT> = ({text, at, size = 96, color = '#fff', weight = 700}) => {
  const f = useCurrentFrame();
  return (
    <div style={{...wordStyle(size, weight, color, 'left'), fontVariantNumeric: 'tabular-nums'}}>
      {Array.from(text).map((ch, i) => {
        const show = at + i * 0.6;
        const done = at + 8 + i * 1.3;
        if (f < show) return <span key={i} style={{opacity: 0}}>{ch}</span>;
        if (f >= done || ch === ' ') return <span key={i}>{ch}</span>;
        const d = Math.floor(random(`sc${i}-${Math.floor(f / 2)}`) * 10);
        return <span key={i} style={{color: K.glow, opacity: 0.85}}>{d}</span>;
      })}
    </div>
  );
};

// Three horizontal slices settle from offsets (error / alert beat)
export const Glitch: React.FC<TT> = ({text, at, size = 88, color = '#fff', weight = 700, align = 'left'}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 14, E.out);
  const on = f >= at && (f - at > 6 || (f - at) % 2 === 0);
  const bands: [number, number][] = [[0, 36], [36, 68], [68, 100]];
  return (
    <div style={{position: 'relative', opacity: on ? 1 : 0}}>
      <div style={{...wordStyle(size, weight, color, align), visibility: 'hidden'}}>{text}</div>
      {bands.map(([a, b], i) => (
        <div key={i} style={{...abs, left: 0, top: 0, ...wordStyle(size, weight, color, align), clipPath: `inset(${a}% -5% ${100 - b}% -5%)`, transform: `translateX(${(1 - k) * vr(`gl${i}`, 60)}px)`}}>{text}</div>
      ))}
    </div>
  );
};
