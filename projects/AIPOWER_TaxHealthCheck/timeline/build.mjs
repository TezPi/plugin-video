// Assemble scenes + master into timeline.json (the single IR for the Remotion preview and the AE build).
import { readFileSync, writeFileSync } from 'node:fs';
import { C, K, keys, tw, FPS, W, H, EASE, psName, FONT } from './lib.mjs';
import { shape, rectItem, isK } from './kit.mjs';
import * as A from './scenes_a.mjs';
import * as B from './scenes_b.mjs';

const ASSETS = JSON.parse(readFileSync(new URL('../assets/assets.json', import.meta.url), 'utf8'));
const DUR = 2250;
const PLAN = [ // id, start (global frame), builder
  ['S01', 0, A.S01], ['S02', 90, A.S02], ['S03', 240, A.S03], ['S04', 480, A.S04], ['S05', 680, A.S05], ['S06', 810, A.S06], ['S07', 960, A.S07],
  ['S08', 1110, B.S08], ['S09', 1260, B.S09], ['S10', 1470, B.S10], ['S11', 1650, B.S11], ['S12', 1890, B.S12], ['S13', 2100, B.S13],
];

const errs = [];
const mapV = (v, fn) => (isK(v) ? v.map((k) => ({ ...k, v: fn(k.v) })) : fn(v));
const first = (v) => (isK(v) ? v[0].v : v);

function normalize(comp) {
  const byId = new Map();
  for (const L of comp.layers) {
    if (byId.has(L.id)) errs.push(`${comp.id}: duplicate id ${L.id}`);
    if (L.parent && !byId.has(L.parent)) errs.push(`${comp.id}: ${L.id} parent ${L.parent} missing or listed after child`);
    byId.set(L.id, L);
    L.in ??= 0; L.out ??= comp.dur;
    L.tf ||= {};
    const par = L.parent ? byId.get(L.parent) : null;
    if (par?.threeD) L.threeD = true;
    if (L.parent) L.inheritOpacity = true;
    if (par?.mb) L.mb = true; // AE motion blur is a per-layer switch: children of a moving group need it too
    if (L.type === 'image') {
      const a = ASSETS.images[L.asset];
      if (!a) { errs.push(`${comp.id}: unknown image ${L.asset}`); continue; }
      L.file = a.file; L.nw = a.w; L.nh = a.h;
      const k = (L.w / a.w) * 100;
      L.tf.anchor ??= [a.w / 2, a.h / 2];
      L.tf.scale = mapV(L.tf.scale ?? 100, (s) => (Array.isArray(s) ? s.map((q) => q * k / 100 * 100 / 100) : s * k / 100));
    }
    if (L.type === 'solid') L.tf.anchor ??= [L.w / 2, L.h / 2], L.tf.position ??= [L.w / 2, L.h / 2];
    if (L.type === 'comp') L.tf.anchor ??= [W / 2, H / 2], L.tf.position ??= [W / 2, H / 2];
    L.tf.anchor ??= [0, 0];
    L.tf.position ??= [0, 0];
    L.tf.scale = mapV(L.tf.scale ?? 100, (s) => (Array.isArray(s) ? s : [s, s]));
    L.tf.rotation ??= 0; L.tf.opacity ??= 100;
    if (L.threeD) {
      for (const p of ['anchor', 'position', 'scale']) L.tf[p] = mapV(L.tf[p], (v) => (v.length === 2 ? [...v, p === 'scale' ? 100 : 0] : v));
      L.tf.rx ??= 0; L.tf.ry ??= 0;
    } else if (L.tf.rx != null || L.tf.ry != null) errs.push(`${comp.id}: ${L.id} has rx/ry but is not 3D`);
    // check keys
    const chk = (v, where) => {
      if (!isK(v)) return;
      for (let i = 0; i < v.length; i++) {
        if (i && v[i].t < v[i - 1].t) errs.push(`${comp.id}/${L.id}.${where}: keys out of order`);
        if (i && v[i].t === v[i - 1].t) errs.push(`${comp.id}/${L.id}.${where}: two keys on frame ${v[i].t}`);
        if (v[i].e !== 'HOLD' && !EASE[v[i].e]) errs.push(`${comp.id}/${L.id}.${where}: unknown ease ${v[i].e}`);
      }
    };
    for (const [k, v] of Object.entries(L.tf)) chk(v, k);
    for (const it of L.items || []) for (const k of ['size', 'radius', 'fill', 'stroke', 'strokeW']) chk(it[k], k);
    for (const [k, v] of Object.entries(L.fx || {})) if (v && typeof v === 'object') for (const [k2, v2] of Object.entries(v)) chk(v2, `${k}.${k2}`);
    if (L.type === 'text') {
      L.ps = psName(L.font);
      if (!FONT[L.font]) errs.push(`${comp.id}: ${L.id} bad font ${L.font}`);
    }
  }
}

// ---------------- scenes ----------------
const SWIPE_BG = { type: 'solid', id: 'M_T_SWIPE_BG', name: 'TRANSITION – swipe backing (S04→S05)', color: C.paper, w: W, h: H, in: 676, out: 696 };
const comps = [];
const sfx = [];
const master = { id: 'MASTER', name: 'AIPOWER_TaxHealthCheck_MASTER', dur: DUR, layers: [SWIPE_BG], markers: [], folder: null };
for (const [sid, start, fn] of PLAN) {
  const S = fn();
  delete S.add; delete S.mark;
  for (const [t, id, gain] of S.sfx || []) sfx.push({ id: `sfx_${id}`, at: start + t, gain, scene: sid });
  delete S.sfx;
  normalize(S);
  comps.push(S);
  master.markers.push({ t: start, label: S.name });
  const L = { type: 'comp', id: `M_${sid}`, name: S.name, ref: sid, in: start, out: start + S.dur, start, tf: { scale: keys([K(start, [100, 100], 'SINE'), K(start + S.dur, [101.2, 101.2])]) } };
  // DS-3: one coupled secondary system per scene = slow camera push (scale 100 -> 101.2 %, 0.4 %/s, never reverses)
  if (sid === 'S04') { L.tf.position = keys([K(680, [960, 540], 'PUNCHY'), K(692, [-960, 540])]); L.mb = true; }
  if (sid === 'S05') { L.tf.position = keys([K(680, [2880, 540], 'PUNCHY'), K(692, [960, 540])]); L.mb = true; }
  master.layers.push(L);
}
if (comps.reduce((a, c) => Math.max(a, PLAN.find((p) => p[0] === c.id)[1] + c.dur), 0) !== DUR) errs.push('scene plan does not end at 2250');

// ---------------- transitions (master, editable, named) ----------------
// light sweep S02 -> S03: a band at the logo's 62° lean, covers the frame exactly on the cut (f240)
master.layers.push(shape({ id: 'M_T_SWEEP', name: 'TRANSITION – light sweep (S02→S03)', in: 228, out: 253, mb: true,
  items: [rectItem({ size: [2300, 3400], fill: C.brand400 }), rectItem({ pos: [1120, 0], size: [90, 3400], fill: C.sky }), rectItem({ pos: [1170, 0], size: [16, 3400], fill: C.white })],
  tf: { rotation: 28, position: keys([K(228, [-1700, 540], 'EXIT'), K(240, [960, 540], 'EXPO_OUT'), K(252, [3620, 540])]) }, fx: { glow: { radius: 14, intensity: 0.8 } } }));
// flash S07 -> S08
master.layers.push({ type: 'solid', id: 'M_T_FLASH', name: 'TRANSITION – light flash (S07→S08)', color: C.sky, w: W, h: H, in: 1104, out: 1122,
  tf: { opacity: keys([K(1104, 0, 'EXIT'), K(1110, 70, 'EXPO_OUT'), K(1121, 0)]) } });
// navy iris from the hub S12 -> S13 ("nền chuyển sang navy")
master.layers.push(shape({ id: 'M_T_IRIS', name: 'TRANSITION – light bloom from hub (S12→S13)', in: 2086, out: 2114,
  items: [{ kind: 'ellipse', pos: [0, 0], size: [2560, 2560], fill: C.white }],
  tf: { position: [960, 800], scale: keys([K(2086, [0, 0], 'EXIT'), K(2100, [100, 100])]), opacity: keys([K(2086, 100, 'HOLD'), K(2100, 100, 'SINE'), K(2113, 0)]) } }));
sfx.push({ id: 'sfx_sweep', at: 230, gain: -9, scene: 'T' }, { id: 'sfx_whoosh_b', at: 676, gain: -8, scene: 'T' }, { id: 'sfx_flash', at: 1102, gain: -10, scene: 'T' }, { id: 'sfx_whoosh_a', at: 2084, gain: -12, scene: 'T' });
normalize(master);

// ---------------- audio ----------------
for (const s of sfx) { const a = ASSETS.sfx[s.id]; if (!a) errs.push(`unknown sfx ${s.id}`); else { s.file = a.file; s.dur = a.dur; } }
// ambient bed (placeholder until VO/music arrive): steady part of AMBIENT 3 (3 s → 28 s) looped ×3 with 1 s crossfades
const bed = ASSETS.sfx.sfx_bed;
const audio = [
  ...[[0, 3, 25.5], [24.5, 3, 25.5], [49, 3, 26]].map(([at, trimIn, dur], i) => ({ id: 'sfx_bed', file: bed.file, at: Math.round(at * FPS), trimIn: Math.round(trimIn * FPS), dur: Math.round(dur * FPS), gain: -19, fadeIn: i ? 30 : 15, fadeOut: i === 2 ? 75 : 30, name: `BED – ambient ${i + 1} (placeholder)` })),
  ...sfx.sort((a, b) => a.at - b.at).map((s) => ({ ...s, trimIn: 0, dur: Math.round(s.dur * FPS), fadeIn: 0, fadeOut: 0, name: `SFX – ${s.id.slice(4)} (${s.scene})` })),
];
for (const a of audio) if (a.at + a.dur > DUR) a.dur = DUR - a.at;

// DS-2 check: report layers whose arrival keys land on the same frame in one comp (info only)
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const out = {
  meta: { fps: FPS, width: W, height: H, duration: DUR, title: 'AIPOWER Finance – Rà soát sức khỏe thuế', version: 1 },
  ease: EASE,
  fonts: Object.fromEntries(Object.entries(FONT).map(([k, v]) => [k, { ps: psName(k), file: `fonts/BeVietnamPro-${v}.ttf`, weight: { R: 400, M: 500, SB: 600, B: 700, XB: 800 }[k] }])),
  comps, master, audio,
};
const json = JSON.stringify(out);
writeFileSync(new URL('./timeline.json', import.meta.url), json);
const nl = comps.reduce((a, c) => a + c.layers.length, 0) + master.layers.length;
console.log(`timeline.json: ${comps.length} scenes, ${nl} layers, ${audio.length} audio clips, ${(json.length / 1024).toFixed(0)} KB`);
void first; void tw;
