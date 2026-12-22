// v3.1 scenes, rows 1-14. One mechanism per row, none used more than twice in the film (research/v3-plan.md).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, Bg, BracketUp, Card, Caret, Cascade, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, Icon3D, K, Land, Light, LogoMark, M, mix, pillPose, Player, Pop, RingPill, Rise, Scramble, Screen, Select, sp, SP, Sub, Track, tw, typed, vn, Wipe} from './k';

export type Row = {from: number; to: number; speechEnd: number; pauses: [number, number][]};
export type SP3 = {r: Record<number, Row>; r0: Record<number, Row>; a0: number; dur: number};
export const T: React.CSSProperties = {fontFamily: FONT, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'};

// problem label: a rule draws, the label tracks in
export const Tag: React.FC<{n: number; at: number; dark?: boolean}> = ({n, at, dark = true}) => {
  const f = useCurrentFrame();
  const k = tw(f, at, 18, E.out);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: tw(f, at, 10, E.out)}}>
      <div style={{width: 64 * k, height: 3, borderRadius: 2, background: dark ? 'rgba(255,255,255,0.8)' : K.brand}} />
      <span style={{...T, fontWeight: 700, fontSize: 28, letterSpacing: `${mix(0.4, 0.14, k)}em`, color: dark ? 'rgba(255,255,255,0.86)' : K.brand}}>VẤN ĐỀ {String(n).padStart(2, '0')}</span>
    </div>
  );
};

// ============ Row 1: footage on a tilted floor, dolly back (R1 FLOOR_DOLLY); words drop, recede, hero grows (R3) ============
export const V01: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[1].from;
  const dolly = sp(f, 4, SP.floor);
  return (
    <AbsoluteFill>
      <Bg src="footage/crypto_desk.mp4" mode="dark" dim={2} />
      <div style={{...abs, left: -400, right: -400, top: 600, height: 700, transform: 'perspective(1200px) rotateX(70deg)', transformOrigin: '50% 0%',
        backgroundImage: 'linear-gradient(rgba(159,176,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(159,176,255,0.10) 1px, transparent 1px)', backgroundSize: '80px 80px', maskImage: 'linear-gradient(transparent, black 30%, transparent 90%)'}} />
      <div style={{...abs, left: 960 - 560, top: 470, width: 1120, height: 630, perspective: 1400}}>
        <div style={{...fill, transform: `translateY(${mix(-260, 0, dolly)}px) scale(${mix(1.95, 1, dolly)}) rotateX(${mix(62, 48, dolly)}deg)`, transformOrigin: '50% 30%'}}>
          <Player src="footage/crypto_desk.mp4" w={1120} h={630} />
        </div>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 210, display: 'flex', justifyContent: 'center'}}>
        <Hero text="Bạn đã thực sự" at={v + 24} size={78} color="#fff" weight={600} out={v + 44} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center'}}>
        <Hero text="làm chủ tài chính?" at={v + 46} size={136} color="#fff" accent={{'làm': K.glow, 'chủ': K.glow}} />
      </div>
    </AbsoluteFill>
  );
};

// ============ Rows 2-3: R1 pills count up, the row forms (PILL_SHIFT), a bracket joins them into a falling score ============
const PAINS = [
  {v: 127, unit: ' trang', label: 'Báo cáo khó hiểu', icon: 'doc' as const, p: 0.82},
  {v: -320, unit: ' tr', label: 'Thiếu dòng tiền', icon: 'wallet' as const, p: 0.64},
  {v: 18, unit: ' chứng từ', label: 'Thất lạc chứng từ', icon: 'folder' as const, p: 0.46},
];
export const V02: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const r2 = r[2].from;
  const r3 = r[3].from;
  const times = [r2 + 1, r2 + 29, r2 + 76];
  const lift = tw(f, r3 - 4, 22, E.smooth);
  const swap = tw(f, r3 - 8, 16, E.smooth);
  const score = Math.round(mix(100, 42, tw(f, r3 + 8, 30, E.expo)));
  return (
    <AbsoluteFill>
      {/* the script's media are the ground: desk photo, then the market screens */}
      <Bg src="img/desk_papers.jpg" mode="dark" />
      <div style={{...fill, opacity: swap}}><Bg src="footage/market_screens.mp4" mode="dark" /></div>
      {PAINS.map((p, i) => {
        if (f < times[i] - 3) return null;
        const pose = pillPose(f, i, times[1], 3, 560);
        return (
          <div key={i} style={{...abs, left: 960 + pose.x, top: mix(470, 640, lift), transform: `translate(-50%, -50%) scale(${pose.s})`}}>
            <RingPill value={p.v} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={48} sw={2.2} />} at={times[i]} p={p.p} size={1.85} />
          </div>
        );
      })}
      {f >= r3 - 4 && (
        <>
          <div style={{...abs, left: 960 - 560, top: 470, opacity: lift}}><BracketUp w={1120} h={80} at={r3 - 2} /></div>
          <div style={{...abs, left: 0, right: 0, top: 150, textAlign: 'center', opacity: tw(f, r3, 14, E.out), transform: `translateY(${(1 - tw(f, r3, 20, E.out)) * 30}px)`}}>
            <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: K.greyDark}}>Sức khỏe tài chính</div>
            <div style={{...T, fontWeight: 700, fontSize: 150, color: '#fff', lineHeight: 1.1}}>{score}<span style={{fontSize: 60, color: K.greyDark}}>/100</span><span style={{fontSize: 54, color: '#E5484D', marginLeft: 14}}>▼</span></div>
          </div>
          <Pop at={r3 + 2} style={{...abs, right: 1920 - 960 + 290, top: 255}}><Chip text="Rủi ro thuế" tone="warn" icon="warn" size={30} /></Pop>
          <Pop at={r3 + 26} style={{...abs, left: 960 + 290, top: 255}}><Chip text="Thiếu cơ sở ra quyết định" tone="warn" icon="question" size={30} /></Pop>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============ Row 4 (script request 22/12): the logo forms, its four icons fly into four pillars that stand up left to right on
// "bốn nhóm giải pháp"; light runs down the lines into the technology platform, whose modules light on the VO; the camera pulls out ============
const PIL: [string, string, string, string, string[]][] = [
  ['calc', 'Kế toán', '& Thuế', 'Sổ sách và thuế có / đúng, đủ và đúng hạn?', ['Chốt sổ', 'Báo cáo tài chính', 'Kê khai thuế']],
  ['chart', 'Kế toán', 'quản trị', 'Mảng nào sinh lời? / Dòng tiền sắp tới ra sao?', ['P&L theo đơn vị', 'BSC/KPI', 'Ngân sách', 'Dự báo dòng tiền']],
  ['moneybag', 'Dịch vụ', 'CFO', 'Cần bao nhiêu vốn / và huy động từ đâu?', ['Định giá', 'Chuẩn bị gọi vốn', 'Phương án vay', 'Hồ sơ tín dụng']],
  ['shield', 'Quản trị, Rủi ro', '& Tuân thủ', 'Kiểm soát rủi ro và / trách nhiệm ra sao?', ['Phân quyền', 'Kiểm soát nội bộ', 'Giám sát rủi ro', 'và tuân thủ']],
];
const PX = 140; // diagram: x 140..1780, pillars y 224..704, platform y 790..1000
const PW = 392;
const PG = 24;
export const V04: React.FC<SP3> = ({r, r0}) => {
  const f = useCurrentFrame();
  const v = r[4].from;
  const v0 = r0[4].from;
  const form = tw(f, v + 12, 24, E.out);
  const words = tw(f, v + 22, 20, E.out);
  const dock = tw(f, v0 + 50, 24, E.smooth);
  const lw = mix(980, 330, dock);
  const stand = (i: number) => v0 + 60 + i * 14;
  const run = (i: number) => v0 + 126 + i * 4; // light leaves each pillar
  const hit = v0 + 150; // ...and reaches the platform on "một nền tảng công nghệ"
  const mods: [string, 'layers' | 'pie' | 'spark', number][] = [['Tích hợp dữ liệu', 'layers', v0 + 208], ['Dashboard quản trị', 'pie', v0 + 235], ['AI & tự động hóa đối soát, báo cáo, phê duyệt', 'spark', v0 + 256]];
  // camera in diagram pixels: track along the pillars, sink with the light to the platform, pull out to the whole diagram
  const pan = tw(f, v0 + 66, 52, E.sine);
  const down = tw(f, v0 + 122, 30, E.smooth);
  const wide = tw(f, v0 + 258, 34, E.smooth);
  const cam = {x: mix(mix(774, 1146, pan), 960, down), y: mix(mix(489, 778, down), 610, wide), s: mix(mix(1.42, 1.06, down), 1, wide)};
  const X = (x: number) => 960 + (x - cam.x) * cam.s;
  const Y = (y: number) => 610 + (y - cam.y) * cam.s;
  const lit = tw(f, hit, 22, E.out);
  const focus = tw(f, hit - 6, 20, E.smooth) * (1 - wide); // platform highlighted, pillars step back
  const cut = mix(-60, mix(222, 248, down * (1 - wide)), dock); // the diagram passes under the header
  const mask = `linear-gradient(180deg, transparent ${cut - 32}px, #000 ${cut}px)`;
  return (
    <AbsoluteFill>
      {/* the user's consulting footage; it dims once the diagram needs to be read (rate keeps the 196-frame clip running to the cut) */}
      <Bg src="footage/meeting_top.mp4" mode="full" rate={0.58} />
      <div style={{...fill, background: `rgba(9,11,20,${mix(0.26, 0.2, dock)})`}} />
      <div style={{...fill, opacity: dock, background: 'linear-gradient(180deg, rgba(9,11,20,0.66) 0, rgba(9,11,20,0.5) 180px, rgba(9,11,20,0) 320px)'}} />
      <div style={{...fill, WebkitMaskImage: mask, maskImage: mask}}>
        <div style={{...abs, left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${X(0)}px, ${Y(0)}px) scale(${cam.s})`, transformOrigin: '0 0'}}>
          <svg width={1920} height={1080} style={{...abs, left: 0, top: 0, overflow: 'visible'}}>
            {PIL.map((_, i) => {
              const x = PX + PW / 2 + i * (PW + PG);
              const d = x < 960 ? 1 : -1;
              const path = `M${x} 704 V731 Q${x} 747 ${x + 16 * d} 747 H${960 - 16 * d} Q960 747 960 763 V790`;
              const k = tw(f, run(i), hit - run(i) + 2, E.smooth);
              // after the first run, light keeps flowing down the lines at a constant rate (mechanical)
              const flow = ((f - hit - i * 9) / 44) % 1;
              return (
                <g key={i} fill="none" strokeLinecap="round">
                  <path d={path} stroke="rgba(159,176,255,0.28)" strokeWidth={4} opacity={tw(f, stand(i) + 14, 14, E.out)} />
                  {k > 0 && <path d={path} pathLength={1} stroke={K.glow} strokeWidth={5} strokeDasharray={`${k} 2`} style={{filter: 'drop-shadow(0 0 8px rgba(159,176,255,0.9))'}} />}
                  {flow > 0 && <path d={path} pathLength={1} stroke="#fff" strokeWidth={6} strokeDasharray="0.09 3" strokeDashoffset={-flow * 1.09 + 0.09} style={{filter: 'drop-shadow(0 0 10px #fff)'}} />}
                </g>
              );
            })}
          </svg>
          {PIL.map(([ic, t1, t2, q, items], i) => {
            const k = sp(f, stand(i), SP.soft);
            if (f < stand(i)) return null;
            return (
              <div key={ic} style={{...abs, left: PX + i * (PW + PG), top: 224, width: PW, height: 480, transform: `perspective(1500px) rotateX(${(1 - k) * -78}deg)`, transformOrigin: '50% 100%', opacity: tw(f, stand(i), 8, E.out) * (1 - 0.16 * focus)}}>
                <div style={{...fill, borderRadius: 28, background: '#fff', boxShadow: '0 40px 70px -34px rgba(4,10,40,0.75)', padding: '26px 28px', boxSizing: 'border-box', color: K.ink, ...T}}>
                  <div style={{fontWeight: 800, fontSize: 60, lineHeight: '72px', color: K.brand, letterSpacing: '-0.03em'}}>{`0${i + 1}`}</div>
                  <div style={{fontWeight: 700, fontSize: 35, lineHeight: '43px', letterSpacing: '-0.02em', marginTop: 12}}>{t1}<br />{t2}</div>
                  <div style={{marginTop: 16, marginLeft: -12, marginRight: -12, padding: '12px 14px', borderRadius: 16, background: '#E8EDFD', color: K.brand, fontWeight: 700, fontSize: 25, lineHeight: '34px', letterSpacing: '-0.015em'}}>{q.split(' / ').map((l) => <div key={l}>{l}</div>)}</div>
                  <div style={{marginTop: 18, fontWeight: 500, fontSize: 22, lineHeight: '34px', color: '#4A5064'}}>
                    {items.map((t, n) => (
                      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: tw(f, stand(i) + 10 + n * 3, 12, E.out)}}>
                        <span style={{width: 8, height: 8, borderRadius: 8, background: K.brandHi, visibility: t === 'và tuân thủ' ? 'hidden' : 'visible'}} />{t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* the logo's four icons dock into the pillars */}
        {PIL.map(([ic], i) => {
          const k = tw(f, stand(i) - 10, 26, E.smooth);
          const fx = [330, 700, 1220, 1590][i];
          const fy = [340, 850, 850, 340][i];
          const size = mix(190, 84 * cam.s, k);
          const x = mix(fx, X(PX + i * (PW + PG) + PW - 66), k);
          const y = mix(fy, Y(224 + 64), k) - Math.sin(Math.PI * k) * 60;
          return <div key={ic} style={{...abs, left: x - size / 2, top: y - size / 2}}><Icon3D n={ic} s={size} at={v + 20 + i * 5} float={k < 0.02} /></div>;
        })}
      </div>
      {/* own layer: inside the masked one the glass could not see the footage behind it */}
      <div style={{...abs, left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${X(0)}px, ${Y(0)}px) scale(${cam.s})`, transformOrigin: '0 0'}}>
          <div style={{...abs, left: PX, top: 790, width: 1640, height: 210, borderRadius: 32, overflow: 'hidden', opacity: tw(f, v0 + 118, 18, E.out), backdropFilter: 'blur(16px) saturate(1.5)', background: `rgba(16,20,40,${mix(0.5, 0.1, lit)})`,
            boxShadow: `0 0 ${70 * lit}px rgba(110,139,255,${0.45 * lit}), 0 34px 60px -30px rgba(0,0,0,0.6)`}}>
            {/* lights from the point where the lines land */}
            <div style={{...fill, background: 'linear-gradient(100deg, rgba(74,108,255,0.7) 0%, rgba(46,82,232,0.5) 45%, rgba(70,104,255,0.66) 100%)', clipPath: `circle(${lit * 860}px at 50% 0%)`}} />
            {/* glass: light on the top face, a rim that is brightest at two corners, one glint that crosses when it lights */}
            <div style={{...fill, background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.03) 38%, rgba(255,255,255,0) 100%)'}} />
            <div style={{...abs, top: -60, bottom: -60, left: mix(-260, 1720, tw(f, hit + 8, 46, E.smooth)), width: 190, transform: 'skewX(-20deg)', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.3), rgba(255,255,255,0))'}} />
            <div style={{...fill, borderRadius: 32, padding: 2, background: 'linear-gradient(115deg, rgba(255,255,255,0.85) 0%, rgba(159,176,255,0.25) 28%, rgba(159,176,255,0.2) 70%, rgba(255,255,255,0.7) 100%)', opacity: mix(0.45, 1, lit), WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude'}} />
            <div style={{...abs, left: 44, top: 27}}><Icon3D n="computer" s={156} at={v0 + 132} /></div>
            <div style={{...abs, left: 236, top: 30, ...T, fontWeight: 700, fontSize: 44, lineHeight: '56px', letterSpacing: '-0.02em', color: '#fff'}}>Nền tảng công nghệ quản trị tài chính</div>
            <div style={{...abs, left: 236, right: 36, top: 108, display: 'flex', gap: 16}}>
              {mods.map(([l, g, at], i) => {
                const on = tw(f, at, 14, E.out);
                return (
                  <div key={l} style={{flex: `${i === 2 ? 1 : 0} 0 auto`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, height: 70, padding: '0 24px', borderRadius: 18, ...T, fontWeight: 700, fontSize: 25, letterSpacing: '-0.01em',
                    background: `rgba(255,255,255,${mix(0.12, 0.94, on)})`, color: on > 0.5 ? K.brand : '#fff', transform: `translateY(${-5 * Math.sin(Math.PI * on)}px)`, boxShadow: `inset 0 0 0 1.5px rgba(255,255,255,${0.3 * (1 - on)}), 0 14px 26px -14px rgba(6,14,60,${0.6 * on})`}}>
                    <Ico n={g} s={30} sw={2.2} />{l}
                  </div>
                );
              })}
            </div>
          </div>
      </div>
      <div style={{...abs, left: 960 - lw / 2, top: mix(468, 40, dock), transform: `translateX(${403 * (1 - form) * mix(1.9, 1, form)}px) scale(${mix(1.9, 1, form)})`, opacity: tw(f, v, 12, E.out)}}><LogoMark w={lw} color="#fff" ring={K.dark} words={words} /></div>
      {dock < 1 && <div style={{...abs, left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: 1 - tw(f, v0 + 48, 12, E.smooth)}}><Track text="Đồng hành cùng doanh nghiệp" at={v0 + 22} size={56} color="#fff" weight={600} /></div>}
      <div style={{...abs, left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}>
        <Rise text="4 trụ cột nghiệp vụ" at={v0 + 62} size={64} color="#fff" accent={{'4': K.glow}} />
        <div style={{opacity: mix(0.45, 1, tw(f, v0 + 136, 16, E.out))}}><Rise text="– 1 nền tảng công nghệ" at={v0 + 72} size={64} color="#fff" accent={{'1': K.glow}} /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 5 (problem 1): the report on footage; the title is all digits that resolve into words ============
export const P1: React.FC<SP3> = ({r}) => {
  const v = r[5].from;
  return (
    <AbsoluteFill>
      <Bg src="footage/laptop_calc.mp4" mode="full" />
      <div style={{...fill, background: 'linear-gradient(90deg, rgba(8,9,14,0.82) 0%, rgba(8,9,14,0.45) 55%, rgba(8,9,14,0.1) 100%)'}} />
      <div style={{...abs, left: 150, top: 560}}>
        <Tag n={1} at={v - 6} />
        <div style={{marginTop: 18}}><Scramble text="Báo cáo khó hiểu" at={v + 2} size={120} /></div>
        <div style={{marginTop: 18}}><Sub text="Báo cáo toàn số, đọc xong vẫn không biết phải làm gì." at={v + 34} size={36} color="rgba(255,255,255,0.82)" /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Rows 6-7: nd-01 on the floor (R1) → frontal 360° ring; then the ring steps left and a verdict bar fills ============
const SCORES: [string, number][] = [['Sinh lời', 5], ['Thanh khoản', 4], ['Hiệu quả chi phí', 3], ['Chất lượng số liệu', 3], ['Vốn lưu động', 2], ['Thuế & tuân thủ', 2]];
const VERDICT: [string, string, string, string][] = [['Tốt', '#1FBF8F', 'Sinh lời · Thanh khoản', 'check'], ['Theo dõi', '#8C97B8', 'Chi phí · Số liệu', 'clock'], ['Cần xử lý', '#E58A2E', 'Vốn lưu động · Thuế', 'warn']];
export const V06: React.FC<SP3> = ({r, r0}) => {
  const f = useCurrentFrame();
  const v6 = r[6].from;
  const v60 = r0[6].from;
  const v7 = r[7].from;
  const dolly = sp(f, v6, SP.floor);
  const flip = tw(f, v6 + 40, 14, E.smooth); // floor plane hands over to the ring
  const step = tw(f, v7 - 4, 24, E.smooth); // ring steps left for row 7
  const R = 210;
  const seg = (Math.PI * 2) / 6;
  const avg = mix(0, 3.2, tw(f, v7 + 4, 26, E.expo));
  const vt = [v7 + 28, v7 + 54, v7 + 72];
  return (
    <AbsoluteFill>
      <Bg src="footage/fin_reports.mp4" mode="frost" />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center', opacity: 1 - step, transform: `translateY(${-30 * step}px)`}}><Rise text="Nhận định tài chính 360°" at={v6 + 4} size={80} accent={{'360°': K.brand}} /></div>
      {f >= v7 - 6 && <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Track text="Đánh giá sức khỏe tài chính" at={v7 - 2} size={76} /></div>}
      {flip < 1 && (
        <div style={{...abs, left: 960 - 600, top: 300, width: 1200, height: 760, perspective: 1500, opacity: 1 - flip, filter: flip > 0 ? `blur(${flip * 12}px)` : undefined}}>
          <div style={{...fill, transform: `translateY(${mix(-200, 40, dolly)}px) scale(${mix(1.7, 1, dolly) * mix(1, 0.8, flip)}) rotateX(${mix(60, 46, dolly)}deg)`, transformOrigin: '50% 20%'}}>
            <Screen src="shots/nd-01-tong-quan.jpg" iw={1440} ih={2755} w={1200} h={760} views={[[0, 720, 560, 1.0]]} />
          </div>
        </div>
      )}
      {flip > 0 && (
        <div style={{...fill, opacity: flip, transform: `translateX(${-400 * step}px) scale(${mix(1, 0.8, step)})`, transformOrigin: '960px 600px'}}>
          <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
            {SCORES.map(([, sc], i) => {
              const a0 = -Math.PI / 2 + i * seg + 0.05;
              const a1 = a0 + seg - 0.1;
              const k = tw(f, v6 + 42 + i * 3, 20, E.out);
              const am = a0 + (a1 - a0) * k;
              const rr = R + 22;
              const pathFor = (b: number) => `M ${960 + Math.cos(a0) * rr} ${600 + Math.sin(a0) * rr} A ${rr} ${rr} 0 0 1 ${960 + Math.cos(b) * rr} ${600 + Math.sin(b) * rr}`;
              return (
                <g key={i}>
                  <path d={pathFor(a1)} fill="none" stroke="rgba(37,63,158,0.10)" strokeWidth={34} />
                  <path d={pathFor(a0 + (am - a0) * (sc / 5) + 0.0001)} fill="none" stroke={sc >= 4 ? K.mint : sc === 3 ? K.brandHi : K.brand} strokeWidth={34} />
                </g>
              );
            })}
          </svg>
          {SCORES.map(([l, sc], i) => {
            const am = -Math.PI / 2 + (i + 0.5) * seg;
            const cx = Math.cos(am);
            const tx = cx > 0.3 ? '0%' : cx < -0.3 ? '-100%' : '-50%';
            return (
              <div key={l} style={{...abs, left: 960 + cx * (R + 64), top: 600 + Math.sin(am) * (R + 70), transform: `translate(${tx}, -50%)`, textAlign: cx > 0.3 ? 'left' : cx < -0.3 ? 'right' : 'center', opacity: tw(f, v6 + 52 + i * 3, 12, E.out)}}>
                <div style={{...T, fontWeight: 600, fontSize: 24, color: K.grey}}>{l}</div>
                <div style={{...T, fontWeight: 800, fontSize: 34, color: K.ink}}>{sc}/5</div>
              </div>
            );
          })}
          <div style={{...abs, left: 960 - 150, top: 600 - 70, width: 300, textAlign: 'center'}}>
            <div style={{...T, fontWeight: 700, fontSize: 92, color: K.brand, lineHeight: 1}}>360°</div>
            <div style={{...T, fontWeight: 500, fontSize: 24, color: K.grey, marginTop: 8}}>6 góc nhìn</div>
          </div>
        </div>
      )}
      {/* row 6: the numbers in plain words (nd-01's own headline) */}
      <div style={{...abs, left: 960 - 560, top: 930, width: 1120, display: 'flex', justifyContent: 'center', opacity: tw(f, v60 + 98, 12, E.out) * (1 - step), transform: `translateY(${(1 - tw(f, v60 + 98, 18, E.out)) * 24}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px', borderRadius: 18, background: '#fff', boxShadow: '0 20px 40px -24px rgba(20,24,40,0.4)', fontFamily: FONT, fontSize: 28, color: K.ink, whiteSpace: 'nowrap'}}>
          <Ico n="chat" s={30} c={K.brand} sw={2.2} />
          {typed('Nha khoa lãi tốt và đủ tiền qua Tết; cần xử lý nợ nhà cung cấp.', f, v60 + 102, 1.2)}
        </div>
      </div>
      {/* row 7: average + a verdict bar that fills segment by segment on the VO */}
      {f >= v7 - 2 && (
        <div style={{...abs, left: 1000, top: 330, width: 800}}>
          <Pop at={v7}>
            <div style={{...T, fontWeight: 600, fontSize: 26, color: K.grey}}>Điểm trung bình 6 góc nhìn · tháng 11/2026</div>
            <div style={{...T, fontWeight: 700, fontSize: 140, color: K.ink, lineHeight: 1.12}}>{vn(avg, 1)}<span style={{fontSize: 60, color: K.grey}}>/5</span></div>
          </Pop>
          <div style={{display: 'flex', gap: 10, marginTop: 26, height: 30}}>
            {VERDICT.map(([l, c], i) => <div key={l} style={{flex: 1, borderRadius: 999, background: 'rgba(17,19,24,0.08)', overflow: 'hidden'}}><div style={{width: `${tw(f, vt[i], 22, E.out) * 100}%`, height: '100%', borderRadius: 999, background: c}} /></div>)}
          </div>
          <div style={{display: 'flex', gap: 10, marginTop: 18}}>
            {VERDICT.map(([l, c, names, ic], i) => (
              <div key={l} style={{flex: 1, opacity: tw(f, vt[i] + 6, 12, E.out), transform: `translateY(${(1 - tw(f, vt[i] + 6, 18, E.out)) * 16}px)`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8, ...T, fontWeight: 700, fontSize: 30, color: K.ink}}><Ico n={ic as 'check'} s={28} c={c} sw={2.6} />{l} · 2</div>
                <div style={{...T, fontSize: 21, color: K.grey, marginTop: 6}}>{names}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============ Row 8: the first action unfolds from a rule into a card (nd-07 behind it) ============
export const V08: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[8].from;
  const line = tw(f, v - 6, 12, E.out);
  const open = tw(f, v + 4, 18, E.out);
  const fields: [string, string, 'check' | 'user' | 'clock'][] = [['Việc cần làm', 'Chốt thuế & bảo hiểm phải nộp', 'check'], ['Người phụ trách', 'Kế toán', 'user'], ['Thời hạn', '1 ngày làm việc', 'clock']];
  return (
    <AbsoluteFill>
      <Bg src="footage/man_calc.mp4" mode="dark" />
      <Pop at={v - 8} y={40} style={{...abs, left: 1060, top: 90, transform: 'rotate(5deg)'}}>
        <Screen src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={760} h={460} views={[[0, 845, 420, 1.3]]} />
      </Pop>
      <div style={{...abs, left: 960 - 640, top: 540 - mix(2, 230, open), width: 1280, height: mix(4, 460, open), borderRadius: mix(2, 30, open), background: '#fff', transformOrigin: '50% 50%', transform: `scaleX(${line})`, boxShadow: '0 50px 90px -40px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <div style={{padding: 44, opacity: tw(f, v + 12, 12, E.out)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Chip text="Làm ngay · 1/8" tone="warn" size={26} />
            <div style={{...T, fontSize: 24, color: K.grey}}>Kế hoạch hành động · tháng 11/2026</div>
          </div>
          <div style={{...T, fontWeight: 700, fontSize: 52, color: K.ink, marginTop: 22}}>Chốt toàn bộ thuế và bảo hiểm phải nộp</div>
          <div style={{display: 'flex', gap: 24, marginTop: 40}}>
            {fields.map(([k, val, ic], i) => (
              <div key={k} style={{flex: 1, padding: '22px 24px', borderRadius: 20, background: '#F4F5F8', opacity: tw(f, v + 18 + i * 4, 12, E.out), transform: `translateY(${(1 - tw(f, v + 18 + i * 4, 18, E.out)) * 20}px)`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10, color: K.brand}}><Ico n={ic} s={28} sw={2.2} /><span style={{...T, fontWeight: 700, fontSize: 24, color: K.grey}}>{k}</span></div>
                <div style={{...T, fontWeight: 700, fontSize: 32, color: K.ink, marginTop: 12}}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 9: giant typed question, camera follows the caret (CARET_PAN), line shrinks into the input, answer lands ============
export const V09: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[9].from;
  // script change request (21/12): the question, an AI analysis and its suggested actions, highlighted
  const q = 'Cần tối ưu chi phí nào để cải thiện lợi nhuận?';
  const fpc = 1.25;
  const tAt = v + 2;
  const doneAt = tAt + q.length * fpc;
  const CW = 0.53 * 130;
  const pStart = tAt + ((1450 - 220) / CW) * fpc;
  const pDist = 220 + q.length * CW - 1450 + 160;
  const pan = M.caretPan(clamp01((f - pStart) / Math.max(20, doneAt + 6 - pStart)));
  const shrink = tw(f, doneAt + 2, 22, E.smooth);
  const ans = doneAt + 16;
  const sel = ans + 38;
  return (
    <AbsoluteFill>
      <Bg src="footage/laptop_calc.mp4" mode="frost" from={60} />
      <div style={{...abs, left: 960 - 680, top: 150, opacity: shrink, transform: `scale(${mix(0.94, 1, shrink)})`}}>
        <Screen src="shots/cs-06-hoi-ai.jpg" iw={1440} ih={900} w={1360} h={850} views={[[0, 720, 450, 1.0]]} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center', opacity: shrink}}><Sub text="Trợ lý AI – hỗ trợ ra quyết định" at={doneAt + 6} size={44} color={K.ink} /></div>
      <div style={{...abs, left: mix(220, 960 - 560, shrink), top: mix(460, 540, shrink), width: mix(4000, 1120, shrink), height: mix(160, 104, shrink), borderRadius: 999, background: shrink > 0 ? `rgba(255,255,255,${shrink})` : 'transparent', boxShadow: shrink > 0.5 ? '0 24px 50px -24px rgba(37,63,158,0.5)' : 'none', display: 'flex', alignItems: 'center', overflow: 'hidden'}}>
        <div style={{transform: `translateX(${mix(-pDist * pan, 0, shrink) + shrink * 40}px)`, fontFamily: FONT, fontWeight: 600, fontSize: mix(130, 38, shrink), color: K.ink, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center'}}>
          {shrink > 0.3 && <span style={{color: K.brand, marginRight: 18, opacity: tw(f, doneAt + 10, 10)}}><Ico n="spark" s={40} sw={2.4} /></span>}
          {typed(q, f, tAt, fpc)}<Caret h={mix(130, 42, shrink)} on={f < doneAt + 4} />
        </div>
      </div>
      <Land at={ans} style={{left: 960 - 560, top: 660}} travel={200}>
        <Card w={1120} h={322} pad={32}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, color: K.brand}}><Ico n="spark" s={30} sw={2.2} /><span style={{...T, fontSize: 24, color: K.grey}}>Trợ lý AI · phân tích theo sổ tháng 11/2026</span></div>
          {/* labels sit above their content, so the sentence and the chips get the card's full width */}
          <div style={{...T, fontWeight: 700, fontSize: 19, letterSpacing: '0.12em', color: K.grey, marginTop: 20}}>PHÂN TÍCH</div>
          <div style={{...T, fontWeight: 600, fontSize: 30, color: K.ink, marginTop: 6, height: 42}}>{typed('Vật tư +18 %, quảng cáo +12 % đang kéo lợi nhuận giảm.', f, ans + 4, 0.6)}</div>
          <div style={{...T, fontWeight: 700, fontSize: 19, letterSpacing: '0.12em', color: K.grey, marginTop: 18}}>ĐỀ XUẤT HÀNH ĐỘNG</div>
          <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 16, marginTop: 20}}>
            <Pop at={ans + 22}><Chip text="Đàm phán lại giá vật tư" tone="brand" icon="check" size={28} /></Pop>
            <Pop at={ans + 27}><Chip text="Dừng 2 kênh quảng cáo kém hiệu quả" tone="brand" icon="check" size={28} /></Pop>
            {/* R3 selection box, sized by the chips themselves */}
            {f >= sel && (
              <div style={{...abs, inset: -10, border: `3px solid ${K.brand}`, borderRadius: 10, opacity: tw(f, sel, 8, E.expo), transform: `scale(${mix(0.96, 1, tw(f, sel, 8, E.expo))})`}}>
                {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => <div key={`${x}${y}`} style={{...abs, left: `calc(${x * 100}% - 7px)`, top: `calc(${y * 100}% - 7px)`, width: 12, height: 12, borderRadius: 999, background: K.brand}} />)}
              </div>
            )}
          </div>
        </Card>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 10 (problem 2): split screen: the books say profit (footage), the bank balance drains ============
export const P2: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[10].from;
  const open = tw(f, v - 4, 22, E.smooth);
  const drain = tw(f, v + 58, 34, E.smooth);
  const l1 = tw(f, v + 2, 22, E.out);
  const l2 = tw(f, v + 8, 22, E.out);
  return (
    <AbsoluteFill style={{background: `radial-gradient(80% 90% at 75% 40%, #1C1F33 0%, ${K.dark} 75%)`}}>
      <div style={{...abs, left: 0, top: 0, width: 900, height: 1080, overflow: 'hidden', clipPath: `inset(0 0 0 ${(1 - open) * 100}%)`}}>
        <div style={{...abs, left: -510, top: 0, width: 1920, height: 1080}}><Bg src="footage/paper_charts.mp4" mode="full" /></div>
      </div>
      <div style={{...abs, left: 900, top: 0, width: 2, height: 1080, background: 'rgba(255,255,255,0.25)', transform: `scaleY(${open})`}} />
      <div style={{...abs, left: 1010, top: 210}}>
        <Tag n={2} at={v - 6} />
        <div style={{...T, fontWeight: 700, fontSize: 84, color: '#fff', lineHeight: 1.24, marginTop: 20, letterSpacing: '-0.025em', opacity: l1, transform: `translateX(${(1 - l1) * 80}px)`}}>Có lợi nhuận –</div>
        <div style={{...T, fontWeight: 700, fontSize: 84, color: K.glow, lineHeight: 1.24, letterSpacing: '-0.025em', opacity: l2, transform: `translateX(${(1 - l2) * 80}px)`}}>thiếu dòng tiền</div>
        <div style={{marginTop: 54, width: 760}}>
          {[
            {l: 'Lãi trên sổ · tháng 11/2026', val: `+${vn(486 * tw(f, v + 26, 26, E.expo))} tr`, c: '#3FD9A6', at: v + 24, arrow: '▲'},
            {l: 'Số dư tài khoản ngân hàng', val: `${vn(mix(486, 12, drain))} tr`, c: drain > 0.6 ? '#FF7A7F' : '#fff', at: v + 50, arrow: drain > 0.6 ? '▼' : ''},
          ].map((m) => (
            <div key={m.l} style={{display: 'flex', alignItems: 'baseline', padding: '26px 0', borderTop: '1px solid rgba(255,255,255,0.14)', opacity: tw(f, m.at, 12, E.out), transform: `translateY(${(1 - tw(f, m.at, 18, E.out)) * 18}px)`}}>
              <span style={{...T, fontSize: 30, color: K.greyDark}}>{m.l}</span>
              <span style={{...T, marginLeft: 'auto', fontWeight: 700, fontSize: 64, color: m.c}}>{m.val}<span style={{fontSize: 34, marginLeft: 10}}>{m.arrow}</span></span>
            </div>
          ))}
        </div>
        <div style={{marginTop: 22}}><Sub text="Sổ sách báo lãi, nhưng tài khoản lại không có tiền." at={v + 60} size={28} color={K.greyDark} /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Rows 11-12: nd-03 card, the camera dives into its chart, the chart goes live; then the runway card (R3 morph) ============
const WEEKS: [string, number][] = [['01/12', 4.27], ['08/12', 4.04], ['15/12', 4.31], ['22/12', 4.4], ['29/12', 4.4], ['05/01', 4.7], ['12/01', 4.5], ['19/01', 4.78], ['26/01', 4.86], ['02/02', 4.86], ['09/02', 3.91], ['16/02', 4.18], ['23/02', 4.27]];
export const V11: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[11].from;
  const v12 = r[12].from;
  const live = tw(f, v + 30, 14, E.smooth); // screenshot → live chart
  const leave = tw(f, v12 - 8, 18, E.smooth); // chart steps away for row 12
  const g0 = v + 34;
  const W = 1360;
  const H = 440;
  const bw = 70;
  const gap = (W - bw * WEEKS.length) / (WEEKS.length - 1);
  const y = (val: number) => H - (val / 6) * H;
  return (
    <AbsoluteFill>
      <Bg src="footage/charts_top.mp4" mode="dark" />
      {leave < 1 && (
        <div style={{...fill, opacity: 1 - leave, transform: `translateY(${-90 * leave}px) scale(${mix(1, 0.9, leave)})`, filter: leave > 0 ? `blur(${leave * 10}px)` : undefined}}>
          <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Cascade text="Dự báo dòng tiền" at={v + 2} size={84} color="#fff" accent={{'dòng': K.glow, 'tiền': K.glow}} /></div>
          <Pop at={v} y={60} style={{...abs, left: 960 - 760, top: 220}}>
            <div style={{position: 'relative', width: 1520, height: 720, borderRadius: 30, overflow: 'hidden', background: '#fff', boxShadow: '0 50px 100px -40px rgba(0,0,0,0.7)'}}>
              <div style={{...fill, opacity: 1 - live}}><Screen src="shots/nd-03-dong-tien.jpg" iw={1440} ih={2042} w={1520} h={720} r={30} views={[[v, 760, 420, 1.0], [v + 34, 850, 680, 1.28]]} /></div>
              <div style={{...abs, left: 80, top: 70, opacity: live}}>
                <div style={{...T, fontSize: 24, color: K.grey, marginBottom: 40}}>Tiền cuối mỗi tuần · tỷ đồng · kịch bản thận trọng</div>
                <div style={{position: 'relative', width: W, height: H + 60}}>
                  {[0, 2, 4, 6].map((t) => <div key={t} style={{...abs, left: 0, right: 0, top: y(t), borderTop: '1px solid rgba(17,19,24,0.08)'}}><span style={{...abs, left: -54, top: -14, ...T, fontSize: 20, color: K.grey}}>{t},0</span></div>)}
                  {WEEKS.map(([d, val], i) => {
                    const g = tw(f, g0 + i * 1.2, 20, E.out);
                    const low = i === 10;
                    const glow = low ? tw(f, v + 56, 16, E.out) : 0;
                    return (
                      <div key={d}>
                        <div style={{...abs, left: i * (bw + gap), top: y(val * g), width: bw, height: (val / 6) * H * g, borderRadius: '14px 14px 4px 4px', background: glow > 0 ? `linear-gradient(180deg, ${K.brandHi}, ${K.brand})` : 'rgba(37,63,158,0.2)', opacity: glow > 0 ? mix(0.3, 1, glow) : 1, boxShadow: glow > 0 ? `0 0 ${40 * glow}px rgba(92,120,240,0.7)` : undefined}} />
                        <div style={{...abs, left: i * (bw + gap) - 10, width: bw + 20, top: H + 16, textAlign: 'center', ...T, fontSize: 19, color: low ? K.ink : K.grey, fontWeight: low ? 700 : 500}}>{d}</div>
                        {low && <div style={{...abs, left: i * (bw + gap) - 70, width: bw + 140, top: y(val) - 64, textAlign: 'center', ...T, fontWeight: 800, fontSize: 30, color: K.brand, opacity: glow, transform: `translateY(${(1 - glow) * 14}px)`}}>Thấp nhất {vn(val, 2)} tỷ</div>}
                      </div>
                    );
                  })}
                  <div style={{...abs, left: 0, right: 0, top: y(2.29), borderTop: `3px dashed ${K.brand}`, opacity: tw(f, g0 + 18, 12, E.out)}}><span style={{...abs, left: 0, top: -40, ...T, fontWeight: 700, fontSize: 22, color: K.brand}}>Mức nên giữ 2,29 tỷ</span></div>
                </div>
              </div>
            </div>
          </Pop>
        </div>
      )}
      {f >= v12 - 6 && <V12 v={v12} />}
    </AbsoluteFill>
  );
};

// Row 12: R3 timer card (ring = runway) with the real December calendar; card -> pill morph, label rolls to "An toàn"
const V12: React.FC<{v: number}> = ({v}) => {
  const f = useCurrentFrame();
  const ring = tw(f, v + 6, 40, E.expo);
  const mh = tw(f, v + 50, 14, E.smooth);
  const mw = tw(f, v + 57, 14, E.smooth);
  const roll = tw(f, v + 64, 10, E.smooth);
  const W = mix(1180, 720, mw);
  const Hh = mix(470, 120, mh);
  const days = Array.from({length: 31}, (_, i) => i + 1);
  return (
    <>
      <div style={{...abs, left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center'}}><Track text="Kiểm soát khả năng thanh toán" at={v} size={76} color="#fff" accent={{'thanh': K.glow, 'toán': K.glow}} /></div>
      <Land at={v + 2} style={{left: 960 - W / 2, top: 330 + (470 - Hh) / 2}}>
        <div style={{width: W, height: Hh, borderRadius: mix(36, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(0,0,0,0.6)', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${mix(50, 34, mh)}px`, gap: mix(70, 24, mh), boxSizing: 'border-box'}}>
          <div style={{position: 'relative', width: mix(300, 64, mh), height: mix(300, 64, mh), flex: 'none'}}>
            <svg viewBox="0 0 300 300" width="100%" height="100%" style={{...abs}}>
              <circle cx={150} cy={150} r={128} fill="none" stroke="rgba(37,63,158,0.10)" strokeWidth={22} />
              <circle cx={150} cy={150} r={128} fill="none" stroke={mw > 0.6 ? K.mint : K.brand} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${804 * 0.8 * ring} 804`} transform="rotate(-90 150 150)" />
            </svg>
            <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', opacity: 1 - mh}}>
              <div><div style={{...T, fontWeight: 700, fontSize: 72, color: K.ink, lineHeight: 1}}>~{Math.round(4 * ring)}</div><div style={{...T, fontSize: 26, color: K.grey}}>tháng đủ chi</div></div>
            </div>
            <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: K.mint, opacity: clamp01((mh - 0.5) * 2)}}><Ico n="check" s={34} sw={3} /></div>
          </div>
          {mh < 0.5 ? (
            <div style={{opacity: 1 - mh * 2}}>
              <div style={{...T, fontWeight: 700, fontSize: 30, color: K.ink, marginBottom: 14}}>Tháng 12/2026</div>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 62px)', gap: 8}}>
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => <div key={d} style={{...T, fontSize: 18, color: K.grey, textAlign: 'center'}}>{d}</div>)}
                <div />
                {days.map((d, i) => {
                  const on = tw(f, v + 14 + Math.floor((i + 1) / 7) * 7, 12, E.out);
                  return <div key={d} style={{height: 40, borderRadius: 10, display: 'grid', placeItems: 'center', ...T, fontSize: 20, fontWeight: 600, background: `rgba(31,191,143,${0.16 * on})`, color: on > 0.5 ? '#0F8A63' : K.ink}}>{d}</div>;
                })}
              </div>
            </div>
          ) : (
            <div style={{height: 56, overflow: 'hidden', ...T, fontWeight: 700, fontSize: 36, color: '#0F8A63', opacity: clamp01((mh - 0.5) * 3)}}>
              <div style={{transform: `translateY(${-roll * 50}%)`}}>
                <div style={{height: 56, lineHeight: '56px'}}>Đủ chi ~4 tháng</div>
                <div style={{height: 56, lineHeight: '56px'}}>An toàn tới 28/02/2027</div>
              </div>
            </div>
          )}
        </div>
      </Land>
      <div style={{...abs, left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center'}}><Sub text="Mức nên giữ 2,29 tỷ · tuần thấp nhất 3,91 tỷ" at={v + 66} size={28} color={K.greyDark} /></div>
    </>
  );
};

// ============ Row 13: the held capital is one bar; it splits into stock and prepayments; nd-04 on the right ============
export const V13: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[13].from;
  const grow = tw(f, v + 2, 24, E.out);
  const sL = sp(f, v + 52, SP.soft);
  const sR = sp(f, v + 72, SP.soft);
  const BW = 800;
  const wl = BW * (1.16 / 2.96);
  const wr = BW - wl;
  const total = 2.96 * tw(f, v + 4, 26, E.expo);
  const share = Math.round(64 * tw(f, v + 84, 22, E.expo));
  const block = (w: number, label: string, val: string, bg: string, s: number, dx: number) => (
    <div style={{...abs, left: dx * s, top: 200 * s, width: w, height: 150, borderRadius: 22, background: bg, boxShadow: `0 ${30 * s}px 60px -30px rgba(0,0,0,0.6)`, padding: '22px 26px', boxSizing: 'border-box', overflow: 'hidden'}}>
      <div style={{...T, fontWeight: 600, fontSize: 24, color: 'rgba(255,255,255,0.78)', opacity: s}}>{label}</div>
      <div style={{...T, fontWeight: 700, fontSize: 48, color: '#fff', marginTop: 6, opacity: s}}>{val}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Bg src="footage/market_screens.mp4" mode="dark" />
      <div style={{...abs, left: 140, top: 96}}><Hero text="Nhận diện vốn bị ứ đọng" at={v} size={76} color="#fff" accent={{'ứ': K.glow, 'đọng': K.glow}} align="left" /></div>
      <div style={{...abs, left: 140, top: 300, width: BW, height: 420}}>
        <div style={{...abs, left: 0, top: -54, ...T, fontWeight: 600, fontSize: 26, color: K.greyDark, opacity: tw(f, v + 4, 12, E.out) * (1 - Math.max(sL, sR))}}>Tiền đang bị giữ · <span style={{color: '#fff', fontWeight: 700}}>{vn(total, 2)} tỷ</span></div>
        {/* the whole, as a ghost once it splits */}
        <div style={{...abs, left: 0, top: 0, width: BW, height: 150, borderRadius: 22, border: '2px dashed rgba(159,176,255,0.5)', opacity: Math.max(sL, sR), display: 'flex', alignItems: 'center', padding: '0 28px', boxSizing: 'border-box', gap: 18}}>
          <Ico n="coin" s={40} c={K.glow} sw={2.2} />
          <span style={{...T, fontWeight: 600, fontSize: 28, color: K.greyDark}}>Tổng vốn bị giữ</span>
          <span style={{...T, marginLeft: 'auto', fontWeight: 700, fontSize: 52, color: '#fff'}}>2,96 tỷ</span>
        </div>
        <div style={{...abs, left: 0, top: 0, width: BW, height: 150, transform: `scaleX(${grow})`, transformOrigin: '0 50%'}}>
          {block(wl, 'Hàng tồn kho', '1,16 tỷ', 'linear-gradient(135deg, #3B4FB8, #253F9E)', sL, 0)}
          <div style={{...abs, left: wl, top: 0, width: wr, height: 150}}>{block(wr, 'Công nợ · trả trước NCC', '1,80 tỷ', 'linear-gradient(135deg, #5C78F0, #3B4FB8)', sR, 24)}</div>
        </div>
        <div style={{...abs, left: 0, top: 400, opacity: tw(f, v + 82, 12, E.out), transform: `translateY(${(1 - tw(f, v + 82, 18, E.out)) * 20}px)`}}>
          <span style={{...T, fontWeight: 700, fontSize: 96, color: '#fff'}}>{share}%</span>
          <span style={{...T, fontWeight: 600, fontSize: 32, color: K.greyDark, marginLeft: 18}}>tiền trên sổ đang nằm ở đây</span>
        </div>
      </div>
      <div style={{...abs, left: 1040, top: 260, width: 760, height: 560, perspective: 1600}}>
        <Pop at={v + 8} y={50}>
          <div style={{transform: 'rotateY(-12deg)', transformOrigin: '100% 50%'}}>
            <Screen src="shots/nd-04-von-luu-dong.jpg" iw={1440} ih={2260} w={760} h={560} views={[[v + 8, 870, 330, 1.3], [v + 60, 560, 640, 1.55], [r[13].to, 560, 660, 1.58]]} />
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 14: the footage itself; a glass panel slides in with what can be freed ============
export const V14: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[14].from;
  const k = sp(f, v + 18, SP.soft);
  const items: [string, string][] = [['Giảm tồn kho vật tư', '−0,4 tỷ'], ['Thu hồi tiền trả trước', '−0,2 tỷ'], ['Vòng quay vốn', '62 → 48 ngày']];
  return (
    <AbsoluteFill>
      <Bg src="footage/man_calc.mp4" mode="full" from={30} />
      <div style={{...fill, background: 'linear-gradient(90deg, rgba(8,9,14,0.7) 0%, rgba(8,9,14,0.2) 50%, rgba(8,9,14,0.45) 100%)'}} />
      <div style={{...abs, left: 140, top: 150}}><Rise text="Tối ưu / vốn lưu động" at={v + 2} size={104} color="#fff" accent={{'vốn': K.glow, 'lưu': K.glow, 'động': K.glow}} align="left" /></div>
      <div style={{...abs, left: 140, top: 470}}><Sub text="Sử dụng nguồn tiền hiệu quả hơn" at={v + 30} size={34} color="rgba(255,255,255,0.8)" /></div>
      <div style={{...abs, left: 1140, top: 290, width: 640, padding: 44, boxSizing: 'border-box', borderRadius: 32, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', backdropFilter: 'blur(26px)', boxShadow: '0 50px 90px -40px rgba(0,0,0,0.7)',
        opacity: tw(f, v + 18, 14, E.out), transform: `translateX(${(1 - k) * 220}px) rotateY(${(1 - k) * -18}deg)`, filter: k < 0.9 ? `blur(${(0.9 - k) * 12}px)` : undefined}}>
        <div style={{...T, fontWeight: 600, fontSize: 26, color: 'rgba(255,255,255,0.78)'}}>Có thể giải phóng</div>
        <div style={{...T, fontWeight: 700, fontSize: 110, color: '#fff', lineHeight: 1.15}}>{vn(0.6 * tw(f, v + 24, 30, E.expo), 1)}<span style={{fontSize: 44, marginLeft: 12, color: 'rgba(255,255,255,0.8)'}}>tỷ</span></div>
        {items.map(([a, b], i) => (
          <div key={a} style={{display: 'flex', alignItems: 'baseline', padding: '20px 0', borderTop: '1px solid rgba(255,255,255,0.18)', opacity: tw(f, v + 40 + i * 6, 12, E.out), transform: `translateY(${(1 - tw(f, v + 40 + i * 6, 18, E.out)) * 14}px)`}}>
            <span style={{...T, fontSize: 28, color: 'rgba(255,255,255,0.85)'}}>{a}</span>
            <span style={{...T, marginLeft: 'auto', fontWeight: 700, fontSize: 32, color: '#fff'}}>{b}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 27 (script request 22/12, between rows 14 and 15): the client wall. The camera starts close on the first
// logos and pulls back while the wall lights up tile by tile; the two service groups step forward on the VO's words ============
// [file, aspect, group 0 accounting / 1 CFO], from the customer slide; accounting fills the left of every row, CFO the right
const CLIENTS: [string, number, 0 | 1][][] = [
  [['luxsmile', 3.511, 0], ['plum', 5.045, 0], ['saigon', 4.489, 0], ['nori', 3.024, 1], ['tcdata', 4.237, 1]],
  [['orion', 3.359, 0], ['binhan', 0.724, 0], ['nano', 3.679, 1], ['ivy', 1.099, 1]],
  [['anphuoc', 3.904, 0], ['ducvuong', 0.947, 0], ['elite', 2.408, 0], ['aipower', 2.379, 1], ['linkrad', 1.965, 1]],
];
const TW = 324;
const TH = 196;
const TG = 22;
const TILES = CLIENTS.flatMap((row, ri) => {
  const left = 960 - (row.length * TW + (row.length - 1) * TG) / 2;
  return row.map(([id, ar, g], ci) => {
    // equal optical weight: same area for every mark, inside one shared box
    const h = Math.min(126, 240 / ar, Math.sqrt(19500 / ar));
    return {id, g, x: left + ci * (TW + TG), y: 226 + ri * (TH + TG), w: h * ar, h};
  });
});
// lighting order follows the light across the wall: left to right, leaning with the beam
const ORDER = [...TILES].sort((a, b) => a.x + a.y * 0.55 - (b.x + b.y * 0.55)).map((t) => t.id);
export const V27: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[27].from;
  const cam = tw(f, v, 78, E.smooth);
  const g0 = v + 101; // "từ kế toán thuế"
  const g1 = v + 125; // "đến quản trị tài chính chuyên sâu"
  const all = v + 160;
  const on = [tw(f, g0, 14, E.smooth) * (1 - tw(f, g1, 14, E.smooth)), tw(f, g1, 14, E.smooth) * (1 - tw(f, all, 16, E.smooth))];
  return (
    <AbsoluteFill>
      <Bg src="footage/meeting_top.mp4" mode="frost" />
      <div style={{...fill, background: 'radial-gradient(75% 70% at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(228,237,255,0.82) 60%, rgba(186,205,250,0.78) 100%)'}} />
      <div style={{...fill, transform: `scale(${mix(1.42, 1, cam)})`, transformOrigin: '180px 200px'}}>
        {TILES.map((t) => {
          const at = v + 4 + ORDER.indexOf(t.id) * 3.7;
          const k = sp(f, at, SP.soft);
          if (f < at) return null;
          const mine = on[t.g];
          const other = on[1 - t.g];
          const glint = tw(f, at + 2, 26, E.smooth);
          return (
            <div key={t.id} style={{...abs, left: t.x, top: t.y, width: TW, height: TH, borderRadius: 26, background: '#fff', overflow: 'hidden', display: 'grid', placeItems: 'center',
              boxShadow: `0 ${22 + 14 * mine}px ${44 + 20 * mine}px -26px rgba(37,63,158,${0.38 + 0.25 * mine}), 0 0 0 ${3 * mine}px ${K.brand}`,
              opacity: tw(f, at, 10, E.out) * mix(1, 0.42, other), transform: `translateY(${(1 - k) * 46 - 6 * mine}px) scale(${mix(0.88, 1, k) * (1 + 0.025 * mine)})`, filter: k < 0.9 ? `blur(${(0.9 - k) * 10}px)` : undefined}}>
              <Img src={staticFile(`clients/${t.id}.png`)} style={{width: t.w, height: t.h, display: 'block'}} />
              {/* the light that brought the tile in runs over its face once */}
              {glint < 1 && <div style={{...abs, top: -40, bottom: -40, left: mix(-160, TW + 60, glint), width: 90, transform: 'skewX(-20deg)', background: 'linear-gradient(90deg, rgba(200,218,255,0), rgba(214,227,255,0.85), rgba(200,218,255,0))'}} />}
            </div>
          );
        })}
      </div>
      <div style={{...abs, left: 0, right: 0, top: 74, display: 'flex', justifyContent: 'center'}}><Wipe text="Được tin tưởng bởi các doanh nghiệp" at={v + 6} size={76} accent={{'tin': K.brand, 'tưởng': K.brand}} /></div>
      {([['Kế toán thuế', 'book', 614, g0], ['Quản trị tài chính chuyên sâu', 'pie', 1462, g1]] as const).map(([l, ic, x, at], i) => (
        <div key={l} style={{...abs, left: x - 400, width: 800, top: 918, display: 'flex', justifyContent: 'center'}}>
          <Pop at={at}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px 14px 22px', borderRadius: 999, background: K.brand, color: '#fff', boxShadow: `0 20px 40px -20px rgba(37,63,158,${0.5 + 0.3 * on[i]})`, ...T, fontWeight: 700, fontSize: 32}}><Ico n={ic} s={34} sw={2.2} />{l}</div>
          </Pop>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// keep exports used elsewhere
export {Dark};
