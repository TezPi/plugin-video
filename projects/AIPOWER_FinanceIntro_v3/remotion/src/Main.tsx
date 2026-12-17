// v3 film: scenes on the VO timeline. Joins are cuts on the VO (R3 cuts between light and dark beats), the problem
// player cards push in at their end, and the R2 sparkle sweeps across the cut wherever AI enters.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';

// DS-3 camera Z drift: a slow push across every scene (0.4 %/s, as in v2), so a settled widget never sits frozen while the VO finishes.
const Drift: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: `scale(${1 + useCurrentFrame() * 0.004 / 30})`}}>{children}</AbsoluteFill>;
import timeline from './timeline.json';
import {K, SparkleWipe} from './k';
import {Problem, Row, SP3, V01, V02, V04, V06, V08, V09, V11, V13, V14} from './s1';
import {ErrorReport, V16, V17, V18, V19, V20, V22, V23, V24, V25, V26} from './s2';
import {V28, V29, V30, V31, V32, V33, V34, V35, V36} from './s3';

const R = timeline.rows as unknown as Record<number, Row>;
const P = (n: number, row: number, title: string, src: string | undefined, caption: string): React.FC<SP3> => (p) => (
  <Problem {...p} n={n} row={row} title={title} src={src} caption={caption} body={src ? undefined : <ErrorReport at={p.r[row].from + 30} />} />
);

// [rows, component, lead frames (content starts before the VO by this much)]
const SCENES: [number[], React.FC<SP3>, number][] = [
  [[1], V01, 0], [[2, 3], V02, 0], [[4], V04, 8],
  [[5], P(1, 5, 'Báo cáo khó hiểu', 'footage/laptop_calc.mp4', 'Báo cáo toàn số, đọc xong vẫn không biết phải làm gì.'), 0],
  [[6, 7], V06, 0], [[8], V08, 0], [[9], V09, 6],
  [[10], P(2, 10, 'Có lợi nhuận – thiếu dòng tiền', 'footage/paper_charts.mp4', 'Sổ sách báo lãi, nhưng tài khoản lại không có tiền.'), 0],
  [[11, 12], V11, 0], [[13], V13, 0], [[14], V14, 0],
  [[15], P(3, 15, 'Chứng từ phân tán – thiếu minh bạch', 'footage/binders.mp4', 'Chứng từ thất lạc, không biết kế toán đã làm tới đâu.'), 0],
  [[16], V16, 0], [[17], V17, 0], [[18], V18, 6], [[19], V19, 0], [[20], V20, 0],
  [[21], P(4, 21, 'Rủi ro thuế, sai số và bảo mật', undefined, ''), 0],
  [[22], V22, 0], [[23], V23, 0], [[24], V24, 0], [[25], V25, 0], [[26], V26, 0],
  [[27], P(5, 27, 'Thiếu nguồn lực quản trị tài chính', 'footage/meeting_top.mp4', 'Cần một giám đốc tài chính nhưng chưa đủ nguồn lực.'), 0],
  [[28], V28, 0], [[29], V29, 0], [[30], V30, 6], [[31], V31, 0], [[32], V32, 0],
  [[33], V33, 0], [[34], V34, 0], [[35], V35, 0], [[36, 37], V36, 0],
];
const SPARK_AT = [R[4].from, R[9].from, R[18].from, R[30].from];

// sound: weight only where something lands; the R1 counters tick, the R3 cards land soft, the AI sweeps whoosh
type Cue = [number, string, number];
const r = (n: number) => R[n].from;
const CUES: Cue[] = [
  [r(1) + 50, 'sfx_hit_low', 0.45],
  [r(2) + 1, 'sfx_pop_a', 0.4], [r(2) + 32, 'sfx_pop_b', 0.4], [r(2) + 83, 'sfx_pop_c', 0.4], [r(3) + 2, 'sfx_digital_impact', 0.4], [r(3) + 8, 'sfx_data', 0.25],
  [r(4) - 10, 'sfx_swoosh', 0.45], [r(4) + 8, 'sfx_boom_logo', 0.5], [r(4) + 63, 'sfx_click_a', 0.4], [r(4) + 77, 'sfx_click_b', 0.4], [r(4) + 107, 'sfx_tick', 0.4],
  ...[5, 10, 15, 21, 27].flatMap((n): Cue[] => [[r(n) + 6, 'sfx_whoosh_b', 0.4], [r(n) + 14, 'sfx_impact_soft', 0.45], [R[n].to - 14, 'sfx_swish_fast', 0.35]]),
  [r(6) + 4, 'sfx_sweep', 0.3], [r(6) + 48, 'sfx_data', 0.25], [r(7) + 4, 'sfx_pop_a', 0.35], [r(7) + 40, 'sfx_pop_b', 0.35], [r(7) + 92, 'sfx_pop_c', 0.35],
  [r(8), 'sfx_impact_soft', 0.4], [r(9) - 10, 'sfx_swoosh', 0.4], [r(9), 'sfx_type', 0.3], [r(9) + 90, 'sfx_select', 0.35],
  [r(11) + 4, 'sfx_sweep', 0.3], [r(11) + 40, 'sfx_data', 0.25], [r(11) + 52, 'sfx_flash', 0.25], [r(12) + 66, 'sfx_select', 0.35], [r(12) + 76, 'sfx_confirm', 0.3],
  [r(13) + 6, 'sfx_pop_a', 0.35], [r(13) + 40, 'sfx_pop_b', 0.35], [r(13) + 52, 'sfx_pop_c', 0.35], [r(13) + 76, 'sfx_data', 0.25], [r(14) + 4, 'sfx_impact_soft', 0.35],
  [r(16) + 34, 'sfx_click_a', 0.5], [r(16) + 38, 'sfx_swish_fast', 0.35], [r(16) + 60, 'sfx_data', 0.25], [r(17) + 2, 'sfx_sweep', 0.3], [r(17) + 50, 'sfx_swish_fast', 0.35],
  [r(18) - 10, 'sfx_swoosh', 0.4], [r(18) + 74, 'sfx_select', 0.35], [r(18) + 86, 'sfx_confirm', 0.3], [r(19), 'sfx_sweep', 0.3], [r(19) + 64, 'sfx_whoosh_a', 0.3],
  [r(20) + 6, 'sfx_pop_a', 0.35], [r(20) + 40, 'sfx_pop_b', 0.35], [r(20) + 54, 'sfx_pop_c', 0.35], [r(20) + 78, 'sfx_data', 0.25],
  [r(21) + 40, 'sfx_alert', 0.25], [r(22) + 6, 'sfx_impact_soft', 0.35], [r(22) + 62, 'sfx_select', 0.35], [r(23) + 4, 'sfx_impact_soft', 0.35], [r(23) + 66, 'sfx_confirm', 0.3],
  [r(24) + 30, 'sfx_swish_fast', 0.3], [r(24) + 66, 'sfx_confirm', 0.3], [r(25) + 10, 'sfx_pop_a', 0.3], [r(25) + 22, 'sfx_pop_b', 0.3], [r(25) + 34, 'sfx_pop_c', 0.3], [r(25) + 46, 'sfx_pop_a', 0.3],
  [r(26) + 18, 'sfx_digital_impact', 0.45], [r(26) + 24, 'sfx_confirm', 0.3], [r(26) + 56, 'sfx_type', 0.2],
  [r(28) + 8, 'sfx_pop_a', 0.35], [r(28) + 44, 'sfx_pop_b', 0.35], [r(28) + 70, 'sfx_impact_soft', 0.35], [r(29) + 2, 'sfx_type', 0.25], [r(30) - 10, 'sfx_swoosh', 0.4],
  [r(31) + 64, 'sfx_select', 0.35], [r(31) + 84, 'sfx_chime', 0.3], [r(32) + 6, 'sfx_pop_a', 0.3], [r(32) + 26, 'sfx_pop_b', 0.3], [r(32) + 32, 'sfx_pop_c', 0.3], [r(32) + 38, 'sfx_pop_a', 0.3],
  [r(33) + 40, 'sfx_pop_a', 0.35], [r(33) + 66, 'sfx_pop_b', 0.35], [r(33) + 84, 'sfx_pop_c', 0.35], [r(33) + 100, 'sfx_pop_a', 0.35], [r(33) + 112, 'sfx_data', 0.25],
  [r(34), 'sfx_whoosh_a', 0.25], [r(34) + 60, 'sfx_whoosh_a', 0.25], [r(34) + 96, 'sfx_whoosh_a', 0.25], [r(35) + 4, 'sfx_impact_soft', 0.35],
  [r(36), 'sfx_riser_short', 0.3], [r(36) + 8, 'sfx_boom_logo', 0.45], [r(37) + 20, 'sfx_impact_soft', 0.4], [r(37) + 70, 'sfx_click_b', 0.5], [r(37) + 74, 'sfx_chime', 0.35],
];

export const Main: React.FC = () => {
  const total = timeline.durationInFrames;
  return (
    <AbsoluteFill style={{background: K.dark}}>
      {SCENES.map(([rows, C, lead], i) => {
        const first = R[rows[0]];
        const last = R[rows[rows.length - 1]];
        const from = i === 0 ? 0 : first.from - lead;
        const to = i === SCENES.length - 1 ? total : R[SCENES[i + 1][0][0]].from - SCENES[i + 1][2];
        const loc0: Record<number, Row> = {};
        for (const [k, v] of Object.entries(R)) loc0[Number(k)] = {from: v.from - from, to: v.to - from, speechEnd: v.speechEnd - from, pauses: v.pauses.map(([a, b]) => [a - from, b - from])};
        const loc = {...loc0, [rows[0]]: {...loc0[rows[0]], from: loc0[rows[0]].from - lead}, [rows[rows.length - 1]]: {...loc0[rows[rows.length - 1]], to: to - from}};
        void last;
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} name={`R${rows.join('-')}`}>
            <Drift><C r={loc} r0={loc0} a0={from} dur={to - from} /></Drift>
          </Sequence>
        );
      })}
      {SPARK_AT.map((at) => <SparkleWipe key={at} at={at - 4} />)}
      {timeline.clips.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.dur} name={`VO ${c.id}`}>
          <Audio src={staticFile(c.file)} />
        </Sequence>
      ))}
      {CUES.map(([at, name, vol], i) => (
        <Sequence key={`c${i}`} from={Math.max(0, at)} durationInFrames={Math.min(total - Math.max(0, at), name === 'sfx_type' ? 60 : 150)} name={name}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={(f) => (name === 'sfx_type' ? vol * interpolate(f, [45, 60], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : vol)} />
        </Sequence>
      ))}
      <Audio src={staticFile('sfx/bed_ambient.wav')} loop volume={(f) => 0.3 * interpolate(f, [0, 30, total - 60, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
