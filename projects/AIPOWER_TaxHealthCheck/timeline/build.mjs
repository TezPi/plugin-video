// Assemble scenes + master into timeline.json (the single IR for the Remotion preview and the AE build).
import { readFileSync, writeFileSync } from 'node:fs';
import { C, K, keys, FPS, W, H, EASE, psName, FONT } from './lib.mjs';
import { shape, isK, P } from './kit.mjs';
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
    if (L.tf.px != null || L.tf.py != null) { // separated dimensions (curriculum: Value Graph per axis)
      const p0 = first(L.tf.position);
      L.tf.px ??= p0[0]; L.tf.py ??= p0[1];
      L.tf.position = [first(L.tf.px), first(L.tf.py), ...(p0.length > 2 ? [p0[2]] : [])];
    }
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
        if (v[i].e !== 'HOLD' && !EASE[v[i].e] && !(Array.isArray(v[i].e) && v[i].e.length === 4)) errs.push(`${comp.id}/${L.id}.${where}: unknown ease ${v[i].e}`);
      }
    };
    for (const [k, v] of Object.entries(L.tf)) chk(v, k);
    for (const it of L.items || []) for (const k of ['size', 'radius', 'fill', 'stroke', 'strokeW']) chk(it[k], k);
    for (const [k, v] of Object.entries(L.fx || {})) if (v && typeof v === 'object') for (const [k2, v2] of Object.entries(v)) chk(v2, `${k}.${k2}`);
    L.name = aeName(L.name);
    if (L.type === 'text') {
      L.ps = psName(L.font);
      if (!FONT[L.font]) errs.push(`${comp.id}: ${L.id} bad font ${L.font}`);
    }
  }
}

// AE naming by role (curriculum crosswalk §5): TXT_ SHP_ GRP_ IMG_ BG_ LOGO_ FX_ TRN_ AUD_, scenes SCENE_nn_, markers Bnn
const PREFIX = { TXT: 'TXT_', SHP: 'SHP_', GRP: 'GRP_', ICON: 'IMG_', BG: 'BG_', LOGO: 'LOGO_', FX: 'FX_', TRANSITION: 'TRN_', SFX: 'AUD_sfx ', BED: 'AUD_bed ' };
function aeName(name) {
  const m = /^([A-Z]+) – (.*)$/.exec(name);
  return m && PREFIX[m[1]] ? PREFIX[m[1]] + m[2] : name;
}

// ---------------- scenes ----------------
const comps = [];
const sfx = [];
const master = { id: 'MASTER', name: 'AIPOWER_TaxHealthCheck_MASTER', dur: DUR, layers: [], markers: [], folder: null };
for (const [sid, start, fn] of PLAN) {
  const S = fn();
  delete S.add; delete S.all; delete S.mark;
  for (const [t, id, gain] of S.sfx || []) sfx.push({ id: `sfx_${id}`, at: start + t, gain, scene: sid });
  delete S.sfx;
  const nn = sid.slice(1);
  S.name = S.name.replace(/^S\d\d /, `SCENE_${nn}_`);
  S.markers = S.markers.map((m) => ({ ...m, label: `B${nn} · ${m.label}` }));
  normalize(S);
  comps.push(S);
  master.markers.push({ t: start, label: `B${nn} · ${S.name}` });
  // DS-3: one coupled secondary system per scene = slow camera push (scale 100 -> 101.2 %, 0.4 %/s, never reverses)
  master.layers.push({ type: 'comp', id: `M_${sid}`, name: S.name, ref: sid, in: start, out: start + S.dur, start, tf: { scale: keys([K(start, [100, 100], 'SINE'), K(start + S.dur, [101.2, 101.2])]) } });
}
if (comps.reduce((a, c) => Math.max(a, PLAN.find((p) => p[0] === c.id)[1] + c.dur), 0) !== DUR) errs.push('scene plan does not end at 2250');

// ---------------- transitions (master, editable, named) — research A light flash, research B light streak ----------------
const flash = (tid, name, t) => ({ type: 'solid', id: tid, name, color: '#FFFFFF', w: W, h: H, in: t - 8, out: t + 12,
  tf: { opacity: keys([K(t - 8, 0, 'FAST_EXIT_80_20'), K(t, 90, 'EXPO_OUT'), K(t + 11, 0)]) } });
master.layers.push(flash('M_T_FLASH1', 'TRANSITION – light flash (S03→S04)', 480));
master.layers.push(shape({ id: 'M_T_STREAK', name: 'TRANSITION – light streak (S08→S09)', in: 1248, out: 1274, mb: true, fx: { blur: 36 },
  items: [{ kind: 'ellipse', pos: [0, 0], size: [2800, 420], fill: '#D4E0FF' }, { kind: 'ellipse', pos: [0, 0], size: [2000, 120], fill: '#FFFFFF' }],
  tf: { rotation: -7, position: keys([K(1248, [-1500, 560], 'FAST_EXIT_80_20'), K(1260, [960, 540], 'EXPO_OUT'), K(1273, [3400, 520])]) } }));
master.layers.push(flash('M_T_FLASH2', 'TRANSITION – light flash (S12→S13)', 2100));
sfx.push({ id: 'sfx_flash', at: 472, gain: -13, scene: 'T' }, { id: 'sfx_sweep', at: 1246, gain: -11, scene: 'T' }, { id: 'sfx_flash', at: 2092, gain: -13, scene: 'T' });
normalize(master);

// ---------------- audio ----------------
for (const s of sfx) { const a = ASSETS.sfx[s.id]; if (!a) errs.push(`unknown sfx ${s.id}`); else { s.file = a.file; s.dur = a.dur; } }
// ambient bed (placeholder until VO/music arrive): steady part of AMBIENT 3 (3 s → 28 s) looped ×3 with 1 s crossfades
const bed = ASSETS.sfx.sfx_bed;
const audio = [
  ...[[0, 3, 25.5], [24.5, 3, 25.5], [49, 3, 26]].map(([at, trimIn, dur], i) => ({ id: 'sfx_bed', file: bed.file, at: Math.round(at * FPS), trimIn: Math.round(trimIn * FPS), dur: Math.round(dur * FPS), gain: -19, fadeIn: i ? 30 : 15, fadeOut: i === 2 ? 75 : 30, name: aeName(`BED – ambient ${i + 1} (placeholder)`) })),
  ...sfx.sort((a, b) => a.at - b.at).map((s) => ({ ...s, trimIn: 0, dur: Math.round(s.dur * FPS), fadeIn: 0, fadeOut: 0, name: aeName(`SFX – ${s.id.slice(4)} (${s.scene})`) })),
];
for (const a of audio) if (a.at + a.dur > DUR) a.dur = DUR - a.at;

// DS-2 check: report layers whose arrival keys land on the same frame in one comp (info only)
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const out = {
  meta: { fps: FPS, width: W, height: H, duration: DUR, title: 'AIPOWER Finance – Rà soát sức khỏe thuế', version: 2,
    // colour roles (curriculum creative-thinking §7, recipe 8): the AE build exposes these as CTRL_Palette Color Controls
    palette: { background: P.floor, surface: C.white, primaryText: C.ink, secondaryText: P.sub, accent: C.brand, accentSoft: P.brandBg,
      warning: C.orangeT, warningSoft: P.orangeBg, positive: P.green, positiveSoft: P.mint, positiveText: P.mintInk, caution: P.amberBg, cautionText: P.amberInk,
      negative: '#E5484D', negativeSoft: P.redBg, negativeText: P.redInk, panel: P.panel, field: P.field, line: P.line } },
  ease: EASE,
  fonts: Object.fromEntries(Object.entries(FONT).map(([k, v]) => [k, { ps: psName(k), file: `fonts/BeVietnamPro-${v}.ttf`, weight: { R: 400, M: 500, SB: 600, B: 700, XB: 800 }[k] }])),
  comps, master, audio,
};
const json = JSON.stringify(out);
writeFileSync(new URL('./timeline.json', import.meta.url), json);
const nl = comps.reduce((a, c) => a + c.layers.length, 0) + master.layers.length;
console.log(`timeline.json: ${comps.length} scenes, ${nl} layers, ${audio.length} audio clips, ${(json.length / 1024).toFixed(0)} KB`);
void first;
