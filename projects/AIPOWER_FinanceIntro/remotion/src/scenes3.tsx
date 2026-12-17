// Problem 05, its answers, the process finale, brand claim, CTA.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, BrightWorld, C, clamp01, E, fill, FONT, Footage, FPS, GRAD, Kicker, mix, onColor, Pill, Ring, SelBox, Shot, sp, SPR, tw, vr, Words} from './kit';
import {Check, Cursor, Dot, Floaters, Glyph, GlyphName, Label, Logo, Sparkle, sparklePath, Tile} from './shapes';
import type {SP} from './scenes1';

// Motif 05: an org chart with one empty (dashed) seat.
export const MotifOrg: React.FC<{at: number; seatAt: number}> = ({at, seatAt}) => {
  const f = useCurrentFrame();
  const nodes: [number, number, GlyphName | null][] = [[360, 120, 'user'], [140, 420, 'calc'], [360, 420, null], [580, 420, 'bars']];
  const line = tw(f, at + 8, 20, E.punchy);
  const pulse = 1 + 0.06 * Math.sin((f - seatAt) / 5);
  return (
    <div style={{...abs, left: 1100, top: 180, width: 720, height: 700, opacity: tw(f, at, 10)}}>
      <svg width={720} height={700} style={{...abs, left: 0, top: 0}}>
        {[1, 2, 3].map((i) => {
          const [x, y] = nodes[i];
          const d = `M360 190 L360 290 L${x} 290 L${x} ${y - 70}`;
          return <path key={i} d={d} fill="none" stroke={i === 2 ? C.cyan : 'rgba(255,255,255,0.4)'} strokeWidth={4} strokeDasharray={i === 2 ? '10 10' : '400'} strokeDashoffset={i === 2 ? -(f / 2) : 400 * (1 - line)} />;
        })}
      </svg>
      {nodes.map(([x, y, g], i) => {
        const k = sp(f, at + i * 3, SPR.card);
        return (
          <div key={i} style={{...abs, left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 999, transform: `scale(${(g ? 1 : pulse) * k})`,
            background: g ? 'rgba(255,255,255,0.1)' : 'transparent', border: g ? '3px solid rgba(255,255,255,0.4)' : `4px dashed ${C.cyan}`, display: 'grid', placeItems: 'center', boxShadow: g ? undefined : `0 0 40px ${C.cyan}44`}}>
            {g ? <Glyph name={g} size={64} color="#fff" /> : <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 72, color: C.cyan}}>?</div>}
          </div>
        );
      })}
      <div style={{...abs, left: 160, top: 520, width: 400, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.cyan, opacity: tw(f, seatAt, 12)}}>Giám đốc tài chính</div>
    </div>
  );
};

// ============ Section 5 answers (rows 28-32): cards stacked in depth ============
export const S28: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[28].from;
  const a = f + a0;
  const card = sp(f, v + 4, SPR.heavy);
  const badges: [string, string, string, number][] = [['KTT', 'Kế toán trưởng', C.navyHi, v + 40], ['CFO', 'Chuyên gia CFO', C.blue, v + 78]];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="s5" n={8} palette={[C.mint, C.cyan, C.blue, C.violet]} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="05 · THIẾU NGUỒN LỰC QUẢN TRỊ TÀI CHÍNH" at={v + 4} color={C.mint} /></div>
      <div style={{...abs, left: 120, top: 182}}><Words text={'CHUYÊN GIA\nTÀI CHÍNH\nĐỒNG HÀNH'} at={v + 4} size={64} mode="drop" seed="s28" accent={{'ĐỒNG': GRAD.fresh, 'HÀNH': GRAD.fresh}} /></div>
      {badges.map(([mono, l, c, at], i) => {
        const k = sp(f, at, SPR.pop);
        return (
          <div key={mono} style={{...abs, left: 130, top: 470 + i * 220, display: 'flex', alignItems: 'center', gap: 28, opacity: tw(f, at, 6), transform: `translateX(${(1 - k) * -80}px)`}}>
            <div style={{width: 170, height: 170, borderRadius: 999, background: `linear-gradient(150deg, ${c}, ${C.navy})`, display: 'grid', placeItems: 'center', boxShadow: `0 24px 50px -20px ${c}`, transform: `scale(${k})`}}>
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: '#fff', letterSpacing: '0.02em'}}>{mono}</div>
            </div>
            <div>
              <Label size={40}>{l}</Label>
              <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 10, opacity: tw(f, at + 12, 10)}}>
                <div style={{width: 14, height: 14, borderRadius: 999, background: C.mint, boxShadow: `0 0 0 ${6 + 4 * Math.sin((f - at) / 6)}px ${C.mint}33`}} />
                <Label size={26} weight={600} color={C.sub}>Đồng hành theo nhu cầu</Label>
              </div>
            </div>
          </div>
        );
      })}
      {/* depth stack: two ghost cards behind the live one */}
      <div style={{...abs, left: 860, top: 190, width: 960, height: 720, perspective: 2000}}>
        {[2, 1].map((d) => <div key={d} style={{...abs, inset: 0, borderRadius: 24, background: '#fff', opacity: 0.5 * card, transform: `translateZ(${-d * 120}px) translateY(${-d * 40}px) rotateY(-10deg)`, boxShadow: '0 30px 60px -30px rgba(16,28,90,0.3)'}} />)}
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 300}px) rotateY(${-10 + (1 - card) * -20}deg)`, transformOrigin: '0% 50%'}}>
          <Shot src="shots/cfo-01-tu-van.jpg" iw={1440} ih={900} w={960} h={720} views={[[v, 840, 260, 1.65], [v + 120, 840, 240, 1.75]]}>
            <SelBox x={265} y={95} w={1145} h={290} at={v + 60} color={C.mint} sw={5} />
          </Shot>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Row 29: four disciplines arrive on arcs (R? word arcs), lock into one line over footage.
export const S29: React.FC<SP> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[29].from;
  const items: [string, GlyphName, string, number][] = [['Phân tích kinh doanh', 'bars', C.blue, v + 6], ['Chi phí', 'cut', C.coral, v + 44], ['Dòng tiền', 'flow', C.cyan, v + 72], ['Nguồn vốn', 'layers', C.violet, v + 98]];
  const pos: [number, number][] = [[140, 640], [830, 640], [1150, 640], [1490, 640]];
  return (
    <AbsoluteFill>
      <Footage src="footage/fin_reports.mp4" grade="mid" push={[1.04, 1.12]} />
      <div style={{...fill, background: `linear-gradient(0deg, ${C.navyDeep}F0 0%, ${C.navyDeep}80 45%, ${C.navyDeep}10 100%)`}} />
      <div style={{...abs, left: 140, top: 480}}><Kicker text="05 · THIẾU NGUỒN LỰC QUẢN TRỊ TÀI CHÍNH" at={v} color={C.mint} dark /></div>
      <div style={{...abs, left: 140, top: 640, display: 'flex', alignItems: 'center', gap: 26}}>
        {items.map(([l, g, c, at], i) => {
          const k = clamp01((f - at) / 18);
          return (
            <React.Fragment key={l}>
              {i > 0 && <div style={{width: 14, height: 14, borderRadius: 999, background: '#fff', opacity: tw(f, at + 6, 8) * 0.8}} />}
              <div style={{transform: `translate(${(1 - E.arcX(k)) * 300}px, ${(1 - E.arcY(k)) * 260}px)`, opacity: f < at ? 0 : 1}}>
                <Pill label={l} at={at} color={C.navy} size={38} icon={<Dot name={g} color={C.navy} size={54} />} from={{y: 0, r: 8}} />
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <div style={{...abs, left: 140, top: 790, width: 1640, height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.15)'}}>
        <div style={{height: '100%', width: `${tw(f, v + 6, 110, E.snappy) * 100}%`, borderRadius: 3, background: C.cyan}} />
      </div>
    </AbsoluteFill>
  );
};

// Row 30: AI helps the expert (chat card and data card trade places in depth).
export const S30: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[30].from;
  const a = f + a0;
  const swap = tw(f, v + 56, 22, E.snappy);
  const inK = sp(f, v, SPR.card);
  const cardStyle = (front: number): React.CSSProperties => ({
    transform: `translate(${mix(260, 0, front)}px, ${mix(-70, 0, front)}px) scale(${mix(0.82, 1, front)})`, zIndex: front > 0.5 ? 2 : 1, filter: front < 0.5 ? `brightness(${mix(0.9, 1, front)})` : undefined,
  });
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s5b" n={8} palette={[C.violet, C.cyan, C.blue, C.mint]} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="05 · THIẾU NGUỒN LỰC QUẢN TRỊ TÀI CHÍNH" at={-30} color={C.mint} /></div>
      <div style={{...abs, left: 120, top: 182}}><Words text={'AI HỖ TRỢ\nPHÂN TÍCH'} at={v + 2} size={96} mode="drop" seed="s30" accent={{AI: GRAD.brand}} /></div>
      {/* sparkles orbit the AI word */}
      {[0, 1, 2].map((i) => {
        const th = (f - v) / 14 + (i * Math.PI * 2) / 3;
        return <Sparkle key={i} r={20 - i * 4} a={C.violet} b={C.cyan} style={{left: 200 + Math.cos(th) * 130, top: 210 + Math.sin(th) * 50, opacity: tw(f, v + 10, 10)}} />;
      })}
      <div style={{...abs, left: 700, top: 230, width: 1100, height: 760, transform: `translateY(${(1 - inK) * 200}px)`, opacity: tw(f, v, 6)}}>
        <div style={{...abs, left: 0, top: 60, width: 900, height: 640, ...cardStyle(1 - swap)}}>
          <Shot src="shots/cfo-02-du-an-tro-chuyen.jpg" iw={1440} ih={984} w={900} h={640} views={[[v, 1000, 400, 1.35], [v + 50, 1000, 420, 1.4]]}>
            <SelBox x={890} y={335} w={530} h={65} at={v + 24} color={C.violet} sw={4} r={10} />
          </Shot>
        </div>
        <div style={{...abs, left: 0, top: 60, width: 900, height: 640, ...cardStyle(swap)}}>
          <Shot src="shots/cfo-04-du-an-so-lieu.jpg" iw={1440} ih={2600} w={900} h={640} views={[[v, 900, 600, 1.35], [v + 130, 900, 900, 1.35]]} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Row 31: AI drafts, expert signs (signature drawn as one bezier stroke).
export const S31: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[31].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const sign = tw(f, v + 60, 30, E.snappy);
  const sig = 'M10 70 C 40 10, 60 10, 55 60 S 80 90, 100 40 S 130 10, 140 55 C 150 85, 175 40, 190 50 S 230 70, 260 30';
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="s5c" n={7} palette={[C.mint, C.violet, C.blue]} />
      <div style={{...abs, left: 0, right: 0, top: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
        <Pill label="AI SOẠN" at={v + 2} color={C.cyan} solid size={44} icon={<Dot name="spark" color={C.navy} size={60} />} />
        <div style={{width: 60, height: 6, borderRadius: 3, background: C.navy, opacity: tw(f, v + 30, 8) * 0.5}} />
        <Pill label="CHUYÊN GIA DUYỆT" at={v + 30} litAt={v + 86} color={C.mint} size={44} icon={<Dot name="user" color={C.mint} size={60} />} />
      </div>
      <div style={{...abs, left: 240, top: 230, width: 1000, height: 780, transform: `translateY(${(1 - card) * 300}px) rotate(${(1 - card) * -4}deg)`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/cfo-05-du-an-bai-viet.jpg" iw={1440} ih={3000} w={1000} h={780} views={[[v, 820, 650, 1.35], [v + 100, 820, 1100, 1.35]]} />
      </div>
      {/* sign-off panel */}
      <div style={{...abs, left: 1190, top: 560, width: 560, height: 300, borderRadius: 32, background: '#fff', boxShadow: '0 40px 80px -30px rgba(16,28,90,0.45)', opacity: tw(f, v + 50, 8), transform: `translateY(${(1 - sp(f, v + 50)) * 80}px) rotate(3deg)`}}>
        <svg width={420} height={120} viewBox="0 0 270 100" style={{...abs, left: 70, top: 50, overflow: 'visible'}}>
          <path d={sig} fill="none" stroke={C.navy} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sign} />
        </svg>
        <div style={{...abs, left: 70, right: 70, top: 200, height: 3, background: 'rgba(37,63,158,0.2)'}} />
        <div style={{...abs, right: 34, top: 210, transform: `scale(${sp(f, v + 92, SPR.pop)})`}}><Check p={tw(f, v + 92, 14, E.punchy)} size={72} disc={C.mint} sw={6} /></div>
      </div>
    </AbsoluteFill>
  );
};

// Row 32: better decisions (decision columns of nd-07 + a rising stair).
export const S32: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[32].from;
  const a = f + a0;
  const card = sp(f, v, SPR.heavy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s5d" n={8} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="05 · THIẾU NGUỒN LỰC QUẢN TRỊ TÀI CHÍNH" at={-30} color={C.mint} /></div>
      <div style={{...abs, left: 120, top: 182}}><Words text={'NÂNG CAO NĂNG LỰC\nRA QUYẾT ĐỊNH'} at={v + 2} size={58} mode="rise" seed="s32" accent={{'QUYẾT': GRAD.brand, 'ĐỊNH': GRAD.brand}} /></div>
      {/* stair: four steps rise from the baseline (bars grow from their anchor), arrow follows */}
      <div style={{...abs, left: 140, top: 520, width: 640, height: 440}}>
        {[0, 1, 2, 3].map((i) => {
          const k = tw(f, v + 14 + i * 4, 22, E.punchy);
          const hgt = 90 + i * 90;
          const cols = [C.tint2, '#6B86E2', C.blue, C.navy];
          return <div key={i} style={{...abs, left: i * 150, bottom: 0, width: 128, height: hgt * k, borderRadius: '22px 22px 8px 8px', background: `linear-gradient(180deg, ${cols[i]}, ${cols[i]}99)`, boxShadow: `0 20px 40px -20px ${cols[i]}`}} />;
        })}
        <svg width={640} height={440} style={{...abs, left: 0, top: 0, overflow: 'visible'}}>
          <path d="M 40 330 C 200 300, 330 220, 560 40" fill="none" stroke={C.navy} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tw(f, v + 34, 26, E.punchy)} />
          <path d="M 520 40 L 566 34 L 556 80" fill="none" stroke={C.navy} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={tw(f, v + 56, 6)} />
        </svg>
      </div>
      <div style={{...abs, left: 860, top: 180, width: 960, height: 780, perspective: 1800}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 300}px) rotateX(${(1 - card) * 40}deg)`, transformOrigin: '50% 100%'}}>
          <Shot src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={960} h={780} views={[[v, 845, 420, 1.2], [v + 100, 845, 470, 1.3]]}>
            <SelBox x={285} y={240} w={1135} h={380} at={v + 40} color={C.blue} sw={5} />
          </Shot>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Finale ============
// Row 33: one connected process (nodes differ in shape; a dot travels the line and wakes each).
export const S33: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[33].from;
  const a = f + a0;
  const steps: [string, GlyphName, string, number][] = [['Chứng từ', 'doc', C.navy, v + 38], ['Sổ sách', 'book', C.navy, v + 62], ['Báo cáo', 'pie', C.navy, v + 82], ['Tư vấn', 'chat', C.blue, v + 100]];
  const xs = [300, 740, 1180, 1620];
  const Y = 560;
  const head = tw(f, v + 30, 76, E.snappy);
  const shapes = ['22%', '50% 50% 50% 50% / 60% 60% 40% 40%', '50%', '40% 40% 40% 8%'];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="fin" n={10} />
      <div style={{...abs, left: 0, right: 0, top: 150, display: 'flex', justifyContent: 'center'}}>
        <Words text="MỘT QUY TRÌNH KẾT NỐI" at={v + 2} size={54} weight={700} color={C.sub} mode="track" seed="s33" ls={0.06} />
      </div>
      <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
        <defs><linearGradient id="pl" x1="0" x2="1"><stop offset="0" stopColor={C.navy} /><stop offset="0.7" stopColor={C.blue} /><stop offset="1" stopColor={C.cyan} /></linearGradient></defs>
        <path d={`M ${xs[0]} ${Y} C 520 ${Y - 120}, 520 ${Y + 120}, ${xs[1]} ${Y} S 960 ${Y + 120}, ${xs[2]} ${Y} S 1400 ${Y - 120}, ${xs[3]} ${Y}`} fill="none" stroke="rgba(37,63,158,0.12)" strokeWidth={10} strokeLinecap="round" />
        <path d={`M ${xs[0]} ${Y} C 520 ${Y - 120}, 520 ${Y + 120}, ${xs[1]} ${Y} S 960 ${Y + 120}, ${xs[2]} ${Y} S 1400 ${Y - 120}, ${xs[3]} ${Y}`} fill="none" stroke="url(#pl)" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - head} />
      </svg>
      {steps.map(([l, g, c, at], i) => {
        const k = sp(f, at, SPR.pop);
        const o = tw(f, at - 2, 6);
        return (
          <React.Fragment key={l}>
            <div style={{...abs, left: xs[i] - 90, top: Y - 90, width: 180, height: 180, borderRadius: shapes[i], background: `linear-gradient(145deg, ${c}, ${c}AA)`, boxShadow: `0 30px 60px -24px ${c}`, display: 'grid', placeItems: 'center', transform: `scale(${mix(0.3, 1, k)}) rotate(${(1 - k) * 30}deg)`, opacity: o}}>
              <Glyph name={g} size={92} color="#fff" sw={2.2} />
            </div>
            <div style={{...abs, left: xs[i] - 160, width: 320, top: Y + 120, textAlign: 'center', opacity: tw(f, at + 4, 10), transform: `translateY(${(1 - tw(f, at + 4, 14, E.expo)) * 20}px)`}}>
              <Label size={44} weight={800}>{l}</Label>
            </div>
            {i < 3 && (
              <div style={{...abs, left: (xs[i] + xs[i + 1]) / 2 - 20, top: Y + 132, opacity: tw(f, steps[i + 1][3] - 4, 8)}}>
                <Label size={44} weight={800} color={C.navy}>→</Label>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Row 34: three layers of responsibility (concentric rings draw as each is named).
export const S34: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[34].from;
  const a = f + a0;
  const layers: [string, GlyphName, string, number, number][] = [['AI thực hiện', 'spark', C.cyan, v + 4, 110], ['Kế toán kiểm tra', 'check', C.blue, v + 60, 190], ['Chuyên gia chịu trách nhiệm', 'shield', C.navy, v + 96, 270]];
  const cx = 560;
  const cy = 560;
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="fin2" n={8} />
      {layers.map(([, , c, at, rr], i) => (
        <div key={i} style={{...abs, left: cx - (rr * 2 + 40 + 24) / 2, top: cy - (rr * 2 + 40 + 24) / 2}}>
          <Ring r={rr} sw={22 - i * 4} p={tw(f, at, 28, E.punchy)} color={c} track="rgba(37,63,158,0.06)" rot={-90 + i * 40} />
        </div>
      ))}
      <div style={{...abs, left: cx - 60, top: cy - 60, width: 120, height: 120, borderRadius: 999, background: GRAD.brand, display: 'grid', placeItems: 'center', transform: `scale(${sp(f, v + 2, SPR.pop)})`, boxShadow: `0 20px 50px -16px ${C.violet}`}}>
        <svg width={70} height={70} viewBox="-12 -12 24 24"><path d={sparklePath(11)} fill="#fff" /></svg>
      </div>
      <div style={{...abs, left: 980, top: 300, display: 'flex', flexDirection: 'column', gap: 46}}>
        {layers.map(([l, g, c, at], i) => {
          const k = sp(f, at, SPR.card);
          return (
            <div key={l} style={{display: 'flex', alignItems: 'center', gap: 26, opacity: tw(f, at, 8), transform: `translateX(${(1 - k) * 80}px)`}}>
              <div style={{width: 90, height: 90, borderRadius: 26, background: c, display: 'grid', placeItems: 'center', boxShadow: `0 18px 40px -16px ${c}`}}><Glyph name={g} size={50} color={onColor(c)} /></div>
              <Label size={i === 2 ? 50 : 56} weight={800}>{l}</Label>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Row 35: footage, focus on growing the business (a rise on the logo's 62.4° diagonal).
export const S35: React.FC<SP> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[35].from;
  const rise = tw(f, v + 12, 34, E.punchy);
  const ang = (62.4 * Math.PI) / 180;
  const len = 760 * rise;
  return (
    <AbsoluteFill>
      <Footage src="footage/charts_top.mp4" grade="mid" push={[1.05, 1.14]} />
      <div style={{...fill, background: `linear-gradient(90deg, ${C.navyDeep}F2 0%, ${C.navyDeep}B0 50%, ${C.navyDeep}30 100%)`}} />
      <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
        <defs><linearGradient id="rs" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor={C.cyan} stopOpacity={0} /><stop offset="1" stopColor={C.cyan} /></linearGradient></defs>
        <line x1={1180} y1={1000} x2={1180 + Math.cos(ang) * len} y2={1000 - Math.sin(ang) * len} stroke="url(#rs)" strokeWidth={34} strokeLinecap="round" />
        {rise > 0.98 && <circle cx={1180 + Math.cos(ang) * 760} cy={1000 - Math.sin(ang) * 760} r={26 * sp(f, v + 46, SPR.pop)} fill={C.cyan} />}
      </svg>
      <div style={{...abs, left: 140, top: 380}}>
        <Words text={'TẬP TRUNG\nPHÁT TRIỂN\nKINH DOANH'} at={v + 6} size={120} color="#fff" mode="rise" seed="s35" lh={1.02} accent={{'PHÁT': C.cyan, 'TRIỂN': C.cyan}} />
      </div>
    </AbsoluteFill>
  );
};

// Row 36: brand claim over a wall of the product's screens (R3 M11, reversed: pull back).
const WALL = ['nd-01-tong-quan', 'cs-06-hoi-ai', 'nd-03-dong-tien', 'ktt-07-ct-sao-ke-ai', 'nd-04-von-luu-dong', 'ktt-13-bao-cao-ds', 'cfo-01-tu-van', 'ktt-16-luu-tru', 'cs-08-gui-chung-tu', 'ktt-17-phap-ly', 'nd-07-quyet-dinh', 'ktt-12-lam-so', 'cs-05-bao-cao', 'cfo-02-du-an-tro-chuyen', 'ktt-19-nhat-ky', 'qt-05-vai-tro', 'ktt-05-tai-len', 'cfo-04-du-an-so-lieu', 'ktt-03-ky-thang', 'cfo-05-du-an-bai-viet', 'ktt-14-bao-cao-thang'];
export const S36: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[36].from;
  const pull = tw(f, 0, 70, E.m3);
  const drift = f * 0.6;
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 100% at 50% 40%, ${C.navyHi} 0%, ${C.navy} 40%, ${C.navyDeep} 100%)`, overflow: 'hidden'}}>
      <div style={{...abs, left: -500, top: -300, width: 2920, height: 1800, perspective: 1600}}>
        <div style={{...abs, inset: 0, transform: `rotateX(28deg) rotateZ(-10deg) scale(${mix(2.2, 1, pull)}) translateY(${-drift}px)`, transformOrigin: '50% 50%', display: 'flex', flexWrap: 'wrap', gap: 34, alignContent: 'flex-start', padding: 60}}>
          {Array.from({length: 42}).map((_, i) => {
            const n = WALL[i % WALL.length];
            return (
              <div key={i} style={{width: 430, height: 270, borderRadius: 18, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 40px -20px rgba(0,0,0,0.5)', opacity: 0.85}}>
                <Img src={staticFile(`shots/${n}.jpg`)} style={{width: 430, display: 'block'}} />
              </div>
            );
          })}
        </div>
      </div>
      <div style={{...fill, background: `linear-gradient(180deg, ${C.navyDeep}D0 0%, ${C.navy}B8 45%, ${C.navyDeep}E8 100%)`}} />
      <div style={{...abs, left: 960 - 380, top: 250, opacity: tw(f, v - 6, 10)}}>
        <Logo w={760} at={v - 6} color="#fff" ring={C.navy} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 470, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        <Words text="KHÔNG CHỈ LÀM KẾ TOÁN" exitAt={r[36].to - 9} at={v + 14} size={72} color="rgba(255,255,255,0.85)" mode="drop" seed="s36a" align="center" />
        <Words text="ĐỒNG HÀNH QUẢN TRỊ TÀI CHÍNH" exitAt={r[36].to - 9} at={v + 78} size={92} color="#fff" mode="drop" seed="s36b" align="center" accent={{'ĐỒNG': C.cyan, 'HÀNH': C.cyan}} />
      </div>
    </AbsoluteFill>
  );
};

// Row 37: CTA.
export const S37: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[37].from;
  const end = r[37].to;
  const pill = sp(f, v + 30, SPR.card);
  const click = v + 84;
  const sheen = tw(f, v + 54, 26, E.snappy);
  const fadeOut = tw(f, end - 16, 16, E.exit);
  const carry = tw(f, v, 18, E.snappy);
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 100% at 50% 45%, ${C.navyHi} 0%, ${C.navy} 45%, ${C.navyDeep} 100%)`, overflow: 'hidden'}}>
      <Floaters a={f + a0} seed="cta" n={12} palette={[C.cyan, C.mint, C.violet, C.amber, C.magenta, '#ffffff']} area="all" />
      {[0, 1, 2].map((i) => {
        const k = tw(f, click + i * 6, 40, E.expo);
        return k > 0 && k < 1 ? <div key={i} style={{...abs, left: 960 - 360 * k - 230, top: 650 - 140 * k - 30, width: 460 + 720 * k, height: 120 + 280 * k, borderRadius: 999, border: `3px solid ${['#ffffff', C.cyan, '#ffffff'][i]}`, opacity: 1 - k}} /> : null;
      })}
      {/* the lockup carries over from the claim (match on the logo), it does not rebuild */}
      <div style={{...abs, left: mix(580, 490, carry), top: mix(250, 290, carry)}}>
        <Logo w={mix(760, 940, carry)} at={0} color="#fff" ring={C.navy} build={false} />
      </div>
      <div style={{...abs, left: 960 - 330, top: 590, width: 660, height: 120, borderRadius: 999, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, overflow: 'hidden',
        transform: `translateY(${(1 - pill) * 80}px) scale(${mix(0.9, 1, pill) * (1 - 0.05 * Math.sin(Math.PI * clamp01((f - click) / 8)))})`, opacity: tw(f, v + 30, 8), boxShadow: `0 30px 70px -20px ${C.cyan}88`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 44, color: C.navy, letterSpacing: '0.01em'}}>ĐĂNG KÝ TƯ VẤN NGAY</div>
        <div style={{...abs, top: 0, bottom: 0, width: 140, left: mix(-200, 760, sheen), background: 'linear-gradient(100deg, transparent, rgba(18,198,238,0.35), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
      <Cursor from={[1500, 980]} to={[1150, 670]} at={v + 58} dur={24} clickAt={click} color={C.navy} />
      <div style={{...fill, background: C.navyDeep, opacity: fadeOut}} />
    </AbsoluteFill>
  );
};
