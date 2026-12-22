// Lays the 29 VO clips on the timeline (gaps chosen per beat, not by rule) and writes remotion/src/timeline.json.
// Rows = the script's 32 rows (ids 1-26, 33-36, 27, 37); rows 2-3, 7-8, 11-12 share one clip and split on the measured pause.
// Also extracts the logo's vector pieces into remotion/src/logo.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FPS = 30;
const vo = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/vo/vo_analysis.json'), 'utf8'));

// [clip, gap before it in seconds]. Long gaps = section turns (problem cards, brand, finale); short = inside a thought.
// Script v2 (1:58): the problem-5 block (old rows 27-32) is gone; rows keep their old ids, so script rows 27-31 are ids 33-37.
// VO regenerated at Vbee speed 1.1; the pauses between lines are kept as they were.
const PLAN = [
  ['c01', 0.8], ['c02', 0.4], ['c04', 1.05],
  ['c05', 1.25], ['c06', 0.35], ['c07', 0.45], ['c09', 0.35],
  ['c10', 2.0], ['c11', 0.35], ['c13', 0.45], ['c14', 0.35],
  ['c15', 1.25], ['c16', 0.35], ['c17', 0.27], ['c18', 0.4], ['c19', 0.33], ['c20', 0.43],
  ['c21', 1.2], ['c22', 0.35], ['c23', 0.27], ['c24', 0.39], ['c25', 0.33], ['c26', 0.43],
  ['c33', 1.1], ['c34', 0.43], ['c35', 0.47], ['c36', 1.05],
  ['c27', 0.6], // the client wall (id 27): asked for at 0:52, then moved by the user into the closing segment, before the CTA
  ['c37', 0.55],
];
const TAIL = 3.0; // end card holds long enough to read
// Row splits inside merged clips (seconds into the clip, = end of the measured pause).
const SPLIT = {c02: {row: 3, at: 3.46}, c07: {row: 8, at: 3.31}, c11: {row: 12, at: 2.95}};

// Section turns sit on the score's beat grid (120 BPM = 15 frames), so cuts land on the beat and the music never stumbles
// where one section hands over to the next. Value = the scene's lead in frames. The gap moves by at most half a beat
// (never under 0.28 s). The brand card (c04) sets the grid.
const LOCK = {c04: 8, c05: 0, c06: 0, c10: 0, c11: 0, c27: 0, c15: 0, c16: 0, c21: 0, c22: 0, c33: 0, c34: 0, c36: 0, c37: 0};
const BEAT_F = 15;
let grid = null;

let t = 0;
const clips = [];
const rows = {};
for (const [id, gap] of PLAN) {
  t += gap;
  const a = vo[`${id}.wav`];
  if (id in LOCK) {
    const spoken = t - gap;
    let cut = Math.round(t * FPS) - LOCK[id];
    if (grid === null) grid = cut;
    cut = grid + Math.round((cut - grid) / BEAT_F) * BEAT_F;
    while ((cut + LOCK[id]) / FPS - spoken < 0.28) cut += BEAT_F;
    t = (cut + LOCK[id]) / FPS;
  }
  const start = t;
  clips.push({id, file: `vo/${id}.wav`, from: Math.round(start * FPS), dur: Math.ceil(a.dur * FPS), pauses: a.pauses});
  const row = Number(id.slice(1));
  const sp = SPLIT[id];
  rows[row] = {from: start, speechEnd: start + a.speech_end, pauses: a.pauses.map(([p, q]) => [start + p, start + q])};
  if (sp) {
    rows[row].speechEnd = start + sp.at - 0.25;
    rows[sp.row] = {from: start + sp.at, speechEnd: start + a.speech_end, pauses: []};
  }
  t = start + a.speech_end;
}
const total = t + TAIL;
// A row's visual window runs until the next row starts (or film end).
const ids = Object.keys(rows).map(Number).sort((x, y) => rows[x].from - rows[y].from); // film order, not id order
const out = {};
ids.forEach((r, i) => {
  const next = i + 1 < ids.length ? rows[ids[i + 1]].from : total;
  const f = (s) => Math.round(s * FPS);
  out[r] = {from: f(rows[r].from), to: f(next), speechEnd: f(rows[r].speechEnd), pauses: rows[r].pauses.map(([p, q]) => [f(p), f(q)])};
});
const timeline = {fps: FPS, width: 1920, height: 1080, durationInFrames: Math.round(total * FPS), clips, rows: out};
fs.writeFileSync(path.join(ROOT, 'remotion/src/timeline.json'), JSON.stringify(timeline, null, 1));

// Logo pieces (vector), from the brand SVG: 4 mark polygons, the ring node, wordmark paths.
const svg = fs.readFileSync(path.join(ROOT, 'assets/img/LOGO_Main_AIPOWER_FINANCE.svg'), 'utf8');
const polys = [...svg.matchAll(/<polygon[^>]*points="([^"]+)"/g)].map((m) => m[1].trim());
const paths = [...svg.matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);
fs.writeFileSync(path.join(ROOT, 'remotion/src/logo.json'), JSON.stringify({viewBox: [0, 0, 755.25, 90.93], polys, ring: {cx: 95.57, cy: 58.5, r: 6.69, r2: 4.57}, words: paths}, null, 1));

console.log(`total ${total.toFixed(2)} s = ${timeline.durationInFrames} f`);
for (const r of ids) console.log(String(r).padStart(2), (out[r].from / FPS).toFixed(2).padStart(7), '→', (out[r].to / FPS).toFixed(2).padStart(7), `(${((out[r].to - out[r].from) / FPS).toFixed(2)} s)`);
