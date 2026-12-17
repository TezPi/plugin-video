// The film: scenes placed on the VO timeline, transitions drawn by the incoming scene, global overlays, audio.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import timeline from './timeline.json';
import {ACCENT, C, E, mix, tw} from './kit';
import {BladeEdge, bladeClip, Flash, irisClip, Mosaic, sparkleClip} from './shapes';
import {MotifDigits, MotifDrain, ProblemCard, Row, S01, S02, S04, S06, S08, S09, S11, S13, S14, SP} from './scenes1';
import {MotifErrors, MotifScatter, S16, S17, S18, S19, S20, S22, S23, S24, S25, S26} from './scenes2';
import {MotifOrg, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37} from './scenes3';

const R = timeline.rows as unknown as Record<number, Row>;
type Tr = {type: 'cut' | 'blade' | 'iris' | 'sparkle' | 'sheet' | 'card'; color?: string; cx?: number; cy?: number};
const LEAD: Record<Tr['type'], number> = {cut: 0, blade: 10, iris: 8, sparkle: 10, sheet: 6, card: 6};
const DUR: Record<Tr['type'], number> = {cut: 1, blade: 20, iris: 20, sparkle: 22, sheet: 18, card: 18};

const P = (n: number, row: number, lines: string[], footage: string | undefined, motif: (r: Record<number, Row>) => React.ReactNode): React.FC<SP> => (p) => (
  <ProblemCard {...p} n={n} row={row} lines={lines} footage={footage} motif={motif(p.r0)} />
);

const SCENES: {rows: number[]; C: React.FC<SP>; tr: Tr}[] = [
  {rows: [1], C: S01, tr: {type: 'cut'}},
  {rows: [2, 3], C: S02, tr: {type: 'cut'}},
  {rows: [4], C: S04, tr: {type: 'sparkle'}},
  {rows: [5], C: P(1, 5, ['BÁO CÁO', 'KHÓ HIỂU'], 'footage/laptop_calc.mp4', (r) => <MotifDigits at={r[5].from + 10} />), tr: {type: 'blade', color: ACCENT[1]}},
  {rows: [6, 7], C: S06, tr: {type: 'iris', cx: 300, cy: 450}},
  {rows: [8], C: S08, tr: {type: 'cut'}},
  {rows: [9], C: S09, tr: {type: 'cut'}},
  {rows: [10], C: P(2, 10, ['CÓ LỢI NHUẬN –', 'THIẾU DÒNG TIỀN'], 'footage/paper_charts.mp4', (r) => <MotifDrain at={r[10].from + 6} okAt={r[10].from + 40} noAt={r[10].from + 70} />), tr: {type: 'blade', color: ACCENT[2]}},
  {rows: [11, 12], C: S11, tr: {type: 'sheet'}},
  {rows: [13], C: S13, tr: {type: 'cut'}},
  {rows: [14], C: S14, tr: {type: 'cut'}},
  {rows: [15], C: P(3, 15, ['CHỨNG TỪ PHÂN TÁN –', 'THIẾU MINH BẠCH'], 'footage/binders.mp4', (r) => <MotifScatter at={r[15].from + 8} />), tr: {type: 'blade', color: ACCENT[3]}},
  {rows: [16], C: S16, tr: {type: 'card'}},
  {rows: [17], C: S17, tr: {type: 'cut'}},
  {rows: [18], C: S18, tr: {type: 'sparkle', cx: 760, cy: 140}},
  {rows: [19], C: S19, tr: {type: 'cut'}},
  {rows: [20], C: S20, tr: {type: 'cut'}},
  {rows: [21], C: P(4, 21, ['RỦI RO THUẾ, SAI SỐ', 'VÀ BẢO MẬT'], undefined, (r) => <MotifErrors at={r[21].from + 4} times={[r[21].from + 30, r[21].from + 62, r[21].from + 84]} />), tr: {type: 'blade', color: ACCENT[4]}},
  {rows: [22], C: S22, tr: {type: 'cut'}}, // the mosaic overlay covers this cut
  {rows: [23], C: S23, tr: {type: 'cut'}},
  {rows: [24], C: S24, tr: {type: 'cut'}},
  {rows: [25], C: S25, tr: {type: 'cut'}},
  {rows: [26], C: S26, tr: {type: 'cut'}},
  {rows: [27], C: P(5, 27, ['THIẾU NGUỒN LỰC', 'QUẢN TRỊ TÀI CHÍNH'], 'footage/meeting_top.mp4', (r) => <MotifOrg at={r[27].from + 8} seatAt={r[27].from + 40} />), tr: {type: 'blade', color: ACCENT[5]}},
  {rows: [28], C: S28, tr: {type: 'iris', cx: 900, cy: 560}},
  {rows: [29], C: S29, tr: {type: 'cut'}},
  {rows: [30], C: S30, tr: {type: 'sparkle', cx: 200, cy: 230}},
  {rows: [31], C: S31, tr: {type: 'cut'}},
  {rows: [32], C: S32, tr: {type: 'cut'}},
  {rows: [33], C: S33, tr: {type: 'sheet'}},
  {rows: [34], C: S34, tr: {type: 'cut'}},
  {rows: [35], C: S35, tr: {type: 'cut'}},
  {rows: [36], C: S36, tr: {type: 'iris', cx: 1532, cy: 327}},
  {rows: [37], C: S37, tr: {type: 'cut'}},
];

const Enter: React.FC<{tr: Tr; children: React.ReactNode}> = ({tr, children}) => {
  const f = useCurrentFrame();
  const d = DUR[tr.type];
  if (tr.type === 'cut' || f >= d + 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  if (tr.type === 'blade') {
    const k = tw(f, 0, d, E.heavy);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{clipPath: bladeClip(k)}}>{children}</AbsoluteFill>
        <BladeEdge k={k} color={tr.color ?? C.cyan} />
      </AbsoluteFill>
    );
  }
  if (tr.type === 'iris') {
    const k = tw(f, 0, d, E.punchy);
    return <AbsoluteFill style={{clipPath: irisClip(k, tr.cx ?? 960, tr.cy ?? 540)}}>{children}</AbsoluteFill>;
  }
  if (tr.type === 'sparkle') {
    const k = tw(f, 0, d, E.punchy);
    return <AbsoluteFill style={{clipPath: sparkleClip(k, tr.cx ?? 960, tr.cy ?? 540)}}>{children}</AbsoluteFill>;
  }
  if (tr.type === 'sheet') {
    const k = tw(f, 0, d, E.expo);
    return <AbsoluteFill style={{transform: `translateY(${(1 - k) * 1080}px)`, borderRadius: `${(1 - k) * 60}px ${(1 - k) * 60}px 0 0`, overflow: 'hidden', boxShadow: '0 -30px 80px rgba(0,0,0,0.5)'}}>{children}</AbsoluteFill>;
  }
  // card: the incoming world grows out of a rounded card in the centre (tile -> full frame)
  const k = tw(f, 0, d, E.expo);
  const w = mix(420, 1920, k);
  const h = mix(300, 1080, k);
  return <AbsoluteFill style={{clipPath: `inset(${(1080 - h) / 2}px ${(1920 - w) / 2}px round ${mix(48, 0, k)}px)`}}>{children}</AbsoluteFill>;
};

// ---------- Sound: SFX only where something has weight; air before the hits that matter ----------
type Cue = [number, string, number];
const r = (n: number) => R[n].from;
const CUES: Cue[] = [
  [0, 'sfx_sweep', 0.25], [r(1) + 50, 'sfx_hit_low', 0.5], [r(1) + 78, 'sfx_pop_c', 0.4],
  [r(2) + 1, 'sfx_pop_a', 0.45], [r(2) + 32, 'sfx_pop_b', 0.45], [r(2) + 83, 'sfx_pop_c', 0.45], [r(3) + 2, 'sfx_digital_impact', 0.45], [r(3) + 24, 'sfx_pop_a', 0.45],
  [r(4) - 64, 'sfx_riser_short', 0.45], [r(4), 'sfx_flash', 0.4], [r(4) + 4, 'sfx_boom_logo', 0.55], [r(4) + 63, 'sfx_click_a', 0.45], [r(4) + 77, 'sfx_click_b', 0.4], [r(4) + 107, 'sfx_tick', 0.45],
  // problem cards: blade whoosh + numeral impact
  ...[5, 10, 15, 21, 27].flatMap((n): Cue[] => [[r(n) - 10, 'sfx_whoosh_b', 0.5], [r(n) + 14, 'sfx_impact_soft', 0.55]]),
  [r(6) - 8, 'sfx_swoosh', 0.4], [r(6) + 100, 'sfx_select', 0.3], [r(7) + 40, 'sfx_tick', 0.4], [r(7) + 92, 'sfx_alert', 0.25],
  [r(8) + 2, 'sfx_pop_a', 0.4], [r(8) + 8, 'sfx_pop_b', 0.4], [r(8) + 14, 'sfx_pop_c', 0.4],
  [r(9) + 24, 'sfx_type', 0.3], [r(9) + 24 + 76, 'sfx_select', 0.4],
  [r(10) + 40, 'sfx_tick', 0.4], [r(10) + 70, 'sfx_alert', 0.25],
  [r(11) - 6, 'sfx_swoosh', 0.4], [r(11) + 14, 'sfx_scan', 0.3], [r(12) + 16, 'sfx_data', 0.25],
  [r(13) + 52, 'sfx_click_b', 0.4], [r(14) + 10, 'sfx_sweep', 0.3],
  [r(15) + 10, 'sfx_whoosh_a', 0.3],
  [r(16) - 6, 'sfx_swoosh', 0.4], [r(16) + 40, 'sfx_click_a', 0.5], [r(16) + 46, 'sfx_swish_fast', 0.35], [r(16) + 62, 'sfx_data', 0.25],
  [r(17) + 24, 'sfx_data', 0.2], [r(18) - 10, 'sfx_flash', 0.3], [r(18) + 8, 'sfx_scan', 0.3], [r(18) + 72, 'sfx_confirm', 0.35],
  [r(19) + 8, 'sfx_swish_fast', 0.35], [r(19) + 66, 'sfx_chime', 0.3], [r(20) + 48, 'sfx_tick', 0.35], [r(20) + 75, 'sfx_tick', 0.35], [r(20) + 102, 'sfx_tick', 0.35], [r(20) + 128, 'sfx_confirm', 0.3],
  [r(21) + 30, 'sfx_alert', 0.3], [r(21) + 62, 'sfx_digital_impact', 0.35], [r(21) + 84, 'sfx_alert', 0.3],
  [r(22) - 4, 'sfx_digital_impact', 0.5], [r(22) + 56, 'sfx_alert', 0.25],
  [r(23) + 10, 'sfx_swoosh', 0.3], [r(23) + 66, 'sfx_select', 0.35], [r(24) + 34, 'sfx_swish_fast', 0.3], [r(24) + 60, 'sfx_impact_soft', 0.55],
  [r(25) + 20, 'sfx_tick', 0.3], [r(25) + 41, 'sfx_tick', 0.3], [r(25) + 62, 'sfx_tick', 0.3], [r(26) + 30, 'sfx_confirm', 0.35],
  [r(28) - 8, 'sfx_swoosh', 0.4], [r(28) + 40, 'sfx_pop_b', 0.45], [r(28) + 78, 'sfx_pop_b', 0.45],
  [r(29) + 6, 'sfx_pop_a', 0.4], [r(29) + 44, 'sfx_pop_b', 0.4], [r(29) + 72, 'sfx_pop_c', 0.4], [r(29) + 98, 'sfx_pop_a', 0.4],
  [r(30) - 10, 'sfx_flash', 0.3], [r(30) + 56, 'sfx_swish_fast', 0.3], [r(31) + 60, 'sfx_swoosh_sharp', 0.3], [r(31) + 92, 'sfx_chime', 0.3],
  [r(32) + 14, 'sfx_sweep', 0.25],
  [r(33) - 6, 'sfx_swoosh', 0.4], [r(33) + 38, 'sfx_pop_a', 0.45], [r(33) + 62, 'sfx_pop_b', 0.45], [r(33) + 82, 'sfx_pop_c', 0.45], [r(33) + 100, 'sfx_confirm', 0.35],
  [r(34) + 4, 'sfx_sweep', 0.25], [r(34) + 60, 'sfx_sweep', 0.25], [r(34) + 96, 'sfx_sweep', 0.25],
  [r(35) + 12, 'sfx_riser_short', 0.3], [r(36) - 8, 'sfx_whoosh_b', 0.4], [r(36) - 2, 'sfx_boom_logo', 0.5],
  [r(37) + 30, 'sfx_pop_b', 0.4], [r(37) + 84, 'sfx_click_b', 0.55], [r(37) + 88, 'sfx_chime', 0.4],
];

const Bed: React.FC<{total: number}> = ({total}) => (
  <Audio src={staticFile('sfx/bed_ambient.wav')} loop volume={(f) => 0.32 * interpolate(f, [0, 30, total - 60, total], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
);

export const Main: React.FC = () => {
  const total = timeline.durationInFrames;
  const placed = SCENES.map((s, i) => {
    const first = R[s.rows[0]];
    const last = R[s.rows[s.rows.length - 1]];
    const from = i === 0 ? 0 : first.from - LEAD[s.tr.type];
    const next = SCENES[i + 1];
    const nextEnd = next ? R[next.rows[0]].from - LEAD[next.tr.type] + DUR[next.tr.type] + 2 : total;
    const to = Math.min(total, Math.max(last.to, nextEnd));
    // local row times: relative to this scene's start
    const loc0: Record<number, Row> = {};
    for (const [k, v] of Object.entries(R)) loc0[Number(k)] = {from: v.from - from, to: v.to - from, speechEnd: v.speechEnd - from, pauses: v.pauses.map(([a, b]) => [a - from, b - from])};
    // content lands during its transition (picture leads sound by the transition lead), never into an empty world
    const loc = {...loc0, [s.rows[0]]: {...loc0[s.rows[0]], from: loc0[s.rows[0]].from - LEAD[s.tr.type]}};
    return {s, from, dur: to - from, loc, loc0};
  });
  return (
    <AbsoluteFill style={{background: C.night}}>
      {placed.map(({s, from, dur, loc, loc0}, i) => (
        <Sequence key={i} from={from} durationInFrames={dur} name={`S${s.rows.join('-')}`}>
          <Enter tr={s.tr}>
            <s.C r={loc} r0={loc0} a0={from} dur={dur} />
          </Enter>
        </Sequence>
      ))}
      <Flash at={R[4].from} color="#ffffff" peak={0.9} />
      <Mosaic at={R[22].from} dur={18} />
      {timeline.clips.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.dur} name={`VO ${c.id}`}>
          <Audio src={staticFile(c.file)} volume={1} />
        </Sequence>
      ))}
      {CUES.map(([at, name, vol], i) => (
        <Sequence key={`c${i}`} from={Math.max(0, at)} durationInFrames={Math.min(total - Math.max(0, at), name === 'sfx_type' ? 70 : 150)} name={name}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={(f) => (name === 'sfx_type' ? vol * interpolate(f, [55, 70], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : vol)} />
        </Sequence>
      ))}
      <Bed total={total} />
    </AbsoluteFill>
  );
};
