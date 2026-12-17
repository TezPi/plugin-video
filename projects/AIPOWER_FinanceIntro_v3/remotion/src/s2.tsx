// v3 scenes, rows 16-26.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, BracketUp, Card, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, K, Land, Light, M, mix, MosaicBox, pillPose, RingPill, Screen, Select, sp, SP, Sub, tw, typed, vn} from './k';
import type {SP3} from './s1';

const T: React.CSSProperties = {fontFamily: FONT, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'};

// cursor (R2): travels on a quarter arc, presses
const Pointer: React.FC<{from: [number, number]; to: [number, number]; at: number; click: number}> = ({from, to, at, click}) => {
  const f = useCurrentFrame();
  const k = clamp01((f - at) / 20);
  const x = mix(from[0], to[0], E.expo(k));
  const y = mix(from[1], to[1], M.gridY(k));
  const press = 1 - 0.15 * Math.sin(Math.PI * clamp01((f - click) / 7));
  if (f < at - 2) return null;
  return (
    <svg width="46" height="54" viewBox="0 0 22 26" style={{...abs, left: x, top: y, zIndex: 40, transform: `scale(${press})`, transformOrigin: '4px 4px', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.3))'}}>
      <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill="#fff" stroke={K.ink} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
};

// ============ Row 16: R2 sentence with an icon inside it; the click turns the icon into the tilted upload panel ============
const FILES: [string, string, number][] = [['sao-ke-bidv-01-12-den-02-12.pdf', '1,2 MB', 1.2], ['hoa-don-quang-cao-0000431.pdf', '0,4 MB', 0.4], ['hoa-don-dien-0001140.xml', '0,02 MB', 0.02], ['phieu-chi-PC0245.jpg', '2,1 MB', 2.1]];
export const V16: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[16].from;
  const click = v + 34;
  const up = tw(f, click + 4, 22, E.snappy);
  const iconX = 960 + 40;
  const iconY = 520;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 600, top: 300, opacity: tw(f, click + 2, 10) * 0.9}}>
        <Land at={click + 2}><Screen src="shots/cs-08-gui-chung-tu.jpg" iw={1434} ih={900} w={1200} h={720} views={[[0, 717, 450, 1.0]]} /></Land>
      </div>
      {/* the sentence: centred while the icon is in it, then it rises to become the title */}
      <div style={{...abs, left: 0, right: 0, top: mix(470, 110, up), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, transform: `scale(${mix(1, 0.72, up)})`}}>
        <Hero text="Gửi chứng từ" at={v} size={100} />
        <div style={{width: 120, height: 120, borderRadius: 30, background: `linear-gradient(150deg, #5C78F0, ${K.brand})`, display: 'grid', placeItems: 'center', color: '#fff', boxShadow: '0 20px 40px -16px rgba(37,63,158,0.7)', opacity: tw(f, v + 8, 8), transform: `scale(${mix(0.6, 1, sp(f, v + 8, SP.ui)) * (1 - 0.12 * Math.sin(Math.PI * clamp01((f - click) / 7)))})`}}>
          <Ico n="folder" s={60} sw={2.2} />
        </div>
        <Hero text="trực tuyến" at={v + 6} size={100} color={K.brand} />
      </div>
      <Pointer from={[1500, 900]} to={[iconX + 30, iconY + 40]} at={v + 14} click={click} />
      {/* the panel grows out of the icon (R2): tilted, progress per file */}
      {f >= click && (
        <div style={{...abs, left: mix(iconX - 60, 960 - 470, up), top: mix(iconY - 60, 420, up), width: mix(120, 940, up), height: mix(120, 470, up), perspective: 1600}}>
          <div style={{...fill, borderRadius: mix(30, 28, up), background: '#fff', boxShadow: '0 50px 90px -40px rgba(37,63,158,0.55)', transform: `rotateX(${mix(0, 14, up)}deg)`, transformOrigin: '50% 100%', overflow: 'hidden', padding: 34 * up, boxSizing: 'border-box'}}>
            <div style={{opacity: tw(f, click + 20, 8), display: 'flex', alignItems: 'center', gap: 14}}>
              <Ico n="upload" s={34} c={K.brand} sw={2.2} />
              <div style={{...T, fontWeight: 700, fontSize: 30, color: K.ink}}>Đang tải lên · {Math.min(4, Math.floor(tw(f, click + 24, 60, E.sine) * 4) + 1)}/4 file</div>
              <div style={{marginLeft: 'auto', ...T, fontSize: 24, color: K.grey}}>{vn(3.72 * tw(f, click + 24, 62, E.expo), 2)} MB</div>
            </div>
            {FILES.map(([n, sz], i) => {
              const p = tw(f, click + 26 + i * 12, 26, E.snappy);
              return (
                <div key={n} style={{marginTop: 22, opacity: tw(f, click + 22 + i * 3, 8)}}>
                  <div style={{display: 'flex', ...T, fontSize: 22, color: K.ink}}>
                    <Ico n="doc" s={24} c={K.grey} sw={2} /><span style={{marginLeft: 10}}>{n}</span>
                    <span style={{marginLeft: 'auto', color: p >= 1 ? '#0F8A63' : K.grey, fontWeight: 700}}>{p >= 1 ? 'Đã nhận' : `${Math.round(p * 100)} %`} · {sz}</span>
                  </div>
                  <div style={{height: 8, borderRadius: 4, background: '#EEF0F4', marginTop: 8}}><div style={{height: 8, borderRadius: 4, width: `${p * 100}%`, background: p >= 1 ? K.mint : K.brand}} /></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============ Row 17: R2 orbit: real file names circle the title, then file into the uploaded list ============
const ORB: [string, string][] = [['PDF', 'HĐ 0000087'], ['XML', 'HĐ 0000318'], ['XML', 'HĐ 0000125'], ['PDF', 'Sao kê ACB'], ['XML', 'HĐ 0000276'], ['PDF', 'Sao kê BIDV'], ['XML', 'HĐ 0000091'], ['PDF', 'HĐ 0000452']];
export const V17: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[17].from;
  const burst = tw(f, v + 2, 18, E.expo);
  const into = tw(f, v + 50, 22, E.snappy);
  return (
    <AbsoluteFill>
      <Light />
      <Land at={v + 54} style={{left: 960 - 620, top: 360}} travel={300}>
        <div style={{position: 'relative'}}>
          <Screen src="shots/ktt-05-tai-len.jpg" iw={1440} ih={2000} w={1240} h={640} views={[[v + 54, 760, 470, 1.15], [r[17].to, 760, 650, 1.15]]} />
          <div style={{...abs, right: 26, top: -30, display: 'flex', gap: 12, opacity: tw(f, v + 70, 8)}}>
            <Chip text="Robot An Khang · tự động" tone="brand" icon="chip" size={26} />
            <div style={{padding: '8px 18px', borderRadius: 999, background: K.ink, color: '#fff', ...T, fontWeight: 700, fontSize: 26}}>{Math.round(34 * tw(f, v + 66, 24, E.expo))} file → {Math.round(55 * tw(f, v + 70, 26, E.expo))} chứng từ</div>
          </div>
        </div>
      </Land>
      <div style={{...abs, left: 0, right: 0, top: mix(470, 120, into), display: 'flex', justifyContent: 'center', transform: `scale(${mix(1, 0.8, into)})`}}>
        <Hero text="Tự động thu thập chứng từ" at={v} size={90} accent={{'Tự': K.brand, 'động': K.brand}} />
      </div>
      {ORB.map(([ext, name], i) => {
        const th = (i / ORB.length) * Math.PI * 2 + (f - v) / 40;
        const rx = 760 * burst;
        const ry = 300 * burst;
        let x = 960 + Math.cos(th) * rx;
        let y = 530 + Math.sin(th) * ry;
        const depth = (Math.sin(th) + 1) / 2;
        // file into the list (top of the card)
        x = mix(x, 760 + (i % 4) * 120, into);
        y = mix(y, 560 + Math.floor(i / 4) * 40, into);
        const s = mix(0.8 + depth * 0.35, 0.3, into) * burst;
        return (
          <div key={i} style={{...abs, left: x - 80, top: y - 50, width: 160, height: 100, borderRadius: 22, background: '#fff', boxShadow: '0 20px 40px -20px rgba(20,24,40,0.45)', transform: `scale(${s})`, opacity: 1 - tw(f, v + 66, 8), zIndex: Math.round(depth * 10), display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', boxSizing: 'border-box'}}>
            <div style={{width: 46, height: 56, borderRadius: 8, background: ext === 'PDF' ? '#E5484D' : K.brand, color: '#fff', ...T, fontWeight: 800, fontSize: 14, display: 'grid', placeItems: 'center'}}>{ext}</div>
            <div style={{...T, fontWeight: 700, fontSize: 18, color: K.ink}}>{name}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============ Row 18: AI's proposed entry (from ktt-07) morphs into the accountant's "checked" pill (R3 card -> pill) ============
export const V18: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[18].from;
  const m0 = v + 74;
  const mh = tw(f, m0, 9, E.snappy);
  const mw = tw(f, m0 + 6, 9, E.snappy);
  const roll = tw(f, m0 + 12, 6, E.snappy);
  const W = mix(1180, 640, mw);
  const H = mix(400, 116, mh);
  const lines: [string, string, string][] = [['Nợ 11213', 'Tiền Việt Nam – BIDV', '9.720.000'], ['Có 131111', 'Phải thu khách hàng · HĐ SXKD', '9.720.000']];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 720, top: 230, opacity: 0.45, filter: 'blur(1.5px)', transform: 'scale(0.94)'}}>
        <Screen src="shots/ktt-07-ct-sao-ke-ai.jpg" iw={1440} ih={900} w={1440} h={820} views={[[0, 720, 450, 1.0]]} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="AI đề xuất – kế toán kiểm tra" at={v + 2} size={80} accent={{AI: K.brand}} /></div>
      <Land at={v + 6} style={{left: 960 - W / 2, top: 330 + (400 - H) / 2}}>
        <div style={{width: W, height: H, borderRadius: mix(32, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.5)', overflow: 'hidden', position: 'relative', padding: `0 ${mix(44, 30, mh)}px`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          {mh < 0.5 ? (
            <div style={{opacity: 1 - mh * 2}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <Chip text="AI đề xuất" tone="brand" icon="spark" size={26} />
                <span style={{...T, fontSize: 22, color: K.grey}}>Sao kê BIDV · 02/12/2026 · LE HUU AN CK</span>
              </div>
              {lines.map(([acc, name, amt], i) => (
                <div key={acc} style={{display: 'flex', alignItems: 'center', marginTop: 22, padding: '18px 22px', borderRadius: 16, background: '#F4F5F8', opacity: tw(f, v + 16 + i * 5, 8)}}>
                  <span style={{...T, fontWeight: 800, fontSize: 30, color: K.brand, width: 170}}>{acc}</span>
                  <span style={{...T, fontSize: 28, color: K.ink}}>{name}</span>
                  <span style={{...T, marginLeft: 'auto', fontWeight: 800, fontSize: 32, color: K.ink}}>{amt} ₫</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 60, height: 60, borderRadius: 999, background: K.mint, display: 'grid', placeItems: 'center', color: '#fff'}}><Ico n="check" s={34} sw={3} /></div>
              <div style={{height: 54, overflow: 'hidden', ...T, fontWeight: 700, fontSize: 38, color: '#0F8A63'}}>
                <div style={{transform: `translateY(${-roll * 50}%)`}}>
                  <div style={{height: 54, lineHeight: '54px'}}>AI đề xuất</div>
                  <div style={{height: 54, lineHeight: '54px'}}>Kế toán đã kiểm tra</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 19: R3 wall of month archives, camera GRID_DRIFT, one tile isolates into the archive page ============
const MONTHS: [string, number, string][] = [['12/2026', 23, '11/12 09:29'], ['11/2026', 5, '03/12 10:57'], ['10/2026', 2, '02/12 17:05'], ['09/2026', 2, '02/12 17:05'], ['08/2026', 2, '02/12 17:05'], ['07/2026', 2, '02/12 17:05'], ['06/2026', 2, '02/12 17:05'], ['05/2026', 2, '02/12 17:05'], ['04/2026', 2, '02/12 17:05'], ['03/2026', 2, '02/12 17:05'], ['02/2026', 2, '02/12 17:05'], ['01/2026', 2, '02/12 17:05']];
export const V19: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[19].from;
  const dy = 436 * M.gridY(clamp01((f - v) / 25));
  const dx = 594 * M.gridX(clamp01((f - v - 21) / 52));
  const iso = tw(f, v + 64, 20, E.snappy);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...fill, opacity: 1 - iso}}>
        <div style={{...abs, left: -700 + dx, top: -620 + dy, display: 'grid', gridTemplateColumns: 'repeat(6, 420px)', gap: 30, transform: 'rotate(-4deg)'}}>
          {Array.from({length: 30}).map((_, i) => {
            const [m, n, t] = MONTHS[(i + 10) % 12];
            const hot = i === 14;
            return (
              <div key={i} style={{height: 250, borderRadius: 26, background: '#fff', padding: 26, boxSizing: 'border-box', boxShadow: hot ? `0 0 0 4px ${K.brand}, 0 30px 60px -30px rgba(37,63,158,0.6)` : '0 20px 40px -26px rgba(20,24,40,0.35)'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, color: K.brand}}><Ico n="folder" s={36} sw={2.2} /><span style={{...T, fontWeight: 700, fontSize: 30, color: K.ink}}>Tháng {m}</span></div>
                <div style={{...T, fontWeight: 800, fontSize: 56, color: K.ink, marginTop: 22}}>{n} <span style={{fontSize: 26, color: K.grey, fontWeight: 600}}>file</span></div>
                <div style={{...T, fontSize: 22, color: K.grey, marginTop: 6}}>Cập nhật {t}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{...abs, left: 960 - mix(210, 640, iso), top: mix(410, 220, iso), width: mix(420, 1280, iso), height: mix(250, 760, iso), opacity: iso > 0 ? 1 : 0, borderRadius: 26, overflow: 'hidden'}}>
        <Screen src="shots/ktt-16-luu-tru.jpg" iw={1440} ih={900} w={mix(420, 1280, iso)} h={mix(250, 760, iso)} views={[[v + 64, 820, 420, 1.15], [r[19].to, 820, 440, 1.2]]} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="Lưu trữ hồ sơ tập trung" at={v + 66} size={80} accent={{'tập': K.brand, 'trung': K.brand}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center', opacity: tw(f, v + 80, 10)}}><Sub text="12 tháng · 47 file · tải về bất cứ lúc nào" at={v + 80} size={28} /></div>
    </AbsoluteFill>
  );
};

// ============ Row 20: R1 pills with rings and fractions, bracket into the month's progress (dark) ============
export const V20: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[20].from;
  const times = [v + 6, v + 40, v + 54];
  const items = [
    {v: 34, unit: '/34', label: 'Chứng từ đã nhận', icon: 'doc' as const, p: 1},
    {v: 51, unit: '/55', label: 'Bút toán đã hạch toán', icon: 'book' as const, p: 51 / 55},
    {v: 2, unit: '/2', label: 'Báo cáo đã lập', icon: 'pie' as const, p: 1},
  ];
  const pct = Math.round(96 * tw(f, v + 82, 24, E.expo));
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...fill, opacity: 0.12, filter: 'blur(4px)'}}><Img src={staticFile('shots/cs-05-bao-cao.jpg')} style={{width: '100%', objectFit: 'cover', objectPosition: 'top'}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 86, display: 'flex', justifyContent: 'center'}}><Hero text="Minh bạch tiến độ kế toán" at={v} size={76} color="#fff" accent={{'tiến': K.glow, 'độ': K.glow}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 220, textAlign: 'center', opacity: tw(f, v + 78, 10)}}>
        <div style={{...T, fontWeight: 700, fontSize: 120, color: '#fff', lineHeight: 1.1}}>{pct}<span style={{fontSize: 56, color: K.greyDark}}>%</span></div>
        <div style={{...T, fontWeight: 600, fontSize: 28, color: K.greyDark}}>Tiến độ tháng 11/2026 · cập nhật 09:24</div>
      </div>
      <div style={{...abs, left: 960 - 560, top: 460}}><BracketUp w={1120} h={80} at={v + 76} /></div>
      {items.map((p, i) => {
        if (f < times[i] - 2) return null;
        const pose = pillPose(f, i, times[1], 3, 560);
        return (
          <div key={i} style={{...abs, left: 960 + pose.x, top: 680, transform: `translate(-50%, -50%) scale(${pose.s})`}}>
            <RingPill value={p.v} unit={p.unit} label={p.label} icon={<Ico n={p.icon} s={48} sw={2.2} />} at={times[i]} p={p.p} size={1.85} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Problem 04 player body: an error report (built; the script gives no file for it)
export const ErrorReport: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const errs: [string, string, string][] = [['Quá hạn', 'Tờ khai GTGT tháng 10', 'trễ 3 ngày'], ['Sai lệch', 'TK 3382 · bảo hiểm', '11.126.569 ₫'], ['Thiếu', 'Phiếu chi PC0245', 'chưa có chứng từ'], ['Bảo mật', 'Tài khoản dùng chung', '3 người · 1 mật khẩu']];
  return (
    <div style={{...fill, padding: 50, boxSizing: 'border-box'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, color: '#E5484D'}}><Ico n="warn" s={40} sw={2.2} /><span style={{...T, fontWeight: 700, fontSize: 36, color: '#fff'}}>Báo cáo lỗi · tháng 11/2026</span><span style={{marginLeft: 'auto', ...T, fontSize: 26, color: K.greyDark}}>4 lỗi</span></div>
      {errs.map(([tag, what, detail], i) => {
        const s = at + 10 + i * 9;
        const g = f - s < 5 && f >= s ? vrj(i, f) : 0;
        return (
          <div key={what} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 26, padding: '22px 26px', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(229,72,77,0.4)', opacity: tw(f, s, 6), transform: `translateX(${(1 - tw(f, s, 12, E.expo)) * 60 + g}px)`}}>
            <span style={{padding: '6px 14px', borderRadius: 999, background: 'rgba(229,72,77,0.18)', color: '#FF8A8E', ...T, fontWeight: 700, fontSize: 22}}>{tag}</span>
            <span style={{...T, fontWeight: 600, fontSize: 30, color: '#fff'}}>{what}</span>
            <span style={{...T, marginLeft: 'auto', fontSize: 28, color: K.greyDark}}>{detail}</span>
          </div>
        );
      })}
    </div>
  );
};
const vrj = (i: number, f: number) => (((i * 7919 + f * 104729) % 17) - 8);

// ============ Row 22: ktt-03 behind; a reconciliation table resolves row by row; R3 selection box on the gap ============
const REC: [string, string, string, string, boolean][] = [
  ['TK 11212 · ACB 4680', '14.102.500', '14.102.500', '0', true],
  ['TK 11213 · BIDV 8642', '2.576.902.021', '2.576.902.021', '0', true],
  ['TK 3382 · bảo hiểm', '12.614.535', '1.487.966', '11.126.569', false],
  ['TK 11211 · ACB 3579', '48.950.000', '48.950.000', '0', true],
  ['TK 3383 · bảo hiểm XH', '72.459.823', '16.971.561', '53.488.262', false],
];
export const V22: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[22].from;
  const sel = v + 62;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 700, top: 220, opacity: 0.4, filter: 'blur(1.5px)', transform: 'rotate(-2deg) scale(0.95)'}}>
        <Screen src="shots/ktt-03-ky-thang.jpg" iw={1440} ih={3000} w={1400} h={760} views={[[0, 820, 360, 1.0]]} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Tự động đối chiếu" at={v + 2} size={84} accent={{'đối': K.brand, 'chiếu': K.brand}} /></div>
      <Land at={v + 6} style={{left: 960 - 680, top: 270}}>
        <Card w={1360} h={640} pad={40}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={{...T, fontWeight: 700, fontSize: 30, color: K.ink}}>Đối chiếu tháng 11/2026</span>
            <Chip text="Sổ FAST ↔ Sao kê ngân hàng" tone="brand" size={22} />
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 0.9fr', marginTop: 26, ...T, fontSize: 22, color: K.grey, fontWeight: 600, padding: '0 18px'}}>
            <span>Tài khoản</span><span style={{textAlign: 'right'}}>Theo sổ</span><span style={{textAlign: 'right'}}>Đối chiếu</span><span style={{textAlign: 'right'}}>Lệch</span><span style={{textAlign: 'right'}}>Kết quả</span>
          </div>
          {REC.map(([acc, a, b, d, ok], i) => {
            const s = v + 14 + i * 7;
            const res = tw(f, s + 10, 8, E.expo);
            const row = (
              <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 0.9fr', alignItems: 'center', height: 76, padding: '0 18px', marginTop: 8, borderRadius: 14, background: !ok && res > 0.5 ? '#FFF6E5' : '#F6F7F9', ...T, fontSize: 26, color: K.ink, opacity: tw(f, s, 8)}}>
                <span style={{fontWeight: 700}}>{acc}</span>
                <span style={{textAlign: 'right'}}>{a}</span>
                <span style={{textAlign: 'right'}}>{b}</span>
                <span style={{textAlign: 'right', fontWeight: 800, color: ok ? K.grey : '#A85C00', position: 'relative'}}>{d}</span>
                <span style={{display: 'flex', justifyContent: 'flex-end', opacity: res}}>{ok ? <Chip text="Khớp" tone="mint" icon="check" size={22} /> : <Chip text="Lệch" tone="warn" icon="warn" size={22} />}</span>
              </div>
            );
            return (
              <div key={acc} style={{position: 'relative'}}>
                {row}
                {i === 2 && <div style={{...abs, left: 18 + (1360 - 80 - 36) * (3.5 / 5.4), top: 8, width: (1360 - 80 - 36) * (1 / 5.4) + 8, height: 76}}><Select w={(1360 - 80 - 36) * (1 / 5.4) + 8} h={76} at={sel} /></div>}
              </div>
            );
          })}
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 18, opacity: tw(f, sel + 8, 8)}}><Chip text="4 sai lệch cần kiểm tra" tone="warn" icon="search" size={26} /></div>
        </Card>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 23: R3 timer card: days to the filing deadline, task list; then it morphs into a pill ============
export const V23: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[23].from;
  const ring = tw(f, v + 6, 36, E.expo);
  const m0 = v + 66;
  const mh = tw(f, m0, 8, E.snappy);
  const mw = tw(f, m0 + 6, 8, E.snappy);
  const roll = tw(f, m0 + 10, 6, E.snappy);
  const W = mix(1180, 600, mw);
  const H = mix(440, 116, mh);
  const tasks: [string, string, 'brand' | 'mint' | 'grey'][] = [['Kê khai GTGT tháng 11', 'Hạn 21/12 · còn 5 ngày', 'brand'], ['Khóa sổ tháng 11', 'Xong 30/11', 'mint'], ['Đối chiếu sao kê', 'Đang làm · 3/4', 'grey']];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 960 - 720, top: 240, opacity: 0.35, filter: 'blur(2px)'}}><Screen src="shots/ktt-12-lam-so.jpg" iw={1440} ih={900} w={1440} h={760} views={[[0, 720, 420, 1.0]]} /></div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Theo dõi hạn và công việc" at={v + 2} size={84} accent={{'hạn': K.brand}} /></div>
      <Land at={v + 4} style={{left: 960 - W / 2, top: 320 + (440 - H) / 2}}>
        <div style={{width: W, height: H, borderRadius: mix(36, 60, mh), background: mw > 0.6 ? '#D8F5EA' : '#fff', boxShadow: '0 40px 80px -40px rgba(20,24,40,0.45)', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 44, padding: `0 ${mix(50, 30, mh)}px`, boxSizing: 'border-box'}}>
          <div style={{position: 'relative', width: mix(300, 60, mh), height: mix(300, 60, mh), flex: 'none'}}>
            <svg viewBox="0 0 300 300" width="100%" height="100%" style={{...abs}}>
              <circle cx={150} cy={150} r={128} fill="none" stroke="rgba(37,63,158,0.10)" strokeWidth={22} />
              <circle cx={150} cy={150} r={128} fill="none" stroke={mw > 0.6 ? K.mint : K.brand} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${804 * (5 / 30) * ring + (mw > 0.6 ? 804 : 0)} 804`} transform="rotate(-90 150 150)" />
            </svg>
            <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', opacity: 1 - mh}}>
              <div><div style={{...T, fontWeight: 700, fontSize: 96, color: K.ink, lineHeight: 1}}>{Math.max(5, Math.round(mix(30, 5, ring)))}</div><div style={{...T, fontSize: 26, color: K.grey}}>ngày còn lại</div></div>
            </div>
            {mh > 0.6 && <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: K.mint}}><Ico n="check" s={32} sw={3} /></div>}
          </div>
          {mh < 0.5 ? (
            <div style={{flex: 1, opacity: 1 - mh * 2}}>
              <div style={{...T, fontSize: 24, color: K.grey}}>Hạn nộp tờ khai</div>
              <div style={{...T, fontWeight: 700, fontSize: 52, color: K.ink, marginBottom: 18}}>21/12/2026</div>
              {tasks.map(([t, d, tone], i) => (
                <div key={t} style={{display: 'flex', alignItems: 'center', padding: '12px 0', borderTop: `1px solid ${K.line}`, opacity: tw(f, v + 18 + i * 5, 8)}}>
                  <span style={{...T, fontWeight: 600, fontSize: 26, color: K.ink}}>{t}</span>
                  <span style={{marginLeft: 'auto'}}><Chip text={d} tone={tone} size={22} /></span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{height: 54, overflow: 'hidden', ...T, fontWeight: 700, fontSize: 38, color: '#0F8A63'}}>
              <div style={{transform: `translateY(${-roll * 50}%)`}}>
                <div style={{height: 54, lineHeight: '54px'}}>Còn 5 ngày</div>
                <div style={{height: 54, lineHeight: '54px'}}>Đã lên lịch · đúng hạn</div>
              </div>
            </div>
          )}
        </div>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 24: R3 tile -> widget: the 11/2026 row of ktt-13 grows into the monthly report (ktt-14) ============
export const V24: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[24].from;
  const g = tw(f, v + 30, 20, E.snappy);
  const roll = tw(f, v + 66, 6, E.snappy);
  const kpis: [string, string, string][] = [['Doanh thu', '1.542.854.722', '+9 %'], ['Giá vốn hàng bán', '665.651.855', '+4 %'], ['Lợi nhuận trước thuế', '486.214.656', '+24 %']];
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Kiểm tra trước khi phát hành" at={v + 2} size={84} accent={{'Kiểm': K.brand, 'tra': K.brand}} /></div>
      <Land at={v + 4} style={{left: 960 - 640, top: 260}}>
        <div style={{position: 'relative', width: 1280, height: 700}}>
          <div style={{...fill, opacity: 1 - g}}><Screen src="shots/ktt-13-bao-cao-ds.jpg" iw={1440} ih={900} w={1280} h={700} views={[[0, 650, 330, 1.55]]} /></div>
          <div style={{...abs, left: mix(110, 0, g), top: mix(68, 0, g), width: mix(1050, 1280, g), height: mix(56, 700, g), borderRadius: mix(10, 28, g), background: '#fff', boxShadow: `0 0 0 ${3 * (1 - g)}px ${K.brand}, 0 40px 80px -40px rgba(20,24,40,0.5)`, overflow: 'hidden', padding: mix(0, 44, g), boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, height: mix(56, 70, g), padding: `0 ${mix(18, 0, g)}px`}}>
              <span style={{...T, fontWeight: 700, fontSize: mix(22, 38, g), color: K.ink}}>{g < 0.5 ? '11/2026' : 'Báo cáo quản trị tháng 11/2026'}</span>
              <span style={{marginLeft: 'auto', height: 40, overflow: 'hidden'}}>
                <div style={{transform: `translateY(${-roll * 50}%)`}}>
                  <div style={{height: 40}}><Chip text="Chờ kiểm tra" tone="warn" size={24} /></div>
                  <div style={{height: 40}}><Chip text="Đã phát hành" tone="mint" icon="check" size={24} /></div>
                </div>
              </span>
            </div>
            <div style={{opacity: tw(f, v + 44, 10), marginTop: 26}}>
              {kpis.map(([k, val, d], i) => (
                <div key={k} style={{display: 'flex', alignItems: 'center', padding: '20px 0', borderTop: `1px solid ${K.line}`, opacity: tw(f, v + 46 + i * 4, 8)}}>
                  <span style={{...T, fontSize: 30, color: K.ink}}>{k}</span>
                  <span style={{...T, marginLeft: 'auto', fontWeight: 800, fontSize: 34, color: K.ink}}>{val} ₫</span>
                  <span style={{marginLeft: 20}}><Chip text={d} tone="mint" size={22} /></span>
                </div>
              ))}
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, ...T, fontSize: 24, color: K.grey, opacity: tw(f, v + 62, 10)}}>
                <Ico n="user" s={26} c={K.brand} sw={2.2} /> Kế toán trưởng đã kiểm tra · 11/12/2026 01:54
              </div>
            </div>
          </div>
        </div>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 25: R3 cards land and stack: the four circulars from ktt-17 ============
const LAW: [string, string, string, string][] = [
  ['9071/CT-DNL', '26/11/2026', 'Kê khai, nộp thuế TNDN bổ sung tối thiểu nội địa đạt chuẩn', 'Hạn 31/12/2026'],
  ['9199/CT-QLNT', '30/11/2026', 'Công văn 9199/CT-QLNT của Cục Thuế về thuế tài nguyên', '3 việc cần làm'],
  ['9267/CT-QLNT', '01/12/2026', 'Công văn 9267/CT-QLNT của Cục Thuế về hóa đơn điện tử', 'Hóa đơn'],
  ['9273/CT-PC', '02/12/2026', 'V/v trả lời PAKN của độc giả Nguyễn Thị Thanh Huyền', 'Thuế TNCN'],
];
export const V25: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[25].from;
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Cập nhật pháp lý hằng ngày" at={v + 2} size={84} accent={{'hằng': K.brand, 'ngày': K.brand}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 210, display: 'flex', justifyContent: 'center'}}><Sub text="Nhận lần cuối 11/12/2026 00:49 · 5 doanh nghiệp bị ảnh hưởng" at={v + 10} size={28} /></div>
      <div style={{...abs, left: 960 - 560, top: 470, width: 1120, height: 560, perspective: 1600}}>
        {LAW.map(([no, d, t, tag], i) => {
          const at = v + 10 + i * 12;
          const push = Math.max(0, LAW.filter((_, j) => j > i && f >= v + 10 + j * 12).length);
          return (
            <Land key={no} at={at} style={{left: 0, top: push * -36, zIndex: 10 + i}} travel={300} dir={i % 2 ? -1 : 1}>
              <div style={{transform: `scale(${1 - push * 0.05})`, transformOrigin: '50% 0%', filter: `brightness(${1 - push * 0.04})`}}>
                <Card w={1120} h={210} pad={34}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    <Chip text="Công văn" tone="grey" size={22} />
                    <span style={{...T, fontWeight: 700, fontSize: 24, color: K.brand}}>{no}</span>
                    <span style={{...T, fontSize: 24, color: K.grey}}>Cục Thuế · ban hành {d}</span>
                    <span style={{marginLeft: 'auto'}}><Chip text={tag} tone={tag.startsWith('Hạn') ? 'warn' : 'brand'} size={22} /></span>
                  </div>
                  <div style={{...T, fontWeight: 700, fontSize: 34, color: K.ink, marginTop: 22, overflow: 'hidden', textOverflow: 'ellipsis'}}>{t}</div>
                  <div style={{...T, fontSize: 22, color: K.grey, marginTop: 10}}>Hiệu lực {d} · 5 doanh nghiệp</div>
                </Card>
              </div>
            </Land>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 26: R1 icon breaks into pixels and becomes the lock; roles and the activity log (dark) ============
export const V26: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[26].from;
  const brk = v + 18;
  const locked = f >= brk + 6;
  const glow = tw(f, brk + 6, 14, E.expo);
  const roles = ['Quản trị công ty', 'Kế toán trưởng', 'Kế toán', 'Chuyên gia CFO'];
  const logs: [string, string, string][] = [['02:38', 'Trần Quang Minh', 'đổi gói của Công ty TNHH Nha khoa An Khang'], ['02:27', 'Robot An Khang', 'thêm sao kê ACB ··4680 vào lô chứng từ'], ['01:54', 'Lê Thu Hà', 'phát hành báo cáo quản trị tháng 11/2026']];
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: -120, top: 200, width: 640, opacity: 0.14, filter: 'blur(2px)'}}><Img src={staticFile('shots/qt-05-vai-tro.jpg')} style={{width: 640}} /></div>
      <div style={{...abs, right: -120, top: 200, width: 640, opacity: 0.14, filter: 'blur(2px)'}}><Img src={staticFile('shots/ktt-19-nhat-ky.jpg')} style={{width: 640}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Phân quyền • Truy vết thao tác" at={v + 2} size={76} color="#fff" accent={{'•': K.glow}} /></div>
      {/* the tile: a shared-login icon breaks into pixels (R1) and resolves as a lock with a glow */}
      <div style={{...abs, left: 960 - 90, top: 230, width: 180, height: 180}}>
        <div style={{...abs, inset: -60, borderRadius: 999, background: `radial-gradient(circle, rgba(92,120,240,${0.55 * glow}) 0%, rgba(92,120,240,0) 65%)`}} />
        <div style={{...fill, borderRadius: 44, background: locked ? `linear-gradient(150deg, #3B4A9A, ${K.brand})` : '#22242E', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center', color: '#fff', opacity: tw(f, v + 4, 8), transform: `scale(${mix(0.7, 1, sp(f, v + 4, SP.ui))})`}}>
          <Ico n={locked ? 'lock' : 'user'} s={90} sw={2} />
        </div>
        <MosaicBox at={brk} w={180} h={180} colors={['#9FB0FF', '#ffffff', '#3B3F66', '#5C78F0']} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 20}}>
        {roles.map((ro, i) => (
          <div key={ro} style={{padding: '12px 26px', borderRadius: 999, border: '2px solid rgba(255,255,255,0.18)', background: 'rgba(22,23,30,0.9)', ...T, fontWeight: 600, fontSize: 28, color: '#fff', opacity: tw(f, brk + 14 + i * 4, 8), transform: `translateY(${(1 - tw(f, brk + 14 + i * 4, 12, E.expo)) * 20}px)`}}>{ro}</div>
        ))}
      </div>
      <div style={{...abs, left: 960 - 620, top: 590, width: 1240}}>
        {logs.map(([t, who, what], i) => {
          const at = v + 56 + i * 14;
          return (
            <div key={t} style={{display: 'flex', gap: 22, alignItems: 'baseline', padding: '18px 26px', marginBottom: 12, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', opacity: tw(f, at, 6)}}>
              <span style={{...T, fontSize: 26, color: K.glow, fontWeight: 700}}>{t}</span>
              <span style={{...T, fontSize: 28, color: '#fff', fontWeight: 700}}>{who}</span>
              <span style={{...T, fontSize: 28, color: K.greyDark}}>{typed(what, f, at + 2, 0.9)}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
