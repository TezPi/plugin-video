// Text measurement with HarfBuzz (same shaping family as the browser), so layouts that
// depend on text width (pills, selection boxes, carets, centring per word) agree in
// Remotion and After Effects. Widths are in px at the given size, tracking in AE units (1/1000 em).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import * as hb from 'harfbuzzjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FONT_DIR = path.join(HERE, '..', 'assets', 'fonts');
const faces = {};

function font(weight) {
  if (!faces[weight]) {
    const data = fs.readFileSync(path.join(FONT_DIR, `BeVietnamPro-${weight}.ttf`));
    const blob = new hb.Blob(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
    const face = new hb.Face(blob);
    faces[weight] = {face, font: new hb.Font(face), upem: face.upem};
  }
  return faces[weight];
}

// Cluster-level advances: returns {width, adv: [px per UTF-16 code unit index start]}
export function measure(text, weight, size, tracking = 0) {
  const f = font(weight);
  const buf = new hb.Buffer();
  buf.addText(text);
  buf.guessSegmentProperties();
  hb.shape(f.font, buf);
  const glyphs = buf.getGlyphPositions().map((g) => ({ax: g.xAdvance ?? g.x_advance}));
  const scale = size / f.upem;
  const track = (tracking / 1000) * size;
  // AE and CSS add tracking after every character, including the last one
  const chars = Array.from(text);
  let width = 0;
  for (const g of glyphs) width += g.ax * scale;
  width += track * chars.length;
  return {width, perChar: chars.length ? width / chars.length : 0};
}

// x offset (left edge) of each word of a single line, plus total width
export function wordLayout(text, weight, size, tracking = 0) {
  const words = text.split(' ');
  const space = measure(' ', weight, size, tracking).width;
  const xs = [];
  let x = 0;
  const widths = [];
  for (let i = 0; i < words.length; i++) {
    xs.push(x);
    const w = measure(words[i], weight, size, tracking).width;
    widths.push(w);
    x += w + (i < words.length - 1 ? space : 0);
  }
  return {words, xs, widths, width: x, space};
}

// prefix widths for a caret that follows typing, per character
export function prefixWidths(text, weight, size, tracking = 0) {
  const chars = Array.from(text);
  const out = [0];
  for (let i = 1; i <= chars.length; i++) out.push(measure(chars.slice(0, i).join(''), weight, size, tracking).width);
  return out;
}

export const METRICS = {ascent: 1.0, descent: 0.265, cap: 0.74, xh: 0.53};
