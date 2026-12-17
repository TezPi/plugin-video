// v3 scenes, rows 28-37.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, BracketUp, Card, Caret, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, K, Land, Light, LogoMark, M, mix, pillPose, Player, RingPill, Screen, sp, SP, Sub, tw, typed, vn} from './k';
import type {SP3} from './s1';

const T: React.CSSProperties = {fontFamily: FONT, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'};

// ============ Row 28: R1 pills (light): the expert desk's load, then cfo-01's project list lands ============
export const V28: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[28].from;
  const times = [v + 8, v + 44];
  const items = [
    {v: 4, unit: ' dự án', label: 'Chuyên gia CFO', icon: 'user' as const, p: 0.8},
    {v: 2, unit: ' doanh nghiệp', label: 'Kế toán trưởng đồng hành', icon: 'shield' as const, p: 0.5},
  ];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Chuyên gia tài chính đồng hành" at={v + 2} size={80} accent={{'đồng': K.brand, 'hành': K.brand}} /></div>
      {items.map((p, i) => {
        if (f < times[i] - 2) return null;
        const pose = pillPose(f, i, times[1] - 12, 2, 640, 0.85); // hero leaves before the sibling lands: no label overlap
        return (
          <div key={i} style={{...abs, left: 960 + pose.x, top: 330, transform: `translate(-50%, -50%) scale(${pose.s * 1.1})`}}>
            <RingPill value={p.v} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={40} sw={2.2} />} at={times[i]} p={p.p} size={1.5} dark={false} />
          </div>
        );
      })}
      <Land at={v + 70} style={{left: 960 - 650, top: 520}} travel={300}>
        <Screen src="shots/cfo-01-tu-van.jpg" iw={1440} ih={900} w={1300} h={480} views={[[v + 70, 830, 220, 1.12], [r[28].to, 830, 230, 1.16]]} />
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 29: footage in a player; the four disciplines type as one line, the camera follows the caret (R2) ============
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
      <Light />
      <Land at={v + 2} style={{left: 960 - 560, top: 420}}><Player src="footage/fin_reports.mp4" w={1120} h={630} /></Land>
      <div style={{...abs, left: 0, top: 170, width: 1920, overflow: 'hidden', height: 190}}>
        <div style={{...abs, left: 160, top: 16, transform: `translateX(${-1250 * pan}px)`, ...T, fontWeight: 700, fontSize: 112, color: K.ink, letterSpacing: '-0.02em'}}>
          {shown.split('•').map((part, i, arr) => (
            <React.Fragment key={i}>{part}{i < arr.length - 1 && <span style={{color: K.brand}}>•</span>}</React.Fragment>
          ))}
          <Caret h={112} on={f < v + 2 + dur + 6} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 30: two product screens on tilted planes (R2), counters lift out in front ============
export const V30: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[30].from;
  const pills = [
    {v: 32, unit: '', label: 'hồ sơ đã đọc', icon: 'doc' as const, p: 1, at: v + 26},
    {v: 76, unit: '/242', label: 'ô số liệu đã nhập', icon: 'bars' as const, p: 76 / 242, at: v + 32},
    {v: 8, unit: '', label: 'phép kiểm', icon: 'check' as const, p: 0.75, at: v + 38},
  ];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="AI hỗ trợ phân tích" at={v + 2} size={90} accent={{AI: K.brand}} /></div>
      <div style={{...abs, left: 120, top: 230, width: 800, height: 520, perspective: 1600}}>
        <Land at={v + 4} style={{left: 0, top: 0}}><div style={{transform: 'rotateY(14deg)', transformOrigin: '100% 50%'}}><Screen src="shots/cfo-02-du-an-tro-chuyen.jpg" iw={1440} ih={984} w={800} h={520} views={[[0, 840, 600, 1.35]]} /></div></Land>
      </div>
      <div style={{...abs, left: 1000, top: 230, width: 800, height: 520, perspective: 1600}}>
        <Land at={v + 10} style={{left: 0, top: 0}} dir={-1}><div style={{transform: 'rotateY(-14deg)', transformOrigin: '0% 50%'}}><Screen src="shots/cfo-04-du-an-so-lieu.jpg" iw={1440} ih={2600} w={800} h={520} views={[[v + 10, 840, 640, 1.3], [r[30].to, 840, 860, 1.3]]} /></div></Land>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', gap: 50}}>
        {pills.map((p) => (
          <RingPill key={p.label} value={p.v} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={34} sw={2.2} />} at={p.at} p={p.p} size={1.05} dark={false} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 31: AI's draft (cfo-05 text) types in a card, the card morphs into the expert's sign-off pill (R3) ============
export const V31: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[31].from;
  const m0 = v + 64;
  const mh = tw(f, m0, 9, E.snappy);
  const mw = tw(f, m0 + 6, 9, E.snappy);
  const roll = tw(f, m0 + 12, 6, E.snappy);
  const sign = tw(f, m0 + 20, 24, E.snappy);
  const W = mix(1240, 760, mw);
  const H = mix(470, 120, mh);
  const draft = ['Tổng dư nợ vay theo số liệu đã nhập là 4.400 triệu đồng,', 'gồm vay và nợ thuê tài chính ngắn hạn 1.900 triệu…', 'Vốn chủ sở hữu hiện là 5.000 triệu; tổng nợ phải trả là 6.100 triệu.'];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 650, top: 200, opacity: mix(0.4, 0.14, mw), filter: 'blur(1.5px)'}}><Screen src="shots/cfo-05-du-an-bai-viet.jpg" iw={1440} ih={3000} w={1300} h={820} views={[[0, 820, 700, 1.1], [r[31].to, 820, 1000, 1.1]]} /></div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="AI soạn – chuyên gia duyệt" at={v + 2} size={84} accent={{AI: K.brand}} /></div>
      <Land at={v + 4} style={{left: 960 - W / 2, top: 300 + (470 - H) / 2}}>
        <div style={{width: W, height: H, borderRadius: mix(32, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.5)', overflow: 'hidden', padding: `0 ${mix(48, 30, mh)}px`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          {mh < 0.5 ? (
            <div style={{opacity: 1 - mh * 2}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <Chip text="AI soạn · bản 3" tone="brand" icon="spark" size={24} />
                <span style={{...T, fontSize: 22, color: K.grey}}>Tối ưu cấu trúc vốn doanh nghiệp · năm 2025</span>
              </div>
              <div style={{...T, fontWeight: 700, fontSize: 34, color: K.ink, marginTop: 22}}>1. Tóm tắt một trang</div>
              {draft.map((ln, i) => (
                <div key={i} style={{...T, fontSize: 27, color: '#3A3F4B', marginTop: 12}}>{typed(ln, f, v + 12 + i * 14, 0.6)}</div>
              ))}
            </div>
          ) : (
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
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
      {/* signature under the pill */}
      <svg width={420} height={110} viewBox="0 0 270 100" style={{...abs, left: 960 - 210, top: 610, overflow: 'visible', opacity: tw(f, m0 + 18, 6)}}>
        <path d="M10 70 C 40 10, 60 10, 55 60 S 80 90, 100 40 S 130 10, 140 55 C 150 85, 175 40, 190 50 S 230 70, 260 30" fill="none" stroke={K.brand} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sign} />
      </svg>
      <div style={{...abs, left: 0, right: 0, top: 740, display: 'flex', justifyContent: 'center', opacity: tw(f, m0 + 40, 10)}}><Sub text="Phát hành 30/11/2026 21:57 · Chuyên gia CFO" at={m0 + 40} size={26} /></div>
    </AbsoluteFill>
  );
};

// ============ Row 32: R1 spawn of nd-07's four options with their status ============
const OPTS: [string, string, string, 'warn' | 'grey'][] = [['Gửi kỳ hạn', 'Có tiền chưa cần dùng ít nhất 1–3 tháng', 'Chờ chốt số', 'warn'], ['Rút lợi nhuận', 'Đã chốt số, để riêng tiền thuế', 'Chờ chốt số', 'warn'], ['Đầu tư máy, mở rộng', 'Doanh thu ổn định, lịch ghế đầy', 'Chờ số liệu', 'warn'], ['Trả trước nhà cung cấp', 'Giảm giá đủ lớn và kho sắp hết', 'Chưa nên', 'grey']];
export const V32: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[32].from;
  const times = [v + 6, v + 26, v + 32, v + 38];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="Nâng cao năng lực ra quyết định" at={v + 2} size={80} accent={{'quyết': K.brand, 'định': K.brand}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center'}}><Sub text="Khi đã chốt số, nên dùng tiền vào việc gì?" at={v + 8} size={32} /></div>
      {OPTS.map(([t, why, st, tone], i) => {
        if (f < times[i] - 2) return null;
        const pose = pillPose(f, i, times[1], 4, 430, 1);
        return (
          <div key={t} style={{...abs, left: 960 + pose.x, top: 430, transform: `translate(-50%, -50%) scale(${pose.s * (i === 0 ? mix(1.25, 1, tw(f, times[1], 20, M.pillShiftS)) : 1)})`, opacity: tw(f, times[i] - 2, 6)}}>
            <div style={{transform: `scale(${mix(0.7, 1, sp(f, times[i] - 2, SP.ui))})`}}>
              <Card w={400} h={230} pad={28}>
                <div style={{...T, fontWeight: 700, fontSize: 32, color: K.ink}}>{t}</div>
                <div style={{fontFamily: FONT, fontSize: 22, color: K.grey, marginTop: 10, lineHeight: 1.35}}>Hợp lý khi: {why}</div>
                <div style={{...abs, left: 28, bottom: 24}}><Chip text={st} tone={tone} size={22} /></div>
              </Card>
            </div>
          </div>
        );
      })}
      <Land at={v + 56} style={{left: 960 - 650, top: 600}} travel={260}>
        <Screen src="shots/nd-07-quyet-dinh.jpg" iw={1440} ih={1462} w={1300} h={400} views={[[v + 56, 845, 160, 1.12], [r[32].to, 845, 170, 1.15]]} />
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 33: R1 four pills with counts, arrows, bracket into "one process" (dark) ============
export const V33: React.FC<SP3> = ({r, r0, a0}) => {
  const f = useCurrentFrame();
  const v = r[33].from;
  const v0 = r0[33].from;
  const times = [v0 + 40, v0 + 66, v0 + 84, v0 + 100];
  const items = [
    {v: 34, unit: ' file', label: 'Chứng từ', icon: 'doc' as const, p: 1},
    {v: 55, unit: ' bút toán', label: 'Sổ sách', icon: 'book' as const, p: 0.9},
    {v: 2, unit: ' báo cáo', label: 'Báo cáo', icon: 'pie' as const, p: 1},
    {v: 1, unit: ' tư vấn', label: 'Tư vấn', icon: 'chat' as const, p: 0.6},
  ];
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: 0, right: 0, top: 190, display: 'flex', justifyContent: 'center'}}><Hero text="Một quy trình kết nối" at={v + 2} size={96} color="#fff" accent={{'kết': K.glow, 'nối': K.glow}} /></div>
      <div style={{...abs, left: 960 - 683, top: 400}}><BracketUp w={1366} h={70} at={times[3] + 10} /></div>
      {items.map((p, i) => {
        if (f < times[i] - 2) return null;
        const pose = pillPose(f, i, times[1], 4, 455, 0.85);
        return (
          <React.Fragment key={i}>
            <div style={{...abs, left: 960 + pose.x, top: 600, transform: `translate(-50%, -50%) scale(${pose.s})`}}>
              <RingPill value={p.v} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={40} sw={2.2} />} at={times[i]} p={p.p} size={1.5} />
            </div>
            {i > 0 && <div style={{...abs, left: 960 + (i - 2) * 455, top: 570, transform: 'translate(-50%, -50%)', ...T, fontWeight: 700, fontSize: 40, color: K.glow, opacity: tw(f, times[i], 8)}}>→</div>}
          </React.Fragment>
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
  const settle = tw(f, end - 34, 18, E.snappy);
  const P: [string, number, number, Record<string, string>][] = [['AI thực hiện', v + 0, v + 58, {AI: K.brand}], ['Kế toán kiểm tra', v + 60, v + 94, {'kiểm': K.brand, 'tra': K.brand}], ['Chuyên gia chịu trách nhiệm', v + 96, end - 36, {'trách': K.brand, 'nhiệm': K.brand}]];
  return (
    <AbsoluteFill>
      <Light />
      {P.map(([t, at, out, acc]) => (
        <div key={t} style={{...abs, left: 0, right: 0, top: 440, display: 'flex', justifyContent: 'center', opacity: 1 - settle}}>
          {f >= at - 1 && f < out + 12 && <Hero text={t} at={at} size={130} accent={acc} out={out} />}
        </div>
      ))}
      <div style={{...abs, left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center', opacity: settle, transform: `scale(${mix(1.2, 1, settle)})`, ...T, fontWeight: 700, fontSize: 58, color: K.ink}}>
        <span style={{color: K.brand}}>AI</span>&nbsp;thực hiện<span style={{color: K.grey, margin: '0 22px'}}>•</span>Kế toán kiểm tra<span style={{color: K.grey, margin: '0 22px'}}>•</span>Chuyên gia chịu trách nhiệm
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 35: footage in a player; hero words ============
export const V35: React.FC<SP3> = ({r}) => {
  const v = r[35].from;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center'}}><Hero text="Tập trung phát triển kinh doanh" at={v + 2} size={92} accent={{'phát': K.brand, 'triển': K.brand}} /></div>
      <Land at={v + 4} style={{left: 960 - 560, top: 280}}><Player src="footage/charts_top.mp4" w={1120} h={630} /></Land>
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
  const cta = f >= v37;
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
      <div style={{...abs, left: 960 - 400, top: cta ? mix(250, 240, tw(f, v37, 16, E.snappy)) : 250, opacity: tw(f, v + 2, 10)}}><LogoMark w={800} color="#fff" ring={K.dark} words={tw(f, v + 6, 18, E.expo)} /></div>
      {!cta ? (
        <>
          <div style={{...abs, left: 0, right: 0, top: 480, display: 'flex', justifyContent: 'center'}}><Hero text="Không chỉ làm kế toán" at={v + 14} size={92} color="rgba(255,255,255,0.85)" out={v + 74} /></div>
          <div style={{...abs, left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center'}}><Hero text="Đồng hành quản trị tài chính" at={v + 78} size={100} color="#fff" accent={{'Đồng': K.glow, 'hành': K.glow}} /></div>
        </>
      ) : (
        <>
          <div style={{...abs, left: 0, right: 0, top: 430, display: 'flex', justifyContent: 'center', opacity: tw(f, v37 + 6, 10)}}><Sub text="Không chỉ làm kế toán – đồng hành quản trị tài chính" at={v37 + 6} size={30} color={K.greyDark} /></div>
          {/* R1 start button: a glowing pill, the press and a ring */}
          <div style={{...abs, left: 960 - 380, top: 560, width: 760, height: 130, borderRadius: 999, background: 'linear-gradient(90deg, #2A3FA8, #5C78F0 50%, #9FB0FF)', boxShadow: `0 0 ${60 + 30 * Math.sin((f - v37) / 9)}px rgba(92,120,240,0.55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
            opacity: tw(f, v37 + 20, 10), transform: `translateY(${(1 - sp(f, v37 + 20, SP.cardLand)) * 120}px) scale(${1 - 0.05 * Math.sin(Math.PI * clamp01((f - click) / 8))})`}}>
            <Ico n="send" s={44} c="#fff" sw={2.4} />
            <span style={{...T, fontWeight: 700, fontSize: 48, color: '#fff'}}>Đăng ký tư vấn ngay</span>
          </div>
          {[0, 1].map((i) => {
            const k = tw(f, click + i * 7, 36, E.expo);
            return k > 0 && k < 1 ? <div key={i} style={{...abs, left: 960 - 380 - 200 * k, top: 560 - 60 * k, width: 760 + 400 * k, height: 130 + 120 * k, borderRadius: 999, border: '3px solid rgba(159,176,255,0.8)', opacity: 1 - k}} /> : null;
          })}
          <svg width="46" height="54" viewBox="0 0 22 26" style={{...abs, left: mix(1500, 1180, E.expo(clamp01((f - click + 26) / 22))), top: mix(980, 640, M.gridY(clamp01((f - click + 26) / 22))), opacity: tw(f, click - 28, 6), filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.4))'}}>
            <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill="#fff" stroke={K.ink} strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </>
      )}
      <div style={{...fill, background: K.dark, opacity: fadeOut}} />
    </AbsoluteFill>
  );
};
