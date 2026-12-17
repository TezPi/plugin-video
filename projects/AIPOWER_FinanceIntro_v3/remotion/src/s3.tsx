// v3.1 scenes, rows 27-37.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, Bg, Card, Caret, Cascade, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, Icon3D, K, Land, Light, LogoMark, M, mix, Pop, Rise, Screen, sp, SP, Sub, Track, tw, typed, vn, Wipe} from './k';
import {SP3, T, Tag} from './s1';

// ============ Row 27 (problem 5): the meeting in a tall frame; the CFO seat is drawn empty ============
export const P5: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[27].from;
  const open = tw(f, v - 4, 24, E.smooth);
  const seat = tw(f, v + 28, 26, E.smooth);
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: 140, top: 130, width: 720, height: 820, borderRadius: 30, overflow: 'hidden', clipPath: `inset(${(1 - open) * 100}% 0 0 0 round 30px)`, boxShadow: '0 60px 100px -40px rgba(0,0,0,0.8)'}}>
        <div style={{...abs, left: -600, top: -130, width: 1920, height: 1080, transform: `scale(${mix(1.15, 1.05, open)})`}}><Bg src="footage/meeting_top.mp4" mode="full" /></div>
      </div>
      <div style={{...abs, left: 960, top: 190}}>
        <Tag n={5} at={v - 6} />
        <div style={{marginTop: 20}}><Cascade text="Thiếu nguồn lực" at={v + 2} size={88} color="#fff" align="left" /></div>
        <Cascade text="quản trị tài chính" at={v + 10} size={88} color={K.glow} align="left" />
        <div style={{position: 'relative', width: 780, height: 220, marginTop: 50}}>
          <svg width={780} height={220} style={{...abs, left: 0, top: 0}}>
            <rect x={2} y={2} width={776} height={216} rx={28} fill="rgba(255,255,255,0.03)" stroke="rgba(159,176,255,0.6)" strokeWidth={2.5} strokeDasharray="10 9" pathLength={1000} style={{strokeDashoffset: 0}} opacity={seat} />
          </svg>
          <div style={{...abs, left: 34, top: 34, display: 'flex', alignItems: 'center', gap: 26, opacity: tw(f, v + 36, 14, E.out)}}>
            <div style={{width: 120, height: 120, borderRadius: 999, border: '3px dashed rgba(159,176,255,0.7)', display: 'grid', placeItems: 'center', ...T, fontWeight: 700, fontSize: 54, color: K.glow}}>?</div>
            <div>
              <div style={{...T, fontWeight: 700, fontSize: 36, color: '#fff'}}>Giám đốc tài chính (CFO)</div>
              <div style={{marginTop: 14}}><Chip text="Chưa có" tone="warn" icon="warn" size={26} /></div>
            </div>
          </div>
        </div>
        <div style={{marginTop: 30}}><Sub text="Tuyển riêng: ~60–80 triệu/tháng · khó với doanh nghiệp nhỏ" at={v + 62} size={28} color={K.greyDark} /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 28: two expert cards flip in on the VO (KTT, then CFO); cfo-01's project list rises under them ============
export const V28: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[28].from;
  const cards: [string, string, string, number, string, number][] = [['KT', 'Kế toán trưởng', 'doanh nghiệp đồng hành', 2, 'Theo nhu cầu', v + 26], ['CF', 'Chuyên gia CFO', 'dự án tư vấn', 4, 'Theo dự án', v + 84]];
  return (
    <AbsoluteFill>
      <Bg src="footage/man_calc.mp4" mode="dark" from={40} />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Wipe text="Chuyên gia tài chính đồng hành" at={v} size={80} color="#fff" accent={{'đồng': K.glow, 'hành': K.glow}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 240, display: 'flex', justifyContent: 'center', gap: 60, perspective: 1600}}>
        {cards.map(([ini, role, unit, n, chip, at]) => {
          const k = sp(f, at, SP.soft);
          return (
            <div key={role} style={{width: 600, opacity: tw(f, at, 10, E.out), transform: `rotateY(${(1 - k) * 80}deg)`, transformOrigin: '0% 50%'}}>
              <Card w={600} h={230} pad={34}>
                <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
                  <div style={{width: 96, height: 96, borderRadius: 999, background: `linear-gradient(150deg, ${K.brandHi}, ${K.brand})`, display: 'grid', placeItems: 'center', ...T, fontWeight: 700, fontSize: 36, color: '#fff'}}>{ini}</div>
                  <div>
                    <div style={{...T, fontWeight: 700, fontSize: 36, color: K.ink}}>{role}</div>
                    <div style={{marginTop: 10}}><Chip text={chip} tone="brand" size={22} /></div>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 24}}>
                  <span style={{...T, fontWeight: 700, fontSize: 52, color: K.ink}}>{Math.round(n * tw(f, at + 6, 20, E.expo))}</span>
                  <span style={{...T, fontSize: 26, color: K.grey}}>{unit}</span>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
      <Land at={v + 106} style={{left: 960 - 650, top: 560}} travel={300}>
        <Screen src="shots/cfo-01-tu-van.jpg" iw={1440} ih={900} w={1300} h={420} views={[[v + 106, 830, 230, 1.12], [r[28].to, 830, 240, 1.15]]} />
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 29: the footage itself; the four disciplines type as one line, the camera follows the caret (R2) ============
export const V29: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[29].from;
  const line = 'Phân tích kinh doanh • Chi phí • Dòng tiền • Nguồn vốn';
  const fpc = 1.7;
  const dur = line.length * fpc;
  const pan = M.caretPan(clamp01((f - v - 14) / dur));
  const shown = typed(line, f, v + 2, fpc);
  return (
    <AbsoluteFill>
      <Bg src="footage/fin_reports.mp4" mode="full" from={30} />
      <div style={{...abs, left: 160, top: 640}}><Sub text="Chuyên gia CFO tư vấn" at={v - 2} size={32} color="rgba(255,255,255,0.8)" /></div>
      <div style={{...abs, left: 0, top: 690, width: 1920, overflow: 'hidden', height: 190}}>
        <div style={{...abs, left: 160, top: 16, transform: `translateX(${-1250 * pan}px)`, ...T, fontWeight: 700, fontSize: 112, color: '#fff', letterSpacing: '-0.02em', textShadow: '0 6px 30px rgba(0,0,0,0.45)'}}>
          {shown.split('•').map((part, i, arr) => (
            <React.Fragment key={i}>{part}{i < arr.length - 1 && <span style={{color: K.glow}}>•</span>}</React.Fragment>
          ))}
          <Caret h={112} color={K.glow} on={f < v + 2 + dur + 6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 30: two product screens on tilted planes (R2); the work counts up under them ============
export const V30: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[30].from;
  const stats: [number, string, string, number][] = [[32, '', 'hồ sơ đã tổng hợp', v + 26], [76, '/242', 'ô số liệu đã xử lý', v + 34], [8, '', 'phép kiểm tra', v + 42]];
  return (
    <AbsoluteFill>
      <Bg src="footage/charts_top.mp4" mode="dark" from={20} />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Rise text="AI hỗ trợ chuyên gia phân tích" at={v} size={80} color="#fff" accent={{AI: K.glow}} /></div>
      <div style={{...abs, left: 120, top: 230, width: 800, height: 520, perspective: 1600}}>
        <Land at={v + 4} style={{left: 0, top: 0}}><div style={{transform: 'rotateY(14deg)', transformOrigin: '100% 50%'}}><Screen src="shots/cfo-02-du-an-tro-chuyen.jpg" iw={1440} ih={984} w={800} h={520} views={[[0, 840, 600, 1.35]]} /></div></Land>
      </div>
      <div style={{...abs, left: 1000, top: 230, width: 800, height: 520, perspective: 1600}}>
        <Land at={v + 10} style={{left: 0, top: 0}} dir={-1}><div style={{transform: 'rotateY(-14deg)', transformOrigin: '0% 50%'}}><Screen src="shots/cfo-04-du-an-so-lieu.jpg" iw={1440} ih={2600} w={800} h={520} views={[[v + 10, 840, 640, 1.3], [r[30].to, 840, 860, 1.3]]} /></div></Land>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 810, display: 'flex', justifyContent: 'center', gap: 120}}>
        {stats.map(([n, unit, l, at]) => (
          <Pop key={l} at={at}>
            <div style={{textAlign: 'center'}}>
              <div style={{...T, fontWeight: 700, fontSize: 72, color: '#fff'}}>{Math.round(n * tw(f, at, 24, E.expo))}<span style={{fontSize: 36, color: K.greyDark}}>{unit}</span></div>
              <div style={{...T, fontSize: 26, color: K.greyDark}}>{l}</div>
            </div>
          </Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 31: AI's draft (cfo-05 text) types in a card, the card morphs into the expert's sign-off pill (R3), signature ============
export const V31: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[31].from;
  const m0 = v + 58;
  const mh = tw(f, m0, 14, E.smooth);
  const mw = tw(f, m0 + 8, 14, E.smooth);
  const roll = tw(f, m0 + 18, 10, E.smooth);
  const sign = tw(f, m0 + 22, 26, E.smooth);
  const W = mix(1240, 760, mw);
  const H = mix(470, 120, mh);
  const draft = ['Tổng dư nợ vay theo số liệu đã nhập là 4.400 triệu đồng,', 'gồm vay và nợ thuê tài chính ngắn hạn 1.900 triệu…', 'Vốn chủ sở hữu hiện là 5.000 triệu; tổng nợ phải trả là 6.100 triệu.'];
  return (
    <AbsoluteFill>
      <Bg src="footage/paper_charts.mp4" mode="frost" from={90} />
      <div style={{...abs, left: 960 - 650, top: 200, opacity: mix(0.35, 0.12, mw), filter: 'blur(1.5px)'}}><Screen src="shots/cfo-05-du-an-bai-viet.jpg" iw={1440} ih={3000} w={1300} h={820} views={[[0, 820, 700, 1.1], [r[31].to, 820, 1000, 1.1]]} /></div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Track text="AI soạn – chuyên gia duyệt" at={v - 2} size={80} accent={{AI: K.brand}} /></div>
      <Land at={v + 2} style={{left: 960 - W / 2, top: 300 + (470 - H) / 2}}>
        <div style={{width: W, height: H, borderRadius: mix(32, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.5)', overflow: 'hidden', padding: `0 ${mix(48, 30, mh)}px`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          {mh < 0.5 ? (
            <div style={{opacity: 1 - mh * 2}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <Chip text="AI soạn · bản 3" tone="brand" icon="spark" size={24} />
                <span style={{...T, fontSize: 22, color: K.grey}}>Tối ưu cấu trúc vốn doanh nghiệp · năm 2025</span>
              </div>
              <div style={{...T, fontWeight: 700, fontSize: 34, color: K.ink, marginTop: 22}}>1. Tóm tắt một trang</div>
              {draft.map((ln, i) => (
                <div key={i} style={{...T, fontSize: 27, color: '#3A3F4B', marginTop: 12}}>{typed(ln, f, v + 10 + i * 13, 0.55)}</div>
              ))}
            </div>
          ) : (
            <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: clamp01((mh - 0.5) * 3)}}>
              <div style={{width: 60, height: 60, borderRadius: 999, background: K.mint, display: 'grid', placeItems: 'center', color: '#fff'}}><Ico n="check" s={34} sw={3} /></div>
              <div style={{height: 54, overflow: 'hidden', ...T, fontWeight: 700, fontSize: 36, color: '#0F8A63'}}>
                <div style={{transform: `translateY(${-roll * 50}%)`}}>
                  <div style={{height: 54, lineHeight: '54px'}}>Bản nháp của AI</div>
                  <div style={{height: 54, lineHeight: '54px'}}>Chuyên gia đã duyệt, ký phát hành</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Land>
      <svg width={420} height={110} viewBox="0 0 270 100" style={{...abs, left: 960 - 210, top: 610, overflow: 'visible', opacity: tw(f, m0 + 20, 8)}}>
        <path d="M10 70 C 40 10, 60 10, 55 60 S 80 90, 100 40 S 130 10, 140 55 C 150 85, 175 40, 190 50 S 230 70, 260 30" fill="none" stroke={K.brand} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sign} />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 740, display: 'flex', justifyContent: 'center'}}><Sub text="Phát hành 30/11/2026 21:57 · Chuyên gia CFO" at={m0 + 40} size={26} /></div>
    </AbsoluteFill>
  );
};

// ============ Row 32: nd-07's four options fan out of one stack like a hand of cards; nd-07 rises under them ============
const OPTS: [string, string, string, 'warn' | 'grey'][] = [['Gửi kỳ hạn', 'Có tiền chưa cần dùng ít nhất 1–3 tháng', 'Chờ chốt số', 'warn'], ['Rút lợi nhuận', 'Đã chốt số, để riêng tiền thuế', 'Chờ chốt số', 'warn'], ['Đầu tư máy, mở rộng', 'Doanh thu ổn định, lịch ghế đầy', 'Chờ số liệu', 'warn'], ['Trả trước nhà cung cấp', 'Giảm giá đủ lớn và kho sắp hết', 'Chưa nên', 'grey']];
export const V32: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[32].from;
  const rise = sp(f, v - 4, SP.soft);
  return (
    <AbsoluteFill>
      <Bg src="footage/meeting_top.mp4" mode="dark" from={60} />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Wipe text="Nâng cao năng lực ra quyết định" at={v} size={80} color="#fff" accent={{'quyết': K.glow, 'định': K.glow}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center'}}><Sub text="Khi đã chốt số, nên dùng tiền vào việc gì?" at={v + 8} size={32} color={K.greyDark} /></div>
      {OPTS.map(([t, why, st, tone], i) => {
        const k = sp(f, v + 14 + i * 3, SP.soft);
        const ang = (i - 1.5) * 5;
        const x = (i - 1.5) * 432;
        const y = Math.abs(i - 1.5) * 22;
        return (
          <div key={t} style={{...abs, left: 960 - 205 + x * k, top: 280 + y * k + (1 - rise) * 200, width: 410, opacity: tw(f, v - 4, 12, E.out), transform: `rotate(${ang * k + (1 - k) * (i - 1.5) * 2}deg)`, transformOrigin: '50% 140%', zIndex: 10 - Math.abs(Math.round(i - 1.5))}}>
            <Card w={410} h={230} pad={26}>
              <div style={{...T, fontWeight: 700, fontSize: 28, color: K.ink}}>{t}</div>
              <div style={{fontFamily: FONT, fontSize: 22, color: K.grey, marginTop: 10, lineHeight: 1.35}}>Hợp lý khi: {why}</div>
              <div style={{...abs, left: 28, bottom: 24, opacity: tw(f, v + 30 + i * 4, 12, E.out)}}><Chip text={st} tone={tone} size={22} /></div>
            </Card>
          </div>
        );
      })}
      <Pop at={v + 50} y={80} style={{...abs, left: 960 - 650, top: 620}}>
        <Screen src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={1300} h={380} views={[[v + 50, 845, 160, 1.12], [r[32].to, 845, 170, 1.15]]} />
      </Pop>
    </AbsoluteFill>
  );
};

// ============ Row 33: one glowing line runs through the four steps; each lights when the line reaches it (on the VO) ============
const STEPS: [string, string, string, number][] = [['file', 'Chứng từ', '34 file', 36], ['notebook', 'Sổ sách', '55 bút toán', 62], ['chart', 'Báo cáo', '2 báo cáo', 84], ['chat', 'Tư vấn', '1 phiên chuyên sâu', 102]];
export const V33: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[33].from;
  const X = [300, 740, 1180, 1620];
  const Y = 640;
  // the head of the line reaches node i at its VO time
  const head = (() => {
    const ts = STEPS.map((s) => v + s[3]);
    if (f <= ts[0]) return mix(140, X[0], E.out(clamp01((f - (ts[0] - 16)) / 16)));
    for (let i = 0; i < 3; i++) if (f <= ts[i + 1]) return mix(X[i], X[i + 1], E.smooth(clamp01((f - ts[i]) / (ts[i + 1] - ts[i]))));
    return mix(X[3], 1780, E.out(clamp01((f - ts[3]) / 20)));
  })();
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'center'}}><Hero text="Một quy trình kết nối" at={v} size={96} color="#fff" accent={{'kết': K.glow, 'nối': K.glow}} /></div>
      <div style={{...abs, left: 140, top: Y - 2, width: 1640, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.08)'}} />
      <div style={{...abs, left: 140, top: Y - 2, width: head - 140, height: 4, borderRadius: 2, background: `linear-gradient(90deg, rgba(159,176,255,0.2), ${K.glow})`, boxShadow: '0 0 16px rgba(159,176,255,0.7)'}} />
      <div style={{...abs, left: head - 9, top: Y - 9, width: 18, height: 18, borderRadius: 999, background: '#fff', boxShadow: '0 0 24px 8px rgba(159,176,255,0.8)', opacity: f > v + 18 ? 1 : 0}} />
      {STEPS.map(([ic, l, n, t], i) => {
        const on = tw(f, v + t, 16, E.out);
        return (
          <div key={l}>
            <div style={{...abs, left: X[i] - 26, top: Y - 26, width: 52, height: 52, borderRadius: 999, border: `3px solid ${on > 0.1 ? K.glow : 'rgba(255,255,255,0.18)'}`, background: on > 0.1 ? `rgba(92,120,240,${0.6 * on})` : K.dark, boxShadow: `0 0 ${30 * on}px rgba(159,176,255,0.7)`}} />
            <div style={{...abs, left: X[i] - 80, top: Y - 230, width: 160, display: 'flex', justifyContent: 'center'}}>{f >= v + t - 4 && <Icon3D n={ic} s={150} at={v + t - 4} />}</div>
            <div style={{...abs, left: X[i] - 200, top: Y + 52, width: 400, textAlign: 'center', opacity: on, transform: `translateY(${(1 - on) * 18}px)`}}>
              <div style={{...T, fontWeight: 700, fontSize: 40, color: '#fff'}}>{l}</div>
              <div style={{...T, fontWeight: 600, fontSize: 28, color: K.greyDark, marginTop: 6}}>{n}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============ Row 34: R3 phrase cycle: each phrase drops in and recedes as the next grows; they settle as one line ============
export const V34: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[34].from;
  const end = r[34].to;
  const settle = tw(f, end - 40, 26, E.smooth);
  const P: [string, number, number, Record<string, string>][] = [['AI thực hiện', v + 0, v + 58, {AI: K.brand}], ['Kế toán kiểm tra', v + 60, v + 94, {'kiểm': K.brand, 'tra': K.brand}], ['Chuyên gia chịu trách nhiệm', v + 96, end - 40, {'trách': K.brand, 'nhiệm': K.brand}]];
  return (
    <AbsoluteFill>
      <Light />
      {P.map(([t, at, out, acc]) => (
        <div key={t} style={{...abs, left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', opacity: 1 - settle}}>
          {f >= at - 1 && f < out + 12 && <Hero text={t} at={at} size={130} accent={acc} out={out} />}
        </div>
      ))}
      <div style={{...abs, left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center', opacity: settle, transform: `scale(${mix(1.15, 1, settle)})`, filter: settle < 0.95 ? `blur(${(1 - settle) * 10}px)` : undefined, ...T, fontWeight: 700, fontSize: 58, color: K.ink}}>
        <span style={{color: K.brand}}>AI</span>&nbsp;thực hiện<span style={{color: K.grey, margin: '0 22px'}}>•</span>Kế toán kiểm tra<span style={{color: K.grey, margin: '0 22px'}}>•</span>Chuyên gia chịu trách nhiệm
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 35: the footage itself; a growth stroke draws across it and carries the claim ============
export const V35: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[35].from;
  const p = tw(f, v + 8, 64, E.smooth);
  const d = 'M 120 960 C 520 930, 700 760, 980 700 S 1480 520, 1800 260';
  return (
    <AbsoluteFill>
      <Bg src="footage/charts_top.mp4" mode="full" from={30} />
      <div style={{...fill, background: 'linear-gradient(90deg, rgba(8,9,14,0.72) 0%, rgba(8,9,14,0.25) 60%, rgba(8,9,14,0.1) 100%)'}} />
      <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
        <path d={d} fill="none" stroke={K.glow} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} opacity={0.25} style={{filter: 'blur(8px)'}} />
        <path d={d} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1`} />
      </svg>
      <div style={{...abs, left: 1560, top: 170}}><Pop at={v + 66}><Chip text="+24 % lợi nhuận" tone="mint" icon="check" size={32} /></Pop></div>
      <div style={{...abs, left: 140, top: 200}}>
        <Wipe text="Tập trung" at={v} size={108} color="#fff" align="left" />
        <Wipe text="phát triển kinh doanh" at={v + 6} size={108} color={K.glow} align="left" />
        <div style={{marginTop: 22}}><Sub text="Dành nhiều thời gian hơn cho việc điều hành" at={v + 30} size={34} color="rgba(255,255,255,0.82)" /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Rows 36-37: R3 wall of all screens (GRID_DRIFT), the claim swaps phrases; then the CTA (R1 start button) ============
const WALL = ['nd-01-tong-quan', 'cs-06-hoi-ai', 'nd-03-dong-tien', 'ktt-07-ct-sao-ke-ai', 'nd-04-von-luu-dong', 'ktt-13-bao-cao-ds', 'cfo-01-tu-van', 'ktt-16-luu-tru', 'cs-08-gui-chung-tu', 'ktt-17-phap-ly', 'nd-07-quyet-dinh', 'ktt-12-lam-so', 'cs-05-bao-cao', 'cfo-02-du-an-tro-chuyen', 'ktt-19-nhat-ky', 'qt-05-vai-tro', 'ktt-05-tai-len', 'cfo-04-du-an-so-lieu', 'ktt-03-ky-thang', 'cfo-05-du-an-bai-viet', 'ktt-14-bao-cao-thang'];
export const V36: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[36].from;
  const v37 = r[37].from;
  const end = r[37].to;
  const dy = 436 * M.gridY(clamp01(f / 25));
  const dx = 594 * M.gridX(clamp01((f - 21) / 52));
  const dim = tw(f, v + 6, 30, E.expo);
  const cta = tw(f, v37 - 4, 20, E.smooth);
  const click = v37 + 70;
  const fadeOut = tw(f, end - 16, 16, E.exit);
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: -900 + dx, top: -700 + dy, display: 'grid', gridTemplateColumns: 'repeat(7, 440px)', gap: 26, transform: 'rotate(-6deg)', opacity: mix(0.9, 0.22, dim)}}>
        {Array.from({length: 42}).map((_, i) => (
          <div key={i} style={{height: 276, borderRadius: 18, overflow: 'hidden', background: '#fff'}}><Img src={staticFile(`shots/${WALL[i % WALL.length]}.jpg`)} style={{width: 440, display: 'block'}} /></div>
        ))}
      </div>
      <div style={{...fill, background: `radial-gradient(70% 60% at 50% 50%, rgba(11,12,16,${0.75 * dim}) 0%, rgba(11,12,16,${0.35 * dim}) 100%)`}} />
      <div style={{...abs, left: 960 - 400, top: mix(250, 240, cta), opacity: tw(f, v + 2, 12, E.out)}}><LogoMark w={800} color="#fff" ring={K.dark} words={tw(f, v + 6, 20, E.out)} /></div>
      {cta < 1 && (
        <div style={{...fill, opacity: 1 - cta, filter: cta > 0 ? `blur(${cta * 10}px)` : undefined}}>
          <div style={{...abs, left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center'}}><Hero text="Không chỉ làm kế toán" at={v + 14} size={92} color="rgba(255,255,255,0.85)" out={v + 74} /></div>
          <div style={{...abs, left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}><Hero text="Đồng hành quản trị tài chính" at={v + 78} size={100} color="#fff" accent={{'Đồng': K.glow, 'hành': K.glow}} /></div>
        </div>
      )}
      {cta > 0 && (
        <>
          <div style={{...abs, left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center'}}><Sub text="Không chỉ làm kế toán – đồng hành quản trị tài chính" at={v37 + 6} size={30} color={K.greyDark} /></div>
          <div style={{...abs, left: 960 - 380, top: 560, width: 760, height: 130, borderRadius: 999, background: 'linear-gradient(90deg, #2A3FA8, #5C78F0 50%, #9FB0FF)', boxShadow: `0 0 ${60 + 30 * Math.sin((f - v37) / 9)}px rgba(92,120,240,0.55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
            opacity: tw(f, v37 + 20, 12, E.out), transform: `translateY(${(1 - sp(f, v37 + 20, SP.cardLand)) * 120}px) scale(${1 - 0.05 * Math.sin(Math.PI * clamp01((f - click) / 9))})`}}>
            <Ico n="send" s={44} c="#fff" sw={2.4} />
            <span style={{...T, fontWeight: 700, fontSize: 48, color: '#fff'}}>Đăng ký tư vấn ngay</span>
          </div>
          {[0, 1].map((i) => {
            const k = tw(f, click + i * 7, 36, E.expo);
            return k > 0 && k < 1 ? <div key={i} style={{...abs, left: 960 - 380 - 200 * k, top: 560 - 60 * k, width: 760 + 400 * k, height: 130 + 120 * k, borderRadius: 999, border: '3px solid rgba(159,176,255,0.8)', opacity: 1 - k}} /> : null;
          })}
          <svg width="46" height="54" viewBox="0 0 22 26" style={{...abs, left: mix(1500, 1180, E.out(clamp01((f - click + 26) / 24))), top: mix(980, 640, M.gridY(clamp01((f - click + 26) / 24))), opacity: tw(f, click - 28, 8), filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.4))'}}>
            <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill="#fff" stroke={K.ink} strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </>
      )}
      <div style={{...fill, background: K.dark, opacity: fadeOut}} />
    </AbsoluteFill>
  );
};

export {Rise};
