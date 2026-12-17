// v3 scenes, rows 1-14. Each row uses one measured reference mechanism (research/v3-plan.md).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, BracketUp, Card, Caret, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, K, Land, Light, LogoMark, M, mix, pillPose, Player, RingPill, Screen, sp, SP, Sub, tw, typed, vn} from './k';

export type Row = {from: number; to: number; speechEnd: number; pauses: [number, number][]};
export type SP3 = {r: Record<number, Row>; r0: Record<number, Row>; a0: number; dur: number};
const T: React.CSSProperties = {fontFamily: FONT, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'};

// ============ Row 1: footage on a tilted floor, dolly back (R1 FLOOR_DOLLY); words drop, recede, hero grows (R3) ============
export const V01: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[1].from;
  const dolly = sp(f, 4, SP.floor);
  const end = r[1].to;
  const out = tw(f, end - 10, 10, E.exit);
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      {/* floor grid under the plane */}
      <div style={{...abs, left: -400, right: -400, top: 600, height: 700, transform: 'perspective(1200px) rotateX(70deg)', transformOrigin: '50% 0%',
        backgroundImage: 'linear-gradient(rgba(159,176,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(159,176,255,0.10) 1px, transparent 1px)', backgroundSize: '80px 80px', maskImage: 'linear-gradient(transparent, black 30%, transparent 90%)'}} />
      <div style={{...abs, left: 960 - 560, top: 470, width: 1120, height: 630, perspective: 1400}}>
        <div style={{...fill, transform: `translateY(${mix(-260, 0, dolly)}px) scale(${mix(1.95, 1, dolly)}) rotateX(${mix(62, 48, dolly)}deg)`, transformOrigin: '50% 30%', opacity: 1 - out}}>
          <Player src="footage/crypto_desk.mp4" w={1120} h={630} />
        </div>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 210, display: 'flex', justifyContent: 'center'}}>
        <Hero text="Bạn đã thực sự" at={v + 22} size={78} color="#fff" weight={600} out={v + 50} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center', opacity: 1 - out}}>
        <Hero text="làm chủ tài chính?" at={v + 52} size={136} color="#fff" accent={{'làm': K.glow, 'chủ': K.glow}} />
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
export const V02: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const r2 = r[2].from;
  const r3 = r[3].from;
  const end = r[3].to;
  const times = [r2 + 1, r2 + 32, r2 + 83];
  const lift = tw(f, r3 - 4, 18, E.snappy);
  const out = tw(f, end - 10, 10, E.exit);
  const score = Math.round(mix(100, 42, tw(f, r3 + 8, 30, E.expo)));
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      {/* the script's media stay present as a dim ground */}
      <div style={{...fill, opacity: 0.09, filter: 'blur(2px) grayscale(0.7)'}}>
        {f < r3 ? <Img src={staticFile('img/desk_papers.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : <Player src="footage/market_screens.mp4" w={1920} h={1080} />}
      </div>
      <div style={{...fill, opacity: 1 - out, transform: `scale(${1 - out * 0.06})`}}>
        {PAINS.map((p, i) => {
          if (f < times[i] - 2) return null;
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
            <div style={{...abs, left: 0, right: 0, top: 150, textAlign: 'center', opacity: tw(f, r3, 10)}}>
              <div style={{fontFamily: FONT, fontWeight: 600, fontSize: 30, color: K.greyDark}}>Sức khỏe tài chính</div>
              <div style={{...T, fontWeight: 700, fontSize: 150, color: '#fff', lineHeight: 1.1}}>{score}<span style={{fontSize: 60, color: K.greyDark}}>/100</span><span style={{fontSize: 54, color: '#E5484D', marginLeft: 14}}>▼</span></div>
            </div>
            <div style={{...abs, right: 1920 - 960 + 290, top: 255, opacity: tw(f, r3 + 2, 10), transform: `translateX(${(1 - tw(f, r3 + 2, 16, E.expo)) * -40}px)`}}><Chip text="Rủi ro thuế" tone="warn" icon="warn" size={30} /></div>
            <div style={{...abs, left: 960 + 290, top: 255, opacity: tw(f, r3 + 26, 10), transform: `translateX(${(1 - tw(f, r3 + 26, 16, E.expo)) * 40}px)`}}><Chip text="Thiếu cơ sở ra quyết định" tone="warn" icon="question" size={30} /></div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 4: R3 logo: big mark shrinks, wordmark slides out; three R1 pills, bracket into the lockup ============
export const V04: React.FC<SP3> = ({r, r0}) => {
  const f = useCurrentFrame();
  const v = r[4].from;
  const v0 = r0[4].from;
  const k = tw(f, v + 16, 22, E.expo);
  const words = tw(f, v + 26, 18, E.expo);
  const s = mix(2.5, 1, k);
  const ax = mix(87, 490, k); // anchor: mark centre -> lockup centre (logo drawn at 980 px)
  const pills: [string, 'user' | 'chip' | 'spark', number][] = [['Chuyên gia', 'user', v0 + 107], ['Công nghệ', 'chip', v0 + 77], ['AI', 'spark', v0 + 63]];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960, top: 360}}>
        <div style={{...abs, left: -ax * s, top: -59 * s, transform: `scale(${s})`, transformOrigin: '0 0', opacity: tw(f, v, 8)}}>
          <LogoMark w={980} words={words} />
        </div>
      </div>
      <div style={{...abs, left: 960 - 520, top: 500}}><BracketUp w={1040} h={80} at={v0 + 112} color={K.brand} /></div>
      <div style={{...abs, left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', gap: 90}}>
        {pills.map(([l, g, at]) => {
          const lit = tw(f, at, 18, E.expo);
          return (
            <div key={l} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 44px 18px 18px', borderRadius: 999, background: '#fff', boxShadow: '0 24px 44px -26px rgba(20,24,40,0.45)', opacity: tw(f, v + 40, 10), transform: `translateY(${(1 - sp(f, v + 40, SP.ui)) * 30}px)`}}>
              <div style={{position: 'relative', width: 92, height: 92}}>
                <svg width={92} height={92} style={{...abs}}>
                  <circle cx={46} cy={46} r={40} fill="none" stroke="rgba(37,63,158,0.12)" strokeWidth={6} />
                  <circle cx={46} cy={46} r={40} fill="none" stroke={K.brand} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${251 * lit} 251`} transform="rotate(-90 46 46)" />
                </svg>
                <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: lit > 0.5 ? K.brand : K.grey}}><Ico n={g} s={44} sw={2.2} /></div>
              </div>
              <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: lit > 0.5 ? K.ink : K.grey}}>{l}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============ Problem rows (5, 10, 15, 21, 27): R3 video player card lands; title words drop; caption types; push in at the end ============
export const Problem: React.FC<SP3 & {n: number; row: number; title: string; src?: string; caption: string; body?: React.ReactNode}> = ({r, n, row, title, src, caption, body}) => {
  const f = useCurrentFrame();
  const v = r[row].from;
  const end = r[row].to;
  const push = tw(f, end - 14, 14, E.exit);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...fill, opacity: 1 - push}}>
        <div style={{...abs, left: 0, right: 0, top: 86, display: 'flex', justifyContent: 'center', opacity: tw(f, v - 6, 10)}}>
          <Chip text={`Vấn đề ${String(n).padStart(2, '0')}`} tone="grey" size={28} />
        </div>
        <div style={{...abs, left: 0, right: 0, top: 136, display: 'flex', justifyContent: 'center'}}>
          <Hero text={title} at={v + 2} size={84} />
        </div>
      </div>
      <Land at={v + 6} style={{left: 960 - 533, top: 300, transform: undefined}}>
        <div style={{transform: `scale(${mix(1, 1.9, push)}) translateY(${push * -60}px)`, transformOrigin: '50% 45%'}}>
          {src ? <Player src={src} w={1066} h={600} caption={caption} capAt={v + 30} /> : (
            <div style={{width: 1066, height: 600, borderRadius: 26, overflow: 'hidden', position: 'relative', background: '#14151C', boxShadow: '0 50px 90px -40px rgba(0,0,0,0.7)'}}>{body}</div>
          )}
        </div>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Rows 6-7: nd-01 on the floor (R1), then the frontal 360° ring of six scores; pills count the verdicts ============
const SCORES: [string, number][] = [['Sinh lời', 5], ['Thanh khoản', 4], ['Hiệu quả chi phí', 3], ['Chất lượng số liệu', 3], ['Vốn lưu động', 2], ['Thuế & tuân thủ', 2]];
export const V06: React.FC<SP3> = ({r, r0}) => {
  const f = useCurrentFrame();
  const v6 = r[6].from;
  const v60 = r0[6].from;
  const v7 = r[7].from;
  const dolly = sp(f, v6, SP.floor);
  const front = f >= v6 + 46;
  const R = 210;
  const seg = (i: number) => (Math.PI * 2) / 6;
  if (f >= v7) {
    // row 7: the six scores collapse into three verdict pills and an average
    const times = [v7 + 4, v7 + 40, v7 + 92];
    const avg = mix(0, 3.2, tw(f, v7 + 6, 24, E.expo));
    const verdicts: [string, number, 'mint' | 'grey' | 'warn'][] = [['Tốt', 2, 'mint'], ['Theo dõi', 2, 'grey'], ['Cần xử lý', 2, 'warn']];
    return (
      <AbsoluteFill>
        <Light />
        <div style={{...abs, left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}><Hero text="Đánh giá sức khỏe tài chính" at={v7} size={76} /></div>
        <div style={{...abs, left: 0, right: 0, top: 230, textAlign: 'center'}}>
          <div style={{...T, fontWeight: 700, fontSize: 140, color: K.ink, lineHeight: 1.1}}>{vn(avg, 1)}<span style={{fontSize: 60, color: K.grey}}>/5</span></div>
          <Sub text="Điểm trung bình 6 góc nhìn · tháng 11/2026" at={v7 + 10} size={28} />
        </div>
        <div style={{...abs, left: 960 - 470, top: 520}}><BracketUp w={940} h={70} at={v7 + 96} color={K.brand} /></div>
        {verdicts.map(([l, n, tone], i) => {
          if (f < times[i] - 2) return null;
          const pose = pillPose(f, i, times[1], 3, 470);
          return (
            <div key={l} style={{...abs, left: 960 + pose.x, top: 680, transform: `translate(-50%, -50%) scale(${pose.s * 1.5})`}}>
              <div style={{opacity: tw(f, times[i] - 2, 6), transform: `scale(${mix(0.7, 1, sp(f, times[i] - 2, SP.ui))})`}}>
                <Chip text={`${l} · ${Math.round(n * tw(f, times[i], 14, E.expo))}`} tone={tone} size={40} icon={tone === 'mint' ? 'check' : tone === 'warn' ? 'warn' : 'clock'} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="Nhận định tài chính 360°" at={v6 + 4} size={80} accent={{'360°': K.brand}} /></div>
      {!front ? (
        <div style={{...abs, left: 960 - 600, top: 300, width: 1200, height: 760, perspective: 1500}}>
          <div style={{...fill, transform: `translateY(${mix(-200, 40, dolly)}px) scale(${mix(1.7, 1, dolly)}) rotateX(${mix(60, 46, dolly)}deg)`, transformOrigin: '50% 20%'}}>
            <Screen src="shots/nd-01-tong-quan.jpg" iw={1440} ih={2755} w={1200} h={760} views={[[0, 720, 560, 1.0]]} />
          </div>
        </div>
      ) : (
        <>
          <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
            {SCORES.map(([, sc], i) => {
              const a0 = -Math.PI / 2 + i * seg(i) + 0.05;
              const a1 = a0 + seg(i) - 0.1;
              const k = tw(f, v6 + 48 + i * 3, 16, E.expo);
              const am = a0 + (a1 - a0) * k;
              const rr = R + 22;
              const pathFor = (rad: number, b: number) => `M ${960 + Math.cos(a0) * rad} ${600 + Math.sin(a0) * rad} A ${rad} ${rad} 0 0 1 ${960 + Math.cos(b) * rad} ${600 + Math.sin(b) * rad}`;
              const lvl = sc / 5;
              return (
                <g key={i}>
                  <path d={pathFor(rr, a1)} fill="none" stroke="rgba(37,63,158,0.10)" strokeWidth={34} />
                  <path d={pathFor(rr, a0 + (am - a0) * lvl + 0.0001)} fill="none" stroke={sc >= 4 ? K.mint : sc === 3 ? K.brandHi : K.brand} strokeWidth={34} strokeLinecap="butt" />
                </g>
              );
            })}
          </svg>
          {SCORES.map(([l, sc], i) => {
            const am = -Math.PI / 2 + (i + 0.5) * seg(i);
            const cx = Math.cos(am);
            const x = 960 + cx * (R + 64);
            const y = 600 + Math.sin(am) * (R + 70);
            const tx = cx > 0.3 ? '0%' : cx < -0.3 ? '-100%' : '-50%';
            return (
              <div key={l} style={{...abs, left: x, top: y, transform: `translate(${tx}, -50%)`, textAlign: cx > 0.3 ? 'left' : cx < -0.3 ? 'right' : 'center', opacity: tw(f, v6 + 56 + i * 3, 10)}}>
                <div style={{...T, fontWeight: 600, fontSize: 24, color: K.grey}}>{l}</div>
                <div style={{...T, fontWeight: 800, fontSize: 34, color: K.ink}}>{sc}/5</div>
              </div>
            );
          })}
          <div style={{...abs, left: 960 - 150, top: 600 - 70, width: 300, textAlign: 'center'}}>
            <div style={{...T, fontWeight: 700, fontSize: 92, color: K.brand, lineHeight: 1}}>360°</div>
            <div style={{...T, fontWeight: 500, fontSize: 24, color: K.grey, marginTop: 8}}>6 góc nhìn</div>
          </div>
          {/* the numbers, said in plain words (nd-01's own headline) */}
          <div style={{...abs, left: 960 - 560, top: 930, width: 1120, display: 'flex', justifyContent: 'center', opacity: tw(f, v60 + 98, 10), transform: `translateY(${(1 - tw(f, v60 + 98, 16, E.expo)) * 24}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px', borderRadius: 18, background: '#fff', boxShadow: '0 20px 40px -24px rgba(20,24,40,0.4)', fontFamily: FONT, fontSize: 28, color: K.ink, whiteSpace: 'nowrap'}}>
              <Ico n="chat" s={30} c={K.brand} sw={2.2} />
              {typed('Nha khoa lãi tốt và đủ tiền qua Tết; cần xử lý nợ nhà cung cấp.', f, v60 + 102, 1.2)}
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============ Row 8: nd-07 behind; the first task card lands and its three fields fill (R3 card) ============
export const V08: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[8].from;
  const fields: [string, string, 'check' | 'user' | 'clock'][] = [['Việc cần làm', 'Chốt thuế & bảo hiểm phải nộp', 'check'], ['Người phụ trách', 'Kế toán', 'user'], ['Thời hạn', '1 ngày làm việc', 'clock']];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 700, top: 120, opacity: 0.5, filter: 'blur(2px)', transform: 'scale(0.96)'}}>
        <Screen src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={1400} h={840} views={[[0, 845, 900, 1.0]]} />
      </div>
      <Land at={v} style={{left: 960 - 640, top: 300}}>
        <Card w={1280} h={460} pad={44}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Chip text="Làm ngay · 1/8" tone="warn" size={26} />
            <div style={{...T, fontSize: 24, color: K.grey}}>Kế hoạch hành động · tháng 11/2026</div>
          </div>
          <div style={{...T, fontWeight: 700, fontSize: 52, color: K.ink, marginTop: 22}}>Chốt toàn bộ thuế và bảo hiểm phải nộp</div>
          <div style={{display: 'flex', gap: 24, marginTop: 40}}>
            {fields.map(([k, val, ic], i) => (
              <div key={k} style={{flex: 1, padding: '22px 24px', borderRadius: 20, background: '#F4F5F8', opacity: tw(f, v + 8 + i * 4, 8), transform: `translateY(${(1 - tw(f, v + 8 + i * 4, 14, E.expo)) * 20}px)`}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 10, color: K.brand}}><Ico n={ic} s={28} sw={2.2} /><span style={{...T, fontWeight: 700, fontSize: 24, color: K.grey}}>{k}</span></div>
                <div style={{...T, fontWeight: 700, fontSize: 32, color: K.ink, marginTop: 12}}>{val}</div>
              </div>
            ))}
          </div>
        </Card>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 9: giant typed question, camera follows the caret (CARET_PAN), line shrinks into the input, answer lands ============
export const V09: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[9].from;
  const q = 'Doanh thu tháng trước là bao nhiêu?';
  const tAt = v + 6;
  const doneAt = tAt + q.length * 2.3;
  const CW = 0.53 * 130; // px per character at 130 px
  const pStart = tAt + ((1450 - 220) / CW) * 2.3;
  const pDist = 220 + q.length * CW - 1450 + 160;
  const pan = M.caretPan(clamp01((f - pStart) / Math.max(20, doneAt + 6 - pStart)));
  const shrink = tw(f, doneAt + 4, 18, E.snappy);
  const ans = doneAt + 20;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 680, top: 150, opacity: shrink, transform: `scale(${mix(0.94, 1, shrink)})`}}>
        <Screen src="shots/cs-06-hoi-ai.jpg" iw={1440} ih={900} w={1360} h={850} views={[[0, 720, 450, 1.0]]} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center', opacity: shrink}}><Sub text="Hỏi AI bằng ngôn ngữ tự nhiên" at={doneAt + 8} size={44} color={K.ink} /></div>
      {/* the line: giant while typing, then it becomes the field */}
      <div style={{...abs, left: mix(220, 960 - 560, shrink), top: mix(460, 562, shrink), width: mix(4000, 1120, shrink), height: mix(160, 104, shrink), borderRadius: 999, background: shrink > 0 ? `rgba(255,255,255,${shrink})` : 'transparent', boxShadow: shrink > 0.5 ? '0 24px 50px -24px rgba(37,63,158,0.5)' : 'none', display: 'flex', alignItems: 'center', overflow: 'hidden'}}>
        <div style={{transform: `translateX(${mix(-pDist * pan, 0, shrink) + shrink * 40}px)`, fontFamily: FONT, fontWeight: 600, fontSize: mix(130, 40, shrink), color: K.ink, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center'}}>
          {shrink > 0.3 && <span style={{color: K.brand, marginRight: 18}}><Ico n="spark" s={40} sw={2.4} /></span>}
          {typed(q, f, tAt)}<Caret h={mix(130, 44, shrink)} on={f < doneAt + 4} />
        </div>
      </div>
      <Land at={ans} style={{left: 960 - 470, top: 700}} travel={200}>
        <Card w={940} h={200} pad={30}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, color: K.brand}}><Ico n="spark" s={30} sw={2.2} /><span style={{...T, fontSize: 24, color: K.grey}}>Trợ lý AI · theo sổ đã khóa tháng 11/2026</span></div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 16}}>
            <div style={{...T, fontWeight: 700, fontSize: 64, color: K.ink}}>{vn(1542.9 * tw(f, ans + 6, 22, E.expo), 1)} <span style={{fontSize: 30, color: K.grey}}>triệu</span></div>
            <Chip text="+74,9 tr · +5,1 %" tone="mint" size={26} />
          </div>
        </Card>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 11: nd-03 on the floor; weekly bars grow (1 f stagger), frontal cut, the lowest week glows (R1) ============
const WEEKS: [string, number][] = [['01/12', 4.27], ['08/12', 4.04], ['15/12', 4.31], ['22/12', 4.4], ['29/12', 4.4], ['05/01', 4.7], ['12/01', 4.5], ['19/01', 4.78], ['26/01', 4.86], ['02/02', 4.86], ['09/02', 3.91], ['16/02', 4.18], ['23/02', 4.27]];
export const V11: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[11].from;
  const v12 = r[12].from;
  const front = f >= v + 40;
  const dolly = sp(f, v, SP.floor);
  if (f >= v12) return <V12 v={v12} />;
  const chart = (g0: number) => {
    const W = 1500;
    const H = 520;
    const bw = 76;
    const gap = (W - bw * WEEKS.length) / (WEEKS.length - 1);
    const y = (val: number) => H - (val / 6) * H;
    return (
      <div style={{position: 'relative', width: W, height: H + 60}}>
        {[0, 2, 4, 6].map((t) => <div key={t} style={{...abs, left: 0, right: 0, top: y(t), borderTop: '1px solid rgba(17,19,24,0.08)'}}><span style={{...abs, left: -54, top: -14, ...T, fontSize: 20, color: K.grey}}>{t},0</span></div>)}
        {WEEKS.map(([d, val], i) => {
          const g = tw(f, g0 + i, 16, E.expo);
          const low = i === 10;
          const glow = low && front ? tw(f, v + 52, 12, E.expo) : 0;
          return (
            <div key={d}>
              <div style={{...abs, left: i * (bw + gap), top: y(val * g), width: bw, height: (val / 6) * H * g, borderRadius: '14px 14px 4px 4px', background: low && glow > 0 ? `linear-gradient(180deg, #FFFFFF ${(1 - glow) * 100}%, ${K.brandHi} ${(1 - glow) * 100 + 10}%, ${K.brand} 100%)` : 'rgba(37,63,158,0.22)', boxShadow: glow > 0 ? `0 0 ${40 * glow}px rgba(92,120,240,0.7)` : undefined}} />
              <div style={{...abs, left: i * (bw + gap) - 10, width: bw + 20, top: H + 16, textAlign: 'center', ...T, fontSize: 19, color: low ? K.ink : K.grey, fontWeight: low ? 700 : 500}}>{d}</div>
              {low && glow > 0.2 && <div style={{...abs, left: i * (bw + gap) - 60, width: bw + 120, top: y(val) - 66, textAlign: 'center', ...T, fontWeight: 800, fontSize: 30, color: K.brand, opacity: glow}}>Thấp nhất {vn(val, 2)} tỷ</div>}
            </div>
          );
        })}
        <div style={{...abs, left: 0, right: 0, top: y(2.29), borderTop: `3px dashed ${K.brand}`, opacity: tw(f, g0 + 16, 10)}}><span style={{...abs, right: 0, top: -38, ...T, fontWeight: 700, fontSize: 22, color: K.brand}}>Mức nên giữ 2,29 tỷ</span></div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="Dự báo dòng tiền" at={v + 2} size={84} accent={{'dòng': K.brand, 'tiền': K.brand}} /></div>
      {!front ? (
        <div style={{...abs, left: 960 - 650, top: 270, width: 1300, height: 760, perspective: 1500}}>
          <div style={{...fill, transform: `translateY(${mix(-160, 30, dolly)}px) scale(${mix(1.6, 1, dolly)}) rotateX(${mix(60, 50, dolly)}deg)`, transformOrigin: '50% 20%'}}>
            <Screen src="shots/nd-03-dong-tien.jpg" iw={1440} ih={2042} w={1300} h={760} views={[[0, 760, 640, 1.05]]} />
          </div>
        </div>
      ) : (
        <div style={{...abs, left: 960 - 750 + 30, top: 330}}>
          {chart(v + 40)}
          <div style={{...abs, left: 0, top: -64, ...T, fontSize: 24, color: K.grey}}>Tiền cuối mỗi tuần · tỷ đồng · kịch bản thận trọng</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Row 12: R3 timer card (ring = runway) with the real December calendar; then card -> pill morph, label rolls to "An toàn"
const V12: React.FC<{v: number}> = ({v}) => {
  const f = useCurrentFrame();
  const local = f;
  const ring = tw(local, v + 6, 40, E.expo);
  const mh = tw(local, v + 66, 8, E.snappy); // height collapses first (R3)
  const mw = tw(local, v + 72, 8, E.snappy); // then width
  const roll = tw(local, v + 76, 6, E.snappy);
  const W = mix(1180, 720, mw);
  const Hh = mix(470, 120, mh);
  // December 2026 starts on a Tuesday
  const days = Array.from({length: 31}, (_, i) => i + 1);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center'}}><Hero text="Kiểm soát khả năng thanh toán" at={v} size={76} accent={{'thanh': K.brand, 'toán': K.brand}} /></div>
      <Land at={v + 2} style={{left: 960 - W / 2, top: 330 + (470 - Hh) / 2}}>
        <div style={{width: W, height: Hh, borderRadius: mix(36, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.45)', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${mix(50, 34, mh)}px`, gap: mix(70, 24, mh), boxSizing: 'border-box'}}>
          <div style={{position: 'relative', width: mix(300, 64, mh), height: mix(300, 64, mh), flex: 'none'}}>
            <svg viewBox="0 0 300 300" width="100%" height="100%" style={{...abs}}>
              <circle cx={150} cy={150} r={128} fill="none" stroke="rgba(37,63,158,0.10)" strokeWidth={22} />
              <circle cx={150} cy={150} r={128} fill="none" stroke={mw > 0.6 ? K.mint : K.brand} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${804 * 0.8 * ring} 804`} transform="rotate(-90 150 150)" />
            </svg>
            <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', opacity: 1 - mh}}>
              <div><div style={{...T, fontWeight: 700, fontSize: 72, color: K.ink, lineHeight: 1}}>~{Math.round(4 * ring)}</div><div style={{...T, fontSize: 26, color: K.grey}}>tháng đủ chi</div></div>
            </div>
            {mh > 0.6 && <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: K.mint}}><Ico n="check" s={34} sw={3} /></div>}
          </div>
          {mh < 0.5 ? (
            <div style={{opacity: 1 - mh * 2}}>
              <div style={{...T, fontWeight: 700, fontSize: 30, color: K.ink, marginBottom: 14}}>Tháng 12/2026</div>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 62px)', gap: 8}}>
                {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => <div key={d} style={{...T, fontSize: 18, color: K.grey, textAlign: 'center'}}>{d}</div>)}
                <div />
                {days.map((d, i) => {
                  const wk = Math.floor((i + 1) / 7);
                  const on = tw(local, v + 14 + wk * 8, 10, E.expo);
                  return <div key={d} style={{height: 40, borderRadius: 10, display: 'grid', placeItems: 'center', ...T, fontSize: 20, fontWeight: 600, background: on > 0.5 ? 'rgba(31,191,143,0.16)' : '#F4F5F8', color: on > 0.5 ? '#0F8A63' : K.ink}}>{d}</div>;
                })}
              </div>
            </div>
          ) : (
            <div style={{height: 56, overflow: 'hidden', ...T, fontWeight: 700, fontSize: 36, color: '#0F8A63'}}>
              <div style={{transform: `translateY(${-roll * 50}%)`}}>
                <div style={{height: 56, lineHeight: '56px'}}>Đủ chi ~4 tháng</div>
                <div style={{height: 56, lineHeight: '56px'}}>An toàn tới 28/02/2027</div>
              </div>
            </div>
          )}
        </div>
      </Land>
      <div style={{...abs, left: 0, right: 0, top: 860, display: 'flex', justifyContent: 'center', opacity: tw(local, v + 84, 10)}}><Sub text="Mức nên giữ 2,29 tỷ · tuần thấp nhất 3,91 tỷ" at={v + 84} size={28} /></div>
    </AbsoluteFill>
  );
};

// ============ Row 13: R1 pills: capital held, split into stock and prepayments, bracket into its share of cash ============
export const V13: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[13].from;
  const times = [v + 6, v + 40, v + 52];
  const items = [
    {v: 2.96, unit: ' tỷ', label: 'Tiền bị giữ', icon: 'coin' as const, p: 0.64},
    {v: 1.16, unit: ' tỷ', label: 'Hàng tồn kho', icon: 'box' as const, p: 0.39},
    {v: 1.8, unit: ' tỷ', label: 'Trả trước nhà cung cấp', icon: 'doc' as const, p: 0.61},
  ];
  const share = Math.round(64 * tw(f, v + 78, 22, E.expo));
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...fill, opacity: 0.12, filter: 'blur(4px)'}}><Img src={staticFile('shots/nd-04-von-luu-dong.jpg')} style={{width: '100%', objectFit: 'cover', objectPosition: 'top'}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 86, display: 'flex', justifyContent: 'center'}}><Hero text="Nhận diện vốn bị ứ đọng" at={v} size={76} color="#fff" accent={{'ứ': K.glow, 'đọng': K.glow}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 222, textAlign: 'center', opacity: tw(f, v + 74, 10)}}>
        <div style={{...T, fontWeight: 700, fontSize: 120, color: '#fff', lineHeight: 1.1}}>{share}<span style={{fontSize: 56, color: K.greyDark}}>% tiền trên sổ</span></div>
      </div>
      <div style={{...abs, left: 960 - 560, top: 440}}><BracketUp w={1120} h={80} at={v + 72} /></div>
      {items.map((p, i) => {
        if (f < times[i] - 2) return null;
        const pose = pillPose(f, i, times[1], 3, 560);
        return (
          <div key={i} style={{...abs, left: 960 + pose.x, top: 660, transform: `translate(-50%, -50%) scale(${pose.s})`}}>
            <RingPill value={p.v} dec={2} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={48} sw={2.2} />} at={times[i]} p={p.p} size={1.85} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============ Row 14: footage in a player; hero words; a pill lands with what can be freed ============
export const V14: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[14].from;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center'}}><Hero text="Tối ưu vốn lưu động" at={v + 2} size={92} accent={{'vốn': K.brand, 'lưu': K.brand, 'động': K.brand}} /></div>
      <Land at={v + 4} style={{left: 160, top: 280}}><Player src="footage/man_calc.mp4" w={1066} h={600} /></Land>
      <Land at={v + 36} style={{left: 1300, top: 470}} travel={220} dir={-1}>
        <RingPill value={0.6} dec={1} unit=" tỷ" icon={<Ico n="coin" s={34} sw={2.2} />} at={v + 40} p={0.6} dark={false} size={1.1} />
        <div style={{...T, fontWeight: 600, fontSize: 24, color: K.grey, textAlign: 'center', marginTop: 10}}>Có thể lấy lại từ kho vật tư</div>
      </Land>
    </AbsoluteFill>
  );
};
