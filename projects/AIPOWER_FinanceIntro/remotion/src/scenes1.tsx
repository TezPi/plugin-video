// Hook, pain list, brand, problem card template, problems 01-02 and their answers.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {abs, ACCENT, BrightWorld, C, clamp01, DarkWorld, E, fill, FONT, Footage, FPS, GRAD, Kicker, mix, Photo, Pill, Ring, SelBox, Shot, sp, SPR, tw, TypeOn, vr, Words} from './kit';
import {Bracket, Check, Cursor, Dot, Floaters, Glyph, GlyphName, Label, Logo, Sparkle, Tile} from './shapes';

export type Row = {from: number; to: number; speechEnd: number; pauses: [number, number][]};
export type SP = {r: Record<number, Row>; r0: Record<number, Row>; a0: number; dur: number};

// Crop marks + thin HUD frame for the dark world.
const CropMarks: React.FC<{at: number; color?: string}> = ({at, color = 'rgba(255,255,255,0.55)'}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 18, E.punchy);
  const L = 44 * k;
  const m = 56;
  const st = (x: number, y: number, sx: number, sy: number) => (
    <svg key={`${x}${y}`} style={{...abs, left: x, top: y, overflow: 'visible'}} width={1} height={1}>
      <path d={`M0 ${sy * L} L0 0 L${sx * L} 0`} stroke={color} strokeWidth={3} fill="none" />
    </svg>
  );
  return <>{[st(m, m, 1, 1), st(1920 - m, m, -1, 1), st(m, 1080 - m, 1, -1), st(1920 - m, 1080 - m, -1, -1)]}</>;
};

// ============ S01 Hook (row 1) ============
export const S01: React.FC<SP> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[1].from;
  const ex = r[1].to - 10;
  const qRing = tw(f, v + 74, 26, E.punchy);
  const heroK = tw(f, v + 50, 15, E.circ);
  const exitK = tw(f, ex, 10, E.exit);
  return (
    <AbsoluteFill>
      <Footage src="footage/crypto_desk.mp4" grade="dark" tint={C.violet} push={[1.02, 1.14]} origin="62% 45%" />
      <CropMarks at={2} />
      {/* scan line across the screen while the question builds */}
      <div style={{...abs, left: 0, right: 0, top: mix(120, 980, (f % 75) / 75), height: 2, background: `linear-gradient(90deg, transparent, ${C.cyan}88, transparent)`, opacity: 0.5}} />
      <div style={{...fill, opacity: 1 - exitK, transform: `scale(${1 - exitK * 0.06})`, filter: exitK > 0 ? `blur(${exitK * 10}px)` : undefined}}>
        <div style={{...abs, left: 150, top: 262}}>
          <Words text="BẠN ĐÃ THỰC SỰ" at={v + 24} size={76} weight={700} color="#fff" mode="drop" seed="hook1" />
        </div>
        <div style={{...abs, left: 134, top: 372}}>
          <div style={{position: 'relative', display: 'inline-block'}}>
            <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 236, lineHeight: 1, letterSpacing: '-0.035em', color: C.cyan, padding: '10px 18px 24px 8px',
              opacity: tw(f, v + 50, 10, E.expo), transform: `translateY(${(1 - heroK) * -60}px) scale(${mix(1.45, 1, heroK)})`, transformOrigin: '30% 80%', filter: heroK < 0.999 ? `blur(${(1 - heroK) * 16}px)` : undefined}}>LÀM CHỦ</div>
            <SelBox x={-8} y={8} w={1150} h={250} at={v + 62} color={C.cyan} sw={4} r={10} />
          </div>
        </div>
        <div style={{...abs, left: 150, top: 640, display: 'flex', alignItems: 'center', gap: 26}}>
          <Words text="TÀI CHÍNH" at={v + 68} size={128} weight={800} color="#fff" mode="drop" seed="hook3" />
          <div style={{position: 'relative', width: 150, height: 150, marginLeft: -30}}>
            <div style={{...abs, left: -40, top: -40}}><Ring r={72} sw={6} p={qRing} color="#ffffff" track="none" /></div>
            <div style={{...abs, left: 0, top: -2, width: 150, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 128, lineHeight: '150px', color: '#fff', opacity: tw(f, v + 78, 10, E.expo), transform: `scale(${mix(1.6, 1, sp(f, v + 78, SPR.pop))})`}}>?</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ S02 Pain list (rows 2-3) ============
const PAIN: {label: string; icon: GlyphName; color: string; at: (r: Record<number, Row>) => number; rest: [number, number, number]; size: number}[] = [
  {label: 'Báo cáo khó hiểu', icon: 'doc', color: C.magenta, at: (r) => r[2].from + 1, rest: [170, 250, -3], size: 50},
  {label: 'Thiếu dòng tiền', icon: 'wallet', color: C.amber, at: (r) => r[2].from + 32, rest: [800, 450, 2.5], size: 50},
  {label: 'Thất lạc chứng từ', icon: 'folder', color: C.violet, at: (r) => r[2].from + 83, rest: [300, 660, -1.5], size: 50},
  {label: 'Rủi ro thuế', icon: 'warn', color: C.coral, at: (r) => r[3].from + 2, rest: [820, 420, -2], size: 62},
  {label: 'Thiếu cơ sở ra quyết định', icon: 'question', color: C.amber, at: (r) => r[3].from + 24, rest: [600, 640, 1.5], size: 62},
];
export const S02: React.FC<SP> = ({r}) => {
  const f = useCurrentFrame();
  const r3 = r[3].from;
  const end = r[3].to;
  const pack = tw(f, r3 - 2, 16, E.snappy);
  const suck = tw(f, end - 16, 16, E.exit);
  const latest = PAIN.reduce((m, p, i) => (f >= p.at(r) ? i : m), -1);
  return (
    <AbsoluteFill>
      {f < r3 ? <Photo src="img/desk_papers.jpg" push={[1.06, 1.14]} pan={[0, -60]} filter="saturate(1.05) brightness(0.55) contrast(1.05)" /> : <Footage src="footage/market_screens.mp4" grade="dark" tint={C.coral} push={[1.06, 1.16]} />}
      <div style={{...fill, background: `linear-gradient(90deg, ${C.night}C0 0%, ${C.night}40 70%, transparent 100%)`}} />
      <CropMarks at={0} />
      {PAIN.map((p, i) => {
        const at = p.at(r);
        if (f < at - 2) return null;
        let [x, y, rot] = p.rest;
        let s = 1;
        if (i < 3) {
          x = mix(x, 120, pack);
          y = mix(y, 150 + i * 92, pack);
          rot = mix(rot, 0, pack);
          s = mix(1, 0.6, pack);
        }
        // instability: small seeded flicker on the problems while they are unresolved (VAR-pain, hold keys)
        const jit = f > at + 14 && f % 9 === i ? vr(`pj${i}${Math.floor(f / 9)}`, 3) : 0;
        const cx = 940;
        const cy = 520;
        const kx = E.arcX(suck);
        const ky = E.arcY(suck);
        x = mix(x, cx - 120, kx);
        y = mix(y, cy - 30, ky);
        s *= mix(1, 0.15, suck);
        return (
          <div key={i} style={{...abs, left: x + jit, top: y, transform: `rotate(${rot}deg) scale(${s})`, transformOrigin: '0 50%', opacity: 1 - suck * 0.9}}>
            <Pill label={p.label} at={at} color={i === latest ? C.cyan : C.tint2} dark size={p.size} icon={<Dot name={p.icon} color={i === latest ? C.cyan : C.navyHi} size={p.size * 1.35} />} from={{y: 70, r: 10 * (i % 2 ? 1 : -1)}} />
          </div>
        );
      })}
      {/* pressure: a counter-less ring closes around the centre as the list grows */}
      <div style={{...abs, left: 1380, top: 170, opacity: 0.9 * (1 - suck)}}>
        <Ring r={150} sw={4} p={tw(f, 0, end - 20, E.sine) * 0.92} color="rgba(255,255,255,0.7)" track="rgba(255,255,255,0.08)" ticks={48} tickColor="rgba(255,255,255,0.15)" />
      </div>
    </AbsoluteFill>
  );
};

// ============ S04 Brand (row 4) ============
const ORBIT: {name: GlyphName; a: string; b: string}[] = [
  {name: 'doc', a: '#3553C8', b: C.navy}, {name: 'bars', a: '#3553C8', b: C.navy}, {name: 'pie', a: '#3553C8', b: C.navy}, {name: 'spark', a: '#7FE3FA', b: C.cyan},
  {name: 'shield', a: '#3553C8', b: C.navy}, {name: 'chat', a: '#3553C8', b: C.navy}, {name: 'calc', a: '#3553C8', b: C.navy}, {name: 'coin', a: '#3553C8', b: C.navy},
];
export const S04: React.FC<SP> = ({r, r0, a0}) => {
  const f = useCurrentFrame();
  const v = r[4].from;
  const v0 = r0[4].from; // VO words
  const a = f + a0;
  const end = r[4].to;
  const burst = tw(f, v + 26, 22, E.expo);
  const lift = tw(f, v + 44, 22, E.snappy);
  const out = tw(f, end - 4, 14, E.exit) * 0.35;
  const pills = [
    {label: 'Chuyên gia', at: v0 + 107, color: C.navy, icon: 'user' as GlyphName},
    {label: 'Công nghệ', at: v0 + 77, color: C.navy, icon: 'layers' as GlyphName},
    {label: 'AI', at: v0 + 63, color: C.cyan, icon: 'spark' as GlyphName},
  ];
  const logoY = mix(430, 330, lift);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="brand" n={10} />
      {/* orbit ring guide */}
      <div style={{...abs, left: 960 - 820, top: logoY + 66 - 235, width: 1640, height: 470, borderRadius: '50%', border: `2px dashed ${C.navy}22`, opacity: burst * (1 - out), transform: `scale(${mix(0.4, 1, burst)})`}} />
      {ORBIT.map((t, i) => {
        const th = (i / ORBIT.length) * Math.PI * 2 + (a / FPS) * 0.22;
        const depth = Math.sin(th);
        if (depth >= 0) return null;
        return <OrbitTile key={i} t={t} th={th} burst={burst} out={out} cy={logoY + 66} i={i} />;
      })}
      <div style={{...abs, left: 960 - 560, top: logoY, transform: `scale(${1 - out * 0.3})`, opacity: 1 - out}}>
        <Logo w={1120} at={v} color={C.navy} />
      </div>
      {ORBIT.map((t, i) => {
        const th = (i / ORBIT.length) * Math.PI * 2 + (a / FPS) * 0.22;
        if (Math.sin(th) < 0) return null;
        return <OrbitTile key={i} t={t} th={th} burst={burst} out={out} cy={logoY + 66} i={i} />;
      })}
      <div style={{...abs, left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: 1 - out}}>
        {pills.map((p, i) => (
          <React.Fragment key={p.label}>
            {i > 0 && <div style={{width: 46, height: 5, borderRadius: 3, background: C.navy, opacity: tw(f, v + 44 + i * 3, 10, E.expo) * 0.5}} />}
            <Pill label={p.label} at={v + 40 + i * 3} litAt={p.at} color={p.color} size={44} icon={<Dot name={p.icon} color={tw(f, p.at, 8) > 0.5 ? (p.color === C.cyan ? C.navy : '#ffffff33') : p.color} size={58} />} from={{y: 40, r: 0}} />
          </React.Fragment>
        ))}
      </div>
      {/* the AI pill gets one sparkle burst when it lights (motivated by the word) */}
      {[0, 1, 2].map((k) => {
        const s = tw(f, v0 + 63 + k * 3, 18, E.expo);
        return s > 0 && s < 1 ? <Sparkle key={k} r={22 - k * 5} a={C.violet} b={C.cyan} style={{left: 1290 + k * 60, top: 770 - k * 40 - s * 50, opacity: 1 - s, transform: `scale(${s})`}} /> : null;
      })}
    </AbsoluteFill>
  );
};
const OrbitTile: React.FC<{t: {name: GlyphName; a: string; b: string}; th: number; burst: number; out: number; cy: number; i: number}> = ({t, th, burst, out, cy, i}) => {
  const depth = Math.sin(th);
  const rx = 820 * mix(0.2, 1, burst) * (1 + out * 0.8);
  const ry = 235 * mix(0.2, 1, burst) * (1 + out * 0.8);
  const x = 960 + Math.cos(th) * rx;
  const y = cy + depth * ry;
  const s = mix(0.72, 1.12, (depth + 1) / 2) * mix(0.3, 1, burst);
  const size = 120;
  return <Tile name={t.name} a={t.a} b={t.b} size={size} style={{left: x - size / 2, top: y - size / 2, transform: `scale(${s}) rotate(${vr(`ot${i}`, 10)}deg)`, opacity: burst * (1 - out), filter: depth < -0.3 ? `blur(${(-depth - 0.3) * 6}px)` : undefined}} />;
};

// ============ Problem card template (rows 5, 10, 15, 21, 27) ============
export const ProblemCard: React.FC<SP & {n: number; row: number; lines: string[]; footage?: string; motif: React.ReactNode; tintPush?: [number, number]}> = ({r, a0, n, row, lines, footage, motif, tintPush = [1.04, 1.13]}) => {
  const f = useCurrentFrame();
  const v = r[row].from;
  const acc = ACCENT[n];
  const draw = tw(f, v - 4, 26, E.punchy);
  const fillK = tw(f, v + 18, 14, E.expo);
  const t0 = v + 22;
  const bar = tw(f, t0 + 10, 18, E.punchy);
  const num = String(n).padStart(2, '0');
  return (
    <AbsoluteFill>
      {footage ? <Footage src={footage} grade="dark" tint={acc} push={tintPush} /> : <DarkWorld a={f + a0} accent={acc} />}
      <div style={{...fill, background: `linear-gradient(90deg, ${C.night}EE 0%, ${C.night}B0 45%, ${C.night}30 100%)`}} />
      <CropMarks at={v - 6} color={`${acc}AA`} />
      <svg width={760} height={330} style={{...abs, left: 96, top: 150, overflow: 'visible', filter: `drop-shadow(0 0 18px ${acc}66)`}}>
        <text x={0} y={290} fontFamily={FONT} fontWeight={800} fontSize={330} letterSpacing={-12} fill={acc} fillOpacity={0.16 * fillK} stroke={acc} strokeWidth={3.5} strokeDasharray={1400} strokeDashoffset={1400 * (1 - draw)}>{num}</text>
        <circle cx={430 + (n === 1 ? -40 : 0)} cy={278} r={16 * sp(f, v + 16, SPR.pop)} fill={acc} />
      </svg>
      <div style={{...abs, left: 120, top: 520}}>
        <Words text={lines.join('\n')} at={t0} size={lines.length > 1 ? 88 : 104} weight={800} color="#fff" mode="rise" seed={`pc${n}`} lh={1.04} />
        <div style={{height: 10, width: 260 * bar, marginTop: 26, borderRadius: 5, background: `linear-gradient(90deg, ${acc}, ${acc}00)`}} />
      </div>
      <div style={{...abs, left: 0, top: 0, width: 1920, height: 1080}}>{motif}</div>
    </AbsoluteFill>
  );
};

// Motif 01: the report is all numbers (digit rain, decorative glyphs, not data).
export const MotifDigits: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const cols = 9;
  return (
    <div style={{...abs, left: 1160, top: 140, width: 640, height: 800, overflow: 'hidden', maskImage: 'linear-gradient(transparent, black 18%, black 75%, transparent)', opacity: tw(f, at, 16, E.expo)}}>
      {Array.from({length: cols}).map((_, c) => {
        const speed = 2.2 + Math.abs(vr(`ds${c}`, 2.4));
        const off = (f - at) * speed + vr(`do${c}`, 300);
        return (
          <div key={c} style={{...abs, left: c * 72, top: (off % 160) - 160, fontFamily: FONT, fontWeight: 700, fontSize: 40, lineHeight: '52px', color: C.cyan, fontVariantNumeric: 'tabular-nums'}}>
            {Array.from({length: 20}).map((__, k) => {
              const digit = Math.floor(Math.abs(vr(`dd${c}-${k}-${Math.floor((f - at) / 6)}`, 9.99)));
              const hi = (k + c) % 7 === 0;
              return <div key={k} style={{opacity: hi ? 1 : 0.28 + 0.4 * Math.abs(vr(`dq${c}${k}`, 1)), color: hi ? '#fff' : C.cyan, textShadow: hi ? `0 0 14px ${C.cyan}` : undefined}}>{digit}</div>;
            })}
          </div>
        );
      })}
      <div style={{...abs, left: 230, top: 300, opacity: tw(f, at + 30, 10, E.expo)}}>
        <Dot name="question" color={C.cyan} size={150} ring />
      </div>
    </div>
  );
};

// Motif 02: profit on the books, the cash drains (liquid in a coin).
export const MotifDrain: React.FC<{at: number; okAt: number; noAt: number}> = ({at, okAt, noAt}) => {
  const f = useCurrentFrame();
  const lvl = mix(0.82, 0.12, tw(f, okAt + 6, 60, E.snappy));
  const R = 190;
  const wave = (ph: number) => {
    const y = 2 * R * (1 - lvl);
    let d = `M0 ${y}`;
    for (let x = 0; x <= 2 * R; x += 12) d += ` L${x} ${y + Math.sin(x / 34 + (f + ph) / 6) * 9}`;
    return d + ` L${2 * R} ${2 * R} L0 ${2 * R} Z`;
  };
  return (
    <div style={{...abs, left: 1240, top: 200, opacity: tw(f, at, 14, E.expo)}}>
      <svg width={2 * R} height={2 * R} style={{overflow: 'visible', filter: `drop-shadow(0 0 24px ${C.amber}55)`}}>
        <defs><clipPath id="coin"><circle cx={R} cy={R} r={R - 10} /></clipPath></defs>
        <circle cx={R} cy={R} r={R} fill="none" stroke={C.amber} strokeWidth={6} />
        <g clipPath="url(#coin)">
          <path d={wave(0)} fill={C.amber} opacity={0.35} />
          <path d={wave(9)} fill={C.amber} opacity={0.6} />
        </g>
      </svg>
      <div style={{...abs, left: -40, top: 2 * R + 40, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Pill label="Báo lãi" at={okAt} color={C.mint} dark size={36} icon={<Dot name="check" color={C.mint} size={48} />} />
        <Pill label="Không có tiền" at={noAt} color={C.coral} dark size={36} icon={<Dot name="x" color={C.coral} size={48} />} />
      </div>
    </div>
  );
};

// ============ Section 1 answers (rows 6-9): text left, product right ============
const ND01 = {src: 'shots/nd-01-tong-quan.jpg', iw: 1440, ih: 2755};
export const S06: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v6 = r[6].from;
  const v7 = r[7].from;
  const v8 = r[8].from;
  const a = f + a0;
  // the 360 ring sweeps a full turn while the VO names it
  const ring = tw(f, v6 + 4, 40, E.punchy);
  const card = sp(f, v6 + 2, SPR.heavy);
  const swap = tw(f, v8 - 6, 12, E.exit);
  const numK = tw(f, v6 + 66, 8, E.expo);
  const roll = tw(f, v6 + 100, 10, E.snappy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} />
      <Floaters a={a} seed="s1" n={8} />
      <div style={{...abs, left: 120, top: 150}}><Kicker text="01 · BÁO CÁO KHÓ HIỂU" at={v6 + 6} color={C.cyan} /></div>
      {/* left column: row 6 then row 7 title */}
      {f < v7 ? (
        <>
          <div style={{...abs, left: 120, top: 210}}>
            <Words text={'NHẬN ĐỊNH\nTÀI CHÍNH'} at={v6 + 8} size={84} mode="drop" seed="s6" exitAt={v7 - 8} />
          </div>
          <div style={{...abs, left: 120, top: 420, width: 330, height: 330, opacity: 1 - tw(f, v7 - 8, 8, E.exit)}}>
            <div style={{...abs, left: -21, top: -21}}><Ring r={140} sw={12} p={ring} grad={[C.navy, C.cyan]} ticks={72} track="rgba(37,63,158,0.08)" /></div>
            <div style={{...abs, left: 0, top: 0, width: 330, height: 330, display: 'grid', placeItems: 'center'}}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 96, letterSpacing: '-0.03em', backgroundImage: GRAD.cool, WebkitBackgroundClip: 'text', color: 'transparent', transform: `scale(${mix(0.6, 1, sp(f, v6 + 20, SPR.card))})`, opacity: tw(f, v6 + 20, 8)}}>360°</div>
            </div>
          </div>
          {/* numbers -> plain words: a pill rolls from a KPI figure to the headline it means (both from nd-01) */}
          <div style={{...abs, left: 120, top: 800, opacity: numK * (1 - tw(f, v7 - 8, 8, E.exit))}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 30px 18px 18px', borderRadius: 999, background: '#fff', boxShadow: '0 20px 50px -20px rgba(16,28,90,0.4)', border: `2px solid ${C.blue}33`, transform: `scale(${mix(0.9, 1, sp(f, v6 + 66))})`, transformOrigin: '0 50%'}}>
              <Dot name={roll < 0.5 ? 'bars' : 'chat'} color={roll < 0.5 ? C.blue : C.violet} size={54} />
              <div style={{height: 46, overflow: 'hidden', fontFamily: FONT, fontWeight: 700, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>
                <div style={{transform: `translateY(${-roll * 50}%)`}}>
                  <div style={{height: 46, lineHeight: '46px', fontVariantNumeric: 'tabular-nums'}}>1.542,9 triệu · 56,8% · 486,2</div>
                  <div style={{height: 46, lineHeight: '46px'}}>“Lãi tốt và đủ tiền qua Tết”</div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div style={{...abs, left: 120, top: 260}}>
            <Words text={'Đánh giá\nsức khỏe tài chính'} at={v7 + 2} size={70} weight={800} mode="track" seed="s7" accent={{'khỏe': GRAD.fresh}} exitAt={v8 - 8} />
          </div>
          <div style={{...abs, left: 120, top: 500, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-start', opacity: 1 - swap}}>
            <Pill label="Điểm tích cực" at={v7 + 40} color={C.mint} size={38} icon={<Dot name="check" color={C.mint} size={52} />} />
            <Pill label="Vấn đề cần xử lý" at={v7 + 92} color={C.coral} size={38} icon={<Dot name="warn" color={C.coral} size={52} />} />
          </div>
        </>
      )}
      {/* product card: lands from a tilted floor (R1 M1), then the camera walks the page */}
      <div style={{...abs, left: 820, top: 120, width: 1000, height: 840, perspective: 1600, opacity: 1 - swap}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 260}px) rotateX(${(1 - card) * 58}deg) translateX(${-swap * 200}px)`, transformOrigin: '50% 100%'}}>
          <Shot {...ND01} w={1000} h={840} views={[[v6, 720, 600, 1.0], [v6 + 90, 820, 505, 1.2], [v7 - 2, 820, 505, 1.2], [v7 + 16, 500, 730, 2.0], [v8, 500, 740, 2.05]]}>
            <SelBox x={262} y={92} w={1152} h={118} at={v6 + 100} color={C.blue} sw={5} />
            {/* radar: positive and to-fix points (labels are the page's own) */}
            <SelBox x={420} y={595} w={180} h={70} at={v7 + 40} color={C.mint} sw={5} />
            <SelBox x={262} y={775} w={190} h={70} at={v7 + 92} color={C.coral} sw={5} />
          </Shot>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Row 8: three duties spawn (R1 M2) and a bracket ties them to the action list.
export const S08: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[8].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const br = tw(f, v + 22, 14, E.punchy);
  const labels: [string, GlyphName, string][] = [['Việc cần làm', 'check', C.blue], ['Người phụ trách', 'user', C.violet], ['Thời hạn', 'clock', C.amber]];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} />
      <Floaters a={a} seed="s1" n={8} />
      <div style={{...abs, left: 120, top: 150}}><Kicker text="01 · BÁO CÁO KHÓ HIỂU" at={-30} color={C.cyan} /></div>
      <div style={{...abs, left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center', gap: 30}}>
        {labels.map(([l, g, c], i) => (
          <Pill key={l} label={l} at={v + 2 + i * 6} color={c} size={38} icon={<Dot name={g} color={c} size={52} />} from={{x: -60, y: 0, r: 0}} />
        ))}
      </div>
      <div style={{...abs, left: 470, top: 282}}><Bracket w={980} h={60} p={br} color={C.navy} sw={4} /></div>
      <div style={{...abs, left: 260, top: 340, width: 1400, height: 660, transform: `translateX(${(1 - card) * 500}px) scale(${mix(0.94, 1, card)})`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={1400} h={660} views={[[v, 845, 930, 1.25], [v + 60, 845, 950, 1.3]]}>
          <SelBox x={288} y={758} w={556} h={398} at={v + 30} color={C.blue} sw={5} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 9: ask the AI in plain words (R2 M7 typed line, camera follows the field).
export const S09: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[9].from;
  const a = f + a0;
  const card = sp(f, v, SPR.heavy);
  const q = 'Doanh thu tháng trước là bao nhiêu?';
  const typeAt = v + 24;
  const sent = typeAt + q.length * 2 + 6;
  const fly = tw(f, sent, 16, E.expo);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="s9" n={9} />
      <div style={{...abs, left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}>
        <Words text="HỎI AI BẰNG NGÔN NGỮ TỰ NHIÊN" at={v + 2} size={66} mode="blur" seed="s9t" accent={{AI: GRAD.brand}} />
      </div>
      <div style={{...abs, left: 260, top: 210, width: 1400, height: 800, perspective: 1800}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 300}px) rotateX(${(1 - card) * 40}deg)`, transformOrigin: '50% 100%'}}>
          <Shot src="shots/cs-06-hoi-ai.jpg" iw={1440} ih={900} w={1400} h={800} views={[[v, 720, 450, 1.0], [typeAt, 715, 520, 1.45], [sent + 10, 715, 520, 1.45], [sent + 40, 640, 600, 1.35]]}>
            <SelBox x={325} y={690} w={385} h={70} at={sent + 6} color={C.violet} sw={4} />
          </Shot>
        </div>
      </div>
      {/* the typed field floats above the product's own input */}
      <div style={{...abs, left: 330, top: 520, width: 1260, height: 120, borderRadius: 999, background: '#fff', boxShadow: `0 30px 70px -24px ${C.violet}77, 0 0 0 3px ${C.violet}44`, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 22,
        opacity: tw(f, typeAt - 8, 8, E.expo) * (1 - tw(f, sent + 30, 10, E.exit)), transform: `scale(${mix(0.92, 1, sp(f, typeAt - 8))}) translateY(${-fly * 20}px)`}}>
        <Sparkle r={24} a={C.violet} b={C.cyan} style={{position: 'relative'}} />
        <div style={{flex: 1}}><TypeOn text={q} at={typeAt} cpf={0.5} size={46} caret={C.violet} /></div>
        <div style={{width: 74, height: 74, borderRadius: 999, background: GRAD.brand, display: 'grid', placeItems: 'center', transform: `scale(${1 + 0.18 * Math.sin(Math.PI * clamp01((f - sent) / 8))})`}}>
          <Glyph name="upload" size={38} color="#fff" />
        </div>
      </div>
      {[0, 1, 2, 3].map((k) => {
        const s = tw(f, sent + k * 2, 20, E.expo);
        return s > 0 && s < 1 ? <Sparkle key={k} r={26 - k * 4} a={C.violet} b={C.cyan} style={{left: 1520 + k * 50 - s * 40 * k, top: 520 - s * (90 + k * 30), opacity: 1 - s}} /> : null;
      })}
    </AbsoluteFill>
  );
};

// ============ Section 2 answers (rows 11-14): wide product, chart scanned ============
export const S11: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v11 = r[11].from;
  const v12 = r[12].from;
  const a = f + a0;
  const scan = tw(f, v11 + 14, 70, E.snappy);
  const move = tw(f, v12 - 4, 20, E.snappy);
  const card = sp(f, v11, SPR.heavy);
  const W0 = 1560;
  const H0 = 640;
  const w = mix(W0, 980, move);
  const h = mix(H0, 700, move);
  const x = mix(180, 860, move);
  const y = mix(300, 250, move);
  // weekly calendar (row 12): 7 x 5 cells, the week rows light in order
  const weeks = 5;
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="warm" />
      <Floaters a={a} seed="s2" n={8} palette={[C.amber, C.coral, C.blue, C.violet, C.mint]} />
      <div style={{...abs, left: 120, top: 120}}><Kicker text="02 · CÓ LỢI NHUẬN – THIẾU DÒNG TIỀN" at={v11 + 4} color={C.amber} /></div>
      {f < v12 ? (
        <div style={{...abs, left: 120, top: 184}}><Words text="DỰ BÁO DÒNG TIỀN" at={v11 + 4} size={84} mode="rise" seed="s11" accent={{'DÒNG': GRAD.warm, 'TIỀN': GRAD.warm}} exitAt={v12 - 8} /></div>
      ) : (
        <div style={{...abs, left: 120, top: 200}}><Words text={'Kiểm soát khả năng\nthanh toán'} at={v12 + 6} size={70} mode="drop" seed="s12" accent={{'thanh': GRAD.warm, 'toán': GRAD.warm}} /></div>
      )}
      <div style={{...abs, left: x, top: y, width: w, height: h, transform: `translateY(${(1 - card) * 200}px) scale(${mix(0.9, 1, card)})`, opacity: tw(f, v11, 8)}}>
        <Shot src="shots/nd-03-dong-tien.jpg" iw={1440} ih={2042} w={w} h={h} views={[[v11, 840, 690, 1.12], [v12, 830, 690, 1.15], [v12 + 30, 760, 520, 1.0]]}>
          {/* forecast scan: the playhead reveals week by week; the future side waits, desaturated */}
          <div style={{...abs, left: 300 + 960 * scan, top: 540, width: 1130 - 960 * scan, height: 330, background: 'rgba(243,246,255,0.72)', backdropFilter: 'grayscale(1)'}} />
          <div style={{...abs, left: 300 + 960 * scan, top: 520, width: 6, height: 370, borderRadius: 3, background: C.blue, boxShadow: `0 0 18px ${C.blue}`}} />
          <div style={{...abs, left: 300 + 960 * scan - 14, top: 500, width: 34, height: 34, borderRadius: 999, background: C.blue, border: '5px solid #fff', boxShadow: `0 0 0 4px ${C.blue}44`}} />
        </Shot>
      </div>
      {f >= v12 - 4 && (
        <div style={{...abs, left: 140, top: 440, opacity: move}}>
          <div style={{width: 600, padding: 26, borderRadius: 28, background: '#fff', boxShadow: '0 30px 70px -30px rgba(16,28,90,0.45)', transform: `translateY(${(1 - move) * 60}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18}}>
              <Dot name="calendar" color={C.amber} size={52} />
              <Label size={30}>Theo từng tuần</Label>
            </div>
            {Array.from({length: weeks}).map((_, wk) => {
              const on = tw(f, v12 + 16 + wk * 9, 10, E.expo);
              return (
                <div key={wk} style={{display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center'}}>
                  {Array.from({length: 7}).map((__, d) => (
                    <div key={d} style={{width: 60, height: 40, borderRadius: 10, background: on > 0 ? `rgba(47,91,234,${0.14 + 0.42 * on * (d < 5 ? 1 : 0.4)})` : 'rgba(37,63,158,0.07)'}} />
                  ))}
                  <div style={{marginLeft: 6, transform: `scale(${on})`}}><Check p={on} size={40} color="#fff" disc={C.mint} sw={6} /></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Row 13: capital stuck in stock and receivables.
export const S13: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[13].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const lock = tw(f, v + 52, 16, E.punchy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="warm" />
      <Floaters a={a} seed="s2b" n={8} palette={[C.amber, C.coral, C.blue, C.violet, C.mint]} />
      <div style={{...abs, left: 120, top: 120}}><Kicker text="02 · CÓ LỢI NHUẬN – THIẾU DÒNG TIỀN" at={-30} color={C.amber} /></div>
      <div style={{...abs, left: 120, top: 184}}><Words text={'NHẬN DIỆN VỐN\nBỊ Ứ ĐỌNG'} at={v + 2} size={82} mode="drop" seed="s13" accent={{'Ứ': GRAD.warm, 'ĐỌNG': GRAD.warm}} /></div>
      {/* two containers holding cash: stock and receivables */}
      {[['Hàng tồn kho', 'layers', C.navy, 26], ['Công nợ', 'doc', C.navy, 46]].map(([l, g, c, at], i) => {
        const k = sp(f, v + (at as number), SPR.card);
        return (
          <div key={i} style={{...abs, left: 130 + i * 330, top: 480, width: 290, height: 360, borderRadius: 30, background: '#fff', boxShadow: '0 30px 70px -30px rgba(16,28,90,0.4)', transform: `translateY(${(1 - k) * 80}px) rotate(${(1 - k) * (i ? 6 : -6)}deg)`, opacity: tw(f, v + (at as number), 6)}}>
            <div style={{...abs, left: 30, top: 30}}><Dot name={g as GlyphName} color={c as string} size={64} /></div>
            <Label size={30} style={{...abs, left: 30, top: 112}}>{l}</Label>
            {/* coins stacked inside, ringed by a dashed lock line */}
            {[0, 1, 2, 3].map((j) => (
              <div key={j} style={{...abs, left: 60 + (j % 2) * 26, top: 290 - j * 34, width: 150, height: 34, borderRadius: 999, background: `linear-gradient(180deg, #FFFFFF, ${C.tint})`, border: `3px solid ${C.navy}`, opacity: tw(f, v + (at as number) + 8 + j * 3, 6)}} />
            ))}
            <div style={{...abs, left: 36, top: 168, width: 218, height: 168, borderRadius: 22, border: `4px dashed ${C.cyan}`, opacity: lock, transform: `scale(${mix(1.2, 1, lock)})`}} />
            <div style={{...abs, left: 206, top: 150, opacity: lock, transform: `scale(${mix(1.6, 1, lock)})`}}><Dot name="lock" color={C.cyan} size={56} /></div>
          </div>
        );
      })}
      <div style={{...abs, left: 860, top: 150, width: 940, height: 820, transform: `translateX(${(1 - card) * 300}px)`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/nd-04-von-luu-dong.jpg" iw={1440} ih={2260} w={940} h={820} views={[[v, 840, 300, 1.25], [v + 70, 840, 330, 1.35]]}>
          <SelBox x={268} y={238} w={274} h={176} at={v + 30} color={C.coral} sw={5} />
          <SelBox x={268} y={92} w={1148} h={118} at={v + 62} color={C.amber} sw={5} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 14: footage, optimise working capital (a cycle closes, then lifts).
export const S14: React.FC<SP> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[14].from;
  const loop = tw(f, v + 10, 34, E.punchy);
  const panel = sp(f, v + 2, SPR.card);
  return (
    <AbsoluteFill>
      <Footage src="footage/man_calc.mp4" grade="bright" push={[1.04, 1.12]} />
      <div style={{...fill, background: `linear-gradient(0deg, ${C.navy}CC 0%, ${C.navy}00 55%)`}} />
      <div style={{...abs, left: 120, top: 690, padding: '30px 44px 34px', borderRadius: 34, background: 'rgba(255,255,255,0.92)', boxShadow: '0 40px 80px -30px rgba(0,0,30,0.6)', transform: `translateY(${(1 - panel) * 120}px)`, display: 'flex', alignItems: 'center', gap: 34}}>
        <div style={{position: 'relative', width: 150, height: 150}}>
          <div style={{...abs, left: -18, top: -18}}><Ring r={68} sw={12} p={loop * 0.86} grad={[C.navy, C.cyan]} track="rgba(37,63,158,0.08)" rot={-60} /></div>
          {/* arrow head at the end of the cycle */}
          <div style={{...abs, left: 75 + Math.cos(((-60 + 310 * loop) * Math.PI) / 180) * 68 - 14, top: 75 + Math.sin(((-60 + 310 * loop) * Math.PI) / 180) * 68 - 14, width: 28, height: 28, opacity: loop > 0.05 ? 1 : 0, transform: `rotate(${-60 + 310 * loop + 90}deg)`}}>
            <svg width={28} height={28} viewBox="0 0 10 10"><path d="M1 8L5 1L9 8z" fill={C.cyan} /></svg>
          </div>
          <div style={{...abs, left: 45, top: 45}}><Glyph name="coin" size={60} color={C.navy} /></div>
        </div>
        <Words text="Tối ưu vốn lưu động" at={v + 8} size={82} mode="rise" seed="s14" accent={{'vốn': GRAD.fresh, 'lưu': GRAD.fresh, 'động': GRAD.fresh}} />
      </div>
    </AbsoluteFill>
  );
};
