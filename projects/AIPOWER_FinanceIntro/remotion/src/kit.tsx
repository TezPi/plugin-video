// Tokens + primitives. Every curve is a named token (DS-1); arrivals attack-biased, exits accelerate out and are shorter.
import React from 'react';
import {Easing, Img, interpolate, OffthreadVideo, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

// Colour rule (60/30/10): neutral ground (paper or deep brand navy) · brand navy and its tints · ONE accent (cyan),
// spent only on the single thing per frame that matters (AI, the focus mark). Meaning is carried by shape
// (hollow/dashed = unresolved, solid + drawn check = resolved), never by a new hue.
const NAVY = '#253F9E';
const BLUE = '#2F5BEA'; // brand blue, lighter step of the logo hue
const CYAN = '#1EC8F2'; // the one accent
export const C = {
  navy: NAVY, navyHi: '#3553C8', navyDeep: '#14235F', tint: '#DCE3F8', tint2: '#9DB0EC',
  night: '#081236', ink: '#0B1640', text: '#0F1638', sub: '#4E5A85', line: 'rgba(37,63,158,0.14)',
  paper: '#F5F7FC', white: '#FFFFFF',
  blue: BLUE, cyan: CYAN,
  // legacy role names, folded into the two-colour system
  violet: CYAN, magenta: CYAN, coral: CYAN, amber: CYAN, mint: BLUE,
};
export const ACCENT: Record<number, string> = {1: CYAN, 2: CYAN, 3: CYAN, 4: CYAN, 5: CYAN};
const BRANDG = `linear-gradient(100deg, ${NAVY} 0%, ${BLUE} 100%)`;
export const GRAD = {brand: BRANDG, cool: BRANDG, fresh: BRANDG, warm: BRANDG};
// text/glyph colour that stays legible on a fill
export const onColor = (c: string) => (c === CYAN ? NAVY : '#FFFFFF');
export const FONT = '"Be Vietnam Pro", sans-serif';

const bz = (a: number, b: number, c: number, d: number) => Easing.bezier(a, b, c, d);
export const E = {
  expo: bz(0.16, 1, 0.3, 1), // EXPO_OUT_PREMIUM: default arrival
  punchy: bz(0.15, 0, 0.15, 1), // Explosive Out 15/85: hero reveals, trim draws
  snappy: bz(0.75, 0, 0.25, 1), // Symmetric Snappy 75/75: UI morphs, camera moves (rest at both ends)
  heavy: bz(0.9, 0, 0.1, 1), // Heavy Snap 90/90: beat hits, whips
  exit: bz(0.8, 0, 0.85, 1), // Slow Build 80/15: exits, impact
  circ: bz(0.114, 0.564, 0.342, 0.938), // measured hero-word arrival (R3)
  sine: bz(0.445, 0.05, 0.55, 0.95), // ambient drift only
  arcX: bz(0.47, 0, 0.745, 0.715), // NATURAL_QUARTER_ARC x
  arcY: bz(0.39, 0.575, 0.565, 1), // NATURAL_QUARTER_ARC y
  m3: bz(0.05, 0.7, 0.1, 1), // M3 emphasized decel: camera settle
};
export const SPR = {
  card: {mass: 1, stiffness: 300, damping: 24}, // SAAS_CARD
  crit: {mass: 1, stiffness: 200, damping: 28.28, overshootClamping: true}, // data, opacity
  pop: {mass: 1, stiffness: 250, damping: 14}, // stickers, the ring node
  heavy: {mass: 2, stiffness: 90, damping: 24}, // HEAVY_CINEMATIC: big planes
  snappy: {mass: 1, stiffness: 400, damping: 28},
  ios: {mass: 1, stiffness: 280, damping: 27.4},
};

export const tw = (f: number, s: number, d: number, e = E.expo, a = 0, b = 1) =>
  interpolate(f, [s, s + Math.max(1, d)], [a, b], {easing: e, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const sp = (f: number, s: number, cfg: object = SPR.card) => spring({frame: f - s, fps: FPS, config: cfg});
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// VAR-: seeded variance so a render stays a pure function of time.
export const vr = (seed: string | number, amp = 1) => (random(seed) * 2 - 1) * amp;
export const stag = (seed: string, i: number) => (i === 0 ? 0 : 2 + Math.floor(random(`${seed}-${i}`) * 3)); // 2-4 f (DS-2)
export const cum = (seed: string, n: number) => {
  const out: number[] = [];
  let t = 0;
  for (let i = 0; i < n; i++) {
    t += stag(seed, i);
    out.push(t);
  }
  return out;
};

export const abs: React.CSSProperties = {position: 'absolute'};
export const fill: React.CSSProperties = {position: 'absolute', inset: 0};

// ---------- Worlds ----------
// Dark: navy-black, two accent glows that drift (absolute time, so they never jump on a cut), floor grid, vignette.
export const DarkWorld: React.FC<{a: number; accent?: string; floor?: boolean}> = ({a, accent = C.cyan, floor = true}) => {
  const t = a / FPS;
  return (
    <div style={{...fill, background: `radial-gradient(120% 90% at 50% 40%, #1A2C78 0%, ${C.night} 72%)`, overflow: 'hidden'}}>
      <div style={{...abs, width: 1300, height: 1300, left: 900 + Math.sin(t * 0.21) * 160, top: -420 + Math.cos(t * 0.17) * 90, background: `radial-gradient(circle, ${accent}26 0%, ${accent}00 62%)`}} />
      <div style={{...abs, width: 1100, height: 1100, left: -380 + Math.cos(t * 0.19) * 120, top: 380 + Math.sin(t * 0.23) * 70, background: `radial-gradient(circle, ${C.blue}40 0%, ${C.blue}00 62%)`}} />
      {floor && (
        <div style={{...abs, left: -600, right: -600, top: 560, height: 900, transform: 'perspective(900px) rotateX(68deg)', transformOrigin: '50% 0%',
          backgroundImage: `linear-gradient(rgba(150,175,255,0.12) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(150,175,255,0.12) 1.5px, transparent 1.5px)`,
          backgroundSize: '90px 90px', backgroundPosition: `0px ${(t * 30) % 90}px`, maskImage: 'linear-gradient(transparent, black 30%, transparent 95%)'}} />
      )}
      <div style={{...fill, background: 'radial-gradient(130% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)'}} />
    </div>
  );
};

// Bright: paper with pastel glass blobs (the product's own nd-* dashboards use this light), slow drift.
export const BrightWorld: React.FC<{a: number; tone?: 'cool' | 'warm' | 'fresh'}> = ({a, tone = 'cool'}) => {
  const t = a / FPS;
  const set = [C.blue, C.navy, C.cyan]; // tone kept for call sites; one family everywhere
  return (
    <div style={{...fill, background: C.paper, overflow: 'hidden'}}>
      <div style={{...abs, width: 1400, height: 1400, left: -420 + Math.sin(t * 0.15) * 140, top: -620 + Math.cos(t * 0.12) * 80, background: `radial-gradient(circle, ${set[0]}1C 0%, ${set[0]}00 60%)`}} />
      <div style={{...abs, width: 1300, height: 1300, left: 1000 + Math.cos(t * 0.13) * 160, top: -300 + Math.sin(t * 0.17) * 100, background: `radial-gradient(circle, ${set[1]}14 0%, ${set[1]}00 60%)`}} />
      <div style={{...abs, width: 1200, height: 1200, left: 300 + Math.sin(t * 0.11) * 200, top: 420 + Math.cos(t * 0.14) * 90, background: `radial-gradient(circle, ${set[2]}12 0%, ${set[2]}00 60%)`}} />
      <div style={{...fill, backgroundImage: 'radial-gradient(rgba(37,63,158,0.10) 1.6px, transparent 1.7px)', backgroundSize: '36px 36px', maskImage: 'radial-gradient(70% 60% at 50% 50%, transparent 40%, black 100%)'}} />
    </div>
  );
};

// Footage with a grade and a slow camera push (DS-3 Z drift, ≤ 2 %/shot... here a readable but motivated push on footage).
export const Footage: React.FC<{src: string; grade?: 'dark' | 'mid' | 'bright'; push?: [number, number]; tint?: string; startFrom?: number; origin?: string; pan?: [number, number]}> = ({src, grade = 'dark', push = [1.04, 1.12], tint, startFrom = 0, origin = '50% 50%', pan = [0, 0]}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const k = interpolate(f, [0, durationInFrames], [0, 1], {extrapolateRight: 'clamp'});
  const s = mix(push[0], push[1], E.sine(k));
  const filter = grade === 'dark' ? 'saturate(0.5) contrast(1.1) brightness(0.62)' : grade === 'mid' ? 'saturate(0.55) contrast(1.06) brightness(0.88)' : 'saturate(0.6) contrast(1.04) brightness(1.02)';
  const duo = grade === 'dark' ? 0.92 : grade === 'mid' ? 0.75 : 0.55;
  return (
    <div style={{...fill, overflow: 'hidden', background: '#000'}}>
      <OffthreadVideo src={staticFile(src)} startFrom={startFrom} muted style={{...fill, width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${mix(pan[0], pan[1], k)}px) scale(${s})`, transformOrigin: origin, filter}} />
      <div style={{...fill, background: C.navy, mixBlendMode: 'color', opacity: duo}} />
      {tint && <div style={{...fill, background: `linear-gradient(115deg, ${C.night}E0 0%, ${C.night}80 45%, ${C.night}20 100%)`}} />}
      {grade === 'dark' && <div style={{...fill, background: 'radial-gradient(120% 95% at 50% 45%, transparent 45%, rgba(0,0,0,0.72) 100%)'}} />}
    </div>
  );
};

export const Photo: React.FC<{src: string; push?: [number, number]; pan?: [number, number]; filter?: string}> = ({src, push = [1.04, 1.12], pan = [0, -40], filter = 'saturate(1.1) brightness(0.6)'}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const k = E.sine(clamp01(f / durationInFrames));
  return (
    <div style={{...fill, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{...fill, width: '100%', height: '100%', objectFit: 'cover', transform: `translateX(${mix(pan[0], pan[1], k)}px) scale(${mix(push[0], push[1], k)})`, filter}} />
      <div style={{...fill, background: C.navy, mixBlendMode: 'color', opacity: 0.9}} />
      <div style={{...fill, background: 'radial-gradient(120% 95% at 50% 45%, transparent 40%, rgba(0,0,0,0.7) 100%)'}} />
    </div>
  );
};

// ---------- Screenshot card ----------
// View keys: [frame, cx, cy, zoom] in image pixels; zoom 1 = image width fits the card. Between keys: Symmetric Snappy (rests at both ends).
export type View = [number, number, number, number];
export const viewAt = (f: number, views: View[]) => {
  if (f <= views[0][0]) return views[0];
  for (let i = 1; i < views.length; i++) {
    const [f0, x0, y0, z0] = views[i - 1];
    const [f1, x1, y1, z1] = views[i];
    if (f <= f1) {
      const k = E.snappy(clamp01((f - f0) / Math.max(1, f1 - f0)));
      return [f, mix(x0, x1, k), mix(y0, y1, k), mix(z0, z1, k)] as View;
    }
  }
  return views[views.length - 1];
};

export const Shot: React.FC<{src: string; iw: number; ih: number; w: number; h: number; views: View[]; radius?: number; children?: React.ReactNode; style?: React.CSSProperties; dim?: number}> = ({src, iw, ih, w, h, views, radius = 22, children, style, dim = 0}) => {
  const f = useCurrentFrame();
  const [, vx0, vy0, z0] = viewAt(f, views);
  // DS-3: continuous camera Z drift, 0.4 %/s, under the threshold of a readable move, so no card ever sits dead
  let z = z0;
  let vx = vx0;
  let vy = vy0;
  // Follow focus: while a selection box is live, ease the camera (Symmetric Snappy) so the box sits inside the card
  // with a margin; zoom out if the box is wider/taller than the view. Released when the box exits.
  const boxes = React.Children.toArray(children)
    .filter((c): c is React.ReactElement<SelBoxProps> => React.isValidElement(c) && c.type === SelBox)
    .map((c) => c.props)
    .sort((p, q) => p.at - q.at);
  const M = 46; // image px around the box: handles + glow + air
  for (const b of boxes) {
    const k = tw(f, b.at - 16, 18, E.snappy) * (b.until === undefined ? 1 : 1 - tw(f, b.until, 16, E.snappy));
    if (k <= 0) continue;
    const zFit = Math.min(iw / (b.w + 2 * M), (h * iw) / (w * (b.h + 2 * M)));
    const zt = Math.min(z, zFit);
    const visW = iw / zt;
    const visH = (h * iw) / (w * zt);
    const cxt = Math.min(Math.max(vx, b.x + b.w + M - visW / 2), b.x - M + visW / 2);
    const cyt = Math.min(Math.max(vy, b.y + b.h + M - visH / 2), b.y - M + visH / 2);
    vx = mix(vx, cxt, k);
    vy = mix(vy, cyt, k);
    z = mix(z, zt, k);
  }
  // drift applied after framing (the 46 px margin absorbs its <= 2 %), so a framed card never freezes
  z *= 1 + 0.004 * (f / FPS);
  const s = (w / iw) * z;
  // keep the viewport inside the screenshot (centre it when the page is smaller than the card)
  const hw = w / (2 * s);
  const hh = h / (2 * s);
  const cx = hw * 2 >= iw ? iw / 2 : Math.min(Math.max(vx, hw), iw - hw);
  const cy = hh * 2 >= ih ? ih / 2 : Math.min(Math.max(vy, hh), ih - hh);
  const tx = w / 2 - cx * s;
  const ty = h / 2 - cy * s;
  return (
    <div style={{...abs, width: w, height: h, borderRadius: radius, overflow: 'hidden', background: '#fff', boxShadow: '0 40px 90px -30px rgba(16,28,90,0.45), 0 8px 24px -8px rgba(16,28,90,0.18)', border: '1px solid rgba(255,255,255,0.7)', ...style}}>
      <div style={{...abs, left: 0, top: 0, width: iw, height: ih, transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: '0 0'}}>
        <Img src={staticFile(src)} style={{width: iw, height: ih, display: 'block'}} />
        {children}
      </div>
      {dim > 0 && <div style={{...fill, background: `rgba(10,16,50,${dim})`}} />}
    </div>
  );
};

// Selection box with corner handles (R3 M10), in the coordinate space it is placed in.
export type SelBoxProps = {x: number; y: number; w: number; h: number; at: number; until?: number; color?: string; sw?: number; r?: number};
export const SelBox: React.FC<SelBoxProps> = ({x, y, w, h, at, until, color = C.blue, sw = 4, r = 14}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SPR.ios);
  const o = tw(f, at, 6, E.expo) * (until === undefined ? 1 : 1 - tw(f, until, 7, E.exit));
  if (f < at || o <= 0) return null;
  const hs = sw * 3.2;
  const corners = [[0, 0], [1, 0], [0, 1], [1, 1]];
  return (
    <div style={{...abs, left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${mix(1.12, 1, k)})`}}>
      <div style={{...fill, border: `${sw}px solid ${color}`, borderRadius: r, boxShadow: `0 0 0 ${sw * 2}px ${color}22`}} />
      {corners.map(([cx, cy], i) => (
        <div key={i} style={{...abs, width: hs, height: hs, left: cx * w - hs / 2, top: cy * h - hs / 2, background: '#fff', border: `${sw * 0.7}px solid ${color}`, borderRadius: 3}} />
      ))}
    </div>
  );
};

// ---------- Type ----------
type WordsProps = {
  text: string; at: number; size: number; weight?: number; color?: string; mode?: 'drop' | 'rise' | 'blur' | 'track';
  seed?: string; accent?: Record<string, string>; lh?: number; ls?: number; align?: 'left' | 'center' | 'right'; maxW?: number; style?: React.CSSProperties; exitAt?: number; gap?: number;
};
// Words: per-word activation, 2-4 f seeded gaps (no single interval), accent words take a gradient/colour.
export const Words: React.FC<WordsProps> = ({text, at, size, weight = 800, color = C.text, mode = 'drop', seed = text, accent = {}, lh = 1.24, ls = -0.02, align = 'left', maxW, style, exitAt, gap}) => {
  const f = useCurrentFrame();
  const lines = text.split('\n');
  let idx = 0;
  const ex = exitAt !== undefined ? tw(f, exitAt, 9, E.exit) : 0;
  return (
    <div style={{fontFamily: FONT, fontSize: size, fontWeight: weight, lineHeight: lh, letterSpacing: `${ls}em`, color, textAlign: align, maxWidth: maxW, opacity: 1 - ex, transform: `translateY(${-ex * 18}px)`, filter: ex > 0 ? `blur(${ex * 8}px)` : undefined, ...style}}>
      {lines.map((ln, li) => (
        <div key={li} style={{whiteSpace: 'nowrap', overflow: mode === 'rise' ? 'hidden' : 'visible', paddingTop: mode === 'rise' ? size * 0.32 : 0, paddingBottom: mode === 'rise' ? size * 0.22 : 0, marginTop: mode === 'rise' ? -size * 0.32 : 0, marginBottom: mode === 'rise' ? -size * 0.22 : 0}}>
          {ln.split(' ').map((w, wi) => {
            const i = idx++;
            const s = at + (gap !== undefined ? i * gap : cum(seed, i + 1)[i]);
            const acc = accent[w];
            let st: React.CSSProperties = {};
            if (mode === 'drop') {
              const k = tw(f, s, 15, E.circ);
              const o = tw(f, s, 11, E.expo);
              st = {opacity: o, transform: `translateY(${(1 - k) * -size * 0.35}px) scale(${mix(1.45, 1, k)})`, filter: k < 0.999 ? `blur(${(1 - k) * 14}px)` : undefined};
            } else if (mode === 'rise') {
              const k = tw(f, s, 16, E.punchy);
              st = {transform: `translateY(${(1 - k) * 110}%)`, opacity: k > 0 ? 1 : 0};
            } else if (mode === 'blur') {
              const k = tw(f, s, 14, E.expo);
              st = {opacity: k, filter: k < 0.999 ? `blur(${(1 - k) * 18}px)` : undefined, transform: `translateX(${(1 - k) * 24}px)`};
            } else {
              const k = tw(f, s, 18, E.expo);
              st = {opacity: k, letterSpacing: `${mix(0.35, ls, k)}em`, filter: k < 0.999 ? `blur(${(1 - k) * 6}px)` : undefined};
            }
            const accStyle: React.CSSProperties = acc
              ? acc.startsWith('linear') ? {backgroundImage: acc, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', paddingRight: '0.04em'} : {color: acc}
              : {};
            return (
              <span key={wi} style={{display: 'inline-block', marginRight: '0.26em', transformOrigin: '50% 80%', ...st, ...accStyle}}>{w}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// Small caps kicker with a leading bar (rail grammar for the bright world).
export const Kicker: React.FC<{text: string; at: number; color?: string; dark?: boolean}> = ({text, at, color = C.navy, dark}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 14, E.expo);
  const b = tw(f, at, 12, E.punchy);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 22, letterSpacing: '0.16em', color: dark ? 'rgba(255,255,255,0.8)' : C.sub, opacity: k}}>
      <div style={{width: 46 * b, height: 6, borderRadius: 3, background: color}} />
      <span style={{transform: `translateX(${(1 - k) * 16}px)`}}>{text}</span>
    </div>
  );
};

export const TypeOn: React.FC<{text: string; at: number; cpf?: number; size: number; color?: string; caret?: string; weight?: number}> = ({text, at, cpf = 0.5, size, color = C.text, caret = C.blue, weight = 600}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) * cpf)));
  const blink = f - at < text.length / cpf + 2 ? 1 : Math.floor(f / 8) % 2;
  return (
    <span style={{fontFamily: FONT, fontSize: size, fontWeight: weight, color, whiteSpace: 'nowrap'}}>
      {text.slice(0, n)}
      <span style={{display: 'inline-block', width: Math.max(3, size * 0.06), height: size * 1.05, marginLeft: 4, background: caret, verticalAlign: 'middle', opacity: f >= at ? blink : 0, borderRadius: 2}} />
    </span>
  );
};

// ---------- Pills ----------
export const Pill: React.FC<{label: string; at: number; color?: string; icon?: React.ReactNode; dark?: boolean; size?: number; solid?: boolean; litAt?: number; style?: React.CSSProperties; from?: {x?: number; y?: number; r?: number}}> = ({label, at, color = C.blue, icon, dark, size = 30, solid, litAt, style, from = {y: 50, r: 6}}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SPR.card);
  const o = tw(f, at, 8, E.expo);
  const lit = litAt === undefined ? (solid ? 1 : 0) : tw(f, litAt, 10, E.expo);
  const bg = dark ? `rgba(12,20,56,${0.72})` : '#fff';
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.45, padding: `${size * 0.42}px ${size * 0.8}px ${size * 0.42}px ${icon ? size * 0.45 : size * 0.8}px`, borderRadius: 999,
      background: lit > 0 ? `linear-gradient(0deg, ${color}${Math.round(lit * 255).toString(16).padStart(2, '0')}, ${color}${Math.round(lit * 255).toString(16).padStart(2, '0')}), ${bg}` : bg,
      border: `2px solid ${dark ? color + 'AA' : color + '55'}`, boxShadow: dark ? `0 0 0 1px ${color}22, 0 0 28px ${color}44` : '0 18px 40px -18px rgba(16,28,90,0.35)',
      fontFamily: FONT, fontWeight: 700, fontSize: size, color: lit > 0.5 ? onColor(color) : dark ? '#fff' : C.text, whiteSpace: 'nowrap', opacity: o,
      transform: `translate(${(1 - k) * (from.x ?? 0)}px, ${(1 - k) * (from.y ?? 0)}px) rotate(${(1 - k) * (from.r ?? 0)}deg) scale(${mix(0.9, 1, k)})`, filter: k < 0.98 ? `blur(${(1 - k) * 6}px)` : undefined, ...style}}>
      {icon}
      <span>{label}</span>
    </div>
  );
};

// Ring progress (trim path on a circle). Optional ticks (repeater).
// `at`: the ring's centre in the parent's coordinates (the drawing box is larger than 2r: stroke + tick room).
export const Ring: React.FC<{r: number; sw?: number; p: number; color?: string; track?: string; ticks?: number; tickColor?: string; rot?: number; glow?: boolean; grad?: [string, string]; at?: [number, number]}> = ({r, sw = 8, p, color = C.blue, track = 'rgba(37,63,158,0.12)', ticks = 0, tickColor = 'rgba(37,63,158,0.35)', rot = -90, glow, grad, at}) => {
  const L = 2 * Math.PI * r;
  const id = `g${r}${sw}${color.slice(1)}`;
  const S = r * 2 + sw * 4 + 40;
  return (
    <svg width={S} height={S} viewBox={`${-S / 2} ${-S / 2} ${S} ${S}`} style={{overflow: 'visible', display: 'block', ...(at ? {position: 'absolute', left: at[0] - S / 2, top: at[1] - S / 2} : {}), filter: glow ? `drop-shadow(0 0 10px ${color}AA) drop-shadow(0 0 28px ${color}55)` : undefined}}>
      {grad && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={grad[0]} />
            <stop offset="1" stopColor={grad[1]} />
          </linearGradient>
        </defs>
      )}
      {track !== 'none' && <circle r={r} fill="none" stroke={track} strokeWidth={sw} />}
      {Array.from({length: ticks}).map((_, i) => {
        const a = (i / ticks) * Math.PI * 2;
        const on = i / ticks <= p;
        const r0 = r + sw * 1.4;
        const r1 = r + sw * 1.4 + (i % 6 === 0 ? 16 : 9);
        return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={on ? (grad ? grad[1] : color) : tickColor} strokeWidth={i % 6 === 0 ? 3 : 2} strokeLinecap="round" />;
      })}
      <circle r={r} fill="none" stroke={grad ? `url(#${id})` : color} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${L * clamp01(p)} ${L}`} transform={`rotate(${rot})`} />
    </svg>
  );
};
