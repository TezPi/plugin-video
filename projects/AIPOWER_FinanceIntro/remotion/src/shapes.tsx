// Shape vocabulary: glyph icons, sparkle, tiles, cursor, check, bracket, logo (vector pieces), transitions.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import logo from './logo.json';
import {abs, C, clamp01, E, fill, FONT, mix, onColor, sp, SPR, tw, vr} from './kit';

// ---------- Glyphs (24-unit grid, stroke style) ----------
export type GlyphName = 'doc' | 'bars' | 'pie' | 'coin' | 'shield' | 'chat' | 'calc' | 'folder' | 'lock' | 'warn' | 'calendar' | 'spark' | 'clock' | 'check' | 'search' | 'user' | 'book' | 'flow' | 'layers' | 'cut' | 'upload' | 'question' | 'wallet' | 'x' | 'scale';
export const Glyph: React.FC<{name: GlyphName; size?: number; color?: string; sw?: number}> = ({name, size = 28, color = '#fff', sw = 2.2}) => {
  const p = {fill: 'none', stroke: color, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const g: Record<GlyphName, React.ReactNode> = {
    doc: <><path {...p} d="M6 3h8l4 4v14H6z" /><path {...p} d="M14 3v4h4M9 12h6M9 16h6" /></>,
    bars: <><path {...p} d="M5 20V12M10 20V6M15 20v-9M20 20V9" /></>,
    pie: <><path {...p} d="M12 3a9 9 0 1 0 9 9h-9z" /><path {...p} d="M15 3.5A9 9 0 0 1 20.5 9H15z" /></>,
    coin: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M14.5 9.2c-.6-.8-1.5-1.2-2.6-1.2-1.6 0-2.6.8-2.6 2 0 2.9 5.4 1.4 5.4 4.2 0 1.2-1.1 2-2.7 2-1.2 0-2.2-.5-2.8-1.3M12 6.5v1.5M12 16.2v1.5" /></>,
    shield: <><path {...p} d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z" /><path {...p} d="M8.8 12.2l2.2 2.2 4.4-4.6" /></>,
    chat: <><path {...p} d="M4 5h16v11H10l-4 3.5V16H4z" /><path {...p} d="M8 9.5h8M8 12.5h5" /></>,
    calc: <><rect {...p} x="5" y="3" width="14" height="18" rx="2.5" /><path {...p} d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" /></>,
    folder: <><path {...p} d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>,
    lock: <><rect {...p} x="5" y="10.5" width="14" height="10" rx="2.5" /><path {...p} d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.2" /></>,
    warn: <><path {...p} d="M12 3.5l9.5 16.5h-19z" /><path {...p} d="M12 10v4.5M12 17.4h.01" /></>,
    calendar: <><rect {...p} x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path {...p} d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" /></>,
    spark: <><path {...p} d="M12 2.5c.8 4.8 4.7 8.7 9.5 9.5-4.8.8-8.7 4.7-9.5 9.5-.8-4.8-4.7-8.7-9.5-9.5 4.8-.8 8.7-4.7 9.5-9.5z" /></>,
    clock: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M12 7.5V12l3 2" /></>,
    check: <><path {...p} d="M5 12.5l4.5 4.5L19 7.5" /></>,
    search: <><circle {...p} cx="10.5" cy="10.5" r="6" /><path {...p} d="M15 15l5 5" /></>,
    user: <><circle {...p} cx="12" cy="8.5" r="4" /><path {...p} d="M4.5 20c1.2-3.8 4.1-5.5 7.5-5.5s6.3 1.7 7.5 5.5" /></>,
    book: <><path {...p} d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13" /></>,
    flow: <><path {...p} d="M3 15c3-6 6-6 9-1s6 5 9-1" /><path {...p} d="M17.5 13.2L21 13l.3 3.5" /></>,
    layers: <><path {...p} d="M12 3.5l9 4.5-9 4.5-9-4.5z" /><path {...p} d="M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" /></>,
    cut: <><path {...p} d="M5 19L19 5M14 19l5-5M5 5l5 5" /></>,
    upload: <><path {...p} d="M12 16V4M7 9l5-5 5 5M4.5 15.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" /></>,
    question: <><circle {...p} cx="12" cy="12" r="8.5" /><path {...p} d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 16.8h.01" /></>,
    wallet: <><path {...p} d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3" /><rect {...p} x="4" y="8" width="16" height="11.5" rx="2.5" /><path {...p} d="M16 13.8h.01" /></>,
    x: <><path {...p} d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></>,
    scale: <><path {...p} d="M12 4v16M5 20h14M6 7h12M6 7l-3 6h6zM18 7l-3 6h6z" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block', overflow: 'visible'}}>{g[name]}</svg>;
};

// Round glyph badge for pills.
export const Dot: React.FC<{name: GlyphName; color: string; size?: number; ring?: boolean}> = ({name, color, size = 44, ring}) => (
  <div style={{width: size, height: size, borderRadius: 999, background: ring ? 'transparent' : color, border: ring ? `2.5px solid ${color}` : undefined, display: 'grid', placeItems: 'center', flex: 'none'}}>
    <Glyph name={name} size={size * 0.56} color={ring ? color : onColor(color)} />
  </div>
);

// Glossy tile (R2 M4 icons, rebuilt as brand-coloured vector tiles).
export const Tile: React.FC<{name: GlyphName; a: string; b: string; size?: number; style?: React.CSSProperties; radius?: number}> = ({name, a, b, size = 110, style, radius}) => (
  <div style={{...abs, width: size, height: size, borderRadius: radius ?? size * 0.28, background: `linear-gradient(145deg, ${a} 0%, ${b} 100%)`, boxShadow: `0 ${size * 0.22}px ${size * 0.45}px -${size * 0.18}px ${b}99, inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -${size * 0.06}px ${size * 0.14}px rgba(0,0,0,0.12)`, display: 'grid', placeItems: 'center', ...style}}>
    <Glyph name={name} size={size * 0.5} color={onColor(b)} sw={2.4} />
  </div>
);

// 4-point sparkle (R2 M6 / "AI" motif).
export const sparklePath = (r: number, pinch = 0.18) => {
  const q = r * pinch;
  return `M0 ${-r} C ${q} ${-q} ${q} ${-q} ${r} 0 C ${q} ${q} ${q} ${q} 0 ${r} C ${-q} ${q} ${-q} ${q} ${-r} 0 C ${-q} ${-q} ${-q} ${-q} 0 ${-r} Z`;
};
export const Sparkle: React.FC<{r: number; a?: string; b?: string; style?: React.CSSProperties; id?: string}> = ({r, a = C.blue, b = C.cyan, style, id = `sp${r}${a.slice(1)}`}) => (
  <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{...abs, overflow: 'visible', ...style}}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <path d={sparklePath(r)} fill={`url(#${id})`} />
  </svg>
);

// Drawn check (trim path).
export const Check: React.FC<{p: number; size?: number; color?: string; sw?: number; disc?: string}> = ({p, size = 60, color = '#fff', sw = 5, disc}) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{display: 'block', overflow: 'visible'}}>
    {disc && <circle cx="30" cy="30" r={29 * clamp01(p * 3)} fill={disc} />}
    <path d="M16 31 L26 41 L45 20" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="44" strokeDashoffset={44 * (1 - clamp01(p * 1.25 - 0.2))} />
  </svg>
);

// Cursor (R2 M5): travels on a quarter arc (separate X/Y curves), press scales 0.85.
export const Cursor: React.FC<{from: [number, number]; to: [number, number]; at: number; dur?: number; clickAt?: number; color?: string}> = ({from, to, at, dur = 22, clickAt, color = C.text}) => {
  const f = useCurrentFrame();
  const k = clamp01((f - at) / dur);
  const x = mix(from[0], to[0], E.arcX(k));
  const y = mix(from[1], to[1], E.arcY(k));
  const o = tw(f, at - 4, 6, E.expo);
  const press = clickAt !== undefined ? 1 - 0.16 * Math.sin(Math.PI * clamp01((f - clickAt) / 7)) : 1;
  const ring = clickAt !== undefined ? clamp01((f - clickAt) / 14) : 0;
  return (
    <div style={{...abs, left: x, top: y, opacity: o, zIndex: 50}}>
      {ring > 0 && ring < 1 && <div style={{...abs, left: -40 * ring, top: -40 * ring, width: 80 * ring, height: 80 * ring, borderRadius: 999, border: `3px solid ${C.blue}`, opacity: 1 - ring}} />}
      <svg width="44" height="52" viewBox="0 0 22 26" style={{transform: `scale(${press})`, transformOrigin: '4px 4px', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.3))'}}>
        <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// Bracket (R1 M2): draws from both ends to a centre stem.
export const Bracket: React.FC<{w: number; h: number; p: number; color?: string; sw?: number; up?: boolean}> = ({w, h, p, color = C.navy, sw = 4, up}) => {
  const d = up ? `M0 ${h} L0 ${h * 0.45} Q0 ${h * 0.25} 20 ${h * 0.25} L${w / 2 - 14} ${h * 0.25} Q${w / 2} ${h * 0.25} ${w / 2} 0 Q${w / 2} ${h * 0.25} ${w / 2 + 14} ${h * 0.25} L${w - 20} ${h * 0.25} Q${w} ${h * 0.25} ${w} ${h * 0.45} L${w} ${h}`
    : `M0 0 L0 ${h * 0.55} Q0 ${h * 0.75} 20 ${h * 0.75} L${w / 2 - 14} ${h * 0.75} Q${w / 2} ${h * 0.75} ${w / 2} ${h} Q${w / 2} ${h * 0.75} ${w / 2 + 14} ${h * 0.75} L${w - 20} ${h * 0.75} Q${w} ${h * 0.75} ${w} ${h * 0.55} L${w} 0`;
  const L = w * 1.2 + h * 2;
  return (
    <svg width={w} height={h} style={{overflow: 'visible', display: 'block'}}>
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${L * p} ${L}`} pathLength={L} />
    </svg>
  );
};

// ---------- Logo (brand SVG, pieces animatable) ----------
// t: 0..1 assembly. Pieces arrive along the mark's own 62.4° diagonal, X leading Y by 1 f (dimensional offset).
export const Logo: React.FC<{w: number; at: number; color?: string; ring?: string; mark?: boolean; words?: boolean; build?: boolean}> = ({w, at, color = C.navy, ring = '#fff', mark = true, words = true, build = true}) => {
  const f = useCurrentFrame();
  const vbW = 755.25;
  const s = w / vbW;
  const dir = [Math.cos((62.4 * Math.PI) / 180), -Math.sin((62.4 * Math.PI) / 180)];
  const wipe = build ? tw(f, at + 14, 22, E.punchy) : 1;
  return (
    <svg width={w} height={90.93 * s} viewBox="0 0 755.25 90.93" style={{overflow: 'visible', display: 'block'}}>
      <defs>
        <clipPath id={`wm${at}`}>
          <polygon points={`120,-20 ${120 + 680 * wipe},-20 ${120 + 680 * wipe - 60},120 60,120`} />
        </clipPath>
      </defs>
      {mark && logo.polys.map((pts, i) => {
        const s0 = at + [0, 3, 5, 2][i];
        const kx = build ? tw(f, s0, 16, E.expo) : 1;
        const ky = build ? tw(f, s0 + 1, 16, E.expo) : 1;
        const o = build ? tw(f, s0, 6, E.expo) : 1;
        const dist = 140 * (i % 2 === 0 ? 1 : -1);
        return <polygon key={i} points={pts} fill={color} opacity={o} transform={`translate(${(1 - kx) * dir[0] * dist} ${(1 - ky) * dir[1] * dist})`} />;
      })}
      {mark && (() => {
        const k = build ? sp(f, at + 10, SPR.pop) : 1;
        return (
          <g transform={`translate(${logo.ring.cx} ${logo.ring.cy}) scale(${k})`}>
            <circle r={logo.ring.r} fill={ring} />
            <circle r={logo.ring.r2} fill={color} />
          </g>
        );
      })()}
      {words && (
        <g clipPath={`url(#wm${at})`}>
          {logo.words.map((d, i) => <path key={i} d={d} fill={color} />)}
        </g>
      )}
    </svg>
  );
};

// ---------- Transitions (drawn by the incoming scene over the outgoing one) ----------
// Blade: the logo's 62.4° slash sweeps, the incoming scene is revealed behind its edge; an accent band leads.
export const bladeClip = (k: number) => {
  const slope = 1080 / Math.tan((62.4 * Math.PI) / 180); // horizontal offset across the frame height
  const x = mix(-slope - 40, 1920 + 40, k);
  return `polygon(0px 0px, ${x + slope}px 0px, ${x}px 1080px, 0px 1080px)`;
};
export const BladeEdge: React.FC<{k: number; color: string}> = ({k, color}) => {
  if (k <= 0 || k >= 1) return null;
  const slope = 1080 / Math.tan((62.4 * Math.PI) / 180);
  const x = mix(-slope - 40, 1920 + 40, k);
  return (
    <svg width={1920} height={1080} style={{...abs, left: 0, top: 0, zIndex: 80}}>
      <polygon points={`${x + slope},0 ${x + slope + 46},0 ${x + 46},1080 ${x},1080`} fill={color} />
      <polygon points={`${x + slope + 64},0 ${x + slope + 76},0 ${x + 76},1080 ${x + 64},1080`} fill="#fff" opacity={0.85} />
    </svg>
  );
};

export const irisClip = (k: number, cx: number, cy: number) => `circle(${mix(0, 2300, k)}px at ${cx}px ${cy}px)`;

// Sparkle iris: the incoming scene opens through a growing 4-point star (AI enters).
export const sparkleClip = (k: number, cx = 960, cy = 540) => {
  const r = mix(0, 3400, k);
  const q = r * 0.2;
  const pts: string[] = [];
  const seg = (ax: number, ay: number, c1x: number, c1y: number, bx: number, by: number) => {
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * c1x + t * t * bx;
      const y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * c1y + t * t * by;
      pts.push(`${(cx + x).toFixed(1)}px ${(cy + y).toFixed(1)}px`);
    }
  };
  seg(0, -r, q, -q, r, 0);
  seg(r, 0, q, q, 0, r);
  seg(0, r, -q, q, -r, 0);
  seg(-r, 0, -q, -q, 0, -r);
  return `polygon(${pts.join(',')})`;
};

// Pixel mosaic (R1 M3): squares switch on in seeded order to cover the cut, then off to reveal; RGB-split colours.
export const Mosaic: React.FC<{at: number; dur?: number; cols?: number; colors?: string[]}> = ({at, dur = 16, cols = 24, colors = [C.navy, C.navyDeep, '#0B1233', '#0B1233', C.blue, C.cyan]}) => {
  const f = useCurrentFrame();
  const t = (f - at) / dur; // -0.5..0.5 around the cut
  if (t < -0.55 || t > 0.6) return null;
  const rows = Math.round((cols * 1080) / 1920);
  const sz = 1920 / cols;
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const seed = r * 97 + c;
      const on = -0.5 + Math.abs(vr(`mo${seed}`, 0.45)) ; // switch-on time
      const off = 0.08 + Math.abs(vr(`mf${seed}`, 0.45));
      const vis = t >= on && t < off;
      if (!vis) continue;
      const col = colors[Math.floor(Math.abs(vr(`mc${seed}`, 1)) * colors.length) % colors.length];
      cells.push(<div key={seed} style={{...abs, left: c * sz, top: r * sz, width: sz + 1, height: sz + 1, background: col}} />);
    }
  }
  return <div style={{...fill, zIndex: 90}}>{cells}</div>;
};

// White-blue flash for an impact cut (2-3 f, never on text being read).
export const Flash: React.FC<{at: number; color?: string; peak?: number}> = ({at, color = '#fff', peak = 0.85}) => {
  const f = useCurrentFrame();
  const o = f < at ? tw(f, at - 3, 3, E.heavy) * peak : (1 - tw(f, at, 8, E.expo)) * peak;
  if (o <= 0.01) return null;
  return <div style={{...fill, background: color, opacity: o, zIndex: 95}} />;
};

// Decorative floating shapes for the bright world (diverse geometry, low weight, parallax by depth).
export const Floaters: React.FC<{a: number; seed: string; n?: number; palette?: string[]; area?: 'edges' | 'all'}> = ({a, seed, n: n0 = 9, palette: _p, area = 'edges'}) => {
  // monochrome geometry: shape variety without colour noise; the light ones carry no fill
  const n = Math.min(n0, 6);
  const palette = area === 'all' ? ['#ffffff'] : [C.navy];
  const kinds = ['ring', 'plus', 'tri', 'dots', 'square', 'semi'];
  return (
    <div style={{...fill, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const z = 0.5 + Math.abs(vr(`${seed}z${i}`, 0.7));
        const side = Math.floor(Math.abs(vr(`${seed}s${i}`, 3.999)));
        const along = Math.abs(vr(`${seed}a${i}`, 1));
        let x = side === 0 ? 30 + along * 40 : side === 1 ? 1840 + along * 40 : 140 + along * 1640;
        let y = side === 2 ? 22 + along * 30 : side === 3 ? 1006 + along * 30 : 140 + along * 800;
        if (area === 'all') { x = 960 + vr(`${seed}x${i}`, 900); y = 540 + vr(`${seed}y${i}`, 470); }
        const t = a / 30;
        x += Math.sin(t * 0.4 * z + i) * 12 * z;
        y += Math.cos(t * 0.33 * z + i * 2) * 10 * z;
        const col = palette[i % palette.length];
        const kind = kinds[Math.floor(Math.abs(vr(`${seed}k${i}`, 1)) * kinds.length) % kinds.length];
        const s = area === 'all' ? 26 + 34 * z : 18 + 14 * z;
        const rot = t * 12 * (i % 2 ? 1 : -1) + i * 30;
        let el: React.ReactNode;
        if (kind === 'ring') el = <div style={{width: s, height: s, borderRadius: 999, border: `${Math.max(3, s * 0.12)}px solid ${col}`}} />;
        else if (kind === 'plus') el = <svg width={s} height={s} viewBox="0 0 10 10"><path d="M5 1v8M1 5h8" stroke={col} strokeWidth="2" strokeLinecap="round" /></svg>;
        else if (kind === 'spark') el = <svg width={s} height={s} viewBox="-10 -10 20 20"><path d={sparklePath(10)} fill={col} /></svg>;
        else if (kind === 'pill') el = <div style={{width: s * 1.6, height: s * 0.55, borderRadius: 999, background: col}} />;
        else if (kind === 'semi') el = <div style={{width: s, height: s / 2, borderRadius: `${s}px ${s}px 0 0`, background: col}} />;
        else if (kind === 'tri') el = <svg width={s} height={s} viewBox="0 0 10 10"><path d="M5 1L9.3 8.6H.7z" fill="none" stroke={col} strokeWidth="1.4" strokeLinejoin="round" /></svg>;
        else if (kind === 'dots') el = <div style={{width: s, height: s, backgroundImage: `radial-gradient(${col} 2.2px, transparent 2.6px)`, backgroundSize: `${s / 3}px ${s / 3}px`}} />;
        else el = <div style={{width: s * 0.8, height: s * 0.8, borderRadius: s * 0.2, border: `${Math.max(3, s * 0.1)}px solid ${col}`}} />;
        return <div key={i} style={{...abs, left: x, top: y, opacity: 0.1 + 0.1 * z, transform: `rotate(${rot}deg)`, filter: z < 0.75 ? 'blur(2px)' : undefined}}>{el}</div>;
      })}
    </div>
  );
};

export const Label: React.FC<{children: React.ReactNode; size?: number; color?: string; weight?: number; style?: React.CSSProperties}> = ({children, size = 26, color = C.text, weight = 700, style}) => (
  <div style={{fontFamily: FONT, fontSize: size, fontWeight: weight, color, whiteSpace: 'nowrap', ...style}}>{children}</div>
);
