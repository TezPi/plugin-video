// Runs ae/AIPOWER_KeToanThueDinhKy_build.jsx against a small mock of the After Effects object model.
// It cannot prove After Effects behaviour; it proves the script runs end to end, only uses the
// matchNames listed here, gives every key an ease array of the right length, and parents correctly.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const JSX = path.join(HERE, 'AIPOWER_KeToanThueDinhKy_build.jsx');
const errors = [];
const counts = {layers: 0, keys: 0, exprs: 0, eases: 0, rangeSel: 0, exprSel: 0, repeaters: 0, trims: 0, masks: 0, cams: 0, mattes: 0, d3: 0, audio: 0};

// matchName -> [kind, dims] ; kind: 'group' (indexed, addProperty allowed) or 'prop'
const P = (d) => ['prop', d];
const G = ['group'];
const KNOWN = {
  'ADBE Transform Group': G, 'ADBE Anchor Point': P(2), 'ADBE Position': P(2), 'ADBE Position_0': P(1), 'ADBE Position_1': P(1), 'ADBE Position_2': P(1), 'ADBE Scale': P(2), 'ADBE Rotate Z': P(1), 'ADBE Rotate X': P(1), 'ADBE Rotate Y': P(1), 'ADBE Opacity': P(1),
  'ADBE Effect Parade': G, 'ADBE Mask Parade': G, 'ADBE Mask Atom': G, 'ADBE Mask Shape': P(1),
  'ADBE Slider Control': G, 'ADBE Slider Control-0001': P(1), 'ADBE Color Control': G, 'ADBE Color Control-0001': ['color', 4],
  'ADBE Drop Shadow': G, 'ADBE Drop Shadow-0001': ['color', 4], 'ADBE Drop Shadow-0002': P(1), 'ADBE Drop Shadow-0003': P(1), 'ADBE Drop Shadow-0004': P(1), 'ADBE Drop Shadow-0005': P(1),
  'ADBE Gaussian Blur 2': G, 'ADBE Gaussian Blur 2-0001': P(1),
  'ADBE Ramp': G, 'ADBE Ramp-0001': P(2), 'ADBE Ramp-0002': ['color', 4], 'ADBE Ramp-0003': P(2), 'ADBE Ramp-0004': ['color', 4], 'ADBE Ramp-0005': P(1),
  'ADBE Root Vectors Group': G, 'ADBE Vector Group': G, 'ADBE Vectors Group': G, 'ADBE Vector Transform Group': G, 'ADBE Vector Rotation': P(1),
  'ADBE Vector Shape - Rect': G, 'ADBE Vector Rect Size': P(2), 'ADBE Vector Rect Position': P(2), 'ADBE Vector Rect Roundness': P(1),
  'ADBE Vector Shape - Ellipse': G, 'ADBE Vector Ellipse Size': P(2), 'ADBE Vector Ellipse Position': P(2),
  'ADBE Vector Shape - Group': G, 'ADBE Vector Shape': P(1),
  'ADBE Vector Filter - Trim': G, 'ADBE Vector Trim Start': P(1), 'ADBE Vector Trim End': P(1), 'ADBE Vector Trim Offset': P(1),
  'ADBE Vector Graphic - Stroke': G, 'ADBE Vector Stroke Color': ['color', 4], 'ADBE Vector Stroke Opacity': P(1), 'ADBE Vector Stroke Width': P(1), 'ADBE Vector Stroke Line Cap': P(1), 'ADBE Vector Stroke Line Join': P(1), 'ADBE Vector Stroke Dashes': G, 'ADBE Vector Stroke Dash 1': P(1), 'ADBE Vector Stroke Gap 1': P(1),
  'ADBE Vector Graphic - Fill': G, 'ADBE Vector Fill Color': ['color', 4], 'ADBE Vector Fill Opacity': P(1),
  'ADBE Vector Filter - Repeater': G, 'ADBE Vector Repeater Copies': P(1), 'ADBE Vector Repeater Transform': G, 'ADBE Vector Repeater Position': P(2), 'ADBE Vector Repeater Anchor': P(2), 'ADBE Vector Repeater Rotation': P(1),
  'ADBE Text Properties': G, 'ADBE Text Document': ['doc', 1], 'ADBE Text Animators': G, 'ADBE Text Animator': G, 'ADBE Text Animator Properties': G, 'ADBE Text Selectors': G,
  'ADBE Text Position 3D': P(3), 'ADBE Text Scale 3D': P(3), 'ADBE Text Opacity': P(1), 'ADBE Text Blur': P(2), 'ADBE Text Tracking Amount': P(1), 'ADBE Text Fill Color': ['color', 4],
  'ADBE Text Selector': G, 'ADBE Text Range Advanced': G, 'ADBE Text Range Units': P(1), 'ADBE Text Range Type2': P(1), 'ADBE Text Index Start': P(1), 'ADBE Text Index End': P(1), 'ADBE Text Selector Max Amount': P(1),
  'ADBE Text Expressible Selector': G, 'ADBE Text Expressible Amount': P(3),
  'ADBE Text More Options': G, 'ADBE Text Anchor Point Option': P(1),
  'ADBE Audio Group': G, 'ADBE Audio Levels': P(2),
  'ADBE Camera Options Group': G, 'ADBE Camera Zoom': P(1),
};
// children that exist without addProperty
const AUTO = {
  'ADBE Transform Group': ['ADBE Anchor Point', 'ADBE Position', 'ADBE Position_0', 'ADBE Position_1', 'ADBE Position_2', 'ADBE Scale', 'ADBE Rotate Z', 'ADBE Rotate X', 'ADBE Rotate Y', 'ADBE Opacity'],
  'ADBE Slider Control': ['ADBE Slider Control-0001'], 'ADBE Color Control': ['ADBE Color Control-0001'],
  'ADBE Drop Shadow': ['ADBE Drop Shadow-0001', 'ADBE Drop Shadow-0002', 'ADBE Drop Shadow-0003', 'ADBE Drop Shadow-0004', 'ADBE Drop Shadow-0005'],
  'ADBE Gaussian Blur 2': ['ADBE Gaussian Blur 2-0001'], 'ADBE Ramp': ['ADBE Ramp-0001', 'ADBE Ramp-0002', 'ADBE Ramp-0003', 'ADBE Ramp-0004', 'ADBE Ramp-0005'],
  'ADBE Vector Group': ['ADBE Vectors Group', 'ADBE Vector Transform Group'], 'ADBE Vector Transform Group': ['ADBE Vector Rotation'],
  'ADBE Vector Shape - Rect': ['ADBE Vector Rect Size', 'ADBE Vector Rect Position', 'ADBE Vector Rect Roundness'], 'ADBE Vector Shape - Ellipse': ['ADBE Vector Ellipse Size', 'ADBE Vector Ellipse Position'],
  'ADBE Vector Shape - Group': ['ADBE Vector Shape'], 'ADBE Vector Filter - Trim': ['ADBE Vector Trim Start', 'ADBE Vector Trim End', 'ADBE Vector Trim Offset'],
  'ADBE Vector Graphic - Stroke': ['ADBE Vector Stroke Color', 'ADBE Vector Stroke Opacity', 'ADBE Vector Stroke Width', 'ADBE Vector Stroke Line Cap', 'ADBE Vector Stroke Line Join', 'ADBE Vector Stroke Dashes'],
  'ADBE Vector Graphic - Fill': ['ADBE Vector Fill Color', 'ADBE Vector Fill Opacity'],
  'ADBE Vector Filter - Repeater': ['ADBE Vector Repeater Copies', 'ADBE Vector Repeater Transform'], 'ADBE Vector Repeater Transform': ['ADBE Vector Repeater Position', 'ADBE Vector Repeater Anchor', 'ADBE Vector Repeater Rotation'],
  'ADBE Text Properties': ['ADBE Text Document', 'ADBE Text Animators', 'ADBE Text More Options'], 'ADBE Text More Options': ['ADBE Text Anchor Point Option'],
  'ADBE Text Animator': ['ADBE Text Animator Properties', 'ADBE Text Selectors'],
  'ADBE Text Selector': ['ADBE Text Range Advanced', 'ADBE Text Index Start', 'ADBE Text Index End'], 'ADBE Text Range Advanced': ['ADBE Text Range Units', 'ADBE Text Range Type2', 'ADBE Text Selector Max Amount'],
  'ADBE Text Expressible Selector': ['ADBE Text Range Type2', 'ADBE Text Expressible Amount'],
  'ADBE Mask Atom': ['ADBE Mask Shape'], 'ADBE Audio Group': ['ADBE Audio Levels'], 'ADBE Camera Options Group': ['ADBE Camera Zoom'],
};
class Prop {
  constructor(mn, layer, parent) {
    if (!KNOWN[mn]) errors.push(`unknown matchName ${mn}`);
    this.matchName = mn;
    this.name = mn;
    this.layer = layer;
    this.parentProperty = parent;
    this.kind = KNOWN[mn]?.[0] ?? 'prop';
    this.dims = KNOWN[mn]?.[1] ?? 1;
    this.kids = [];
    this.keys = [];
    this.expression = '';
    this.expressionError = '';
    this.value = this.kind === 'doc' ? {} : 0;
    for (const c of AUTO[mn] ?? []) this.kids.push(new Prop(c, layer, this));
  }
  get numProperties() { return this.kids.length; }
  get numKeys() { return this.keys.length; }
  property(k) {
    if (typeof k === 'number') {
      if (k < 1 || k > this.kids.length) throw new Error(`property(${k}) out of range on ${this.matchName}`);
      return this.kids[k - 1];
    }
    const hit = this.kids.find((c) => c.matchName === k || c.name === k);
    if (!hit) throw new Error(`property("${k}") missing on ${this.matchName}`);
    return hit;
  }
  addProperty(mn) {
    if (this.kind !== 'group') throw new Error(`addProperty on non-group ${this.matchName}`);
    const p = new Prop(mn, this.layer, this);
    this.kids.push(p);
    if (mn === 'ADBE Text Selector') counts.rangeSel++;
    if (mn === 'ADBE Text Expressible Selector') counts.exprSel++;
    if (mn === 'ADBE Vector Filter - Repeater') counts.repeaters++;
    if (mn === 'ADBE Vector Filter - Trim') counts.trims++;
    if (mn === 'ADBE Mask Atom') counts.masks++;
    return p;
  }
  get propertyValueType() { return this.kind === 'color' ? 'COLOR' : this.dims; }
  checkVal(v) {
    if (this.kind === 'doc') return;
    const n = Array.isArray(v) ? v.length : 1;
    const want = this.matchName === 'ADBE Scale' || this.matchName === 'ADBE Position' ? (this.layer.threeDLayer ? 3 : 2) : this.matchName === 'ADBE Anchor Point' ? [2, 3] : this.dims;
    if (this.matchName === 'ADBE Mask Shape' || this.matchName === 'ADBE Vector Shape') return;
    if (Array.isArray(want) ? !want.includes(n) : n !== want) errors.push(`${this.layer.name}: ${this.matchName} got ${n} dims, wants ${want}`);
    (Array.isArray(v) ? v : [v]).forEach((x) => { if (typeof x !== 'number' || !isFinite(x)) errors.push(`${this.layer.name}: ${this.matchName} non-finite value ${x}`); });
  }
  setValue(v) { this.checkVal(v); this.value = v; }
  setValueAtTime(t, v) { this.checkVal(v); this.keys.push({t, v}); this.keys.sort((a, b) => a.t - b.t); counts.keys++; }
  nearestKeyIndex(t) { let best = 1, d = 1e9; this.keys.forEach((k, i) => { if (Math.abs(k.t - t) < d) { d = Math.abs(k.t - t); best = i + 1; } }); return best; }
  easeLen() { return this.kind === 'color' ? 1 : this.matchName === 'ADBE Scale' ? (this.layer.threeDLayer ? 3 : 2) : this.dims; }
  keyInTemporalEase(k) { return new Array(this.easeLen()).fill(0); }
  keyInInterpolationType() { return 1; }
  setInterpolationTypeAtKey(k) { if (k < 1 || k > this.keys.length) errors.push(`bad key index ${k} on ${this.matchName}`); }
  setTemporalContinuousAtKey() {}
  setTemporalAutoBezierAtKey() {}
  setTemporalEaseAtKey(k, a, b) {
    counts.eases++;
    if (k < 1 || k > this.keys.length) errors.push(`ease on bad key ${k} ${this.matchName}`);
    if (a.length !== this.easeLen() || b.length !== this.easeLen()) errors.push(`${this.layer.name}: ${this.matchName} ease arrays ${a.length}/${b.length}, wants ${this.easeLen()}`);
    [...a, ...b].forEach((e) => { if (!(e instanceof KeyframeEase) || !isFinite(e.speed) || e.influence < 0.1 || e.influence > 100) errors.push(`${this.layer.name}: bad ease ${JSON.stringify(e)} on ${this.matchName}`); });
  }
  set dimensionsSeparated(v) { this._sep = v; }
  get dimensionsSeparated() { return this._sep; }
}
class KeyframeEase { constructor(speed, influence) { this.speed = speed; this.influence = influence; } }
class Layer {
  constructor(comp, kind, src) {
    this.comp = comp;
    this.kind = kind;
    this.name = kind;
    this.threeDLayer = kind === 'camera';
    this.source = src;
    this.width = src?.width ?? 100;
    this.height = src?.height ?? 100;
    this.props = {};
    for (const g of ['ADBE Transform Group', 'ADBE Effect Parade', 'ADBE Mask Parade', 'ADBE Root Vectors Group', 'ADBE Text Properties', 'ADBE Audio Group', 'ADBE Camera Options Group']) this.props[g] = new Prop(g, this, null);
    counts.layers++;
  }
  property(mn) { const p = this.props[mn]; if (!p) throw new Error(`layer property ${mn}`); return p; }
  set parent(p) { if (p && !(p instanceof Layer)) errors.push(`parent not a layer on ${this.name}`); if (p && p.comp !== this.comp) errors.push(`cross-comp parent ${this.name}`); this._parent = p; }
  get parent() { return this._parent; }
  setTrackMatte(m) { counts.mattes++; this.matte = m; }
}
class Comp {
  constructor(name, w, h, par, dur, fps) { Object.assign(this, {name, width: w, height: h, duration: dur, frameRate: fps}); this.layerList = []; const self = this; this.markerProperty = {setValueAtTime() {}}; this.layers = { add: (s) => self.push(new Layer(self, 'av', s)), addShape: () => self.push(new Layer(self, 'shape')), addText: () => self.push(new Layer(self, 'text')), addNull: () => self.push(new Layer(self, 'null')), addSolid: () => self.push(new Layer(self, 'solid')), addCamera: () => { counts.cams++; return self.push(new Layer(self, 'camera')); } }; }
  push(l) { this.layerList.unshift(l); return l; }
  openInViewer() {}
}
function pngSize(f) { const b = fs.readFileSync(f); return {width: b.readUInt32BE(16), height: b.readUInt32BE(20)}; }
const app = {
  project: {
    expressionEngine: 'javascript-1.0',
    numItems: 0,
    items: {addComp: (...a) => new Comp(...a), addFolder: (n) => ({name: n})},
    importFile: (io) => { const f = io.file.fsName; if (!fs.existsSync(f)) throw new Error('missing ' + f); const it = {file: f, mainSource: {}}; if (f.endsWith('.png')) Object.assign(it, pngSize(f)); else counts.audio++; return it; },
    save: (f) => { app.saved = f.fsName; },
  },
  beginUndoGroup() {}, endUndoGroup() {},
};
class File { constructor(p) { this.fsName = path.resolve(p); } get parent() { return new File(path.dirname(this.fsName)); } get exists() { return fs.existsSync(this.fsName); } }
let alerted = '';
const ctx = {
  app, File, KeyframeEase, ImportOptions: class { constructor(f) { this.file = f; } }, Shape: class { constructor() { this.vertices = []; this.closed = true; } }, MarkerValue: class { constructor(c) { this.comment = c; } },
  KeyframeInterpolationType: {LINEAR: 6612, BEZIER: 6613, HOLD: 6614}, ParagraphJustification: {LEFT_JUSTIFY: 1, CENTER_JUSTIFY: 2, RIGHT_JUSTIFY: 3}, TrackMatteType: {ALPHA: 1},
  $: {fileName: JSX}, alert: (m) => { alerted = m; },
};
const src = fs.readFileSync(JSX, 'utf8').replace(/^#target.*$/m, '');
vm.runInNewContext(src, ctx, {filename: JSX});
// tally expressions and 3D layers from the data
const data = ctx.SFT_DATA;
for (const s of data.scenes) for (const l of s.layers) { if (l.d3) counts.d3++; }
console.log('alert:', alerted.split('\n')[0]);
console.log('counts:', JSON.stringify(counts));
console.log('saved:', app.saved ? path.relative(ROOT, app.saved) : 'NO');
if (!alerted.startsWith('build: ok')) errors.push('build did not finish: ' + alerted.slice(0, 300));
if (errors.length) {
  console.error(`MOCK FAILED (${errors.length}):\n  ` + [...new Set(errors)].slice(0, 30).join('\n  '));
  process.exit(1);
}
console.log('mock AE: ok');
