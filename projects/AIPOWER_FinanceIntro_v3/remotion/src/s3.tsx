// v3.2 scenes: script rows 27-31 (ids 33-37). The problem-5 block (old rows 27-32) left the script in v2.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {abs, Bg, Card, Caret, Cascade, Chip, clamp01, Dark, E, fill, FONT, Hero, Ico, Icon3D, K, Land, Light, LogoMark, M, mix, Pop, Rise, Screen, sp, SP, Sub, Track, tw, typed, vn, Wipe} from './k';
import {SP3, T, Tag} from './s1';

// ============ Row 33: one glowing line runs through the four steps; each lights when the line reaches it (on the VO) ============
const STEPS: [string, string, string, number][] = [['file', 'Chứng từ', '34 file', 40], ['notebook', 'Sổ sách', '55 bút toán', 58], ['chart', 'Báo cáo', '2 báo cáo', 76], ['chat', 'Tư vấn', '1 phiên chuyên sâu', 90]];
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
  const settle = tw(f, end - 26, 22, E.smooth);
  const P: [string, number, number, Record<string, string>][] = [['AI thực hiện', v + 0, v + 52, {AI: K.brand}], ['Kế toán kiểm tra', v + 54, v + 84, {'kiểm': K.brand, 'tra': K.brand}], ['Chuyên gia chịu trách nhiệm', v + 86, end - 26, {'trách': K.brand, 'nhiệm': K.brand}]];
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

// ============ Row 36: R3 wall of all screens (GRID_DRIFT); the logo and the three values on their words ============
const WALL = ['nd-01-tong-quan', 'cs-06-hoi-ai', 'nd-03-dong-tien', 'ktt-07-ct-sao-ke-ai', 'nd-04-von-luu-dong', 'ktt-13-bao-cao-ds', 'cfo-01-tu-van', 'ktt-16-luu-tru', 'cs-08-gui-chung-tu', 'ktt-17-phap-ly', 'nd-07-quyet-dinh', 'ktt-12-lam-so', 'cs-05-bao-cao', 'cfo-02-du-an-tro-chuyen', 'ktt-19-nhat-ky', 'qt-05-vai-tro', 'ktt-05-tai-len', 'cfo-04-du-an-so-lieu', 'ktt-03-ky-thang', 'cfo-05-du-an-bai-viet', 'ktt-14-bao-cao-thang'];
const Screens: React.FC<{a: number; t: number; dim: number}> = ({a, t, dim}) => (
  <>
    <Dark a={a} />
    <div style={{...abs, left: -900 + 594 * M.gridX(clamp01((t - 21) / 52)), top: -700 + 436 * M.gridY(clamp01(t / 25)), display: 'grid', gridTemplateColumns: 'repeat(7, 440px)', gap: 26, transform: 'rotate(-6deg)', opacity: mix(0.9, 0.22, dim)}}>
      {Array.from({length: 42}).map((_, i) => (
        <div key={i} style={{height: 276, borderRadius: 18, overflow: 'hidden', background: '#fff'}}><Img src={staticFile(`shots/${WALL[i % WALL.length]}.jpg`)} style={{width: 440, display: 'block'}} /></div>
      ))}
    </div>
    <div style={{...fill, background: `radial-gradient(70% 60% at 50% 50%, rgba(11,12,16,${0.75 * dim}) 0%, rgba(11,12,16,${0.35 * dim}) 100%)`}} />
  </>
);
export const V36: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[36].from;
  const dim = tw(f, v + 6, 30, E.expo);
  return (
    <AbsoluteFill>
      <Screens a={f + a0} t={f} dim={dim} />
      <div style={{...abs, left: 960 - 400, top: 250, opacity: tw(f, v + 2, 12, E.out)}}><LogoMark w={800} color="#fff" ring={K.dark} words={tw(f, v + 6, 20, E.out)} /></div>
      <>
          {/* script change request (21/12): the key message, then the three values on their words (measured pauses) */}
          <div style={{...abs, left: 0, right: 0, top: 392, display: 'flex', justifyContent: 'center'}}><Sub text="Kiến tạo niềm tin tài chính" at={v + 10} size={34} color={K.glow} /></div>
          {([['Kiểm soát rủi ro', 37, 71], ['Làm chủ tài chính', 71, 106], ['Tự tin tăng trưởng', 106, 9999]] as const).map(([t, at, next], i) => (
            <div key={t} style={{...abs, left: 0, right: 0, top: 470 + i * 104, display: 'flex', justifyContent: 'center', opacity: mix(1, 0.55, tw(f, v + next, 14, E.smooth))}}>
              <Hero text={t} at={v + at} size={78} color="#fff" />
            </div>
          ))}
      </>
    </AbsoluteFill>
  );
};

// ============ Rows 27 + 37 (the user moved the client logos to the end): the camera starts close on the first logos and pulls back
// while the wall lights up tile by tile; the two service groups step forward on the VO's words. Then the whole wall sinks to the
// lower half, the light goes down, and the logo and CTA button (R1 start button) land above it; the logos stay to the last frame ============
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
export const V27: React.FC<SP3> = ({r, a0}) => {
  const f = useCurrentFrame();
  const v = r[27].from;
  const cam = tw(f, v, 78, E.smooth);
  const g0 = v + 101; // "từ kế toán thuế"
  const g1 = v + 125; // "đến quản trị tài chính chuyên sâu"
  const all = v + 160;
  const on = [tw(f, g0, 14, E.smooth) * (1 - tw(f, g1, 14, E.smooth)), tw(f, g1, 14, E.smooth) * (1 - tw(f, all, 16, E.smooth))];
  const v37 = r[37].from;
  const end = r[37].to;
  const cta = tw(f, v37 - 6, 28, E.smooth);
  const click = v37 + 70;
  const BY = 330; // CTA button top
  const drain = cta > 0 ? `linear-gradient(180deg, transparent ${mix(-40, 100, cta)}%, #000 ${mix(0, 140, cta)}%)` : undefined;
  // the title dips while its ground changes, and comes back in white
  const title = cta < 0.5 ? 1 - clamp01(cta / 0.3) : clamp01((cta - 0.72) / 0.28);
  const fadeOut = tw(f, end - 16, 16, E.exit);
  return (
    <AbsoluteFill>
      {cta > 0 && <Screens a={f + a0} t={999} dim={1} />}
      {/* the light drains out of the frame from the top down (a plain dissolve went grey half way) */}
      {cta < 1 && <div style={{...fill, WebkitMaskImage: drain, maskImage: drain}}>
      <Bg src="footage/meeting_top.mp4" mode="frost" />
      <div style={{...fill, background: 'radial-gradient(75% 70% at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(228,237,255,0.82) 60%, rgba(186,205,250,0.78) 100%)'}} />
      </div>}
      <div style={{...fill, transform: `translateY(${470 * cta}px) scale(${mix(1, 0.58, cta)})`, transformOrigin: '960px 74px'}}>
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
      <div style={{...abs, left: 0, right: 0, top: 74, display: 'flex', justifyContent: 'center', opacity: title}}><Wipe text="Được tin tưởng bởi các doanh nghiệp" at={v + 6} size={76} color={cta < 0.5 ? K.ink : '#fff'} accent={{'tin': cta < 0.5 ? K.brand : K.glow, 'tưởng': cta < 0.5 ? K.brand : K.glow}} /></div>
      {([['Kế toán thuế', 'book', 614, g0], ['Quản trị tài chính chuyên sâu', 'pie', 1462, g1]] as const).map(([l, ic, x, at], i) => (
        <div key={l} style={{...abs, left: x - 400, width: 800, top: 918, display: 'flex', justifyContent: 'center', opacity: 1 - clamp01(cta * 2.5)}}>
          <Pop at={at}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px 14px 22px', borderRadius: 999, background: K.brand, color: '#fff', boxShadow: `0 20px 40px -20px rgba(37,63,158,${0.5 + 0.3 * on[i]})`, ...T, fontWeight: 700, fontSize: 32}}><Ico n={ic} s={34} sw={2.2} />{l}</div>
          </Pop>
        </div>
      ))}
      </div>
      {cta > 0 && (
        <>
          <div style={{...abs, left: 960 - 400, top: 104 + (1 - cta) * -40, opacity: tw(f, v37 + 4, 14, E.out)}}><LogoMark w={800} color="#fff" ring={K.dark} words={tw(f, v37 + 8, 20, E.out)} /></div>
          <div style={{...abs, left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center'}}><Sub text="Kiến tạo niềm tin tài chính" at={v37 + 14} size={34} color={K.glow} /></div>
          <div style={{...abs, left: 960 - 380, top: BY, width: 760, height: 130, borderRadius: 999, background: 'linear-gradient(90deg, #2A3FA8, #5C78F0 50%, #9FB0FF)', boxShadow: `0 0 ${60 + 30 * Math.sin((f - v37) / 9)}px rgba(92,120,240,0.55)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
            opacity: tw(f, v37 + 20, 12, E.out), transform: `translateY(${(1 - sp(f, v37 + 20, SP.cardLand)) * 120}px) scale(${1 - 0.05 * Math.sin(Math.PI * clamp01((f - click) / 9))})`}}>
            <Ico n="send" s={44} c="#fff" sw={2.4} />
            <span style={{...T, fontWeight: 700, fontSize: 48, color: '#fff'}}>Đăng ký tư vấn ngay</span>
          </div>
          {[0, 1].map((i) => {
            const k = tw(f, click + i * 7, 36, E.expo);
            return k > 0 && k < 1 ? <div key={i} style={{...abs, left: 960 - 380 - 200 * k, top: BY - 60 * k, width: 760 + 400 * k, height: 130 + 120 * k, borderRadius: 999, border: '3px solid rgba(159,176,255,0.8)', opacity: 1 - k}} /> : null;
          })}
          <svg width="46" height="54" viewBox="0 0 22 26" style={{...abs, left: mix(1520, 1256, E.out(clamp01((f - click + 26) / 24))), top: mix(BY + 420, BY + 80, M.gridY(clamp01((f - click + 26) / 24))), opacity: tw(f, click - 28, 8), filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.4))'}}>
            <path d="M3 2 L3 21 L8 16.5 L11.5 24 L14.5 22.6 L11 15.4 L18 15.4 Z" fill="#fff" stroke={K.ink} strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
        </>
      )}
      <div style={{...fill, background: K.dark, opacity: fadeOut}} />
    </AbsoluteFill>
  );
};

export {Rise};
