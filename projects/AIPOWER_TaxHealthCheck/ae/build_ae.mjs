// Generate the After Effects build script from timeline/timeline.json.
// Output: ae/AIPOWER_TaxHealthCheck_build.jsx (ES3 wrapper, ASCII only, data as one literal per layer).
// Run in AE: File > Scripts > Run Script File… (or through an AE MCP bridge) — it imports ../assets,
// builds every scene comp + the MASTER, and saves AIPOWER_TaxHealthCheck.aep next to the script.
import { readFileSync, writeFileSync } from 'node:fs';

const T = JSON.parse(readFileSync(new URL('../timeline/timeline.json', import.meta.url), 'utf8'));
// ES3-safe literal: JSON is valid ES3 object syntax; escape everything outside printable ASCII
const lit = (o) => JSON.stringify(o).replace(/[\u007f-￿]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
const strip = (L) => { const { lines, width, ...rest } = L; return rest; }; // preview-only fields

const data = [];
data.push(`D.meta = ${lit(T.meta)};`);
data.push(`D.ease = ${lit(T.ease)};`);
data.push(`D.fonts = ${lit(T.fonts)};`);
T.comps.forEach((c, i) => {
  data.push(`D.comps.push(${lit({ id: c.id, name: c.name, dur: c.dur, markers: c.markers, layers: [] })});`);
  for (const L of c.layers) data.push(`D.comps[${i}].layers.push(${lit(strip(L))});`);
});
data.push(`D.master = ${lit({ id: T.master.id, name: T.master.name, dur: T.master.dur, markers: T.master.markers, layers: [] })};`);
for (const L of T.master.layers) data.push(`D.master.layers.push(${lit(strip(L))});`);
for (const a of T.audio) data.push(`D.audio.push(${lit(a)});`);

const runtime = String.raw`
// ---------------------------------------------------------------- runtime (ES3)
var FPS = 30;
var WARN = [];
var ITEMS = {};
var COMPS = {};

function warn(where, e) { WARN.push(where + ": " + (e && e.message ? e.message : e)); }
function isArr(v) { return v instanceof Array; }
function isK(v) { return isArr(v) && v.length > 0 && typeof v[0] === "object" && v[0] !== null && v[0].t !== undefined; }
function rgb(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
function rgba(h) { var c = rgb(h); c.push(1); return c; }
function same(v) { return v; }
function mn(group, name) {
    var p = group.property(name);
    if (p === null) { throw new Error("matchName not found: " + name); }
    return p;
}
function addP(group, name) {
    if (!group.canAddProperty(name)) { throw new Error("cannot add " + name); }
    return group.addProperty(name);
}

// cubic-bezier token -> KeyframeEase pair (Depth & Soul AE-4: explicit speed + influence, never 33 % default)
function clampInf(x) { return Math.max(0.1, Math.min(100, x)); }
function easeOf(name) { return isArr(name) ? name : D.ease[name]; } // inline [x1,y1,x2,y2] = momentum segment

function keyed(p, v, conv) {
    var i, k, n, t, dt, a, b, bez, avg, d, sum, inE, outE, dims, spatial, color, zero;
    if (conv === undefined) { conv = same; }
    if (!isK(v)) { p.setValue(conv(v)); return; }
    for (i = 0; i < v.length; i++) { p.setValueAtTime(v[i].t / FPS, conv(v[i].v)); }
    n = v.length;
    spatial = p.isSpatial;
    color = p.propertyValueType === PropertyValueType.COLOR;
    dims = p.keyInTemporalEase(1).length;
    inE = []; outE = [];
    for (k = 0; k < n; k++) { inE.push([]); outE.push([]); for (d = 0; d < dims; d++) { inE[k].push(new KeyframeEase(0, 0.1)); outE[k].push(new KeyframeEase(0, 0.1)); } }
    for (i = 0; i < n - 1; i++) {
        if (v[i].e === "HOLD") { continue; }
        bez = easeOf(v[i].e);
        dt = (v[i + 1].t - v[i].t) / FPS;
        a = conv(v[i].v); b = conv(v[i + 1].v);
        for (d = 0; d < dims; d++) {
            if (color) { avg = 0; }
            else if (spatial) { sum = 0; for (t = 0; t < a.length; t++) { sum += (b[t] - a[t]) * (b[t] - a[t]); } avg = Math.sqrt(sum) / dt; }
            else if (isArr(a)) { avg = (b[d] - a[d]) / dt; }
            else { avg = (b - a) / dt; }
            outE[i][d] = new KeyframeEase(bez[0] > 0 ? avg * bez[1] / bez[0] : 0, clampInf(bez[0] * 100));
            inE[i + 1][d] = new KeyframeEase(bez[2] < 1 ? avg * (1 - bez[3]) / (1 - bez[2]) : 0, clampInf((1 - bez[2]) * 100));
        }
    }
    for (k = 1; k <= n; k++) {
        p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, (k < n && v[k - 1].e === "HOLD") ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.BEZIER);
        p.setTemporalContinuousAtKey(k, !!v[k - 1].c); // curriculum: momentum through a raised middle key keeps continuous handles
        p.setTemporalAutoBezierAtKey(k, false);
        p.setTemporalEaseAtKey(k, inE[k - 1], outE[k - 1]);
        if (spatial) {
            zero = p.propertyValueType === PropertyValueType.ThreeD_SPATIAL ? [0, 0, 0] : [0, 0];
            p.setSpatialContinuousAtKey(k, false);
            p.setSpatialAutoBezierAtKey(k, false);
            p.setSpatialTangentsAtKey(k, zero, zero);
        }
    }
}
// IR vectors -> property dimension (3D layers carry z; scale pads with 100)
function fit(n, pad) {
    return function (v) {
        var o = [], i;
        if (!isArr(v)) { return v; }
        for (i = 0; i < n; i++) { o.push(i < v.length ? v[i] : pad); }
        return o;
    };
}

// ---- expressions (V8 inside strings only)
var EXPR_BEZ = "function cb(p,E){if(p<=0)return 0;if(p>=1)return 1;var lo=0,hi=1,t=p;for(var i=0;i<26;i++){t=(lo+hi)/2;var x=((1-3*E[2]+3*E[0])*t+(3*E[2]-6*E[0]))*t*t+3*E[0]*t;if(x<p)lo=t;else hi=t;}return((1-3*E[3]+3*E[1])*t+(3*E[3]-6*E[1]))*t*t+3*E[1]*t;}";
function arr(a) { return "[" + a.join(",") + "]"; }
function revealExpr(R) {
    return [EXPR_BEZ, "var S=" + arr(R.starts) + ";", "var i=Math.min(textIndex-1,S.length-1);",
        "var p=(time/thisComp.frameDuration-S[i])/" + R.dur + ";", "100*(1-cb(p," + arr(easeOf(R.e)) + "));"].join("\n");
}
function exitExpr(X) {
    return [EXPR_BEZ, "var p=(time/thisComp.frameDuration-" + X.at + ")/" + X.dur + ";", "100*cb(p," + arr(easeOf(X.e)) + ");"].join("\n");
}
function accentExpr(A) {
    var body = A.at === undefined ? "100" : "100*cb((time/thisComp.frameDuration-" + A.at + ")/" + (A.dur || 6) + "," + arr(easeOf("PRO75")) + ")";
    return [EXPR_BEZ, "var w=textIndex-1;", "(w>=" + A.from + "&&w<=" + A.to + ")?" + body + ":0;"].join("\n");
}
var EXPR_INHERIT_OPACITY = "var o=value; if (thisLayer.hasParent) { o = value * thisLayer.parent.transform.opacity / 100; } o;";

// ---- text animators: one Expression Selector per animator (Based On 2 chars-excl-spaces, 3 words, 4 lines)
function basedOn(unit) { return unit === "char" ? 2 : (unit === "line" ? 4 : 3); }
function animGroup(layer, idx) { return mn(mn(layer, "ADBE Text Properties"), "ADBE Text Animators").property(idx); }
function animator(layer, nm, unit, expr) {
    var an = addP(mn(mn(layer, "ADBE Text Properties"), "ADBE Text Animators"), "ADBE Text Animator");
    var idx = an.propertyIndex;
    var sel;
    an.name = nm;
    sel = addP(mn(animGroup(layer, idx), "ADBE Text Selectors"), "ADBE Text Expressible Selector");
    try { mn(sel, "ADBE Text Range Type2").setValue(basedOn(unit)); } catch (e1) { warn(layer.name + " based-on", e1); }
    mn(sel, "ADBE Text Expressible Amount").expression = expr;
    return idx;
}
// Range Selector (native, designer-editable): Amount carries the token; Units Index + Based On Words for word ranges.
// Returns the animator index, or 0 after removing a half-built animator so the caller can fall back to an Expression Selector.
function rangeAnimator(layer, nm, unit, cfg) {
    var an = addP(mn(mn(layer, "ADBE Text Properties"), "ADBE Text Animators"), "ADBE Text Animator");
    var idx = an.propertyIndex;
    var sel = function () { return mn(animGroup(layer, idx), "ADBE Text Selectors").property(1); };
    var adv = function () { return mn(sel(), "ADBE Text Range Advanced"); };
    try {
        an.name = nm;
        addP(mn(animGroup(layer, idx), "ADBE Text Selectors"), "ADBE Text Selector");
        mn(adv(), "ADBE Text Range Type2").setValue(basedOn(unit));
        if (cfg.index) {
            mn(adv(), "ADBE Text Range Units").setValue(2);
            mn(sel(), "ADBE Text Index Start").setValue(cfg.index[0]);
            mn(sel(), "ADBE Text Index End").setValue(cfg.index[1]);
        }
        keyed(mn(adv(), "ADBE Text Selector Max Amount"), cfg.amount);
        return idx;
    } catch (e) {
        warn(layer.name + " range selector (falls back to expression selector)", e);
        try { animGroup(layer, idx).remove(); } catch (e2) { warn(layer.name + " remove animator", e2); }
        return 0;
    }
}
function animSet(layer, idx, match, value) {
    addP(mn(animGroup(layer, idx), "ADBE Text Animator Properties"), match);
    mn(mn(animGroup(layer, idx), "ADBE Text Animator Properties"), match).setValue(value);
}
function offsets(layer, idx, M) {
    if (M.x || M.y) { animSet(layer, idx, "ADBE Text Position 3D", [M.x, M.y, 0]); }
    if (M.opacity) { animSet(layer, idx, "ADBE Text Opacity", 0); }
    if (M.blur) { animSet(layer, idx, "ADBE Text Blur", [M.blur / 2, M.blur / 2]); }
}
function textLayer(comp, L) {
    var lay = comp.layers.addText(L.str.split("\n").join("\r"));
    var sp = mn(mn(lay, "ADBE Text Properties"), "ADBE Text Document");
    var td = sp.value;
    var i, idx, a, nm;
    td.resetCharStyle();
    td.font = L.ps;
    td.fontSize = L.size;
    td.applyFill = true;
    td.fillColor = rgb(L.color);
    td.applyStroke = false;
    td.tracking = L.tracking;
    td.justification = L.align === "center" ? ParagraphJustification.CENTER_JUSTIFY : (L.align === "right" ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY);
    try { td.autoLeading = false; td.leading = L.leading; } catch (e1) { warn(L.id + " leading", e1); }
    sp.setValue(td);
    if (L.reveal) {
        idx = L.reveal.n === 1 ? rangeAnimator(lay, "SFT Reveal", L.reveal.unit, { amount: [{ t: L.reveal.starts[0], v: 100, e: L.reveal.e }, { t: L.reveal.starts[0] + L.reveal.dur, v: 0, e: L.reveal.e }] }) : 0;
        if (!idx) { idx = animator(lay, "SFT Reveal (" + L.reveal.unit + ", seeded stagger)", L.reveal.unit, revealExpr(L.reveal)); }
        offsets(lay, idx, L.reveal);
    }
    if (L.exit) {
        idx = rangeAnimator(lay, "SFT Exit", "char", { amount: [{ t: L.exit.at, v: 0, e: L.exit.e }, { t: L.exit.at + L.exit.dur, v: 100, e: L.exit.e }] });
        if (!idx) { idx = animator(lay, "SFT Exit", "char", exitExpr(L.exit)); }
        offsets(lay, idx, L.exit);
    }
    if (L.accents) {
        for (i = 0; i < L.accents.length; i++) {
            a = L.accents[i];
            nm = "SFT Accent " + (i + 1) + " (words " + a.from + "-" + a.to + ")";
            idx = rangeAnimator(lay, nm, "word", { index: [a.from, a.to + 1], amount: a.at === undefined ? 100 : [{ t: a.at, v: 0, e: "PRO75" }, { t: a.at + (a.dur || 6), v: 100, e: "PRO75" }] });
            if (!idx) { idx = animator(lay, nm, "word", accentExpr(a)); }
            animSet(lay, idx, "ADBE Text Fill Color", rgba(a.color));
        }
    }
    return lay;
}

// ---- shapes: IR items are bottom -> top; AE lists the top group first, so add in reverse
function shapeLayer(comp, L) {
    var lay = comp.layers.addShape();
    var root = mn(lay, "ADBE Root Vectors Group");
    var i, it, g, c, s, sh, st, f, tr, dash;
    for (i = L.items.length - 1; i >= 0; i--) {
        it = L.items[i];
        g = addP(root, "ADBE Vector Group");
        g.name = it.kind + " " + (i + 1);
        c = mn(g, "ADBE Vectors Group");
        if (it.kind === "rect") {
            s = addP(c, "ADBE Vector Shape - Rect");
            keyed(mn(s, "ADBE Vector Rect Size"), it.size);
            keyed(mn(s, "ADBE Vector Rect Position"), it.pos || [0, 0]);
            keyed(mn(s, "ADBE Vector Rect Roundness"), it.radius || 0);
        } else if (it.kind === "ellipse") {
            s = addP(c, "ADBE Vector Shape - Ellipse");
            keyed(mn(s, "ADBE Vector Ellipse Size"), it.size);
            keyed(mn(s, "ADBE Vector Ellipse Position"), it.pos || [0, 0]);
        } else {
            s = addP(c, "ADBE Vector Shape - Group");
            sh = new Shape();
            sh.vertices = it.pts;
            sh.inTangents = it.inT || zeros(it.pts.length);
            sh.outTangents = it.outT || zeros(it.pts.length);
            sh.closed = !!it.closed;
            mn(s, "ADBE Vector Shape").setValue(sh);
        }
        if (it.trim) {
            tr = addP(c, "ADBE Vector Filter - Trim");
            keyed(mn(tr, "ADBE Vector Trim Start"), it.trim.s);
            keyed(mn(tr, "ADBE Vector Trim End"), it.trim.e);
            keyed(mn(tr, "ADBE Vector Trim Offset"), it.trim.o || 0);
        }
        if (it.stroke && it.strokeW) {
            st = addP(c, "ADBE Vector Graphic - Stroke");
            keyed(mn(st, "ADBE Vector Stroke Color"), it.stroke, rgba);
            linkPalette(mn(st, "ADBE Vector Stroke Color"), it.stroke);
            keyed(mn(st, "ADBE Vector Stroke Width"), it.strokeW);
            mn(st, "ADBE Vector Stroke Line Cap").setValue(it.cap === "round" ? 2 : 1);
            mn(st, "ADBE Vector Stroke Line Join").setValue(it.join === "round" ? 2 : 1);
            if (it.dash) {
                dash = mn(st, "ADBE Vector Stroke Dashes");
                addP(dash, "ADBE Vector Stroke Dash 1").setValue(it.dash[0]);
                addP(mn(st, "ADBE Vector Stroke Dashes"), "ADBE Vector Stroke Gap 1").setValue(it.dash[1]);
            }
        }
        if (it.fill) {
            f = addP(c, "ADBE Vector Graphic - Fill");
            keyed(mn(f, "ADBE Vector Fill Color"), it.fill, rgba);
            linkPalette(mn(f, "ADBE Vector Fill Color"), it.fill);
            if (hasVal(it.fillOpacity)) { keyed(mn(f, "ADBE Vector Fill Opacity"), it.fillOpacity); }
        }
    }
    return lay;
}
function zeros(n) { var a = [], i; for (i = 0; i < n; i++) { a.push([0, 0]); } return a; }

// ---- effects (AE-2 matchNames; AE-5 three-band glow I0/n^2, r0*3^(n-1))
function fxAdd(lay, match, nm) {
    var parade = mn(lay, "ADBE Effect Parade");
    var e = addP(parade, match);
    e.name = nm;
    return e;
}
function effects(lay, fx) {
    var e, n;
    if (!fx) { return; }
    if (fx.ramp) {
        e = fxAdd(lay, "ADBE Ramp", "SFT Background Ramp");
        mn(e, "ADBE Ramp-0001").setValue(fx.ramp.start);
        mn(e, "ADBE Ramp-0002").setValue(rgba(fx.ramp.startColor));
        mn(e, "ADBE Ramp-0003").setValue(fx.ramp.end);
        mn(e, "ADBE Ramp-0004").setValue(rgba(fx.ramp.endColor));
        mn(e, "ADBE Ramp-0005").setValue(2);
    }
    if (fx.wipe) {
        e = fxAdd(lay, "ADBE Linear Wipe", "SFT Wordmark Wipe");
        keyed(mn(e, "ADBE Linear Wipe-0001"), fx.wipe.completion);
        mn(e, "ADBE Linear Wipe-0002").setValue(fx.wipe.angle);
        mn(e, "ADBE Linear Wipe-0003").setValue(fx.wipe.feather);
    }
    if (fx.blur !== undefined && fx.blur !== null) {
        e = fxAdd(lay, "ADBE Gaussian Blur 2", "SFT Blur");
        keyed(mn(e, "ADBE Gaussian Blur 2-0001"), fx.blur);
    }
    if (fx.shadow) {
        e = fxAdd(lay, "ADBE Drop Shadow", "SFT Shadow");
        mn(e, "ADBE Drop Shadow-0001").setValue(rgba(fx.shadow.color));
        mn(e, "ADBE Drop Shadow-0002").expression = "value * " + (fx.shadow.opacity / 0.5) + "; // " + Math.round(fx.shadow.opacity * 100) + " % of full, unit-free";
        mn(e, "ADBE Drop Shadow-0003").setValue(fx.shadow.dir);
        mn(e, "ADBE Drop Shadow-0004").setValue(fx.shadow.dist);
        mn(e, "ADBE Drop Shadow-0005").setValue(fx.shadow.soft);
    }
    if (fx.glow) {
        for (n = 1; n <= 3; n++) {
            e = fxAdd(lay, "ADBE Glo2", "SFT Glow " + (n === 1 ? "Core" : (n === 2 ? "Mid" : "Atmosphere")));
            try { mn(e, "ADBE Glo2-0001").setValue(1); } catch (e3) { warn(lay.name + " glow based-on", e3); }
            mn(e, "ADBE Glo2-0003").setValue(fx.glow.radius * Math.pow(3, n - 1));
            mn(e, "ADBE Glo2-0004").setValue(fx.glow.intensity / (n * n));
        }
    }
}

// ---- one IR layer -> one AE layer (parents are linked in a second pass: values stay in parent space)
function hasVal(v) { return v !== undefined && v !== null; }
// CTRL_Palette (curriculum recipe 8, creative-thinking s7): one Color Control per colour role; static shape colours that
// match a role follow it by expression, so a rebrand is one edit. Keyed colours (state changes) keep their keys.
var PAL = {};
function buildPalette(folder) {
    var comp = app.project.items.addComp("CTRL_Palette", 200, 200, 1, 1, FPS);
    var lay = comp.layers.addNull(1), r, e;
    comp.parentFolder = folder;
    lay.name = "CTRL_Palette";
    for (r in D.meta.palette) {
        if (D.meta.palette.hasOwnProperty(r)) {
            e = fxAdd(lay, "ADBE Color Control", r);
            mn(e, "ADBE Color Control-0001").setValue(rgba(D.meta.palette[r]));
            if (!PAL[D.meta.palette[r].toUpperCase()]) { PAL[D.meta.palette[r].toUpperCase()] = r; }
        }
    }
}
function linkPalette(p, v) {
    var role = typeof v === "string" ? PAL[v.toUpperCase()] : null;
    if (role) { p.expression = "comp(\"CTRL_Palette\").layer(\"CTRL_Palette\").effect(\"" + role + "\")(1)"; }
}
function buildLayer(comp, L) {
    var lay, tf, tg, n;
    if (L.type === "shape") { lay = shapeLayer(comp, L); }
    else if (L.type === "text") { lay = textLayer(comp, L); }
    else if (L.type === "null") { lay = comp.layers.addNull(comp.duration); }
    else if (L.type === "solid") { lay = comp.layers.addSolid(rgb(L.color), L.name, L.w, L.h, 1, comp.duration); }
    else if (L.type === "image") { lay = comp.layers.add(ITEMS[L.file]); }
    else if (L.type === "comp") { lay = comp.layers.add(COMPS[L.ref]); lay.startTime = L.start / FPS; }
    else { throw new Error("unknown layer type " + L.type); }
    lay.name = L.name;
    if (L.threeD) { lay.threeDLayer = true; }
    n = L.threeD ? 3 : 2;
    tf = L.tf;
    tg = mn(lay, "ADBE Transform Group");
    keyed(mn(tg, "ADBE Anchor Point"), tf.anchor, fit(n, 0));
    if (hasVal(tf.px)) { // curriculum: Separate Dimensions -> one Value Graph per axis, axes phase-offset on purpose
        mn(tg, "ADBE Position").dimensionsSeparated = true;
        keyed(mn(mn(lay, "ADBE Transform Group"), "ADBE Position_0"), tf.px);
        keyed(mn(mn(lay, "ADBE Transform Group"), "ADBE Position_1"), tf.py);
        if (L.threeD) { mn(mn(lay, "ADBE Transform Group"), "ADBE Position_2").setValue(tf.position[2] || 0); }
    } else {
        keyed(mn(tg, "ADBE Position"), tf.position, fit(n, 0));
    }
    tg = mn(lay, "ADBE Transform Group"); // re-acquire after the dimension switch (graph-editor: reacquire references)
    keyed(mn(tg, "ADBE Scale"), tf.scale, fit(n, 100));
    keyed(mn(tg, "ADBE Rotate Z"), tf.rotation);
    keyed(mn(tg, "ADBE Opacity"), tf.opacity);
    if (L.threeD) {
        if (hasVal(tf.rx)) { keyed(mn(tg, "ADBE Rotate X"), tf.rx); }
        if (hasVal(tf.ry)) { keyed(mn(tg, "ADBE Rotate Y"), tf.ry); }
    }
    if (L.inheritOpacity) { mn(mn(lay, "ADBE Transform Group"), "ADBE Opacity").expression = EXPR_INHERIT_OPACITY; }
    if (L.mb) { lay.motionBlur = true; comp.motionBlur = true; }
    effects(lay, L.fx);
    lay.inPoint = L["in"] / FPS;
    lay.outPoint = L.out / FPS;
    return lay;
}
function buildComp(spec, folder) {
    var comp = app.project.items.addComp(spec.name, D.meta.width, D.meta.height, 1, spec.dur / FPS, FPS);
    var byId = {};
    var i, L;
    comp.parentFolder = folder;
    comp.bgColor = rgb("#EEF1F7");
    comp.shutterAngle = 180;
    COMPS[spec.id] = comp;
    for (i = 0; i < spec.layers.length; i++) {
        L = spec.layers[i];
        try { byId[L.id] = buildLayer(comp, L); } catch (e) { warn(spec.id + "/" + L.id, e); }
    }
    for (i = 0; i < spec.layers.length; i++) {
        L = spec.layers[i];
        if (L.parent && byId[L.id] && byId[L.parent]) {
            try { byId[L.id].setParentWithJump(byId[L.parent]); } catch (e1) { warn(spec.id + "/" + L.id + " parent", e1); }
        }
    }
    for (i = 0; i < spec.markers.length; i++) {
        try { comp.markerProperty.setValueAtTime(spec.markers[i].t / FPS, new MarkerValue(spec.markers[i].label)); } catch (e2) { warn(spec.id + " marker", e2); }
    }
    return comp;
}

// ---- assets
function importFile(path, folder) {
    var f = new File(path);
    var io, item;
    if (!f.exists) { throw new Error("missing asset " + f.fsName); }
    io = new ImportOptions(f);
    item = app.project.importFile(io);
    item.parentFolder = folder;
    return item;
}
function collectFiles() {
    var files = {}, i, j, L, k;
    for (i = 0; i < D.comps.length; i++) { for (j = 0; j < D.comps[i].layers.length; j++) { L = D.comps[i].layers[j]; if (L.type === "image") { files[L.file] = "img"; } } }
    for (j = 0; j < D.master.layers.length; j++) { L = D.master.layers[j]; if (L.type === "image") { files[L.file] = "img"; } }
    for (k = 0; k < D.audio.length; k++) { files[D.audio[k].file] = "aud"; }
    return files;
}

function buildAudio(master) {
    var i, a, lay, lv, keys;
    for (i = 0; i < D.audio.length; i++) {
        a = D.audio[i];
        try {
            lay = master.layers.add(ITEMS[a.file]);
            lay.name = a.name;
            lay.startTime = (a.at - a.trimIn) / FPS;
            lay.inPoint = a.at / FPS;
            lay.outPoint = (a.at + a.dur) / FPS;
            lv = mn(mn(lay, "ADBE Audio Group"), "ADBE Audio Levels");
            keys = [];
            if (a.fadeIn) { keys.push({ t: a.at, v: -48, e: "SINE" }); }
            keys.push({ t: a.at + (a.fadeIn || 0), v: a.gain, e: "SINE" });
            if (a.fadeOut) { keys.push({ t: a.at + a.dur - a.fadeOut, v: a.gain, e: "SINE" }); keys.push({ t: a.at + a.dur, v: -48, e: "SINE" }); }
            if (keys.length > 1) { keyed(lv, keys, function (d) { return [d, d]; }); } else { lv.setValue([a.gain, a.gain]); }
            lay.moveToEnd();
        } catch (e) { warn("audio " + a.name, e); }
    }
}

function main() {
    var here = $.fileName ? new File($.fileName).parent : null;
    var root = here ? new Folder(here.fsName + "/../assets") : null;
    var proj, top, fScenes, fImg, fAud, files, p, master, i;
    if (!root || !root.exists) { root = Folder.selectDialog("Select the AIPOWER_TaxHealthCheck/assets folder"); }
    if (!root) { return "cancelled"; }
    proj = app.project;
    if (proj.expressionEngine !== "javascript-1.0") {
        if (proj.numItems === 0) { proj.expressionEngine = "javascript-1.0"; }
        else { throw new Error("This project uses the legacy ExtendScript expression engine. Run the script in a new, empty project (File > New > New Project)."); }
    }
    top = proj.items.addFolder("AIPOWER_TaxHealthCheck");
    fScenes = proj.items.addFolder("01_Scenes (S01-S13)"); fScenes.parentFolder = top;
    fImg = proj.items.addFolder("02_Assets_Images"); fImg.parentFolder = top;
    fAud = proj.items.addFolder("03_Assets_Audio"); fAud.parentFolder = top;
    buildPalette(top);
    files = collectFiles();
    for (p in files) {
        if (files.hasOwnProperty(p)) {
            try { ITEMS[p] = importFile(root.fsName + "/" + p, files[p] === "img" ? fImg : fAud); } catch (e) { warn("import " + p, e); }
        }
    }
    for (i = 0; i < D.comps.length; i++) { clearOutput(); writeLn("AIPOWER build: " + D.comps[i].id); buildComp(D.comps[i], fScenes); }
    master = buildComp(D.master, top);
    buildAudio(master);
    master.openInViewer();
    if (!proj.file) { proj.save(new File(root.parent.fsName + "/AIPOWER_TaxHealthCheck.aep")); }
    return "ok, saved " + proj.file.fsName;
}

(function () {
    var res = "";
    app.beginUndoGroup("AIPOWER: build Tax Health Check");
    try {
        res = main();
    } catch (e) {
        res = "Stopped: " + e.message + (e.line ? " (line " + e.line + ")" : "");
    } finally {
        app.endUndoGroup();
    }
    alert("AIPOWER Tax Health Check build: " + res + "\n" + WARN.length + " warning(s)" + (WARN.length ? ":\n" + WARN.slice(0, 12).join("\n") : "") +
        "\nFonts needed: Be Vietnam Pro (assets/fonts).");
}());
`;

const head = `// AIPOWER Finance - Ra soat suc khoe thue (Tax Health Check), 75 s, 1920x1080, 30 fps
// GENERATED by ae/build_ae.mjs from timeline/timeline.json - edit the timeline, then regenerate.
// ExtendScript (ES3) wrapper; expressions are V8 strings. Vietnamese text is stored as \\uXXXX escapes.
// Layers are named by content, comps by scene; keyframes carry explicit KeyframeEase per easing token.
var D = { comps: [], audio: [] };
`;
const jsx = head + data.join('\n') + '\n' + runtime;
if (/[^\x00-\x7f]/.test(jsx)) throw new Error('non-ASCII left in jsx');
writeFileSync(new URL('./AIPOWER_TaxHealthCheck_build.jsx', import.meta.url), jsx);
console.log(`AIPOWER_TaxHealthCheck_build.jsx: ${data.length} data lines, ${(jsx.length / 1024).toFixed(0)} KB`);
