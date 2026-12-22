// v3.1 film: scenes on the VO timeline, joined by overlapping transitions (no hard cuts except into three problem beats).
// The outgoing scene runs `TD` frames past the join underneath; the incoming scene enters on top. Ten transition kinds,
// none twice in a row; whips carry a directional blur sized by their velocity.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';
import {clamp01, E, K, mix, SparkleWipe} from './k';
import {P1, P2, Row, SP3, V01, V02, V04, V06, V08, V09, V11, V13, V14} from './s1';
import {P3, P4, V16, V17, V18, V19, V20, V22, V23, V24, V25, V26} from './s2';
import {V27, V33, V34, V35, V36} from './s3';

// DS-3 camera Z drift: a slow push across every scene (0.4 %/s), so a settled widget never sits frozen while the VO finishes.
const Drift: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: `scale(${1 + useCurrentFrame() * 0.004 / 30})`}}>{children}</AbsoluteFill>;

type TK = 'cut' | 'zoom' | 'pull' | 'whipL' | 'whipR' | 'whipU' | 'iris' | 'wipe' | 'rack' | 'rise' | 'spark' | 'sweep';
const TD: Record<TK, number> = {cut: 0, zoom: 16, pull: 16, whipL: 14, whipR: 14, whipU: 14, iris: 20, wipe: 18, rack: 16, rise: 16, spark: 16, sweep: 24};
type FX = {style: React.CSSProperties; blur?: [number, number]};
const pan = (p: number) => E.whip(p);
const vel = (p: number) => Math.sin(Math.PI * clamp01(p)) ** 2; // shape of the whip's speed, for the blur
const beamX = (p: number) => mix(-14, 118, E.smooth(p)); // light sweep, % across the 105deg gradient line
const inFx = (k: TK, p: number, at: [number, number]): FX => {
  if (p >= 1 || k === 'cut') return {style: {}};
  const e = E.out(p);
  switch (k) {
    case 'zoom': return {style: {transform: `scale(${mix(0.84, 1, e)})`, opacity: clamp01(p * 2.4), filter: `blur(${(1 - e) * 16}px)`}};
    case 'pull': return {style: {transform: `scale(${mix(1.22, 1, e)})`, opacity: clamp01(p * 2.4), filter: `blur(${(1 - e) * 14}px)`}};
    case 'whipL': return {style: {transform: `translateX(${(1 - pan(p)) * 1920}px)`}, blur: [80 * vel(p), 0]};
    case 'whipR': return {style: {transform: `translateX(${-(1 - pan(p)) * 1920}px)`}, blur: [80 * vel(p), 0]};
    case 'whipU': return {style: {transform: `translateY(${(1 - pan(p)) * 1080}px)`}, blur: [0, 70 * vel(p)]};
    case 'iris': {
      const rr = mix(0, 1400, E.smooth(p));
      return {style: {clipPath: `circle(${rr}px at ${at[0]}px ${at[1]}px)`, transform: `scale(${mix(1.08, 1, e)})`}};
    }
    case 'wipe': {
      const x = mix(-20, 120, E.smooth(p));
      const m = `linear-gradient(100deg, #000 ${x - 20}%, transparent ${x}%)`;
      return {style: {WebkitMaskImage: m, maskImage: m, transform: `translateX(${(1 - e) * 90}px)`}};
    }
    case 'sweep': {
      // a beam of light crosses the frame and leaves the new scene behind it (the beam itself is drawn in Trans)
      const m = `linear-gradient(105deg, #000 ${beamX(p) - 7}%, transparent ${beamX(p) + 1}%)`;
      return {style: {WebkitMaskImage: m, maskImage: m}};
    }
    case 'rack': return {style: {opacity: clamp01(p * 1.8), filter: `blur(${(1 - e) * 24}px)`, transform: `scale(${mix(1.05, 1, e)})`}};
    case 'rise': return {style: {transform: `translateY(${(1 - e) * 280}px)`, opacity: clamp01(p * 2.4), filter: `blur(${(1 - e) * 10}px)`}};
    case 'spark': return {style: {opacity: E.smooth(p)}};
  }
  return {style: {}};
};
const outFx = (k: TK | null, p: number): FX => {
  if (!k || p <= 0 || k === 'cut') return {style: {}};
  const e = E.smooth(p);
  switch (k) {
    case 'zoom': return {style: {transform: `scale(${mix(1, 1.35, e)})`, filter: `blur(${e * 18}px)`, opacity: 1 - clamp01((p - 0.35) / 0.65)}};
    case 'pull': return {style: {transform: `scale(${mix(1, 0.82, e)})`, filter: `blur(${e * 12}px)`, opacity: 1 - clamp01((p - 0.4) / 0.6)}};
    case 'whipL': return {style: {transform: `translateX(${-pan(p) * 1920}px)`}, blur: [80 * vel(p), 0]};
    case 'whipR': return {style: {transform: `translateX(${pan(p) * 1920}px)`}, blur: [80 * vel(p), 0]};
    case 'whipU': return {style: {transform: `translateY(${-pan(p) * 1080}px)`}, blur: [0, 70 * vel(p)]};
    case 'iris': return {style: {transform: `scale(${mix(1, 0.92, e)})`, filter: `brightness(${1 - 0.45 * e})`}};
    case 'wipe': return {style: {transform: `translateX(${-e * 90}px)`, filter: `brightness(${1 - 0.3 * e})`}};
    case 'sweep': return {style: {transform: `scale(${mix(1, 1.05, e)})`, filter: `brightness(${1 + 0.35 * e})`}};
    case 'rack': return {style: {filter: `blur(${e * 24}px)`, opacity: 1 - clamp01((p - 0.5) / 0.5)}};
    case 'rise': return {style: {transform: `translateY(${-e * 200}px)`, filter: `blur(${e * 8}px)`, opacity: 1 - clamp01((p - 0.3) / 0.7)}};
    case 'spark': return {style: {}};
  }
  return {style: {}};
};
// directional blur: an SVG filter per layer, only while it moves
const Layer: React.FC<{id: string; fx: FX; children: React.ReactNode}> = ({id, fx, children}) => {
  const b = fx.blur && (fx.blur[0] > 0.5 || fx.blur[1] > 0.5) ? fx.blur : null;
  const filter = [b ? `url(#${id})` : '', (fx.style.filter as string) ?? ''].join(' ').trim() || undefined;
  return (
    <AbsoluteFill style={{...fx.style, filter}}>
      {b && <svg width={0} height={0} style={{position: 'absolute'}}><defs><filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${b[0]} ${b[1]}`} /></filter></defs></svg>}
      {children}
    </AbsoluteFill>
  );
};
const Trans: React.FC<{i: number; kin: TK; kout: TK | null; len: number; at: [number, number]; children: React.ReactNode}> = ({i, kin, kout, len, at, children}) => {
  const f = useCurrentFrame();
  const din = TD[kin];
  const dout = kout ? TD[kout] : 0;
  const pin = din ? clamp01(f / din) : 1;
  const pout = dout ? clamp01((f - (len - dout)) / dout) : 0;
  return (
    <Layer id={`to${i}`} fx={outFx(kout, pout)}>
      <Layer id={`ti${i}`} fx={inFx(kin, pin, at)}>{children}</Layer>
      {kin === 'sweep' && pin < 1 && (
        <AbsoluteFill style={{background: `linear-gradient(105deg, rgba(150,180,255,0) ${beamX(pin) - 20}%, rgba(190,210,255,0.55) ${beamX(pin) - 6}%, #fff ${beamX(pin) - 1.5}%, #fff ${beamX(pin) + 0.5}%, rgba(160,190,255,0.6) ${beamX(pin) + 4}%, rgba(120,160,255,0) ${beamX(pin) + 15}%)`}} />
      )}
    </Layer>
  );
};

const R = timeline.rows as unknown as Record<number, Row>;

// [rows, component, lead frames (content starts before the VO by this much), transition in, iris centre]
const SCENES: [number[], React.FC<SP3>, number, TK, [number, number]?][] = [
  [[1], V01, 0, 'cut'], [[2, 3], V02, 0, 'rack'], [[4], V04, 8, 'spark'],
  [[5], P1, 0, 'cut'], [[6, 7], V06, 0, 'iris', [960, 600]], [[8], V08, 0, 'rise'], [[9], V09, 6, 'whipL'],
  [[10], P2, 0, 'cut'], [[11, 12], V11, 0, 'zoom'], [[13], V13, 0, 'whipU'], [[14], V14, 0, 'wipe'],
  [[15], P3, 0, 'whipR'], [[16], V16, 0, 'pull'], [[17], V17, 0, 'whipL'], [[18], V18, 6, 'spark'], [[19], V19, 0, 'rise'], [[20], V20, 0, 'iris', [560, 560]],
  [[21], P4, 0, 'rack'], [[22], V22, 0, 'wipe'], [[23], V23, 0, 'whipU'], [[24], V24, 0, 'zoom'], [[25], V25, 0, 'whipR'], [[26], V26, 0, 'pull'],
  [[33], V33, 0, 'zoom'], [[34], V34, 0, 'rack'], [[35], V35, 0, 'whipU'], [[36], V36, 0, 'pull'], [[27, 37], V27, 0, 'sweep'],
];

// sound: weight only where something lands; whips and zooms get air, the sparkle gets its swoosh (SFX kept as they were)
type Cue = [number, string, number];
const r = (n: number) => R[n].from;
const TCUE: Partial<Record<TK, [string, number]>> = {whipL: ['sfx_swoosh_sharp', 0.35], whipR: ['sfx_swoosh_sharp', 0.35], whipU: ['sfx_swish_fast', 0.35], zoom: ['sfx_whoosh_a', 0.3], pull: ['sfx_whoosh_b', 0.3], iris: ['sfx_sweep', 0.25], spark: ['sfx_swoosh', 0.4], rise: ['sfx_whoosh_a', 0.22], wipe: ['sfx_sweep', 0.2], rack: ['sfx_whoosh_b', 0.2], sweep: ['sfx_sweep', 0.4]};
const CUES: Cue[] = [
  [r(1) + 50, 'sfx_hit_low', 0.45],
  [r(2) + 1, 'sfx_pop_a', 0.4], [r(2) + 29, 'sfx_pop_b', 0.4], [r(2) + 76, 'sfx_pop_c', 0.4], [r(3) + 2, 'sfx_digital_impact', 0.4], [r(3) + 8, 'sfx_data', 0.25],
  [r(4) + 8, 'sfx_boom_logo', 0.5], [r(4) + 50, 'sfx_swoosh', 0.25], ...(['sfx_pop_a', 'sfx_pop_b', 'sfx_pop_c', 'sfx_pop_a'] as const).map((n, i): Cue => [r(4) + 62 + i * 14, n, 0.35]),
  [r(4) + 126, 'sfx_scan', 0.25], [r(4) + 150, 'sfx_digital_impact', 0.4], [r(4) + 208, 'sfx_click_a', 0.4], [r(4) + 235, 'sfx_click_b', 0.4], [r(4) + 256, 'sfx_confirm', 0.3], [r(4) + 258, 'sfx_whoosh_b', 0.2],
  [r(5), 'sfx_impact_soft', 0.45], [r(5) + 4, 'sfx_data', 0.3],
  [r(6) + 40, 'sfx_data', 0.25], [r(7) + 28, 'sfx_pop_a', 0.3], [r(7) + 54, 'sfx_pop_b', 0.3], [r(7) + 72, 'sfx_pop_c', 0.3],
  [r(8) - 6, 'sfx_swish_fast', 0.3], [r(9) + 2, 'sfx_type', 0.3], [r(9) + 76, 'sfx_impact_soft', 0.3], [r(9) + 114, 'sfx_select', 0.35],
  [r(10), 'sfx_impact_soft', 0.45], [r(10) + 58, 'sfx_alert', 0.2],
  [r(11) + 30, 'sfx_data', 0.25], [r(11) + 56, 'sfx_flash', 0.25], [r(12) + 50, 'sfx_select', 0.35], [r(12) + 64, 'sfx_confirm', 0.3],
  [r(13) + 52, 'sfx_pop_a', 0.3], [r(13) + 72, 'sfx_pop_b', 0.3], [r(13) + 84, 'sfx_data', 0.25], [r(14) + 18, 'sfx_whoosh_b', 0.25],
  [r(27) + 6, 'sfx_flash', 0.22], ...[4, 15, 26, 37, 48].map((o): Cue => [r(27) + o, 'sfx_tick', 0.22]), [r(27) + 101, 'sfx_pop_a', 0.3], [r(27) + 125, 'sfx_pop_b', 0.3], [r(27) + 160, 'sfx_chime', 0.2],
  [r(15) + 10, 'sfx_swish_fast', 0.3],
  [r(16) + 26, 'sfx_click_a', 0.5], [r(16) + 36, 'sfx_swish_fast', 0.3], [r(16) + 48, 'sfx_data', 0.25],
  [r(17) + 2, 'sfx_sweep', 0.25], [r(17) + 44, 'sfx_pop_a', 0.25], [r(17) + 50, 'sfx_pop_b', 0.25], [r(17) + 56, 'sfx_pop_c', 0.25], [r(17) + 60, 'sfx_data', 0.25],
  [r(18) + 4, 'sfx_scan', 0.3], [r(18) + 70, 'sfx_digital_impact', 0.35], [r(18) + 72, 'sfx_confirm', 0.3],
  [r(19) + 2, 'sfx_type', 0.2], [r(19) + 40, 'sfx_tick', 0.35], [r(19) + 44, 'sfx_whoosh_a', 0.25],
  [r(20) + 14, 'sfx_pop_a', 0.3], [r(20) + 40, 'sfx_pop_b', 0.3], [r(20) + 62, 'sfx_pop_c', 0.3], [r(20) + 80, 'sfx_data', 0.25],
  [r(21) + 30, 'sfx_alert', 0.22], [r(21) + 58, 'sfx_alert', 0.2], [r(21) + 68, 'sfx_alert', 0.2], [r(21) + 80, 'sfx_alert', 0.2],
  [r(22) + 4, 'sfx_impact_soft', 0.35], [r(22) + 62, 'sfx_select', 0.35], [r(23) + 4, 'sfx_data', 0.25], [r(23) + 44, 'sfx_tick', 0.3], [r(23) + 54, 'sfx_tick', 0.3], [r(23) + 64, 'sfx_confirm', 0.3],
  [r(24) + 28, 'sfx_swish_fast', 0.3], [r(24) + 66, 'sfx_confirm', 0.3], [r(25) + 8, 'sfx_pop_a', 0.3], [r(25) + 20, 'sfx_pop_b', 0.3], [r(25) + 32, 'sfx_pop_c', 0.3], [r(25) + 44, 'sfx_pop_a', 0.3],
  [r(26) + 18, 'sfx_digital_impact', 0.45], [r(26) + 24, 'sfx_confirm', 0.3], [r(26) + 56, 'sfx_type', 0.2],
  [r(33) + 40, 'sfx_pop_a', 0.35], [r(33) + 58, 'sfx_pop_b', 0.35], [r(33) + 76, 'sfx_pop_c', 0.35], [r(33) + 90, 'sfx_pop_a', 0.35],
  [r(34) + 54, 'sfx_whoosh_a', 0.22], [r(34) + 86, 'sfx_whoosh_a', 0.22], [r(35) + 8, 'sfx_riser_short', 0.2], [r(35) + 66, 'sfx_chime', 0.25],
  [r(36) + 8, 'sfx_boom_logo', 0.45], [r(36) + 37, 'sfx_pop_a', 0.3], [r(36) + 71, 'sfx_pop_b', 0.3], [r(36) + 106, 'sfx_pop_c', 0.3], [r(37) - 6, 'sfx_whoosh_b', 0.28], [r(37) + 20, 'sfx_impact_soft', 0.4], [r(37) + 70, 'sfx_click_b', 0.5], [r(37) + 74, 'sfx_chime', 0.35],
];

export const Main: React.FC = () => {
  const total = timeline.durationInFrames;
  const starts = SCENES.map(([rows, , lead], i) => (i === 0 ? 0 : R[rows[0]].from - lead));
  const joins: Cue[] = SCENES.slice(1).flatMap(([, , , k], i) => (TCUE[k] ? [[starts[i + 1] - 4, TCUE[k]![0], TCUE[k]![1]] as Cue] : []));
  const cues = [...CUES, ...joins];
  return (
    <AbsoluteFill style={{background: K.dark}}>
      {SCENES.map(([rows, C, , kin, at], i) => {
        const from = starts[i];
        const next = SCENES[i + 1];
        const kout = next ? next[3] : null;
        const to = next ? starts[i + 1] + TD[next[3]] : total;
        const loc0: Record<number, Row> = {};
        for (const [k, v] of Object.entries(R)) loc0[Number(k)] = {from: v.from - from, to: v.to - from, speechEnd: v.speechEnd - from, pauses: v.pauses.map(([a, b]) => [a - from, b - from])};
        const last = rows[rows.length - 1];
        const loc = {...loc0, [rows[0]]: {...loc0[rows[0]], from: loc0[rows[0]].from - SCENES[i][2]}, [last]: {...loc0[last], to: (next ? starts[i + 1] : total) - from}};
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} name={`R${rows.join('-')} ${kin}`}>
            <Trans i={i} kin={kin} kout={kout} len={to - from} at={at ?? [960, 540]}>
              <Drift><C r={loc} r0={loc0} a0={from} dur={to - from} /></Drift>
            </Trans>
          </Sequence>
        );
      })}
      {SCENES.map(([, , , k], i) => (k === 'spark' ? <SparkleWipe key={`s${i}`} at={starts[i] - 2} /> : null))}
      {timeline.clips.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.dur} name={`VO ${c.id}`}>
          <Audio src={staticFile(c.file)} />
        </Sequence>
      ))}
      {cues.map(([at, name, vol], i) => (
        <Sequence key={`c${i}`} from={Math.max(0, at)} durationInFrames={Math.min(total - Math.max(0, at), name === 'sfx_type' ? 60 : 150)} name={name}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={(f) => (name === 'sfx_type' ? vol * interpolate(f, [45, 60], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : vol)} />
        </Sequence>
      ))}
      {/* original score (tools/compose_score.py): A major / F# minor, 100 BPM, scored to the cuts, pre-ducked under the VO */}
      <Audio src={staticFile('music/score.wav')} />
    </AbsoluteFill>
  );
};
