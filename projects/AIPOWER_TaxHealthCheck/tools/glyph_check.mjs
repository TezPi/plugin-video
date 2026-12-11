// Curriculum › typography §8: every glyph on screen must exist in the font it is set in (no silent fallback),
// plus the Vietnamese stack test sample in every weight. Exit 1 on a missing glyph.
import { readFileSync } from 'node:fs';
const FM = JSON.parse(readFileSync(new URL('../timeline/font_metrics.json', import.meta.url), 'utf8'));
const T = JSON.parse(readFileSync(new URL('../timeline/timeline.json', import.meta.url), 'utf8'));
const W = { R: 'Regular', M: 'Medium', SB: 'SemiBold', B: 'Bold', XB: 'ExtraBold' };
const SAMPLE = 'Đặng Thị Ánh — Ắ Ằ Ẳ Ẵ Ặ · Ấ Ầ Ẩ Ẫ Ậ · Ơ Ờ Ở Ỡ Ợ · Ư Ừ Ử Ữ Ự · 0123456789';
const miss = new Map();
const check = (str, w, where) => { for (const ch of str.normalize('NFC')) if (!/\s/.test(ch) && FM[w].adv[ch] == null) miss.set(`${ch} U+${ch.codePointAt(0).toString(16).toUpperCase()} (${w})`, where); };
let n = 0;
for (const c of [...T.comps, T.master]) for (const L of c.layers) if (L.type === 'text') { check(L.str, W[L.font], `${c.id}/${L.id}`); n++; }
for (const w of Object.values(W)) check(SAMPLE, w, 'test sample');
for (const [k, v] of miss) console.log('MISSING', k, 'in', v);
console.log(`glyph check: ${n} text layers + test sample × 5 weights, ${miss.size} missing`);
process.exit(miss.size ? 1 : 0);
