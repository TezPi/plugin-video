// Data widgets: plausible demo figures, kept consistent with the product screens shown beside them
// (nd-03 cash forecast, nd-04 working capital, ktt-07 BIDV statement). Values never overshoot (critically damped / monotone).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {abs, C, cum, E, FONT, mix, sp, SPR, tw} from './kit';
import {Check, Dot, GlyphName} from './shapes';

// Vietnamese number format: dot thousands, comma decimals.
export const vn = (n: number, dec = 0) => {
  const [i, d] = Math.abs(n).toFixed(dec).split('.');
  const s = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (n < 0 ? '−' : '') + (d ? `${s},${d}` : s);
};
const T: React.CSSProperties = {fontFamily: FONT, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'};

// ---------- Row 12: weekly cash forecast (Thận trọng line of nd-03) ----------
const WEEKS: [string, string, number][] = [['Tuần 1', '01–07/12', 4.24], ['Tuần 2', '08–14/12', 4.04], ['Tuần 3', '15–21/12', 4.31], ['Tuần 4', '22–28/12', 4.38], ['Tuần 5', '29/12–04/01', 4.39]];
const KEEP = 2.29;
const MAXV = 5;
export const CashWeeks: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const BW = 250;
  const starts = cum('cw', WEEKS.length).map((s, i) => at + 12 + i * 5 + s);
  return (
    <div style={{width: 620, padding: '24px 28px 22px', borderRadius: 28, background: '#fff', boxShadow: '0 30px 70px -30px rgba(16,28,90,0.45)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <Dot name="calendar" color={C.navy} size={46} />
        <div style={{...T, fontWeight: 800, fontSize: 27, color: C.text}}>Dự báo tiền cuối tuần</div>
        <div style={{marginLeft: 'auto', ...T, fontWeight: 700, fontSize: 16, color: C.navy, background: C.tint, padding: '6px 14px', borderRadius: 999}}>Thận trọng</div>
      </div>
      <div style={{...T, fontSize: 16, color: C.sub, margin: '8px 0 12px 60px'}}>Đơn vị: tỷ đồng</div>
      {WEEKS.map(([w, d, val], i) => {
        const s = starts[i];
        const o = tw(f, s, 8, E.expo);
        const g = tw(f, s + 2, 18, E.punchy);
        const low = i === 1;
        return (
          <div key={w} style={{display: 'flex', alignItems: 'center', height: 54, borderTop: '1px solid rgba(37,63,158,0.08)', opacity: o, transform: `translateY(${(1 - o) * 14}px)`}}>
            <div style={{width: 118}}>
              <div style={{...T, fontWeight: 700, fontSize: 19, color: C.text}}>{w}</div>
              <div style={{...T, fontSize: 14, color: C.sub}}>{d}</div>
            </div>
            <div style={{position: 'relative', width: BW, height: 30}}>
              <div style={{...abs, left: 0, top: 9, width: BW, height: 12, borderRadius: 6, background: 'rgba(37,63,158,0.08)'}} />
              <div style={{...abs, left: 0, top: 9, height: 12, borderRadius: 6, width: (val / MAXV) * BW * g, background: low ? `linear-gradient(90deg, ${C.navy}, ${C.cyan})` : `linear-gradient(90deg, ${C.navy}, ${C.blue})`}} />
              <div style={{...abs, left: (KEEP / MAXV) * BW - 1, top: 0, width: 0, height: 30, borderLeft: `2px dashed ${C.cyan}`}} />
            </div>
            <div style={{width: 120, textAlign: 'right', ...T, fontWeight: 800, fontSize: 22, color: C.text}}>
              {vn(val * g, 2)}<span style={{fontWeight: 600, fontSize: 15, color: C.sub}}> tỷ</span>
            </div>
            <div style={{marginLeft: 'auto', transform: `scale(${tw(f, s + 12, 8, E.expo)})`}}><Check p={tw(f, s + 12, 12, E.punchy)} size={34} color="#fff" disc={C.blue} sw={6} /></div>
          </div>
        );
      })}
      <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, ...T, fontSize: 15, color: C.sub, opacity: tw(f, starts[4] + 10, 10)}}>
        <div style={{width: 22, borderTop: `2px dashed ${C.cyan}`}} />
        Mức nên giữ {vn(KEEP, 2)} tỷ
        <span style={{marginLeft: 'auto'}}>Thấp nhất: tuần 2 · {vn(4.04, 2)} tỷ</span>
      </div>
    </div>
  );
};

// ---------- Row 13: capital held in stock and receivables (sums match nd-04) ----------
type Held = {title: string; icon: GlyphName; total: number; note: string; rows: [string, number][]};
export const HELD: Held[] = [
  {title: 'Hàng tồn kho', icon: 'layers', total: 1.16, note: 'Đủ dùng 4,5 tháng', rows: [['Vật tư nha khoa', 520], ['Implant, mắc cài', 410], ['Thuốc, tiêu hao', 230]]},
  {title: 'Công nợ', icon: 'doc', total: 1.98, note: 'Ứng trước 1,80 · khách nợ 0,18', rows: [['Ứng trước thiết bị', 780], ['Ứng trước phần mềm', 600], ['Ứng trước vật tư', 420], ['Khách còn nợ', 180]]},
];
export const HeldCard: React.FC<{h: Held; at: number; lockAt: number; tilt: number}> = ({h, at, lockAt, tilt}) => {
  const f = useCurrentFrame();
  const k = sp(f, at, SPR.card);
  const lock = tw(f, lockAt, 16, E.punchy);
  const max = Math.max(...h.rows.map((r) => r[1]));
  const cnt = tw(f, at + 6, 24, E.expo);
  return (
    <div style={{width: 300, height: 420, borderRadius: 30, background: '#fff', boxShadow: '0 30px 70px -30px rgba(16,28,90,0.4)', padding: '22px 22px', boxSizing: 'border-box', position: 'relative',
      transform: `translateY(${(1 - k) * 80}px) rotate(${(1 - k) * tilt}deg)`, opacity: tw(f, at, 6)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <Dot name={h.icon} color={C.navy} size={46} />
        <div style={{...T, fontWeight: 800, fontSize: 25, color: C.text}}>{h.title}</div>
      </div>
      <div style={{...T, marginTop: 14, fontWeight: 800, fontSize: 50, lineHeight: 1.1, color: C.navy}}>
        {vn(h.total * cnt, 2)}<span style={{fontSize: 22, fontWeight: 700, color: C.sub}}> tỷ</span>
      </div>
      <div style={{...T, fontSize: 15, color: C.sub, marginTop: 2}}>{h.note}</div>
      <div style={{position: 'relative', marginTop: 14, padding: '10px 12px 4px', borderRadius: 18, border: `3px dashed ${lock > 0.02 ? C.cyan : 'transparent'}`, background: `rgba(30,200,242,${0.06 * lock})`}}>
        {h.rows.map(([name, amt], i) => {
          const s = at + 14 + i * 4;
          const g = tw(f, s, 18, E.punchy);
          return (
            <div key={name} style={{marginBottom: 8, opacity: tw(f, s, 8)}}>
              <div style={{display: 'flex', ...T, fontSize: 15, color: C.text}}>
                <span>{name}</span>
                <span style={{marginLeft: 'auto', fontWeight: 800}}>{vn(Math.round(amt * g))} tr</span>
              </div>
              <div style={{height: 6, marginTop: 4, borderRadius: 3, background: 'rgba(37,63,158,0.08)'}}>
                <div style={{height: 6, borderRadius: 3, width: `${(amt / max) * 100 * g}%`, background: `linear-gradient(90deg, ${C.navy}, ${C.blue})`}} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{...abs, right: -14, top: -14, opacity: lock, transform: `scale(${mix(1.6, 1, lock)})`}}><Dot name="lock" color={C.cyan} size={44} /></div>
    </div>
  );
};

// ---------- Row 22: books vs bank statement (rows of the ktt-07 BIDV statement) ----------
const TX: {d: string; book: string; bank: string; a: number; booked?: number}[] = [
  {d: '01/12', book: 'Phí ngân hàng', bank: 'PHI QL TK', a: 22000},
  {d: '01/12', book: 'Thu Đỗ Anh Hạnh', bank: 'DO ANH HANH CK', a: 1296000},
  {d: '01/12', book: 'Thu Trần M. Khoa', bank: 'TRAN M KHOA CK', a: 2700000},
  {d: '01/12', book: 'Chi ĐL Nam Á', bank: 'DIEN LANH NAM A', a: 4860000},
  {d: '02/12', book: 'Thu Lê Hữu An', bank: 'LE HUU AN CK', a: 9720000, booked: 9270000},
  {d: '02/12', book: 'Thu Phạm T. Trang', bank: 'PHAM T TRANG CK', a: 3780000},
];
export const Reconcile: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const zip = tw(f, at + 6, 26, E.snappy);
  const rowAt = cum('rc', TX.length).map((s, i) => at + 2 + i * 3 + s);
  const matchAt = (i: number) => at + 40 + i * 5;
  const flagAt = matchAt(4);
  const COLW = 330;
  const RH = 50;
  const col = (side: 0 | 1) => (
    <div style={{...abs, left: side ? mix(COLW + 70, COLW + 34, zip) : mix(-36, 0, zip), top: 0, width: COLW}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 44, opacity: tw(f, at, 8)}}>
        <Dot name={side ? 'bars' : 'book'} color={C.navy} size={34} />
        <div style={{...T, fontWeight: 800, fontSize: 20, color: C.text}}>{side ? 'Sao kê BIDV' : 'Sổ kế toán'}</div>
      </div>
      {TX.map((t, i) => {
        const bad = t.booked !== undefined;
        const m = tw(f, matchAt(i), 8, E.expo);
        const shake = bad && f >= flagAt ? Math.sin((f - flagAt) * 1.4) * 5 * Math.exp(-(f - flagAt) / 6) : 0;
        const amt = side === 0 && bad ? t.booked! : t.a;
        const bg = m > 0.5 ? (bad ? 'rgba(30,200,242,0.14)' : 'rgba(47,91,234,0.07)') : '#fff';
        const bd = m > 0.5 ? (bad ? C.cyan : 'rgba(47,91,234,0.35)') : 'rgba(37,63,158,0.12)';
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, height: RH - 8, marginBottom: 8, padding: '0 12px', borderRadius: 12, background: bg, border: `2px solid ${bd}`, boxShadow: '0 8px 18px -14px rgba(16,28,90,0.4)',
            opacity: tw(f, rowAt[i], 8), transform: `translate(${shake}px, ${(1 - tw(f, rowAt[i], 10, E.expo)) * 12}px)`}}>
            <div style={{...T, fontSize: 13, color: C.sub, width: 36}}>{t.d}</div>
            <div style={{...T, fontSize: side ? 14 : 15, fontWeight: side ? 600 : 500, letterSpacing: side ? '0.02em' : 0, color: C.text, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis'}}>{side ? t.bank : t.book}</div>
            <div style={{...T, fontSize: 15, fontWeight: 800, color: bad && m > 0.5 ? C.navy : C.text, background: bad && m > 0.5 ? 'rgba(30,200,242,0.28)' : 'transparent', padding: '2px 6px', borderRadius: 6}}>{vn(amt)}</div>
          </div>
        );
      })}
    </div>
  );
  return (
    <div style={{position: 'relative', width: COLW * 2 + 34, height: 44 + TX.length * RH + 70}}>
      {col(0)}
      {col(1)}
      {/* gutter marks between the two columns, one per matched row */}
      {TX.map((t, i) => {
        const bad = t.booked !== undefined;
        const m = tw(f, matchAt(i), 10, E.expo);
        return (
          <div key={i} style={{...abs, left: COLW + 17 - 14, top: 44 + i * RH + (RH - 8) / 2 - 14, width: 28, height: 28, opacity: m, transform: `scale(${mix(0.4, 1, sp(f, matchAt(i), SPR.snappy))})`}}>
            {bad ? <Dot name="warn" color={C.cyan} size={28} /> : <Check p={m} size={28} color="#fff" disc={C.blue} sw={7} />}
          </div>
        );
      })}
      <div style={{...abs, left: 0, top: 44 + TX.length * RH + 14, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px 10px 12px', borderRadius: 999, background: '#fff', border: `2px solid ${C.cyan}`, boxShadow: '0 16px 30px -18px rgba(16,28,90,0.45)',
        opacity: tw(f, flagAt + 10, 8), transform: `translateY(${(1 - sp(f, flagAt + 10, SPR.card)) * 20}px)`}}>
        <Dot name="warn" color={C.cyan} size={34} />
        <div style={{...T, fontSize: 19, color: C.text}}>Lệch <b>{vn(450000)} ₫</b> · Lê Hữu An 02/12 · cần kiểm tra</div>
      </div>
    </div>
  );
};

// ---------- Problem 04 error sheet lines ----------
export const ERR_LINES = ['TK 131 · lệch 11.126.569 ₫', 'HĐ 0000431 · chưa khớp sao kê', 'Tờ khai GTGT T11 · hạn 20/12', 'Phiếu chi PC0245 · thiếu chứng từ'];

// ---------- Problem 03 scattered documents ----------
export const DOCS: [string, string][] = [['HĐ GTGT', '12.960.000'], ['Sao kê', 'BIDV · T11'], ['Phiếu chi', '4.860.000'], ['Hợp đồng', 'Labo B'], ['Phiếu thu', '2.700.000'], ['Bảng lương', 'T11/2026'], ['HĐ 0000431', '—']];

// ---------- Row 20 stages ----------
export const STAGES: [string, string][] = [['Nhận chứng từ', '03/12'], ['Hạch toán', '08/12'], ['Đối chiếu', '12/12'], ['Lập báo cáo', '15/12']];
