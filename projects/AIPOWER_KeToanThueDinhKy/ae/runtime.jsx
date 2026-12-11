// ---- SFT runtime (ES3). Builds the project described by SFT_DATA. Expressions are V8 strings.
(function () {
    var D = SFT_DATA;
    var FPS = D.fps;
    var ROOT = (new File($.fileName)).parent.parent;
    var ASSETS = ROOT.fsName + "/assets/";
    var warnings = [];
    var stats = {layers: 0, keys: 0, exprs: 0};
    var footage = {};
    var folders = {};

    function warn(m) { warnings.push(m); }
    function isObj(v) { return v !== null && typeof v === "object" && !(v instanceof Array); }
    function isKeyed(v) { return isObj(v) && v.k !== undefined; }

    // value transform for one key/static value: multiply per dimension, append z for 3D scale
    function shape(v, o) {
        var out;
        var i;
        if (!(v instanceof Array)) { return (o && o.mul) ? v * o.mul[0] : v; }
        out = [];
        for (i = 0; i < v.length; i++) { out.push((o && o.mul) ? v[i] * o.mul[Math.min(i, o.mul.length - 1)] : v[i]); }
        if (o && o.add3) { out.push(100); }
        return out;
    }
    function mkEase(arr, req, o) {
        var out = [];
        var d;
        var e;
        var m;
        for (d = 0; d < req; d++) {
            if (!arr) { out.push(new KeyframeEase(0, 16.7)); continue; }
            if (req === 1 && arr.length > 1) { out.push(new KeyframeEase(0, arr[0][1])); continue; }
            e = arr[Math.min(d, arr.length - 1)];
            m = (o && o.mul) ? o.mul[Math.min(d, o.mul.length - 1)] : 1;
            if (d >= arr.length) { out.push(new KeyframeEase(0, e[1])); continue; }
            out.push(new KeyframeEase(e[0] * m, e[1]));
        }
        return out;
    }
    // static value or {k:[{t,v,ie,oe,oh}]} with explicit KeyframeEase per key (AE-4: no default ease)
    function setProp(p, v, o) {
        var i;
        var key;
        var k;
        var req;
        if (v === undefined || v === null) { return; }
        if (!isKeyed(v)) { p.setValue(shape(v, o)); return; }
        for (i = 0; i < v.k.length; i++) { p.setValueAtTime(v.k[i].t, shape(v.k[i].v, o)); stats.keys++; }
        for (i = 0; i < v.k.length; i++) {
            key = v.k[i];
            k = p.nearestKeyIndex(key.t);
            req = p.keyInTemporalEase(k).length;
            p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, key.oh ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.BEZIER);
            p.setTemporalContinuousAtKey(k, false);
            p.setTemporalAutoBezierAtKey(k, false);
            p.setTemporalEaseAtKey(k, mkEase(key.ie, req, o), mkEase(key.oe, req, o));
        }
    }
    function expr(p, src) {
        p.expression = src;
        stats.exprs++;
        if (p.expressionError) { warn("expression error on " + p.name + ": " + p.expressionError); }
    }
    function rgb3(c) { return [c[0], c[1], c[2]]; }
    function folder(name) {
        if (!folders[name]) { folders[name] = app.project.items.addFolder(name); }
        return folders[name];
    }
    function importFile(rel, bin) {
        var f;
        var it;
        if (footage[rel]) { return footage[rel]; }
        f = new File(ASSETS + rel);
        if (!f.exists) { throw new Error("missing asset " + f.fsName); }
        it = app.project.importFile(new ImportOptions(f));
        it.parentFolder = folder(bin);
        footage[rel] = it;
        return it;
    }
    function effect(lay, mn, name) {
        var fx = lay.property("ADBE Effect Parade").addProperty(mn);
        if (name) { fx.name = name; }
        return fx;
    }
    function slider(lay, name, v) {
        var fx = effect(lay, "ADBE Slider Control", name);
        setProp(fx.property("ADBE Slider Control-0001"), v);
        return fx;
    }
    function dropShadow(lay, c, opPct, dist, soft, name) {
        var fx = effect(lay, "ADBE Drop Shadow", name);
        fx.property("ADBE Drop Shadow-0001").setValue([c[0], c[1], c[2], 1]);
        // opacity units differ between versions: scale whatever the default (50 %) is
        expr(fx.property("ADBE Drop Shadow-0002"), "value*(" + opPct + "/50)");
        fx.property("ADBE Drop Shadow-0003").setValue(180);
        fx.property("ADBE Drop Shadow-0004").setValue(dist);
        fx.property("ADBE Drop Shadow-0005").setValue(soft);
    }

    // ------------------------------------------------------------------ shapes
    function contents(lay) { return lay.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group"); }
    function strokeProps(lay, S) {
        var st = contents(lay).addProperty("ADBE Vector Graphic - Stroke");
        var i;
        st.property("ADBE Vector Stroke Color").setValue(S.c);
        st.property("ADBE Vector Stroke Opacity").setValue(S.c[3] * 100);
        st.property("ADBE Vector Stroke Width").setValue(S.w);
        st.property("ADBE Vector Stroke Line Cap").setValue(S.cap);
        st.property("ADBE Vector Stroke Line Join").setValue(S.join);
        if (S.dash) {
            i = contents(lay).numProperties;
            contents(lay).property(i).property("ADBE Vector Stroke Dashes").addProperty("ADBE Vector Stroke Dash 1").setValue(S.dash[0]);
            contents(lay).property(i).property("ADBE Vector Stroke Dashes").addProperty("ADBE Vector Stroke Gap 1").setValue(S.dash[1]);
        }
    }
    function fillProps(lay, F) {
        var fl = contents(lay).addProperty("ADBE Vector Graphic - Fill");
        var c0 = isKeyed(F.c) ? F.c.k[0].v : F.c;
        setProp(fl.property("ADBE Vector Fill Color"), F.c);
        fl.property("ADBE Vector Fill Opacity").setValue(c0[3] * 100);
        if (F.pal && !isKeyed(F.c)) { expr(contents(lay).property(contents(lay).numProperties).property("ADBE Vector Fill Color"), "comp(\"CTRL_Palette\").layer(\"CTRL\").effect(\"" + F.pal + "\")(1)"); }
    }
    function trimProps(lay, S) {
        var tm = contents(lay).addProperty("ADBE Vector Filter - Trim");
        setProp(tm.property("ADBE Vector Trim Start"), S.ts === undefined ? 0 : S.ts);
        setProp(tm.property("ADBE Vector Trim End"), S.te === undefined ? 100 : S.te);
        tm.property("ADBE Vector Trim Offset").setValue(S.trimOff || 0);
    }
    function repeater(lay, copies, pos, rot) {
        var rp = contents(lay).addProperty("ADBE Vector Filter - Repeater");
        rp.property("ADBE Vector Repeater Copies").setValue(copies);
        rp.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Position").setValue(pos);
        rp.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Anchor").setValue([0, 0]);
        if (rot) { rp.property("ADBE Vector Repeater Transform").property("ADBE Vector Repeater Rotation").setValue(rot); }
    }
    function buildShape(lay, S) {
        var root = lay.property("ADBE Root Vectors Group");
        var g;
        var r;
        var p;
        var sh;
        var W;
        var H;
        root.addProperty("ADBE Vector Group");
        root.property(1).name = "SFT Shape";
        if (S.k === "rect" || S.k === "ellipse") {
            r = contents(lay).addProperty(S.k === "rect" ? "ADBE Vector Shape - Rect" : "ADBE Vector Shape - Ellipse");
            setProp(r.property(S.k === "rect" ? "ADBE Vector Rect Size" : "ADBE Vector Ellipse Size"), S.size);
            if (S.k === "rect") { setProp(contents(lay).property(1).property("ADBE Vector Rect Roundness"), S.rnd); }
            p = contents(lay).property(1).property(S.k === "rect" ? "ADBE Vector Rect Position" : "ADBE Vector Ellipse Position");
            if (S.piv[0] !== 0.5 || S.piv[1] !== 0.5) {
                if (S.sizeKeyed) { expr(p, "var s=thisProperty.propertyGroup(1)(2).value;[(0.5-" + S.piv[0] + ")*s[0],(0.5-" + S.piv[1] + ")*s[1]]"); }
                else { p.setValue([(0.5 - S.piv[0]) * S.size[0], (0.5 - S.piv[1]) * S.size[1]]); }
            }
        } else if (S.k === "path") {
            r = contents(lay).addProperty("ADBE Vector Shape - Group");
            sh = new Shape();
            sh.vertices = S.v;
            sh.closed = S.closed;
            r.property("ADBE Vector Shape").setValue(sh);
            if (S.mx) { r.name = "SFT Morph"; expr(r.property("ADBE Vector Shape"), S.mx); }
        } else if (S.k === "grid") {
            r = contents(lay).addProperty("ADBE Vector Shape - Rect");
            W = S.cols * S.cw + (S.cols - 1) * S.gx;
            H = S.rows * S.ch + (S.rows - 1) * S.gy;
            r.property("ADBE Vector Rect Size").setValue([S.cw, S.ch]);
            contents(lay).property(1).property("ADBE Vector Rect Roundness").setValue(S.r);
            contents(lay).property(1).property("ADBE Vector Rect Position").setValue([-W / 2 + S.cw / 2, -H / 2 + S.ch / 2]);
        } else if (S.k === "ticks") {
            r = contents(lay).addProperty("ADBE Vector Shape - Rect");
            r.property("ADBE Vector Rect Size").setValue([S.w, S.len]);
            contents(lay).property(1).property("ADBE Vector Rect Roundness").setValue(S.w / 2);
            contents(lay).property(1).property("ADBE Vector Rect Position").setValue([0, -(S.r + S.len / 2)]);
        }
        if (S.ts !== undefined || S.te !== undefined) { trimProps(lay, S); }
        if (S.stroke) { strokeProps(lay, S.stroke); }
        if (S.fill) { fillProps(lay, S.fill); }
        if (S.k === "grid") { repeater(lay, S.cols, [S.cw + S.gx, 0], 0); repeater(lay, S.rows, [0, S.ch + S.gy], 0); }
        if (S.k === "ticks") {
            repeater(lay, S.n, [0, 0], (S.a1 - S.a0) / Math.max(1, S.n - 1));
            root.property(1).property("ADBE Vector Transform Group").property("ADBE Vector Rotation").setValue(S.a0);
        }
        if (S.k === "ellipse" && S.grot !== undefined) {
            g = root.property(1).property("ADBE Vector Transform Group").property("ADBE Vector Rotation");
            setProp(g, S.grot);
        }
    }

    // ------------------------------------------------------------------ text
    function textAnimators(lay) { return lay.property("ADBE Text Properties").property("ADBE Text Animators"); }
    function newAnimator(lay, name) {
        textAnimators(lay).addProperty("ADBE Text Animator");
        textAnimators(lay).property(textAnimators(lay).numProperties).name = name;
        return textAnimators(lay).numProperties;
    }
    function animProps(lay, i) { return textAnimators(lay).property(i).property("ADBE Text Animator Properties"); }
    function animSel(lay, i) { return textAnimators(lay).property(i).property("ADBE Text Selectors"); }
    function rangeSelector(lay, i, from, to, amt) {
        var rs = animSel(lay, i).addProperty("ADBE Text Selector");
        var adv = rs.property("ADBE Text Range Advanced");
        if (from !== null) {
            adv.property("ADBE Text Range Units").setValue(2);
            adv.property("ADBE Text Range Type2").setValue(3);
            animSel(lay, i).property(1).property("ADBE Text Index Start").setValue(from);
            animSel(lay, i).property(1).property("ADBE Text Index End").setValue(to + 1);
        }
        setProp(animSel(lay, i).property(1).property("ADBE Text Range Advanced").property("ADBE Text Selector Max Amount"), amt);
    }
    function buildText(comp, L) {
        var X = L.tx;
        var lay = comp.layers.addText("x");
        var sp = lay.property("ADBE Text Properties").property("ADBE Text Document");
        var td = sp.value;
        var i;
        var m;
        var s;
        td.text = X.str;
        td.font = X.ps;
        td.fontSize = X.size;
        td.applyFill = !X.outline;
        td.fillColor = rgb3(X.c);
        if (X.outline) {
            td.applyStroke = true;
            td.strokeColor = rgb3(X.outline.c);
            td.strokeWidth = X.outline.w;
        } else { td.applyStroke = false; }
        td.tracking = X.track;
        td.justification = X.just === 2 ? ParagraphJustification.CENTER_JUSTIFY : (X.just === 3 ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY);
        sp.setValue(td);
        if (sp.value.font !== X.ps) { warn("font " + X.ps + " not installed; AE used " + sp.value.font + " on " + L.nm); }
        if (X.count) { expr(lay.property("ADBE Text Properties").property("ADBE Text Document"), X.count); }
        if (X.cAnim) {
            i = newAnimator(lay, "SFT Color");
            animProps(lay, i).addProperty("ADBE Text Fill Color").setValue(X.cAnim.c);
            rangeSelector(lay, i, null, null, X.cAnim.amt);
        }
        if (X.acc) {
            for (m = 0; m < X.acc.length; m++) {
                i = newAnimator(lay, "SFT Accent " + (m + 1));
                animProps(lay, i).addProperty("ADBE Text Fill Color").setValue(X.acc[m].c);
                rangeSelector(lay, i, X.acc[m].from, X.acc[m].to, X.acc[m].amt);
            }
        }
        if (X.rev) {
            lay.property("ADBE Text Properties").property("ADBE Text More Options").property("ADBE Text Anchor Point Option").setValue(X.rev.group);
            i = newAnimator(lay, "SFT Reveal");
            if (X.rev.y) { animProps(lay, i).addProperty("ADBE Text Position 3D").setValue([0, X.rev.y, 0]); }
            if (X.rev.s !== 100) { animProps(lay, i).addProperty("ADBE Text Scale 3D").setValue([X.rev.s, X.rev.s, 100]); }
            if (X.rev.op !== 100) { animProps(lay, i).addProperty("ADBE Text Opacity").setValue(X.rev.op); }
            if (X.rev.blur) { animProps(lay, i).addProperty("ADBE Text Blur").setValue([X.rev.blur, X.rev.blur]); }
            if (X.rev.track) { animProps(lay, i).addProperty("ADBE Text Tracking Amount").setValue(X.rev.track); }
            animSel(lay, i).addProperty("ADBE Text Expressible Selector");
            animSel(lay, i).property(1).property("ADBE Text Range Type2").setValue(X.rev.unit);
            expr(animSel(lay, i).property(1).property("ADBE Text Expressible Amount"), X.rev.expr);
        }
        if (X.clip) {
            m = lay.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            s = new Shape();
            s.vertices = [[X.clip[0], X.clip[1]], [X.clip[0] + X.clip[2], X.clip[1]], [X.clip[0] + X.clip[2], X.clip[1] + X.clip[3]], [X.clip[0], X.clip[1] + X.clip[3]]];
            s.closed = true;
            m.property("ADBE Mask Shape").setValue(s);
            m.name = "SFT Clip";
        }
        return lay;
    }

    // ------------------------------------------------------------------ layers
    function build(comp, sc, L, byId) {
        var lay;
        var tr;
        var it;
        var mul = null;
        var fx;
        var anchor;
        if (L.ty === "null") {
            lay = comp.layers.addNull(sc.dur);
        } else if (L.ty === "adjust") {
            lay = comp.layers.addSolid([1, 1, 1], L.nm, D.w, D.h, 1, sc.dur);
            lay.parentFolder = folder("04_Solids");
            lay.adjustmentLayer = true;
        } else if (L.ty === "bg") {
            lay = comp.layers.addSolid(rgb3(L.bg.c), L.nm, D.w, D.h, 1, sc.dur);
            lay.parentFolder = folder("04_Solids");
            if (L.bg.g) {
                fx = effect(lay, "ADBE Ramp", "SFT Light");
                fx.property("ADBE Ramp-0001").setValue([L.bg.g.x, L.bg.g.y]);
                fx.property("ADBE Ramp-0002").setValue([L.bg.g.c[0], L.bg.g.c[1], L.bg.g.c[2], 1]);
                fx.property("ADBE Ramp-0003").setValue([L.bg.g.x + L.bg.g.r, L.bg.g.y]);
                fx.property("ADBE Ramp-0004").setValue([L.bg.c[0], L.bg.c[1], L.bg.c[2], 1]);
                fx.property("ADBE Ramp-0005").setValue(2);
            }
        } else if (L.ty === "text") {
            lay = buildText(comp, L);
        } else if (L.ty === "image") {
            it = importFile("img/" + L.img.src, "02_Assets_Images");
            lay = comp.layers.add(it);
            mul = [L.img.w / it.width, L.img.h / it.height];
        } else {
            lay = comp.layers.addShape();
            buildShape(lay, L.sh);
        }
        lay.name = L.nm;
        stats.layers++;
        if (L.d3) { lay.threeDLayer = true; }
        if (L.par) { lay.parent = byId[L.par]; }
        tr = lay.property("ADBE Transform Group");
        if (L.ty === "null") { tr.property("ADBE Anchor Point").setValue(L.d3 ? [0, 0, 0] : [0, 0]); }
        if (L.ty === "image") {
            anchor = [L.img.piv[0] * it.width, L.img.piv[1] * it.height];
            if (L.d3) { anchor.push(0); }
            tr.property("ADBE Anchor Point").setValue(anchor);
        }
        if (L.ty !== "bg" && L.ty !== "adjust") {
            tr.property("ADBE Position").dimensionsSeparated = true;
            setProp(tr.property("ADBE Position_0"), L.px);
            setProp(tr.property("ADBE Position_1"), L.py);
            if (L.d3 && L.pz !== undefined) { setProp(tr.property("ADBE Position_2"), L.pz); }
            if (L.sc !== undefined || mul) { setProp(tr.property("ADBE Scale"), L.sc === undefined ? [100, 100] : L.sc, {mul: mul ? [mul[0] * 1, mul[1] * 1] : null, add3: L.d3 === 1}); }
            if (L.rz !== undefined) { setProp(tr.property("ADBE Rotate Z"), L.rz); }
            if (L.rx !== undefined) { setProp(tr.property("ADBE Rotate X"), L.rx); }
            if (L.ry !== undefined) { setProp(tr.property("ADBE Rotate Y"), L.ry); }
        }
        if (L.op !== undefined) { setProp(tr.property("ADBE Opacity"), L.op); }
        if (L.chainOp) { expr(tr.property("ADBE Opacity"), "var o=value,L=thisLayer;while(L.hasParent){L=L.parent;try{o*=L.effect(\"SFT Group Opacity\")(1)/100;}catch(e){}}o"); }
        if (L.ty === "null") {
            if (L.gop !== undefined) { slider(lay, "SFT Group Opacity", L.gop); }
            if (L.gblur !== undefined) { slider(lay, "SFT Group Blur", L.gblur); }
        }
        if (L.blur !== undefined || L.chainBlur) {
            fx = effect(lay, "ADBE Gaussian Blur 2", "SFT Blur");
            setProp(fx.property("ADBE Gaussian Blur 2-0001"), L.blur === undefined ? 0 : L.blur);
            if (L.chainBlur) { expr(lay.property("ADBE Effect Parade").property("SFT Blur").property("ADBE Gaussian Blur 2-0001"), "var b=value,L=thisLayer;while(L.hasParent){L=L.parent;try{b+=L.effect(\"SFT Group Blur\")(1);}catch(e){}}b"); }
        }
        if (L.shadow) { dropShadow(lay, L.shadow.c, L.shadow.op, L.shadow.d, L.shadow.s * 1.2, "SFT Shadow"); }
        if (L.glow) {
            // AE-5: three bands, intensity I0/n^2, radius r0*3^(n-1)
            dropShadow(lay, L.glow.c, Math.round(L.glow.i * 100), 0, L.glow.r * 2, "SFT Glow Core");
            dropShadow(lay, L.glow.c, Math.round(L.glow.i * 100 / 4), 0, L.glow.r * 6, "SFT Glow Mid");
            dropShadow(lay, L.glow.c, Math.round(L.glow.i * 100 / 9), 0, L.glow.r * 18, "SFT Glow Atmosphere");
        }
        if (L.ty === "image" && L.img.slant) {
            slider(lay, "SFT Reveal", L.img.slant.rv);
            fx = lay.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            fx.name = "SFT Slant Reveal";
            expr(lay.property("ADBE Mask Parade").property(1).property("ADBE Mask Shape"), "var r=effect(\"SFT Reveal\")(1),w=thisLayer.width,h=thisLayer.height,s=h*" + L.img.slant.cot + ",X=-s+r*(w+s);createPath([[-s-10,-10],[X+s,-10],[X,h+10],[-s-10,h+10]],[],[],true)");
        }
        if (L.drive) {
            expr(tr.property("ADBE Scale"), "var e=thisComp.layer(\"CTRL_Voice\").effect(\"SFT Voice Level\")(1).valueAtTime(time-" + (L.drive.lag || 0) + "*thisComp.frameDuration),v=value;v[1]=" + L.drive.base + "+" + L.drive.amp.toFixed(3) + "*e;v");
        }
        if (L.mb) { lay.motionBlur = true; }
        lay.inPoint = L.inF;
        lay.outPoint = L.outF;
        return lay;
    }

    function buildScene(sc, master) {
        var comp = app.project.items.addComp(sc.name, D.w, D.h, 1, sc.dur, FPS);
        var byId = {};
        var data = {};
        var i;
        var j;
        var L;
        var lay;
        var has3D = false;
        var cam;
        var ctrl;
        var fx;
        var mt;
        comp.parentFolder = folder("01_Scenes");
        comp.motionBlur = true;
        for (i = 0; i < sc.layers.length; i++) { data[sc.layers[i].id] = sc.layers[i]; }
        for (i = 0; i < sc.layers.length; i++) {
            L = sc.layers[i];
            if (L.d3) { has3D = true; }
            lay = build(comp, sc, L, byId);
            byId[L.id] = lay;
            if (L.matte) {
                // alpha matte: a copy of the matte shape directly above this layer (legacy-safe order)
                mt = build(comp, sc, data[L.matte], byId);
                mt.name = "MATTE_" + data[L.matte].nm;
                try { lay.setTrackMatte(mt, TrackMatteType.ALPHA); } catch (e1) { lay.trackMatteType = TrackMatteType.ALPHA; }
            }
        }
        if (sc.env) {
            ctrl = comp.layers.addNull(sc.dur);
            ctrl.name = "CTRL_Voice";
            fx = effect(ctrl, "ADBE Slider Control", "SFT Voice Level");
            for (j = 0; j < sc.env.length; j++) { fx.property("ADBE Slider Control-0001").setValueAtTime(j / FPS, sc.env[j]); }
            // MECHANICAL: one sampled value per frame of the VO envelope, held (recipe 7: bounded and smoothed in build.mjs)
            for (j = 1; j <= ctrl.property("ADBE Effect Parade").property(1).property(1).numKeys; j++) {
                ctrl.property("ADBE Effect Parade").property(1).property(1).setInterpolationTypeAtKey(j, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            }
        }
        if (has3D) {
            cam = comp.layers.addCamera("CAM_Main", [D.w / 2, D.h / 2]);
            cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(D.persp);
            cam.property("ADBE Transform Group").property("ADBE Position").setValue([D.w / 2, D.h / 2, -D.persp]);
        }
        for (i = 0; i < sc.markers.length; i++) { comp.markerProperty.setValueAtTime(sc.markers[i][0], new MarkerValue(sc.markers[i][1])); }
        lay = master.layers.add(comp);
        lay.startTime = sc.start;
        return comp;
    }

    function audioKeys(p, pairs) {
        var i;
        var k;
        for (i = 0; i < pairs.length; i++) { p.setValueAtTime(pairs[i][0], [pairs[i][1], pairs[i][1]]); }
        for (i = 1; i <= p.numKeys; i++) {
            k = [new KeyframeEase(0, 75), new KeyframeEase(0, 75)];
            p.setTemporalEaseAtKey(i, k, k);
        }
    }

    function main() {
        var master;
        var pal;
        var ctrl;
        var k;
        var fx;
        var i;
        var a;
        var it;
        var lay;
        var lv;
        var fade;
        if (app.project.expressionEngine !== "javascript-1.0") {
            if (app.project.numItems === 0) { app.project.expressionEngine = "javascript-1.0"; }
            else { throw new Error("Open an EMPTY project: this build needs the JavaScript expression engine."); }
        }
        // palette controls (curriculum recipe 8: colour by role)
        pal = app.project.items.addComp("CTRL_Palette", 100, 100, 1, 1, FPS);
        pal.parentFolder = folder("00_Controls");
        ctrl = pal.layers.addNull(1);
        ctrl.name = "CTRL";
        for (k in D.palette) {
            if (D.palette.hasOwnProperty(k)) {
                fx = effect(ctrl, "ADBE Color Control", k);
                fx.property("ADBE Color Control-0001").setValue(D.palette[k]);
            }
        }
        master = app.project.items.addComp("AIPOWER_KeToanThue_MASTER", D.w, D.h, 1, D.dur, FPS);
        master.motionBlur = true;
        for (i = 0; i < D.scenes.length; i++) { buildScene(D.scenes[i], master); }
        for (i = 0; i < D.audio.length; i++) {
            a = D.audio[i];
            it = importFile(a.file, "03_Assets_Audio");
            if (a.role === "bed") { it.mainSource.loop = 3; }
            lay = master.layers.add(it);
            lay.name = "AUD_" + a.id;
            lay.startTime = a.start;
            if (a.dur) { lay.outPoint = a.start + a.dur; }
            if (a.role === "bed") { lay.outPoint = D.dur; }
            lv = lay.property("ADBE Audio Group").property("ADBE Audio Levels");
            if (a.role === "bed") { audioKeys(lv, [[0, -48], [a.fadeIn, a.db], [D.dur - a.fadeOut, a.db], [D.dur, -48]]); }
            else { lv.setValue([a.db, a.db]); }
            if (a.text) { master.markerProperty.setValueAtTime(a.start, new MarkerValue(a.id + " \u00b7 " + a.text)); }
        }
        fade = master.layers.addSolid(D.fade.color, "FX_FadeOut", D.w, D.h, 1, D.dur);
        fade.parentFolder = folder("04_Solids");
        audioKeysOpacity(fade.property("ADBE Transform Group").property("ADBE Opacity"));
        master.openInViewer();
        app.project.save(new File(ROOT.fsName + "/AIPOWER_KeToanThueDinhKy.aep"));
    }
    function audioKeysOpacity(p) {
        p.setValueAtTime(D.fade.start, 0);
        p.setValueAtTime(D.fade.start + D.fade.dur, 100);
        p.setTemporalEaseAtKey(1, [new KeyframeEase(0, 80)], [new KeyframeEase(0, 80)]);
        p.setTemporalEaseAtKey(2, [new KeyframeEase(0, 15)], [new KeyframeEase(0, 15)]);
    }

    app.beginUndoGroup("SFT: build AIPOWER Ke toan thue dinh ky");
    try {
        main();
        alert("build: ok \u2014 " + stats.layers + " layers, " + stats.keys + " keys, " + stats.exprs + " expressions, " + warnings.length + " warning(s)" + (warnings.length ? "\n\n" + warnings.slice(0, 25).join("\n") : ""));
    } catch (e) {
        alert("build stopped: " + e.message + (e.line ? " (line " + e.line + ")" : "") + (warnings.length ? "\n\n" + warnings.slice(0, 10).join("\n") : ""));
    } finally {
        app.endUndoGroup();
    }
}());
