// Smoke test: run the generated .jsx against a minimal After Effects DOM mock in Node.
// Catches runtime errors, bad data shapes, wrong ease arrays, unparseable expressions. Not a substitute for a real AE run.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const SPATIAL = new Set(['ADBE Position', 'ADBE Anchor Point', 'ADBE Vector Rect Position', 'ADBE Vector Ellipse Position']);
const PVT = { NO_VALUE: 0, ThreeD_SPATIAL: 1, ThreeD: 2, TwoD_SPATIAL: 3, TwoD: 4, OneD: 5, COLOR: 6, CUSTOM_VALUE: 7, MARKER: 8, LAYER_INDEX: 9, MASK_INDEX: 10, SHAPE: 11, TEXT_DOCUMENT: 12 };
const ALL = [];
const stats = { layers: 0, keys: 0, exprs: [], eases: 0, comps: 0, imports: 0, parents: 0 };

class Prop {
  constructor(mn, parent) { this.matchName = mn; this.name = mn; this.parentProperty = parent; this.kids = []; this.keys = []; this.value = undefined; this._expr = ''; this.dim3 = false; ALL.push(this); }
  get propertyIndex() { return this.parentProperty.kids.indexOf(this) + 1; }
  get propertyValueType() {
    if (/Color|Ramp-000[24]|Drop Shadow-0001/.test(this.matchName)) return PVT.COLOR;
    if (SPATIAL.has(this.matchName)) return this.dim3 ? PVT.ThreeD_SPATIAL : PVT.TwoD_SPATIAL;
    const v = this.keys[0]?.v ?? this.value;
    return Array.isArray(v) ? (v.length === 3 ? PVT.ThreeD : PVT.TwoD) : PVT.OneD;
  }
  get isSpatial() { return SPATIAL.has(this.matchName); }
  get numKeys() { return this.keys.length; }
  set expression(s) { new Function('value', 'time', 'textIndex', 'textTotal', 'thisLayer', 'thisComp', s); stats.exprs.push(s); this._expr = s; }
  get expression() { return this._expr; }
  property(k) {
    if (typeof k === 'number') { assert(k >= 1, 'index 0 used on ' + this.matchName); return this.kids[k - 1] || null; }
    let c = this.kids.find((p) => p.matchName === k || p.name === k);
    if (!c) { c = new Prop(k, this); this.kids.push(c); }
    return c;
  }
  canAddProperty() { return true; }
  addProperty(mn) { const p = new Prop(mn, this); this.kids.push(p); return p; }
  check(v) {
    if (this.propertyValueType === PVT.COLOR) assert(Array.isArray(v) && v.length === 4 && v.every((x) => x >= 0 && x <= 1), 'bad colour ' + this.matchName + ' ' + v);
    if (Array.isArray(v)) assert(v.every(Number.isFinite), 'NaN in ' + this.matchName);
    else if (typeof v === 'number') assert(Number.isFinite(v), 'NaN in ' + this.matchName);
  }
  setValue(v) { this.check(v); this.value = v; }
  setValueAtTime(t, v) { this.check(v); this.keys.push({ t, v }); this.keys.sort((a, b) => a.t - b.t); stats.keys++; }
  keyInTemporalEase() { const v = this.keys[0].v; const t = this.propertyValueType; return new Array(t === PVT.COLOR || this.isSpatial || !Array.isArray(v) ? 1 : v.length).fill(0); }
  setInterpolationTypeAtKey(k) { assert(k >= 1 && k <= this.keys.length); }
  setTemporalContinuousAtKey(k, b) { if (b) stats.continuous = (stats.continuous || 0) + 1; } setTemporalAutoBezierAtKey() {} setSpatialContinuousAtKey() {} setSpatialAutoBezierAtKey() {}
  setSpatialTangentsAtKey(k, a, b) { assert(a.length === (this.dim3 ? 3 : 2), 'tangent dims ' + this.matchName); }
  setTemporalEaseAtKey(k, i, o) {
    assert(k >= 1 && k <= this.keys.length, 'key index');
    const n = this.keyInTemporalEase(k).length;
    assert(i.length === n && o.length === n, `ease dims ${this.matchName}: ${i.length}/${n}`);
    for (const e of [...i, ...o]) assert(e.influence >= 0.1 && e.influence <= 100 && Number.isFinite(e.speed), 'ease range ' + JSON.stringify(e));
    stats.eases++;
  }
}
class Layer extends Prop {
  constructor(kind, comp) { super('Layer', null); this.kind = kind; this.comp = comp; this.threeD = false; }
  set threeDLayer(b) { this.threeD = b; for (const mn of ['ADBE Position', 'ADBE Anchor Point']) this.property('ADBE Transform Group').property(mn).dim3 = b; }
  get threeDLayer() { return this.threeD; }
  setParentWithJump(p) { assert(p instanceof Layer && p !== this); this.parent = p; stats.parents++; }
  moveToEnd() {}
}
const td = () => ({ resetCharStyle() {}, font: '', fontSize: 0 });
class Comp {
  constructor(name, w, h, pa, dur, fps) { Object.assign(this, { name, w, h, dur, fps }); this.list = []; this.markerProperty = new Prop('ADBE Marker', null); stats.comps++;
    const mk = (kind) => { const l = new Layer(kind, this); this.list.unshift(l); stats.layers++; return l; };
    this.layers = {
      addShape: () => mk('shape'), addNull: () => mk('null'), addSolid: (c) => { assert(c.length === 3); return mk('solid'); },
      addText: (s) => { assert(!/\n/.test(s), 'newline left in text'); const l = mk('text'); l.property('ADBE Text Properties').property('ADBE Text Document').value = td(); return l; },
      add: (item) => { assert(item, 'add(undefined): missing footage/comp'); return mk(item instanceof Comp ? 'comp' : 'footage'); },
    };
  }
  get duration() { return this.dur; }
  openInViewer() {}
}
const ctx = {
  app: { project: { expressionEngine: 'javascript-1.0', numItems: 0, file: null,
    items: { addFolder: (n) => ({ name: n }), addComp: (...a) => new Comp(...a) },
    importFile: (io) => { stats.imports++; return { file: io.file }; }, save(f) { this.file = f; } },
    beginUndoGroup() {}, endUndoGroup() {} },
  $: { fileName: new URL('./AIPOWER_TaxHealthCheck_build.jsx', import.meta.url).pathname },
  File: class { constructor(p) { this.fsName = p; this.exists = true; } get parent() { return new ctx.Folder(this.fsName.replace(/\/[^/]+$/, '')); } },
  Folder: class { constructor(p) { this.fsName = p; this.exists = true; } get parent() { return new ctx.Folder(this.fsName.replace(/\/[^/]+$/, '')); } static selectDialog() { return null; } },
  ImportOptions: class { constructor(f) { this.file = f; } },
  KeyframeEase: class { constructor(speed, influence) { this.speed = speed; this.influence = influence; } },
  Shape: class {}, MarkerValue: class { constructor(c) { this.comment = c; } },
  KeyframeInterpolationType: { LINEAR: 6612, BEZIER: 6613, HOLD: 6614 },
  PropertyValueType: PVT, ParagraphJustification: { LEFT_JUSTIFY: 1, CENTER_JUSTIFY: 2, RIGHT_JUSTIFY: 3 },
  clearOutput() {}, writeLn() {}, alert: (m) => { ctx.result = m; },
};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('./AIPOWER_TaxHealthCheck_build.jsx', import.meta.url), 'utf8'), ctx);
console.log(ctx.result);
console.log(`comps ${stats.comps} · layers ${stats.layers} · keys ${stats.keys} · eased keys ${stats.eases} · expressions ${stats.exprs.length} · parents ${stats.parents} · imports ${stats.imports}`);
assert(/build: ok/.test(ctx.result) && /\n0 warning/.test(ctx.result), 'build reported warnings');

// reveal expression must match the preview maths: amount 100 before start, 0 after start+dur
const rev = stats.exprs.find((s) => s.includes('var S=['));
const f = (t, i) => vm.runInNewContext(rev, { time: t, textIndex: i, thisComp: { frameDuration: 1 / 30 } }); // expression value = last statement
const S0 = +rev.match(/var S=\[(\d+)/)[1], dur = +rev.match(/S\[i\]\)\/(\d+);/)[1];
assert.equal(f((S0 - 1) / 30, 1), 100); assert.equal(f((S0 + dur) / 30, 1), 0);
assert(f((S0 + dur / 2) / 30, 1) < 20, 'EXPO_OUT should be past 80 % at mid-time');
// curriculum features must be present in the build, not just compile
const n = (mn, pred = () => true) => ALL.filter((p) => p.matchName === mn && pred(p)).length;
const sep = n('ADBE Position_0', (p) => p.keys.length > 1), rangeSel = n('ADBE Text Selector'), amt = n('ADBE Text Selector Max Amount', (p) => p.keys.length > 0);
const pal = stats.exprs.filter((s) => s.startsWith('comp("CTRL_Palette")')).length;
console.log(`curriculum: separated-axis moves ${sep} · range selectors ${rangeSel} (keyed amount ${amt}) · continuous momentum keys ${stats.continuous || 0} · palette links ${pal}`);
assert(sep > 10 && rangeSel > 50 && amt > 50 && stats.continuous > 0 && pal > 100, 'curriculum features missing from the build');
console.log('mock AE: PASS');
