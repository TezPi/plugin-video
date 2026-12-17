// Problems 03-04 and their answers.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {abs, BrightWorld, C, clamp01, E, fill, FONT, FPS, GRAD, Kicker, mix, Pill, Ring, SelBox, Shot, sp, SPR, tw, vr, Words} from './kit';
import {Check, Cursor, Dot, Floaters, Glyph, GlyphName, Label, Sparkle, Tile} from './shapes';
import type {SP} from './scenes1';
import {DOCS, ERR_LINES, Reconcile, STAGES} from './data';

// Motif 03: scattered documents drift apart, some fade out (lost).
export const MotifScatter: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - at);
  return (
    <div style={{...abs, left: 1100, top: 120, width: 760, height: 840}}>
      {Array.from({length: 7}).map((_, i) => {
        const x0 = 300 + vr(`sx${i}`, 60);
        const y0 = 380 + vr(`sy${i}`, 60);
        const ang = (i / 7) * Math.PI * 2 + vr(`sa${i}`, 0.4);
        const d = Math.min(1, t / 70) * (180 + Math.abs(vr(`sd${i}`, 120)));
        const x = x0 + Math.cos(ang) * d;
        const y = y0 + Math.sin(ang) * d;
        const lost = i % 3 === 1 ? tw(f, at + 40 + i * 3, 20, E.exit) : 0;
        const k = sp(f, at + i * 3, SPR.card);
        return (
          <div key={i} style={{...abs, left: x, top: y, width: 130, height: 168, borderRadius: 14, border: `4px ${i % 2 ? 'dashed' : 'solid'} ${i % 3 === 1 ? C.cyan : 'rgba(255,255,255,0.55)'}`, background: i % 2 ? 'transparent' : 'rgba(255,255,255,0.06)',
            transform: `rotate(${vr(`sr${i}`, 24) + t * 0.15 * (i % 2 ? 1 : -1)}deg) scale(${k})`, opacity: (1 - lost) * k}}>
            <div style={{...abs, left: 14, top: 16, right: 10, fontFamily: FONT, fontWeight: 800, fontSize: 17, color: '#fff', whiteSpace: 'nowrap'}}>{DOCS[i][0]}</div>
            <div style={{...abs, left: 14, top: 42, fontFamily: FONT, fontWeight: 600, fontSize: 14, color: 'rgba(255,255,255,0.7)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{DOCS[i][1]}</div>
            {[0, 1].map((j) => <div key={j} style={{...abs, left: 14, top: 74 + j * 16, width: 86 - j * 26, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.3)'}} />)}
            {i % 3 === 1 && <div style={{...abs, left: 0, right: 0, top: 96, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 48, color: C.cyan}}>?</div>}
          </div>
        );
      })}
    </div>
  );
};

// ============ Section 3 answers (rows 16-20): documents travel into one place ============
const FILES: {ext: string; c: string}[] = [{ext: 'PDF', c: C.navy}, {ext: 'XML', c: C.blue}, {ext: 'JPG', c: C.navy}, {ext: 'PDF', c: C.blue}];
export const S16: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[16].from;
  const a = f + a0;
  const card = sp(f, v + 6, SPR.heavy);
  const click = v + 40;
  const up = tw(f, click + 22, 36, E.snappy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s3" n={8} palette={[C.violet, C.blue, C.cyan, C.magenta]} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="03 · CHỨNG TỪ PHÂN TÁN – THIẾU MINH BẠCH" at={v + 4} color={C.violet} /></div>
      {/* sentence with an icon inside it (R2 M5) */}
      <div style={{...abs, left: 0, right: 0, top: 178, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
        <Words text="GỬI CHỨNG TỪ" at={v + 2} size={74} mode="blur" seed="s16a" />
        <div style={{position: 'relative', width: 112, height: 112, transform: `scale(${sp(f, v + 10, SPR.pop)}) rotate(-6deg)`}}>
          <Tile name="upload" a="#3553C8" b={C.navy} size={112} style={{left: 0, top: 0, transform: `scale(${1 - 0.12 * Math.sin(Math.PI * clamp01((f - click) / 7))})`}} />
        </div>
        <Words text="TRỰC TUYẾN" at={v + 8} size={74} mode="blur" seed="s16b" accent={{'TRỰC': GRAD.brand, 'TUYẾN': GRAD.brand}} />
      </div>
      <Cursor from={[1500, 700]} to={[1000, 230]} at={v + 18} dur={22} clickAt={click} />
      <div style={{...abs, left: 330, top: 330, width: 1260, height: 690, perspective: 1800}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 420}px) rotateX(${(1 - card) * 50}deg)`, transformOrigin: '50% 100%'}}>
          <Shot src="shots/cs-08-gui-chung-tu.jpg" iw={1434} ih={900} w={1260} h={690} views={[[v, 717, 450, 1.0], [v + 90, 717, 470, 1.08]]} />
          {/* upload tray with progress (R2 M5) */}
          <div style={{...abs, left: 330, top: 430, width: 600, height: 150, borderRadius: 28, background: 'rgba(255,255,255,0.95)', boxShadow: `0 30px 60px -24px ${C.violet}66`, border: `2px solid ${C.violet}33`, opacity: tw(f, click + 8, 10), padding: '26px 34px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <Dot name="upload" color={C.violet} size={50} />
              <Label size={28}>Đang tải lên</Label>
            </div>
            <div style={{height: 16, borderRadius: 8, background: 'rgba(123,92,255,0.14)', marginTop: 22, overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${up * 100}%`, borderRadius: 8, background: GRAD.brand}} />
            </div>
          </div>
        </div>
      </div>
      {/* files arc from the icon into the tray */}
      {FILES.map((fl, i) => {
        const s = click + 6 + i * 5;
        const k = clamp01((f - s) / 20);
        if (k <= 0 || k >= 1) return null;
        const x = mix(950, 820 + i * 70, E.arcX(k));
        const y = mix(220, 790, E.arcY(k));
        return (
          <div key={i} style={{...abs, left: x, top: y, width: 84, height: 104, borderRadius: 12, background: '#fff', border: `3px solid ${fl.c}`, transform: `rotate(${mix(-20, 8, k) * (i % 2 ? 1 : -1)}deg) scale(${mix(0.6, 1, k)})`, boxShadow: '0 14px 30px -14px rgba(0,0,40,0.4)'}}>
            <div style={{...abs, left: 0, right: 0, bottom: 0, height: 34, background: fl.c, borderRadius: '0 0 8px 8px', fontFamily: FONT, fontWeight: 800, fontSize: 20, color: '#fff', textAlign: 'center', lineHeight: '34px'}}>{fl.ext}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Row 17: robot collects invoices and statements into the system (dots travel curved paths).
const Robot: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SPR.pop);
  const blink = Math.floor((f - at) / 40) % 3 === 2 && (f - at) % 40 < 4 ? 0.15 : 1;
  const bob = Math.sin((f - at) / 9) * 6;
  return (
    <div style={{...abs, width: 220, height: 240, transform: `scale(${k}) translateY(${bob}px)`}}>
      <div style={{...abs, left: 104, top: 0, width: 12, height: 40, borderRadius: 6, background: C.navy}} />
      <div style={{...abs, left: 92, top: -14, width: 36, height: 36, borderRadius: 999, background: C.cyan, boxShadow: `0 0 20px ${C.cyan}`}} />
      <div style={{...abs, left: 10, top: 36, width: 200, height: 150, borderRadius: 48, background: `linear-gradient(160deg, ${C.navyHi}, ${C.navy})`, boxShadow: `0 30px 50px -20px ${C.navy}AA`}}>
        <div style={{...abs, left: 26, top: 34, width: 148, height: 80, borderRadius: 34, background: '#0B1233'}} />
        {[58, 122].map((x) => <div key={x} style={{...abs, left: x, top: 56, width: 22, height: 34 * blink, marginTop: 17 * (1 - blink), borderRadius: 12, background: C.cyan, boxShadow: `0 0 14px ${C.cyan}`}} />)}
      </div>
      <div style={{...abs, left: 50, top: 192, width: 120, height: 44, borderRadius: 18, background: C.navy}} />
    </div>
  );
};
// flow curves (cubic beziers): two inputs end inside the robot's body edge, one output starts at its right edge
type P2 = [number, number];
const FLOWS: [P2, P2, P2, P2][] = [
  [[372, 500], [520, 500], [560, 712], [664, 712]],
  [[348, 760], [470, 760], [560, 772], [664, 772]],
  [[856, 742], [930, 742], [930, 560], [1000, 560]],
];
const bez = (c: [P2, P2, P2, P2], t: number): P2 => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [w[0] * c[0][0] + w[1] * c[1][0] + w[2] * c[2][0] + w[3] * c[3][0], w[0] * c[0][1] + w[1] * c[1][1] + w[2] * c[2][1] + w[3] * c[3][1]];
};
export const S17: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[17].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const sources: [string, GlyphName, string, number][] = [['Hóa đơn', 'doc', C.blue, 300], ['Sao kê', 'bars', C.mint, 560]];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s3b" n={7} palette={[C.violet, C.blue, C.cyan, C.magenta]} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="03 · CHỨNG TỪ PHÂN TÁN – THIẾU MINH BẠCH" at={-30} color={C.violet} /></div>
      <div style={{...abs, left: 120, top: 182}}><Words text={'TỰ ĐỘNG\nTHU THẬP\nCHỨNG TỪ'} at={v + 2} size={60} mode="rise" seed="s17" accent={{'TỰ': GRAD.brand, 'ĐỘNG': GRAD.brand}} /></div>
      <div style={{...abs, left: 650, top: 630, zIndex: 5}}><Robot at={v + 6} /></div>
      {sources.map(([l, g, c, y], i) => (
        <div key={l} style={{...abs, left: 120, top: y + 160}}>
          <Pill label={l} at={v + 14 + i * 14} color={c} size={34} icon={<Dot name={g} color={c} size={48} />} from={{x: -60, y: 0, r: 0}} />
        </div>
      ))}
      {/* flow: sources plug into the robot's left side; the robot's output leaves from its right side to the list */}
      <svg width={1920} height={1080} style={{...abs, left: 0, top: 0, zIndex: 1}}>
        {FLOWS.map((fl, i) => {
          const d = `M ${fl[0][0]} ${fl[0][1]} C ${fl[1][0]} ${fl[1][1]}, ${fl[2][0]} ${fl[2][1]}, ${fl[3][0]} ${fl[3][1]}`;
          const col = i === 1 ? C.mint : C.blue;
          return (
            <g key={i} opacity={tw(f, v + 20 + i * 8, 12)}>
              <path d={d} fill="none" stroke={col} strokeWidth={4} strokeDasharray="10 12" strokeDashoffset={-(f - v) * 2} />
              {[0, 1, 2].map((k) => {
                const t0 = f - v - 24 - i * 8 - k * 13;
                if (t0 <= 0) return null;
                const [px, py] = bez(fl, ((t0 / 34) % 1 + 1) % 1);
                return <circle key={k} cx={px} cy={py} r={9} fill={col} />;
              })}
            </g>
          );
        })}
      </svg>
      <div style={{...abs, left: 1000, top: 150, width: 820, height: 830, transform: `translateX(${(1 - card) * 300}px)`, opacity: tw(f, v, 6)}}>
        {/* the uploaded-files list keeps filling: slow auto-scroll */}
        <Shot src="shots/ktt-05-tai-len.jpg" iw={1440} ih={2000} w={820} h={830} views={[[v, 800, 700, 1.55], [r[17].to, 800, 1000, 1.55]]} />
      </div>
    </AbsoluteFill>
  );
};

// Row 18: AI reads the statement (scan), proposes the entry; the accountant checks.
export const S18: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[18].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const scan = tw(f, v + 8, 54, E.snappy);
  const chk = tw(f, v + 70, 20, E.punchy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s3c" n={7} palette={[C.violet, C.blue, C.cyan, C.mint]} />
      <div style={{...abs, left: 0, right: 0, top: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}>
        <Pill label="AI ĐỀ XUẤT" at={v + 2} color={C.cyan} solid size={42} icon={<Dot name="spark" color={C.navy} size={58} />} />
        <svg width={90} height={30} style={{opacity: tw(f, v + 40, 10)}}><path d={`M4 15 H${4 + 70 * tw(f, v + 40, 14, E.punchy)}`} stroke={C.navy} strokeWidth={5} strokeLinecap="round" /><path d="M66 5 L82 15 L66 25" fill="none" stroke={C.navy} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={tw(f, v + 50, 6)} /></svg>
        <Pill label="KẾ TOÁN KIỂM TRA" at={v + 66} litAt={v + 74} color={C.mint} size={42} icon={<div style={{width: 58, height: 58, borderRadius: 999, background: '#ffffff33', display: 'grid', placeItems: 'center'}}><Check p={chk} size={46} color="#fff" sw={6} /></div>} />
      </div>
      <div style={{...abs, left: 180, top: 230, width: 1560, height: 780, transform: `translateY(${(1 - card) * 300}px) scale(${mix(0.92, 1, card)})`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/ktt-07-ct-sao-ke-ai.jpg" iw={1440} ih={900} w={1560} h={780} views={[[v, 820, 420, 1.15], [v + 60, 900, 360, 1.25]]}>
          {/* AI reading line over the statement */}
          <div style={{...abs, left: 270, top: 90 + 760 * scan, width: 540, height: 6, borderRadius: 3, background: C.violet, boxShadow: `0 0 20px ${C.violet}, 0 0 60px ${C.violet}88`, opacity: scan > 0 && scan < 1 ? 1 : 0}} />
          <div style={{...abs, left: 270, top: 90, width: 540, height: 760 * scan, background: `linear-gradient(180deg, ${C.violet}00, ${C.violet}14)`}} />
          <SelBox x={850} y={272} w={568} h={212} at={v + 44} until={v + 72} color={C.violet} sw={4} />
          <SelBox x={850} y={272} w={568} h={212} at={v + 72} color={C.mint} sw={5} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 19: month folders fan out (critically damped) then file into one archive.
export const S19: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[19].from;
  const a = f + a0;
  const fan = sp(f, v + 8, SPR.crit);
  const gather = tw(f, v + 52, 20, E.snappy);
  const card = sp(f, v, SPR.card);
  const cols = [C.tint2, '#7D95E6', '#5576DE', C.blue, C.navyHi, C.navy];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="s3d" n={7} />
      <div style={{...abs, left: 120, top: 110}}><Kicker text="03 · CHỨNG TỪ PHÂN TÁN – THIẾU MINH BẠCH" at={-30} color={C.violet} /></div>
      <div style={{...abs, left: 120, top: 182}}><Words text={'LƯU TRỮ HỒ SƠ\nTẬP TRUNG'} at={v + 2} size={70} mode="drop" seed="s19" accent={{'TẬP': GRAD.fresh, 'TRUNG': GRAD.fresh}} /></div>
      <div style={{...abs, left: 400, top: 660}}>
        {cols.map((c, i) => {
          const ang = (i - 2.5) * 16 * fan * (1 - gather);
          const dx = (i - 2.5) * 70 * fan * (1 - gather);
          return (
            <div key={i} style={{...abs, left: -90 + dx, top: -60 - i * 4 * (1 - gather), transform: `rotate(${ang}deg) translateY(${-gather * i * 3}px)`, transformOrigin: '50% 140%', zIndex: i}}>
              <svg width={180} height={140} viewBox="0 0 24 19" style={{overflow: 'visible', filter: 'drop-shadow(0 10px 14px rgba(16,28,90,0.25))'}}>
                <path d="M1 3.2A2 2 0 0 1 3 1.2h5.6l2.2 2.4H21a2 2 0 0 1 2 2V16.8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill={c} />
                <path d="M1 6.5h22v10.3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#fff" opacity={0.22} />
              </svg>
              <div style={{...abs, left: 16, top: 62, fontFamily: FONT, fontWeight: 800, fontSize: i === 5 ? 21 : 17, color: '#fff', whiteSpace: 'nowrap'}}>{i === 5 ? 'Tháng 12/2026' : `T${7 + i}`}</div>
              <div style={{...abs, left: 16, top: 90, fontFamily: FONT, fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.8)', whiteSpace: 'nowrap'}}>{i === 5 ? '23 file · 11/12' : ''}</div>
            </div>
          );
        })}
        <div style={{...abs, left: -54, top: 10, opacity: tw(f, v + 66, 10), transform: `scale(${sp(f, v + 66, SPR.pop)})`, zIndex: 10}}><Check p={tw(f, v + 66, 18, E.punchy)} size={108} disc={C.mint} sw={6} /></div>
      </div>
      <div style={{...abs, left: 860, top: 200, width: 960, height: 720, transform: `translateX(${(1 - card) * 300}px)`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/ktt-16-luu-tru.jpg" iw={1440} ih={900} w={960} h={720} views={[[v, 820, 420, 1.25], [v + 80, 840, 440, 1.32]]}>
          <SelBox x={258} y={262} w={1150} h={52} at={v + 30} color={C.mint} sw={4} r={10} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 20: progress you can see without chasing (a 4-stage track fills; no invented labels).
export const S20: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[20].from;
  const a = f + a0;
  const card = sp(f, v, SPR.heavy);
  const stages = 4;
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s3e" n={8} />
      <div style={{...abs, left: 0, right: 0, top: 100, display: 'flex', justifyContent: 'center'}}>
        <Words text="MINH BẠCH TIẾN ĐỘ KẾ TOÁN" at={v + 2} size={70} mode="rise" seed="s20" accent={{'TIẾN': GRAD.brand, 'ĐỘ': GRAD.brand}} />
      </div>
      <div style={{...abs, left: 260, top: 230, width: 1400, height: 560, perspective: 1800}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 300}px) rotateX(${(1 - card) * 45}deg)`, transformOrigin: '50% 100%'}}>
          <Shot src="shots/cs-05-bao-cao.jpg" iw={1440} ih={900} w={1400} h={560} views={[[v, 720, 290, 1.0], [v + 70, 600, 250, 1.3]]}>
            <SelBox x={164} y={186} w={176} h={50} at={v + 30} color={C.blue} sw={5} r={10} />
          </Shot>
        </div>
      </div>
      {/* progress track: four named stages with dates */}
      <div style={{...abs, left: 330, top: 812, width: 1260, height: 200, padding: '0 70px', boxSizing: 'border-box', borderRadius: 40, background: '#fff', boxShadow: '0 30px 60px -30px rgba(16,28,90,0.4)', opacity: tw(f, v + 36, 10), transform: `translateY(${(1 - sp(f, v + 36)) * 60}px)`}}>
        <div style={{position: 'relative', height: 200}}>
          <div style={{...abs, left: 28, right: 28, top: 52, height: 8, borderRadius: 4, background: 'rgba(37,63,158,0.1)'}} />
          <div style={{...abs, left: 28, top: 52, height: 8, borderRadius: 4, width: `calc(${tw(f, v + 48, 80, E.snappy) * 100}% - ${56 * tw(f, v + 48, 80, E.snappy)}px)`, background: GRAD.cool}} />
          {STAGES.map(([name, date], i) => {
            const at = v + 48 + (i / (stages - 1)) * 80;
            const on = tw(f, at - 2, 10, E.expo);
            const left = `calc(${(i / (stages - 1)) * 100}% - ${(i / (stages - 1)) * 56}px)`;
            return (
              <React.Fragment key={name}>
                <div style={{...abs, left, top: 28, width: 56, height: 56}}>
                  <div style={{...abs, inset: 0, borderRadius: 999, background: '#fff', border: `5px solid ${on > 0.5 ? C.blue : 'rgba(37,63,158,0.18)'}`}} />
                  <div style={{...abs, left: 3, top: 3}}><Check p={on} size={50} color="#fff" disc={C.blue} sw={6} /></div>
                </div>
                <div style={{...abs, left, top: 100, width: 56, display: 'flex', justifyContent: 'center'}}>
                  <div style={{textAlign: 'center', whiteSpace: 'nowrap', fontFamily: FONT}}>
                    <div style={{fontWeight: 800, fontSize: 22, color: on > 0.5 ? C.text : C.sub}}>{name}</div>
                    <div style={{fontWeight: 600, fontSize: 16, color: C.sub, fontVariantNumeric: 'tabular-nums'}}>{on > 0.5 ? `Xong · ${date}` : `Dự kiến ${date}`}</div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Problem 04: built error report (no footage in the script for this row) ============
export const MotifErrors: React.FC<{at: number; times: number[]}> = ({at, times}) => {
  const f = useCurrentFrame();
  const items: [string, GlyphName][] = [['Trễ hạn thuế', 'clock'], ['Sai số liệu', 'x'], ['Rủi ro bảo mật', 'lock']];
  const sheet = sp(f, at, SPR.card);
  return (
    <div style={{...abs, left: 1080, top: 140, width: 720, height: 820}}>
      <div style={{...abs, left: 60, top: 40, width: 600, height: 740, borderRadius: 30, background: 'rgba(20,24,60,0.85)', border: `2px solid ${C.coral}55`, boxShadow: `0 0 60px ${C.coral}33`, transform: `translateY(${(1 - sheet) * 120}px) rotate(${(1 - sheet) * 6 + 2}deg)`, opacity: tw(f, at, 8)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '30px 34px'}}>
          <Dot name="warn" color={C.coral} size={52} />
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 30, color: '#fff'}}>Báo cáo lỗi</div>
        </div>
        {ERR_LINES.map((l, j) => (
          <div key={l} style={{display: 'flex', alignItems: 'center', gap: 12, margin: '0 34px 14px', fontFamily: FONT, fontSize: 18, color: 'rgba(255,255,255,0.72)', whiteSpace: 'nowrap', opacity: tw(f, at + 8 + j * 3, 8)}}>
            <div style={{width: 9, height: 9, borderRadius: 999, background: C.cyan, flex: 'none'}} />{l}
          </div>
        ))}
      </div>
      {items.map(([l, g], i) => {
        const s = times[i];
        const k = sp(f, s, SPR.snappy);
        if (f < s - 1) return null;
        // glitch: RGB split for 4 frames on arrival, seeded
        const g1 = f - s < 5 ? vr(`eg${i}${f}`, 10) : 0;
        return (
          <div key={l} style={{...abs, left: 0, top: 330 + i * 130, transform: `translateX(${(1 - k) * 200 + g1}px) rotate(${-1.5 + i}deg)`, opacity: tw(f, s, 5)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '22px 38px 22px 22px', width: 560, borderRadius: 26, background: '#1A1F4A', border: `3px solid ${C.coral}`, boxShadow: `0 0 0 1px ${C.coral}33, 0 0 40px ${C.coral}55, ${g1 ? `${g1}px 0 0 ${C.cyan}88, ${-g1}px 0 0 ${C.magenta}88` : '0 0 0 transparent'}`}}>
              <Dot name={g} color={C.coral} size={64} />
              <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, color: '#fff'}}>{l}</div>
              <div style={{marginLeft: 'auto', width: 18, height: 18, borderRadius: 999, background: C.coral, opacity: Math.floor(f / 6) % 2 ? 1 : 0.3}} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============ Section 4 answers (rows 22-26): product left, statement right (mirrored layout) ============
export const S22: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[22].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const zip = tw(f, v + 16, 30, E.snappy);
  const rows = 6;
  const bad = 3;
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="warm" />
      <Floaters a={a} seed="s4" n={8} palette={[C.coral, C.amber, C.blue, C.mint]} />
      <div style={{...abs, left: 1120, top: 120}}><Kicker text="04 · RỦI RO THUẾ, SAI SỐ VÀ BẢO MẬT" at={v + 4} color={C.coral} /></div>
      <div style={{...abs, left: 1120, top: 184}}><Words text={'TỰ ĐỘNG\nĐỐI CHIẾU'} at={v + 2} size={92} mode="drop" seed="s22" accent={{'ĐỐI': GRAD.warm, 'CHIẾU': GRAD.warm}} /></div>
      {/* books vs bank statement: rows match one by one, one amount was keyed wrong (9.270.000 vs 9.720.000) */}
      <div style={{...abs, left: 1120, top: 440}}>
        <Reconcile at={v + 4} />
      </div>
      <div style={{...abs, left: 100, top: 230, width: 960, height: 640, transform: `translateX(${(1 - card) * -300}px)`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/ktt-03-ky-thang.jpg" iw={1440} ih={3000} w={960} h={640} views={[[v, 790, 300, 1.4], [v + 90, 820, 330, 1.5]]}>
          <SelBox x={924} y={390} w={146} h={84} at={v + 50} color={C.coral} sw={5} r={10} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 23: deadlines and closing (timer card lands, then morphs to a pill: R3 M9).
export const S23: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[23].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const land = sp(f, v + 10, SPR.ios);
  const sweep = tw(f, v + 16, 44, E.snappy);
  const morph = tw(f, v + 66, 14, E.snappy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="warm" />
      <Floaters a={a} seed="s4b" n={7} palette={[C.coral, C.amber, C.blue, C.mint]} />
      <div style={{...abs, left: 1120, top: 120}}><Kicker text="04 · RỦI RO THUẾ, SAI SỐ VÀ BẢO MẬT" at={-30} color={C.coral} /></div>
      <div style={{...abs, left: 1120, top: 184}}><Words text={'THEO DÕI HẠN\nVÀ CÔNG VIỆC'} at={v + 2} size={80} mode="rise" seed="s23" accent={{'HẠN': GRAD.warm}} /></div>
      <div style={{...abs, left: 1160, top: 520, width: mix(640, 410, morph), height: mix(250, 110, morph), borderRadius: mix(40, 60, morph), background: morph > 0.6 ? `linear-gradient(0deg, ${C.mint}30, ${C.mint}30), #fff` : '#fff', boxShadow: '0 40px 80px -30px rgba(16,28,90,0.45)',
        transform: `translateY(${(1 - land) * 380}px) rotate(${(1 - land) * 7}deg)`, opacity: tw(f, v + 10, 6), display: 'flex', alignItems: 'center', gap: mix(52, 30, morph), padding: `0 ${mix(40, 24, morph)}px`, overflow: 'hidden'}}>
        <div style={{position: 'relative', width: mix(170, 70, morph), height: mix(170, 70, morph), flex: 'none'}}>
          <div style={{...abs, left: 0, top: 0, transform: `scale(${mix(1, 0.41, morph)})`, transformOrigin: '0 0'}}>
            <Ring r={75} sw={12} p={sweep} grad={[C.amber, C.coral]} ticks={30} at={[85, 85]} />
            <div style={{...abs, left: 52, top: 52}}><Glyph name="calendar" size={66} color={C.navy} /></div>
          </div>
        </div>
        <div style={{height: 50, overflow: 'hidden', fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.text, whiteSpace: 'nowrap'}}>
          <div style={{transform: `translateY(${-morph * 50}%)`}}>
            <div style={{height: 50, lineHeight: '50px'}}>Kê khai · Khóa sổ</div>
            <div style={{height: 50, lineHeight: '50px', display: 'flex', alignItems: 'center', gap: 10}}>Đúng hạn <Check p={tw(f, v + 74, 14, E.punchy)} size={44} color={C.mint} sw={7} /></div>
          </div>
        </div>
      </div>
      <div style={{...abs, left: 100, top: 160, width: 960, height: 800, transform: `translateX(${(1 - card) * -300}px)`, opacity: tw(f, v, 6)}}>
        <Shot src="shots/ktt-12-lam-so.jpg" iw={1440} ih={900} w={960} h={800} views={[[v, 880, 330, 1.3], [v + 80, 920, 300, 1.4]]}>
          <SelBox x={1110} y={210} w={186} h={396} at={v + 36} color={C.amber} sw={5} />
        </Shot>
      </div>
    </AbsoluteFill>
  );
};

// Row 24: list -> one report expands (tile -> widget, R3 M12), review stamp presses in.
export const S24: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[24].from;
  const a = f + a0;
  const card = sp(f, v, SPR.card);
  const grow = tw(f, v + 34, 22, E.snappy);
  const stamp = sp(f, v + 60, SPR.snappy);
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s4c" n={7} palette={[C.coral, C.amber, C.blue, C.mint]} />
      <div style={{...abs, left: 1120, top: 120}}><Kicker text="04 · RỦI RO THUẾ, SAI SỐ VÀ BẢO MẬT" at={-30} color={C.coral} /></div>
      <div style={{...abs, left: 1120, top: 184}}><Words text={'KIỂM TRA TRƯỚC\nKHI PHÁT HÀNH'} at={v + 2} size={76} mode="drop" seed="s24" accent={{'KIỂM': GRAD.brand, 'TRA': GRAD.brand}} /></div>
      <div style={{...abs, left: 100, top: 160, width: 960, height: 800, transform: `translateX(${(1 - card) * -300}px)`, opacity: tw(f, v, 6)}}>
        <div style={{...abs, inset: 0, opacity: 1 - grow}}>
          <Shot src="shots/ktt-13-bao-cao-ds.jpg" iw={1440} ih={900} w={960} h={800} views={[[v, 650, 300, 1.4]]}>
            <SelBox x={266} y={202} w={772} h={42} at={v + 14} color={C.blue} sw={4} r={8} />
          </Shot>
        </div>
        <div style={{...abs, left: mix(150, 0, grow), top: mix(110, 0, grow), width: mix(660, 960, grow), height: mix(40, 800, grow), opacity: grow > 0 ? 1 : 0, borderRadius: 22, overflow: 'hidden'}}>
          <Shot src="shots/ktt-14-bao-cao-thang.jpg" iw={1440} ih={3328} w={mix(660, 960, grow)} h={mix(40, 800, grow)} views={[[v + 34, 760, 600, 1.45], [v + 100, 760, 860, 1.45]]} />
        </div>
      </div>
      {/* review stamp */}
      <div style={{...abs, left: 1240, top: 520, width: 260, height: 260, opacity: tw(f, v + 60, 4), transform: `scale(${mix(1.6, 1, stamp)}) rotate(${mix(-24, -8, stamp)}deg)`}}>
        <div style={{...abs, inset: 0, borderRadius: 999, border: `8px solid ${C.navy}`, boxShadow: `0 ${30 * (1 - stamp) + 12}px ${40 * (1 - stamp) + 20}px -10px rgba(16,28,90,0.35)`, background: '#fff'}} />
        <div style={{...abs, inset: 22, borderRadius: 999, border: `3px dashed ${C.navy}66`}} />
        <div style={{...abs, left: 60, top: 60}}><Check p={tw(f, v + 64, 16, E.punchy)} size={140} color={C.navy} sw={7} /></div>
      </div>
    </AbsoluteFill>
  );
};

// Row 25: legal updates every day (week dots light in order).
export const S25: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[25].from;
  const a = f + a0;
  const card = sp(f, v, SPR.heavy);
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="fresh" />
      <Floaters a={a} seed="s4d" n={8} />
      <div style={{...abs, left: 1120, top: 120}}><Kicker text="04 · RỦI RO THUẾ, SAI SỐ VÀ BẢO MẬT" at={-30} color={C.coral} /></div>
      <div style={{...abs, left: 1120, top: 184}}><Words text={'CẬP NHẬT PHÁP LÝ\nHẰNG NGÀY'} at={v + 2} size={70} mode="rise" seed="s25" accent={{'HẰNG': GRAD.fresh, 'NGÀY': GRAD.fresh}} /></div>
      <div style={{...abs, left: 1120, top: 470, display: 'flex', gap: 16}}>
        {days.map((d, i) => {
          const on = tw(f, v + 20 + i * 7, 10, E.expo);
          const k = sp(f, v + 10 + i * 2, SPR.card);
          return (
            <div key={d} style={{width: 80, height: 120, borderRadius: 22, background: on > 0.5 ? GRAD.fresh : '#fff', boxShadow: '0 18px 36px -18px rgba(16,28,90,0.35)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `translateY(${(1 - k) * 50}px) scale(${1 + 0.1 * Math.sin(Math.PI * clamp01((f - v - 20 - i * 7) / 8))})`, opacity: k}}>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: on > 0.5 ? '#fff' : C.sub}}>{d}</div>
              <div style={{width: 18, height: 18, borderRadius: 999, background: on > 0.5 ? '#fff' : 'rgba(37,63,158,0.15)'}} />
            </div>
          );
        })}
      </div>
      <div style={{...abs, left: 100, top: 150, width: 960, height: 820, perspective: 1800}}>
        <div style={{...abs, inset: 0, transform: `translateY(${(1 - card) * 300}px) rotateY(${(1 - card) * 20}deg)`, transformOrigin: '0% 50%'}}>
          <Shot src="shots/ktt-17-phap-ly.jpg" iw={1440} ih={900} w={960} h={820} views={[[v, 870, 330, 1.45], [v + 100, 870, 420, 1.45]]}>
            <SelBox x={256} y={226} w={1038} h={120} at={v + 30} color={C.mint} sw={4} r={12} />
          </Shot>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Row 26: roles + activity log, a shield locks between them.
export const S26: React.FC<SP> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[26].from;
  const a = f + a0;
  const L = sp(f, v, SPR.card);
  const R = sp(f, v + 8, SPR.card);
  const shield = tw(f, v + 30, 26, E.punchy);
  const scanY = 330 + ((f - v) * 6) % 800;
  return (
    <AbsoluteFill>
      <BrightWorld a={a} tone="cool" />
      <Floaters a={a} seed="s4e" n={7} />
      <div style={{...abs, left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}>
        <Words text="PHÂN QUYỀN • TRUY VẾT THAO TÁC" at={v + 2} size={68} mode="blur" seed="s26" accent={{'•': C.coral}} />
      </div>
      <div style={{...abs, left: 120, top: 230, width: 780, height: 760, perspective: 1600}}>
        <div style={{...abs, inset: 0, transform: `translateX(${(1 - L) * -300}px) rotateY(${12 + (1 - L) * 20}deg)`, transformOrigin: '100% 50%'}}>
          <Shot src="shots/qt-05-vai-tro.jpg" iw={1440} ih={3528} w={780} h={760} views={[[v, 560, 1500, 1.5], [v + 110, 560, 1700, 1.5]]} />
        </div>
      </div>
      <div style={{...abs, left: 1020, top: 230, width: 780, height: 760, perspective: 1600}}>
        <div style={{...abs, inset: 0, transform: `translateX(${(1 - R) * 300}px) rotateY(${-12 - (1 - R) * 20}deg)`, transformOrigin: '0% 50%'}}>
          <Shot src="shots/ktt-19-nhat-ky.jpg" iw={1440} ih={1400} w={780} h={760} views={[[v, 760, 560, 1.45], [v + 110, 760, 760, 1.45]]}>
            <div style={{...abs, left: 260, top: scanY, width: 1160, height: 40, background: `${C.blue}22`, borderLeft: `6px solid ${C.blue}`}} />
          </Shot>
        </div>
      </div>
      {/* hexagon shield */}
      <div style={{...abs, left: 960 - 120, top: 470, width: 240, height: 270, transform: `scale(${mix(0.6, 1, sp(f, v + 30, SPR.pop))})`, opacity: tw(f, v + 30, 6), filter: `drop-shadow(0 30px 40px ${C.navy}66)`}}>
        <svg width={240} height={270} viewBox="0 0 240 270">
          <defs><linearGradient id="shg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.navyHi} /><stop offset="1" stopColor={C.navy} /></linearGradient></defs>
          <path d="M120 8 L228 70 L228 196 L120 262 L12 196 L12 70 Z" fill="url(#shg)" />
          <path d="M120 8 L228 70 L228 196 L120 262 L12 196 L12 70 Z" fill="none" stroke={C.cyan} strokeWidth={6} strokeDasharray={800} strokeDashoffset={800 * (1 - shield)} strokeLinejoin="round" />
        </svg>
        <div style={{...abs, left: 70, top: 85}}><Glyph name="lock" size={100} color="#fff" sw={2.4} /></div>
      </div>
    </AbsoluteFill>
  );
};
