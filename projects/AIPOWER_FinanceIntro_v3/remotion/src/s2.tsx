// v3.1 scenes, rows 15-26.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, Bg, Card, Cascade, Chip, clamp01, Dark, E, fill, FONT, Glitch, Hero, Ico, Icon3D, K, Land, Light, M, mix, MosaicBox, Pop, Rise, Screen, Select, sp, SP, Sub, Track, tw, typed, vn, vr, Wipe} from './k';
import {SP3, T, Tag} from './s1';

// cursor (R2): travels on a quarter arc, presses
const Pointer: React.FC<{from: [number, number]; to: [number, number]; at: number; click: number}> = ({from, to, at, click}) => {
  const f = useCurrentFrame();
  const k = clamp01((f - at) / 22);
  const x = mix(from[0], to[0], E.out(k));
  const y = mix(from[1], to[1], M.gridY(k));
  const press = 1 - 0.15 * Math.sin(Math.PI * clamp01((f - click) / 8));
  if (f < at - 2) return null;
  return (
    <svg width="46" height="54" viewBox="0 0 22 26" style={{...abs, left: x, top: y, zIndex: 40, opacity: tw(f, at - 2, 8) * (1 - tw(f, click + 10, 10)), transform: `scale(${press})`, transformOrigin: '4px 4px', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.3))'}}>
      <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill="#fff" stroke={K.ink} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
};

// ============ Row 15 (problem 3): binders footage; the papers scatter out of the frame's centre, each with no status ============
const LOST: [string, string, number, number][] = [['HĐ 0000431', 'Chưa rõ trạng thái', 250, 170], ['Phiếu chi PC0245', 'Thiếu chứng từ gốc', 820, 120], ['Sao kê BIDV 11/2026', 'Chưa đối chiếu', 1380, 160], ['Hợp đồng thuê VP', 'Không tìm thấy', 1600, 330], ['UNC 12/11', 'Chưa rõ trạng thái', 230, 800], ['HĐ điện 0001140', 'Chưa hạch toán', 980, 880], ['Bảng lương T11', 'Chưa gửi', 1560, 790]];
export const P3: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[15].from;
  return (
    <AbsoluteFill>
      <Bg src="footage/binders.mp4" mode="full" />
      <div style={{...fill, background: 'radial-gradient(60% 50% at 50% 50%, rgba(8,9,14,0.75) 0%, rgba(8,9,14,0.35) 100%)'}} />
      {LOST.map(([name, st, x, y], i) => {
        const at = v + 10 + i * 2;
        const k = tw(f, at, 26, E.out);
        const drift = Math.max(0, f - at) * 0.35;
        const dx = x - 960;
        const dy = y - 540;
        const n = Math.hypot(dx, dy);
        return (
          <div key={name} style={{...abs, left: mix(960, x, k) + (dx / n) * drift - 160, top: mix(540, y, k) + (dy / n) * drift - 44, width: 320, opacity: tw(f, at, 10, E.out) * 0.95, transform: `rotate(${vr(`lost${i}`, 9) * k}deg) scale(${mix(0.5, 1, k)})`, filter: k < 0.85 ? `blur(${(0.85 - k) * 10}px)` : undefined}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderRadius: 18, background: 'rgba(255,255,255,0.94)', boxShadow: '0 24px 40px -20px rgba(0,0,0,0.6)'}}>
              <Ico n="doc" s={34} c={K.grey} sw={2} />
              <div>
                <div style={{...T, fontWeight: 700, fontSize: 22, color: K.ink}}>{name}</div>
                <div style={{...T, fontSize: 18, color: '#A85C00', marginTop: 2}}>? {st}</div>
              </div>
            </div>
          </div>
        );
      })}
      <div style={{...abs, left: 0, right: 0, top: 380, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Tag n={3} at={v - 6} />
        <div style={{marginTop: 18}}><Hero text="Chứng từ phân tán – thiếu minh bạch" at={v + 2} size={84} color="#fff" /></div>
        <div style={{marginTop: 14}}><Sub text="Chứng từ thất lạc, không biết kế toán đã làm tới đâu." at={v + 34} size={32} color="rgba(255,255,255,0.8)" /></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 16: R2 sentence with a 3D folder in it; the click lifts the sentence away, cs-08 lands, the upload panel grows out of the folder ============
const FILES: [string, string][] = [['sao-ke-bidv-01-12-den-02-12.pdf', '1,2 MB'], ['hoa-don-quang-cao-0000431.pdf', '0,4 MB'], ['hoa-don-dien-0001140.xml', '0,02 MB'], ['phieu-chi-PC0245.jpg', '2,1 MB']];
export const V16: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[16].from;
  const click = v + 34;
  const up = tw(f, click + 2, 24, E.smooth);
  const sc = mix(1, 0.68, up);
  const top = mix(440, 80, up);
  // the folder's centre in the sentence (measured on the still: sentence ~1290 px wide at full size)
  const iconCx = (u: number) => 960 + 52 * mix(1, 0.68, u);
  const iconCy = (u: number) => mix(440, 80, u) + 76 * mix(1, 0.68, u);
  const g0 = click + 12;
  const grow = tw(f, g0, 24, E.out);
  const PL = 1010;
  const PT = 400;
  const ox = iconCx(tw(g0, click + 2, 24, E.smooth)) - PL;
  const oy = iconCy(tw(g0, click + 2, 24, E.smooth)) - PT;
  const press = 1 - 0.12 * Math.sin(Math.PI * clamp01((f - click) / 8));
  return (
    <AbsoluteFill>
      <Bg src="img/desk_papers.jpg" mode="frost" />
      <div style={{...abs, left: 120, top: 440, width: 860, height: 380, perspective: 1600}}>
        <Pop at={click + 8} y={60}>
          <div style={{transform: 'rotateY(12deg)', transformOrigin: '0% 50%'}}>
            <Screen src="shots/cs-08-gui-chung-tu.jpg" iw={1434} ih={900} w={860} h={380} views={[[0, 717, 240, 1.15]]} />
          </div>
        </Pop>
      </div>
      {/* the sentence: centred while the folder is in it, then it rises to be the title */}
      <div style={{...abs, left: 0, right: 0, top, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, transform: `scale(${sc})`, transformOrigin: '50% 0%'}}>
        <Hero text="Gửi chứng từ" at={v} size={100} />
        <div style={{width: 150, height: 150, transform: `scale(${press})`}}><Icon3D n="folder" s={150} at={v + 8} float={false} /></div>
        <Hero text="trực tuyến" at={v + 6} size={100} color={K.brand} />
      </div>
      <Pointer from={[1500, 940]} to={[iconCx(0) + 20, iconCy(0) + 30]} at={v + 12} click={click} />
      {f >= g0 && (
        <div style={{...abs, left: PL, top: PT, width: 790, padding: 34, boxSizing: 'border-box', borderRadius: 28, background: '#fff', boxShadow: '0 50px 90px -40px rgba(37,63,158,0.55)',
          transformOrigin: `${ox}px ${oy}px`, transform: `scale(${mix(0.08, 1, grow)})`, opacity: tw(f, g0, 8, E.out)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: tw(f, g0 + 3, 10, E.out)}}>
            <Ico n="upload" s={34} c={K.brand} sw={2.2} />
            <div style={{...T, fontWeight: 700, fontSize: 30, color: K.ink}}>Đang tải lên · {Math.min(4, Math.floor(tw(f, g0 + 14, 54, E.sine) * 4) + 1)}/4 file</div>
            <div style={{marginLeft: 'auto', ...T, fontSize: 24, color: K.grey}}>{vn(3.72 * tw(f, g0 + 14, 56, E.expo), 2)} MB</div>
          </div>
          {FILES.map(([n, sz], i) => {
            const p = tw(f, g0 + 16 + i * 10, 26, E.smooth);
            return (
              <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, opacity: tw(f, g0 + 5 + i * 2, 12, E.out), transform: `translateY(${(1 - tw(f, g0 + 5 + i * 2, 18, E.out)) * 14}px)`}}>
                <Img src={staticFile('icon3d/file.png')} style={{width: 40, height: 40, objectFit: 'contain'}} />
                <div style={{flex: 1}}>
                  <div style={{display: 'flex', ...T, fontSize: 22, color: K.ink}}>
                    <span>{n}</span>
                    <span style={{marginLeft: 'auto', color: p >= 1 ? '#0F8A63' : K.grey, fontWeight: 700}}>{p >= 1 ? 'Đã nhận' : `${Math.round(p * 100)} %`} · {sz}</span>
                  </div>
                  <div style={{height: 8, borderRadius: 4, background: '#EEF0F4', marginTop: 8}}><div style={{height: 8, borderRadius: 4, width: `${p * 100}%`, background: p >= 1 ? K.mint : K.brand}} /></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============ Row 17: files fly in and orbit the robot; it takes them in one by one and streams them into ktt-05 ============
const ORB: [string, string][] = [['Hóa đơn · PDF', 'HĐ 0000087'], ['Hóa đơn · XML', 'HĐ 0000318'], ['Sao kê · PDF', 'Sao kê ACB'], ['Hóa đơn · XML', 'HĐ 0000125'], ['Sao kê · PDF', 'Sao kê BIDV'], ['Hóa đơn · XML', 'HĐ 0000276'], ['Hóa đơn · PDF', 'HĐ 0000452'], ['Hóa đơn · XML', 'HĐ 0000091']];
export const V17: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[17].from;
  const HX = 560;
  const HY = 600;
  const absorbed = ORB.filter((_, i) => f >= v + 44 + i * 3 + 12).length;
  const flow = tw(f, v + 58, 30, E.smooth);
  return (
    <AbsoluteFill>
      <Bg src="footage/binders.mp4" mode="dark" from={45} />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Track text="Robot tự động thu thập chứng từ" at={v - 2} size={76} color="#fff" accent={{'Robot': K.glow}} /></div>
      {/* the system: ktt-05 lands on the right */}
      <Land at={v + 40} style={{left: 1060, top: 300}} travel={260} dir={-1}>
        <div style={{position: 'relative'}}>
          <Screen src="shots/ktt-05-tai-len.jpg" iw={1440} ih={2000} w={740} h={560} views={[[v + 40, 760, 470, 1.2], [r[17].to, 760, 620, 1.2]]} />
          <div style={{...abs, left: 24, top: -26, padding: '10px 20px', borderRadius: 999, background: K.ink, color: '#fff', ...T, fontWeight: 700, fontSize: 26, opacity: tw(f, v + 66, 12, E.out)}}>{Math.round(34 * tw(f, v + 66, 26, E.expo))} file → {Math.round(55 * tw(f, v + 72, 28, E.expo))} chứng từ</div>
        </div>
      </Land>
      {/* stream from the robot into the system */}
      <svg width={1920} height={1080} style={{...abs, left: 0, top: 0}}>
        <path d={`M ${HX + 120} ${HY} C 860 ${HY}, 900 560, 1060 560`} fill="none" stroke="rgba(159,176,255,0.55)" strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" opacity={flow} />
        {[0, 1, 2, 3].map((i) => {
          const t = ((f - v - 58) / 18 + i / 4) % 1;
          if (f < v + 58) return null;
          const x = (1 - t) ** 3 * (HX + 120) + 3 * (1 - t) ** 2 * t * 860 + 3 * (1 - t) * t * t * 900 + t ** 3 * 1060;
          const y = (1 - t) ** 3 * HY + 3 * (1 - t) ** 2 * t * HY + 3 * (1 - t) * t * t * 560 + t ** 3 * 560;
          return <circle key={i} cx={x} cy={y} r={7} fill={K.glow} opacity={flow * Math.sin(Math.PI * t)} />;
        })}
      </svg>
      {/* the robot hub */}
      <Pop at={v - 4} style={{...abs, left: HX - 110, top: HY - 110}}>
        <div style={{width: 220, height: 220, borderRadius: 999, background: 'radial-gradient(circle at 40% 35%, #3B4FB8, #1A2260)', boxShadow: `0 0 ${40 + 30 * (absorbed / 8)}px rgba(92,120,240,0.6), inset 0 0 0 2px rgba(255,255,255,0.18)`, display: 'grid', placeItems: 'center', color: '#fff'}}>
          <div style={{textAlign: 'center'}}>
            <Ico n="chip" s={64} sw={2} />
            <div style={{...T, fontWeight: 700, fontSize: 34, marginTop: 4}}>{Math.round((34 * absorbed) / 8)} <span style={{fontSize: 20, fontWeight: 600, opacity: 0.8}}>file</span></div>
          </div>
        </div>
        <div style={{...T, fontWeight: 600, fontSize: 24, color: K.greyDark, textAlign: 'center', marginTop: 14}}>Robot An Khang</div>
      </Pop>
      {ORB.map(([kind, name], i) => {
        const at = v + i * 2;
        const fly = tw(f, at, 24, E.out);
        const th = (i / ORB.length) * Math.PI * 2 + (f - v) / 50;
        const ox = HX + Math.cos(th) * 340;
        const oy = HY + Math.sin(th) * 230;
        const side = i % 4;
        const sx = side === 0 ? -300 : side === 1 ? 2200 : HX + (i - 4) * 120;
        const sy = side === 2 ? -200 : side === 3 ? 1280 : 200 + i * 90;
        const take = tw(f, v + 44 + i * 3, 14, E.smooth);
        const x = mix(mix(sx, ox, fly), HX, take);
        const y = mix(mix(sy, oy, fly), HY, take);
        const depth = (Math.sin(th) + 1) / 2;
        if (take >= 1) return null;
        return (
          <div key={i} style={{...abs, left: x - 130, top: y - 46, width: 260, height: 92, zIndex: Math.round(depth * 10), borderRadius: 20, background: '#fff', boxShadow: '0 20px 40px -20px rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box',
            opacity: tw(f, at, 8, E.out) * (1 - take * take), transform: `scale(${mix(0.92 + depth * 0.12, 0.3, take)})`, filter: fly < 0.8 ? `blur(${(0.8 - fly) * 10}px)` : undefined}}>
            <Img src={staticFile('icon3d/file.png')} style={{width: 52, height: 52, objectFit: 'contain', flex: 'none'}} />
            <div>
              <div style={{...T, fontSize: 18, color: K.grey}}>{kind}</div>
              <div style={{...T, fontWeight: 700, fontSize: 24, color: K.ink}}>{name}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============ Row 18: AI reads ktt-07 (scan line), the entry lines fly into the journal card, the accountant's stamp lands ============
export const V18: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[18].from;
  const scan = tw(f, v + 4, 36, E.smooth);
  const stamp = v + 70;
  const sk = tw(f, stamp, 9, E.out);
  const shake = f >= stamp + 7 && f < stamp + 13 ? Math.sin((f - stamp) * 2.6) * 3 : 0;
  const lines: [string, string, string][] = [['Nợ 11213', 'Tiền Việt Nam – BIDV', '9.720.000'], ['Có 131111', 'Phải thu khách hàng', '9.720.000']];
  return (
    <AbsoluteFill>
      <Bg src="footage/crypto_desk.mp4" mode="dark" from={40} />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Cascade text="AI đề xuất – kế toán kiểm tra" at={v} size={80} color="#fff" accent={{AI: K.glow}} /></div>
      <Pop at={v - 6} y={50} style={{...abs, left: 130, top: 280}}>
        <div style={{position: 'relative'}}>
          <Screen src="shots/ktt-07-ct-sao-ke-ai.jpg" iw={1440} ih={900} w={820} h={540} views={[[0, 720, 450, 1.0]]} />
          <div style={{...abs, left: 0, right: 0, top: 0, height: 540, borderRadius: 24, overflow: 'hidden', pointerEvents: 'none'}}>
            <div style={{...abs, left: 0, right: 0, top: mix(-40, 540, scan) - 60, height: 60, background: 'linear-gradient(180deg, rgba(92,120,240,0) 0%, rgba(92,120,240,0.28) 100%)', opacity: scan > 0 && scan < 1 ? 1 : 0}} />
            <div style={{...abs, left: 0, right: 0, top: mix(-40, 540, scan), height: 3, background: K.brandHi, boxShadow: '0 0 18px 4px rgba(92,120,240,0.8)', opacity: scan > 0 && scan < 1 ? 1 : 0}} />
          </div>
        </div>
      </Pop>
      <div style={{...abs, left: 1010, top: 300, transform: `translateX(${shake}px)`}}>
        <Pop at={v + 10} y={40}>
          <Card w={780} h={430} pad={34}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <Chip text="AI đề xuất bút toán" tone="brand" icon="spark" size={24} />
              <span style={{...T, fontSize: 21, color: K.grey}}>Sao kê BIDV · 02/12/2026</span>
            </div>
            {lines.map(([acc, name, amt], i) => {
              const k = tw(f, v + 20 + i * 8, 20, E.out);
              return (
                <div key={acc} style={{display: 'flex', alignItems: 'center', marginTop: 22, padding: '18px 22px', borderRadius: 16, background: '#F4F5F8', opacity: tw(f, v + 20 + i * 8, 10, E.out), transform: `translateX(${(1 - k) * -340}px)`, filter: k < 0.85 ? `blur(${(0.85 - k) * 10}px)` : undefined}}>
                  <span style={{...T, fontWeight: 800, fontSize: 28, color: K.brand, width: 150}}>{acc}</span>
                  <span style={{...T, fontSize: 24, color: K.ink}}>{name}</span>
                  <span style={{...T, marginLeft: 'auto', fontWeight: 800, fontSize: 28, color: K.ink}}>{amt} ₫</span>
                </div>
              );
            })}
            <div style={{...T, fontSize: 21, color: K.grey, marginTop: 22, opacity: tw(f, v + 40, 12, E.out)}}>Diễn giải: LE HUU AN CK thanh toán HĐ SXKD</div>
          </Card>
        </Pop>
        {f >= stamp && (
          <div style={{...abs, left: 400, top: 300, opacity: sk, transform: `rotate(-7deg) scale(${mix(1.8, 1, sk)})`, transformOrigin: '50% 50%'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '14px 24px', borderRadius: 16, border: `4px solid ${K.mint}`, background: 'rgba(216,245,234,0.96)', color: '#0F8A63', ...T, fontWeight: 800, fontSize: 28, letterSpacing: '0.04em', boxShadow: '0 20px 40px -20px rgba(15,138,99,0.6)'}}>
              <Ico n="check" s={30} c="#0F8A63" sw={3.2} />KẾ TOÁN ĐÃ KIỂM TRA
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 19: a search types the month; the archive drum spins and stops on it; ktt-16 opens beside it ============
const MONTHS: [string, number][] = [['01/2026', 2], ['02/2026', 2], ['03/2026', 2], ['04/2026', 2], ['05/2026', 2], ['06/2026', 2], ['07/2026', 2], ['08/2026', 2], ['09/2026', 2], ['10/2026', 2], ['11/2026', 5], ['12/2026', 23]];
export const V19: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[19].from;
  const target = 10;
  const spin = tw(f, v - 6, 54, E.out);
  const rot = mix(-300, 0, spin);
  const Rr = 250;
  const settled = tw(f, v + 44, 12, E.out);
  const open = tw(f, v + 44, 24, E.smooth);
  return (
    <AbsoluteFill>
      <Light />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Rise text="Lưu trữ hồ sơ tập trung" at={v} size={80} accent={{'tập': K.brand, 'trung': K.brand}} /></div>
      <Pop at={v - 4} style={{...abs, left: 260, top: 230}}>
        <div style={{width: 600, height: 76, borderRadius: 999, background: '#fff', boxShadow: '0 20px 40px -24px rgba(20,24,40,0.4)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 28px', boxSizing: 'border-box', ...T, fontSize: 30, color: K.ink}}>
          <Ico n="search" s={30} c={K.brand} sw={2.4} />{typed('Chứng từ tháng 11/2026', f, v + 2, 1.4)}
        </div>
      </Pop>
      <div style={{...abs, left: 260, top: 580, width: 600, height: 0, perspective: 1300}}>
        <div style={{...abs, left: 0, top: 0, width: 600, transformStyle: 'preserve-3d', transform: `translateZ(${-Rr}px)`}}>
          {MONTHS.map(([m, n], i) => {
            const a = (i - target) * 30 + rot;
            const aa = ((a % 360) + 540) % 360 - 180;
            if (Math.abs(aa) > 80) return null;
            const front = i === target;
            return (
              <div key={m} style={{...abs, left: 0, top: -60, width: 600, height: 120, transform: `rotateX(${-aa}deg) translateZ(${Rr}px)`, backfaceVisibility: 'hidden', opacity: clamp01((Math.cos((aa * Math.PI) / 180) - 0.15) / 0.85)}}>
                <div style={{width: '100%', height: '100%', borderRadius: 24, background: '#fff', boxSizing: 'border-box', padding: '0 30px', display: 'flex', alignItems: 'center', gap: 18, boxShadow: front ? '0 24px 40px -24px rgba(20,24,40,0.4)' : '0 16px 30px -20px rgba(20,24,40,0.35)'}}>
                  <Ico n="folder" s={40} c={K.brand} sw={2.2} />
                  <span style={{...T, fontWeight: 700, fontSize: 34, color: K.ink}}>Tháng {m}</span>
                  <span style={{...T, marginLeft: 'auto', fontWeight: 700, fontSize: 30, color: front && settled > 0.5 ? K.brand : K.grey}}>{n} file</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* the result ring: its own layer over the drum, on the front card's exact rect (x 260-860, y 520-640) */}
      <div style={{...abs, left: 260 - 7, top: 520 - 7, width: 600 + 14, height: 120 + 14, borderRadius: 30, border: `4px solid ${K.brand}`, boxSizing: 'border-box', boxShadow: '0 0 0 6px rgba(37,63,158,0.12), 0 18px 40px -18px rgba(37,63,158,0.55)', opacity: settled, transform: `scale(${mix(1.06, 1, settled)})`}} />
      <div style={{...abs, left: 960, top: 230, width: 840, height: 640, clipPath: `inset(0 ${(1 - open) * 100}% 0 0 round 24px)`, transform: `translateX(${(1 - open) * -40}px)`}}>
        <Screen src="shots/ktt-16-luu-tru.jpg" iw={1440} ih={900} w={840} h={640} views={[[v + 44, 820, 420, 1.15], [r[19].to, 820, 440, 1.2]]}>
          <div style={{...abs, left: 263, top: 309, width: 1140, height: 42, background: 'rgba(37,63,158,0.08)', opacity: tw(f, v + 60, 10, E.out)}} />
          <div style={{...abs, left: 263, top: 309, width: 1140, height: 42}}><Select w={1140} h={42} at={v + 60} color={K.brand} bw={5} hs={16} /></div>
        </Screen>
      </div>
      <div style={{...abs, left: 0, right: 0, top: 920, display: 'flex', justifyContent: 'center'}}><Sub text="12 tháng · 47 file · tra cứu, tải về bất cứ lúc nào" at={v + 64} size={28} /></div>
    </AbsoluteFill>
  );
};

// ============ Row 20: cs-05 on the left; the month's progress fills as a checklist with rings on the right ============
export const V20: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[20].from;
  const items: [string, number, number, 'doc' | 'book' | 'pie', number][] = [['Chứng từ đã nhận', 34, 34, 'doc', v + 14], ['Bút toán đã hạch toán', 51, 55, 'book', v + 40], ['Báo cáo đã lập', 2, 2, 'pie', v + 62]];
  const pct = Math.round(96 * tw(f, v + 80, 26, E.expo));
  return (
    <AbsoluteFill>
      <Bg src="footage/fin_reports.mp4" mode="dark" />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Hero text="Minh bạch tiến độ kế toán" at={v} size={76} color="#fff" accent={{'tiến': K.glow, 'độ': K.glow}} /></div>
      <div style={{...abs, left: 120, top: 330, width: 820, height: 400, perspective: 1600}}>
        <Pop at={v + 2} y={50}>
          <div style={{transform: 'rotateY(10deg)', transformOrigin: '0% 50%'}}>
            <Screen src="shots/cs-05-bao-cao.jpg" iw={1440} ih={900} w={820} h={400} views={[[v, 720, 250, 1.12], [r[20].to, 720, 270, 1.2]]} />
          </div>
        </Pop>
      </div>
      <div style={{...abs, left: 1030, top: 260, width: 770}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, opacity: tw(f, v + 76, 12, E.out)}}>
          <span style={{...T, fontWeight: 700, fontSize: 110, color: '#fff', lineHeight: 1.1}}>{pct}%</span>
          <span style={{...T, fontWeight: 600, fontSize: 26, color: K.greyDark}}>tiến độ tháng 11 · 09:24</span>
        </div>
        {items.map(([l, a, b, ic, at]) => {
          const k = tw(f, at, 26, E.out);
          const L = 2 * Math.PI * 30;
          return (
            <div key={l} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 26px', marginTop: 16, borderRadius: 22, background: 'rgba(22,23,30,0.78)', border: '1px solid rgba(255,255,255,0.12)', opacity: tw(f, at - 4, 12, E.out), transform: `translateX(${(1 - tw(f, at - 4, 20, E.out)) * 60}px)`}}>
              <div style={{position: 'relative', width: 72, height: 72, flex: 'none'}}>
                <svg width={72} height={72} style={{...abs}}>
                  <circle cx={36} cy={36} r={30} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={5} />
                  <circle cx={36} cy={36} r={30} fill="none" stroke={a === b ? K.mint : K.glow} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${L * (a / b) * k} ${L}`} transform="rotate(-90 36 36)" />
                </svg>
                <div style={{...abs, inset: 0, display: 'grid', placeItems: 'center', color: '#fff'}}><Ico n={ic} s={30} sw={2.2} /></div>
              </div>
              <span style={{...T, fontWeight: 600, fontSize: 30, color: '#fff'}}>{l}</span>
              <span style={{...T, marginLeft: 'auto', fontWeight: 700, fontSize: 40, color: '#fff'}}>{Math.round(a * k)}<span style={{fontSize: 26, color: K.greyDark}}>/{b}</span></span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============ Row 21 (problem 4): market screens; error notifications stack in from the right; the title glitches in ============
const ALERTS: [string, string, 'warn' | 'cut' | 'doc' | 'lock'][] = [['Quá hạn kê khai', 'Tờ khai GTGT tháng 10 · trễ 3 ngày', 'warn'], ['Sai lệch số liệu', 'TK 3382 bảo hiểm · 11.126.569 ₫', 'cut'], ['Thiếu chứng từ', 'Phiếu chi PC0245 chưa có bản gốc', 'doc'], ['Rủi ro bảo mật', 'Tài khoản dùng chung · 3 người', 'lock']];
export const P4: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[21].from;
  const times = [v + 14, v + 32, v + 50, v + 68];
  return (
    <AbsoluteFill>
      <Bg src="footage/market_screens.mp4" mode="dark" from={60} />
      <div style={{...fill, background: 'linear-gradient(90deg, rgba(8,9,14,0.7), rgba(8,9,14,0.2))'}} />
      <div style={{...abs, left: 150, top: 340}}>
        <Tag n={4} at={v - 6} />
        <div style={{marginTop: 20}}><Glitch text="Rủi ro thuế," at={v + 2} size={92} /></div>
        <Glitch text="sai số & bảo mật" at={v + 8} size={92} color="#FF8A8E" />
        <div style={{marginTop: 18}}><Sub text="Lo lắng trễ hạn thuế, sai số liệu và rủi ro bảo mật." at={v + 34} size={30} color="rgba(255,255,255,0.78)" /></div>
      </div>
      {ALERTS.map(([t, d, ic], i) => {
        const k = sp(f, times[i], SP.soft);
        const below = ALERTS.reduce((s, _, j) => s + (j > i ? tw(f, times[j], 16, E.out) : 0), 0);
        const hit = f >= times[i] && f < times[i] + 6 ? Math.sin((f - times[i]) * 3) * 4 : 0;
        if (f < times[i] - 2) return null;
        return (
          <div key={t} style={{...abs, left: 1150 + hit, top: 300 + below * 134, width: 660, opacity: tw(f, times[i], 10, E.out), transform: `translateX(${(1 - k) * 420}px)`, filter: k < 0.85 ? `blur(${(0.85 - k) * 12}px)` : undefined}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '22px 26px', borderRadius: 22, background: 'rgba(24,20,26,0.86)', border: '1px solid rgba(229,72,77,0.45)', boxShadow: '0 30px 50px -30px rgba(0,0,0,0.8)'}}>
              <div style={{width: 60, height: 60, borderRadius: 999, background: 'rgba(229,72,77,0.18)', display: 'grid', placeItems: 'center', color: '#FF8A8E', flex: 'none'}}><Ico n={ic} s={32} sw={2.2} /></div>
              <div>
                <div style={{...T, fontWeight: 700, fontSize: 28, color: '#fff'}}>{t}</div>
                <div style={{...T, fontSize: 22, color: K.greyDark, marginTop: 4}}>{d}</div>
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============ Row 22: reconciliation table on paper_charts; results flip in row by row; R3 selection box on the gap ============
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
      <Bg src="footage/paper_charts.mp4" mode="dark" from={40} />
      <Pop at={v - 8} y={40} style={{...abs, left: 1240, top: 120, transform: 'rotate(4deg)'}}>
        <Screen src="shots/ktt-03-ky-thang.jpg" iw={1440} ih={3000} w={560} h={320} views={[[0, 820, 360, 1.0]]} />
      </Pop>
      <div style={{...abs, left: 140, top: 90}}><Wipe text="Tự động đối chiếu dữ liệu" at={v} size={80} color="#fff" accent={{'đối': K.glow, 'chiếu': K.glow}} align="left" /></div>
      <Land at={v + 4} style={{left: 960 - 680, top: 290}}>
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
            const res = tw(f, s + 10, 14, E.out);
            return (
              <div key={acc} style={{position: 'relative'}}>
                <div style={{display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 0.9fr', alignItems: 'center', height: 76, padding: '0 18px', marginTop: 8, borderRadius: 14, background: !ok && res > 0.5 ? '#FFF6E5' : '#F6F7F9', ...T, fontSize: 26, color: K.ink, opacity: tw(f, s, 12, E.out), transform: `translateY(${(1 - tw(f, s, 18, E.out)) * 14}px)`}}>
                  <span style={{fontWeight: 700}}>{acc}</span>
                  <span style={{textAlign: 'right'}}>{a}</span>
                  <span style={{textAlign: 'right'}}>{b}</span>
                  <span style={{textAlign: 'right', fontWeight: 800, color: ok ? K.grey : '#A85C00'}}>{d}</span>
                  <span style={{display: 'flex', justifyContent: 'flex-end', perspective: 400}}><span style={{display: 'inline-block', opacity: res, transform: `rotateX(${(1 - res) * 90}deg)`}}>{ok ? <Chip text="Khớp" tone="mint" icon="check" size={22} /> : <Chip text="Lệch" tone="warn" icon="warn" size={22} />}</span></span>
                </div>
                {/* box hugs the right-aligned figure in the "Lệch" column: column right = 18 + 1244 * 4.5 / 5.4, figure ~146 px wide;
                    top 0 (the row's 8 px top margin collapses through this wrapper, so the row starts at 0 here) */}
                {i === 2 && <div style={{...abs, left: 18 + 1244 * (4.5 / 5.4) - 146 - 16, top: -4, width: 146 + 32, height: 84}}><Select w={146 + 32} h={84} at={sel} /></div>}
              </div>
            );
          })}
          <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 18}}><Pop at={sel + 8}><Chip text="4 sai lệch cần kiểm tra" tone="warn" icon="search" size={26} /></Pop></div>
        </Card>
      </Land>
    </AbsoluteFill>
  );
};

// ============ Row 23: 3D calendar; an odometer rolls the days down to the deadline; ktt-12 with a checklist that ticks itself ============
const Odo: React.FC<{value: number; h: number; size: number; color: string}> = ({value, h, size, color}) => {
  const ones = value % 10;
  const tens = Math.floor(value / 10) + clamp01(ones - 9);
  const strip = (pos: number) => (
    <div style={{height: h, overflow: 'hidden', width: size * 0.64, display: 'flex', justifyContent: 'center'}}>
      <div style={{transform: `translateY(${-pos * h}px)`}}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <div key={i} style={{height: h, lineHeight: `${h}px`, textAlign: 'center'}}>{d}</div>)}
      </div>
    </div>
  );
  return <div style={{display: 'flex', gap: size * 0.02, ...T, fontWeight: 700, fontSize: size, color, letterSpacing: 0}}>{strip(tens)}{strip(ones)}</div>;
};
export const V23: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[23].from;
  const days = mix(30, 5, E.out(tw(f, v + 4, 40)));
  const tasks: [string, string, number][] = [['Khóa sổ tháng 11', 'Xong 30/11', v + 44], ['Đối chiếu sao kê', '4/4 tài khoản', v + 54], ['Kê khai GTGT tháng 11', 'Đã lên lịch 19/12', v + 64]];
  return (
    <AbsoluteFill>
      <Bg src="footage/man_calc.mp4" mode="frost" from={90} />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Track text="Theo dõi hạn kê khai và khóa sổ" at={v - 2} size={76} accent={{'hạn': K.brand}} /></div>
      <div style={{...abs, left: 150, top: 250}}><Icon3D n="calendar" s={200} at={v - 4} /></div>
      <div style={{...abs, left: 150, top: 470}}>
        <Pop at={v + 2}>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 18}}>
            <Odo value={days} h={190} size={190} color={K.ink} />
            <div style={{paddingBottom: 34, marginLeft: 10}}><div style={{...T, fontWeight: 700, fontSize: 44, color: K.ink}}>ngày</div><div style={{...T, fontSize: 26, color: K.grey}}>đến hạn kê khai</div></div>
          </div>
          <div style={{...T, fontWeight: 700, fontSize: 34, color: K.brand, marginTop: 8}}>Hạn nộp 21/12/2026</div>
        </Pop>
      </div>
      <div style={{...abs, left: 900, top: 230, width: 900, height: 520, perspective: 1600}}>
        <Pop at={v} y={50}><div style={{transform: 'rotateY(-8deg)', transformOrigin: '100% 50%'}}><Screen src="shots/ktt-12-lam-so.jpg" iw={1440} ih={900} w={900} h={520} views={[[v, 720, 420, 1.05], [r[23].to, 720, 440, 1.12]]} /></div></Pop>
      </div>
      <Pop at={v + 36} y={40} style={{...abs, left: 840, top: 640}}>
        <Card w={640} h={300} pad={30}>
          {tasks.map(([t, d, at], i) => {
            const c = tw(f, at, 14, E.out);
            return (
              <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0', borderTop: i ? `1px solid ${K.line}` : undefined}}>
                <svg width={40} height={40}>
                  <circle cx={20} cy={20} r={17} fill={c > 0.5 ? K.mint : 'none'} stroke={c > 0.5 ? K.mint : 'rgba(17,19,24,0.2)'} strokeWidth={2.5} />
                  <path d="M12 20.5l5 5 11-11" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${c} 1`} />
                </svg>
                <span style={{...T, fontWeight: 600, fontSize: 26, color: K.ink}}>{t}</span>
                <span style={{...T, marginLeft: 'auto', fontSize: 22, color: c > 0.5 ? '#0F8A63' : K.grey, fontWeight: 600}}>{d}</span>
              </div>
            );
          })}
        </Card>
      </Pop>
    </AbsoluteFill>
  );
};

// ============ Row 24: R3 tile -> widget: the 11/2026 row of ktt-13 grows into the monthly report (ktt-14) ============
export const V24: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[24].from;
  const g = tw(f, v + 28, 26, E.smooth);
  const roll = tw(f, v + 66, 10, E.smooth);
  const kpis: [string, string, string][] = [['Doanh thu', '1.542.854.722', '+9 %'], ['Giá vốn hàng bán', '665.651.855', '+4 %'], ['Lợi nhuận trước thuế', '486.214.656', '+24 %']];
  return (
    <AbsoluteFill>
      <Bg src="footage/charts_top.mp4" mode="frost" from={60} />
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Rise text="Kiểm tra trước khi phát hành" at={v} size={80} accent={{'Kiểm': K.brand, 'tra': K.brand}} /></div>
      <Pop at={v - 4} y={50} style={{...abs, left: 960 - 640, top: 250}}>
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
            <div style={{marginTop: 26}}>
              {kpis.map(([k, val, d], i) => (
                <div key={k} style={{display: 'flex', alignItems: 'center', padding: '20px 0', borderTop: `1px solid ${K.line}`, opacity: tw(f, v + 44 + i * 4, 12, E.out), transform: `translateY(${(1 - tw(f, v + 44 + i * 4, 18, E.out)) * 14}px)`}}>
                  <span style={{...T, fontSize: 30, color: K.ink}}>{k}</span>
                  <span style={{...T, marginLeft: 'auto', fontWeight: 800, fontSize: 34, color: K.ink}}>{val} ₫</span>
                  <span style={{marginLeft: 20}}><Chip text={d} tone="mint" size={22} /></span>
                </div>
              ))}
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, ...T, fontSize: 24, color: K.grey, opacity: tw(f, v + 62, 12, E.out)}}>
                <Ico n="user" s={26} c={K.brand} sw={2.2} /> Kế toán trưởng đã kiểm tra · 11/12/2026 01:54
              </div>
            </div>
          </div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// ============ Row 25: R3 cards land and stack (the four circulars from ktt-17); the stack eases back continuously ============
const LAW: [string, string, string, string][] = [
  ['9071/CT-DNL', '26/11/2026', 'Kê khai, nộp thuế TNDN bổ sung tối thiểu nội địa đạt chuẩn', 'Hạn 31/12/2026'],
  ['9199/CT-QLNT', '30/11/2026', 'Công văn 9199/CT-QLNT của Cục Thuế về thuế tài nguyên', '3 việc cần làm'],
  ['9267/CT-QLNT', '01/12/2026', 'Công văn 9267/CT-QLNT của Cục Thuế về hóa đơn điện tử', 'Hóa đơn'],
  ['9273/CT-PC', '02/12/2026', 'V/v trả lời PAKN của độc giả Nguyễn Thị Thanh Huyền', 'Thuế TNCN'],
];
export const V25: React.FC<SP3> = ({r}) => {
  const f = useCurrentFrame();
  const v = r[25].from;
  const ats = LAW.map((_, i) => v + 8 + i * 12);
  return (
    <AbsoluteFill>
      <Bg src="img/desk_papers.jpg" mode="dark" />
      <div style={{...abs, left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center'}}><Cascade text="Cập nhật pháp lý hằng ngày" at={v} size={80} color="#fff" accent={{'hằng': K.glow, 'ngày': K.glow}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 205, display: 'flex', justifyContent: 'center'}}><Sub text="Nhận lần cuối 11/12/2026 00:49 · 5 doanh nghiệp bị ảnh hưởng" at={v + 10} size={28} color={K.greyDark} /></div>
      <div style={{...abs, left: 960 - 560, top: 480, width: 1120, height: 560, perspective: 1600}}>
        {LAW.map(([no, d, t, tag], i) => {
          const push = ats.reduce((s, a, j) => s + (j > i ? tw(f, a + 4, 18, E.smooth) : 0), 0);
          return (
            <Land key={no} at={ats[i]} style={{left: 0, top: push * -40, zIndex: 10 + i}} travel={300} dir={i % 2 ? -1 : 1}>
              <div style={{transform: `scale(${1 - push * 0.05})`, transformOrigin: '50% 0%', filter: `brightness(${1 - push * 0.06})`}}>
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

// ============ Row 26: R1 icon breaks into pixels and resolves as the 3D lock; roles and the activity log (dark) ============
export const V26: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[26].from;
  const brk = v + 18;
  const locked = f >= brk + 6;
  const glow = tw(f, brk + 6, 18, E.out);
  const roles = ['Quản trị công ty', 'Kế toán trưởng', 'Kế toán', 'Chuyên gia CFO'];
  const logs: [string, string, string][] = [['02:38', 'Trần Quang Minh', 'đổi gói của Công ty TNHH Nha khoa An Khang'], ['02:27', 'Robot An Khang', 'thêm sao kê ACB ··4680 vào lô chứng từ'], ['01:54', 'Lê Thu Hà', 'phát hành báo cáo quản trị tháng 11/2026']];
  return (
    <AbsoluteFill>
      <Dark a={f + a0} />
      <div style={{...abs, left: -120, top: 200, width: 640, opacity: 0.16, filter: 'blur(2px)'}}><Img src={staticFile('shots/qt-05-vai-tro.jpg')} style={{width: 640}} /></div>
      <div style={{...abs, right: -120, top: 200, width: 640, opacity: 0.16, filter: 'blur(2px)'}}><Img src={staticFile('shots/ktt-19-nhat-ky.jpg')} style={{width: 640}} /></div>
      <div style={{...abs, left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}><Hero text="Phân quyền • Truy vết thao tác" at={v} size={76} color="#fff" accent={{'•': K.glow}} /></div>
      <div style={{...abs, left: 960 - 90, top: 220, width: 180, height: 180}}>
        <div style={{...abs, inset: -70, borderRadius: 999, background: `radial-gradient(circle, rgba(92,120,240,${0.5 * glow}) 0%, rgba(92,120,240,0) 65%)`}} />
        {!locked ? (
          <div style={{...fill, borderRadius: 44, background: '#22242E', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center', color: '#fff', opacity: tw(f, v + 2, 10, E.out), transform: `scale(${mix(0.85, 1, sp(f, v + 2, SP.soft))})`}}>
            <Ico n="user" s={90} sw={2} />
          </div>
        ) : (
          <div style={{...fill, display: 'grid', placeItems: 'center', opacity: glow, transform: `scale(${mix(0.8, 1, sp(f, brk + 6, SP.soft))})`}}><Img src={staticFile('icon3d/lock.png')} style={{height: 190, objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'}} /></div>
        )}
        <MosaicBox at={brk} w={180} h={180} colors={['#9FB0FF', '#ffffff', '#3B3F66', '#E5484D']} />
      </div>
      <div style={{...abs, left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', gap: 20}}>
        {roles.map((ro, i) => (
          <Pop key={ro} at={brk + 14 + i * 3}>
            <div style={{padding: '12px 26px', borderRadius: 999, border: '2px solid rgba(255,255,255,0.18)', background: 'rgba(22,23,30,0.9)', ...T, fontWeight: 600, fontSize: 28, color: '#fff'}}>{ro}</div>
          </Pop>
        ))}
      </div>
      <div style={{...abs, left: 960 - 620, top: 590, width: 1240}}>
        {logs.map(([t, who, what], i) => {
          const at = v + 56 + i * 14;
          return (
            <div key={t} style={{display: 'flex', gap: 22, alignItems: 'baseline', padding: '18px 26px', marginBottom: 12, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', opacity: tw(f, at, 12, E.out), transform: `translateY(${(1 - tw(f, at, 18, E.out)) * 16}px)`}}>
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
