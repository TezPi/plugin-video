// Builds timeline/timeline.json from the VO timing and the scene modules.
// The VO segments (Vbee, HN - Minh Quân) decide every scene boundary: picture serves the voice.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {FPS, W, H, C, sec, text, nul, K} from './lib.mjs';
const FIGURES = new Set(['S01', 'S02', 'S03', 'S04', 'S05', 'S06', 'S07', 'S08', 'S09']);
import * as A from './scenes_a.mjs';
import * as B from './scenes_b.mjs';
import * as Cc from './scenes_c.mjs';
import {spawnSync} from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const vo = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/vo/vo_analysis.json'), 'utf8'));

// gaps after each VO segment (s): the question lands, the pivot to the brand breathes longest
const GAP = [0.65, 0.75, 0.6, 0.5, 0.5, 0.5, 0.6, 0.55, 0.45];
const LEAD = [0, 0.2, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.27]; // picture before voice
const VO_START_1 = 0.35;
const END_HOLD = 1.9;
const SCENES = [
  ['S01', 'SCENE_01_Hook', A.S01],
  ['S02', 'SCENE_02_RuiRo', A.S02],
  ['S03', 'SCENE_03_Brand', A.S03],
  ['S04', 'SCENE_04_GhiNhanKeToan', B.S04],
  ['S05', 'SCENE_05_KeKhaiThue', B.S05],
  ['S06', 'SCENE_06_BaoCaoTaiChinh', B.S06],
  ['S07', 'SCENE_07_QuanLyChungTu', B.S07],
  ['S08', 'SCENE_08_KetQua', Cc.S08],
  ['S09', 'SCENE_09_TuVan30Phut', Cc.S09],
  ['S10', 'SCENE_10_CTA', Cc.S10],
];
const VO_TEXT = [
  'Sổ sách thiếu đồng bộ, chứng từ chưa đầy đủ, kê khai thuế chậm hạn. Doanh nghiệp của bạn có đang đối mặt với những rủi ro không đáng có?',
  'Những sai sót trong quản lý kế toán và nghĩa vụ thuế có thể làm tăng áp lực vận hành, khiến doanh nghiệp mất thời gian xử lý và kiểm tra lại dữ liệu.',
  'AI Power Finance đồng hành cùng doanh nghiệp chuẩn hóa sổ sách, thực hiện nghĩa vụ thuế đúng quy định và giảm áp lực quản lý kế toán.',
  'Thứ nhất, ghi nhận kế toán. Hỗ trợ hạch toán các nghiệp vụ phát sinh, cập nhật và quản lý sổ sách định kỳ để dữ liệu được ghi nhận có hệ thống.',
  'Thứ hai, kê khai thuế. Lập và nộp các báo cáo thuế theo kỳ, theo dõi thời hạn thực hiện, hỗ trợ doanh nghiệp tuân thủ đúng quy định.',
  'Thứ ba, báo cáo tài chính. Tổng hợp số liệu, kiểm tra thông tin kế toán và lập báo cáo tài chính theo quy định hiện hành.',
  'Thứ tư, quản lý chứng từ. Rà soát hồ sơ, kiểm tra tính đầy đủ và xác định những chứng từ cần bổ sung để hoàn thiện hệ thống kế toán.',
  'Sổ sách rõ ràng, nghĩa vụ thuế được theo dõi đúng hạn và giảm áp lực vận hành, giúp doanh nghiệp có thêm thời gian tập trung phát triển kinh doanh.',
  'Đăng ký tư vấn online miễn phí 30 phút cùng AI Power Finance để trao đổi về hiện trạng kế toán, thuế và giải pháp phù hợp với doanh nghiệp.',
  'Inbox AI Power Finance ngay hôm nay để đặt lịch tư vấn và chủ động kiểm soát công tác kế toán, thuế!',
];

// Audio-driven motion (curriculum recipe 7): RMS per frame of a VO file, normalised, smoothed with
// a fast attack / slow release and clamped, so bars react to the voice without flicker.
function voiceEnvelope(file, offset, dur) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'aresample=48000,asetnsamples=1600,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level', '-f', 'null', '-'], {encoding: 'utf8'});
  const out = (r.stdout || '') + (r.stderr || '');
  const db = [...String(out).matchAll(/RMS_level=(-?[\d.]+|-inf)/g)].map((m) => (m[1] === '-inf' ? -90 : parseFloat(m[1])));
  const env = new Array(dur).fill(0);
  let e = 0;
  for (let f = 0; f < dur; f++) {
    const i = f - offset;
    const raw = i >= 0 && i < db.length ? Math.min(1, Math.max(0, (db[i] + 46) / 32)) : 0;
    e = raw > e ? e + (raw - e) * 0.6 : e + (raw - e) * 0.18;
    env[f] = Math.round(e * 1000) / 1000;
  }
  return env;
}

// VO starts in seconds
const voStart = [VO_START_1];
for (let i = 1; i < 10; i++) voStart.push(voStart[i - 1] + vo[i].speech_end + GAP[i - 1]);
const total = Math.round((voStart[9] + vo[10].speech_end + END_HOLD) * FPS);
const starts = voStart.map((s, i) => (i === 0 ? 0 : Math.round((s - LEAD[i]) * FPS)));

const scenes = [];
const audio = [];
const problems = [];
SCENES.forEach(([id, name, fn], i) => {
  const start = starts[i];
  const end = i < 9 ? starts[i + 1] : total;
  const dur = end - start;
  const voF = Math.round(voStart[i] * FPS) - start;
  const ctx = {dur, voF, v: (s) => voF + Math.round(s * FPS)};
  const out = fn(ctx);
  // every figure on screen is placeholder data: label it where figures appear (claims: status "example")
  if (FIGURES.has(id)) out.layers.push(text('TXT_Note_Illustrative', 'Số liệu minh họa', {id: 'note_ill', fixed: true, x: 1848, y: 1046, text: {weight: 'Medium', size: 16, color: C.ink3, align: 'right', track: 20}, op: K([4, 0, 'EXPO_OUT'], [14, 100])}));
  // DS-3 on every scene: a slow camera push (3 %) through two nulls, the pivot cancelling the drift null's offset so
  // every root layer keeps its own coordinates. Fixed: backgrounds, the adjustment layer, the S04-S07 rail (it stays
  // across those cuts) and the footnote.
  for (const l of out.layers) if (!l.parent && !l.fixed && l.type !== 'bg' && l.type !== 'adjust') l.parent = 'campiv';
  out.layers.unshift(nul('GRP_CameraDrift', {id: 'cam', x: 960, y: 540, s: K([0, 100, 'DRIFT'], [dur, 103])}), nul('GRP_CameraPivot', {id: 'campiv', parent: 'cam', x: -960, y: -540}));
  const sc = {id, name, start, dur, voF, layers: out.layers, markers: out.markers ?? []};
  if (out.env) sc.env = voiceEnvelope(path.join(ROOT, 'assets/vo', `${out.env}.wav`), voF, dur);
  scenes.push(sc);
  audio.push({id: `VO_${String(i + 1).padStart(2, '0')}`, role: 'vo', file: `vo/${vo[i + 1].file}`, start: Math.round(voStart[i] * FPS), db: 0, text: VO_TEXT[i]});
  for (const s of out.sfx ?? []) audio.push({id: `SFX_${id}_${s.file.replace('.wav', '')}_${s.t}`, role: 'sfx', file: `sfx/${s.file}`, start: start + s.t, db: s.db, dur: s.dur});
});
audio.push({id: 'BED_Ambient', role: 'bed', file: 'sfx/bed_ambient.wav', start: 0, db: -30, loop: true, fadeIn: 30, fadeOut: 45});

// ------------------------------------------------------------------ validation (fails the build)
const EASES_OK = (e) => e === 'HOLD' || (Array.isArray(e) && e.length === 4);
const isKeys = (v) => Array.isArray(v) && Array.isArray(v[0]) && v[0].length === 3;
const ANIM = ['x', 'y', 's', 'sx', 'sy', 'rot', 'op', 'blur', 'w', 'h', 'r', 'trimS', 'trimE', 'fill', 'rv', 'gop', 'gblur', 'd'];
for (const sc of scenes) {
  const ids = new Set();
  for (const l of sc.layers) {
    if (ids.has(l.id)) problems.push(`${sc.id}: duplicate id ${l.id}`);
    ids.add(l.id);
  }
  for (const l of sc.layers) {
    if (l.parent && !ids.has(l.parent)) problems.push(`${sc.id}: ${l.id} parent ${l.parent} missing`);
    if (l.type === 'null' && l.op !== undefined) problems.push(`${sc.id}: null ${l.id} uses op (AE parents do not pass opacity); use gop`);
    if (l.matte) {
      const mt = sc.layers.find((m) => m.id === l.matte);
      const transforms = (x) => ['rot', 's', 'sx', 'sy', 'rx', 'ry'].some((k) => x[k] !== undefined && x[k] !== 0 && x[k] !== 100);
      if (!mt || mt.parent !== l.parent || transforms(mt) || transforms(l)) problems.push(`${sc.id}: ${l.id} matte ${l.matte} must share its parent, and neither may rotate or scale itself (preview clips by translation)`);
    }
    for (const k of ANIM) {
      const v = l[k];
      if (!isKeys(v)) continue;
      v.forEach((key, j) => {
        if (j < v.length - 1 && !EASES_OK(key[2])) problems.push(`${sc.id}: ${l.id}.${k} key ${j} has no named ease`);
        if (j > 0 && key[0] <= v[j - 1][0]) problems.push(`${sc.id}: ${l.id}.${k} keys not increasing at ${j}`);
      });
    }
    if (l.text?.color && isKeys(l.text.color) && l.text.color.length !== 2) problems.push(`${sc.id}: ${l.id} text colour needs exactly 2 keys`);
    if (isKeys(l.d) && new Set(l.d.map((k) => k[1].match(/-?\d+(\.\d+)?/g).length)).size !== 1) problems.push(`${sc.id}: ${l.id} path keys must keep the same vertex count`);
  }
}
// glyph coverage for every on-screen string (curriculum §8 Vietnamese test)
const {measure} = await import('./measure.mjs');
const SAMPLE = 'Đặng Thị Ánh — Ắ Ằ Ẳ Ẵ Ặ · Ấ Ầ Ẩ Ẫ Ậ · Ơ Ờ Ở Ỡ Ợ · Ư Ừ Ử Ữ Ự · 0123456789';
let textLayers = 0;
for (const sc of scenes) for (const l of sc.layers) if (l.type === 'text') textLayers++;

const timeline = {
  meta: {title: 'AIPOWER Finance – Kế toán thuế định kỳ', fps: FPS, width: W, height: H, duration: total, voice: 'Vbee hn_male_minhquan_yt-stable (HN - Minh Quân)', glyphSample: SAMPLE},
  palette: C,
  fonts: ['BeVietnamPro-Regular', 'BeVietnamPro-Medium', 'BeVietnamPro-SemiBold', 'BeVietnamPro-Bold', 'BeVietnamPro-ExtraBold'],
  scenes,
  audio,
  fadeOut: {start: total - 20, dur: 20, color: C.bg}, // to the light ground, never black
};
fs.writeFileSync(path.join(HERE, 'timeline.json'), JSON.stringify(timeline));
const nLayers = scenes.reduce((a, s) => a + s.layers.length, 0);
console.log(`timeline: ${total} f (${(total / FPS).toFixed(2)} s), ${scenes.length} scenes, ${nLayers} layers (${textLayers} text), ${audio.length} audio cues`);
scenes.forEach((s) => console.log(`  ${s.id} ${s.name.padEnd(26)} start ${String(s.start).padStart(4)}  dur ${String(s.dur).padStart(3)}  vo@${s.voF}  layers ${s.layers.length}`));
if (problems.length) {
  console.error('VALIDATION FAILED:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('validation: ok');
